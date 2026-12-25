# Stage definitions

**How to fill this in:** define the pipeline stages for your product (or Keelson) as a state
machine. For each stage, write what it means and the exit criteria that must be true, with
evidence from the buyer, before a deal may move to the next stage. Write criteria as buyer actions
("the VP confirmed the budget in writing"), not seller activity ("we sent a proposal"). Keep it to
five to seven open stages. Prompts are in *italics*; replace every `_____`.

---

**Product / motion:** _____ *(e.g. Keelson Enterprise, sales-assisted)* **Author:** _____ **Date:** _____

## 1. Stages and exit criteria

| # | Stage | Meaning | Exit criteria (all required) | Required fields at exit | Probability | Median days for won deals |
| --- | --- | --- | --- | --- | --- | --- |
| 1 | | | | | | |
| 2 | | | | | | |
| 3 | | | | | | |
| 4 | | | | | | |
| 5 | | | | | | |
| 6 | Closed won | Signed | *Signed order form or contract* | *Amount, close date* | 100% | — |
| 7 | Closed lost | Not happening now | *Loss reason from picklist* | *Loss reason* | 0% | — |

*Where do the probabilities come from? Your own history (how many deals?) or defaults?* _____

## 2. Allowed transitions

| From | Allowed to | Condition |
| --- | --- | --- |
| Any open stage | Next stage | Exit criteria met |
| Any open stage | Earlier stage | _____ |
| Any open stage | Closed lost | _____ |
| Closed lost | _____ | _____ |

*Is skipping a stage allowed? What happens when it is?* _____

## 3. Stale-deal policy

| Rule | Threshold | Action |
| --- | --- | --- |
| No activity | ___ days | |
| Age in stage | ___ × median for won deals | |
| Close date in the past | — | |
| Silent buyer | ___ days | Close as lost, reason "no decision" |

## 4. Forecast categories

| Category | Definition for us | Minimum evidence |
| --- | --- | --- |
| Commit | | |
| Best case | | |
| Pipeline | | |
| Omitted | | |

## 5. Picklists

- **Source:** _____
- **Loss reasons:** _____
- **Opportunity type:** _____

## 6. Data quality issues found in the sample pipeline

| Row / deal | Issue | Fix |
| --- | --- | --- |
| | | |
| | | |
| | | |
| | | |
| | | |
