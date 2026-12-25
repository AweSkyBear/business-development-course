# Partner types & partnership models

> After this lesson you can name the main kinds of business partnership, explain what each side
> gets out of each one, judge whether a candidate partner is a real fit, and run a partnership
> through a lifecycle instead of a handshake.

## Why it matters

Someone forwards you an email: *"Hi, we are a 40-person frontend agency and our clients keep asking
about feature flags. Could we partner?"* A week later a CI/CD vendor's product manager asks whether
your team would "build an integration together". Then a large consultancy wants to "add you to our
technology alliance program". All three use the word *partner*. They mean three completely
different things, with different economics, different work for your team and different odds of
ever producing a customer.

Partnerships are one of the most misunderstood parts of business development. They are easy to
start (a friendly call, a logo on a website) and hard to make productive. Most partnerships that
fail do not fail loudly; they just quietly produce nothing while everyone keeps saying "we should
do more together". This lesson gives you a vocabulary, a fit test and a lifecycle so you can tell
the difference early.

## What a partnership actually is

A useful working definition:

> **A partnership is a repeated exchange of value between two companies, where each side gets
> something it could not get as cheaply on its own.**

"Repeated" matters: a one-off sponsorship is a purchase, not a partnership. "Value for each side"
matters: if you cannot write down what the partner gets, they will not do any work, no matter how
enthusiastic the kickoff call was. "Could not get as cheaply on its own" matters: partnerships are
expensive to coordinate, so they only make sense when the alternative (build it yourself, hire,
advertise) is more expensive.

## The seven partner types

| Type | What happens | You get | They get | Engineering involvement |
| --- | --- | --- | --- | --- |
| **Technology / integration** | Your products connect (API, plugin, webhook) | Distribution inside their user base, stickier customers | A more complete product, less churn | High: build and maintain the integration |
| **Channel / reseller** | They sell your product, often with their own paper | Reach into accounts you cannot cover | Margin on each sale, a broader catalogue | Low to medium: enablement, provisioning |
| **Referral** | They send you leads; you pay a fee or return the favour | Warm, pre-qualified leads | Referral fee (rule of thumb: 10–20% of first-year revenue) or goodwill | Low: tracking links, deal attribution |
| **Agency / SI** | They implement your product inside client projects | Deployed, successful customers; influence on tool choice | Billable services, expertise to sell | Medium: training, certification, sandbox access |
| **OEM / embed** | They ship your product inside theirs, often unbranded | Volume revenue without customer acquisition | A capability they did not have to build | High: multi-tenancy, white-labelling, SLAs |
| **Strategic alliance** | Big, multi-part agreement (often with a large platform) | Credibility, co-selling, sometimes investment | A strategic gap filled, a story for their customers | Varies: often deep integration + roadmap alignment |
| **Co-marketing** | Joint webinars, content, events, case studies | Audience and credibility | Fresh content, a share of your audience | Low: maybe a demo or a technical blog post |

Two things are worth noticing. First, the types combine: a strong technology partnership usually
includes co-marketing and, later, co-selling. Second, the engineering cost is very uneven. A
referral program needs a tracking link; an OEM deal can need a whole multi-tenant, white-label
version of your product. Find out which one you are being asked for before anyone says yes.

::: tip 🌉 Engineering bridge
A partnership is an **API contract between two organisations**. The partner type is the interface
(what is exchanged), the value exchange is the payload, and the fit criteria are input validation.
Like any public API, the expensive part is not the first call; it is versioning, support and
keeping both sides compatible for years. Design the contract before you ship the integration.
:::

## Value exchange: write it down

Before any partnership goes further than a call, fill in this table. If a cell stays empty, that
is the most important thing you have learned.

| | Keelson | Northstar Studio (agency) |
| --- | --- | --- |
| **What we give** | Partner discount for client projects, certification, a sandbox, leads from customers who want implementation help | Recommends Keelson in client tech stacks, implements it, gives feedback from 30+ client projects |
| **What we get** | New customers that arrive already implemented; field feedback | A differentiator ("we ship safely with progressive delivery"), billable rollout work, referral leads |
| **How we measure it** | Partner-sourced ARR, number of client teams live | Billable hours on Keelson projects, leads received |
| **What it costs us** | ~2 days of solutions-engineer time per quarter, a shared Slack channel | Training time for 6 developers, sales time to pitch it |

The last row is the one people forget. Partnerships consume your scarcest resources: engineering
time, executive attention and sales focus.

## Partner fit criteria

Use a weighted scorecard, the same way you scored accounts against your ICP in
[Module 02](/modules/02-markets/01-segmentation-icp). These criteria work for most partner types:

| Criterion | Question | Weight (example) |
| --- | --- | --- |
| **Customer overlap** | Do they serve the same ICP? How many shared customers or prospects? | 25% |
| **Strategic alignment** | Does this partnership help both companies' current priorities? | 20% |
| **Incentive** | Do their people (sellers, PMs, consultants) earn or win anything by working with you? | 20% |
| **Capability** | Can they actually deliver: API quality, consultants, sales coverage? | 15% |
| **Executive sponsor** | Is there a named leader on their side who cares? | 10% |
| **Effort and risk** | Engineering cost, brand risk, dependency risk | 10% |

Score each 1–5, multiply by weight, compare candidates. The exact weights are a judgement call; the
point is to make the judgement explicit so you can argue about it. The workshop kit includes this
scorecard as a CSV.

::: info Real-world example
Large platforms run formal partner programs with published tiers and requirements, for example
Salesforce AppExchange, the AWS Partner Network and Atlassian Marketplace. The structure varies,
but they share a pattern: partners earn more benefits (co-marketing, co-selling access, listing
prominence) as they prove more joint customers and certified people. The platform is running its
own fit scorecard on you.
:::

## The partnership lifecycle

Partnerships that work move through recognisable stages, each with an exit criterion. Treat them
like a pipeline (you will build real pipelines in [Module 10](/modules/10-pipeline/01-pipeline-stages)).

| Stage | What you do | Exit criterion |
| --- | --- | --- |
| **1. Identify** | List candidates from customer data ("which tools do our customers use?"), win/loss notes, inbound requests | A shortlist of 5–10 with a hypothesis for each |
| **2. Qualify** | Discovery call with the partner: their goals, their customers, their incentives | Value exchange table filled in, a named sponsor on each side |
| **3. Negotiate** | Agree scope, economics (fees, margins, revenue share), commitments, term and exit | Signed partner agreement or written MOU with owners and dates |
| **4. Launch** | Build or certify, enable their team, announce, first joint customers | First 3 joint customers or deals in pipeline |
| **5. Operate** | Regular syncs, shared pipeline, co-marketing calendar, support routing | Metrics reported monthly |
| **6. Review** | Quarterly business review: keep, invest more, or wind down | A decision, written down |

Stage 6 is the one almost nobody does. Partnerships accumulate. Two years later you have 40
"partners", a partners page full of logos, and nobody can say which ones produce anything. A
quarterly review with the honest option to **wind down** is what keeps the portfolio healthy.

### Questions for the qualify call

Use these on the first real call with a potential partner (they mirror the discovery questions in
[Module 06](/modules/06-qualification/02-questioning)):

1. *"What made you reach out now? What is happening on your side?"*
2. *"Who are your best customers, and how many of them are frontend teams of 20+ engineers?"*
3. *"How do your sellers or consultants get paid? What would make them bring us up?"*
4. *"What would success look like for you in six months, in numbers?"*
5. *"Who on your side would own this day to day? Who would sponsor it?"*
6. *"What partnerships have you tried before that did not work, and why?"*

Question 3 is the one that saves the most time. If their people earn nothing from mentioning you,
they will not mention you, whatever the agreement says.

## When not to partner

Say no, or "not yet", when:

- **You do not have a repeatable sale yet.** A partner cannot sell what you cannot sell. Fix your
  own motion first; partners amplify, they do not create.
- **The value exchange is one-sided.** If they get a free integration and you get "exposure", it is
  a feature request with a press release.
- **The cost is hidden in engineering.** An OEM deal that needs a white-label, single-tenant build
  can consume a team for a year.
- **There is no owner.** A partnership without a named owner on both sides is already dead.

## ▶ Walkthrough

<SequencePlayer
  title="A partnership lifecycle: Keelson and a frontend agency"
  :actors="[
    { id: 'you', label: 'Keelson BD', icon: '🧑‍💻' },
    { id: 'agency', label: 'Northstar', icon: '🏢' },
    { id: 'client', label: 'Agency client', icon: '🛒' },
    { id: 'exec', label: 'Keelson CEO', icon: '💼' },
  ]"
  :steps="[
    { from: 'agency', to: 'you', label: 'inbound: can we partner?', kind: 'event', say: 'Northstar Studio, a forty person frontend agency, emails Keelson. Several of their clients have asked about feature flags.' },
    { from: 'you', to: 'you', label: 'identify: check overlap in CRM', kind: 'self', say: 'Before replying, you check the CRM. Four current Keelson customers list Northstar as their agency. That is real customer overlap, not a guess.' },
    { from: 'you', to: 'agency', label: 'qualify call: goals, incentives', say: 'On the qualify call you ask how their consultants are paid and what success looks like. They bill rollout work and want a differentiator for e-commerce clients.' },
    { label: 'value exchange table filled in', over: ['you', 'agency'], say: 'Together you fill in the value exchange: Keelson gets implemented customers and field feedback, Northstar gets billable work, training and referral leads.' },
    { from: 'you', to: 'exec', label: 'ask: approve partner terms', say: 'You bring a one page proposal to your CEO: a partner discount, two days of solutions engineer time per quarter, and a referral fee for sourced deals.' },
    { from: 'exec', to: 'you', label: 'approved, review in 2 quarters', kind: 'res', say: 'The CEO approves, with a condition: a review after two quarters with the option to wind down.' },
    { from: 'you', to: 'agency', label: 'negotiate: MOU with owners', say: 'You agree a short written memorandum with named owners, a referral fee, deal registration rules and a ninety day launch plan.' },
    { from: 'you', to: 'agency', label: 'launch: training + sandbox', say: 'Launch means enablement. You train six of their developers and give them a sandbox account for client demos.' },
    { from: 'agency', to: 'client', label: 'recommends Keelson in a project', kind: 'event', say: 'Two weeks later Northstar proposes progressive delivery with Keelson in a new project for Contoso Retail.' },
    { from: 'client', to: 'you', label: 'signs Team plan, 60 seats', kind: 'res', say: 'Contoso Retail signs for sixty seats. The deal is registered as partner sourced, so Northstar gets its referral fee.' },
    { label: 'operate: monthly sync, shared pipeline', over: ['you', 'agency'], say: 'You hold a monthly sync with a shared list of open opportunities and a co-marketing calendar.' },
    { from: 'you', to: 'exec', label: 'review: 3 deals, keep and invest', say: 'At the two quarter review the numbers show three sourced deals and one case study. The decision is written down: keep, and co-host a webinar next quarter.' },
  ]"
