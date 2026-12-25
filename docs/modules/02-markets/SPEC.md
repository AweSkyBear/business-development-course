# SPEC — Module 02: Markets & Customers

Parent: [../../../SPEC.md](../../../SPEC.md) · Authoring rules: [../../SPEC.md](../../SPEC.md) ·
Workshop kit: [`workshops/02-markets`](../../../workshops/SPEC.md)

## Objectives

After this module the learner can:

- Segment a market along firmographic, technographic, behavioural and needs-based dimensions, and
  derive an ideal customer profile (ICP) and anti-ICP from real customer data.
- Score accounts against the ICP and find technographic signals in job posts, BuiltWith-style tools
  and GitHub.
- Map the buying committee for a developer tool (user, champion, economic buyer, technical
  evaluator, blocker, procurement, legal, security) and explain bottom-up vs top-down buying.
- Size a market with TAM / SAM / SOM, top-down and bottom-up, and sanity-check the result.
- Map the competitive landscape, including the status quo and build-in-house, write a positioning
  statement and a battlecard, and talk about competitors honestly.

## Lessons

| File | Must cover | Walkthrough(s) |
| --- | --- | --- |
| `index.md` | Overview page | — |
| `01-segmentation-icp.md` | Segmentation dimensions (firmographic, technographic, behavioural, needs); ICP vs persona; building an ICP from best customers (retention, expansion, cycle length, support load); anti-ICP; account scoring model with weights; technographics via job posts, BuiltWith-style tools, GitHub; `<UnitEconomics>` to compare segments | Deriving an ICP from Keelson top-customer data |
| `02-personas-buying-committee.md` | User, champion, economic buyer, technical evaluator, blocker, procurement / legal / security; what each cares about and the questions they ask; mapping a committee for a dev tool; bottom-up vs top-down buying; champion test | How a dev-tool purchase moves through a committee (Contoso Retail) |
| `03-market-sizing.md` | TAM / SAM / SOM definitions; top-down vs bottom-up with worked numbers for Keelson; sanity checks (implied share, competitor revenue, sales capacity); common errors; when sizing matters (investors, prioritising segments) | Building a bottom-up sizing for Keelson and sanity-checking it |
| `04-competitive-landscape.md` | Direct / indirect competitors; status quo and build-in-house as the top competitors; competitive matrix; positioning statement (April Dunford style, cite *Obviously Awesome*); battlecards; honesty about competitors | Handling a "why not build it ourselves?" conversation |
| `workshop.md` | Guided workshop (see below) | — |

## Workshop — `workshops/02-markets`

"An ICP and market map": derive an ICP and anti-ICP from customer data (real or the Keelson sample),
score 10 accounts, do a quick bottom-up TAM/SAM/SOM, and build a competitive matrix with a
positioning statement.

Kit files:
- `README.md`
- `icp-worksheet.md` — best-customer analysis, ICP, anti-ICP, personas, sizing.
- `account-scoring.csv` — account list with scoring columns.
- `competitive-matrix.md` — alternatives, matrix, positioning statement, mini battlecard.

## Videos

Optional. Only include if verified with `node scripts/verify-videos.mjs <ID>`.
