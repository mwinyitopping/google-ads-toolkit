![Google Ads Toolkit: nineteen Claude skills to plan, build, run and check Google Ads](assets/banner.png)

<p align="center">
  <a href="#the-skills">Skills</a> ·
  <a href="#b2c-or-b2b">B2C and B2B</a> ·
  <a href="#install">Install</a> ·
  <a href="#example">Example</a> ·
  <a href="#what-changes-in-2027">2027 dates</a> ·
  <a href="#google-rule-or-house-rule">Sources</a> ·
  <a href="#limits">Limits</a>
</p>

# Google Ads Toolkit

Nineteen skills that teach Claude to do the working parts of Google Ads, from the budget split to the holdout test. They cover Search, AI Max, Performance Max, Demand Gen, Shopping, YouTube, App and travel campaigns, Local Services Ads and Display & Video 360. Each one asks for the account's own numbers and returns something you can use, with the math shown.

- **For B2C and B2B.** A store, a local service and a company with a six month sales cycle get different advice, not the same template.
- **Sourced.** Google's rules link to Google's own pages, checked in December 2026, with the changes dated 2027.
- **Honest about opinion.** Working rules are labelled as house rules, never passed off as Google's.
- **Safe with money.** The pacing script changes a budget only after a person approves it. The skills tell you to keep Google's auto-apply recommendations off, and to start new Search campaigns with AI Max off.

## The skills

