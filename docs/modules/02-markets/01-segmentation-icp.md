# Segmentation & the ideal customer profile

> After this lesson you can segment a market, derive an ideal customer profile (and an anti-ICP)
> from real customer data, and score accounts so you spend time on the ones most likely to win.

## Why it matters

Ask an engineer who their product is for and you often hear "any team that ships a frontend". That
is true and useless. With three salespeople and one SE, Keelson cannot talk to every team that ships
a frontend. It has to choose, and the choice decides almost everything downstream: which accounts
get outbound emails, which conference to sponsor, which integration to build next, which features
make the Enterprise plan.

The **ideal customer profile (ICP)** is that choice, written down. A good ICP is not a guess or a
wish. It is derived from evidence: the customers who already get the most value, stay the longest
and grow the most.

## Segmentation: four lenses on the same market

Segmentation means splitting a market into groups that behave differently enough to deserve
different treatment. Four kinds of dimensions are useful in B2B software:

| Dimension | What it describes | Keelson examples | Where to find it |
| --- | --- | --- | --- |
| **Firmographic** | The company as an organisation | Industry, headcount, revenue, region, funding stage | LinkedIn, company site, Crunchbase-style databases |
| **Technographic** | The technology they use | React/Next.js vs Angular, hosting platform, CI tool, existing flag tool | Job posts, site-technology lookups, GitHub, engineering blogs |
| **Behavioural** | How they act | Deploy frequency, free-tier usage, docs visits, event attendance | Your product analytics, website analytics, community |
| **Needs-based** | What problem they are trying to solve | Safe releases, experimentation, compliance evidence, cost control | Discovery calls, support tickets, lost-deal notes |

Firmographics are the easiest to collect and the weakest predictors on their own. Needs are the
strongest predictor and the hardest to observe from outside. Good segmentation combines them:
*"European e-commerce and SaaS companies (firmographic) with 20 to 150 frontend engineers on React
(technographic) who deploy several times a week (behavioural) and have had a release-related
incident recently (needs)."*

::: tip 🌉 Engineering bridge
Segmentation is **feature engineering** for your go-to-market. Firmographic fields are the columns
that are cheap to join; needs are the label you actually care about. You are looking for cheap,
observable features that predict the expensive label, exactly like choosing features for a model.
:::

## ICP vs persona

These two get mixed up constantly:

| | ICP | Persona |
| --- | --- | --- |
| Describes | A **company** (account) | A **person** inside it |
| Answers | Which accounts should we target? | Who do we talk to, and what do they care about? |
| Keelson example | Mid-market SaaS or e-commerce, 20 to 150 frontend engineers, React, weekly deploys | "Frontend platform lead": owns release tooling, measured on incidents and velocity |
| Used for | Account lists, scoring, territory planning | Messaging, demo scripts, content |

You need both. Lesson 2 covers personas and the buying committee; this lesson is about the account.

## Building an ICP from your best customers

If you have customers, do not brainstorm the ICP. Mine it. The process:

1. **Export** your customer list with firmographics and outcomes: ARR, months as a customer,
   expansion, sales cycle length, support tickets per month, churned or not.
2. **Define "best"** with outcomes, not logos: high retention, expansion, short cycle, low support
   load. A famous logo that churned after a year is not a best customer.
3. **Rank** customers by those outcomes and look at the top 20% and bottom 20%.
4. **Look for shared traits** in the top group that are rare in the bottom group.
5. **Write the ICP** as a short list of observable criteria, and the **anti-ICP** from the bottom.

Here is a simplified slice of Keelson's customer data:

| Customer | Industry | Frontend eng | Stack | Deploys / week | ARR | Months | Net expansion | Tickets / mo |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Contoso Retail | E-commerce | 85 | Next.js | 30 | $41,000 | 26 | +60% | 2 |
| Acme Logistics | Logistics SaaS | 40 | React | 12 | $14,400 | 31 | +40% | 1 |
| Northwind Health | Health SaaS | 45 | React | 8 | $38,000 | 14 | +25% | 3 |
| Tailspin Games | Gaming | 12 | Unity + web | 2 | $2,900 | 9 | 0% | 6 |
| Fabrikam Bank | Banking | 220 | Angular | 1 | $96,000 | 11 | 0% | 14 |
| Litware Studio | Agency | 6 | Mixed | 3 | $1,400 | 5 (churned) | n/a | 4 |
| Proseware | B2B SaaS | 30 | Vue | 15 | $9,600 | 22 | +30% | 1 |
| Wingtip Shop | E-commerce | 18 | Next.js | 20 | $6,000 | 18 | +50% | 1 |

