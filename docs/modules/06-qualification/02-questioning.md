# Questioning: from symptoms to business impact

> After this lesson you can ask questions that move a conversation from technical symptoms to
> business impact, put a defensible number on the pain, and use follow-up questions to get the real
> story instead of the polite one.

## Why it matters

In a first meeting the prospect says: *"Our deploys are kind of slow."* An engineer hears a
technical problem and wants to solve it. A seller hears a buying signal and wants to pitch. Both
reactions skip the most important step: **finding out whether it matters**.

"Deploys are slow" might be a mild annoyance that nobody will spend a dollar on. Or it might be the
reason a revenue-critical launch slipped by a quarter, which the VP of Engineering is being asked
about every week. The words are identical. The deals are completely different. The only way to
tell them apart is to ask good questions.

Questioning is also how the prospect discovers the size of their own problem. People rarely buy
because a vendor told them they have a problem; they buy because they said it out loud and heard
how big it was.

## The SPIN model

The most influential research on sales questioning is Neil Rackham's study of thousands of sales
calls, published as *SPIN Selling* (1988). He found that successful sellers in large deals asked
four types of questions, roughly in this order:

| Type | Purpose | Example (Keelson) | Watch out |
| --- | --- | --- | --- |
| **Situation** | Understand facts and context | "How do releases work today, from merge to production?" | Necessary but boring for them; ask few, do your homework first |
| **Problem** | Surface difficulties and dissatisfaction | "Where does that process hurt? What goes wrong?" | Stay curious, do not lead the witness |
| **Implication** | Explore consequences of the problem | "When a rollback takes 40 minutes, what happens to checkout? Who notices?" | The most powerful type, and the one people skip |
| **Need-payoff** | Let them state the value of solving it | "If rollback took seconds, what would that change for the Q2 daily-release goal?" | They describe the benefit in their own words |

The key insight is **implication questions**. Problems are cheap: every team has dozens. Implications
connect a problem to things people care about: revenue, risk, deadlines, careers. And
need-payoff questions let the prospect sell the solution to themselves, in their own words, which
are the words their boss will hear.

