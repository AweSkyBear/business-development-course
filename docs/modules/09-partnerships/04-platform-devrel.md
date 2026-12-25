# APIs, platforms & developer-led growth

> After this lesson you can treat an API and its documentation as a product, explain how
> developer-led (bottom-up) adoption turns into revenue, plan developer relations work that
> actually moves numbers, and measure it with activation metrics instead of vanity counts.

## Why it matters

Think about the last developer tool you adopted at work. You probably did not answer a cold email
or sit through a demo. You found it in a search result, a conference talk or a colleague's pull
request, read the docs, ran the quickstart, and had something working before anyone from that
company knew you existed. Weeks later, when your team wanted SSO and more seats, someone from sales
appeared, and the deal was already half-won.

That is **developer-led growth**, and for developer products it is often the main distribution
channel. It is also a form of business development where engineers have a natural advantage: you
know what good docs feel like, you can tell a working SDK from a marketing page, and developers
trust other developers. This lesson turns that instinct into a deliberate strategy.

## The API as a product

An API stops being plumbing and becomes a product when people outside your team build on it.
At that point it needs the same things any product needs:

| Product concern | API equivalent |
| --- | --- |
| Target user | Which developers, building what? (Keelson: frontend engineers adding flags to React, Vue, Next.js apps) |
| Onboarding | Signup → API key → first successful call, in minutes |
| UX | Consistent naming, predictable errors, good defaults, idempotency, pagination |
| Documentation | Quickstart, guides by use case, reference, changelog |
| Packaging and pricing | Free tier limits, usage-based or seat-based plans (see [Module 03](/modules/03-value/03-pricing-packaging)) |
| Reliability | Status page, SLAs for paid tiers, versioning and deprecation policy |
| Feedback loop | Usage analytics per endpoint, error rates, support tickets, community questions |

::: tip 🌉 Engineering bridge
You already judge APIs this way every day. **Developer experience is the conversion rate of your
API.** Every confusing error message, missing example or 15-step setup is a drop-off in a funnel,
exactly like a broken checkout page. Treat your quickstart the way an e-commerce team treats its
checkout: instrument it, measure drop-off at each step, and fix the worst step first.
:::

## Platform strategy

A **platform** is a product that other companies build on, so that its value grows with every
extension. Engineers sometimes call every API a platform; in business terms the test is whether
**third parties create value for your users** that you did not build. Common shapes:

| Shape | How it works | Example pattern |
| --- | --- | --- |
| **Extension platform** | Third parties build plugins or apps inside your product | IDE extensions, browser extensions, app marketplaces |
| **Integration hub** | Your product connects many others; partners build connectors | Chat tools, observability platforms |
| **Infrastructure platform** | Others build their products on your primitives | Payments, communication and cloud APIs |
| **Open-source core** | A community builds on and around an open project | Open-source SDKs, frameworks, databases |

Keelson is not a platform in the strong sense, and that is fine. It has a platform *layer*: a
public REST API, webhooks for flag changes, and open-source SDKs. That is enough for partners to
build integrations (lesson 2) and for customers to automate their release process. Claiming to be
"a platform" before third parties create value on it is a pitch-deck habit worth resisting.

## Developer-led growth: bottom-up adoption

Developer-led (or product-led) growth means individual developers adopt the product first, and
the company buys later. The typical path:

1. **Discover**: a search result, a blog post, a GitHub repo, a colleague.
2. **Try**: sign up, read the quickstart, get to a first working result (the "hello world").
3. **Activate**: use it for something real (Keelson: first flag evaluated in a production app).
4. **Spread**: invite teammates, add it to a shared repo, mention it in a design review.
5. **Convert**: the team hits a limit (seats, SSO, audit logs, support) and someone pays.
6. **Expand**: more teams, more seats, an enterprise plan.

Steps 1–4 are product and developer relations. Steps 5–6 usually need humans: a sales or BD person
who notices the signal and helps the team buy (see [Module 10](/modules/10-pipeline/04-forecasting-automation)
for turning product signals into alerts). The common mistake is to treat these as separate
worlds. The best developer companies connect them: product signals tell sales who to talk to, and
sales conversations tell product where adoption stalls.

### Product-qualified leads (PQLs)

A **PQL** is an account whose product usage suggests it is ready to buy. Define it from your data,
not from intuition. For Keelson, a first version might be:

> A workspace with **3+ active users**, **flags evaluated in a production environment** in the last
> 7 days, and **2+ of**: a pricing page visit, an SSO docs page visit, an invite that failed
> because of the seat limit.

