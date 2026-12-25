# Strategy: market, ICP, value & pricing

> After this lesson you will have the strategy half of your GTM plan: a market and ICP, evidence
> that the problem is real, a value proposition and positioning, pricing with unit economics that
> work, and a clear view of the competition.

## Why it matters

Most go-to-market plans fail before anyone sends an email. They fail because the strategy is vague:
"we sell to developers", "we are cheaper and better", "the market is $40 billion". A plan like that
cannot tell you who to call on Monday, what to say, or what to charge, so every later decision is a
guess.

The strategy section fixes this by making five choices explicit, each one building on the previous:

| Step | Choice | Module |
| --- | --- | --- |
| 1 | Who exactly we sell to (market and ICP) | 02 |
| 2 | Why we believe they have the problem (evidence) | 04 |
| 3 | What we promise them and how we are different (value proposition, positioning) | 03, 02 |
| 4 | What we charge, and whether the business works at that price (pricing, unit economics) | 03 |
| 5 | Who else they could choose, including doing nothing (competitive positioning) | 02 |

Work through the steps in order, writing directly into `gtm-plan-template.md` from the kit. After
each step, open the Keelson reference answer and compare. Look for **differences in reasoning**, not
wording. If your answer is vaguer than the reference, make it more specific before moving on.

::: tip 🌉 Engineering bridge
These five steps form a **dependency graph**. Pricing depends on value, value depends on the
problem, the problem depends on who has it. Changing the ICP late is like changing a core data model
after building the API on top of it: possible, but everything downstream needs a migration. Spend
extra time on step 1.
:::

## Step 1: market and ICP

**What to produce:** a one-paragraph market definition, a rough market size (SAM is enough), an ICP
with firmographic, technographic and situational criteria, the key personas in the buying committee,
and at least one explicit **non-goal** (a segment you are choosing not to serve this year).

**Prompts:**

- Which kind of company feels the problem most, and at what size does it start hurting?
- What technical setup must they have for your product to work (stack, cloud, team structure)?
- What *situation* or trigger makes them look for a solution now (a migration, an incident, a
  compliance audit, rapid hiring)?
- Who uses it, who champions it, who pays, who can block it?
- Which tempting segment are you saying no to, and why?

Do a bottom-up SAM: number of companies matching your ICP × realistic annual spend per company.
Label every input as data or assumption. Top-down "1% of a huge market" numbers convince nobody.

::: details Keelson reference answer: market and ICP
**Market:** hosted feature-flag and release-control tools for frontend and full-stack web teams at
software-driven companies in North America and Europe.

**ICP (year 1):**

| Dimension | Criteria |
| --- | --- |
| Firmographic | B2B SaaS, e-commerce or fintech; 50–500 engineers; 20–150 of them on frontend/full-stack |
| Technographic | React or Next.js frontend; CI/CD with at least daily deploys to main, or a stated goal to get there; GitHub or GitLab |
| Situational | A release-related incident in the last two quarters, or a home-grown flag system that needs maintenance, or a SOC 2 audit coming up |

**Personas:** user and champion: staff or lead frontend engineer; economic buyer: VP or Director of
Engineering; technical blocker: platform team lead (may prefer building in-house); Enterprise
blocker: security/compliance (SSO, audit logs).

**SAM (bottom-up, assumptions labelled):** an estimated 15,000 companies match the firmographic and
technographic criteria (assumption, based on public company databases and job-posting data) × an
average of 40 frontend seats × $240/seat/year = **about $144M**. That is big enough for a company of
Keelson's stage; it does not need the whole developer tools market.

**Non-goals:** mobile-only teams (SDK not mature), companies under 20 frontend engineers as a sales
target (they self-serve, no sales time), and regulated on-premise buyers (no self-hosted option this
year).
:::

## Step 2: problem evidence

**What to produce:** a short evidence summary: what you did (interviews, data, experiments), what you
found, with numbers, and the strongest quotes or behaviours. Mark clearly what is **evidence** and
what is still **assumption**.

**Prompts:**

- How many people with the problem have you actually talked to (Module 4 recommends at least five)?
- What did they *do* about the problem already? Workarounds and money spent are stronger evidence
  than opinions.
- What is the cost of the problem in their terms: hours, incidents, revenue, risk?
- What evidence would make you change the ICP?

