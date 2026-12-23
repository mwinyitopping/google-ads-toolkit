/**
 * PACING WITH APPROVAL
 * Schedule: Hourly.
 *
 * Every run:   applies the budget changes a person has ticked today.
 * Once a day:  compares the whole month's spend with your cap, proposes
 *              budget changes in a Google Sheet and sends an email.
 *
 * Nothing changes in Google Ads until someone ticks the Approve box.
 */

const CONFIG = {
  email: 'YOUR_EMAIL',
  sheetUrl: 'YOUR_GOOGLE_SHEET_URL',

  // Leave empty for the whole account. Or give part of a campaign name, such
  // as 'UK |', to pace only those campaigns. Use a separate sheet for each.
  campaignNameContains: '',

  // true:  budgets are cut as soon as they COULD pass the cap if every one
  //        were spent in full. Use this when the cap must never be passed.
  // false: budgets are cut when the last 7 days of spend are heading past the
  //        cap. Use this when budgets are set high on purpose and a target
  //        CPA or target ROAS controls the spend.
  hardCap: true,

  // House defaults, not Google rules. Change them to suit the account.
  checkHour: 7,            // first run at or after this hour does the check
  underpace: 0.90,         // propose raises when heading below 90% of the cap
  maxIncrease: 0.20,       // largest raise in one day
  lostBudgetShare: 0.15,   // Search lost IS (budget) that counts as limited
  minDailyBudget: 5,       // a cut never goes below this
  minDaysBeforeRaise: 7    // full days needed before a raise is proposed
};

const TAB_SETTINGS = 'Settings';
const TAB_PROPOSALS = 'Proposals';
const TAB_LOG = 'Change Log';
const SETTINGS_HEADERS = ['Setting', 'Value'];
const PROPOSAL_HEADERS = ['Date', 'Campaign', 'Why', 'Current Daily Budget',
  'New Daily Budget', 'Change %', 'Approve', 'Result', 'Campaign ID',
  'Budget Resource'];
const LOG_HEADERS = ['Timestamp', 'Campaign', 'Previous Budget', 'New Budget',
  'Result', 'Campaign ID'];

function main() {
  const isPreview = AdsApp.getExecutionInfo().isPreview();
  const account = AdsApp.currentAccount();
  const cal = getCalendar(new Date(), account.getTimeZone());
  const ss = SpreadsheetApp.openByUrl(CONFIG.sheetUrl);
  const ctx = {
    isPreview: isPreview,
    cal: cal,
    currency: account.getCurrencyCode(),
    accountName: account.getName(),
    sheetTimeZone: ss.getSpreadsheetTimeZone(),
    settings: getOrCreateTab(ss, TAB_SETTINGS, SETTINGS_HEADERS),
    proposals: getOrCreateTab(ss, TAB_PROPOSALS, PROPOSAL_HEADERS),
    log: getOrCreateTab(ss, TAB_LOG, LOG_HEADERS)
  };
  const settings = readSettings(ctx);

  applyApproved(ctx);

  const due = cal.hour >= CONFIG.checkHour && settings.lastCheck !== cal.today;
  if (isPreview || due) dailyCheck(ctx, settings);
}

// Dates

// All dates come from the account's time zone. Plain Date methods in Google
// Ads scripts use Pacific time, which gives the wrong day in other zones.
function getCalendar(now, timeZone) {
  const today = Utilities.formatDate(now, timeZone, 'yyyy-MM-dd');
  const parts = today.split('-').map(Number);
  const day = function (offset) {
    return new Date(Date.UTC(parts[0], parts[1] - 1, parts[2] + offset))
      .toISOString().slice(0, 10);
  };
  const daysInMonth = new Date(Date.UTC(parts[0], parts[1], 0)).getUTCDate();
  return {
    today: today,
    timestamp: Utilities.formatDate(now, timeZone, 'yyyy-MM-dd HH:mm'),
    hour: Number(Utilities.formatDate(now, timeZone, 'HH')),
    daysInMonth: daysInMonth,
    completedDays: parts[2] - 1,
    daysLeft: daysInMonth - parts[2] + 1, // counting today
    monthStart: today.slice(0, 8) + '01',
    yesterday: day(-1),
    weekAgo: day(-7)
  };
}

