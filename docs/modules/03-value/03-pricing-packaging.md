# Pricing & packaging

> After this lesson you can explain how a price is set, choose a value metric, design
> good-better-best tiers, handle discount requests with clear guardrails, and name the engineering
> work that makes any pricing model possible.

## Why it matters

A prospect's procurement lead says *"Your competitor is half the price."* A product manager asks
whether audit logs should be in the Team plan or only in Enterprise. Finance wants to raise prices
by 15% and asks you how hard it is to keep existing customers on the old price. A sales rep wants to
know if they can give a 35% discount to close by Friday.

These are all pricing and packaging questions. **Pricing** is how much you charge and per what unit.
**Packaging** is what goes into each plan. They are among the highest-leverage decisions a company
makes: a small, well-reasoned price change often moves profit more than months of feature work. And
almost every one of them lands on an engineer's desk eventually, as metering, entitlements or a
billing migration.

## Three ways to set a price

| Approach | How it works | Strength | Weakness |
| --- | --- | --- | --- |
| **Cost-plus** | Cost to serve + a margin | Simple, never sells below cost | Ignores value; software cost per customer is tiny, so it massively underprices |
| **Competitor-based** | Price near the alternatives | Easy to justify, low friction | Assumes they priced well; starts a race to the bottom |
| **Value-based** | A fraction of the value the customer gets | Captures what you are worth; scales with impact | Needs real knowledge of customer value (Lesson 1, Module 4) |

In practice, good pricing is **value-based, sanity-checked against competitors, with cost as a
floor**. A common rule of thumb is to aim to capture roughly 10–20% of the value you create: enough
to fund the business, little enough that the buyer's ROI is obvious. In Lesson 1, Keelson created
an estimated $17,000 a month of value for Acme Logistics after a haircut and charged $800. That
leaves plenty of room for the buyer, and says Keelson is not underpriced for that segment either.

::: tip 🌉 Engineering bridge
Cost-plus pricing is like sizing a server by its purchase price instead of by the load it must
carry. The useful question is never "what did this cost us to run?" but "what is it worth to the
workload?". Cost tells you the floor; value tells you the ceiling.
:::

## Choosing a value metric

The **value metric** is the unit you charge for: seats, API calls, projects, monthly active users,
GB stored. It is the single most important pricing decision, because it determines how revenue
grows with the customer. A good value metric:

1. **Tracks value**: when the customer gets more value, they use more of it.
2. **Is easy to understand and predict**: a buyer can estimate next year's bill.
3. **Grows with the customer**: expansion happens naturally.
4. **Is measurable and hard to game**: you can meter it reliably and customers cannot easily
   dodge it.

Candidates for Keelson:

| Metric | Tracks value? | Predictable? | Grows? | Gameable? | Verdict |
| --- | --- | --- | --- | --- | --- |
| Seats (engineers) | Fairly: more engineers, more releases | Very | With headcount | Shared logins | Good primary metric |
| Flag evaluations | Weakly: a polling SDK makes millions of calls | Poorly | Yes | Caching changes the bill | Bad: punishes the wrong thing |
| Client monthly active users | Well for consumer apps | Medium | With their traffic | Hard to game | Good as a secondary metric |
| Projects / environments | Weakly | Very | Slowly | Teams merge projects | Better as a tier limit |

Keelson's choice: **seats as the primary metric** and **client MAU as a generous tier limit**, so
very high-traffic customers pay more without punishing normal usage.

## Good-better-best tiers

Most SaaS products offer three tiers, because buyers like to compare and the middle option feels
safe. Each tier should serve a **different persona or company stage**, not just add random features.

| | Free | Team | Enterprise |
| --- | --- | --- | --- |
| **For** | Individuals, side projects | Teams shipping weekly | Organisations with security and compliance needs |
| **Price** | $0 | $20 / seat / month | $45 / seat / month list (volume pricing from $40), billed annually, 50-seat minimum |
| **Seats** | Up to 5 | Unlimited | Unlimited |
| **Client MAU included** | 50,000 | 1 million | Custom |
| **Key features** | Flags, kill switch, open-source SDKs | + percentage rollouts, targeting, 3 environments, integrations | + SSO (SAML), SCIM, audit log export, custom roles, 99.95% SLA |
| **Support** | Community | Email, next business day | Named contact, 4-hour response for critical issues |

Packaging principles at work:

- **Fences match personas.** SSO, SCIM, audit logs and SLAs are things *organisations* need, not
  individuals. Putting them in Enterprise means the people who pay are the people who need them.
  This pattern is so common that some engineers jokingly call it the "SSO tax".
