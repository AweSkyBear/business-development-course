# Demos that sell, not tour

> After this lesson you can plan and run a 20-minute discovery-led demo that opens with the
> customer's outcome, tells a story for each persona in the room, and runs on an environment that
> will not let you down live.

## Why it matters

The account executive messages you: *"Northwind loved discovery. Can you do the demo Thursday? 45
minutes, their platform lead and a VP will be there."* You know the product better than anyone. So
you open the app, start at the login screen, and click through every menu: flags, segments,
environments, audit log, SDK settings, billing. Forty minutes later the VP has left, the platform
lead asks a question you covered in minute six, and the follow-up email goes unanswered.

That is a **feature tour**. It is the default demo for engineers because it mirrors how we think
about a product: as a set of capabilities. Buyers do not think that way. They think in problems and
outcomes. A demo that sells shows *their* problem being solved, in *their* words, in the first five
minutes, and then proves the details that matter to each person in the room.

Demos are where engineers are pulled into deals most often. Doing them well is the single fastest
way to become valuable to a revenue team.

## Feature tour vs discovery-led demo

| | Feature tour | Discovery-led demo |
| --- | --- | --- |
| Starts with | Login screen, navigation | The outcome the buyer told you they want |
| Structure | Product menu order | The buyer's workflow and pains, in priority order |
| Content | Everything the product does | Three to four capabilities mapped to their pains |
| Language | Your feature names | Their words from discovery ("Friday deploys", "the March incident") |
| Who talks | You, 90% of the time | You, with check-ins every few minutes |
| Ends with | "Any questions?" | An agreed next step tied to their decision process |

The difference is not polish. It is **input**. A discovery-led demo is impossible without discovery
(Module 6). If you have no discovery notes, the right move is to ask for 15 minutes of questions at
the start of the demo slot, or to push the demo back.

::: tip 🌉 Engineering bridge
A feature tour is like documenting an API by listing every endpoint alphabetically. A
discovery-led demo is a **tutorial built around a use case**: "here is how you do the thing you came
for". Developers read the tutorial and skip the reference. So do buyers.
:::

## Tell-show-tell

The core pattern for every section of a demo is **tell-show-tell**:

1. **Tell** what you are about to show and why it matters to them. *"You said rollbacks take 40
   minutes because they need a redeploy. I will show you turning off the new checkout in one
   click."*
2. **Show** it. Briefly, with no detours. One path, no "and you can also...".
3. **Tell** what they just saw, in their terms, and check in. *"So that 40-minute rollback is now
   about five seconds, and nobody had to page the platform team. How does that compare to what
   happened in March?"*

The second "tell" is the one engineers skip, and it is the one that matters most. People do not
remember what you clicked; they remember what you said it meant. The check-in question turns a
monologue into a conversation and tells you whether to go deeper or move on.

## Open with the outcome

Most demos build up to the impressive moment. Reverse it. Show the **outcome first**, sometimes
called "the money shot": the single screen or result that solves the buyer's biggest pain. Then
explain how you got there.

Why it works: attention is highest in the first five minutes, senior people often leave early, and
showing the result first earns permission for the details. For Keelson, the money shot for a team
afraid of Friday deploys is a flag being switched off during a simulated incident, with the error
rate dropping on a live chart beside it.

A good 20-minute structure:

| Minutes | Section | Purpose |
| --- | --- | --- |
| 0–3 | Recap and agenda | Replay their pains in their words; confirm priorities; ask "anything changed?" |
| 3–6 | Money shot | The outcome that solves pain number one, end to end |
| 6–15 | Two or three persona stories | Each one tell-show-tell, mapped to a specific person and pain |
| 15–18 | Proof and risk | Security, scale, SDK quality: whatever the skeptic in the room needs |
| 18–20 | Summary and next step | What you showed vs what they need; propose the next step |

## Demo stories for personas

A buying committee (Module 2) is several people with different questions. Write one short story per
persona instead of one long demo for everyone.

| Persona | Their question | Keelson demo story |
| --- | --- | --- |
| Frontend developer | "Will this slow me down?" | Wrap a React component in a flag with the SDK in under two minutes, show the typed hook |
| Platform / SRE lead | "Will this break or add latency?" | Local evaluation in the SDK, no network call per flag, fallback values when Keelson is unreachable |
| Engineering manager | "Will this make releases safer?" | Percentage rollout to 5% of users, automatic kill switch on error spike |
| Security / compliance | "Who changed what?" | SSO login, role-based permissions, audit log export |
| VP Engineering (economic buyer) | "Is it worth the money?" | Release frequency and incident dashboard, one slide with the business case |

