# Executive communication & storytelling

> After this lesson you can write a one-page update that leads with the answer, translate technical
> work into business impact and money, and run a 10-minute briefing with an executive without
> losing the room.

## Why it matters

Your VP of Engineering forwards you a thread: *"The CFO is asking why we are renewing Keelson at a
higher price. Can you give her the short version by Thursday?"* Or a customer's CTO joins the last
ten minutes of a call and says *"So, where are we?"* Or you need budget for a migration and your
director says *"Write it up so I can take it to the exec meeting."*

In each case you have the same problem. You know a lot. The other person has very little time, a
different vocabulary, and is deciding something. Engineers tend to answer the way they debug: start
with context, walk through the investigation, arrive at the conclusion at the end. Executives read
the way they triage: they want the conclusion first, then just enough support to trust it.

This lesson is about closing that gap. It is the skill you will use in every account review,
renewal, partnership pitch and capstone presentation in the rest of the course.

## How executives read

An executive is not a slower reader of technical detail. They are a fast reader of **decisions**.
Assume three things about every executive you write for:

| Assumption | What it means for you |
| --- | --- |
| They will read the first two lines and maybe nothing else | The answer and the ask must be in those two lines. |
| They are context-switching from something unrelated | Do not rely on shared context. Name the account, the project, the decision. |
| They think in money, risk and time | Every technical fact needs a translation into one of those three. |

None of this means "dumb it down". Executives are usually sharp and will ask hard questions. It means
**order it differently** and **translate it**.

## Answer first: the Pyramid Principle and BLUF

Barbara Minto's *The Pyramid Principle* (a classic from her time at McKinsey; see
[further resources](/reference/resources)) gives the structure most consulting and executive writing
uses:

1. **Start with the answer** (the governing thought).
2. **Support it with 3 or so key arguments**, grouped logically, with no overlap.
3. **Support each argument with data** underneath.

The military version is **BLUF: Bottom Line Up Front**. The first sentence of any message is the
conclusion or the request. Everything after it is optional reading.

Compare two versions of the same update:

> **Bottom-up (engineer default):** "Over the last month we instrumented the release pipeline and
> found that 38% of rollbacks took more than 20 minutes because the redeploy had to go through the
> full CI run. We trialled Keelson flags on the checkout team and saw…"

> **Answer first:** "Recommendation: renew Keelson and extend it to the mobile team, for $48,000 a
> year. It cut checkout rollback time from 25 minutes to under one, which avoided an estimated
> $120k of lost orders last quarter. Decision needed by May 30 to keep the current price."

Same facts. The second version can be acted on after 40 words.

::: tip 🌉 Engineering bridge
Answer-first is the **API response design** of writing. You return the status and the payload
first, and put the debug trace behind a flag. Nobody wants to parse a stack trace to find out
whether the request succeeded. The Pyramid is also just a **tree**: the root is the answer, each
child is an argument, the leaves are data. Write it top-down, the way you would do a breadth-first
traversal, not depth-first.
:::

## Translating tech into business impact

The core skill is a three-column translation. Before any executive conversation, write this table
for yourself:

| Technical fact | Business consequence | Number (with assumption) |
| --- | --- | --- |
| Rollback takes 25 min via full CI | Checkout broken for 25 min per bad release | 4 bad releases/quarter × 25 min × $1,200/min of orders = $120k/quarter at risk |
| p95 page load went from 3.1s to 1.8s | Fewer abandoned sessions on mobile | Conversion +0.4 pts on $8M/quarter mobile revenue ≈ $32k/quarter (A/B test result) |
| Migrated off self-hosted flag service | Two engineers no longer on maintenance | ~0.5 FTE × $180k loaded cost = $90k/year freed for roadmap |
| SSO and audit logs on Enterprise plan | Passes the SOC 2 control review | Unblocks the $400k Fabrikam deal stuck in security review |

Three rules for the number column:

- **Always show the assumption.** "$120k at risk, assuming $1,200 of orders per minute" is credible.
  "$120k" alone invites the question you cannot answer.
- **Use ranges when uncertain.** "Between $60k and $120k" is more honest than "$90k".
- **Pick the metric the listener owns.** A CFO owns cost and cash; a CRO owns revenue; a CTO owns
  delivery speed and risk; a CISO owns risk and compliance. Same fact, different translation.

## The one-page update

When you need to report on a project, account or deal, use this template. It fits on one slide or
one page:

```text
TITLE: Keelson rollout at Northwind Health — Q2 status

BOTTOM LINE: On track. 3 of 4 teams live; mobile slips 2 weeks. Need 1 decision (below).

WHAT CHANGED SINCE LAST UPDATE
- Checkout and patient portal teams fully on flags (120 engineers)
- Rollback time: 25 min -> under 1 min (median over 41 rollbacks)

IMPACT
- 0 customer-facing incidents from bad releases this quarter (3 last quarter)
- Est. $90k-$140k avoided incident cost (assumptions in appendix)

RISKS
- Mobile team blocked on SDK update for React Native 0.76 (owner: Keelson, ETA Jun 14)

DECISION NEEDED
- Approve Enterprise upgrade for audit logs ($9.6k/yr delta) by Jun 1, or compliance
  review for the portal slips to Q4.
```

