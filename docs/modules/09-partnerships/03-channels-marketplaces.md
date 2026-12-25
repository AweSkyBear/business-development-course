# Channels, resellers & cloud marketplaces

> After this lesson you can explain how resellers, distributors, VARs, MSPs and system integrators
> make money, avoid the most common channel conflicts, and walk a customer through buying your
> product on a cloud marketplace with a private offer.

## Why it matters

A procurement manager at Fabrikam Bank tells your champion: *"We are not onboarding a new vendor
this year. If it is on the AWS Marketplace, we can buy it against our commitment. Otherwise it goes
through our reseller."* Your champion forwards this to you with one line: *"Is that possible?"*

This is how many enterprise deals actually close. The software is chosen by engineers, but the
money moves through someone else: a reseller who holds the customer's purchasing relationship, a
managed service provider who runs the infrastructure, or a cloud provider whose marketplace lets
the customer use budget that is already approved. If you do not understand these routes, you will
lose deals that were technically won.

## The channel landscape

"Channel" means any third party that sells, delivers or bills your product to a customer.

| Type | What they do | How they make money | Typical fit |
| --- | --- | --- | --- |
| **Reseller** | Buys your product and resells it, often on their paper | Margin between their buy and sell price | Customers that buy everything through a preferred supplier |
| **Distributor** | Wholesales to many resellers; handles logistics, credit, contracts | Small margin on high volume | Vendors that need hundreds of resellers in many countries |
| **VAR** (value-added reseller) | Resells plus adds services: setup, integration, training | Margin plus services revenue | Products that need implementation help |
| **MSP** (managed service provider) | Runs IT or infrastructure for customers, bundles your product in a managed service | Recurring service fees; your product is a cost line | SMB and mid-market customers that outsource operations |
| **SI** (system integrator) | Delivers large projects (migrations, platforms); recommends the tools | Project fees; sometimes referral fees or resale margin | Large enterprises, complex transformations |

In practice the boundaries blur: a large SI might also resell, and many VARs also run managed
services. What matters for you is the question in the last column: **does this route reach
customers you cannot reach directly, at a cost lower than direct sales?**

## Margins and discounts

Channel partners need margin to justify the work. Some rules of thumb (they vary widely by
industry, region and program, so treat them as starting points for conversation, not facts):

| Partner role | Typical discount off list (rule of thumb) |
| --- | --- |
| Referral only (no resale) | 10–20% of first-year contract value as a fee |
| Reseller, fulfilment only | 10–20% |
| VAR, with real pre-sales and implementation work | 20–35% |
| Distributor | A few points on top of the reseller margin |

Work the numbers before you agree. Say Keelson sells a $48,000/year Enterprise contract directly.
Through a VAR at a 25% discount, Keelson receives $36,000. That only makes sense if:

- the VAR brings deals you would not have won (sourced, not just transacted), or
- your cost of selling directly (sales time, a long procurement onboarding) is higher than $12,000
  for that deal.

Connect this to the CAC numbers from [Module 03](/modules/03-value/04-unit-economics): channel
margin is a customer acquisition cost paid on every deal, including renewals if the contract says
so. Negotiate whether the margin applies to renewals and expansions, or only to the first term.

::: tip 🌉 Engineering bridge
A channel is a **proxy in front of your service**. It adds reach (more clients can call you),
handles some concerns for you (billing, procurement, local presence), and adds latency and a cost
per request (margin). Like any proxy, it needs routing rules so that two paths do not handle the
same request: that is deal registration.
:::

## Deal registration and channel conflict

**Channel conflict** happens when two sellers chase the same customer: your direct team and a
reseller, or two resellers against each other. The customer gets two quotes, prices collapse, and
the partner who did the work loses to the one who undercut. Partners who get burned once stop
bringing you deals.

**Deal registration** is the standard fix. A partner registers an opportunity (customer, scope,
expected value) in your partner portal or CRM. If approved, the partner gets protection for a set
period (commonly 60–120 days) and usually a better discount. Your direct team does not compete for
that deal.

Write down **rules of engagement** before the first conflict:

| Situation | Rule (example) |
| --- | --- |
| Partner registers a new account nobody is working | Approve; partner owns it for 90 days |
| Direct team already has an open opportunity | Reject registration; offer partner a services role |
| Customer explicitly asks to buy through a specific reseller | Customer choice wins; direct team gets compensated or credited |
| Two partners register the same account | First complete registration wins; the other is told within 2 business days |
| Renewal of a partner-sourced deal | Stays with the partner if they remain active on the account |

The single most effective anti-conflict measure is internal: **pay your direct sellers the same (or
almost the same) on partner deals in their territory**. If your sellers lose commission when a
partner closes, they will fight the partner, whatever the policy says.

