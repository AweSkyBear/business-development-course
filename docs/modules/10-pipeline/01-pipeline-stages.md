# Pipeline stages & exit criteria

> After this lesson you can define pipeline stages as a state machine with verifiable exit
> criteria, read a pipeline using probability, coverage, aging and velocity, and clean out the
> stuck deals that make every forecast wrong.

## Why it matters

Your founder shares the CRM dashboard: *"We have $1.2M in pipeline, so this quarter is safe."* You
open the list. Half the deals have not had an activity in two months. One "Proposal" deal is a
company that downloaded a whitepaper. Another, marked "Negotiation", is with a startup that ran
out of money in the spring. Nobody lied; everyone just used the stages differently.

A pipeline is only useful if each stage means the same thing to everyone, and if a deal can only
enter a stage when something verifiable has happened. That is a state machine with guards, and
engineers already know how to build those.

## The pipeline as a state machine

A **pipeline** is the set of open opportunities, each in exactly one **stage**. A stage is a state.
The **exit criteria** are the guards on the transitions: conditions that must be true, with
evidence, before a deal may move forward.

::: tip 🌉 Engineering bridge
Think of a deal as an object with a `stage` field and a transition function. Exit criteria are the
guards: `canAdvance(deal)` returns true only when the evidence is in the record. Like a CI pipeline,
a deal cannot reach "deploy" (Closed won) without passing the earlier gates, and a failed check
sends it back. A stage that anyone can set by hand, without a guard, is a mutable global variable:
the source of most forecasting bugs.
:::

Two rules make the model work:

1. **Exit criteria are buyer actions, not seller feelings.** "Had a great call" is a feeling. "The
   VP of Engineering confirmed the budget owner and the evaluation date in writing" is a fact.
2. **Every deal has a next step with a date.** An open deal without a scheduled next step is not
   in the pipeline; it is in a waiting room.

## A typical stage model

Here is a stage model for Keelson's Enterprise deals. Names vary between companies; what matters
is that the criteria are explicit. The qualification evidence comes from
[Module 06](/modules/06-qualification/03-qualification-frameworks), and the POC rules from
[Module 07](/modules/07-technical-selling/02-poc-pilots).

| # | Stage | Meaning | Exit criteria (all required to move on) | Probability (example) |
| --- | --- | --- | --- | --- |
| 0 | **Lead** | A person or account showed interest or fits the ICP | Meeting held with someone in the target persona | — (not in pipeline) |
| 1 | **Qualified** | Real problem, plausible fit | Pain confirmed in their words; ICP fit; next meeting booked | 10% |
| 2 | **Discovery** | We understand the situation and buying process | Impact quantified; economic buyer identified; decision process and timeline known | 20% |
| 3 | **Solution / POC** | Proving we solve it | Written success criteria agreed; POC or technical validation passed | 40% |
| 4 | **Proposal** | Commercial offer on the table | Proposal sent and reviewed with the economic buyer; mutual action plan agreed | 60% |
| 5 | **Negotiation** | Terms, legal, procurement | Verbal yes; security review passed; procurement and legal engaged | 80% |
| 6 | **Closed won** | Signed | Signed order form or contract | 100% |
| 7 | **Closed lost** | Not happening (now) | Loss reason recorded from a fixed list | 0% |

Keep the number of stages small (five to seven open stages). Each extra stage is another field
someone must keep accurate.

### Stage probability

**Stage probability** is the chance that a deal in that stage eventually closes won. The numbers in
the table are placeholders. Replace them with your own history as soon as you have 30–50 closed
deals: for each stage, count deals that ever reached it and how many of those were won.

```text
P(win | reached stage S) = won deals that reached S / all closed deals that reached S
```

Until you have enough data, use conservative defaults and say so on the dashboard.

### Allowed transitions

Deals do not only move forward. Define which moves are allowed:

| From | Allowed to | Why |
| --- | --- | --- |
| Any open stage | Next stage | Exit criteria met |
| Any open stage | An **earlier** stage | New information (champion left, budget moved, scope changed) |
| Any open stage | Closed lost | Disqualified or lost; reason required |
| Closed lost | Qualified | Re-opened later; create a **new** opportunity, keep the old one for history |

