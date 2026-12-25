# Funnel math & capacity planning

> After this lesson you can turn an annual revenue target into weekly activity, compute sales
> velocity, estimate how many sellers you need, and run a sensitivity analysis to find the one
> lever worth pulling first.

## Why it matters

The board approves the plan: *"$600,000 in new ARR next year."* The founder turns to the team,
which now includes you as the first technical seller, and asks *"Is that realistic, and what do we
need to do every week?"* Most people answer with a feeling. You can answer with a model.

Funnel math is the most engineer-friendly part of business development. It is just conversion
rates and division. The value is not precision (the inputs are estimates) but **making assumptions
explicit** so they can be tested, argued about and improved.

## Conversion rates

A funnel is a sequence of stages where each stage converts some share of its input into the next.
The stages from [lesson 1](/modules/10-pipeline/01-pipeline-stages) give you the deal funnel;
outreach from [Module 05](/modules/05-outreach/03-cold-outreach) gives you the top.

| Step | Conversion | Keelson starting assumption | Where the number comes from |
| --- | --- | --- | --- |
| Contacted → positive reply | Reply rate | 8% | Outreach tool stats, last 3 months |
| Positive reply → meeting held | Meeting rate | 40% | Calendar + CRM |
| Meeting → qualified opportunity | Qualification rate | 50% | CRM stage history |
| Qualified opportunity → closed won | Win rate | 25% | CRM, closed deals only |
| Average deal size (ACV) | — | $15,000 | Closed-won deals, last 12 months |
| Sales cycle | — | 60 days | Created date to close date, won deals |

Two definitions to agree on before computing anything:

- **Win rate** = won ÷ (won + lost), counting only **closed** deals in a period. Including open
  deals in the denominator makes your win rate look worse while deals are young.
- **By count or by value?** Compute both. If your win rate by value is much lower than by count,
  you are losing the big deals, which is a different problem from losing deals in general.

::: tip 🌉 Engineering bridge
This is the same funnel analysis you would do on a signup flow: events at each step, conversion
between steps, drop-off where it is worst. The difference is the sample size. A signup funnel has
thousands of events a day; a B2B sales funnel might have 40 opportunities a year. Treat every rate
as a **noisy estimate with wide error bars**, and do not overreact to one good or bad month.
:::

## The reverse funnel

Work backwards from the target. With the Keelson numbers:

| Step | Calculation | Per year | Per week (46 selling weeks) |
| --- | --- | --- | --- |
| Deals needed | $600,000 ÷ $15,000 | 40 | 0.9 |
| Qualified opportunities | 40 ÷ 25% | 160 | 3.5 |
| Meetings held | 160 ÷ 50% | 320 | 7.0 |
| Positive replies | 320 ÷ 40% | 800 | 17.4 |
| People contacted | 800 ÷ 8% | 10,000 | 217 |

The last row is the interesting one. 217 thoughtful, researched contacts a week is far beyond what
one person can do well. That is the point of the model: it tells you, before the year starts, that
**outbound alone will not get there**. Your options are to add other sources (inbound, product
signals from free users, partners from [Module 09](/modules/09-partnerships/)), improve a
conversion rate, raise the deal size, or change the target.

Try it yourself. Change the inputs below and watch how the weekly activity responds:

<FunnelMath :target="600000" :deal="15000" :win="25" :oppRate="50" :meetingRate="40" :replyRate="8" :weeks="46" title="Keelson: from $600k new ARR to weekly activity" />

## Sales velocity

The reverse funnel tells you volume. **Sales velocity** tells you how fast the pipeline turns
into revenue:

```text
sales velocity = (qualified opportunities × win rate × average deal size) ÷ sales cycle length (days)
```

The result is revenue per day that the current pipeline motion produces.

### Worked example

Keelson has **40 qualified opportunities** in play, a **25% win rate**, a **$15,000 ACV** and a
**60-day** cycle:

```text
velocity = (40 × 0.25 × 15,000) ÷ 60
         = 150,000 ÷ 60
         = $2,500 per day   (≈ $75,000 per month, ≈ $900,000 per year at this pace)
```

The annualised figure assumes the opportunity count is replenished at the same rate, which is
exactly what the reverse funnel is for.

## Sensitivity analysis: which lever matters most?

