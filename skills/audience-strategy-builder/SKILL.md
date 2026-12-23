---
name: audience-strategy-builder
description: Build an audience plan for Google Ads, with customer lists, site visitors, lookalikes, custom and in-market segments, exclusions, new customer goals and policy checks, matched to each campaign type for B2C and B2B. Use for remarketing, Customer Match, targeting or observation, reaching job titles or companies, first-party data, or audience limits for finance, housing, jobs and health.
---

# Audience Strategy Builder

Decide who to reach, who to leave out and how strict each campaign type really is. In Google Ads, many audience settings are hints and not limits. Say which is which.

Read first:
- `references/campaign-facts.md`, section 7, for list sizes, access rules and limits
- `references/business-models.md` for B2C and B2B differences

Label claims **[Google]** or **[House]**.

If `about-business.md` is in the folder, the attachments or the project, read it first and do not ask for what it answers. What the user says or exports now wins over it: point out differences. Flag any figure you use from it that is undated, over 90 days old or for a past month. No file is fine.

## Inputs

Required: business model, campaign types in use, countries, customer list size with the fields available, monthly site visitors, and the product category.

Ask for: consent and privacy policy status, account age and lifetime spend, CRM stages, repeat purchase cycle, who must never see ads.

## Step 1: Policy first

| Category | Limit [Google] |
|-|-|
| Health, and other sensitive interests | No customer lists, site visitor lists or lookalikes. Google's own segments are allowed |
| Housing, employment, consumer finance in the US and Canada | No targeting by age, gender, parental status, marital status or ZIP code |
| Under 18 | No personalized ads |

If one applies, build the plan inside the limit from the start. Link the [policy](https://support.google.com/adspolicy/answer/143465).

## Step 2: Know how strict it is

| Campaign type | Audiences act as |
|-|-|
| Search, Shopping | **Observation** by default for reporting, or **Targeting** to limit who sees ads |
| Performance Max | A signal. Never a limit |
| Demand Gen | Chosen audience, widened by optimized targeting unless you turn it off. Lookalikes are a signal since March 2026, unless the account opts out [Google] |
| Video | Targeting. Google advises against narrow targeting on reach campaigns [Google] |
| App for engagement | A list of app users is required [Google] |

Start with Observation in Search [Google]. Move to Targeting only for a separate campaign with its own ads, such as past visitors on broad terms [House].

## Step 3: Build the lists

| Priority | B2C | B2B |
|-|-|-|
| 1 | Buyers, last 540 days | Customers, and closed deals from the last 2 years |
| 2 | High value buyers, top 20% by profit | Open opportunities |
| 3 | Cart and checkout visitors | Visitors to pricing, demo and integration pages |
| 4 | Lapsed buyers, past the normal repeat cycle | Lost deals, 6 to 12 months ago |
| 5 | Product viewers | Webinar and guide signups |
| 6 | App users, video viewers | Trial users who did not convert |

Facts that decide what is possible [Google]:
- At least 100 active users in the last 30 days for Search, Display and YouTube. Customer lists not uploaded or refreshed since 1 February 2024 need 1,000.
- Customer list members expire after 540 days. A list needs at least 100 members added or updated in that time to stay eligible.
- **Access.** Every compliant account can use customer lists for observation and exclusion. Targeting and manual bid changes need 90 days of history and more than 50,000 USD lifetime spend.
- Only data that customers gave the business directly. Bought lists are not allowed.
- New connections should use Data Manager, not the Google Ads API.

Match size check [House]: expect a good part of a list not to match. B2B lists match worse, because work emails are often not tied to a Google account. Collect a phone number and a personal email only where the customer offers it.

## Step 4: Reach new people

- **Custom segments** (Demand Gen, Display, Video, not Search [Google]): built from search terms, sites or apps. For B2B this is the closest thing to targeting a category buyer.
- **In-market and detailed demographics**: available in Search, Shopping, Demand Gen, Display and Video [Google].
- **Life events**: Demand Gen, Display and Video [Google]. Moving, marriage, new business.
- **Lookalikes**: Demand Gen only. Seed with best customers. Never with all leads.

**B2B honesty check.** No Google page checked for this toolkit in December 2026 offers targeting by job title or by named company. Look in the account under detailed demographics for employment segments, and test their size before planning on them. If the plan depends on reaching 200 named companies, Google is not the main channel. What works: narrow keywords, customer lists by account, page content that filters, and offline conversion data that teaches bidding who is worth it.

## Step 5: Exclusions

- B2C: recent buyers for the length of the repeat cycle, staff, support page visitors
- B2B: current customers, careers page visitors, partners, students where a list exists
- Do not exclude current customers from brand Search without thinking. They use it to log in, but they also buy more.

## Step 6: New and past customers

Customer lifecycle goals can bid more for new customers, or only for new ones. Most need a purchase goal [Google]. New Customer Only is the setting that can work for leads without one. The value to enter comes from the client's own repeat profit. See smart-bidding-advisor for the table.

## Output

1. **Policy result**
2. **List plan**: name, rule, length, size now, usable or not, source
3. **Campaign map**: campaign, audience, strict or signal, ad message
4. **Exclusions**
5. **Upload plan**: fields, refresh rhythm, owner, consent status
6. **What Google cannot target** for this client, and what to do instead
7. **Open items**

## Rules

- Never ask the user to paste real customer data. Ask for counts and column names.
- Never suggest text that shows the ad knows something personal.
- Never call a signal targeting.
- Never cut reach to a small list and then blame the bidding.
