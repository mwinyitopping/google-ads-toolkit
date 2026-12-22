/**
 * APPROVAL EXECUTOR (script 2 of 2)
 * Suggested schedule: Daily, 1 PM hour, in the account's time zone.
 *
 * Reads the Pending Approvals tab that script 1 fills, applies only the rows
 * marked APPROVE today, logs every row and emails what happened.
 *
 * A row is skipped, never forced, when the live budget no longer matches the
 * sheet, the budget is shared, or the change is larger than the limits below.
 */

const CONFIG = {
  email: 'YOUR_EMAIL',
  sheetUrl: 'YOUR_GOOGLE_SHEET_URL',

  tabPending: 'Pending Approvals',
  tabLog: 'Change Log',

  // Keep these two the same as in script 1.
  maxIncrease: 0.20,
  maxDecrease: 0.20
};

const PENDING_HEADERS = ['Date', 'Campaign', 'Issue', 'Current Daily Budget',
  'Recommended Budget', 'Change Amount', 'Change %', 'Decision', 'Notes',
  'Campaign ID', 'Budget Resource'];
const LOG_HEADERS = ['Timestamp', 'Campaign', 'Previous Budget', 'New Budget',
  'Change %', 'Decision', 'Applied By', 'Notes', 'Campaign ID'];

function main() {
  const isPreview = AdsApp.getExecutionInfo().isPreview();
  const account = AdsApp.currentAccount();
  const timeZone = account.getTimeZone();
  const now = new Date();
  const today = Utilities.formatDate(now, timeZone, 'yyyy-MM-dd');
  const timestamp = Utilities.formatDate(now, timeZone, 'yyyy-MM-dd HH:mm');

  const ss = SpreadsheetApp.openByUrl(CONFIG.sheetUrl);
  const pendingSheet = getTab(ss, CONFIG.tabPending, PENDING_HEADERS);
  const logSheet = getTab(ss, CONFIG.tabLog, LOG_HEADERS);

  const last = pendingSheet.getLastRow();
  const rows = (last > 1
    ? pendingSheet.getRange(2, 1, last - 1, PENDING_HEADERS.length).getValues()
    : []).filter(function (r) { return String(r[9]).trim(); });

  if (!rows.length) {
    console.log('No rows to process.');
    if (!isPreview) {
      send('[No action] Budget approvals, ' + account.getName() + ', ' + today,
        '<p>There were no pending rows. No budgets were changed.</p>');
    }
    return;
  }

  const live = fetchLiveBudgets(rows);
  const outcomes = rows.map(function (row) {
    const o = decide(row, live[String(row[9]).trim()], today,
      ss.getSpreadsheetTimeZone(), CONFIG);
    if (o.apply && !isPreview) {
      const error = applyBudget(o.budgetResource, o.newBudget);
      if (error) {
        o.result = 'FAILED';
        o.reason = error;
      } else {
        o.result = 'APPLIED';
        // Later rows in this run must see the new amount.
        live[o.id].budget = o.newBudget;
      }
    }
    if (isPreview) {
      console.log((o.apply ? 'WOULD APPLY' : o.result) + ' | ' + o.name +
        ' | ' + o.oldBudget + ' to ' + o.newBudget + ' | ' + o.reason);
    } else {
      // Logged row by row, so a crash cannot hide a change already made.
      logOutcome(logSheet, timestamp, o);
    }
    return o;
  });

  if (isPreview) {
    console.log('Preview: nothing was changed, logged or emailed.');
    return;
  }
  pendingSheet.getRange(2, 1, last - 1, PENDING_HEADERS.length).clearContent();
  sendSummary(outcomes, account, today);
}

// Decision

function decide(row, live, today, sheetTimeZone, cfg) {
  const o = {
    id: String(row[9]).trim(),
    name: String(row[1]),
    oldBudget: Number(row[3]),
    newBudget: Number(row[4]),
    notes: String(row[8] || ''),
    budgetResource: String(row[10]).trim(),
    apply: false,
    result: '',
    reason: ''
  };
  const decision = String(row[7]).trim().toUpperCase();
  const skip = function (reason) {
    o.result = 'SKIPPED';
    o.reason = reason;
    return o;
  };

  if (decision === 'REJECT') {
    o.result = 'REJECTED';
    return o;
  }
  if (decision !== 'APPROVE') {
    o.result = 'EXPIRED, NO DECISION';
    return o;
  }
  if (rowDate(row[0], sheetTimeZone) !== today) {
    return skip('The recommendation is not from today.');
  }
  if (!(o.oldBudget > 0) || !(o.newBudget > 0)) {
    return skip('The sheet holds an invalid budget amount.');
  }
  if (sameMoney(o.oldBudget, o.newBudget)) {
    o.result = 'ACKNOWLEDGED, NO BUDGET CHANGE';
    return o;
  }
  if (!live) return skip('Campaign not found in this account.');
  if (live.status !== 'ENABLED') return skip('Campaign is not enabled.');
  if (live.period !== 'DAILY') return skip('Campaign uses a total budget.');
  if (live.shared) return skip('Campaign now uses a shared budget.');
  if (live.budgetResource !== o.budgetResource) {
    return skip('Campaign was moved to a different budget.');
  }
  if (!sameMoney(live.budget, o.oldBudget)) {
    return skip('The live budget is ' + live.budget.toFixed(2) +
      ', not the amount in the sheet. Someone changed it.');
  }
  const change = (o.newBudget - o.oldBudget) / o.oldBudget;
  if (change > cfg.maxIncrease + 1e-9 || change < -cfg.maxDecrease - 1e-9) {
    return skip('The change is larger than the limit in CONFIG.');
  }
  o.apply = true;
  o.result = 'READY';
  return o;
}

