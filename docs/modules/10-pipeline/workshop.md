# Workshop: build a pipeline dashboard

> Turn a messy 15-deal CSV into clean data, written stage definitions, a dashboard with the eight
> metrics that matter, an honest forecast and a summary you could send to a founder.

## Goal

By the end of this workshop you will have:

- **stage definitions** with exit criteria, transitions and a stale-deal policy;
- a **cleaned pipeline** with every planted data quality problem found and fixed;
- a spreadsheet **dashboard**: open and weighted pipeline, coverage, win rate, average deal size,
  sales cycle, sales velocity and stale deals, plus breakdowns by stage and source;
- a **forecast** (commit and best case) and a one-paragraph **pipeline summary**.

Time: about 90 minutes. You need Google Sheets, Excel or LibreOffice. The sample data is a
fictional Keelson pipeline as of **10 March 2027**, for the quarter **Q1 2027**, with a quarterly
target of **$150,000** in new ARR.

<WorkshopKit kit="10-pipeline" :files="['README.md', 'pipeline.csv', 'dashboard-spec.md', 'stage-definitions.md']" />

::: warning Keep real data private
The sample is fictional. If you repeat the exercise with your own company's pipeline, do it in a
private spreadsheet: deal data contains customer names, revenue and sometimes personal data.
:::

## Step 1: write your stage definitions (15 min)

Open `stage-definitions.md` and fill in sections 1–4 *before* looking at the data. Use the model
from [lesson 1](/modules/10-pipeline/01-pipeline-stages) as a starting point, but write the exit
criteria in your own words, as buyer actions with evidence.

**Good exit criterion:** *"Discovery exit: economic buyer named and met; impact quantified in
their numbers; decision date confirmed by the buyer."*

**Weak exit criterion:** *"Discovery exit: good call, customer is interested."*

## Step 2: import and inspect (10 min)

Import `pipeline.csv` as a sheet named `pipeline` (see the kit README). Check that dates are real
dates and amounts are numbers: sort by `close_date` and by `amount_usd_annual` and see whether the
order makes sense. Then read every row once, as you would read a diff before approving it.

## Step 3: find and fix the data quality problems (15 min)

At least five problems are planted in the data. Find them, write them in section 6 of
`stage-definitions.md`, and fix them in the sheet (keep a copy of the raw import for comparison).
Hints: duplicates, units, dates, missing required fields, and a stage that does not match its
probability.

::: details Example answer
| Deal | Issue | Fix |
| --- | --- | --- |
| EXAMPLE-09 | Account `Contoso Retail Inc.` duplicates `Contoso Retail` | Merge into one account (match on domain); keep the expansion opportunity, rename it `Contoso Retail - Team - Expansion - 2027Q2` |
| EXAMPLE-09 | No source, no next step, last activity 3 Feb (35 days) | Owner adds source and a dated next step, or closes it as no decision |
| EXAMPLE-10 | Proseware amount 2,400 is a **monthly** value (120 seats at $20 per month), not annual | Confirm with the owner; annualise to 28,800 |
| EXAMPLE-11 | Blue Yonder close date 28 Feb is in the past; no activity since 25 Jan (44 days); still at 80% | Category omitted; owner updates the close date with a reason or closes it this week |
| EXAMPLE-14 | Coho Winery in Solution / POC but probability 60 | Set to the Solution / POC probability, 40 |
| EXAMPLE-04 | Not an error, but a risk: $96,000 in Discovery with a close date this quarter | Challenge the close date in the deal review |
:::

## Step 4: build the dashboard (25 min)

Create a sheet named `dashboard`, enter the settings in cells B1–B4 (period start, period end,
as-of date, target) and build the eight metrics with the formulas in `dashboard-spec.md`. For
example, open pipeline closing this period:

```text
=SUMIFS(pipeline!F2:F16, pipeline!E2:E16, "<>Closed won", pipeline!E2:E16, "<>Closed lost",
        pipeline!I2:I16, ">="&B1, pipeline!I2:I16, "<="&B2)
```

Build them twice if you have time: once on the raw import and once on the cleaned data. The
difference is the cost of bad hygiene, in dollars.

