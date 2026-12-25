# Running customer interviews that do not lie

> After this lesson you can recruit interviewees, run a 30-minute interview that produces facts
> instead of compliments, take useful notes, and end with a real commitment or an honest "no".

## Why it matters

You show your idea to ten people. Nine say "that is really cool, I would definitely use it". You
build it. Nine people do not use it.

Nobody lied on purpose. You asked questions that **invited polite lies**: "would you use this?",
"do you think this is a good idea?", "how much would you pay?". People are kind, they want to be
encouraging, and they are terrible at predicting their own future behaviour. The data was corrupt
at the source.

This lesson is about collecting clean data. The single best resource on the topic is the short book
***The Mom Test*** by Rob Fitzpatrick. Its name comes from the idea that your questions should be
so well designed that even your mother, who loves you and wants your idea to succeed, could not
mislead you with her answers. Read it; this lesson summarises its core principles and adds a script,
recruiting tactics and engineering-flavoured examples.

## The core principles

Paraphrasing the three rules at the heart of *The Mom Test*:

1. **Talk about their life, not your idea.** The moment you describe your idea, people start
   evaluating it, and their answers become about being nice to you.
2. **Ask about specifics in the past, not generics or the future.** "What happened the last time
   a release went wrong?" produces facts. "Would you use a tool that...?" produces fiction.
3. **Talk less, listen more.** If you are talking more than about 20% of the time, you are pitching.

Two corollaries from the same book that matter enormously:

- **Compliments, fluff and ideas are noise.** "That is cool" (compliment), "we usually...", "I would
  probably..." (fluff: generic or hypothetical), and "you should add X" (an idea) all feel like data
  but are not. Gently steer back to specifics.
- **Commitment and advancement are the real signal.** A meeting that went well ends with the other
  person giving something up: **time** (a follow-up, a trial slot), **reputation** (an intro to their
  boss or a peer), or **money** (a pre-order, a letter of intent, a paid pilot). If they give nothing,
  it was a nice chat, not a validation.

::: tip 🌉 Engineering bridge
Asking "would you use this?" is like benchmarking with a mock that always returns 200. The test
passes, and it tells you nothing about production. Questions about specific past events are
integration tests against the real system: slower, messier, and true.
:::

## Bad vs good questions

| Bad question | Why it fails | Better question |
| --- | --- | --- |
| "Would you use a tool that lets you roll back instantly?" | Hypothetical, about your idea, invites a polite yes | "Tell me about the last time you had to roll back a release." |
| "Do you think deploy safety is a big problem?" | Leading, generic opinion | "What happened after the last incident? Who got involved?" |
| "How much would you pay for this?" | Future, hypothetical; people guess low or high to be nice | "What do you spend on this today, in tools or people's time?" |
| "Do you ever have problems with releases?" | Yes/no, generic | "Walk me through your last release, step by step." |
| "Would it be useful if it had audit logs?" | Pitching a feature | "How do you answer 'who changed what' today?" |
| "Is this something you would buy?" | Asks for a prediction | "Have you looked for a solution? What did you try? Why did you stop?" |
| "Our tool does X, Y and Z. Thoughts?" | A pitch disguised as a question | Do not ask it in a discovery interview. Save it for a demo (Module 7). |

The strongest single question in discovery is a variant of **"tell me about the last time..."**. It
forces a specific story with real details: when, who, how long, what it cost, what they tried.

A close second: **"Why do you bother?"** or **"What happens if you do nothing?"**. If the answer is
"not much", the problem is not a priority, however much they complain about it.

## Recruiting interviewees

You need people who match your hypothesis segment, not friends who are easy to reach.

| Source | How | Notes |
| --- | --- | --- |
| Warm intros | Ask colleagues, investors, friends: "Who do you know who runs a frontend team at a B2C company?" | Highest acceptance rate; ask each interviewee for one more intro |
| Your own users / support tickets | People who filed related tickets | Already know you; may be biased toward your product |
| Communities | Slack/Discord groups, meetups, forums (follow community rules; do not spam) | Offer to share your aggregated findings back |
| LinkedIn / cold email | Short, specific, no pitch (Module 5 covers cold outreach) | Lower acceptance; still works at 10–20 sends per interview |

An outreach message that works because it is honest and small:

```text
Subject: 20 minutes on how your team handles rollbacks?

Hi Priya,

I am an engineer researching how frontend teams handle bad releases and rollbacks.
I am not selling anything; I am trying to understand the problem before building anything.

Would you be open to a 20-minute call next week about how your team does it today?
Happy to share a summary of what I learn from about 10 teams.

Thanks,
Sam
```

