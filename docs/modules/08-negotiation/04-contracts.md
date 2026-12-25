# Contracts for engineers: MSA, SOW, SLA, DPA

> After this lesson you can explain what each document in a SaaS contract stack does, read the
> clauses that affect engineering (SLA, liability, indemnity, IP, termination), do the uptime math,
> and run a redline cycle without becoming the bottleneck.

::: warning This is not legal advice
This lesson explains concepts so you can participate intelligently. Contracts are legally binding
and jurisdiction-specific. For any real contract, involve a qualified lawyer, your company's legal
team or outside counsel. Never sign or agree to contract language on a call.
:::

## Why it matters

Fabrikam Bank's legal team returns Keelson's contract with 63 tracked changes. The account executive
forwards it: *"Legal is handling most of it, but can you check the SLA section and the security
exhibit? They want 99.99% uptime with 50% service credits and a 1-hour incident notification."* You
open the document and realise that 99.99% allows about four minutes of downtime per month, and
Keelson's status page shows two incidents last quarter longer than that.

Engineers get pulled into contracts because many clauses are really **technical commitments**:
uptime, response times, data handling, security controls, data deletion on termination. If nobody
technical reads them, the company promises things the system cannot deliver, and your on-call team
inherits the consequences.

## The contract stack

SaaS deals are usually a stack of documents, each with a job. Think of it like layers in software:
a stable base and specific configuration on top.

| Document | What it does | Changes per deal? |
| --- | --- | --- |
| **NDA** (non-disclosure agreement) | Lets both sides share confidential information during evaluation | Rarely; often a standard mutual NDA |
| **MSA** (master services agreement) or terms of service | The base legal terms: liability, IP, confidentiality, warranties, termination, governing law | Negotiated once per customer |
| **Order form** | The commercial specifics: product, plan, seats, price, term, start date, payment terms | Every purchase and renewal |
| **SOW** (statement of work) | Scope of professional services: deliverables, timeline, acceptance criteria, fees | Only when services are sold |
| **SLA** (service level agreement) | Uptime and support commitments, how they are measured, remedies | Sometimes negotiated for enterprise |
| **DPA** (data processing agreement) | How you process the customer's personal data: GDPR terms, subprocessors, security measures, breach notification | Usually standard, often redlined by privacy teams |
| **Security exhibit** | Specific security controls you commit to | Enterprise and regulated customers |

The documents usually include an **order of precedence** clause: if they conflict, which one wins
(for example, order form over MSA for commercial terms, DPA over MSA for data protection).

::: tip 🌉 Engineering bridge
The MSA is the **base class or the library**; the order form is the **config file** for one
deployment; a SOW is a **scoped ticket** with acceptance criteria; the SLA is the **SLO you are
contractually paged on**. Order of precedence is like CSS specificity or config override order: more
specific wins.
:::

## SLAs and the uptime math

Engineers love this part, and you should own it. Availability percentages translate to allowed
downtime:

| Availability | Downtime per month (avg 30.4 days) | Downtime per year |
| --- | --- | --- |
| 99% | about 7.3 hours | about 3.65 days |
| 99.5% | about 3.65 hours | about 1.83 days |
| 99.9% ("three nines") | about 43.8 minutes | about 8.77 hours |
| 99.95% | about 21.9 minutes | about 4.38 hours |
| 99.99% ("four nines") | about 4.4 minutes | about 52.6 minutes |

The formula: allowed downtime = (1 − availability) × period. For 99.9% in an average month:
0.001 × 43,830 minutes ≈ 43.8 minutes.

What to check in any SLA:

- **Definition of "available".** Is it the API, the dashboard, flag evaluation at the edge? For
  Keelson, the SDKs evaluate locally, so a dashboard outage may not affect the customer's app at
  all. Define availability around what matters.
- **Measurement.** By whose monitoring, from where, in what intervals?
- **Exclusions.** Scheduled maintenance (with notice), customer-caused issues, force majeure,
  beta features.
- **Remedy.** Usually **service credits**: for example 10% of the monthly fee below 99.9%, 25%
  below 99.0%. Credits are typically the *sole remedy*, capped at a portion of the monthly fee.
