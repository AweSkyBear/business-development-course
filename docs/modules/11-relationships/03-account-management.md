# Onboarding, adoption & account management

> After this lesson you can plan an onboarding that reaches first value fast, build a health score
> from product usage data, run a QBR, map an account's stakeholders, and handle an escalation or
> incident in a way that strengthens the relationship.

## Why it matters

The contract is signed. Sales celebrates. Three months later, the customer's usage dashboard shows
four active users out of the forty seats they bought, and the champion who pushed for the deal has
gone quiet. Nine months later, the renewal email gets no reply.

This pattern is the most common way software companies lose money, and it is almost always visible
in the data long before the renewal. Customers rarely churn because of one dramatic event. They churn
because they never got value, or because value was never made visible to the people who pay.

Engineers are central here. You build the onboarding flows, you can instrument and query usage, you
know which integrations break, and you are paged when the service goes down. Account management is
where your technical work turns directly into retained revenue. Module 3 showed why that matters:
churn is the variable that quietly decides LTV.

## The sale is the start

| Stage | The customer is asking | Your job |
| --- | --- | --- |
| **Onboarding** (days 0–30) | "Can we get this working?" | Remove friction, reach first value |
| **Adoption** (days 30–180) | "Is this becoming part of how we work?" | Spread usage, build habits |
| **Value realisation** (ongoing) | "Was this worth it?" | Measure and show outcomes |
| **Renewal / expansion** (last 120 days) | "Should we keep it, and more of it?" | Make the decision obvious (Lesson 4) |

## Onboarding and time-to-value

**Time-to-value (TTV)** is the time from signature (or signup) to the moment the customer first gets
the outcome they bought. For Keelson, "first value" is not "SDK installed". It is "the first
production release shipped behind a flag and rolled back in under a minute", because that is the
pain they bought for.

Define first value **in the customer's terms**, from the discovery notes (Module 6) and the POC
success criteria (Module 7). Then plan backwards from it.

### A 30/60/90 onboarding plan (Keelson at Acme Logistics)

| Window | Milestone | Owner | Evidence |
| --- | --- | --- | --- |
| Week 1 | Kickoff, SSO configured, SDK in the checkout app | Keelson SE + Acme tech lead | First flag evaluated in staging |
| Week 2 | **First value:** one production release behind a flag | Acme checkout team | Flag toggled in prod; rollback test under 1 min |
| Day 30 | Checkout team uses flags for every release | Acme tech lead | 80%+ of releases flagged |
| Day 60 | Second team onboarded; flag hygiene policy agreed | Champion | Stale-flag count under 20 |
| Day 90 | Success review with the VP: incidents and rollback time vs baseline | Keelson CSM + champion | Metrics in the QBR deck |

Rules of thumb: put first value in the **first two weeks** for a developer tool; every week of delay
lowers the odds of real adoption. Agree the plan *before* signature, inside the mutual action plan
(Module 6), so onboarding starts on day one rather than after a "handoff".

## Success plans

A **success plan** is a one-page agreement between you and the customer on what success means this
year. It is the post-sale version of the business case.

```text
SUCCESS PLAN — Acme Logistics × Keelson (FY2027)

Business goal (theirs): Ship checkout changes daily without weekend incidents.
Baseline (Jan):  rollback 25 min · 3 release incidents/quarter · deploys 2/week
Target (Dec):    rollback under 1 min · 0-1 incidents/quarter · deploys daily
Milestones:      M1 first value (Feb) · M2 all checkout releases flagged (Mar)
                 M3 second team (May) · M4 exec review (Jun)
Owners:          Acme: Priya Shah (champion), Jordan Lee (VP Eng, sponsor)
                 Keelson: CSM, SE
Review cadence:  monthly with champion · quarterly with sponsor (QBR)
```

## Health scores: engineers can build these

A **health score** combines signals into one number that predicts whether an account will renew and
grow. Many companies buy a customer success platform for this. You can build a good first version
with a SQL query over your product events.

