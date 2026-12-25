# Expansion, renewals & customer advocacy

> After this lesson you can spot and size expansion opportunities in an existing account, run a
> renewal that starts 120 days out, explain how expansion drives NRR, and turn happy champions into
> references, case studies and referrals without burning them out.

## Why it matters

Imagine two companies with the same new sales this year. Company A loses 15% of its existing revenue
to churn and downgrades. Company B's existing customers grow their spend by 20%. After three years
Company B is far larger, and it spent less on acquisition to get there.

That difference is **net revenue retention** (NRR), introduced in Module 3. Investors watch it
closely because it shows whether customers get more value over time. For many developer tools the
pattern is the same: a single team adopts the product, gets value, and the product spreads. That
spread does not happen by itself. Someone has to notice the signals, make the internal case easy,
and handle the commercial side. Engineers are often the first to see the signals, because they show
up in usage data, support tickets and Slack channels.

## Land and expand

**Land and expand** means starting with a small, low-friction deal (one team, one use case) and
growing from there. It works well for developer tools because:

- A small first deal skips heavy procurement and security review.
- Engineers adopt tools bottom-up and tell other teams about them.
- Proof inside the company is more convincing than any case study.

The trade-off: the first deal is small, so your CAC payback depends on expansion actually happening.
Land and expand is a strategy only if you **plan the expand**. Otherwise it is just small deals.

## Expansion paths

| Path | What changes | Keelson example | Typical trigger |
| --- | --- | --- | --- |
| **More seats** | Same product, more users | Checkout team grows 30 → 45 engineers | Hiring, team asks for access |
| **Tier upsell** | Higher plan | Team → Enterprise for SSO and audit logs | Security review, compliance audit, size |
| **Cross-sell** | Another product | Add Keelson Experiments (A/B testing) | They build A/B tests by hand on top of flags |
| **New teams** | Same product, new department | Mobile and platform teams adopt | Internal demo, champion talks, reorg |
| **New use case** | Same product, new job | Flags for config migration and kill switches in backend | Engineers start using it outside the original scope |

### Expansion readiness signals

| Signal | What it suggests |
| --- | --- |
| Seats at 90%+ of purchased | Seat expansion soon; avoid a frustrating "no seats left" moment |
| Users from new email domains or team names | Another team is trialling it |
| Repeated questions about SSO, audit logs, roles | Tier upsell (often driven by security) |
| Workarounds built on your API | Unmet need, possible cross-sell |
| Health score green for two quarters | Safe to ask for expansion and references |
| New exec with a mandate (e.g. "ship faster") | Company-wide rollout conversation |

::: tip 🌉 Engineering bridge
Expansion signals are **product analytics events with a sales consequence**. You can build an
"expansion signals" view the same way you built the health score: a query over seat utilisation,
new team identifiers and feature-gate hits ("user tried to enable SSO on Team plan"). A feature
gate hit is a free, high-intent signal, like a `402 Payment Required` that tells you exactly which
feature someone wants.
:::

### Sizing an expansion hypothesis

Write each expansion idea as a hypothesis with a number, the same way you would size a market
(Module 2):

```text
Hypothesis: Acme mobile team (25 engineers) adopts Keelson in Q3.
Evidence:   3 mobile engineers signed up with personal workspaces; mobile lead
            asked about React Native SDK in Slack community.
Size:       25 seats × $20 × 12 = $6,000 ARR
Next step:  Champion to introduce mobile lead; 30-min demo with their own app.
Confidence: Medium.
```

## The renewal process: start 120 days out

Renewals that start 30 days before the end date are negotiations under time pressure, often with
procurement people who have never heard of you. Renewals that start 120 days out are mostly
confirmations.

| Days before end | Step | Output |
| --- | --- | --- |
| **120** | Internal review: health score, usage, stakeholder map, risks | Renewal risk rating; expansion hypotheses |
| **90** | Value review with sponsor (often the QBR) | Agreed results vs success plan; "are we renewing?" asked openly |
| **75** | Proposal: renewal + expansion options | Two or three options with prices (Module 8) |
| **60** | Procurement and legal start; security review if tier changes | Redlines, updated DPA if needed |
| **30** | Paperwork final, signatures | Signed order form |
| **0** | Renewal effective | Kickoff for the next year's success plan |

Two honest questions to ask at the 90-day mark:

- "Based on what you have seen this year, is there anything that would stop you from renewing?"
- "What would need to be true for Keelson to be used by every frontend team, not just checkout?"

