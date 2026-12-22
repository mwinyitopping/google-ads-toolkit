/**
 * PACING MONITOR (script 1 of 2)
 * Suggested schedule: Daily, 7 AM hour, in the account's time zone.
 *
 * Compares month to date spend with the monthly target you set for each
 * campaign, writes recommendations to a Google Sheet and emails a summary.
 * It never changes anything in Google Ads. Script 2 applies approved rows.
 *
 * Google may start a scheduled script at any point inside the chosen hour.
 */

const CONFIG = {
  email: 'YOUR_EMAIL',
  sheetUrl: 'YOUR_GOOGLE_SHEET_URL',

  tabTargets: 'Monthly Targets',
  tabPending: 'Pending Approvals',
  tabLog: 'Change Log',

  // House defaults, not Google rules. Change them to suit the account.
  underpace: 0.85,          // below this = underpacing
  slightlyUnder: 0.92,
  slightlyOver: 1.08,
  overpace: 1.20,           // above this = overpacing
  lostBudgetShare: 0.15,    // Search lost IS (budget) that counts as capped
  maxIncrease: 0.20,        // largest increase in one recommendation
  maxDecrease: 0.20,        // largest decrease in one recommendation
  minDailyBudget: 50,       // a cut never goes below this (0 turns it off)
  minCompletedDays: 3,      // no recommendations before this many full days

  reviewDeadline: '1 PM'    // text shown in the email only
};

const TARGET_HEADERS = ['Campaign ID', 'Campaign', 'Monthly Target'];
const PENDING_HEADERS = ['Date', 'Campaign', 'Issue', 'Current Daily Budget',
  'Recommended Budget', 'Change Amount', 'Change %', 'Decision', 'Notes',
  'Campaign ID', 'Budget Resource'];
const LOG_HEADERS = ['Timestamp', 'Campaign', 'Previous Budget', 'New Budget',
  'Change %', 'Decision', 'Applied By', 'Notes', 'Campaign ID'];

function main() {
  const isPreview = AdsApp.getExecutionInfo().isPreview();
  const account = AdsApp.currentAccount();
  const currency = account.getCurrencyCode();
  const cal = getCalendar(new Date(), account.getTimeZone());

  const ss = SpreadsheetApp.openByUrl(CONFIG.sheetUrl);
  const targetSheet = getOrCreateTab(ss, CONFIG.tabTargets, TARGET_HEADERS);
  const pendingSheet = getOrCreateTab(ss, CONFIG.tabPending, PENDING_HEADERS);
  const logSheet = getOrCreateTab(ss, CONFIG.tabLog, LOG_HEADERS);

  const campaigns = fetchCampaigns(cal);
  const targets = syncTargets(targetSheet, campaigns);

  const results = campaigns.map(function (c) {
    return evaluate(c, targets[c.id], cal, CONFIG);
  });
  const flagged = results.filter(function (r) { return r.flag; });

  if (isPreview) {
    results.forEach(function (r) {
      console.log(r.name + ' | ' + r.status + ' | current ' + r.currentBudget +
        ' | recommended ' + r.recommendedBudget);
    });
    console.log('Preview: tabs and the target list were set up. ' +
      'No approval rows written, no email sent.');
    return;
  }

  updatePending(pendingSheet, logSheet, flagged, cal,
    ss.getSpreadsheetTimeZone());
  sendReport(results, flagged, cal, currency, account.getName());
}

// Dates

// All dates come from the account's time zone. Plain Date methods in Google
// Ads scripts use Pacific time, which gives the wrong day in other zones.
function getCalendar(now, timeZone) {
  const today = Utilities.formatDate(now, timeZone, 'yyyy-MM-dd');
  const parts = today.split('-').map(Number);
  const daysInMonth = new Date(Date.UTC(parts[0], parts[1], 0)).getUTCDate();
  const completedDays = parts[2] - 1;
  const pad = function (n) { return (n < 10 ? '0' : '') + n; };
  const prefix = today.slice(0, 8);
  return {
    today: today,
    timestamp: Utilities.formatDate(now, timeZone, 'yyyy-MM-dd HH:mm'),
    daysInMonth: daysInMonth,
    completedDays: completedDays,
    daysLeftIncludingToday: daysInMonth - completedDays,
    monthStart: prefix + '01',
    yesterday: completedDays > 0 ? prefix + pad(completedDays) : null
  };
}

// Google Ads data

