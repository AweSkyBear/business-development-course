# Account research & buying signals

> After this lesson you can research a target account in about fifteen minutes, spot the trigger
> events that make outreach timely, find the right person to contact, and store what you learn so
> it is reusable.

## Why it matters

You have a list of fifty companies that match your ICP. You could send all fifty the same email.
It would take an afternoon, and it would get a reply rate close to zero, because every one of
those people receives ten identical emails a day.

Or you could spend fifteen minutes per account finding **one true, specific reason** why this
company, this person, this month might care. That reason is what turns a cold email into a
relevant one. Research is not a nice-to-have before outreach; research *is* most of the outreach.

Engineers tend to be good at this part without realising it. Reading a company's job posts, GitHub
org and engineering blog to infer their stack and their problems is the same skill as reading an
unfamiliar codebase to find where the bug lives.

## The 15-minute research routine

Timebox it. Without a timebox, research becomes procrastination. The goal is not to know
everything; it is to find **one hook** and **one person**.

| Minutes | Source | What you are looking for |
| --- | --- | --- |
| 0–2 | **Company website** | What they sell, who they sell to, size, how they describe themselves |
| 2–5 | **Job posts** (careers page, LinkedIn jobs) | Stack, team size, priorities, pain. Job posts are the most honest public document a company writes |
| 5–8 | **Engineering blog / talks** | Architecture, recent projects, what they are proud of, what they struggle with |
| 8–10 | **GitHub org, changelog, status page** | Open-source usage, release cadence, recent incidents |
| 10–12 | **News, funding, press releases** | Funding rounds, acquisitions, new products, new markets |
| 12–15 | **People** (LinkedIn, team page, talk speakers) | Who owns the problem; new leaders; possible warm paths |

### What each source tells you

- **Job posts** reveal more than anything else. "Senior Frontend Engineer: help us move from
  monthly releases to continuous delivery" is the company telling you its problem in writing. Look
  at the stack list, the "what you will do" bullets, and how many similar roles are open.
- **Engineering blogs** show what the team values and where it is going. A post titled "How we
  migrated to a micro-frontend architecture" tells you about complexity and coordination pain.
- **Changelogs and release notes** show cadence. A weekly public changelog suggests mature
  delivery; one big quarterly release suggests risky deploys.
- **Status pages** show incidents. Several "degraded performance after deploy" entries are a direct
  signal for a release-safety product.
- **Tech stack**: job posts, public repos, `package.json` files in open-source projects, browser
  dev tools on their site, and stack-detection tools. You want to know whether they already use a
  competitor or a home-grown solution.

::: tip 🌉 Engineering bridge
This is reconnaissance, the same thing you do before touching a legacy codebase: read the README,
skim the commit log, check the issue tracker, look at what breaks. You are building a mental model
of a system (the company) from its public interfaces. And just like debugging, you stop when you
have a hypothesis you can test, not when you have read everything.
:::

## Trigger events and buying signals

A **trigger event** is something that changes a company's priorities and opens a window when they
are more likely to act. Outreach tied to a trigger is timely instead of random.

| Signal | Example | Why it matters | Strength |
| --- | --- | --- | --- |
| **Hiring** for roles tied to your problem | 5 open frontend roles, one mentions "release process" | Growth creates coordination pain; budget exists | Strong |
| **New leader** (VP Eng, CTO, Head of Platform) | New VP Engineering started 6 weeks ago | New leaders make changes in their first 90 to 180 days | Strong |
| **Outages and incidents** | Two public incidents tied to deploys this quarter | Pain is fresh, visible and has a cost | Strong but sensitive |
| **Migrations** | Moving to Next.js, monorepo, new cloud | Projects with change budgets attract tooling decisions | Strong |
| **Funding** | Series B announced | More money, more hiring, pressure to scale | Medium |
| **New product or market** | Launching in the EU | New compliance and rollout needs | Medium |
| **Competitor or tool churn** | Job post lists a competitor, or a repo removes it | They are already in the category | Medium |
| **Engagement with you** | Visited docs, starred your SDK, attended a webinar | They already know you exist | Varies |

Rules of thumb for using signals:

- **Fresh beats old.** A funding round from last week is a signal; one from two years ago is
  trivia.
- **Specific beats generic.** "You raised a Series B" is what everyone says. "Your job post says you
  want to move from monthly to weekly releases" is something only a researcher would know.
