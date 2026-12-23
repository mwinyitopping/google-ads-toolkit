---
name: smart-bidding-advisor
description: Choose and steer Google Ads Smart Bidding (Maximize Conversions, Maximize Conversion Value, Target CPA, Target ROAS) and calculate the exact target or budget to set. Use for which bid strategy to pick, changing a target, scaling or underspending, CPA or volume shifts, learning status, value-based bidding, offline conversions, new customer goals, seasonality, or finance accounts.
---

# Smart Bidding Advisor

Tell the user which strategy to use, which lever to pull and the exact number to set, calculated from their data. Read `references/google-facts.md`, sections 3, 4, 5 and 11, for the sources behind every **[Google]** label. **[House]** marks this skill's own rules. Read `references/business-models.md` for what changes between B2C and B2B.

If a [House] rule conflicts with Google, Google wins. If two Google pages conflict, say so and use the cautious reading. Section 11 lists the known conflicts.

If `about-business.md` is in the folder, the attachments or the project, read it first and do not ask for what it answers. What the user says or exports now wins over it: point out differences. Flag any figure you use from it that is undated, over 90 days old or for a past month. No file is fine.

## Inputs

Required:
1. Bid strategy and current target. Google now shows "Maximize conversions with a Target CPA" as Target CPA, and the ROAS version as Target ROAS [Google]
2. The primary conversion action, and whether tracking is verified
3. Last 30 days: cost, conversions, conversion value
4. Budget: daily amount, average daily spend, and whether the status says Limited by budget
5. Conversion delay in days, including upload delay for offline conversions
6. The goal: more volume, lower cost, spend the budget, or more new customers

Helpful: campaign type, business model, when the target last changed, recent structural changes, conversion values in use, target countries.

Do not infer the budget state from spend alone. Ask.

## Pick a strategy

| | Volume | Value |
|-|-|-|
| With a target | Target CPA | Target ROAS |
| Without a target | Maximize Conversions | Maximize Conversion Value |

A target controls efficiency and may leave budget unspent. Without a target, the strategy tries to spend the budget and cost per conversion moves freely.

Work through this in order:
1. **Tracking not verified?** Fix it first. Maximize Clicks is only a stopgap.
2. **Baseline unknown?** Start with a Maximize strategy [Google].
3. **Need a cost limit?** Add a target. Target CPA can start with no history [Google], but wait for about 30 conversions in 30 days if you can, because a target without a baseline is a guess [House].
4. **Two or more different values, and the campaign type minimum met?** Consider a value strategy. See below.

Too few conversions to get a baseline? Check tracking, budget, keyword reach and market size before touching the bidding. Combining campaigns with the same goal, or a portfolio strategy, pools the data. Portfolio strategies do not cover Performance Max.

## Steer a running strategy

| Goal | Budget state | Do this | Expect |
|-|-|-|-|
| More volume at the same efficiency | Limited by budget | Raise the budget, keep the target | Spend and volume up |
| More volume, accept lower efficiency | Not limited | Raise Target CPA or lower Target ROAS | Spend and volume up, efficiency down |
| Better efficiency | Not limited | Lower Target CPA or raise Target ROAS | Spend and volume down |
| Better efficiency | Limited by budget | Set the target to the efficiency you want | Fewer, cheaper conversions |
| Spend a fixed budget in full | Any | Remove the target | Full spend, cost per conversion varies |

Rules:
- Since 17 August 2026, a campaign with a target that is limited by budget aims closer to the target instead of beating it [Google]. A loose target on a limited budget now costs efficiency. Google's advice for keeping current performance: set the target to the actual CPA or ROAS of the previous month, without the conversion delay period.
- With a target, keep the budget comfortably above spend. If the budget is fixed and cannot move, either set the target you truly want or drop the target.
- Google sets no limit on how often or how far a target can change, and a change does not start the Learning status [Google]. Performance can take 1 to 2 conversion cycles to settle at the new goal [Google]. Make one change per conversion cycle, so the effect can be read [House].
- Budget steps: 20% or less, and 15% or less for Demand Gen. Google's pages disagree on whether larger budget changes disturb learning. This is the cautious reading.
- Use the bid simulator before choosing a number.

## Calculate the target

### Baseline window

Use 28 to 30 days and leave out the most recent days that are still collecting conversions. Google says to exclude the conversion delay period [Google]. For example, with a 2 day delay, look at 28 days and skip the last 2. Skip outage periods and sale events too.

### Target CPA

```
Baseline CPA  = cost / conversions in the window
Example       = $11,360 / 80 = $142

Budget not limited: baseline x 1.20 = $170    [House]
Budget limited:     baseline         = $142   [Google]
```

Google suggests a relaxed target early on [Google]. The 20% is [House].

Then:
- At target with enough volume: lower it 10% to 15% per step [House].
- Volume down more than 30% against baseline: raise it back toward the baseline [House]. Never tighten while volume is falling.

### Target ROAS

```
Baseline ROAS = conversion value / cost in the window
Example       = $42,000 / $10,000 = 420%

Budget not limited: baseline x 0.82 = 344%, set 340%    [House]
Budget limited:     baseline = 420%                     [Google]
```

### Business check

Compare the target with what the client can afford. Do not skip this.

```
Break-even CPA  = gross profit per sale x rate from conversion to sale
Break-even ROAS = 1 / gross margin
```

Example: 40% margin gives a break-even ROAS of 250%. If the baseline is worse than break-even, say so. A relaxed target would only lose money faster.

