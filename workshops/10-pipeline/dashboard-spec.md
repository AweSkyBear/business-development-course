# Dashboard spec

**How to fill this in:** build these metrics on a sheet named `dashboard`, reading from the
imported `pipeline` sheet (data in rows 2–16; extend the ranges if you add rows). Put the four
settings in cells B1–B4 first, then add one metric per row. The formulas work in Google Sheets and
in Excel 365; notes mark the few differences. Fill in the *Your value* column as you go and compare
with the model answer on the guided page **after** you have your own numbers.

## Column map (`pipeline` sheet)

| Col | Field | Col | Field |
| --- | --- | --- | --- |
| A | deal_id | H | created_date |
| B | account | I | close_date |
| C | deal_name | J | last_activity_date |
| D | type | K | owner |
| E | stage | L | source |
| F | amount_usd_annual | M | loss_reason |
| G | probability (percent) | N | next_step |

## Settings (`dashboard` sheet)

| Cell | Label | Value for the sample |
| --- | --- | --- |
| B1 | Period start | 2027-01-01 |
| B2 | Period end | 2027-03-31 |
| B3 | As-of date | 2027-03-10 |
| B4 | Period target (new ARR) | 150000 |

Shorthand below: `OPEN` means "stage is not Closed won and not Closed lost"; `IN_PERIOD` means
"close date between B1 and B2".

## The eight key metrics

| # | Metric | Formula | Your value |
| --- | --- | --- | --- |
| 1 | Open pipeline (closing this period) | `=SUMIFS(pipeline!F2:F16, pipeline!E2:E16, "<>Closed won", pipeline!E2:E16, "<>Closed lost", pipeline!I2:I16, ">="&B1, pipeline!I2:I16, "<="&B2)` | _____ |
| 2 | Weighted pipeline (this period) | `=SUMPRODUCT((pipeline!E2:E16<>"Closed won")*(pipeline!E2:E16<>"Closed lost")*(pipeline!I2:I16>=B1)*(pipeline!I2:I16<=B2)*pipeline!F2:F16*pipeline!G2:G16/100)` | _____ |
| 3 | Coverage | `= open pipeline ÷ remaining target`, where won value = `=SUMIFS(pipeline!F2:F16, pipeline!E2:E16, "Closed won", pipeline!I2:I16, ">="&B1, pipeline!I2:I16, "<="&B2)` and remaining target = `=B4 - won value` | _____ |
| 4 | Win rate (count) | `=COUNTIFS(pipeline!E2:E16,"Closed won",pipeline!I2:I16,">="&B1,pipeline!I2:I16,"<="&B2) / (COUNTIFS(pipeline!E2:E16,"Closed won",pipeline!I2:I16,">="&B1,pipeline!I2:I16,"<="&B2) + COUNTIFS(pipeline!E2:E16,"Closed lost",pipeline!I2:I16,">="&B1,pipeline!I2:I16,"<="&B2))` | _____ |
| 5 | Average deal size (won) | `= won value ÷ COUNTIFS(pipeline!E2:E16,"Closed won",pipeline!I2:I16,">="&B1,pipeline!I2:I16,"<="&B2)` | _____ |
| 6 | Median sales cycle, days (won) | `=MEDIAN(FILTER(pipeline!I2:I16-pipeline!H2:H16, pipeline!E2:E16="Closed won"))` (older Excel: `=MEDIAN(IF(pipeline!E2:E16="Closed won", pipeline!I2:I16-pipeline!H2:H16))` entered with Ctrl+Shift+Enter) | _____ |
| 7 | Sales velocity, USD per day | `= open deal count × win rate × average deal size ÷ median cycle`, where open deal count = `=COUNTIFS(pipeline!E2:E16,"<>Closed won",pipeline!E2:E16,"<>Closed lost")` | _____ |
| 8 | Stale deals (no activity 21+ days) | count: `=COUNTIFS(pipeline!E2:E16,"<>Closed won",pipeline!E2:E16,"<>Closed lost",pipeline!J2:J16,"<"&(B3-21))`; value: same with `SUMIFS(pipeline!F2:F16, ...)` | _____ |

Also compute win rate **by value** (won amount ÷ won + lost amount) and note the difference.

## Breakdowns

| Breakdown | Formula pattern | Your values |
| --- | --- | --- |
| Open pipeline by stage | `=SUMIFS(pipeline!F2:F16, pipeline!E2:E16, "Proposal")` (one row per stage) | _____ |
| Pipeline by source | `=SUMIFS(pipeline!F2:F16, pipeline!L2:L16, "PQL")` (one row per source; also count blanks with `""`) | _____ |
| Deals with close date in the past | `=COUNTIFS(pipeline!E2:E16,"<>Closed won",pipeline!E2:E16,"<>Closed lost",pipeline!I2:I16,"<"&B3)` | _____ |
| Probability not matching stage | Add a helper column O with `=VLOOKUP(E2, stage_table, 2, FALSE)` and flag rows where O differs from G | _____ |

## Forecast table

Assign every open deal closing this period to one category, with the evidence.

| Deal | Stage | Amount | Category *(commit / best case / pipeline / omitted)* | Evidence from the buyer |
| --- | --- | --- | --- | --- |
| | | | | |
| | | | | |
| | | | | |
| | | | | |
| | | | | |

| Line | Formula | Your value |
| --- | --- | --- |
| Closed won this period | won value | _____ |
| Commit | won value + Σ commit deals | _____ |
| Commit + best case | commit + Σ best case deals | _____ |
| Weighted pipeline (for comparison) | metric 2 + won value | _____ |
| Gap to target at commit | `=B4 - commit` | _____ |

## Pipeline summary (one paragraph)

*Where we are against target, what the forecast is (commit and best case), the two biggest risks,
the data quality issues you fixed, and the one action that would most improve the quarter.*

_____