// The daily check

function dailyCheck(ctx, settings) {
  if (!(settings.cap > 0)) {
    const text = 'Enter the monthly cap in the ' + TAB_SETTINGS + ' tab.';
    console.log(text);
    if (!ctx.isPreview) {
      send(ctx, '[Setup needed] Monthly cap missing', '<p>' + text + '</p>');
      setLastCheck(ctx);
    }
    return;
  }
  const data = fetchData(ctx.cal);
  const plan = makePlan(data, settings.cap, ctx.cal, CONFIG);
  if (ctx.isPreview) {
    console.log(plan.summary);
    plan.rows.forEach(function (r) {
      console.log('WOULD PROPOSE | ' + r.name + ' | ' + r.budget + ' to ' +
        r.newBudget);
    });
    console.log('Preview: no proposals written, no budget changed, no email.');
    return;
  }
  replaceProposals(ctx, plan.rows);
  sendPlan(ctx, settings.cap, plan);
  setLastCheck(ctx);
}

function included(name) {
  return !CONFIG.campaignNameContains ||
    String(name).indexOf(CONFIG.campaignNameContains) !== -1;
}

// AdsApp.search covers every campaign type. AdsApp.campaigns() leaves out
// video and shopping campaigns.
function fetchData(cal) {
  const groups = {}; // one entry per budget, because budgets can be shared
  const groupOf = {};
  each(AdsApp.search(
    'SELECT campaign.id, campaign.name, campaign.experiment_type, ' +
    'campaign.primary_status_reasons, campaign_budget.resource_name, ' +
    'campaign_budget.amount_micros, campaign_budget.explicitly_shared, ' +
    'campaign_budget.period FROM campaign ' +
    "WHERE campaign.status = 'ENABLED'"), function (row) {
    if (!included(row.campaign.name)) return;
    const b = row.campaignBudget || {};
    const key = b.resourceName || '';
    const g = groups[key] = groups[key] || {
      resource: key,
      budget: Number(b.amountMicros || 0) / 1e6,
      daily: (b.period || 'DAILY') === 'DAILY',
      shared: b.explicitlyShared === true,
      id: String(row.campaign.id),
      name: row.campaign.name,
      recent: 0,
      limited: false
    };
    // Name the group after the original campaign, not after its experiment.
    if ((row.campaign.experimentType || 'BASE') === 'BASE') {
      g.id = String(row.campaign.id);
      g.name = row.campaign.name;
    }
    if ((row.campaign.primaryStatusReasons || [])
      .indexOf('BUDGET_CONSTRAINED') !== -1) g.limited = true;
    groupOf[String(row.campaign.id)] = g;
  });

  // No status filter: a campaign paused on the 10th still spent money.
  let spend = 0;
  if (cal.completedDays > 0) {
    each(AdsApp.search(
      'SELECT campaign.id, campaign.name, metrics.cost_micros, ' +
      'metrics.search_budget_lost_impression_share FROM campaign ' +
      "WHERE segments.date BETWEEN '" + cal.monthStart + "' AND '" +
      cal.yesterday + "'"), function (row) {
      if (!included(row.campaign.name)) return;
      const m = row.metrics || {};
      spend += Number(m.costMicros || 0) / 1e6;
      const g = groupOf[String(row.campaign.id)];
      if (g && Number(m.searchBudgetLostImpressionShare || 0) >
          CONFIG.lostBudgetShare) g.limited = true;
    });
  }
  each(AdsApp.search(
    'SELECT campaign.id, metrics.cost_micros FROM campaign ' +
    "WHERE segments.date BETWEEN '" + cal.weekAgo + "' AND '" +
    cal.yesterday + "'"), function (row) {
    const g = groupOf[String(row.campaign.id)];
    if (g) g.recent += Number((row.metrics || {}).costMicros || 0) / 1e6 / 7;
  });
  return {
    spend: spend,
    groups: Object.keys(groups).map(function (k) { return groups[k]; })
  };
}

