# Proofs of concept & pilots with success criteria

> After this lesson you can decide whether a deal needs a proof of concept at all, and when it
> does, scope and timebox it with written success criteria so it ends in a decision instead of
> drifting into free consulting.

## Why it matters

The demo went well. The platform lead at Acme Logistics says: *"Looks great. Can we try it for a
while and see how it goes?"* It sounds like progress. Three months later you have answered 60 Slack
messages in a shared channel, built a custom integration with their homegrown deploy tool, and the
"trial" has quietly expired with nobody deciding anything. Their engineers liked Keelson. Nobody
bought it.

That is an **unstructured POC**, and it is one of the most expensive patterns in technical selling.
The fix is not to refuse to prove things. Buyers are right to want proof. The fix is to treat a
proof of concept like a project with a scope, a deadline, owners on both sides and, above all,
**success criteria agreed in writing before it starts**.

## POC vs pilot vs trial

The words are used loosely. Pin them down in your own team, because they imply very different
effort and commitment:

| | Free trial | Proof of concept (POC) | Pilot |
| --- | --- | --- | --- |
| Question answered | "Is this tool any good?" | "Can it do *our* specific hard thing?" | "Does it work at real scale, with real users?" |
| Scope | Self-serve, whole product | Two to four technical criteria | One team or product line in production |
| Environment | Vendor sandbox | Customer staging or a branch | Customer production |
| Typical length | 14–30 days | 1–3 weeks | 1–3 months |
| Vendor effort | Low (automated) | Medium (SE hours) | High (SE and success team) |
| Paid? | No | Usually not | Often yes, or credited to the contract |
| Ends with | Self-serve upgrade or nothing | A readout and a buy decision | A rollout decision and a contract |

A trial is product-led growth; a POC is technical validation; a pilot is a small production
deployment. If a customer asks for a "pilot" but means "two weeks in staging", call it what it is so
both sides plan for the right effort.

## When NOT to do a POC

A POC is an investment, so qualify it like one. Rule of thumb: say no, or propose something lighter,
when any of these is true.

- **There is no technical risk to retire.** If the question is "is it good?", a trial, a recorded
  demo or a reference call answers it faster.
- **There is no buying process behind it.** No identified economic buyer, no budget, no timeline.
  A POC will not create a deal; it will just create work.
- **Success cannot be defined.** If the customer will not agree on what "working" means, they
  will not agree that it worked.
- **The customer will not commit resources.** If none of their engineers can spend time on it,
  it will not be a fair test.
- **It is a competitive bake-off you cannot win.** If the criteria were written by a competitor,
  ask to reshape them or decline politely.

What to say: *"We are happy to prove it. Before we start, could we agree on what a successful
result looks like and what happens next if we hit it? That way neither of us spends two weeks on
something that does not lead anywhere."* Serious buyers respect this. Tire kickers disappear, which
is also useful information.

::: tip 🌉 Engineering bridge
A POC is a **spike** with acceptance criteria. Nobody on your team would start a spike without a
question it must answer and a timebox. Success criteria are the acceptance tests of the deal: they
should be written before the work, be pass/fail, and be agreed by the person who will sign off.
:::

## Success criteria written upfront

Good criteria are **specific, measurable, few, and tied to a business reason**. Each one should map
to a pain you found in discovery.

| Weak criterion | Strong criterion |
| --- | --- |
| "Keelson works with our app" | "The React SDK evaluates flags in the checkout app with p95 added latency under 5 ms, measured in staging" |
| "Rollbacks are faster" | "A flagged feature can be disabled in production-like staging in under 60 seconds without a redeploy" |
| "Security is OK" | "SSO via Okta works for 10 test users and every flag change appears in the audit log export" |
| "Developers like it" | "Two developers ship one flagged change each, and rate setup effort 4 out of 5 or higher" |

The template you will use in the workshop:

```text
POC SUCCESS PLAN — Acme Logistics x Keelson
Business goal: cut release rollback time before the Q3 peak season
Decision: if all criteria pass by June 14, Acme proceeds to the Enterprise order form
Economic buyer: Dana Ortiz (VP Eng)   Technical owner: Sam Lee (platform lead)
Vendor owner: you (SE)                Executive sponsor (vendor): Head of Sales

# | Criterion (pass/fail)                     | Measured how            | Owner | Result
1 | Disable a flagged feature in under 60 s   | Timed drill in staging  | Sam   |
2 | SDK p95 added latency under 5 ms          | Load test, 1,000 rps    | Sam   |
3 | Okta SSO + audit log export               | 10 test users           | IT    |
4 | 2 developers ship a flagged change        | PR links + survey       | Devs  |

Out of scope: custom deploy-tool integration, mobile SDKs, data migration
Timeline: kickoff Jun 3, check-in Jun 7, readout Jun 14
```

Notice the **decision line**. It is the most important sentence in the plan. It says what happens
if the criteria pass. Without it, a successful POC ends with "great, let us think about it".

## Scoping, timeboxing, resourcing

- **Scope** to the riskiest assumptions only. Two to four criteria. Everything else goes in an
  explicit "out of scope" list, so scope creep becomes a visible conversation rather than a
  silent expansion.
- **Timebox** to the shortest period that can answer the question. Two weeks is a good default for
  a SaaS developer tool. Put the readout meeting in the calendar at kickoff.
- **Resource both sides.** Write down names and hours: "Acme provides one platform engineer for
  roughly 6 hours a week and staging access by day 2. Keelson provides an SE for up to 10 hours a
  week and a shared Slack channel with one-business-day response."
- **Gate the start.** No access, no named owner, or no readout date means no kickoff.

## Technical win vs business win

A **technical win** means their engineers agree the product works. A **business win** means the
person with the budget agrees to buy. Engineers often celebrate the first and assume the second.
They are different.

To get both, connect each criterion to a business outcome in the readout ("criterion 1 passed:
rollback in 8 seconds, which removes the 40-minute redeploys behind two incidents last quarter") and
make sure the economic buyer attends the readout or, at minimum, receives the one-page summary from
their own team.

## Avoiding the free-consulting trap

Warning signs that a POC has turned into unpaid professional services:

- The customer asks you to build features or integrations that are not in the product.
- The timeline keeps extending "because people were busy".
- New criteria appear mid-POC that were not in the plan.
- Your SE hours exceed the plan by 50% or more.
- Nobody senior on their side has looked at it.

Response script: *"We have hit criteria 1 and 2. The new request about the deploy-tool integration
is outside what we agreed. We can either add it to the plan and move the readout by a week, or
capture it as a post-purchase onboarding item. Which works better for Dana's timeline?"* You are
not saying no; you are making the trade-off visible.

If the work requested is genuinely custom, it is a **paid pilot** or a professional-services
engagement. Module 8 covers how to price and negotiate it.

## Kickoff and readout

**Kickoff (45 minutes):** recap the business goal, walk through each criterion and how it is
measured, confirm owners and access, agree communication channel and check-in cadence, confirm the
decision line and the readout date. Send the plan as a shared document the same day.

**Readout (30–45 minutes):** results per criterion with evidence (numbers, screenshots, PR links),
what you learned, open risks and how they are handled, then the decision: *"All four criteria
passed. As agreed in the plan, the next step is the Enterprise order form. Shall we schedule time
with procurement this week?"*

## ▶ Walkthrough

<SequencePlayer
  title="A two-week POC with Acme Logistics, kickoff to readout"
  :actors="[
    { id: 'you', label: 'You (SE)', icon: '🧑‍💻' },
    { id: 'tech', label: 'Platform lead', icon: '🛠️' },
    { id: 'buyer', label: 'VP Eng', icon: '💼' },
  ]"
  :steps="[
    { from: 'tech', to: 'you', label: 'can we just try it for a while?', say: 'After the demo the platform lead asks for an open-ended trial. You treat it as a request for a POC that needs a shape.' },
    { from: 'you', to: 'tech', label: 'draft: 4 criteria + decision line', say: 'You send a one-page success plan with four pass or fail criteria from discovery, an out of scope list, and a decision line saying what happens if they pass.' },
    { from: 'buyer', to: 'you', label: 'agreed: pass means order form', kind: 'res', say: 'The VP of Engineering approves the plan, including the decision line. Now a successful POC leads somewhere.' },
    { from: 'you', to: 'tech', label: 'kickoff: owners, access, dates', say: 'At kickoff you confirm owners, staging access by day two, a shared channel, a mid-point check-in and the readout date already in everyone calendar.' },
    { from: 'tech', to: 'you', label: 'day 3: SDK in staging', kind: 'event', say: 'By day three the SDK runs in their staging checkout app. You measure added latency under load: p95 is under two milliseconds.' },
    { from: 'tech', to: 'you', label: 'can you build a Jenkins plugin?', kind: 'error', say: 'Midway, a new request arrives to build a custom integration with their Jenkins setup. It is not in the plan and not in the product.' },
    { from: 'you', to: 'tech', label: 'trade-off: extend or defer', say: 'You make the trade-off visible: add it and move the readout a week, or capture it as an onboarding item after purchase. They choose to defer it.' },
    { from: 'you', to: 'you', label: 'collect evidence per criterion', kind: 'self', say: 'You gather evidence for each criterion: timed rollback drill video, load test results, SSO screenshots and the two developer pull requests.' },
    { from: 'you', to: 'buyer', label: 'readout: 4 of 4 passed', say: 'At the readout you tie each result to the business goal. A rollback took eight seconds, which removes the forty minute redeploys behind last quarter incidents.' },
    { from: 'buyer', to: 'you', label: 'proceed to order form', kind: 'res', say: 'Because the decision line was agreed upfront, the VP moves straight to the next step: the order form and a procurement meeting this week.' },
  ]"
