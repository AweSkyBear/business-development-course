# SPEC — Business Development for Technical People

> Master specification for the whole course. Every part of the course has its own `SPEC.md`
> (see [Spec index](#spec-index)). When a part's SPEC conflicts with this file, **this file wins**.

## 1. Goal

Take a working software engineer (typically a frontend developer, but any developer) and make them
**effective and confident in business development**: able to understand how their company makes
money, find and qualify customers, run discovery conversations, give demos and proofs of concept
that win deals, price and negotiate, build partnerships, manage a pipeline with numbers, and grow
relationships — without turning into a stereotype of a salesperson.

## 2. Audience & assumptions

| They already know | They probably don't know (yet) |
| --- | --- |
| Building and shipping software, debugging, code review | How a company turns software into revenue |
| APIs, integrations, data models, dashboards | ICPs, personas, buying committees, procurement |
| A/B tests, funnels, analytics events | Pipeline stages, win rates, CAC, LTV, NRR |
| Writing tickets, RFCs and docs | Writing proposals, business cases and cold emails |
| Demos to their team in sprint reviews | Discovery-led demos, POCs with success criteria, negotiation |

Every concept is introduced by **bridging from something an engineer already knows**
(e.g. "qualification is input validation for your calendar", "a sales pipeline is a state machine
with exit criteria").

## 3. Learning format (per lesson)

1. **Why it matters** — the real situation where an engineer meets this.
2. **Concept** — clear prose, tables, frameworks, templates, scripts.
3. **▶ Animated walkthrough** — a narrated, step-by-step sequence diagram of a conversation, deal or
   handoff, rendered by `<SequencePlayer>`. The course's built-in "video".
4. **🎬 Watch** — optional curated video, **only** with a verified YouTube ID.
5. **🌉 Engineering bridge** callouts — mapping to engineering concepts.
6. **Calculators** where numbers matter (`<UnitEconomics>`, `<FunnelMath>`).
7. **Common pitfalls**.
8. **Quiz** — 3–5 scenario questions via `<Quiz>`, with explanations.
9. **Key takeaways** + mark complete (progress stored in `localStorage`).

Each module ends with a **hands-on workshop**: templates and worksheets in `workshops/NN-*`, a
guided page with steps, model answers and a self-review rubric.

## 4. Curriculum (progression)

The order is deliberate: **context → market → value → evidence → conversations → qualification →
technical proof → closing → leverage (partners) → systems (pipeline) → long-term relationships →
capstone.**

| # | Module | Workshop | Depends on |
| --- | --- | --- | --- |
| 00 | Start Here | — | — |
| 01 | BD Foundations | Map your company's revenue engine | 00 |
| 02 | Markets & Customers | ICP and market map | 01 |
| 03 | Value & Business Models | Model a product's economics | 02 |
| 04 | Customer Discovery | Five interviews and a synthesis | 02 |
| 05 | Prospecting & Outreach | A 20-account outreach campaign | 02, 04 |
| 06 | Discovery Calls & Qualification | Role-play and score a discovery call | 04, 05 |
| 07 | Technical Selling | Discovery-led demo and POC plan | 06 |
| 08 | Proposals, Pricing & Negotiation | Proposal and negotiation simulation | 03, 07 |
| 09 | Partnerships & Ecosystems | A partnership proposal | 02, 03 |
| 10 | Pipeline, CRM & Metrics | A pipeline dashboard | 05, 06 |
| 11 | Relationships & Account Growth | An account plan | 06, 08 |
| 12 | Capstone: Go-to-Market Plan | GTM plan + pitch for a developer product | all |

Plus **Reference**: decision guides, cheat sheets & templates, glossary, further resources.

Estimated effort: ~35–45 hours (≈ 2.5–3.5 h per module including workshop, capstone ≈ 6 h).

## 5. Tech choices

| Concern | Choice | Reason |
| --- | --- | --- |
| Course site | **VitePress 1.6** | Markdown + Vue components, fast, static → free hosting |
| Interactive pieces | Vue SFCs in `docs/.vitepress/theme/components` | Walkthroughs, quizzes, calculators — no backend |
| Workshops | Markdown worksheets + CSV templates in `workshops/` | Open anywhere: editor, Notion, Google Sheets, Excel |
| CI | GitHub Actions | Free for public repos |

## 6. Free hosting

* **Course site** → GitHub Pages (workflow in `.github/workflows/deploy-docs.yml`).
  Alternatives: Cloudflare Pages, Netlify, Vercel (all free tiers).

## 7. Repository layout

```
SPEC.md                    ← this file (master spec)
README.md                  ← quick start for learners & maintainers
package.json               ← site scripts
docs/
  SPEC.md                  ← site/platform spec + authoring guide
  .vitepress/              ← config, course manifest, theme & components
  index.md                 ← landing page
  start/                   ← module 00 (+ SPEC.md)
  modules/NN-slug/         ← one folder per module: SPEC.md, index.md, lessons, workshop.md
  reference/               ← decision guides, cheat sheets, glossary (+ SPEC.md)
workshops/
  SPEC.md                  ← workshop kit conventions
  NN-slug/                 ← README.md + worksheet templates
scripts/                   ← verify-lessons.mjs, verify-videos.mjs
```

## 8. Definition of done (course level)

- [ ] Every lesson listed in `docs/.vitepress/course.ts` exists and follows the lesson template.
- [ ] Every module has a `SPEC.md`, `index.md`, lessons, and `workshop.md` with a matching kit.
- [ ] Every `<VideoEmbed>` ID is verified to exist.
- [ ] `npm run verify:lessons` passes and `npm run docs:build` succeeds with no dead links.

## Spec index

| Part | Spec |
| --- | --- |
| Site / platform / authoring | [docs/SPEC.md](docs/SPEC.md) |
| Workshop conventions | [workshops/SPEC.md](workshops/SPEC.md) |
| Modules | `docs/start/SPEC.md`, `docs/modules/NN-*/SPEC.md`, `docs/reference/SPEC.md` |
