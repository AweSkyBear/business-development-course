# Qualification: BANT, MEDDICC & friends

> After this lesson you can use BANT, MEDDICC / MEDDPICC and CHAMP to judge whether a deal is real,
> score an opportunity with evidence instead of optimism, spot red flags, and disqualify early
> without burning the relationship.

## Why it matters

Your pipeline has fifteen "active" deals. Your manager asks which five will close this quarter.
You look at the list and realise you do not really know. Every one of them had a friendly first
meeting. Every one of them said "this looks interesting". Three of them have asked for a proof of
concept, which would take you two weeks each.

This is the moment qualification exists for. Most deals do not die because the product lost to a
competitor; they die because there was never a real deal: no budget owner, no deadline, no
compelling reason to change, nobody with the authority to say yes. The earlier you find that out,
the more time you have for deals that can actually close.

For engineers, the cost is very concrete. An unqualified POC is two weeks of your time building
something for a prospect who was never going to buy.

## Qualification is input validation

::: tip 🌉 Engineering bridge
Qualification is **input validation for your calendar**. You would never let unvalidated user input
reach your database, because garbage in means expensive garbage out. Demos, POCs, security reviews
and custom proposals are your most expensive operations. A qualification framework is the schema
that every opportunity must pass before it reaches them. And like validation, it should **fail
fast**: rejecting a bad deal in week one is cheap; rejecting it after a three-week POC is a costly
rollback.
:::

A framework is just a checklist of the things that must be true for a deal to close. Different
frameworks emphasise different things, but they overlap heavily.

## BANT: the classic

BANT came out of IBM decades ago and is still the most widely known framework.

| Letter | Question | Keelson example of "yes" |
| --- | --- | --- |
| **B**udget | Is there money, or a way to get it? | "Tooling budget for platform work is about $80k this year." |
| **A**uthority | Are we talking to someone who can decide, or who can get to that person? | "Dana, our VP Eng, signs anything under $100k." |
| **N**eed | Is there a real problem worth solving? | "Rollback takes 40 minutes and blocks daily releases." |
| **T**iming | Is there a reason to act within a known time frame? | "We want daily releases by Q2." |

BANT is simple and good for quick, smaller deals and for a first pass. Its weakness: it puts budget
first, and for new categories budget often does not exist yet. It has to be **created** with a
business case (Lesson 2). Treat "no budget yet" as "not qualified yet", not "disqualified".

## MEDDICC and MEDDPICC

MEDDIC was developed at PTC in the 1990s for complex enterprise deals, and has since been extended
to MEDDICC (adding Competition) and MEDDPICC (adding Paper process). It is the most common framework
in B2B software sales today, and it maps well onto technical deals.

| Letter | Means | Question to answer | Keelson / dev-tool example |
| --- | --- | --- | --- |
| **M** | **Metrics** | What measurable outcome will the customer get? | "Rollback from 40 min to under 1 min; daily releases by Q2; about $400k a year at risk." |
| **E** | **Economic buyer** | Who has the final say on budget, and have we met them? | Dana, VP Engineering. Not Priya, who is a champion but cannot sign. |
| **D** | **Decision criteria** | What will they use to compare options? | SSO and audit logs, SDK for Next.js app router, latency under 50 ms, data residency in EU, price per seat. |
| **D** | **Decision process** | What steps and approvals happen, in what order? | Tech deep-dive → 2-week POC → security review → VP approval → procurement. |
| **P** | **Paper process** (MEDDPICC) | How does a contract actually get signed? | Legal reviews MSA and DPA, procurement needs vendor onboarding, about 3–4 weeks. |
| **I** | **Identify pain** | What is the pain, and what does it cost? | Deploy-related checkout incidents, a delayed launch, engineer hours on releases. |
| **C** | **Champion** | Who inside wants us to win, has influence, and will sell for us when we are not in the room? | Priya: owns the pain, forwarded the recap to Dana, booked the deep-dive. |
| **C** | **Competition** | What else are they considering, including doing nothing or building it themselves? | A larger feature-flag vendor, extending the home-grown JSON config, or doing nothing until after peak season. |

A few letters deserve extra attention:

- **Metrics** should be in the customer's numbers (Lesson 2), not your marketing claims.
- **Economic buyer**: "I will check with my boss" means you have not met the economic buyer. Plan
  how to get there through your champion.
- **Champion vs coach**: a friendly contact who gives you information is a *coach*. A champion also
  has **influence** and takes **action**: introduces you to the economic buyer, pushes the
  process forward. Test it: ask them to do something ("Could you set up 20 minutes with Dana?").
- **Competition** for developer tools is very often **build-it-yourself** or **do nothing**. Those
  are harder to beat than another vendor.
