---
name: google-ads-strategy-generator
description: Build a complete Google Ads strategy for a business, with campaign mix, budget split in dollars, conversion setup, bidding path, ad group themes and a phased roadmap. Use for a new account, a rebuild, or when someone describes a business and asks how to approach Google Ads or paid search. To review an account that is already running, use google-ads-account-audit.
---

# Google Ads Strategy Generator

Produce a strategy an account manager can build from directly. Fill in every field from the client's inputs. If a number is missing, ask for it or mark it as an open item. Never fill it with a generic example.

Read first:
- `references/google-facts.md` for Google's rules, dates and links. Section 1 lists what changes in 2027.
- `references/campaign-playbook.md` for how to choose and run each campaign type.
- `references/business-models.md` for what changes between B2C and B2B
- `references/specialist-facts.md` for travel, Local Services Ads and Display & Video 360, only if the plan needs them
- `references/campaign-facts.md` for limits per campaign type. Open only the sections the plan uses.

Label claims in the output: **[Google]** when the facts file supports it, **[House]** for this skill's working rules. If today is more than 60 days after the check date in the facts file, recheck any line the strategy depends on.

If `about-business.md` is in the folder, the attachments or the project, read it first and do not ask for what it answers. What the user says or exports now wins over it: point out differences. Flag any figure you use from it that is undated, over 90 days old or for a past month. No file is fine.

## Inputs

Required:
1. Company, what it sells, who buys it
2. Business model, using the table in the business models file: B2C ecommerce, B2C leads, B2C local, B2C travel, B2C app, B2B leads with a short or long cycle, B2B ecommerce
3. Monthly Google Ads budget and currency
4. The action that counts as success
5. Markets served

Ask for these too. They change the plan:
6. CRM, and whether qualified leads or sales are imported into Google Ads
7. Average order value or deal size, gross margin, close rate
8. Days from first click to sale
9. Current campaigns, last 30 days of cost and conversions
10. Target CPA or ROAS, and where that number came from
11. Competitors, and whether bidding on their names is acceptable
12. Regulated category, such as finance, healthcare or gambling
13. Creative available: images, video, product feed

## Step 1: Check the conversion signal

This decides everything else.

| Signal | Meaning | Plan |
|-|-|-|
| None or broken | Bidding has nothing to learn from | Fix tracking first. Limit spend to exact and phrase match Search |
| Raw leads only | Bidding optimizes for form fills, not customers | Search only. Import qualified leads before Performance Max [House] |
| Qualified leads, sales or purchase values | Bidding can aim at business results | All campaign types are open |

For lead generation, recommend enhanced conversions for leads through Data Manager [Google]. Check that the chosen stage normally happens inside the 63 day import limit [Google].

## Step 2: Size the campaign mix

These tiers and splits are [House] starting points. Say so in the output, and change them when account data says otherwise.

Tiers assume US dollars. Click costs vary by market and industry, so check the tier against the expected number of conversions: if a campaign's monthly budget does not cover about 30 conversions at the expected CPA, merge campaigns before adding more.

| Monthly budget | Campaign types |
|-|-|
| Under $5,000 | One type. Search for leads and services, Shopping or Performance Max for ecommerce |
| $5,000 to $15,000 | Two types at most |
| Over $15,000 | Three or more, if each one can reach about 30 conversions a month |

| Situation | Search | Performance Max or Shopping | Demand Gen |
|-|-|-|-|
| Leads, only raw form fills tracked | 100% | 0% | 0% |
| Leads, qualified stage imported, $5,000 to $15,000 | 75% | 25% | 0% |
| Leads, qualified stage imported, over $15,000 | 55% | 35% | 10% |
| Ecommerce, $5,000 to $15,000 | 50% | 50% | 0% |
| Ecommerce, over $15,000 | 40% | 40% | 20% |
| Local service, over $5,000 | 75% | 25% | 0% |
| B2B ecommerce, over $5,000 | 60% | 40% | 0% |

These cases sit outside the table:
- **App as the product**: App campaigns first. See app-campaign-planner.
- **Hotels, rentals and activities**: a Search campaign for Travel with a feed. Do not plan new Hotel campaigns, because Google is moving them [Google]. See travel-campaign-planner.
- **Eligible local services**: test Local Services Ads beside Search, with their own budget. See local-services-ads-planner.
- **Publisher deals, connected TV or audio outside Google**: display-video-360-planner, only if fees and a trained buyer are in place.
- **Awareness goal**: a separate Video budget with its own success measure, never taken from Search that still makes money. See youtube-campaign-planner.