- **The free tier is a trial, not a product.** It must be useful enough to adopt but should hit a
  natural limit (5 seats) when a team gets serious.
- **The middle tier is the default.** The Team plan should fit most companies that reach a buying
  decision.

### The enterprise plan and "contact us"

Enterprise prices are often not public, for honest reasons: needs vary (custom SLAs, data residency,
invoicing), contracts are negotiated, and the deal includes services like onboarding. But "contact
us" also adds friction. A good compromise is to publish a **"from" price** and the minimum, as in
the table above, so buyers can qualify themselves before they call.

## Anchoring and how prices are perceived

People judge prices relative to a reference point. That is **anchoring**. Used honestly, it helps
buyers understand value:

- **Anchor on value, not on cost.** Show the price next to the customer's own estimate of the
  outcome ("$800 a month against roughly $17,000 of protected revenue").
- **Show the Enterprise tier next to Team.** It makes the Team plan's scope clear, and makes the
  jump to Enterprise visible to those who need it.
- **Annual price as a monthly equivalent**, with the annual total stated clearly. Hiding the total
  is a dark pattern; do not.

The manipulative versions, such as fake "was" prices, countdown timers that reset, or decoy plans
nobody should buy, damage trust with technical buyers, who notice. Do not use them.

## Discounts and annual prepay

Discounts are a **trade**, not a gift. Every discount should buy something that has value for you:

| Give | Get (typical, rule of thumb) |
| --- | --- |
| About 15–20% (e.g. "two months free") | Annual prepayment instead of monthly |
| Another 5–10% | A multi-year commitment |
| 5–15% volume discount | A larger seat commitment upfront |
| A small concession | A public case study, a reference call, or a logo on your site |
| Nothing | "We need to hit our budget" without any change in scope or terms |

Most companies also set **guardrails**: for example, a rep may give up to 20% on their own, up to
30% with a manager, and anything beyond needs a deal desk or finance approval. Guardrails exist so
that discounts reflect value exchanged, not who negotiates hardest or which month it is. Module 8
covers the negotiation side in depth.

Why annual prepay matters so much: cash arrives up front (which funds growth), the customer is
committed for a year (lower churn), and both sides avoid twelve invoices.

## Raising prices

Prices should change as the product gets more valuable. Doing it without burning trust:

1. **Explain the why**: new features, more value, rising costs. Be specific.
2. **Give notice**: 60–90 days is a common minimum; check what contracts require.
3. **Grandfather or phase in**: keep existing customers on the old price for a period (often 6–12
   months) or until renewal.
4. **Offer a lock-in**: a lower price for those who renew annually now.
5. **Never surprise someone at renewal** with a number nobody mentioned.

## How engineers make pricing possible

Pricing is a product feature, and it has a backend:

- **Metering**: accurately counting the value metric (seats, MAU), idempotently, with an audit
  trail. A billing bug is a trust incident.
- **Entitlements**: a single service that answers "may this account use feature X, and how much of
  Y?". Hard-coding `if (plan === 'enterprise')` across the codebase makes every packaging change a
  migration.
- **Usage visibility**: dashboards, alerts at 80% of limits, and budget caps for usage models.
- **Grandfathering support**: multiple price versions coexisting, with plan versions stored per
  customer.
- **Experiments**: the ability to show different packaging to new sign-ups and measure conversion.

::: tip 🌉 Engineering bridge
An entitlements service is feature flags for the business. In fact many companies implement plan
gating with their feature-flag system. If you can gate a rollout to 10% of users, you can gate
audit logs to Enterprise accounts, and change that decision without a deploy.
:::

## ▶ Walkthrough

