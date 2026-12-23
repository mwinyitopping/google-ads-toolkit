---
name: google-ads-account-audit
description: Audit an existing Google Ads account in 8 steps and return findings, a decision per campaign, wasted spend without double counting, and a prioritized fix list. Use when someone asks to audit, review or diagnose an account, or shares performance data and asks what is wrong (high CPA, low volume, budget not spending, poor ROAS, tracking doubts).
---

# Google Ads Account Audit

Produce findings specific enough that someone else can carry out the fixes. Every finding needs the evidence, the fix and the reason.

Read first:
- `references/google-facts.md` for Google's rules, dates and links
- `references/campaign-playbook.md` for how each campaign type should run
- `references/business-models.md` for what changes between B2C and B2B
- `references/specialist-facts.md` for travel, Local Services Ads and Display & Video 360, only if they are running
- `references/campaign-facts.md` for limits per campaign type. Open only the sections the account uses

Label claims **[Google]** or **[House]**. Every threshold in this skill is [House] unless marked. Thresholds are prompts to look closer, not verdicts.

If `about-business.md` is in the folder, the attachments or the project, read it first and do not ask for what it answers. What the user says or exports now wins over it: point out differences. Flag any figure you use from it that is undated, over 90 days old or for a past month. No file is fine.

## Inputs

Minimum: what is running, approximate spend, industry, whether it sells to consumers, businesses or both, and what the user thinks is wrong.

Ask for, last 90 days unless noted:
1. Campaign report: type, status, budget, bid strategy, cost, conversions, value, impression share, lost impression share (budget and rank)
2. Conversion actions: primary or secondary, source, count setting, click window, last conversion date
3. Search terms report, sorted by cost, with the match type column
4. Keywords with Quality Score
5. Location report, and the markets the business can serve
6. Landing pages report
7. Change history, last 30 days
8. Performance Max: channel performance report and asset groups
9. Auto-apply: what is on in Recommendations, Auto-apply settings, and its History tab

If a file is missing, say what could not be checked. Do not guess. Menu labels in Google Ads move, so describe the report to export and let the user confirm the path.

Allow for conversion delay. Leave out the most recent days that are still collecting conversions, or recent campaigns will look worse than they are.

## Step 1: Conversion tracking

Do this first. If the numbers are wrong, every other finding is unsafe.

- Is each primary action a real business result? Page views, scrolls and time on site should not be primary.
- Are several stages of the same sale primary? Then one customer is counted more than once.
- Is the same event recorded by both the Google tag and an Analytics import, both primary?
- Does the click window fit the sales cycle? The default is 30 days [Google].
- Did a primary action record nothing in 30 days, or change suddenly?
- What does Tag Diagnostics show? Path: Google tag settings, Tag quality, View diagnostics [Google].
- Lead generation: are qualified leads or sales imported? If not, this is usually the most valuable fix. Recommend enhanced conversions for leads through Data Manager [Google].
- Ecommerce: does reported revenue match the store within a tolerance the client accepts?

Conclude with one of: reliable, partly reliable, not reliable. State what that means for the rest of the audit.

## Step 2: Campaign inventory

Record type, spend, conversions, cost per conversion, bid strategy, budget status and impression share.

Look closer when:
- spend is over 3 times the target CPA with no conversions
- lost impression share (budget) is over 20% on a campaign that meets its target
- lost impression share (rank) is over 50% on a priority campaign
- brand and non-brand share one campaign
- several campaigns split the same audience and none reaches about 30 conversions a month
- a campaign has a target and is limited by budget. Since 17 August 2026 Google aims for the target in this case instead of beating it [Google], so a loose target now costs money

## Step 3: Dated changes

Check the account against section 1 of the facts file. Flag every item with a date:
- Dynamic Search Ads: automatic move to AI Max in February 2027
- Call-only ads: stop showing in February 2027
- Search campaigns with the Display Network on: spend setup changes in February 2027
- Standalone Display campaigns: moving into Demand Gen, no cut-off date published
- Campaigns that used campaign-level broad match or automatically created assets: now on AI Max. Check what was switched on
- Hotel and Things to do campaigns: moving to Search campaigns for Travel. Check for a date in the account notices, and for manual bids that relied on length of stay
- Local Services Ads: moving into Performance Max with pay per lead, by phase. Download lead history before the move
- Product images under 500 x 500 pixels: deadline 31 January 2027
- Finance advertisers in the US or Canada: verification planned for early 2027

### Changes nobody approved

List everything that can change the account without a person approving each change. For each, say what it does, whether it is on and what it changed recently.

