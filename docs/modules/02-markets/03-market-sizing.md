# Market sizing: TAM, SAM, SOM

> After this lesson you can size a market top-down and bottom-up, explain TAM, SAM and SOM without
> hand-waving, and sanity-check a number before anyone else does.

## Why it matters

Market sizing shows up in three situations engineers run into: a founder writing a pitch deck, a
product team deciding which segment to build for next, and a BD lead arguing for budget to open a
new market. In all three, someone will put a big number on a slide, and a skeptical person in the
room will ask "where does that come from?"

The goal of this lesson is that *you* can be either person: the one who builds a number that
survives questions, or the one who asks the right question. Sizing is not about precision. It is
about making assumptions explicit so they can be argued with.

## Three nested numbers

| Term | Stands for | Question it answers | Keelson example |
| --- | --- | --- | --- |
| **TAM** | Total addressable market | If everyone who could conceivably use this bought it, how much revenue per year? | Every company worldwide with 5 or more frontend engineers |
| **SAM** | Serviceable available (or addressable) market | The part of TAM we can actually serve with today's product, channels and regions | ICP companies in North America and Europe, React/Vue stacks, no on-prem requirement |
| **SOM** | Serviceable obtainable market | The part of SAM we can realistically win in a defined period (usually 3 to 5 years) | What our sales capacity and product-led funnel can capture by year 3 |

All three are **annual revenue** figures, not counts of companies or users. A common mistake is to
say "the TAM is 25 million developers"; that is a population, not a market.

::: tip 🌉 Engineering bridge
TAM, SAM and SOM are like **theoretical throughput, available throughput and observed throughput**
of a system. Theoretical is the hardware limit, available is what your current configuration can
use, observed is what you actually serve under real load. Nobody provisions a system based on the
theoretical number alone.
:::

## Top-down sizing

Top-down starts with a big published number and narrows it with percentages:

```
Analyst estimate for "software delivery tooling" market:  $10B  (hypothetical figure)
× share that is feature management / release tooling:      5%
= feature management market:                                $500M
× share in North America + Europe:                          65%
= SAM:                                                      $325M
× our target share in 3 years:                              2%
= SOM:                                                      $6.5M
```

Top-down is fast and useful as a cross-check. Its weaknesses: the starting figure is often defined
differently from your product, the percentages are guesses dressed as facts, and "we only need 2%
of the market" says nothing about *how* you would win that 2%. Investors and experienced operators
tend to distrust sizing that is only top-down.

## Bottom-up sizing

Bottom-up builds the number from units you can count and a price you can defend:

**number of target accounts × seats (or usage) per account × price per seat per year**

Here is a worked bottom-up for Keelson. Every input is an assumption, written down so it can be
challenged. (These are illustrative course numbers, not real market data.)

| Input | Value | Source / reasoning |
| --- | --- | --- |
| Companies worldwide with 5+ frontend engineers | 60,000 | Company database filter on engineering headcount and job titles (assumed) |
| Average frontend engineers per such company | 25 | Sampled from 200 companies (assumed) |
| Blended price per seat per year | $360 | Mix of Team ($20/month) and Enterprise (~$45/month) → ~$30/month |
| **TAM** | 60,000 × 25 × $360 = **$540M** | |
| ICP companies in NA + Europe (15 to 150 FE, modern JS, frequent deploys) | 12,000 | Same database, ICP filter from Lesson 1 |
| Average frontend engineers per ICP company | 40 | Sample |
| **SAM** | 12,000 × 40 × $360 = **$172.8M** | |

For **SOM**, bottom-up means asking what your engine can actually deliver, not what share sounds
modest:

| Year | AEs (ramped) | Deals per AE per year | Sales-led customers | Self-serve converts | Cumulative customers (after ~10% churn/yr) |
| --- | --- | --- | --- | --- | --- |
| 1 | 3 | 20 | 60 | 100 | ~160 |
| 2 | 6 | 20 | 120 | 150 | ~415 |
| 3 | 10 | 20 | 200 | 200 | ~775 |

