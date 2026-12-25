# Personas & the buying committee

> After this lesson you can identify everyone who influences a B2B software purchase, know what
> each of them needs to hear, and map the buying committee for a developer tool.

## Why it matters

A frontend lead at Contoso Retail loves Keelson. She has used the free tier for two months, her
team is enthusiastic, and she told you "we definitely want this". Six weeks later the deal is dead.
Nobody said no; it just stopped. When you finally ask, you learn that the VP of Engineering had
never heard of it, security had not reviewed it, and procurement froze all new vendors in the
quarter.

This is the most common way technical people lose deals: they win the **user** and never meet the
rest of the **buying committee**. In B2B, one enthusiastic person almost never buys alone. Industry
surveys regularly put the number of people involved in a mid-sized software purchase somewhere
between five and ten; treat that range as a rule of thumb, but plan for more than one person every
time.

## The roles on a buying committee

Roles are not job titles. One person can play several roles, and the same title can play different
roles at different companies.

| Role | Who it often is (dev tool) | What they care about | The question in their head |
| --- | --- | --- | --- |
| **User** | Frontend engineers | Ergonomics, docs, speed, not adding toil | "Will this make my day better or worse?" |
| **Champion** | Staff engineer, frontend platform lead | Solving the team's problem, looking good for finding it | "Can I sell this internally without risking my reputation?" |
| **Technical evaluator** | Architect, platform team | Fit with the stack, performance, reliability, lock-in | "What breaks, and can we get out if we need to?" |
| **Economic buyer** | VP / Director of Engineering, CTO | Business outcome, budget, priorities | "Is this worth the money and attention compared with everything else?" |
| **Security / IT** | Security engineer, CISO team | Data handling, SSO, access control, compliance | "What new risk does this add?" |
| **Procurement** | Purchasing team | Price, terms, vendor risk, process | "Is this the right price, and is the vendor safe to sign?" |
| **Legal** | In-house counsel | Liability, data processing, IP | "What are we agreeing to?" |
| **Blocker** | Anyone: owner of the in-house tool, a rival team, a skeptical architect | Protecting their project, status or workload | "What does this mean for me?" |

### The champion is not the same as a fan

A **fan** likes your product. A **champion** has influence, has something to gain from the problem
being solved, and is willing to spend their own credibility to make it happen. Test for it:

- Will they introduce you to the economic buyer?
- Will they share how decisions get made and who else is involved?
- Will they tell you the bad news (budget freeze, rival tool) without being asked?

If the answer to all three is no, you have a fan. Keep the fan, and keep looking for a champion.
Module 6 covers this in the MEDDICC framework.

### The blocker is a person with a reason

