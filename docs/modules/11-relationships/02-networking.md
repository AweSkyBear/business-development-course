# Networking without feeling fake

> After this lesson you can build and maintain a professional network by giving first, work a
> conference or meetup with a plan, keep weak ties alive with a tiny personal CRM, and follow up in a
> way people actually welcome.

## Why it matters

Think about how your last good job, your last useful technical answer, or your last interesting
side project collaboration came about. For most engineers, at least one of them came through a
person: a former colleague who said "you should talk to my team", a maintainer who reviewed your PR,
someone you met at a meetup three years ago.

That is a network. Most engineers have one, but it grows by accident and decays by neglect. In BD it
becomes infrastructure. Warm introductions convert many times better than cold emails (Module 5),
partnerships usually start with someone who already knows someone (Module 9), and the champion who
loves your product today will be at a different company in two years (Lesson 4).

The word "networking" makes many engineers wince. It conjures name badges, forced small talk and
people handing out business cards like flyers. This lesson replaces that picture with something more
honest and much more effective: being useful to people, consistently, and making it easy for them to
be useful back.

## What networking actually is

> **Networking is building relationships before you need them, by being useful first.**

The key phrase is *before you need them*. A network you only contact when you want something is a
list of cold leads with extra awkwardness. A network you have given to, occasionally, over years, is
a set of people who are happy to hear from you.

| Fake networking | Real networking |
| --- | --- |
| Collects contacts | Builds a few relationships |
| Pitches in the first conversation | Asks about their problems |
| Contacts people only when it needs something | Shows up with something useful, at random times |
| Measures cards collected | Measures introductions given and received |
| Talks to "important" people only | Talks to whoever is interesting; peers become important later |

## Give first: what you can give

Engineers often believe they have nothing to offer senior or well-known people. You have more than
you think:

| You can give | Example |
| --- | --- |
| **An answer** | "I hit that exact Vite build error last month; here is the fix." |
| **An introduction** | "You are both migrating off Webpack. Want me to connect you?" |
| **Content** | "Saw this postmortem and thought of our conversation about rollbacks." |
| **Feedback** | "I tried your open-source SDK; the docs skip the SSR setup. Happy to send a PR." |
| **Attention** | Sharing their talk, starring their repo, reviewing their draft. |
| **A small piece of work** | A PR, a bug report with a reproduction, a benchmark. |

The introduction is the most valuable gift, because it costs you little and can change someone's
year. Do it well: ask both sides first (the **double opt-in**), then write a short intro that says
why they should talk.

```text
Subject: Intro: Priya (Acme Logistics) <> Tom (Contoso Retail)

Priya, Tom — you both told me this month that you are moving your
frontend teams to trunk-based development and fighting flaky release
trains. Priya's team is about six months ahead. I think 20 minutes would
save Tom a quarter of mistakes and give Priya a sounding board.

I will let you two take it from here.
```

::: tip 🌉 Engineering bridge
Think of your network as a **distributed system with eventual consistency**. You do not need
synchronous, constant contact with every node. You need occasional, lightweight **heartbeats** so
connections do not time out, and an **idempotent** way to reconnect ("saw this and thought of you")
that is safe to send at any time. Give-first is like seeding a cache: you pay the cost up front so
the later read is fast.
:::

## Weak ties

Sociologist Mark Granovetter's well-known 1973 paper *The Strength of Weak Ties* found that people
often hear about new jobs through acquaintances rather than close friends. The intuition generalises
to BD: your close colleagues know what you know. **Weak ties**, the people you met once at a
conference, a former colleague from two jobs ago, a maintainer you exchanged issues with, connect you
to *new* information, companies and opportunities.

Weak ties are cheap to maintain and expensive to rebuild. A two-line message twice a year keeps one
alive. Rebuilding a dead one feels like a cold email.

## A simple personal CRM

You do not need software. A spreadsheet with seven columns works, and so does a Notion table:

| Column | Example |
| --- | --- |
| Name | Priya Shah |
| Where / role | Staff eng, Acme Logistics |
| How we met | Frontend meetup, Mar 2026 |
| What they care about | Trunk-based dev, mentoring juniors, cycling |
| Last contact | 2026-09-12 (sent her the release-train postmortem) |
| Next touch | 2026-12 (ask how the migration went) |
| Tier | A (every 2–3 months) / B (twice a year) / C (yearly) |

Rules of thumb that keep it manageable:

- **Tier A: 10–20 people** you want an active relationship with. Touch every two or three months.
- **Tier B: 50–100 people.** Twice a year.
- **Tier C: everyone else.** Once a year, or when something relevant comes up.
- **Block 30 minutes every Friday** to send three to five messages. That is the whole system.

