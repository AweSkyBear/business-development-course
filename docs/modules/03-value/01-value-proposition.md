# Value propositions that engineers believe

> After this lesson you can turn a feature into a benefit and then into a quantified outcome, using
> the customer's own numbers, and write a value proposition that a skeptical engineer would not
> roll their eyes at.

## Why it matters

You are on a call with a prospect's engineering manager. The account executive has just said
"Keelson accelerates your release velocity", and you can see the manager's face go flat. They have
heard "accelerates" from every vendor this year. Then the manager turns to you: *"Okay, but what
does it actually change for my team?"*

That question is the whole lesson. Buyers do not pay for features, and they do not trust
adjectives. They pay for a change in their world that they can explain to their own boss. If you
can describe that change specifically, ideally with numbers that came out of the buyer's own mouth,
you become the most useful person in the room.

Engineers have a natural advantage here: you are allergic to vague claims. The trick is to apply
that allergy to your own product's messaging.

## Features, benefits, outcomes

Three levels of describing the same thing:

| Level | Answers | Keelson example |
| --- | --- | --- |
| **Feature** | *What does it do?* | Every flag has a kill switch that propagates to all SDKs in under two seconds. |
| **Benefit** | *What does that let me do?* | You can turn off a broken feature in production without a redeploy. |
| **Outcome** | *What changes in my business, in numbers?* | Release-related incidents drop from about 50 minutes to about 2 minutes of customer impact, which at your booking volume is roughly $20,000 a month of protected revenue. |

Features are for evaluators who are checking a box. Benefits are for users. **Outcomes are for the
people who sign.** A good conversation moves up the ladder; a bad one stays stuck on features
("we also have percentage rollouts, and targeting rules, and...").

A quick test: after each sentence you say about your product, ask yourself *"so what?"*. If the
honest answer is another sentence, say that one instead. Stop when the answer is money, time, risk
or a goal the buyer has already told you about.

::: tip 🌉 Engineering bridge
Features are the implementation, benefits are the interface, outcomes are the acceptance criteria.
Nobody approves a pull request because the diff is large; they approve it because the test that
describes the desired behaviour now passes. Write your value proposition as that test.
:::

## The value proposition canvas

The value proposition canvas, popularised by Alexander Osterwalder and Strategyzer, is a simple way
to make sure you are describing outcomes for a *specific* persona rather than for "users". It has
two halves that must fit together:

| Customer profile (their world) | Value map (your offer) |
| --- | --- |
| **Jobs**: what they are trying to get done (functional, emotional, social) | **Products & services**: what you offer |
| **Pains**: what annoys them, blocks them or creates risk | **Pain relievers**: how you remove or reduce specific pains |
| **Gains**: outcomes and benefits they want | **Gain creators**: how you produce those gains |

Filled in for one Keelson persona, the frontend engineering manager at a mid-size company:

| Jobs | Pains | Gains |
| --- | --- | --- |
| Ship features weekly without breaking checkout | Rollbacks need a full redeploy (40–60 min) | Release any day of the week, including Friday |
| Keep on-call bearable for the team | Release trains and merge freezes block engineers | Product managers can launch without an engineer on standby |
| Look competent to the VP when incidents happen | "Who changed what?" is unanswerable at 2 a.m. | Clear audit trail and fast post-mortems |

The **fit** is the point. Each pain reliever must point at a named pain; each gain creator at a
named gain. A feature that relieves no listed pain is not part of the value proposition for this
persona, however proud of it the team is. Module 4 shows how to get these jobs and pains from real
interviews instead of from your imagination.

## Quantifying value

Most outcomes fall into three buckets. Each has a simple formula you can fill in live on a call.

| Bucket | Formula | Questions to get the inputs |
| --- | --- | --- |
| **Time saved** | hours saved per period × people × loaded hourly cost | "How long does X take today? How often? How many people?" |
| **Risk reduced** | frequency of bad event × cost per event × reduction % | "How often did this happen last quarter? What did the last one cost?" |
| **Revenue gained** | extra conversions, faster launches or retained customers × value each | "What is a week of earlier launch worth? What did the last delay cost?" |

A rule of thumb for **loaded hourly cost**: salary plus benefits and overhead, divided by about
1,800 working hours. For a US engineer that often lands in the $80–$150 range. Ask the buyer what
number *their* finance team uses; it will be more believable than yours.

### Worked example: Keelson for Acme Logistics

Acme Logistics runs a shipment booking portal built by 40 frontend engineers. On a discovery call
the engineering manager gives you these numbers (in Module 6 you will learn how to ask for them):

- About **3 release-related incidents a month**. Rolling back means a redeploy: about **50 minutes**
  from detection to recovery.
