---
name: campaign-naming-convention-builder
description: Create a Google Ads naming convention and the actual names for campaigns, ad groups, asset groups and experiments, plus a rename map for an existing account. Use when someone asks how to name campaigns, standardize messy names, or set naming rules for a team or agency.
---

# Campaign Naming Convention Builder

Produce naming rules a team can follow, and the finished names for this account. The convention is a [House] system. Google does not require any naming format.

`references/google-facts.md` holds dated Google changes. Two affect names: Dynamic Search Ads and standalone Display are both being folded into other campaign types.

If `about-business.md` is in the folder, the attachments or the project, read it first and do not ask for what it answers. What the user says or exports now wins over it: point out differences. Flag any figure you use from it that is undated, over 90 days old or for a past month. No file is fine.

## Inputs

Required: campaign types in use, markets, product or service lines, keyword match types, and whether this is one business or an agency with several clients.

Helpful: a list of current names, and any script, dashboard, sheet or CRM rule that reads campaign names.

## Format

```
Type | Mode | Segment | Market
```

One separator everywhere: a space, a pipe, a space. Pick one spelling for each value and never mix spellings, because filters and reports match text exactly.

### Type

| Value | Use for |
|-|-|
| `Search` | Every Search campaign, with or without AI Max |
| `PMax` | Performance Max |
| `Shopping` | Standard Shopping |
| `DemandGen` | Demand Gen |
| `Video` | Video reach or view campaigns |
| `App` | App campaigns |
| `Hotel` | Existing Hotel campaigns only. These are moving to Search |
| `Display` | Existing Display campaigns only. These are moving into Demand Gen |

AI Max is a setting inside a Search campaign, not a campaign type, so it belongs in Mode.

### Mode

| Value | Use for |
|-|-|
| `Exact`, `Phrase`, `Broad` | Main match type in a Search campaign without AI Max |
| `Mixed` | Several match types, no AI Max |
| `AIMax` | Search campaign with AI Max on |
| `Feed` | Performance Max, Shopping or Demand Gen with a product feed |
| `NoFeed` | Performance Max or Demand Gen without a product feed |
| `Travel` | Search campaign for Travel, with a travel feed |
| `PayPerLead` | Performance Max with pay-per-lead goals, the former Local Services Ads |
| `Reach`, `Views` | Video campaign goal |
| `Installs`, `Engagement`, `PreReg` | App campaign type |

If someone changes the setting, the name must change too. If the team will not keep up with that, leave Mode out and use campaign labels.

### Segment

`Brand`, `NonBrand`, `Competitor`, `Prospecting`, `Retargeting`, or a product line. If the business sells to both, add `B2B` or `B2C`, using the split in `references/business-models.md`. Join two parts with a hyphen: `NonBrand-Footwear`, `NonBrand-B2B`.

### Market

Country code (`US`, `CA`, `GB`), city or region (`Toronto`, `Northeast`), or `MultiMarket`. Use ISO country codes, so `GB` and not `UK`.

### Agency accounts

Client names are only needed when reports combine accounts. Then add a client code first: `ACME | Search | Exact | Brand | US`.

## Examples

```
Search | Exact | Brand | US
Search | AIMax | NonBrand | US
Search | Phrase | Competitor | US
PMax | Feed | Footwear | US
PMax | NoFeed | Prospecting | CA
Shopping | Feed | Apparel | US
DemandGen | NoFeed | Prospecting | US
Video | Reach | Prospecting | US
App | Installs | Prospecting | US
```

## Ad groups and asset groups

```
Ad group:     Intent | Theme
Asset group:  Product or audience | Theme
```

Examples: `ReadyToBuy | Pricing`, `Problem | Slow Reporting`, `Footwear | Trail`. Add the match type only if ad groups are split by match type.

### Campaign IDs

If the same idea runs in several channels, give it one ID and put it last: `ReadyToBuy | Pricing | idea014`. The campaign name stays as it is. `references/campaign-id.md` has the link, form and CRM steps. Offer it when they ask which idea brings customers, not every time.

## Experiments

```
Base campaign name | TEST | Variable | YYYYMM
```

Example: `Search | Phrase | NonBrand | US | TEST | AIMax | 202701`. Use the start month. Name one variable only. If two things change, the test cannot say which one worked.

## Renaming an existing account

| Current name | New name | Read by |
|-|-|-|

Before renaming:
1. List every script, dashboard, sheet, automated rule and CRM rule that reads names. Update them in the same session.
2. Check tracking templates and final URL suffixes. If they write the campaign name into the URL, analytics will show the old and new name as two campaigns.
3. Export the current names and campaign IDs, so the change can be reversed.
4. Rename outside of a reporting deadline.

A rename is not among the changes Google lists as starting the Learning status. That is what Google's page supports. It does not state in words that a rename is safe.

The pacing script in pacing-monitor-setup finds campaigns by ID, so a rename does not break it, unless its `campaignNameContains` setting is used. Scripts that look up campaigns by name will break.

## Output

1. **Reference card**: format, allowed values, one example per type
2. **Finished names** for this account: campaigns, ad groups, asset groups
3. **Experiment format** with one example
4. **Rename map**, if the account exists
5. **What reads the names**, and what to update

## Rules

- Give real names, not only the template.
- Keep names free of numbers that will go stale, such as budgets and targets.
- Never leave an element blank or use a dash as filler. Use a listed value.
- If the client already has a consistent convention, say so and extend it. Do not replace a working system.