Patterns jump out. The customers that expand and need little support are **SaaS or e-commerce
companies with roughly 15 to 150 frontend engineers, modern JavaScript frameworks and frequent
deploys**. Fabrikam Bank pays the most, but it took nine months to close, has not expanded and
generates more support tickets than the rest combined. Agencies and very small teams churn or stay
tiny.

The resulting ICP:

```
Keelson ICP (v1, from 40 customers)
- Industry: B2B SaaS, e-commerce, digital-first consumer
- Frontend engineers: 15 to 150
- Stack: React, Next.js or Vue in production
- Deploy frequency: several times per week or more
- Trigger: a recent release incident, a re-platform, or a growing team (hiring frontend)
- Region: North America and Europe (support hours, data residency)
```

And the **anti-ICP**, the accounts to politely decline or serve only through self-service:

```
- Agencies building many short-lived client sites
- Teams under 5 frontend engineers (self-serve only, no sales time)
- Companies that deploy monthly or less (the pain is not there yet)
- Organisations that require on-premise installation
```

The anti-ICP is not a judgment of those companies. It is a statement about where Keelson, today,
creates enough value to justify the cost of winning and serving them. Fabrikam-style banks may
become an ICP later, with a dedicated Enterprise motion; for now they are an exception, not the
target.

## Compare segments with unit economics

Value is not just ARR. Use the calculator to compare segments. For Keelson's mid-market ICP, try
average revenue per account of about $1,200 a month, 80% gross margin, 1% monthly churn and $8,000
to acquire a customer. Then try the small-team segment: $120 a month, 4% churn, $600 CAC. Both can
look healthy; the difference is how many of them your team can handle. Module 3 explains every
number in this calculator.

<UnitEconomics :arpa="1200" :margin="80" :churn="1" :cac="8000" title="Keelson mid-market ICP segment" />

## Technographics: reading the signals from outside

Engineers have a real edge here, because technographic signals are technical:

- **Job posts.** "Senior Frontend Engineer, Next.js, experience with LaunchDarkly a plus" tells you
  the stack, the team is growing, and they already use (or evaluate) a flag tool. Twelve open
  frontend roles is a trigger.
- **Site-technology lookups.** Tools like BuiltWith or Wappalyzer detect frameworks, analytics and
  hosting from a public website. Treat them as hints, not facts.
- **GitHub.** Public repos, SDK usage, issues on open-source tools, and the size of the org show
  stack and maturity. If Keelson's open-source SDK appears in a company's public `package.json`,
  that account is already a user.
- **Engineering blogs and talks.** A post titled "How we deploy 50 times a day" is practically a
  hand-raise.

Respect boundaries: use public information, do not scrape personal data, and do not pretend to be a
job candidate to learn about a stack. Module 5 turns these signals into an account research routine.

## Scoring accounts

An ICP becomes operational when you can **score** a list of accounts. Keep the model simple and
transparent:

| Criterion | Weight | 0 points | 1 point | 2 points |
| --- | --- | --- | --- | --- |
| Frontend engineers | 3 | under 5 or over 300 | 5 to 14, or 151 to 300 | 15 to 150 |
| Stack | 2 | No modern JS framework | Angular or mixed | React, Next.js or Vue |
| Deploy frequency | 2 | Monthly or less | Weekly | Several per week |
| Industry | 1 | Agency / on-prem required | Other | SaaS, e-commerce |
| Trigger present | 2 | None seen | Hiring frontend | Recent incident or re-platform |

Score = sum of weight × points. Maximum is 20. A simple rule: **14 and above** gets personal
outbound from an AE, **9 to 13** goes into a lighter sequence, **below 9** is left to self-serve.
Revisit the weights every quarter by checking whether high-scoring accounts actually converted.

::: tip 🌉 Engineering bridge
A scoring model is a **linear classifier with hand-set weights**. Start simple and interpretable,
log predictions, compare them with outcomes, then adjust. Resist the urge to build a complex model
before you have the data to validate it.
:::

## ▶ Walkthrough

