# Anatomy of a great first meeting

> After this lesson you can prepare for and run a 30-minute first meeting with a prospect: set an
> upfront contract, spend most of the time listening, take useful notes, and leave with a clear,
> dated next step.

## Why it matters

Thursday, 10:00. Priya, the engineering manager you emailed in Module 5, and Tom, her platform
engineer, join the video call. They are polite and slightly guarded. They have twenty-eight
minutes before their next meeting. You have a slide deck ready.

Here is what usually happens next. The seller says "let me tell you a bit about us", shares the
screen, and talks for eighteen minutes. The prospects nod, ask one question, and say "this looks
interesting, send us some material". Everyone leaves feeling vaguely fine. Nothing happens.

The first meeting decides whether there will be a second one. Done well, it is the most valuable
thirty minutes in the whole deal: you learn what matters to them, they learn that you are worth
their time, and you both agree on what happens next. Done badly, it is a product tour nobody asked
for.

## Before the call: preparation

Preparation takes 15 to 30 minutes, and most of it is reusing the account card from
[Module 5, Lesson 2](/modules/05-outreach/02-research-signals).

### Prep checklist

| Item | What to have ready |
| --- | --- |
| **Account card** | Signals, current solution, hypothesis, people |
| **Attendees** | Who is coming, their roles, what each probably cares about |
| **Two or three hypotheses** | What you think their problem might be (to test, not to assert) |
| **Five to eight questions** | Ordered from easy (situation) to deep (impact), see Lesson 2 |
| **One relevant story** | A similar customer, two sentences, in case it helps |
| **Your desired next step** | What a good outcome looks like (for example a technical deep-dive with the platform team) |
| **Walk-away condition** | What would make this a clear "not a fit" |

Also prepare the boring things: test your camera and microphone, close notifications, have the
calendar ready so you can book the next step during the call.

::: tip 🌉 Engineering bridge
Prep is like writing a test plan before an incident review. You list hypotheses about the root
cause, the evidence that would confirm or reject each one, and the questions you need to ask. You do
not arrive with the fix already written.
:::

## The upfront contract

The single most useful technique for first meetings is the **upfront contract**: in the first
two minutes, you agree with the prospect on **time, purpose, agenda and possible outcomes**. It
removes ambiguity and makes "no" an acceptable answer, which paradoxically makes people more open.

A script you can adapt:

> "Thanks for making the time. We have until 10:30, does that still work for both of you?
> My goal today is to understand how releases work for the checkout team and whether any of what
> we do is relevant. I would suggest: you tell me how things work today and where it hurts, I ask
> some questions, and if it is useful I show you one or two things in the last ten minutes.
> At the end, we decide together whether a next step makes sense. It is completely fine if the
> answer is no. Is there anything you want to make sure we cover?"

Four elements:

1. **Time**: confirm the end time. Never run over without asking.
2. **Purpose**: why we are here, from their perspective.
3. **Agenda**: who does what, in what order, and invite them to add.
4. **Outcome**: we will decide on a next step, and "no" is allowed.

The last question ("anything you want to make sure we cover?") often reveals what is really on
their mind.

## Timing a 30-minute call

A 30-minute call is shorter than it looks. Here is a reasonable plan:

| Minutes | Phase | What you do | Who talks most |
| --- | --- | --- | --- |
| 0–3 | **Open** | Brief rapport, upfront contract | You, briefly |
| 3–8 | **Their context** | "Walk me through how a release works today" | Them |
| 8–20 | **Discovery** | Problems, impact, who is affected, what they tried, priorities | Them |
| 20–25 | **Relevance** | Reflect back what you heard, connect one or two capabilities to it, answer questions | You, briefly |
| 25–30 | **Next step** | Agree a specific, dated next step and who attends | Both |

Notice there is no slide deck. If you show anything, it is a short, targeted piece that responds to
what they said (Module 7 covers demos). For many first meetings, showing nothing is right.

### The listening ratio

A widely quoted rule of thumb is that **the prospect should talk roughly 60 to 70% of the time**
in discovery. You do not need to measure it exactly, but if you notice you have been talking for
more than a minute or two, stop and ask a question.

Practical tricks:

- Ask **one question at a time**, then stay silent. Count to three before filling the silence.
- Resist the urge to correct or pitch the moment they mention a problem your product solves. Write
  it down, keep digging, and connect it later.
- Summarise every few minutes: "So if I understand correctly..." It proves you listened and lets
  them correct you.

