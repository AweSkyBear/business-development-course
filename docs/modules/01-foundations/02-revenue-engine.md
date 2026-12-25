# The revenue engine: marketing, sales, BD, success

> After this lesson you can draw how a software company turns attention into recurring revenue,
> name who owns each stage and metric, and explain why people in sales behave the way they do.

## Why it matters

An account executive asks you to "jump on a quick call, it is a commit deal for the quarter". A
marketing manager wants a technical blog post because "we need more MQLs". A customer success
manager escalates a bug because "this account renews in 60 days and they are a churn risk". Three
people, three vocabularies, three urgencies, and all of them are talking about the same thing: the
**revenue engine**.

If you cannot see the engine, these requests look like random interruptions. Once you can see it,
you know which stage each request comes from, what metric the person is measured on, and how much
your help is worth. That is the difference between being *pulled into* business conversations and
*choosing* where you add the most value.

## The engine in one picture

Every software company that sells to businesses runs some version of this pipeline:

| Stage | What happens | Typical owner | Metric they live by |
| --- | --- | --- | --- |
| **Attract** | People discover the product: content, ads, events, docs, word of mouth, open-source SDKs | Marketing, DevRel | Traffic, sign-ups, **MQLs** |
| **Qualify** | Someone checks the lead is a real fit and has a real need | SDR / BDR | Meetings booked, **SQLs** |
| **Win** | Discovery, demo, proof of concept, proposal, negotiation | AE, with an SE | **Pipeline**, win rate, **bookings** |
| **Onboard** | The customer gets live and sees first value | Onboarding / CS / SE | Time to value, activation |
| **Retain and expand** | Adoption grows, contract renews, more seats or products are added | CS, account manager | Gross retention, **NRR** |

A few definitions you will hear every day:

| Term | Meaning |
| --- | --- |
| **MQL** (marketing-qualified lead) | A lead that matches marketing's criteria, e.g. a work email from a target-sized company that downloaded a guide and visited the pricing page. |
| **SQL** (sales-qualified lead) | A lead a human has spoken to and confirmed is worth a sales conversation. |
| **Pipeline** | The total value of open opportunities, usually weighted by stage. |
| **Bookings** | The value of contracts signed in a period. |
| **ARR** (annual recurring revenue) | The yearly value of all active subscriptions. A company at $2M ARR earns roughly $2M a year if nothing changes. |
| **NRR** (net revenue retention) | Revenue this year from last year's customers, divided by last year's revenue from them. Above 100% means existing customers grow faster than they churn. |

::: tip 🌉 Engineering bridge
The revenue engine is a **data pipeline with stages and conversion rates**. Each stage has an
owner, an input queue, a transformation and an output. Like any pipeline, throughput is limited by
the slowest stage, data gets lost at handoffs, and you cannot optimise what you do not instrument.
You will build the dashboard for it in Module 10.
:::

## The roles, in the order a lead meets them

- **Marketing** creates demand and positions the product. In developer-tool companies this
  includes docs, tutorials, conference talks and the open-source presence.
- **SDR / BDR** (sales or business development representative) is usually a junior role that
  qualifies inbound leads and does outbound prospecting. Their job ends when a qualified meeting is
  booked for an AE.
- **AE** (account executive) owns the opportunity from first meeting to signed contract. They carry
  the **quota**.
- **SE** (sales or solutions engineer) is the AE's technical partner: discovery of the technical
  environment, demos, proofs of concept, security questionnaires. Lesson 3 is about this role.
- **CS** (customer success manager) owns the customer after signature: onboarding, adoption,
  renewal and often expansion.
- **BD / partnerships** sits slightly to the side: it builds the channels, integrations and
  strategic relationships that feed the engine (Module 9).

In a 10-person startup one founder plays all of these roles. In a 1,000-person company each is a
team with its own manager, tooling and metrics. The stages are the same either way.

## Four motions that feed the engine

A **motion** is the repeatable way a company acquires customers. Most companies run two or three at
once, with one dominant.