Practical tips:

- **Screen** with one or two questions ("How many frontend engineers? How do you deploy?") so you
  do not spend 30 minutes with someone outside the segment.
- **Incentives**: for busy professionals, a summary of findings is often enough. A modest gift card
  or charity donation can help; avoid large payments, which attract people who just want the money.
- **Ask for 20 minutes, plan for 30.** Most conversations run over when they are going well.
- **Keep the promise**: if you said you are not selling, do not pitch at the end. Ask permission to
  follow up later if you build something.

## The interview script (30 minutes)

A script keeps you honest. You do not read it word for word; you use it to come back on track.

| Time | Section | What to say / ask |
| --- | --- | --- |
| 0–2 | **Intro** | "Thanks for the time. I am researching how teams handle releases. No pitch, and no right answers; I am most interested in specific recent examples. OK if I take notes?" |
| 2–7 | **Context** | "Tell me about your team and your role. How do you ship to production today?" |
| 7–17 | **The last time** | "Tell me about the last time a release went wrong. When was it? What happened first? Who noticed? What did you do? How long until it was fixed?" |
| 17–25 | **Workarounds and cost** | "What do you do today to avoid that? What does that cost you, in time or delays? Have you tried other tools? What happened?" |
| 25–28 | **Priority** | "Where does this rank among the things you are trying to fix this quarter? What happens if you do nothing?" |
| 28–30 | **Wrap and advance** | "Who else should I talk to? Could I follow up if I build something in this area? Is there anyone on your team who owns this?" |

Follow-up probes to use anywhere: *"Can you give me an example?"*, *"What happened next?"*, *"Why
was that a problem?"*, *"How did you decide that?"*, *"How often does that happen?"* and simply
staying silent for three seconds.

## Notes that are useful later

- **Have a note-taker if possible**, so the interviewer can listen. If alone, record only with
  explicit permission, and still take notes.
- **Write verbatim quotes** in quotation marks for important moments. Paraphrases drift toward what
  you wanted to hear.
- **Mark the type** of each note: **F** fact (past, specific), **O** opinion, **I** idea or feature
  request, **C** commitment, **E** emotion. You will use this in synthesis (Lesson 3).
- **Debrief within an hour**: top three learnings, surprises, and which hypotheses moved.
- **Protect privacy**: store notes privately, strip personal data before sharing widely, and never
  share an interviewee's details without permission.

## Handling compliments, fluff and pitches

| They say | What it is | What you do |
| --- | --- | --- |
| "That sounds really useful!" | Compliment | "Thanks. When did you last run into this?" |
| "We usually deploy on Tuesdays." | Fluff (generic) | "When was the last time you did not? What happened?" |
| "I would definitely pay for that." | Future promise | "Have you paid for anything to solve this before? What happened?" |
| "You should add Slack alerts." | Idea | "What would that let you do? How do you handle that today?" |
| "So what are you building?" | Invitation to pitch | "Happy to share at the end. First, I would love to hear more about..." |

## ▶ Walkthrough

