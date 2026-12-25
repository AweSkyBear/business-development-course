# Synthesizing evidence into decisions

> After this lesson you can turn a pile of interview notes into a small number of well-supported
> insights, rate how strong the evidence is, decide whether to pivot, persevere or stop, and share
> the result so product and engineering actually use it.

## Why it matters

You have done eight interviews. You have forty pages of notes, a dozen voice memos and a strong
feeling that "people really liked it". Your manager asks a simple question: *"So what did we learn,
and what should we do differently?"*

This is where most discovery efforts quietly die. The notes sit in a folder, the team builds what it
was going to build anyway, and the interviews become a box that was ticked. **Synthesis** is the work
of turning raw conversations into a few decisions that change what gets built, who you sell to or
how you price. It is short, structured work, and it is the part that makes the interviews worth
doing.

## Step 1: debrief immediately

Memory decays fast and drifts toward what you hoped to hear. Within an hour of every interview,
spend ten minutes writing:

```text
Interview #4 — Northwind Health, eng lead (patient portal, 25 FE devs)
Top 3 learnings:
  1. 70-minute booking outage two weeks ago; rollback = full pipeline + hotfix approval
  2. No deploys after 2pm since the VP review
  3. Built env-var flags last year, abandoned: still needed a redeploy
Surprise: compliance team asks "who changed what" after every incident
Hypotheses: H1 supported (specific incident), H2 supported (freeze), H3 strong (intro + trial slot)
Best quote: "We stopped deploying after lunch. That is our safety system."
```

If two people were in the interview, debrief together; you will be surprised how differently you
heard the same conversation.

## Step 2: break notes into atomic observations

Split each interview into single observations, one per sticky note or spreadsheet row. Each
observation is **one fact, quote or behaviour**, with the interview number attached so you can
trace it back.

| ID | Interview | Observation | Type |
| --- | --- | --- | --- |
| 4.1 | #4 Northwind | 70-min booking outage two weeks ago | F (fact) |
| 4.2 | #4 Northwind | "We stopped deploying after lunch" | F + quote |
| 4.3 | #4 Northwind | Abandoned homegrown env-var flags | F |
| 4.4 | #4 Northwind | "Your tool sounds great, I would buy it" | O (opinion) |
| 4.5 | #4 Northwind | Intro to platform lead, trial slot next month | C (commitment) |

The type labels come straight from your note-taking (Lesson 2): **F** fact, **O** opinion,
**I** idea, **C** commitment, **E** emotion.

## Step 3: tag and affinity-map

**Tagging** applies a small, consistent vocabulary to every observation: `incident`, `freeze`,
`homegrown-flags`, `security-review`, `audit`, `buyer-role`, and so on. Start with tags derived from
your hypotheses, then add new ones when a theme appears that you did not expect. Keep the list short
(10–20 tags); hundreds of tags are as useless as none.

**Affinity mapping** is the physical (or Miro/FigJam) version: put all observations on a wall,
silently move similar ones together, then name each cluster with a sentence, not a single word.
"Teams replaced deploy safety with time-based freezes" says much more than "freezes".

::: tip 🌉 Engineering bridge
This is log analysis. Raw interview notes are unstructured logs; atomic observations are parsed
events; tags are structured fields; clusters are the `GROUP BY`. And just as with logs, keep the
link back to the raw line: an insight you cannot trace to evidence is an alert nobody can debug.
:::

## Step 4: rate evidence strength

Not all observations are equal. Ten compliments weigh less than one prepayment. Use a simple scale:

| Level | Evidence | Example | Weight |
| --- | --- | --- | --- |
| **1. Opinion** | Compliments, predictions, "I would..." | "I would definitely buy that." | Near zero |
| **2. Generic behaviour** | "We usually...", "we always..." | "We usually deploy on Tuesdays." | Low |
| **3. Specific past behaviour** | A dated story with details, or an artefact you saw (script, spreadsheet, runbook) | "Two weeks ago booking broke for 70 minutes; here is the incident doc." | High |
| **4. Commitment** | They gave time, reputation or money | Intro to their boss, a trial slot, a letter of intent, a payment | Highest |

Then **count and weigh together**. "6 of 8 interviewees described a specific incident in the last
quarter (level 3)" is a strong statement. "8 of 8 said the idea was great (level 1)" is not a
statement at all.

