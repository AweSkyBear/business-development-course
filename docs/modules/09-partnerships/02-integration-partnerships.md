# Integration & technology partnerships

> After this lesson you can explain why integrations drive retention and distribution, choose which
> integration partners to pursue, scope an integration like an engineer (auth, sync, webhooks,
> ownership), and measure whether it is working.

## Why it matters

Look at the integrations page of almost any successful SaaS product: Slack, GitHub, Jira, Vercel,
Datadog. That page is not decoration. Integrations are one of the few things that make a product
**harder to leave** and **easier to find** at the same time. A customer who has wired your product
into their CI pipeline, their chat and their observability stack has a much higher switching cost
than one who logs in to a standalone dashboard.

Integration partnerships are also where engineers have the most influence in BD. The BD person can
get a meeting with the partner. Only an engineer can say whether their API supports what you need,
whether the integration is two weeks or two quarters, and who will be paged when it breaks at 2am.

## Why integrations matter commercially

| Effect | Mechanism | How you would see it |
| --- | --- | --- |
| **Retention** | The product becomes part of a workflow; removing it breaks other things | Customers using 1+ integration churn less than those using none |
| **Distribution** | You appear in the partner's marketplace, docs, and onboarding | Signups with the partner as source |
| **Faster activation** | Users get value without manual setup | Shorter time to first meaningful action |
| **Deal velocity** | "Does it work with X?" gets a yes in the first call | Fewer lost deals with "missing integration" as reason |
| **Co-selling** | The partner's sellers bring you into their deals | Partner-influenced and partner-sourced pipeline |

The retention effect is widely observed across SaaS but varies a lot by product, so measure it in
your own data rather than quoting someone else's number. The query is simple: compare 12-month
logo retention of accounts with at least one active integration against accounts with none. Be
careful with the interpretation: committed customers are also more likely to set up integrations,
so the correlation overstates the causal effect. It is still a strong signal for where to invest.

::: tip 🌉 Engineering bridge
Integrations are **coupling**, and in BD you want it. In code, tight coupling makes systems hard to
change. In business, the same property is called switching cost. Each integration a customer turns
on is another dependency on your product in their system graph. The trade-off is the same as in
code, too: every coupling you create is one you must maintain.
:::

## Choosing integration partners

You will always have more integration requests than capacity. Rank candidates on three things:

1. **Customer overlap.** What share of your customers and best prospects already use the tool? Ask
   in onboarding ("Which CI/CD do you use?"), check signup email domains against public tech stack
   data, read lost-deal notes. For Keelson, 60% of Team-plan customers report using one of three
   CI/CD products. That is the shortlist.
2. **Ecosystem size and openness.** Does the partner have a marketplace, a partner program, a
   public API, a developer community? A huge tool with a closed API is worth less than a
   mid-sized one with a marketplace that sends traffic.
3. **Data value.** Does the integration create a use case that neither product has alone? Keelson
   plus a CI/CD tool can tie each flag change to a deploy, and automatically roll back a flag when
   a deploy fails. That is a story a customer will pay for. "Show Keelson flags in a sidebar" is not.

## Build vs partner-build vs third-party

| Option | Who builds and maintains | Good when | Risk |
| --- | --- | --- | --- |
| **You build** | Your team, on their API | The integration is core to your value | You carry maintenance and API changes forever |
| **Partner builds** | Their team, on your API | It matters more to them, or they have the expertise | Quality and priority are out of your control |
| **Joint build** | Both, with a clear boundary (each side owns its plugin/app) | Both sides need deep functionality | Coordination overhead; needs strong owners |
| **Third-party** | An integration platform (Zapier, Make, n8n) or a community developer | Long tail of low-value requests | Shallow functionality, support confusion |

A practical rule of thumb: build the top 3–5 integrations that your ICP needs yourself, make your
public API and webhooks good enough that partners and integration platforms can cover the long tail.

## Scoping an integration

This is where an engineer earns their seat at the table. Write a one-page scope before anyone
commits to a date. The workshop kit includes a template (`integration-scoping.md`); these are the
sections that matter:

| Area | Questions to answer |
| --- | --- |
| **Use cases** | Which 2–3 user stories does this serve? *"As a release manager, when a deploy fails, the flags changed in that deploy roll back automatically."* |
| **Auth** | OAuth app, API key, or a signed GitHub/GitLab-style app install? Who approves scopes? Least privilege? |
| **Data flow** | Which direction (one-way, two-way)? Which objects? Real-time or batch? Source of truth for each field? |
| **Events** | Which webhooks do we consume and emit? Signature verification, retries, idempotency keys? |
| **Limits** | Rate limits, pagination, payload sizes, sandbox availability |
| **Versioning** | How does the partner deprecate APIs? How much notice? Who watches the changelog? |
| **Ownership** | Who owns the code, the listing, the docs, the on-call? |
| **Support routing** | When a joint customer reports a bug, which team triages first? Shared escalation channel? |
| **Launch** | Beta customers, listing review, docs, announcement, success metrics |

