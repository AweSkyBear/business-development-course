# Lead sources: inbound, outbound, community

> After this lesson you can name the main places sales conversations come from, speak the
> vocabulary (lead, account, MQL, SQL, PQL), and choose a source mix that fits your deal size.

## Why it matters

Your startup has a working product, a handful of happy users and a runway spreadsheet. In the
weekly meeting someone asks the question that every early team eventually faces: *"Where are the
next fifty customers going to come from?"* One person says "content". Another says "we should hire
an SDR". A third says "let's sponsor a conference". Nobody can say which is right, because nobody
has thought about it as a system.

Or you work at a bigger company and the sales team keeps complaining that "the leads from
marketing are garbage", while marketing points at a dashboard full of form fills. Both sides are
using the word *lead* to mean different things.

This lesson gives you the map of **where conversations come from**, the words to describe them
precisely, and a rule of thumb for which sources make sense at which price point.

## Leads, contacts and accounts

Start with the data model, because most arguments about leads are really arguments about schema.

| Term | What it is | Engineering analogy |
| --- | --- | --- |
| **Lead** | A person who has shown up but is not yet linked to a known opportunity: a signup, a form fill, a name on a list | An unvalidated row in a staging table |
| **Contact** | A person you know and have attached to an account | A validated row with a foreign key |
| **Account** | The company (or team) that would buy | The parent entity: the thing that pays |
| **Opportunity** | A specific potential deal with an account, with a stage and an amount | A job in a queue with a state |

In B2B, **accounts buy, people do not**. A single developer signing up for Keelson is a lead. The
company she works for, with forty frontend engineers and a painful release process, is the
account. Good prospecting thinks in accounts first and people second: you pick the companies that
fit your ICP, then find the two or three people inside each one who feel the problem.

## The funnel vocabulary: MQL, SQL, PQL

Three acronyms come up constantly. They are stages of qualification, not types of people.

| Stage | Means | Typical trigger | Who decides |
| --- | --- | --- | --- |
| **MQL** (marketing qualified lead) | Fits the profile and has shown some interest | Downloaded a guide, attended a webinar, visited pricing twice | Marketing, by rules or scoring |
| **PQL** (product qualified lead) | Has used the product in a way that predicts buying | Invited teammates, hit a usage limit, connected production | Product data, by rules |
| **SQL** (sales qualified lead) | A human has confirmed there is a real potential deal | Discovery call showed pain, fit and a buying process | Sales or BD, by conversation |

The important insight: **a PQL is usually a much stronger signal than an MQL.** Reading a blog post
is cheap. Wiring an SDK into a production app, inviting five colleagues and hitting the free tier
flag limit is expensive behaviour that people only do when they care.

::: tip 🌉 Engineering bridge
Lead scoring is a classifier. MQL rules are a hand-written heuristic on weak features (page views,
downloads). PQL rules use strong features (actual usage). SQL is the human-labelled ground truth.
Like any classifier, you should measure precision: of the leads you flagged, how many became real
opportunities? If it is under 10%, your features are noise.
:::

## The five families of lead sources

### 1. Inbound

People come to you. Sub-types:

- **Content and SEO**: articles that answer the questions your ICP searches for ("how to roll back
  a React deploy without redeploying"). Slow to build, cheap per lead once it works.
- **Documentation**: for developer products, docs are often the most visited marketing page.
  Developers evaluate by reading the docs, not the homepage.
- **Free tier and trials**: self-serve signups. The source of PQLs.
- **Contact and demo forms**: low volume, high intent ("talk to sales" is a strong signal).

### 2. Outbound

You go to them: cold email, LinkedIn, calls. Fully in your control, works from day one, and needs
skill to do without annoying people. Lessons 2 to 4 of this module are about doing it well.

### 3. Community

Developer products have a channel most industries do not: **community**. GitHub stars and issues on
your open-source SDK, a Discord or Slack where users help each other, local meetups, conference
talks, and answering questions on forums. Community does not produce leads on a schedule, but it
produces **trust**, and the leads it does produce arrive already believing you.

### 4. Events

Conferences, meetups, webinars, workshops. Expensive per lead if you sponsor a booth, cheap if you
give a talk. The real value is concentrated: in two days you can meet thirty people who would take
weeks to reach by email.

### 5. Partners and referrals

Customers who introduce you to peers, agencies that implement you for clients, integration partners
who recommend you, investors who make intros. Referral leads convert better than any other source
because they borrow someone else's trust. Module 9 covers partnerships in depth; Lesson 4 of this
module covers the warm intro.

## Which sources fit which ACV

The cost of acquiring a customer has to fit inside what the customer is worth (see
[Unit economics](/modules/03-value/04-unit-economics)). That simple constraint decides which
sources you can afford. ACV means annual contract value.

| ACV (rule of thumb) | Motion | Sources that pay off | Sources that usually do not |
| --- | --- | --- | --- |
| Under $1k | Self-serve | SEO, docs, free tier, community, product virality | Any outbound, booths |
| $1k to $15k | Product-led plus light sales assist | PQLs, inbound demo requests, community, light targeted outbound | Large event sponsorships, long enterprise cycles |
| $15k to $100k | Inside sales | Targeted outbound, PQLs, webinars, referrals, partners | Pure SEO without a sales follow-up |
| Over $100k | Enterprise / field | Account-based outbound, executive referrals, events, partners and SIs | Waiting for inbound to show up |

These bands are rules of thumb, not laws. The logic behind them is what matters: **a sales-assisted
motion costs thousands of dollars per closed deal in people time, so it only makes sense when the
deal is worth tens of thousands.**

::: info Real-world example: Keelson's source mix
Keelson's Team plan lists at about $20 per seat per month. A 15-seat team is about $3,600 a year:
too small for hand-written outbound. An Enterprise deal with SSO and audit logs for 150 engineers
can be $40k to $60k a year: worth real research and outreach. So Keelson runs **two motions**:
docs, SEO, open-source SDKs and the free tier feed the self-serve Team plan, and when a free
workspace crosses a PQL threshold, a human reaches out to explore Enterprise. Targeted outbound is
reserved for large companies that match the Enterprise ICP.
:::

## Turning a signup into a PQL

A PQL definition is a contract between product and sales. Write it down, version it, and measure
it. Here is a reasonable first version for Keelson:

```text
PQL = workspace where, in the last 14 days:
  - 3 or more members have been invited AND
  - an SDK has evaluated flags in an environment named like "prod" AND
  - (seats >= 10 OR flag count >= 80% of the free plan limit)
AND the email domain is a company domain (not gmail.com etc.)
AND the company matches the ICP (50+ employees, web product)
```

When a workspace becomes a PQL, the outreach is **not** "Hi, I saw you signed up, want a demo?".
It is help, grounded in what they are actually doing: "You are close to the flag limit on the free
plan and it looks like you are using Keelson in production. Two things teams usually hit next are
X and Y. Happy to share how others handled it, or to answer anything about Enterprise."

::: tip 🌉 Engineering bridge
A PQL definition is a feature flag for sales attention. It should be data-driven, reviewed like
code, and tuned with evidence: after a quarter, compare PQLs that converted with those that did not
and adjust the thresholds. Treat the definition as a config file, not a feeling.
:::

## ▶ Walkthrough

<SequencePlayer
  title="A PQL: from free signup to a sales conversation"
  :actors="[
    { id: 'dev', label: 'Developer', icon: '🧑‍💻' },
    { id: 'prod', label: 'Keelson app', icon: '🚩' },
    { id: 'you', label: 'You (BD)', icon: '🤝' },
    { id: 'lead', label: 'Eng lead', icon: '🙋' },
  ]"
  :steps="[
    { from: 'dev', to: 'prod', label: 'free signup from docs page', kind: 'event', say: 'A frontend developer at Acme Logistics finds Keelson through a docs page about gradual rollouts and signs up for the free tier.' },
    { from: 'dev', to: 'prod', label: 'SDK in staging, 12 flags', say: 'Over a week she wires the open source React SDK into a staging app and creates twelve flags. At this point she is a lead, nothing more.' },
    { from: 'prod', to: 'prod', label: 'invites 6 teammates, prod env', kind: 'event', say: 'Two weeks later the workspace has seven members and flags are being evaluated in an environment called production. That is expensive behaviour that people only do when they care.' },
    { from: 'prod', to: 'you', label: 'PQL alert: rule matched', kind: 'event', say: 'The PQL rule fires: several members, production usage, company domain, and Acme matches the Enterprise profile. The alert lands in your queue with the usage summary.' },
    { from: 'you', to: 'you', label: '10 min research on Acme', kind: 'self', say: 'Before writing anything you spend ten minutes on the account. Acme has about sixty frontend engineers and a job post mentions SOC 2 work. That hints at audit log needs.' },
    { from: 'you', to: 'dev', label: 'helpful note, not a pitch', say: 'You email the developer with something useful: how teams usually structure flag naming once they pass fifty flags, and an offer to answer questions. No demo request.' },
    { from: 'dev', to: 'you', label: 'thanks, my lead owns tooling', kind: 'res', say: 'She replies that the naming guide helped, and that her engineering lead owns tooling decisions and is worried about audit requirements.' },
    { from: 'dev', to: 'lead', label: 'internal forward', kind: 'event', say: 'She forwards your note internally. A champion who already uses the product is introducing you, which is the best possible start.' },
    { from: 'lead', to: 'you', label: 'can we talk SSO + audit?', kind: 'res', say: 'The engineering lead asks for a call about SSO and audit logs. Now it is a sales conversation, and it started from real usage rather than a cold list.' },
    { label: 'PQL becomes SQL after discovery', over: ['you', 'lead'], say: 'On the call you qualify it properly, which is Module 6. If there is pain, a buyer and a process, the PQL becomes a sales qualified opportunity.' },
  ]"
