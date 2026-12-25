# Validation experiments: landing pages to pilots

> After this lesson you can pick the cheapest experiment that answers your riskiest question, define
> its metric and pass threshold in advance, run it without deceiving anyone, and set up a design
> partner program that turns early interest into real commitment.

## Why it matters

Interviews tell you whether a problem is real and how people cope with it today. They are weak at
answering the next question: *will people actually do something (sign up, switch, pay) when the
solution exists?* What people say and what they do are different datasets, and only the second one
pays salaries.

Validation experiments close that gap. Each one puts something in front of real people and measures
a **behaviour**: a click, an email address, an hour of their time, a signature, a payment. The art is
to buy the strongest evidence you can for the least time and money, and to do it honestly. That last
part matters more than it sounds: the people in your experiments are your future customers, and you
will want them to trust you.

## The experiment ladder

Experiments get more expensive as you go down the list, and the evidence gets stronger.

| Experiment | What it is | Measures | Example pass threshold (rule of thumb, set your own) | Cost |
| --- | --- | --- | --- | --- |
| **Smoke test** | Describe the offer in a post, ad or community thread with a call to action | Click-through, replies | Click-through clearly above your usual baseline | Hours |
| **Landing page** | One page with the value proposition and a sign-up ("join the waitlist", "request early access") | Visitor → sign-up conversion; quality of sign-ups | 10%+ of targeted visitors leave a work email | 1–2 days |
| **Fake door** | A button or menu item for a feature that does not exist yet, inside an existing product, leading to an honest "coming soon" | Click rate among users who see it | 5%+ of exposed users click, and some leave contact details | Hours to days |
| **Concierge MVP** | You deliver the outcome manually, openly, for a few customers | Do they use it repeatedly? Would they pay? | 3 of 5 keep using it for a month | Your time |
| **Wizard of Oz** | Users see a product interface; humans do the work behind it | Usage and retention of the "product" | Repeated use without prompting | Days to weeks |
| **Letter of intent / pre-sale** | A written, ideally paid or deposit-backed commitment to buy when ready | Signatures, deposits, pre-payments | 3 LOIs from ICP companies; at least 1 with money | Days |
| **Design partners** | A small group co-develops the product under an agreement | Engagement, feedback quality, conversion to paid | 3–5 active partners; most convert to paid | Weeks to months |
| **Paid pilot** | A time-boxed, paid trial in production with success criteria | Criteria met; conversion to a full contract | Success criteria met and contract signed | Weeks |

The thresholds above are illustrations. Set yours **before** the experiment, based on the decision
you need to make, exactly as you did for interview hypotheses in Lesson 1.

::: tip 🌉 Engineering bridge
This is a testing pyramid upside down. Smoke tests and landing pages are unit tests: cheap, fast,
and they only prove a small thing. Design partners and paid pilots are end-to-end tests in
production: slow and expensive, but they are the only ones that prove the whole system works. Run
many cheap ones to decide which expensive ones are worth running.
:::

## Choosing the right experiment

Start from the **question**, not the method:

| Riskiest question | Good experiment |
| --- | --- |
| "Does anyone in this segment care enough to click?" | Smoke test, landing page |
| "Do our existing users want this feature?" | Fake door inside the product |
| "Is the outcome valuable if it is delivered at all?" | Concierge MVP |
| "Will they change their workflow to use it?" | Wizard of Oz, design partners |
| "Will they pay, and how much?" | Pre-sale, LOI with deposit, paid pilot |
| "Does it work in their real environment?" | Paid pilot with success criteria (Module 7) |

A useful habit: write the experiment as a one-line card before starting.

```text
We believe: regulated frontend teams will pay for flag audit logs.
To test it: offer a design partner program to 12 regulated companies from our interviews.
Measure: number of signed design partner agreements and weekly active use of the prototype.
Pass if: at least 3 sign within 3 weeks and at least 2 use it weekly for a month.
Decision if pass: build audit logs for Enterprise; if fail: deprioritise for this half.
```

## Metrics that do not lie

- **Measure behaviour, not opinion.** Sign-ups, clicks, hours spent and money paid. A survey
  inside an experiment brings you back to opinions.
- **Look at quality, not just volume.** 200 waitlist sign-ups from students are worth less than 15
  from engineering managers at ICP companies. Collect a work email and one qualifying question.
- **Follow up.** A sign-up is level 2 evidence at best. Contact a sample: do they take a call? Do
  they try the prototype? That is where level 3 and 4 evidence appears.