Each story is one tell-show-tell loop, about three minutes. If a persona is not in the room, drop
their story and mention it in the follow-up.

## Demo environments and data

This is where engineers have an unfair advantage. Salespeople fear the live demo; you can engineer
it to be boring and reliable.

- **Seed data that looks like theirs.** Create a demo workspace named for the customer's domain
  ("Northwind Patient Portal") with realistic flags, environments and user segments. A seed script
  in the repo beats hand-crafted state that drifts.
- **One-command reset.** `npm run demo:reset` restores the exact starting state. Run it before every
  demo, because last week's demo left a flag switched off.
- **Never demo on production customer data**, and never demo on an environment that someone else
  might deploy to during your call. Use a dedicated, pinned demo environment.
- **Offline fallback.** Keep a short screen recording of the money shot and each story, and a
  screenshot deck. If the VPN, the venue Wi-Fi or a third-party API fails, switch without drama:
  *"The network is fighting us, let me show you the recording and we will do it live in the POC."*
- **Pre-flight checklist.** Close notifications, use a clean browser profile, zoom to 125%, hide
  bookmarks, log in beforehand, have the second monitor ready for notes.
- **Avoid live risk you do not need.** Live coding is impressive when it works and fatal when it
  does not. Pre-write the code snippet and paste it; type only the last line.

::: tip 🌉 Engineering bridge
Treat the demo environment like a **test fixture**: deterministic seed data, a reset hook that runs
before each "test", no shared mutable state, and a fallback path for flaky dependencies. A demo that
depends on whatever state the environment happens to be in is a flaky test, and it will fail at the
worst moment.
:::

## Handling questions mid-demo

Questions are good: they are buying signals and they tell you what matters. But they can also
derail a 20-minute slot. Use three moves:

| Question type | Move | What to say |
| --- | --- | --- |
| Directly relevant, short answer | **Answer now** | Answer in under 30 seconds, then "does that answer it?" |
| Relevant, covered later | **Bridge** | "Good question, I will show exactly that in about five minutes, can I hold it until then?" |
| Deep or niche | **Park** | "That deserves a proper answer. Can we take it in a 20-minute technical follow-up with your platform team?" Write it on a visible parking list. |

Always **answer the question behind the question**. "Do you support SAML?" often means "will
security block this?". Ask: *"Is SSO a hard requirement for your security review, or a
nice-to-have?"* And never bluff. *"I do not know, I will confirm by tomorrow"* builds more trust than
a confident wrong answer.

## Recording and follow-up

Ask before recording: *"Is it OK if we record this so your colleagues who could not join can watch
it?"* A recording helps your champion sell internally. Within 24 hours, send a follow-up with: the
three pains you addressed, a timestamped link to each section, the parking-lot answers, and the
proposed next step.

## The demo script template

Write a script for any demo that matters. It is not for reading aloud; it is for thinking
clearly in advance. The workshop kit has the full template; the core is:

```text
Customer: ____   Date: ____   Attendees and personas: ____
Top 3 pains (their words):  1. ____  2. ____  3. ____
Money shot (outcome for pain 1): ____
Story 1 (persona, pain): Tell ____ / Show ____ / Tell + check-in question ____
Story 2 ...
Proof points for the skeptic: ____
Likely questions and answers: ____
Environment: seed command ____, reset command ____, fallback recording ____
Proposed next step and date: ____
```

## ▶ Walkthrough

