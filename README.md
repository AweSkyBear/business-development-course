# Business Development for Technical People

A free, hands-on course that takes software engineers (especially frontend developers) from
"I just write the code" to finding customers, running discovery calls, giving demos that win,
negotiating, building partnerships and growing accounts.

**13 modules · ~60 pages · 11 hands-on workshops · a go-to-market capstone.**
Every lesson combines **text**, an **animated narrated walkthrough** (the course's built-in video),
**interactive calculators** where numbers matter, a **quiz** and progress tracking.

| # | Module | Workshop |
| --- | --- | --- |
| 00 | Start Here — how to learn, your BD toolkit, the business mental model | — |
| 01 | BD Foundations — what BD is, the revenue engine, technical roles, the engineer's advantage | map your company's revenue engine |
| 02 | Markets & Customers — segmentation, ICP, buying committees, TAM/SAM/SOM, competition | ICP and market map |
| 03 | Value & Business Models — value props, business models, pricing, unit economics | model a product's economics |
| 04 | Customer Discovery — jobs-to-be-done, interviews, synthesis, validation | five interviews and a synthesis |
| 05 | Prospecting & Outreach — lead sources, research & signals, cold outreach, sequences, intros | 20-account outreach campaign |
| 06 | Discovery Calls & Qualification — first meetings, questioning, MEDDICC, mutual action plans | role-play and score a call |
| 07 | Technical Selling — demos, POCs & pilots, solution design, RFPs & security reviews | demo script and POC plan |
| 08 | Proposals, Pricing & Negotiation — business cases, objections, negotiation, contracts | proposal & negotiation simulation |
| 09 | Partnerships & Ecosystems — partner types, integrations, channels & marketplaces, platforms & DevRel | a partnership proposal |
| 10 | Pipeline, CRM & Metrics — stages, funnel math, CRM hygiene, forecasting & automation | pipeline dashboard |
| 11 | Relationships & Account Growth — exec communication, networking, account management, expansion | an account plan |
| 12 | Capstone — a go-to-market plan and pitch for a developer product | GTM plan + pitch |

## For learners

1. Open the published site (see *Deploy* below) and start at **Start Here**.
2. Workshop templates live in [`workshops/`](workshops). Copy a kit into a **private** folder,
   Notion page or Google Drive before filling it in — never commit real customer data to a public repo.

## Run the site locally

```bash
npm install
npm run docs:dev        # http://localhost:5173
```

Other scripts: `npm run docs:build`, `npm run docs:preview`, `npm run verify:lessons`
(checks every lesson exists and has its walkthrough, quiz and takeaways), `npm run verify:videos`
(checks every embedded YouTube ID still exists).

## Deploy for free

### GitHub Pages (already wired up)

1. Push this folder to a **public** GitHub repository (branch `main`).
2. Repo **Settings → Pages → Build and deployment → Source: GitHub Actions**.
3. Push to `main`. [`.github/workflows/deploy-docs.yml`](.github/workflows/deploy-docs.yml) builds with
   the correct base path and publishes to `https://<user>.github.io/<repo>/`. Workshop links point to
   your repo automatically.

### Alternatives

* **Cloudflare Pages / Vercel / Netlify**: build command `npm run docs:build`, output
  `docs/.vitepress/dist`, env `NODE_VERSION=24`, plus `COURSE_REPO=https://github.com/<user>/<repo>`.

## Specs & contributing

The course is spec-driven. Start with [SPEC.md](SPEC.md) (master spec & curriculum); each part has its own SPEC:

* Site, components & authoring guide → [docs/SPEC.md](docs/SPEC.md)
* Workshop kit conventions → [workshops/SPEC.md](workshops/SPEC.md)
* One per module → `docs/start/SPEC.md`, `docs/modules/NN-*/SPEC.md`, `docs/reference/SPEC.md`

The curriculum's single source of truth is [`docs/.vitepress/course.ts`](docs/.vitepress/course.ts).
