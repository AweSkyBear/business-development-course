# Workshop: role-play and score a discovery call

> Run a 30-minute discovery call with a fictional prospect, uncover the hidden facts with good
> questions, write the recap email, and score the deal and the call honestly.

## Goal

By the end of this workshop you will have:

- **prepared** and **run** a 30-minute first meeting with an upfront contract and a dated next step;
- turned at least one technical symptom into a **quantified business impact**;
- written a **recap email** that a VP who was not on the call could understand;
- filled in a **MEDDICC scorecard** with evidence for every score;
- **scored the call** with a rubric, from both sides of the table.

Time: about 75 minutes (pairs), or about 60 minutes solo.

<WorkshopKit kit="06-qualification" :files="['README.md', 'role-play-brief.md', 'discovery-call-scorecard.md', 'meddicc-template.md']" />

## The scenario

You are an engineer at **Keelson**, a hosted feature-flag and release platform for frontend teams
(Team plan around $20 per seat per month; Enterprise adds SSO, audit logs and data residency).

Your prospect is **Northwind Health**, a fictional company that builds a patient-scheduling web app
used by about 300 clinics. A frontend engineering manager, **Sam Okafor**, replied to your cold
email and accepted a 30-minute call.

`role-play-brief.md` has two parts:

- **Part A: seller brief**, public information anyone could find (for the seller).
- **Part B: prospect brief**, confidential facts and rules for how to reveal them (for the person
  playing Sam). **Sellers: do not read Part B until after the call.**

## How to run it

**In pairs (recommended):** one person is the seller, the other plays Sam. Run the call, debrief,
then swap roles (the second seller should use a different opening and questions).

**Solo:** read Part A only, write your prep and your full question plan, then read Part B and
"play" the call in writing: for each of your questions, write the answer Sam would give according
to the reveal rules. Be strict: if your question does not meet the rule, Sam does not reveal the
fact.

## Step 1: prepare (10 min)

Seller only. Using Part A and [Lesson 1](/modules/06-qualification/01-first-meeting), write:

- your **upfront contract** script (time, purpose, agenda, outcome);
- **three hypotheses** about Northwind's pain;
- **six to eight questions**, ordered situation → problem → implication → need-payoff
  ([Lesson 2](/modules/06-qualification/02-questioning));
- the **next step** you hope for, and your **walk-away condition**.

::: details Example answer: prep
- **Upfront contract**: "We have 30 minutes. I would like to understand how releases work for the
  scheduling app and whether anything we do is relevant. You talk, I ask questions, maybe I show
  one thing at the end, and we decide together on a next step, or not. Anything you want to cover?"
- **Hypotheses**: (1) releases are batched because rollback is slow; (2) clinics are sensitive to
  downtime during opening hours, so releases happen at night; (3) compliance (audit trails of who
  changed what) is a requirement.
- **Questions**: Walk me through a release. What was the last release that went wrong? What
  happened to clinics? Who noticed? What did it cost? What have you tried? What happens if nothing
  changes? If you could turn off a change instantly, what would that change? Who else would be
  involved in choosing a tool?
- **Next step hoped for**: technical session with their platform lead, plus a summary for the VP.
- **Walk away if**: they require on-premise hosting.
:::

## Step 2: run the call (30 min)

Set a timer for 30 minutes. The person playing Sam follows the reveal rules strictly: friendly but
busy, and only reveals hidden facts when the right kind of question is asked. Observers (if you have
a third person) fill in `discovery-call-scorecard.md` live.

Seller checklist during the call:

- upfront contract in the first 3 minutes;
- one question at a time, silence after each;
- at least two follow-ups ("tell me more", "what happened next");
- a summary around minute 20, checked with Sam;
- a specific, dated next step booked before minute 30.

## Step 3: write the recap email (10 min)

Seller only. Use the template from [Lesson 4](/modules/06-qualification/04-next-steps). Write it so
that Sam's VP, who was not on the call, would understand the situation, the cost and the next steps.