The **ownership** row is the one that causes the most pain later. Integrations are usually built by
a motivated engineer during a partnership push and then orphaned when that engineer moves on. Six
months later the partner changes an API, the integration breaks silently, and a customer finds out
in production. Decide before launch which team owns it, the same way you would assign an owner to
a service in your service catalogue.

## Partner programs and tiers

Most platforms with an ecosystem run a partner program. The details vary, but the shape is common:

| Tier (typical names) | Typical requirements | Typical benefits |
| --- | --- | --- |
| **Registered** | Sign the program terms, publish a listing | Listing in the marketplace, sandbox access |
| **Certified / Silver** | Pass a technical review, a few joint customers | Badge, docs placement, partner newsletter |
| **Premier / Gold** | Many joint customers, certified staff, revenue thresholds | Co-selling with their account teams, co-marketing funds, roadmap briefings |

Treat the tier requirements as a roadmap: they tell you exactly what the platform values. Do not
pay for a higher tier before you have joint customers to show; the benefits only help when there is
something to amplify.

## Co-selling

Co-selling means the two companies' sales teams work specific accounts together. It is the stage
where an integration partnership starts producing revenue rather than just retention. The
mechanics:

1. **Account mapping.** Both sides compare account lists to find overlap (tools such as Crossbeam
   or Reveal do this without sharing full CRMs; a careful spreadsheet exchange under NDA also works
   for small lists). Agree up front which fields are shared and why; this is customer data.
2. **Pick target accounts.** Accounts where one side is a customer and the other is in an open deal
   are the best: the customer side can make a warm intro.
3. **Enable the sellers.** A one-page "better together" sheet: the joint use case, one customer
   story, a 3-minute demo, and who to contact.
4. **Register and attribute.** Agree how a deal counts as partner-sourced (the partner brought it)
   vs partner-influenced (the partner helped). Write it down before the first deal, not after.

A short email for the partner's account executive, once you have a mapped account:

> Subject: Contoso Retail: your CI rollout + flags
>
> Hi Dana, Contoso Retail is rolling out Shipyard CI across their frontend teams this quarter
> (I saw it in our shared account list). They are also evaluating Keelson for progressive
> delivery. Our integration lets them roll back a flag automatically when a Shipyard deploy fails,
> which is the exact incident they told us about. Would a 20-minute joint call with their platform
> lead be useful for your deal? Happy to do the prep.

## Measuring integration partnerships

| Metric | Definition | Why it matters |
| --- | --- | --- |
| **Integration adoption** | % of active accounts with the integration enabled | Is it used at all? |
| **Retention lift** | Retention of accounts with vs without it (correlation, not proof) | Is it making customers stickier? |
| **Partner-sourced pipeline** | Opportunities created from partner referrals or listings | New revenue from distribution |
| **Partner-influenced pipeline** | Open opportunities where the partner was involved | Co-selling effect |
| **Listing traffic → signups** | Visits to your marketplace listing that become accounts | Distribution through their ecosystem |
| **Support load** | Tickets tagged with the integration | The hidden cost side |

## ▶ Walkthrough

<SequencePlayer
  title="Keelson x Shipyard CI: an integration from idea to launch"
  :actors="[
    { id: 'eng', label: 'Keelson eng', icon: '🧑‍💻' },
    { id: 'bd', label: 'Keelson BD', icon: '🤝' },
    { id: 'partner', label: 'Shipyard PM', icon: '🚢' },
    { id: 'cust', label: 'Beta customer', icon: '🛒' },
  ]"
  :steps="[
    { from: 'cust', to: 'bd', label: 'lost deal: no CI integration', kind: 'error', say: 'It starts with a lost deal. A prospect chose a competitor because it rolled back flags when their CI deploy failed, and Keelson could not.' },
    { from: 'bd', to: 'eng', label: 'which CI tools do customers use?', say: 'BD asks engineering for data instead of opinions. Onboarding answers show that a third of Team plan customers use Shipyard CI.' },
    { from: 'bd', to: 'partner', label: 'intro: joint use case', say: 'BD contacts the Shipyard partner manager with one specific joint use case: automatic flag rollback on a failed deploy.' },
    { from: 'partner', to: 'bd', label: 'yes: we lose deals on this too', kind: 'res', say: 'Shipyard is interested. Their customers ask for safer frontend releases, and they have no feature flag story.' },
    { from: 'eng', to: 'partner', label: 'scoping call: auth, webhooks', say: 'The engineer runs the scoping call. Shipyard offers a signed app install and deploy webhooks with retries. Keelson will consume deploy events and call its own flag API.' },
    { label: 'scope doc: Keelson owns the app', over: ['eng', 'partner'], say: 'The one page scope says Keelson builds and owns the Shipyard app, Shipyard reviews the listing, and joint bugs go to a shared escalation channel.' },
    { from: 'eng', to: 'eng', label: 'build: verify signatures, idempotency', kind: 'self', say: 'The build takes three weeks. The engineer verifies webhook signatures and stores event ids so a retried webhook never rolls back twice.' },
    { from: 'eng', to: 'cust', label: 'private beta with 5 customers', say: 'Five existing customers who use Shipyard join a private beta. Two of them find an edge case with monorepos, which gets fixed before launch.' },
    { from: 'cust', to: 'eng', label: 'beta feedback: it saved an incident', kind: 'res', say: 'One beta customer reports that a bad deploy was rolled back automatically within a minute. That becomes the launch story.' },
    { from: 'partner', to: 'bd', label: 'listing approved, joint blog post', kind: 'event', say: 'Shipyard approves the marketplace listing and co-publishes a technical blog post written by the two engineers.' },
    { from: 'bd', to: 'partner', label: 'co-sell: 12 mapped accounts', say: 'BD and Shipyard map accounts and find twelve where one side is a customer and the other has an open deal.' },
    { label: 'metrics: adoption, sourced pipeline', over: ['eng', 'bd', 'partner'], say: 'After one quarter they review adoption, listing signups, sourced pipeline and support tickets, and agree on the next joint feature.' },
  ]"