## Cloud marketplaces

The three large cloud marketplaces (AWS Marketplace, Microsoft Azure Marketplace and Google Cloud
Marketplace) let customers buy third-party software through their cloud account. For a vendor,
the main reasons to list are:

- **Procurement shortcut.** The cloud provider is already an approved vendor. Buying through it can
  avoid a new vendor onboarding, which can take months at a bank or hospital.
- **Committed spend drawdown.** Many large customers have committed to spend a certain amount with
  a cloud provider over several years. Depending on the provider's current rules and the
  customer's agreement, marketplace purchases of eligible products may count toward that
  commitment. For a buyer, that can turn your product from "new budget" into "budget we have
  already committed".
- **Consolidated billing.** The charge appears on the cloud bill.
- **Co-selling.** The providers run programs that connect vendors with their own account teams,
  typically with eligibility requirements.

How it works at a high level:

1. **Listing.** You publish a product listing: public pricing (per seat, usage, or contract), terms
   (often a standard contract template the provider offers, or your own EULA), and technical
   integration for provisioning and metering. For SaaS this usually means handling a signup
   redirect from the marketplace and reporting usage or entitlement through the provider's API.
2. **Private offer.** For enterprise deals you create a **private offer**: custom price, term and
   payment schedule for one specific customer account, which the customer accepts in their
   console. This is how most negotiated enterprise marketplace deals transact.
3. **Fees.** The marketplace keeps a percentage of the transaction. Providers have changed and
   tiered these fees over the years, so **check the current published fee schedule** before you
   model a deal; do not rely on a number from a blog post.
4. **Payout.** The provider collects from the customer and pays you, minus the fee.

::: warning Check current terms
Marketplace rules (fees, eligibility for committed-spend drawdown, co-sell program requirements,
supported contract types) change regularly and differ between AWS, Azure and Google Cloud. Read the
provider's current seller documentation, and talk to their partner team, before promising a
customer anything specific.
:::

Engineering work for a SaaS listing typically includes: an endpoint that receives the marketplace
signup token and links it to a Keelson organisation, a job that reports usage or checks
entitlements, and handling of subscription events (cancelled, changed, expired). It is usually a
few weeks of work, plus ongoing maintenance. Scope it with the template from
[lesson 2](/modules/09-partnerships/02-integration-partnerships).

## App marketplaces

App marketplaces are different: they are distribution inside another product's user base, not a
procurement route. Examples include the **Shopify App Store**, **Salesforce AppExchange**, the
**Slack Marketplace** and the **Atlassian Marketplace**. Each has its own review process, listing
rules, billing options and revenue share, and each publishes its current terms for developers.

| Question | Why it matters |
| --- | --- |
| Do our ICP customers live in this platform? | A Slack app helps Keelson only if release conversations happen in Slack |
| Does the marketplace handle billing, or do we? | Affects pricing, revenue share and who owns the customer relationship |
| What does review and security assessment require? | Some reviews take weeks and need security documentation |
| How do users discover apps there? | Search ranking, categories, reviews: marketplace SEO is real work |

For Keelson, a Slack app that posts flag changes and lets a release manager toggle a kill switch
from a channel is a reasonable bet. A Shopify app is not: Shopify merchants are not frontend
platform teams.

## ▶ Walkthrough

<SequencePlayer
  title="A deal transacted through a cloud marketplace private offer"
  :actors="[
    { id: 'champ', label: 'Fabrikam eng', icon: '🙋' },
    { id: 'proc', label: 'Procurement', icon: '📋' },
    { id: 'you', label: 'Keelson', icon: '🧑‍💻' },
    { id: 'cloud', label: 'Marketplace', icon: '☁️' },
  ]"
  :steps="[
    { from: 'champ', to: 'you', label: 'POC passed, ready to buy', kind: 'res', say: 'The Fabrikam Bank platform team finished a successful proof of concept. They want Keelson Enterprise for 200 engineers.' },
    { from: 'proc', to: 'champ', label: 'no new vendors this year', kind: 'error', say: 'Procurement blocks it. Onboarding a new vendor takes four months, and the bank has frozen new vendors this year.' },
    { from: 'champ', to: 'proc', label: 'can we buy via our cloud account?', say: 'The champion asks whether they can buy through the cloud marketplace, since the cloud provider is already an approved vendor.' },
    { from: 'proc', to: 'champ', label: 'yes, if it counts toward commit', kind: 'res', say: 'Procurement says yes, and prefers it if the purchase is eligible to count toward their existing cloud commitment.' },
    { from: 'you', to: 'cloud', label: 'check eligibility and fee terms', kind: 'self', say: 'Keelson checks the current marketplace terms: the listing is eligible, and the current fee is modelled into the deal price before quoting.' },
    { from: 'you', to: 'cloud', label: 'create private offer: 3-year, annual', say: 'Keelson creates a private offer for the bank account: the negotiated price, a three year term billed annually, and the agreed contract terms attached.' },
    { from: 'cloud', to: 'proc', label: 'offer appears in console', kind: 'event', say: 'The private offer appears in the cloud console of the bank. Procurement reviews it alongside the contract terms.' },
    { from: 'proc', to: 'cloud', label: 'accept offer', kind: 'res', say: 'Procurement accepts. No new vendor record is needed, and the charge lands on the cloud bill.' },
    { from: 'cloud', to: 'you', label: 'subscription event + signup token', kind: 'event', say: 'The marketplace sends a subscription event to Keelson. The provisioning endpoint links the purchase to a new Keelson organisation.' },
    { from: 'you', to: 'champ', label: 'org provisioned, SSO setup call', say: 'The champion receives access the same day, and the onboarding starts with an SSO setup call.' },
    { label: 'deal tagged: marketplace, partner-influenced', over: ['you', 'cloud'], say: 'In the CRM the deal is tagged as a marketplace transaction, so finance can reconcile payouts and BD can report marketplace revenue.' },
  ]"