The formula has four levers. Ask "what if each improved by a realistic amount?" rather than "by
10%", because some levers are much easier to move than others.

| Lever | Change | New velocity | Change | How you would do it |
| --- | --- | --- | --- | --- |
| Baseline | — | $2,500/day | — | — |
| Opportunities | 40 → 44 (+10%) | $2,750 | +10% | More outreach, partner leads, PQLs |
| Win rate | 25% → 30% | $3,000 | +20% | Better qualification, discovery-led demos, POC criteria |
| Deal size | $15,000 → $16,500 (+10%) | $2,750 | +10% | Packaging, multi-team deals, Enterprise tier |
| Cycle length | 60 → 48 days (−20%) | $3,125 | +25% | Mutual action plans, security docs ready, marketplace buying |

Two lessons hide in this table.

First, **dividing by cycle length means shortening it compounds**: a 20% shorter cycle gives a 25%
velocity gain. Cycle length is often driven by things engineers can fix: a security questionnaire
pack ready in advance ([Module 07](/modules/07-technical-selling/04-rfps-security)), a POC that
takes two weeks instead of six, an SSO setup that works on the first try.

Second, **more activity is rarely the best lever**. Increasing opportunities by 10% means roughly
10% more outreach, meetings and prep. Moving win rate from 25% to 30% often comes from better
qualification, which can mean *fewer* but better opportunities. Improve the rates before you scale
the volume.

## Capacity planning

How many sellers do you need? Start from what one seller can carry.

| Input | Keelson assumption | Note |
| --- | --- | --- |
| Annual quota per fully ramped AE | $500,000 new ARR | Rule of thumb in SaaS: quota is often set at several times a seller's on-target earnings; check against your own data |
| Average attainment | 70% | Plan on what reps actually achieve, not on 100% |
| Ramp time | 4 months at reduced productivity | New sellers take months to close their first deals |
| Active opportunities one AE can work well | 15–25 | Beyond this, discovery quality drops |

Effective capacity per ramped AE = $500,000 × 70% = **$350,000**. A new hire starting in January
with a 4-month ramp (assume roughly half productivity during ramp) delivers about
$350,000 × (8 + 4 × 0.5) ÷ 12 ≈ **$290,000** in year one.

```text
AEs needed = target ÷ effective first-year capacity per AE
           = 600,000 ÷ 290,000 ≈ 2.1  →  2 AEs hired in January, plus founder-led deals
```

Then check the other constraint: 160 qualified opportunities a year with a 60-day cycle means about
26 open at any time (160 × 60 ÷ 365). Two AEs carry about 13 each, comfortably inside the 15–25
range. If the number were 60 each, the plan would fail on attention, not on quota.

::: info Real-world note
Quota-to-earnings ratios, ramp times and attainment vary widely by company, segment and deal size.
Treat every number in this section as an illustrative assumption. The method (effective capacity,
ramp, a second constraint on active deals) is what transfers.
:::

## ▶ Walkthrough

