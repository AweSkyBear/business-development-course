# Competitive landscape & positioning

> After this lesson you can map the real alternatives a customer is weighing, including doing
> nothing and building it themselves, write a positioning statement, and build an honest battlecard.

## Why it matters

A prospect at Acme Logistics listens politely to your Keelson demo and then says: *"This is nice,
but honestly, we could build this ourselves in a sprint. It is just an `if` statement and a config
file."* Another prospect asks: *"How are you different from LaunchDarkly?"* A third says nothing at
all, and three months later you learn they decided to "revisit next year".

Those are three different competitors: **build-in-house**, a **direct competitor**, and the
**status quo**. For developer tools, the last two win far more often than any rival vendor. If your
competitive thinking starts and ends with a feature comparison against the market leader, you are
preparing for the wrong fight.

## Who you actually compete with

| Type | What it is | Keelson example | How often it wins |
| --- | --- | --- | --- |
| **Status quo** | Keep doing what they do now | Deploy, pray, roll back by redeploying | Very often: inertia is free and familiar |
| **Build in-house** | Their engineers build a version | Env vars plus a JSON config in S3, a homegrown admin page | Very often with engineering buyers |
| **Direct competitor** | Another product solving the same problem the same way | Other hosted feature-flag platforms, such as LaunchDarkly, or open-source tools like Unleash and Flagsmith | Sometimes, mostly in active evaluations |
| **Indirect competitor** | A different product that solves the same problem differently, or a bundled feature | Flags built into a hosting platform or an experimentation suite; canary deploys in the CI/CD tool | Often, because it is "already paid for" |
| **Different priority** | Something else entirely gets the budget and attention | Migrating to a new design system this quarter | Constantly, and invisibly |

The most important column is the last one. Your job in competitive work is not to prove you have
more features. It is to understand **what the customer would do if you did not exist**, and why your
option is better *for them* than that.

::: tip 🌉 Engineering bridge
The customer is running a **build vs buy vs do-nothing decision**, the same one you make about
libraries every week. You would not adopt a dependency just because it has more features than a
competitor; you weigh it against writing 50 lines yourself and against not solving the problem yet.
Customers reason the same way. Argue against all three options, not just the other vendor.
:::

## Taking "we will build it" seriously

Engineers selling to engineers must handle build-in-house honestly, because sometimes the prospect
is right. A basic boolean flag *is* an `if` statement. The question is what the full system costs
over time. A fair comparison:

| Capability | Weekend version | What teams discover later |
| --- | --- | --- |
| Boolean on/off | Env var or JSON file | Needs a redeploy or cache flush to change |
| Percentage rollout | Hash user ID mod 100 | Consistent bucketing across services and SDKs |
| Targeting rules | A few `if` conditions | Non-engineers want to edit them safely |
| Audit trail | Git history | Auditors want who/what/when in a readable export |
| Kill switch under incident | Manual config change | Must work in seconds, from a phone, when the deploy pipeline is broken |
| Stale flag cleanup | Nobody does it | Hundreds of dead flags become tech debt |
| Maintenance | "Free" | An ongoing owner, on-call, upgrades |

The honest pitch is a cost comparison, not a mockery of their engineers: *"You can absolutely build
the first version in a sprint. In our experience the cost shows up later, in targeting, audit and
cleanup. Roughly, if two engineers spend 20% of their time maintaining it, that is more than the
license for 60 seats. If you only need boolean flags for one app, building it may be the right call."*

That last sentence matters. When build-in-house really is the better option, saying so earns trust
and often brings the customer back when their needs grow.

## The competitive matrix

A matrix compares alternatives on the criteria **the customer** cares about, not on your longest
feature list. Pick 5 to 8 criteria from discovery, then be honest about scores.

| Criterion (for a mid-market React team) | Keelson | Market-leader flag platform | Open-source, self-hosted | Build in-house | Status quo |
| --- | --- | --- | --- | --- | --- |
| Time to first flag in production | Hours | Hours | Days (hosting setup) | Weeks | n/a |
| Frontend SDK quality and bundle size | Strong (frontend focus) | Strong | Varies | Whatever you build | n/a |
| Enterprise controls (SSO, audit, approvals) | Enterprise plan | Very strong | Limited / paid tiers | Must build | None |
| Breadth (mobile, server, many languages) | Weaker (web-first) | Very strong | Good | Only what you need | n/a |
| Price for 60 seats | ~$14k–$32k / year | Check current published pricing | Hosting + staff time | Staff time | Incident cost |
| Data control / self-hosting | Hosted only | Hosted | Full control | Full control | n/a |

