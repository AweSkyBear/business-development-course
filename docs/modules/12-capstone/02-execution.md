# Execution: pipeline, partners & 90-day plan

> After this lesson you will have the execution half of your GTM plan: a chosen motion, lead
> sources and an outreach plan, a sales process with qualification, partnership targets, pipeline
> targets that turn a revenue goal into weekly activity, an expansion plan, a 90-day plan, and an
> honest list of risks and assumptions.

## Why it matters

A strategy without execution is a nice essay. Plenty of plans describe the ICP well and then say
"we will do content, outbound and partnerships" without numbers, owners or dates. A reader cannot
tell whether the plan needs one person or ten, whether the target is achievable, or what will happen
next Monday.

The execution section answers three questions a manager, co-founder or investor will ask:

1. **How** will customers find us and buy? (motion, lead sources, sales process, partners)
2. **How much** activity does the revenue target require, and can we afford it? (pipeline math,
   expansion)
3. **What happens first**, and how will we know early whether it is working? (90-day plan, risks)

As in the strategy lesson, write into `gtm-plan-template.md`, then compare with the Keelson
reference answers in the collapsible blocks.

## Step 1: choose the motion

The **go-to-market motion** is the main way customers move from "never heard of you" to "paying".
Most developer products use one of three, or a deliberate mix:

| Motion | How customers buy | Fits when | Watch out for |
| --- | --- | --- | --- |
| **Product-led** (PLG) | Sign up, try, pay on a card, grow usage | Fast time-to-value, low price, developer users can adopt alone | Needs great onboarding and activation; small deals |
| **Sales-led** | Discovery, demo, POC, proposal, contract | High price, many stakeholders, security and procurement | High CAC; long cycles; needs qualified pipeline |
| **Partner-led** | Through integrations, resellers, marketplaces | Partners already own your ICP relationship or budget | Slow to start; you depend on partner priorities |
| **Hybrid** (PLG + sales assist) | Self-serve start, sales joins at a usage signal | Bottom-up adoption that later needs Enterprise features | Clear handoff rules or sales chases tiny accounts |

**What to produce:** your primary motion, any secondary motion, and the **rule** that connects them
(for hybrid: what signal turns a self-serve account into a sales conversation).

**Prompts:** How long until a new user gets first value? Can the champion buy without procurement?
What deal size do you expect, and does it pay for a salesperson's time (Module 3)?

::: details Keelson reference answer: motion
**Primary:** product-led. Free and Team plans, self-serve signup, open-source SDKs as the top of
the funnel.

**Secondary:** sales-assisted for Enterprise, triggered by a **product-qualified lead (PQL)**: a
workspace with **15+ weekly active users**, or a **feature-gate hit** on SSO or audit logs, or a
workspace from a company with **200+ engineers** (from enrichment data).

**Why:** time to first flag is under a day, Team plan pricing fits a credit card, and the
Enterprise features (SSO, audit logs) appear exactly when an account grows into security review.
Partner-led is a supporting channel in year 1, not a primary motion.
:::

## Step 2: lead sources and outreach plan

**What to produce:** a table of lead sources with expected volume and share of pipeline, plus the
outreach plan for the sources you work actively (who, which signal, which message, how many per
week).

**Prompts (Module 5):**

- Where do your ICP's champions already spend time: docs, GitHub, communities, conferences?
- Which **buying signals** can you detect (job postings, incident postmortems, migrations,
  funding, usage signals in your own product)?
- What is your one-sentence outbound hook, built on evidence from the strategy section?
- What is a warm path into your top accounts (champions who moved, investors, partners)?

::: details Keelson reference answer: lead sources and outreach
| Source | Type | Expected year-1 contribution |
| --- | --- | --- |
| Open-source SDK, docs, technical blog | Inbound / PLG | ~2,300 new free workspaces; main source of self-serve revenue |
| PQLs from product usage | PLG to sales | ~50% of sales-assisted meetings |
| Signal-based outbound to ICP accounts | Outbound | ~35% of sales-assisted meetings |
| Partners (CI/CD integration, consultancy referrals) | Partner | ~10% of meetings |
| Champion job changes and referrals | Warm | ~5% of meetings, highest win rate |

**Outbound plan:** 300 Tier-A ICP accounts. Signals: a job posting mentioning release engineering or
trunk-based development, a public postmortem caused by a frontend release, a migration to Next.js.
Four-touch sequence over 14 days (Module 5). Hook: *"Saw your postmortem on the checkout outage.
Teams like yours told us rollbacks took about 25 minutes because they needed a full CI run. Worth
comparing notes on how they got it under one?"* Volume: about 35 new contacts a week, one engineer-
turned-AE plus founder time.
:::

## Step 3: qualification and sales process

