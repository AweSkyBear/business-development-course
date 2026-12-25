# Workshop: an ICP and market map

> Derive an ideal customer profile from data, score real target accounts, size the market
> bottom-up, and map the alternatives you compete with, in one sitting.

**Goal:** a one-page ICP and anti-ICP, ten scored accounts, a bottom-up TAM/SAM/SOM, and a
competitive matrix with a positioning statement.
**Time:** about 75 minutes.
**You need:** the kit below, a spreadsheet tool, and either your own company's customer list
(exported privately) or the Keelson sample data in `icp-worksheet.md`.

<WorkshopKit kit="02-markets" :files="['README.md', 'icp-worksheet.md', 'account-scoring.csv', 'competitive-matrix.md']" />

## Step 1: Find your best customers (15 minutes)

Open `icp-worksheet.md`, section 1. List 8 to 20 customers with firmographics, stack and outcomes
(ARR, tenure, expansion, support load, churned or not). Use your company's data, or the Keelson
sample table provided. Define "best" by **outcomes**, then mark the top and bottom 20%.

**Good output looks like:** "Best = retained 12+ months, expanded 20%+, under 3 tickets a month.
Top group: Contoso Retail, Acme Logistics, Wingtip Shop, Proseware. Bottom group: Litware Studio,
Tailspin Games."

## Step 2: Write the ICP and anti-ICP (10 minutes)

In section 2, write 4 to 6 **observable** criteria shared by the top group and rare in the bottom
group: size, industry, stack, behaviour, trigger, region. Then write the anti-ICP.

::: details Example answer (Keelson)
**ICP:** B2B SaaS or e-commerce; 15 to 150 frontend engineers; React, Next.js or Vue in production;
deploys several times a week; recent release incident, re-platform or frontend hiring; North America
or Europe.

**Anti-ICP:** agencies building short-lived sites; fewer than 5 frontend engineers (self-serve
only); monthly or slower deploys; on-premise required.
:::

## Step 3: Score ten accounts (15 minutes)

Open `account-scoring.csv` in a spreadsheet. Replace the `EXAMPLE` rows with ten real or realistic
target companies. Research each one from public sources only: careers page, engineering blog,
GitHub org, a site-technology lookup. Score each criterion 0, 1 or 2, then compute the weighted
total (formula in the kit README). Sort descending.

**Good output:** a sorted list where the top three have a clear trigger noted in the `evidence`
column, for example "12 open frontend roles, Next.js, blog post on deploy pain (Oct)".

## Step 4: Size the market bottom-up (15 minutes)

In section 4 of `icp-worksheet.md`, fill the sizing table: accounts × seats × blended price for TAM
and SAM, then a capacity-based SOM for year 3. Write the source for every input, and run at least
three sanity checks.

::: details Example answer
TAM: 60,000 companies × 25 FE × $360 = $540M. SAM: 12,000 ICP companies × 40 FE × $360 = $172.8M.
SOM (year 3): ~775 customers × ~$11,000 = ~$8.5M ARR, about 5% of SAM. Sanity checks: implied share
5% (fine); can name 50 SAM companies (yes, from the scoring list); halving seats per account still
gives SAM above $85M.
:::

## Step 5: Map the alternatives and position (20 minutes)

Open `competitive-matrix.md`. List the alternatives: status quo, build in-house, at least one
direct and one indirect competitor. Choose 5 to 7 criteria **your ICP cares about**, and score
honestly, including the rows where you lose. Then write a positioning statement using the template,
naming the alternative your ICP most often picks instead of you. Finish with a mini battlecard for
that alternative.

::: details Example answer (positioning)
For product engineering teams of 15 to 150 frontend developers shipping several times a week,
unlike home-grown flag systems that need redeploys and lack an audit trail, Keelson is a release
platform built for frontend teams that lets any engineer roll out, target and kill a change in
seconds, with a 4 KB SDK and an audit log your compliance team can export.
:::

## Self-review rubric

| Criterion | Needs work | Good | Excellent |
| --- | --- | --- | --- |
| Best-customer analysis | "Best" = biggest logos | Best defined by outcomes | Outcomes plus cost to serve, with top and bottom groups compared |
| ICP | Vague or a persona | 4 to 6 observable criteria | Observable criteria plus triggers, with an anti-ICP |
| Account scoring | Unsorted list | Weighted scores, sorted | Scores with evidence and a trigger for each top account |
| Sizing | One top-down number | Bottom-up TAM and SAM with sources | Plus capacity-based SOM, sanity checks and sensitivity |
| Competitive matrix | Feature list where you win everything | Customer criteria, honest scores | Includes status quo and build in-house, shows where you lose |
| Positioning | Adjectives ("fast, simple") | Uses the template | Names the real alternative, a unique attribute and a provable value |

## Stretch goals

- Validate your ICP: check how many of your last ten closed-won deals would have scored 14 or more.
- Compare two segments (for example web teams in e-commerce vs regulated banks) with the unit
  economics calculator in [Lesson 1](/modules/02-markets/01-segmentation-icp).
- Show your competitive matrix to an engineer who has used a competitor, and fix every cell they
  dispute.

## What you practiced

- Deriving an **ICP and anti-ICP from evidence**, not intuition.
- **Scoring accounts** with a simple, transparent model and public technographic signals.
- **Bottom-up market sizing** with visible assumptions and sanity checks.
- Mapping **real alternatives**, including the status quo and build in-house, and writing a
  **positioning statement** and **battlecard**.

Next: [Module 03: Value & Business Models](/modules/03-value/), where you turn this market picture
into a value proposition, a pricing model and unit economics.