// Google paces a changed budget over the calendar days left in the month, so
// "cap minus spend, divided by days left" is the total that lands on the cap.
function makePlan(data, cap, cal, cfg) {
  const sum = function (list, pick) {
    return list.reduce(function (t, x) { return t + pick(x); }, 0);
  };
  data.groups.forEach(function (g) {
    g.canChange = g.daily && !g.shared && g.budget > 0;
    // What this budget is expected to use per day.
    if (!g.daily) g.draw = g.recent;
    else g.draw = cfg.hardCap ? g.budget : Math.min(g.budget, g.recent);
  });
  const mine = data.groups.filter(function (g) { return g.canChange; });
  const others = data.groups.filter(function (g) { return !g.canChange; });
  const drawAll = sum(data.groups, function (g) { return g.draw; });
  const p = {
    spend: data.spend,
    evenPace: cap * cal.completedDays / cal.daysInMonth,
    needed: Math.max(0, (cap - data.spend) / cal.daysLeft),
    budgets: sum(data.groups, function (g) { return g.daily ? g.budget : 0; }),
    forecast: data.spend + drawAll * cal.daysLeft,
    rows: [],
    notes: []
  };
  if (others.length) {
    p.notes.push('Not changed by this script, because the budget is shared or ' +
      'is a campaign total: ' +
      others.map(function (g) { return g.name; }).join(', ') + '.');
  }

  if (p.forecast > cap + 0.005) {
    const room = p.needed - sum(others, function (g) { return g.draw; });
    const news = shareOut(mine, room, cfg.minDailyBudget);
    mine.forEach(function (g, i) {
      const amount = roundDown(news[i]);
      if (amount < g.budget && amount > 0) {
        p.rows.push(proposal(g, amount, 'Heading past the monthly cap'));
      }
    });
    const after = sum(mine, function (g) {
      const row = p.rows.filter(function (r) { return r.id === g.id; })[0];
      return row ? row.newBudget : g.budget;
    });
    if (data.spend >= cap) {
      p.notes.push('The cap is already spent. Lower budgets still spend. ' +
        'Pause campaigns by hand to stop.');
    } else if (after > room + 0.005) {
      p.notes.push('These cuts alone cannot keep the cap, because budgets ' +
        'are at the minimum or are not changed by this script. Decide by ' +
        'hand what to pause.');
    }
  } else if (p.forecast < cap * cfg.underpace &&
      cal.completedDays >= cfg.minDaysBeforeRaise) {
    const limited = mine.filter(function (g) { return g.limited; });
    const total = sum(limited, function (g) { return g.budget; });
    const extra = p.needed - drawAll;
    limited.forEach(function (g) {
      const amount = roundDown(Math.min(g.budget * (1 + cfg.maxIncrease),
        g.budget + extra * g.budget / total));
      if (amount > g.budget) {
        p.rows.push(proposal(g, amount, 'Below the cap and limited by budget'));
      }
    });
    if (!p.rows.length) {
      p.notes.push('Spend is heading below the cap, but no campaign that can ' +
        'be changed is held back by its budget. More budget will not help. ' +
        'Check bid targets, ad rank, disapprovals, targeting and tracking.');
    }
  }
  p.summary = 'Spent ' + money(data.spend, '') + ' of ' + money(cap, '') +
    '. Budgets that land on the cap: ' + money(p.needed, '') +
    ' a day in total. Now: ' + money(p.budgets, '') + '.';
  return p;
}

function proposal(g, amount, why) {
  return { id: g.id, name: g.name, resource: g.resource, budget: g.budget,
    newBudget: amount, why: why };
}

