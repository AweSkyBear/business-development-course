# Handling objections

> After this lesson you can treat an objection as a bug report to debug rather than an attack to
> repel, respond to the six most common ones with specific scripts, and recognise when an objection
> means the deal should end.

## Why it matters

You are on a call with Contoso Retail. The proposal is on the table. Their principal engineer leans
back and says: *"Honestly, feature flags are a config file and an if-statement. We could build this
ourselves in a sprint."* The account executive looks at you. You feel the urge to list every Keelson
feature, or to argue. Both make things worse.

Objections feel like conflict, and engineers often respond in one of two unhelpful ways: arguing
the facts (we are good at being right) or caving (we are uncomfortable with tension). Neither works.
An objection is **information**. It tells you what the buyer is worried about, what they believe,
and often what they need to tell someone else. The job is to understand it before answering it.

## Objections are bug reports

The best mental model for an engineer: **an objection is a bug report from a user.** The reported
symptom ("too expensive") is rarely the root cause. You would never close a bug report by arguing
with the reporter, and you would never fix it without reproducing it first.

| Debugging | Objection handling |
| --- | --- |
| Read the report carefully | Listen fully; do not interrupt |
| Confirm you understand the symptom | Acknowledge it and restate it |
| Reproduce, ask for logs, find the root cause | Explore with questions: what is behind it? |
| Fix the root cause, not the symptom | Respond to the real concern |
| Verify the fix with the reporter | Check: "does that address it?" |
| Sometimes: "works as intended, will not fix" | Sometimes: it is a real disqualifier |

::: tip 🌉 Engineering bridge
"Too expensive" is like a user reporting "the app is slow". It could be the network, a giant bundle,
an N+1 query, or that they are on a 2015 laptop. You ask questions and look at traces before
touching code. Treat "too expensive" the same way: too expensive compared to what, for which part,
for whose budget?
:::

## LAER: Listen, Acknowledge, Explore, Respond

LAER is a simple four-step framework and it maps directly to the debugging loop.

1. **Listen.** Let them finish. Take notes. Silence for two seconds after they stop often brings out
   the real issue.
2. **Acknowledge.** Show you heard it, without agreeing or disagreeing. *"That is a fair question,
   and teams with strong platform engineers ask it a lot."* Acknowledging is not conceding.
3. **Explore.** Ask questions to find the root cause. *"When you say build it in a sprint, what
   would that version include? Who would maintain it after?"* This is where most of the value is.
4. **Respond.** Address the concern you uncovered, briefly, with evidence. Then check: *"Does that
   answer the concern, or is there something else behind it?"*

Most people skip straight from Listen to Respond. Exploring first means you answer the right
question, and often the buyer talks themselves through it.

### A note on Feel-Felt-Found

You will hear about **Feel-Felt-Found**: *"I understand how you feel. Others felt the same way. What
they found was..."* It is a classic sales script, and it has a kernel of truth: social proof helps,
and acknowledging feelings helps.

The critique: it is so well known that many buyers, especially engineers, recognise it instantly
and hear it as a manipulation script. It also skips the Explore step entirely, so you respond to a
concern you have assumed rather than diagnosed. If you use the idea, use it in your own words and
only *after* exploring: *"Northwind had the same build-vs-buy debate. What changed their mind was
the maintenance estimate, not the build estimate."*

## Common objections and responses

Each response below follows LAER. The explore questions matter more than the scripts.

### "It is too expensive."

- **Explore:** *"Too expensive compared to what: the budget you have, another tool, or the value you
  expect?"* *"Which part of the proposal feels out of line?"*
- **Respond:** if it is **value**, go back to the business case (lesson 1). If it is **budget**,
  discuss scope, phasing or timing. If it is **a competitor's price**, compare total cost and what is
  included. Do not drop the price in response to the word "expensive"; that teaches the buyer that
  your price was not real (lesson 3).

### "Now is not a good time."

- **Explore:** *"What is happening that makes now difficult?"* *"What would need to be true for this
  to be the right time?"*
- **Respond:** if there is a real event (a reorg, a freeze), agree on a specific date to revisit and
  what to prepare by then. If the pain has a deadline (the Q3 launch), connect the timing to it:
  *"You mentioned the booking launch in 10 weeks. Implementation is about 3 weeks. What happens if
  the launch has the same rollback risk as March?"*

### "We can build it ourselves."

- **Explore:** *"What would your first version include?"* *"Who maintains it after the first
  sprint: on-call, SDK updates, audit logs for compliance?"* *"What else would that team not build
  during that time?"*
- **Respond:** respect the capability, reframe to **total cost of ownership** and **opportunity
  cost**. A flag check is easy; percentage rollouts, local evaluation across five SDKs, an audit log,
  SSO and a UI for non-engineers are a product. Offer to estimate it together. Sometimes they are
  right, and saying so builds trust.

### "We are looking at [competitor]."

- **Explore:** *"What do you like about them?"* *"What would make you choose one over the
  other?"*
- **Respond:** never disparage the competitor. Focus on the **criteria that matter to them** and
  where you are genuinely different, with evidence (POC results, references). If the competitor is a
  better fit for their criteria, say so.

### "Security will never approve this."

- **Explore:** *"What specifically are they likely to worry about: data leaving the network,
  SSO, certifications?"* *"Can we talk to them early?"*
- **Respond:** offer the trust center, SOC 2 report and an early call with their security team
  (Module 7, lesson 4). Answer accurately, including the gaps.

### "There is no budget."

- **Explore:** *"Is there no budget this year, or is it not in the current plan?"* *"How have you
  funded tools like this before?"* *"Who owns the budget for incidents or platform tooling?"*
