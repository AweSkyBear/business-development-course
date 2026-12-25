# SPEC — Module 09: Partnerships & Ecosystems

Parent: [../../../SPEC.md](../../../SPEC.md) · Authoring rules: [../../SPEC.md](../../SPEC.md) ·
Workshop kit: [`workshops/09-partnerships`](../../../workshops/SPEC.md)

## Objectives

After this module the learner can:

- Name the main partner types (technology/integration, channel/reseller, referral, agency/SI, OEM,
  strategic alliance, co-marketing), describe the value exchange in each, and pick the right one
  for a goal.
- Run a partnership through its lifecycle (identify, qualify, negotiate, launch, operate, review)
  with explicit fit criteria and a review cadence.
- Choose, scope and launch an integration partnership: customer overlap, ecosystem size, data
  access, build vs partner-build, auth, sync, webhooks and maintenance ownership.
- Explain how resellers, distributors, VARs, MSPs and SIs make money (margins, deal registration),
  how channel conflict arises, and how cloud and app marketplaces work at a high level.
- Treat an API and its developer experience as a product and a distribution channel, and measure
  developer-led growth (time to first hello world, activation, team conversion).

## Lessons

| File | Must cover | Walkthrough(s) |
| --- | --- | --- |
| `index.md` | Overview page | — |
| `01-partner-types.md` | Partner type table with value exchange; fit criteria (customer overlap, strategic alignment, capability, incentives, executive sponsor); partnership lifecycle (identify → qualify → negotiate → launch → operate → review); partnership one-pager; when *not* to partner; bridge: partnerships as API contracts between organisations | A partnership lifecycle: Keelson and a frontend agency, from intro to quarterly review |
| `02-integration-partnerships.md` | Why integrations drive retention and distribution; choosing partners (overlap, ecosystem size, data value); build vs partner-build vs third-party; scoping (auth/OAuth, data sync direction, webhooks, rate limits, versioning, maintenance ownership, support routing); partner program tiers; co-selling motions; metrics (integration adoption, retention lift, influenced/sourced pipeline) | Keelson x a CI/CD vendor ("Shipyard CI") integration from idea to launch |
| `03-channels-marketplaces.md` | Resellers, distributors, VARs, MSPs, SIs; margins and discounts (rules of thumb, hedged); deal registration; channel conflict and rules of engagement; cloud marketplaces (AWS, Azure, Google Cloud: listings, private offers, committed-spend drawdown, fees: hedged, check current terms); app marketplaces (Shopify, Salesforce AppExchange, Slack, Atlassian) | A deal transacted through a cloud marketplace private offer (Fabrikam Bank) |
| `04-platform-devrel.md` | API-as-product; platform strategy (aggregator vs ecosystem, extensions); developer-led / bottom-up adoption; DevRel (content, community, docs, SDKs, sample apps); developer experience as BD; open source as distribution (open core link to Module 03); metrics (time to first hello world, activation, PQLs, team conversion) | A developer goes from docs to a paying team |
| `workshop.md` | Guided workshop (see below) | — |

## Workshop — `workshops/09-partnerships`: "A partnership proposal"

The learner picks a product (their own, their employer's, or Keelson) and produces a partnership
proposal for one partner:

- `partner-scorecard.csv` — score 5–10 candidate partners on weighted fit criteria; pick one.
- `partnership-one-pager.md` — the proposal: why us, why them, why now, value exchange, joint
  customer story, scope, success metrics, asks, 90-day plan.
- `integration-scoping.md` — technical scope for an integration partnership: use cases, auth,
  data flows, webhooks, ownership, support, launch checklist.

Steps: list candidates → score → pick → write the value exchange → scope the integration → define
metrics and review cadence → self-review with rubric. Model answers use Keelson x Shipyard CI.

## Videos

Optional. Only include if `node scripts/verify-videos.mjs <ID>` passes. None required.
