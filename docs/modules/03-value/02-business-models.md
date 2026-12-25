# Business models: SaaS, usage, services, open core

> After this lesson you can recognise the business model behind any software product, explain its
> margins and revenue predictability, and predict what kind of sales and BD motion it needs.

## Why it matters

Your company announces that it is "moving to usage-based pricing". Or a partner proposes a revenue
share. Or your side project gets its first enterprise inquiry and you have to decide between a
monthly subscription, a one-off licence and a consulting contract. Each of those is a business model
decision, and each one changes what you build, who you sell to, how you sell, and how much money
actually reaches the bank.

A **business model** is the answer to three questions: *who pays, for what unit, and how often?*
Get those three right and the pricing page, the sales team and even the architecture start to make
sense. Get them wrong and no amount of sales effort compensates.

## The main models

| Model | How you charge | Typical gross margin (rule of thumb) | Revenue predictability | Well-known examples |
| --- | --- | --- | --- | --- |
| **Subscription (flat or tiered)** | Fixed fee per month or year per plan | 75–85% | High | Many small SaaS tools |
| **Seat-based** | Per user per month | 75–85% | High, grows with headcount | Slack, GitHub, Atlassian products |
| **Usage-based** | Per unit consumed (API calls, GB, compute) | 50–75% (you pay for the infrastructure) | Medium to low; varies with customer traffic | AWS, Twilio, Snowflake |
| **Hybrid** | Platform fee or seats + metered usage | 65–80% | Medium-high: a floor plus upside | Datadog (per host plus usage-priced products) |
| **Transactional** | Fee or percentage per transaction | Varies widely; you often pass costs through | Medium; tied to customer volume | Stripe (per-payment fees) |
| **Services / consulting** | Time and materials or fixed-price projects | 25–45% | Low; you must resell every project | Consultancies and agencies |
| **Open core** | Free open-source core, paid proprietary or hosted features | 70–85% on the paid part | Medium-high once converted | GitLab, Grafana Labs |
| **Marketplace** | Take rate on transactions between two other parties | High on net revenue, but net revenue is a small slice of volume | Medium | Upwork, Airbnb, app stores |
| **Freemium / product-led** | Free tier, paid upgrades triggered by usage or team size | Like the paid model underneath, minus the cost of free users | Medium; large top of funnel, low conversion | Figma, Notion, Slack |

Three caveats. Margins are rules of thumb for healthy companies, not targets. Many real products
mix several models. And "freemium" and "product-led" describe a **go-to-market motion** more than a
charging model: a product-led company still charges per seat or per unit underneath.

::: tip 🌉 Engineering bridge
Pricing models map onto infrastructure billing you already know. Seat-based is a reserved instance:
predictable, paid whether used or not. Usage-based is on-demand: you pay for what you consume and
the bill moves with traffic. Hybrid is a savings plan: a committed baseline plus metered overage.
Every trade-off you weighed for your cloud bill, your customers weigh for yours.
:::

## Margin and predictability: the two axes that matter

Two properties drive how investors and finance teams value a business.

**Gross margin** is revenue minus the direct cost of delivering it (hosting, third-party APIs,
support, payment fees), divided by revenue. Software with near-zero marginal cost earns high
margins. Services do not, because every extra dollar of revenue needs another hour of a person.
That is why a dollar of SaaS revenue is usually valued much higher than a dollar of consulting
revenue: more of it is kept, and it scales without hiring.

**Predictability** is how confidently you can forecast next year's revenue from today's customers.
A customer on a three-year seat contract is almost a bond. A usage customer might double or halve
their bill next quarter depending on their own traffic. Predictable revenue lets you hire ahead of
growth; unpredictable revenue forces you to be cautious.

| | High predictability | Low predictability |
| --- | --- | --- |
| **High margin** | Seat or subscription SaaS: the classic "good business" | Pure usage SaaS on cheap infrastructure |
| **Low margin** | Long managed-services contracts | Project consulting, one-off licences |

Usage-based models trade some predictability for two strong advantages: a **low barrier to start**
(a customer can begin at a few dollars) and **automatic expansion** (when the customer grows, so
does your revenue, without a sales conversation). That is why many infrastructure companies choose
them despite the forecasting pain.

## How the model shapes the BD motion