- **Respond:** sometimes the money exists in a different line (the cost of the in-house tool, an
  incident budget). Sometimes it truly does not, and the right move is to plan for the next budget
  cycle together.

## When an objection is a real disqualifier

Not every objection should be overcome. Some are **correct**. Walk away, or pause, when:

- A **hard requirement** cannot be met (on-premise, air-gapped, a certification you do not have).
- The **value is genuinely lower than the cost** for this customer, even with conservative numbers
  in their favour.
- There is **no budget and no path** to one in a reasonable time.
- The objection reveals **no real pain**: they were curious, not committed.

What to say: *"Based on what you have told me, I do not think we are the right fit right now, and I
would rather tell you that than waste your team's time. If the on-premise requirement changes, I
would love to pick this up again."* Disqualifying honestly is a skill (Module 6), not a failure.

## ▶ Walkthrough

<SequencePlayer
  title="We can build it ourselves: debugging the objection"
  :actors="[
    { id: 'you', label: 'You (SE)', icon: '🧑‍💻' },
    { id: 'eng', label: 'Principal eng', icon: '🛠️' },
    { id: 'mgr', label: 'Eng manager', icon: '📋' },
  ]"
  :steps="[
    { from: 'eng', to: 'you', label: 'flags are just an if-statement', kind: 'error', say: 'The principal engineer says feature flags are a config file and an if statement, and the team could build it in a sprint.' },
    { from: 'you', to: 'you', label: 'listen, do not argue', kind: 'self', say: 'You resist the urge to list features. You let them finish and write down exactly what they said.' },
    { from: 'you', to: 'eng', label: 'acknowledge: fair, you could', say: 'You acknowledge it honestly. Their team is strong and could build a basic flag system. Many teams start exactly that way.' },
    { from: 'you', to: 'eng', label: 'explore: what is in version one?', say: 'You ask what the first version would include, and who would maintain it after the sprint.' },
    { from: 'eng', to: 'you', label: 'JSON config, reload on deploy', kind: 'res', say: 'Version one is a JSON file that reloads on deploy. No percentage rollouts, no audit log, no UI for product managers.' },
    { from: 'you', to: 'mgr', label: 'explore: who needs audit logs?', say: 'You turn to the manager and ask whether compliance still needs to know who changed which flag and when, as they mentioned in discovery.' },
    { from: 'mgr', to: 'you', label: 'yes, and SSO, and the mobile app', kind: 'res', say: 'The manager adds that compliance needs audit logs and SSO, and the mobile team wants flags too. The scope just tripled.' },
    { from: 'you', to: 'eng', label: 'respond: estimate TCO together', say: 'You offer to estimate the full version together, including on-call and maintenance, and compare it with the license cost. You do not claim they cannot do it.' },
    { from: 'eng', to: 'mgr', label: 'maybe 2 engineers for a quarter', kind: 'event', say: 'Working through it, the principal engineer estimates two engineers for a quarter, plus ongoing maintenance. That is several times the annual license.' },
    { from: 'mgr', to: 'you', label: 'send the TCO comparison', kind: 'res', say: 'The manager asks for the comparison in writing for the business case. The objection became an input to the decision instead of a fight.' },
  ]"
/>

## Common pitfalls

::: warning Responding before exploring
Answering the stated objection without asking what is behind it means you fix the wrong bug. Ask at
least one question before you respond.
:::

::: warning Discounting at the word "expensive"
An instant discount tells the buyer your price was padded and invites a second round. Explore first;
trade, do not concede (lesson 3).
:::

::: warning Winning the argument, losing the deal
Proving the principal engineer wrong in front of their manager makes an enemy of a key evaluator.
Let the facts emerge through questions.
:::

::: warning Overcoming objections that are correct
If a hard requirement cannot be met, pushing through creates a churned customer and a bad reference.
Disqualify honestly.
:::

## Quiz

<Quiz :questions="[
  { q: 'A buyer says your price is too expensive. What is the best first response?', options: ['Offer 15% off immediately', 'Ask what they are comparing it to and which part feels out of line', 'Explain your pricing model in detail', 'Say the price is non-negotiable'], answer: 1, explain: 'Explore before responding. Too expensive could mean low perceived value, a budget limit or a competitor quote, and each needs a different response.' },
  { q: 'Which step of LAER do people most often skip?', options: ['Listen', 'Acknowledge', 'Explore', 'Respond'], answer: 2, explain: 'People jump from hearing the objection to answering it. Exploring finds the root cause, like reproducing a bug before fixing it.' },
  { q: 'What is the main critique of Feel-Felt-Found for technical buyers?', options: ['It is too long', 'It is widely recognised as a script, and it skips exploring the real concern', 'It uses data', 'It is illegal'], answer: 1, explain: 'Engineers often recognise the script and distrust it, and it assumes the concern rather than diagnosing it.' },
  { q: 'A prospect requires air-gapped on-premise deployment. Your product is SaaS only, with no plans to change. What do you do?', options: ['Say it is on the roadmap', 'Keep handling the objection until they drop the requirement', 'Tell them honestly it is not a fit now, and ask to reconnect if the requirement changes', 'Offer a large discount'], answer: 2, explain: 'A hard requirement you cannot meet is a real disqualifier. Honest disqualification protects both sides and the relationship.' },
]" />

## Key takeaways

- An objection is a **bug report**: the symptom is rarely the root cause.
- Use **LAER**: Listen, Acknowledge, Explore, Respond, and do not skip Explore.
- **Feel-Felt-Found** contains useful ideas but reads as a script to technical buyers; use the ideas
  in your own words, after exploring.
- Prepare explore questions and responses for **price, timing, build-it-ourselves, competitor,
  security and no budget**.
- Never discount just because someone said "expensive".
- Some objections are **correct**: disqualify honestly when a hard requirement or the value is not
  there.