Two rules make a matrix credible. First, **show the rows where you lose** (Keelson is weaker on
mobile and does not self-host). Second, **never publish claims about a competitor you have not
verified**: pricing and features change, and a wrong claim in front of a technical buyer destroys
your credibility instantly. Phrase uncertain cells as "check current pricing" or leave them out.

## Positioning: the frame around your product

Positioning is deciding **what context makes your product's value obvious**. April Dunford's book
*Obviously Awesome* is the standard practical guide; her method starts not with your features but
with the competitive alternatives, and works forward:

1. **Competitive alternatives:** what would customers do if you did not exist?
2. **Unique attributes:** what do you have that those alternatives lack?
3. **Value:** what does that enable for the customer (with proof)?
4. **Target customers:** who cares most about that value?
5. **Market category:** what frame makes all of the above obvious?

A simple positioning statement template built on that order:

```
For [target customers] who [situation / problem],
unlike [main competitive alternative],
[product] is a [market category]
that [key value, with proof].
```

For Keelson:

```
For product engineering teams of 15 to 150 frontend developers shipping several times a week,
unlike home-grown flag systems that need redeploys and lack an audit trail,
Keelson is a release platform built for frontend teams
that lets any engineer roll out, target and kill a change in seconds,
with a 4 KB SDK and an audit log your compliance team can export.
```

Notice that the main alternative named is **build in-house**, not the market leader. Against the
market leader, Keelson might position on frontend focus and simpler pricing; against home-grown
systems, on time saved and audit. Different alternatives, different emphasis, same product. That is
why positioning starts with alternatives.

## Battlecards

A battlecard is a one-page cheat sheet for one competitor or alternative, used by anyone on a call.
Keep it short enough to read in two minutes:

```
BATTLECARD: Build in-house                      Updated: 2026-11 · Owner: SE team

When you hear it:  "We could build this in a sprint."
Who says it:       Staff engineers, architects (often the strongest engineers)
Where we win:      Targeting, audit export, kill switch during incidents, stale-flag cleanup
Where they win:    Simple boolean needs, one app, strict self-hosting requirements
Questions to ask:  "Who would own it after the first version?"
                   "How would you prove to an auditor who changed a flag last quarter?"
                   "What happens if you need to kill a feature while CI is down?"
Proof:             Northwind Health replaced an in-house system; audit prep down from 2 days to 1 hour
Landmines:         Never mock their engineers or their current system
Walk away if:      They need only on/off flags for a single app and have no compliance needs
```

Battlecards rot quickly. Give each one an owner and an "updated" date, and refresh it after every
lost deal to that alternative. Win/loss notes in the CRM (Module 10) are the raw material.

## Being honest about competitors

Talking about competitors is where trust is easiest to lose. Some rules that keep you credible:

- **Never trash a competitor.** Describe the trade-off: "They are very strong on mobile and server
  SDKs; we focus on frontend teams and are simpler to adopt."
- **Ask what they like about the alternative** before explaining your difference. You will learn
  their real criteria.
- **Concede where you lose.** Buyers who hear you admit a weakness believe your strengths more.
- **Refer out when it is a bad fit.** "If you need on-prem, an open-source self-hosted option is a
  better match. Happy to talk again if that changes." This is the same honest disqualification as
  in Module 1.

::: info Real-world example
Many developer-tool companies publish "X vs Y" comparison pages. The ones engineers trust tend to
acknowledge where the competitor is stronger and link to the competitor's docs. Pages that claim a
clean sweep on every row tend to be dismissed as marketing. Read a few comparison pages in your own
category and notice which ones you believe.
:::

## ▶ Walkthrough

