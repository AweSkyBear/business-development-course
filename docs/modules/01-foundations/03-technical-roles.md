# Technical roles in BD: SE, DevRel, solutions

> After this lesson you can describe the main technical roles in business development, what each
> does on a normal Tuesday, how each is measured, and how a frontend developer moves into one.

## Why it matters

Look at the go-to-market org chart of almost any developer-tool or infrastructure company and you
will find dozens of people with engineering backgrounds who do not ship product code: sales
engineers, solutions architects, developer advocates, partner engineers. Many of them were frontend
or full-stack developers a few years ago. They are paid well, they talk to customers every week, and
they have a career path that can lead to VP, CRO, CTO or founder.

Even if you never change job titles, you will work with these people constantly. Knowing what they
do, and what they are measured on, makes you a far better collaborator, and it shows you which
parts of BD you might enjoy.

## The roles at a glance

| Role | Core job | Sits in | Measured on (typical) |
| --- | --- | --- | --- |
| **Sales engineer / solutions engineer (SE)** | Win deals by proving technical fit: discovery, demos, POCs, security reviews | Sales | Technical win rate, team quota, POC conversion |
| **Solutions architect (SA)** | Design how the product fits a complex customer environment, before and after sale | Sales or professional services | Deals supported, design quality, successful deployments |
| **Developer advocate / DevRel** | Make developers successful and enthusiastic: content, talks, samples, community, feedback | Marketing or product | Developer adoption, activation, community health, content reach |
| **Partner engineer** | Build and support integrations with partners; enable partner technical teams | Partnerships / BD | Integrations shipped, partner-sourced pipeline |
| **Forward-deployed engineer (FDE)** | Embed with a customer and build what they need on top of the platform | Engineering or delivery | Customer outcomes, deployments, reusable product learnings |
| **Technical account manager (TAM)** | Long-term technical advisor for large customers after the sale | Customer success | Retention, adoption, escalations resolved |
| **Founder doing founder-led sales** | Sell the first customers personally while the product is still changing | Everywhere | Revenue, learning, a repeatable playbook |

Titles vary wildly between companies. "Solutions engineer", "sales engineer", "customer engineer"
(Google Cloud's term) and "pre-sales consultant" are often the same job. Always read the job
description, not just the title.

## Sales engineer: the AE's technical partner

The SE is the role engineers are most often pulled toward. A typical week for a Keelson SE:

- **Monday:** prep for three discovery calls; read each prospect's public engineering blog and job
  posts to guess their stack.
- **Tuesday:** tailored demo for Contoso Retail showing percentage rollouts in their Next.js app;
  technical discovery with Northwind Health's platform team.
- **Wednesday:** build a POC environment for Fabrikam Bank with SSO and audit logs; write the success
  criteria document with their staff engineer.
- **Thursday:** answer a 240-question security questionnaire (reusing a library of past answers);
  feed two product gaps to the PM with deal value attached.
- **Friday:** POC check-in; debrief with AEs; update the CRM with the technical status of each deal.

SEs usually share the AE's number through a team quota, with a smaller variable component (see the
comp plan table in [Lesson 2](/modules/01-foundations/02-revenue-engine)). The best SEs are not the
ones with the most impressive demos; they are the ones who find out what the customer actually
needs to believe, and prove exactly that.

## Solutions architect: the system designer

An SA does what an SE does, at greater depth and complexity: multi-region deployments, data
residency, integration with five existing systems, migration plans. In cloud providers the SA title
often covers both pre-sales and post-sales design. If you love architecture diagrams and trade-off
discussions more than demos, this is your shape.

## DevRel: developer relations and advocacy