- The portal books about **$30,000 an hour**. During an incident roughly **30%** of bookings fail.
- Engineers lose about **1.5 hours a week** each waiting on release trains and merge freezes.
- Finance uses **$100/hour** as the loaded cost of an engineer.

Now the arithmetic:

| Line | Calculation | Monthly value |
| --- | --- | --- |
| Incident impact avoided | 3 incidents × (50 − 2) min = 144 min = 2.4 h × $30,000 × 30% | $21,600 |
| Engineering time recovered | 40 eng × 1.5 h × 4.3 weeks × $100 × 50% (assume flags remove half the waiting) | $12,900 |
| **Gross estimate** | | **$34,500** |
| **After a 50% haircut** | discount everything for optimism | **$17,250** |
| Keelson cost | 40 seats × $20 | $800 |

Even after cutting the estimate in half, the outcome is about **20 times** the price. That ratio is
what the champion takes to their VP.

Three habits make this credible rather than a vendor fantasy:

1. **Use their numbers, not yours.** Write down where each input came from. "Your team said three
   incidents last month" beats "industry data shows".
2. **Apply a haircut, out loud.** Saying "let us cut this in half to be conservative" disarms the
   skeptic and makes the remaining number harder to argue with.
3. **Show ranges, not a single point.** "Between $10,000 and $35,000 a month" is more honest than
   "$34,500", and it invites the buyer to correct the inputs, which makes the result theirs.

::: tip 🌉 Engineering bridge
This is a back-of-the-envelope capacity estimate, the same kind you do before choosing a database:
order-of-magnitude inputs, explicit assumptions, a safety factor. Nobody expects the precision of a
benchmark. They expect the assumptions to be visible so they can challenge them.
:::

## Writing value propositions engineers believe

A one-line value proposition has to survive the room. Four rules:

1. **Specific**: name the persona, the situation and the change. "For frontend teams that deploy
   daily" beats "for modern teams".
2. **Verifiable**: every claim could, in principle, be checked. "Kill switch propagates in under two
   seconds" can be tested in a trial. "Lightning fast" cannot.
3. **No superlatives**: drop *best, leading, revolutionary, seamless, world-class*. Each one costs
   you credibility with technical buyers.
4. **Honest about scope**: say what it does not do. "Not a replacement for your CI pipeline" builds
   more trust than silence.

A useful template:

```text
For [persona] who [job / situation],
[product] lets you [benefit],
so that [quantified outcome].
Unlike [current alternative], it [one verifiable difference].
```

Before and after:

| Vague | Believable |
| --- | --- |
| "Keelson is the leading release platform that accelerates innovation." | "Keelson lets frontend teams turn off a broken feature in production in under two seconds, without a redeploy." |
| "Seamless integrations with your stack." | "Open-source SDKs for React, Vue and plain JavaScript; most teams wrap their first flag in under an hour." |
| "Enterprise-grade security." | "SSO via SAML, SCIM provisioning, and an exportable audit log of every flag change." |

## Messaging by persona

The same product delivers different outcomes to different members of the buying committee (Module
2). Keep one core claim and change the emphasis:

| Persona | Cares about | Keelson message |
| --- | --- | --- |
| Frontend engineer | Less toil, fewer 2 a.m. pages | "Merge to main behind a flag; no more release-branch juggling." |
| Engineering manager | Team throughput, predictable delivery | "Ship weekly without merge freezes; roll back in seconds instead of an hour." |
| VP Engineering | Incidents, delivery risk, headcount | "Fewer customer-facing incidents and about 12 engineer-hours a week back per team." |
| Security / compliance | Control and evidence | "Every change is attributed and auditable; SSO and SCIM on Enterprise." |
| Finance / procurement | Cost, predictability, ROI | "$20 per seat per month, annual option, and a conservative 10x+ return on your own incident numbers." |

Notice that none of these contradicts another. If your messages to different personas conflict,
someone in the buying committee will notice when they compare notes.

## ▶ Walkthrough