Two more rules of thumb:

- **Look for disconfirming evidence on purpose.** Write down which observations contradict each
  hypothesis. If you cannot find any, either the hypothesis is very strong or you are not looking.
- **Watch for segment splits.** Often a hypothesis is true for one sub-segment and false for
  another (regulated vs unregulated companies, big vs small teams). That split is frequently the
  most valuable insight of all.

## Step 5: write insights, not findings

A **finding** is what you observed. An **insight** is what it means and what you should do about it.

| Finding | Insight |
| --- | --- |
| 5 of 8 teams have homegrown flags. | Homegrown flags are the main competitor, and teams abandon them when flags still need a redeploy; position against "env-var flags", not against other vendors. |
| 4 of 8 mentioned security review. | Anxiety about a vendor SDK in the app is the biggest blocker to switching; a ready security package may close more deals than any feature. |

A good insight has four parts: **the claim, the evidence (with counts and levels), the implication,
and the confidence.**

## Step 6: decide: pivot, persevere or stop

Compare results to the thresholds you set *before* interviewing (Lesson 1). Then choose:

| Decision | When | Example |
| --- | --- | --- |
| **Persevere** | Hypotheses met thresholds with level 3–4 evidence | Keep the segment and problem; move to validation experiments (Lesson 4) |
| **Pivot** | A part held, a part failed; a better direction appeared | Same problem, different buyer; or same segment, different problem |
| **Stop** | Core problem hypothesis failed clearly | Fewer than 2 of 8 had the problem; nobody committed to anything |
| **More evidence** | Mixed results, mostly level 1–2 evidence | Run 5 more interviews with a sharper script, then decide |

"More evidence" is legitimate, but only once. If a second round is still ambiguous, the signal is
probably weak, and weak signals rarely become businesses.

## The insight report

Keep it to one or two pages. Engineers and product managers read short documents.

```text
# Discovery report: release safety for B2C frontend teams
Date: ___   Interviews: 8 (list roles and company types, no names)
Decision: PERSEVERE, with a buyer adjustment

## Hypotheses vs results
H1 Problem    — threshold 5/8 → 6/8 specific incidents (level 3)   SUPPORTED
H2 Workaround — threshold 4/8 → 5/8 time-based freezes (level 3)   SUPPORTED
H3 Commitment — threshold 3/8 → 3/8 concrete next steps (level 4)  BARELY SUPPORTED

## Insights
1. ... claim / evidence / implication / confidence
2. ...
3. ...

## What surprised us
## What we will do next (owner, date)
## Open questions
## Appendix: observation table (link)
```

### Sharing with product and engineering

- **Lead with the decision**, then the evidence. Busy readers stop after the first paragraph.
- **Bring quotes.** One verbatim quote ("We stopped deploying after lunch. That is our safety
  system.") moves a roadmap discussion more than a chart.
- **Invite engineers to the next interviews.** Hearing a customer describe a workaround first-hand
  is the fastest way to change an engineer's priorities.
- **Turn each insight into an action with an owner**: a ticket, an experiment, a messaging change.
- **Anonymise** before sharing widely: roles and company types, not names, unless people agreed.

## ▶ Walkthrough

<SequencePlayer
  title="From 8 interviews to 3 insights and a decision"
  :actors="[
    { id: 'you', label: 'You (eng)', icon: '🧑‍💻' },
    { id: 'board', label: 'Synthesis board', icon: '🗂️' },
    { id: 'pm', label: 'PM', icon: '📋' },
    { id: 'team', label: 'Eng team', icon: '👥' },
  ]"
  :steps="[
    { from: 'you', to: 'board', label: '8 debriefs -> 140 observations', say: 'You turn eight interview debriefs into about one hundred and forty atomic observations, each tagged with its interview number and type.' },
    { from: 'you', to: 'board', label: 'tag: incident, freeze, homegrown...', kind: 'self', say: 'You tag each observation with a short vocabulary that starts from your hypotheses: incident, freeze, homegrown flags, security review, and a few new ones.' },
    { from: 'board', to: 'you', label: 'clusters emerge', kind: 'event', say: 'Affinity mapping reveals clusters. Teams replaced deploy safety with time-based freezes. Homegrown flags were tried and abandoned. Security review scares people.' },
    { from: 'you', to: 'board', label: 'rate evidence levels 1 to 4', say: 'You rate every observation. Eight compliments are level one and count for almost nothing. Six dated incident stories are level three. Three intros and trial slots are level four.' },
    { from: 'board', to: 'you', label: 'surprise: 3 regulated want audit', kind: 'event', say: 'A segment split appears. The three regulated companies, including Northwind Health and Fabrikam Bank, all ask who changed what after incidents. The others never mention it.' },
    { from: 'you', to: 'board', label: 'compare to thresholds', say: 'You compare results with the thresholds set before interviewing. The problem and workaround hypotheses pass clearly. Commitment barely passes.' },
    { from: 'you', to: 'board', label: 'write 3 insights', say: 'You write three insights with claim, evidence, implication and confidence: freezes are the real competitor, security anxiety blocks switching, and regulated teams need an audit trail.' },
    { from: 'you', to: 'pm', label: 'decision: persevere, adjust buyer', say: 'You recommend persevering on the problem, but selling to platform leads, who own the budget, and preparing a security package before more features.' },
    { from: 'pm', to: 'you', label: 'agree; test audit logs next', kind: 'res', say: 'The product manager agrees and proposes testing audit logs with design partners from the regulated segment before building the full feature.' },
    { from: 'you', to: 'team', label: 'share report + 3 quotes', say: 'You share a two-page report with the engineering team, leading with the decision and three verbatim quotes, and invite two engineers to join the next interviews.' },
  ]"