::: tip 🌉 Engineering bridge
This is a **cron job with a priority queue**. Each contact has a `next_touch` timestamp and a tier
that sets the interval. Every Friday you pop the five oldest due items, run the job (one useful
message), and reschedule them. Missed runs are fine; the queue just gets a little longer.
:::

## Conferences and meetups: the playbook

Events are the highest-density networking you will do. Without a plan they are mostly talks you
could have watched online. With one, a single day can produce a year of relationships.

### Before

- **Pick three to five people** you want to meet: speakers, sponsors, attendees who posted that they
  are going. Read one thing each of them wrote.
- **Send a short note** a week before: "I see you are speaking on edge rendering at the meetup. I
  have a question about cache invalidation I would love to ask you afterwards."
- **Prepare your one-liner**: who you are and what you are working on, in
  one sentence. "I work on release tooling at Keelson; lately I am obsessed with making rollbacks
  boring."
- **Prepare three questions** you are genuinely curious about. Questions beat pitches every time.

### During

- **Arrive early.** Rooms are quieter, people stand alone, conversations start easily.
- **Open with context, not credentials:** "What brought you to this one?" or "What did you think of
  the talk?"
- **Listen for problems.** Most of networking is noticing "I am struggling with X" and remembering it.
- **Leave conversations gracefully:** "Great talking to you. Can I send you that article?" Then move.
- **Take notes immediately**, on your phone, between conversations. You will not remember tomorrow.
- **Aim for depth, not breadth.** Three real conversations beat twenty badge scans.

### After (within 48 hours)

The follow-up is where 90% of the value is, and where most people stop.

```text
Subject: The release-train postmortem I mentioned

Hi Tom,

Good to meet you at the React meetup on Tuesday. Here is the postmortem
I mentioned about rollbacks that take longer than the outage:
https://example.com/postmortem

You said your team is trying trunk-based development in Q1. Priya Shah
at Acme Logistics went through the same move last year and was candid
about the mistakes. Happy to intro you if that is useful.

Sam
```

It references the conversation, delivers what you promised, offers one more useful thing, and asks
for nothing.

## Online presence for engineers

Your online presence is networking that works while you sleep. Engineers have a big advantage here:
technical content is in short supply and high demand.

| Channel | Low-effort version | Higher-effort version |
| --- | --- | --- |
| **Writing** | A short post about a bug you fixed and what you learned | A series on a topic you know deeply |
| **Open source** | Good bug reports and small PRs to tools you use | Maintaining a small library or SDK |
| **Talks** | A lightning talk at a local meetup | A conference talk, then the recording |
| **Social** | Thoughtful replies on posts by people you respect | Regular original posts |

The rule: **show your work, specifically.** "Here is how we cut our rollback time from 25 minutes to
one" attracts the exact people who have that problem. Many BD relationships start with "I read your
post about…".

## The introvert playbook

Plenty of excellent BD people are introverts. They play to different strengths:

- **Prefer one-to-one over crowds.** Skip the open bar; ask one speaker for coffee instead.
- **Use structure.** Prepared questions and a clear exit line remove most of the anxiety.
- **Volunteer or speak.** Speakers and volunteers get approached; they do not have to approach.
- **Go written-first.** A thoughtful message or post plays to your strengths more than a loud room.
- **Budget energy.** Two hours at an event, then leave. One good conversation is a successful night.
- **Follow up in writing.** This is where introverts usually beat extroverts.

## Asking for something

Eventually you will need help: an introduction, a reference, advice. When you have given first, it
feels natural. Make it easy to say yes or no:

```text
Hi Priya — a small ask, and no problem at all if it is not a fit.
I am trying to reach someone on the platform team at Northwind Health
about release tooling. I think you worked with Alex Kim there. Would you
be comfortable forwarding the short note below? I wrote it so you can
send it as-is.
```

Always provide a **forwardable blurb** (two or three sentences that stand on their own) so your
contact does zero work.

## ▶ Walkthrough