| Motion | How a customer arrives | Typical deal size | Example for Keelson |
| --- | --- | --- | --- |
| **Inbound** | They find you (search, content, referral) and raise their hand | Small to mid | A staff engineer reads a Keelson blog post on safe rollouts and books a demo |
| **Outbound** | You find them first and start the conversation | Mid to large | An SDR emails a VP Engineering at Contoso Retail after they post 12 frontend job openings |
| **Product-led (PLG)** | They use the product for free or cheaply, then convert or expand | Starts tiny, grows | A team installs the open-source SDK, signs up for the free tier, hits the seat limit |
| **Partner-led** | Another company brings them: integration, reseller, marketplace | Varies | A Vercel or Netlify integration surfaces Keelson to teams already deploying there |

The motions are not rivals; they are combined. A common developer-tool pattern is **product-led
sales**: the product creates thousands of free sign-ups, and a sales team watches usage signals
(for example "more than 15 active users at the same company domain") to decide which accounts
deserve a human conversation about the Enterprise plan.

## Land and expand, and the bowtie

The classic funnel picture ends at "closed won". For a subscription business that is misleading,
because most of the money arrives **after** the first contract. Keelson might *land* one team of 10
engineers on the Team plan at $20 per seat per month ($2,400 a year), then *expand* to 80 seats on
Enterprise two years later. The landing deal is the cheap ticket to the expensive relationship.

The **bowtie model** (popularised by Winning by Design) fixes the picture by drawing the funnel and
then its mirror image:

```
 Awareness → Education → Selection →  COMMIT  → Onboarding → Impact → Growth
   (narrows: acquire the customer)    (knot)    (widens: grow the customer's value)
```

The left side narrows as you qualify out; the knot is the signature; the right side widens as the
customer gets value, renews, expands and refers. The model forces two useful questions: *who owns
the right-hand side?* and *does our sales process set the customer up for impact, or just for
signature?*

::: info Real-world example
Slack and Atlassian are well-known examples of companies where adoption by individual teams came
first and larger company-wide contracts followed. Both publicly describe a bottom-up, land-and-expand
approach. The lesson for engineers: product quality and the developer experience are part of the
revenue engine, not separate from it.
:::

## How a deal flows through the org

Here is a mid-sized Keelson deal at Northwind Health, with the work done at each handoff:

1. **Marketing** runs a webinar on "progressive delivery in regulated environments". A frontend lead
   from Northwind attends and downloads the checklist. Lead score passes the MQL threshold.
2. **SDR** calls and emails within 24 hours, confirms they have 40 frontend engineers and a painful
   release process, and books a meeting. The lead becomes an SQL and an **opportunity** is created in
   the CRM.
3. **AE** runs discovery: what is the pain, who decides, what is the budget, what is the timeline.
   The opportunity enters the **pipeline** at $38,000 a year.
4. **SE** runs a technical discovery and a tailored demo, then a two-week proof of concept with
   written success criteria (Module 7).
5. **Security and procurement** at Northwind send a questionnaire and redline the contract. AE, SE
   and legal respond.
6. **Signature.** The AE gets credit for **$38,000 in bookings**; company ARR rises by the same.
7. **CS** onboards three teams, tracks weekly active users and schedules a quarterly business review.
   Twelve months later Northwind renews and adds 30 seats: NRR goes up.

Every arrow in that list is a **handoff**, and handoffs are where context dies. The SE re-asks the
questions the AE already asked; CS learns about the promises made in the sale only when the customer
complains. A short written handoff note at each step is one of the cheapest high-value habits in
the whole engine.

## Use the numbers: how much traffic does a target need?

Revenue engines are planned backwards from a target. Suppose Keelson wants $600,000 in new bookings
this year from outbound, with an average deal of $30,000. The calculator below works back from
target to weekly activity. Change the win rate from 25% to 15% and watch the volume needed at the
top explode; that is why everyone cares so much about qualification.

<FunnelMath :target="600000" :deal="30000" :win="25" :oppRate="50" :meetingRate="40" :replyRate="8" :weeks="46" />

Module 10 goes deep on this math. For now, the point is that every stage's conversion rate
multiplies through the whole engine.

## Comp plans: why people behave the way they do

Engineers are often puzzled by sales behaviour: the end-of-quarter urgency, the push for multi-year
deals, the reluctance to spend time on small accounts. Most of it is explained by the **comp plan**.

