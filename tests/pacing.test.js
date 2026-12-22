// Runs both pacing scripts against stand-ins for the Google Ads, Sheets and
// Mail services. Run with: node tests/pacing.test.js
const fs = require('fs');
const path = require('path');
const vm = require('vm');
const test = require('node:test');
const assert = require('node:assert');

const DIR = path.join(__dirname, '..', 'skills', 'pacing-monitor-setup', 'scripts');

function formatDate(d, tz, fmt) {
  const p = {};
  new Intl.DateTimeFormat('en-CA', { timeZone: tz, hourCycle: 'h23', year: 'numeric',
    month: '2-digit', day: '2-digit', hour: '2-digit', minute: '2-digit' })
    .formatToParts(d).forEach((x) => { p[x.type] = x.value; });
  return fmt.replace('yyyy', p.year).replace('MM', p.month).replace('dd', p.day)
    .replace('HH', p.hour).replace('mm', p.minute);
}

class Sheet {
  constructor(maxRows = 1000) { this.cells = []; this.max = maxRows; }
  getLastRow() {
    for (let i = this.cells.length; i > 0; i -= 1) {
      if ((this.cells[i - 1] || []).some((v) => v !== '' && v !== undefined)) return i;
    }
    return 0;
  }
  getMaxRows() { return this.max; }
  insertRowsAfter(_, n) { this.max += n; }
  getRange(r, c, nr = 1, nc = 1) {
    const s = this;
    assert.ok(r >= 1 && nr >= 1, 'bad range');
    assert.ok(r + nr - 1 <= s.max, 'range outside sheet');
    const range = {
      getValues: () => Array.from({ length: nr }, (_, i) => Array.from({ length: nc },
        (_, j) => { const v = (s.cells[r - 1 + i] || [])[c - 1 + j]; return v === undefined ? '' : v; })),
      setValues: (vals) => {
        assert.strictEqual(vals.length, nr); assert.strictEqual(vals[0].length, nc);
        vals.forEach((row, i) => row.forEach((v, j) => {
          (s.cells[r - 1 + i] = s.cells[r - 1 + i] || [])[c - 1 + j] =
            typeof v === 'string' && v[0] === "'" ? v.slice(1) : v;
        }));
        return range;
      },
      clearContent: () => range.setValues(range.getValues().map((x) => x.map(() => ''))),
      setNumberFormat: () => range, setFontWeight: () => range, setDataValidation: () => range
    };
    return range;
  }
}