| Signal | Why it predicts | Example measure (last 30 days) | Weight |
| --- | --- | --- | --- |
| **Breadth** | Value spread across the team | Active users ÷ seats purchased | 30% |
| **Depth** | Core feature used, not just login | Production flag toggles per week | 25% |
| **Trend** | Direction matters more than level | Weekly active users vs 60 days ago | 20% |
| **Relationship** | Someone with influence cares | Champion active + exec touch in last 90 days | 15% |
| **Friction** | Pain that has not been solved | Open P1/P2 tickets, failed SDK calls | 10% (negative) |

```sql
-- Health score v1: one row per account, 0-100
select a.account_id,
  round(
    30 * least(active_users_30d::float / nullif(seats, 0), 1)
  + 25 * least(prod_toggles_per_week / 20.0, 1)
  + 20 * case when wau_now >= wau_60d_ago then 1 else wau_now::float / nullif(wau_60d_ago, 0) end
  + 15 * (case when champion_active then 0.6 else 0 end + case when exec_touch_90d then 0.4 else 0 end)
  - 10 * least(open_p1_p2_tickets / 3.0, 1)
  ) as health
from account_signals a;
```

Then bucket it: **green 70+, yellow 40–69, red under 40**. Those cut-offs are a starting point, not a
law. Validate them: look at accounts that churned last year and check whether your score would have
flagged them three to six months earlier. If not, change the weights.

::: tip 🌉 Engineering bridge
A health score is an **SLO for a customer relationship**. Usage signals are your SLIs, the green and
red thresholds are your objectives, and a drop into red should page someone, just like an error
budget burn alert. And like any model, it needs a **backtest**: score past accounts and check it
against what actually happened (churned or renewed) before you trust it.
:::

## Stakeholder maps

Deals are won by a buying committee (Module 2) and lost by one too. After the sale, people change
roles, leave, or were never convinced. A **stakeholder map** keeps you honest about who matters.

| Person | Role | Influence | Stance | Cares about | Last contact |
| --- | --- | --- | --- | --- | --- |
| Priya Shah | Staff eng, checkout | Medium | Champion | Fewer weekend pages | 2 days ago |
| Jordan Lee | VP Engineering | High | Supportive | Delivery speed, headcount | 7 weeks ago |
| Sam Ortiz | Director, Platform | High | Skeptical | Owns internal tooling; prefers build | Never |
| Lee Wong | Procurement | Medium | Neutral | Vendor count, price | At signature |

Plot people on **influence vs stance**. Your risks are high-influence people who are skeptical or
unknown (Sam Ortiz above), and accounts with a **single-threaded** relationship (only one champion).
Rule of thumb: aim for at least three engaged contacts per account, one of them at budget-owner
level.

## QBRs and EBRs

A **Quarterly Business Review** (QBR) or **Executive Business Review** (EBR) is a meeting with the
customer's sponsor to review value delivered and agree what comes next. Most are boring status
reports. A good one is answer-first (Lesson 1) and about *their* goals.

| Section | Time | Content |
| --- | --- | --- |
| 1. Their goals, restated | 3 min | The success plan goal in their words |
| 2. Results vs baseline | 7 min | Rollback time, incidents, deploy frequency, with numbers |
| 3. What did not go well | 5 min | Honest: the SDK bug, the slow second team |
| 4. Next quarter plan | 7 min | Milestones, owners, what you need from them |
| 5. Roadmap relevant to them | 5 min | Only features that serve their goals |
| 6. The ask | 3 min | An intro, a decision, a reference, an expansion conversation |

The "what did not go well" section is what makes executives trust the rest. Bring it up before they
do.

## Escalations and incidents with customers

Things break. How you handle a customer-facing incident often matters more for the relationship than
months of smooth operation. Customers remember how you behaved under pressure.

If your company has an incident process, the customer-facing side is a **communications layer** on
top of it:

| Phase | Internal (incident management) | Customer-facing |
| --- | --- | --- |
| Detect | Alert fires, incident declared | Proactive notice **before** the customer notices, if possible |
| Respond | Incident commander, mitigation | Updates on a fixed cadence (e.g. every 30 min), even if "no change" |
| Resolve | Fix, verify | Clear "resolved" message with what they need to do, if anything |
| Learn | Blameless postmortem | Customer-facing summary within 5 business days: cause, impact, fixes, dates |

A customer-facing update that works:

```text
[Update 3 · 14:30 UTC] Keelson flag evaluation latency — Contoso Retail

Status: Mitigated. Flag evaluations are back to normal latency (p95 under 50 ms)
since 14:12 UTC.
Impact on you: between 13:41 and 14:12, about 6% of flag evaluations in EU
fell back to default values. Your SDKs behaved as configured (fail-safe defaults).
What we are doing: monitoring for 2 hours; root cause analysis under way.
Next update: 16:30 UTC, or sooner if anything changes.
Your contact: Sam (direct line in this thread).
```

Facts, impact in their terms, what happens next, when you will speak again. No speculation, no
blame, no marketing language.

::: tip 🌉 Engineering bridge
You already know this playbook: **incident commander, status page, fixed update cadence, blameless
postmortem**. Customer communication is the same discipline pointed outward. The only new rule:
translate impact into *their* business ("6% of checkout sessions saw the old banner") rather than
your system ("EU-west evaluator p95 degraded").
:::

## Churn signals

| Signal | Where you see it | What to do |
| --- | --- | --- |
| Usage drops for 3+ weeks | Product analytics | Reach out to champion; ask, do not assume |
| Champion leaves or changes role | LinkedIn, bounced email | Re-map stakeholders within a week; follow the champion (Lesson 4) |
| New exec arrives | Org announcement | Get a meeting in their first 60 days, value story ready |
| Repeated P1 tickets on the same issue | Support queue | Escalate internally; exec-to-exec call |
| "Can you send us the data export docs?" | Support or email | Ask directly about their plans |
| Silence before renewal | Unanswered emails | Go multi-threaded; ask the sponsor for 15 minutes |
| Budget cuts or layoffs announced | News | Prepare a cost-justification one-pager proactively |

## ▶ Walkthrough

<SequencePlayer
  title="A customer incident handled well"
  :actors="[
    { id: 'you', label: 'You (eng/CSM)', icon: '🧑‍💻' },
    { id: 'ic', label: 'Incident cmdr', icon: '🚨' },
    { id: 'champ', label: 'Contoso lead', icon: '🙋' },
    { id: 'vp', label: 'Contoso VP', icon: '💼' },
  ]"
  :steps="[
    { from: 'ic', to: 'you', label: 'SEV2: EU eval latency spike', kind: 'error', say: 'An alert fires: flag evaluation latency in the EU region is spiking. The incident commander declares a severity two incident and you are assigned customer communications.' },
    { from: 'you', to: 'you', label: 'who is affected? Contoso EU', kind: 'self', say: 'You query which accounts had evaluations in the affected region. Contoso Retail is the largest, and it is their peak shopping hour.' },
    { from: 'you', to: 'champ', label: 'proactive notice before they ask', say: 'You message the Contoso tech lead before they notice: what is happening, what their SDKs will do, and when the next update comes. Being first changes the tone of everything after.' },
    { from: 'champ', to: 'you', label: 'are we serving wrong prices?', kind: 'req', say: 'The tech lead asks the question that matters to them: could customers see wrong prices? You check with the incident commander instead of guessing.' },
    { from: 'ic', to: 'you', label: 'fallback to defaults, no prices', kind: 'res', say: 'The incident commander confirms the SDKs fell back to safe default values. Pricing flags default to the current price, so no wrong prices were shown.' },
    { from: 'you', to: 'champ', label: 'update every 30 min, facts only', say: 'You send updates every thirty minutes, even when nothing changed. Each one has status, impact in their terms, and the time of the next update.' },
    { from: 'ic', to: 'you', label: 'mitigated after 31 min', kind: 'event', say: 'The incident is mitigated after thirty one minutes. You send a clear resolved message and promise a written summary within five business days.' },
    { from: 'you', to: 'vp', label: 'postmortem summary + fixes', say: 'You send the customer facing postmortem to the Contoso VP: cause, impact, three concrete fixes with dates, and how they can verify them.' },
    { from: 'vp', to: 'you', label: 'appreciated the transparency', kind: 'res', say: 'The VP replies that the transparency was better than from vendors who never had an incident. Trust went up, not down.' },
    { from: 'you', to: 'you', label: 'health score: watch for 30 days', kind: 'self', say: 'You flag the account for extra attention for thirty days and add the incident to the next QBR agenda, in the what did not go well section.' },
  ]"