**What to produce:** your pipeline stages with **exit criteria** (Module 10), your qualification
criteria (Module 6), and where technical proof fits (Module 7: demo, POC with success criteria) and
commercial steps (Module 8: proposal, security review, contract).

**Prompts:** What makes an opportunity worth sales time? What would disqualify it? What does a POC
need to prove, and in how many days? Who must say yes, and in what order?

::: details Keelson reference answer: sales process
| Stage | Exit criteria (to move on) |
| --- | --- |
| 1. PQL / meeting booked | ICP match; PQL signal or reply to outreach |
| 2. Discovery | Pain confirmed with a cost (incidents, freeze, maintenance); champion identified; economic buyer named |
| 3. Technical validation | 14-day POC with 2–3 written success criteria (e.g. rollback under 1 min, SSO working) |
| 4. Proposal | Business case shared with economic buyer; pricing option chosen |
| 5. Security & procurement | Security questionnaire done; DPA signed; order form in procurement |
| 6. Closed won / lost | Signed, or loss reason recorded |

**Qualification (MEDDICC-lite):** Metrics (incident cost or freeze cost), Economic buyer (VP/Dir
Eng), Decision process (who signs, security review needed?), Pain (named and costed), Champion
(staff/lead FE engineer with influence), Competition (home-grown? suite?). **Disqualify** if fewer
than 20 frontend engineers (route to self-serve), on-premise required, or no deploy pipeline.
:::

## Step 4: partnership targets

**What to produce:** two to four target partners, each with the partnership type (Module 9), the
value for each side, the first concrete step, and how you will measure it.

**Prompts:** Which products does your ICP already use alongside yours? Who already has the trust or
the budget relationship you want? What is the smallest integration or co-marketing step that proves
the partnership is worth more investment?

::: details Keelson reference answer: partnerships
| Partner (type) | Value for them | Value for Keelson | First step | Metric |
| --- | --- | --- | --- | --- |
| A CI/CD platform (integration) | Safer deploys story for their users | Listed where releases happen | Build a "deploy behind flag" action; listing in their marketplace | Installs → workspaces |
| An observability vendor (integration) | Release markers enrich their incident timelines | Auto-rollback on error spike, strong demo | Webhook integration + joint blog post | Joint accounts using both |
| 2 frontend consultancies (referral) | A tool that makes their projects safer; referral fee | Warm intros to their clients | Free partner workspace; one co-delivered workshop | Referred opps |
| GitHub Marketplace (listing) | Apps for their users | Discovery by developers | Listing for the Team plan | Signups from listing |
:::

## Step 5: pipeline targets

**What to produce:** a revenue target split by source (new self-serve, new sales-assisted,
expansion), and the reverse funnel that turns the sales-assisted target into weekly activity
(Module 10). Then check capacity: can the people you have actually do that much?

Here is Keelson's sales-assisted target in the calculator. Change the inputs to your own:

<FunnelMath :target="300000" :deal="24000" :win="25" :oppRate="50" :meetingRate="40" :replyRate="8" :weeks="46" title="Keelson sales-assisted new ARR (replace with yours)" />

With these inputs: $300,000 ÷ $24,000 is 13 deals (rounded up), which needs 52 qualified
opportunities at a 25% win rate, 104 discovery meetings, 260 positive replies, and about 3,250
prospects contacted: roughly **71 a week**. That is too much for one person doing pure outbound.
Keelson's plan assumes about half of meetings come from PQLs, which roughly halves the outbound
volume needed. Write down assumptions like that explicitly; they are where the plan can break.