function world(opts) {
  const w = Object.assign({ tz: 'America/Toronto', campaigns: [], preview: false, sheets: {},
    mail: [], mutations: [], queries: [], log: [], mutateError: null }, opts);
  const iter = (a) => { let i = 0; return { hasNext: () => i < a.length, next: () => a[i++] }; };
  const ctxBase = () => {
    const RealDate = Date;
    class FakeDate extends RealDate {
      constructor(...a) { if (a.length) super(...a); else super(w.now); }
    }
    return {
      console: { log: (m) => w.log.push(m) },
      Date: FakeDate,
      Utilities: { formatDate },
      MailApp: { sendEmail: (m) => w.mail.push(m) },
      SpreadsheetApp: {
        openByUrl: () => ({
          getSheetByName: (n) => w.sheets[n] || null,
          insertSheet: (n) => (w.sheets[n] = new Sheet(w.maxRows)),
          getSpreadsheetTimeZone: () => w.tz
        }),
        newDataValidation: () => { const b = { requireValueInList: () => b, setAllowInvalid: () => b, build: () => ({}) }; return b; }
      },
      AdsApp: {
        getExecutionInfo: () => ({ isPreview: () => w.preview }),
        currentAccount: () => ({ getTimeZone: () => w.tz, getCurrencyCode: () => 'CAD', getName: () => 'Test <Account>' }),
        search: (q) => {
          w.queries.push(q);
          return iter(w.campaigns.map((c) => ({
            campaign: { id: c.id, name: c.name, status: c.status || 'ENABLED', advertisingChannelType: c.type || 'SEARCH', primaryStatusReasons: c.reasons },
            campaignBudget: { resourceName: c.res || 'customers/1/campaignBudgets/' + c.id, amountMicros: String(Math.round(c.budget * 1e6)), explicitlyShared: !!c.shared, period: c.period || 'DAILY' },
            metrics: { costMicros: String(Math.round((c.spend || 0) * 1e6)), searchBudgetLostImpressionShare: c.lost }
          })));
        },
        mutate: (op) => {
          w.mutations.push(op);
          if (!w.mutateError) {
            const u = op.campaignBudgetOperation.update;
            const c = w.campaigns.find((x) => (x.res || 'customers/1/campaignBudgets/' + x.id) === u.resourceName);
            c.budget = u.amountMicros / 1e6;
          }
          return { isSuccessful: () => !w.mutateError, getErrorMessages: () => (w.mutateError ? [w.mutateError] : []) };
        }
      }
    };
  };
  w.run = (file) => {
    const ctx = vm.createContext(ctxBase());
    vm.runInContext(fs.readFileSync(path.join(DIR, file), 'utf8') + '\nmain();', ctx);
  };
  w.monitor = () => w.run('pacing-monitor.js');
  w.execute = () => w.run('approval-executor.js');
  w.pending = () => rowsOf(w.sheets['Pending Approvals']);
  w.changeLog = () => rowsOf(w.sheets['Change Log']);
  w.setTarget = (id, v) => { w.sheets['Monthly Targets'].cells.find((r) => r && r[0] === id)[2] = v; };
  w.mark = (id, d) => { w.sheets['Pending Approvals'].cells.find((r) => r && r[9] === id)[7] = d; };
  return w;
}
const rowsOf = (s) => s.cells.slice(1).filter((r) => r && r.some((v) => v !== ''));

// 11 Sep 2026, 7:10 AM Toronto: 10 completed days of 30, 20 days left.
const AM = Date.parse('2026-09-11T11:10:00Z');
const PM = Date.parse('2026-09-11T17:20:00Z');

function ready(campaign, target, extra) {
  const w = world(Object.assign({ now: AM, campaigns: [Object.assign({ id: '11', name: 'A' }, campaign)] }, extra));
  w.monitor(); w.setTarget('11', target); w.mail = []; w.monitor();
  return w;
}

test('first run lists campaigns and makes no recommendation without a target', () => {
  const w = world({ now: AM, campaigns: [{ id: '11', name: 'A', budget: 100, spend: 5000 }] });
  w.monitor();
  assert.deepStrictEqual(rowsOf(w.sheets['Monthly Targets']), [['11', 'A', '']]);
  assert.strictEqual(w.pending().length, 0);
  assert.match(w.mail[0].htmlBody, /1 campaign\(s\) have no monthly target/);
  assert.strictEqual(w.mutations.length, 0);
});

test('overpacing cut is capped at 20 percent', () => {
  const w = ready({ budget: 100, spend: 1800 }, 3000); // needs 60 a day
  assert.strictEqual(w.pending()[0][4], 80);
  assert.strictEqual(w.pending()[0][6], '-20.0%');
});

test('cut lands on the target when it is inside the limit', () => {
  const w = ready({ budget: 100, spend: 1230 }, 3000); // (3000-1230)/20 = 88.5
  assert.strictEqual(w.pending()[0][4], 89);
});

test('repeat runs do not cascade once the budget already fits the target', () => {
  const w = ready({ budget: 60, spend: 1800 }, 3000);
  assert.strictEqual(w.pending().length, 0);
});

test('the floor never raises a budget on a cut', () => {
  const w = ready({ budget: 30, spend: 700 }, 900);
  assert.strictEqual(w.pending()[0][4], 30);
  assert.match(w.pending()[0][2], /INVESTIGATE/);
});

test('underpacing and capped raises the budget by at most 20 percent', () => {
  for (const c of [{ lost: 0.3 }, { type: 'PERFORMANCE_MAX', reasons: ['BUDGET_CONSTRAINED'] }]) {
    const w = ready(Object.assign({ budget: 100, spend: 800 }, c), 3600);
    assert.strictEqual(w.pending()[0][4], 120);
  }
});

