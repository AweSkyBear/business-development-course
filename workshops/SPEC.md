# SPEC — Workshop kits

Parent: [../SPEC.md](../SPEC.md). Each module's workshop has a kit in `workshops/NN-slug/`.

## Contents of a kit

| File | Required | Purpose |
| --- | --- | --- |
| `README.md` | yes | What the workshop produces, time needed, list of files, how to use them (copy to a private folder, Notion, Google Docs/Sheets), and a link back to the workshop page on the site. |
| `*.md` worksheets | 1–3 | Fill-in-the-blank templates with headings, prompts in *italics* and `_____` blanks or tables with empty cells. Each worksheet starts with a one-paragraph "how to fill this in". |
| `*.csv` | optional | Tabular templates (account lists, pipeline, pricing models) that open in any spreadsheet. Header row + 2–3 example rows marked `EXAMPLE`. Formulas are described in the README rather than embedded. |

## Rules

* Plain Markdown and CSV only — no proprietary formats.
* Never ask learners to put real customer personal data into a public repo: the README tells them to
  copy the kit into a **private** location.
* Examples use clearly fictional companies (e.g. *Acme Logistics*, *Northwind Health*, the course's
  running example product **Keelson**, a hosted feature-flag & release platform for frontend teams).
