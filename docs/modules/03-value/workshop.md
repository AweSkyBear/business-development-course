# Workshop: model a product's economics

> Build a value proposition canvas, a pricing model and a unit-economics worksheet for one product,
> and finish with a plain-language diagnosis of whether its growth makes or burns money.

## Goal

By the end of this workshop you will have three artefacts for one product of your choice:

1. A **value proposition canvas** for one persona, with at least one **quantified outcome**.
2. A **pricing model**: tiers, value metric, list prices and discount guardrails.
3. A **unit-economics worksheet**: ARPA, gross margin, churn and CAC turned into LTV, LTV:CAC,
   payback and NRR, ending in a diagnosis and the one lever you would pull first.

Pick a product you know well: your employer's, a side project, an open-source tool you use, or
Keelson if you have nothing else. Real products are better because you will have to find real
numbers, which is the hard and valuable part. Where you must estimate, label it.

Time: about 75 minutes, plus exercises.

<WorkshopKit kit="03-value" :files="['value-prop-canvas.md', 'pricing-model.csv', 'unit-economics-worksheet.md']" />

::: warning Keep it private
If you use your employer's real numbers (prices, churn, CAC), copy the kit into a **private**
location, not a public fork. Those numbers are usually confidential.
:::

## Step 1: choose one persona and one job (10 min)

Open `value-prop-canvas.md`. Write down the product in one sentence and pick **one** persona from
the buying committee you mapped in Module 2. Not "developers": a specific role with a specific job.

**Good output:** *"Keelson, for the frontend engineering manager at a 30–100 engineer company who
needs to ship weekly without breaking checkout."*

## Step 2: fill the customer side first (15 min)

List 3–5 **jobs**, **pains** and **gains** for that persona. Write them in the persona's words, not
yours. Only then fill in the value map (products, pain relievers, gain creators) and draw a line
from each reliever to the pain it addresses. Anything with no line is not part of this value
proposition.

**Good output:** "Pain: rolling back needs a full redeploy, about 50 minutes" → "Pain reliever: kill
switch turns a feature off in under two seconds."

## Step 3: quantify one outcome (15 min)

Choose the most important pain and quantify it with the three-bucket formulas from
[Lesson 1](/modules/03-value/01-value-proposition): time saved, risk reduced or revenue gained.
Record every input and **where it came from** (customer said, public data, your estimate). Apply a
haircut and present a range.

**Good output:**

| Input | Value | Source |
| --- | --- | --- |
| Release incidents / month | 3 | Eng manager, discovery call |
| Minutes saved per incident | 48 | Their redeploy time minus kill switch time |
| Revenue per hour at risk | $9,000 | $30k/hour × 30% failure rate, their numbers |
| Monthly value, gross | $21,600 | |
| After 50% haircut | $10,800 | Conservative |

## Step 4: build the pricing model (15 min)

Open `pricing-model.csv` in a spreadsheet. Fill in 2–4 tiers: who each is for, value metric, list
price, included limits, the features that act as **fences**, and the support level. Then write your
discount guardrails at the bottom of the sheet (who may approve how much, and what each discount
must buy).

**Good output:** a Team tier priced per seat with an MAU limit, an Enterprise tier with SSO and
audit logs as fences, and a rule like "up to 20% for annual prepay at rep level; above 30% needs
finance".

## Step 5: run the unit economics (15 min)

Open `unit-economics-worksheet.md`. For at least **two segments** (for example self-serve and
sales-led), fill in ARPA, gross margin, monthly churn and CAC, then compute monthly gross profit,
lifetime (capped at 60 months), LTV, LTV:CAC and payback. Check your numbers with the calculator in
[Lesson 4](/modules/03-value/04-unit-economics). Finish with the diagnosis paragraph.

**Good output:** *"Self-serve is healthy (payback 6 months, LTV:CAC 7:1). Sales-led to small teams
is not (payback 40 months). The cheapest lever is to route accounts under 20 seats to self-serve and
reserve sales for 50+ seat deals."*

## Exercises

### 1. Rewrite three vague value propositions

Rewrite each so it is specific, verifiable and free of superlatives:

1. "The most powerful observability platform for modern teams."
2. "Seamless, enterprise-grade authentication."
3. "AI-powered insights that supercharge your workflow."

::: details Example answer
1. "Traces every request across your services and shows the slow span in one click; most teams
   find their first latency regression in the first week."
2. "Add login with SAML SSO and SCIM to your app with one SDK; passes the typical enterprise security
   questionnaire with documented controls."
3. "Summarises each pull request into a three-line change description, so reviewers start with
   context instead of a raw diff."

Each names what it does and gives the buyer something to check in a trial. If you cannot make a
claim verifiable, delete it.
:::

### 2. Choose and defend a value metric

For a hosted log-search product, choose between per seat, per GB ingested, per GB stored and per
query. Score each on the four criteria (tracks value, predictable, grows, hard to game) and pick one
primary metric and one secondary limit.

::: details Example answer
Per GB ingested tracks value well (more systems logged, more value) and grows with the customer,
but is hard to predict during incidents when log volume spikes. Per seat is predictable but weakly
tied to value: one SRE can search terabytes. Per query punishes the behaviour you want. A sensible
choice: **GB ingested as the primary metric with committed-volume tiers**, **retention period as a
tier fence**, plus spike protection (no overage for short incident bursts) and usage alerts at 80%.
:::

### 3. Sensitivity check

With the calculator, find the monthly churn at which your healthiest segment drops below 3:1
LTV:CAC, and the CAC at which payback exceeds 18 months. Which is closer to today's number?

::: details Example answer
For Keelson Team (ARPA $500, 80% margin, CAC $4,000): LTV:CAC falls under 3:1 at about 3.3% monthly
churn, more than double today's 1.5%. Payback exceeds 18 months at a CAC of about $7,200, only 80%
above today. CAC is the more fragile lever, so watch the cost of new channels before worrying about
churn.
:::

## Self-review rubric

| Criterion | Needs work | Good | Excellent |
| --- | --- | --- | --- |
| Persona | "Developers" or "users" | One role with one job | Role, company size and situation, in their own words |
| Fit | Features listed without pains | Each reliever maps to a pain | Unmapped features consciously dropped |
| Quantified outcome | No numbers or invented numbers | Numbers with formula | Sources per input, haircut and range |
| Pricing | One price, no metric | Tiers and a value metric | Fences match personas; guardrails tie discounts to trades |
| Unit economics | Revenue-based LTV, one blended segment | Gross-profit LTV, ratios computed | Two or more segments, capped LTV, sensitivity check |
| Diagnosis | None | States healthy or not | Names the single cheapest lever and why |

## Stretch goals

- Add an **MRR movements** table for an imagined quarter and compute NRR and GRR.
- Model a **price increase**: 10% for new customers, grandfathering existing ones for 12 months.
  What happens to ARR after one and two years?
- Compare **seat vs usage** revenue for one customer over 12 months, as in the
  [Lesson 2 walkthrough](/modules/03-value/02-business-models).

## What you practiced

- Moving from features to **quantified outcomes** using sourced inputs, a haircut and a range.
- Designing **tiers and a value metric** with fences that match personas.
- Treating **discounts as trades** with explicit guardrails.
- Computing **LTV, LTV:CAC, payback and retention** per segment, and turning them into a decision.

Next: [Module 04: Customer Discovery](/modules/04-discovery/), where you get the real jobs, pains
and numbers from interviews instead of assumptions.
