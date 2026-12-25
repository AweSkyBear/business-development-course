# The business mental model

> Seven ideas that every other module builds on. Once they click, business conversations stop
> sounding like a foreign language and start sounding like system design.

## Why a mental model

When you learned to program, a few core ideas (state, functions, I/O, latency) made thousands of
details make sense. Business has the same kind of core. Most of the jargon you will meet is a
specific name for one of these seven ideas.

## 1. A business is a system that converts value into money

Strip away everything else and a company does three things:

1. **Creates value** for someone (your product solves a problem).
2. **Delivers** that value (they can find it, buy it, use it).
3. **Captures** part of that value as revenue (they pay, and it costs less to serve them than they pay).

Most business problems are a failure in one of the three. A great product nobody hears about is a
delivery problem. A popular free tool that cannot pay its bills is a capture problem. A
well-marketed product that people cancel after a month is a value problem.

::: tip 🌉 Engineering bridge
It is a pipeline with three stages, and like any pipeline, throughput is limited by the slowest
stage. Optimising capture (pricing) when value is the bottleneck is like caching a slow query that
returns the wrong data.
:::

## 2. Customers buy outcomes, not features

Nobody wants a feature flag. They want to **release on Friday without fear**, to **stop waking up
at 2 a.m.**, to **hit the launch date**. Features are the mechanism; outcomes are what people pay
for. You will translate features into outcomes in Module 3 and dig for outcomes in Modules 4 and 6.

| Feature (what it is) | Benefit (what it does) | Outcome (why anyone cares) |
| --- | --- | --- |
| Percentage rollouts | Release to 5% of users first | Bugs reach 5% of customers instead of 100% |
| Instant kill switch | Turn a feature off without a deploy | Incident time drops from hours to minutes |
| Audit log | See who changed what | Passes the SOC 2 audit the sales team needs |

## 3. Companies do not buy, people do

A "company decision" is a set of individual people, each with their own goals, fears and
incentives, who need to agree. The engineer who loves your tool is not the person who signs the
contract, and neither is the security reviewer who can block it. Module 2 maps these people (the
**buying committee**); Module 6 shows how to find and work with them.

## 4. Trust is the currency, and it compounds

Every interaction either deposits trust or withdraws it. Doing what you said you would, answering
honestly ("no, we do not support that"), and following up on time all deposit. Overpromising and
disappearing withdraw. Because trust leads to referrals, renewals and partnerships, it compounds
like interest, in both directions.

## 5. Everything is a funnel with conversion rates

Many people hear about you, fewer reply, fewer meet, fewer evaluate, fewer buy, fewer renew. Each
step has a conversion rate, and the overall result is their product. That gives you a powerful
habit: when results are bad, find the step that leaks, then fix that step.

<FunnelMath title="Try it: how much activity does a target really need?" :target="300000" :deal="15000" />

::: tip 🌉 Engineering bridge
You already think like this about product analytics: signup → activation → retention. A sales
pipeline is the same funnel, with humans at each step. Module 10 treats it as exactly that: a
state machine with measurable transitions.
:::

## 6. Unit economics decide what is sustainable

For each customer, there is a cost to acquire them (**CAC**) and a stream of profit they generate
over their lifetime (**LTV**). If LTV is not comfortably larger than CAC, growing faster just loses
money faster. This one comparison explains why some products are sold by self-serve signup, others
by a sales team, and others only through partners. Play with it:

<UnitEconomics title="Try it: does each customer pay for itself?" />

Module 3 explains every input properly.

## 7. Time horizons change behaviour

A sales rep with a quarterly quota, a BD lead building a two-year partnership, and a customer
success manager facing a renewal in six months will behave differently in the same meeting.
Neither is wrong; they are optimising for different horizons. When someone's behaviour puzzles you,
ask: *what are they measured on, and over what period?*

## ▶ Walkthrough