| Term | Meaning | Example |
| --- | --- | --- |
| **Quota** | The bookings target for a period | AE quota: $800,000 new ARR per year |
| **OTE** (on-target earnings) | Base salary + variable pay if quota is hit exactly | $200,000 OTE = $100,000 base + $100,000 variable |
| **Split** | Base to variable ratio | 50/50 for AEs is common; SEs are often around 70/30 or 80/20 (rule of thumb) |
| **Accelerator** | Higher commission rate above 100% of quota | 1.5x rate on every dollar past quota |
| **Clawback** | Commission returned if the customer churns or does not pay early on | Customer cancels in month 3, commission is recovered |

With those numbers, the AE earns roughly 12.5 cents for every dollar of new ARR they book
($100,000 / $800,000). A $10,000 deal and a $100,000 deal often take similar effort, so rational
AEs spend their time on bigger deals. Quarters end on a fixed date, so deals "slip" or get pulled
forward with discounts. If expansion revenue is credited to CS rather than the AE, the AE has less
reason to care what happens after signature.

None of this makes salespeople bad actors. It makes them **people responding to incentives**, just
like engineers responding to sprint velocity or on-call load. When you understand someone's comp
plan, you can predict their requests and negotiate your time honestly.

::: tip 🌉 Engineering bridge
A comp plan is an **objective function**. Like any optimisation target, it produces exactly the
behaviour it rewards, including unintended behaviour (Goodhart's law). If you have ever seen a team
game a "tickets closed" metric, you already understand why a company that pays only on bookings
gets deals that churn.
:::

## ▶ Walkthrough

<SequencePlayer
  title="A lead travels through the Keelson revenue engine"
  :actors="[
    { id: 'lead', label: 'Lead (Dana)', icon: '🙋' },
    { id: 'mkt', label: 'Marketing', icon: '📣' },
    { id: 'sdr', label: 'SDR', icon: '📞' },
    { id: 'ae', label: 'AE + SE', icon: '🤝' },
    { id: 'cs', label: 'CS', icon: '🌱' },
  ]"
  :steps="[
    { from: 'lead', to: 'mkt', label: 'reads blog, downloads guide', kind: 'event', say: 'Dana, a frontend lead at Northwind Health, reads a Keelson post about safe rollouts and downloads a release checklist. Marketing now has her work email.' },
    { from: 'mkt', to: 'mkt', label: 'lead score passes: MQL', kind: 'self', say: 'Her company size, job title and a visit to the pricing page push her lead score over the threshold. She becomes a marketing qualified lead.' },
    { from: 'mkt', to: 'sdr', label: 'route MQL within 24h', say: 'The lead is routed to an SDR. Speed matters here, because interest decays quickly after someone raises their hand.' },
    { from: 'sdr', to: 'lead', label: 'call: is this a real need?', say: 'The SDR asks a few qualifying questions: team size, current release process, how painful rollbacks are. Dana confirms two incidents last quarter.' },
    { from: 'sdr', to: 'ae', label: 'SQL + meeting + handoff note', say: 'The SDR books a meeting and writes a handoff note so the account executive does not re-ask everything. Dana is now a sales qualified lead and an opportunity in the CRM.' },
    { from: 'ae', to: 'lead', label: 'discovery, demo, POC', say: 'The AE leads discovery, the sales engineer runs a tailored demo and a two week proof of concept with written success criteria.' },
    { from: 'lead', to: 'ae', label: 'security review + redlines', kind: 'error', say: 'Northwind security sends a questionnaire and legal pushes back on liability terms. This stage adds three weeks and is where many deals stall.' },
    { from: 'lead', to: 'ae', label: 'signed: 38k USD per year', kind: 'res', say: 'The contract is signed. The AE records thirty eight thousand dollars in bookings, and company ARR goes up by the same amount.' },
    { from: 'ae', to: 'cs', label: 'handoff: goals and promises', say: 'The AE and SE hand the account to customer success with the original goals, the success criteria and every promise made during the sale.' },
    { from: 'cs', to: 'lead', label: 'onboard, measure adoption', say: 'Customer success gets three teams live and tracks weekly active users against the goals Dana set during discovery.' },
    { from: 'lead', to: 'cs', label: 'renews and adds 30 seats', kind: 'res', say: 'A year later Northwind renews and expands. That expansion is why net revenue retention can exceed one hundred percent.' },
    { label: 'right side of the bowtie pays for the left', over: ['lead', 'cs'], say: 'Most of the lifetime value arrived after the first signature. The engine only works if every stage, including the ones after the sale, does its job.' },
  ]"
