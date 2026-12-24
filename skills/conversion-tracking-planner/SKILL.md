---
name: conversion-tracking-planner
description: Plan and check Google Ads conversion tracking for ecommerce, B2C leads, B2B leads and local businesses, including which actions are primary, counting, values, enhanced conversions, offline conversion imports from a CRM, consent mode and duplicate checks. Use for setting up or fixing conversions, missing or doubled conversions, lead quality, CRM imports, choosing what to bid on, or connecting HubSpot, Typeform, Calendly, Contact Form 7, WPForms or Marketo.
---

# Conversion Tracking Planner

Every campaign type optimizes toward what is counted here. Get this right before spending on anything else.

Read first:
- `references/campaign-facts.md`, section 8, for tracking rules
- `references/google-facts.md`, section 5, for import limits and attribution
- `references/business-models.md` for B2C and B2B differences
- `references/form-tools.md` when leads or bookings come through HubSpot, Typeform, Calendly, Contact Form 7, WPForms, Marketo Engage or another form tool
- `references/campaign-id.md` when they want to see which campaign idea, across channels, brought a lead or a sale

Label claims **[Google]** or **[House]**.

If `about-business.md` is in the folder, the attachments or the project, read it first and do not ask for what it answers. What the user says or exports now wins over it: point out differences. Flag any figure you use from it that is undated, over 90 days old or for a past month. No file is fine.

## Inputs

Required: business model, what counts as money earned, the steps between click and money, the site platform or tag manager, and the CRM if there is one.

Ask for: current conversion actions with source, count, window and last 30 days, delay in days for each step, rates between steps, average value and margin, countries served, forms and phone numbers used, who can edit the site.

## Step 1: Map the path

Write every step from click to money with volume, delay and rate.

| Step | Per month | Days after click | Rate to next step | Recorded where |
|-|-|-|-|-|

## Step 2: Choose what to bid on

| Model | Primary | Secondary |
|-|-|-|
| B2C ecommerce | Purchase, with real value | Add to cart, checkout started |
| B2C leads | Booked or qualified lead | Form sent, call started |
| B2C local | Booking, call over a set length, store visit if eligible | Direction clicks, menu views |
| B2B, short cycle | Qualified demo or activated trial | Form sent, closed deal |
| B2B, long cycle | Qualified lead or meeting held | Form sent, opportunity, closed deal |
| B2B ecommerce | Purchase, with real value | Account application, quote request |

These choices are [House]. The rules under them are Google's:
- Primary actions count for bidding only when the campaign uses the goal that holds them [Google].
- Secondary actions appear in "All conv." only [Google], unless a custom goal uses them.
- If several standard goals follow one funnel, set only one as the account default [Google].

Too little volume at the best stage? Move one step earlier, and check each quarter that the earlier step still leads to sales. If raw form fills are the only option, say it is temporary and what replaces it.

## Step 3: Set each action

| Setting | Purchases | Leads |
|-|-|-|
| Count | Every | One |
| Value | Order value, sent with the tag. Decide on tax and shipping, then keep it the same | Rate to sale x gross profit of a sale |
| Click window | Longer than the normal delay | Longer than the normal delay |
| Transaction ID | Always, unique per order | Lead ID if the form can be sent twice |
| Attribution | Data-driven | Data-driven |

Every and One follow Google's guidance [Google]. The default for website actions is Every, so lead actions often need changing [Google].

Transaction IDs: up to 64 characters, no personal data. The same ID for the same action counts once [Google]. An ID copied as fixed text into the tag makes every later order disappear, because only the first may count [Google].

**Form and booking tools:** give the steps for their tool from `references/form-tools.md`, with the links, one method per form, and the one submission check at the end of that file. Do not write tracking code for a tool that has a built-in connection.

## Step 4: Enhanced conversions

- **Web**: sends hashed email or other customer details with the conversion, to recover matches. Needs the customer data terms accepted, and does not work with Analytics goal imports [Google].
- **Leads**: captures the lead's email or phone on the form, then matches it to the CRM stage you upload later [Google].
- Since April 2026 both sit in one setting that accepts tags, Data Manager and API connections together [Google].
- Diagnostics appear about 72 hours after setup, impact results after about 30 days [Google].
- Tell the client: this sends hashed customer data to Google. The privacy policy and consent must cover it. Regulated firms need their own compliance approval.

## Step 5: Import offline stages (leads)

1. Capture the click ID (GCLID) and the lead's email on every form, and store both in the CRM. Include the click ID with uploads when it is available [Google].
2. Create one import action per stage, using the categories Qualified lead and Converted lead [Google].
3. Connect the CRM through Data Manager. New builds should not rely on uploads through the Google Ads API [Google].
4. Upload daily, with the time the stage happened and the value.
5. Check the limit: 63 days after the click for enhanced conversions for leads, 90 for click ID imports [Google].
6. Report values for 3 weeks or 1 to 2 conversion cycles before moving to value bidding [Google].

## Step 6: Consent

For visitors in the European Economic Area, Google asks advertisers to collect consent and pass it on with the `ad_user_data` and `ad_personalization` signals [Google]. Check the current policy for the United Kingdom, Switzerland and any other country served. Consent mode passes on a choice. It does not ask for it, and it does not replace a consent banner. This is not legal advice.

## Step 7: Test

Do these in order and record the result:
1. One real test conversion in Tag Assistant. One hit, right value, right currency.
2. Reload the thank-you page. The count must not rise.
3. Send the same form twice.
4. Refuse consent, then accept it. Compare what is sent.
5. Tag Diagnostics after 72 hours.
6. After 2 weeks, compare Google Ads with the store or CRM by day. Ads will not match exactly, because of attribution and date rules. A steady gap is normal. A changing gap is a fault.

## Diagnose

| Symptom | Likely cause |
|-|-|
| About twice the real number | Google tag and Analytics import both primary, or a thank-you page that reloads |
| Fewer than real, only the first order counts | Fixed or repeated transaction ID |
| Leads fine, no imported sales | Click ID not stored, upload too late, wrong time zone |
| Sudden drop on one day | Site release, consent banner change |
| Many conversions, no customers | A page view or button click is primary, or form spam |
| Value looks wrong | Currency, tax, or a default value left on |

After an outage, fix it first, then use a data exclusion for the affected dates. It is not available for Demand Gen, Hotel or Travel campaigns [Google].

## Output

1. **Path map** with volume, delay and rate
2. **Conversion actions table**: name, source, primary or secondary, count, value, window, goal
3. **Setup steps** for the person who edits the site, and for the person who runs the CRM
4. **Test sheet**
5. **What changes in reports** on the day of the switch, and which target needs a new baseline
6. **Open items**: consent, privacy, access

## Rules

- Never make two stages of the same sale primary.
- Never invent close rates, margins or values.
- Never switch the primary action and the bid strategy on the same day.
- Never ask for real customer data in the chat. Use examples.