::: tip 🌉 Engineering bridge
This is **capacity planning**. You start from the required throughput (revenue), divide by the
yield at each stage (conversion rates), and get the load each stage must handle. Then you check it
against the capacity of your workers (people's hours). And just like with systems, improving the
bottleneck's yield (say, win rate from 25% to 30%) is often cheaper than adding capacity.
:::

::: details Keelson reference answer: pipeline targets
| Source | Year-1 target | Logic |
| --- | --- | --- |
| New self-serve ARR | $400,000 | ~93 new paying Team accounts × avg $4,320 ARR (18 seats × $240); needs ~2,300 new workspaces at 4% free-to-paid |
| New sales-assisted ARR | $300,000 | 13 Enterprise deals × $24,000 (80 seats × $300) |
| Expansion ARR (existing $1.0M base) | $260,000 | Seats, Team→Enterprise upgrades, new teams (see expansion plan) |
| Churn + contraction | −$130,000 | 13% of starting ARR (assumption from last year) |
| **Ending ARR** | **about $1.83M** | $1.0M + $700k new + $260k expansion − $130k |

**Weekly activity (sales-assisted):** ~2.3 discovery meetings, ~1.1 new qualified opportunities;
outbound ~35 new contacts a week if half the meetings come from PQLs. **Self-serve:** ~50 new
workspaces a week; activation target 40% (first production flag within 7 days).

**Capacity:** one AE (ex-engineer) + founder for sales-assisted; one SE shared with support for
POCs. At 104 meetings and ~26 POCs a year (half of 52 opps), that is feasible; above ~40 POCs a
second SE is needed.
:::

## Step 6: expansion plan

**What to produce:** your NRR target and the plays that get you there (Module 11): which signals
you watch, what you do when they fire, and which accounts get QBRs.

::: details Keelson reference answer: expansion
**Target:** NRR 113% (Module 11's worked example): +$260k expansion, −$40k contraction, −$90k
churn on $1.0M.

**Plays:**

- **Seat threshold:** at 90% seat utilisation, an in-app prompt plus an email from the account
  owner offering more seats before anyone is blocked.
- **Enterprise upsell:** a feature-gate hit on SSO or audit logs creates a task for the AE within
  24 hours; offer a security-review pack.
- **New teams:** watch for signups from new team aliases in a paid account's domain; ask the
  champion for an internal demo, using their own numbers.
- **QBRs:** the top 30 accounts by ARR get a quarterly value review; renewals start at T-120.
- **Champion tracking:** monthly check of champions' job changes; each move gets a congratulations
  and, a few weeks later, a trial workspace offer.
:::

## Step 7: the 90-day plan

**What to produce:** one page, three blocks of about a month, each with **actions, owners and
measurable outcomes**. The 90-day plan is where reviewers decide whether you can execute. It
should include tests of your riskiest assumptions (step 8), not only "business as usual".

::: details Keelson reference answer: 90-day plan
| Window | Actions | Owner | Outcomes (measurable) |
| --- | --- | --- | --- |
| **Days 1–30** | Ship PQL scoring (15+ WAU, gate hits, company size) to CRM; launch outbound to first 100 Tier-A accounts; sign first consultancy partner; publish rollback benchmark post | Eng lead, AE, founder | PQL alerts live; 8 discovery meetings; 1 partner signed; 600 new workspaces |
| **Days 31–60** | Run first 4 POCs with written success criteria; ship CI/CD marketplace action; start T-120 reviews for Q2 renewals; interview 5 platform-team leads (risk test) | SE, AE, PM | 4 POCs, 2 at proposal; action listed; 5 interviews synthesised |
| **Days 61–90** | First Enterprise closes; QBRs for top 10 accounts; measure 90-day retention of first new cohort; review funnel conversion vs plan | AE, CSM, founder | 2 deals closed (~$48k ARR); QBRs held; retention and conversion report; plan updated |
:::

## Step 8: risks and assumptions

**What to produce:** the five or so assumptions that would break the plan if wrong, each with a
**cheap test**, a deadline and what you will do if it fails. This section is often what separates a
strong plan from an average one.

::: details Keelson reference answer: risks and assumptions
| Assumption | If wrong | Cheap test (by when) | Plan B |
| --- | --- | --- | --- |
| Half of sales meetings come from PQLs | Outbound load doubles | Count PQL-sourced meetings by day 60 | Add an SDR or narrow ICP to higher-signal accounts |
| Win rate 25% against home-grown | Need 2× pipeline | Track win/loss on first 12 opps | Build config-import tool; platform-team session |
| 4% free-to-paid conversion | Self-serve misses by up to half | Weekly cohort conversion from day 30 | Improve activation (onboarding flow, templates) |
| Monthly churn stays at 1.5% | LTV halves at 3% | 90-day cohort retention | Onboarding SLA, health scores for self-serve |
| Platform teams accept hosted tools | Lose biggest accounts | 5 platform-lead interviews by day 60 | Self-hosted relay option on roadmap |
:::

## ▶ Walkthrough

<SequencePlayer
  title="From a revenue target to Monday morning"
  :actors="[
    { id: 'you', label: 'You (learner)', icon: '🧑‍💻' },
    { id: 'plan', label: 'GTM plan', icon: '📄' },
    { id: 'calc', label: 'Funnel model', icon: '🧮' },
    { id: 'mgr', label: 'Manager', icon: '💼' },
  ]"
  :steps="[
    { from: 'mgr', to: 'you', label: 'target: 700k new ARR', kind: 'req', say: 'Your manager sets the target: seven hundred thousand dollars of new annual recurring revenue this year. Your job is to show whether and how it is achievable.' },
    { from: 'you', to: 'plan', label: 'split: 400k PLG, 300k sales', kind: 'self', say: 'You split the target by motion, because self-serve and sales-assisted revenue have completely different funnels, costs and people.' },
    { from: 'you', to: 'calc', label: '300k / 24k = 13 deals', say: 'You enter the sales-assisted target into the reverse funnel. Thirteen deals at twenty four thousand dollars each.' },
    { from: 'calc', to: 'you', label: '52 opps, 104 mtgs, 71 contacts/wk', kind: 'res', say: 'The model returns fifty two opportunities, one hundred and four meetings, and about seventy one new contacts every week for pure outbound.' },
    { from: 'you', to: 'you', label: 'capacity check: too much for 1', kind: 'error', say: 'You check capacity. Seventy one personalised contacts a week on top of meetings and POCs is too much for one account executive.' },
    { from: 'you', to: 'plan', label: 'assume 50% meetings from PQLs', say: 'You add a lever: half the meetings will come from product qualified leads. You write it down as an explicit assumption with a test by day sixty.' },
    { from: 'you', to: 'plan', label: '90-day plan: PQL scoring first', say: 'Because the plan depends on PQLs, building PQL scoring becomes the first action in the ninety day plan, owned by the engineering lead.' },
    { from: 'you', to: 'mgr', label: 'yes, if: PQLs + 1 SE', say: 'You present the answer first: the target is achievable with the current team if PQLs deliver half the meetings, and needs a second engineer for POCs if win rates fall.' },
    { from: 'mgr', to: 'you', label: 'agreed. review on day 60', kind: 'res', say: 'Your manager agrees and books a review on day sixty, when the PQL assumption will be tested with real data.' },
    { from: 'you', to: 'you', label: 'Monday: 35 contacts, 2 mtgs', kind: 'self', say: 'The plan now tells you what Monday looks like: about thirty five new outbound contacts this week, two or three discovery meetings, and the PQL ticket in progress.' },
  ]"