// Splits an amount in proportion to what each budget uses, without raising
// any budget and without going below the minimum.
function shareOut(groups, amount, minimum) {
  const at = function (scale) {
    return groups.map(function (g) {
      const weight = Math.max(g.draw, g.budget * 0.01);
      return Math.min(g.budget, Math.max(Math.min(minimum, g.budget),
        weight * scale));
    });
  };
  let low = 0;
  let high = 100;
  for (let i = 0; i < 60; i += 1) {
    const mid = (low + high) / 2;
    const total = at(mid).reduce(function (t, x) { return t + x; }, 0);
    if (total > amount) high = mid; else low = mid;
  }
  return at(low);
}

// Whole units for normal budgets, cents for very small ones.
function roundDown(x) {
  return x >= 20 ? Math.floor(x + 1e-6) : Math.floor(x * 100 + 1e-6) / 100;
}

// Applying approved rows

function applyApproved(ctx) {
  const rows = readProposals(ctx);
  const open = rows.filter(function (r) {
    return r.date === ctx.cal.today && r.approved && !r.result;
  });
  if (!open.length) return;
  const live = fetchLiveBudgets(open);
  open.forEach(function (r) {
    const problem = whyNot(r, live[r.id]);
    if (ctx.isPreview) {
      console.log((problem ? 'WOULD SKIP' : 'WOULD APPLY') + ' | ' + r.name +
        ' | ' + r.budget + ' to ' + r.newBudget + ' | ' + problem);
      return;
    }
    const error = problem || setBudget(r.resource, r.newBudget);
    r.result = error ? 'NOT APPLIED: ' + error : 'APPLIED';
    // Written row by row, so a crash cannot hide a change already made.
    ctx.proposals.getRange(r.row, 8).setValues([[r.result]]);
    logRow(ctx, r, error ? r.budget : r.newBudget);
  });
  if (ctx.isPreview) return;
  const failed = open.filter(function (r) { return r.result !== 'APPLIED'; });
  send(ctx, (failed.length ? '[Check needed] ' : '[Done] ') +
    (open.length - failed.length) + ' budget change(s) applied',
  table(['Campaign', 'Before', 'Approved', 'Result'], open.map(function (r) {
    return [r.name, money(r.budget, ctx.currency),
      money(r.newBudget, ctx.currency), r.result];
  })));
}

// Returns the reason a ticked row must not be applied, or an empty string.
function whyNot(r, live) {
  if (!(r.budget > 0) || !(r.newBudget > 0)) return 'Invalid amount.';
  if (!live) return 'Campaign not found.';
  if (live.status !== 'ENABLED') return 'Campaign is not enabled.';
  if (live.period !== 'DAILY') return 'Campaign uses a total budget.';
  if (live.shared) return 'Budget is now shared.';
  if (live.resource !== r.resource) return 'Campaign has a different budget.';
  if (Math.abs(live.budget - r.budget) >= 0.005) {
    return 'The live budget is ' + live.budget.toFixed(2) +
      '. Someone changed it.';
  }
  if (r.newBudget > r.budget * (1 + CONFIG.maxIncrease) + 0.005) {
    return 'The raise is larger than the limit in CONFIG.';
  }
  return '';
}

function fetchLiveBudgets(rows) {
  const live = {};
  const ids = rows.map(function (r) { return r.id; })
    .filter(function (id) { return /^\d+$/.test(id); });
  if (!ids.length) return live;
  each(AdsApp.search(
    'SELECT campaign.id, campaign.status, campaign_budget.resource_name, ' +
    'campaign_budget.amount_micros, campaign_budget.explicitly_shared, ' +
    'campaign_budget.period FROM campaign WHERE campaign.id IN (' +
    ids.join(', ') + ')'), function (row) {
    const b = row.campaignBudget || {};
    live[String(row.campaign.id)] = {
      status: row.campaign.status,
      resource: b.resourceName || '',
      budget: Number(b.amountMicros || 0) / 1e6,
      shared: b.explicitlyShared === true,
      period: b.period || 'DAILY'
    };
  });
  return live;
}