If you have no interviews yet, this section is your first action item: write the interview plan and
mark the whole section as assumption. That is honest and acceptable. Pretending is not.

::: details Keelson reference answer: problem evidence
*All interview data is fictional, created for the course.*

**What we did:** 12 interviews with frontend leads at ICP companies (Module 4 script); usage data
from 1,800 free workspaces; a landing-page test for an "Enterprise audit log" feature.

**What we found:**

- **9 of 12** had at least one customer-facing incident caused by a frontend release in the last
  quarter. Median time to roll back: **about 25 minutes** (needed a full CI run).
- **7 of 12** had a home-grown flag system; in 4 of those, at least one engineer spends part of
  every sprint maintaining it.
- **5 of 12** had an upcoming SOC 2 or ISO audit that requires change logs for production config.
- Free workspaces that put a flag in production within 7 days convert to paid at roughly **3×** the
  rate of those that do not. This is our activation metric.

**Strongest behaviour:** two teams had written internal "no deploys after Thursday" rules. A rule
that blocks shipping is a cost they already pay.

**Still assumptions:** that VPs will pay for release safety without a recent incident; that platform
teams will accept a hosted tool instead of their own.
:::

## Step 3: value proposition and positioning

**What to produce:** a one-sentence value proposition in the customer's language, a positioning
statement, and two or three proof points.

Use the positioning template from Module 2:

```text
For [ICP] who [situation / pain],
[product] is a [category]
that [key benefit].
Unlike [main alternative], we [key difference].
```

**Prompts:**

- Would your ICP's champion repeat your value proposition to their boss, word for word? If it
  contains "seamless", "next-generation" or "AI-powered" without a concrete outcome, rewrite it.
- What outcome can you prove with a number from step 2?
- Which category do you want to be compared in? The category decides your competitors and your
  price anchor.

::: details Keelson reference answer: value proposition and positioning
**Value proposition:** *Ship frontend changes every day and undo any of them in under a minute,
without building your own flag system.*

**Positioning:**

> For frontend teams at 50–500 engineer companies who are slowed down by risky releases, Keelson
> is a release-control platform that lets any engineer roll out and roll back a change in seconds.
> Unlike general-purpose feature management suites built around backend and experimentation
> programs, Keelson is built for frontend workflows: open-source React and Next.js SDKs, preview
> environments with flags, and pricing a single team can expense.

**Proof points:** rollback from about 25 minutes to under 1 (customer data); first production flag in
under one day for most teams; open-source SDKs with public issue tracker.

**Category choice:** "release control for frontend teams" rather than "feature management". It is
narrower, so we win more often inside it, and it avoids being priced against enterprise suites.
:::

## Step 4: pricing and unit economics

**What to produce:** a pricing table (plans, value metric, prices, what is in each plan), the
reasoning for the value metric, and unit economics: ARPA, gross margin, churn, CAC, LTV, LTV:CAC
and CAC payback. Show both **blended** and **per-segment** numbers if you have more than one motion.

**Prompts:**

- What is your **value metric**: the unit that grows as the customer gets more value (seats, API
  calls, environments, monthly active users)? Is it easy for the buyer to predict?
- Which features are true Enterprise needs (SSO, audit logs, SLA, roles), and which would just
  frustrate small teams if gated?
- Can a champion buy your entry plan on a credit card without procurement? Under roughly
  $5,000–$10,000 a year that is often possible, but limits vary a lot between companies.
- Do your unit economics pass the usual rules of thumb: LTV:CAC of 3 or more, CAC payback under
  about 12–18 months? If not, which lever (price, churn, CAC) is most realistic to change?

::: details Keelson reference answer: pricing
| Plan | Price | Who it is for | Includes |
| --- | --- | --- | --- |
| Free | $0, up to 5 seats | Side projects, evaluation | Unlimited flags, 2 environments, community support |
| Team | $20/seat/month, monthly or annual | One team, credit card | Unlimited environments, preview flags, scheduled rollouts, email support |
| Enterprise | $25/seat/month, annual, min 50 seats | Multi-team, compliance | SSO/SCIM, audit logs, roles, 99.95% SLA, support with response times |

*Note: earlier modules use Keelson's current $45 Enterprise list price. This reference GTM deliberately re-prices Enterprise to $25 to win mid-market "land" deals faster, and every number below follows from that choice. Re-pricing is a legitimate GTM decision; justify yours.*