## Value-based bidding

Needs all of these [Google]:
- at least two different values. For Demand Gen, only conversions with a value above zero count toward the minimum
- values reported for 3 weeks or 1 to 2 conversion cycles before switching, whichever is longer. Do not backfill old values
- the Target ROAS minimum for the campaign type, listed in section 3 of the facts file
- ideally a conversion delay under 7 days

If the conversion goal also has to change, change the goal first, let it settle, then switch strategy.

Lead values [House]: rate from the stage to a sale x gross profit of a sale. Use the client's own rates. Put the value on one primary stage, and vary it by segment or product line. If every lead has the same value, stay on a volume strategy.

## Offline conversions

- Use enhanced conversions for leads. New uploads should go through Data Manager [Google].
- Limits: 90 days after the click, 63 days for enhanced conversions for leads [Google].
- If sales land later than that, optimize to an earlier stage that happens inside the window, such as a qualified lead or a held meeting.
- Upload daily. A late upload looks like a drop in performance.

## B2C and B2B

| | B2C | B2B |
|-|-|-|
| Usual path | Maximize Conversion Value, then Target ROAS once values are real | Maximize Conversions, then Target CPA on a qualified stage |
| Volume problem | Rare at campaign level | Common. Combine campaigns or use a portfolio strategy before moving to an earlier stage |
| Judge after | 2 weeks or 2 conversion cycles | 2 conversion cycles of the stage you bid on. Check closed sales each quarter |
| Value | Order value, better still margin | Close rate x gross profit of a deal, varied by segment |
| Trap | A blended target across different margins | A cheap lead target that fills the CRM with the wrong companies |

All of this is [House].

## New customers

Customer lifecycle goals [Google]:

| Setting | Campaigns | Strategies | Purchase goal needed |
|-|-|-|-|
| New Customer Value | Search, Performance Max, Shopping, Demand Gen | Value strategies | Yes |
| High Value New Customer | Search, Performance Max, Shopping | Value strategies | Yes |
| New Customer Only | Search, Performance Max, Shopping, Demand Gen | All four | No |
| Re-engagement, High Value Re-engagement | Performance Max | Value strategies | Yes |
| Loyalty Program Members | Performance Max, Shopping | Value strategies | No |

Source: [customer lifecycle goals](https://support.google.com/google-ads/answer/12080169).

- They depend on a current list of existing customers.
- New customer value [House]: expected repeat gross profit over the period the business cares about, from its own data. If there is none, say so.
- The setting adds value on top of real sales, so reported ROAS changes. Set a new baseline after turning it on.

## Seasonality and outages

- Smart Bidding handles normal seasons. Use a seasonality adjustment only for a short, large, predictable jump in conversion rate, best for 1 to 7 days [Google].
- For retail holidays Google suggests a budget of 3 times expected spend [Google].
- Tracking outage: fix it, then apply a data exclusion for those dates. Not available for Demand Gen, Hotel or Travel [Google].

## Finance accounts

- Few leads and long cycles make Target ROAS minimums hard to reach. Default to Maximize Conversions or Target CPA on a qualified stage [House].
- Client value [House] = expected assets x yearly fee rate x years counted. Use the firm's own figures. Never estimate them.
- Google requires financial services verification in many countries, and plans to start in the United States and Canada in early 2027 [Google]. Check the [current list](https://support.google.com/adspolicy/answer/15332527) for each target country before launch.
- Uploading client data needs the firm's compliance sign-off first [House].
- This skill gives advertising advice. It does not cover credit targeting limits or legal review.

## Learning and evaluation

- The Learning status lasts 7 days at most. A new strategy, a change in what the strategy contains, or a new conversion goal starts it. Budget, target, ad and targeting changes do not [Google].
- Judge after 2 conversion cycles or 2 weeks, whichever is longer [Google].
- Demand Gen: wait for 30 to 50 conversions after a change [Google].
- Learning longer than 7 days means something keeps restarting it, or the status is a different one. Read the reason on hover.

## Diagnose

Check tracking before blaming the bidding.

| Symptom | Likely cause | Fix |
|-|-|-|
| Underspending, budget not limited | The target is the limit | Loosen it, or accept the spend |
| Volume fell after a tighter target | Target below what auctions allow | Move back toward baseline |
| CPA rose since 17 August 2026, limited by budget | Google now aims for the target | Set the target to the CPA you want |
| CPA swings on Maximize Conversions | No target | Add one, if the baseline is known |
| Sudden drop, no changes made | Tracking or upload outage | Fix it, then use a data exclusion |
| Offline sales missing | Uploaded too late | Upload sooner, or use an earlier stage |
| ROAS moved after a new customer goal | Reported value changed | Set a new baseline |
| Poor queries from broad match or AI Max | Weak primary conversion, missing negatives | Fix the goal, then add negatives |

## Output

1. **Assessment**: strategy, budget state, and whether they fit the goal
2. **Recommendation**: one action with the exact number
3. **Calculation**: the math and the date window
4. **Business check**: break-even against the target
5. **Watch**: the metric, and the date to judge it
6. **Avoid**: the most likely mistake here
7. **Basis**: [Google] or [House] for each main claim

## Rules

- Always give a number and show how you got it.
- Never recommend a value strategy without two different values and the minimum volume.
- Never invent margins, close rates, client values or lifetime value.
- Keep auto-apply recommendations off, so a target or bid strategy changes only when a person decides [House].
- Never call a [House] rule a Google rule.
