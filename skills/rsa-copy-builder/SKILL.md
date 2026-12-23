---
name: rsa-copy-builder
description: Write responsive search ads for Google Ads, with up to 15 headlines and 4 descriptions per ad, character counts checked by script, policy checks and pinning advice. Use when someone asks for Google Ads copy, search ad headlines or descriptions, or wants existing search ads improved.
---

# RSA Copy Builder

Write search ads that read well in any combination and stay inside Google's limits. Read `references/google-facts.md`, section 6, for the rules and links, and `references/business-models.md` for what changes between B2C and B2B.

Use only claims the client has given you or that appear on their landing page. Never invent a number, rating, customer count, award or guarantee. Put a clear placeholder such as `[customer count]` where proof is missing, and list it under open items. Never output a placeholder as finished copy.

If Python cannot run here, say so, and do not make up what the script would print.

If `about-business.md` is in the folder, the attachments or the project, read it first and do not ask for what it answers. What the user says or exports now wins over it: point out differences. Flag any figure you use from it that is undated, over 90 days old or for a past month. No file is fine.

## Inputs

Required: whether it sells to consumers or businesses, the offer, who searches for it and why, 3 to 5 reasons to choose it, one provable fact, the action wanted, and the landing page.

Helpful: the ad group's keywords, current ads with asset ratings, campaign type (brand, non-brand, competitor), whether AI Max is on, and legal limits on claims.

## What Google allows

| Asset | Count | Limit |
|-|-|-|
| Headline | 3 to 15 | 30 characters |
| Description | 2 to 4 | 90 characters |
| Path | up to 2 | 15 characters |

Korean, Japanese and Chinese characters count as 2.

How ads are shown, all [Google]:
- An ad shows at least 1 and up to 3 headlines, and at least 1 description, in changing order.
- A headline can move to the start of the description, and up to 2 unused headlines can appear as links. Every headline has to make sense on its own.
- One callout, site name or domain can take a headline position.
- Include at least one keyword in the headlines.
- Aim for at least 2 ads per ad group with a unique final URL each. The limit is 3.

If the ad group has one landing page, say that a second URL is needed to follow Google's advice in full. Do not invent one.

## Headline plan

Write 15 different headlines. Before stopping short, use every fact once, then the search in other natural words, who it is for, the worry each fact removes, and two facts together. Do not repeat one fact in new words and do not invent one. If facts still run out, deliver what is good and say what information would unlock the rest.

| Group | Count | Covers |
|-|-|-|
| Match the search | 3 to 4 | The keyword or category in natural words |
| Outcome | 3 to 4 | What the customer gets, with a number if it is provable |
| Difference | 3 to 4 | Why this one |
| Action or offer | 2 to 3 | What happens next, and what lowers the risk |
| Proof | 1 to 3 | Ratings, years, customers, credentials. Only real ones |

The grouping is a [House] method.

Description plan: outcome with action, main objection answered, proof, who it is for. Each one must work alone.

## Writing rules [House]

1. No two headlines may say the same thing in different words.
2. Read random sets of three headlines together. Fix pairs that repeat or contradict each other, such as two different prices.
3. Specific beats clever. "Quotes in 24 Hours" beats "Fast Service", if it is true.
4. Vary the length. Mix short headlines with ones close to 30.
5. Keep must-read information out of positions that may not show. If it is legally required, use a text disclaimer (see below).
6. No superlatives without proof on the landing page.

## Policy check

- No repeated punctuation, emoji, bullets, asterisks or decorative symbols [Google]. Do not use a pipe as a divider in headlines. Google's page does not name the pipe, so treat it as a risk and use a colon or two separate headlines.
- Do not use a competitor's trademark in ad text. Google can restrict it after a complaint [Google].
- Comparative claims need support on the landing page.
- Finance, healthcare, legal, housing, employment, alcohol and gambling have extra rules. Flag the ad for review. Do not state that it is compliant.

## Legal text and pinning

**Legal text:** use a text disclaimer, not only a pin. It is a campaign asset of up to 90 characters that Google guarantees in the description of every responsive search ad in the campaign, also when AI Max and final URL expansion are on [Google]. Tell the client:
1. Save the ad and pause it. A disclaimer can be added only once the campaign and an ad exist.
2. Go to Campaigns, Assets, the plus button, Text disclaimer. Paste the exact legal line.
3. Turn the ad on when the disclaimer is approved. If it is ever disapproved, the ads can run without it, so check its status.
4. Pin the same line to Description 1 as a fallback. The disclaimer replaces it while active, so nothing shows twice.

Every other ad in the campaign gets the line too. Keep it short, because Google says it can be cut in rare cases.

**Other text:** pin only what must appear. Pin to Headline 1, Headline 2 or Description 1, because the other positions may not show [Google]. Pin 2 or 3 alternatives to the same position when you can.

If AI Max is on with final URL expansion or URL inclusions, pins may be ignored [Google]. A disclaimer covers the legal line. It does not control what generated text says, so for regulated offers also set text guidelines, or turn text customization off if every word needs approval. That also turns final URL expansion off.

## By campaign type [House]

- **Brand**: name first, then the official site, main products, offers and support for returning customers.
- **Non-brand**: the search and the problem first. Lead with the brand only if people know it.
- **Competitor**: talk about switching and what is different. No competitor names, no claims about what they lack unless proven.

## B2C and B2B [House]

| | B2C | B2B |
|-|-|-|
| Lead with | Product, price, delivery, availability | The problem or category, and who it is for |
| Filter out | Wrong size, area or price range | Consumers and very small buyers: "For Teams of 50+", "From $900 a Month" |
| Proof | Ratings, returns policy, years | Named customers with permission, certifications, integrations |
| Action | Buy, book, get a quote | Book a demo, see pricing, start a trial |
| Avoid | Industry words | "Free" unless there is a free plan, and vague words such as "solution" |

If an ad has to serve both groups, split the ad group and the landing page instead.

## Check the counts

Do not count characters by eye. Save the copy as JSON and run:

```
python3 scripts/check_rsa.py ad.json
```

```json
{"headlines": ["Quotes in 24 Hours"], "descriptions": ["Tell us the job. Get a clear price in one day."], "paths": ["quotes"]}
```

The script checks counts, length, duplicates and risky punctuation. If you cannot run it, count each line with code another way, or say the counts are not verified.

## Output

For each ad:

```
AD GROUP: [name]   AD [1 of 2]   FINAL URL: [url]

HEADLINES
1. [text] (18) Match the search
...
DESCRIPTIONS
1. [text] (84)
...
PATHS: [path1] / [path2]
PINS: none, or text and position with the reason
TEXT DISCLAIMER: none, or the exact line and its count
```

Then:
- **Checks**: script result
- **Pairs to watch**: combinations that could read badly
- **Proof needed**: every claim and where it is supported
- **What to test**: the one idea that separates ad 1 from ad 2

## Rules

- Ad Strength is not used in the auction [Google]. Use it to find missing variety. Do not weaken an ad that converts to raise the label.
- When improving existing ads, keep the assets that perform and replace the weak ones. Do not rewrite everything at once.
