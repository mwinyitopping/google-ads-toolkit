---
name: shopping-feed-optimizer
description: Improve a Google Merchant Center product feed and structure Shopping campaigns, with product titles, required attributes, custom labels, image rules for 2027, priorities, a Standard Shopping or Performance Max choice, and a script that checks a feed file. Use for Shopping ads, product feeds, disapproved products, product titles, low Shopping traffic, or B2B and wholesale stores.
---

# Shopping and Feed Optimizer

Shopping ads have no keywords. Google matches searches to the product data, so the feed does the job that keywords do in Search. Fix the feed before touching bids.

Read first:
- `references/campaign-facts.md`, section 4, for attribute limits and campaign rules
- `references/google-facts.md`, section 1, for the 31 January 2027 image rule
- `references/business-models.md` for B2C and B2B differences

Label claims **[Google]** or **[House]**.

If Python cannot run here, say so, and do not make up what the script would print.

If `about-business.md` is in the folder, the attachments or the project, read it first and do not ask for what it answers. What the user says or exports now wins over it: point out differences. Flag any figure you use from it that is undated, over 90 days old or for a past month. No file is fine.

## Inputs

Required: a feed export (CSV or TSV) or 20 sample products, the store address, countries, margin by product or category, and current Shopping or Performance Max campaigns.

Ask for: the Merchant Center issues list, results by product for 30 to 90 days, best sellers, stock rules, promotions, share of business customers.

## Step 1: Check the feed

```
python3 scripts/check_feed.py feed.tsv
```

The script finds missing required fields, titles and descriptions over the limit, invalid GTINs, bad prices and availability values, duplicate IDs and long custom labels. It cannot open images or web pages. Check those by hand or in Merchant Center.

Fix in this order:
1. Disapproved products that used to sell
2. Price or availability that does not match the site
3. Missing GTIN or brand on branded products
4. Images under 500 x 500 pixels. Required from 31 January 2027 [Google]. Aim for 1500 x 1500
5. Titles

## Step 2: Write titles

Up to 150 characters. People often see only about the first 70 [Google], so the words that decide the click go first.

| Category | Order [House] |
|-|-|
| Clothing | Brand + gender + product + colour + size + material |
| Electronics | Brand + product + model + key specification |
| Home | Brand + product + material + size + colour |
| Consumables | Brand + product + type + pack size |
| B2B parts | Brand + part number + product + size or rating + pack quantity |
| B2B supplies | Product + grade or standard + pack quantity + brand |

Rules [Google]: no promotional text, prices, delivery details, all capitals for emphasis or company name. The title must describe the product on the landing page.

Titles written with AI, including the ones you write here, belong in `structured_title` with `digital_source_type` set to `trained_algorithmic_media` [Google]. If both are sent, Google uses `title` only. So leave `title` out for those products. Tell the client this every time.

Use search terms that already convert to choose the words. Change titles in batches, starting with 20 to 50 products, and keep the old text so the change can be reversed [House].

## Step 3: Label for bidding

Up to 5 custom labels per product [Google]. Useful ones [House]:

| Label | Values |
|-|-|
| 0 Margin | high, medium, low |
| 1 Performance | winner, normal, no-traffic |
| 2 Price position | below, equal, above the market |
| 3 Season | summer, winter, all-year |
| 4 Buyer | consumer, trade, both |

Different margins need different targets:

```
Break-even ROAS = 1 / gross margin
40% margin = 250%.   15% margin = 667%
```

One target across both sells the low margin products at a loss.

**Give low margin products their own target from the first day** [House]. Break-even is the floor, not the target:

1. Work out break-even for every product. Sort them into two or three margin groups.
2. Set each target above the highest break-even in its group. About 20% above is a start. Example: break-even 286% gives a target of about 340%.
3. A product that cannot reach its target goes into its own campaign with a higher target, or out of ads until the price or cost changes. Name these products.
4. With only a few products, two groups at most. If one campaign has to hold everything, use the target that protects the low margin products, or leave those out, and say what that costs in volume.

An average break-even is only right for the real sales mix. Weight it by sales, not by number of products.

**Sale days.** A discount comes straight out of the margin, so work out the target again:

```
Break-even ROAS in a sale = (1 - discount) / (margin - discount)
40% margin, 20% off: 0.80 / 0.20 = 400%, up from 250%
```

- If the discount is as large as the margin, every sale loses money before the ad cost. Keep that product out of ads.
- Give a dated plan: sale price in the feed with its start and end date, budget, target for the sale, and the date everything goes back.
- The higher target protects profit but limits volume. If the user wants volume, show the loss per order they accept.

## Step 4: Choose the campaign type

| | Standard Shopping | Performance Max with a feed |
|-|-|-|
| Shows on | Google Search, and search partners by default [Google] | All Google channels |
| Bidding | Manual CPC or automated [Google] | Smart Bidding |
| Choose when | Few conversions, tight budget, wants query control, B2B catalogue | Purchase values are right, enough volume, wants reach |

Not sure? Google Ads has an experiment that compares the two. Use the same Target ROAS on both sides [Google].

Both at once on the same products? Google's general rule is that the campaign with the higher Ad Rank serves [Google]. Its page does not name Standard Shopping. Cleaner: split the products between them, so each result can be read [House].

**Campaign priority** (Low, Medium, High) only matters when several Shopping campaigns hold the same product. The highest priority bids first, even with a lower bid. When its budget runs out, the next level bids [Google]. Use it for sale items, with an inventory filter.

## B2C

- Free or fast delivery, returns and sale price annotations need the data in Merchant Center. Set them up before the peak.
- New customer goals can value a first order higher. They need a purchase goal and a customer list. See smart-bidding-advisor.
- Seasonality adjustments: for short sales, where conversion rate moves by more than 30% for less than 7 days [Google].
- Upload holiday asset groups at least 2 weeks early, so they are approved in time [Google].

## B2B and wholesale

- Shopping ads have no separate B2B mode. Google says individuals must be able to buy, so company name and tax number fields should be optional [Google]. A trade-only store that refuses individuals should use Search, not Shopping.
- Submit the gross price, with VAT where the country requires it, and show the same price on the page [Google]. A price behind a login cannot match.
- Bulk products: submit the total price of the smallest quantity sold [Google], and put that quantity in the title.
- Set a minimum order value in the delivery settings [Google]. A shipping attribute, `minimum_order_value`, exists since April 2026 [Google].
- Split products bought by both groups by pack size, and check average order value for each.
- Negatives matter more. Consumer searches will match trade products.

## Step 5: Review

Weekly: disapprovals, price mismatches, products with spend and no sales. Monthly: products with no impressions, titles tested, label changes, search terms. Move products between labels by rule, not by feeling. Example: over 2 times target cost per sale with no order goes to `no-traffic` or out.

## Output

1. **Feed report**: errors, count of products, sales at risk
2. **Fix list** in order
3. **Titles**: ID, old, new, characters, and which attribute to use
4. **Labels** with the rule for each value
5. **Campaign structure** with a target per margin group, the margin math, and the products to hold back
6. **Sale plan** with dates, if a sale or peak is within 8 weeks
7. **2027 image list**
8. **Open items**

## Rules

- Never add a detail to a title that is not on the product page.
- Never invent a GTIN. Use `identifier_exists` = no only when the product truly has no identifiers.
- Never set one ROAS target across very different margins without saying what it costs.
