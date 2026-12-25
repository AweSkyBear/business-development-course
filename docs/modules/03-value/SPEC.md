# SPEC — Module 03: Value & Business Models

Parent: [../../../SPEC.md](../../../SPEC.md) · Authoring rules: [../../SPEC.md](../../SPEC.md) ·
Workshop kit: [`workshops/03-value`](../../../workshops/SPEC.md)

## Objectives

After this module the learner can:

- Turn a feature into a **benefit** and a **quantified outcome** (time saved, risk reduced, revenue
  gained) using the customer's own numbers, and write value propositions engineers believe.
- Fill in a **value proposition canvas** (jobs, pains, gains) for a persona and tailor messaging per
  persona.
- Compare the main **business models** (subscription, seat, usage, hybrid, transactional, services,
  open core, marketplace, freemium / product-led) by margin, predictability and the BD motion each
  implies.
- Reason about **pricing and packaging**: value-based vs cost-plus vs competitor pricing, value
  metric, good-better-best tiers, enterprise plans, discounts, anchoring and price increases.
- Calculate and interpret **unit economics**: MRR/ARR, gross margin, CAC, LTV, LTV:CAC, payback,
  logo vs revenue churn, NRR/GRR, and (briefly) magic number and rule of 40.

## Lessons

| File | Must cover | Walkthrough(s) |
| --- | --- | --- |
| `index.md` | Overview page | — |
| `01-value-proposition.md` | Features vs benefits vs outcomes; value proposition canvas (customer jobs, pains, gains ↔ products, pain relievers, gain creators); quantifying value (time saved, risk reduced, revenue gained) with a worked Keelson example for Acme Logistics; conservative "haircut" on estimates; writing value props engineers believe (specific, verifiable, no superlatives); messaging by persona (IC engineer, eng manager, VP Eng, security, finance) | Turning a feature (instant kill switch) into a quantified outcome with a prospect |
| `02-business-models.md` | SaaS subscription, seat-based, usage-based, hybrid, transactional, services/consulting, open core, marketplace, freemium & product-led; table of how you charge / gross margin / predictability / example; how the model shapes the BD motion (self-serve, sales-assisted, enterprise); Keelson as open-core + seat-based hybrid | Revenue accruing month by month for one customer under seat vs usage pricing |
| `03-pricing-packaging.md` | Value-based vs cost-plus vs competitor pricing; choosing a value metric (criteria + Keelson candidates table); good-better-best tiers; enterprise plan and "call us"; discounts and annual prepay (rules of thumb, discount guardrails); price anchoring; raising prices (grandfathering, notice); how engineers help (metering, entitlements, feature gating, usage dashboards) | A pricing conversation with Contoso Retail that trades a discount for commitment |
| `04-unit-economics.md` | ARR/MRR (and MRR movements: new, expansion, contraction, churn), gross margin, CAC (blended vs paid), LTV (and capping), LTV:CAC, CAC payback, logo vs revenue churn, NRR/GRR, magic number and rule of 40 briefly; worked Keelson numbers for Team and Enterprise segments; two `<UnitEconomics />` instances (healthy Team segment, unhealthy sales-led SMB) | Following one customer cohort's dollars through 12 months |
| `workshop.md` | Guided workshop (see below) | — |

## Workshop — `workshops/03-value`: Model a product's economics

The learner picks a product (their employer's, a side project, or Keelson) and produces:

1. A **value proposition canvas** for one persona, with at least one quantified outcome
   (`value-prop-canvas.md`).
2. A **pricing model**: tiers, value metric, list prices, discount guardrails (`pricing-model.csv`).
3. A **unit economics worksheet**: ARPA, gross margin, churn, CAC → LTV, LTV:CAC, payback, NRR, plus a
   one-paragraph diagnosis and the cheapest lever to improve (`unit-economics-worksheet.md`).

Exercises: rewrite three vague value props; choose a value metric and defend it; run a sensitivity
check (what churn breaks the model?). Self-review rubric and stretch goals on the page.

## Videos

Optional. None required; the walkthroughs are the lesson videos. Only add `<VideoEmbed>` with IDs
verified by `node scripts/verify-videos.mjs`.
