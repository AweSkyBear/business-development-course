# RFPs, security questionnaires & procurement

> After this lesson you can decide whether an RFP is worth answering, build an answer library,
> handle a security questionnaire accurately, and map the procurement steps that stand between
> "yes" and a signed contract.

## Why it matters

The champion at Fabrikam Bank is thrilled: the POC passed and the VP wants Keelson. Then an email
arrives from vendor risk management with four attachments: a 312-question security questionnaire, a
data processing agreement, a vendor onboarding form, and a request for your latest SOC 2 report and
penetration test summary. The account executive forwards it to you: *"Can you fill this in? They
want it back in five days."*

Welcome to the last mile of enterprise sales. Deals that were "basically done" routinely slip a
quarter here. Engineers matter at this stage for one reason above all: **accuracy**. A salesperson
under deadline pressure might tick "yes" on "Do you encrypt data at rest with customer-managed
keys?". You know whether that is true. An incorrect answer in a security questionnaire can become a
contractual misrepresentation. This lesson is about getting through procurement quickly *and*
honestly.

## RFI, RFP, RFQ

| Document | Stands for | The buyer is asking | Your effort |
| --- | --- | --- | --- |
| **RFI** | Request for information | "Who is out there and roughly what can you do?" | Low: a few pages, standard answers |
| **RFP** | Request for proposal | "How exactly would you solve our problem, and at what price?" | High: dozens to hundreds of questions, a proposal, pricing |
| **RFQ** | Request for quotation | "We know what we want; what does it cost?" | Medium: mostly pricing and terms |

Public-sector and regulated buyers often must run a formal RFP. Private companies use them for
large purchases or to compare vendors they already know about.

## The go/no-go decision

An RFP response can take 40–100 hours across sales, engineering, security and legal. Rule of thumb:
if you first heard about an opportunity when the RFP arrived, your odds are low, because someone
else has probably shaped the requirements. Score it before you answer.

| Question | Yes | No |
| --- | --- | --- |
| Did we talk to the buyer before the RFP was issued? | +2 | 0 |
| Do we meet all hard requirements (musts, certifications, hosting region)? | +2 | disqualify |
| Is the problem in our ICP, with a use case we have won before? | +2 | 0 |
| Can we get questions answered or a meeting during the process? | +1 | 0 |
| Is the deal size worth 60+ hours of effort? | +1 | 0 |
| Is there evidence it is written around a competitor (their feature names, their limits)? | −2 | 0 |

Rule of thumb: 6 or more, bid; 3–5, bid only with a clear angle; under 3, decline politely and ask
to be included next time. A polite no-bid letter keeps the relationship: *"Thank you for including
us. Based on the requirements for on-premise hosting, we are not the right fit for this project. We
would welcome the chance to talk about future cloud initiatives."*

::: tip 🌉 Engineering bridge
The go/no-go scorecard is **triage**, like deciding which bugs to fix this sprint. You cannot answer
every RFP well, and a mediocre answer to a long-shot RFP costs the same as a strong answer to a
winnable one. Spend effort where the expected value is highest.
:::

## The answer library

Most RFP and security questions repeat. An **answer library** is a curated set of approved answers,
each with an owner and a review date. Every new questionnaire becomes 70–80% copy, review and adjust
(a rule of thumb once the library is mature), and 20–30% new writing that goes back into the
library.

Each entry needs:

| Field | Example |
| --- | --- |
| Question (canonical form) | Do you encrypt customer data at rest? |
| Approved answer | Yes. All customer data at rest is encrypted with AES-256 using keys managed by our cloud provider KMS. Customer-managed keys are not currently supported. |
| Evidence | SOC 2 Type II report section CC6.1; architecture doc link |
| Owner | Security lead |
| Last reviewed | 2026-10-01 |
| Variants | "Is data encrypted at rest?", "Describe encryption of stored data" |

Notice the answer says what is **not** supported. Precision protects you. Dedicated tools exist for
this, but a well-maintained spreadsheet works for a small company.

## Security questionnaires and the alphabet soup

Engineers are often surprised how standardised this world is. The main pieces:

| Term | What it is | What the buyer does with it |
| --- | --- | --- |
| **SIG** (Standardized Information Gathering) | A large standard questionnaire from Shared Assessments, in Lite and Core versions | Sends it to you instead of writing their own |
| **CAIQ** (Consensus Assessments Initiative Questionnaire) | Cloud Security Alliance's questionnaire mapped to its Cloud Controls Matrix | Same, for cloud vendors; you can publish yours in the CSA STAR registry |
| **SOC 2 Type I** | Auditor's report that your controls are *designed* properly at a point in time | Accepts as a first step; often asks when Type II is coming |
| **SOC 2 Type II** | Auditor's report that controls *operated* effectively over a period (often 6–12 months) | The standard expectation for US enterprise SaaS |
| **ISO/IEC 27001** | Certification of your information security management system | Common expectation in Europe and globally |
| **GDPR** | EU regulation on personal data | Requires a DPA, lawful data transfers, subprocessor list |
| **DPA** | Data processing agreement: contract terms for how you process their personal data | Legal reviews and redlines it (Module 8) |
| **Pen test** | Independent penetration test, usually annual | Asks for a summary letter or executive report, rarely the full report |
| **Trust center** | A public or gated page with your security docs, certifications, subprocessors | Self-serves answers, which saves days |

A **trust center** is the highest-leverage investment here. If your SOC 2 report, pen test letter,
DPA, subprocessor list and CAIQ are available behind a simple NDA click-through, many questionnaires
shrink to "see trust center" plus a few company-specific questions.

## How engineers help (and the one rule)

The one rule: **never overclaim**. Answer what is true today, for the product they are buying.

- **Answer the question asked, precisely.** "Do you support MFA?" Yes for SSO-enforced MFA via
  their identity provider; also yes for Keelson-native accounts with TOTP. Say both.
- **Use "partially" honestly** and explain. "Partially: audit logs are retained for 1 year on
  Enterprise; longer retention is available via log streaming to your SIEM."
- **Never answer for the roadmap.** "Planned for Q3" is not "yes". Many questionnaires have a
  comments column; use it.
- **Scope answers to the product and plan.** Team plan lacks SSO; Enterprise has it. If the
  customer buys Enterprise, say so explicitly.
- **Route what you do not know** to the security owner. Do not guess on incident response times,
  backup locations or employee background checks.
- **Feed the library.** Every new, approved answer goes back in.

::: info Real-world example
SOC 2 and ISO 27001 are widely documented public frameworks (from the AICPA and ISO respectively).
Many well-known SaaS companies publish trust center pages listing their certifications and
subprocessors. Browse a few before your first questionnaire to see what "good" looks like.
:::

## Procurement and vendor onboarding

After the technical and business decision, enterprise buyers run a process. Typical steps, often in
parallel:

| Step | Owner on their side | What you provide | Typical duration (rule of thumb) |
| --- | --- | --- | --- |
| Security review | Information security | Questionnaire, SOC 2, pen test letter, architecture | 2–6 weeks |
| Privacy / legal review | Legal, DPO | DPA, subprocessor list, MSA redlines | 2–6 weeks |
| Vendor onboarding | Procurement | W-9 or tax forms, bank details form, insurance certificates, supplier code of conduct | 1–3 weeks |
| Commercial negotiation | Procurement | Pricing, terms, discounts (Module 8) | 1–4 weeks |
| Approval and signature | Finance, budget owner, signatory | Final order form | Days to weeks |

Ask your champion early: *"Walk me through how a new vendor gets approved here. Who has to sign off,
and what did the last tool you bought have to go through?"* Then put every step into the mutual
action plan (Module 6). Security review is the step engineers can shorten most.

## ▶ Walkthrough

