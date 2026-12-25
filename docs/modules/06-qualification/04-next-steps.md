# Mutual action plans & next steps

> After this lesson you can write a recap email that moves a deal forward, turn it into a mutual
> action plan, keep every deal on a dated next step, reach more than one person in the account, and
> handle deals that stall or go dark.

## Why it matters

The first meeting went well. The deep-dive went well. Priya said "we are definitely interested".
Then: silence. Two weeks later you send "just checking in". Nothing. A month later you learn they
"decided to revisit in the new year", and nobody can tell you who decided or why.

This is the most common way deals die: not with a "no", but with a slow fade. The cause is almost
always the same. There was no shared plan, only one person at the account knew about you, and every
next step depended on your follow-up emails.

This lesson is about the boring, mechanical discipline that prevents the fade: recap emails, mutual
action plans, multithreading and honest handling of stalls.

## Next-step discipline

Every active deal should have, at all times, **one next step that is specific, dated and agreed by
the customer**. If it does not, it is not an active deal; it is a hope.

| Not a next step | A next step |
| --- | --- |
| "Following up" | "Tech deep-dive with Tom and Ana, Tue 23 Dec, 14:00" |
| "Waiting for feedback" | "Priya shares recap with Dana by Fri; we meet Dana Jan 8, 20 min" |
| "They are evaluating" | "POC kickoff Jan 12; success review Jan 26 with Dana" |

A simple rule: **never leave a meeting without the next meeting in the calendar.** If the prospect
will not commit to any next step, that is qualification information (Lesson 3).

::: tip 🌉 Engineering bridge
A deal without a dated next step is like a ticket with no assignee and no due date: technically
open, practically dead. Pipeline stages (Module 10) work like a state machine, and a dated,
customer-agreed next step is the event that moves a deal from one state to the next. No event, no
transition.
:::

## The recap email

Send a recap within 24 hours of every important meeting. It does three jobs:

1. **Confirms understanding.** If you misunderstood something, they correct it now, not at the
   proposal stage.
2. **Gives your champion a forwardable document.** Priya will forward it to Dana. Write it so Dana
   understands it without having been in the meeting.
3. **Locks in next steps** with owners and dates.

### Recap email template

```text
Subject: Recap: Keelson x Contoso Retail, 18 Dec

Hi Priya, Tom,

Thanks for the time today. A short recap so we are aligned (please correct anything
I got wrong):

Where you are today
- Fortnightly release train, flags compiled into the bundle
- Rollback = full redeploy, about 40 minutes

What it costs (your estimates)
- About 6 deploy-related checkout incidents a year, roughly $15k each
- One-click checkout slipped a quarter (projected about $1M/year)
- About 80 engineer-days a year on release duty and hotfixes
- In total, roughly $400k a year at risk

What success looks like
- Rollback under 1 minute, daily releases by end of Q2

What you need from a solution
- SSO + audit logs, Next.js app router SDK, EU data residency

Next steps
- Alex: send Northwind write-up and security pack (today)
- Priya: share this recap with Dana (by Fri 20 Dec)
- All: technical deep-dive with Tom + Ana, Tue 23 Dec 14:00 (invite sent)

Alex
```

Notice what it is not: a sales pitch, a feature list, or a price. It is **their** situation in
**their** numbers, and the plan.

## Mutual action plans

Once a deal is qualified and moving towards a decision, the recap evolves into a **mutual action
plan** (MAP, also called a close plan or joint execution plan): a shared document listing every
step from today to go-live, with owners on **both** sides and dates.

Why it works:

- It makes the **decision process visible** (MEDDICC's D and P), including the steps that usually
  surprise you: security review, legal, procurement.
- It **works backwards from the customer's date** ("daily releases by Q2"), so delays have a visible
  cost.
- It turns your champion into a co-owner of the plan rather than someone you chase.

### Mutual action plan template

| # | Step | Owner (customer) | Owner (us) | Target date | Status |
| --- | --- | --- | --- | --- | --- |
| 1 | Technical deep-dive | Tom | Alex | 23 Dec | Done |
| 2 | Intro meeting with economic buyer | Priya | Alex | 8 Jan | Booked |
| 3 | Agree POC success criteria in writing | Tom | Alex | 10 Jan | |
| 4 | POC (2 weeks, checkout staging) | Tom, Ana | Alex + SE | 12–23 Jan | |
| 5 | POC results review + go / no-go | Dana, Priya | Alex | 26 Jan | |
| 6 | Security review (questionnaire, DPA) | Security team | Alex + security | 26 Jan – 6 Feb | |
| 7 | Commercial proposal | Dana | Account exec | 30 Jan | |
| 8 | Legal and procurement | Legal, procurement | Legal | 6–20 Feb | |
| 9 | Signature | Dana | Account exec | 21 Feb | |
| 10 | Kickoff and onboarding | Priya | Customer success | 3 Mar | |
| | **Customer goal: daily releases** | | | **end of Q2** | |

Introduce it as a tool for them, not for you:

> "To make sure we hit your Q2 goal, I sketched the steps between now and go-live, including
> security and procurement, which usually take longer than people expect. Could we go through it
> together and fix anything that is wrong?"

Keep it in a shared doc both sides can edit, and review it briefly at the start of each meeting.

## Multithreading

**Single-threaded** deals, where you only know one person, are fragile. If that person goes on
leave, changes jobs or loses interest, the deal dies. **Multithreading** means building
relationships with several people across the buying committee (Module 2).

| Role | Contoso example | How to reach them |
| --- | --- | --- |
| Champion | Priya (EM) | Already engaged |
| Technical evaluator | Tom (Staff platform) | Deep-dive, POC |
| Economic buyer | Dana (VP Eng) | Via Priya, with a short exec-level meeting |
| Security | Security lead | Offer the security pack early |
| End users | Frontend engineers | POC, docs, open-source SDK |

How to multithread without going around your champion:

- **Ask, do not bypass.** "Who else would need to be comfortable with this? Could we include them?"
- **Give each person what they care about.** Engineers want the SDK and docs; the VP wants the
  business case and risk; security wants the questionnaire answered.
- **Peer to peer.** Bring your own engineer to talk to their engineers, and your executive to talk
  to their executive at the right moment.

## Stalls and going dark

Even good deals stall. When a prospect goes quiet, resist "just checking in" and diagnose instead.

Common causes: a reorganisation, a competing priority, a hidden objection, a lost champion, budget
frozen, or simply a busy month. You will not know which until you ask.

A sequence that works:

1. **Add value**: a relevant resource tied to their goal ("Here is how Northwind handled the
   security review, in case it helps with yours").
2. **Ask directly, offer an easy out**:

```text
Subject: still a priority?

Hi Priya,

We had planned to meet Dana on the 8th, and I have not heard back, which usually
means priorities have shifted, and that is completely fine.

Is the daily-release goal still on for Q2, or should we pause and pick this up
later? Either answer is helpful.

Alex
```

3. **Use another thread**: a short, non-pushy note to Tom, if you have a relationship with him.
4. **Close the loop** if there is still nothing (like the breakup email in
   [Module 5](/modules/05-outreach/04-sequences-warm-intros)).

Giving people permission to say "not now" often gets an honest reply that "checking in" never will.

## When to walk away

Walking away is a skill. Consider it when:

- **No dated next step** after two or three honest attempts.
- **The economic buyer is unreachable** and your champion will not help.
- **Requirements keep growing** (custom features, unlimited POC scope) without commitment.
- **The deal only works at terms that hurt you**: deep discounts, custom code, support you cannot
  provide. Module 8 covers walking away in negotiation.
- **Your MEDDICC score is not improving** after several weeks.

Walk away gracefully. Thank them, summarise why, leave the door open, and set a check-in for when
circumstances might change. Many of the best deals are second attempts a year later.

## ▶ Walkthrough

<SequencePlayer
  title="From recap email to a mutual action plan"
  :actors="[
    { id: 'you', label: 'You', icon: '🧑‍💻' },
    { id: 'priya', label: 'Priya (EM)', icon: '🙋' },
    { id: 'dana', label: 'Dana (VP Eng)', icon: '💼' },
  ]"
  :steps="[
    { from: 'you', to: 'priya', label: 'recap within 24h', say: 'The morning after the deep dive you send Priya a recap: their situation, their numbers, what success looks like, their requirements and three dated next steps.' },
    { from: 'priya', to: 'you', label: 'correction: 8 incidents, not 6', kind: 'res', say: 'Priya corrects one number. It was eight incidents last year, not six. A correction now is far cheaper than a wrong business case later.' },
    { from: 'priya', to: 'dana', label: 'forwards recap to VP', kind: 'event', say: 'Priya forwards the recap to Dana. Because you wrote it for someone who was not in the room, Dana understands the problem and the cost in two minutes.' },
    { from: 'dana', to: 'priya', label: 'set up 20 min with them', kind: 'res', say: 'Dana asks Priya to set up twenty minutes. Priya acting on your behalf confirms she is a real champion, not just a coach.' },
    { from: 'you', to: 'dana', label: 'exec meeting: goal + risk', say: 'In the meeting with Dana you talk about her Q2 goal and the money at risk, not features. She confirms the goal and that she owns the budget.' },
    { from: 'you', to: 'dana', label: 'propose a plan to hit Q2', say: 'You offer to sketch the steps from now to go live, including security and procurement, so the Q2 goal is realistic. Dana agrees and names her security lead.' },
    { from: 'you', to: 'priya', label: 'draft MAP: 10 steps, both owners', say: 'You share a draft mutual action plan in a shared document: ten steps with owners on both sides and dates that work backwards from the end of Q2.' },
    { from: 'priya', to: 'you', label: 'edits: procurement needs 3 weeks', kind: 'res', say: 'Priya edits the plan. Procurement needs three weeks, not two, and legal must review the DPA. The plan is now theirs as much as yours.' },
    { label: 'MAP agreed: POC Jan 12, signature Feb 21', over: ['you', 'priya', 'dana'], kind: 'event', say: 'Everyone agrees the plan. The deal now has a visible process, an economic buyer, a champion, and a dated next step at every stage.' },
  ]"
