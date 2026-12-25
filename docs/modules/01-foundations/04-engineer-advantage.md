# The engineer's unfair advantage (and blind spots)

> After this lesson you can name the strengths you bring to commercial conversations, recognise the
> habits that undermine them, and write a concrete plan to improve.

## Why it matters

When engineers start doing BD, they usually expect their weakness to be "I am not a natural
salesperson". That is rarely the real problem. The real problems are subtler: answering a question
with a fifteen-minute architecture tour, jumping to a solution before the customer has finished
describing the problem, going quiet when the conversation turns to money, or never sending the
follow-up email because the deck was not perfect yet.

The good news is that the same habits of mind that make you a good engineer, when pointed in the
right direction, make you unusually good at BD. This lesson is about pointing them.

## Your strengths

### 1. Credibility

Technical buyers distrust sales pitches but trust peers. When you say "our SDK adds about 4 KB
gzipped and evaluates flags locally, so there is no network call on the render path", a frontend
lead believes you, because you sound like someone who has measured it. That credibility is earned
fast and lost faster: one exaggeration and it is gone.

### 2. Problem decomposition

You break vague problems into parts every day. "Our releases are scary" decomposes into: how long a
rollback takes, how often deploys fail, who gets paged, what a failed release costs, and what has
been tried. That decomposition is exactly what good discovery is (Module 6).

### 3. Building demos and prototypes

Most salespeople can show a product. You can build a 50-line prototype in the prospect's framework
overnight, or a sample integration with the tool they already use. A demo that looks like the
customer's own app is worth ten slide decks.

### 4. Reading the docs

You can read a prospect's public API docs, engineering blog, GitHub repos and job posts and infer
their stack, their pain and their maturity before the first call. Module 5 turns this into a
research habit.

### 5. Honesty as a default

Engineering culture punishes hand-waving: code review, incidents and tests all expose it. In BD,
saying "we do not do that well, here is the workaround, and here is a competitor who does it better"
feels risky but builds rare trust. Customers remember the vendor who told them the truth.

## Your blind spots

| Blind spot | What it looks like | What it costs |
| --- | --- | --- |
| **Over-explaining** | A yes/no question gets a ten-minute answer with history and edge cases | The buyer loses the thread; the call runs out of time before next steps |
| **Solution-first** | You hear "rollbacks" and start demoing before asking why it matters | You solve a problem they do not have, and miss the one they do |
| **Discomfort talking money** | You deflect price questions or apologise for the price | The buyer assumes the price is soft, or that you are hiding something |
| **Perfectionism** | The proposal waits a week for one more diagram | Momentum dies; a competitor follows up first |
| **Avoiding follow-up** | You do not chase because it feels pushy | Deals stall silently; most of them were just busy, not uninterested |
| **Treating no as failure** | A rejection feels like a bug in you | You stop reaching out, and you stop learning why |

None of these are character flaws. They are defaults that served you well in engineering and need
recalibrating for a different environment.

::: tip 🌉 Engineering bridge
Over-explaining is **sending the whole payload when the client asked for one field**. Good APIs
return what was requested and let the client ask for more. Answer in one or two sentences, then
offer depth: "Short answer: yes, in under a second. Want me to go into how?"
:::

## Reframes that help

Reframes are not tricks; they are more accurate mental models.

**Sales is debugging the customer's problem.** You do not fix a bug by guessing; you reproduce it,
gather evidence, form a hypothesis and test it. Discovery is the same: reproduce their pain in
their words, gather numbers, form a hypothesis about what would help, and test it with a demo or
POC. Pitching before diagnosing is like pushing a fix without reproducing the bug.

**Price is a spec, not an insult.** You would not apologise for a function's time complexity. The
price is a property of the offer. State it plainly and connect it to value: "Enterprise is $45 per
seat per month, so for 60 engineers about $32,400 a year. You told me each failed release costs you
roughly a day of four people's time; at your volume that is more than the license."

