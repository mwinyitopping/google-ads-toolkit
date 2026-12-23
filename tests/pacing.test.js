// Runs the pacing script against stand-ins for the Google Ads, Sheets and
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
      setNumberFormat: () => range, setFontWeight: () => range, setDataValidation: () => range,
      clearDataValidations: () => range
    };
    return range;
  }
}

function world(opts) {
  const w = Object.assign({ tz: 'America/Toronto', campaigns: [], preview: false, sheets: {},
    mail: [], mutations: [], queries: [], log: [], mutateError: null, hardCap: true, filter: '' }, opts);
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
        newDataValidation: () => { const b = { requireCheckbox: () => b, build: () => ({}) }; return b; }
      },
      AdsApp: {
        getExecutionInfo: () => ({ isPreview: () => w.preview }),
        currentAccount: () => ({ getTimeZone: () => w.tz, getCurrencyCode: () => 'CAD', getName: () => 'Test <Account>' }),
        search: (q) => {
          w.queries.push(q);
          // Three kinds of query: settings, month to date, last 7 days.
          const dated = q.includes('segments.date');
          const month = q.includes('lost_impression_share');
          const list = w.campaigns.filter((c) => dated || !q.includes("status = 'ENABLED'") || (c.status || 'ENABLED') === 'ENABLED');
          return iter(list.map((c) => ({
            campaign: { id: c.id, name: c.name, status: c.status || 'ENABLED', experimentType: c.experiment || 'BASE', primaryStatusReasons: c.reasons },
            campaignBudget: { resourceName: c.res || 'customers/1/campaignBudgets/' + c.id, amountMicros: String(Math.round(c.budget * 1e6)), explicitlyShared: !!c.shared, period: c.period || 'DAILY' },
            metrics: { costMicros: String(Math.round(((month ? c.spend : c.week) || 0) * 1e6)), searchBudgetLostImpressionShare: c.lost }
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
  w.run = () => {
    const ctx = vm.createContext(ctxBase());
    vm.runInContext(fs.readFileSync(path.join(DIR, 'pacing-approval.js'), 'utf8')
      .replace('hardCap: true', 'hardCap: ' + w.hardCap)
      .replace("campaignNameContains: ''", "campaignNameContains: '" + w.filter + "'") + '\nmain();', ctx);
  };
  w.rows = () => rowsOf(w.sheets.Proposals);
  w.changeLog = () => rowsOf(w.sheets['Change Log']);
  w.tick = (id) => { w.sheets.Proposals.cells.find((r) => r && r[8] === id)[6] = true; };
  w.budgets = () => w.rows().map((r) => r[4]);
  return w;
}
const rowsOf = (s) => s.cells.slice(1).filter((r) => r && r.some((v) => v !== ''));

// 17 Jan 2027, 7:10 AM Toronto: 16 completed days of 31, 15 days left.
const AM = Date.parse('2027-01-17T12:10:00Z');
const HOUR = 36e5;
const five = () => [1, 2, 3, 4, 5].map((i) => ({ id: String(i), name: 'C' + i, budget: 80, spend: 1580, week: 690 }));

// First run creates the tabs, then the cap goes in and the check runs.
function ready(campaigns, cap, extra) {
  const w = world(Object.assign({ now: AM, campaigns }, extra));
  w.run();
  w.sheets.Settings.cells[1][1] = cap; w.sheets.Settings.cells[2][1] = '';
  w.mail = []; w.queries = []; w.run();
  return w;
}

test('first run asks for the cap and proposes nothing', () => {
  const w = world({ now: AM, campaigns: five() });
  w.run();
  assert.match(w.mail[0].subject, /Setup needed/);
  assert.strictEqual(w.rows().length, 0);
});

test('one check brings the whole account back inside the cap', () => {
  const w = ready(five(), 12000); // (12000 - 7900) / 15 = 273.33 in total
  assert.deepStrictEqual(w.budgets(), [54, 54, 54, 54, 54]);
  assert.match(w.mail[0].htmlBody, /273\.33 CAD/);
  assert.match(w.mail[0].htmlBody, /6,193\.55 CAD/);
  assert.strictEqual(w.mutations.length, 0);
});

test('spend of paused campaigns counts toward the cap', () => {
  const c = five(); c.push({ id: '9', name: 'Old', budget: 50, spend: 1500, status: 'PAUSED' });
  const w = ready(c, 12000); // (12000 - 9400) / 15 = 173.33
  assert.deepStrictEqual(w.budgets(), [34, 34, 34, 34, 34]);
});

test('ticked rows are applied once by the next run, others change nothing', () => {
  const w = ready(five(), 12000);
  w.tick('2'); w.now += HOUR; w.run();
  assert.deepStrictEqual(JSON.parse(JSON.stringify(w.mutations)), [{ campaignBudgetOperation: {
    update: { resourceName: 'customers/1/campaignBudgets/2', amountMicros: 54000000 }, updateMask: 'amount_micros' } }]);
  assert.strictEqual(w.rows()[1][7], 'APPLIED');
  assert.strictEqual(w.changeLog()[0][4], 'APPLIED');
  w.now += HOUR; w.run();
  assert.strictEqual(w.mutations.length, 1);
  assert.strictEqual(w.mail.length, 2);
});

test('only a real tick counts as approval', () => {
  for (const v of ['yes', 'TRUE', 1, '']) {
    const w = ready(five(), 12000);
    w.sheets.Proposals.cells[1][6] = v; w.now += HOUR; w.run();
    assert.strictEqual(w.mutations.length, 0);
  }
});

test('the check runs once a day and not before the chosen hour', () => {
  const w = ready(five(), 12000);
  w.now += HOUR; w.run();
  assert.strictEqual(w.mail.length, 1);
  w.now = AM + 18 * HOUR; w.run(); // 1 AM the next day
  assert.strictEqual(w.mail.length, 1);
  w.now = AM + 24 * HOUR; w.run();
  assert.strictEqual(w.mail.length, 2);
  assert.strictEqual(w.rows()[0][0], '2027-01-18');
  assert.strictEqual(w.changeLog()[0][4], 'NOT APPROVED');
});

test('a tick from yesterday is never applied', () => {
  const w = ready(five(), 12000);
  w.tick('1'); w.now = AM + 18 * HOUR; w.run();
  assert.strictEqual(w.mutations.length, 0);
  w.now = AM + 24 * HOUR; w.run();
  assert.strictEqual(w.mutations.length, 0);
  assert.match(w.changeLog()[0][4], /EXPIRED/);
  assert.strictEqual(w.rows()[0][6], false);
});

test('after the cut is applied, the next day asks for nothing more', () => {
  const w = ready(five(), 12000);
  five().forEach((c) => w.tick(c.id)); w.now += HOUR; w.run();
  w.campaigns.forEach((c) => { c.spend += 54; }); w.now = AM + 24 * HOUR; w.run();
  assert.strictEqual(w.rows().length, 0);
  assert.match(w.mail.at(-1).subject, /\[OK\]/);
});

test('without a hard cap, high budgets with normal spend are left alone', () => {
  const c = () => [{ id: '1', name: 'A', budget: 1000, spend: 6000, week: 2500 }];
  assert.strictEqual(ready(c(), 12000, { hardCap: false }).rows().length, 0);
  assert.deepStrictEqual(ready(c(), 12000).budgets(), [400]);
  const fast = [{ id: '1', name: 'A', budget: 1000, spend: 6000, week: 3500 }];
  assert.deepStrictEqual(ready(fast, 12000, { hardCap: false }).budgets(), [400]);
});

test('raises need a budget limit, enough days, and stay within 20 percent', () => {
  const c = (x) => [Object.assign({ id: '1', name: 'A', budget: 100, spend: 1600, week: 700 }, x)];
  assert.deepStrictEqual(ready(c({ lost: 0.3 }), 6000).budgets(), [120]);
  assert.deepStrictEqual(ready(c({ reasons: ['BUDGET_CONSTRAINED'] }), 6000).budgets(), [120]);
  const w = ready(c({ lost: 0.02 }), 6000);
  assert.strictEqual(w.rows().length, 0);
  assert.match(w.mail[0].htmlBody, /More budget will not help/);
  const early = Date.parse('2027-01-05T12:10:00Z');
  assert.strictEqual(ready(c({ lost: 0.3, spend: 400 }), 6000, { now: early }).rows().length, 0);
});

test('raises never plan past the cap', () => {
  for (let cap = 3200; cap < 9000; cap += 137) {
    for (const hardCap of [true, false]) {
      const c = [100, 40, 15.5].map((b, i) => ({ id: String(i + 1), name: 'C' + i, budget: b, spend: b * 14, week: b * 6, lost: 0.4 }));
      const w = ready(c, cap, { hardCap });
      const next = Object.fromEntries(c.map((x) => [x.id, x.budget]));
      w.rows().forEach((r) => { next[r[8]] = r[4]; assert.ok(r[4] <= r[3] * 1.2 + 1e-9); });
      const spent = c.reduce((t, x) => t + x.spend, 0);
      if (hardCap && w.rows().length && spent < cap && !/cannot keep the cap/.test(w.mail[0].htmlBody)) {
        const end = spent + 15 * Object.values(next).reduce((a, b) => a + b, 0);
        assert.ok(end <= cap + 0.01, `${cap} ends at ${end}`);
      }
    }
  }
});

test('shared and total budgets are counted but not changed', () => {
  const c = [{ id: '1', name: 'A', budget: 100, spend: 1600, week: 700 },
    { id: '2', name: 'S1', budget: 100, spend: 800, week: 350, shared: true, res: 'r/9' },
    { id: '3', name: 'S2', budget: 100, spend: 800, week: 350, shared: true, res: 'r/9' },
    { id: '4', name: 'T', budget: 3000, spend: 300, week: 140, period: 'CUSTOM_PERIOD' }];
  const w = ready(c, 6000); // 2500 / 15 = 166.67, less 100 shared and 20 total
  assert.deepStrictEqual(w.rows().map((r) => [r[8], r[4]]), [['1', 46]]);
  assert.match(w.mail[0].htmlBody, /Not changed by this script/);
});

test('an experiment that shares its budget is proposed once, under the original', () => {
  const c = [{ id: '2', name: 'A trial', budget: 100, spend: 700, week: 350, res: 'r/1', experiment: 'SEARCH_CUSTOM' },
    { id: '1', name: 'A', budget: 100, spend: 900, week: 350, res: 'r/1' }];
  const w = ready(c, 2500);
  assert.deepStrictEqual(w.rows().map((r) => [r[8], r[1], r[4]]), [['1', 'A', 60]]);
});

test('a spent cap goes to the minimum and says to pause by hand', () => {
  const w = ready(five(), 7000);
  assert.deepStrictEqual(w.budgets(), [5, 5, 5, 5, 5]);
  assert.match(w.mail[0].htmlBody, /Pause campaigns by hand/);
});

test('approved rows are skipped when something changed', () => {
  const cases = [
    [(w) => { w.campaigns[0].budget = 150; }, /Someone changed it/],
    [(w) => { w.campaigns[0].status = 'PAUSED'; }, /not enabled/],
    [(w) => { w.campaigns[0].shared = true; }, /shared/],
    [(w) => { w.campaigns[0].res = 'r/99'; }, /different budget/],
    [(w) => { w.campaigns.shift(); }, /not found/],
    [(w) => { w.sheets.Proposals.cells[1][4] = 500; }, /larger than the limit/],
    [(w) => { w.sheets.Proposals.cells[1][4] = ''; }, /Invalid amount/]
  ];
  for (const [change, why] of cases) {
    const w = ready(five(), 12000);
    w.tick('1'); change(w); w.now += HOUR; w.run();
    assert.strictEqual(w.mutations.length, 0);
    assert.match(w.changeLog()[0][4], why);
    assert.match(w.mail.at(-1).subject, /Check needed/);
  }
});

test('a Google Ads error is reported and not logged as applied', () => {
  const w = ready(five(), 12000, { mutateError: 'BUDGET_ERROR' });
  w.tick('1'); w.now += HOUR; w.run();
  assert.strictEqual(w.changeLog()[0][4], 'NOT APPLIED: BUDGET_ERROR');
  assert.strictEqual(w.changeLog()[0][3], 80);
});

test('preview changes no budgets, rows or email', () => {
  const w = ready(five(), 12000);
  w.tick('1'); w.mail = []; w.preview = true; w.run();
  assert.strictEqual(w.mutations.length + w.mail.length + w.changeLog().length, 0);
  assert.strictEqual(w.rows()[0][6], true);
  assert.ok(w.log.some((l) => /WOULD APPLY/.test(l)));
});

test('the name filter limits spend and changes to matching campaigns', () => {
  const c = five(); c[0].name = 'UK | A';
  const w = ready(c, 2000, { filter: 'UK |' }); // (2000 - 1580) / 15 = 28
  assert.deepStrictEqual(w.rows().map((r) => [r[8], r[4]]), [['1', 28]]);
});

test('month edges use the account time zone', () => {
  // 1 Oct 9 AM in Sydney is still 30 Sep in Los Angeles.
  const now = Date.parse('2026-09-30T23:00:00Z');
  const la = ready(five(), 12000, { now, tz: 'America/Los_Angeles' });
  assert.match(la.queries[1], /'2026-09-01' AND '2026-09-29'/);
  const syd = ready(five(), 12000, { now, tz: 'Australia/Sydney' });
  assert.strictEqual(syd.queries.length, 2);
  assert.match(syd.queries[1], /'2026-09-24' AND '2026-09-30'/);
});

test('text in the cap cell is refused instead of guessed', () => {
  assert.match(ready(five(), '12.000').mail[0].subject, /Setup needed/);
});

test('date cells returned as dates still work', () => {
  const w = ready(five(), 12000);
  w.tick('1');
  w.sheets.Proposals.cells[1][0] = new Date('2027-01-17T05:00:00Z');
  w.sheets.Settings.cells[2][1] = new Date('2027-01-17T05:00:00Z');
  w.now += HOUR; w.run();
  assert.strictEqual(w.mutations.length, 1);
  assert.strictEqual(w.mail.length, 2);
});

test('odd campaign names are safe in the sheet and email', () => {
  const c = five(); c[0].name = '=HYPERLINK("x") <b>\'q\'</b>';
  const w = ready(c, 12000);
  assert.ok(!w.mail[0].htmlBody.includes('<b>\'q'));
  assert.strictEqual(w.rows()[0][1], c[0].name);
});

test('short sheets grow when more rows are needed', () => {
  const c = Array.from({ length: 30 }, (_, i) => ({ id: String(100 + i), name: 'C' + i, budget: 100, spend: 1800, week: 700 }));
  const w = ready(c, 70000, { maxRows: 5 });
  assert.strictEqual(w.rows().length, 30);
  c.forEach((x) => w.tick(x.id)); w.now += HOUR; w.run();
  assert.strictEqual(w.mutations.length, 30);
});

test('changed headers stop the script instead of misreading columns', () => {
  const w = ready(five(), 12000);
  w.sheets.Proposals.cells[0][4] = 'Other';
  assert.throws(() => w.run(), /headers/);
});