## Note-taking

Notes are the raw material for the recap email (Lesson 4) and the qualification scorecard
(Lesson 3). Take them in a structure, not as a transcript:

```md
# Contoso Retail — first meeting — 2026-12-18
Attendees: Priya N. (EM Web Checkout), Tom R. (Staff, Platform)

## Situation
- 45 FE engineers, 6 teams, Next.js; releases fortnightly, train model
- Flags in JSON config compiled into bundle

## Problems (their words)
- "Rollback is a full redeploy, ~40 min"
- "Peak season freeze from Nov 15 to Jan 5"

## Impact
- 2 checkout incidents in Q4, one ~35 min of degraded checkout
- Goal: daily releases by Q2 (VP Eng priority)

## People & process
- Dana K. (VP Eng) owns the daily-release goal and the tooling budget
- Security review needed for any new SaaS that touches prod

## Next step
- Tech deep-dive with Tom + 1 platform eng, Tue 2026-12-23 14:00, 45 min
```

Write their words in quotes when they say something important. Those quotes are gold for the
business case later. If you record calls, **ask permission first** and follow local law; many
people speak less freely when recorded, so a colleague taking notes is often better.

## Remote call etiquette

- **Camera on** if they are on camera; mirror their formality.
- **Join a minute early**, with a stable connection and a quiet background.
- **Do not screen-share by default.** A shared screen pulls attention to you and stops the
  conversation.
- **Use names** and invite quieter attendees in: "Tom, how does this look from the platform side?"
- **Watch the clock** and say so: "We have about eight minutes left, can I suggest we talk about
  next steps?"

## Ending with a clear next step

The most common failure of first meetings is ending with "let us stay in touch" or "send me some
info". A good next step is **specific, dated, owned and agreed during the call**:

| Weak next step | Strong next step |
| --- | --- |
| "Send some material" | "I will send the Northwind write-up today; you will share it with Dana; we meet Tuesday at 14:00 with Tom and a platform engineer for a technical deep-dive." |
| "Let us touch base next month" | "You check with security whether a SaaS flag service is possible; we hold Thursday 9th, 30 minutes, to review what they say." |
| "We will think about it" | "If it is not a priority before Q2, let us put a 20-minute check-in in the calendar for March 2nd." |

Book it **on the call**, while everyone is present. A next step that only exists in an email
afterwards is half as likely to happen.

If the honest answer is that there is no fit, say so: "Based on what you described, I do not think
we are the right fit right now, because you release once a quarter and the pain is elsewhere.
Would it be OK if I checked back in six months?" That is a good outcome too.

### Template agenda (send with the invite)

```text
Keelson x Contoso Retail — 30 min

Goal: understand how checkout releases work today and decide together whether
it is worth a deeper look.

1. How releases and rollbacks work today (you)        ~5 min
2. Where it hurts and what you have tried (you)       ~12 min
3. What might be relevant from other teams (us)       ~7 min
4. Decide on a next step, or not (both)               ~5 min

Anything you want to add? Reply and I will include it.
```

## ▶ Walkthrough