- **Claim process.** Customers often must request credits within 30 days.
- **Support response times** by severity (for example Sev 1: 1 hour, 24/7 on Premium).

Never agree to an SLA your **internal SLO and error budget** cannot support with margin. If your
measured availability last year was 99.93%, a 99.99% commitment is a promise to pay credits.

## The clauses that matter

| Clause | What it means | What engineers should watch |
| --- | --- | --- |
| **Limitation of liability** | Caps how much either party can owe the other, often at 12 months of fees; excludes indirect damages | Customers push for higher caps or "super caps" for data breaches. Legal and finance decide; you explain the real risk. |
| **Indemnity** | One party covers the other's costs for specific third-party claims, e.g. you indemnify the customer if your product infringes someone's IP | Open-source licence compliance in your product matters here |
| **IP ownership** | You own your product; the customer owns their data; who owns custom work from a SOW? | Custom code in a SOW: make sure the company can reuse it, or price it accordingly |
| **Warranties** | Promises about the product: e.g. it performs materially as documented | Check that "as documented" matches the actual docs |
| **Termination** | For convenience (anytime with notice) vs for cause (material breach, with a cure period) | Data export and deletion obligations on termination: can you actually delete within 30 days, including backups? |
| **Auto-renewal** | Contract renews automatically unless cancelled with notice (often 30–90 days) | Customers often ask to remove it or extend the notice window; a price cap on renewal is a common trade |
| **Confidentiality** | What is confidential and for how long | Usually standard |
| **Data protection / security** | DPA and security exhibit terms: breach notification time, encryption, audits | Breach notification "within 24 hours" vs "without undue delay": can your incident process meet it? |

## The redline process

A **redline** is a tracked-changes version of a contract. Negotiation happens through rounds of
redlines.

1. **Send your paper first.** Starting from your standard MSA is a real advantage (anchoring again,
   lesson 3). Large customers often insist on their own paper; that usually takes longer.
2. **Customer legal redlines.** Changes come back in tracked changes, with comments.
3. **Triage internally.** Legal owns legal terms; finance owns payment and liability caps; product
   and engineering own SLA, security and data commitments; sales owns commercial terms.
4. **Respond per clause:** accept, reject with a reason, or counter-propose. Keep a **fallback
   playbook**: pre-approved alternative positions (for example "liability cap 12 months of fees,
   fallback 24 months for data breach claims").
5. **Escalate the few hard issues** to a call between lawyers, with business owners present.
6. **Execute.** Signatures via e-signature, then countersignature.

Engineers' role: review technical clauses quickly (aim for 48 hours, so you are not the bottleneck),
write down what the system really does, and propose language that is true. Example comment:
*"We cannot commit to 1-hour breach notification for all incidents. Proposed: notify within 48 hours
of confirming a personal data breach, consistent with our incident response policy and GDPR's 72-hour
regulator deadline."*

## When to involve lawyers

Rule: **always, for any real contract.** Specifically, never agree on a call to changes in liability,
indemnity, IP, data protection or SLA terms. Useful lines:

- *"That sounds reasonable in principle; let me take it to our legal team and come back by
  Thursday."*
- *"I can explain what our system does, but our lawyers need to word the commitment."*

Engineers can safely: explain technical facts, review SLA and security exhibits for accuracy, estimate
the cost of a commitment (24/7 support, data residency), and flag risks to legal.

## ▶ Walkthrough

<SequencePlayer
  title="A contract redline cycle with Fabrikam Bank"
  :actors="[
    { id: 'ae', label: 'Account exec', icon: '🤝' },
    { id: 'you', label: 'You (eng)', icon: '🧑‍💻' },
    { id: 'legal', label: 'Keelson legal', icon: '⚖️' },
    { id: 'cust', label: 'Bank legal', icon: '🏦' },
  ]"
  :steps="[
    { from: 'ae', to: 'cust', label: 'send our MSA, order form, DPA', say: 'The account executive sends the standard Keelson paper: master agreement, order form, data processing agreement and SLA.' },
    { from: 'cust', to: 'legal', label: 'redline: 63 tracked changes', kind: 'event', say: 'Bank legal returns sixty three tracked changes. Keelson legal triages them by owner: legal, finance, sales and engineering.' },
    { from: 'legal', to: 'you', label: 'review SLA + security exhibit', say: 'Legal asks you to review the SLA and the security exhibit within forty eight hours.' },
    { from: 'you', to: 'you', label: '99.99% = about 4 min per month', kind: 'self', say: 'You do the math. Four nines allows about four minutes of downtime per month, and last year measured availability was 99.95 percent.' },
    { from: 'you', to: 'legal', label: 'counter: 99.9%, define available', say: 'You propose 99.9 percent, defined as flag evaluation availability, noting the SDKs keep working from cache during a dashboard outage.' },
    { from: 'you', to: 'legal', label: '1-hour breach notice: not true', kind: 'error', say: 'You flag that a one hour breach notification for every incident is not achievable. You suggest notice within 48 hours of confirming a personal data breach.' },
    { from: 'legal', to: 'cust', label: 'response: accept, reject, counter', say: 'Legal sends a response per clause using the fallback playbook, including your technical wording.' },
    { from: 'cust', to: 'legal', label: 'accept 99.9% if credits rise', kind: 'res', say: 'The bank accepts 99.9 percent if service credits rise from 10 to 15 percent below the target. Finance approves the trade.' },
    { label: 'lawyers call: liability cap', over: ['legal', 'cust'], say: 'One hard issue remains, the liability cap. The lawyers agree on a higher cap for data breach claims only, a common compromise.' },
    { from: 'cust', to: 'ae', label: 'signed via e-signature', kind: 'res', say: 'The bank signs. Every technical commitment in the contract is one the system can actually meet, because an engineer read it.' },
  ]"
