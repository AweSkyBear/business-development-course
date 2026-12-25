# Cheat sheets & templates

The formulas, question banks and templates you reach for most. Copy freely; adapt the words to
your own voice.

## Formulas

| Metric | Formula | Rule of thumb | Lesson |
| --- | --- | --- | --- |
| **MRR / ARR** | Sum of monthly recurring revenue; ARR = MRR × 12 | — | [Unit economics](/modules/03-value/04-unit-economics) |
| **ACV** | Annual value of one contract (excl. one-off fees) | Decides which motion you can afford | same |
| **Gross margin** | (Revenue − cost of serving it) ÷ revenue | SaaS: 70–85% | same |
| **CAC** | Sales + marketing spend in a period ÷ new customers in that period | — | same |
| **LTV** | ARPA × gross margin ÷ churn rate (same period unit) | — | same |
| **LTV : CAC** | LTV ÷ CAC | ≥ 3 : 1 | same |
| **CAC payback** | CAC ÷ (ARPA × gross margin), in months | ≤ 12 mo SMB, ≤ 24 mo enterprise | same |
| **NRR** | (Starting ARR + expansion − contraction − churn) ÷ starting ARR, for one cohort over 12 months | ≥ 100% good, ≥ 120% great | [Expansion](/modules/11-relationships/04-expansion) |
| **GRR** | (Starting ARR − contraction − churn) ÷ starting ARR | ≥ 90% | same |
| **Win rate** | Closed-won ÷ (closed-won + closed-lost) | 20–30% is common for qualified B2B pipeline | [Funnel math](/modules/10-pipeline/02-funnel-math) |
| **Sales velocity** | (# opportunities × win rate × average deal size) ÷ sales cycle length (days) | Revenue per day | same |
| **Pipeline coverage** | Open pipeline for the period ÷ target for the period | 3–4× | [Pipeline stages](/modules/10-pipeline/01-pipeline-stages) |
| **Weighted pipeline** | Σ (deal amount × stage probability) | — | [Forecasting](/modules/10-pipeline/04-forecasting-automation) |
| **TAM / SAM / SOM** | Bottom-up: # target accounts × expected annual spend | — | [Market sizing](/modules/02-markets/03-market-sizing) |

### SLA downtime table

| Uptime | Downtime per month (30 days) | Downtime per year |
| --- | --- | --- |
| 99% | 7 h 12 min | 3 d 15 h 36 min |
| 99.5% | 3 h 36 min | 1 d 19 h 48 min |
| 99.9% | 43 min 12 s | 8 h 45 min 36 s |
| 99.95% | 21 min 36 s | 4 h 22 min 48 s |
| 99.99% | 4 min 19 s | 52 min 34 s |

Read [Contracts for engineers](/modules/08-negotiation/04-contracts).

## Discovery question bank

**Situation** — *understand their world*
- Walk me through how a change goes from a pull request to production today.
- Who is involved, and where does it usually wait?

**Problem** — *find the pain*
- Tell me about the last time a release went wrong. What happened next?
- What have you already tried to fix that? Why did it not stick?

**Impact** — *attach a cost*
- How often does that happen? How long does it take to recover?
- Who notices outside engineering? What does it cost them?

**Priority & process** — *qualify*
- Where does this sit on your list for this quarter? What would push it up?
- If you found something that solved this, how would you decide, and who else would be involved?
- What happened the last time you bought a tool like this?

**Close every call with**
- What would be a useful next step from your side?
- Who else should be in the next conversation?

Read [Questioning](/modules/06-qualification/02-questioning).

## MEDDICC checklist

| Letter | Question to answer | Evidence, not hope |
| --- | --- | --- |
| **M**etrics | What measurable outcome do they expect? | A number they said out loud |
| **E**conomic buyer | Who can say yes to the money? | You met or spoke with them |
| **D**ecision criteria | What will they judge options on? | A written list |
| **D**ecision process | What steps happen between "we like it" and signature? | Steps with dates |
| **I**dentify pain | What pain, with what cost, forces action? | Their words, quantified |
| **C**hampion | Who sells for you when you are not in the room? | They have taken an action for you |
| **C**ompetition | What else are they considering, including doing nothing or building it? | Named alternatives |

(MEDDP**P**ICC adds **P**aper process: legal, security and procurement steps.)
Read [Qualification frameworks](/modules/06-qualification/03-qualification-frameworks).

## Email templates

### Cold email (engineer to engineer)

```text
Subject: rollbacks at [Company]

Hi [First name],

Saw your talk / post on [specific thing] — the part about [detail] stuck with me.

Teams your size often tell us releases wait for a "safe window" because rolling
back takes a redeploy. We built [Product] so a bad change can be switched off in
seconds, without a deploy.

Is that a problem you have at [Company], or have you already solved it?

[Your name]
[Role] · [one-line credibility]
```

Read [Cold outreach](/modules/05-outreach/03-cold-outreach).

### Recap email (same day as the call)

```text
Subject: Recap — [Company] x [Your company], [date]

Thanks for the time today, [First name]. What I heard:

1. [Pain in their words] — happens about [frequency], costing roughly [impact].
2. Success in 6 months looks like: [their outcome].
3. Decision involves [names/roles]; timing driven by [event/date].

Agreed next step: [action] on [date], with [who].
Did I miss or misunderstand anything?
```

Read [Next steps](/modules/06-qualification/04-next-steps).

### Forwardable intro request (double opt-in)

```text
Subject: Intro to [Target name]?

Hi [Connector],

Would you be open to introducing me to [Target name] at [Company]? No worries
at all if not. Below is a short note you can forward as-is, so they can decide
whether it is worth a conversation.

---
[Target first name] — [Your name] works on [Product], which helps [type of team]
[outcome]. They noticed [specific, relevant observation] and would value
20 minutes to compare notes on [topic]. No pitch deck.
---
```

Read [Sequences & warm intros](/modules/05-outreach/04-sequences-warm-intros).

## Mutual action plan skeleton

| Date | Milestone | Owner (them) | Owner (us) | Status |
| --- | --- | --- | --- | --- |
| Mar 4 | Technical deep-dive with platform team | Dana | You | ✔ |
| Mar 11 | POC kickoff; success criteria signed off | Dana | SE | |
| Mar 25 | POC readout to VP Engineering | Dana + VP | You + AE | |
| Apr 1 | Security review complete | Security lead | You | |
| Apr 8 | Commercial terms agreed | VP + Procurement | AE | |
| Apr 15 | Signature; go-live plan | VP | AE | |

## Proposal skeleton

1. **Executive summary** — one paragraph: situation, recommendation, outcome, investment.
2. **Your situation** — the problem in their words, with its cost.
3. **Objectives** — what success looks like, measured how.
4. **Proposed solution** — what you will do, scoped; what is out of scope.
5. **Outcomes & business case** — expected value vs investment.
6. **Options & investment** — 2–3 options, clearly priced.
7. **Timeline** — milestones from signature to value.
8. **Why us** — evidence, references, relevant experience.
9. **Next steps** — what needs to happen, by whom, by when.

Read [Proposals](/modules/08-negotiation/01-proposals).

## Objection handling (LAER)

| Step | What you do | Example |
| --- | --- | --- |
| **L**isten | Let them finish; do not interrupt | — |
| **A**cknowledge | Show you understood, without agreeing or arguing | "That is a fair concern, it is a real investment." |
| **E**xplore | Ask what is behind it | "When you say expensive, compared to what?" |
| **R**espond | Address the real issue, then check | "…does that change how you see it?" |

Read [Handling objections](/modules/08-negotiation/02-objections).
