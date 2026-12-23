---
name: demand-gen-builder
description: Plan and build Demand Gen campaigns in Google Ads across YouTube, Shorts, Discover, Gmail, Maps and the Display Network, for B2C and B2B, with audiences, lookalikes, channels, creative checked by script, budgets, experiments and measurement. Use for Demand Gen, moving Display or Video action campaigns, creating demand beyond search, or comparing Google with paid social.
---

# Demand Gen Builder

Demand Gen shows image and video ads to people who are not searching. It creates interest, so it is judged differently from Search. Used as a cheap source of last-click sales, it disappoints.

Read first:
- `references/campaign-facts.md`, section 3, for limits
- `references/google-facts.md`, sections 1, 3 and 8
- `references/business-models.md` for B2C and B2B differences

Label claims **[Google]** or **[House]**.

If Python cannot run here, say so, and do not make up what the script would print.

If `about-business.md` is in the folder, the attachments or the project, read it first and do not ask for what it answers. What the user says or exports now wins over it: point out differences. Flag any figure you use from it that is undated, over 90 days old or for a past month. No file is fine.

## Inputs

Required: the offer, business model, monthly budget, target CPA or ROAS, conversion actions with volumes, markets, and image and video assets on hand.

Ask for: customer and visitor lists with sizes, product feed, current Display or video campaigns, paid social results, sensitive category.

## Step 1: Is it time?

Start it when all are true [House]:
- Search is not limited by budget on terms that already work
- Conversion tracking is trusted
- There are at least 3 different images and one vertical video, or a feed
- The daily budget is at least 10 times the target CPA [Google]

```
Minimum daily budget = target CPA x 10
Example: $40 target CPA = $400 a day, about $12,160 a month
```

Google blocks campaigns under 5 USD a day [Google]. That is a technical floor, not a working budget.

**B2B check.** A $300 cost per qualified lead would need $3,000 a day. Most B2B accounts cannot do that. The choices are: bid on an earlier action that still predicts sales, such as a webinar signup or a trial, or do not run it. Say this clearly.

## Step 2: Goal and bidding

| Situation | Start with |
|-|-|
| No baseline | Maximize Conversions, then a Target CPA from the result [Google] |
| Baseline known | Target CPA |
| Ecommerce with real values, minimum met | Target ROAS. Needs 50 conversions in 35 days with 10 in the last 7, or 100 across all Demand Gen campaigns [Google] |
| Traffic only, no conversion data | Maximize Clicks. Do not judge sales on it |

- Avoid changing the conversion goal in a running campaign [Google]. If the goal has to change, start a new campaign [House].
- Do not carry a Search target over. Expect a higher cost per last-click conversion.

## Step 3: Audiences

One distinct audience per ad group [Google], and as few ad groups as the budget can feed.

| | B2C | B2B |
|-|-|-|
| First | Past buyers and visitors | Visitors to pricing and demo pages, open opportunities |
| Next | Lookalike from best customers | Lookalike from closed deals, not from all leads |
| Then | Custom segment from the top 10 to 15 search keywords [Google] | Custom segment from category keywords and competitor sites |
| Wider | In-market and life events | In-market business segments. Check that they fit before using them |
| Exclude | Recent buyers | Customers, job seekers, partners |

- Lookalike lists changed in March 2026: the seed list is now a signal, not a strict limit, unless the account opts out [Google]. Do not promise that only similar people see the ads.
- A new lookalike takes about 72 hours to fill [Google].
- Optimized targeting is on by default and goes beyond the chosen audience [Google]. Turn it off for a pure retargeting ad group [House].
- Sensitive categories cannot use customer lists or lookalikes [Google].

## Step 4: Channels

Start with all channels [Google] unless there is a reason. Good reasons: vertical video only, so Shorts. A B2B team that sees poor leads from the Display Network, so Google channels only. Check the channel report before cutting.

## Step 5: Creative

| Asset | Count | Limit [Google] |
|-|-|-|
| Headline | 1 to 5 | 40 characters, one of 30 or fewer |
| Description | 1 to 5 | 90 characters |
| Business name | 1 | 25 characters |
| Images 1.91:1 and 1:1 | 1 to 20 each, 3 recommended | 600 x 314 and 300 x 300 pixels or larger |
| Image 4:5 | Optional, 3 recommended | 480 x 600 or larger |
| Logo 1:1 | 1 to 5 | 144 x 144 or larger |
| Video | 3 per shape recommended | 10 to 60 seconds recommended |
| Carousel | 2 to 10 cards | |

```
python3 scripts/check_assets.py demandgen assets.json
```

Give each ad one idea. Deliver at least three ideas, not three versions of one [House]:
- **B2C:** the product in use, the offer, a customer's words
- **B2B:** the problem in one line, a 15 second demo, a number from a real customer
- Video: the point and the brand in the first 5 seconds. Readable without sound.

## Step 6: Ramp up

1. Aim for 50 conversions before drawing conclusions [Google].
2. After a change, wait for 30 to 50 more [Google].
3. Keep bid changes to 15% or less, and avoid big changes in the first month [Google].
4. Budget: if use stays above about 80%, raise it by up to 15% [Google].
5. Creative edits go back through review, often 24 to 48 hours [Google].

## Step 7: Measure

- Use a 30 day view and leave out the newest days [Google].
- To compare with paid social, use Conversions (Platform Comparable) [Google]. Do not add it to normal conversions.
- Watch brand searches and total sales, not only the campaign.
- The real answer comes from a lift test. Use incrementality-test-planner.
- **A/B experiments**: test creative, audience, feed or bidding, one at a time. Google recommends a 50% split and needs at least 50 conversions per arm with conversion bidding [Google].

## Moving Display campaigns

Display is moving into Demand Gen. The migration cannot be undone, and paused campaigns can be included [Google].

1. Find what blocks it: shared budgets, lead form or call assets, ad group bid changes, campaign-level content exclusions.
2. Find what does not exist in Demand Gen: Manual CPC, viewable impressions, pay for conversions, portfolio bidding, seasonality adjustments, combined audiences.
3. Do not migrate during a lift study.
4. Expect ads to be reviewed again and the name to get "#2". Up to 42 days of performance history carries over [Google]. Save older reports anyway.

## Output

1. **Verdict** with the budget math
2. **Campaign settings**: goal, bidding, budget, channels, locations
3. **Ad groups**: audience, exclusions, optimized targeting on or off
4. **Creative**: text, image list, short video scripts, checker result
5. **First 6 weeks**: what to check and when
6. **Measurement plan**
7. **Open items**

## Rules

- Never judge it on last click alone.
- Never recommend it when the budget math fails. Show the math.
- Never call a lookalike or an optimized audience strict targeting.
- Never invent a customer quote or a result.
