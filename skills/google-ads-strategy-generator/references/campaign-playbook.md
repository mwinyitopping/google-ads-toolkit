# Campaign playbook

How to choose and run each campaign type. Checked December 2026. [Google] lines are sourced in `google-facts.md`, `campaign-facts.md` and `specialist-facts.md`. [House] lines are the author's working rules and can be overruled by account data.

## Choosing campaign types

| Goal | Start with | Add when |
|-|-|-|
| Capture existing demand | Search, with AI Max off at launch | From day one |
| Sell products from a feed | Standard Shopping or Performance Max | The feed is approved and purchase values are correct |
| Reach more demand across Google | Performance Max | Conversions reflect real business value |
| Create demand | Demand Gen | Search is not budget-limited and there is image or video creative |
| Be remembered by many people | Video reach or views | There is a budget that does not have to pay back in last-click sales |
| Sell rooms or activities from a feed | Search campaign for Travel | Prices in the feed match the site |
| Get calls for a local service | Search, plus Local Services Ads if the category is eligible | Someone answers the phone in business hours |
| Grow an app | App campaign | An in-app event is tracked |
| Protect the brand name | A separate Search campaign on exact match brand terms | Competitors appear on brand searches, or brand and non-brand results need separate budgets |

[House] Do not open a second campaign type until the first one has a stable cost per conversion and is not starved of budget.

## Google's automatic changes

- Keep auto-apply recommendations off in every account. Turn off any that are on, under Recommendations, Auto-apply settings. [House]
- Read recommendations as ideas. A person checks each one against the account's own numbers and applies it by hand, or dismisses it. [House]

## Search and AI Max

- Google turns AI Max on by default in new Search campaigns [Google]. Turn it off when the campaign is created. Turn it on only when a person decides to, after a test. [House] The one exception is Search campaigns for Travel, which need it on.
- It needs conversion-based bidding. Until that is in place, use exact and phrase match. [Google] for the requirement, [House] for the fallback.
- Before turning it on: check the primary conversion action, add brand exclusions if a separate brand campaign exists, exclude URLs that should never get ad traffic (careers, support, login), and write text guidelines. [House]
- Turn final URL expansion off where every ad must land on an approved page. [House]
- Put legal text in a text disclaimer. It shows with final URL expansion on, while pins may not. [Google]
- Test it with a Google Ads experiment before rolling it out on a campaign that already performs. [House]
- For the first month, read the AI Max rows in the search terms report every week. [House]

## Performance Max

- Not a black box any more: it has campaign negatives, brand exclusions, search themes and a channel performance report. [Google]
- An identical exact match keyword in Search beats Performance Max for the same search. Performance Max does not automatically win over Search. [Google]
- For lead generation, wait until qualified leads or sales are imported. Optimizing to raw form fills invites low quality leads. [House]
- Exclude the brand if the goal is new demand, or brand searches will flatter the results. [House]
- Give it time. Google's optimization tips suggest running at least 6 weeks and avoiding frequent changes. [Performance Max tips](https://support.google.com/google-ads/answer/11385582)
- Split asset groups by product or audience theme. Do not split only to add more search themes. [House]

## Demand Gen

- Serves on YouTube, Discover, Gmail, Maps and the Display Network. [Google]
- Budget at least 10 times the target CPA. The hard minimum is 5 USD a day. [Google]
- Wait for 30 to 50 conversions before judging a change, and keep bid changes to 15% or less. [Google]
- Judge it on lift or on blended results, not on last click alone. [House]
- Standalone Display is moving into Demand Gen. No cut-off date is published. [Google]

## Shopping and product feeds

- Fix the feed before the campaign: titles, product identifiers, price and availability that match the site. [House]
- Product images must be at least 500 x 500 pixels from 31 January 2027. [Google]
- Group products by margin or priority when the bid target should differ, not by catalogue category alone. [House]

## Video

- For sales or leads on YouTube, use Demand Gen. Video action campaigns were upgraded into it. [Google]
- Reach campaigns bid with Target CPM. Views campaigns pay per view. [Google]
- Agree the success measure before launch, because leads are the wrong one. [House]

## App

- Daily budget of at least 50 times the bid for target cost per install, 10 times for installs with a target CPA. [Google]
- Bid on one in-app event as soon as it has enough volume. [House]

## B2C and B2B

- B2C usually bids on purchase or booking value within days. B2B usually bids on a CRM stage, with fewer conversions and a longer wait. [House]
- The campaign types are the same. The conversion, the wording, the exclusions and the patience are different. See `business-models.md`.

## Conversion tracking comes first

1. One primary action per stage of the same sale. If a lead form and the qualified lead are both primary, one person counts twice. [House]
2. Lead generation: use enhanced conversions for leads through Data Manager. [Google]
3. Ecommerce: send the real transaction value. [House]
4. Check Tag Diagnostics after every site release. [House]

## Budgets

- With a target set, keep the budget comfortably above spend, so the target is the limit. [Google]
- If the budget is a hard cap, use a target you would be happy to hit, because Google now aims for the target instead of beating it. [Google]
- Change budgets in steps of 20% or less, and 15% or less for Demand Gen. [House], based on the cautious reading of pages that disagree.

## Common myths

| Myth | What Google says |
|-|-|
| One responsive search ad per ad group is best practice | At least 2 is recommended, 3 is the limit |
| Every budget or target change resets learning | The Learning status is not triggered by either. Other pages still advise small steps |
| Learning takes 7 to 10 days | The status lasts 7 days at most. Judging results takes longer |
| Performance Max always wins over Search | An identical exact keyword wins |
| Google removed last click attribution | Last click stays. Four other rule-based models were removed |
| Similar segments still work in Search | Lookalike segments exist in Demand Gen, not Search |
| Performance Max only takes account negatives | It takes campaign negatives too |