**Follow-up is retry logic.** A request that times out is not a rejection. Busy people miss emails.
A polite follow-up with something useful attached is an idempotent retry with backoff (Module 5
covers sequences).

**No is data.** A clear "no, because X" is a test result. Log it, look for patterns, and adjust
your ICP or your pitch. A slow "maybe" is far more expensive than a fast "no".

**Done is better than perfect, for proposals too.** A clear one-page recap sent the same day beats a
polished ten-page proposal sent next week. Ship the MVP, iterate on feedback.

## The same moment, two ways

A prospect at Contoso Retail says: *"We have been having some trouble with releases lately."*

**Feature dump:**

> "Oh, Keelson is perfect for that. We support percentage rollouts, user targeting, kill switches,
> scheduled releases, an edge evaluation engine, SDKs for React, Vue, Svelte and Angular, an audit
> log, SSO on Enterprise, a REST API and webhooks. Let me share my screen and show you the
> dashboard..."

**Diagnosis:**

> "Can you tell me about the last release that went badly? ... What happened, and how long did it
> take to recover? ... Who was involved in fixing it? ... How often does something like that
> happen? ... If it kept happening at that rate for the next year, what would it cost you, in time
> or in customers?"

The first version mentions eleven features and learns nothing. The second learns the pain, its
frequency, its cost and who cares, and earns the right to show exactly *one* feature: the one that
fixes the problem they just described.

## A personal development plan

Pick **two** blind spots to work on for the next six weeks. More than two and you will improve
none. Use this template:

```
Blind spot:        Over-explaining
Evidence:          In last 3 calls, my answers averaged 3+ minutes (AE feedback, recording)
Target behaviour:  Answer in 2 sentences, then ask "want more detail?"
Practice:          Before each call, write 1-sentence answers to the 5 most likely questions
Measure:           Ask AE to rate my answer length after each call (1-5); review 1 recording/week
Check-in date:     6 weeks from today

Blind spot:        Avoiding follow-up
Evidence:          4 of my last 6 promised follow-ups went out more than 3 days late
Target behaviour:  Recap email within 24 hours of every call, no exceptions
Practice:          Block 15 minutes after each call on the calendar for the recap
Measure:           % of calls with recap sent within 24h (track in a spreadsheet)
Check-in date:     6 weeks from today
```

Also write down **one strength** you will deliberately use more, for example "build a tiny
framework-specific prototype for every POC instead of using the generic demo".

## ▶ Walkthrough

<SequencePlayer
  title="The same call, two ways: feature dump vs diagnosis"
  :actors="[
    { id: 'you', label: 'You (eng)', icon: '🧑‍💻' },
    { id: 'lead', label: 'Contoso lead', icon: '🙋' },
    { id: 'vp', label: 'Their VP', icon: '💼' },
  ]"
  :steps="[
    { from: 'lead', to: 'you', label: 'we have trouble with releases', kind: 'event', say: 'The prospect opens with a vague problem. This sentence is where the two versions of the call split.' },
    { label: 'Version A: feature dump', over: ['you', 'lead'], say: 'In version A, you hear the word releases and start pitching immediately.' },
    { from: 'you', to: 'lead', label: 'eleven features + screen share', say: 'You list percentage rollouts, targeting, kill switches, SDKs, webhooks and more, then share your screen for a dashboard tour.' },
    { from: 'lead', to: 'you', label: 'looks nice, send me a deck', kind: 'error', say: 'The lead is polite but unconvinced. Nothing you showed was connected to their problem, so there is no reason to take it to their VP.' },
    { label: 'Version B: diagnosis', over: ['you', 'lead'], say: 'In version B, you treat the sentence like a bug report and try to reproduce it first.' },
    { from: 'you', to: 'lead', label: 'tell me about the last bad release', say: 'You ask what happened in the last bad release, how long recovery took, and who was involved.' },
    { from: 'lead', to: 'you', label: 'checkout broke 3h on Black Friday', kind: 'res', say: 'You learn that a checkout bug stayed live for three hours on Black Friday because rollback meant a full redeploy. Revenue was lost and the VP was angry.' },
    { from: 'you', to: 'lead', label: 'show one thing: instant kill switch', say: 'Now you show exactly one feature: wrapping the checkout change in a flag and turning it off in two seconds, without a deploy.' },
    { from: 'lead', to: 'vp', label: 'this would have saved Black Friday', kind: 'event', say: 'The lead has a story to tell internally, in business terms. They ask you to repeat the demo for their VP next week.' },
    { from: 'you', to: 'lead', label: 'same-day recap + next step', say: 'You send a recap the same day with the problem in their words, what you showed, and the agreed meeting with the VP. Version B learned more, showed less and moved the deal forward.' },
  ]"