The business model decides how much each customer is worth, and that decides how much human effort
you can afford to spend winning them. A rule of thumb many SaaS companies use:

| Annual contract value (ACV) | Affordable motion | What it looks like |
| --- | --- | --- |
| Under about $5,000 | **Self-serve / product-led** | Sign up, credit card, docs, in-app prompts; almost no human contact |
| About $5,000–$50,000 | **Sales-assisted / inside sales** | Video calls, a trial, a short security questionnaire, one or two decision makers |
| Above about $50,000 | **Field / enterprise sales** | Discovery, POC, procurement, legal review, multi-threaded buying committee |

If your ACV is $2,000 and your sales cycle needs a three-month POC with a solutions engineer, the
math will never work (Lesson 4 shows exactly why). Either the motion must get cheaper or the deal
must get bigger.

The model also shapes **which BD activities matter most**:

- **Seat-based**: land with one team, then expand across teams (Module 11). Champions inside the
  account are everything.
- **Usage-based**: get customers to production quickly; revenue arrives only when real traffic
  flows. Integration help and developer experience are BD.
- **Open core**: the open-source community is the top of the funnel. DevRel, docs and a clear line
  between free and paid features are the core BD work (Module 9).
- **Marketplace**: you have a chicken-and-egg problem. BD is often about hand-recruiting one side
  of the market first.
- **Services**: every deal is sold separately; relationships and referrals are the pipeline.

## Keelson's model

Keelson combines several models, which is typical:

- **Open core**: the SDKs are open source, so developers can try flags in a side project and
  inspect exactly what runs in their app.
- **Freemium / product-led**: a free tier for small teams (up to 5 seats) brings in sign-ups.
- **Seat-based**: the Team plan is $20 per seat per month.
- **Enterprise**: a negotiated annual contract with SSO, audit logs and SCIM, sold through a sales
  team, with a minimum seat count.

The result is a classic **product-led sales** motion: developers adopt the free tier bottom-up, and
when a company crosses about 50 engineers, or needs SSO, a salesperson (often with an engineer like
you) helps them move to Enterprise.

::: info Real-world example
GitLab is a well-known open-core company: its core product is open source, and paid tiers add
features aimed at larger organisations, such as advanced security and compliance capabilities. The
general pattern, "the individual developer gets it free, the organisation pays for control", is
common across developer tools.
:::

## ▶ Walkthrough

<SequencePlayer
  title="How revenue accrues month by month: seats vs usage"
  :actors="[
    { id: 'cust', label: 'Northwind', icon: '🏥' },
    { id: 'seat', label: 'Seat billing', icon: '🪑' },
    { id: 'usage', label: 'Usage billing', icon: '📈' },
    { id: 'fin', label: 'Keelson finance', icon: '💼' },
  ]"
  :steps="[
    { label: 'same customer, two pricing models', over: ['cust', 'fin'], say: 'Northwind Health adopts Keelson. We compare two worlds: 20 dollars per seat per month, or 1 dollar per thousand monthly active end users of their apps.' },
    { from: 'cust', to: 'seat', label: 'month 1: 20 seats = $400', say: 'Month one, seat world. Twenty engineers get seats on day one, so the bill is four hundred dollars, even though only a pilot app uses flags.' },
    { from: 'cust', to: 'usage', label: 'month 1: 5k MAU = $5', say: 'Month one, usage world. Only an internal admin tool with five thousand users is flagged, so the bill is five dollars. Easy to start, almost no revenue.' },
    { from: 'cust', to: 'usage', label: 'month 3: portal live, 600k MAU = $600', kind: 'event', say: 'Month three. The patient portal goes live behind flags with six hundred thousand monthly users. Usage revenue jumps to six hundred dollars without any sales conversation.' },
    { from: 'cust', to: 'seat', label: 'month 3: +10 seats = $600', say: 'In the seat world, ten more engineers join. The bill also reaches six hundred dollars, but only because headcount grew.' },
    { from: 'cust', to: 'usage', label: 'month 6: flu season, 1.1M MAU = $1,100', kind: 'event', say: 'Month six is flu season and portal traffic spikes. Usage revenue nearly doubles to eleven hundred dollars. Northwind finance is surprised by the bill.' },
    { from: 'cust', to: 'usage', label: 'month 8: traffic drops, $700', kind: 'error', say: 'By month eight traffic falls back and the bill drops to seven hundred dollars. Keelson revenue moved down although nothing went wrong in the relationship.' },
    { from: 'cust', to: 'seat', label: 'month 8: still 30 seats = $600', kind: 'res', say: 'In the seat world the bill is a steady six hundred dollars. Boring, and very easy to forecast.' },
    { from: 'fin', to: 'fin', label: 'compare: floor vs upside', kind: 'self', say: 'Keelson finance compares. Seats give a predictable floor; usage gives a cheap start and automatic expansion, but volatility on both sides.' },
    { from: 'fin', to: 'cust', label: 'hybrid: seats + usage tiers', kind: 'res', say: 'Many companies land on a hybrid: a seat or platform fee for predictability, plus generous usage tiers so that big growth still earns more.' },
  ]"