<SequencePlayer
  title="Handling a we could build it ourselves conversation"
  :actors="[
    { id: 'you', label: 'You (SE)', icon: '🧑‍💻' },
    { id: 'arch', label: 'Acme architect', icon: '🏗️' },
    { id: 'lead', label: 'Eng manager', icon: '🙋' },
  ]"
  :steps="[
    { from: 'arch', to: 'you', label: 'we could build this in a sprint', kind: 'error', say: 'The Acme architect says a feature flag is just an if statement and a config file, and his team could build it in a sprint.' },
    { from: 'you', to: 'arch', label: 'agree: v1 is easy. what would it do?', say: 'You agree that a first version is easy, and ask what it would need to do. You want his criteria, not a debate.' },
    { from: 'arch', to: 'you', label: 'on/off flags, maybe % rollout', kind: 'res', say: 'He lists boolean flags and maybe percentage rollouts. Nothing about audit or targeting yet.' },
    { from: 'you', to: 'lead', label: 'who changes flags during incidents?', say: 'You ask the engineering manager who flips flags during an incident, and how they would prove who changed what for an audit.' },
    { from: 'lead', to: 'you', label: 'support + PMs too, and SOC 2 audit', kind: 'res', say: 'The manager says support and product managers need to toggle flags, and their SOC 2 audit asks for change history. That changes the scope.' },
    { from: 'you', to: 'arch', label: 'cost table: build vs buy vs wait', say: 'You walk through an honest table: admin UI, permissions, audit export, cleanup and ongoing ownership, compared with the license for their sixty seats.' },
    { from: 'arch', to: 'you', label: 'fair. but what about lock-in?', kind: 'error', say: 'The architect accepts the cost argument but raises lock-in. That is a real concern, so you answer it directly.' },
    { from: 'you', to: 'arch', label: 'OpenFeature SDK + export API', say: 'You show that Keelson supports the OpenFeature standard and has a full export API, so leaving later is a migration, not a rewrite.' },
    { from: 'you', to: 'lead', label: 'if only booleans for 1 app: build it', say: 'You add that if they only ever needed boolean flags for a single app, building it would be reasonable. That honesty lands well.' },
    { label: 'agree a 2-week POC against their criteria', over: ['you', 'lead'], say: 'They agree to a two week proof of concept judged on their own criteria: audit export, non engineer access, and a kill switch under one minute.' },
  ]"
/>

## Common pitfalls

::: warning Only competing against the market leader
Most deals for developer tools are lost to "we will build it" or "not now". Prepare for those first.
:::

::: warning Feature-count matrices
A matrix with 40 rows where you win 38 convinces nobody. Use the customer's criteria, and show where
you lose.
:::

::: warning Unverified claims about competitors
One wrong statement about a competitor's pricing or features, in front of an engineer who has used
it, ends your credibility for the rest of the deal.
:::

::: warning Positioning by adjectives
"Fast, simple, powerful" describes every product. Positioning names an alternative, a unique
attribute and a provable value for a specific customer.
:::

## Quiz

<Quiz :questions="[
  { q: 'A staff engineer says: We could build this ourselves in a sprint. What is the best first response?', options: ['Explain why their team would fail', 'Agree that a first version is easy and ask what it would need to do, who would use it and who would own it', 'Offer a big discount', 'Move on to the demo and ignore it'], answer: 1, explain: 'Acknowledging the truth and asking about requirements surfaces the hidden costs (audit, access, ownership) in their own words.' },
  { q: 'A prospect asks how Keelson compares with a market-leading competitor on mobile SDKs, where Keelson is weaker. What do you say?', options: ['Keelson is better at everything', 'Concede that the competitor is stronger on mobile, explain that Keelson focuses on web frontend teams, and ask how important mobile is for them', 'Say you have not heard of that competitor', 'Promise a mobile SDK next quarter'], answer: 1, explain: 'Honest concessions build credibility, and the follow-up question tells you whether the weakness even matters for this customer.' },
  { q: 'In an April Dunford style positioning exercise, where do you start?', options: ['With the list of features', 'With the competitive alternatives: what customers would do if you did not exist', 'With the market category name', 'With the price'], answer: 1, explain: 'Obviously Awesome starts from competitive alternatives, then unique attributes, value, target customers and finally the market category.' },
  { q: 'A prospect needs on-premise installation, which Keelson does not offer. What is the most honest and useful move?', options: ['Say on-prem is coming soon', 'Suggest an open-source, self-hosted alternative may fit better, and leave the door open if requirements change', 'Ignore the requirement and continue the evaluation', 'Claim hosted is always more secure'], answer: 1, explain: 'Referring out when you are not a fit preserves trust and often brings the customer back later. Pretending wastes everyone time and damages reputation.' },
  { q: 'Your battlecard against build-in-house was last updated 18 months ago. What should you do?', options: ['Keep using it, the arguments do not change', 'Give it an owner, refresh it from recent win and loss notes, and date it', 'Delete it', 'Ask marketing to make it longer'], answer: 1, explain: 'Battlecards decay as products and competitors change. An owner, a date and input from recent deals keep them accurate.' },
]" />

## Key takeaways

- Your real competitors are usually the **status quo** and **build in-house**, then direct and
  indirect competitors, and other priorities competing for budget.
- Handle "we will build it" with an **honest total-cost comparison**, and admit when building is
  the right call.
- Build a **competitive matrix on the customer's criteria**, show where you lose, and never publish
  unverified claims.
- **Positioning** starts from competitive alternatives (April Dunford, *Obviously Awesome*) and
  names a target, a unique attribute and a provable value.
- **Battlecards** are short, owned, dated and refreshed from win/loss data; honesty about
  competitors is a selling point.
