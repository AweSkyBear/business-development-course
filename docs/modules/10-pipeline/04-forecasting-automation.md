# Forecasting & automating the boring parts

> After this lesson you can build an honest forecast with commit, best case and pipeline
> categories, measure how accurate it was, run a useful deal review, and automate alerts,
> enrichment and product signals with webhooks and small scripts.

## Why it matters

Three weeks before the end of the quarter the founder asks: *"What are we going to close?"* One
rep says "about $200k, feeling good". Another reads the weighted pipeline from the dashboard:
$143,500. A third lists four deals by name with the remaining steps for each. Only one of these
answers is a forecast.

Forecasting matters because companies make real decisions on it: hiring, spending, fundraising
timing. And much of the work that makes forecasts possible (logging activity, updating fields,
noticing when a free workspace starts to look like a buyer) is repetitive work a machine does
better. This is where engineers can give a sales team hours back every week.

## Forecast categories

A forecast is a **judgement per deal**, structured into categories. Common definitions:

| Category | Meaning | Typical evidence |
| --- | --- | --- |
| **Commit** | Will close this period; you would bet your credibility on it | Verbal yes, paper in procurement or legal, close date confirmed by the buyer, no open blockers |
| **Best case** | Could close this period if things go well | Proposal stage, buyer engaged, one or two known risks |
| **Pipeline** | Open and real, but unlikely this period | Earlier stages, or timing not confirmed |
| **Omitted** | Not counted this period | Stale, slipped, or closing next period |

The forecast you report is usually a pair: **commit** (the floor) and **commit + best case** (the
realistic ceiling). Categories are assigned by the deal owner and challenged in deal reviews.

## Weighted pipeline

The second method is mechanical:

```text
weighted pipeline = Σ (amount × stage probability)   for deals with close date in the period
```

| Deal | Stage | Amount | Probability | Weighted |
| --- | --- | --- | --- | --- |
| Acme Logistics — Enterprise | Negotiation | $48,000 | 80% | $38,400 |
| Contoso Retail — Enterprise | Proposal | $36,000 | 60% | $21,600 |
| Northwind Health — Team | Solution / POC | $14,400 | 40% | $5,760 |
| Fabrikam Bank — Enterprise | Discovery | $96,000 | 20% | $19,200 |
| **Total** | | **$194,400** | | **$84,960** |

Weighted pipeline is useful across many deals (the errors average out) and nearly useless for one:
Fabrikam will close at $96,000 or $0, never at $19,200. Use **both** methods and look at the gap.
If the rep commits Fabrikam but it is still in Discovery, either the stage is wrong or the commit is.

::: tip 🌉 Engineering bridge
This is the same as estimating a sprint. Weighted pipeline is the statistical estimate (velocity
times capacity); categories are the team judgement per ticket. You trust neither alone. And like
estimates, forecasts improve only if you **compare them to actuals** and look at the misses,
exactly as you would in a blameless retrospective.
:::

## Forecast accuracy

Measure it every period:

```text
forecast accuracy = 1 − |actual − forecast| ÷ forecast
```

If the commit was $100,000 and you closed $85,000, accuracy is 85%. Track it per period and per
person. Look at **direction** as well as size: consistently under-forecasting (sandbagging) and
consistently over-forecasting (happy ears) are both fixable habits. Also track **slippage**: deals
that were commit at the start of the period and moved to the next one. A slipped deal is often
the most informative data point in the review.

## Deal reviews

A deal review is a short, structured conversation about the few deals that matter, not a status
read-out of all of them. Pick deals that are large, in commit or best case, stale, or changed
category. Ask the same questions every time:

1. *"What did the buyer do since last week?"* (buyer actions, not ours)
2. *"What is the next step, with whom, on what date?"*
3. *"Who is the economic buyer, and when did we last speak to them?"*
4. *"What has to be true for this to close by the date, and what could stop it?"*
5. *"What is the evidence for this stage and this category?"*
6. *"What help do you need?"* (a technical call, an executive sponsor, a security document)

The tone is code review, not interrogation: the goal is to find the bug in the deal while it is
still cheap to fix. Engineers are often the right person to answer question 6.

## Automating the boring parts

Reps spend a large part of their week on admin. Most of it can be automated with tools you already
know. Start with the tasks that are frequent, rule-based and annoying.

| Task | Automation | Typical tools |
| --- | --- | --- |
| Log emails and meetings | Email/calendar sync into the CRM | Built-in CRM sync (configure exclusions for private mail) |
| Fill company data | Enrichment on account creation (size, industry, tech stack) | Enrichment APIs, CRM add-ons |
| Route new leads | Assign owner by territory, segment or round robin | CRM workflows, a webhook + script |
| Stale-deal nudges | Daily job: no activity in 21 days → task or chat message to owner | CRM workflows, cron + CRM API |
| Product signals | Usage events matching a PQL definition → alert with context | Product analytics webhooks, a small service |
| Weekly pipeline summary | Query CRM, post a summary to the team channel | CRM API + scheduled script |
| Call notes | AI note-taking that drafts summaries and next steps | Meeting assistants (see the caveat below) |