/>

## Common pitfalls

::: warning Choosing a model your sales motion cannot afford
A $1,500-a-year product sold with enterprise-style discovery calls, POCs and legal review loses
money on every deal. Match the motion to the contract size, or change one of them.
:::

::: warning Mistaking services revenue for product revenue
Early customers often ask for custom work. Saying yes brings cash, but if most of your revenue is
custom projects, you are a consultancy with a product attached, valued and staffed like one. Track
the two separately.
:::

::: warning Usage pricing without usage visibility
If customers cannot see and predict their bill, a usage spike becomes a trust incident. Usage
models need dashboards, alerts and budget caps; that is engineering work (Lesson 3).
:::

::: warning Giving away the part people pay for
In open core and freemium, the line between free and paid is the product decision that matters
most. Put the features individuals need in the free tier and the features organisations need
(SSO, audit, admin controls, support) in the paid tiers.
:::

## Quiz

<Quiz :questions="[
  { q: 'Your developer tool has an average contract of 3,000 dollars a year. Leadership wants every deal to include a discovery call, a two-week POC with a solutions engineer, and a legal review. What is the main problem?', options: ['Nothing, thorough sales is always better', 'The cost of that motion likely exceeds what the customer is worth; a self-serve or light-touch motion fits the ACV', 'The price is too high', 'They should switch to consulting'], answer: 1, explain: 'The business model sets the customer value, which caps how much human effort you can afford per deal. Small ACVs need self-serve or light-touch sales.' },
  { q: 'A customer on usage-based pricing sees their bill triple during a traffic spike and is angry. What would most likely have prevented this?', options: ['Switching them to consulting', 'Usage dashboards, alerts and optional budget caps so the bill is visible and predictable', 'A bigger discount', 'Hiding usage data until renewal'], answer: 1, explain: 'Usage models move risk onto the customer. Visibility and control features are what make that risk acceptable.' },
  { q: 'Two companies each have 10 million dollars of revenue. One is 90 percent SaaS subscriptions, the other 90 percent consulting projects. Why is the first usually valued higher?', options: ['SaaS companies have nicer offices', 'Subscriptions recur and have much higher gross margin, so more revenue is kept and it scales without hiring', 'Consulting is illegal in some countries', 'There is no difference in value'], answer: 1, explain: 'Recurring revenue with 75 to 85 percent gross margin is more predictable and more profitable than project revenue at 25 to 45 percent.' },
  { q: 'Keelson keeps its SDKs open source but charges for SSO and audit logs. Which model and logic is this?', options: ['Marketplace: taking a cut of transactions', 'Open core: individuals use the core free, organisations pay for control features', 'Pure services', 'Transactional pricing'], answer: 1, explain: 'Open core gives developers a free, inspectable core and charges organisations for the capabilities they need, such as security and administration.' },
]" />

## Key takeaways

- A business model answers **who pays, for what unit, and how often**.
- **Gross margin** and **predictability** are the two axes that decide how valuable a dollar of
  revenue is; recurring, high-margin software revenue sits in the best corner.
- **Usage-based** pricing starts cheap and expands automatically but is volatile; **seat-based**
  is predictable but tied to headcount; **hybrid** tries to get both.
- Contract size caps the **sales motion** you can afford: self-serve, sales-assisted or enterprise.
- In open core and freemium, the **free/paid line** is the key product decision: individuals free,
  organisations pay.