Skipping stages (Qualified straight to Proposal) should be rare and flagged: it usually means
discovery was skipped and the deal is weaker than it looks. Regression is healthy: a pipeline where
deals never move backwards is a pipeline where nobody updates the truth.

## Reading a pipeline: four numbers

### 1. Pipeline coverage

```text
coverage = open pipeline value expected to close in the period / remaining target for the period
```

If Keelson needs $150,000 of new ARR this quarter and has $450,000 of open pipeline closing this
quarter, coverage is 3x. A common rule of thumb is to want about 3x coverage, but the right ratio
is **1 ÷ your win rate** from that stage mix: if you historically win 25% of pipeline, you need
4x. Calculate it from your data rather than adopting someone else's number.

### 2. Weighted pipeline

```text
weighted pipeline = Σ (deal amount × stage probability)
```

Coverage counts every dollar equally; weighted pipeline discounts early-stage deals. You will use
both in [lesson 4](/modules/10-pipeline/04-forecasting-automation).

### 3. Aging

**Age in stage** = days since the deal entered its current stage. For each stage, compare deals
with the typical time for *won* deals in that stage. If won deals spend a median of 18 days in
Discovery, a deal that has been there 60 days is not "taking a bit longer"; it is very likely dead.

### 4. Velocity

How fast deals move through the whole pipeline. You will compute the full **sales velocity**
formula in [lesson 2](/modules/10-pipeline/02-funnel-math); at the stage level, track median days
per stage and conversion per stage, like latency and error rate per service.

## Cleaning stuck deals

Stuck deals inflate coverage and make forecasts optimistic. Put a policy in writing and run it
weekly:

| Rule | Action |
| --- | --- |
| No activity in 21 days | Owner must log a next step with a date or explain in the deal review |
| Age in stage more than 2x median for won deals | Flag as at-risk; discuss in deal review |
| Close date in the past | Owner must update the date **and** the reason, or close it |
| No activity in 60 days | Close as lost with reason "no decision / went dark" |

Closing a stale deal is not failure; it is correcting the data. You can re-open it the day the
buyer replies. A short, honest email often revives or ends it cleanly:

> Subject: Close the file on progressive delivery?
>
> Hi Priya, I have not heard back since our call on rollout targeting, which usually means the
> timing is off. Totally fine. Should I close this on my side for now and check back in Q3, or is
> there something I can help unblock?

## ▶ Walkthrough

<SequencePlayer
  title="One deal moves through the stages, another moves back"
  :actors="[
    { id: 'rep', label: 'Keelson AE', icon: '🧑‍💻' },
    { id: 'crm', label: 'CRM', icon: '🗄️' },
    { id: 'acme', label: 'Acme Logistics', icon: '🚚' },
    { id: 'north', label: 'Northwind', icon: '🏥' },
  ]"
  :steps="[
    { from: 'acme', to: 'rep', label: 'discovery call: pain confirmed', kind: 'res', say: 'Acme Logistics confirms the pain in their own words: three rollback incidents last quarter. A second meeting is booked. Exit criteria for Qualified are met.' },
    { from: 'rep', to: 'crm', label: 'Qualified → Discovery', say: 'The rep moves the deal to Discovery and fills the required fields: pain, next step, next step date. The CRM refuses the move without them.' },
    { from: 'acme', to: 'rep', label: 'VP owns budget, decision by June', kind: 'res', say: 'On the next call the rep learns the economic buyer, the impact in engineer hours, and the decision date. That is the Discovery exit criteria.' },
    { from: 'rep', to: 'crm', label: 'Discovery → Solution / POC', say: 'The deal moves to Solution. Written POC success criteria are attached to the record, so everyone can see what a win looks like.' },
    { from: 'acme', to: 'rep', label: 'POC passed all 3 criteria', kind: 'event', say: 'The two week proof of concept passes all three criteria. The rep sends a proposal and reviews it with the VP. The deal reaches Proposal at sixty percent.' },
    { from: 'north', to: 'rep', label: 'champion leaving the company', kind: 'error', say: 'Meanwhile at Northwind Health, a deal in Proposal hits trouble. The champion announces she is leaving, and nobody else has seen the proposal.' },
    { from: 'rep', to: 'crm', label: 'Proposal → Discovery (regress)', kind: 'error', say: 'The rep moves Northwind back to Discovery. The economic buyer and decision process are unknown again, so the old probability would be a lie.' },
    { from: 'crm', to: 'rep', label: 'forecast drops, task created', kind: 'event', say: 'The weighted pipeline drops honestly, and the CRM creates a task: map new stakeholders within one week.' },
    { from: 'rep', to: 'north', label: 'ask champion for a handover intro', say: 'Before she leaves, the rep asks the champion for an introduction to her successor and the platform lead.' },
    { label: 'weekly review: Acme on track, Northwind at risk', over: ['rep', 'crm'], say: 'In the weekly review the data matches reality: Acme is on track for June, Northwind is at risk with a concrete recovery plan.' },
  ]"