<SequencePlayer
  title="Turning a feature into a quantified outcome with a prospect"
  :actors="[
    { id: 'you', label: 'You (eng)', icon: '🧑‍💻' },
    { id: 'em', label: 'Eng manager', icon: '🙋' },
    { id: 'sheet', label: 'Shared sheet', icon: '📊' },
  ]"
  :steps="[
    { from: 'em', to: 'you', label: 'so what does it change?', say: 'The engineering manager at Acme Logistics has seen the kill switch demo and asks the real question: what does this actually change for my team?' },
    { from: 'you', to: 'em', label: 'how do you roll back today?', say: 'Instead of answering with more features, you ask about the current situation. How do you roll back a bad release today, and how long does it take?' },
    { from: 'em', to: 'you', label: 'redeploy, about 50 min', kind: 'res', say: 'They roll back by redeploying the previous build. From detection to recovery it is usually around fifty minutes.' },
    { from: 'you', to: 'em', label: 'how often, and what breaks?', say: 'You ask how often it happened last month and what the customer impact was. You ask about the past, not hypotheticals.' },
    { from: 'em', to: 'you', label: '3 times, bookings fail', kind: 'res', say: 'Three times last month. Roughly thirty percent of bookings fail during an incident, and the portal books about thirty thousand dollars an hour.' },
    { from: 'you', to: 'sheet', label: 'write inputs + sources', kind: 'self', say: 'You type each number into a shared sheet with its source next to it, so the result belongs to them, not to you.' },
    { from: 'sheet', to: 'em', label: '2.4 h x 30k x 30% = 21.6k', kind: 'event', say: 'Three incidents times forty eight minutes saved is about two and a half hours a month. At their numbers that is about twenty one thousand dollars of failed bookings.' },
    { from: 'you', to: 'em', label: 'cut it in half to be safe', say: 'You suggest a fifty percent haircut to be conservative. The manager relaxes, because you are clearly not inflating the number.' },
    { from: 'em', to: 'you', label: 'add the release-train time', kind: 'res', say: 'The manager adds a cost you did not know about: engineers waiting on release trains. Now they are building the case with you.' },
    { from: 'em', to: 'em', label: 'forward sheet to VP', kind: 'event', say: 'The manager asks for the sheet to forward to the VP of Engineering. A quantified outcome in the buyer own words is the most portable sales asset there is.' },
  ]"
/>

## Common pitfalls

::: warning Leading with the feature list
Listing ten features makes the buyer do the work of figuring out which ones matter. Most will not.
Lead with the one pain they told you about and the one feature that relieves it.
:::

::: warning Inventing the inputs
An ROI calculation built on your assumptions is marketing. One built on the buyer's numbers is
evidence. If you do not have their numbers yet, you are not ready to quantify; go back to discovery.
:::

::: warning Absurd ROI
"500x return" makes people stop trusting everything else you said. If your honest math produces a
huge number, haircut it, show a range, and lead with the most defensible line rather than the total.
:::

::: warning One message for everyone
The VP does not care about release-branch juggling, and the engineer does not care about headcount
efficiency. Same truth, different emphasis.
:::

## Quiz

<Quiz :questions="[
  { q: 'A prospect asks what your product changes for them. Which answer is an outcome rather than a feature or benefit?', options: ['We support percentage rollouts and targeting rules', 'You can turn features off without a redeploy', 'Based on your three incidents a month, you would avoid about two hours of failed bookings, roughly 20,000 dollars', 'Our platform is the fastest on the market'], answer: 2, explain: 'An outcome is a change in the business of the buyer, expressed in money, time or risk, ideally built from their own numbers.' },
  { q: 'Your ROI estimate for a prospect comes out at 40 times the price. What is the most credible way to present it?', options: ['Present 40x as the headline', 'Round it up to 50x to make it memorable', 'Show the inputs and sources, apply a conservative haircut, and present a range', 'Hide the math and just say it pays for itself'], answer: 2, explain: 'Visible assumptions, a haircut and a range make the number defensible when the champion takes it to their boss.' },
  { q: 'Which value proposition would a skeptical engineering audience trust most?', options: ['Keelson is the world-class release platform for modern teams', 'Keelson seamlessly accelerates innovation', 'Keelson kill switches propagate to all SDKs in under two seconds, without a redeploy', 'Keelson is loved by developers everywhere'], answer: 2, explain: 'It is specific and verifiable: the claim could be tested in a trial. The others are adjectives.' },
  { q: 'You are writing a one-page summary for a CFO who will approve the purchase. Which emphasis fits best?', options: ['A list of SDKs and integrations', 'Release-branch workflow improvements', 'Cost per seat, payment terms and a conservative return based on their incident data', 'The architecture of the flag evaluation engine'], answer: 2, explain: 'Finance cares about cost, predictability and return. Same product truth, different emphasis per persona.' },
]" />

## Key takeaways

- **Features** say what it does, **benefits** what it lets you do, **outcomes** what changes in the
  business. People who sign budgets buy outcomes.
- The **value proposition canvas** forces fit: every pain reliever must point at a named pain of a
  specific persona.
- Quantify with three buckets: **time saved, risk reduced, revenue gained**, using the **buyer's own
  numbers**, a visible **haircut** and a **range**.
- Believable value props are **specific, verifiable, free of superlatives and honest about scope**.
- Keep one core truth and **change the emphasis per persona**; never send conflicting messages to
  the same buying committee.