/>

## Common pitfalls

::: warning No decision line
A POC that passes with no agreed next step ends in "let us think about it". Always write down what
happens if the criteria pass, and get the economic buyer to agree to it.
:::

::: warning Criteria that cannot fail
"Evaluate the product" or "explore use cases" can never pass or fail. If you cannot imagine the
test failing, it is not a criterion.
:::

::: warning Silent scope creep
Every unplanned request you quietly absorb teaches the customer that the POC has no edges. Make each
addition an explicit trade-off against the timeline.
:::

::: warning Winning the engineers, losing the deal
A technical win without the economic buyer is half a win. Make sure the readout reaches the person
who signs.
:::

## Quiz

<Quiz :questions="[
  { q: 'After a demo, a prospect asks to try Keelson for a while. There is no identified budget owner and no timeline. What is the best response?', options: ['Start a 90-day POC right away to build goodwill', 'Offer the self-serve trial, and propose a structured POC once there is a decision process and owner', 'Refuse any evaluation', 'Ask for payment before they can see the product'], answer: 1, explain: 'Without a buying process, a POC creates work but not a deal. A low-effort trial answers is it good, and a POC can follow once the deal is qualified.' },
  { q: 'Which is the strongest POC success criterion?', options: ['Keelson integrates well with our stack', 'Developers are happy with Keelson', 'A flagged feature can be disabled in staging in under 60 seconds without a redeploy', 'Explore all rollout strategies'], answer: 2, explain: 'It is specific, measurable, pass or fail, and tied to a discovered pain (slow rollbacks).' },
  { q: 'Midway through a POC the customer asks you to build a custom plugin for their internal deploy tool. What do you do?', options: ['Build it quietly to keep them happy', 'Refuse and end the POC', 'Make the trade-off explicit: extend the timeline, defer it to onboarding, or scope it as paid work', 'Add it as a fifth criterion without changing the date'], answer: 2, explain: 'Visible trade-offs avoid the free-consulting trap while keeping the relationship constructive.' },
  { q: 'All POC criteria passed, the platform team loves the product, but the deal stalls. What was most likely missing?', options: ['More features in the POC', 'An agreed decision line and involvement of the economic buyer', 'A longer POC', 'A bigger discount'], answer: 1, explain: 'A technical win is not a business win. Without a pre-agreed next step and the budget owner, success has nowhere to go.' },
]" />

## Key takeaways

- A **trial** asks "is it good?", a **POC** asks "can it do our hard thing?", a **pilot** asks
  "does it work in production at scale?". Name which one you are running.
- Do **not** run a POC without technical risk to retire, a buying process, definable success and
  customer resources.
- Write **two to four pass/fail success criteria** tied to discovered pains, and a **decision line**,
  before kickoff.
- Timebox, name owners on both sides, keep an explicit **out-of-scope** list, and put the readout in
  the calendar at kickoff.
- A **technical win is not a business win**: tie results to outcomes and get them to the economic
  buyer.
- Make scope creep a visible trade-off to avoid the **free-consulting trap**.