/>

## Choosing your mix

A practical way to decide, especially early:

1. **Start from ACV.** Use the table above to rule out sources you cannot afford.
2. **Start where your ICP already is.** Frontend teams live in GitHub, docs, Discord, conference
   talks and newsletters. Hospital CIOs do not.
3. **Run one outbound experiment and one inbound bet.** Outbound teaches you fast (replies in days);
   inbound compounds slowly (months). You want both learning loops.
4. **Track source on every opportunity.** If you do not record where each deal came from, you will
   never know which sources work. That field is the `utm_source` of your pipeline.
5. **Review quarterly.** Compare cost, volume and win rate per source. Double down on what works.

| Source | Speed to first result | Cost profile | Lead quality (typical) |
| --- | --- | --- | --- |
| Outbound | Days | People time, scales linearly | Mixed; depends on targeting |
| Content / SEO | 3 to 9 months | Upfront, then cheap | Medium, high volume |
| Free tier / PQL | Weeks once live | Product investment | High when defined well |
| Community | Months | Steady time investment | High trust, low volume |
| Events | Per event | Spiky, expensive | Good conversations, slow follow-up |
| Referrals / partners | Depends on base | Relationship time | Highest conversion |

## Common pitfalls

::: warning Treating every signup as a sales lead
Calling every free signup within an hour feels proactive and annoys developers. Most signups are
exploring. Wait for behaviour (a PQL) or an explicit request before a human reaches out.
:::

::: warning No shared definitions
If marketing says MQL and sales hears "ready to buy", both sides will be unhappy. Write the
definitions down, agree on them, and review conversion between stages together.
:::

::: warning Picking sources by what feels comfortable
Engineers often default to "we will write great content" because it avoids talking to strangers.
Content is a fine bet, but it takes months. If you need conversations this quarter, you need some
outbound or referrals as well.
:::

::: warning Ignoring the economics
A $5k booth that yields three Team-plan customers at $3,600 a year is not a win once you count the
people time. Always check source cost against ACV.
:::

## Quiz

<Quiz :questions="[
  { q: 'Keelson sees two signals this week. Account A: a VP downloaded a whitepaper and visited the pricing page. Account B: eight engineers are active in a free workspace with production traffic and are near the flag limit. Which deserves human outreach first?', options: ['Account A, because a VP is involved', 'Account B, because product usage is a stronger buying signal', 'Neither, wait for a demo request', 'Both equally, in alphabetical order'], answer: 1, explain: 'Account B is a PQL: real, costly usage that predicts buying. A whitepaper download is a weak MQL signal. Reach out to B first, with help grounded in their usage.' },
  { q: 'Your product sells for about $600 per year per customer. The CEO wants to hire two SDRs to do cold outbound. What is the main concern?', options: ['SDRs are bad at technical products', 'Outbound people time costs far more per deal than a $600 customer is worth', 'Cold email is illegal in most countries', 'There is no concern, outbound always works'], answer: 1, explain: 'At very low ACV the cost of human outreach per closed deal exceeds the customer value. Self-serve, docs, SEO and community are the usual sources at that price.' },
  { q: 'Sales says the leads from marketing are garbage. Marketing says they delivered 400 MQLs. What is the most useful first step?', options: ['Ask marketing for more MQLs', 'Agree written definitions for MQL and SQL and measure conversion between them', 'Stop all marketing', 'Let sales pick their own leads from LinkedIn'], answer: 1, explain: 'The fight is about definitions. A shared, written definition plus measured MQL to SQL conversion turns opinions into data that both teams can improve.' },
  { q: 'A large bank (expected ACV around $150k) matches your ICP but has never signed up or visited your site. What is the right source strategy?', options: ['Wait until they find you through SEO', 'Account-based outreach: research, find the right people, look for a warm intro', 'Add them to a newsletter', 'Offer a 90 percent discount to get their attention'], answer: 1, explain: 'High-ACV accounts justify deliberate, researched outreach and warm introductions. Waiting for inbound leaves the biggest deals to chance.' },
]" />

## Key takeaways

- **Accounts buy, people do not.** Prospect at the account level, then find the right people.
- **MQL, PQL and SQL** are qualification stages; product usage (PQL) is usually a far stronger
  signal than content engagement (MQL).
- Five source families: **inbound, outbound, community, events, partners and referrals**.
- **ACV decides which sources you can afford**: self-serve and community at low ACV, researched
  outbound and referrals at high ACV.
- Write the PQL and MQL definitions down, track the source on every opportunity, and review the
  mix with data every quarter.
