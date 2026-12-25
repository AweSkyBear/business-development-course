# Module 07: Technical Selling

> Demos, proofs of concept, solution designs and security reviews: the part of the deal where
> the engineer in the room decides the outcome.

Somewhere between "this sounds interesting" and "send us the contract", every technical buyer asks
the same question: *will this actually work for us?* Answering it is technical selling. It is the
part of business development where your engineering skills are not a side benefit but the main
event. A sales rep can book the meeting; only someone who understands the system can show the right
thing, prove it in the customer's environment, design how it fits, and answer the security team
honestly.

## What you will learn

- Run a **discovery-led demo** that opens with the outcome, follows the customer's story, and
  survives a flaky network.
- Decide **whether to do a proof of concept at all**, and when you do, scope it, timebox it and
  agree **written success criteria** before anyone writes code.
- Turn a messy list of requirements into a **solution design** and a short technical proposal,
  including how to say "no" to a feature request without losing the deal.
- Navigate **RFPs, security questionnaires and procurement**: SOC 2, ISO 27001, GDPR, DPAs and the
  vendor onboarding steps that quietly add weeks to a deal.

## Why it matters for engineers

You have given sprint demos, written design docs and filled in a security review for a vendor your
own team wanted to use. Technical selling is the same work from the other side of the table. The
difference is that a bad sprint demo costs you some embarrassment, while a bad customer demo, an
unbounded POC or an overclaimed security answer can cost a deal, months of free work, or a
contractual liability. Engineers who do this well become the most trusted people in any revenue
team.

## Lessons

| # | Lesson | In one line |
| --- | --- | --- |
| 1 | [Demos that sell, not tour](/modules/07-technical-selling/01-demos) | Tell-show-tell, outcome first, and a demo environment that never fails live. |
| 2 | [Proofs of concept & pilots with success criteria](/modules/07-technical-selling/02-poc-pilots) | When to prove, how to scope it, and how to avoid becoming free consulting. |
| 3 | [Solution design & technical proposals](/modules/07-technical-selling/03-solution-design) | From a requirements list to an architecture, an estimate and a proposal document. |
| 4 | [RFPs, security questionnaires & procurement](/modules/07-technical-selling/04-rfps-security) | Go/no-go on RFPs, an answer library, and honest security answers. |
| 🛠️ | [Workshop: a discovery-led demo and POC plan](/modules/07-technical-selling/workshop) | Write a 20-minute demo script, a POC success plan and a security answer library. |

## Prerequisites

- [Module 06: Discovery Calls & Qualification](/modules/06-qualification/), especially
  [Mutual action plans & next steps](/modules/06-qualification/04-next-steps). A demo or POC
  without discovery is a guess.
- Helpful: [Personas & the buying committee](/modules/02-markets/02-personas-buying-committee),
  because every demo story is written for a persona.

## The workshop

In [the workshop](/modules/07-technical-selling/workshop) you take a real discovery summary
(Northwind Health evaluating Keelson, or your own product) and produce three artifacts you can reuse
on real deals: a **20-minute demo script** built on tell-show-tell, a **POC success plan** with
measurable criteria and a two-week timeline, and the first entries of a **security answer library**.

<WorkshopKit kit="07-technical-selling" :files="['README.md', 'demo-script-template.md', 'poc-success-plan.md', 'security-answer-library.md']" />
