# Workshop: a discovery-led demo and POC plan

> Turn a discovery summary into three reusable artifacts: a 20-minute demo script, a POC success
> plan with measurable criteria, and the first entries of a security answer library.

## Goal

By the end of this workshop you will have:

- a **demo script** for a 20-minute discovery-led demo, with a money shot and one tell-show-tell
  story per persona;
- a **POC success plan** with three or four pass/fail criteria, owners, a timeline and a decision
  line;
- **five entries** in a security answer library, each precise about what is and is not supported.

Time: about 90 minutes. Work alone, or in pairs where one person plays the customer.

<WorkshopKit kit="07-technical-selling" :files="['README.md', 'demo-script-template.md', 'poc-success-plan.md', 'security-answer-library.md']" />

Copy the kit into a **private** folder, Notion page or Google Doc before you fill it in. If you
use your own product and a real prospect, never commit their details to a public repository.

## The scenario

Use this discovery summary, or replace it with one from your own product (your Module 6 workshop
output is ideal).

```text
Northwind Health — discovery summary (Keelson)
Company: regional healthcare provider, patient portal (React SPA + Node SSR), 60 frontend engineers
Attendees for demo: Priya (VP Engineering, economic buyer), Marco (platform lead, skeptic),
                    Jen (compliance manager), two frontend developers
Pains (their words):
  1. "Rollbacks take 40 minutes because we have to redeploy." Two incidents last quarter.
  2. "Compliance asks who turned on a feature and we cannot answer."
  3. "We release once a week, on Tuesdays, because everyone is scared."
Constraints: SSO via Azure AD required; no patient data may leave their network; HIPAA scope.
Decision process: Priya decides; security review by Jen; budget approved for this fiscal year.
Timeline: new appointment-booking flow launches in 10 weeks.
Competition: an in-house toggle system built on environment variables.
```

## Step 1: Pick the money shot (10 min)

Open `demo-script-template.md`. Write the top three pains in the customer's words, then choose the
**single outcome** that solves pain number one and can be shown in under three minutes.

Good output: *"Simulated error spike on the new booking flow; Marco's team flips the flag off in
Keelson; error chart returns to baseline in seconds. No redeploy, no page."*

::: details Example answer
Money shot: the kill switch on the booking flow during a simulated incident, with an error-rate
chart beside it. Tell before: "You said rollbacks take 40 minutes and caused two incidents last
quarter." Tell after: "That was about five seconds and nobody was paged. How would that have
changed the March incident?"
:::

## Step 2: Write one story per persona (25 min)

For each person attending, write a tell-show-tell story of about three minutes: what you tell, the
exact clicks you show, what you tell afterwards, and **one check-in question**. Drop any feature that
does not map to a pain or a persona question.

Good output for Jen (compliance): *Tell: "You need to answer who turned on what, and when." Show:
audit log filtered to the booking flag, export to CSV, SSO identity on each entry. Tell: "Every
change is tied to an Azure AD identity and exportable for your auditors. Would this format work for
your audit evidence?"*

::: details Example answer
- **Marco (platform):** local evaluation, network blocked in DevTools, app keeps working on cached
  ruleset and coded defaults. Check-in: "What failure mode worries you most?"
- **Developers:** wrap the booking component in `useFlag('new-booking')`, show the typed hook and the
  test helper. Check-in: "How does that compare to your env-var toggles?"
- **Priya (VP):** rollout plan for the launch: 5% of patients, then 25%, then 100%, with automatic
  kill switch. Check-in: "Would this let you launch on a Thursday?"
:::

## Step 3: Prepare the environment and the questions (10 min)

Fill the environment section: seed data, reset command, fallback recording, pre-flight checklist.
Then list five likely questions with a short answer or a decision to bridge or park.

Good output: *"Q: Is patient data sent to Keelson? A (answer now): No, with the relay proxy all
evaluation context stays in your network; only flag keys and hashed IDs leave."*

## Step 4: Draft the POC success plan (25 min)

Open `poc-success-plan.md`. Write a business goal, three or four pass/fail criteria mapped to the
pains, how each is measured, owners on both sides, an out-of-scope list, a two-week timeline, and
the **decision line**.

::: details Example answer
Business goal: safe launch of the booking flow in 10 weeks.
Decision line: if criteria 1–4 pass by the readout on day 10, Northwind proceeds to Enterprise
contract and security review completion.

| # | Criterion | Measured how | Owner |
| --- | --- | --- | --- |
| 1 | Disable flagged booking feature in staging in under 60 s, no redeploy | Timed drill, recorded | Marco |
| 2 | Every flag change shows Azure AD identity in exported audit log | Export reviewed by Jen | Jen |
| 3 | No patient data leaves the network (relay proxy) | Network capture reviewed by security | Marco + SE |
| 4 | SDK adds under 5 ms p95 to SSR render | Load test, 500 rps | Marco |

Out of scope: mobile apps, migration of existing env-var toggles, custom CI plugin.
:::

## Step 5: Seed the security answer library (15 min)

Open `security-answer-library.md` and write five entries for questions Northwind will ask:
encryption at rest, SSO/MFA, data residency, audit log retention, and subprocessors. For each,
include evidence and **what is not supported**. If you are using your own product and do not know
an answer, write "ROUTE TO: security owner" rather than guessing. That is the right behaviour on a
real deal too.

::: details Example answer
**Q: Do you support SSO and enforce MFA?** Yes, on the Enterprise plan: SAML 2.0 and OIDC SSO with
Azure AD, Okta and others; MFA is enforced by your identity provider. Keelson-native accounts
support TOTP MFA. SSO is not available on the Team plan. Evidence: SOC 2 CC6.1, SSO docs.
:::

## Self-review rubric

| Criterion | Needs work | Good | Excellent |
| --- | --- | --- | --- |
| Discovery link | Features not tied to pains | Each section maps to a pain | Uses the customer's exact words throughout |
| Money shot | Comes after minute 10 | In the first 6 minutes | In the first 4 minutes, with a before/after metric |
| Tell-show-tell | Shows without explaining | Tells before and after | Every story ends with a specific check-in question |
| Environment | No reset or fallback | Reset command and recording | Seed script, reset, recording, pre-flight checklist |
| POC criteria | Vague, cannot fail | Measurable, pass/fail | Measurable, owned, mapped to pains, with decision line |
| Scope control | No out-of-scope list | Out-of-scope list | Out-of-scope list plus change process |
| Security answers | Overclaims or vague | Accurate | Accurate, evidenced, states limits explicitly |

## Stretch goals

- Run the demo for a friend playing Marco, the skeptic. Record it, then watch it with the rubric.
- Write the readout agenda and a one-page readout summary for Priya, assuming three of four
  criteria passed and one is borderline.
- Score an imaginary RFP from Northwind with the go/no-go scorecard from lesson 4.

## What you practiced

- Building a demo from **discovery**, outcome first, with **tell-show-tell** per persona
  ([lesson 1](/modules/07-technical-selling/01-demos)).
- Writing **pass/fail success criteria** and a **decision line** for a timeboxed POC
  ([lesson 2](/modules/07-technical-selling/02-poc-pilots)).
- Answering security questions **accurately**, without overclaiming
  ([lesson 4](/modules/07-technical-selling/04-rfps-security)).

Next: [Module 08: Proposals, Pricing & Negotiation](/modules/08-negotiation/) turns a technical win
into a signed agreement.
