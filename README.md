![Google Ads Toolkit: eight Claude skills to plan, build, run and check Google Ads](assets/banner.png)

<p align="center">
  <a href="#the-skills">Skills</a> ·
  <a href="#install">Install</a> ·
  <a href="#example">Example</a> ·
  <a href="#what-changes-in-2027">2027 dates</a> ·
  <a href="#google-rule-or-house-rule">Sources</a> ·
  <a href="#limits">Limits</a>
</p>

# Google Ads Toolkit

Eight skills that teach Claude to do the working parts of Google Ads: the budget split, the ad copy, the target CPA, the audit, the holdout test. Each one asks for the account's own numbers and returns something you can use, with the math shown.

- **Sourced.** Google's rules link to Google's own pages, checked in December 2026, with the changes dated 2027.
- **Honest about opinion.** Working rules are labelled as house rules, never passed off as Google's.
- **Safe with money.** The pacing scripts change a budget only after a person approves it.

## The skills

| Stage | Skill | Use it when you want to |
|-|-|-|
| **Plan** | [Strategy generator](#strategy-generator) | Plan an account from a business and a budget |
| | [Naming convention builder](#naming-convention-builder) | Name campaigns so reports and scripts can read them |
| **Build** | [RSA copy builder](#rsa-copy-builder) | Write search ads that fit Google's limits |
| | [Negative keyword builder](#negative-keyword-builder) | Block the wrong searches without blocking buyers |
| **Run** | [Smart Bidding advisor](#smart-bidding-advisor) | Pick a bid strategy and the number to set |
| | [Pacing monitor](#pacing-monitor) | Keep spend on a monthly target, with approval for every change |
| **Check** | [Account audit](#account-audit) | Find what is wrong and what to fix first |
| | [Incrementality test planner](#incrementality-test-planner) | Prove whether ads cause extra sales |

### Plan

#### Strategy generator

> **Ask:** Plan Google Ads for a B2B payroll company with $12,000 a month. Leads come from a demo form and we use HubSpot.

**You get** a campaign mix, the split in dollars, conversion setup with values, ad group themes, a bidding path and a phased roadmap. It checks tracking first, and says so when the budget is too small to learn from.

[Read the skill](skills/google-ads-strategy-generator/SKILL.md)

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

### Run

#### Smart Bidding advisor

> **Ask:** CPA is $142 on Maximize Conversions, 80 conversions last month, budget is not limited. What should I set?

**You get** one recommendation with an exact number, the calculation, a break-even check and the date to judge it.

[Read the skill](skills/smart-bidding-advisor/SKILL.md)

#### Pacing monitor

> **Ask:** Set up pacing alerts for my account. I want to approve every budget change.

**You get** two Google Ads scripts and a Google Sheet setup. The first compares spend with your monthly target and suggests changes. The second applies only the rows a person approved that day.

[Read the skill](skills/pacing-monitor-setup/SKILL.md) · [Monitor script](skills/pacing-monitor-setup/scripts/pacing-monitor.js) · [Approval script](skills/pacing-monitor-setup/scripts/approval-executor.js)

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
```

## What changes in 2027

| When | Change |
|-|-|
| January | New Dynamic Search Ads campaigns can no longer be created |
| 31 January | Merchant Center product images must be at least 500 x 500 pixels |
| February | Remaining Dynamic Search Ads move to AI Max |
| February | Call-only ads stop showing |
| February | Search campaigns lose the current Display Network spend setup |
| Early 2027 | Financial services verification starts in the United States and Canada |

The full list, with links to Google, is in [google-facts.md](shared/google-facts.md).

## Google rule or house rule?

A lot of paid search advice presents a habit as a Google rule. These skills keep the two apart:

- **[Google]** means a linked Google page supports it.
- **[House]** means it is a working rule from practice, such as a budget split or a step size. Change it when your data says otherwise.

Where Google's own pages disagree, the facts file shows both and says which reading is used.

Google edits its pages often. If a decision depends on a fact and the check date is more than 60 days old, open the link again.

## Limits

- The pacing scripts passed tests against simulated Google services. They have not been run in a live Google Ads account. Preview them first and start with one low risk campaign.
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
