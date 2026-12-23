---
name: negative-keyword-builder
description: Design a negative keyword structure for a Google Ads account, with account-level, shared list, campaign and ad group negatives, match types and conflict checks. Use when someone asks what to block, wants starting negatives for a new account, or wants existing negatives organized. It plans the whole structure and also handles a pasted search terms sample.
---

# Negative Keyword Builder

Deliver negatives that are ready to paste, placed at the right level, with a match type on every line. Read `references/google-facts.md`, section 7, for limits and matching rules, and `references/business-models.md` for what changes between B2C and B2B.

The word lists here are [House] starting points. None of them is safe for every account. A wrong negative blocks good customers without any warning, so check each word against what the client sells.

If `about-business.md` is in the folder, the attachments or the project, read it first and do not ask for what it answers. What the user says or exports now wins over it: point out differences. Flag any figure you use from it that is undated, over 90 days old or for a past month. No file is fine.

## Inputs

Required: what is advertised, business model, who the customer is, and who is not.

Ask for:
1. Search terms report, last 90 days, with cost, conversions and campaign
2. Current keywords and current negatives
3. Campaign and ad group structure
4. Products or services not sold
5. Competitor policy: block, target, or mixed
6. Whether there is a separate brand campaign

## Where negatives go

| Level | Where | Limit [Google] | Use for |
|-|-|-|-|
| Account | Admin, Account settings, Negative keywords | 1,000 | Searches no campaign should ever show for. Covers Search and Shopping inventory, including Performance Max |
| Shared list | Negative keyword lists, applied to chosen campaigns | 20 lists of 5,000 | A theme that several campaigns share |
| Campaign | The campaign's negative keywords | 10,000 | What this campaign should not cover, such as brand terms in a non-brand campaign |
| Ad group | The ad group's negative keywords | | Sending a search to a better ad group |

An account-level negative and a shared list are two different features. An account-level negative applies on its own. A shared list does nothing until it is applied to campaigns.

Performance Max takes account and campaign negatives. They affect Search and Shopping inventory only, not YouTube, Display, Discover or Gmail [Google].

## Match types

| Type | Written | Blocks a search when |
|-|-|-|
| Broad | `free trial` | It contains all the words, in any order |
| Phrase | `"free trial"` | It contains the words in this order |
| Exact | `[free trial]` | It is exactly these words |

- Negatives do not match close variants [Google]. Add singular, plural and synonyms yourself. Casing and misspellings are covered.
- Default to phrase [House]. Use broad for a single word that is always wrong. Use exact when only that one search is the problem.

## Starting lists

Go through each word and ask: could a good customer type this? Remove it if yes.

| Theme | Candidates | Keep out if |
|-|-|-|
| Jobs | jobs, careers, salary, hiring, internship, resume | The client recruits or sells HR services |
| Investors | stock price, shares, ipo, annual report | The client is in investing |
| Learning | definition, meaning, wikipedia, pdf, course, tutorial | The client sells training, or content is part of the plan |
| Free or home made | free, diy, homemade, template | There is a free plan, trial or template |
| Second hand | used, refurbished, second hand | The client sells these |
| Piracy | crack, torrent, cracked | |
| Support | login, sign in, customer service, phone number | Existing customers are a target |

Leave these out of default lists. They often come from buyers: `review`, `reviews`, `vs`, `best`, `cost`, `price`, `how to`, `what is`. Block them only when the data shows they waste money.

By buyer, to check with the client:
- **B2B**: words that show a private buyer, such as `for home`, `personal`, `kids`, `near me`, `cheap`, and student terms. Keep `small business` unless the client only serves large firms.
- **B2C**: words that show a trade buyer, such as `wholesale`, `bulk`, `distributor`, `supplier`, `oem`. Keep them if the client sells to trade.
- **Both**: do not block either side at account level. Use campaign negatives to send each group to its own campaign.

Industry ideas, to check with the client:
- Software: nulled, github, open source, certification
- Local services: wholesale, parts, manual, license requirements, training
- Finance: news, calculator, forum, careers at competitors
- Healthcare: billing code, icd 10, medical school, free clinic
- Retail: names of marketplaces the client does not sell on, brands not stocked
- Real estate: rent, or buy, whichever is not offered

## Competitors

Ask before adding any. Three options: block all, target in a dedicated campaign, or block some. If competitor names are blocked, use phrase match, and check for names that are also common words.

Google does not restrict trademarks as keywords. It can restrict a competitor's trademark in ad text after a complaint [Google].

## Search terms report

1. Sort by cost.
2. Sort terms into Keep, Watch, Block and Client decides.
3. A term is not bad because it has no conversions. Compare its cost with the target CPA. Under 1 times the target there is too little data, unless the meaning is clearly wrong [House].
4. Look for words that repeat across bad terms. One phrase negative can replace twenty exact ones.
5. Add up the cost of the Block group. Report it as spend on blocked terms in this period. If you project a monthly saving, divide by the number of months and call it an estimate, because freed budget is normally spent elsewhere in the campaign.
6. Read AI Max rows separately. The report leaves out low volume searches [Google].

## Conflict check

Do this before delivering:
1. Compare every negative with every active keyword. A broad negative conflicts if all its words appear in the keyword. A phrase negative conflicts if the keyword contains it in order. An exact negative conflicts if it is the same.
2. Compare with the search terms that converted.
3. Never add the client's own brand as an account-level negative. In non-brand campaigns, add it only if a brand campaign exists.
4. For Performance Max, use brand exclusions for brand names. Google built them for this [Google].

List every conflict and what you did about it.

## Output

```
ACCOUNT LEVEL (Admin, Account settings, Negative keywords)
"jobs"
"salary"

SHARED LIST: [theme]   Apply to: [campaigns]
...

CAMPAIGN: [name]
...

AD GROUP: [name]
...
```

Then:
- **Conflicts found** and how they were settled
- **Client decisions**: borderline terms with cost
- **Spend on blocked terms** with the date range, if data was given
- **Review rhythm** [House]: weekly for the first 8 weeks and for the first month of AI Max, then every two weeks

Use ad group negatives with care. Google already prefers the most relevant ad group [Google]. Add them only when the report shows searches landing in the wrong one.

## Rules

- Every line has a match type.
- Never deliver a list without the conflict check.
- Never call a list universal.
- If there is no search term data, say the list is a starting point and has not been tested on this account.
