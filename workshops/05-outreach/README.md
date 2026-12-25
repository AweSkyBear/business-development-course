# Workshop kit 05: build a 20-account outreach campaign

Companion kit for **Module 05: Prospecting & Outreach**. The guided workshop page with steps,
example answers and a self-review rubric is at `/modules/05-outreach/workshop` on the course site
(source: `docs/modules/05-outreach/workshop.md`).

## What you will produce

- A tiered list of **20 target accounts** that match your ICP.
- **Five account cards** (A-tier) with dated signals, a hypothesis, people and one hook.
- A **four-touch sequence** plus a LinkedIn note, written as templates with personalisation slots.
- **Five personalised first emails**.
- An **experiment plan** and a tracking log.

Time needed: about 90 minutes.

## Files

| File | What it is |
| --- | --- |
| `target-accounts.csv` | The account list: one row per account, with fit, signal, tier, first contact and outcome columns. |
| `account-research-template.md` | One-page account card. Copy it once per A-tier account. |
| `outreach-sequence-template.md` | The sequence (4 emails + LinkedIn note), a personalisation checklist and the experiment plan. |

## How to use

1. **Copy this folder to a private location first** (a private folder, Notion, Google Docs /
   Sheets, Excel). Your list will contain names and work details of real people: never commit
   it to a public repository.
2. Open `target-accounts.csv` in any spreadsheet. Delete the rows marked `EXAMPLE` once you have
   seen how they are filled in.
3. Follow the steps on the workshop page.

## Spreadsheet formulas (optional)

Add these in your spreadsheet if you want live stats (column letters assume the CSV order):

- Count A-tier accounts: `=COUNTIF(G:G,"A")`
- Positive replies: `=COUNTIF(K:K,"positive")`
- Positive reply rate: `=COUNTIF(K:K,"positive")/COUNTA(J:J)` (J = date first touch sent; exclude
  the header row)
- Meetings booked: `=COUNTIF(L:L,"yes")`

## Rules

- Use only professional, public information about people's work.
- Every email you send must identify you and offer an easy opt-out; honour opt-outs immediately.
- Send only from an authenticated domain (SPF, DKIM, DMARC) and keep volumes modest.
