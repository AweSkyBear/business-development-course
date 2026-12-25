# Unit economics: CAC, LTV, payback, NRR

> After this lesson you can calculate and interpret the handful of numbers that decide whether a
> software business makes or burns money on growth: MRR/ARR, gross margin, CAC, LTV, payback,
> churn and net revenue retention.

## Why it matters

In an all-hands, the CEO shows a slide: *"ARR up 60%, NRR 118%, CAC payback 14 months."* Half the
room nods, half the room quietly opens a search tab. Later, your VP asks whether building a
self-serve upgrade flow is worth a quarter of your team's time. The honest answer depends on those
same numbers.

**Unit economics** asks a simple question: *for one customer, how much does it cost to win them, and
how much profit do they bring back over their lifetime?* If the answer is "more than it cost, and
quickly", growth is worth funding. If not, every new customer digs the hole deeper, and growing
faster just means losing money faster.

You do not need to be a finance person to use these. You need about eight definitions and the
habit of asking where the numbers came from.

## Revenue: MRR and ARR

**MRR** (monthly recurring revenue) is the normalised monthly value of all active subscriptions.
**ARR** (annual recurring revenue) is MRR × 12. Both count only *recurring* revenue: one-time
setup fees and consulting projects are excluded, because they do not repeat.

MRR is more useful when broken into **movements**, like a bank statement:

| Movement | Meaning | Keelson, one month |
| --- | --- | --- |
| Starting MRR | Recurring revenue at the start of the month | $200,000 |
| + New | From brand-new customers | + $18,000 |
| + Expansion | Existing customers buying more (seats, upgrades) | + $9,000 |
| − Contraction | Existing customers buying less | − $2,000 |
| − Churn | Customers who cancelled | − $5,000 |
| **Ending MRR** | | **$220,000** |

Net new MRR is $20,000. The breakdown tells you far more than the total: the same $20,000 could come
from healthy expansion or from heroic new sales covering a churn problem.

::: tip 🌉 Engineering bridge
MRR movements are an event-sourced ledger. Each subscription change is an event (created,
upgraded, downgraded, cancelled), and MRR is a projection over that stream. If your billing data is
modelled as events, every metric in this lesson is a query. If it is only a current-state table,
half of them are impossible to reconstruct.
:::

## Gross margin

**Gross margin** = (revenue − cost of goods sold) / revenue. For SaaS, cost of goods sold (COGS)
includes hosting, third-party services used to deliver the product, payment fees, and customer
support and onboarding staff. It does *not* include R&D, sales or marketing.

Rule of thumb: healthy SaaS gross margins are roughly 70–85%. Keelson runs at about 80%. Gross
margin matters because all the lifetime and payback numbers below should be computed on **gross
profit**, not revenue: a dollar of revenue that costs 50 cents to deliver is only worth 50 cents.

## Acquisition: CAC

**CAC** (customer acquisition cost) = total sales and marketing spend in a period / new customers
won in that period.

Keelson last quarter: $400,000 of sales and marketing spend (salaries, ads, events, tools) and
100 new paying customers, so **CAC = $4,000**. Two traps:

- **Blended vs paid CAC.** Blended CAC divides by *all* new customers, including organic sign-ups
  that cost almost nothing. Paid CAC uses only customers from paid channels. Blended CAC flatters
  a company with a big free funnel; look at both.
- **Segment it.** A $4,000 average can hide $1,000 self-serve customers and $60,000 enterprise
  customers. Averages across segments with different motions mislead.

## Lifetime value: LTV

**LTV** (customer lifetime value) is the gross profit you expect from a customer over their
lifetime. The simple formula:

```text
monthly gross profit per customer = ARPA × gross margin
average lifetime (months)          = 1 / monthly churn rate
LTV                                = monthly gross profit × average lifetime
```

ARPA is average revenue per account per month. Keelson Team customers average 25 seats × $20 =
$500 ARPA, at 80% margin that is $400 of gross profit a month. With 1.5% monthly churn, the average
lifetime is about 67 months, so **LTV ≈ $26,700**.

The formula is crude. It assumes constant churn and ignores expansion and the time value of money.
With low churn it produces absurd lifetimes (0.5% monthly churn means "200 months", nearly 17
years). A common practice is to **cap the lifetime at three to five years** for planning.

## The ratios that matter

**LTV:CAC** compares what a customer is worth to what they cost. A widely used rule of thumb:
**about 3:1 or better** is healthy; under 1:1 means you lose money on every customer; far above 5:1
may mean you are under-investing in growth.