If the first question surfaces a problem, you now have three months to fix it instead of three days.

## NRR: why expansion is so powerful

NRR measures how revenue from an existing cohort of customers changes over a year, including
expansion and subtracting contraction and churn:

```text
NRR = (starting ARR + expansion - contraction - churn) / starting ARR
```

A worked example for Keelson's existing customers:

| Item | ARR |
| --- | --- |
| Starting ARR (customers at Jan 1) | $1,000,000 |
| + Expansion (seats, upgrades, new teams) | +$260,000 |
| − Contraction (fewer seats) | −$40,000 |
| − Churn (lost customers) | −$90,000 |
| **Ending ARR from the same customers** | **$1,130,000** |
| **NRR** | **113%** |

At 113% NRR, Keelson grows 13% a year **even if sales close nothing new**. As a rule of thumb, NRR
above 100% is healthy for SaaS selling to businesses and well above 110% is strong; plenty of
successful companies sit lower, especially those serving small customers.

## Customer advocacy

Happy customers are your most credible marketing. Prospects trust a peer engineer far more than your
website. Think of advocacy as a ladder: each rung asks a bit more of the customer.

| Rung | Effort for the customer | Value to you |
| --- | --- | --- |
| Review on a review site or marketplace | 10 minutes | Social proof at scale |
| Logo on your website | Approval from marketing/legal | Credibility with similar companies |
| Reference call with a prospect | 30 minutes, occasionally | Often decisive late in a deal |
| Case study with numbers | A few hours plus approvals | Reusable sales asset |
| Joint talk or webinar | Days | Reach + strong credibility |
| Referral to a peer company | A message | Warmest possible lead |

### Turning champions into references

The ask works when it **helps the champion**, not only you:

- **Career value:** a case study or conference talk makes them look good. Say so.
- **Ask at a high point:** right after a QBR with strong numbers, not after an incident.
- **Make it easy:** draft the case study yourself from the success plan numbers; they edit.
- **Protect their time:** limit reference calls (rule of thumb: no more than one a month per
  person), and brief them before each call on who the prospect is and what they care about.
- **Close the loop:** tell them when a deal they helped with closes. Send a thank-you.

```text
Hi Priya — your team's numbers this year are genuinely impressive: rollbacks
from 25 min to under 1, zero checkout incidents since March. Would you be
open to a short case study? I would draft it from our QBR numbers, you and
your comms team edit or veto anything, and we would credit you by name if
you want. It could also be a nice story for your promotion packet.
```

### Referral programs

Formal referral programs (credits or discounts for referring a new customer) work best in
self-serve, smaller-ticket products. In enterprise deals, money for referrals can be awkward or
against the referrer's company policy. There, the "program" is mostly asking at the right time and
thanking people well.

## When your champion changes jobs

Your champion leaving is a risk for the old account (Lesson 3) and an **opportunity at their new
company**. They already know your product works and they arrive with a mandate to improve things.

1. **Congratulate them** promptly and personally, with no pitch.
2. **Ask for a handover** at the old account: "Who should I work with now?"
3. **Wait a few weeks**, then check in: "How is the new role? What are you working on first?"
4. **Offer help, not a demo**: a trial workspace, a migration guide, an intro to a peer.
5. **Treat it as a new deal**: qualify properly (Module 6). A new company means new budget and
   committee.

Many companies track champion job changes systematically, using a CRM integration or a simple
monthly check of key contacts. This is one of the highest-converting lead sources there is.

## ▶ Walkthrough

