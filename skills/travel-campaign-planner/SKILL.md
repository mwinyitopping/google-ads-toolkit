---
name: travel-campaign-planner
description: Plan Google Ads for hotels, vacation rentals, tours, activities, events and car rental, with feeds, Search campaigns for Travel, Performance Max for travel goals, bidding, and moving off Hotel campaigns before Google does it. Use for hotel ads, Hotel Center, Travel Promotion Ads, booking links, Things to do ads, direct bookings against online travel agencies, or corporate and group travel.
---

# Travel Campaign Planner

Google is moving Hotel and Things to do campaigns into Search campaigns for Travel. Plan every new build there, and treat old campaigns as a migration job.

Read first:
- `references/specialist-facts.md`, section 1, for the move, feeds, bidding and limits
- `references/campaign-facts.md`, section 1, for AI Max controls
- `references/business-models.md` for B2C and B2B differences

Label claims **[Google]** or **[House]**.

If `about-business.md` is in the folder, the attachments or the project, read it first and do not ask for what it answers. What the user says or exports now wins over it: point out differences. Flag any figure you use from it that is undated, over 90 days old or for a past month. No file is fine.

## Inputs

Required: what is sold (rooms, rentals, activities, events, cars), number of properties or items, markets, monthly budget, average booking value, commission paid to booking sites, cancellation rate, and current campaigns.

Ask for: feed partner and Hotel Center or Actions Center status, price match with the website, booking window, length of stay, low season dates, share of direct bookings, date in any migration notice.

## Step 1: Which path

| Business | Path |
|-|-|
| Hotel or rental with live prices in Hotel Center | Search campaign for Travel. Add Performance Max for travel goals (hotels) when booking values are tracked |
| Hotel without a price feed | Normal Search first. Get an integration partner. Feed formats wait |
| Tours, activities, events | Search campaign for Travel with an Actions Center feed |
| Car rental | Search campaign for Travel if a feed is available in the account, otherwise normal Search |
| Airline, cruise, tour packages | Not covered by the feeds listed. Use Search, Performance Max or Demand Gen with the other skills |
| Corporate travel, groups, meetings, weddings | Normal Search to a request form. See B2B below |

Hotels is in open beta until general availability, planned for January 2027 [Google]. If the option is missing, say so and use the old campaign type as a short bridge.

## Step 2: What a booking is worth

Do not bid on gross booking value. Cancelled stays earn nothing.

```
Net value of a booking = booking value x (1 - cancellation rate) x margin before ad cost
Break-even ROAS        = 1 / ((1 - cancellation rate) x margin)
```

Example: $450 booking, 20% cancelled, 60% margin. Net value = 450 x 0.80 x 0.60 = $216. Break-even ROAS = 1 / 0.48 = 208%.

Compare with a booking site: at 18% commission, a completed $450 stay costs $81. Direct ads win when ad cost per completed stay is below that [House]. Use the client's own numbers. Not every direct booking is extra, so test it with incrementality-test-planner. Lift studies based on users do not support Travel ads [Google], so use a geo test.

## Step 3: Build

1. Link Hotel Center or Actions Center in Data manager. The feed owner has to accept.
2. New campaign: Sales, Search, AI Max on, choose the feed.
3. Ad groups by how you would bid [House]: city, brand or non-brand, star class, high and low margin properties. One item group each [Google].
4. Pick formats per ad group. Keep Booking Links in their own ad group if you need to read them separately [House].
5. Text ads from the feed need text customization, search term matching, an item group and a responsive search ad [Google].
6. Brand: a hotel's own name is where booking sites compete. Give it its own campaign and budget [House].

## Step 4: Bidding

| Situation | Start with |
|-|-|
| Booking values tracked and enough volume | Maximize Conversion Value, then a Target ROAS |
| Bookings tracked, values not trusted | Maximize Conversions, then a Target CPA |
| No conversion tracking | Fix it first. Manual CPC with item bids only as a bridge |

Data exclusions are not available for Hotel and Travel campaigns [Google]. A tracking outage hurts more here, so set an alert.

## Step 5: Moving a Hotel campaign

The trap is the length of stay. Hotel campaigns multiply the base bid by the nights. Search campaigns for Travel do not [Google].

```
Hotel campaign: $1.00 base x 3 nights = $3.00
Search for Travel: $1.00 base, 3 nights = $1.00
To match by hand: length of booking adjustment for 3 nights = +200%
General rule: adjustment = (nights - 1) x 100%, up to +900% at 10 nights
```

This matters for manual bids. Checklist:
1. Export campaigns, hotel groups, bids, adjustments and 12 months of results.
2. Replace Enhanced CPC and CPC%. Neither exists in the new type [Google].
3. Move campaign-level device, place, audience and schedule adjustments out of the plan. Only ad group adjustments exist [Google].
4. Rename itinerary settings: check-in day becomes booking start day, length of stay becomes length of booking [Google].
5. Fix tracking templates. Item groups use the `kwl` prefix in `{targetid}`, not `hpi` [Google].
6. Move one market first. Pause the old campaign for the same properties. Compare 2 booking cycles [House].
7. If Google moves it first, check all of the above the same week.

## Step 6: Weekly check

Price mismatches between feed and site, properties with no impressions, bookings by days ahead, cancellation rate by campaign, brand and non-brand apart. Price accuracy is part of ad quality [Google].

## B2C

- Bid by booking window. Demand moves with holidays and events, so set budgets by stay date, not only by calendar month.
- Offer something a booking site cannot, such as breakfast, late checkout or a lower member rate, if the client's contracts allow it.

## B2B

- Company rates, groups and events are leads, not bookings. Use normal Search: "corporate rates", "conference venue", "group booking", with the city.
- Track the request, then import the signed contract as the later stage. See conversion-tracking-planner.
- Keep these out of the travel feed campaign. One $20,000 group request and a $200 room need different targets.

## Output

1. **Path** and why, with feed status
2. **Booking value math** and break-even ROAS
3. **Campaign table**: type, ad groups, formats, item groups, bidding, budget
4. **Migration sheet** if old campaigns exist, with the length of booking adjustments
5. **Tracking list**
6. **Weekly check** and **open items**

## Rules

- Never plan a new long term Hotel or Things to do campaign on the old type.
- Never recommend commission bidding. It has ended [Google].
- Never report gross bookings as revenue without the cancellation rate, or a note that it is unknown.