### Example: a PQL alert webhook

The PQL definition from [Module 09](/modules/09-partnerships/04-platform-devrel) becomes code.
Your product analytics or backend posts a usage event; a small handler checks the rule and posts
an alert to a sales channel in Slack through an incoming webhook.

```ts
// pql-webhook.ts: receives workspace usage events and posts a PQL alert to Slack.
import { createHmac, timingSafeEqual } from 'node:crypto'

interface UsageEvent {
  eventId: string
  workspaceId: string
  workspaceName: string
  domain: string
  activeUsers: number
  prodEvaluations7d: number
  signals: Array<'pricing_view' | 'sso_docs_view' | 'seat_limit_hit'>
}

const seen = new Set<string>() // use Redis or a DB table in production

function verify(body: string, signature: string, secret: string): boolean {
  const expected = createHmac('sha256', secret).update(body).digest('hex')
  return signature.length === expected.length && timingSafeEqual(Buffer.from(signature), Buffer.from(expected))
}

function isPql(e: UsageEvent): boolean {
  return e.activeUsers >= 3 && e.prodEvaluations7d > 0 && new Set(e.signals).size >= 2
}

export async function handle(req: Request): Promise<Response> {
  const body = await req.text()
  if (!verify(body, req.headers.get('x-signature') ?? '', process.env.WEBHOOK_SECRET!)) {
    return new Response('bad signature', { status: 401 })
  }
  const event = JSON.parse(body) as UsageEvent
  if (seen.has(event.eventId)) return new Response('duplicate', { status: 200 })
  seen.add(event.eventId)

  if (isPql(event)) {
    await fetch(process.env.SLACK_WEBHOOK_URL!, {
      method: 'POST',
      headers: { 'content-type': 'application/json' },
      body: JSON.stringify({
        text: `PQL: ${event.workspaceName} (${event.domain}): ${event.activeUsers} users, ` +
          `${event.prodEvaluations7d} prod evaluations in 7d, signals: ${event.signals.join(', ')}`,
      }),
    })
  }
  return new Response('ok', { status: 200 })
}
```

The same patterns as any webhook apply: verify the signature, handle duplicates idempotently,
respond fast, keep secrets in environment variables. Note what the alert contains: workspace and
usage context, no personal data beyond what the rep needs. In a real setup you would also upsert
the account in the CRM through its API and create a task for the owner, so the signal is not lost
in a busy channel.

### AI note-taking: useful, with care

Meeting assistants that record, transcribe and summarise calls save real time and produce better
CRM notes. They also record people. Before using one: **tell participants and get consent** at the
start of the call (some jurisdictions require all-party consent for recording), check where
recordings and transcripts are stored and for how long, make sure the vendor terms and your DPA
cover it, and never record a call where the customer has said no. Review AI summaries before they
go into the CRM; they confidently invent next steps that nobody agreed to.

## Dashboards: the key eight metrics

A pipeline dashboard should answer "are we going to hit the number, and where is the system
slow?" Eight metrics cover most of it. The workshop builds all of them from a CSV.

| # | Metric | Formula |
| --- | --- | --- |
| 1 | **Open pipeline** | Σ amount of open deals closing this period |
| 2 | **Weighted pipeline** | Σ amount × probability |
| 3 | **Coverage** | Open pipeline ÷ remaining target |
| 4 | **Win rate** | Won ÷ (won + lost), closed in the period |
| 5 | **Average deal size** | Σ won amount ÷ won count |
| 6 | **Sales cycle** | Median days from created to closed, won deals |
| 7 | **Sales velocity** | Opportunities × win rate × ACV ÷ cycle days |
| 8 | **Stale deals** | Count (and value) of open deals with no activity in 21+ days |

Add breakdowns by **source** and **stage** when you have enough deals for them to mean something.

## ▶ Walkthrough

