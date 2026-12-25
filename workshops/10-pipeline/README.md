# Workshop kit — 10 Pipeline: build a pipeline dashboard

**What you produce:** written stage definitions with exit criteria, a cleaned pipeline, a
spreadsheet dashboard with the eight key metrics, a commit / best-case forecast and a
one-paragraph pipeline summary.

**Time:** about 90 minutes.

**Guided page:** [Workshop: build a pipeline dashboard](../../docs/modules/10-pipeline/workshop.md)
(on the site: `/modules/10-pipeline/workshop`).

## Files

| File | Use it for |
| --- | --- |
| `pipeline.csv` | 15 fictional Keelson deals (as of 2027-03-10, quarter Q1 2027). Every row is marked `EXAMPLE`. Some data quality problems are planted on purpose. |
| `dashboard-spec.md` | The metrics, their definitions and exact Google Sheets / Excel formulas, plus the forecast table. |
| `stage-definitions.md` | Worksheet for your own stages, exit criteria, probabilities and stale-deal policy. |

## How to use this kit

1. **Copy the kit to a private location** (a private folder, Google Drive, OneDrive). If you later
   swap in your own company's deals, those contain customer names and revenue: never commit them
   to a public repo.
2. Import `pipeline.csv` into a new spreadsheet as a sheet named `pipeline` (Google Sheets:
   *File → Import → Insert new sheet*; Excel: *Data → From Text/CSV*). Make sure the date columns
   are recognised as dates and amounts as numbers.
3. Add a second sheet named `dashboard` and follow `dashboard-spec.md`.
4. Fill in `stage-definitions.md` alongside, and follow the steps on the guided page.

## Column reference

| Column | Meaning |
| --- | --- |
| `deal_id` | Unique id (all rows are examples) |
| `account`, `deal_name`, `type` | Account name, opportunity name (`Account - plan - type - period`), New / Expansion |
| `stage` | Qualified, Discovery, Solution / POC, Proposal, Negotiation, Closed won, Closed lost |
| `amount_usd_annual` | Annual contract value in USD (should be annual!) |
| `probability` | Stage probability in percent |
| `created_date`, `close_date` | Opportunity created; expected or actual close |
| `last_activity_date` | Last logged email, call or meeting |
| `owner`, `source` | Account executive; outbound, inbound, PQL, partner, event |
| `loss_reason`, `next_step` | Required for Closed lost; required for open deals |

Formulas are described in `dashboard-spec.md` rather than embedded, so the CSV opens anywhere.