/>

## Common pitfalls

::: warning Synthesizing from memory
"I remember most people loved it" is a memory biased by your hopes. Synthesize from written,
atomic observations that link back to specific interviews.
:::

::: warning Counting without weighing
Eight level-1 compliments do not outweigh two level-4 commitments. Report counts and evidence
levels together.
:::

::: warning Moving the goalposts
Lowering a threshold after seeing the results ("well, 2 of 8 is still interesting") turns
discovery into confirmation. If you change a threshold, say so explicitly and explain why.
:::

::: warning Reports nobody reads
A 30-page deck with every quote buries the decision. Lead with the decision, keep it to two pages,
and turn each insight into an owned action.
:::

## Quiz

<Quiz :questions="[
  { q: 'Eight interviewees said your idea was great. Two others described a specific incident from last month and one offered an intro to their VP. Which evidence is strongest?', options: ['The eight compliments, because there are more of them', 'The specific incidents and the intro, because they are past behaviour and commitment', 'They are all equally strong', 'None of it is useful'], answer: 1, explain: 'Evidence strength matters more than count. Compliments are level one; specific past events are level three; an intro that costs reputation is level four.' },
  { q: 'Your problem hypothesis is clearly supported for regulated companies and clearly unsupported for the others. What is the best synthesis move?', options: ['Average the results and call it mixed', 'Report the segment split as an insight and consider focusing on the regulated segment', 'Discard the regulated interviews as outliers', 'Stop the project'], answer: 1, explain: 'A segment split is often the most valuable insight. It can sharpen the ICP and the value proposition.' },
  { q: 'Which statement is an insight rather than a finding?', options: ['5 of 8 teams have homegrown flags', '4 of 8 mentioned security reviews', 'Homegrown flags are the main competitor and get abandoned when they still need a redeploy, so position against them rather than other vendors', 'Interview 3 lasted 40 minutes'], answer: 2, explain: 'An insight combines the observation with what it means and what to do about it.' },
  { q: 'Results are mostly level 1 and 2 evidence and close to your thresholds. What should you do?', options: ['Declare success and build', 'Run one more small round with a sharper script focused on past behaviour and commitment, then decide', 'Lower the thresholds', 'Keep interviewing indefinitely'], answer: 1, explain: 'Gathering more evidence once is legitimate when results are weak and ambiguous. Repeated ambiguity is itself a sign the signal is weak.' },
]" />

## Key takeaways

- **Debrief within an hour**, then break notes into **atomic observations** linked to their
  interview.
- **Tag** with a short vocabulary and **affinity-map** into clusters named with full sentences.
- Rate evidence from **1 (opinion) to 4 (commitment)** and report **counts and levels together**.
- Hunt for **disconfirming evidence** and **segment splits**.
- Decide **pivot, persevere, stop or (once) gather more**, against thresholds set in advance.
- Share a **short report that leads with the decision**, carries real quotes, and turns each
  insight into an owned action.