// AdsApp.search covers every campaign type. AdsApp.campaigns() leaves out
// video and shopping campaigns.
function fetchCampaigns(cal) {
  const list = [];
  const byId = {};
  const settings = AdsApp.search(
    'SELECT campaign.id, campaign.name, campaign.advertising_channel_type, ' +
    'campaign.primary_status_reasons, campaign_budget.resource_name, ' +
    'campaign_budget.amount_micros, campaign_budget.explicitly_shared, ' +
    'campaign_budget.period FROM campaign ' +
    "WHERE campaign.status = 'ENABLED' AND campaign.experiment_type = 'BASE'");
  while (settings.hasNext()) {
    const row = settings.next();
    const budget = row.campaignBudget || {};
    const c = {
      id: String(row.campaign.id),
      name: row.campaign.name,
      type: row.campaign.advertisingChannelType,
      statusReasons: row.campaign.primaryStatusReasons || [],
      budgetResource: budget.resourceName || '',
      budget: Number(budget.amountMicros || 0) / 1e6,
      shared: budget.explicitlyShared === true,
      period: budget.period || 'DAILY',
      spend: 0,
      lostBudget: null
    };
    list.push(c);
    byId[c.id] = c;
  }
  if (cal.yesterday) {
    const metrics = AdsApp.search(
      'SELECT campaign.id, metrics.cost_micros, ' +
      'metrics.search_budget_lost_impression_share FROM campaign ' +
      "WHERE campaign.status = 'ENABLED' AND segments.date BETWEEN '" +
      cal.monthStart + "' AND '" + cal.yesterday + "'");
    while (metrics.hasNext()) {
      const row = metrics.next();
      const c = byId[String(row.campaign.id)];
      if (!c) continue;
      const m = row.metrics || {};
      c.spend = Number(m.costMicros || 0) / 1e6;
      if (m.searchBudgetLostImpressionShare !== undefined &&
          m.searchBudgetLostImpressionShare !== null) {
        c.lostBudget = Number(m.searchBudgetLostImpressionShare);
      }
    }
  }
  return list;
}

// Pacing rules

function evaluate(c, target, cal, cfg) {
  const r = {
    id: c.id, name: c.name, type: c.type, budgetResource: c.budgetResource,
    currentBudget: c.budget, recommendedBudget: c.budget, spend: c.spend,
    target: target || null, pace: null, status: '', issue: '', flag: false
  };

  if (c.period !== 'DAILY') {
    r.status = 'TOTAL BUDGET';
    r.issue = 'Uses a campaign total budget. Google paces it to the end date.';
    return r;
  }
  if (!target) {
    r.status = 'NO TARGET';
    r.issue = 'Add a monthly target in the ' + cfg.tabTargets + ' tab.';
    return r;
  }
  if (cal.completedDays < cfg.minCompletedDays) {
    r.status = 'TOO EARLY';
    r.issue = 'Fewer than ' + cfg.minCompletedDays + ' completed days.';
    return r;
  }

  const expected = target * cal.completedDays / cal.daysInMonth;
  r.pace = c.spend / expected;
  // Google paces a changed budget over the calendar days left in the month,
  // so this is the daily budget that lands on the target.
  const needed = (target - c.spend) / cal.daysLeftIncludingToday;
  const pct = (r.pace * 100).toFixed(1) + '%';

  if (r.pace > cfg.overpace) {
    if (c.shared) return flagShared(r, 'OVERPACING', pct);
    if (needed >= c.budget) {
      r.status = 'OVERPACING, BUDGET ALREADY LOW ENOUGH';
      r.issue = 'At ' + pct + ' of expected spend, but the current budget ' +
        'already lands on or under the target.';
      return r;
    }
    const lowest = Math.ceil(c.budget * (1 - cfg.maxDecrease));
    // min() stops the floor from ever raising a budget on a cut.
    const floor = Math.min(cfg.minDailyBudget, c.budget);
    const rec = Math.max(Math.ceil(needed), lowest, floor);
    r.flag = true;
    if (rec < c.budget) {
      r.recommendedBudget = rec;
      r.status = 'OVERPACING';
      r.issue = 'At ' + pct + ' of expected spend. Reduce the daily budget.';
    } else {
      r.status = 'OVERPACING, INVESTIGATE';
      r.issue = 'At ' + pct + ' of expected spend, but the budget is at the ' +
        'floor or the cut is under one currency unit. Decide by hand.';
    }
    if (c.spend >= target) {
      r.issue += ' The monthly target is already spent: decide whether to pause.';
    }
    return r;
  }

  if (r.pace < cfg.underpace) {
    const lost = c.lostBudget !== null && c.lostBudget > cfg.lostBudgetShare;
    const capped = lost || c.statusReasons.indexOf('BUDGET_CONSTRAINED') !== -1;
    if (!capped) {
      r.flag = true;
      r.status = 'UNDERPACING, INVESTIGATE';
      r.issue = 'At ' + pct + ' of expected spend and not limited by budget. ' +
        'Check bid target, ad rank, targeting, policy status and tracking.';
      return r;
    }
    if (c.shared) return flagShared(r, 'UNDERPACING', pct);
    if (needed <= c.budget) {
      r.status = 'UNDERPACING, BUDGET ALREADY HIGH ENOUGH';
      r.issue = 'At ' + pct + ' of expected spend, but the current budget ' +
        'already covers the rest of the target.';
      return r;
    }
    const highest = Math.floor(c.budget * (1 + cfg.maxIncrease));
    const rec = Math.min(Math.floor(needed), highest);
    r.flag = true;
    if (rec > c.budget) {
      r.recommendedBudget = rec;
      r.status = 'UNDERPACING, CAPPED';
      r.issue = 'At ' + pct + ' of expected spend and limited by budget. ' +
        'Increase the daily budget.';
    } else {
      r.status = 'UNDERPACING, INVESTIGATE';
      r.issue = 'At ' + pct + ' of expected spend and limited by budget, but ' +
        'the allowed increase is under one currency unit. Decide by hand.';
    }
    return r;
  }

  if (r.pace > cfg.slightlyOver) r.status = 'SLIGHTLY OVER';
  else if (r.pace < cfg.slightlyUnder) r.status = 'SLIGHTLY UNDER';
  else r.status = 'ON PACE';
  return r;
}