Blockers are rarely irrational. The architect who built Contoso's in-house flag system in 2019 has
a reasonable worry: buying Keelson implies his work was not good enough. Treat blockers as
stakeholders with an unmet need. Often the best move is to involve them early ("you know the
current system better than anyone; what would a replacement need to handle?").

::: tip 🌉 Engineering bridge
A buying committee is a **distributed consensus problem**. You need a quorum, any single node can
veto, and nodes you never contacted still vote. Mapping the committee is like listing every service
that must approve a schema change before you deploy it: skip one and the migration fails in
production.
:::

## What to give each role

Each role needs different evidence. One generic deck cannot serve all of them.

| Role | Evidence that moves them | Your best asset |
| --- | --- | --- |
| User | Hands-on trial, good docs, a 5-minute quick start | Free tier, sample repo in their framework |
| Champion | A story they can retell internally, numbers, a business case draft | Recap emails written in their words, a one-page internal case |
| Technical evaluator | Architecture, benchmarks, failure modes, exit plan | Architecture doc, SDK bundle size and latency data, data export API |
| Economic buyer | Outcome and cost compared with alternatives | ROI estimate tied to their incidents, references from similar companies |
| Security | Controls and documentation | SOC 2 report, security questionnaire answers, SSO and audit log demo |
| Procurement / legal | Standard terms, clear pricing, vendor stability | Order form, DPA, published pricing |
| Blocker | Respect for their work and a role in the outcome | Migration path that reuses their design, credit in the rollout |

The asset you will be asked to help with most often as an engineer is the one for the **technical
evaluator**. Module 7 covers demos and POCs for them in depth; Module 7 Lesson 4 covers security
questionnaires.

## Bottom-up vs top-down buying

Developer tools are often bought in two very different ways:

| | Bottom-up | Top-down |
| --- | --- | --- |
| Starts with | An engineer trying the product (free tier, open source) | A leader with a mandate ("reduce release incidents by 50%") |
| First money | Credit card, small team plan | Formal evaluation, RFP or shortlist |
| Committee | Small at first, grows when spend crosses a threshold | Large from day one |
| Risk | Hits a wall at procurement or security when usage grows | Users are never consulted and adoption fails |
| Keelson example | Team at Wingtip Shop self-serves to 18 seats | Fabrikam Bank CTO launches a formal flag platform evaluation |

Most developer-tool deals that grow large are **hybrid**: bottom-up adoption creates evidence and
champions, then a top-down conversation turns scattered teams into a company-wide contract. The
job is to notice when a bottom-up account is approaching the point where the committee appears,
usually around a spend threshold where purchases require procurement (often somewhere between a
few thousand and tens of thousands of dollars a year, depending on the company), or when
security notices a new tool holding production config.

## Mapping a buying committee

For any deal larger than a credit-card purchase, draw a simple map. A text version works fine:

```
Account: Contoso Retail          Deal: Keelson Enterprise, ~80 seats, ~$43k/yr
Trigger: checkout incident on Black Friday; re-platform to Next.js

Role              Name / title                 Stance      Met?   What they need
User              Frontend team (85 eng)       Positive    Yes    Next.js SDK, docs
Champion          Maya, Staff Eng, platform    Positive    Yes    Internal business case
Tech evaluator    Raj, Principal Architect     Neutral     No     Latency + exit plan
Economic buyer    Lena, VP Engineering         Unknown     No     Incident cost vs price
Security          AppSec team                  Unknown     No     SOC 2, SSO, audit log
Procurement       Purchasing                   Unknown     No     Standard terms, vendor form
Blocker (risk)    Tom, built in-house tool     Negative?   No     A role in the migration

Next actions: Maya to intro Raj this week; send SOC 2 under NDA; ask Maya how
Lena decides on new tools and what else competes for her budget this quarter.
```

The empty "Met?" column is your plan. Every "Unknown" is a risk.

::: info Real-world example
Many developer-tool companies publish a **trust center** or security page with their compliance
reports, subprocessors and policies, precisely because security review is a predictable step in the
buying committee. Making that step self-service shortens deals without anyone getting on a call.
:::

## ▶ Walkthrough

<SequencePlayer
  title="How a dev-tool purchase moves through the Contoso committee"
  :actors="[
    { id: 'user', label: 'Engineers', icon: '👩‍💻' },
    { id: 'champ', label: 'Champion', icon: '🙋' },
    { id: 'arch', label: 'Architect', icon: '🏗️' },
    { id: 'vp', label: 'VP Eng', icon: '💼' },
    { id: 'proc', label: 'Sec + Procure', icon: '🛡️' },
  ]"
  :steps="[
    { from: 'user', to: 'user', label: 'free tier, 12 engineers active', kind: 'self', say: 'It starts bottom up. A dozen Contoso engineers use the Keelson free tier on a side project and like it.' },
    { from: 'user', to: 'champ', label: 'can we use this for checkout?', say: 'After the Black Friday checkout incident, engineers ask the staff engineer whether Keelson could have prevented it.' },
    { from: 'champ', to: 'arch', label: 'please evaluate fit + risk', say: 'The champion knows she cannot decide alone, so she brings in the principal architect early, before anything is bought.' },
    { from: 'arch', to: 'champ', label: 'concern: latency and lock-in', kind: 'error', say: 'The architect worries about latency on the render path and about being locked in. These are fair technical objections, not a no.' },
    { from: 'champ', to: 'arch', label: 'benchmark + data export API', kind: 'res', say: 'With help from the Keelson SE, the champion shares a benchmark showing local evaluation and an export API that makes leaving possible.' },
    { from: 'champ', to: 'vp', label: 'business case: incidents vs price', kind: 'event', say: 'The champion presents a one page case to the VP: the incident cost, the price, and the architect sign off.' },
    { from: 'vp', to: 'proc', label: 'approved, start vendor review', say: 'The VP approves the budget. Because the spend crosses the procurement threshold, security and procurement now join.' },
    { from: 'proc', to: 'champ', label: 'need SOC 2, DPA, SSO proof', kind: 'error', say: 'Security asks for a SOC 2 report, a data processing agreement and proof that SSO works. Without these, the deal stalls here.' },
    { from: 'champ', to: 'proc', label: 'trust center docs + SSO demo', kind: 'res', say: 'Because the SE prepared these documents in advance, the review takes one week instead of six.' },
    { label: 'committee aligned: contract signed', over: ['champ', 'proc'], say: 'Every role had what it needed. The signature is the visible end of a process that involved at least five different people.' },
  ]"