/>

## Common pitfalls

::: warning Stages based on seller activity
"Demo given" and "Proposal sent" describe what *you* did. Exit criteria should describe what the
*buyer* did or confirmed. You can send ten proposals to someone who never read one.
:::

::: warning Happy ears
After a friendly call it is tempting to move a deal forward. If you cannot point to the evidence in
the record, the guard has not passed.
:::

::: warning Never closing anything
A rep with 60 open deals and no closed-lost deals is not unusually successful; their pipeline is
full of ghosts. Enforce the stale-deal policy and celebrate clean closes.
:::

::: warning Borrowing probabilities
Stage probabilities from a blog post or another company describe a different sales motion. Use
them only until you have your own history, and label them as defaults.
:::

## Quiz

<Quiz :questions="[
  { q: 'A rep wants to move a deal to Proposal because the call was very positive. The economic buyer has not been identified and there is no decision date. What do you do?', options: ['Move it, the energy was great', 'Keep it in Discovery until the economic buyer and decision process are confirmed', 'Move it straight to Negotiation to raise the forecast', 'Close it as lost'], answer: 1, explain: 'Exit criteria are guards based on evidence. Without the buyer and process, the Discovery guard has not passed.' },
  { q: 'Keelson needs $200,000 of new ARR this quarter and historically wins about 25 percent of qualified pipeline by value. How much pipeline should it want?', options: ['$200,000', 'About $600,000, because 3x is the rule', 'About $800,000, because 1 divided by 0.25 is 4x', '$2,000,000'], answer: 2, explain: 'Required coverage is about 1 divided by your win rate. The 3x rule of thumb would leave a 25 percent win-rate team short.' },
  { q: 'Won deals spend a median of 15 days in Discovery. A deal has been in Discovery for 50 days with no activity for 30 days. What does the stale-deal policy suggest?', options: ['Wait another month', 'Flag it as at-risk, require a dated next step or an explanation, and close it if the buyer stays silent', 'Move it forward to Proposal to restart momentum', 'Delete the record'], answer: 1, explain: 'Age far beyond the median plus no activity means the deal is probably dead. Force a decision: a real next step, or a clean close.' },
  { q: 'A champion in a Proposal-stage deal leaves the company. What is the correct state transition?', options: ['Keep it in Proposal, the proposal is still valid', 'Move it back to an earlier stage such as Discovery, since the buying process is unknown again', 'Mark it Closed won', 'Delete it to keep the CRM clean'], answer: 1, explain: 'Regression is allowed and healthy. The facts that justified Proposal are no longer true, so the stage and probability must reflect that.' },
]" />

## Key takeaways

- A pipeline is a **state machine**: stages are states, **exit criteria are guards** based on buyer
  actions and evidence.
- Keep **five to seven open stages**, each with explicit criteria and a probability you will
  replace with your own history.
- Allow **regression**; flag skipped stages; require a reason for every closed-lost deal.
- Read the pipeline with **coverage** (target about 1 ÷ win rate), **weighted pipeline**, **aging**
  and **velocity**.
- Run a written **stale-deal policy** weekly; closing dead deals is data correction, not failure.
