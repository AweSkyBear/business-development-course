# Problem first: jobs-to-be-done

> After this lesson you can describe what customers are really trying to get done, explain why they
> switch (or stay put), and turn a hunch into hypotheses that evidence could prove wrong.

## Why it matters

You have an idea. Maybe it came from your own frustration, a Hacker News thread, or a feature
request that three customers sent in the same week. The natural engineering reflex is to open an
editor and start building. Two months later you demo it, and people say "nice", and then nothing
happens.

The idea was not necessarily wrong. It was **untested**. You started in the *solution space* (what
to build) before you understood the *problem space* (who struggles with what, how often, how badly,
and what they do about it today). This lesson moves you back one step, to the problem, and gives you
tools to describe it precisely enough to test.

## Problem space vs solution space

| | Problem space | Solution space |
| --- | --- | --- |
| **Question** | What are people trying to get done, and what gets in the way? | What could we build to help? |
| **Owned by** | The customer | You |
| **Changes** | Slowly; the job of "ship safely" has existed for decades | Constantly; tools come and go |
| **Example** | "We roll back by redeploying, it takes 50 minutes, and we lose bookings meanwhile." | "A kill switch on every flag, propagating in two seconds." |

The rule: **stay in the problem space until you can describe the problem better than the customer
can.** When you can say back to a prospect "so you deploy on Tuesdays only, because last March a
Friday release broke checkout for an hour and nobody could find the commit", and they say "exactly",
you are ready to talk about solutions.

::: tip 🌉 Engineering bridge
This is "reproduce the bug before you fix it". A fix for a bug you have not reproduced is a guess.
A product for a problem you have not observed is the same guess, just more expensive.
:::

## Jobs-to-be-done

**Jobs-to-be-done (JTBD)** is a way of thinking popularised by Clayton Christensen and others: people
do not buy products, they "hire" them to make progress in a specific situation. When the product
stops doing the job, they "fire" it.

Every job has three dimensions:

| Dimension | Question | Keelson example (frontend eng manager) |
| --- | --- | --- |
| **Functional** | What practical task must get done? | Release new features without breaking production |
| **Emotional** | How do they want to feel (or avoid feeling)? | Not dread Friday afternoons; sleep through on-call |
| **Social** | How do they want to be seen? | Look like a manager whose team ships reliably, in front of the VP |

Engineers tend to see only the functional job. But the emotional and social jobs often decide the
purchase: a manager who was embarrassed in last month's incident review is far more motivated than
the incident cost alone suggests.

A useful format for writing a job, sometimes called a **job story**:

```text
When [situation],
I want to [motivation],
so I can [expected outcome].
```

*"When a release breaks checkout on a busy afternoon, I want to turn off the broken feature
immediately, so I can stop the damage before customers notice and investigate calmly."*

Notice what is missing: Keelson. A job statement never mentions your product. If it does, you have
slipped back into the solution space.

## Why people switch: the four forces

Even when a job is badly served, people often do not switch. The **four forces** model (associated
with Bob Moesta and the JTBD "switch interview" practice) explains why. Two forces push toward
change and two hold people back:

| Force | Direction | Question to ask | Keelson example |
| --- | --- | --- | --- |
| **Push** of the current situation | Toward change | What is going wrong today? | Two incidents last quarter; release freezes frustrate the team |
| **Pull** of the new solution | Toward change | What would be better? | Instant rollback; product managers launching features themselves |
| **Anxiety** of the new | Against change | What could go wrong if they switch? | A third-party SDK in the app; vendor outage; security review |
| **Habit** of the present | Against change | What is comfortable about today? | Homegrown flags in environment variables "work well enough" |

A switch happens only when **push + pull > anxiety + habit**. This explains a lot of confusing
behaviour. A team with serious pain might still not buy because the security review feels like a
three-month ordeal (anxiety), or because their homegrown flag system is "good enough" (habit).

The practical lesson: **your BD work is not only to increase pull** (features, demos). It is often
more effective to reduce anxiety (open-source SDKs they can read, an SDK that fails safe if Keelson
is down, a ready security package) or to lower the cost of leaving the habit (an importer for their
existing environment-variable flags).

::: tip 🌉 Engineering bridge
The four forces are a free-body diagram. Adding more thrust (features) is one way to move the
object; reducing friction (anxiety, migration cost) is often cheaper. A migration script can close
more deals than a new feature.
:::

## From hunch to hypothesis

A hunch is "teams fear Friday deploys". A **hypothesis** is a statement precise enough that evidence
could prove it wrong. A good discovery hypothesis names four things:

1. **Who**: a specific segment (not "developers").
2. **Problem**: what goes wrong, in observable terms.
3. **Frequency or severity**: how often or how costly.
4. **Current workaround**: what they do today (if nothing, the problem may not hurt enough).

Then add a **pass/fail threshold** *before* you collect evidence, so you cannot move the goalposts
afterwards.

Template:

```text
We believe that [segment]
experience [problem] when [situation],
at least [frequency / severity],
and currently cope by [workaround].
We will consider this supported if at least [N of M] interviewees
describe a specific recent instance.
```

### Keelson's three hypotheses

| # | Hypothesis | Pass threshold (out of 10 interviews) |
| --- | --- | --- |
| H1 Problem | Frontend teams of 20+ engineers at B2C companies had at least one release-related, customer-facing incident in the last 3 months that took more than 30 minutes to roll back. | At least 6 describe a specific incident with rough timing |
| H2 Workaround | These teams cope with deploy freezes or release trains that cost at least 1 hour per engineer per week. | At least 5 describe a freeze policy and can estimate its cost |
| H3 Commitment | Engineering managers in this segment will take a concrete next step toward a hosted flag tool within a quarter. | At least 3 agree to a specific next step (intro to platform lead, trial slot) |