<SequencePlayer
  title="Value, delivery, capture: one customer end to end"
  :actors="[
    { id: 'co', label: 'Your company', icon: '🏢' },
    { id: 'user', label: 'Engineer user', icon: '🧑‍💻' },
    { id: 'buyer', label: 'VP Eng (buyer)', icon: '💼' },
    { id: 'money', label: 'Finance', icon: '💰' },
  ]"
  :steps="[
    { from: 'co', to: 'user', label: 'docs post: safer Friday deploys', kind: 'event', say: 'Delivery starts with reach. An engineer finds a blog post about safer Friday deploys, written by your team.' },
    { from: 'user', to: 'co', label: 'free tier signup', say: 'They sign up for the free tier. Acquiring this user cost you some content and some infrastructure, which is part of your CAC.' },
    { from: 'co', to: 'user', label: 'first flag in 10 minutes', kind: 'res', say: 'Value is created when they ship their first feature behind a flag in ten minutes. The product delivered an outcome, not just a feature.' },
    { from: 'user', to: 'buyer', label: 'we should roll this out', say: 'The user becomes a champion and tells their VP of Engineering. Companies do not buy, people do, and now two people care.' },
    { label: 'trust: incident avoided with the kill switch', over: ['user', 'buyer'], say: 'A bad release is switched off in seconds. That single moment deposits more trust than any sales pitch could.' },
    { from: 'buyer', to: 'co', label: 'annual Team plan, 40 seats', say: 'The VP buys an annual plan for forty seats. This is value capture: revenue that is a fraction of the value they get.' },
    { from: 'money', to: 'co', label: 'invoice paid', kind: 'res', say: 'Finance pays the invoice. Your gross profit from this customer starts paying back what it cost to acquire them.' },
    { from: 'co', to: 'co', label: 'LTV vs CAC check', say: 'If they stay three years, the lifetime value is many times the acquisition cost. That is a sustainable unit of business.' },
    { from: 'buyer', to: 'co', label: 'referral to a peer VP', kind: 'event', say: 'Trust compounds. The VP refers a peer at another company, which costs you almost nothing to acquire. The system feeds itself.' },
  ]"
/>

## Quiz

<Quiz :questions="[
  { q: 'A free developer tool has 100,000 happy users and is running out of money. Which stage of the value system is most likely broken?', options: ['Value creation', 'Delivery', 'Value capture', 'None, it just needs more users'], answer: 2, explain: 'People clearly get value and can find the tool, so the problem is turning some of that value into revenue: pricing, packaging or monetisation.' },
  { q: 'Which is an outcome rather than a feature or benefit?', options: ['Percentage-based rollouts', 'Release to 5 percent of users first', 'Incidents affect a fraction of customers and are resolved in minutes', 'A REST API for flags'], answer: 2, explain: 'An outcome describes the change in the customer world that they care about and would pay for.' },
  { q: 'Your outreach gets plenty of meetings but almost no deals. What does the funnel mental model suggest?', options: ['Send more outreach', 'Find the leaking step between meeting and deal and fix it', 'Lower the price immediately', 'Stop doing meetings'], answer: 1, explain: 'More volume pours more into a leaking step. Diagnose the stage with the poor conversion rate: qualification, demo, proposal or pricing.' },
  { q: 'Each customer costs 9,000 USD to acquire and generates 6,000 USD of gross profit over their lifetime. What happens if you double the sales team?', options: ['Profit doubles', 'Losses grow faster', 'Nothing changes', 'LTV increases automatically'], answer: 1, explain: 'Every new customer loses 3,000 USD, so acquiring more of them faster increases losses. Fix the unit economics first.' },
]" />

## Key takeaways

- A business **creates, delivers and captures value**; most problems are a failure in one stage.
- Customers buy **outcomes**, not features.
- **People** decide, not companies, and each person has their own incentives.
- **Trust** compounds, in both directions.
- Everything is a **funnel**: find the leaking step before adding volume.
- **Unit economics** (LTV vs CAC) decide whether growth is sustainable.

Next: [Module 01: BD Foundations](/modules/01-foundations/).