/>

## Common pitfalls

::: warning Agreeing to terms on a call
"Sure, we can do 99.99%" said on a call ends up in an email and then in a contract. Always route
contract terms through legal.
:::

::: warning Committing beyond your SLO
An SLA tighter than your measured availability is a promise to pay credits every month and a
standing source of escalations.
:::

::: warning Ignoring termination and deletion clauses
"Delete all customer data within 30 days of termination" includes backups and logs. Check that the
system can do it before you agree.
:::

::: warning Being the bottleneck
Contract review stalls deals. Turn technical clause reviews around in two business days, with
specific proposed wording.
:::

## Quiz

<Quiz :questions="[
  { q: 'A customer asks for a 99.9% monthly uptime SLA. Roughly how much downtime does that allow per month?', options: ['About 4 minutes', 'About 44 minutes', 'About 7 hours', 'About 1 day'], answer: 1, explain: '0.1% of an average month of about 43,830 minutes is about 43.8 minutes.' },
  { q: 'Which document holds the price, seats and term for a specific purchase?', options: ['MSA', 'NDA', 'Order form', 'DPA'], answer: 2, explain: 'The order form carries the commercial specifics; the MSA carries the base legal terms.' },
  { q: 'On a call, a customer asks you to confirm you will notify them of any security incident within one hour. What do you say?', options: ['Yes, no problem', 'Explain what your incident process actually does, and say legal will propose wording', 'Refuse to discuss it', 'Agree, but plan to ignore it'], answer: 1, explain: 'Explain the technical facts honestly and route the contractual commitment to legal. Never agree to contract terms on a call.' },
  { q: 'A contract says all customer data must be deleted within 30 days of termination. What should an engineer check?', options: ['Nothing, legal handles it', 'Whether deletion includes backups and logs, and whether the system can meet the deadline', 'Only the database tables', 'The font of the contract'], answer: 1, explain: 'Deletion obligations usually include backups and logs. Engineers must confirm the system can actually comply.' },
]" />

## Key takeaways

- A SaaS contract is a **stack**: NDA, MSA, order form, SOW, SLA, DPA, security exhibit, with an
  order of precedence.
- Own the **uptime math**: 99.9% ≈ 43.8 minutes per month, 99.99% ≈ 4.4 minutes. Never commit beyond
  your SLO.
- Watch **liability, indemnity, IP, termination, deletion and auto-renewal** clauses for technical
  implications.
- Redlines go **accept, reject or counter** per clause, with a pre-approved fallback playbook.
- Engineers review technical clauses **fast and accurately**; lawyers word the commitments.
- **This is not legal advice**: involve lawyers for every real contract.