<SequencePlayer
  title="Product signal to automated alert to rep action"
  :actors="[
    { id: 'app', label: 'Keelson app', icon: '⚙️' },
    { id: 'hook', label: 'PQL service', icon: '🪝' },
    { id: 'slack', label: 'Sales channel', icon: '💬' },
    { id: 'rep', label: 'Keelson AE', icon: '🧑‍💻' },
  ]"
  :steps="[
    { from: 'app', to: 'app', label: 'seat limit hit at Acme workspace', kind: 'self', say: 'A free Acme Logistics workspace tries to invite a fourth user and hits the seat limit. Someone also viewed the SSO docs yesterday.' },
    { from: 'app', to: 'hook', label: 'POST usage event (signed)', kind: 'event', say: 'The product backend posts a signed usage event to the PQL service with the workspace id, active users and recent signals.' },
    { from: 'hook', to: 'hook', label: 'verify, dedupe, check rule', kind: 'self', say: 'The service verifies the signature, drops duplicates by event id, and checks the rule: three or more users, production use, two or more buying signals.' },
    { from: 'hook', to: 'slack', label: 'PQL alert with context', kind: 'event', say: 'The rule matches. An alert with usage context goes to the sales channel, and a task is created in the CRM for the account owner.' },
    { from: 'slack', to: 'rep', label: 'notification: Acme is a PQL', kind: 'event', say: 'The account executive sees the alert, opens the account, and reads the usage history and the existing Acme opportunity.' },
    { from: 'rep', to: 'app', label: 'check: which team, which flags', kind: 'req', say: 'Before writing, the rep checks what the team is actually doing: three production flags on the checkout page. That shapes the message.' },
    { from: 'rep', to: 'rep', label: 'helpful email: SSO + rollout tips', kind: 'self', say: 'The rep writes a short, helpful note to the workspace admin about SSO on the Enterprise plan and progressive rollout of the checkout flag. No demo request.' },
    { label: 'admin replies: we need 25 seats, SSO', over: ['rep', 'app'], say: 'The admin replies the same day asking for pricing for twenty five seats with SSO. The opportunity moves to Qualified with source PQL.' },
    { from: 'rep', to: 'hook', label: 'weekly: PQL to opp conversion', kind: 'req', say: 'Each week the team checks how many PQL alerts became opportunities, and tunes the rule if alerts are too noisy or too rare.' },
  ]"
/>

## Common pitfalls

::: warning Forecasting from feelings
"Feeling good about it" is not a category. Every commit needs evidence the buyer provided: a date,
a verbal yes, paper in process.
:::

::: warning Automating a broken process
Automating a messy stage model produces messy data faster. Fix definitions and required fields
([lessons 1](/modules/10-pipeline/01-pipeline-stages) and [3](/modules/10-pipeline/03-crm-hygiene))
before building workflows on them.
:::

::: warning Alert fatigue
A PQL channel with 80 alerts a day is muted by Wednesday. Tune the rule until alerts are rare and
actionable, and measure alert-to-opportunity conversion.
:::

::: warning Recording without consent
Recording calls without telling participants can be illegal and always damages trust. Ask at the
start, every time, and respect a no.
:::

## Quiz

<Quiz :questions="[
  { q: 'A rep puts a $96,000 Fabrikam deal in commit for this quarter, but it is still in Discovery with no economic buyer identified. What should happen in the deal review?', options: ['Accept the commit, the rep knows the account', 'Challenge it: either the stage or the category is wrong, and ask for the buyer evidence', 'Count it at the weighted value of $19,200 in commit', 'Remove it from the CRM'], answer: 1, explain: 'Category and stage must be consistent with evidence. A Discovery-stage deal without an economic buyer rarely belongs in commit.' },
  { q: 'Last quarter the team committed $120,000 and closed $90,000. What was forecast accuracy?', options: ['75 percent', '90 percent', '133 percent', '25 percent'], answer: 0, explain: '1 minus 30,000 divided by 120,000 is 0.75, so 75 percent. The direction, over-forecasting, is also worth discussing.' },
  { q: 'Your PQL webhook sometimes receives the same event twice and the sales channel gets duplicate alerts. What is the right fix?', options: ['Ask the product team to stop retrying', 'Store processed event ids and skip events already handled', 'Post alerts only once a day', 'Remove signature verification to speed it up'], answer: 1, explain: 'Webhooks are usually delivered at least once. Idempotent handling with stored event ids is the standard fix.' },
  { q: 'A rep wants to start using an AI note-taker on all customer calls tomorrow. What must happen first?', options: ['Nothing, it is just notes', 'Tell participants and get consent, check storage and retention, and confirm vendor terms cover customer data', 'Only enable it for large deals', 'Hide it from the customer to keep the conversation natural'], answer: 1, explain: 'Recording people requires consent and clear data handling. AI summaries should also be reviewed before going into the CRM.' },
]" />

## Key takeaways

- Forecast with **categories** (commit, best case, pipeline, omitted) and with **weighted pipeline**;
  investigate the gap between them.
- Measure **forecast accuracy** and **slippage** every period, and review misses like a blameless
  retrospective.
- Run **deal reviews** with the same evidence-based questions every week, on the deals that matter.
- Automate frequent, rule-based work: **sync, enrichment, routing, stale nudges, PQL alerts,
  summaries**, with normal webhook hygiene (signatures, idempotency, secrets).
- Use AI note-taking only with **consent and clear data handling**; keep the dashboard to the
  **eight metrics** that answer "will we hit it, and where are we slow?"