::: tip 🌉 Engineering bridge
SPIN is root-cause analysis in reverse. In a post-mortem you start from the impact ("checkout was
down for 35 minutes") and work back to the cause ("rollback requires a redeploy"). In discovery you
start from the cause the prospect mentions and work **forward** to the impact. Same causal chain,
opposite direction.
:::

## From technical symptom to business impact

Engineers describe problems as symptoms. Budget holders decide on impact. Your job is to build the
chain between them, one link at a time:

```text
Symptom          →  Technical consequence   →  Business consequence      →  Measurable impact
"deploys are       rollback = full redeploy    checkout degraded during    lost orders, delayed
 slow"             (~40 min)                   incidents; big features     launch, engineer time
                                               held back until after peak
```

Each arrow is a question:

- "What does that mean in practice?" (symptom → technical consequence)
- "And when that happens, what is the effect on the business / customers / team?" (→ business)
- "Do you have a sense of what that costs, roughly?" (→ measurable)

### The three currencies of impact

Most pain in developer tooling turns into one of three currencies:

| Currency | Examples | How to quantify |
| --- | --- | --- |
| **Revenue** | Lost orders during incidents, delayed features, churn from poor reliability | Revenue per hour × hours affected; expected feature value × delay |
| **Cost** | Engineer time on manual releases, hotfixes, firefighting, tool sprawl | Hours × loaded cost per hour (rule of thumb: $80 to $120 per hour for engineers in many US companies) |
| **Risk** | Compliance findings, security exposure, missed contractual SLAs | Penalty or audit exposure, probability × cost |

## Quantifying pain: a worked example

Here is how a conversation with Contoso Retail turned "deploys are slow" into a number. Every input
came from the prospect, not from you.

| Component | Prospect's inputs | Calculation | Annual impact |
| --- | --- | --- | --- |
| Checkout incidents | About 6 deploy-related checkout incidents a year; finance estimated the November one cost about $15k in lost orders | 6 × $15k | **$90k** |
| Release overhead | 2 engineers spend a day on each fortnightly release; about 30 extra engineer-days on rollbacks and hotfixes; loaded cost about $800 per day | (26 × 2 + 30) × $800 | **about $65k** |
| Delayed launch | One-click checkout, projected by their product team at about $1M a year, slipped one quarter because nobody wants big changes without fast rollback | $1M × 0.25 | **$250k** |
| **Total** | | | **about $405k** |

Now "deploys are slow" is "**roughly $400k a year at risk**", in the prospect's own numbers. Compare
that to a Keelson Enterprise deal of perhaps $40k to $60k a year. The business case almost writes
itself (Module 8 turns this into a proposal).

Rules for quantifying honestly:

- **Use their numbers.** Ask "roughly, what would you guess?" If they will not estimate, that is
  information too.
- **Be conservative.** Round down. A credible $400k beats an inflated $2M that nobody believes.
- **Show the formula.** Engineers and finance people trust numbers they can recompute.
- **Do not invent impact.** If the pain is small, it is small. That is a qualification finding
  (Lesson 3), not a problem to fix with creative maths.

## Follow-up questions: where the truth lives

The first answer to any question is usually the polite, rehearsed version. The real story comes
from follow-ups. A short list you can use all day:

- "Tell me more about that."
- "What happened next?"
- "Can you give me an example? When was the last time?"
- "How did you handle it?"
- "Who else was affected?"
- "What have you tried? Why did it not work?"
- "Why now? What changed?"
- "What happens if you do nothing?"

"What happens if you do nothing?" is the most important qualification question in this list. If
the honest answer is "not much", there is no deal, however interested they sound.

### Labelling and mirroring (briefly)

Two techniques popularised by former FBI negotiator Chris Voss in *Never Split the Difference*:

- **Mirroring**: repeat the last few important words as a question. Prospect: "...and then the
  rollback took forever." You: "Took forever?" They almost always elaborate.
- **Labelling**: name the emotion or situation you observe. "It sounds like the peak-season freeze
  puts a lot of pressure on the team." People tend to confirm and expand, or correct you.

Use both sparingly. Two or three times in a call feels natural; every other sentence feels like a
technique, and engineers notice. Never use them to manipulate; use them to understand.

## Question bank for dev-tool sales

Adapt these to your product. Group them by SPIN type and pick five to eight per call.

**Situation** (keep few, research first)

- Walk me through how a change gets from a merged PR to production.
- How many teams and engineers ship to this app? How often do you release?
- What do you use today for flags / config / experiments? Built or bought?

**Problem**

- Where does that process slow you down or break?
- What was the last release that went wrong? What happened?
- What do engineers complain about most in the release process?

**Implication**

- When a rollback takes 40 minutes, what happens to customers during that time?
- How does that affect the plan to move to daily releases?
- What has the slower cadence cost you in features that shipped late?
- Who outside engineering notices when this goes wrong? What do they say?

**Need-payoff**

- If you could turn off a bad change in seconds, what would that change for the team?
- What would it mean for the Q2 goal if releases were decoupled from deploys?
- How would you explain the value of fixing this to your VP?

**Process and people** (bridges to Lesson 3)

- Who else would be involved in deciding on a tool like this?
- How have you bought developer tools before? What did that process look like?
- Is there a budget for this already, or would it need a business case?

## ▶ Walkthrough

<SequencePlayer
  title="From deploys are slow to 400k dollars at risk"
  :actors="[
    { id: 'you', label: 'You', icon: '🧑‍💻' },
    { id: 'priya', label: 'Priya (EM)', icon: '🙋' },
  ]"
  :steps="[
    { from: 'priya', to: 'you', label: 'our deploys are kind of slow', kind: 'res', say: 'Priya says their deploys are kind of slow. It is a symptom. You do not know yet whether it matters, so you resist the urge to pitch.' },
    { from: 'you', to: 'priya', label: 'P: what does slow mean in practice?', say: 'A problem question. What does slow mean in practice? She explains that rolling back a bad change means a full redeploy of about forty minutes.' },
    { from: 'you', to: 'priya', label: 'when was the last time?', say: 'A follow up asks for a concrete example. In November a deploy broke a payment step, and checkout was degraded for about thirty five minutes.' },
    { from: 'you', to: 'priya', label: 'I: what did that cost?', say: 'An implication question. Did anyone estimate the cost? Finance did: about fifteen thousand dollars in lost orders. It happens around six times a year.' },
    { from: 'you', to: 'you', label: 'note: 6 x 15k = 90k', kind: 'self', say: 'You write it down with the formula. Six incidents at fifteen thousand is about ninety thousand dollars a year, in her numbers.' },
    { from: 'you', to: 'priya', label: 'I: what else does it slow down?', say: 'Another implication question about the roadmap. She admits one click checkout slipped a quarter, because nobody wanted to ship big changes without fast rollback.' },
    { from: 'priya', to: 'you', label: 'product says about 1M a year', kind: 'res', say: 'Product projected one click checkout at about one million dollars a year. A quarter of delay is roughly two hundred fifty thousand dollars.' },
    { from: 'you', to: 'priya', label: 'how much engineer time per release?', say: 'You ask about effort. Two engineers lose a day every release, plus about thirty days a year of rollbacks and hotfixes. That is roughly sixty five thousand dollars.' },
    { from: 'you', to: 'priya', label: 'summary: about 400k, did I get it right?', say: 'You add it up and say it back conservatively: roughly four hundred thousand dollars a year at risk. You ask if that sounds right. She says it is probably low.' },
    { from: 'you', to: 'priya', label: 'N: if rollback took seconds?', say: 'A need payoff question. If rollback took seconds, what would change? She says they could ship one click checkout before peak, and Dana would finally get daily releases.' },
    { label: 'symptom is now a business case', over: ['you', 'priya'], kind: 'event', say: 'A vague symptom has become a quantified business problem, in her own words and numbers. That is what she will repeat to her VP.' },
  ]"