| Stage | Skill | Use it when you want to |
|-|-|-|
| **Plan** | [Strategy generator](#strategy-generator) | Plan an account from a business and a budget |
| | [Conversion tracking planner](#conversion-tracking-planner) | Count the right things, from first click to CRM |
| | [Audience strategy builder](#audience-strategy-builder) | Decide who to reach and who to leave out |
| | [Naming convention builder](#naming-convention-builder) | Name campaigns so reports and scripts can read them |
| **Build** | [RSA copy builder](#rsa-copy-builder) | Write search ads that fit Google's limits |
| | [Negative keyword builder](#negative-keyword-builder) | Block the wrong searches without blocking buyers |
| | [AI Max advisor](#ai-max-advisor) | Decide on AI Max, set its controls and test it |
| | [Performance Max builder](#performance-max-builder) | Build or fix Performance Max |
| | [Demand Gen builder](#demand-gen-builder) | Reach people who are not searching yet |
| | [Shopping and feed optimizer](#shopping-and-feed-optimizer) | Get more from a product feed |
| | [YouTube campaign planner](#youtube-campaign-planner) | Buy reach or views, with scripts |
| | [App campaign planner](#app-campaign-planner) | Get users who do more than install |
| | [Travel campaign planner](#travel-campaign-planner) | Fill rooms and tours, and move off Hotel campaigns |
| | [Local Services Ads planner](#local-services-ads-planner) | Pay per lead, and prepare for the move to Performance Max |
| | [Display & Video 360 planner](#display--video-360-planner) | Decide if you need it, then plan it |
| **Run** | [Smart Bidding advisor](#smart-bidding-advisor) | Pick a bid strategy and the number to set |
| | [Pacing monitor](#pacing-monitor) | Keep spend inside a monthly cap, with approval for every change |
| **Check** | [Account audit](#account-audit) | Find what is wrong and what to fix first |
| | [Incrementality test planner](#incrementality-test-planner) | Prove whether ads cause extra sales |

### Plan

#### Strategy generator

> **Ask:** Plan Google Ads for a B2B payroll company with $12,000 a month. Leads come from a demo form and we use HubSpot.

**You get** a campaign mix, the split in dollars, conversion setup with values, ad group themes, a bidding path and a phased roadmap. It checks tracking first, and says so when the budget is too small to learn from.

[Read the skill](skills/google-ads-strategy-generator/SKILL.md)

#### Conversion tracking planner

> **Ask:** We sell software with a 90 day sales cycle and use Salesforce. What should Google Ads optimize for?

**You get** a map from click to money, which action to bid on, count and value settings, CRM import steps and a test sheet.

[Read the skill](skills/conversion-tracking-planner/SKILL.md)

#### Audience strategy builder

> **Ask:** We have 8,000 past customers. How should we use them?

**You get** a list plan, what works in each campaign type, exclusions, policy limits, and a plain statement of what Google cannot target.

[Read the skill](skills/audience-strategy-builder/SKILL.md)

#### Naming convention builder

> **Ask:** Here are my 14 campaign names. Standardize them.

**You get** naming rules, the finished names for campaigns, ad groups and experiments, a map from old to new, and a list of what may break when you rename.

[Read the skill](skills/campaign-naming-convention-builder/SKILL.md)

### Build

#### RSA copy builder

> **Ask:** Write search ads for our emergency plumbing ad group. This is the landing page.

**You get** up to 15 headlines and 4 descriptions per ad, with advice on pinning and claims that need proof. A script checks character counts, duplicates and risky punctuation.

[Read the skill](skills/rsa-copy-builder/SKILL.md) · [Checker script](skills/rsa-copy-builder/scripts/check_rsa.py)

#### Negative keyword builder

> **Ask:** Build negatives from this search terms report. We sell new furniture only.

**You get** negatives by level and match type, ready to paste, and a check against your keywords and converting searches so a negative does not block a good customer.

[Read the skill](skills/negative-keyword-builder/SKILL.md)

#### AI Max advisor

> **Ask:** AI Max turned itself on in our new campaign. Keep it?

**You get** a decision per campaign, every control with its value, URL exclusions and text guidelines to paste, and an experiment plan.

[Read the skill](skills/ai-max-advisor/SKILL.md)

#### Performance Max builder

> **Ask:** Our Performance Max leads are cheap but nobody buys. Fix it.

**You get** a verdict on whether to run it, asset groups with text checked against the limits, search themes, exclusions, and what to look at in weeks 1, 3 and 6.

[Read the skill](skills/performance-max-builder/SKILL.md) · [Asset checker](skills/performance-max-builder/scripts/check_assets.py)

#### Demand Gen builder

> **Ask:** We want new customers from YouTube and Discover. Budget is $9,000 a month.

**You get** the budget math first, then audiences, channels, creative ideas, a ramp up plan and a fair way to measure it.

[Read the skill](skills/demand-gen-builder/SKILL.md) · [Asset checker](skills/demand-gen-builder/scripts/check_assets.py)

#### Shopping and feed optimizer

> **Ask:** Here is our product feed. Why do half the products get no traffic?

**You get** a feed check by script, new titles, labels by margin, a campaign structure and the images that miss the 2027 size rule.

[Read the skill](skills/shopping-feed-optimizer/SKILL.md) · [Feed checker](skills/shopping-feed-optimizer/scripts/check_feed.py)

#### YouTube campaign planner

> **Ask:** Plan a YouTube launch for our new running shoe in Canada.

**You get** the right campaign type, formats, reach math, video scripts with timing, and success measures agreed before launch.

[Read the skill](skills/youtube-campaign-planner/SKILL.md)

#### App campaign planner

> **Ask:** Installs cost $3 but few people subscribe. What should we bid on?

**You get** the event to bid on, the highest bid the app can afford, budgets by platform, assets and iOS measurement tasks.

[Read the skill](skills/app-campaign-planner/SKILL.md) · [Asset checker](skills/app-campaign-planner/scripts/check_assets.py)

#### Travel campaign planner

> **Ask:** We run manual Hotel campaigns for six properties. What do we do before Google moves them?

**You get** the booking value after cancellations, a campaign plan, and a move sheet that rebuilds bids so longer stays are not underbid.

[Read the skill](skills/travel-campaign-planner/SKILL.md)

#### Local Services Ads planner

> **Ask:** I run a plumbing company. Half my Local Services leads are junk.

**You get** the highest price a lead is worth, settings, a routine for calls and ratings, and a checklist for the move into Performance Max.

[Read the skill](skills/local-services-ads-planner/SKILL.md)

#### Display & Video 360 planner

> **Ask:** Our agency wants to move $50,000 to Display & Video 360. Should we?

**You get** a verdict with the fee math, then structure, pacing, bidding, suitability settings and a first month plan.

[Read the skill](skills/display-video-360-planner/SKILL.md)

### Run

#### Smart Bidding advisor

> **Ask:** CPA is $142 on Maximize Conversions, 80 conversions last month, budget is not limited. What should I set?

**You get** one recommendation with an exact number, the calculation, a break-even check and the date to judge it.

[Read the skill](skills/smart-bidding-advisor/SKILL.md)

#### Pacing monitor

> **Ask:** Set up pacing alerts for my account. I want to approve every budget change.

**You get** the daily budgets that fit your cap, one Google Ads script and a Google Sheet setup. Each morning the script checks the whole account against the cap and proposes changes. It applies only the rows a person ticks.

[Read the skill](skills/pacing-monitor-setup/SKILL.md) · [Script](skills/pacing-monitor-setup/scripts/pacing-approval.js)

### Check

#### Account audit

> **Ask:** Audit this account. CPA has doubled since summer and I do not know why.

**You get** a tracking verdict, a decision for each campaign, wasted spend counted once, and an order of work. It also flags the 2027 changes that affect the account.

[Read the skill](skills/google-ads-account-audit/SKILL.md)

#### Incrementality test planner

> **Ask:** Is Performance Max bringing new sales, or taking credit for them?

**You get** the right test for your volume, setup steps, rules agreed before launch, and a calculator that reads the result.

[Read the skill](skills/incrementality-test-planner/SKILL.md) · [Calculator](skills/incrementality-test-planner/scripts/geo_lift.py)

## Install

**Claude Code.** Run these two commands inside Claude Code:

```
/plugin marketplace add mwinyitopping/google-ads-toolkit
/plugin install google-ads-toolkit@google-ads-toolkit
```

**One skill only.** Copy its folder from `skills/` into `~/.claude/skills/`. Every skill works alone.

Then ask in plain words. Claude picks the skill that fits.

## Example

Four markets kept their ads and four went without. The calculator compares how each group changed. This runs on [made-up data](examples/geo-lift-example.csv):

```
python3 skills/incrementality-test-planner/scripts/geo_lift.py examples/geo-lift-example.csv
```

```
Exposed geos: 4   Withheld geos: 4
Expected conversions without the ads: 928.8
Incremental conversions: 228.2
Lift: 24.6%
Lift with one geo removed: 23.9% (without Market G) to 25.2% (without Market C)
Incremental CPA: 77.12
Incremental ROAS: 129.7%
Permutation p-value: 0.029 from 70 group assignments
Reading: a difference this large is unlikely from chance alone.
The p-value is only valid if geos were assigned to groups at random.
The range with one geo removed is a stability check, not a confidence interval.
```

## B2C or B2B

The campaign types are the same. What counts as success is not.

| | B2C | B2B |
|-|-|-|
| Bid on | Purchase or booking, with its value | A qualified lead or meeting from the CRM |
| Usual problem | Sales that lose money after margin | Too few conversions to learn from |
| Copy | Price, delivery, reviews | Who it is for, proof, a price that filters |
| Judge after | Weeks | A full cycle of the stage you bid on |

Every skill reads the same guide: [business-models.md](shared/business-models.md). It separates eight models, because a wholesaler with an online store and a software company are both B2B and need different plans.

## What changes in 2027

| When | Change |
|-|-|
| January | New Dynamic Search Ads campaigns can no longer be created |
| 31 January | Merchant Center product images must be at least 500 x 500 pixels |
| January | Hotel campaigns: the replacement, Search campaigns for Travel, becomes generally available |
| February | Remaining Dynamic Search Ads move to AI Max |
| February | Call-only ads stop showing |
| February | Search campaigns lose the current Display Network spend setup |
| Early 2027 | Financial services verification starts in the United States and Canada |
| During 2027 | Local Services Ads outside the United States move into Performance Max |

The full list, with links to Google, is in [google-facts.md](shared/google-facts.md). Limits for each campaign type are in [campaign-facts.md](shared/campaign-facts.md), and travel, Local Services Ads and Display & Video 360 are in [specialist-facts.md](shared/specialist-facts.md).

## Google rule or house rule?

A lot of paid search advice presents a habit as a Google rule. These skills keep the two apart:

- **[Google]** means a linked Google page supports it.
- **[House]** means it is a working rule from practice, such as a budget split or a step size. Change it when your data says otherwise.

Where Google's own pages disagree, the facts file shows both and says which reading is used.

Google edits its pages often. If a decision depends on a fact and the check date is more than 60 days old, open the link again.

## Limits

- The pacing script passed tests against simulated Google services. It has not been run in a live Google Ads account. Preview it first and start with one low risk campaign.
- Travel, Local Services Ads and Display & Video 360 are changing quickly. Check those links again after 30 days, not 60.
- Standalone Display is moving into Demand Gen, so it is covered there.
- The skills work from what you paste or upload. They do not connect to your Google Ads account.
- This is advertising advice, not legal or compliance review.
- Independent work, not made or endorsed by Google. Google Ads is a trademark of Google LLC.

## Contributing

Found a fact that is out of date? Open an issue with the link to the Google page.

To change a shared fact, edit `shared/`, then run `./sync-references.sh`. Tests need Node 20 or newer and Python 3.9 or newer:

```
node tests/pacing.test.js
python3 tests/test_python.py
```

## Author and license

Made by Mwinyi Topping. Free to use, change and share under the [MIT license](LICENSE).
