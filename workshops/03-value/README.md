# Workshop kit — Module 03: Model a product's economics

This kit supports the workshop **"Model a product's economics"** in Module 03 (Value & Business
Models). Guided steps, example answers and the self-review rubric are on the course site:
`/modules/03-value/workshop`.

## What you will produce

1. A **value proposition canvas** for one persona, with at least one quantified outcome.
2. A **pricing model**: tiers, value metric, list prices, fences and discount guardrails.
3. A **unit-economics worksheet** for two or more segments, ending in a diagnosis and the one lever
   you would pull first.

Time: about 75 minutes, plus optional exercises.

## Files

| File | Use it for |
| --- | --- |
| `value-prop-canvas.md` | Jobs, pains, gains ↔ products, pain relievers, gain creators; quantified outcome table |
| `pricing-model.csv` | Tiers and their prices, value metric, limits and fences (open in any spreadsheet) |
| `unit-economics-worksheet.md` | ARPA, margin, churn, CAC → LTV, LTV:CAC, payback, retention, diagnosis |

## How to use this kit

1. **Copy the kit to a private location** first: a private repo, a personal folder, Notion, or
   Google Docs/Sheets. If you use your employer's real prices, churn or CAC, those numbers are
   confidential; never commit them to a public fork.
2. Open the markdown files in any editor (or paste them into Notion/Google Docs). Replace each
   `_____` and fill in the empty table cells. Prompts in *italics* tell you what to write.
3. Open `pricing-model.csv` in Google Sheets, Excel or LibreOffice. Delete the rows marked
   `EXAMPLE` once you have read them, or keep them for comparison.

## Formulas for the pricing model

The CSV contains values only. Add these columns in your spreadsheet if you want them computed:

| Column | Formula (spreadsheet style) |
| --- | --- |
| `monthly_price_for_typical_customer` | `= list_price_per_unit * typical_units` |
| `annual_prepay_price` | `= monthly_price_for_typical_customer * 12 * (1 - annual_prepay_discount_pct / 100)` |
| `effective_monthly_with_prepay` | `= annual_prepay_price / 12` |

## Formulas for unit economics

| Metric | Formula |
| --- | --- |
| Monthly gross profit per customer | `ARPA * gross_margin` |
| Average lifetime (months) | `MIN(1 / monthly_churn, 60)` (capped at 5 years) |
| LTV | `monthly_gross_profit * lifetime_months` |
| LTV:CAC | `LTV / CAC` |
| CAC payback (months) | `CAC / monthly_gross_profit` |
| GRR (12 months, cohort) | `(start_MRR - contraction - churn) / start_MRR` |
| NRR (12 months, cohort) | `(start_MRR + expansion - contraction - churn) / start_MRR` |

You can check results with the interactive calculator in Lesson 4
(`/modules/03-value/04-unit-economics`).