/>

## Common pitfalls

::: warning Every motion at once
"We will do PLG, outbound, partners, events and ads" usually means none of them gets done well. Pick
one primary motion, one secondary, and say what you are not doing this year.
:::

::: warning A revenue target without a funnel
A target that is not converted into opportunities, meetings and weekly activity is a wish. Run the
reverse funnel and check it against the hours people actually have.
:::

::: warning A 90-day plan of activities, not outcomes
"Do outreach" and "explore partnerships" cannot be checked. Write outcomes you can measure on day
90: meetings held, POCs run, partner signed, retention measured.
:::

::: warning Hiding the risky assumptions
Every plan rests on a few assumptions. Plans that hide them get rejected or, worse, approved and then
fail. Name them, test them cheaply, and say what you will do if they turn out wrong.
:::

## Quiz

<Quiz :questions="[
  { q: 'Your product has a 10-minute setup, a $15 per seat plan, and users who are individual developers. Which primary motion fits best?', options: ['Sales-led with POCs for every account', 'Product-led, possibly with sales assist later for larger accounts', 'Partner-led through resellers only', 'Field sales at conferences'], answer: 1, explain: 'Fast time-to-value, a low price and developer users who adopt alone point to product-led growth. Sales assist can be added when accounts grow into Enterprise needs.' },
  { q: 'The reverse funnel says you need 90 new outbound contacts a week, and you have one person with half their time available. What should the plan do?', options: ['Keep the number and hope', 'Add explicit levers or resources: PQLs, partners, better conversion, or a hire, each written as an assumption with a test', 'Lower the win rate', 'Remove the funnel from the plan'], answer: 1, explain: 'A plan must be executable. Name what closes the gap and how you will check early whether it works.' },
  { q: 'Which is the strongest line in a 90-day plan?', options: ['Explore partnership opportunities', 'Do lots of outreach', 'By day 45: one consultancy partner signed with a co-delivered workshop scheduled; metric: referred opportunities', 'Improve the product'], answer: 2, explain: 'It has a deadline, a concrete outcome, and a metric. The others cannot be checked on day 90.' },
  { q: 'Your plan assumes 4% free-to-paid conversion, but you have no data yet. What is the best way to handle it?', options: ['Present it as a fact', 'List it as a key assumption, measure weekly cohort conversion from day 30, and state a plan B if it is lower', 'Assume 10% to be safe', 'Leave self-serve out of the plan'], answer: 1, explain: 'Named assumption, cheap early test, and a fallback. That is what makes a plan trustworthy.' },
]" />

## Key takeaways

- Choose **one primary motion** (product-led, sales-led, partner-led) and, for hybrids, the **rule**
  that hands an account from product to sales (for example a PQL).
- List **lead sources** with expected share of pipeline, and write a concrete, signal-based outreach
  plan for the sources you work actively.
- Define **pipeline stages with exit criteria** and a qualification checklist, including when to
  disqualify.
- Partnerships start small: a **first concrete step and a metric** for each target partner.
- Turn the revenue target into **weekly activity** with the reverse funnel, then check **capacity**.
- A **90-day plan** lists measurable outcomes with owners, and tests the **riskiest assumptions**
  first.