Notice: the status is one word, the decision is explicit with a date and a consequence, and the
detail (methodology, charts) lives in an appendix that executives may never open.

## Storytelling: situation, complication, resolution

When you have more than a one-pager, for example a five-minute talk or a business case, use the
storytelling structure Minto also describes: **Situation → Complication → Resolution** (SCR).

| Part | Purpose | Example |
| --- | --- | --- |
| **Situation** | Something the audience already agrees with | "We ship the web app 30 times a week across six teams." |
| **Complication** | What changed or what is at risk | "Bad releases now take 25 minutes to undo, and last quarter three of them hit checkout." |
| **Resolution** | Your answer and the ask | "Feature flags on every release, starting with checkout. $48,000 a year, payback in one quarter." |

The situation creates agreement, the complication creates tension, the resolution releases it. This
is why good stories work: the listener feels the problem before hearing the fix. Keep the situation
to one or two sentences. Engineers often spend half their time on it.

## Talking about money confidently

Many engineers get uncomfortable the moment a price or a budget enters the conversation. That
discomfort shows, and executives read it as a lack of conviction. Practical habits:

- **State numbers plainly and stop.** "The Enterprise plan is $48,000 a year." Then silence. Do not
  add "but we can probably do something on that" before anyone asks.
- **Never apologise for a price.** If you do not believe it is worth it, fix your value case first
  (Module 3), not your tone.
- **Tie cost to return in the same sentence.** "$48,000 a year, against roughly $120k of incident
  cost per quarter."
- **Know your three numbers before the meeting:** the cost, the expected return, and the cost of
  doing nothing.
- **Say "I do not know, I will get it to you by Friday"** instead of guessing. A wrong number said
  confidently costs more trust than a gap admitted honestly.

## Presenting to executives

A 30-minute slot with an executive is really a 10-minute slot with 20 minutes of questions. Plan it
that way:

| Minute | What you do |
| --- | --- |
| 0–1 | The answer and the ask, in two sentences. |
| 1–4 | Three supporting points, one sentence each, with one number each. |
| 4–6 | The main risk and how you will handle it. |
| 6–10 | Questions. Expect to be interrupted earlier; that is good. |
| last 30 sec | Restate the decision, owner and date. |

When an executive interrupts you on slide 2 with a question from slide 7, **go to the question**.
They are telling you what they care about. Skip the rest if needed. Close by confirming the decision
in words: "So we go ahead with the Enterprise upgrade, and I send the order form to procurement
today?"

## An email to a CFO

A worked example. The CFO of Northwind Health asked why a tool her teams use costs more this year.

```text
Subject: Keelson renewal: $48,000/yr, recommend approve (decision by May 30)

Hi Dana,

Short version: I recommend we renew Keelson at $48,000/year (up from $28,800)
because we are adding the mobile team and the audit-log feature our SOC 2
review requires. Expected return is 3-5x the cost.

Why the increase
- Seats: 120 -> 160 engineers (mobile team joins). +$9,600
- Enterprise plan for audit logs, required by the Q3 SOC 2 audit. +$9,600

What we get
- Rollbacks in under 1 minute instead of ~25. Three checkout incidents last
  quarter would have cost an estimated $40k-$60k each in lost orders.
- No second tool needed for audit evidence (alternative quote: $22k/yr).

If we do not renew
- We rebuild a flag service in-house (est. 2 engineers for a quarter, ~$90k)
  or accept the incident risk.

Happy to walk through the assumptions in 10 minutes. The current price holds
until May 30.

Sam
```

Subject line carries the decision. First paragraph is the whole answer. Every line after that is
support a CFO can check.

## ▶ Walkthrough

