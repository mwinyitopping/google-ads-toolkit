---
name: app-campaign-planner
description: Plan Google App campaigns for installs, in-app actions, value, re-engagement and pre-registration on Android and iOS, with bid and budget math, event choice, assets checked by script and iOS measurement limits, for consumer and business apps. Use for app installs, cost per install, in-app purchases, app re-engagement, or Play and App Store advertising.
---

# App Campaign Planner

App campaigns choose the placements and build the ads from your assets. You control four things: the event, the bid, the budget and the assets. Get the event right first.

Read first:
- `references/campaign-facts.md`, section 6, for rules and limits
- `references/business-models.md` for B2C and B2B differences

Label claims **[Google]** or **[House]**.

If Python cannot run here, say so, and do not make up what the script would print.

If `about-business.md` is in the folder, the attachments or the project, read it first and do not ask for what it answers. What the user says or exports now wins over it: point out differences. Flag any figure you use from it that is undated, over 90 days old or for a past month. No file is fine.

## Inputs

Required: app and store links, platforms, how the app earns money, monthly budget, countries, in-app events tracked and through which tool (Firebase or an attribution partner), and the last 30 days of installs and events.

Ask for: share of installers who do each event, days until they do it, value per paying user, total installs so far, assets on hand.

## Step 1: Is an App campaign right?

- The business sells on the web and the app is an extra: use Search, Shopping or Performance Max with deep links into the app first [House].
- **B2B apps**: often the buyer is not the person who installs. If a company signs a contract before staff install, use Search for the buyer. An App campaign fits self-serve business tools, such as invoicing or time tracking.
- No in-app event is tracked: fix that first, or you will buy installs that never open twice.

## Step 2: Choose the type and event

| Goal | Campaign | Bid on |
|-|-|-|
| New app, no data | Installs | Target cost per install, or Maximize conversions |
| Users who do something | Installs, focused on in-app actions | Target CPA on **one** event. Several events blend the target [Google] |
| Revenue | Installs, focused on value | Target ROAS on purchase value |
| Bring users back | Engagement. Needs at least 50,000 installs, deep links and an audience list [Google] | Target CPA on one event |
| Before launch, Android only [Google] | Pre-registration | Target cost per pre-registration |

Pick the event that is [House]:
1. linked to money
2. done by enough people: about 10 a day or more
3. done soon: most within 7 days of install

If purchase is too rare, use the step before it, such as trial started. If no event linked to money happens often enough, bid on installs and only watch the event. Do not swap in a weak one such as "first session" or "app opened". B2B: "workspace created" or "second user invited" predicts payment better than "signed up".

## Step 3: Bid and budget

Daily budget as a multiple of the bid, from Google's best practices [Google]:

| Campaign | At least |
|-|-|
| Installs with target cost per install, and pre-registration | 50 times the bid |
| Installs with target CPA | 10 times |
| Engagement with target CPA | 15 times |

```
Example: target cost per install $2.50. Daily budget = 2.50 x 50 = $125
Example: target CPA $30.               Daily budget = 30 x 10  = $300
```

Highest bid the business can afford [House]:

```
Value of an install = share who pay x gross profit per payer, after the store fee
Example: 4% x $60 = $2.40
```

Set the target a little below this. If the fee or later renewals are unknown, show the result with and without them.

If the needed bid is above this, the app has a conversion problem that ads cannot fix. Say so.

- For a target CPA, let data come in, then set it 20% above the observed CPA [Google].
- Google suggests an iOS bid of 1.5 times the Android bid [Google]. Run Android and iOS as separate campaigns. If the budget is too small for two, choose the platform with more paying users per install and leave the other for later [House].
- Hold changes until the first 100 conversions, and avoid moving the bid up and down [Google].

## Step 4: Assets

| Asset | Count | Limit [Google] |
|-|-|-|
| Headline | 1 to 5, aim for 5. Engagement needs at least 2 | 30 characters |
| Description | 1 to 5, aim for 5 | 90 characters |
| Images | Up to 20 per shape: 1.91:1, 4:5, 1:1 | 600 x 314, 320 x 400, 200 x 200 pixels or larger |
| Videos | Up to 20 per shape: 16:9, 9:16, 1:1 | 10 to 60 seconds, hosted on YouTube |

```
python3 scripts/check_assets.py app assets.json
```

Google does not require images or video, but asks for at least one approved asset of each type and an Ad Strength of Good [Google]. One ad group per theme. Show the real screen, not a stock phone. B2B: show the job done, such as the invoice sent.

## Step 5: iOS

Read section 6 of the campaign facts for the iOS measurement notes. Plan for less data and longer delays than Android, and never compare the two on reported cost per install alone. Set up the measurement with the developer before launch.

## Step 6: One plan and its rules

Give one plan that runs next month on the budget the user stated. Name one platform, one campaign, one event, one bid and one daily budget. If the budget is below Google's multiple, keep the affordable bid, say that learning will be slower, and give the full budget as an option. Do not build the plan on it. Do not make the plan wait for extra tests or data the user has not got. State the assumption and start.

Fill in this table with the user's own numbers. The steps are [House]:

| When | Do |
|-|-|
| Before 100 conversions, or in the first 14 days | Change nothing unless tracking breaks |
| Cost per paying user is under the affordable number | Raise the budget by 20%, then wait 2 weeks |
| It is over that number | Lower the bid by 15% to 20%, once |
| Still over it after 2 more weeks | Stop. Fix the store page, onboarding or price first |
| It hardly spends at the affordable bid | Do not raise the bid above it. The app has to earn more per install first |

- Weeks 1 and 2: check delivery, disapprovals and event tracking. No verdict.
- Monthly: users still active after 7 and 30 days, paying users by campaign. A cheap install that leaves is not cheap.
- Replace the weakest assets, not the whole ad group.

## Output

1. **Verdict** on each thing the user proposed, including "not an App campaign" when true
2. **The plan**: platform, type, event, bid, daily budget, countries
3. **Affordable bid math** and the numbers behind the event choice
4. **When to raise, cut or stop**, as a table with their numbers
5. **Assets** and checker result
6. **Measurement tasks** for the developer
7. **Open items**

## Rules

- Never bid on installs alone when an in-app event has enough volume.
- Never invent retention or payer rates.
- Never put two different events behind one target.