/>

## Common pitfalls

::: warning Defining value as "installed"
An SDK installed in staging is not value. If you measure onboarding by setup steps rather than the
outcome the customer bought, you will report green accounts that churn.
:::

::: warning Single-threaded accounts
If one champion is your only relationship, their resignation is your churn event. Build at least
three relationships per account, including the budget owner.
:::

::: warning Going silent during an incident
Silence is interpreted as either incompetence or hiding something. A "no change, next update at
15:00" message is far better than nothing.
:::

::: warning A health score nobody checked
A score built on gut-feel weights and never backtested against real churn gives false comfort. Treat
it like any model: validate it, then iterate.
:::

## Quiz

<Quiz :questions="[
  { q: 'A customer signed for 40 seats six weeks ago. 5 people are active, and the champion says setup is going fine. What is the most useful next step?', options: ['Wait for the first QBR at the end of the quarter', 'Agree a concrete first-value milestone with a date, and offer hands-on help to reach it', 'Offer a discount on the renewal', 'Send a newsletter about new features'], answer: 1, explain: 'Low breadth this early means value has not arrived yet. A dated first-value milestone plus hands-on help is the fastest fix; waiting lets the account drift.' },
  { q: 'You are designing a health score. Which signal is weakest on its own?', options: ['Active users divided by purchased seats', 'Number of logins by the admin account', 'Trend of weekly active users over 60 days', 'Production feature usage per week'], answer: 1, explain: 'Admin logins say little about whether the team gets value. Breadth, depth and trend of real usage are much stronger predictors.' },
  { q: 'During an outage affecting a key customer you do not yet know the root cause. What do you send?', options: ['Nothing until you know the root cause', 'A guess at the cause so they feel informed', 'Status, impact on them, what you are doing, and the time of the next update', 'A message saying everything is fine'], answer: 2, explain: 'Facts, impact in their terms, and a fixed update cadence. Never speculate about the cause and never go silent.' },
  { q: 'Your champion at a large account just announced she is leaving the company. What should you do first?', options: ['Nothing, the contract is signed', 'Re-map stakeholders, ask her for introductions before she leaves, and secure a meeting with the budget owner', 'Ask her to delay her move until after renewal', 'Immediately offer the account a discount'], answer: 1, explain: 'A departing champion is a top churn signal. Use her goodwill to build new relationships, and stay in touch with her at her next company.' },
]" />

## Key takeaways

- The contract is the start: **onboarding → adoption → value realisation → renewal**.
- Define **first value** in the customer's terms and reach it fast (for dev tools, in the first two
  weeks); plan onboarding before signature.
- A **success plan** turns the business case into baselines, targets, milestones and owners.
- **Health scores** are built from breadth, depth, trend, relationship and friction signals;
  engineers can build and **backtest** them with SQL.
- **Stakeholder maps** expose single-threaded accounts and skeptical high-influence people.
- Handle **incidents** with proactive notice, a fixed update cadence, impact in their terms, and a
  customer-facing postmortem. Done well, incidents build trust.