### Test the riskiest assumption first

Not all hypotheses are equally risky. Ask: *"If this one is wrong, does the whole idea die?"* and
*"How confident are we today?"* Test the assumption that is both **critical and uncertain** first.

For Keelson, H1 is fairly likely (incidents are common). The bigger unknown is whether **anxiety
and habit** are too strong: maybe every team already has homegrown flags they are happy with. So the
interviews should dig hard into current workarounds and what happened the last time someone tried
to replace them.

## ▶ Walkthrough

<SequencePlayer
  title="From a hunch to testable hypotheses"
  :actors="[
    { id: 'sig', label: 'Signals', icon: '📡' },
    { id: 'you', label: 'You (eng)', icon: '🧑‍💻' },
    { id: 'pm', label: 'PM', icon: '🗂️' },
    { id: 'board', label: 'Hypothesis doc', icon: '📝' },
  ]"
  :steps="[
    { from: 'sig', to: 'you', label: 'tickets: we never deploy Fridays', kind: 'event', say: 'Several support tickets and a forum thread mention the same thing: teams that refuse to deploy on Fridays because rollbacks are slow.' },
    { from: 'you', to: 'pm', label: 'idea: build a release dashboard', say: 'Your first instinct is a solution: a release dashboard. The product manager asks what problem it solves, for whom.' },
    { from: 'pm', to: 'you', label: 'what is the job, not the feature?', kind: 'res', say: 'You step back into the problem space. The feature is not the point. What are these teams trying to get done?' },
    { from: 'you', to: 'board', label: 'job: stop damage fast, calmly', say: 'You write a job story. When a release breaks checkout, I want to turn off the broken part immediately, so I can stop the damage and investigate calmly. No product named.' },
    { from: 'you', to: 'board', label: 'forces: push, pull, anxiety, habit', say: 'You map the four forces. The push is incidents and freezes. The pull is instant rollback. The anxiety is a vendor SDK in the app. The habit is homegrown flags.' },
    { from: 'you', to: 'board', label: 'H1 problem, H2 workaround, H3 commit', say: 'You turn the hunch into three hypotheses: a recent incident, a costly workaround, and willingness to take a concrete next step.' },
    { from: 'pm', to: 'board', label: 'set thresholds before interviews', say: 'The product manager insists on pass thresholds now, for example six of ten interviewees describing a specific incident, so nobody moves the goalposts later.' },
    { from: 'you', to: 'board', label: 'riskiest: habit of homegrown flags', kind: 'self', say: 'You rank the risks. Incidents are likely real. The unknown that could kill the idea is whether teams are happy with their homegrown flags.' },
    { from: 'you', to: 'pm', label: 'plan: 10 interviews, dig workarounds', say: 'The plan: ten interviews with frontend leads at B2C companies, focused on the last incident and on how flags are handled today.' },
  ]"
/>

## Common pitfalls

::: warning Writing hypotheses about your solution
"Teams want a release dashboard" can only be confirmed by asking people if they like your idea,
which they will politely say they do. Write hypotheses about the problem and current behaviour.
:::

::: warning No threshold, no test
Without a pass/fail number decided upfront, every result looks like support. Two out of ten
interviewees mentioning a pain is not "validation"; decide what is before you start.
:::

::: warning Ignoring emotional and social jobs
The incident cost may be modest, but the manager who was blamed in front of the VP will fight for a
fix. Ask how the last incident *felt* and who noticed, not only what it cost.
:::

::: warning Only adding pull
If deals stall despite real pain, look at anxiety and habit before building more features. Reducing
fear and migration cost is often cheaper and more effective.
:::

## Quiz

<Quiz :questions="[
  { q: 'Which of these is a job statement rather than a solution statement?', options: ['Teams need a release dashboard with rollback buttons', 'When a release breaks checkout, I want to turn off the broken part immediately, so I can stop the damage and investigate calmly', 'Keelson provides instant kill switches', 'Developers want feature flags'], answer: 1, explain: 'A job describes the situation, motivation and outcome without naming any product or feature.' },
  { q: 'A team has painful rollback incidents and likes your demo, but will not switch from their homegrown flag system. Which forces are probably winning?', options: ['Push and pull', 'Anxiety and habit', 'Only pull', 'Only push'], answer: 1, explain: 'Pain (push) and attraction (pull) exist, but fear of the new and comfort with the current solution hold them back. Reduce anxiety and migration cost.' },
  { q: 'Which hypothesis is best formed for discovery?', options: ['Developers will love our product', 'Teams of 20 or more frontend engineers at B2C companies had a release incident in the last 3 months that took over 30 minutes to roll back; supported if 6 of 10 describe a specific one', 'Feature flags are a growing market', 'People want faster releases'], answer: 1, explain: 'It names a segment, an observable problem, a severity, and a pass threshold set before collecting evidence.' },
  { q: 'You have three hypotheses. Which should you test first?', options: ['The easiest one to confirm', 'The one that is both critical to the idea and most uncertain', 'The one the CEO likes most', 'All at once without priorities'], answer: 1, explain: 'Test the riskiest assumption first: if it fails, the rest does not matter, and you save the most time.' },
]" />

## Key takeaways

- Stay in the **problem space** until you can describe the problem better than the customer can.
- **Jobs-to-be-done** have functional, emotional and social dimensions; job statements never name
  your product.
- People switch only when **push + pull outweigh anxiety + habit**; reducing anxiety and migration
  cost is often the cheapest lever.
- A real **hypothesis** names a segment, a problem, a severity and a current workaround, with a
  **pass threshold set in advance**.
- Test the **riskiest assumption** first.
