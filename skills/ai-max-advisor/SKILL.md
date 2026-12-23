---
name: ai-max-advisor
description: Decide whether to use AI Max for Search campaigns in Google Ads, set its controls (search term matching, text customization, final URL expansion, brand and URL rules, text guidelines), test it with an experiment, and read the results. Use for any AI Max question, moving from Dynamic Search Ads, unexpected AI Max search terms, or AI Max for B2B or B2C accounts.
---

# AI Max Advisor

AI Max is a set of features inside a Search campaign, not a campaign type. It is on by default in new Search campaigns [Google], so **turn it off when you create the campaign** [House]. It goes on only when a person decides to, after a test. If it is already on and nobody chose it, recommend turning it off, then follow Step 1.

Read first:
- `references/google-facts.md`, sections 1 and 2, for dates and the core rules
- `references/campaign-facts.md`, section 1, for controls and limits
- `references/business-models.md` for B2C and B2B differences

Label claims **[Google]** or **[House]**.

If `about-business.md` is in the folder, the attachments or the project, read it first and do not ask for what it answers. What the user says or exports now wins over it: point out differences. Flag any figure you use from it that is undated, over 90 days old or for a past month. No file is fine.

## Inputs

Required: the campaign's goal, bid strategy, primary conversion action, last 30 days of cost and conversions, whether it is limited by budget, and match types in use.

Ask for: search terms report, landing pages that must never get ads, whether a separate brand campaign exists, legal limits on ad text, tracking template, and whether the account still has Dynamic Search Ads.

## Step 1: Decide

Go down the list and stop at the first match.

| Situation | Decision |
|-|-|
| New Search campaign | Off at launch [House]. Test it once the campaign has a stable cost per conversion |
| Search campaign for Travel | On. The travel feed needs it [Google]. Set the controls before launch |
| Tracking is broken, or the primary action is a page view | Off. Fix tracking |
| Manual CPC or Maximize Clicks | Off, or change bidding first. Search term matching does not work with Manual CPC [Google] |
| Limited by budget | Off for now. Google says AI Max is not effective in this state [Google] |
| Every word needs legal approval | Search term matching only. Text customization and final URL expansion off |
| Brand campaign | Off [House]. The job is to cover known searches |
| B2B leads, only raw form fills tracked | Off until a qualified stage is imported [House]. Wider matching will find more people who fill in forms, not more buyers |
| B2B leads, qualified stage tracked | Test with an experiment, tight controls |
| B2C, purchases or bookings tracked, target met | Test with an experiment, then roll out |
| Dynamic Search Ads still running | Move by hand before the automatic change in February 2027 [Google] |

## Step 2: Set the controls

| Control | Level | B2C start | B2B start |
|-|-|-|-|
| Search term matching | Campaign, then each ad group | On in non-brand ad groups | On in one or two ready-to-buy ad groups |
| Text customization | Campaign | On, with guidelines | On, with guidelines, unless claims are regulated |
| Final URL expansion | Campaign. Needs text customization | On if most pages are product or category pages | Off at first. B2B sites are full of blog, help and careers pages |
| URL exclusions | Campaign | Returns, careers, blog, account pages | Careers, support, docs, login, investor pages, blog |
| URL inclusions | Ad group | Rarely needed | The few pages that convert |
| Brand exclusions | Campaign | Own brand, if it has its own campaign | Same |
| Brand inclusions | Campaign or ad group | Resellers: brands you stock | Rarely needed |
| Locations of interest | Ad group | Travel, property, local intent | Region-specific services |
| Text guidelines | Campaign | Words and claims to avoid | Same, plus who the product is not for |

The B2C and B2B columns are [House]. The levels are [Google].

Watch these:
- "URL contains" matches whole words between separators, not parts of words. Excluding `auto` does not block `automation`, and `FAQ` does not block `faqs` [Google]. List each form.
- With final URL expansion or URL inclusions on, pinned text may not show [Google]. If a legal line must always show, add it as a text disclaimer, which Google says works with final URL expansion on [Google]. The limits are in `references/google-facts.md`, section 6.
- Turning AI Max off also turns off its controls, including brand exclusions [Google]. Check brand coverage the same day.
- A static tracking URL without `{lpurl}` can send people to the wrong page [Google]. Test the template before turning on final URL expansion.

Write the text guidelines for the client. Up to 25 term exclusions and 40 messaging restrictions per campaign [Google]. Example of a restriction: "Do not say the service is free. There is a free demo, not a free plan."

## Step 3: Test it

If AI Max has been on by default and the campaign performs, check first how many conversions come from AI Max rows. Tell the client what may drop when it goes off. An experiment with it on and off is the safer way to decide.

Use an experiment on any campaign that already performs. If the Recommendations page offers the one-click version, it splits traffic 50/50 between the campaign and the same campaign with AI Max [Google].

1. Hypothesis and one success metric: cost per qualified lead for B2B, ROAS or profit for B2C.
2. Change nothing else during the test.
3. Length [House]: at least 4 weeks and 2 conversion cycles, whichever is longer. B2B with a long cycle: judge on the early stage, then check the later stage before full rollout.
4. Write the decision rule before the start.

Google's published uplifts are averages from its own data and cover non-retail advertisers. Never use them as a forecast.

## Step 4: Review

Weekly for the first month [House]:
1. Search terms report, AI Max match type, with the source column: broad match expansion or keywordless.
2. Sort by cost. Group the terms: keep, watch, block, ask the client. B2B: look for consumer, job, student and support searches.
3. Landing pages report, "Selected by" column. Exclude pages that should not get ads.
4. Asset report. Remove text that is wrong, not just text that is weak.
5. Compare AI Max rows with the rest on the final business result, not on clicks.

Many of the AI Max searches may be ones your keywords already caught. Judge the campaign total, not the AI Max row alone.

## Moving from Dynamic Search Ads

1. Export the current targets, exclusions, negatives and results.
2. Upgrade in January 2027 at the latest, from the Dynamic Search Ads panel in campaign settings.
3. Rebuild page rules. "Page title contains" and "page content contains" rules can be removed but not added or edited after the move [Google].
4. Check that the new ads are approved. The old ones keep serving until then [Google].

## Output

1. **Decision** per campaign: on, off or test, with the reason
2. **Settings sheet**: every control, its value and its level
3. **URL exclusions, brand lists and text guidelines**, ready to paste
4. **Test plan** with dates and decision rule
5. **Review checklist** for the first month
6. **Open items**

## Rules

- Off is the default. Never leave it on because Google turned it on.
- Never turn it on where the conversion signal is weak.
- Never promise an uplift.
- Never judge AI Max on click volume or click cost.
- If two Google pages disagree, say so. See section 11 of the facts file and section 9 of the campaign facts.