<SequencePlayer
  title="From an annual target to weekly activities"
  :actors="[
    { id: 'ceo', label: 'Founder', icon: '💼' },
    { id: 'you', label: 'You (eng/BD)', icon: '🧑‍💻' },
    { id: 'crm', label: 'CRM data', icon: '🗄️' },
    { id: 'team', label: 'Sales team', icon: '👥' },
  ]"
  :steps="[
    { from: 'ceo', to: 'you', label: 'target: $600k new ARR', say: 'The founder shares the board-approved target of six hundred thousand dollars in new annual recurring revenue, and asks what it takes.' },
    { from: 'you', to: 'crm', label: 'query: rates, ACV, cycle', say: 'Instead of guessing, you pull last year from the CRM: an eight percent reply rate, forty percent meeting rate, fifty percent qualification rate, twenty five percent win rate.' },
    { from: 'crm', to: 'you', label: 'ACV $15k, cycle 60 days', kind: 'res', say: 'Average deal size is fifteen thousand dollars and the median cycle is sixty days. Every number is labelled with its sample size.' },
    { from: 'you', to: 'you', label: 'reverse funnel: 40 deals, 160 opps', kind: 'self', say: 'Working backwards: forty deals need one hundred sixty qualified opportunities, three hundred twenty meetings, and ten thousand contacts.' },
    { from: 'you', to: 'ceo', label: '217 contacts per week: not viable', kind: 'error', say: 'You show the result honestly. Outbound alone would need over two hundred researched contacts a week. That is not a plan, it is a wish.' },
    { from: 'you', to: 'you', label: 'sensitivity: cycle and win rate', kind: 'self', say: 'The sensitivity table shows that a shorter cycle and a higher win rate move velocity more than extra outreach.' },
    { from: 'you', to: 'ceo', label: 'plan: mix sources, fix rates', say: 'You propose a mix: forty percent of opportunities from product qualified leads, twenty percent from partners, the rest outbound, plus a security pack to shorten cycles.' },
    { from: 'ceo', to: 'team', label: 'hire 2 AEs in January', say: 'Capacity math says two account executives hired in January, with ramp, plus founder-led deals. The founder approves.' },
    { label: 'weekly: 85 contacts, 3.5 new opps', over: ['you', 'team'], say: 'The weekly targets become concrete: about eighty five outbound contacts across the team, and three and a half new qualified opportunities from all sources.' },
    { from: 'crm', to: 'team', label: 'monthly: compare actual vs model', kind: 'event', say: 'Every month the team compares actual rates with the model and updates the assumptions, the way you would recalibrate any estimate.' },
  ]"
/>

## Common pitfalls

::: warning False precision
"We need exactly 9,987 contacts" sounds rigorous and is not. Round, show ranges, and state the
sample size behind each rate.
:::

::: warning Win rate with open deals in the denominator
Counting open deals as not-won makes new pipelines look terrible and old ones look great. Use
closed deals only, in a defined period.
:::

::: warning Planning on 100% attainment and zero ramp
Plans that assume every new seller closes a full quota from week one miss every time. Model ramp
and realistic attainment, and add a second constraint on how many active deals a seller can handle.
:::

::: warning Scaling activity before fixing rates
Doubling outreach with a 2% reply rate doubles the damage to your domain reputation and your
reps' morale. Fix the message and targeting first ([Module 05](/modules/05-outreach/03-cold-outreach)).
:::

## Quiz

<Quiz :questions="[
  { q: 'Keelson has 30 qualified opportunities, a 20 percent win rate, a $20,000 ACV and a 90-day cycle. What is its sales velocity?', options: ['$1,333 per day', '$6,667 per day', '$120,000 per day', '$400 per day'], answer: 0, explain: '30 times 0.2 times 20,000 is 120,000, divided by 90 days gives about $1,333 per day.' },
  { q: 'You can realistically achieve one of these this quarter. Which raises velocity the most, all else equal?', options: ['10 percent more opportunities', 'ACV up 10 percent', 'Sales cycle from 90 to 72 days', 'They are all identical'], answer: 2, explain: 'A 20 percent shorter cycle raises velocity by 25 percent, because cycle length divides the formula. The other two give 10 percent each.' },
  { q: 'The reverse funnel says a single founder must contact 250 new people per week to hit the target with outbound alone. What is the best response?', options: ['Buy a bigger email list and automate it', 'Treat it as a signal that the plan needs other sources, better rates, larger deals or a different target', 'Lower the reply rate assumption until it fits', 'Ignore the model'], answer: 1, explain: 'The model is doing its job by showing the plan is not viable. Change the inputs you can genuinely change, not the arithmetic.' },
  { q: 'Last quarter 8 deals were won, 12 lost and 30 are still open. What is the win rate?', options: ['16 percent', '40 percent', '27 percent', '80 percent'], answer: 1, explain: 'Win rate uses closed deals only: 8 divided by 20 closed deals is 40 percent. Open deals do not belong in the denominator.' },
]" />

## Key takeaways

- Every funnel is a chain of **conversion rates**; write them down with their source and sample size.
- The **reverse funnel** turns a target into weekly activity and exposes impossible plans early.
- **Sales velocity = opportunities × win rate × ACV ÷ cycle length**; cycle length divides, so
  shortening it compounds.
- Run a **sensitivity analysis** with realistic changes; improving rates usually beats adding volume.
- **Capacity planning** needs realistic attainment, ramp time and a second constraint: how many
  active deals one seller can handle well.