Check the definition against history: of the workspaces that matched it last year, how many
converted? Tune until the PQL is both rare enough to act on and predictive enough to trust.

## Developer relations (DevRel)

DevRel is the function that builds trust and adoption with developers. It spans:

| Activity | What good looks like | Metric that matters |
| --- | --- | --- |
| **Docs** | A 5-minute quickstart per framework, use-case guides, honest limitations | Quickstart completion rate, docs search with no results |
| **SDKs** | Idiomatic per language, typed, small, well-versioned, open source | Installs that lead to activated workspaces |
| **Sample apps** | Real, runnable apps (a Next.js store with flags and a kill switch) | Clones, forks, activation after clone |
| **Content** | Technical blog posts that solve real problems, not product announcements | Signups and activations attributed to content |
| **Community** | Forum, Discord, GitHub Discussions where questions get good answers | Time to first answer, share answered by community |
| **Talks and events** | Conference talks and workshops with something to take home | Follow-up signups, conversations |
| **Feedback loop** | Bringing developer pain back into the roadmap | Issues fixed that came from community |

Notice the metrics column. "Twitter followers" and "GitHub stars" are easy to count and weakly
connected to revenue. Measure what happens after the attention: activation and conversion.

### A quickstart that works

The quickstart is the most valuable page you have. A structure that works:

```md
# Keelson quickstart for React (5 minutes)

1. Create a free workspace (no credit card) and copy your client key.
2. npm install @keelson/react
3. Wrap your app:  <KeelsonProvider clientKey="..."> ... </KeelsonProvider>
4. Use a flag:     const showNewCheckout = useFlag('new-checkout', false)
5. Toggle the flag in the dashboard and watch the UI change without a deploy.

Next: target 10% of users · roll back instantly · run it in CI
```

Every step has a visible result, the last step produces the "aha" moment (change without deploy),
and the "Next" links lead toward activation.

## Open source as distribution

Open-sourcing part of your product is a distribution decision, not just a philosophy. For Keelson,
open-source SDKs mean developers can read exactly what runs in their app, security teams can audit
it, and the SDK can appear in package registries and GitHub search where developers already look.
The trade-offs, covered in more depth with open-core business models in
[Module 03](/modules/03-value/02-business-models):

| You gain | You give up or take on |
| --- | --- |
| Trust, auditability, discoverability | Maintenance of public issues and pull requests |
| Contributions and integrations from the community | Some control over roadmap discussions |
| A wedge into companies that prefer open source | The risk that what you open is "enough" for many users |

A useful rule of thumb: open the parts that run in the customer's environment and benefit from
trust (SDKs, CLI, integrations); charge for the parts that teams and companies need (hosted service,
collaboration, SSO, audit logs, support).

## Metrics for developer-led growth

| Metric | Definition | Keelson example target (illustrative) |
| --- | --- | --- |
| **Time to first hello world** | Signup to first successful flag evaluation | Under 10 minutes median |
| **Activation rate** | % of new workspaces reaching the activation event within 14 days | 30% |
| **Team spread** | % of activated workspaces with 3+ users | 40% |
| **PQL rate** | % of workspaces matching the PQL definition | 5% |
| **PQL → paid conversion** | % of PQLs paying within 60 days | 25% |
| **Net revenue retention** | Expansion minus churn, by cohort | See [Module 03](/modules/03-value/04-unit-economics) |

The targets are illustrative; use your own baselines. What matters is that each metric is
connected to the next one, so you can see where the funnel leaks.

## ▶ Walkthrough