**CAC payback** = CAC / monthly gross profit per customer: how many months until a customer has
paid back what it cost to win them. Rule of thumb: **under 12 months** is strong for SMB and
mid-market, under about 24 months can be acceptable for enterprise, where customers stay longer.
Payback matters because it is about **cash**: until a customer pays back, the company has fronted
the money.

Keelson's Team segment: $4,000 / $400 = **10 months payback** and LTV:CAC ≈ 6.7. Try it:

<UnitEconomics title="Keelson Team plan (healthy)" :arpa="500" :margin="80" :churn="1.5" :cac="4000" />

Now a cautionary case. Keelson once tried outbound sales (SDRs plus account executives) aimed at
8-person startups: ARPA $160, 75% margin, 4% monthly churn (startups die or switch), and a CAC of
$6,000 because human sales time is expensive. Play with the levers and see which one fixes it:

<UnitEconomics title="Outbound sales to tiny startups (unhealthy)" :arpa="160" :margin="75" :churn="4" :cac="6000" />

LTV is $3,000 against a CAC of $6,000; payback is 50 months, longer than the average customer
stays. No amount of extra effort fixes this. The motion was wrong for the contract size (Lesson 2):
these customers should come through self-serve, where CAC is a fraction of that.

And Enterprise: ARPA $6,000 (150 seats × $40 volume price), 78% margin, 0.8% monthly churn, CAC $60,000. Payback
is about 12.8 months. Uncapped LTV:CAC looks like nearly 10:1; capped at five years of gross
profit it is about 4.7:1. Still healthy, and a more honest number to present.

## Churn and retention

**Logo churn** counts customers lost; **revenue churn** counts dollars lost. They can tell very
different stories. If 10 of 100 customers leave, logo churn is 10%; if those 10 were the smallest
accounts, revenue churn might be 3%. Look at both.

Then the two retention metrics investors watch most, measured on a cohort of customers over 12
months:

```text
GRR (gross revenue retention) = (start MRR − contraction − churn) / start MRR          (max 100%)
NRR (net revenue retention)   = (start MRR + expansion − contraction − churn) / start MRR
```

**GRR** shows how well you keep what you sold. **NRR** adds expansion. An NRR above 100% means that
your existing customers grow faster than they leave: even with zero new sales, revenue would rise.
Rules of thumb: GRR above about 90% is good; NRR above 100% is good, and above 120% is excellent,
usually in enterprise-focused companies.

::: tip 🌉 Engineering bridge
GRR is your error budget and NRR is your throughput. GRR measures how much you are leaking; NRR
measures whether the system grows under its own load. A product with great new sales and 70% GRR
is a service with a memory leak: it looks fine until you stop restarting it.
:::

## Two efficiency shortcuts (briefly)

- **Magic number** = net new ARR in a quarter / sales and marketing spend in the previous quarter.
  A rough rule of thumb: above about 0.75 suggests it is worth investing more in sales and
  marketing; below about 0.5 suggests fixing efficiency first.
- **Rule of 40**: revenue growth rate % + profit margin % should be at least 40. A company growing
  60% while losing 20% passes; one growing 10% while losing 10% does not. It is a quick sanity check
  for balancing growth and profitability, not a law.

## ▶ Walkthrough

<SequencePlayer
  title="Following one customer cohort dollars for a year"
  :actors="[
    { id: 'mkt', label: 'Sales + mktg', icon: '📣' },
    { id: 'cohort', label: 'Jan cohort', icon: '👥' },
    { id: 'fin', label: 'Finance', icon: '📊' },
  ]"
  :steps="[
    { from: 'mkt', to: 'cohort', label: 'spend $40k, win 10 customers', say: 'In January, Keelson spends forty thousand dollars on sales and marketing and wins ten Team customers. CAC is four thousand dollars each.' },
    { from: 'cohort', to: 'fin', label: 'month 1: MRR $5,000', kind: 'res', say: 'Together they pay five thousand dollars of MRR. At eighty percent gross margin that is four thousand dollars of gross profit a month.' },
    { from: 'cohort', to: 'fin', label: 'month 3: 1 churns, -$300', kind: 'error', say: 'In month three a small customer cancels after a failed rollout. MRR drops to four thousand seven hundred. That is one logo lost out of ten.' },
    { from: 'cohort', to: 'fin', label: 'month 6: 2 expand, +$1,200', kind: 'event', say: 'In month six two customers roll Keelson out to more teams and add sixty seats between them. MRR rises to five thousand nine hundred.' },
    { from: 'cohort', to: 'fin', label: 'month 9: churn -$500, down -$100', kind: 'error', say: 'Month nine brings another cancellation and one customer reducing seats after layoffs. MRR falls to five thousand three hundred.' },
    { from: 'fin', to: 'fin', label: 'month 10: cumulative GP > $40k', kind: 'self', say: 'Around month ten, the cumulative gross profit from the cohort passes forty thousand dollars. The cohort has paid back its acquisition cost: payback is about ten months.' },
    { from: 'cohort', to: 'fin', label: 'month 12: 2 expand, +$700', kind: 'event', say: 'In month twelve two more customers expand. The cohort ends the year at six thousand dollars of MRR, with eight of the original ten customers.' },
    { from: 'fin', to: 'fin', label: 'logo churn 20%, GRR 82%', kind: 'self', say: 'Finance computes retention. Two of ten logos left, so logo churn is twenty percent. Gross revenue retention is four thousand one hundred over five thousand, or eighty two percent.' },
    { from: 'fin', to: 'fin', label: 'NRR = 6,000 / 5,000 = 120%', kind: 'self', say: 'Net revenue retention is six thousand over five thousand, one hundred and twenty percent. Expansion more than covered the losses.' },
    { label: 'grow: expansion strong; fix: early churn', over: ['mkt', 'fin'], say: 'The story is clear. Expansion is strong, so invest in multi-team adoption. Early churn after failed rollouts is the leak, so improve onboarding. Each number points to a specific action.' },
  ]"