<SequencePlayer
  title="From a meetup conversation to a partnership intro"
  :actors="[
    { id: 'you', label: 'You (eng)', icon: '🧑‍💻' },
    { id: 'tom', label: 'Tom (meetup)', icon: '🙋' },
    { id: 'priya', label: 'Priya (Acme)', icon: '🤝' },
    { id: 'partner', label: 'CI vendor PM', icon: '🏢' },
  ]"
  :steps="[
    { from: 'you', to: 'you', label: 'before: 3 people, 3 questions', kind: 'self', say: 'Before the meetup you pick three people to meet and prepare three genuine questions about release engineering. One of them is Tom, a speaker.' },
    { from: 'you', to: 'tom', label: 'question after his talk', say: 'After his talk you ask Tom one specific question about how his team handles rollbacks. No pitch, just curiosity.' },
    { from: 'tom', to: 'you', label: 'we are moving to trunk-based', kind: 'res', say: 'Tom mentions his team is moving to trunk-based development next quarter and is nervous about it. You note it on your phone right after.' },
    { from: 'you', to: 'tom', label: 'follow-up within 48h + offer', say: 'Two days later you send the postmortem you mentioned and offer an intro to Priya, who did the same migration at Acme Logistics.' },
    { label: 'double opt-in: ask Priya first', over: ['you', 'priya'], say: 'You ask Priya before connecting them. She says yes. You send a three-sentence intro explaining why they should talk.' },
    { from: 'priya', to: 'tom', label: '20-min call, useful', kind: 'event', say: 'Priya and Tom talk. It saves Tom weeks. Both of them now associate your name with something useful.' },
    { from: 'you', to: 'you', label: 'CRM: next touch in 3 months', kind: 'self', say: 'You log both conversations in your personal CRM with a next touch date. This takes one minute.' },
    { from: 'tom', to: 'you', label: 'meet our CI partner PM?', kind: 'req', say: 'Four months later Tom writes back. He now works closely with the product manager at a CI vendor that wants a feature flag integration, and offers to introduce you.' },
    { from: 'tom', to: 'partner', label: 'warm intro with your blurb', kind: 'event', say: 'You send Tom a forwardable blurb. He forwards it with one line of his own. A warm intro from a trusted peer gets a reply the same day.' },
    { from: 'partner', to: 'you', label: 'let us explore an integration', kind: 'res', say: 'The partner PM agrees to a call about an integration. That conversation becomes the start of a technology partnership, which Module 9 covers in depth.' },
  ]"
/>

## Common pitfalls

::: warning Networking only when you need something
If the first message in a year is "could you introduce me to your VP", it reads as transactional,
because it is. Give first, at random times, for years. Then asking is normal.
:::

::: warning Collecting instead of connecting
Five hundred LinkedIn connections you never talk to are worth less than fifteen people who would
answer your email today. Optimise for depth.
:::

::: warning No follow-up
A great conversation without a follow-up within 48 hours is mostly lost. Write the follow-up before
you go to bed.
:::

::: warning Introducing without asking
Introducing two people without asking both first spends their time without permission. Always use
the double opt-in.
:::

## Quiz

<Quiz :questions="[
  { q: 'You met a staff engineer at a conference yesterday. You discussed her struggle with flaky end-to-end tests. What is the best follow-up?', options: ['Connect on LinkedIn with no message', 'Send your product deck and ask for a demo slot', 'Send the article on test flakiness you mentioned and offer an intro to someone who solved it', 'Wait a few months so you do not seem pushy'], answer: 2, explain: 'Reference the conversation, deliver something useful, and ask for nothing. That is what turns one conversation into a relationship.' },
  { q: 'Two people in your network would benefit from meeting each other. What do you do?', options: ['CC them both on an email right away', 'Ask each of them privately if they want the intro, then write a short intro explaining why', 'Post about it publicly and tag them', 'Give one of them the other person phone number'], answer: 1, explain: 'A double opt-in respects both people time. A short intro that explains why they should talk makes the meeting likely to happen.' },
  { q: 'You are an introvert dreading a big industry event. Which plan fits the introvert playbook best?', options: ['Skip it and send cold emails instead', 'Stay at the open bar all evening to meet as many people as possible', 'Pick three people in advance, prepare questions, arrive early, leave after two hours, follow up in writing', 'Hand out as many business cards as possible'], answer: 2, explain: 'Structure, depth over breadth, an energy budget and written follow-ups play to introvert strengths and produce better relationships.' },
  { q: 'You need an intro to a platform lead at a company where a former colleague works. You have not spoken in two years. What gives the best chance of a yes?', options: ['A short message that reconnects, makes the ask easy to decline, and includes a forwardable blurb', 'A long email explaining your whole product', 'Asking them to set up a meeting with the platform lead for you', 'Messaging the platform lead and mentioning your colleague without asking'], answer: 0, explain: 'Make it easy: low pressure, minimal work for them, and a blurb they can forward as-is. Using their name without asking damages the relationship.' },
]" />

## Key takeaways

- Networking is **building relationships before you need them, by being useful first**.
- Engineers have plenty to give: **answers, introductions, content, feedback and small pieces of
  work**. Introductions (with **double opt-in**) are the most valuable.
- **Weak ties** bring new information and opportunities; keep them alive with light, regular
  touches.
- A **personal CRM** is a spreadsheet with tiers and next-touch dates, plus 30 minutes every Friday.
- For events: **before** (pick people, prepare questions), **during** (depth over breadth, take
  notes), **after** (follow up within 48 hours with something useful).
- Introverts win with **structure, one-to-one conversations and written follow-up**.
