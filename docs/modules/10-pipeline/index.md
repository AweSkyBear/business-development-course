# Module 10: Pipeline, CRM & Metrics

> Treat revenue like a system: explicit states, measurable conversion rates, clean data, honest
> forecasts and automation for everything a machine can do better than you.

By this point in the course you can find customers, run discovery, prove value and negotiate. This
module is about doing that **repeatedly and predictably**. A pipeline is the list of deals in
flight; a CRM is the database that holds it; metrics tell you whether the system will hit its
target before the quarter is over rather than after. Engineers often find this the most familiar
module in the course: it is state machines, databases, funnels and webhooks, applied to money.

## What you will learn

- Define **pipeline stages** as a state machine with exit criteria, and use **coverage, aging and
  velocity** to spot trouble early.
- Do **funnel math**: work backwards from a revenue target to weekly activity, compute **sales
  velocity**, plan **capacity** and find the lever that matters most.
- Model a **CRM as a relational database**, keep it clean, and handle personal data responsibly.
- Build a **forecast** (commit, best case, pipeline), measure its accuracy, and **automate** alerts,
  enrichment and product signals with webhooks and small scripts.

## Why it matters for engineers

Most CRMs are full of stale deals, duplicate contacts and stages that mean different things to
different people, which makes every number on the dashboard wrong. Engineers know how to fix this
class of problem: define states precisely, validate inputs, normalise data, add monitoring and
automate the repetitive parts. If you are a founder or a solo BD person, the same skills let you run
a real pipeline in a spreadsheet and a few scripts instead of paying for tools you do not need yet.

## Lessons

| # | Lesson | In one line |
| --- | --- | --- |
| 1 | [Pipeline stages & exit criteria](/modules/10-pipeline/01-pipeline-stages) | A pipeline is a state machine: define the states and the guards between them. |
| 2 | [Funnel math & capacity planning](/modules/10-pipeline/02-funnel-math) | From annual target to weekly activity, and which lever to pull first. |
| 3 | [CRM as a database: hygiene & data model](/modules/10-pipeline/03-crm-hygiene) | Accounts, contacts, opportunities and activities, kept clean and private. |
| 4 | [Forecasting & automating the boring parts](/modules/10-pipeline/04-forecasting-automation) | Honest forecasts, deal reviews, and webhooks that tell reps when to act. |
| 🛠️ | [Workshop: build a pipeline dashboard](/modules/10-pipeline/workshop) | Turn a messy 15-deal CSV into a dashboard and a forecast. |

## Prerequisites

- [Module 05: Prospecting & Outreach](/modules/05-outreach/) (where leads come from).
- [Module 06: Discovery Calls & Qualification](/modules/06-qualification/) (qualification criteria
  become your stage exit criteria).
- A spreadsheet tool (Google Sheets, Excel or LibreOffice). Basic TypeScript helps for lesson 4.

## The workshop

In [the workshop](/modules/10-pipeline/workshop) you import a sample pipeline of 15 fictional
Keelson deals, find and fix the data quality problems hidden in it, write stage definitions with
exit criteria, and build a dashboard with the eight metrics that matter: open and weighted
pipeline, coverage, win rate, average deal size, cycle length, sales velocity and stale deals. You
finish with a forecast and a one-paragraph pipeline summary you could send to a founder.

<WorkshopKit kit="10-pipeline" :files="['README.md', 'pipeline.csv', 'dashboard-spec.md', 'stage-definitions.md']" />