/>

## Common pitfalls

::: warning LTV on revenue instead of gross profit
Computing LTV from revenue overstates it by the cost of delivery. Always multiply by gross margin
first.
:::

::: warning Trusting uncapped LTV
With low churn, the formula produces 15-year lifetimes. Nobody plans on that. Cap lifetimes and
present conservative ratios.
:::

::: warning Blended averages hiding broken segments
A healthy blended LTV:CAC can hide a segment that loses money on every deal. Compute unit economics
per segment and per motion.
:::

::: warning Counting one-time revenue as ARR
Setup fees, consulting and one-off licences are real revenue, but they do not recur. Including them
in ARR inflates growth and confuses everyone downstream.
:::

## Quiz

<Quiz :questions="[
  { q: 'A segment has ARPA 300 dollars per month, 80 percent gross margin and a CAC of 12,000 dollars. What is the CAC payback, and is it healthy for a mid-market product?', options: ['12.5 months, healthy', '40 months, too long', '50 months, too long', '4 months, excellent'], answer: 2, explain: 'Monthly gross profit is 300 times 0.8, which is 240. 12,000 divided by 240 is 50 months, far beyond the usual 12 to 24 month guideline.' },
  { q: 'A cohort starts the year at 100,000 dollars MRR. Over 12 months it loses 8,000 to churn and 2,000 to contraction, and gains 25,000 from expansion. What are GRR and NRR?', options: ['GRR 90 percent, NRR 115 percent', 'GRR 115 percent, NRR 90 percent', 'GRR 92 percent, NRR 125 percent', 'GRR 100 percent, NRR 115 percent'], answer: 0, explain: 'GRR is (100,000 minus 10,000) divided by 100,000, which is 90 percent. NRR adds the 25,000 expansion: 115,000 divided by 100,000 is 115 percent.' },
  { q: 'Your company reports blended CAC of 2,000 dollars and LTV:CAC of 8:1. Most customers come from a free tier with almost no acquisition cost. What should you ask before celebrating?', options: ['Nothing, 8:1 is great', 'What are paid CAC and LTV:CAC per segment, especially for the sales-led motion', 'Whether the logo is on the website', 'What the stock price is'], answer: 1, explain: 'Blended CAC is flattered by cheap organic customers. A sales-led segment could be losing money while the blend looks great.' },
  { q: 'Ten of 100 customers churned this year, but revenue churn was only 3 percent. What does this most likely mean?', options: ['The data is wrong', 'The customers who left were mostly small accounts', 'The biggest customers left', 'Expansion was zero'], answer: 1, explain: 'Logo churn counts customers, revenue churn counts dollars. A big gap means the churned customers were small. Still worth investigating why they left.' },
]" />

## Key takeaways

- **MRR/ARR** count only recurring revenue; break MRR into **new, expansion, contraction and churn**
  to see what is really happening.
- Compute lifetime value on **gross profit**, and **cap** lifetimes for planning.
- **LTV:CAC of about 3:1 or better** and **payback under about 12 months** (longer for enterprise)
  are common rules of thumb for healthy growth.
- **Logo churn and revenue churn** tell different stories; **GRR** measures leakage, **NRR**
  measures whether existing customers grow.
- Always segment: a healthy average can hide a motion that loses money on every deal.
- If your billing data is **event-sourced**, every one of these metrics is just a query.
