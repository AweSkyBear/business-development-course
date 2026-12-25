# Unit economics worksheet

**How to fill this in:** choose at least two customer segments or motions (for example self-serve
and sales-led, or Team and Enterprise). For each, fill in the four inputs and label where each
number came from (real data, public benchmark, or estimate). Compute the outputs with the formulas
in the README or check them with the calculator in Lesson 4. Use gross profit, not revenue, and cap
lifetimes at 60 months. Then write the diagnosis: is growth in each segment worth funding, and which
single lever would you pull first? Prompts are in *italics*; replace every `_____`.

## 1. Context

- **Product:** _____
- **Business model (seat, usage, hybrid, ...):** _____
- **Sales motion per segment:** _____
  *self-serve, sales-assisted, enterprise*

## 2. Inputs

| Input | Segment A: _____ | Segment B: _____ | Source |
| --- | --- | --- | --- |
| ARPA (revenue per account per month, $) | | | |
| Gross margin (%) | | | |
| Monthly logo churn (%) | | | |
| CAC ($) | | | |
| How CAC was computed (blended or paid?) | | | |

## 3. Outputs

| Output | Formula | Segment A | Segment B |
| --- | --- | --- | --- |
| Monthly gross profit | ARPA × margin | | |
| Lifetime (months, capped at 60) | MIN(1 / churn, 60) | | |
| LTV | gross profit × lifetime | | |
| LTV:CAC | LTV / CAC | | |
| CAC payback (months) | CAC / gross profit | | |
| Healthy? | ≥ 3:1 and payback ≤ 12 (≤ 24 enterprise), rules of thumb | | |

## 4. Retention (optional, for one cohort over 12 months)

| | Amount ($ MRR) |
| --- | --- |
| Starting MRR of the cohort | |
| + Expansion | |
| − Contraction | |
| − Churn | |
| Ending MRR | |
| **GRR** = (start − contraction − churn) / start | |
| **NRR** = (start + expansion − contraction − churn) / start | |
| Logo churn (customers lost / customers at start) | |

## 5. Sensitivity

- Monthly churn at which Segment A falls below 3:1 LTV:CAC: _____ % (today: _____ %)
- CAC at which Segment A payback exceeds 18 months: $_____ (today: $_____)
- *Which lever is closer to breaking?* _____

## 6. Diagnosis

*One paragraph: which segment is healthy, which is not, why, and the single cheapest lever to pull
(price, CAC, churn, margin, or routing customers to a different motion).*

_____

_____