/>

## Common pitfalls

::: warning "Just checking in"
It adds no value and invites no answer. Add something useful, or ask a direct question with an easy
out.
:::

::: warning A MAP that only you own
A plan with only your name in the owner column is a to-do list, not a mutual plan. Every step needs a
customer owner, and the customer should edit it.
:::

::: warning Going around the champion
Contacting the VP behind your champion's back breaks trust. Ask your champion to bring others in,
and help them do it.
:::

::: warning Holding on to dead deals
Keeping a deal "open" for months without a next step makes your forecast fiction and wastes your
attention. Walk away gracefully and set a future check-in.
:::

## Quiz

<Quiz :questions="[
  { q: 'After a good meeting, what makes the best recap email?', options: ['A thank-you note and a product brochure', 'Their situation and numbers, success criteria, requirements, and next steps with owners and dates, written so someone absent can follow it', 'A price quote', 'A long feature comparison with competitors'], answer: 1, explain: 'A recap confirms understanding, gives the champion a forwardable document and locks in next steps. It is about their situation, not your product.' },
  { q: 'Your only contact at an account has gone silent for three weeks after agreeing to set up a meeting with the VP. What is the best next move?', options: ['Email the VP directly and mention the contact went silent', 'Send a short note acknowledging priorities may have shifted, ask directly whether the goal is still on, and make it easy to say not now', 'Send just checking in every two days', 'Mark the deal as closed-won'], answer: 1, explain: 'A direct question with an easy out often gets an honest answer. It also reveals that the deal was single-threaded, which you should fix if it revives.' },
  { q: 'Which mutual action plan is strongest?', options: ['A list of your tasks with dates', 'Steps from today to go-live with owners on both sides, including security and procurement, working back from the customer goal date', 'A single line: sign by end of quarter', 'A Gantt chart you keep private'], answer: 1, explain: 'A MAP works because it is shared and co-owned, makes the full decision process visible, and is anchored on the customer date, not your quarter.' },
  { q: 'Five weeks in, the prospect keeps adding custom feature requests, will not schedule a meeting with the budget owner, and the next step keeps moving. What should you consider?', options: ['Building the custom features to win them over', 'Walking away gracefully, explaining why, and setting a future check-in', 'Offering a deeper discount', 'Escalating to their CEO'], answer: 1, explain: 'Growing requirements without commitment, no access to the economic buyer and moving next steps are classic signs to walk away and spend your time elsewhere.' },
]" />

## Key takeaways

- Every active deal needs **one specific, dated, customer-agreed next step**; book it before the
  meeting ends.
- Send a **recap email within 24 hours**: their situation and numbers, success criteria,
  requirements and next steps, written to be forwarded.
- A **mutual action plan** makes the whole decision and paper process visible, with owners on both
  sides, working back from the customer date.
- **Multithread** through your champion, giving each role what it cares about.
- When deals **stall**, add value or ask directly with an easy out; when they stay dead, **walk
  away gracefully** and set a check-in.