<SequencePlayer
  title="A 30-minute first meeting, minute by minute"
  :actors="[
    { id: 'you', label: 'You', icon: '🧑‍💻' },
    { id: 'priya', label: 'Priya (EM)', icon: '🙋' },
    { id: 'tom', label: 'Tom (platform)', icon: '🛠️' },
  ]"
  :steps="[
    { from: 'you', to: 'you', label: 'minute -15: prep, 3 hypotheses', kind: 'self', say: 'Fifteen minutes before the call you reread the account card and write three hypotheses: rollback is slow, releases are batched, and product managers wait on engineers to change config.' },
    { from: 'you', to: 'priya', label: 'minute 0: upfront contract', say: 'You confirm the end time, the purpose, a simple agenda, and that no is a fine outcome. You ask if there is anything they want to cover.' },
    { from: 'priya', to: 'you', label: 'we want to know about SSO', kind: 'res', say: 'Priya says she wants to know whether you support SSO, because security will ask. You note it and promise to cover it in the last part.' },
    { from: 'you', to: 'tom', label: 'minute 3: walk me through a release', say: 'You ask Tom to walk you through a release from merge to production. Then you stay quiet and take notes.' },
    { from: 'tom', to: 'you', label: 'train model, rollback = redeploy', kind: 'res', say: 'Tom explains the fortnightly release train and that flags are compiled into the bundle, so a rollback means a full redeploy of about forty minutes.' },
    { from: 'you', to: 'priya', label: 'minute 10: what happened last time?', say: 'You ask about the last time a release went wrong. Priya describes a checkout incident in November that degraded checkout for over half an hour.' },
    { label: 'minute 18: impact + owner surfaced', over: ['you', 'priya', 'tom'], kind: 'event', say: 'Follow-up questions surface the impact and the owner. The VP of Engineering, Dana, wants daily releases by Q2 and owns the tooling budget.' },
    { from: 'you', to: 'priya', label: 'minute 21: summary, check it', say: 'You summarise what you heard in four sentences and ask if you got it right. Tom corrects one detail about the release train. That correction is valuable.' },
    { from: 'you', to: 'tom', label: 'minute 23: one relevant capability', say: 'You connect one capability to what they said: changing a flag at runtime turns a forty minute rollback into a toggle. You confirm SSO is on the Enterprise plan. No slides.' },
    { from: 'you', to: 'priya', label: 'minute 26: propose next step', say: 'You propose a forty five minute technical deep dive with Tom and one more platform engineer, and ask whether Dana should see a summary first.' },
    { from: 'priya', to: 'you', label: 'booked: Tue 14:00, Dana gets recap', kind: 'res', say: 'Priya books Tuesday at two and asks for a short recap she can forward to Dana. The meeting ends on time with a dated next step and an owner for each action.' },
  ]"
/>

## Common pitfalls

::: warning The product tour
Opening with "let me tell you about us" and a 20-slide deck turns a discovery meeting into a
broadcast. Earn the right to present by understanding first.
:::

::: warning No upfront contract
Without an agreed purpose and outcome, the meeting drifts, runs over, and ends with "send me some
info". Two minutes of framing prevents this.
:::

::: warning Pitching at the first mention of pain
When they say "rollback is slow", the urge is to jump in with your solution. Dig first: how slow,
how often, what happened, who cares. The pitch will be far stronger later.
:::

::: warning Ending without a dated next step
"Let us stay in touch" is how deals die quietly. Book the next step during the call, with a date,
attendees and a purpose.
:::

## Quiz

<Quiz :questions="[
  { q: 'Two minutes into a first call, the prospect asks: So, what does your product do? What is the best response?', options: ['Share your screen and run the full demo', 'Give a one sentence answer, then propose the agenda: understand their situation first, show something relevant at the end', 'Refuse to answer until they answer your questions', 'Send them a link to the website'], answer: 1, explain: 'A short, honest answer respects the question, and the upfront contract steers the call to discovery first so that anything you show later is relevant.' },
  { q: 'At minute 24 you realise you have been talking for six minutes straight about features. What should you do?', options: ['Finish the feature list quickly', 'Stop, summarise what you heard from them and ask a question to give the conversation back', 'Skip the next step discussion to save time', 'Apologise and end the call early'], answer: 1, explain: 'In discovery the prospect should do most of the talking. Summarising and asking a question rebalances the call and still leaves time for the next step.' },
  { q: 'The call is ending. The prospect says: Great, send me some info and we will get back to you. What is the best reply?', options: ['Sure, I will send our brochure', 'Happy to. To make it useful, what would you need to see to decide whether a deeper look is worth it, and can we hold 30 minutes next week to go through it?', 'Ask for a signed contract', 'Say nothing and hope they call'], answer: 1, explain: 'Turn a vague next step into a specific, dated one, and learn what decision criteria the information needs to address.' },
  { q: 'During discovery it becomes clear the prospect releases once a quarter and their real pain is in mobile app store reviews, which your product does not touch. What is the best move?', options: ['Pitch harder on feature flags', 'Say honestly that it does not look like a fit now, explain why, and ask whether you can check back later', 'Promise to build mobile features', 'Offer a big discount'], answer: 1, explain: 'Disqualifying honestly saves both sides time, builds trust, and leaves the door open if their situation changes.' },
]" />

## Key takeaways

- **Prepare** with your account card, two or three hypotheses, five to eight questions and a clear
  idea of the next step you want.
- Open with an **upfront contract**: time, purpose, agenda and outcome, with "no" explicitly allowed.
- Plan the 30 minutes: **most of it is their context and discovery**; you talk briefly near the end.
- Take **structured notes** with their exact words for problems and impact.
- End with a **specific, dated, owned next step** booked on the call, or an honest "not a fit".
