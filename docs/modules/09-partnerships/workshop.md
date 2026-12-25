# Workshop: a partnership proposal

> Pick a product, find the partner that would move it most, and write a proposal both companies
> could say yes to: a scored shortlist, a one-page value exchange and an engineer-grade
> integration scope.

## Goal

By the end of this workshop you will have:

- a **scored shortlist** of 5–10 candidate partners with weighted fit criteria;
- a **partnership one-pager** for your top candidate: why us, why them, why now, value exchange,
  joint customer story, success metrics, asks and a 90-day plan;
- an **integration scope** covering use cases, auth, data flows, events, ownership, support and
  a launch checklist.

Time: about 75 minutes. Use your own product, your employer's product (keep it private), or
Keelson. The model answers use Keelson and a fictional CI/CD vendor, **Shipyard CI**.

<WorkshopKit kit="09-partnerships" :files="['README.md', 'partner-scorecard.csv', 'partnership-one-pager.md', 'integration-scoping.md']" />

::: warning Keep it private
If you use a real company, copy the kit into a private folder or document. Do not commit real
partner names, deal values or customer data to a public repository.
:::

## Step 1: list candidate partners (10 min)

Open `partner-scorecard.csv`. Write 5–10 candidates. Find them from evidence, not from a
brainstorm of famous logos:

- Which tools do your customers already use next to yours? (Onboarding answers, support tickets,
  docs searches, lost-deal notes.)
- Who sells to your ICP but does not compete with you?
- Who has asked to partner with you before?

For each candidate, add a one-line **hypothesis**: what would the partnership produce?

**Good output:** *"Shipyard CI: 34% of Team-plan customers use it; joint use case is automatic flag
rollback on failed deploys; they have a marketplace and deploy webhooks."*

**Weak output:** *"Big cloud company: they are huge, would be great to partner."*

## Step 2: score and pick (10 min)

Score each candidate 1–5 on the six criteria from
[lesson 1](/modules/09-partnerships/01-partner-types): customer overlap, strategic alignment,
incentive, capability, executive sponsor, effort and risk (5 = low effort). Multiply by the weights
in the header row (adjust them if you can justify it) and sum to a weighted score.

Formula for a spreadsheet, assuming scores in columns D–I and weights in row 2:

```text
=SUMPRODUCT(D3:I3, $D$2:$I$2)
```

Pick the top candidate. Write one sentence on why the second candidate lost.

::: details Example answer
| Partner | Overlap | Align | Incentive | Capability | Sponsor | Effort | Weighted |
| --- | --- | --- | --- | --- | --- | --- | --- |
| Shipyard CI | 5 | 4 | 4 | 4 | 3 | 4 | **4.15** |
| Northstar Studio (agency) | 3 | 4 | 5 | 3 | 4 | 5 | 3.90 |
| ChatOps tool | 3 | 2 | 2 | 5 | 2 | 4 | 2.90 |
| Large cloud provider marketplace | 2 | 3 | 2 | 5 | 1 | 2 | 2.55 |

Weights: overlap 25%, alignment 20%, incentive 20%, capability 15%, sponsor 10%, effort 10%.
Shipyard wins on overlap and a concrete joint use case. Northstar is close and cheap; it becomes
the next partnership, not a rejected one. The cloud marketplace scores low *now* because Keelson
has few enterprise deals blocked by procurement; revisit when it does.
:::

## Step 3: write the value exchange (15 min)

Open `partnership-one-pager.md` and fill in the first half: why us, why them, why now, and the
value exchange table (what each side gives, gets, measures and spends).

Test it: read the "they get" column as if you worked at the partner. Would *your* manager approve
time for this? If not, strengthen it or pick another partner.

::: details Example answer
**Why now:** Shipyard announced a "safe deploys" theme for this year; Keelson lost 3 deals last
quarter with "no CI rollback" as the reason.