<SequencePlayer
  title="A 20-minute discovery-led demo for Northwind Health"
  :actors="[
    { id: 'you', label: 'You (SE)', icon: '🧑‍💻' },
    { id: 'lead', label: 'Platform lead', icon: '🛠️' },
    { id: 'vp', label: 'VP Eng', icon: '💼' },
    { id: 'env', label: 'Demo env', icon: '🖥️' },
  ]"
  :steps="[
    { from: 'you', to: 'env', label: 'npm run demo:reset', kind: 'self', say: 'Ten minutes before the call you reset the demo workspace to its seeded state and open the backup recording in another tab, just in case.' },
    { from: 'you', to: 'vp', label: 'recap: 3 pains in their words', say: 'You open by replaying discovery: slow rollbacks, the March incident, and no audit trail for the compliance team. You ask if anything has changed.' },
    { from: 'vp', to: 'you', label: 'rollbacks matter most', kind: 'res', say: 'The VP confirms that rollbacks are the priority because of a big launch next quarter. You now know where to spend the time.' },
    { from: 'you', to: 'env', label: 'money shot: kill switch', say: 'Within three minutes you show the outcome first. An error spike on the new checkout, one click on a flag, and the error chart drops back to normal.' },
    { from: 'you', to: 'vp', label: 'tell: 40 min becomes 5 sec', say: 'You translate what they saw: their forty-minute redeploy rollback is now about five seconds, and nobody needs to be paged. You ask how that compares to March.' },
    { from: 'lead', to: 'you', label: 'what if Keelson is down?', kind: 'error', say: 'The platform lead raises the real worry. If the flag service is down, does their app break?' },
    { from: 'you', to: 'env', label: 'story: local eval + fallbacks', say: 'You bridge to the platform story. The SDK evaluates flags locally from a cached ruleset and uses coded defaults if Keelson is unreachable. You block the network in DevTools to prove it.' },
    { from: 'lead', to: 'you', label: 'can it do Terraform?', kind: 'res', say: 'A niche question about managing flags in Terraform. You do not derail; you write it on the visible parking list for a technical follow-up.' },
    { from: 'vp', to: 'you', label: 'I have to drop in 5 min', kind: 'event', say: 'The VP has to leave early. Because the money shot came first, the most important part has already landed.' },
    { from: 'you', to: 'vp', label: 'summary + proposed next step', say: 'You summarise in one sentence per pain and propose a two-week proof of concept on the patient portal, with success criteria drafted by Friday. The VP agrees.' },
    { label: 'follow-up within 24 hours', over: ['you', 'lead', 'vp'], say: 'The next day you send the recording with timestamps, the parking list answers including Terraform, and a draft of the proof of concept success plan.' },
  ]"
/>

## Common pitfalls

::: warning Demoing without discovery
If you cannot name the buyer's top three pains in their own words, you are about to give a feature
tour. Push for a short discovery conversation first, even if it eats into the demo slot.
:::

::: warning The "and you can also..." spiral
Every extra feature you show dilutes the ones that matter and creates new questions. Show less,
better. If they want the full tour, offer a recorded product overview.
:::

::: warning Trusting the live environment
Unreset state, expired sessions, a colleague deploying to the demo cluster, conference Wi-Fi. Always
reset, always have a recording, never demo on production.
:::

::: warning Bluffing on a hard question
An overclaimed answer in a demo becomes a requirement in the contract and a failure in the POC.
"I will confirm by tomorrow" is a strong answer when it is followed by a real answer tomorrow.
:::

## Quiz

<Quiz :questions="[
  { q: 'You have 20 minutes with a VP and a platform lead. Discovery showed slow rollbacks are their biggest pain. How should you open the demo after a brief recap?', options: ['Log in and walk through the main navigation so they get oriented', 'Show the rollback outcome end to end first, then explain how it works', 'Show the pricing page so expectations are set early', 'Start with the SDK installation because developers are in the room'], answer: 1, explain: 'Lead with the money shot: the outcome that solves their top pain. Attention is highest early and senior people may leave, so the most important thing goes first.' },
  { q: 'Mid-demo, a developer asks a detailed question about a Terraform provider that has nothing to do with the main pains. What is the best move?', options: ['Answer in full detail right away, it shows expertise', 'Ignore it and keep going', 'Acknowledge it, add it to a visible parking list, and offer a technical follow-up', 'Say yes, it is supported, and check later'], answer: 2, explain: 'Parking a niche question respects the asker without derailing the time-boxed demo. Saying yes without knowing is a bluff that will surface later.' },
  { q: 'Which demo environment practice best prevents a live failure?', options: ['Demo on a production customer account so the data looks real', 'Seed data with a one-command reset run before each demo, plus a recorded fallback', 'Use whatever state the shared staging environment is in', 'Live-code everything to show it is not faked'], answer: 1, explain: 'A deterministic, resettable environment with an offline fallback is the demo equivalent of a reliable test fixture.' },
  { q: 'After showing a percentage rollout, what does the second tell in tell-show-tell sound like?', options: ['Next I will show you segments.', 'So your risky launch now reaches 5% of patients first, and stops automatically on errors. Is that how you would want to roll out the portal?', 'As you can see, we have many rollout strategies.', 'Any questions before we continue?'], answer: 1, explain: 'The closing tell translates the feature into their outcome in their words and checks in with a specific question.' },
]" />

## Key takeaways

- A **feature tour** follows your menu; a **discovery-led demo** follows the buyer's pains in
  priority order. No discovery, no good demo.
- Use **tell-show-tell** for every section, and never skip the second tell plus a check-in question.
- Show the **outcome first**: the money shot in the first five minutes, details after.
- Write short **persona stories** for each member of the buying committee.
- Engineer the demo environment like a **test fixture**: seed data, one-command reset, offline
  fallback, never production.
- Answer, bridge or park questions; never bluff. Follow up within 24 hours with a recording and a
  concrete next step.