/>

## Common pitfalls

::: warning Single-threading
Talking only to your champion is the most common reason deals stall. If they go on holiday, change
jobs or lose an internal argument, your deal dies with no one else who knows you. Aim for at least
two or three relationships per deal.
:::

::: warning Mistaking a fan for a champion
Enthusiasm is not influence. Test whether your contact will introduce you to the economic buyer and
share how decisions are made.
:::

::: warning Ignoring the blocker
Hoping the owner of the in-house tool will not notice rarely works. Involve them early and give them
a meaningful role.
:::

::: warning One message for everyone
A VP does not care about bundle size and an engineer does not care about ROI slides. Tailor the
evidence to the role.
:::

## Quiz

<Quiz :questions="[
  { q: 'Your contact loves Keelson but, when asked, says she would rather not involve her VP until the team is sure. After two months there is no progress. What is the most likely situation?', options: ['She is a champion, be patient', 'She is a fan rather than a champion, so you need to find someone with influence or help her build the case to take upward', 'The VP has already decided no', 'You should email the VP directly without telling her'], answer: 1, explain: 'A champion has influence and will open doors. Help her build a case and ask directly who else must be involved; going around her would damage trust.' },
  { q: 'The principal architect raises concerns about vendor lock-in. Which asset helps most?', options: ['An ROI slide', 'A customer logo wall', 'Documentation of the data export API and how teams migrate off', 'A discount'], answer: 2, explain: 'Technical evaluators need technical evidence. An honest exit plan reduces perceived risk more than any slide.' },
  { q: 'A bottom-up account grows from 5 to 40 paid seats on a credit card. What should you expect next?', options: ['Nothing changes, it is self-serve', 'Security, procurement and an economic buyer are likely to appear as spend crosses internal thresholds', 'They will churn', 'The champion will negotiate the price alone'], answer: 1, explain: 'As spend and risk grow, the committee grows too. Preparing for security and procurement before they ask keeps the expansion moving.' },
  { q: 'Who is the economic buyer in a typical mid-sized purchase of a developer tool?', options: ['The engineer who signed up for the free tier', 'The person who can approve the budget and prioritise this spend, often a VP or Director of Engineering', 'The procurement officer', 'The security team'], answer: 1, explain: 'The economic buyer has the authority to spend the money. Procurement executes the purchase but rarely decides whether it is worth it.' },
]" />

## Key takeaways

- B2B purchases are made by a **buying committee**: user, champion, technical evaluator, economic
  buyer, security, procurement, legal and sometimes a blocker.
- A **champion** has influence and will spend credibility for you; a **fan** just likes the product.
- Each role needs **different evidence**; give the technical evaluator technical proof and the
  economic buyer outcomes and cost.
- Developer tools are bought **bottom-up, top-down or hybrid**; expect the committee to appear as
  spend grows.
- **Map the committee** in writing and treat every unknown stance as a risk to address.
