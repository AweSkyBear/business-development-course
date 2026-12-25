# SPEC — Module 10: Pipeline, CRM & Metrics

Parent: [../../../SPEC.md](../../../SPEC.md) · Authoring rules: [../../SPEC.md](../../SPEC.md) ·
Workshop kit: [`workshops/10-pipeline`](../../../workshops/SPEC.md)

## Objectives

After this module the learner can:

- Define pipeline stages as a state machine with explicit, verifiable exit criteria; compute
  stage probability, pipeline coverage, aging and velocity; clean stuck deals.
- Do funnel math: conversion rates, reverse-funnel planning from a target, the sales velocity
  formula, capacity planning and sensitivity analysis to find the lever that matters most.
- Model a CRM as a relational database (accounts, contacts, opportunities, activities), define
  required fields and naming conventions, deduplicate, and handle personal data responsibly.
- Build a forecast (commit, best case, pipeline; weighted pipeline), measure forecast accuracy,
  run a deal review, and automate the boring parts (webhooks, enrichment, PQL alerts, CRM APIs).
- Build a pipeline dashboard with the key metrics from a CSV in a spreadsheet.

## Lessons

| File | Must cover | Walkthrough(s) |
| --- | --- | --- |
| `index.md` | Overview page | — |
| `01-pipeline-stages.md` | Stages as a state machine with exit criteria (bridge: state machines, CI gates); a typical stage table for Keelson (Lead → Qualified → Discovery → Solution/POC → Proposal → Negotiation → Closed won/lost); stage probability; pipeline coverage (rule of thumb 3x, hedged); aging and velocity per stage; stuck-deal cleanup policy; allowed transitions incl. regression | A deal transitioning through states, and one regressing |
| `02-funnel-math.md` | Conversion rates; reverse funnel from annual target; sales velocity formula with a worked example; capacity planning (quota per rep, ramp, attainment); sensitivity analysis (which lever); **`<FunnelMath />` calculator** | From annual target to weekly activities |
| `03-crm-hygiene.md` | CRM as relational DB: entities, keys, relationships (ER as table/text); required fields per stage; data quality, dedup, naming conventions; tool options (HubSpot free tier, Pipedrive, Attio, spreadsheet/Notion: hedged on pricing); privacy (GDPR basics, minimisation, retention, no secrets in notes) | One email becomes CRM records |
| `04-forecasting-automation.md` | Forecast categories (commit, best case, pipeline, omitted); weighted pipeline; forecast accuracy; deal reviews (questions); automation: webhooks, enrichment, product-signal alerts (PQL to Slack), CRM APIs, scripts, AI note-taking with privacy and consent caveat; dashboard with 8 key metrics; a short TypeScript webhook handler that posts a PQL alert | Product signal → automated alert → rep action |
| `workshop.md` | Guided workshop (see below) | — |

## Workshop — `workshops/10-pipeline`: "Build a pipeline dashboard"

The learner imports a sample pipeline and builds a dashboard in Google Sheets or Excel:

- `pipeline.csv` — ~15 fictional deals (Keelson) with stage, amount, created date, close date,
  probability, owner, source, last activity.
- `dashboard-spec.md` — the metrics with exact spreadsheet formulas: open pipeline, weighted
  pipeline, coverage, win rate, average deal size, average cycle length, sales velocity, stale
  deals, pipeline by stage and source; plus a forecast table.
- `stage-definitions.md` — a worksheet to write the learner's own stages and exit criteria.

Steps: import → clean (spot the data quality issues planted in the CSV) → stage definitions →
build metrics → forecast → deal review of stale deals → write a one-paragraph pipeline summary.

## Videos

Optional. Only include if `node scripts/verify-videos.mjs <ID>` passes. None required.