<SequencePlayer
  title="Fabrikam Bank: the enterprise procurement path"
  :actors="[
    { id: 'champ', label: 'Champion', icon: '🙋' },
    { id: 'you', label: 'You (SE)', icon: '🧑‍💻' },
    { id: 'sec', label: 'Vendor risk', icon: '🛡️' },
    { id: 'proc', label: 'Procurement', icon: '📋' },
  ]"
  :steps="[
    { from: 'you', to: 'champ', label: 'how does a vendor get approved?', say: 'Weeks before the POC ends you ask the champion to walk you through vendor approval. You learn there is a security review, a legal review and supplier onboarding.' },
    { label: 'add every step to the action plan', over: ['champ', 'you'], say: 'You add each step with owners and dates to the mutual action plan, so procurement is planned work instead of a surprise.' },
    { from: 'sec', to: 'you', label: '312-question SIG + docs request', kind: 'event', say: 'Vendor risk sends a long standardised questionnaire and asks for the SOC 2 Type II report and the latest penetration test summary.' },
    { from: 'you', to: 'sec', label: 'trust center link under NDA', say: 'You share the trust center, where the SOC 2 report, pen test letter, CAIQ and subprocessor list are available after an NDA click-through.' },
    { from: 'you', to: 'you', label: 'answer library: 80% reuse', kind: 'self', say: 'You fill most answers from the answer library, then review each one against the Enterprise plan the bank is buying.' },
    { from: 'sec', to: 'you', label: 'customer-managed keys?', kind: 'error', say: 'One question asks about customer managed encryption keys. Keelson does not support them today.' },
    { from: 'you', to: 'sec', label: 'no; provider KMS, AES-256', say: 'You answer No, explain the current encryption at rest, and note it is not on a committed roadmap. You do not tick yes to keep the deal moving.' },
    { from: 'sec', to: 'you', label: 'accepted with compensating ctrl', kind: 'res', say: 'Vendor risk accepts it as a documented exception, because the relay proxy keeps end user data inside the bank network. Honesty kept the review short.' },
    { from: 'proc', to: 'you', label: 'onboarding forms + insurance', say: 'Procurement asks for tax forms, an insurance certificate and the supplier code of conduct. Your finance team handles these in parallel.' },
    { from: 'proc', to: 'champ', label: 'vendor approved', kind: 'res', say: 'The bank approves Keelson as a vendor. Commercial negotiation and contract redlines can start, which is Module 8.' },
  ]"
/>

## Common pitfalls

::: warning Answering every RFP
Unqualified RFP responses burn weeks. Score them, decline politely when the odds are poor, and use
the time on deals you can shape.
:::

::: warning Ticking "yes" to keep the deal moving
An overclaimed security answer can become a contractual misrepresentation and will surface in the
next audit or incident. "No, but here is how we mitigate it" is a real answer.
:::

::: warning Starting procurement after the decision
Security and legal reviews take weeks. Ask how vendors are approved early, and run those steps in
parallel with the POC.
:::

::: warning A stale answer library
An answer that was true last year may be false now. Give every entry an owner and a review date.
:::

## Quiz

<Quiz :questions="[
  { q: 'An RFP arrives from a company you have never spoken to. It requires on-premise hosting and lists features using a competitor product terms. What should you do?', options: ['Answer every question to maximise the chance of winning', 'Decline politely with a short no-bid letter and ask to be considered for future cloud projects', 'Say yes to on-premise and sort it out later', 'Ignore the RFP'], answer: 1, explain: 'It fails a hard requirement and shows signs of being written around a competitor. A polite no-bid saves effort and preserves the relationship.' },
  { q: 'A questionnaire asks: Do you support customer-managed encryption keys? You do not. The account executive suggests answering Yes since it is planned. What do you answer?', options: ['Yes', 'Yes, with a footnote', 'No, then describe current encryption at rest and any compensating controls', 'Leave it blank'], answer: 2, explain: 'Never overclaim. An accurate No with context is often acceptable, and a false Yes can become a contractual misrepresentation.' },
  { q: 'Which investment most reduces time spent on repeated security questionnaires?', options: ['Hiring more salespeople', 'A trust center with SOC 2 report, pen test letter, CAIQ and subprocessor list, plus an answer library', 'Writing longer answers', 'Refusing questionnaires'], answer: 1, explain: 'Self-serve evidence and approved reusable answers turn most questionnaires into review work rather than new writing.' },
  { q: 'What is the difference between SOC 2 Type I and Type II?', options: ['Type II is for European customers', 'Type I tests control design at a point in time; Type II tests that controls operated effectively over a period', 'Type I is more rigorous', 'There is no difference'], answer: 1, explain: 'Type II covers operating effectiveness over a period (often 6 to 12 months) and is the common enterprise expectation.' },
]" />

## Key takeaways

- **RFI** explores, **RFP** asks for a full solution and price, **RFQ** asks for price. Score every
  RFP with a **go/no-go** scorecard before answering.
- Build an **answer library** with owners and review dates; it turns questionnaires into review
  work.
- Know the vocabulary: **SIG, CAIQ, SOC 2 Type I/II, ISO 27001, GDPR, DPA, pen tests, trust center**.
- Engineers help most by being **accurate**: answer precisely, use "partially" honestly, never
  answer for the roadmap, **never overclaim**.
- Map **procurement and vendor onboarding** early and run it in parallel; it is where "done" deals
  slip a quarter.
