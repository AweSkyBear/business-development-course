# SPEC — Course site, platform & authoring guide

Scope: everything under `docs/` (the VitePress site) and how lessons are written.
Parent spec: [../SPEC.md](../SPEC.md).

## 1. Platform

* **VitePress 1.6**, `cleanUrls: true`, local search, `srcExclude: ['**/SPEC.md', '**/README.md']`.
* `docs/.vitepress/course.ts` is the **single source of truth** for modules and lessons. Sidebar,
  lesson header (module / position / minutes), "mark complete", "up next" and the progress dashboard
  are generated from it. Adding a lesson = add it to `course.ts` + create the `.md` file.
* `DOCS_BASE` env var sets the base path (GitHub Pages project site → `/<repo>/`).
  `COURSE_REPO` env var sets the GitHub URL used by `<WorkshopKit>`.
* Progress is stored in `localStorage` (`bizdev-progress-v1`) — no accounts, no backend, works offline.

### Global components (registered in `theme/index.ts`)

| Component | Purpose |
| --- | --- |
| `<SequencePlayer title :actors :steps />` | Animated, narrated sequence-diagram "video" (conversations, deal flows, handoffs) |
| `<VideoEmbed id title author :start />` | Click-to-load YouTube (youtube-nocookie) |
| `<Quiz :questions />` | Multiple-choice quiz with explanations |
| `<WorkshopKit kit="01-foundations" :files="['worksheet.md']" />` | Card linking to a workshop's templates on GitHub |
| `<UnitEconomics :arpa :margin :churn :cac />` | Interactive LTV / CAC / payback calculator (all props optional) |
| `<FunnelMath :target :deal :win :oppRate :meetingRate :replyRate :weeks />` | Reverse-funnel calculator from revenue target to weekly activity (all props optional) |
| `<CourseProgress />` | Module dashboard with progress bars |

`LessonMeta` (top) and `LessonFooter` (bottom) are injected automatically via layout slots — **don't
add them in markdown**.

## 2. Lesson template (copy this)

Lesson files live at `docs/modules/NN-slug/NN-lesson-slug.md`. The exemplar is
`docs/modules/01-foundations/01-what-is-bd.md` — match its depth, tone and structure.

````md
# What business development really is

> One-sentence promise: what the learner will be able to do after this lesson.

## Why it matters

Start from a situation a developer recognises ("Your PM asks you to join a call with a prospect…").

## <Concept sections>

Prose + tables + concrete examples, templates and scripts (what to actually say / write).
Use `::: tip 🌉 Engineering bridge` callouts to connect to something engineers already know
(APIs, debugging, A/B tests, funnels, databases, code review, incidents, latency…).
Use `::: warning` for pitfalls, `::: details Example answer` for collapsible model answers,
`::: info Real-world example` for short case studies (use well-known public companies or clearly
fictional ones — never invent quotes or numbers attributed to real people/companies).

## ▶ Walkthrough

<SequencePlayer
  title="A partnership from first email to signature"
  :actors="[
    { id: 'you', label: 'You', icon: '🧑‍💻' },
    { id: 'champ', label: 'Champion', icon: '🙋' },
    { id: 'buyer', label: 'Econ. buyer', icon: '💼' },
  ]"
  :steps="[
    { from: 'you', to: 'champ', label: 'cold email: one pain', say: 'You open with a single, specific problem…' },
    { from: 'champ', to: 'you', label: 'reply: tell me more', kind: 'res', say: '…' },
    { label: 'internal alignment', over: ['champ', 'buyer'], say: 'Notes span actors.' },
    { from: 'you', to: 'you', label: 'update CRM', say: 'Self-steps show internal work.' },
  ]"
/>

## 🎬 Watch (optional)

<VideoEmbed id="VERIFIED_ID" title="Exact title from YouTube" author="Channel" />

## Common pitfalls

## Quiz

<Quiz :questions="[
  { q: 'Question?', options: ['A', 'B', 'C'], answer: 1, explain: 'Why B is right.' },
]" />

## Key takeaways

- 4–6 bullets.
````

### SequencePlayer data format

