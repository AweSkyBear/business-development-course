# Solution design & technical proposals

> After this lesson you can turn a customer's requirements list into an architecture, an
> integration diagram, a sized estimate and a short technical proposal, including the parts where
> the honest answer is "not in the product".

## Why it matters

Contoso Retail sends over a spreadsheet: 47 requirements for a feature-flag platform, from "must
support React and React Native" to "must integrate with our in-house experimentation service" to
"must run in our EU region". The account executive asks you: *"Can we do this? And can you put
together something we can send them by Friday?"*

This is **solution design** in a sales context. It is the same skill as writing a design doc for
your own team, with two differences. First, the audience includes non-engineers who need to
understand the shape of the solution and its cost. Second, every claim you make can end up in a
contract. A good solution proposal makes the customer confident, makes the deal's scope explicit,
and protects your engineering team from promises nobody can keep.

## From requirements to architecture

Customer requirement lists mix real needs, wishes, copied-over items from a previous vendor's
contract, and solutions disguised as requirements. Your first job is triage.

**Step 1: Classify every requirement.** Use MoSCoW (must, should, could, won't) together with the
customer, not alone. A "must" needs a reason: *"What happens if this is not there on day one?"*

**Step 2: Find the problem behind the solution.** "Must integrate with our in-house experimentation
service" may really mean "experiment results must stay in our data warehouse". The second is easier
to satisfy (a data export) than the first (a custom integration).

**Step 3: Separate functional from non-functional requirements.** Non-functional ones (latency,
availability, data residency, scale, security) usually decide the architecture.

**Step 4: Map each requirement to a fit level.**

| Fit | Meaning | Example for Contoso |
| --- | --- | --- |
| **Native** | The product does it today, as configured | React SDK, percentage rollouts, audit log |
| **Configured** | Product does it with setup or a documented pattern | EU data residency via the EU region; SSO via SAML |
| **Integrated** | Needs an integration using public APIs or webhooks | Stream flag events to their Snowflake via webhook and a small connector |
| **Partner** | A partner or open-source tool covers it | Terraform provider maintained by the community |
| **Custom** | Needs engineering work not on the roadmap | Native plugin inside their in-house experimentation service |
| **Gap** | Not possible, not planned | On-premise, air-gapped deployment |

A healthy proposal is mostly native and configured, with a few integrated items and clearly labelled
gaps. If more than a handful of "musts" are custom, rule of thumb: you are designing a services
project, not selling a product. Qualify accordingly.

::: tip 🌉 Engineering bridge
This is **requirements engineering** plus a **fit-gap analysis**, the same thing you do when
evaluating whether a library fits your use case. "Native, configured, integrated, custom, gap" is
the vendor-side version of "works out of the box, needs config, needs a wrapper, needs a fork,
cannot use it".
:::

## Reference architectures

Do not design from a blank page every time. A **reference architecture** is a reusable, approved
diagram for a common deployment pattern, with known performance and security characteristics. For
Keelson you might maintain three:

1. **SPA with client-side SDK:** browser SDK fetches a ruleset from the Keelson edge CDN, evaluates
   locally, falls back to coded defaults.
2. **Server-side rendering:** Node SDK in the SSR layer streams ruleset updates and evaluates per
   request, so no flags leak to the client.
3. **Regulated enterprise:** EU region, SSO via SAML, SCIM provisioning, audit log streamed to the
   customer's SIEM, relay proxy inside the customer VPC so browsers never call Keelson directly.

Start from the closest reference, then mark the deltas. Customers trust a design that "is how 30
other retailers run it, plus two changes for you" more than a bespoke diagram.

## Integration diagrams

One diagram does most of the work in a proposal. Keep it to one page and show: the customer's
systems (in their terms), your product, each data flow with direction and what data moves, trust
boundaries (their network vs yours), and the auth method on each connection.

```text
 [Contoso web app (React)] --SDK, ruleset over HTTPS--> [Keelson relay proxy (Contoso VPC)]
 [Contoso SSR (Node)]      --SDK stream----------------> [Keelson relay proxy]
 [Keelson relay proxy]     --outbound only, API key----> [Keelson EU region]
 [Contoso Okta]            --SAML SSO, SCIM-----------> [Keelson EU region]
 [Keelson EU region]       --webhook: flag events-----> [Contoso connector] --> [Snowflake]
 Trust boundary: no end-user PII leaves Contoso; flag keys and user IDs hashed at the SDK
```

Security reviewers and architects will read this diagram more carefully than any other page. Label
every arrow.

## Sizing and estimates

Two kinds of sizing appear in proposals: **capacity** (will it handle the load, what plan tier) and
**effort** (how long will implementation take, who does what).

Capacity example for Contoso: 2.5 million monthly active users, 180 engineers, 400 flags. Keelson
local evaluation means flag checks do not hit the network, so the load is ruleset updates and event
volume. Enterprise plan covers 200 seats; at 180 engineers they fit with growth headroom.

Effort example, given as ranges with assumptions:

| Workstream | Estimate | Owner | Assumption |
| --- | --- | --- | --- |
| SSO + SCIM setup | 1–2 days | Contoso IT + Keelson SE | Okta admin available in week 1 |
| Relay proxy in VPC | 2–4 days | Contoso platform | Helm chart used as-is |
| SDK in web app + SSR | 1–2 weeks | Contoso frontend | Two pilot squads first |
| Snowflake connector | 3–5 days | Contoso data eng | Uses documented webhook schema |
| Migration of 120 existing toggles | 2–3 weeks | Contoso squads | Using Keelson import script |

**Always give ranges and write down the assumptions.** An estimate without assumptions becomes a
commitment the moment it enters a sales document. Use the same discipline you use for sprint
estimates, then be more conservative, because you do not control the customer's team.

## Custom work vs product roadmap

When a requirement is custom or a gap, you have four honest options:

1. **Reframe** to the underlying need, which the product may already meet ("results in your
   warehouse" via webhook).
2. **Partner or workaround** with clear ownership.
3. **Roadmap**, only if it is actually committed, with a date range from product management, and
   ideally not as a contractual obligation.
4. **Paid custom work**, scoped in a statement of work (Module 8), with a clear maintenance owner.

Never promise a roadmap item to win a deal without product management's agreement. "It is on the
roadmap" is heard as "it will ship before you need it".

## Saying no gracefully

You will say no to feature requests. Done well, it increases trust. A script:

> *"Thanks for being specific about this. Today Keelson does not run on-premise, and it is not on
> our roadmap for this year. I would rather tell you now than have it surface in your security
> review. What is driving the on-premise requirement? If it is about data leaving your network,
> the relay proxy keeps all end-user data inside your VPC, and I can show you exactly what crosses
> the boundary. If it is a hard policy, we may not be the right fit for this project, and I would
> rather we both know that early."*

The structure: thank, state the fact plainly, explain why you are saying it now, explore the need
behind it, offer the closest honest alternative, and accept that it may be a disqualifier.

## The technical proposal document

Keep it to 4–8 pages. Long proposals are not read; they are skimmed for risks.

| Section | Contents |
| --- | --- |
| 1. Summary | Their goals, the proposed solution in three sentences, key outcomes |
| 2. Requirements fit | Table of musts and shoulds with fit level and notes |
| 3. Architecture | Reference architecture used, integration diagram, data flows, trust boundaries |
| 4. Security and compliance | Summary plus links to trust center, SOC 2, DPA (see lesson 4) |
| 5. Implementation plan | Phases, estimates with ranges, owners on both sides, assumptions |
| 6. Gaps and alternatives | Honest list, with workaround or roadmap status |
| 7. Plan and pricing | Tier and seats; commercials usually in a separate proposal (Module 8) |
| 8. Next steps | Decision process, dates, who does what |

## ▶ Walkthrough

<SequencePlayer
  title="From Contoso requirements to a solution proposal"
  :actors="[
    { id: 'cust', label: 'Contoso arch', icon: '🏗️' },
    { id: 'you', label: 'You (SE)', icon: '🧑‍💻' },
    { id: 'pm', label: 'Keelson PM', icon: '🗺️' },
    { id: 'ae', label: 'Account exec', icon: '🤝' },
  ]"
  :steps="[
    { from: 'cust', to: 'you', label: '47 requirements spreadsheet', say: 'Contoso sends a spreadsheet of forty seven requirements, mixing real needs, wishes and items copied from an old vendor contract.' },
    { from: 'you', to: 'cust', label: 'triage call: why is this a must?', say: 'Instead of answering line by line, you book a short call and ask why each must is a must. Eleven drop to should or could.' },
    { from: 'cust', to: 'you', label: 'real need: data in Snowflake', kind: 'res', say: 'The custom experimentation integration turns out to mean experiment data must land in their warehouse. That is an integration, not custom work.' },
    { from: 'you', to: 'you', label: 'fit-gap: native to gap', kind: 'self', say: 'You classify every requirement as native, configured, integrated, partner, custom or gap. One hard gap remains: an on-premise option for a single legacy store system.' },
    { from: 'you', to: 'pm', label: 'is on-prem on the roadmap?', say: 'You check with product management rather than guessing. The answer is no, not this year.' },
    { from: 'pm', to: 'you', label: 'no; relay proxy may cover it', kind: 'res', say: 'The PM suggests the relay proxy, which keeps all end user data inside the customer network, might satisfy the underlying policy.' },
    { from: 'you', to: 'you', label: 'diagram + estimate with ranges', kind: 'self', say: 'You start from the regulated enterprise reference architecture, draw the integration diagram with trust boundaries, and estimate each workstream as a range with assumptions.' },
    { from: 'you', to: 'ae', label: 'review: no unapproved promises', say: 'The account executive reviews the draft. You remove a sentence implying a roadmap date that product never committed to.' },
    { from: 'you', to: 'cust', label: '6-page proposal + honest gap', say: 'You send a six page proposal. The on-premise gap is stated plainly on page five, with the relay proxy as the closest alternative.' },
    { from: 'cust', to: 'you', label: 'gap acceptable; next: security', kind: 'res', say: 'The architect replies that the relay proxy meets their policy, and that flagging the gap early made the proposal more credible. Next stop: the security review.' },
  ]"