- **Mind the denominator.** "50 sign-ups" means nothing without "out of how many targeted
  visitors?".
- **Keep a control in mind.** If the same page with a different headline converts equally well, the
  headline is not what people are responding to.

## Ethics: validate without deceiving

Validation experiments can slide into manipulation. Some clear lines:

1. **Never take money for something you do not intend to build or deliver.** Pre-sales are fine
   if you clearly state the delivery timeline and refund policy, and refund promptly if you do not
   build it.
2. **Disclose quickly.** A fake door must lead immediately to an honest message: "We are exploring
   this feature. Want to be notified or talk to us about it?" Never pretend it is broken.
3. **Do not lie in a concierge or Wizard of Oz test** when asked directly. If people believe they
   are using automated software and it matters to them (for example, a human reads their data), tell
   them.
4. **Respect privacy.** Collect only the data you need, say how you will use it, and do not add
   sign-ups to marketing lists they did not agree to.
5. **Do not fake social proof.** No invented customer logos, fake counters or made-up testimonials.

Rule of thumb: if you would be embarrassed for the participant to see exactly how the experiment
works, change the experiment. Honest experiments still produce valid data, and they leave behind
people who are happy to talk to you again.

## Design partners

A **design partner** is an early customer who agrees to use an unfinished product, give regular
feedback, and in return get influence over the roadmap, early access and usually a discount. For
B2B products it is often the strongest validation available before general release, because it
combines real use, real feedback and a path to payment.

What a good design partner program includes:

| Element | Keelson audit logs example |
| --- | --- |
| **Selection criteria** | Matches ICP; regulated; has the problem today (level 3 evidence from interviews); a named champion with time |
| **Number** | 3–5 partners. More becomes unmanageable; fewer gives you one customer's roadmap |
| **Duration** | 8–12 weeks, with a defined end |
| **Their commitments** | Use the prototype in a real (staging or production) environment; a 30-minute feedback call every two weeks; access to the person who reviews audit evidence |
| **Your commitments** | Early access, a direct Slack channel with the engineers, roadmap input, fixes prioritised |
| **Success criteria** | Weekly active use; audit export accepted by their compliance team at least once |
| **Commercial terms** | Free during the program; pre-agreed price at the end (for example 30% off Enterprise for the first year); written agreement |
| **Exit** | Either side can leave; data handling and deletion are defined |

The commercial terms matter. A design partner who will not even discuss a future price is a beta
tester, not a validation of willingness to pay. Agreeing the post-program price upfront is one of the
best tests of whether the problem is worth money.

Also watch the classic trap: building **custom features for one partner** that nobody else needs.
Look for requests that appear across at least two or three partners before you build.

## ▶ Walkthrough

<SequencePlayer
  title="Setting up a design partner program for audit logs"
  :actors="[
    { id: 'you', label: 'You (eng)', icon: '🧑‍💻' },
    { id: 'pm', label: 'PM', icon: '📋' },
    { id: 'champ', label: 'Fabrikam lead', icon: '🏦' },
    { id: 'comp', label: 'Compliance', icon: '🛡️' },
  ]"
  :steps="[
    { from: 'pm', to: 'you', label: 'test audit logs before building', say: 'Synthesis showed regulated teams need an audit trail. The product manager wants to test willingness to use and pay before committing a quarter of engineering.' },
    { from: 'you', to: 'pm', label: 'card: 3 partners in 3 weeks', kind: 'self', say: 'You write the experiment card: offer a design partner program to twelve regulated companies, pass if at least three sign within three weeks and two use it weekly.' },
    { from: 'you', to: 'champ', label: 'invite: 10 weeks, roadmap input', say: 'You invite the Fabrikam Bank engineering lead, who described audit pain in an interview. You explain the program honestly: an unfinished prototype, ten weeks, real influence.' },
    { from: 'champ', to: 'you', label: 'what do you need from us?', kind: 'res', say: 'The lead asks what Fabrikam must commit. A fair question, and a sign of real interest.' },
    { from: 'you', to: 'champ', label: 'staging use, biweekly call, compliance', say: 'You ask for use in staging, a thirty minute call every two weeks, and access to the person who reviews audit evidence. In return, a direct channel to the engineers.' },
    { from: 'you', to: 'champ', label: 'price after: 30% off Enterprise yr 1', say: 'You put the commercial terms on the table now: free during the program, then thirty percent off Enterprise for the first year. This tests willingness to pay.' },
    { from: 'champ', to: 'you', label: 'signed partner agreement', kind: 'res', say: 'Fabrikam signs the agreement. With two others, the program reaches three partners in under three weeks. The pass threshold is met.' },
    { from: 'comp', to: 'you', label: 'export lacks approver field', kind: 'error', say: 'Week four: the Fabrikam compliance reviewer rejects the export because it does not show who approved each change. Exactly the kind of feedback you could not get from interviews.' },
    { from: 'you', to: 'pm', label: '2 of 3 partners want approvals', say: 'You check the other partners before building. Two of three need approval records, so it is a pattern, not a one-off custom request.' },
    { from: 'comp', to: 'champ', label: 'export accepted in audit', kind: 'event', say: 'Week nine: the improved export is accepted in an internal audit. The success criterion is met, and the champion now has a story to tell their VP.' },
    { from: 'champ', to: 'you', label: 'convert to Enterprise contract', kind: 'res', say: 'At the end of the program, Fabrikam converts to an Enterprise contract at the agreed price. Validation complete: real use, real feedback, real money.' },
  ]"