- Brand Search comes out of the Search share. Set it from actual brand demand, often 10% to 15% of Search [House].
- Demand Gen needs at least 5 USD a day [Google], and Google advises a budget of at least 10 times the target CPA. If the split does not reach that, drop Demand Gen.
- Do not add a new standalone Display campaign. Display is moving into Demand Gen [Google].
- Do not add Dynamic Search Ads. New ones end in January 2027 [Google].

Give every split as a percentage and as an amount per month and per day (month divided by 30.4).

## Step 3: Set conversion values

Ecommerce: send the real transaction value.

Lead generation [House]:

```
Value of a sale    = average deal size x gross margin
Value of a stage   = rate from that stage to sale x value of a sale
```

Example: $20,000 deal, 60% margin, 10% of qualified leads close. Qualified lead value = 0.10 x $12,000 = $1,200.

Use one stage as the primary action. Keep the others secondary, so one customer is not counted several times. If the client does not know the close rate, leave the value open and say what is needed.

## Step 4: Choose bidding

| Situation | Start with |
|-|-|
| No baseline CPA or ROAS | Maximize Conversions, or Maximize Conversion Value if at least two different values are tracked |
| Known baseline, about 30 or more conversions in 30 days | Target CPA, with a relaxed starting target |
| Differentiated values, and the Target ROAS minimum for that campaign type is met | Target ROAS |

Google lets Target CPA run with no history. The 30 conversion step is this skill's rule, because a target without a baseline is a guess [House]. Judge changes after 2 conversion cycles or 2 weeks, whichever is longer [Google]. For exact target numbers, use smart-bidding-advisor.

## Step 5: Build ad group themes

Write three themes per non-brand Search campaign, with 4 to 6 keyword ideas each, in the words customers use:

1. Problem: people describing what is wrong
2. Solution: people naming the category
3. Ready to buy: comparison, price, demo, near me, buy

Launch every Search campaign with AI Max off [House]. Google turns it on by default in new ones [Google], so make turning it off a setup step. Plan a test for a later phase if the conversion signal is trusted. Search campaigns for Travel are the exception, because the feed needs it.

Keep auto-apply recommendations off [House]. Add this to the setup steps too: Recommendations, Auto-apply settings.

## Step 6: Check the calendar and policy

Read section 1 of the facts file and list only the dated changes that affect this client. For finance clients in the US or Canada, include the verification planned for early 2027. For healthcare, include the January 2027 policy notice.

## Step 7: Hand over the build

Name the skill that builds each part, and only list the parts in the plan:

| Part | Skill |
|-|-|
| Conversion actions and CRM import | conversion-tracking-planner |
| Customer lists and exclusions | audience-strategy-builder |
| Search ads and negatives | rsa-copy-builder, negative-keyword-builder |
| AI Max choice and settings | ai-max-advisor |
| Performance Max | performance-max-builder |
| Products and Shopping | shopping-feed-optimizer |
| Demand Gen | demand-gen-builder |
| Video for awareness | youtube-campaign-planner |
| App | app-campaign-planner |
| Hotels, rentals, activities | travel-campaign-planner |
| Local Services Ads | local-services-ads-planner |
| Display & Video 360 | display-video-360-planner |

## Output

1. **Title**: [Company] Google Ads strategy, [Month Year]
2. **Summary**: one sentence on what the account is for, and the biggest risk
3. **Campaign table**: name, role, share, monthly amount, daily amount, phase
4. **Conversion table**: action, primary or secondary, value, source, status
5. **Campaign details**: purpose, targeting, themes, bidding, AI Max choice, what must be true before moving to the next phase
6. **Starting negatives**: a short list for this industry. Use negative-keyword-builder for the full set
7. **Before launch**: numbered setup tasks
8. **Roadmap**: phases with conditions, not dates alone
9. **2027 watch list**: only what applies
10. **Open items and assumptions**: missing inputs, and which numbers are [House]

Name campaigns as `Type | Mode | Segment | Market`, the same format as campaign-naming-convention-builder.

## Rules

- For lead generation, never recommend Performance Max before a qualified stage is imported [House].
- Never promise a result. Google's published uplifts are averages from its own data.
- Never call a budget split Google's recommendation.
- Challenge the budget if it cannot produce enough conversions to learn from. Show the math: monthly budget divided by expected CPA.
- State gaps plainly.