/>

## Common pitfalls

::: warning Answering every line as written
Requirement lists contain solutions disguised as needs. Ask why before you design, or you will
propose custom work for problems the product already solves.
:::

::: warning Estimates without assumptions
"Implementation takes two weeks" becomes a contractual expectation. "One to two weeks, assuming two
squads and an Okta admin in week one" is an estimate.
:::

::: warning Roadmap promises to close a deal
A roadmap mention that was not approved by product management is a promise your team did not make.
It ends in either a broken commitment or a rushed feature.
:::

::: warning Hiding the gaps
Gaps found by the customer's security team in month three destroy trust. Gaps you disclose in the
proposal often build it.
:::

## Quiz

<Quiz :questions="[
  { q: 'A requirement says Must integrate natively with our in-house experimentation service. What should you do first?', options: ['Estimate the custom integration', 'Mark it as a gap', 'Ask what outcome the integration is meant to achieve', 'Promise it for next quarter'], answer: 2, explain: 'Requirements are often solutions in disguise. The underlying need (results in the warehouse) may be met by a standard webhook or export.' },
  { q: 'Which effort estimate belongs in a technical proposal?', options: ['Two weeks', 'Two weeks, guaranteed', 'One to two weeks, assuming two pilot squads and SSO admin access in week one', 'As soon as possible'], answer: 2, explain: 'Ranges with written assumptions communicate uncertainty and protect both sides when conditions change.' },
  { q: 'A prospect asks if a feature is on the roadmap. Product management has not committed to it. What do you say?', options: ['Yes, it is coming soon', 'It is not committed today; here is what we can do now, and I can share your use case with product', 'Ignore the question', 'Promise it in the contract to secure the deal'], answer: 1, explain: 'Honest, non-committal answers protect your team. Sharing the use case with product is a real action you can promise.' },
  { q: 'More than half of a prospects must-have requirements are classified as custom. What does this most likely indicate?', options: ['A great deal that needs a bigger discount', 'A services project disguised as a product sale; re-qualify the fit', 'That you should hide the custom items in the proposal', 'That the reference architecture is wrong'], answer: 1, explain: 'Mostly custom requirements mean poor product fit. Re-qualify, reframe, or scope paid custom work explicitly.' },
]" />

## Key takeaways

- Triage requirements with the customer: **why is this a must?** Find the need behind each
  solution.
- Classify each requirement as **native, configured, integrated, partner, custom or gap**.
- Start from a **reference architecture** and draw one labelled **integration diagram** with trust
  boundaries.
- Give **ranges with assumptions** for every estimate; never promise unapproved roadmap items.
- **Say no gracefully**: state the fact, explore the need, offer the closest honest alternative.
- Keep the proposal to **4–8 pages**, with gaps stated plainly.