<SequencePlayer
  title="Deriving the Keelson ICP from top-customer data"
  :actors="[
    { id: 'you', label: 'You (eng)', icon: '🧑‍💻' },
    { id: 'crm', label: 'CRM + billing', icon: '🗄️' },
    { id: 'cs', label: 'CS lead', icon: '🌱' },
    { id: 'ae', label: 'Sales lead', icon: '💼' },
  ]"
  :steps="[
    { from: 'you', to: 'crm', label: 'export 40 customers + outcomes', say: 'You export every customer with industry, team size, stack, ARR, tenure, expansion, support load and whether they churned.' },
    { from: 'crm', to: 'you', label: 'CSV with gaps in stack data', kind: 'res', say: 'The export arrives with missing stack data for a third of accounts. You fill the gaps from job posts and public repos.' },
    { from: 'you', to: 'you', label: 'define best: retain, expand, low support', kind: 'self', say: 'You define best customers by outcomes, not by logo or contract size: they retain, they expand, and they need little support.' },
    { from: 'you', to: 'you', label: 'rank, compare top 20% vs bottom 20%', kind: 'self', say: 'Ranking shows a clear pattern. The top group is SaaS and e-commerce with fifteen to one hundred fifty frontend engineers and frequent deploys.' },
    { from: 'you', to: 'cs', label: 'does this match your experience?', say: 'You check the pattern with customer success, who sees the accounts every week.' },
    { from: 'cs', to: 'you', label: 'yes, and agencies always churn', kind: 'res', say: 'The CS lead confirms it and adds that agencies churn when client projects end. That goes into the anti ICP.' },
    { from: 'you', to: 'ae', label: 'ICP v1 + anti-ICP + scoring', say: 'You present the ICP, the anti ICP and a simple scoring model with five weighted criteria.' },
    { from: 'ae', to: 'you', label: 'but the bank paid the most', kind: 'error', say: 'The sales lead objects: Fabrikam Bank is the biggest contract. You show its nine month cycle, flat expansion and support load.' },
    { label: 'agree: banks are a future segment, not the ICP', over: ['you', 'ae'], say: 'You agree to treat regulated banks as a future segment with its own motion, and to focus outbound on the ICP this quarter.' },
    { from: 'ae', to: 'crm', label: 'score accounts, review in 90 days', kind: 'event', say: 'Accounts are scored in the CRM. In ninety days you will check whether high scores actually converted, and adjust the weights.' },
  ]"
/>

## Common pitfalls

::: warning Defining the ICP by the biggest logos
Big names feel like validation, but they often come with long cycles, custom demands and slow
expansion. Define "best" by retention, expansion, cycle length and cost to serve.
:::

::: warning An ICP so broad it excludes nobody
"Companies with a website" is not an ICP. If your ICP does not make you say no to some accounts,
it is not doing its job.
:::

::: warning Confusing ICP and persona
"Frontend leads" is a persona, not an ICP. You can have a great persona and still target companies
where that person has no budget or no pain.
:::

::: warning Set and forget
An ICP is a hypothesis. Products, markets and your own customer base change. Re-derive it at least
twice a year and after any big product change (for example adding an on-premise option).
:::

## Quiz

<Quiz :questions="[
  { q: 'Keelson biggest customer by ARR is a bank that took nine months to close, has not expanded and files many support tickets. Should banks be in the ICP?', options: ['Yes, they pay the most', 'Not in the current ICP: define best by retention, expansion and cost to serve; treat banks as a possible future segment', 'No, and never sell to banks', 'Only if they sign a three-year deal'], answer: 1, explain: 'Contract size alone is a poor definition of best. The data says banks are expensive to win and serve today; that can change with a dedicated motion later.' },
  { q: 'Which of these is a technographic signal?', options: ['The company raised a Series B', 'A job post asking for Next.js experience and familiarity with feature flags', 'The company has 400 employees', 'The CTO spoke at a conference about hiring'], answer: 1, explain: 'Technographic signals describe the technology a company uses. Funding and headcount are firmographic.' },
  { q: 'Your scoring model gives Proseware 16 points out of 20 and Tailspin 7. What should happen next?', options: ['Email both with the same sequence', 'Proseware gets personal outreach, Tailspin is left to self-serve, and you later check whether scores predicted outcomes', 'Ignore both until they sign up', 'Call Tailspin first because they need more help'], answer: 1, explain: 'Scores route effort. The important second half is validating the model against outcomes and adjusting weights.' },
  { q: 'A teammate proposes the ICP: frontend developers who care about quality. What is wrong with it?', options: ['Nothing, it is focused', 'It describes a persona and a value, not observable account criteria, so you cannot build a target list from it', 'It is too narrow', 'ICPs should only include revenue'], answer: 1, explain: 'An ICP describes companies with observable criteria such as size, stack, deploy frequency and triggers. Caring about quality cannot be filtered or scored.' },
]" />

## Key takeaways

- **Segment** with firmographic, technographic, behavioural and needs-based dimensions; needs
  predict best, firmographics are easiest to observe.
- An **ICP describes accounts**; a **persona describes people** inside them. You need both.
- Derive the ICP from **your best customers by outcomes** (retention, expansion, cycle, cost to
  serve), and write an **anti-ICP** from the worst.
- Engineers can read **technographic signals** in job posts, site lookups, GitHub and engineering blogs.
- Turn the ICP into a **simple, transparent scoring model** and validate it against real outcomes.