<SequencePlayer
  title="From one team to a company-wide rollout"
  :actors="[
    { id: 'you', label: 'You (Keelson)', icon: '🧑‍💻' },
    { id: 'champ', label: 'Champion', icon: '🙋' },
    { id: 'teams', label: 'Other teams', icon: '👥' },
    { id: 'cto', label: 'Fabrikam CTO', icon: '💼' },
  ]"
  :steps="[
    { from: 'you', to: 'champ', label: 'land: 1 team, 30 seats', say: 'Fabrikam Bank starts with one web team of thirty engineers on the Team plan. The deal is small enough to skip a full procurement process.' },
    { from: 'champ', to: 'you', label: 'first value in week 2', kind: 'res', say: 'In week two the team ships its first production release behind a flag and rolls back a bad change in under a minute. The champion posts about it internally.' },
    { from: 'teams', to: 'you', label: 'new signups, new team names', kind: 'event', say: 'Usage data shows engineers from two other teams creating personal workspaces. This is an expansion signal, and you see it in a query, not a meeting.' },
    { from: 'you', to: 'champ', label: 'help me help those teams?', say: 'You ask the champion whether a short internal demo would help the other teams. You offer to prepare the material with their own numbers.' },
    { from: 'champ', to: 'teams', label: 'internal demo with real data', kind: 'event', say: 'The champion runs the demo. Peers trust a colleague with real results far more than a vendor slide.' },
    { from: 'teams', to: 'you', label: 'we need SSO and audit logs', kind: 'req', say: 'Larger teams bring security requirements. They ask for SSO and audit logs, which are on the Enterprise plan. Security is the trigger for the tier upsell.' },
    { from: 'you', to: 'you', label: 'T-120: renewal + expansion plan', kind: 'self', say: 'One hundred and twenty days before renewal you review health, usage and the stakeholder map, and size an expansion to five teams on Enterprise.' },
    { from: 'you', to: 'cto', label: 'QBR: results, honest gaps, ask', say: 'At the QBR you show the CTO incident and rollback numbers against baseline, admit the slow mobile SDK, and ask for a company-wide rollout conversation.' },
    { from: 'cto', to: 'you', label: 'yes: 5 teams, Enterprise', kind: 'res', say: 'The CTO agrees to a company-wide Enterprise agreement for five teams. Annual contract value grows from about seven thousand to over sixty thousand dollars.' },
    { from: 'champ', to: 'you', label: 'case study, credited by name', kind: 'res', say: 'You draft a case study from the QBR numbers. The champion edits it, gets credit by name, and later uses it in a promotion case. Advocacy works when it helps them too.' },
  ]"
/>

## Common pitfalls

::: warning Land without a plan to expand
A small first deal is only cheap if it grows. Write expansion hypotheses within the first 90 days and
track them like any pipeline.
:::

::: warning Starting the renewal 30 days out
By then the customer has budget plans and procurement deadlines you do not know about. Start at 120
days and ask the "anything stopping you from renewing?" question at 90.
:::

::: warning Asking for expansion when the account is unhealthy
Pushing an upsell to a customer who is not getting value accelerates churn. Fix value first; expand
when the health score is green.
:::

::: warning Overusing your best reference
If your favourite champion takes three reference calls a week, they will stop answering. Rotate
references, brief them, and thank them.
:::

## Quiz

<Quiz :questions="[
  { q: 'Seat usage at a customer is at 96% of purchased seats, and three users from a new team name signed up last week. What do you do?', options: ['Nothing until renewal', 'Contact the champion to offer more seats before people hit the limit, and ask about the new team', 'Automatically bill them for extra seats', 'Offer a discount on their current plan'], answer: 1, explain: 'High seat utilisation plus a new team is a clear expansion signal. Acting before people are blocked turns it into help rather than a sales push.' },
  { q: 'Existing customers start the year at $2M ARR. During the year they expand by $300k, contract by $50k, and churn $150k. What is the NRR?', options: ['95%', '105%', '110%', '115%'], answer: 1, explain: '(2,000k + 300k - 50k - 150k) / 2,000k = 2,100k / 2,000k = 105%.' },
  { q: 'Your renewal with a mid-size customer ends in 4 months. When should the value review with the sponsor happen?', options: ['The week before the end date', 'Around 90 days before the end date', 'After the renewal is signed', 'Only if the customer asks'], answer: 1, explain: 'A value review around 90 days out leaves time to fix problems and to prepare expansion options before procurement starts.' },
  { q: 'Your strongest champion just moved to a new company. What is the best first move?', options: ['Send a demo invite on their first day', 'Congratulate them without a pitch, ask who to work with at the old account, and check in a few weeks later', 'Ask them to sign a contract at the new company right away', 'Remove them from your CRM'], answer: 1, explain: 'Congratulate first, secure the old account, and give them time to settle. Then offer help; treat the new company as a new deal to qualify.' },
]" />

## Key takeaways

- **Land and expand** works only if you plan the expand: write sized expansion hypotheses early.
- Expansion paths: **more seats, tier upsell, cross-sell, new teams, new use cases**; usage data
  shows the signals first.
- Run renewals from **120 days out**; ask "anything stopping you from renewing?" at **90 days**.
- **NRR** above 100% means existing customers grow revenue on their own; expansion is the lever.
- Advocacy is a **ladder** from reviews to referrals; ask when it **helps the champion** too, and
  protect their time.
- When a champion **changes jobs**, follow them: congratulate, secure the old account, then help them
  at the new one.