/>

## Common pitfalls

::: warning Interrogation mode
Firing twenty questions from a list feels like a security questionnaire. Ask fewer, better
questions, follow the thread, and share small relevant observations so it feels like a conversation.
:::

::: warning Leading questions
"Wouldn't it be great if rollbacks took seconds?" gets a polite yes and no information. Ask open
questions and let them reach the conclusion.
:::

::: warning Inventing the numbers
If you calculate the impact with your assumptions, the prospect will not defend it internally. Use
their inputs, show the formula, round down.
:::

::: warning Stopping at the technical layer
Engineers love going deep on how the build works. That is useful context, but a deal is decided on
business consequences. Always ask the next "and what does that mean for...?" question.
:::

## Quiz

<Quiz :questions="[
  { q: 'A prospect says: Our flag config is a mess. Which question is an implication question?', options: ['What tool do you use for flags?', 'How many flags do you have?', 'When the config is wrong, what happens to customers and who has to fix it?', 'Would you like to see our dashboard?'], answer: 2, explain: 'Implication questions explore consequences of a problem, connecting it to customers, revenue, time or risk. The first two are situation questions.' },
  { q: 'You estimated their pain at 2 million dollars using industry averages. The prospect looks unconvinced. What should you have done?', options: ['Used even bigger numbers', 'Built the estimate from their own inputs, with a visible formula, and rounded down', 'Avoided numbers entirely', 'Asked their CFO directly on the first call'], answer: 1, explain: 'People defend numbers they provided and can recompute. Conservative estimates from their inputs are far more credible than big generic ones.' },
  { q: 'The prospect answers What happens if you do nothing? with: Honestly, not much, we live with it. What does that tell you?', options: ['They are negotiating, push harder', 'There may be no compelling reason to act now; probe once more, then consider disqualifying or parking the deal', 'They need a bigger discount', 'Move straight to a demo'], answer: 1, explain: 'If inaction has no real cost, there is no urgency and probably no deal. Check whether there is a hidden impact, and if not, be honest about timing.' },
  { q: 'Mid-call the prospect says: and then the deploy just hung for ages. What is a good mirroring response?', options: ['Our product never hangs.', 'Hung for ages?', 'That is a common problem.', 'Let me show you a demo.'], answer: 1, explain: 'Repeating the key words as a question invites them to elaborate without leading them. Use it sparingly so it does not feel like a technique.' },
]" />

## Key takeaways

- **SPIN** (Rackham): situation, problem, implication, need-payoff. Implication questions are the
  most powerful and the most often skipped.
- Build the chain from **symptom → technical consequence → business consequence → measurable
  impact**, one question per link.
- Quantify in **revenue, cost or risk**, using the prospect's own inputs, a visible formula and
  conservative rounding.
- The truth lives in **follow-ups**: "tell me more", "what happened next", "what if you do nothing?"
- Use **mirroring and labelling** sparingly and honestly, and keep a **question bank** grouped by
  type for your product.
