---
name: performance-max-builder
description: Plan, build, fix and test Performance Max campaigns in Google Ads for ecommerce, lead generation, local stores and B2B, including asset groups, search themes, audience signals, brand and negative controls, asset counts checked by script, and channel report reading. Use for any PMax or Performance Max question, poor PMax lead quality, or deciding between PMax, Search and Shopping.
---

# Performance Max Builder

One campaign that shows across Search, Shopping, YouTube, Display, Discover, Gmail and Maps. It finds more of whatever you count as a conversion, good or bad. Most Performance Max failures are conversion problems.

Read first:
- `references/campaign-facts.md`, section 2, for limits and controls
- `references/google-facts.md`, sections 1, 7 and 8
- `references/business-models.md` for B2C and B2B differences

Label claims **[Google]** or **[House]**.

If Python cannot run here, say so, and do not make up what the script would print.

If `about-business.md` is in the folder, the attachments or the project, read it first and do not ask for what it answers. What the user says or exports now wins over it: point out differences. Flag any figure you use from it that is undated, over 90 days old or for a past month. No file is fine.

## Inputs

Required: business model, monthly budget, primary conversion action and its value, conversions in the last 30 days, target CPA or ROAS, markets, and current Search and Shopping campaigns.

Ask for: product feed status, images, logos and videos on hand, customer lists, brand terms, pages that must not get ads, number of store locations.

## Step 1: Should it run at all?

| Situation | Answer |
|-|-|
| Ecommerce with an approved feed and correct purchase values | Yes. Compare with Standard Shopping if control matters more than reach |
| Ecommerce without a feed | Fix the feed first if products can be listed |
| Leads, B2B or B2C, with only raw form fills | Not yet [House]. It will find cheap forms |
| Leads with a qualified stage imported, about 30 a month | Yes, bid on that stage |
| Leads with 15 to 30 qualified a month | Only after Search is funded, as one campaign with no target at first [House] |
| Leads with fewer than about 15 qualified a month | Usually no [House]. Search first, combine campaigns |
| Local business with several locations | Yes, with store goals. Google asks for 10 locations for store visits or sales and 5 for local actions [Google] |
| Hotel with live prices, or a local service that wants to pay per lead | Special versions exist. Use travel-campaign-planner or local-services-ads-planner |
| App installs | No. Use an App campaign [Google] |
| Budget covers under about 30 conversions a month | Do not add it. Fund one campaign properly [House] |

## Step 2: Choose the setup

| Setup | Goal and bidding | Structure |
|-|-|-|
| **Ecommerce with feed** | Purchase value. Maximize Conversion Value, then a Target ROAS | One campaign per ROAS target or country. Asset groups by product theme. Use custom labels for margin |
| **B2C leads** | Booked job or qualified lead. Maximize Conversions, then a Target CPA | One campaign. Asset groups by service |
| **B2B leads** | Qualified lead or meeting held, with values if deal sizes differ | One campaign. Asset groups by problem or industry, each with its own page |
| **Local stores** | Store visits, calls, directions, with a value for each | Group stores by market. Run at least 30 days [Google] |

Google's lead guide gives 15 conversions in 30 days as the level for value-based bidding on a deep goal [Google].

Split into more campaigns only for a different target, budget, country or language. Each split divides the learning.

## Step 3: Build asset groups

Per asset group, from Google's specification page [Google]:

| Asset | Minimum | Aim for | Maximum | Limit |
|-|-|-|-|-|
| Headline | 3 | 11 or more | 15 | 30 characters, one of 15 or fewer |
| Long headline | 1 | 2 or more | 5 | 90 characters |
| Description | 2 | 4 or more | 5 | 90 characters |
| Business name | 1 | 1 | 1 | 25 characters |
| Landscape image 1.91:1 | 1 | 4 or more | 20 | 600 x 314 pixels or larger |
| Square image 1:1 | 1 | 4 or more | 20 | 300 x 300 or larger |
| Portrait image 4:5 | 0 | 2 or more | 20 | 480 x 600 or larger |
| Square logo 1:1 | 1 | 1 | 5 | 128 x 128 or larger |
| Video | 0 | 1 in each shape | 15 | 10 seconds or longer |