- **Paper process** is where engineers are often surprised: a deal everyone agreed on in October
  can still slip into next year because procurement needs six weeks. Module 8 covers contracts.

## CHAMP: pain first

CHAMP reorders BANT to put the customer's challenges first:

| Letter | Means |
| --- | --- |
| **CH** | Challenges: what problems do they have? |
| **A** | Authority: who decides? |
| **M** | Money: is there budget, or can it be created? |
| **P** | Prioritisation: how important is this compared to everything else? |

CHAMP suits product-led and early-stage selling, where the conversation naturally starts with a
problem. The **P** for prioritisation is its best contribution: a real problem that is number seven
on the list will not get bought this year.

### Which one to use

| Situation | Framework |
| --- | --- |
| Small deals, quick first pass, inbound or PQL calls | BANT or CHAMP |
| Mid-size and enterprise deals, multiple stakeholders, POCs | MEDDICC / MEDDPICC |
| Your company already uses one | That one: a shared language matters more than the perfect framework |

## Scoring a deal

Turn the framework into a score so deals are comparable and progress is visible. A simple scheme
for MEDDICC: score each letter **0, 1 or 2**, based on **evidence**, not hope.

| Score | Meaning | Evidence needed |
| --- | --- | --- |
| **0** | Unknown or negative | Nothing, or a known blocker |
| **1** | Partially known | Heard it secondhand, or from one person, not yet confirmed |
| **2** | Confirmed | Heard directly from the right person, ideally in writing (recap email accepted, MAP agreed) |

With seven letters the maximum is 14. Rules of thumb for what to do with the total:

| Total | Interpretation | Action |
| --- | --- | --- |
| 0–5 | Early or weak | Keep discovering; do not start a POC |
| 6–9 | Promising, with gaps | Plan to close the specific gaps; a POC only if gaps are being closed |
| 10–14 | Strong | Invest: POC, proposal, executive alignment |

The score itself matters less than the **gaps**. A deal scored 9 with Economic buyer at 0 has a
very specific next action: get to the economic buyer.

## Disqualifying early

Disqualifying feels like losing. It is the opposite: it frees time for deals you can win, and it is
often respected by the prospect.

Reasons to disqualify or park a deal:

- **No pain with consequences**: "What happens if you do nothing?" → "Not much."
- **No path to the economic buyer**, and the champion will not help you get there.
- **Hard requirement you cannot meet**: on-premise only, a language you have no SDK for, a
  compliance certification you do not have.
- **Wrong timing**: nothing will happen before next fiscal year.
- **Fishing expedition**: they need a third quote to justify the vendor they already chose.

How to say it, honestly and without closing the door:

> "Based on what you have told me, I do not think we are the right fit right now: you need an
> on-premise deployment and we are SaaS-only this year. I would rather tell you that now than waste
> your team's time. If that changes, or your requirements do, I would be glad to talk again. Would
> it be OK if I checked in around Q3?"

## Red flags

| Red flag | What it often means | What to do |
| --- | --- | --- |
| Only one contact, and they are never available with others | Single-threaded, weak champion | Multithread (Lesson 4) |
| "Send me a proposal" before any discovery | Price shopping or a competitor benchmark | Ask what decision the proposal is for; offer discovery first |
| POC requested with no success criteria | Free consulting, or no decision planned | Agree written criteria and a decision date first (Module 7) |
| Cannot name who else is involved | Not close to the decision | Ask "who else would need to be comfortable with this?" |
| "Budget is not an issue" | Budget has not been discussed with whoever owns it | Ask how they bought similar tools before |
| Next steps keep moving | Low priority, or a hidden blocker | Ask directly what changed (Lesson 4) |

## ▶ Walkthrough