test('underpacing without a cap is flagged with no change', () => {
  const w = ready({ budget: 200, spend: 800, lost: 0.02 }, 3600);
  assert.strictEqual(w.pending()[0][4], 200);
  assert.match(w.pending()[0][2], /not limited by budget/);
});

test('shared budgets are flagged with no change, total budgets are left alone', () => {
  const s = ready({ budget: 100, spend: 1800, shared: true }, 3000);
  assert.strictEqual(s.pending()[0][4], 100);
  const t = ready({ budget: 3000, spend: 1800, period: 'CUSTOM_PERIOD' }, 3000);
  assert.strictEqual(t.pending().length, 0);
});

test('every recommendation stays inside the limits the executor enforces', () => {
  for (let budget = 1; budget < 400; budget += 7.37) {
    for (let spend = 0; spend < 6000; spend += 431) {
      const b = Math.round(budget * 100) / 100;
      const w = ready({ budget: b, spend, lost: 0.5 }, 3000);
      for (const r of w.pending()) {
        const ch = (r[4] - b) / b;
        assert.ok(ch <= 0.2 + 1e-9 && ch >= -0.2 - 1e-9, `${b} to ${r[4]}`);
        if (/^OVERPACING/.test(r[2])) assert.ok(r[4] <= b);
        if (/^UNDERPACING/.test(r[2])) assert.ok(r[4] >= b);
      }
    }
  }
});

test('month edges use the account time zone', () => {
  // 30 Sep 11 PM in Los Angeles, already 1 Oct in Sydney.
  const now = Date.parse('2026-10-01T06:00:00Z');
  const la = world({ now, tz: 'America/Los_Angeles', campaigns: [{ id: '1', name: 'A', budget: 9 }] });
  la.monitor();
  assert.match(la.queries[1], /'2026-09-01' AND '2026-09-29'/);
  const syd = world({ now, tz: 'Australia/Sydney', campaigns: [{ id: '1', name: 'A', budget: 9 }] });
  syd.monitor();
  assert.strictEqual(syd.queries.length, 1);
});

test('last day of the month works', () => {
  const w = ready({ budget: 100, spend: 2300, lost: 0.4 }, 3000, { now: Date.parse('2026-09-30T11:10:00Z') });
  assert.strictEqual(w.pending()[0][4], 120);
});

test('an approved row is applied once and logged', () => {
  const w = ready({ budget: 100, spend: 1800 }, 3000);
  w.mark('11', 'approve '); w.now = PM; w.execute();
  assert.deepStrictEqual(JSON.parse(JSON.stringify(w.mutations)), [{ campaignBudgetOperation: {
    update: { resourceName: 'customers/1/campaignBudgets/11', amountMicros: 80000000 }, updateMask: 'amount_micros' } }]);
  assert.strictEqual(w.changeLog()[0][5], 'APPLIED');
  assert.strictEqual(w.pending().length, 0);
  w.execute();
  assert.strictEqual(w.mutations.length, 1);
});

test('pending and rejected rows change nothing', () => {
  for (const d of ['PENDING', 'REJECT', '', 'yes']) {
    const w = ready({ budget: 100, spend: 1800 }, 3000);
    w.mark('11', d); w.now = PM; w.execute();
    assert.strictEqual(w.mutations.length, 0);
    assert.strictEqual(w.changeLog().length, 1);
  }
});

test('approved rows are skipped when something changed', () => {
  const cases = [
    [(w) => { w.campaigns[0].budget = 150; }, /Someone changed it/],
    [(w) => { w.campaigns[0].status = 'PAUSED'; }, /not enabled/],
    [(w) => { w.campaigns[0].shared = true; }, /shared budget/],
    [(w) => { w.campaigns[0].res = 'customers/1/campaignBudgets/99'; }, /different budget/],
    [(w) => { w.campaigns = []; }, /not found/],
    [(w) => { w.sheets['Pending Approvals'].cells[1][4] = 500; }, /larger than the limit/],
    [(w) => { w.sheets['Pending Approvals'].cells[1][4] = ''; }, /invalid budget/]
  ];
  for (const [change, why] of cases) {
    const w = ready({ budget: 100, spend: 1800 }, 3000);
    w.mark('11', 'APPROVE'); change(w); w.now = PM; w.execute();
    assert.strictEqual(w.mutations.length, 0);
    assert.match(w.changeLog()[0][7], why);
  }
});