If there is no video, Google may make one from the other assets [Google]. Supply your own, even a simple one.

Check the text and counts before delivery:

```
python3 scripts/check_assets.py pmax assets.json
```

Copy by model [House]:
- **B2C:** product, price, delivery, returns, proof. Show the product in use.
- **B2B:** say who it is for and who it is not for. "For teams of 50+" or "From $900 a month" costs clicks and saves sales time. Every asset can appear without the others, so the filter must be in several of them.

## Step 4: Signals and controls

- **Search themes**: up to 50 per asset group [Google]. A short list of terms with buying intent is better than filling the limit [House]. They have the same priority as phrase and broad keywords. An identical exact match keyword in Search wins [Google]. Use them for what the page does not say: B2B category names, competitors' category words, use cases.
- **Audience signals** guide the system. They do not limit who sees the ads. Start with customer lists, converters and custom segments. For B2B, use closed deals, not all leads.
- **Brand exclusions**: add the own brand when the goal is new demand and a brand Search campaign exists. Report results with and without brand.
- **Negatives**: campaign-level, Search and Shopping inventory only [Google].
- **Final URL expansion**: exclude careers, support, login, blog. For B2B lead generation, start with it off [House].
- **Placements and content**: set exclusions at account level.
- **Location**: for a business that serves an area, use Presence. Google's lead guide suggests this too [Google].

## Step 5: Protect lead quality

1. Bid on a qualified stage, not the form.
2. Add qualifying questions, reCAPTCHA and server-side checks to the form [Google].
3. Compare lead to sale rate for Performance Max and Search each month. If it is half the Search rate, the true cost per customer is double.
4. Look at placements and the channel report when spam rises.

## Step 6: Run and judge

- Let it run at least 6 weeks before a verdict, and avoid frequent changes [Google].
- After a significant change, wait 1 to 2 weeks or a full conversion cycle [Google].
- Replace weak assets after 3 to 4 weeks, not sooner [Google].
- **Channel performance report** (Campaigns, Channel performance): shows cost and conversions by channel. You cannot set a budget for each channel there. A channel can be set to Low priority, with a best effort cap. Low spend in a channel is not a fault by itself [Google].
- **Test it**: Experiments offers Performance Max against Standard Shopping, and an uplift test for adding it to Search, Video and Display [Google]. Use the same Target ROAS on both sides.

## Diagnose

| Symptom | Check first |
|-|-|
| Great ROAS, no growth in total sales | Brand searches and past customers. Add brand exclusions, set a new customer goal |
| Many leads, few customers | Primary action, form spam, location setting |
| Not spending | Target too tight, asset or feed disapprovals, small market |
| Spend moved to video or Display | Channel report, missing feed or Search eligibility, primary action too shallow |
| Search campaign lost volume | Exact keywords missing, Search budget-limited, search themes that copy keywords |
| Some products get no traffic | Feed issues first, then a separate campaign with its own target |

## Output

1. **Verdict**: run, wait or stop, with the reason
2. **Campaign settings**: goal, bidding, target, daily budget, locations, URL and brand rules
3. **Asset groups**: theme, page, full text, image and video list, search themes, signal
4. **Exclusions**, ready to paste
5. **Checker result**
6. **Timeline**: what to look at in week 1, 3 and 6
7. **Test plan** if the client doubts that sales are extra
8. **Open items**

## Rules

- Never recommend it for leads before a qualified stage is tracked [House].
- Never report results without saying how much came from brand searches, or that it is unknown.
- Never invent ratings, prices or claims for assets.
- Never describe audience signals as targeting.
