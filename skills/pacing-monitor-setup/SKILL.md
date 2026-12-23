---
name: pacing-monitor-setup
description: Set up budget pacing for Google Ads with one ready script and a Google Sheet, where every budget change needs a person's approval. Use when someone wants spend kept to a monthly cap, pacing alerts, new daily budgets mid-month, over or underspend checks, or a budget script with sign-off.
---

# Pacing Monitor Setup

First answer the question about this month, with numbers. Then deliver the script if they want the check automated.

Files:
- `scripts/pacing-approval.js`: the script
- `references/google-facts.md`, section 4: Google's budget rules with links
- `references/business-models.md`: how B2C and B2B differ

If `about-business.md` is in the folder, the attachments or the project, read it first and do not ask for what it answers. What the user says or exports now wins over it: point out differences. Flag any figure you use from it that is undated, over 90 days old or for a past month. No file is fine.

## Step 1: This month's numbers

```
Even pace            = cap x completed days / days in the month
Daily total needed   = (cap - spend) / days left, counting today
Month end, unchanged = spend + daily budgets x days left
```

Example: cap $12,000, spent $7,900 through 16 January. Even pace is $6,194, so spend is 28% ahead. The total from today is 4,100 / 15 = $273 a day.

Give all three, then the new budget for each campaign. Dividing by the days left matches how Google paces a budget that changes mid-month [Google].

- Google can spend up to 2 times the daily budget in one day [Google], so one high day is normal. Campaigns that pay for conversions have no daily limit [Google], so a budget cannot hold them to a cap.
- An ad schedule does not lower what Google can spend in the month [Google]. Change the budget instead.
- An equal cut is only the starting point. If cost per sale is known, cut the weakest campaign more and keep the same total.
- Low budgets on a campaign with a target can also hurt results. If the target controls spend and there is no fixed cap, ask whether a cut is needed at all.

Even pace fits few businesses exactly [House]:
- **B2C**: weekends, paydays and sales move spend. Before a sale, hold budget back or raise the cap for that month.
- **B2B**: low weekend spend is normal. Compare full weeks before raising a budget.

## Step 2: How the script works

One script, scheduled hourly.

1. **Each morning** it adds up all spend this month, including paused campaigns, and compares it with the cap for the whole account. It writes proposed budgets in a Google Sheet and sends an email.
2. **A person ticks Approve** next to the changes they want. They can edit the proposed amount first.
3. **The next hourly run** applies the ticked rows, writes the result next to each one, logs it and sends an email.

Unticked rows change nothing.

| Situation | What it proposes |
|-|-|
| Heading past the cap | Cuts that bring the total back to the cap in one step |
| Heading below 90% of the cap, with campaigns limited by budget | Raises for those campaigns, 20% a day at most |
| Heading below 90%, and budget is not the limit | No change. The email says what to check |
| Anything else | No change |

The 90%, 20% and 15% lost impression share settings are [House] rules in CONFIG.

**Ask one question before setup: must the cap never be passed?**
- Yes: `hardCap: true`. It assumes every budget could be spent in full.
- No, budgets are set high on purpose and a target CPA or ROAS controls spend: `hardCap: false`. It uses the last 7 days of spend.

For a separate cap per country, brand or client, use one copy of the script and one sheet for each, with `campaignNameContains`. Those names must not overlap.

## Step 3: Setup, about 10 minutes

1. Create an empty Google Sheet and copy its URL.
2. In Google Ads, open Tools, Bulk actions, Scripts. Add a script, paste the code, fill in `email` and `sheetUrl`, and authorize it.
3. Click Preview. This creates three tabs and changes nothing in Google Ads.
4. In the Settings tab, type the monthly cap as a plain number.
5. Preview again. Compare "Spent" in the log with Google Ads for the 1st to yesterday.
6. Run it once. Tick one low risk row, run it again, and confirm the new budget in Google Ads.
7. Turn off older budget scripts, and look for automated rules or tools that change budgets. They do not wait for this approval.
8. Open Recommendations, Auto-apply settings, and turn everything off [House]. Google says auto-apply does not increase budgets, but it can change CPA and ROAS targets without asking [Google], and that moves spend.
9. Set the schedule to Hourly.

To repeat a check on the same day, clear the Last check cell. Update the cap when the monthly budget changes. Anyone who can edit the sheet can approve a change, so limit who can edit it.

## Safeguards in the code

- Only a ticked box from today counts. Yesterday's ticks expire and are logged.
- A row is skipped if the live budget changed, or the campaign was paused, moved or given a shared budget.
- A raise over 20% is refused, also if someone edits the sheet. Cuts have no limit, because the cap comes first.
- Shared budgets and campaign total budgets are counted but never changed. The email names them.
- It changes daily budgets and nothing else.
- The script never pauses a campaign. If the cap is already spent, it says so and a person decides.

A budget change does not start the Learning status, but results can still move after a large one [Google]. For Demand Gen, keep raises to 15% and budgets at 5 USD a day or more [Google].

## Output

1. The answer for this month: the three numbers and a budget per campaign
2. The script in full, with their values in CONFIG
3. The setup steps
4. The test status

## Rules

- Copy the script from the file. Do not rewrite it from memory.
- Never add a mode that applies changes without approval.
- Ask about `minDailyBudget`. 5 suits dollars, euros and pounds, not yen or rupees.
- If the user wants different logic, change it, then run `tests/pacing.test.js` from the toolkit repository. If you cannot run it, say the change is untested.