// Returns an error message, or an empty string when the change was applied.
function setBudget(resourceName, amount) {
  const result = AdsApp.mutate({
    campaignBudgetOperation: {
      update: {
        resourceName: resourceName,
        amountMicros: Math.round(amount * 100) * 10000
      },
      updateMask: 'amount_micros'
    }
  });
  if (result.isSuccessful()) return '';
  return result.getErrorMessages().join('; ') || 'Unknown error';
}

// Sheet

function getOrCreateTab(ss, name, headers) {
  let sheet = ss.getSheetByName(name);
  if (!sheet) sheet = ss.insertSheet(name);
  if (sheet.getLastRow() === 0) {
    sheet.getRange(1, 1, 1, headers.length).setValues([headers])
      .setFontWeight('bold');
    if (name === TAB_SETTINGS) {
      sheet.getRange(2, 1, 2, 2)
        .setValues([['Monthly cap', ''], ['Last check', '']]);
    }
  }
  const found = sheet.getRange(1, 1, 1, headers.length).getValues()[0];
  if (found.join('|') !== headers.join('|')) {
    throw new Error('The headers in tab "' + name + '" do not match. ' +
      'Expected: ' + headers.join(', '));
  }
  return sheet;
}

function readSettings(ctx) {
  const v = ctx.settings.getRange(2, 1, 2, 2).getValues();
  if (v[0][0] !== 'Monthly cap' || v[1][0] !== 'Last check') {
    throw new Error('Rows 2 and 3 of the ' + TAB_SETTINGS +
      ' tab must be "Monthly cap" and "Last check".');
  }
  // Only a real number counts. Text such as "12.000" could mean 12 or 12000.
  return {
    cap: typeof v[0][1] === 'number' ? v[0][1] : 0,
    lastCheck: dateText(v[1][1], ctx.sheetTimeZone)
  };
}

function setLastCheck(ctx) {
  ctx.settings.getRange(3, 2).setNumberFormat('@').setValues([[ctx.cal.today]]);
}

function readProposals(ctx) {
  const last = ctx.proposals.getLastRow();
  if (last < 2) return [];
  return ctx.proposals.getRange(2, 1, last - 1, PROPOSAL_HEADERS.length)
    .getValues().map(function (v, i) {
      return {
        row: i + 2,
        date: dateText(v[0], ctx.sheetTimeZone),
        name: String(v[1]),
        budget: Number(v[3]),
        newBudget: Number(v[4]),
        approved: v[6] === true,
        result: String(v[7]).trim(),
        id: String(v[8]).trim(),
        resource: String(v[9]).trim()
      };
    }).filter(function (r) { return r.id; });
}

// Logs rows nobody applied, then writes today's proposals.
function replaceProposals(ctx, rows) {
  readProposals(ctx).forEach(function (r) {
    if (r.result) return; // already logged
    r.result = r.approved ? 'EXPIRED: ticked after the last run of the day'
      : 'NOT APPROVED';
    logRow(ctx, r, r.budget);
  });
  const width = PROPOSAL_HEADERS.length;
  const last = ctx.proposals.getLastRow();
  if (last > 1) {
    ctx.proposals.getRange(2, 1, last - 1, width).clearContent()
      .clearDataValidations();
  }
  if (!rows.length) return;
  growTo(ctx.proposals, rows.length + 1);
  [1, 6, 9].forEach(function (col) {
    ctx.proposals.getRange(2, col, rows.length, 1).setNumberFormat('@');
  });
  ctx.proposals.getRange(2, 1, rows.length, width)
    .setValues(rows.map(function (r) {
      return [ctx.cal.today, safeText(r.name), r.why, r.budget, r.newBudget,
        percentText(r.budget, r.newBudget), false, '', r.id, r.resource];
    }));
  ctx.proposals.getRange(2, 7, rows.length, 1).setDataValidation(
    SpreadsheetApp.newDataValidation().requireCheckbox().build());
}