/>

## Common pitfalls

::: warning Building for the partner's roadmap, not your customers
"Their VP wants an integration" is not a use case. Start from your customers' workflow and lost
deals. If no customer asked for it, the integration will have no users.
:::

::: warning Orphaned integrations
An integration without an owner breaks silently when the partner changes their API. Assign an
owning team, put the partner's changelog in someone's feed, and add a synthetic check that runs
the integration end to end daily.
:::

::: warning Sharing CRM data carelessly
Account mapping involves customer data. Share only what is needed (account name or domain, status),
under an agreement, and never personal contact details without a legal basis. See the privacy notes
in [Module 10](/modules/10-pipeline/03-crm-hygiene).
:::

::: warning Launching without a story
A listing with no use case, no demo and no customer quote gets no traffic. Launch with one concrete
"before and after" story, ideally from a beta customer.
:::

## Quiz

<Quiz :questions="[
  { q: 'Keelson has capacity for one new integration this quarter. Candidate A is a huge chat tool with no marketplace and 10 percent customer overlap. Candidate B is a CI/CD tool with a marketplace, deploy webhooks and 35 percent overlap. Which should you prioritise and why?', options: ['A, because it has more users overall', 'B, because overlap, an open ecosystem and a joint use case all point to it', 'Neither, integrations do not matter commercially', 'Both at half quality'], answer: 1, explain: 'Customer overlap, ecosystem openness and data value all favour B. Total user count does not matter if those users are not your ICP.' },
  { q: 'Six months after launch, a joint customer reports that automatic rollbacks stopped working. Nobody knows who maintains the integration. What should have been in the scope document?', options: ['A bigger launch budget', 'A named owning team, a changelog watcher and a support routing rule', 'A longer list of features', 'A clause that the partner never changes their API'], answer: 1, explain: 'Ownership and support routing are the parts of an integration scope that prevent silent breakage. Partners will change their APIs; plan for it.' },
  { q: 'An analyst shows that accounts with the CI integration retain much better than accounts without it, and proposes telling the board that the integration causes retention. What is the most honest framing?', options: ['The integration causes retention, full stop', 'There is a strong correlation, but committed customers also adopt more integrations, so the causal effect is probably smaller', 'Retention data is meaningless', 'Only partner-sourced revenue matters'], answer: 1, explain: 'Selection bias is real here. The correlation is a useful signal for investment, but present it as correlation, ideally with a cohort or before-and-after comparison.' },
  { q: 'Shipyard deploy webhooks are delivered at least once, with retries. What must the Keelson handler do to avoid rolling back a flag twice?', options: ['Ignore all retries', 'Store each event id and skip events it has already processed', 'Ask Shipyard to turn off retries', 'Roll back on every event, it does not matter'], answer: 1, explain: 'At-least-once delivery requires idempotent handling. Storing processed event ids is the standard pattern.' },
]" />

## Key takeaways

- Integrations increase **switching cost** and **distribution** at the same time; measure retention
  lift in your own data and present it as correlation.
- Choose partners by **customer overlap, ecosystem openness and the joint use case**, not by the
  partner's size.
- Decide **build, partner-build, joint build or third-party** per integration; build the few that
  are core yourself and let a good public API cover the long tail.
- Scope like an engineer: **auth, data flow, events, limits, versioning, ownership, support routing**.
- Co-selling turns an integration into pipeline: **map accounts, enable sellers, agree attribution
  before the first deal**.
