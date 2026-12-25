# Workshop kit — 02 Markets: an ICP and market map

**What you produce:** an ideal customer profile and anti-ICP derived from customer data, ten scored
target accounts, a bottom-up TAM/SAM/SOM estimate, and a competitive matrix with a positioning
statement and a mini battlecard.

**Time:** about 75 minutes.

**Guided page:** [Workshop: an ICP and market map](../../docs/modules/02-markets/workshop.md)
(on the site: `/modules/02-markets/workshop`).

## Files

| File | Use it for |
| --- | --- |
| `icp-worksheet.md` | Best-customer analysis (with Keelson sample data), ICP, anti-ICP, key personas, bottom-up sizing. |
| `account-scoring.csv` | Ten target accounts scored against the ICP. Open in any spreadsheet. |
| `competitive-matrix.md` | Alternatives, competitive matrix, positioning statement, mini battlecard. |

## How to use this kit

1. **Copy the kit to a private location** (a private folder, Notion, Google Drive). Customer lists
   and account research are confidential; never commit real customer data to a public repo.
2. Work through `icp-worksheet.md` sections 1 and 2, then score accounts in `account-scoring.csv`,
   then return to section 4 of the worksheet for sizing, and finish with `competitive-matrix.md`.
3. Research accounts from **public company sources only** (careers pages, engineering blogs, GitHub
   orgs, site-technology lookups). Do not collect personal data about individuals.

## Scoring formulas for `account-scoring.csv`

Each criterion column (`fe_size_pts`, `stack_pts`, `deploy_pts`, `industry_pts`, `trigger_pts`)
holds 0, 1 or 2 points, following the rubric in Lesson 1 of Module 02:

| Criterion | Weight | 0 | 1 | 2 |
| --- | --- | --- | --- | --- |
| Frontend engineers | 3 | under 5 or over 300 | 5–14 or 151–300 | 15–150 |
| Stack | 2 | no modern JS framework | Angular or mixed | React, Next.js or Vue |
| Deploy frequency | 2 | monthly or less | weekly | several per week |
| Industry | 1 | agency / on-prem required | other | SaaS, e-commerce |
| Trigger | 2 | none seen | hiring frontend | recent incident or re-platform |

`total_score` = 3 × fe_size_pts + 2 × stack_pts + 2 × deploy_pts + 1 × industry_pts + 2 × trigger_pts
(maximum 20). In Google Sheets or Excel, if the columns are D to H and the first data row is 2:
`=3*D2+2*E2+2*F2+1*G2+2*H2`.

`tier`: 14 or more = **A** (personal outreach), 9–13 = **B** (light sequence), below 9 = **C**
(self-serve). For example: `=IF(I2>=14,"A",IF(I2>=9,"B","C"))`.

Delete the `EXAMPLE` rows once you have added your own accounts.

No company of your own? Use **Keelson**: hosted feature flags and releases for frontend teams, Team
plan at about $20 per seat per month, Enterprise with SSO and audit logs, open-source SDKs.
