# Workshop: an account plan

> Build a one-year account plan for one customer: health, success plan, stakeholder map, expansion
> hypotheses, renewal timeline, and a QBR outline that ends with a clear ask.

## Goal

By the end of this workshop you will have three documents you could hand to a manager or a customer
success lead tomorrow:

1. An **account plan** (snapshot, goals, health score, success plan, expansion hypotheses with
   sized revenue, risks, renewal timeline, 90-day actions).
2. A **stakeholder map** with influence, stance, coverage gaps and a champion succession plan.
3. A **QBR deck outline** of seven slides, written answer-first.

Time: about 75 minutes. Use a real customer of your company if you have one (keep it private), or
the default scenario below.

<WorkshopKit kit="11-relationships" :files="['README.md', 'account-plan-template.md', 'stakeholder-map.md', 'qbr-deck-outline.md']" />

## The default scenario: Keelson at Acme Logistics

| Fact | Value |
| --- | --- |
| Customer | Acme Logistics, 1,400 employees, ~160 engineers, ~70 on frontend/mobile |
| Product | Keelson Team plan ($20/seat/month), 30 seats, checkout web team |
| Contract | Signed Feb 1, 12 months, $7,200 ARR; renewal Jan 31 |
| Today | Early October (about 120 days before renewal) |
| Usage | 28 of 30 seats active; 140 production flag toggles a week; WAU up 15% over 60 days |
| Signals | 6 signups from "mobile-*" email aliases; 3 tickets asking about SSO; one admin tried to enable audit logs (feature gate hit) |
| People | Priya Shah (staff eng, champion), Jordan Lee (VP Eng, sponsor, met once), Sam Ortiz (Director Platform, has an internal flag library, never met), Lee Wong (procurement) |
| Results | Rollback 25 min → under 1 min; release incidents 3/quarter → 0 since April |
| Problems | React Native SDK bug took 3 weeks to fix in July; stale flags piling up (85 flags untouched for 60+ days) |

## Step 1: account snapshot and goals (10 min)

Fill in the snapshot in `account-plan-template.md`: who they are, what they bought, why they bought
(the pain from discovery), and the success plan goal **in their words**.

A good snapshot fits in eight lines and a stranger could pick up the account from it.

::: details Example answer
**Acme Logistics** · Team plan · 30 seats · $7,200 ARR · renews Jan 31.
**Why they bought:** checkout releases took 25 minutes to roll back; three incidents in Q4 cost an
estimated $40k–$60k each in lost orders.
**Their goal (Jordan Lee):** "Ship checkout daily without weekend incidents."
**Status:** goal met for checkout; mobile and platform not yet using Keelson.
:::

## Step 2: health score (10 min)

Score the account using the five signals from [Lesson 3](/modules/11-relationships/03-account-management):
breadth, depth, trend, relationship, friction. Show each sub-score and the total out of 100. Then
name the **one signal most likely to change** in the next quarter.

::: details Example answer
| Signal | Weight | Score | Reasoning |
| --- | --- | --- | --- |
| Breadth | 30 | 28 | 28/30 seats active |
| Depth | 25 | 25 | 140 prod toggles/week (cap at 20/week reached) |
| Trend | 20 | 20 | WAU up 15% |
| Relationship | 15 | 9 | Champion active; no exec touch in 90 days (0.6 × 15) |
| Friction | −10 | −3 | One open P2 (stale-flag cleanup) |
| **Total** | | **79 (green)** | |

Most likely to change: **relationship**. Jordan Lee has not heard from us since signature, and Sam
Ortiz (platform) is an unknown with an in-house alternative. A green score with a weak exec thread is
a classic surprise-churn pattern.
:::

## Step 3: stakeholder map (15 min)

Fill in `stakeholder-map.md`. For each person: role, influence (H/M/L), stance (champion,
supporter, neutral, skeptic, unknown), what they care about, last contact, next step. Then answer:
*Is this account single-threaded? Who is the riskiest person? Who replaces Priya if she leaves?*

::: details Example answer
- **Single-threaded:** yes. Priya is the only active relationship.
- **Riskiest person:** Sam Ortiz. High influence over tooling decisions, owns an internal flag
  library, never met. If the company-wide decision goes to platform, he decides it.
- **Plan:** ask Priya for an intro to Sam framed as "learn how platform thinks about flags", not a
  pitch; offer a technical session on migrating the internal library's flags via the API.