At an average of about $11,000 ARR per customer (a mix of small self-serve and larger sales-led
accounts), ~775 customers is roughly **$8.5M ARR in year 3**. That is **about 5% of SAM**. Now you
have a number with a mechanism behind it: hire this many AEs, keep win rates here, convert this
many free teams.

Notice that the bottom-up SOM ($8.5M) and the top-down SOM ($6.5M) are in the same order of
magnitude. When two independent methods roughly agree, confidence goes up. When they differ by 10x,
one of them hides a bad assumption.

## Sanity checks

Run these before the number leaves your laptop:

1. **Implied share.** What share of SAM does your SOM imply? Above roughly 10 to 15% in three years
   for a new entrant is a red flag (rule of thumb) unless you have a strong unfair advantage.
2. **Capacity.** Can your sales and onboarding capacity deliver the customer count? 775 customers
   with one CS manager is not a plan.
3. **Price reality.** Is the price per seat what customers actually pay after discounts, not list
   price? Use your real average.
4. **Competitor check.** Are there established competitors whose publicly reported revenue is
   larger than your whole SAM? Then your SAM definition is probably too narrow, or theirs includes
   adjacent products.
5. **Count check.** Can you name 50 real companies in your SAM right now? If not, the account count
   may be imaginary.
6. **Sensitivity.** Which assumption moves the result most? Halve it and see whether the business
   still makes sense.

## Common errors

| Error | Example | Fix |
| --- | --- | --- |
| Counting people, not revenue | "TAM: 25M developers" | Multiply by realistic willingness to pay |
| The 1% fallacy | "If we get just 1% of China..." | Explain the mechanism that wins each customer |
| Using an irrelevant category | Calling the whole DevOps market your TAM | Size the problem you solve, not the category you sit in |
| List price everywhere | $45/seat for every seat | Use blended, discounted, realistic pricing |
| TAM = SAM | Ignoring regions, languages, compliance needs you cannot serve | Filter by what you can sell and support today |
| False precision | "$172,843,200 SAM" | Round. Sizing is order-of-magnitude work |

## When sizing actually matters

- **Raising money.** Venture investors need to believe the market can support a very large
  company. Here a credible bottom-up SAM and a clear path to expand it (new segments, new products)
  matters more than a huge TAM.
- **Prioritising segments.** Comparing "frontend teams in e-commerce" vs "mobile teams in banking"
  is where sizing pays off most for BD. Size each segment bottom-up, then weigh it against win
  rate, cycle length and cost to serve (Lesson 1, and Module 3).
- **Justifying a new market or partnership.** "This marketplace listing could reach 3,000 ICP
  accounts we do not reach today" is a sizing argument (Module 9).

When it does not matter much: an early startup with five customers should spend its time on
discovery (Module 4), not on refining TAM to the third decimal.

## ▶ Walkthrough

<SequencePlayer
  title="Building and defending a bottom-up sizing for Keelson"
  :actors="[
    { id: 'you', label: 'You (eng)', icon: '🧑‍💻' },
    { id: 'data', label: 'Company DB', icon: '🗄️' },
    { id: 'ceo', label: 'CEO', icon: '🧭' },
    { id: 'inv', label: 'Investor', icon: '💰' },
  ]"
  :steps="[
    { from: 'ceo', to: 'you', label: 'slide says TAM 10B, is that real?', say: 'The CEO has a draft slide quoting a ten billion dollar DevOps market and asks you to check it before an investor meeting.' },
    { from: 'you', to: 'you', label: 'problem: category, not our problem', kind: 'self', say: 'You notice the number is the whole DevOps category. It includes CI, monitoring and hosting, which Keelson does not sell.' },
    { from: 'you', to: 'data', label: 'count ICP companies + team sizes', say: 'You filter a company database for companies with frontend engineers and sample team sizes and stacks.' },
    { from: 'data', to: 'you', label: '60k companies, 12k in ICP', kind: 'res', say: 'You get sixty thousand companies with five or more frontend engineers, and twelve thousand that match the ICP in North America and Europe.' },
    { from: 'you', to: 'you', label: 'TAM 540M, SAM 173M, SOM 8.5M', kind: 'self', say: 'Multiplying by seats and a blended price gives a TAM of about five hundred forty million, a SAM of about one hundred seventy three million, and a capacity based SOM of about eight and a half million by year three.' },
    { from: 'you', to: 'ceo', label: 'smaller number, but defensible', say: 'You show the CEO the smaller numbers with every assumption visible, plus a top down cross check that lands in the same range.' },
    { from: 'ceo', to: 'inv', label: 'bottom-up sizing + expansion path', say: 'In the meeting the CEO presents the bottom up sizing and how the SAM grows with a mobile SDK and an Enterprise motion for banks.' },
    { from: 'inv', to: 'ceo', label: 'why 40 engineers per account?', kind: 'error', say: 'The investor challenges the average team size. Because the assumption is written down with its source, the CEO can answer instead of guessing.' },
    { from: 'ceo', to: 'inv', label: 'sample of 200 + sensitivity table', kind: 'res', say: 'The CEO shows that even at twenty five engineers per account the SAM is over one hundred million dollars. The investor moves on to the next question.' },
    { label: 'credibility comes from visible assumptions', over: ['you', 'inv'], say: 'The smaller, explicit number earned more trust than the big borrowed one. That is the point of bottom up sizing.' },
  ]"
