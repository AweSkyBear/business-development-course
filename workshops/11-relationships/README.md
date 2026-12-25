# Workshop kit 11: an account plan

Companion kit for **Module 11: Relationships & Account Growth**. The guided workshop page with
steps, example answers and a self-review rubric is at `/modules/11-relationships/workshop` on the
course site (source: `docs/modules/11-relationships/workshop.md`).

## What you will produce

- An **account plan** for one customer: snapshot, goals, health score, success plan, sized
  expansion hypotheses, risks, a renewal timeline from T-120 and a 90-day action list.
- A **stakeholder map** with influence, stance, coverage gaps and a champion succession plan.
- A **QBR deck outline**: seven answer-first slide headlines ending with one specific ask.

Time needed: about 75 minutes.

## Files

| File | What it is |
| --- | --- |
| `account-plan-template.md` | The account plan. One copy per account. |
| `stakeholder-map.md` | People grid, coverage check and champion succession plan. |
| `qbr-deck-outline.md` | Seven-slide QBR outline with answer-first headlines and speaker notes. |

## How to use

1. **Copy this folder to a private location first** (a private folder, Notion, Google Docs,
   Excel). An account plan for a real customer contains names, opinions about people and commercial
   details: never commit it to a public repository.
2. If you have no real account, use the default scenario on the workshop page: **Keelson** (the
   course's fictional feature-flag platform) at the fictional **Acme Logistics**.
3. Work through the files in order: account plan (steps 1, 2, 4, 5), stakeholder map (step 3),
   QBR outline (step 6).
4. Compare your answers with the collapsible example answers on the workshop page, then score
   yourself with the rubric.

## Optional: health score in a spreadsheet

If you keep account signals in a sheet with columns `seats`, `active_users`, `toggles_per_week`,
`wau_now`, `wau_60d_ago`, `champion_active` (1/0), `exec_touch_90d` (1/0), `open_p1_p2`, a
version of the Lesson 3 score is:

```text
= 30*MIN(active_users/seats,1)
+ 25*MIN(toggles_per_week/20,1)
+ 20*IF(wau_now>=wau_60d_ago,1,wau_now/wau_60d_ago)
+ 15*(0.6*champion_active + 0.4*exec_touch_90d)
- 10*MIN(open_p1_p2/3,1)
```

Bucket: green 70+, yellow 40–69, red under 40. Backtest the weights against accounts that churned
before you trust them.
