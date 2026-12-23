---
name: incrementality-test-planner
description: Plan a test that shows whether Google Ads campaigns cause extra conversions, using Conversion Lift, a geo holdout, a Performance Max uplift experiment, Brand Lift or Search Lift, and read the result with a tested calculator. Use for incrementality, holdout or lift tests, proving ad spend works, or doubts that a campaign only takes credit for sales that would have happened anyway.
---

# Incrementality Test Planner

Attribution shows which ads were present before a sale. It does not show whether the sale needed the ad. A controlled test does. Design one the user can run, with the decision agreed before the data comes in.

Read `references/google-facts.md`, sections 10 and 11. **[Google]** marks what those pages support. **[House]** marks this skill's rules. Read `references/business-models.md` for what changes between B2C and B2B.

If Python cannot run here, say so, and do not make up what the script would print.

If `about-business.md` is in the folder, the attachments or the project, read it first and do not ask for what it answers. What the user says or exports now wins over it: point out differences. Flag any figure you use from it that is undated, over 90 days old or for a past month. No file is fine.

## Inputs

Required:
1. Campaigns in question, and the doubt to settle
2. Monthly conversions and spend for those campaigns
3. Markets served, and whether conversions can be reported by location for the whole business, not only for ads
4. The decision that depends on the result, and who makes it

Helpful: sales by week and region for the last 6 months, planned promotions, conversion delay, other channels running.

## Choose the test

| Question | Test | Main conditions |
|-|-|-|
| Do these ads cause extra conversions? | Conversion Lift based on users | At least 1,000 observed conversions a month, at least 5,000 USD campaign budget [Google] |
| Same, but conversions happen offline or volume is too low | Geo experiment you run yourself | 6 or more comparable markets [House], sales by location |
| Same, with Google running a geo design | Conversion Lift based on geography | Beta, through a Google representative [Google] |
| Does adding Performance Max bring more than the current campaigns? | Performance Max uplift experiment | Set up under Experiments [Google] |
| Did the ads change awareness or consideration? | Brand Lift | Minimum spend by country. Through a Google representative [Google] |
| Did video or Demand Gen ads cause more searches? | Search Lift | Same [Google] |

Then check feasibility honestly. If the account has few conversions, few markets or a small budget, say that no test can give a clear answer. Suggest a longer test, a larger spend change, or a more frequent conversion. A weak test that reads "no lift" can kill a good campaign.

**B2C** accounts often have the volume for a user-based or geo test on purchases. **B2B** accounts rarely do. For B2B, test on an earlier stage that happens in volume, such as qualified leads, use whole regions, and run through at least one full cycle of that stage [House]. If the company has under about 100 of that event a month, say that a test is unlikely to give a clear answer [House].

## Option 1: Conversion Lift based on users

Google splits people at random into a group that can see the ads and one that cannot.

1. Look for it: Campaigns, Experiments, Lift studies, plus button, Conversion Lift, Based on users. If it is missing, contact Google. The setup page lists these steps and also says not every account has access [Google].
2. Supported: Display, Search, Video, Demand Gen, App, Performance Max. Not supported: App campaigns on iOS, and Travel ads [Google].
3. Analytics imports, and offline imports that use only a click ID, are not supported conversion actions [Google]. Check this early, because it rules out many lead generation accounts.
4. Aim for 90% study power. Results between 50% and 90% are directional [Google].
5. Run at least 7 days. Google recommends more than 14 [Google]. Cover at least one full conversion cycle [House].
6. Do not put a campaign in two lift studies at once [Google].