/>

## Common pitfalls

::: warning Overcorrecting into a sales stereotype
Fixing your blind spots does not mean adopting pressure tactics or scripted enthusiasm. Your
credibility comes from sounding like an engineer. Keep the precision; lose the lectures.
:::

::: warning Using "I am just the technical person" as cover
Hiding behind your title when money, timelines or next steps come up leaves the customer confused
about what happens next. You do not have to negotiate, but you can always say "the next step is X,
and Sam will send the proposal by Friday".
:::

::: warning Honesty without tact
"Your current setup is a mess" may be true and still lose the deal, because someone in the room
built it. Be honest about facts and generous about people: "That made sense with the constraints
you had in 2019; here is what changed."
:::

::: warning Trying to fix everything at once
A development plan with eight goals produces zero change. Two blind spots, one strength, six weeks,
measured weekly.
:::

## Quiz

<Quiz :questions="[
  { q: 'A prospect asks: Does Keelson work with Next.js server components? What is the best answer shape?', options: ['A detailed history of how the SDK evolved', 'Yes, with a one-sentence explanation, then: want me to show how, or is there a specific case you are worried about?', 'Let me get back to you after checking with the team', 'Yes, it works with everything'], answer: 1, explain: 'Answer the question asked, briefly and precisely, then offer depth. That respects their time and reveals what they really care about.' },
  { q: 'At the end of a good call, the VP asks how much Enterprise costs. You feel uncomfortable. What do you do?', options: ['Say pricing is complicated and the AE will follow up', 'State the list price plainly and connect it to the cost they described, then mention the AE will send a formal proposal', 'Offer a discount immediately to seem reasonable', 'Avoid the question and move to next steps'], answer: 1, explain: 'Price is a spec. Stating it plainly and tying it to their own numbers builds trust. Deflecting or discounting unprompted signals that the price is soft.' },
  { q: 'You sent a proposal a week ago and heard nothing. You feel that following up would be pushy. What is the most useful framing?', options: ['Silence means no, move on', 'Follow-up is a retry: send a short, useful nudge with something new attached', 'Wait another month so you do not seem desperate', 'Escalate to their CEO'], answer: 1, explain: 'Most silence is busyness, not rejection. A polite follow-up that adds value is a retry with backoff, and many deals are won on the second or third touch.' },
  { q: 'Three prospects in a row said no because Keelson lacks a mobile SDK. How should you treat this?', options: ['As personal failure, you need to pitch better', 'As data: log it, share it with product with the deal values attached, and check whether mobile-heavy teams belong in your ICP', 'Promise a mobile SDK to the next prospect', 'Ignore it, three is a small sample'], answer: 1, explain: 'A clear no with a reason is a test result. Patterns in losses inform both the product roadmap and your targeting.' },
]" />

## Key takeaways

- Your strengths are **credibility, problem decomposition, building demos, reading docs and
  honesty**; they are rare on the commercial side.
- Common blind spots are **over-explaining, solution-first thinking, money discomfort,
  perfectionism, avoiding follow-up and treating no as failure**.
- Useful reframes: **sales is debugging the customer problem, price is a spec, follow-up is retry
  logic, no is data**.
- Diagnose before you demo: show **one** feature that solves the problem they described.
- Improve deliberately: **two blind spots, one strength, six weeks, measured weekly**.