Developer advocates sit at the top of the engine: they create awareness and make developers
successful with the product. Work includes tutorials, sample apps, conference talks, live streams,
community forums, SDK feedback, and representing developers inside the company ("the docs for this
API are confusing, here are fifteen forum threads proving it").

DevRel is rarely measured on revenue directly, and that is both a feature and a risk. Good DevRel
teams tie their work to adoption metrics (sign-ups from content, time to first flag created,
active SDK installs). Teams that measure only views and likes have a hard time justifying headcount
in a downturn. Module 9 covers developer-led growth in more depth.

## Partner engineer: building the bridges

When Keelson wants a first-class integration with a hosting platform or an observability tool, a
partner engineer builds it, documents it, and teaches the partner's own SEs to demo it. This role
mixes engineering (you ship real code to production) with relationship work (you negotiate scope
and timelines with another company's team). It is the most natural BD role for an engineer who
does not want to leave code behind.

## Forward-deployed engineer: building inside the customer

The FDE model, made widely known by Palantir and increasingly adopted by AI and data-platform
companies, places engineers directly with customers to build solutions on top of the platform. The
FDE writes a lot of code, owns customer outcomes, and feeds patterns back to the core product. It
suits engineers who like ambiguity, travel or remote embedding, and fast feedback from real users.

## Technical account manager: the long game

A TAM is assigned to a few large accounts after the sale. They know the customer's architecture,
run quarterly technical reviews, coordinate escalations and spot expansion opportunities. If the SE
is the person who wins the account, the TAM is the person who keeps it and grows it (Module 11).

## Founder-led sales

Before a company has an AE, the founder sells. This is not a role you apply for, but it is the
most common way engineers first do BD. Founder-led sales is high-touch, technical and focused on
learning: every call is partly discovery for the product. The goal is to find a repeatable playbook
that the first sales hire can run. Modules 4 to 8 are, in effect, a founder-led sales course.

::: tip 🌉 Engineering bridge
Think of the roles as **services in a distributed system**, each with a clear contract. DevRel is
the public API and documentation; the SE is the integration test that proves the system works in
the customer's environment; the SA is the architecture review; the partner engineer maintains the
third-party connectors; the TAM is the SRE for one large tenant. When the contracts between them
are unclear, requests get dropped, just like between microservices.
:::

## Moving in from frontend development

Frontend developers have a surprising advantage here: you build things people *see*. Demos,
prototypes and sample apps are mostly frontend work.

| Step | What to do | Evidence you produce |
| --- | --- | --- |
| 1. Volunteer | Ask to join two or three sales calls a month as the technical expert | Call notes, a thank-you from an AE |
| 2. Build demo assets | Make a demo app or sample integration the SEs can reuse | A repo the sales team actually uses |
| 3. Write publicly | Publish one tutorial or talk about a real problem the product solves | Post, talk recording, sign-ups attributed to it |
| 4. Learn the vocabulary | This course: discovery, qualification, POCs, pricing | You can follow a pipeline review |
| 5. Shadow the role | Spend a week shadowing an SE or DevRel team | A clear sense of whether you like it |
| 6. Make the move | Internal transfer (easiest) or an SE/DevRel role at a dev-tool company | A role where your engineering background is the main asset |

::: info Real-world example
Many developer-tool companies, including Vercel, Datadog and MongoDB, publicly list solutions
engineering and developer relations roles that ask for hands-on experience with modern JavaScript
frameworks or the company's ecosystem. That is the gap a frontend developer fills: you speak the
customer's language because you used to be the customer.
:::

## How to work with an AE

Whether you are an SE or an engineer helping out, the AE relationship makes or breaks the deal. A
simple protocol:

**Before the call (10 minutes):**

```
Account: Fabrikam Bank          Stage: technical evaluation
Who is on the call: Priya (staff eng, champion), Marco (security)
Goal of this call: agree POC success criteria and timeline
What they already know: saw the demo, asked about SSO + audit logs
Landmines: they use an internal flag system built in 2019; do not trash it
Roles: AE opens and closes, SE runs the technical section, nobody discusses price
```

**On the call:** the AE owns the agenda, the commercial topics and next steps. You own technical
truth. If you do not know an answer, say "I will confirm that and email you by Thursday", then do
it. Never contradict the AE in front of the customer; if you disagree, take it offline. Never
promise roadmap features; say what exists, what is planned without a date, and what you do not
know.

**After the call (15 minutes):** a quick debrief. What did we learn, what changed in the deal,
who owns which follow-up, and what goes in the CRM. Then send the customer a written recap within
24 hours.

## ▶ Walkthrough

<SequencePlayer
  title="SE and AE tag-team an enterprise deal at Fabrikam Bank"
  :actors="[
    { id: 'ae', label: 'AE', icon: '💼' },
    { id: 'se', label: 'SE (you)', icon: '🧑‍💻' },
    { id: 'champ', label: 'Staff eng', icon: '🙋' },
    { id: 'sec', label: 'Security', icon: '🛡️' },
    { id: 'buyer', label: 'VP Eng', icon: '🏦' },
  ]"
  :steps="[
    { from: 'ae', to: 'se', label: 'pre-call brief: goal, people, landmines', say: 'Before the first technical call the AE shares a short brief: who will attend, what the goal is, and that Fabrikam already runs a home-grown flag system that nobody should criticise.' },
    { from: 'se', to: 'champ', label: 'technical discovery', say: 'You ask how they release today, how rollbacks work, and what broke last time. You learn that audit evidence for regulators takes two days of manual work per release.' },
    { from: 'champ', to: 'se', label: 'pain: audit trail + slow rollback', kind: 'res', say: 'The staff engineer confirms the real pain is not flags themselves but proving who changed what, and when, during an audit.' },
    { from: 'se', to: 'ae', label: 'debrief: reframe deal around audit', kind: 'self', say: 'In the debrief you tell the AE that the deal is about compliance evidence, not developer speed. The AE adjusts the business case for the VP.' },
    { from: 'se', to: 'champ', label: 'tailored demo: audit log export', say: 'Your demo skips the feature tour. It shows a flag change, the audit entry, and an export in the format their auditors already use.' },
    { from: 'sec', to: 'se', label: 'questionnaire: 240 questions', kind: 'error', say: 'Security sends a long questionnaire with a two week deadline. You answer from the existing library and flag three questions that need the Keelson security team.' },
    { from: 'se', to: 'champ', label: 'POC with written success criteria', say: 'You and the staff engineer agree three success criteria: SSO works, audit export passes a sample review, rollback takes under one minute.' },
    { from: 'champ', to: 'buyer', label: 'POC results + business case', kind: 'event', say: 'The champion presents the results internally. The business case is two days of audit work saved per release, roughly forty releases a year.' },
    { from: 'ae', to: 'buyer', label: 'commercial proposal', say: 'The AE handles pricing and terms with the VP. You stay available for technical questions but you do not negotiate price.' },
    { from: 'buyer', to: 'ae', label: 'verbal yes, pending legal', kind: 'res', say: 'The VP agrees. While legal finishes the contract, you write the technical handoff for the TAM who will own the account.' },
  ]"