<SequencePlayer
  title="A developer goes from docs to a paying team"
  :actors="[
    { id: 'dev', label: 'Developer', icon: '🧑‍💻' },
    { id: 'docs', label: 'Keelson docs', icon: '📘' },
    { id: 'team', label: 'Their team', icon: '👥' },
    { id: 'keel', label: 'Keelson team', icon: '🤝' },
  ]"
  :steps="[
    { from: 'dev', to: 'docs', label: 'search: react feature flags', kind: 'event', say: 'A frontend developer at Acme Logistics searches for how to add feature flags to a React app and lands on a Keelson guide.' },
    { from: 'docs', to: 'dev', label: '5-minute quickstart', kind: 'res', say: 'The guide links to a five minute quickstart. No credit card, no sales call, a client key in one click.' },
    { from: 'dev', to: 'dev', label: 'first flag toggles UI, no deploy', kind: 'self', say: 'Eight minutes later the developer toggles a flag in the dashboard and sees the UI change without a deploy. That is the hello world moment.' },
    { from: 'dev', to: 'team', label: 'PR: release checkout behind a flag', say: 'The developer opens a pull request that releases a new checkout behind a flag. Reviewers see Keelson for the first time.' },
    { from: 'team', to: 'docs', label: 'two teammates sign up', kind: 'event', say: 'Two teammates join the workspace. Flags are now evaluated in production every day. The workspace is activated.' },
    { from: 'team', to: 'team', label: 'invite fails: seat limit', kind: 'error', say: 'A fourth teammate cannot be invited because the free plan has a seat limit. Someone visits the pricing page and the SSO docs.' },
    { from: 'docs', to: 'keel', label: 'PQL alert: 3 users, prod, pricing', kind: 'event', say: 'The behaviour matches the product qualified lead definition, and an alert goes to the Keelson team with the context.' },
    { from: 'keel', to: 'dev', label: 'helpful note, not a pitch', say: 'A Keelson solutions engineer sends a short note offering help with rollout targeting and answering the SSO question. No demo request.' },
    { from: 'dev', to: 'keel', label: 'we need SSO and 25 seats', kind: 'res', say: 'The developer replies that the team needs SSO and twenty five seats, and loops in their engineering manager.' },
    { label: 'Team plan: 25 seats, path to Enterprise', over: ['team', 'keel'], say: 'The team buys the Team plan. The account is flagged for Enterprise once more teams adopt, and the developer becomes the champion.' },
  ]"
/>

## Common pitfalls

::: warning Vanity metrics
Stars, followers and page views are easy to grow and weakly tied to revenue. Report activation and
conversion next to them, or not at all.
:::

::: warning A sales email at the first signup
Emailing every new signup with "Can we book 30 minutes?" teaches developers to use fake emails.
Wait for real usage signals, and lead with help, not a meeting request.
:::

::: warning Docs as an afterthought
If the quickstart is outdated or broken, all upstream DevRel work is wasted. Test the quickstart in
CI like any other code path, and assign it an owner.
:::

::: warning Calling yourself a platform too early
A platform needs third parties creating value on it. Until then, invest in a great API and a few
deep integrations rather than a partner program nobody joins.
:::

## Quiz

<Quiz :questions="[
  { q: 'Keelson DevRel reports 4,000 new GitHub stars this quarter. Signups rose 3 percent and activation fell. What is the best next step?', options: ['Celebrate the stars and repeat the campaign', 'Look at where new signups drop off between signup and first flag evaluation, and fix the worst step', 'Stop all DevRel work', 'Ask sales to call every new signup'], answer: 1, explain: 'Stars are attention, not adoption. The funnel from signup to activation shows where value is lost.' },
  { q: 'A workspace has 3 active users, evaluates flags in production daily, and someone just hit the seat limit and visited the SSO docs. What should the Keelson team do?', options: ['Nothing, product-led means no humans', 'Send a short, helpful message that addresses SSO and rollout questions, with an easy path to buy', 'Send a generic demo request', 'Restrict the free plan further'], answer: 1, explain: 'This is a product-qualified lead. A helpful, context-aware message converts better and respects how developers buy.' },
  { q: 'Which part of Keelson is the strongest candidate to open-source as a distribution play?', options: ['The billing system', 'The client SDKs that run in customer applications', 'The audit log feature for Enterprise', 'The internal sales dashboard'], answer: 1, explain: 'SDKs run in the customer environment, benefit from trust and auditability, and are discovered where developers look. Paid team features stay closed.' },
  { q: 'Time to first hello world is 35 minutes median, and most drop-off happens while configuring environments. What is the highest-leverage fix?', options: ['Write more blog posts', 'Ship a default environment and a copy-paste quickstart so the first flag works in minutes', 'Add more enterprise features', 'Lower the price'], answer: 1, explain: 'Fix the funnel where it leaks. Removing setup steps before the first success improves activation for every channel at once.' },
]" />

## Key takeaways

- An API becomes a product when outsiders build on it: it needs **onboarding, UX, docs, pricing,
  reliability and a feedback loop**.
- **Developer experience is your conversion rate**: instrument the quickstart and fix the worst step.
- Developer-led growth runs **discover → try → activate → spread → convert → expand**; humans help
  at convert and expand, triggered by **product-qualified leads**.
- DevRel (docs, SDKs, sample apps, content, community) should be measured by **activation and
  conversion**, not stars.
- **Open source** is a distribution choice: open what benefits from trust, charge for what teams need.