test('a late approval is never applied the next day', () => {
  const w = ready({ budget: 100, spend: 1800 }, 3000);
  w.mark('11', 'APPROVE'); w.now = AM + 864e5;
  const copy = world({ now: PM + 864e5, campaigns: w.campaigns, sheets: w.sheets });
  copy.execute();
  assert.strictEqual(copy.mutations.length, 0);

  const v = ready({ budget: 100, spend: 1800 }, 3000);
  v.mark('11', 'APPROVE'); v.now = AM + 864e5; v.monitor();
  assert.strictEqual(v.changeLog()[0][5], 'EXPIRED, NOT APPLIED');
  assert.strictEqual(v.pending()[0][7], 'PENDING');
  assert.strictEqual(v.pending()[0][0], '2026-09-12');
});

test('a decision made today survives a second monitor run, also as a Date cell', () => {
  const w = ready({ budget: 100, spend: 1800 }, 3000);
  w.mark('11', 'APPROVE');
  w.sheets['Pending Approvals'].cells[1][0] = new Date('2026-09-11T04:00:00Z');
  w.monitor();
  assert.strictEqual(w.pending().length, 1);
  assert.strictEqual(w.pending()[0][7], 'APPROVE');
  w.now = PM; w.execute();
  assert.strictEqual(w.mutations.length, 1);
});

test('a Google Ads error is reported and not logged as applied', () => {
  const w = ready({ budget: 100, spend: 1800 }, 3000, { mutateError: 'BUDGET_ERROR' });
  w.mark('11', 'APPROVE'); w.now = PM; w.execute();
  assert.strictEqual(w.changeLog()[0][5], 'FAILED');
  assert.strictEqual(w.changeLog()[0][3], 100);
  assert.match(w.mail.at(-1).subject, /Check needed/);
});

test('preview changes no budgets, approvals or email', () => {
  const w = ready({ budget: 100, spend: 1800 }, 3000);
  w.mark('11', 'APPROVE'); w.mail = []; w.preview = true; w.now = PM;
  w.monitor(); w.execute();
  assert.strictEqual(w.mutations.length, 0);
  assert.strictEqual(w.mail.length, 0);
  assert.strictEqual(w.pending()[0][7], 'APPROVE');
});

test('odd campaign names are safe in the sheet and email', () => {
  const w = ready({ name: '=HYPERLINK("x") <b>\'q\'</b>', budget: 100, spend: 1800 }, 3000);
  assert.ok(!w.mail[0].htmlBody.includes('<b>\'q'));
  assert.ok(!w.mail[0].htmlBody.includes('Test <Account>'));
  w.mark('11', 'APPROVE'); w.now = PM; w.execute();
  assert.strictEqual(w.mutations.length, 1);
});

test('short sheets grow when more rows are needed', () => {
  const campaigns = Array.from({ length: 30 }, (_, i) => ({ id: String(100 + i), name: 'C' + i, budget: 100, spend: 1800 }));
  const w = world({ now: AM, campaigns, maxRows: 5 });
  w.monitor(); campaigns.forEach((c) => w.setTarget(c.id, 3000)); w.monitor();
  assert.strictEqual(w.pending().length, 30);
  campaigns.forEach((c) => w.mark(c.id, 'APPROVE')); w.now = PM; w.execute();
  assert.strictEqual(w.mutations.length, 30);
});

test('changed headers stop the script instead of misreading columns', () => {
  const w = ready({ budget: 100, spend: 1800 }, 3000);
  w.sheets['Pending Approvals'].cells[0][4] = 'Other';
  assert.throws(() => w.monitor(), /headers/);
  assert.throws(() => w.execute(), /headers/);
});