/>

## Common pitfalls

::: warning Taking a role for the title, not the work
"Solutions engineer" at one company is mostly demos; at another it is mostly security
questionnaires and RFPs. Ask to see a real week's calendar before you move.
:::

::: warning Becoming the free consultant
SEs who say yes to every request (custom demos for unqualified prospects, free architecture reviews)
burn out and lower win rates. Ask the AE what stage the deal is in and what decision your work
supports.
:::

::: warning Overriding the AE on a call
Correcting a technical inaccuracy is your job; renegotiating scope, price or timeline mid-call is
not. Agree roles in the pre-call brief, and fix disagreements in the debrief.
:::

::: warning DevRel without a link to the engine
Content and community that never connect to sign-ups, activation or pipeline are hard to defend.
Pick at least one adoption metric your work moves, and report on it.
:::

## Quiz

<Quiz :questions="[
  { q: 'During a call, the prospect asks whether Keelson will support on-premise deployment next year. You know it is discussed internally but not committed. What do you say?', options: ['Yes, it is on the roadmap for next year', 'It is not committed, here is what exists today, and I can take your requirement to product and come back with what I can share', 'Change the subject to the demo', 'Let the AE answer since it is a commercial question'], answer: 1, explain: 'Technical truth is your job. Never promise roadmap. Say what exists, what is uncommitted, and offer a concrete follow-up.' },
  { q: 'You love building integrations and want to keep shipping production code, but also want to work with other companies. Which role fits best?', options: ['Technical account manager', 'Partner engineer', 'SDR', 'Account executive'], answer: 1, explain: 'Partner engineers build and maintain integrations with partners and enable their teams. It is the most code-heavy BD role apart from forward-deployed engineering.' },
  { q: 'An AE wants you to build a custom demo for a prospect who has not yet confirmed a problem, a budget or a timeline. What is the best response?', options: ['Build it, demos create interest', 'Refuse, demos are not your job', 'Suggest a short technical discovery call first, so the demo can be tailored to a confirmed problem', 'Send a generic recorded demo and close the request'], answer: 2, explain: 'A demo without discovery answers questions nobody asked. Discovery first makes the demo shorter and far more effective, and respects your time.' },
  { q: 'A developer advocate is asked to justify headcount. Which metric is the strongest evidence?', options: ['Total views of all videos', 'Number of conference talks given', 'Activated developers and sign-ups attributed to their tutorials', 'Twitter follower count'], answer: 2, explain: 'Adoption and activation metrics connect DevRel work to the revenue engine. Reach metrics alone are easy to dismiss.' },
]" />

## Key takeaways

- Technical BD roles include **SE, SA, DevRel, partner engineer, FDE and TAM**, plus founder-led
  sales; titles vary, so read the actual work.
- Each role sits at a different stage of the revenue engine and is **measured differently**.
- Frontend developers have a natural edge: demos, prototypes and sample apps are visible work.
- The path in is incremental: **volunteer for calls, build reusable assets, write publicly, shadow,
  then move**.
- Working with an AE comes down to a **pre-call brief, clear roles, never promising roadmap, and a
  debrief**.