/>

## Common pitfalls

::: warning Vanity metrics
Page views, social likes and raw waitlist counts feel good and prove little. Measure qualified
behaviour against a denominator, and follow up.
:::

::: warning Skipping straight to a big build
"It would take as long to test as to build" is almost never true. A landing page, a fake door or a
concierge week costs days; a wrong feature costs months.
:::

::: warning Design partners without commercial terms
If price is never discussed, you have validated that people like free things. Agree the
post-program price upfront.
:::

::: warning Deceptive experiments
Fake scarcity, fake logos, or taking money for a product you will never build damage trust and can
create legal problems. Honest experiments give you valid data too.
:::

## Quiz

<Quiz :questions="[
  { q: 'You want to know whether existing Keelson users want a new experiment-analytics feature. What is the cheapest reasonable experiment?', options: ['Build the feature for a quarter and see', 'A fake door menu item in the product leading to an honest coming-soon message with an option to talk to the team', 'A paid pilot with a bank', 'A survey asking whether they would use it'], answer: 1, explain: 'A fake door measures real behaviour among the right users for very little cost, as long as it discloses immediately and honestly.' },
  { q: 'A landing page got 400 sign-ups, mostly personal email addresses from students. Your ICP is engineering managers at B2C companies. What should you conclude?', options: ['Strong validation, start building', 'The volume says little about your ICP; look at qualified sign-ups and follow up with them', 'Landing pages never work', 'Switch your ICP to students'], answer: 1, explain: 'Quality matters more than volume. Measure sign-ups from your target segment and turn them into conversations.' },
  { q: 'A design partner loves the prototype but refuses to discuss any price after the program. What does that tell you?', options: ['Willingness to pay is validated', 'You have validated usage, not willingness to pay; agreeing a post-program price is part of the test', 'You should give it away forever', 'Nothing at all'], answer: 1, explain: 'Commercial terms agreed upfront are one of the strongest tests of whether the problem is worth money.' },
  { q: 'To test demand, a teammate suggests taking pre-orders for a feature you have no plans to build, and keeping the money. What is the right response?', options: ['Do it, it is strong evidence', 'Refuse: pre-sales are only acceptable with a real intent to deliver, a clear timeline and prompt refunds if you do not build', 'Do it but hide the refund policy', 'Do it only for small amounts'], answer: 1, explain: 'Taking money for something you will not deliver is deception. Honest pre-sales state the timeline and refund policy.' },
  { q: 'One design partner asks for a custom report format. What should you do before building it?', options: ['Build it immediately to keep them happy', 'Check whether other partners have the same need; build patterns, not one-off custom work', 'Ignore all partner feedback', 'Charge them consulting fees'], answer: 1, explain: 'Design partners guide the roadmap, but building for one partner alone creates a custom product. Look for the request across several partners.' },
]" />

## Key takeaways

- Interviews tell you about problems; **experiments measure behaviour** when a solution exists.
- Climb the **experiment ladder** from cheap (smoke test, landing page, fake door) to strong
  (pre-sales, design partners, paid pilots), starting from the **riskiest question**.
- Write an **experiment card** with a metric, a pass threshold and the decision each outcome
  triggers, before you start.
- Measure **qualified behaviour against a denominator** and follow up to get stronger evidence.
- **Never deceive**: disclose fake doors immediately, deliver or refund pre-sales, and never fake
  social proof.
- **Design partners** work best with 3–5 partners, clear mutual commitments, a defined end and
  **commercial terms agreed upfront**.
