# Campaign type facts, checked December 2026

Companion to `google-facts.md`. Every line comes from the linked Google page, checked on 22 December 2026. Many pages were read through stored copies from October to December 2026. If today is more than 60 days after that date and a decision depends on a line, open the link again.

Everything here is **[Google]**. Working rules live in the skills, marked **[House]**.

## 1. AI Max for Search

- Works inside Search campaigns and is on by default in new ones. Existing campaigns: Settings, select the campaign, AI Max. [Set up](https://support.google.com/google-ads/answer/15909989)
- Search term matching has to be on for the campaign before an ad group can use it, and can be turned off per ad group. [Set up](https://support.google.com/google-ads/answer/15909989)
- It is not effective when the campaign is limited by budget. An alert appears. [How it works](https://support.google.com/google-ads/answer/15910187)
- With Manual CPC, search term matching does not work. Google recommends Maximize Conversions or Maximize Conversion Value. [FAQ](https://support.google.com/google-ads/answer/15913066)
- Final URL expansion needs text customization. Turning off text customization turns it off too. [Set up](https://support.google.com/google-ads/answer/15909989)
- Turning AI Max off disables all its features, including brand exclusions. Turning it on again restores the earlier settings. [FAQ](https://support.google.com/google-ads/answer/15913066)
- URL exclusions: exact URLs, page feed labels, or "URL Contains" rules. Rules match whole tokens. Hyphens, periods and slashes separate tokens, underscores do not. Plurals and added numbers are not covered. [URL exclusions](https://support.google.com/google-ads/answer/18788711)
- Text guidelines: up to 25 term exclusions and 40 messaging restrictions per campaign. For Performance Max and for Search with AI Max. Text customization must be on. The page calls it an experimental beta. [Text guidelines](https://support.google.com/google-ads/answer/16489313)
- Static tracking URLs without `{lpurl}` can send users to the static page instead of the chosen one. [How it works](https://support.google.com/google-ads/answer/15910187)
- Reports: AI Max match type and a source column in search terms, "Selected by" in landing pages, asset metrics. [How it works](https://support.google.com/google-ads/answer/15910187)
- A one-click experiment can appear on the Recommendations page. It splits the campaign 50/50 with and without AI Max. [FAQ](https://support.google.com/google-ads/answer/15913066)
- Dynamic Search Ads upgrade: the old ads keep serving until the new ones are approved. "Page title contains" and "page content contains" rules can be removed, not added or edited. [Set up](https://support.google.com/google-ads/answer/15909989)

## 2. Performance Max

- Shows on Search, YouTube, Display, Discover, Gmail and Maps from one campaign. [About](https://support.google.com/google-ads/answer/10724817) It does not support app installs as a goal. [Interaction with other campaigns](https://support.google.com/google-ads/answer/13810170)
- Asset limits per asset group: [Specifications](https://support.google.com/google-ads/answer/17091269)

| Asset | Minimum | Recommended | Maximum | Limit |
|-|-|-|-|-|
| Headline | 3 | 11 or more | 15 | 30 characters, at least one of 15 or fewer |
| Long headline | 1 | 2 or more | 5 | 90 characters |
| Description | 2 | 4 or more | 5 | 90 characters |
| Business name | 1 | 1 | 1 | 25 characters, must match the domain or verified name |
| Landscape 1.91:1 | 1 | 4 or more | 20 | 600 x 314 pixels, 5 MB |
| Square 1:1 | 1 | 4 or more | 20 | 300 x 300 pixels, 5 MB |
| Portrait 4:5 | 0 | 2 or more | 20 | 480 x 600 pixels |
| Square logo 1:1 | 1 | 1 | 5 | 128 x 128 pixels |
| Wide logo 4:1 | 0 | 1 | 5 | 512 x 128 pixels |
| Video 16:9, 1:1, 9:16 | 0 | 1 each | 15 in total | 10 seconds or longer |

- Without a video, Google may generate one. Own videos in all three shapes are needed for Excellent Ad Strength. [Specifications](https://support.google.com/google-ads/answer/17091269)
- Up to 50 search themes per asset group, raised from 25. [Google announcement, 7 August 2025](https://support.google.com/google-ads/answer/16451273), [How to use them](https://support.google.com/google-ads/answer/14767319). Same priority as phrase and broad match. An identical exact match keyword is ahead of them. [Search themes](https://support.google.com/google-ads/answer/14179631)
- Run at least 6 weeks. After a significant change allow 1 to 2 weeks or a full conversion cycle. [Tips](https://support.google.com/google-ads/answer/11385582) Allow 3 to 4 weeks before replacing low performing assets. [Online sales](https://support.google.com/google-ads/answer/13775811)
- Leads: optimize to deeper goals, pick one with at least 15 conversions in 30 days for value bidding, use qualifying questions, reCAPTCHA and server-side validation against spam, turn off final URL expansion if ads reach irrelevant pages, and use Presence for locations. [Lead generation](https://support.google.com/google-ads/answer/13775965)
- Retail: separate campaigns for different countries, languages or ROAS targets. Upload holiday asset groups at least 2 weeks early. Seasonality adjustments suit conversion rate changes over 30% for under 7 days. [Retail](https://support.google.com/google-ads/answer/13776350)
- Stores: 10 or more locations for store visits or store sales, 5 or more for local actions, at least 30 days. [Store goals](https://support.google.com/google-ads/answer/13775728)
- Channel performance report: Campaigns, Channel performance. Covers Performance Max and Demand Gen. Data starts on 6 June 2025. [Channel report](https://support.google.com/google-ads/answer/16260130)
- Experiments: [against Standard Shopping](https://support.google.com/google-ads/answer/13825980), and [uplift](https://support.google.com/google-ads/answer/13827420) when added to Search, Video and Display. Google recommends the same Target ROAS on both sides of the Shopping test.

## 3. Demand Gen

- Serves on YouTube including Shorts, Discover, Gmail, Maps and the Display Network. Minimum 5 USD a day. For Target CPA, Google recommends at least 10 times the target as a daily budget. [About](https://support.google.com/google-ads/answer/13695777)
- Bidding: Maximize Conversion Value, Target ROAS, Maximize Conversions, Target CPA, Maximize Clicks. [Create a campaign](https://support.google.com/google-ads/answer/13695389) The performance guide also names Target CPC. [Guide](https://support.google.com/google-ads/answer/16797388)
- Assets: 1 to 5 headlines (40 characters, at least one of 30 or fewer), 1 to 5 descriptions (90), business name (25), landscape and square images 1 to 20 each, portrait images optional, logo 1 to 5 at 144 x 144 pixels or more. Video recommended at 10 to 60 seconds, 3 per shape. [Specifications](https://support.google.com/google-ads/answer/17091672) Carousel: 2 to 10 cards. [About](https://support.google.com/google-ads/answer/13695777)
- Ramp up: at least 50 conversions to learn from, 30 to 50 before judging a change, bid changes within 15%, limit changes of conversion goal in a live campaign, a 30 day view is common. [Guide](https://support.google.com/google-ads/answer/16797388)
- Conversions (Platform Comparable) exists to compare with social platforms. [Guide](https://support.google.com/google-ads/answer/16797388)
- Lookalike segments: since a phased change that began in March 2026 the seed list and the reach setting are signals, not limits. Advertisers can opt out. A new segment takes about 72 hours to fill. The old minimum of 100 seed users no longer applies. [Lookalike](https://support.google.com/google-ads/answer/13541369)
- Put each distinct audience in its own ad group. For a custom segment, use the 10 to 15 best performing Google keywords. [Audiences](https://support.google.com/google-ads/answer/15594567)
- A/B experiments: creative, audience, feed or bidding. 50% split recommended. With conversion bidding, at least 50 conversions per arm. [Experiments](https://support.google.com/google-ads/answer/13719071)
- Display migration: cannot be reverted, performance history up to 42 days, ads reviewed again, new name ends in "#2". Not supported: Manual CPC, viewable impressions, pay for conversions, seasonality adjustments, portfolio bidding, combined audiences. [Migration](https://support.google.com/google-ads/answer/17051545)
- Video action campaigns were upgraded into Demand Gen. New ones could not be created from April 2025, and the last were due to move in April 2026. [Upgrade](https://support.google.com/google-ads/answer/15110871)

## 4. Shopping and product feeds

- Limits: id 50 characters, title 150, description 5,000, brand 70, mpn 70, product type 750, custom labels 100 each with up to 5 per product and 1,000 different values per label. [Product data specification](https://support.google.com/merchants/answer/7052112)
- Required: id, title or structured title, description or structured description, link, image link, availability, price. Brand for new products except movies, books and music. MPN only when there is no GTIN. Condition when used or refurbished. GTIN is strongly recommended when it exists. [Product data specification](https://support.google.com/merchants/answer/7052112)
- Availability values: in_stock, out_of_stock, preorder, backorder. The last two need an availability date. [Product data specification](https://support.google.com/merchants/answer/7052112)
- Titles: users often see only about the first 70 characters. AI-written titles go in `structured_title` with `trained_algorithmic_media`. If both attributes are sent, Google uses `title`. [Title](https://support.google.com/merchants/answer/6324415)
- 2026 changes: video links, minimum order value, handling cutoff time and loyalty shipping labels since 14 April 2026. Images of at least 500 x 500 pixels in all categories from 31 January 2027. Google will optimize some smaller images automatically so that they meet the rule. [2026 update](https://support.google.com/merchants/answer/16989427)
- Standard Shopping: Manual CPC or automated bidding. Shows on Google Search and on search partners by default. [Create a campaign](https://support.google.com/google-ads/answer/3455481)
- Campaign priority: applies when the same product, for the same country, is in several Shopping campaigns. The highest priority bids even if another campaign bids more. When its budget runs out, the next priority bids. [Priority](https://support.google.com/google-ads/answer/6275296)
- When Performance Max overlaps with another campaign for the same impression, the one with the highest Ad Rank serves. The page does not name Standard Shopping. Search keywords have their own order, see section 2 of the Google facts. [Interaction](https://support.google.com/google-ads/answer/13810170)
- Selling to businesses: Shopping ads have no separate B2B mode. Individuals must be able to buy, and business fields such as company number should be optional. Submit the gross price, including VAT where the country requires it, and match the page. For bulk products submit the total price of the smallest quantity sold. [B2B best practices](https://support.google.com/merchants/answer/6323982)

## 5. YouTube and Video campaigns

- Auction types: efficient reach, non-skippable reach, target frequency, ad sequence, audio reach, video views. [Objectives](https://support.google.com/google-ads/answer/10197127)
- Reach campaigns bid with Target CPM. Bumper up to 6 seconds, standard non-skippable 7 to 15, connected TV non-skippable 16 to 30. Target frequency: 2 to 7 a week or 4 to 12 a month with multi-format ads. For non-skippable alone, or skippable with bumper, 2 to 4 a week or 4 to 8 a month. One ad group per campaign. Narrow targeting is not advised. [Reach](https://support.google.com/google-ads/answer/10510238)
- Automated bidding for reach campaigns is a beta for eligible accounts, and is not available for views campaigns. [Automated bid](https://support.google.com/google-ads/answer/18050227)
- A view: skippable in-stream 30 seconds or the full ad if shorter, in-feed a click or 10 seconds of autoplay, Shorts 10 seconds or an interaction. [Views](https://support.google.com/google-ads/answer/13982458)
- Views campaigns: use in-stream, in-feed and Shorts together, all relevant audiences in one ad group, no keywords, topics or placements. Use a 15 second horizontal video, one of 60 seconds to 3 minutes, and a vertical one of 10 to 60 seconds. Avoid 6 seconds or less. [Best practices](https://support.google.com/google-ads/answer/17014752)

## 6. App campaigns

- Types: installs, engagement, pre-registration (Android only). Shows on Search, Google Play, YouTube, Discover and the Display Network. [About](https://support.google.com/google-ads/answer/6247380), [Bidding](https://support.google.com/google-ads/answer/12073727)
- Daily budget against the bid: 50 times for target cost per install and pre-registration, 10 times for installs with target CPA, 15 times for engagement with target CPA. Avoid changes before the first 100 conversions. [Best practices](https://support.google.com/google-ads/answer/14104492)
- Target CPA: set it 20% above the observed CPA once data is in. iOS bids 1.5 times Android. More than one action creates a blended target. [Bidding](https://support.google.com/google-ads/answer/12073727)
- Engagement: at least 50,000 installs, deep links, an audience list of app users, and conversion tracking through Firebase or an attribution partner. [Engagement](https://support.google.com/google-ads/answer/9234102)
- Assets: 1 to 5 headlines (30 characters), 1 to 5 descriptions (90), up to 20 images and 20 videos per shape, videos 10 to 60 seconds. [Specifications](https://support.google.com/google-ads/answer/17091671)
- iOS: keep install campaigns to 8 or fewer, because more can hide SKAdNetwork reporting. Use on-device measurement and Integrated Conversion Measurement. Google does not support Apple's AdAttributionKit for attribution. [iOS](https://support.google.com/google-ads/answer/10384955)

## 7. Audiences

- Custom segments and life events work in Demand Gen, Display and Video, not in Search or Shopping. In-market, affinity and detailed demographics work in all five. Your data segments work in all of them and in Hotel. [Segments](https://support.google.com/google-ads/answer/2497941)
- Observation does not change who sees ads. Google recommends it for all Search campaigns. [Targeting and observation](https://support.google.com/google-ads/answer/7365594)
- Smallest usable list: 100 active users in the last 30 days for Search, Display and YouTube. Customer lists not uploaded or refreshed since 1 February 2024 need 1,000. [Audience manager](https://support.google.com/google-ads/answer/7558048)
- Customer Match: members expire after 540 days, and at least 100 have to be added or updated in that time. All compliant accounts get observation and exclusion. Targeting and manual bid changes need 90 days of history and over 50,000 USD lifetime spend. First-party data only. Google recommends Data Manager over the Google Ads API for new integrations. [Policy](https://support.google.com/adspolicy/answer/6299717)
- Sensitive interest categories cannot use customer lists, your data segments, audience expansion or lookalikes. In the US and Canada, housing, employment and consumer finance ads cannot target by gender, age, parental status, marital status or ZIP code. Under 18s get no personalized ads. [Policy](https://support.google.com/adspolicy/answer/143465)
- Optimized targeting is on by default in Demand Gen and can show ads beyond the chosen audience. [Optimized targeting](https://support.google.com/google-ads/answer/10537509) It can be turned off in the ad group. Google recommends keeping it. [Create a campaign](https://support.google.com/google-ads/answer/13695389)
- Similar audiences, also called similar segments, no longer exist. Google's old page on them now opens its page on [optimized targeting](https://support.google.com/google-ads/answer/10537509). That page does not say optimized targeting works in Search campaigns, so do not call it the replacement there. For Search, suggest the account's own customer lists and in-market segments, set to observation. Checked 2 January 2027.

## 8. Conversion tracking

- Count "Every" for sales and "One" for leads. Website actions start as Every. Changes apply to future conversions only. [Counting](https://support.google.com/google-ads/answer/3438531)
- Transaction ID: unique per order, up to 64 characters, no information that identifies a customer. A repeated ID for the same action is not counted. [Transaction ID](https://support.google.com/google-ads/answer/6386790)
- A primary action is used for bidding only if the campaign uses the goal it belongs to. If several standard goals track one funnel, set only one as the account default. [Goals](https://support.google.com/google-ads/answer/10995103)
- Qualified lead: qualified offline, for example in a CRM. Converted lead: completed the step the business chose, such as a sale. [Lead categories](https://support.google.com/google-ads/answer/11459091)
- Enhanced conversions: web and leads have been one setting since April 2026, which accepts tags, Data Manager and API connections together. Diagnostics after about 72 hours, impact after about 30 days. Analytics goal imports are not supported for the web version. [Web](https://support.google.com/google-ads/answer/13258081)
- Leads: include the click ID with uploads when possible. It is required if no tag collects the customer details. [Leads](https://support.google.com/google-ads/answer/15713840)
- European Economic Area: collect consent and pass it on. `ad_user_data` covers sending user data for advertising, `ad_personalization` covers personalized ads. [Consent](https://support.google.com/google-ads/answer/13695607)

## 9. Where Google's pages disagree

| Topic | What the pages say | Reading used here |
|-|-|-|
| AI Max or Performance Max for the same search? | The [AI Max FAQ](https://support.google.com/google-ads/answer/15913066) says the highest Ad Rank serves. The [prioritization page](https://support.google.com/google-ads/answer/2756257) puts identical keywords and search themes first, then relevance, then Ad Rank | Use the prioritization page. It is the more detailed one |
| How many search themes per asset group? | The [Google announcement, 7 August 2025](https://support.google.com/google-ads/answer/16451273) and the [setup page](https://support.google.com/google-ads/answer/14767319) say 50. The [about page](https://support.google.com/google-ads/answer/14179631) still said 25 in December 2026 | 50. The announcement says the limit was raised from 25 |
| How many images for Performance Max? | The [specifications](https://support.google.com/google-ads/answer/17091269) recommend 4 landscape, 4 square and 2 portrait. The [tips](https://support.google.com/google-ads/answer/11385582) say 3, 3 and 1 | Aim for the higher number |
| Can AI Max be managed through the API? | The [FAQ](https://support.google.com/google-ads/answer/15913066) still says not yet, with support expected in 2025. Google's [developer blog](https://developers.google.com/ads/blog/posts/2026/08/migrate-campaign-level-broad-match-and) describes AI Max changes in the API | The FAQ line is out of date |
