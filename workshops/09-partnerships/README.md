# Workshop kit — 09 Partnerships: a partnership proposal

**What you produce:** a scored shortlist of candidate partners, a one-page partnership proposal for
the best one (value exchange, joint customer story, metrics, asks, 90-day plan) and an
engineer-grade integration scope.

**Time:** about 75 minutes.

**Guided page:** [Workshop: a partnership proposal](../../docs/modules/09-partnerships/workshop.md)
(on the site: `/modules/09-partnerships/workshop`).

## Files

| File | Use it for |
| --- | --- |
| `partner-scorecard.csv` | Score 5–10 candidate partners on six weighted fit criteria and pick one. |
| `partnership-one-pager.md` | The proposal itself: why us, why them, why now, value exchange, story, metrics, asks, plan. |
| `integration-scoping.md` | Technical scope for an integration partnership: auth, data flow, events, ownership, support, launch. |

## How to use this kit

1. **Copy the kit to a private location** (a private folder, Notion, Google Docs/Sheets). Partner
   names, deal values and customer overlap data are confidential; never commit them to a public repo.
2. Open `partner-scorecard.csv` in any spreadsheet. Row 2 (`WEIGHTS`) holds the criterion weights;
   the rows marked `EXAMPLE` show the Keelson model answer. Delete them once you have your own rows.
3. Fill in `partnership-one-pager.md` for your top candidate, then `integration-scoping.md` if the
   partnership involves an integration.
4. Self-review with the rubric on the guided page.

## Spreadsheet formulas

The CSV contains no formulas (so it opens cleanly everywhere). Add these after importing, assuming
the header is row 1, weights are in row 2, and scores sit in columns D–I:

| Column | Formula (row 3, then fill down) | Meaning |
| --- | --- | --- |
| `weighted_score` (J) | `=SUMPRODUCT(D3:I3, $D$2:$I$2)` | Weighted fit score out of 5 |
| Rank (K, optional) | `=RANK(J3, $J$3:$J$12)` | 1 = best candidate |

Scoring guide (1–5): **overlap** = share of your ICP customers who use or buy from them;
**alignment** = fits both companies' current priorities; **incentive** = their people gain
something from working with you; **capability** = API quality, consultants or sales reach;
**sponsor** = a named leader cares; **effort_risk** = 5 means low effort and low risk.

No product of your own? Use **Keelson**: hosted feature flags and releases for frontend teams, Team
plan at about $20 per seat per month, Enterprise with SSO and audit logs, open-source SDKs.