```ts
actors: { id: string; label: string; icon?: string }[]   // 2–5 actors; labels ≤ 14 chars
steps: {
  from?: string; to?: string   // actor ids (omit both for a note)
  label?: string               // text on the arrow, ≤ 38 chars, monospace
  say: string                  // caption + narration: 1–3 sentences, plain text, spoken aloud
  kind?: 'req' | 'res' | 'event' | 'error' | 'note' | 'self'
        // req=teal solid (default, an ask/message), res=green dashed (a reply),
        // event=purple (something happens: signal, trigger, async), error=red (objection, lost deal)
  over?: string | string[]     // notes: which actor(s) the note box spans (default: all)
}[]
```

Rules: 6–14 steps per walkthrough. `say` must be **plain text** (no markdown/HTML — it is read aloud).
Inside the `:steps`/`:actors` attributes, strings use single quotes; **never use apostrophes** in
those strings (write "it is", "do not", "the buyer budget") — an unescaped `'` breaks the page.
Never use double quotes inside the attribute.
Each lesson has **at least one** walkthrough; complex lessons may have 2.
**No blank lines inside a component tag** (markdown-it ends the HTML block at a blank line).
Avoid `{{ }}` in prose outside code blocks (Vue would interpolate it) — wrap in `::: v-pre` if needed.
Avoid a bare `<` followed by a letter or digit in prose (write "under 5" or `&lt;`), Vue parses it as a tag.

### Quiz format

`{ q, options, answer (0-based index), explain }`. 3–5 questions per lesson, preferably
**scenario-based** ("A prospect says X — what do you do next?") rather than definitions. `q`,
`options` and `explain` may contain simple inline HTML (`<em>`, `<code>`). Same quoting rule as
above: **no apostrophes**, no double quotes.

## 3. Curated videos (`<VideoEmbed>`)

* Only real, embeddable videos. **Every ID must pass** `node scripts/verify-videos.mjs <id>`
  (YouTube oEmbed). Use the exact title/author returned by the script.
* Prefer short, high-signal talks (Y Combinator, a16z, First Round, SaaStr, Lenny's Podcast clips,
  official conference talks). 0–1 per lesson; optional.
* If you cannot verify an ID, **omit the section** — the walkthrough is the lesson's video.

## 4. Writing style

* Audience: **software engineers** (frontend-heavy, but any developer) who are smart, skeptical of
  "sales-speak", and new to business. Bridge every new idea from something they already know.
* Second person, direct, concrete. Short paragraphs. Real templates, real email copy, real
  call scripts, real spreadsheets/formulas. Show the numbers.
* No fluff, no hype, no manipulative tactics. BD here means **creating mutual value**; honesty is a
  feature. Name the technique, show when **not** to use it.
* Lesson length: ~1,200–2,200 words of prose (excluding component data).
* Headings: `#` title once, then `##` sections (`###` sub-sections). No emojis in headings except the
  `▶ Walkthrough`, `🎬 Watch` conventions.
* Keelson canonical facts (keep consistent): Free up to 5 seats; Team $20/seat/month; Enterprise
  $45/seat/month list, annual, 50-seat minimum (volume/negotiated deals typically $35–40); ~80% gross margin;
  open-source SDKs, OpenFeature-compatible.
* Currency: USD. Keep numbers plausible and label rules of thumb as rules of thumb.

## 5. Module pages

* `index.md` — overview: one-line promise (blockquote), intro paragraph, "What you will learn"
  (bullets), "Why it matters for engineers", lesson table (`| # | Lesson | In one line |` with links
  using full paths like `/modules/02-markets/01-segmentation-icp`, plus a 🛠️ row for the workshop),
  "Prerequisites", "The workshop" teaser + `<WorkshopKit>`.
* `workshop.md` — the guided workshop: goal, time, `<WorkshopKit>` with its files, numbered steps
  (each with concrete instructions and an example of a good output), exercises with
  `::: details Example answer`, a self-review rubric table, "stretch goals", and a "what you
  practiced" recap. The templates themselves live in `workshops/NN-slug/` (see `workshops/SPEC.md`).

## 6. Acceptance

`npm run verify:lessons` and `npm run verify:videos` pass; `npm run docs:build` succeeds.