**Value metric:** seats (engineers who can change flags). It is predictable for budgeting and grows
with adoption. We considered evaluations-based pricing and rejected it: frontend traffic is spiky and
customers hated unpredictable bills in interviews.

**Segment economics (assumptions for year 1):**

| Segment | Share of new accounts | ARPA / month | CAC | Payback (80% margin) |
| --- | --- | --- | --- | --- |
| Self-serve Team (avg 18 seats) | 70% | $360 | $1,500 | ~5 months |
| Sales-assisted Enterprise (avg ~86 seats) | 30% | $2,160 | $23,000 | ~13 months |
| **Blended** | | **$900** | **~$8,000** | **~11 months** |

Blended monthly logo churn: 1.5% (self-serve churns faster, Enterprise slower).
:::

Now check your own numbers. The calculator below starts with Keelson's blended numbers. Replace
them with yours:

<UnitEconomics :arpa="900" :margin="80" :churn="1.5" :cac="8000" title="Keelson blended unit economics (replace with yours)" />

With these inputs, LTV is about $48,000 ($900 × 80% ÷ 1.5%), LTV:CAC is 6:1 and payback is about
11 months. Try two experiments: set churn to 3% (what happens to LTV?), and set CAC to $23,000 with
ARPA $2,160 to see the Enterprise segment alone. A healthy blend can hide a weak segment, which is
why the reference answer shows both.

## Step 5: competitive positioning

**What to produce:** a table of alternatives (direct competitors, adjacent tools, in-house builds,
and doing nothing), where each one wins, where you win, and your one-line response when a prospect
mentions it.

**Prompts:**

- What does your ICP use **today**? That is your real competition, and it is often a spreadsheet,
  a script or an internal tool.
- Where does each alternative honestly beat you? Write it down; your prospects already know.
- Which alternative do you lose to most often, and what would change that?

::: details Keelson reference answer: competitive positioning
| Alternative | Where it wins | Where Keelson wins | Response when mentioned |
| --- | --- | --- | --- |
| Enterprise feature-management suites | Breadth (experimentation, backend, mobile), big-company procurement trust | Frontend workflow, time to first flag, price a team can expense | "If you need a company-wide experimentation program, they are a strong choice. If you need frontend teams shipping safely this month, compare the first week." |
| Open-source self-hosted flag tools | No license cost, full control | No infrastructure to run, preview flags, audit logs, support | "Great if you have a platform team that wants to run it. Count the hours to operate it." |
| Home-grown flags (env vars, JSON config) | Already exists, zero vendor risk | Instant rollback without deploy, UI for non-authors, audit trail | "How long does a rollback take today, and who maintains the system?" |
| Hosting platform built-in flags | Bundled, no extra vendor | Works across hosts, richer targeting, governance | "Fine for one app on one host. Teams with several apps outgrow it." |
| Doing nothing (deploy freezes, careful QA) | No cost or change | Removes the freeze and the incident risk | "What does the Thursday freeze cost you per quarter?" |

**Where we lose most:** to home-grown systems when a platform team owns the decision. Response for
year 1: a migration tool that imports internal flag configs via API, and a platform-team-focused
technical session (see the partnership and sales-process sections).
:::

## ▶ Walkthrough

