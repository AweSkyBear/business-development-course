# Workshop kit 08: Proposal and negotiation simulation

Workshop page: [/modules/08-negotiation/workshop](../../docs/modules/08-negotiation/workshop.md)
(on the course site: `/modules/08-negotiation/workshop`).

## What you will produce

1. A **business case** (ROI, payback, sensitivity) built from customer numbers.
2. A **one-page proposal** with an executive summary and good / better / best options.
3. A **negotiation prep sheet** (BATNA, reservation price, target, anchor, give-get list), used in a
   20-minute role-play with confidential buyer and seller briefs.

Time needed: about 90 minutes. A partner is recommended for the role-play.

## Files

| File | Use it for |
| --- | --- |
| `business-case-calculator.csv` | Inputs, benefits, costs and results for a business case. Open in Google Sheets, Excel or LibreOffice. |
| `proposal-template.md` | The one-page executive summary and the seven-section proposal with options |
| `negotiation-prep-sheet.md` | Preparation for any negotiation, plus confidential role-play briefs for buyer and seller |

## Formulas for the calculator

The CSV holds values only. After opening it in a spreadsheet, add these formulas in the `value`
column (column C), replacing the `EXAMPLE` values. Row numbers below assume the header is row 1.

| Row (item) | Formula |
| --- | --- |
| `benefit_toggle_maintenance` | `= toggle_maintenance_hours × hourly_cost` |
| `benefit_rollbacks` | `= rollbacks_per_month × 12 × hours_per_rollback × rollback_time_saved_pct × hourly_cost` |
| `benefit_incidents` | `= incidents_per_year × cost_per_incident × incidents_avoided_pct` |
| `total_annual_benefit` | sum of the three benefit rows |
| `license_cost_year1` | `= seats × price_per_seat_month × 12` |
| `implementation_cost` | `= implementation_hours × hourly_cost` |
| `total_cost_year1` | `= license_cost_year1 + implementation_cost` |
| `net_benefit_year1` | `= total_annual_benefit − total_cost_year1` |
| `roi_year1` | `= net_benefit_year1 ÷ total_cost_year1` |
| `payback_months` | `= total_cost_year1 ÷ (total_annual_benefit ÷ 12)` |
| `sensitivity_half_benefit` | `= total_annual_benefit × 0.5` |
| `net_benefit_year2` | `= total_annual_benefit − license_cost_year1` |

Tip: name the cells (Google Sheets: Data → Named ranges) so formulas read like the table above.

## How to use

1. **Copy this folder to a private location.** Never put real customer names, prices or contract
   terms in a public repository.
2. Follow the steps on the workshop page: calculator, proposal, prep sheet, role-play, debrief.
3. In the role-play, each person reads **only their own brief** until the debrief.

All companies and people in the examples (Keelson, Acme Logistics) are fictional.