/>

## Common pitfalls

::: warning Logo partnerships
Announcing a partnership is not the same as having one. If there is no value exchange, no owner
and no metric, the partnership is a logo on two websites. Ask "what will be different in 90 days?"
before you announce anything.
:::

::: warning Ignoring the partner's incentives
Agreements do not sell; people do. If the partner's sellers are paid on their own product and get
nothing for including you, the agreement is irrelevant. Design for their incentive first.
:::

::: warning Saying yes to every inbound request
Inbound partnership requests feel like validation. Run them through the same scorecard as outbound
candidates. Many inbound requests are other companies looking for free distribution.
:::

::: warning No exit clause
Partnerships without an end date or review point never end, even when they produce nothing. Agree
a review date and a polite way out at the start, when both sides are optimistic.
:::

## Quiz

<Quiz :questions="[
  { q: 'A large consultancy wants Keelson in its technology alliance program. Their consultants are paid on billable hours, and none of their current projects involve frontend release tooling. What is the most important open question?', options: ['Which logo size to use on the partners page', 'What would make their consultants actually recommend Keelson, and in which projects', 'Whether to offer them a bigger discount', 'How quickly the announcement can go out'], answer: 1, explain: 'Without an incentive and a real use case for their people, the partnership will produce nothing. Logos and discounts come later, if at all.' },
  { q: 'A partner asks Keelson to ship a white-label version of the product inside their developer portal, sold under their brand. Which partner type is this, and what should you check first?', options: ['Referral: check the referral fee', 'Co-marketing: check the webinar date', 'OEM or embed: check the engineering cost of multi-tenancy, white-labelling and SLAs', 'Channel: check the reseller margin'], answer: 2, explain: 'Shipping your product inside theirs, under their brand, is an OEM deal. The hidden cost is usually engineering, so scope that before negotiating price.' },
  { q: 'Two quarters after launch, a technology partnership has produced zero joint customers and one blog post. Both teams still like each other. What does a good lifecycle tell you to do?', options: ['Keep it going and hope it picks up', 'Hold the review, look at the metrics honestly, and decide to fix, reduce or wind down', 'Announce it again with a new press release', 'Add more partners to compensate'], answer: 1, explain: 'The review stage exists for exactly this moment. A written decision, including winding down, keeps your partner portfolio healthy.' },
  { q: 'You are scoring two candidate partners. A has a huge user base but almost no overlap with your ICP. B is smaller but 30 percent of its customers are frontend teams of 20 or more engineers. Which scores higher on the criterion that usually matters most?', options: ['A, because size always wins', 'B, because customer overlap with your ICP is what turns into deals', 'They score the same', 'Neither, overlap is not a fit criterion'], answer: 1, explain: 'Customer overlap is usually the heaviest-weighted criterion. A smaller partner whose customers match your ICP beats a giant whose customers do not.' },
]" />

## Key takeaways

- A partnership is a **repeated exchange of value** where each side gets something it could not get
  as cheaply alone. If you cannot write down what each side gets, stop.
- The seven partner types (**technology, channel, referral, agency/SI, OEM, strategic alliance,
  co-marketing**) have very different economics and engineering costs.
- Score candidates on **customer overlap, alignment, incentives, capability, sponsor and effort**;
  incentives are the most often ignored.
- Run partnerships through a **lifecycle** (identify, qualify, negotiate, launch, operate, review)
  with exit criteria at each stage.
- Build in a **review and an exit** from day one; most failed partnerships fail silently.