::: details Example answer (cleaned data)
| # | Metric | Value | Note |
| --- | --- | --- | --- |
| 1 | Open pipeline closing in Q1 | $223,200 | Raw data said $256,800 |
| 2 | Weighted pipeline (Q1) | $102,240 | Raw data said $134,400 |
| 3 | Coverage | 3.1x | Won so far $78,000, remaining target $72,000 |
| 4 | Win rate | 60% by count (3 of 5), 63% by value | Tiny sample: treat as a rough signal |
| 5 | Average deal size (won) | $26,000 | |
| 6 | Median sales cycle (won) | 113 days | 66, 113 and 122 days |
| 7 | Sales velocity | about $1,380 per day | 10 open × 0.60 × 26,000 ÷ 113 |
| 8 | Stale deals (21+ days) | 2 deals, $72,000 | EXAMPLE-09 and EXAMPLE-11 |

By source (all open deals): outbound and inbound lead by value because of two large deals;
partner and PQL deals are smaller but closer to closing. With 15 deals, do not draw strong
conclusions from source breakdowns.
:::

## Step 5: forecast (10 min)

Fill in the forecast table in `dashboard-spec.md`. Put each open deal closing this quarter into
commit, best case, pipeline or omitted, and write the buyer evidence next to it. Compare the
result with the weighted pipeline, as in [lesson 4](/modules/10-pipeline/04-forecasting-automation).

::: details Example answer
| Deal | Category | Evidence |
| --- | --- | --- |
| Acme Logistics, $48,000 | Commit | Negotiation; legal redlines call booked; buyer confirmed end-of-March signature |
| Contoso Retail, $36,000 | Best case | Proposal review with the VP on 14 March; no procurement started yet |
| Proseware, $28,800 | Best case | Proposal stage, waiting on budget sign-off, no date |
| Northwind Health, $14,400 | Pipeline | POC readout 17 March; Team plan could close fast, but not confirmed |
| Fabrikam Bank, $96,000 | Pipeline | Discovery; security questionnaire not done; a bank will not sign in 3 weeks |
| Blue Yonder, $60,000 | Omitted | Silent for 44 days; close date already missed |

Closed won $78,000 → **commit $126,000** → **commit + best case $190,800**. Weighted view: $78,000
+ $102,240 = $180,240. Gap to target at commit: **$24,000**. The weighted number looks close to
best case only because Fabrikam contributes $19,200 of weight to a deal that will not close this
quarter.
:::

## Step 6: deal review and summary (15 min)

Pick the two deals that matter most for the quarter and write the six deal-review questions from
lesson 4 with your best answers. Then write the pipeline summary paragraph at the bottom of
`dashboard-spec.md`.

::: details Example answer
*Q1 is at $78,000 of $150,000 won. Commit is $126,000 (Acme in legal), best case $190,800 if
Contoso and Proseware sign. Biggest risks: Contoso has not started procurement, and Fabrikam is
forecast in Q1 by its close date but is in Discovery, so we moved it to pipeline. We fixed five
data issues, including a monthly amount and a duplicate Contoso account, which reduced open
pipeline by $33,600. The single most useful action: get Contoso procurement started this week by
sending our security pack and order form ahead of the 14 March VP review.*
:::

## Self-review rubric

| Criterion | 1 — needs work | 3 — solid | 5 — excellent |
| --- | --- | --- | --- |
| Stage definitions | Seller activities | Buyer actions per stage | Buyer actions with evidence, transitions and stale policy |
| Data cleaning | Found 1–2 issues | Found most issues | Found all, fixed them, and quantified the impact on the numbers |
| Metrics | Some formulas wrong | All eight correct | Correct, labelled, with sample-size caveats and raw vs clean comparison |
| Forecast | One number | Commit and best case | Categories with buyer evidence, compared with weighted pipeline |
| Summary | Restates numbers | Numbers plus risks | Numbers, risks, data fixes and one concrete action |

## Stretch goals

- Add a **stage history** sheet and compute stage-to-stage conversion and median days per stage.
- Plug your numbers into the calculator in [lesson 2](/modules/10-pipeline/02-funnel-math) and
  work out how many new opportunities per week next quarter needs.
- Write a small script (any language) that reads `pipeline.csv` and prints the stale-deal list
  every morning, or posts it to a chat webhook.
- Import the CSV into a free CRM tier and compare its built-in reports with your spreadsheet.

## What you practiced

- Defining stages as a **state machine with evidence-based guards**.
- Treating the pipeline as a **database**: finding duplicates, wrong units, past dates and missing
  required fields.
- Computing the **eight key metrics** and seeing how much bad data distorts them.
- Building an honest **forecast** and writing a summary a founder can act on.
