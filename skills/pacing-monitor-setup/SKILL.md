---
name: pacing-monitor-setup
description: Set up budget pacing for Google Ads with two ready scripts and a Google Sheet, where every budget change needs a person's approval. Use when someone wants pacing alerts, spend against a monthly target, over or underspend checks, or a budget script with sign-off.
---

# Pacing Monitor Setup

Deliver two working scripts and the setup steps. Script 1 compares spend with a monthly target and writes recommendations to a sheet. Script 2 applies only the rows a person approved.

Files:
- `scripts/pacing-monitor.js`: script 1
- `scripts/approval-executor.js`: script 2
- `references/google-facts.md`: Google's budget rules with links

**Test status, tell the user:** the scripts were tested in December 2026 against simulated Google Ads, Sheets and email services. They have not been run in a live Google Ads account. Preview both and start with one low risk campaign.

## Inputs

Required: email for alerts, the sheet URL, and a monthly target for each campaign.

Optional, with defaults [House]: underpacing below 85%, overpacing above 120%, change limit 20% up or down, floor of 50 a day in the account's currency, no recommendations before 3 completed days, run times 7 AM and 1 PM.

Ask about the floor. 50 is too high for small accounts and nearly meaningless in some currencies.

## B2C and B2B [House]

See `references/business-models.md` for the full comparison.

Pacing assumes even spend through the month. That fits few businesses exactly.
- **B2C**: weekends, paydays and sales move spend. Raise the monthly target for a sale month in advance, and expect overpacing alerts in the sale week.
- **B2B**: low weekend spend is normal, so early in the month the pace can look low. Wait for a full week of data before raising a budget.

## How it works

1. **Script 1, 7 AM hour.** Reads spend up to yesterday, compares it with the target, fills the Pending Approvals tab, sends an email. It changes nothing in Google Ads.
2. **A person** sets each row to APPROVE or REJECT.
3. **Script 2, 1 PM hour.** Applies today's approved rows, logs every row, sends an email.

Google runs a daily script at some point within the chosen hour, not on the minute. Finish approvals before 1:00.

```
Expected spend = monthly target x completed days / days in the month
Pace           = month to date spend / expected spend
Daily budget needed = (monthly target - spend) / days left, counting today
```

Dividing by the days left matches how Google paces a budget that changes mid-month [Google].

| Pace | Limited by budget? | Result |
|-|-|-|
| Above 120% | | Lower the budget toward what is needed, 20% at most |
| Below 85% | Yes | Raise the budget toward what is needed, 20% at most |
| Below 85% | No | Investigate. No budget change |
| 85% to 120% | | Report only |

"Limited by budget" means Search lost impression share (budget) over 15% [House], or Google reports the campaign as budget constrained. The second check covers campaign types that have no Search impression share.

If the current budget already lands on the target, script 1 does not ask for another cut or raise. That stops the same problem from triggering a new change every day.

## Setup

1. Create an empty Google Sheet. Copy its URL.
2. In Google Ads, open Tools, Bulk actions, Scripts. Create a script, paste script 1, fill in `email` and `sheetUrl`, authorize.
3. Click Preview. This creates three tabs and lists every enabled campaign in Monthly Targets. No email is sent and no recommendations are written.
4. Fill in the Monthly Target column. A campaign without a target is reported but not checked.
5. Preview again and read the log. Check one campaign's spend against the Google Ads interface, for the 1st to yesterday.
6. Create script 2 the same way, with the same sheet URL. Keep `maxIncrease` and `maxDecrease` equal in both scripts.
7. Run script 1 once. Approve one low risk row. Preview script 2 and read what it would do. Then run it and confirm the new budget in Google Ads.
8. Schedule script 1 daily in the 7 AM hour, and script 2 daily in the 1 PM hour. Check that both times are in the account's time zone.

Anyone who can edit the sheet can approve a budget change. Limit edit access to people allowed to do that.

Use one sheet per Google Ads account. The scripts run in a single account, not in a manager account.

Update the targets on the 1st of each month, or when the plan changes.

## Safeguards in the code

| Safeguard | What it does |
|-|-|
| Approval needed | Only APPROVE rows from today are applied. PENDING, REJECT and anything else change nothing |
| 20% limit | Checked when recommending and again when applying, even if someone edits the amount in the sheet |
| Budget floor | A cut stops at the floor. The floor never raises a budget |
| Live check | If the budget changed since the morning, the row is skipped |
| Shared budgets | Flagged for a person. Never changed, because other campaigns use them |
| Total budgets | Left alone. Google paces them to their end date |
| Late approvals | Logged as expired and recalculated the next morning |
| Campaign IDs | Renaming a campaign does not break anything |
| Full log | Every applied, rejected, skipped, failed and expired row |

## Reading the alerts

- **Overpacing:** approve the cut if the target is right. If the campaign beats its efficiency goal, ask whether the target should go up instead.
- **Underpacing, capped:** approve the raise if cost per conversion is acceptable.
- **Underpacing, investigate:** more budget will not help. Check a tight bid target first, then lost impression share (rank), disapproved ads, narrow targeting, tracking, and search demand.
- **Target already spent:** the script lowers the budget but never pauses. Decide by hand.

Google can spend up to 2 times the daily budget in one day [Google], so one high day is normal. Reported cost and impression share arrive with a delay, so the morning figures can still move a little.

A budget change does not start the Learning status, although other Google pages warn about changes over 20% [Google]. The 20% limit follows the cautious reading. For Demand Gen, set both limits to 0.15, and keep budgets at or above 5 USD a day [Google].

## Output

1. Both scripts in full, with the user's values in CONFIG
2. The setup steps above, with their times and sheet link
3. The safeguards table
4. The test status note
5. Their monthly targets as a table to paste, and the sum against the total budget

## Rules

- Copy the scripts from the files. Do not rewrite them from memory.
- Always deliver both scripts.
- Never add a mode that applies changes without approval.
- If the user wants different logic, change it, then run `tests/pacing.test.js` from the toolkit repository. If you cannot run it, say the change is untested.