function flagShared(r, label, pct) {
  r.flag = true;
  r.status = label + ', SHARED BUDGET';
  r.issue = 'At ' + pct + ' of expected spend on a shared budget. A change ' +
    'would affect every campaign that uses it. Decide by hand.';
  return r;
}

// Sheet

function getOrCreateTab(ss, name, headers) {
  let sheet = ss.getSheetByName(name);
  if (!sheet) sheet = ss.insertSheet(name);
  if (sheet.getLastRow() === 0) {
    sheet.getRange(1, 1, 1, headers.length).setValues([headers])
      .setFontWeight('bold');
  } else {
    const found = sheet.getRange(1, 1, 1, headers.length).getValues()[0];
    if (found.join('|') !== headers.join('|')) {
      throw new Error('The headers in tab "' + name + '" do not match. ' +
        'Expected: ' + headers.join(', '));
    }
  }
  return sheet;
}

// Adds new campaigns to the targets tab and returns {campaignId: target}.
function syncTargets(sheet, campaigns) {
  const targets = {};
  const known = {};
  const last = sheet.getLastRow();
  if (last > 1) {
    sheet.getRange(2, 1, last - 1, 3).getValues().forEach(function (row) {
      const id = String(row[0]).trim();
      if (!id) return;
      known[id] = true;
      const value = typeof row[2] === 'number'
        ? row[2] : Number(String(row[2]).replace(/[^0-9.]/g, ''));
      if (value > 0) targets[id] = value;
    });
  }
  const added = campaigns.filter(function (c) { return !known[c.id]; })
    .map(function (c) { return [c.id, safeText(c.name), '']; });
  if (added.length) writeRows(sheet, last + 1, added, [1]);
  return targets;
}

function updatePending(pendingSheet, logSheet, flagged, cal, sheetTimeZone) {
  const last = pendingSheet.getLastRow();
  const width = PENDING_HEADERS.length;
  const old = last > 1
    ? pendingSheet.getRange(2, 1, last - 1, width).getValues() : [];
  const keep = [];
  const decided = {};
  const expired = [];

  old.forEach(function (row) {
    if (!String(row[9]).trim()) return;
    const decision = String(row[7]).trim().toUpperCase();
    if (rowDate(row[0], sheetTimeZone) === cal.today) {
      if (decision === 'APPROVE' || decision === 'REJECT') {
        row[0] = cal.today;
        row[1] = safeText(row[1]);
        row[9] = String(row[9]).trim();
        keep.push(row);
        decided[row[9]] = true;
      }
      return; // today's undecided rows are replaced with fresh numbers
    }
    if (decision === 'APPROVE') {
      expired.push([cal.timestamp, safeText(row[1]), row[3], row[3], '0.0%',
        'EXPIRED, NOT APPLIED', 'Pacing monitor',
        'Approved after the execution run on ' + rowDate(row[0], sheetTimeZone),
        String(row[9]).trim()]);
    }
  });

  const fresh = flagged.filter(function (r) { return !decided[r.id]; })
    .map(function (r) {
      const diff = r.recommendedBudget - r.currentBudget;
      return [cal.today, safeText(r.name), r.status + ': ' + r.issue,
        r.currentBudget, r.recommendedBudget, diff,
        percentText(r.currentBudget, r.recommendedBudget), 'PENDING', '',
        r.id, r.budgetResource];
    });

  if (expired.length) {
    writeRows(logSheet, logSheet.getLastRow() + 1, expired, [1, 9]);
  }
  if (last > 1) pendingSheet.getRange(2, 1, last - 1, width).clearContent();
  const rows = keep.concat(fresh);
  if (rows.length) {
    writeRows(pendingSheet, 2, rows, [1, 7, 10]);
    const rule = SpreadsheetApp.newDataValidation()
      .requireValueInList(['PENDING', 'APPROVE', 'REJECT'], true)
      .setAllowInvalid(false).build();
    pendingSheet.getRange(2, 8, rows.length, 1).setDataValidation(rule);
  }
}