- **Champion succession:** the checkout tech lead (Ade Okoro) runs most flag cleanups; build a direct
  relationship by inviting him to the SDK beta for React Native.
:::

## Step 4: expansion hypotheses (15 min)

Write two or three hypotheses in the template, each with evidence, size in ARR, next step and
confidence. Use the paths from [Lesson 4](/modules/11-relationships/04-expansion).

::: details Example answer
| # | Hypothesis | Evidence | Size (ARR) | Next step | Confidence |
| --- | --- | --- | --- | --- | --- |
| 1 | Mobile team (25 eng) adopts | 6 mobile signups; RN SDK questions | 25 × $240 = $6,000 | Priya intro to mobile lead; demo on their app | High |
| 2 | Upgrade to Enterprise for SSO + audit logs | 3 SSO tickets; audit-log gate hit; SOC 2 audit in spring | 55 seats × $60 uplift = $3,300 | Ask Jordan about audit timeline at QBR | Medium |
| 3 | Platform team replaces internal flag library | 160 eng total; internal lib unmaintained? | +60 seats × $300 = $18,000 | Meet Sam; listen first | Low |

Potential renewal: $7,200 → $16,500 with 1 and 2; up to ~$34,500 with all three.
:::

## Step 5: risks and renewal timeline (10 min)

List the top three risks with a mitigation and owner. Then fill the renewal timeline from T-120 to
T-0 with real dates.

::: details Example answer
**Risks:** (1) Sam prefers build over buy: meet him by Nov 15 (owner: you). (2) Stale flags make
Keelson look messy: offer a flag cleanup session and enable stale-flag alerts (owner: SE). (3) Priya
is the only thread: get Jordan into the QBR (owner: you).

**Timeline:** Oct 3 (T-120) internal review · Nov 1 (T-90) QBR with Jordan and Priya · Nov 17
(T-75) proposal with 2 options · Dec 2 (T-60) procurement starts with Lee Wong · Jan 1 (T-30)
signatures · Jan 31 renewal.
:::

## Step 6: the QBR outline (15 min)

Fill in `qbr-deck-outline.md`. Each slide gets an **answer-first headline** (a full sentence that
states the conclusion), not a topic label. The last slide is one specific ask.

::: details Example answer
1. *Checkout now ships daily with zero release incidents since April.*
2. *Rollback time fell from 25 minutes to under 1; that avoided an estimated $120k–$180k in lost
   orders.*
3. *Two things did not go well: the React Native SDK bug and 85 stale flags. Here is what we fixed.*
4. *Mobile engineers are already trying Keelson; a supported rollout would take 3 weeks.*
5. *Your spring SOC 2 audit needs audit logs; Enterprise covers it without a second tool.*
6. *Next quarter: mobile live by Feb, stale flags under 20, platform team evaluation.*
7. *Ask: an intro to Sam Ortiz and a decision on mobile + Enterprise by Dec 1.*
:::

## Self-review rubric

| Criterion | Weak | Strong |
| --- | --- | --- |
| Value in their terms | Lists features used | States outcomes vs baseline in money, time or risk |
| Health score | Gut feel | Sub-scores with evidence; names the signal most likely to move |
| Stakeholder coverage | One champion | 3+ contacts mapped, riskiest person named, succession plan |
| Expansion | "Upsell them" | Hypotheses with evidence, ARR size, next step, confidence |
| Renewal | Starts near end date | Dated plan from T-120, value review at T-90 |
| QBR | Topic headings, no ask | Answer-first headlines, honest gaps slide, one specific ask |

## Stretch goals

- Write the health score as a real SQL query against your product's event tables.
- Write the email to Jordan Lee (VP Eng) proposing the QBR, using BLUF from
  [Lesson 1](/modules/11-relationships/01-executive-communication).
- Draft the case study request to Priya, and the case study outline itself.
- Plan what you would do if Priya resigned tomorrow, day by day for two weeks.

## What you practiced

- Translating usage data into a **health score** and finding the signal that matters.
- Mapping a buying committee **after** the sale and spotting single-threaded risk.
- Sizing **expansion hypotheses** with evidence, like any other pipeline.
- Planning a **renewal** from 120 days out instead of reacting at 30.
- Writing an **answer-first QBR** with honest gaps and a concrete ask.