::: details Example answer: recap email
```text
Subject: Recap: Keelson x Northwind Health, 18 Dec

Hi Sam,

Thanks for the time today. A short recap (please correct anything I got wrong):

Where you are today
- Monthly releases at night, because a rollback is a full redeploy (~50 min)
- Flags live in environment variables, changing one needs a deploy

What it costs (your estimates)
- 3 incidents this year that hit clinics during opening hours; the worst
  triggered SLA credits of about $60k
- Engineers spend ~2 nights a month on release duty
- The new self check-in feature is waiting for a safe way to roll out to a few
  clinics first

What success looks like
- Gradual rollouts clinic by clinic, rollback in seconds, audit trail for
  compliance

Next steps
- Me: send the security pack and a short note on audit logs (today)
- You: share this with Lena (VP Eng) and check whether she can join a 20-min
  call the week of Jan 5
- Both: technical session with Raj (platform), Tue Jan 6, 15:00 (invite sent)

Alex
```
:::

## Step 4: score the deal with MEDDICC (10 min)

Seller fills in `meddicc-template.md`. Score each letter 0, 1 or 2 **only on evidence from the
call**, and write the gap and the next action for every letter scored below 2
([Lesson 3](/modules/06-qualification/03-qualification-frameworks)).

::: details Example answer: typical scores after a good first call
| Letter | Score | Evidence / gap |
| --- | --- | --- |
| Metrics | 1 | SLA credits ($60k) and engineer nights known; no target metric agreed yet |
| Economic buyer | 1 | Lena (VP Eng) named by Sam; not met |
| Decision criteria | 1 | Audit trail, EU/US data residency mentioned; not confirmed as the full list |
| Decision process | 0 | Unknown beyond "security will need to review" |
| Identify pain | 2 | Incidents during clinic hours, SLA credits, feature waiting, all with examples |
| Champion | 1 | Sam is engaged; has not yet acted (for example, set up a meeting with Lena) |
| Competition | 1 | An internal proposal to build a flag service; seriousness unclear |

Total 7 of 14: promising, with clear gaps. Next action: get to Lena through Sam and map the decision
process before any POC.
:::

## Step 5: debrief and score the call (10 min)

Both people fill in `discovery-call-scorecard.md`. The person playing Sam reveals Part B and goes
through the list of hidden facts: which ones did the seller uncover, and which questions unlocked
them? Then swap roles and repeat Steps 1–5.

## Self-review rubric

Score 1 (weak) to 3 (strong). This is the same rubric as in the scorecard.

| Criterion | 1 | 2 | 3 |
| --- | --- | --- | --- |
| **Upfront contract** | None | Partial (time or agenda only) | Time, purpose, agenda and outcome, with "no" allowed |
| **Listening ratio** | Seller talked most of the call | Roughly even | Prospect talked most; seller summarised accurately |
| **Question depth** | Situation questions only | Some problem questions | Implication and need-payoff questions, good follow-ups |
| **Impact quantified** | No numbers | Numbers, but the seller's assumptions | Prospect's own numbers, with a formula |
| **Hidden facts uncovered** | 0–1 | 2–3 | 4 or more |
| **Next step** | "Send info" | Vague next step | Specific, dated, owned, booked on the call |
| **Recap email** | Missing or a pitch | Partial | Situation, cost, success, requirements, dated next steps |
| **MEDDICC honesty** | Scores without evidence | Mixed | Every score backed by evidence; gaps have actions |

A total of 19 or more is a strong call. Under 14: rerun the call with a different partner after
rereading Lessons 1 and 2.

## Stretch goals

- Run the call a second time with the prospect playing **skeptical and rushed** (15 minutes only).
  What do you cut?
- Draft a **mutual action plan** for Northwind from today to signature, including a security review
  for a healthcare company and procurement.
- Record your call (with your partner's consent), and count how many minutes each of you talked.
- Write the **honest disqualification email** you would send if Sam had revealed that only
  on-premise hosting is acceptable.

## What you practised

- Preparing with **hypotheses and a question plan**, and framing the call with an **upfront contract**.
- **SPIN questioning** and follow-ups that turn symptoms into quantified impact.
- Writing a **recap email** designed to be forwarded to the economic buyer.
- **Scoring a deal with MEDDICC** on evidence, and turning gaps into next actions.

Next: [Module 07](/modules/07-technical-selling/) turns a qualified deal into a discovery-led demo
and a proof of concept with success criteria.
