# Google Ads facts, checked December 2026

Every line here comes from a Google page and was checked on 22 December 2026. Many pages were read through stored copies, most of them from October to December 2026, so a very recent edit can be missing. Google changes these pages without notice. If a decision depends on a line and today is more than 60 days after that date, open the link and check again.

Labels used in this toolkit:

- **[Google]**: stated on a Google page listed here.
- **[House]**: the author's working rule. Never present it as a Google rule.

## 1. Dated changes: what lands in 2027

| When | Change | What to do | Source |
|-|-|-|-|
| January 2027 | New Dynamic Search Ads can no longer be created. Google gives the month, not the day. Affected accounts get a reminder on 15 January 2027 | Do not plan new DSA. Use AI Max for Search | [June post](https://developers.google.com/ads/blog/posts/2026/06/dynamic-search-ads-dsa-automigration), [August post](https://developers.google.com/ads/blog/posts/2026/08/migrate-campaign-level-broad-match-and) |
| 1 to 28 February 2027 | Remaining DSA ad groups move automatically to Search ad groups with AI Max. New DSA ad groups can no longer be created | Migrate by hand in January to control the settings | Same two posts, [Help](https://support.google.com/google-ads/answer/2471185) |
| January 2027 | Manual language targeting stops being supported in the API for Search, AI Max, and Performance Max on Google Search. In the interface this began in September 2026. Performance Max still uses the setting on its other channels | Match ad and landing page language to the audience. Do not rely on the setting to split Search campaigns | [Help](https://support.google.com/google-ads/answer/1722078), [API](https://developers.google.com/google-ads/api/docs/deprecations) |
| 31 January 2027 | Merchant Center product images must be at least 500 x 500 pixels. 1500 x 1500 is recommended | Audit feed images now | [Help](https://support.google.com/merchants/answer/6324350) |
| January 2027 | Healthcare and medicines policy clarifications | Regulated advertisers should read the notice | [Policy](https://support.google.com/adspolicy/answer/18876139) |
| From Q4 2026, general availability January 2027 | Hotel campaigns move to Search campaigns for Travel. Things to Do and Events are already live | Hotel advertisers should move by hand first and rebuild manual bids. The account notice has the date | [Highlights of 2026](https://business.google.com/us/accelerate/announcements/google-ads-highlights-of-2026/) |
| Early 2027 | Financial services verification starts in the United States and Canada. No exact date published | Get regulator and registry records ready | [Announcement](https://blog.google/products/ads-commerce/financial-services-verification-united-states-canada/) |
| February 2027 | Existing call-only ads stop getting impressions. Creation ended in early 2026 | Move to responsive search ads with call assets | [Help](https://support.google.com/google-ads/answer/16598240) |
| February 2027 | The current way Search campaigns share spend with the Display Network goes away | To keep today's behaviour, set Display Network to Low priority with a 50% allocation | [Announcement](https://blog.google/products/ads-commerce/channel-prioritization-budget-allocation/) |
| February to November 2027 | Google Ads API v23 to v26 sunset in turn: v23 February, v24 May, v25 August, v26 November. Google calls these projected dates | Applies to API integrations | [API](https://developers.google.com/ads/blog/posts/2026/10/google-ads-api-release-and-sunset) |
| 2027 | Local Services Ads outside the United States, and the remaining US categories, move into Performance Max with pay per lead. The first US groups moved from August 2026 | Download lead history before the move | [Help](https://support.google.com/google-ads/answer/17213585) |
| Starting 2027 | Access to Qualified Future Conversions expands globally | Ask whether the account has it | [Highlights of 2026](https://business.google.com/us/accelerate/announcements/google-ads-highlights-of-2026/) |
| No date published | New Display campaigns will only be possible inside Demand Gen, and remaining eligible Display campaigns will move automatically. The voluntary migration tool began rolling out in June 2026 | Do not build a long term plan on standalone Display. Manual CPC, viewable impressions, portfolio strategies and shared budgets do not carry over | [Help](https://support.google.com/google-ads/answer/17051545) |

Already in force by December 2026:

- Campaign-level broad match and automatically created assets were upgraded to AI Max during September 2026, and can no longer be added to campaigns. [August post](https://developers.google.com/ads/blog/posts/2026/08/migrate-campaign-level-broad-match-and)
- Since the 17 August 2026 change, campaigns with a target that are limited by budget aim closer to the target instead of beating it. [Help](https://support.google.com/google-ads/answer/17061251)
- New Smart Campaigns cannot be created since 23 September 2026. [API](https://developers.google.com/google-ads/api/docs/deprecations)
- Demand Gen campaigns need an average daily budget of at least 5 USD or the local equivalent. [Help](https://support.google.com/google-ads/answer/13695389)

## 2. Search, AI Max and keywords

- AI Max is a set of features inside a Search campaign, not a campaign type. It is on by default for new Search campaigns. It needs a conversion-based Smart Bidding strategy to work effectively. [Set up AI Max](https://support.google.com/google-ads/answer/15909989)
- Its three parts are search term matching, text customization and final URL expansion. Final URL expansion needs text customization on. [How AI Max works](https://support.google.com/google-ads/answer/15910187)
- Controls: search term matching can be turned off per ad group. Text customization, final URL expansion, URL exclusions, text guidelines and brand exclusions are set on the campaign. URL inclusions and locations of interest are set on the ad group. Brand inclusions work at both levels. Negative keywords are respected. [How AI Max works](https://support.google.com/google-ads/answer/15910187)
- With final URL expansion on, pinned assets are not used when Google picks a more relevant URL. URL inclusions also stop pins from being used. Text disclaimers still show, see section 6. [Set up AI Max](https://support.google.com/google-ads/answer/15909989)
- AI Max traffic is a separate match type in the search terms report, with a source column. [How AI Max works](https://support.google.com/google-ads/answer/15910187)
- Google's published uplift figures compare different things, use Google internal data and cover non-retail advertisers only. Do not add them together or promise them:
  - 14% more conversions or value at similar CPA or ROAS for advertisers who activate AI Max (2025 data). [About AI Max](https://support.google.com/google-ads/answer/15910366)
  - 27% for campaigns with over 70% of conversions from exact or phrase match (2025 data). [Think with Google, November 2026](https://business.google.com/en-all/think/search-and-video/uncap-growth-ai-search-predictable-roi/)
  - 7% for all three features compared with search term matching alone (2026 data). [Announcement](https://blog.google/products/ads-commerce/dsa-upgrade-to-ai-max-2026/)
- Which of your own ads enters the auction, in order: (1) an exact match keyword identical to the search, which also beats Performance Max; (2) a phrase or broad keyword or search theme identical to the search; (3) relevance judged by AI; (4) Ad Rank. Budget limits, targeting, low search volume and disapprovals can break the order. In AI Mode, AI Overviews, Lens and autocomplete, the order may not hold. It does not cover Shopping ads. [Prioritization](https://support.google.com/google-ads/answer/2756257)
- Google says duplicate keywords in one account do not raise your cost, because only one of your bids enters the auction. [Keyword matching](https://support.google.com/google-ads/answer/7478529)
- Ads in AI Overviews and AI Mode come from existing campaigns. Broad match, AI Max, Shopping and Performance Max can match the context. Exact and phrase match are eligible only for queries with direct commercial intent. There is no separate targeting, opt-out or separate reporting line. [Ads in AI experiences](https://support.google.com/google-ads/answer/18826097)

## 3. Smart Bidding

- The Learning status lasts up to 7 days. It starts after a new or reactivated strategy, a change in what the strategy contains, or a change of conversion goal. Budget, target, ad and targeting changes do not start it. [Learning](https://support.google.com/google-ads/answer/13020501)
- Judge results after 2 conversion cycles or 2 weeks, whichever is longer. [Learning](https://support.google.com/google-ads/answer/13020501)
- Target CPA can start with no conversion history. Google suggests measuring it over the last 30 days with at least 30 conversions. [Target CPA](https://support.google.com/google-ads/answer/6268632)
- If the baseline is unknown, Google suggests starting with a Maximize strategy, and using a relaxed target early on. [Starter concerns](https://support.google.com/google-ads/answer/18864413)
- Target ROAS minimums: Search and Shopping 15 conversions in 30 days; Display 15 with values in 30 days; Demand Gen 50 in 35 days with 10 in the last 7, or 100 in 35 days across all Demand Gen campaigns; App 10 a day or 300 in 30 days; Hotel 50 a week. The page lists no minimum for Performance Max. [Target ROAS](https://support.google.com/google-ads/answer/6268637)
- Value-based bidding needs at least two different values. Google recommends delays under 7 days, and reporting values for 3 weeks or 1 to 2 conversion cycles, whichever is longer, before switching. [Value-based bidding](https://support.google.com/google-ads/answer/15099424)
- Seasonality adjustments suit events of 1 to 7 days and may work poorly past 14 days. [Seasonality](https://support.google.com/google-ads/answer/10369906)
- Data exclusions are for conversion data outages. They are not available for Hotel, Travel or Demand Gen. [Data exclusions](https://support.google.com/google-ads/answer/10276486)
- Smart Bidding Exploration works for Search, Performance Max and Shopping. Google suggests turning it on at least 6 weeks before a holiday peak. [Exploration](https://support.google.com/google-ads/answer/15489627)
- Demand Gen has its own guidance: budget at least 10 times the target CPA, at least 50 conversions to learn from, 30 to 50 conversions before judging a change, and bid changes of 15% or less. [Demand Gen guide](https://support.google.com/google-ads/answer/16797388)

## 4. Budgets

- For most campaigns Google can spend up to 2 times the average daily budget in a day, and up to 30.4 times in a month. Pay for conversions campaigns, and Performance Max with pay per lead, have no daily limit. [Spending limits](https://support.google.com/google-ads/answer/10486637)
- After a mid-month change, the rest of the month paces to the new daily budget times the calendar days left. An ad schedule does not reduce that amount. [Spending limits](https://support.google.com/google-ads/answer/10486637)
- For growth, a November 2026 Think with Google article suggests a daily budget of about 4 times projected average daily spend, so the target controls spend and the budget does not. For retail holidays the Help Center suggests 3 times expected spend. [Think with Google](https://business.google.com/en-all/think/search-and-video/uncap-growth-ai-search-predictable-roi/), [Holidays](https://support.google.com/google-ads/answer/15624876)
- Google can apply some of its recommendations by itself, without approval of each change, if auto-apply is turned on for the account. They include CPA and ROAS targets, bid strategies, keywords, removing conflicting negative keywords, audiences, ads and conversion tracking upgrades. Google says auto-apply does not increase budgets. The list, the history and the off switch are under Recommendations, Auto-apply settings. [Auto-apply](https://support.google.com/google-ads/answer/10279006), [Manage it](https://support.google.com/google-ads/answer/10276359)

## 5. Conversion data

- Enhanced conversions for leads is Google's upgraded version of offline conversion import. Uploads are moving to the Data Manager API. [Enhanced conversions for leads](https://support.google.com/google-ads/answer/15713840)
- Developer tokens with no offline uploads between 17 December 2025 and 15 June 2026 can no longer upload them through the Google Ads API. [API](https://developers.google.com/google-ads/api/docs/deprecations)
- Conversions uploaded more than 90 days after the click are not imported. The limit is 63 days for enhanced conversions for leads. [Import guidelines](https://support.google.com/google-ads/answer/15081888)
- Primary actions feed the Conversions column and bidding. Secondary actions are for observation, unless a custom goal uses them. [Primary and secondary](https://support.google.com/google-ads/answer/11461796)
- The default click window is 30 days. View-through is 1 day. [Conversion windows](https://support.google.com/google-ads/answer/3123169)
- Google supports two attribution models: data-driven, the default for most actions, and last click. First click, linear, time decay and position-based are gone. [Attribution](https://support.google.com/google-ads/answer/6259715)
- Tag Diagnostics: Google tag settings, Tag quality section, View diagnostics. [Tag Diagnostics](https://support.google.com/google-ads/answer/14681508)

## 6. Responsive search ads

- 3 to 15 headlines of 30 characters, 2 to 4 descriptions of 90, two path fields of 15. Double-width characters count as 2. [About RSAs](https://support.google.com/google-ads/answer/7684791)
- An ad shows at least 1 and up to 3 headlines, and at least 1 description. A headline can move to the start of the description, and up to 2 unused headlines can serve as links. One callout, site name or domain can take a headline position. [About RSAs](https://support.google.com/google-ads/answer/7684791)
- Text that must always show has to be pinned to Headline 1, Headline 2 or Description 1. See the AI Max exception in section 2. [About RSAs](https://support.google.com/google-ads/answer/7684791)
- For legal text, use a text disclaimer. It is a campaign asset of up to 90 characters that Google guarantees in the description of every responsive search ad in the campaign, also with final URL expansion and text customization on. It replaces anything pinned to Description 1. It can be added only after the campaign and an ad exist. If it is disapproved, the ads can keep running without it. In rare cases it can be cut short. [Text disclaimers](https://support.google.com/google-ads/answer/17028951)
- Google recommends at least 2 responsive search ads per ad group, with Good or Excellent Ad Strength and a unique final URL each. The limit is 3 enabled per ad group. [About RSAs](https://support.google.com/google-ads/answer/7684791), [Account limits](https://support.google.com/google-ads/answer/6372658)
- Ad Strength is not used in the auction. Google reports 15% more clicks and conversions on average for advertisers who move from Poor to Excellent. [About RSAs](https://support.google.com/google-ads/answer/7684791), [Ad Strength](https://support.google.com/google-ads/answer/9921843)
- Not allowed: repeated punctuation, decorative symbols, bullets, asterisks, emoji. [Punctuation policy](https://support.google.com/adspolicy/answer/14847994)
- Google does not restrict trademarks as keywords. It can restrict a competitor's trademark in ad text after a complaint. [Trademarks](https://support.google.com/adspolicy/answer/6118)

## 7. Negative keywords

- Account-level list: Admin, Account settings, Negative keywords. One list, up to 1,000. It applies to Search and Shopping inventory in every relevant campaign type, including Performance Max. [Account-level negatives](https://support.google.com/google-ads/answer/11396330)
- Shared negative keyword lists are a different feature: up to 20 lists of 5,000, each applied to the campaigns you choose. [Negative lists](https://support.google.com/google-ads/answer/2453983)
- Up to 10,000 negatives per campaign. [Account limits](https://support.google.com/google-ads/answer/6372658)
- Performance Max accepts campaign negatives. They cover Search and Shopping inventory only. [Performance Max negatives](https://support.google.com/google-ads/answer/15726455)
- Negatives do not match close variants, so add singular, plural and synonyms. Casing and misspellings are covered. A negative that appears after the 16th word of a search does not block it. [About negatives](https://support.google.com/google-ads/answer/2453972)

## 8. Performance Max and Demand Gen

- Performance Max offers campaign negatives, brand exclusions, up to 50 search themes per asset group (raised from 25 on 7 August 2025), final URL expansion controls and a channel performance report. [Search controls](https://support.google.com/google-ads/answer/16672776), [Google announcement, 7 August 2025](https://support.google.com/google-ads/answer/16451273), [Search themes](https://support.google.com/google-ads/answer/14767319), [Channel report](https://support.google.com/google-ads/answer/16260130)
- Performance Max text per asset group: 3 to 15 headlines (30), 1 to 5 long headlines (90), 2 to 5 descriptions (90), business name (25). [Text assets](https://support.google.com/google-ads/answer/14528373)
- Brand exclusions work for Search and Performance Max. Brand inclusions work for Search only. [Brand settings](https://support.google.com/google-ads/answer/13721847)
- Channel prioritization ranks channels High or Low for Search, Shopping, Performance Max and Demand Gen. A cap on a Low channel is best effort, not a hard limit. Google's Demand Gen page says daily budget allocation there is still to come. [Announcement](https://blog.google/products/ads-commerce/channel-prioritization-budget-allocation/), [Demand Gen](https://support.google.com/google-ads/answer/13695777)
- Demand Gen serves on YouTube, Discover, Gmail, Maps and the Display Network. It offers lookalike segments, which Search does not. [Demand Gen](https://support.google.com/google-ads/answer/13695777)

## 9. Audit reference

- Quality Score runs from 1 to 10 and is a diagnostic. It is not an input in the auction. [Quality Score](https://support.google.com/google-ads/answer/6167118)
- The default location option is Presence or interest, which is also the one Google recommends. Presence is stricter. [Location options](https://support.google.com/google-ads/answer/1722038)
- Search terms with too little activity are left out of the search terms report, so its cost will not add up to campaign cost. [Search terms report](https://support.google.com/google-ads/answer/2472708)

## 10. Lift measurement

- Conversion Lift based on users: at least 1,000 observed conversions a month and a campaign budget of at least 5,000 USD. It supports Display, Search, Video, Demand Gen, App and Performance Max. App campaigns on iOS and Travel ads are not supported. A campaign can be in one lift study at a time. [User based](https://support.google.com/google-ads/answer/12005564)
- Conversion Lift based on geography is a beta that needs a Google representative. [Geography based](https://support.google.com/google-ads/answer/14097193)
- Google documents how to set campaigns up for your own geo experiment, and offers Meridian GeoX as open source. [Geo experiments](https://support.google.com/google-ads/answer/18073432), [GeoX](https://developers.google.com/meridian/geox)

## 11. Where Google's own pages disagree

Say so when one of these matters, and take the cautious reading.

| Topic | Page A | Page B | Reading used here |
|-|-|-|-|
| Do budget changes restart learning? | The [learning page](https://support.google.com/google-ads/answer/13020501) says no | The [geo experiments page](https://support.google.com/google-ads/answer/18073432) says a change over 20% needs a new learning period. The [Performance Max tips](https://support.google.com/google-ads/answer/11385582) and [Demand Gen guide](https://support.google.com/google-ads/answer/16797388) warn that changes can reset learning | The status does not restart, but performance can still wobble. Keep steps to 20% or less, 15% for Demand Gen |
| Who can run Conversion Lift? | The [setup page](https://support.google.com/google-ads/answer/12005564) lists self-serve steps | The same page says to contact a Google representative and that not every account has it | Look for it under Experiments first, then ask |
| Offline uploads through the Google Ads API | The [Help page](https://support.google.com/google-ads/answer/15713840) says blocked from 15 June 2026 | The [API page](https://developers.google.com/google-ads/api/docs/deprecations) blocks only tokens without recent uploads | Plan every new setup on Data Manager |