/>

## Common pitfalls

::: warning Thinking the engine ends at "closed won"
In subscription software, the first contract is often the smallest. A company that celebrates
signatures but ignores onboarding builds a leaky bucket: high bookings, low NRR, and a sales team
that must replace churned revenue before it can grow.
:::

::: warning Confusing activity metrics with outcomes
MQLs, meetings booked and demos given are inputs. Bookings, ARR and NRR are outcomes. Optimising
inputs alone produces lots of meetings with people who never buy. When someone asks for your help,
ask which outcome it moves.
:::

::: warning Judging sales behaviour without knowing the comp plan
"Why is the AE pushing for a three-year deal?" often has a boring answer: multi-year deals or
upfront payment are rewarded. Ask, politely and early. Understanding incentives lets you push back
on bad deals without sounding naive.
:::

::: warning Losing context at handoffs
Every handoff is a lossy serialisation. If the SE does not know what the AE promised, or CS does
not know why the customer bought, the customer pays the price. Insist on a written handoff note.
:::

## Quiz

<Quiz :questions="[
  { q: 'Keelson signs a new customer at 24,000 USD per year in March. In which metric does the AE most directly get credit?', options: ['MQLs', 'Bookings', 'NRR', 'Pipeline coverage'], answer: 1, explain: 'A signed contract counts as <em>bookings</em> for the period, and the AE quota is usually measured on bookings. ARR also rises, but NRR is about existing customers.' },
  { q: 'An AE asks you to spend two days on a custom demo for a prospect worth 6,000 USD per year, at the very end of the quarter. What is the most useful first response?', options: ['Refuse, small deals are not worth engineering time', 'Agree immediately, revenue is revenue', 'Ask what the deal is expected to grow into and what exactly the demo must prove, then propose the smallest demo that proves it', 'Escalate to your manager'], answer: 2, explain: 'Understanding the expected expansion and the decision the demo supports lets you size your effort honestly. Land and expand means a small first deal can be worth a lot, or not.' },
  { q: 'Keelson had 1,000,000 USD of ARR from a cohort last year. This year those same customers pay 1,150,000 USD after some churn and lots of seat expansion. What is the NRR?', options: ['85%', '100%', '115%', 'Cannot tell without new bookings'], answer: 2, explain: 'NRR compares revenue from the same customers year over year: 1.15M divided by 1.0M is 115%. New customers are excluded by definition.' },
  { q: 'A developer installs the open-source Keelson SDK, uses the free tier for months, and the company later buys an Enterprise plan after usage grows. Which motion started this deal?', options: ['Outbound', 'Product-led', 'Partner-led', 'Field marketing'], answer: 1, explain: 'The product itself created the first touch and the expansion signal. Sales may have closed the Enterprise contract, but the motion was product-led.' },
  { q: 'Customer success keeps discovering that customers were promised features that do not exist. Where in the engine is the most likely root cause?', options: ['Lead scoring', 'The handoff from sales to customer success', 'The pricing page', 'The SDR script'], answer: 1, explain: 'Promises made during the sale are lost or never recorded at the sales to CS handoff. A written handoff note with goals and commitments fixes most of it.' },
]" />

## Key takeaways

- The revenue engine is a staged pipeline: **attract → qualify → win → onboard → retain and expand**,
  each with an owner and a metric.
- Companies combine **inbound, outbound, product-led and partner-led** motions; developer tools often
  run product-led sales.
- In subscription businesses most value arrives after signature: **land and expand**, drawn as the
  **bowtie**.
- Know the metrics: **MQL, SQL, pipeline, bookings, ARR, NRR**, and who owns each.
- **Quota and OTE** explain most sales behaviour; incentives are objective functions.
- **Handoffs** are where context dies; written handoff notes are cheap and powerful.