function logRow(ctx, r, budgetNow) {
  const row = ctx.log.getLastRow() + 1;
  growTo(ctx.log, row);
  ctx.log.getRange(row, 1).setNumberFormat('@');
  ctx.log.getRange(row, 6).setNumberFormat('@');
  ctx.log.getRange(row, 1, 1, LOG_HEADERS.length).setValues([[
    ctx.cal.timestamp, safeText(r.name), r.budget, budgetNow, r.result, r.id]]);
}

function growTo(sheet, rows) {
  const max = sheet.getMaxRows();
  if (rows > max) sheet.insertRowsAfter(max, rows - max);
}

// Sheets may hand a date cell back as a Date object instead of text.
function dateText(value, timeZone) {
  if (Object.prototype.toString.call(value) === '[object Date]') {
    return Utilities.formatDate(value, timeZone, 'yyyy-MM-dd');
  }
  return String(value).trim();
}

// Stops a campaign name that starts like a formula from running as one.
function safeText(value) {
  const s = String(value);
  return /^[=+\-@]/.test(s) ? "'" + s : s;
}

// Email

function sendPlan(ctx, cap, plan) {
  const m = function (v) { return money(v, ctx.currency); };
  let html = table(['', 'Amount'], [
    ['Monthly cap', m(cap)],
    ['Spent up to yesterday', m(plan.spend)],
    ['Even pace up to yesterday', m(plan.evenPace)],
    [CONFIG.hardCap ? 'Month end if every budget is spent in full'
      : 'Month end at the pace of the last 7 days', m(plan.forecast)],
    ['Daily budgets now, in total', m(plan.budgets)],
    ['Daily total that lands on the cap', m(plan.needed)]
  ]);
  if (plan.rows.length) {
    html += '<p><b>To apply a change, tick its Approve box today.</b> The ' +
      'next hourly run applies it. Unticked rows change nothing. <a href="' +
      escapeHtml(CONFIG.sheetUrl) + '">Open the sheet</a></p>';
    html += table(['Campaign', 'Now', 'Proposed', 'Change', 'Why'],
      plan.rows.map(function (r) {
        return [r.name, m(r.budget), m(r.newBudget),
          percentText(r.budget, r.newBudget), r.why];
      }));
  } else {
    html += '<p>No budget change proposed.</p>';
  }
  plan.notes.forEach(function (n) {
    html += '<p>' + escapeHtml(n) + '</p>';
  });
  send(ctx, plan.rows.length
    ? '[Approve] ' + plan.rows.length + ' budget change(s) proposed'
    : (plan.notes.length ? '[Read] Pacing check' : '[OK] Pacing check'), html);
}

function send(ctx, subject, body) {
  MailApp.sendEmail({
    to: CONFIG.email,
    subject: subject + ', ' + ctx.accountName + ', ' + ctx.cal.today,
    htmlBody: '<div style="font-family:Arial,sans-serif;font-size:14px">' +
      body + '</div>'
  });
}

function table(headers, rows) {
  const line = function (tag, cells) {
    return '<tr>' + cells.map(function (v) {
      return '<' + tag + ' style="border:1px solid #ccc;padding:6px;' +
        'text-align:left">' + escapeHtml(v) + '</' + tag + '>';
    }).join('') + '</tr>';
  };
  return '<table style="border-collapse:collapse">' + line('th', headers) +
    rows.map(function (r) { return line('td', r); }).join('') + '</table>';
}

function money(value, currency) {
  return (Number(value).toFixed(2).replace(/\B(?=(\d{3})+(?!\d))/g, ',') +
    ' ' + currency).trim();
}

function percentText(before, after) {
  return ((after - before) / before * 100).toFixed(1) + '%';
}

function escapeHtml(value) {
  return String(value).replace(/&/g, '&amp;').replace(/</g, '&lt;')
    .replace(/>/g, '&gt;').replace(/"/g, '&quot;').replace(/'/g, '&#39;');
}

function each(iterator, fn) {
  while (iterator.hasNext()) fn(iterator.next());
}