<SequencePlayer
  title="Defending your strategy in a review"
  :actors="[
    { id: 'you', label: 'You (learner)', icon: '🧑‍💻' },
    { id: 'rev', label: 'Reviewer', icon: '🧐' },
    { id: 'data', label: 'Your evidence', icon: '📊' },
  ]"
  :steps="[
    { from: 'you', to: 'rev', label: 'ICP: 50-500 eng, React, incidents', say: 'You open with the ICP: B2B software companies with fifty to five hundred engineers, React frontends, and a recent release incident. You also name what you are not targeting.' },
    { from: 'rev', to: 'you', label: 'why not all developers?', kind: 'error', say: 'The reviewer pushes back: why limit yourself? Every developer ships releases. This is the most common challenge to any focused ICP.' },
    { from: 'you', to: 'data', label: 'check interview evidence', kind: 'self', say: 'You go to the evidence instead of arguing. Nine of twelve interviewed teams in the ICP had a release incident last quarter. Small teams did not feel the pain.' },
    { from: 'you', to: 'rev', label: 'pain concentrates at 20+ FE eng', kind: 'res', say: 'You explain that the pain grows with team size and deploy frequency. A focused ICP means every message, case study and demo fits the people who hurt most.' },
    { from: 'rev', to: 'you', label: 'is 20 dollars a seat enough?', kind: 'req', say: 'The reviewer asks whether the price is too low to support a sales team.' },
    { from: 'you', to: 'rev', label: 'blended 6:1, Enterprise ~13 mo', kind: 'res', say: 'You show blended unit economics of six to one with an eleven month payback, and admit the Enterprise segment alone pays back in about thirteen months.' },
    { from: 'rev', to: 'you', label: 'what if churn doubles?', kind: 'error', say: 'The reviewer stress tests the model: what if monthly churn is three percent instead of one and a half?' },
    { from: 'you', to: 'data', label: 'rerun calculator: LTV halves', kind: 'self', say: 'You rerun the numbers live. LTV halves to about twenty four thousand dollars and LTV to CAC drops to three to one. Still workable, but with no margin for error.' },
    { from: 'you', to: 'rev', label: 'churn = top risk, test in 90 days', say: 'You add churn to your top three risks, with a test: track ninety day retention of the first new cohort. The reviewer is satisfied because the risk is named and measurable.' },
  ]"
/>

## Common pitfalls

::: warning An ICP that is a market
"Software companies" or "developers" is a market, not an ICP. If your ICP does not tell you which
100 companies to look at first, it is not specific enough.
:::

::: warning Top-down market sizing only
"The developer tools market is huge, we only need 1%" tells a reader nothing about whether you can
reach anyone. Build SAM bottom-up from countable companies and a realistic price.
:::

::: warning Opinions presented as evidence
"Developers will love this" is a hypothesis. "7 of 12 teams already built their own version" is
evidence. Label which is which; reviewers trust plans that admit assumptions.
:::

::: warning Unit economics that only work blended
A strong self-serve segment can hide a sales-assisted segment that never pays back. Calculate per
segment as well as blended.
:::

## Quiz

<Quiz :questions="[
  { q: 'Your capstone ICP reads: <em>companies that use JavaScript</em>. What is the best fix?', options: ['Keep it broad so you do not miss customers', 'Add firmographic, technographic and situational criteria so it points to specific companies with the pain', 'Replace it with a TAM number', 'Add more personas'], answer: 1, explain: 'An ICP should let you list the first hundred accounts. Size, stack and a triggering situation make it specific and testable.' },
  { q: 'You have not done any interviews yet. How should the problem evidence section look?', options: ['Write what customers probably think', 'Skip the section', 'Mark it clearly as assumptions and make interviews the first action in your 90-day plan', 'Quote industry reports about developer productivity in general'], answer: 2, explain: 'Honest assumptions plus a plan to test them are acceptable. Presenting guesses as evidence undermines the whole plan.' },
  { q: 'Blended LTV:CAC is 6:1, but the sales-assisted segment alone pays back in 30 months. What does this tell you?', options: ['Everything is fine because the blend is healthy', 'The sales-assisted motion needs a higher price, a lower CAC or lower churn before you scale it', 'You should stop self-serve', 'Unit economics do not matter in year one'], answer: 1, explain: 'Blended numbers can hide a weak segment. Scaling the segment with poor payback would burn cash; fix one of its levers first.' },
  { q: 'Most of your lost deals go to teams that keep their home-grown flag system. Where does that belong in your plan?', options: ['Nowhere, home-grown is not a competitor', 'In competitive positioning as a real alternative, with a response and a plan to win more of those decisions', 'Only in the risk section', 'In the pricing section as a reason to discount'], answer: 1, explain: 'Whatever the customer would do instead is your competition. Naming it lets you design responses, tools and messaging to win those decisions.' },
]" />

## Key takeaways

- The strategy section makes **five explicit choices**: ICP, problem evidence, value and
  positioning, pricing and unit economics, and competitive positioning. Each builds on the previous.
- An ICP has **firmographic, technographic and situational** criteria, named personas, and at least
  one **non-goal**.
- Size the market **bottom-up** and label every input as data or assumption.
- Separate **evidence** (behaviour, numbers, workarounds) from **assumptions**, and plan to test the
  assumptions.
- Choose a **value metric** that grows with customer value and is easy to predict; check unit
  economics **per segment**, not only blended.
- Your real competition includes **home-grown tools and doing nothing**.