<SequencePlayer
  title="A pricing conversation that trades instead of caving"
  :actors="[
    { id: 'proc', label: 'Contoso proc.', icon: '🧾' },
    { id: 'ae', label: 'Keelson AE', icon: '💼' },
    { id: 'you', label: 'You (eng)', icon: '🧑‍💻' },
  ]"
  :steps="[
    { from: 'proc', to: 'ae', label: 'need 40% off, competitor is cheaper', kind: 'error', say: 'Contoso Retail procurement wants 120 Team seats and asks for forty percent off, saying a competitor quoted half the price.' },
    { from: 'ae', to: 'proc', label: 'what does their quote include?', say: 'The account executive does not react to the number. They ask what the competing quote includes and what Contoso needs.' },
    { from: 'proc', to: 'ae', label: 'no SSO, MAU cap 200k', kind: 'res', say: 'The competitor quote has no SSO and caps monthly active users at two hundred thousand. Contoso has nine hundred thousand.' },
    { from: 'ae', to: 'you', label: 'can they live with that cap?', say: 'The account executive asks you a technical question: what happens to Contoso if they exceed that cap?' },
    { from: 'you', to: 'proc', label: 'at 900k MAU that plan breaks', say: 'You explain plainly that at their traffic they would hit the cap in the first week and need a higher plan. You compare like with like.' },
    { from: 'ae', to: 'proc', label: 'anchor on value: 20k/mo saved', say: 'The account executive reminds procurement of the value their own engineers estimated: about twenty thousand dollars a month in avoided incidents.' },
    { from: 'ae', to: 'proc', label: 'offer: 17% for annual prepay', say: 'Then a trade, not a gift. Seventeen percent off, two months free, in exchange for paying annually up front.' },
    { from: 'proc', to: 'ae', label: 'more if 2-year term?', kind: 'res', say: 'Procurement asks whether a longer commitment gets more. It is a fair question and a sign the deal is real.' },
    { from: 'ae', to: 'proc', label: '+5% for 2 years, case study', say: 'Five percent more for a two-year term and a joint case study. Total twenty two percent, inside the rep guardrail, and every point bought something.' },
    { from: 'proc', to: 'ae', label: 'agreed, send the order form', kind: 'res', say: 'Contoso agrees. They got a better price, Keelson got cash up front, a two-year commitment and a reference. That is a discount done right.' },
  ]"
/>

## Common pitfalls

::: warning Cost-plus thinking
"It only costs us $2 a seat to run, so $20 is a lot" is the wrong frame. Price on value and the
alternatives; use cost only as the floor.
:::

::: warning Discounts without a trade
An unconditional discount teaches buyers that the list price is fiction and that pushing works.
Always ask for something in return, even something small.
:::

::: warning A value metric customers fear
If customers deliberately use your product less to save money (turning off SDKs, sharing logins),
your value metric punishes the behaviour you want. Change the metric.
:::

::: warning Plan logic scattered through the code
Hard-coded plan checks make every packaging change expensive and risky. Centralise entitlements
early; it is much cheaper than retrofitting.
:::

## Quiz

<Quiz :questions="[
  { q: 'A teammate proposes pricing Keelson per flag evaluation because it is easy to meter. What is the strongest objection?', options: ['It is too hard to count', 'It does not track value well and punishes customers for normal SDK behaviour, making bills unpredictable', 'Competitors do not do it', 'It would make prices too low'], answer: 1, explain: 'A good value metric tracks value, is predictable and grows with the customer. Evaluations depend on SDK polling and caching, not on value received.' },
  { q: 'A prospect asks for 25 percent off with no other change. What is the best response?', options: ['Accept immediately to close fast', 'Refuse any discussion of price', 'Ask what is driving the request, then offer a discount in exchange for something of value, such as annual prepay or a longer term', 'Offer 40 percent to build goodwill'], answer: 2, explain: 'Discounts are trades. Understand the driver, then exchange concessions for commitment, cash timing or references.' },
  { q: 'Where would most SaaS companies put SSO and audit log export in a good-better-best structure, and why?', options: ['Free tier, to attract individuals', 'Enterprise tier, because organisations with security and compliance needs are the ones who need and pay for them', 'Nowhere, they are not valuable', 'Randomly across tiers'], answer: 1, explain: 'Fences should match personas. Organisational control features belong where organisations buy.' },
  { q: 'Product wants to move audit logs from Team to Enterprise next quarter. Which engineering investment makes this least painful?', options: ['A central entitlements service with plan versions stored per customer', 'Adding more if statements on plan names', 'A new database', 'Rewriting the SDKs'], answer: 0, explain: 'Central entitlements with versioned plans let you change packaging and grandfather existing customers without touching feature code.' },
  { q: 'Finance plans a 15 percent price increase. Which approach best preserves trust?', options: ['Apply it silently at the next invoice', 'Announce with reasons, give 60 to 90 days notice, and keep existing customers on the old price until renewal', 'Raise it only for customers who complain least', 'Introduce it without telling sales'], answer: 1, explain: 'Explain the why, give notice and grandfather or phase in. Surprises at renewal destroy trust.' },
]" />

## Key takeaways

- Price on **value**, sanity-check against **competitors**, and use **cost as a floor**.
- The **value metric** is the most important pricing decision: it should track value, be
  predictable, grow with the customer and be hard to game.
- **Good-better-best** tiers work when each tier serves a different persona or stage; put
  organisational control features where organisations buy.
- **Discounts are trades** with guardrails; annual prepay is the most common and most useful one.
- Price increases need a reason, notice and grandfathering.
- **Metering and entitlements** are what make pricing changeable; they are real engineering work.