function sameMoney(a, b) {
  return Math.abs(a - b) < 0.005;
}

// Google Ads

function fetchLiveBudgets(rows) {
  const ids = rows.map(function (r) { return String(r[9]).trim(); })
    .filter(function (id) { return /^\d+$/.test(id); });
  const live = {};
  if (!ids.length) return live;
  const found = AdsApp.search(
    'SELECT campaign.id, campaign.status, campaign_budget.resource_name, ' +
    'campaign_budget.amount_micros, campaign_budget.explicitly_shared, ' +
    'campaign_budget.period FROM campaign WHERE campaign.id IN (' +
    ids.join(', ') + ')');
  while (found.hasNext()) {
    const row = found.next();
    const budget = row.campaignBudget || {};
    live[String(row.campaign.id)] = {
      status: row.campaign.status,
      budgetResource: budget.resourceName || '',
      budget: Number(budget.amountMicros || 0) / 1e6,
      shared: budget.explicitlyShared === true,
      period: budget.period || 'DAILY'
    };
  }
  return live;
}

// Returns an error message, or an empty string when the change was applied.
function applyBudget(resourceName, amount) {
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

function getTab(ss, name, headers) {
  const sheet = ss.getSheetByName(name);
  if (!sheet) {
    throw new Error('Tab "' + name + '" is missing. Run script 1 first.');
  }
  const found = sheet.getRange(1, 1, 1, headers.length).getValues()[0];
  if (found.join('|') !== headers.join('|')) {
    throw new Error('The headers in tab "' + name + '" do not match. ' +
      'Expected: ' + headers.join(', '));
  }
  return sheet;
}

function logOutcome(sheet, timestamp, o) {
  const applied = o.result === 'APPLIED';
  const after = applied ? o.newBudget : o.oldBudget;
  const row = sheet.getLastRow() + 1;
  if (row > sheet.getMaxRows()) sheet.insertRowsAfter(sheet.getMaxRows(), 1);
  sheet.getRange(row, 1).setNumberFormat('@');
  sheet.getRange(row, 9).setNumberFormat('@');
  sheet.getRange(row, 1, 1, LOG_HEADERS.length).setValues([[
    timestamp, safeText(o.name), o.oldBudget, after,
    o.oldBudget > 0
      ? ((after - o.oldBudget) / o.oldBudget * 100).toFixed(1) + '%' : 'n/a',
    o.result, 'Approval executor',
    safeText([o.reason, o.notes].filter(Boolean).join(' | ')), o.id
  ]]);
}

function rowDate(value, timeZone) {
  if (Object.prototype.toString.call(value) === '[object Date]') {
    return Utilities.formatDate(value, timeZone, 'yyyy-MM-dd');
  }
  return String(value).trim();
}

function safeText(value) {
  const s = String(value);
  return /^[=+\-@]/.test(s) ? "'" + s : s;
}

// Email

function sendSummary(outcomes, account, today) {
  const currency = account.getCurrencyCode();
  const applied = outcomes.filter(function (o) {
    return o.result === 'APPLIED';
  }).length;
  const problems = outcomes.filter(function (o) {
    return o.result === 'FAILED' || o.result === 'SKIPPED';
  }).length;
  const cell = function (v) {
    return '<td style="border:1px solid #ccc;padding:6px">' + escapeHtml(v) +
      '</td>';
  };
  let html = '<p>' + applied + ' budget change(s) applied. ' + problems +
    ' approved row(s) not applied.</p>';
  html += '<table style="border-collapse:collapse"><tr>' +
    ['Campaign', 'Result', 'Before', 'After', 'Reason'].map(function (h) {
      return '<th style="border:1px solid #ccc;padding:6px;text-align:left">' +
        h + '</th>';
    }).join('') + '</tr>';
  outcomes.forEach(function (o) {
    const after = o.result === 'APPLIED' ? o.newBudget : o.oldBudget;
    html += '<tr>' + [o.name, o.result, money(o.oldBudget, currency),
      money(after, currency), o.reason].map(cell).join('') + '</tr>';
  });
  html += '</table>';
  const label = problems ? '[Check needed] '
    : (applied ? '[Done] ' : '[No action] ');
  send(label + 'Budget approvals, ' + account.getName() + ', ' + today, html);
}

function send(subject, body) {
  MailApp.sendEmail({
    to: CONFIG.email,
    subject: subject,
    htmlBody: '<div style="font-family:Arial,sans-serif;font-size:14px">' +
      body + '</div>'
  });
}

function money(value, currency) {
  return Number(value).toFixed(2).replace(/\B(?=(\d{3})+(?!\d))/g, ',') +
    ' ' + currency;
}

function escapeHtml(value) {
  return String(value).replace(/&/g, '&amp;').replace(/</g, '&lt;')
    .replace(/>/g, '&gt;').replace(/"/g, '&quot;').replace(/'/g, '&#39;');
}