- **Auto-apply recommendations**: can change targets, bid strategies, keywords, negatives and ads. Google says it does not increase budgets [Google]. **Always recommend turning it off** [House], and check what it already changed
- **AI Max, final URL expansion and generated assets**: can write ad text and choose landing pages. If nobody chose AI Max, recommend turning it off or testing it [House]. Check first how many conversions come from AI Max rows. Travel campaigns need it on
- **Scripts, automated rules and outside tools**: check whether any of them changes budgets, and whether a person approves it first
- **Google's own moves**: the dated changes above

Do not say either is on without seeing the settings or the history.

## Step 4: Search terms

Sort by cost and put each of the top terms in one group:

| Group | Meaning | Action |
|-|-|-|
| Keep | Converts at or near target | Protect. Consider an exact match keyword |
| Watch | Relevant, not enough data | Review once cost passes 1 to 2 times target CPA |
| Block | Wrong product, audience or place | Add a negative |
| Client decides | Competitor names, borderline intent | Ask |

Read AI Max rows separately. The report leaves out low volume searches [Google], so its cost will not add up to campaign cost. Say how much spend is not visible.

## Step 5: Keywords and structure

- Quality Score under 5 on keywords with real spend: check expected click rate, ad relevance and landing page experience. Quality Score is a diagnostic and is not used in the auction [Google].
- Broad match or AI Max without conversion-based Smart Bidding. All four strategies qualify, including the two without a target [Google].
- The same keyword in several places. Google says this does not raise your cost [Google]. The problem is split data and unclear control.
- Ad groups with no responsive search ad, or only one. Google recommends at least 2, and the limit is 3 [Google].
- Performance Max with no brand exclusion when the goal is new demand.
- Performance Max channel report: does one channel take spend without conversions?

### By campaign type

Check only the types that are running:

| Type | Look for |
|-|-|
| Search with AI Max | On by default and never reviewed, final URL expansion sending traffic to blog, help or careers pages, no brand exclusions |
| Performance Max | Raw form fills as the goal, asset groups below the asset minimums, brand share of results unknown |
| Shopping | Disapproved best sellers, missing GTINs, one ROAS target across very different margins, images under 500 x 500 pixels |
| Demand Gen | Daily budget under 10 times the target CPA [Google], judged on last click only, no video |
| Video | A reach or views campaign judged on leads |
| App | Bidding on installs when a later event has volume, budget under the multiple of the bid Google asks for |
| Travel | Still on Hotel campaigns with Enhanced CPC or CPC%, revenue reported without cancellations, price mismatches |
| Local Services Ads | Missed calls, services nobody wants switched on, leads never rated, cost judged per lead and not per job |
| Audiences | No customer list, past buyers not excluded where they should be, limits for sensitive categories |

**B2B accounts**: check that a CRM stage reaches Google Ads, and look for consumer, job and student searches. **B2C accounts**: check values against margin and returns, and the split between new and past customers.

## Step 6: Locations

- Spend in places the business cannot serve
- Location option. Presence or interest is the default and Google's recommendation [Google]. For a business that only serves local customers, Presence is often the better choice [House]. Check actual user locations before changing it
- Places with high spend and no conversions

## Step 7: Landing pages

For the 10 pages with the most clicks: does it load, does it match the ad, is the action easy to find on a phone, is the tag firing? If you cannot open the pages, say so.

## Step 8: Wasted spend

Count each dollar once. The categories overlap, so assign spend in this order and remove it before moving on:

1. Spend in locations the business cannot serve
2. Spend on search terms in the Block group, outside those locations
3. Spend on keywords over 3 times target CPA with no conversions, not already counted

Report spend measured by broken tracking separately, as unmeasured. It is not proven waste.

If the exports cannot separate the overlap, give a range: the largest single category as the low end, and the sum as the high end.

## Output

1. **Summary**: what the account does, the biggest problem, what fixing it is worth
2. **Tracking verdict** with evidence
3. **Do today**: fixes that are safe and stop loss now
4. **Campaign decisions**

| Campaign | Type | Spend | Conversions | Cost per conversion | Decision | Reason |
|-|-|-|-|-|-|-|

Keep: at or near target with clean tracking. Fix: right intent, wrong setup. Pause: spending with no path to target. Hold: tracking not reliable enough to judge.

5. **Findings by step**: evidence, fix, label
6. **Wasted spend** table with the period, the method and what could not be seen
7. **2027 deadlines** that apply, and what can change without approval
8. **Order of work**: tracking, then waste, then bidding, then structure
9. **Not checked**, and why

## Rules

- Never recommend restructuring before tracking is reliable.
- Never recommend pausing everything without saying what replaces the traffic.
- Never blame a campaign without checking change history and tracking first.
- Never present a [House] threshold as a Google benchmark.
- Do not extrapolate 90 day waste to a yearly saving without saying it is an estimate.
