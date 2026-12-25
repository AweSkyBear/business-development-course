# The pitch & review checklist

> After this lesson you can turn your GTM plan into a 10-slide, 10-minute pitch, adapt it for a
> technical or an executive audience, rehearse it, handle tough questions, score it honestly with a
> rubric, and decide what to learn next.

## Why it matters

Your GTM plan might be excellent, but most people who matter will never read all ten pages. Your
manager will skim it. A co-founder will want the short version over coffee. An investor or a VP
will give you ten minutes and spend most of them asking questions. The pitch is the interface to
your plan: if it is unclear, the plan does not get approved, funded or acted on.

The pitch is also where every communication skill from this course comes together: answer first
(Module 11), discovery-led storytelling (Modules 6 and 7), talking about money (Module 8) and
honesty about risk. This lesson gives you a structure, a rehearsal routine, a Q&A playbook and the
rubric to score the whole capstone.

## The 10-slide structure

One idea per slide, roughly one minute each. Every slide gets an **answer-first headline**: a full
sentence that states the conclusion. If someone reads only the ten headlines, they should get the
whole argument.

| # | Slide | Job | Keelson headline |
| --- | --- | --- | --- |
| 1 | **Title & one-liner** | Say what it is and the ask, in one line | *Keelson lets frontend teams undo any release in under a minute; we ask for approval of a $700k new-ARR plan* |
| 2 | **Problem** | Make the audience feel the pain | *Frontend releases now cause most customer-facing incidents, and rollback takes about 25 minutes* |
| 3 | **Evidence** | Prove the pain is real and costly | *9 of 12 teams we interviewed had a release incident last quarter; 7 built their own flag system* |
| 4 | **Solution** | Show the outcome, not a feature tour | *With Keelson, a bad change is switched off in seconds, without a redeploy* |
| 5 | **Market & ICP** | Who exactly, and how many | *15,000 companies with 20+ frontend engineers: a $144M serviceable market* |
| 6 | **Business model** | Pricing and unit economics | *Seat pricing; blended LTV:CAC 6:1 with an 11-month payback* |
| 7 | **Go-to-market** | Motion, sources, partners | *Product-led, with sales joining when a workspace hits 15 active users or asks for SSO* |
| 8 | **Competition** | Alternatives, honestly | *We win on frontend workflow and time to first flag; we lose to home-grown when platform teams decide* |
| 9 | **Plan & milestones** | Targets, 90 days, risks | *13 Enterprise deals and 93 self-serve accounts; the first 90 days test our two riskiest assumptions* |
| 10 | **The ask** | What you need, by when | *Approve the plan, one SE hire at day 60 if the PQL test passes, review on day 90* |

Keep a short **appendix** with detail you expect to be asked about: the funnel model, the full
competitive table, interview notes, the unit economics per segment. Appendix slides are for Q&A,
not for presenting.

::: tip 🌉 Engineering bridge
Treat the deck like a **public API**: the ten headlines are the interface, the appendix is the
implementation. Keep the interface small and stable, and hide detail behind it until someone calls
for it. A deck with 40 dense slides is like an API that exposes every internal field: technically
complete, practically unusable.
:::

## Storytelling for the pitch

The 10 slides follow the **situation, complication, resolution** arc from Module 11:

- **Situation** (slides 1–2): teams ship frontend changes many times a week. Everyone agrees.
- **Complication** (slides 2–3): each bad release now takes 25 minutes to undo and hits customers.
  This is where the audience should feel it. Use one concrete story ("At one retailer we spoke to,
  a checkout bug stayed live for 28 minutes on a Friday evening") before the statistics.
- **Resolution** (slides 4–10): the product, the market, the plan and the ask.

Three habits make the story land:

- **One protagonist.** Tell the story of one engineer or one team (the champion persona from your
  ICP), not "users".
- **Numbers with a face.** "25 minutes" is abstract; "25 minutes of a broken checkout on a Friday" is
  not.
- **No feature lists.** If a slide lists more than three features, you are touring, not selling
  (Module 7).

## Technical vs executive audience

Same plan, different emphasis. Prepare both versions of slides 4, 6 and 9.

| Aspect | Technical audience (CTO, staff engineers) | Executive audience (CEO, CFO, investor) |
| --- | --- | --- |
| They want to know | Does it work, is it safe, how hard to adopt? | Is it worth it, how big, how risky, what do you need? |
| Solution slide | Short live demo or architecture: SDK evaluation, fail-safe defaults, latency | Before/after outcome: rollback 25 min to under 1, incidents avoided |
| Proof | Open-source SDKs, benchmarks, security model | Customer results, unit economics, pipeline math |
| Typical hard question | "What happens when your service is down?" | "Why will this not just be a feature of the hosting platform?" |
| Language | Precise, technical terms fine | Money, time, risk; avoid jargon |
| Biggest mistake | Hand-waving the technical details | Drowning them in technical details |

If the audience is mixed, present to the **decision maker** and keep technical depth for Q&A and the
appendix.

## Rehearsal

Rehearsal is not optional. A rehearsed ordinary pitch beats an unrehearsed brilliant one almost
every time. A simple routine:

1. **Headline run** (5 min): read only the ten headlines aloud. Does the argument flow? Fix gaps.
2. **Timed run** (10 min): full pitch with a timer. Most first runs take 15–18 minutes. Cut, do not
   speed up.
3. **Recorded run**: record yourself on video. Watch it once. Note filler words, slides you read
   aloud, and moments you lose energy.
4. **Hostile run**: present to a friend or colleague and ask them to interrupt with the hardest
   questions they can think of.
5. **Opening and close by heart**: memorise the first 30 seconds and the ask. Everything in between
   can be natural.

## Handling Q&A

Q&A is where most pitches are won or lost, because it shows whether you understand your plan or
only rehearsed it. Prepare the **ten hardest questions** in advance, with short answers. For a GTM
plan they are usually some version of:

- Why this ICP and not a bigger one?
- What if your conversion rates are half of what you assume?
- Why will customers not build this themselves?
- What stops a larger competitor from copying this?
- What is your evidence the economic buyer will pay?
- Why do you need the thing you are asking for?

A structure for answering, in under a minute:

1. **Answer directly** in the first sentence. "Yes", "no", "about 25%", "we do not know yet".
2. **Give one reason or data point.**
3. **Stop.** Ask "does that answer your question?" if unsure.

Specific situations:

| Situation | What to do |
| --- | --- |
| You do not know | "I do not know. My best estimate is X, and I will confirm by Friday." Then do it. |
| The question exposes a real weakness | Agree, name it as a risk, show your test or plan B. This builds trust. |
| A hostile or loaded question | Restate it neutrally, answer the fair part, stay calm. |
| A question about slide 9 during slide 3 | Answer briefly now or jump ahead; follow the audience, not the deck. |
| A long statement disguised as a question | Thank them, pick out the question, answer that. |

::: tip 🌉 Engineering bridge
Q&A is a **design review**. The reviewer is not your enemy; they are trying to find the failure
mode before production does. The best responses are the same as in a good design review: "good
catch, here is the mitigation" or "we have not handled that, here is how we will find out".
:::

## Self-review checklist

Before you present or share, check:

- [ ] The GTM plan is 6–10 pages and every section of the template is filled in.
- [ ] The ICP names firmographic, technographic and situational criteria, and at least one non-goal.
- [ ] Evidence and assumptions are clearly separated.
- [ ] Pricing has a value metric with a reason, and unit economics are shown per segment.
- [ ] The revenue target is turned into weekly activity, with a capacity check.
- [ ] The 90-day plan has dated, measurable outcomes and owners.
- [ ] The top risks each have a cheap test and a plan B.
- [ ] The pitch has 10 answer-first headlines and ends with one specific ask.
- [ ] You rehearsed with a timer at least twice and prepared ten hard questions.

## The rubric

Score each criterion 1–4 (the full rubric with descriptions for every level is in
`review-rubric.md`):

| Criterion | 1: Weak | 4: Strong |
| --- | --- | --- |
| **Evidence** | Opinions presented as facts | Claims backed by interviews or data; assumptions labelled |
| **Focus** | "Everyone" as ICP, every motion | One sharp ICP, one primary motion, explicit non-goals |
| **Economics** | No numbers, or numbers that contradict | Pricing, unit economics and targets consistent and plausible |
| **Executability** | Activities with no numbers | Targets → weekly activity → dated 90-day plan with owners |
| **Honesty about risk** | No risks, or generic ones | Riskiest assumptions named, each with test and plan B |
| **Communication** | Topic-label slides, no ask | Answer-first headlines, clear ask, solid Q&A |

Interpreting the total (out of 24): **18+** ready to share with a manager, co-founder or investor;
**13–17** solid draft, fix the lowest criterion first; **12 or less** go back to the strategy
lesson, usually the ICP or the evidence.

## How to get feedback

Your own review is biased; get at least one outside view.

- **Pick reviewers on purpose:** one person who resembles your ICP's champion, and one with business
  experience (a PM, a sales or BD person, a founder).
- **Ask specific questions**, not "what do you think?": "Which slide would you challenge first?",
  "What is the weakest assumption?", "Would you take the meeting / approve this?"
- **Give them the rubric** so feedback maps to criteria.
- **Listen, do not defend.** Write everything down, thank them, decide later what to change.
- **Change one thing at a time**, starting with the lowest-scoring criterion.

## What to do next

Finishing the capstone means you can do the full BD loop on paper. The next step is doing it for
real. Some paths engineers take from here:

| Path | What it looks like | Good next step |
| --- | --- | --- |
| **Engineer with BD skills** | Stay in engineering; join customer calls, lead integrations, write business cases | Volunteer for the next partner integration or customer POC |
| **Solutions / sales engineer** | Technical lead in deals: demos, POCs, solution design | Shadow your SE team for a month (Module 1, Lesson 3) |
| **Developer relations** | Content, community and developer-led growth | Publish one technical post a month for six months |
| **Partnerships / BD** | Own integrations and partner programs | Write a partnership proposal for a real partner (Module 9 workshop) |
| **Founder** | Do the whole loop yourself | Run five interviews and one validation experiment this month (Module 4) |

Keep learning with the [further resources](/reference/resources), revisit the
[cheat sheets](/reference/cheatsheets) before real calls, and check your [progress](/progress). The
fastest way to improve now is reps: one real conversation is worth more than another lesson.

## ▶ Walkthrough

<SequencePlayer
  title="A 10-minute pitch with tough Q&A"
  :actors="[
    { id: 'you', label: 'You (learner)', icon: '🧑‍💻' },
    { id: 'cto', label: 'CTO', icon: '🛠️' },
    { id: 'ceo', label: 'CEO', icon: '💼' },
  ]"
  :steps="[
    { from: 'you', to: 'ceo', label: 'slide 1: one-liner + ask', say: 'You open with the one line and the ask: Keelson lets frontend teams undo any release in under a minute, and you want approval for a seven hundred thousand dollar new revenue plan.' },
    { from: 'you', to: 'ceo', label: 'slides 2-3: one team, one story', say: 'You tell the story of one team whose checkout bug stayed live for twenty eight minutes on a Friday, then show that nine of twelve interviewed teams had similar incidents.' },
    { from: 'cto', to: 'you', label: 'what if your service is down?', kind: 'error', say: 'The CTO interrupts with the classic technical question: what happens to customer apps when Keelson itself is down?' },
    { from: 'you', to: 'cto', label: 'SDK caches, fail-safe defaults', kind: 'res', say: 'You answer directly: SDKs cache the last known flag values and fall back to safe defaults, so apps keep working. You offer the architecture slide from the appendix.' },
    { from: 'you', to: 'ceo', label: 'slides 6-7: 6:1 LTV:CAC, PLG', say: 'You present the business model and motion in two minutes: seat pricing, six to one blended LTV to CAC, product led with sales joining at a usage signal.' },
    { from: 'ceo', to: 'you', label: 'what if conversion is half?', kind: 'error', say: 'The CEO asks the hardest commercial question: what if free to paid conversion is two percent instead of four?' },
    { from: 'you', to: 'ceo', label: 'self-serve -200k; test by day 30', kind: 'res', say: 'You admit self-serve revenue would fall by about two hundred thousand dollars, and show it is a named risk with weekly cohort tracking from day thirty and an activation plan B.' },
    { from: 'you', to: 'ceo', label: 'slide 10: approve + day-90 review', say: 'You close with the ask: approve the plan, a solutions engineer hire at day sixty only if the PQL test passes, and a review on day ninety.' },
    { from: 'ceo', to: 'you', label: 'approved, with day-60 check-in', kind: 'res', say: 'The CEO approves and adds a day sixty check-in. Honesty about the risk made the plan easier to approve, not harder.' },
    { from: 'you', to: 'you', label: 'score rubric, fix lowest criterion', kind: 'self', say: 'Afterwards you score yourself with the rubric, note which questions you struggled with, and improve the lowest scoring criterion before sharing the plan more widely.' },
  ]"