- **Be tactful with incidents.** Never open with "I saw your outage". Talk about the general
  problem, and let them connect it. Nobody wants a vendor pointing at their worst day.
- **Two signals beat one.** Hiring plus a migration is a much stronger reason than either alone.

## Finding the right person

Go from **persona to title to name**. In Module 2 you mapped the buying committee: users,
champions, technical evaluators, economic buyers, blockers. For outreach, you usually want to
start with the person who **feels the pain and can start a conversation**, not the most senior
person you can find.

| For a Keelson deal | Typical titles | Why start here (or not) |
| --- | --- | --- |
| **Champion / pain owner** | Engineering Manager (Frontend), Staff Frontend Engineer, Head of Web | Feels the release pain daily, can run a trial | Best first contact |
| **Technical evaluator** | Platform Engineer, DevEx lead | Owns tooling decisions | Good second thread |
| **Economic buyer** | VP Engineering, CTO | Signs the budget | Usually too early for a cold first touch at mid-size companies; fine at small ones |
| **Blocker** | Security, procurement | Will review later | Do not cold email |

Tips for finding names:

- Conference talk speakers and blog post authors are perfect contacts: you have something real to
  reference, and they like talking about their work.
- Look for **two or three people** per account, not one. People leave, ignore email, or are the
  wrong owner. You will multithread later (Module 6), so start building the map now.
- Respect privacy. Use professional, public information about people's work. Do not dig into
  personal social media, family or home details. A simple rule: if it would feel creepy to have
  it said to you, do not use it.

## Organising your research

Research you cannot find again is wasted. Keep one **account card** per account, in your CRM or a
simple document. Keep it short enough to read in one minute before a call.

```md
## Account: Contoso Retail            Tier: A        Researched: 2026-12-10
Fit:    ~1,200 employees, e-commerce, ~45 frontend engineers (React, Next.js)
Signals:
  - Job post (Dec): "help us move from fortnightly to daily releases" (strong)
  - Eng blog (Nov): migrating checkout to Next.js app router (strong)
  - Status page: 2 checkout incidents after deploys in Q4 (sensitive)
Current solution: home-grown flags in a JSON config, redeploy to change
Hypothesis: release risk on checkout is costing revenue during peak season
People:
  - Priya N., Engineering Manager, Web Checkout (wrote the migration post) <- first contact
  - Tom R., Staff Engineer, Platform (talk at a React meetup on build times)
  - Dana K., VP Engineering (joined 3 months ago) <- later
Hook for first email: the migration blog post + the job post goal
Warm paths: none found; Tom follows our SDK repo on GitHub
Next action: email Priya on 2026-12-12
```

The key fields are **signals with dates**, a **hypothesis**, **people with roles**, and **one
hook**. If you use a CRM, these map to account fields and notes (Module 10 treats the CRM as a
database).

## ▶ Walkthrough

<SequencePlayer
  title="Researching one account in fifteen minutes"
  :actors="[
    { id: 'you', label: 'You', icon: '🧑‍💻' },
    { id: 'web', label: 'Public web', icon: '🌐' },
    { id: 'card', label: 'Account card', icon: '🗂️' },
  ]"
  :steps="[
    { from: 'you', to: 'web', label: 'minute 0: contoso.com', say: 'You start the timer and open the Contoso Retail website. They are a mid-size online retailer, about twelve hundred employees, and checkout is their core product.' },
    { from: 'web', to: 'you', label: 'careers: 4 frontend roles', kind: 'res', say: 'The careers page lists four frontend roles. One says the team wants to move from fortnightly to daily releases. That is the company describing your problem in its own words.' },
    { from: 'you', to: 'card', label: 'signal: hiring + release goal', kind: 'self', say: 'You write the signal down with a date and mark it strong. Hiring plus an explicit release goal is a much better reason than a funding headline.' },
    { from: 'you', to: 'web', label: 'engineering blog', say: 'You open the engineering blog. A post from last month, by an engineering manager named Priya, explains their migration of checkout to the Next.js app router.' },
    { from: 'web', to: 'you', label: 'status page: 2 deploy incidents', kind: 'event', say: 'The public status page shows two checkout incidents after deploys this quarter. It is a strong signal, but a sensitive one. You note it and decide not to mention it directly.' },
    { from: 'you', to: 'web', label: 'GitHub + stack check', say: 'Their public repos and job posts suggest flags live in a JSON config file, and changing one needs a redeploy. There is no competitor in place.' },
    { from: 'you', to: 'card', label: 'hypothesis: release risk on checkout', kind: 'self', say: 'You write a hypothesis you can test: release risk on checkout is costing them revenue and slowing their move to daily releases.' },
    { from: 'you', to: 'web', label: 'people: author, platform, VP', say: 'You find three people: Priya who wrote the post, a staff platform engineer who gave a meetup talk, and a VP of Engineering who joined three months ago.' },
    { from: 'you', to: 'card', label: 'first contact: Priya, hook: her post', kind: 'self', say: 'Priya is the first contact because she owns the pain and wrote something real you can reference. The new VP is a later thread, not the first email.' },
    { label: 'minute 15: stop, one hook, one person', over: ['you', 'card'], say: 'At fifteen minutes you stop. You do not know everything, but you have one specific hook, one person and a hypothesis. That is enough to write a relevant email.' },
  ]"