<SequencePlayer
  title="A full discovery interview with an engineering lead"
  :actors="[
    { id: 'you', label: 'You (eng)', icon: '🧑‍💻' },
    { id: 'lead', label: 'Northwind lead', icon: '🏥' },
    { id: 'notes', label: 'Notes', icon: '📝' },
  ]"
  :steps="[
    { from: 'you', to: 'lead', label: 'no pitch, recent examples please', say: 'You open by saying there is no pitch and you want specific recent examples. You ask permission to take notes.' },
    { from: 'lead', to: 'you', label: '25 frontend devs, deploy daily', kind: 'res', say: 'The engineering lead at Northwind Health describes the team: twenty five frontend engineers on a patient portal, deploying daily.' },
    { from: 'you', to: 'lead', label: 'last time a release went wrong?', say: 'You ask for the last time a release went wrong. Not whether releases are a problem, but the last specific time.' },
    { from: 'lead', to: 'you', label: 'two weeks ago, booking broke 70 min', kind: 'res', say: 'Two weeks ago a release broke appointment booking for seventy minutes. The rollback needed a full pipeline run and a hotfix approval.' },
    { from: 'you', to: 'notes', label: 'F: 70 min outage, 2 weeks ago', kind: 'self', say: 'Your note-taker writes it as a fact with a verbatim quote. This is strong evidence for the problem hypothesis.' },
    { from: 'you', to: 'lead', label: 'what happened after?', say: 'You probe for consequences. Who got involved, and what changed afterwards?' },
    { from: 'lead', to: 'you', label: 'VP review, no deploys after 2pm', kind: 'res', say: 'There was a review with the VP, and now nobody deploys after two in the afternoon. The lead sounds frustrated: it slows the whole team.' },
    { from: 'lead', to: 'you', label: 'your tool sounds great, I would buy', kind: 'event', say: 'The lead guesses what you are building and says it sounds great and they would definitely buy it. That is a compliment and a future promise, not data.' },
    { from: 'you', to: 'lead', label: 'have you tried anything already?', say: 'You thank them and deflect back to the past. Have they tried to solve this before?' },
    { from: 'lead', to: 'you', label: 'homegrown env flags, abandoned', kind: 'res', say: 'They built flags with environment variables last year but abandoned them because flags needed a redeploy anyway. Gold: a failed workaround and a reason.' },
    { from: 'you', to: 'lead', label: 'where does this rank this quarter?', say: 'You check priority. The lead says it is in their top three, because the VP is watching incident numbers.' },
    { from: 'you', to: 'lead', label: 'who else? can I follow up?', say: 'You close by asking for advancement: who else should you talk to, and may you follow up?' },
    { from: 'lead', to: 'you', label: 'intro to platform lead + trial slot', kind: 'res', say: 'The lead offers an intro to the platform team lead and a slot to try a prototype next month. Time and reputation committed: a real signal.' },
  ]"
/>

## Common pitfalls

::: warning Pitching in a discovery interview
Once you describe your solution, the rest of the interview is contaminated. If they ask, offer to
share at the end, and keep it short.
:::

::: warning Counting compliments as validation
"Ten people said they love it" is zero evidence. Count specific past stories and commitments.
:::

::: warning Interviewing only friendly people
Friends, colleagues and your existing fans will be kind. Recruit from your hypothesis segment, even
if it is harder.
:::

::: warning Leaving without a next step
A great conversation that ends with "thanks, good luck" did not validate anything. Always ask for a
small advancement: an intro, a follow-up, a trial slot.
:::

## Quiz

<Quiz :questions="[
  { q: 'Which question will produce the most reliable evidence?', options: ['Would you use a tool that rolls back instantly?', 'Tell me about the last time you had to roll back a release.', 'Do you think rollbacks are a big problem?', 'How much would you pay for instant rollbacks?'], answer: 1, explain: 'A specific past event produces facts: when, who, how long, what it cost. The others invite opinions or predictions.' },
  { q: 'At the end of an interview, the engineer says: this sounds amazing, we would definitely buy it. What is the best response?', options: ['Send a contract immediately', 'Record it as strong validation', 'Thank them, then ask about what they have tried and paid for before, and ask for a concrete next step', 'Ask them to rate the idea from 1 to 10'], answer: 2, explain: 'It is a compliment plus a future promise. Turn it into evidence by asking about past behaviour, and test it with a real commitment.' },
  { q: 'Which of these is the strongest signal from an interview?', options: ['They said the idea is cool', 'They suggested five new features', 'They introduced you to their platform lead and booked a trial slot', 'They said they usually have this problem'], answer: 2, explain: 'Advancement that costs them time and reputation is the real signal. Compliments, ideas and generic statements are noise.' },
  { q: 'You are struggling to find interviewees in your segment. Which approach is best?', options: ['Interview your teammates instead', 'Ask each interviewee and your network for one specific intro, and send short, honest, no-pitch requests', 'Pay a large fee to anyone who replies', 'Skip interviews and build a prototype'], answer: 1, explain: 'Warm intros and honest, small asks work best. Large incentives attract the wrong people, and friends give friendly answers.' },
]" />

## Key takeaways

- Follow ***The Mom Test*** (Rob Fitzpatrick): talk about **their life**, ask about **specific past
  events**, and **talk less**.
- "Tell me about the last time..." is the most useful question in discovery.
- **Compliments, fluff and ideas** are noise; steer back to specifics.
- Recruit from your **hypothesis segment** with honest, small, no-pitch requests, and ask every
  interviewee for one more intro.
- Take notes that separate **facts, opinions, ideas, commitments and emotions**, with verbatim
  quotes.
- A good interview ends with **advancement**: time, reputation or money.