/>

## Common pitfalls

::: warning Recruiting partners before you can sell yourself
Resellers sell what is easy to sell. If your own team cannot close deals repeatably, partners will
not either; they will just stop returning calls. Build the direct playbook first, then hand it to
partners.
:::

::: warning Margin that never ends
A 25% discount that silently applies to every renewal for every year is very expensive. Decide
explicitly how margin works on renewals and expansions.
:::

::: warning Quoting marketplace terms from memory
Fees and drawdown eligibility change. Promising a bank that "it will count toward your commit"
without checking current terms can blow up a deal at the last step.
:::

::: warning Listing and walking away
A marketplace listing without usage, reviews, co-selling or a reason to buy there gets nothing.
Treat a listing as a launch, with a plan and metrics, not as a checkbox.
:::

## Quiz

<Quiz :questions="[
  { q: 'A VAR proposes reselling Keelson Enterprise at a 30 percent discount. Your average direct deal is $48,000 and your direct cost of sale per deal is about $8,000. When does this make sense?', options: ['Always, more channels are always better', 'When the VAR brings deals you would not have won directly, not just transacts deals you already had', 'Never, discounts are always bad', 'Only if the VAR also gets a referral fee'], answer: 1, explain: 'A 30 percent margin costs $14,400 per deal, more than your direct cost of sale. It pays off when the partner sources new deals or reaches customers you cannot reach.' },
  { q: 'Your direct seller and a reseller both show up at Contoso Retail with different quotes. The reseller registered the deal three weeks ago. What should happen?', options: ['Whoever offers the lower price wins', 'The registration is honoured, the direct seller steps back, and the seller is credited according to the rules of engagement', 'Both continue and let the customer decide', 'Cancel the reseller agreement'], answer: 1, explain: 'Deal registration only works if it is honoured. Crediting the direct seller removes the incentive to fight partners.' },
  { q: 'A bank says it will only buy through its cloud marketplace and wants the purchase to count toward its cloud commitment. What do you do before quoting?', options: ['Promise it will count, it usually does', 'Check the current marketplace rules for eligibility and fees, and model the fee into the private offer', 'Refuse, marketplaces are only for small customers', 'Send them a credit card payment link instead'], answer: 1, explain: 'Eligibility and fees change and differ between providers. Check current terms, then build the private offer with the fee already priced in.' },
  { q: 'Keelson considers listing on an app marketplace whose users are mostly online store owners. What is the key question?', options: ['How much the listing costs', 'Whether our ICP, frontend platform teams, actually lives in that platform', 'How many apps are already listed', 'Whether the logo looks good in the store'], answer: 1, explain: 'App marketplaces are distribution inside another user base. If that user base is not your ICP, the listing will not produce customers.' },
]" />

## Key takeaways

- **Channels** (resellers, distributors, VARs, MSPs, SIs) reach customers and procurement routes you
  cannot, in exchange for **margin**: treat margin as a CAC and model it per deal.
- **Deal registration** and written **rules of engagement** prevent channel conflict; paying your
  direct sellers on partner deals prevents most of the rest.
- **Cloud marketplaces** are a procurement shortcut; **private offers** carry negotiated enterprise
  deals, and **committed-spend drawdown** can turn your product into already-approved budget.
- Marketplace **fees and eligibility change**: always check current provider terms before quoting.
- **App marketplaces** are distribution, not procurement: list where your ICP already works.
