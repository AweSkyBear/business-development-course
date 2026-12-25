# Module 03: Value & Business Models

> Explain, in numbers a CFO and a staff engineer both accept, why your product is worth paying for,
> how it makes money, and whether that money machine actually works.

Module 2 told you *who* buys. This module is about *why they pay* and *what happens to the money
afterwards*. You will learn to turn features into outcomes a buyer can put in a budget request, to
recognise the business model behind a product (and the sales motion it forces), to reason about
pricing without guessing, and to read the handful of unit-economics numbers that every board,
investor and VP of Sales looks at first.

## What you will learn

- Turn a feature into a **benefit** and then a **quantified outcome** using the customer's own
  numbers, and write value propositions that survive an engineer's skepticism.
- Map a persona with the **value proposition canvas**: jobs, pains and gains.
- Compare **business models** (seat, usage, hybrid, services, open core, marketplace, product-led)
  by margin, predictability and the BD motion each one implies.
- Make **pricing and packaging** decisions: value metric, good-better-best tiers, enterprise plans,
  discounts, anchoring and price increases.
- Calculate and interpret **unit economics**: MRR/ARR, gross margin, CAC, LTV, payback, churn and
  net revenue retention.

## Why it matters for engineers

Every product decision you make has a price tag attached, even if nobody shows it to you. The
metering service you build decides which pricing models are possible. The SSO feature you ship
decides what goes into the Enterprise tier. The flaky onboarding flow you never fixed shows up as
churn in a spreadsheet you have never seen. Engineers who can read that spreadsheet make better
technical calls, win arguments about priorities, and are trusted in customer conversations about
price and ROI.

## Lessons

| # | Lesson | In one line |
| --- | --- | --- |
| 1 | [Value propositions that engineers believe](/modules/03-value/01-value-proposition) | From feature to benefit to a quantified outcome the buyer can defend internally. |
| 2 | [Business models: SaaS, usage, services, open core](/modules/03-value/02-business-models) | How products charge, what margins they earn, and how that shapes the sales motion. |
| 3 | [Pricing & packaging](/modules/03-value/03-pricing-packaging) | Value metrics, tiers, discounts and price increases, plus what engineering builds to support them. |
| 4 | [Unit economics: CAC, LTV, payback, NRR](/modules/03-value/04-unit-economics) | The few numbers that decide whether growth makes or burns money, with a live calculator. |
| 🛠️ | [Workshop: model a product's economics](/modules/03-value/workshop) | Value canvas, pricing model and unit economics for a real or example product. |

## Prerequisites

- [Module 02: Markets & Customers](/modules/02-markets/) (you need an ICP and personas to value).
- [The business mental model](/start/mental-model) is recommended.
- A spreadsheet tool (Google Sheets, Excel or LibreOffice) for the workshop.

## The workshop

In [the workshop](/modules/03-value/workshop) you model the economics of one product: a value
proposition canvas for a key persona with at least one quantified outcome, a tiered pricing model
with a chosen value metric and discount guardrails, and a unit-economics worksheet that ends with a
plain-language diagnosis: is this business healthy, and which lever would you pull first?

<WorkshopKit kit="03-value" :files="['value-prop-canvas.md', 'pricing-model.csv', 'unit-economics-worksheet.md']" />