/>

## Common pitfalls

::: warning Starting with the answer
Working backwards from "we need a billion-dollar TAM" produces creative assumptions. Build the
number first, then decide what story it supports.
:::

::: warning Hiding the assumptions
A single number on a slide invites distrust. Always show the formula and the inputs, ideally in a
spreadsheet someone else can change.
:::

::: warning Treating SOM as a forecast
SOM is a reasoned estimate of what is reachable, not a revenue commitment. Your actual plan belongs
in the pipeline model (Module 10).
:::

::: warning Endless refinement
Spending two weeks moving SAM from $170M to $180M changes no decision. Stop when the number is good
enough to compare options.
:::

## Quiz

<Quiz :questions="[
  { q: 'A teammate writes: Our TAM is 27 million developers worldwide. What is the main problem?', options: ['The number is too small', 'It is a population, not a market: TAM is annual revenue, so it needs a realistic price and a filter for who would actually pay', 'TAM should only include the US', 'Nothing, this is a standard TAM'], answer: 1, explain: 'Market size is revenue per year. Counting people without willingness to pay overstates the opportunity and invites skepticism.' },
  { q: 'Your bottom-up SOM implies winning 35% of your SAM within three years with four salespeople. What does this suggest?', options: ['A great opportunity', 'An assumption is probably wrong, likely the SAM is too narrow or the capacity math does not add up', 'You should hire fewer salespeople', 'Top-down sizing is better'], answer: 1, explain: 'An implied share that high for a new entrant is a red flag. Check the SAM definition and whether the sales capacity can deliver that many customers.' },
  { q: 'You are choosing between two new segments. Which approach is most useful?', options: ['Pick the one with the bigger top-down TAM', 'Size each bottom-up, then weigh size against expected win rate, cycle length and cost to serve', 'Pick the one with more famous companies', 'Ask the product team which is more interesting'], answer: 1, explain: 'Segment prioritisation is where sizing pays off, but size alone is not enough. Combine it with the economics of winning and serving each segment.' },
  { q: 'Top-down sizing gives a SOM of 6.5M USD and bottom-up gives 8.5M USD. What should you conclude?', options: ['One method is wrong', 'The two independent methods agree on the order of magnitude, which increases confidence', 'Use the average and stop', 'Always trust top-down'], answer: 1, explain: 'Sizing is order-of-magnitude work. Two independent methods landing in the same range is a good sign; a 10x gap would point to a bad assumption.' },
]" />

## Key takeaways

- **TAM, SAM and SOM** are nested annual revenue figures: conceivable, serviceable today, and
  realistically obtainable in a defined period.
- **Top-down** is quick and good as a cross-check; **bottom-up** (accounts × seats × price) is what
  survives scrutiny.
- Base SOM on **capacity**: how many customers your sales and product-led engine can win and serve.
- Run **sanity checks**: implied share, capacity, real price, competitor revenue, named accounts,
  sensitivity.
- Sizing matters most for **fundraising and choosing segments**; keep it order-of-magnitude and
  keep assumptions visible.