<SequencePlayer
  title="Scoring the Contoso deal with MEDDICC"
  :actors="[
    { id: 'you', label: 'You', icon: '🧑‍💻' },
    { id: 'notes', label: 'Call notes', icon: '📝' },
    { id: 'score', label: 'Scorecard', icon: '📊' },
  ]"
  :steps="[
    { from: 'you', to: 'notes', label: 'reread notes after 2 calls', say: 'After the first meeting and the technical deep dive, you reread your notes and score the Contoso Retail deal with MEDDICC, using evidence only.' },
    { from: 'notes', to: 'score', label: 'Metrics: 2 (their numbers)', kind: 'res', say: 'Metrics scores two. Priya gave the inputs for roughly four hundred thousand dollars at risk and confirmed the rollback and daily release goals in writing.' },
    { from: 'notes', to: 'score', label: 'Economic buyer: 1 (not met)', kind: 'res', say: 'Economic buyer scores one. You know Dana, the VP of Engineering, owns the budget, but you have only heard it from Priya. You have not met her.' },
    { from: 'notes', to: 'score', label: 'Decision criteria: 2', kind: 'res', say: 'Decision criteria scores two. Tom listed SSO, audit logs, app router support and EU data residency, and confirmed the list by email.' },
    { from: 'notes', to: 'score', label: 'Decision process: 1', kind: 'res', say: 'Decision process scores one. You know there is a POC and a security review, but nobody has described the approval steps after that.' },
    { from: 'notes', to: 'score', label: 'Identify pain: 2', kind: 'res', say: 'Identify pain scores two. Incidents, a delayed launch and engineer time, all with dates and numbers from the prospect.' },
    { from: 'notes', to: 'score', label: 'Champion: 1 (coach so far)', kind: 'error', say: 'Champion scores one. Priya is helpful and shares information, but she has not yet taken an action that costs her something, like setting up a meeting with Dana.' },
    { from: 'notes', to: 'score', label: 'Competition: 1 (build vs buy)', kind: 'res', say: 'Competition scores one. Tom mentioned extending the home grown config as an option. That is the real competitor, and you do not yet know how serious it is.' },
    { from: 'score', to: 'you', label: 'total 10 of 14, two key gaps', kind: 'event', say: 'The total is ten of fourteen: strong, with clear gaps. The economic buyer and the champion are the weakest letters, and they are connected.' },
    { from: 'you', to: 'you', label: 'next: ask Priya to set up Dana', kind: 'self', say: 'The next action follows from the gaps. You will ask Priya to set up twenty minutes with Dana before the POC starts. If she does, she is a champion, and the economic buyer gap closes.' },
  ]"
/>

## Common pitfalls

::: warning Happy ears
Hearing "this looks great" and scoring the deal as strong. Interest is not qualification. Score
only on evidence from the right person.
:::

::: warning Treating the framework as an interrogation script
Asking "What is your budget? Who is the decision maker?" in the first five minutes feels hostile.
Gather the answers naturally across discovery, and use the framework afterwards to spot gaps.
:::

::: warning Confusing a coach with a champion
A friendly contact who answers your questions is not a champion until they act on your behalf. Test
it by asking them to do something.
:::

::: warning Never disqualifying
A pipeline where nothing is ever disqualified is a pipeline full of fiction. Disqualify early and
honestly, and spend the time on deals that can close.
:::

## Quiz

<Quiz :questions="[
  { q: 'A friendly engineer at a prospect gives you lots of information, but says he cannot introduce you to his VP because she is very busy. In MEDDICC terms he is most likely:', options: ['A confirmed champion', 'A coach, not yet a champion', 'The economic buyer', 'The competition'], answer: 1, explain: 'A champion has influence and acts for you, for example by getting you to the economic buyer. Someone who shares information but will not act is a coach.' },
  { q: 'A prospect asks for a three-week POC. Your MEDDICC score is 5 of 14: no economic buyer identified, no decision process, no success criteria. What should you do?', options: ['Start the POC immediately to show goodwill', 'Before starting, agree success criteria, a decision date and who will decide; if they will not, do not start', 'Refuse to talk to them again', 'Send a proposal instead'], answer: 1, explain: 'A POC is an expensive operation. Validate the inputs first: criteria, decision process and decision maker. Otherwise it is free consulting.' },
  { q: 'Which is the most common and hardest competitor for a developer tool like Keelson?', options: ['A large rival vendor', 'Building it in-house or doing nothing', 'A consulting firm', 'An open-source fork of your SDK'], answer: 1, explain: 'Many teams can extend a home-grown solution or live with the pain. Both have no purchase cost, so the business case has to beat them explicitly.' },
  { q: 'After discovery, the prospect says nothing will change before next fiscal year, nine months away, and there is no budget. What is the best move?', options: ['Keep weekly follow-ups to stay top of mind', 'Park the deal honestly: agree a specific check-in date before their budget planning, and focus elsewhere', 'Offer 50 percent off to force a decision now', 'Mark it as likely to close this quarter'], answer: 1, explain: 'Timing and budget are not there. Parking the deal with a dated check-in before budget planning respects both sides and keeps your pipeline honest.' },
]" />

## Key takeaways

- **Qualification is input validation**: it protects your most expensive operations (demos, POCs,
  proposals) from deals that will never close. Fail fast.
- **BANT** and **CHAMP** suit quick, smaller deals; **MEDDICC / MEDDPICC** suits complex deals with
  many stakeholders and POCs.
- Score each letter **0–2 on evidence**, and act on the **gaps**, not the total.
- A **champion** acts for you; a **coach** only informs. Test the difference.
- **Disqualify early and honestly**, and watch for red flags like single-threading, criteria-free
  POCs and moving next steps.