function writeRows(sheet, startRow, rows, textColumns) {
  const lastNeeded = startRow + rows.length - 1;
  const max = sheet.getMaxRows();
  if (lastNeeded > max) sheet.insertRowsAfter(max, lastNeeded - max);
  textColumns.forEach(function (col) {
    sheet.getRange(startRow, col, rows.length, 1).setNumberFormat('@');
  });
  sheet.getRange(startRow, 1, rows.length, rows[0].length).setValues(rows);
}

// Sheets may hand a date cell back as a Date object instead of text.
function rowDate(value, timeZone) {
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

function percentText(before, after) {
  return before > 0
    ? ((after - before) / before * 100).toFixed(1) + '%' : 'n/a';
}

// Email

function sendReport(results, flagged, cal, currency, accountName) {
  const noTarget = results.filter(function (r) {
    return r.status === 'NO TARGET';
  }).length;
  const subject = flagged.length
    ? '[Action needed] ' + flagged.length + ' pacing item(s), ' + accountName +
      ', ' + cal.today
    : '[No action] Pacing report, ' + accountName + ', ' + cal.today;

  let html = '<div style="font-family:Arial,sans-serif;font-size:14px">';
  html += '<h2>Pacing report: ' + escapeHtml(accountName) + '</h2>';
  html += '<p>' + cal.today + '. Based on ' + cal.completedDays +
    ' completed day(s) of ' + cal.daysInMonth + '. Today is not counted.</p>';
  if (noTarget) {
    html += '<p><b>' + noTarget + ' campaign(s) have no monthly target</b> ' +
      'and were not checked.</p>';
  }
  if (flagged.length) {
    html += '<p><b>Set each row to APPROVE or REJECT before ' +
      escapeHtml(CONFIG.reviewDeadline) + '.</b> Rows left on PENDING change ' +
      'nothing. <a href="' + escapeHtml(CONFIG.sheetUrl) +
      '">Open the approval sheet</a></p>';
    html += table(['Campaign', 'Issue', 'Current', 'Recommended', 'Change'],
      flagged.map(function (r) {
        const same = r.recommendedBudget === r.currentBudget;
        return [r.name, r.status + ': ' + r.issue,
          money(r.currentBudget, currency),
          same ? 'No change' : money(r.recommendedBudget, currency),
          same ? '' : percentText(r.currentBudget, r.recommendedBudget)];
      }));
  }
  html += '<h3>All campaigns</h3>';
  html += table(['Campaign', 'Daily budget', 'Month to date', 'Target', 'Pace',
    'Status'], results.map(function (r) {
    return [r.name, money(r.currentBudget, currency), money(r.spend, currency),
      r.target ? money(r.target, currency) : 'none',
      r.pace === null ? '' : (r.pace * 100).toFixed(1) + '%', r.status];
  }));
  html += '</div>';
  MailApp.sendEmail({ to: CONFIG.email, subject: subject, htmlBody: html });
}

function table(headers, rows) {
  const cell = function (tag) {
    return function (v) {
      return '<' + tag + ' style="border:1px solid #ccc;padding:6px;' +
        'text-align:left">' + escapeHtml(v) + '</' + tag + '>';
    };
  };
  return '<table style="border-collapse:collapse"><tr>' +
    headers.map(cell('th')).join('') + '</tr>' + rows.map(function (r) {
      return '<tr>' + r.map(cell('td')).join('') + '</tr>';
    }).join('') + '</table>';
}

function money(value, currency) {
  return Number(value).toFixed(2).replace(/\B(?=(\d{3})+(?!\d))/g, ',') +
    ' ' + currency;
}

function escapeHtml(value) {
  return String(value).replace(/&/g, '&amp;').replace(/</g, '&lt;')
    .replace(/>/g, '&gt;').replace(/"/g, '&quot;').replace(/'/g, '&#39;');
}