<SequencePlayer
  title="A 10-minute exec briefing on a renewal"
  :actors="[
    { id: 'you', label: 'You (eng)', icon: '🧑‍💻' },
    { id: 'vp', label: 'VP Eng', icon: '🛠️' },
    { id: 'cfo', label: 'CFO', icon: '💼' },
  ]"
  :steps="[
    { from: 'you', to: 'you', label: 'prep: answer, 3 points, 1 ask', kind: 'self', say: 'The night before, you write the answer on one line, three supporting points with one number each, and the exact decision you need. Everything else goes into an appendix.' },
    { from: 'you', to: 'vp', label: 'pre-wire: no surprises', say: 'You send the one-pager to the VP of Engineering a day early and ask what the CFO will push on. The VP says: she will ask why the price went up.' },
    { from: 'you', to: 'cfo', label: 'answer first: renew at 48k', say: 'You open with the recommendation and the ask: renew at forty eight thousand dollars a year, decision needed by May 30. Two sentences, then you stop.' },
    { from: 'cfo', to: 'you', label: 'why is it 67% more?', kind: 'error', say: 'The CFO interrupts before your first supporting point. She wants to know why the cost went up sixty seven percent. You skip straight to that.' },
    { from: 'you', to: 'cfo', label: 'seats +9.6k, audit logs +9.6k', kind: 'res', say: 'You split the increase into its two parts: forty more engineers, and the audit log feature the SOC 2 audit requires. Each part has an owner and a reason.' },
    { from: 'cfo', to: 'you', label: 'what if we do not renew?', kind: 'req', say: 'She asks for the cost of doing nothing. This is the question executives ask most and engineers prepare for least.' },
    { from: 'you', to: 'cfo', label: 'build in-house ~90k, or risk', kind: 'res', say: 'You give the alternative honestly: roughly ninety thousand dollars of engineering time to rebuild, or accepting incidents that cost forty to sixty thousand each.' },
    { from: 'vp', to: 'cfo', label: 'confirms incident cost', kind: 'event', say: 'Because you pre-wired the VP, he backs up the incident numbers with his own experience. A second voice is worth more than a better slide.' },
    { from: 'cfo', to: 'you', label: 'ok, approve. send the form', kind: 'res', say: 'The CFO approves and asks for the order form. The meeting took seven minutes.' },
    { from: 'you', to: 'cfo', label: 'recap: decision, owner, date', say: 'You close by restating the decision, who does what, and by when, then send the same three lines by email within the hour.' },
  ]"
/>

## Common pitfalls

::: warning Burying the answer
If your conclusion is in paragraph four, most executives will never reach it. Write the email, then
move the last paragraph to the top. It is usually the one you need.
:::

::: warning Translating to the wrong metric
"Our p95 latency dropped by 40%" means nothing to a CFO. "We kept $32k of mobile revenue per
quarter that we were losing to slow pages" does. Translate to what the listener owns.
:::

::: warning Precise numbers with no assumptions
"$137,412 of savings" sounds fabricated. "$120k–$150k, assuming four incidents a quarter" sounds
like someone who did the math. Show your working, round the result.
:::

::: warning Forgetting the ask
An update with no decision request is a status report. Executives will read it, nod, and nothing
will happen. If you need something, name it with an owner and a date.
:::

## Quiz

<Quiz :questions="[
  { q: 'You have 2 minutes with your CTO in a hallway and need approval for a $30k observability tool. What do you say first?', options: ['How the current logging setup works and its limitations', 'The recommendation and the ask: approve $30k for the tool, it cuts incident time roughly in half', 'A comparison of five vendors you evaluated', 'That you have a document you would like to send later'], answer: 1, explain: 'Answer first. The recommendation plus the ask is the whole message; supporting detail only follows if the CTO asks for it.' },
  { q: 'Which is the best translation of a technical fact for a CFO?', options: ['We reduced bundle size by 35%', 'We improved Core Web Vitals scores to green', 'Faster pages lifted mobile conversion 0.4 points, about $32k more revenue per quarter in our A/B test', 'Our pages are now much faster than our competitors'], answer: 2, explain: 'It names the business consequence, gives a number, and states where the number comes from. The CFO owns revenue and cost, not bundle size.' },
  { q: 'Ten seconds into your briefing, the VP asks about a risk that is on your last slide. What do you do?', options: ['Ask them to hold the question until the end', 'Jump to the risk now and skip whatever is no longer needed', 'Speed up so you can reach that slide faster', 'Answer vaguely to avoid going off script'], answer: 1, explain: 'An interruption tells you what the executive cares about. Go there immediately; your script exists to serve their decision, not the other way around.' },
  { q: 'A customer CFO asks whether the renewal price is negotiable. You believe the price is fair. What is the strongest response?', options: ['We can probably find some room on that', 'Sorry, I know it is a lot of money', 'State the price plainly, tie it to the return, and ask what would make it an easy decision', 'Tell them you are only an engineer and cannot discuss price'], answer: 2, explain: 'Confidence comes from tying cost to value and then listening. Apologising or offering a discount unprompted signals you do not believe in the price.' },
]" />

## Key takeaways

- Executives read for **decisions**: put the answer and the ask in the first two lines (**BLUF**,
  the **Pyramid Principle**).
- Translate every technical fact into a **business consequence and a number**, with its
  **assumption** visible, in the metric the listener owns.
- A **one-page update** has a one-word status, what changed, impact, risks and an explicit decision
  with a date.
- Use **situation → complication → resolution** for anything longer; keep the situation short.
- Talk about **money plainly**: state the number, tie it to the return, know the cost of doing nothing.
- In a briefing, plan 10 minutes of content for a 30-minute slot, follow interruptions, and close by
  restating **decision, owner and date**.