/>

## Tiering: not every account deserves 15 minutes

Research time is your scarcest resource, so allocate it like a budget:

| Tier | Share of list | Research depth | Outreach |
| --- | --- | --- | --- |
| **A** | Top 10–20% | 15–30 min, multiple people, warm-path search | Fully hand-written, multithreaded |
| **B** | Next 30% | 5 min: one signal, one person | Template with a real first line |
| **C** | Rest | Fit check only | Light sequence, or nurture via content |

Tier by **fit × timing**: how well they match the ICP, and how many fresh signals they show.

## Common pitfalls

::: warning Research as procrastination
Spending two hours on one mid-tier account feels productive and is not. Use a timer. Stop when you
have one hook and one person.
:::

::: warning Generic "research"
"I saw you are growing fast" or "Congrats on the funding" is not research; every vendor says it.
If your hook could be sent to a hundred companies, it is not a hook.
:::

::: warning Going straight to the CEO
Emailing the most senior person you can find usually gets you ignored or forwarded without context.
Start with the person who owns the pain, and bring in the economic buyer when there is something
worth their time.
:::

::: warning Creepy personalisation
Mentioning someone's holiday photos or their child's school is not personalisation, it is
surveillance. Stick to their professional, public work.
:::

## Quiz

<Quiz :questions="[
  { q: 'You have 15 minutes for an account. Which single finding would most improve a cold email to them?', options: ['Their headcount', 'A job post saying they want to move from monthly to weekly releases', 'Their office address', 'The CEO alma mater'], answer: 1, explain: 'A job post that states the problem you solve is a specific, current and public hook. Headcount helps tiering, but does not give you a reason to write.' },
  { q: 'An account had a public outage last week, caused by a bad deploy. How should you use this in outreach?', options: ['Open the email with a link to their status page', 'Note it as context, write about the general problem of risky deploys, and do not point at their incident', 'Ignore it entirely, it is irrelevant', 'Post about it on LinkedIn and tag them'], answer: 1, explain: 'Incidents are strong but sensitive signals. Use them to choose the topic, not as the opener. Nobody wants a vendor pointing at their worst day.' },
  { q: 'For a mid-size company, who is usually the best first contact for a feature-flag tool?', options: ['The CEO', 'Procurement', 'An engineering manager or staff engineer who owns the release process', 'A random sales employee'], answer: 2, explain: 'Start with the person who feels the pain and can start an evaluation. The economic buyer comes later, once there is something worth their time.' },
  { q: 'You have 60 accounts and 5 hours for research. What is the best allocation?', options: ['5 minutes each, the same for all', 'Tier them: about 10 A-accounts at 15 to 20 minutes, 20 B-accounts at 5 minutes, the rest just a fit check', 'Research the first 10 deeply and skip the rest', 'Skip research and send more emails instead'], answer: 1, explain: 'Tiering spends research time where fit and timing are highest, while still giving every account the right level of attention.' },
]" />

## Key takeaways

- **Research is most of the outreach.** One specific, true reason to write beats ten generic ones.
- Use a **15-minute timebox**: website, job posts, engineering blog, GitHub and changelog, news,
  people. Stop when you have one hook and one person.
- **Trigger events** (hiring, new leaders, incidents, migrations, funding) make outreach timely.
  Fresh and specific beats old and generic; handle incidents tactfully.
- Go **persona → title → name**, start with the pain owner, and map two or three people per account.
- Keep a one-page **account card** with dated signals, a hypothesis, people and a hook, and **tier**
  accounts so research time goes where it matters.