Source: [setup page](https://support.google.com/google-ads/answer/12005564).

## Option 2: Geo experiment

Three designs [Google]:

| Design | What changes | Answers |
|-|-|-|
| Go-dark | Turn an existing campaign off in some markets | What is this campaign causing now? |
| Holdback | Launch a new campaign in some markets only | Is the new campaign worth it? |
| Heavy-up | Raise spend in some markets | Is extra spend worth it? |

### Choose markets

- At least 3 per group, 5 or more if possible [House]. With 3 per group, the calculator below cannot give a p-value under 0.10, whatever the result.
- Check that markets moved together in the past. Compare weekly conversions over the pre-period. Similar trends matter more than similar size.
- Assign markets to groups at random within similar pairs. Do not pick by hand.
- Leave out markets with a launch, a local promotion or a stock problem.
- US: use DMA regions. Elsewhere: use cities or postal areas where Google offers them. Avoid neighbouring markets where people commute between groups.

### Set up campaigns [Google]

- Target the specific locations. Remove country targeting.
- Set the location option to Presence, or people outside the market will still see ads.
- Never share a budget across the two groups.
- Go-dark with a capped budget: lower the budget to the share the remaining markets used to spend. Otherwise the money moves there and spoils the comparison.
- A duplicated campaign has no history. Create it early, let it settle for several weeks, and leave that time out of the analysis.
- Do not run Brand Lift, Search Lift or Conversion Lift on the same campaigns at the same time.
- Keep prices, promotions and other channels the same in both groups.

Source: [geo experiments](https://support.google.com/google-ads/answer/18073432).

### Length

- Pre-period: at least 3 times as long as the test [Google].
- Test: at least 4 weeks and 2 conversion cycles [House]. Whole weeks only.
- After the test, keep counting for one conversion delay, for both groups.

### Calculate

Do not compare conversion rates between the two groups. Markets differ to begin with, and a rate hides the volume the ads brought. Compare how total conversions changed in each group (difference in differences).

```
Expected without ads = exposed pre x (withheld test / withheld pre)
Incremental          = exposed test - expected without ads
Lift                 = incremental / expected without ads
Incremental CPA      = extra cost / incremental conversions
Incremental ROAS     = incremental value / extra cost
```

"Exposed" markets have the ads, or the extra spend, during the test. "Withheld" markets do not. Use all conversions of the business in each market, not only those credited to ads.

Example: exposed markets go from 1,000 to 1,150. Withheld markets go from 900 to 810. Expected is 1,000 x 810 / 900 = 900. Incremental is 250, lift is 27.8%. At $20,000 of extra cost, incremental CPA is $80.

Run the calculator:

```
python3 scripts/geo_lift.py results.csv
```

The CSV has one row per market and period: `geo,group,period,conversions`, with optional `value` and `extra_cost`. Group is `exposed` or `withheld`. Period is `pre` or `test`. `extra_cost` is spend in the test period that the withheld markets did not get.

It reports lift, incremental CPA and ROAS, a permutation p-value, and how much the result moves when any one market is removed. This is a simple method for a clear design. For automatic group selection by stratified sampling, or several test groups, use Google's open source [Meridian GeoX](https://developers.google.com/meridian/geox).

## Option 3: Performance Max uplift experiment

Compares the current campaigns with the current campaigns plus Performance Max. The default split is 50/50. Plan for at least 4 to 6 weeks. The first 7 days are left out of results [Google]. Do not change either side during the test. Sources: [uplift experiments](https://support.google.com/google-ads/answer/13827420), [experiments FAQ](https://support.google.com/google-ads/answer/13826584).

## Option 4: Brand Lift and Search Lift

Brand Lift uses surveys. Search Lift measures searches. Neither measures sales, so do not use them to justify a CPA. Both have minimum spends that depend on the country and the number of questions. Ask the Google representative for the current table.

## Read the result

Decide on the numbers that matter to the business, not on lift alone.

| Result | Meaning | Action |
|-|-|-|
| Clear lift, incremental CPA or ROAS inside the client's limit | The ads pay for themselves | Keep. Test more spend next |
| Clear lift, incremental CPA or ROAS outside the limit | The ads work but cost too much | Lower the target or budget, then retest |
| Unclear, wide range | The test could not tell | Do not read it as zero. Run longer, or with more markets |
| Clear result near zero | The ads mostly take credit | Cut in steps. Start with brand and retargeting |
| Negative | Often a market problem | Check for local events before acting |

There is no universal "good" lift percentage. A 5% lift on a large base can be very profitable, and a 50% lift on a small one can lose money.

Conversion Lift reports use a Bayesian method with an 80% credible interval ([Google](https://support.google.com/google-ads/answer/16627074)). Do not describe it as 95% confidence.

## Agree this before launch

```
Campaigns:
Question:
Test and design:
Dates: pre-period, test, extra counting time
Exposed markets:
Withheld markets:
Main metric:
Break-even incremental CPA or ROAS:
If better than break-even, we will:
If worse, we will:
If unclear, we will:
Decision owner:
```

Also state the cost of the test: conversions likely lost in go-dark markets, or the extra spend.

## Output

1. Recommended test, and why the others fit less well
2. Feasibility: what could make it inconclusive
3. The plan above, filled in
4. Setup steps with dates
5. Data to collect, and the CSV layout
6. How the result will be read
7. The next test, only if it follows from this one

## Rules

- One test per campaign at a time. Tests on separate campaigns can still affect each other in the same markets.
- Never run the numbers before the end date to decide on stopping early.
- Never call an unclear result proof that ads do not work.
- Report the result whatever it shows.