| | Keelson | Shipyard CI |
| --- | --- | --- |
| Gives | Builds and maintains the Shipyard app; co-writes launch content | Marketplace listing review, deploy webhooks, intro to 2 design-partner customers |
| Gets | Distribution in Shipyard marketplace; fewer lost deals; retention | A progressive delivery story for frontend customers without building flags |
| Measures | Installs, activated workspaces from listing, partner-sourced pipeline | Customers using rollback, mentions in their sales calls |
| Spends | ~3 engineer-weeks + 1 day/month maintenance | ~1 week of PM and partner manager time |
:::

## Step 4: tell the joint customer story (10 min)

Write a 5–7 sentence "before and after" story about one specific (fictional or anonymised)
customer. Use the format from [Module 03](/modules/03-value/01-value-proposition): situation,
pain, what changes, measurable result.

::: details Example answer
*Before:* Contoso Retail deploys its storefront 15 times a day through Shipyard CI. When a deploy
breaks checkout, an engineer has to find which flags changed and toggle them by hand; last quarter
this took 25 minutes during a sale. *After:* a failed Shipyard deploy triggers Keelson to roll back
the flags changed in that deploy within a minute, and posts what happened in the release channel.
*Result to measure:* time to mitigate frontend incidents, target under 2 minutes.
:::

## Step 5: scope the integration (20 min)

Open `integration-scoping.md`. Fill in use cases, auth, data flow, events, limits, versioning,
ownership, support routing and the launch checklist. If you are not doing an integration
partnership (for example a pure referral deal), fill in only the ownership, support and launch
sections and write why the rest does not apply.

Go deep on two things: **idempotency of event handling** and **who owns the code after launch**.

::: details Example answer
- **Auth:** Shipyard signed app install; Keelson stores a per-installation token, encrypted;
  scopes: read deploys, read projects. Keelson-side: a scoped API key with `flags:write` limited
  to the linked environment.
- **Events:** consume `deploy.failed` and `deploy.succeeded`; verify HMAC signature; store
  `event_id` for 7 days to drop duplicates; respond 2xx fast, process async.
- **Data flow:** one-way, Shipyard → Keelson. Keelson is the source of truth for flag state.
- **Ownership:** Keelson Integrations team owns code, listing and docs; on-call via existing
  rotation; Shipyard changelog in the team feed; synthetic end-to-end test daily.
- **Support routing:** customer contacts either side; first responder triages with a shared
  checklist; escalation via a shared Slack channel with 1 business day response.
:::

## Step 6: metrics, asks and the 90-day plan (10 min)

Finish the one-pager: 3–5 success metrics with targets, the specific asks to the partner, the
review date, and a 90-day plan with owners.

**Good asks are specific:** *"Intro to 2 Shipyard customers for the private beta by 15 March"*,
not *"marketing support"*.

## Self-review rubric

| Criterion | 1 — needs work | 3 — solid | 5 — excellent |
| --- | --- | --- | --- |
| Candidate selection | Famous logos, no evidence | Evidence for overlap | Evidence plus a clear joint use case per candidate |
| Value exchange | Only what we get | Both sides filled in | Both sides, with costs, and the partner would sign it |
| Customer story | Generic benefits | One specific scenario | Specific scenario with a measurable result |
| Integration scope | Feature list | Auth, data flow and events | Plus idempotency, ownership, versioning and support routing |
| Metrics and review | None or vanity | Adoption metrics | Adoption, pipeline and cost metrics plus a review date and exit option |

## Stretch goals

- Write the **first email** to the partner's product or partner manager (under 120 words, one
  joint use case, one ask).
- Add a **channel option**: could this partner also resell or refer? Model the margin using
  [lesson 3](/modules/09-partnerships/03-channels-marketplaces).
- Draft the **marketplace listing** text: title, one-line value, three bullets, one screenshot idea.
- Define a **PQL** for workspaces that install the integration, as in
  [lesson 4](/modules/09-partnerships/04-platform-devrel).

## What you practiced

- Choosing partners from **evidence and weighted criteria** instead of logos.
- Writing a **two-sided value exchange** that the partner would actually approve.
- Scoping an integration with the details that matter after launch: **idempotency, ownership,
  support and versioning**.
- Defining **metrics and a review point** so the partnership can be kept, grown or wound down on
  purpose.
