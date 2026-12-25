# Workshop: five interviews and a synthesis

> Write hypotheses, recruit and run five real customer interviews, and turn them into two or three
> evidence-rated insights and a clear pivot, persevere or stop decision.

## Goal

By the end of this workshop you will have:

1. Three **hypotheses** with pass/fail thresholds set before any interview.
2. A tested **interview script** adapted to your problem space.
3. **Five interview notes** with facts, opinions, ideas, commitments and emotions separated.
4. A **synthesis board**: tagged observations, clusters, evidence levels, 2–3 insights and a
   decision.

Pick a problem space you can reach people in: your own product's users, a side-project idea, a
problem your team has with internal tooling, or Keelson in a new segment (for example mobile teams
or regulated banks). Interviewing colleagues from *other* teams about an internal tool counts, as
long as they are real users of the problem.

Time: about 2 hours of your own work, plus five 20–30 minute interviews spread over a week or two.

<WorkshopKit kit="04-discovery" :files="['interview-script.md', 'interview-notes-template.md', 'synthesis-board.md']" />

::: warning Keep it private
Interview notes contain personal and company information. Copy the kit into a **private** location,
anonymise names before sharing anything, and never commit real notes to a public repository.
:::

## Step 1: write hypotheses with thresholds (20 min)

Open `interview-script.md`, section 1. Write one job story and three hypotheses (problem,
workaround, commitment) using the template from [Lesson 1](/modules/04-discovery/01-problem-first).
Set a pass threshold for each **out of five**.

**Good output:** *"H1: Frontend leads at B2C companies with 20+ engineers had a release incident in
the last 3 months that took over 30 minutes to roll back. Pass: at least 3 of 5 describe a specific
one."*

## Step 2: adapt the script (15 min)

Adapt the 30-minute script in `interview-script.md` to your problem. Keep the structure (intro,
context, the last time, workarounds and cost, priority, wrap and advance). Replace generic wording
with your domain, and delete any question that mentions your solution.

**Good output:** "Tell me about the last time a release went wrong" adapted to "Tell me about the
last time you had to onboard a new engineer to the deploy pipeline."

## Step 3: recruit five people (spread over days)

Write a short, honest, no-pitch outreach message (template in the script file). Send it to 15–30
people in your segment via warm intros, communities or your own users. Screen with one or two
questions. Ask everyone you interview for one more intro.

**Good output:** five interviews booked with people who match the segment, at least two of them not
already friends or colleagues.

## Step 4: run and record the interviews (5 × 30 min + 10 min debrief each)

Use one copy of `interview-notes-template.md` per interview. Mark each note F, O, I, C or E, write
important moments as verbatim quotes, and fill the debrief box within an hour.

**Good output:** at least one dated, specific story per interview, and a clear record of whether the
person committed to anything.

## Step 5: synthesize (45 min)

Open `synthesis-board.md`. Break notes into atomic observations, tag them, cluster them, rate each
cluster's evidence level (1–4), and compare results with your thresholds. Write 2–3 insights with
claim, evidence, implication and confidence, then make a decision.

**Good output:**

| Insight | Evidence | Implication | Confidence |
| --- | --- | --- | --- |
| Teams replaced deploy safety with time-based freezes | 4 of 5 described a freeze policy after a specific incident (level 3) | Position against "freezes", quantify their cost in the value prop | High |

## Exercises

### 1. Rewrite bad questions

Rewrite each question so it follows *The Mom Test* principles:

1. "Would you use an app that automatically tracks your team's tech debt?"
2. "How much would you pay for faster CI?"
3. "Don't you think code review takes too long?"

::: details Example answer
1. "When did tech debt last affect a delivery date? What happened? How did you decide what to fix?"
2. "What do you spend on CI today, in tools and in people's waiting time? Have you tried to speed it
   up? What did that cost?"
3. "Walk me through the last pull request that took longer than you expected to get merged. Where
   did the time go?"

Each version asks about a specific past event or real spending, and none mentions a solution.
:::

### 2. Classify the evidence

Label each statement as fact (F), opinion (O), idea (I), commitment (C) or emotion (E), and give an
evidence level from 1 to 4:

1. "That would be super useful."
2. "Last Tuesday our deploy took 3 hours because the canary failed."
3. "You should integrate with Jira."
4. "Let me introduce you to our head of platform; can you do Thursday?"
5. "Honestly, I dread release days."

::: details Example answer
1. O, level 1: a compliment.
2. F, level 3: specific, dated, past.
3. I, level 1 to 2: an idea; ask what it would let them do.
4. C, level 4: they spend reputation and time.
5. E, supporting evidence for the emotional job; ask for the last specific release day to turn it
   into level 3.
:::

### 3. Design one validation experiment

Based on your synthesis, write an experiment card (from [Lesson 4](/modules/04-discovery/04-validation))
for your riskiest remaining assumption.

::: details Example answer
*We believe:* teams with release freezes will try a hosted flag tool if security review is easy.
*To test it:* offer three interviewees a two-week concierge trial with a ready security package.
*Measure:* trials started, security review completed, flags used in production.
*Pass if:* 2 of 3 start, at least 1 passes security review in under two weeks.
*Decision:* pass → build a self-serve security page and approach design partners; fail → find what
blocks security review before building more features.
:::

## Self-review rubric

| Criterion | Needs work | Good | Excellent |
| --- | --- | --- | --- |
| Hypotheses | About the solution, no thresholds | Problem-focused with thresholds | Riskiest assumption identified and tested first |
| Script | Pitches or asks hypotheticals | Past-focused questions | Adapted to domain, with probes and an advancement ask |
| Recruiting | Friends only | 5 people in segment | Mix of warm and cold; intros chained |
| Notes | Paraphrased summary | F/O/I/C/E labels, quotes | Debriefed within the hour, linked to hypotheses |
| Synthesis | Impressions from memory | Tagged observations and clusters | Evidence levels, disconfirming evidence and segment splits noted |
| Decision | None or "people liked it" | Pivot/persevere stated | Decision against preset thresholds, next experiment with owner and date |

## Stretch goals

- Do **five more** interviews in a contrasting sub-segment and look for a segment split.
- Invite an **engineer from your team** to take notes in one interview, then compare debriefs.
- Write the full **insight report** (template in [Lesson 3](/modules/04-discovery/03-synthesis)) and
  share it with a product manager for feedback.

## What you practiced

- Turning a hunch into **falsifiable hypotheses** with thresholds.
- **Recruiting** and running interviews that collect facts, not compliments.
- Taking notes that separate **evidence types** and capture verbatim quotes.
- **Synthesizing** into evidence-rated insights and making a decision you can defend.

Next: [Module 05: Prospecting & Outreach](/modules/05-outreach/), where you turn what you learned
into conversations with accounts that match your ICP.