/>

## Common pitfalls

::: warning Too many slides, too much text
If you need 25 slides for 10 minutes, you are presenting the plan instead of pitching it. Ten
headlines, one idea each, detail in the appendix.
:::

::: warning Ending without an ask
A pitch that ends with "questions?" wastes the moment when attention is highest. End on the ask:
what you need, from whom, by when.
:::

::: warning Defending instead of listening
Arguing with every question signals that you cannot handle feedback. Agree with fair points, name
the risk, show the plan.
:::

::: warning Skipping rehearsal
Unrehearsed pitches run long, rush the end, and drop the ask. Two timed runs and one hostile run
take under an hour.
:::

## Quiz

<Quiz :questions="[
  { q: 'Your first timed rehearsal of the 10-minute pitch takes 17 minutes. What do you do?', options: ['Speak faster', 'Cut content: move detail to the appendix until the headlines fit in 10 minutes', 'Ask for a longer slot', 'Skip the ask to save time'], answer: 1, explain: 'Speed kills clarity. Cut to the ten headlines and keep the detail in the appendix for Q&A.' },
  { q: 'You are pitching to a CFO. Which version of the solution slide fits best?', options: ['An architecture diagram of the SDK and edge evaluation', 'A list of 12 features', 'Before and after: rollback from 25 minutes to under 1, incidents avoided, cost compared to return', 'A live coding demo'], answer: 2, explain: 'Executives decide on outcomes, money and risk. Keep technical depth for the appendix or the technical audience.' },
  { q: 'An investor asks a question that exposes a real weakness in your plan. What is the best response?', options: ['Change the subject to your strengths', 'Argue that the weakness does not matter', 'Agree, name it as a risk, and show the cheap test and plan B you have for it', 'Promise it will be fixed next week without details'], answer: 2, explain: 'Acknowledging a real weakness with a concrete test and fallback builds trust; defending or deflecting destroys it.' },
  { q: 'Your rubric total is 14 out of 24, with Evidence scoring 1. What should you do first?', options: ['Polish the slide design', 'Go back to problem evidence: run interviews or relabel claims as assumptions with tests', 'Add more slides', 'Raise the revenue target'], answer: 1, explain: 'Fix the lowest criterion first. Weak evidence undermines everything built on it, so it is the highest-leverage fix.' },
]" />

## Key takeaways

- A pitch is the **interface** to your plan: **10 slides, 10 minutes**, one answer-first headline
  per slide, detail in an appendix.
- Follow **situation, complication, resolution** with one protagonist and numbers that have a face.
- Adapt for the audience: **technical** wants how it works and how safe it is; **executive** wants
  value, size, risk and the ask.
- **Rehearse**: headline run, timed run, recorded run, hostile run; memorise opening and ask.
- In Q&A, **answer directly, give one reason, stop**; treat weaknesses as named risks with tests.
- Score with the **rubric**, get outside feedback, fix the lowest criterion first, and then go do the
  loop for real.
