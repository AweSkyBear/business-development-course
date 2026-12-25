# CRM as a database: hygiene & data model

> After this lesson you can model a CRM as a relational database, decide which fields are
> required at which stage, keep the data clean (deduplication, naming, validation), pick a CRM
> that fits your stage, and handle personal data responsibly.

## Why it matters

You are asked to answer a simple question: *"How many deals did we win from companies that came
through the Shipyard integration last quarter?"* You open the CRM. Contoso Retail exists three
times (*Contoso*, *Contoso Retail Inc.*, *contoso.com*). Half the opportunities have no source.
Some contacts are attached to the wrong company. Deal amounts are a mix of monthly and annual
values. The question takes two days and the answer is still a guess.

A CRM (customer relationship management system) is a database with a sales-friendly UI. Every
problem you have seen in production databases appears in CRMs too, usually worse, because the
people entering data are busy, the schema was clicked together over years, and nobody owns
data quality. Engineers can fix this, and the payoff is large: every number in
[lesson 2](/modules/10-pipeline/02-funnel-math) and [lesson 4](/modules/10-pipeline/04-forecasting-automation)
depends on it.

## The core data model

Almost every B2B CRM, from HubSpot and Salesforce to a well-built spreadsheet, uses the same four
core entities:

| Entity | One row is | Key fields | Relationships |
| --- | --- | --- | --- |
| **Account** (company) | An organisation you sell to or partner with | `id`, `name`, `domain` (natural key), industry, size, owner, ICP tier | has many contacts, opportunities |
| **Contact** (person) | A human at an account | `id`, `account_id`, name, email, role/persona, consent status | belongs to an account; participates in opportunities and activities |
| **Opportunity** (deal) | One potential sale with an amount and a stage | `id`, `account_id`, name, stage, amount (ACV), close date, source, owner, next step, next step date | belongs to an account; has contact roles and activities |
| **Activity** | Something that happened: email, call, meeting, note, task | `id`, type, timestamp, owner, `contact_id`, `opportunity_id`, summary | belongs to a contact and/or opportunity |

As a text ER diagram:

```text
ACCOUNT 1 ──── * CONTACT
   │                │
   1                * (via OPPORTUNITY_CONTACT_ROLE: champion, economic buyer, technical evaluator)
   │                │
   * OPPORTUNITY * ─┘
         │
         1
         │
         * ACTIVITY (also linked to CONTACT)
```

Two details matter more than they look:

- **Opportunity contact roles** is a join table. One person can be the champion on one deal and a
  technical evaluator on another. The buying committee from
  [Module 02](/modules/02-markets/02-personas-buying-committee) lives here.
- **Stage history** is a separate, append-only table (`opportunity_id`, `from_stage`, `to_stage`,
  `changed_at`, `changed_by`). Without it you cannot compute stage conversion, aging or velocity.
  Most CRMs keep it automatically; in a spreadsheet you must add it.

::: tip 🌉 Engineering bridge
Treat the CRM like any production database. **Accounts need a unique natural key** (the primary
web domain works well) to prevent duplicates. **Required fields are NOT NULL constraints**, ideally
applied per stage. **Picklists are enums**: a free-text "source" field produces 40 spellings of
"LinkedIn". **Stage history is an event log**: never update it in place. And the amount field needs
a documented unit, the same way you would never store money without a currency.
:::

## Required fields by stage

Requiring everything up front makes people enter junk. Requiring nothing makes reporting
impossible. Require fields when they become knowable, tied to the stage guards from
[lesson 1](/modules/10-pipeline/01-pipeline-stages):

| Field | Required from | Type / rule |
| --- | --- | --- |
| Account domain | Account creation | Lowercase, no `www.`, unique |
| Opportunity source | Qualified | Picklist: outbound, inbound, PQL, partner, referral, event |
| Next step + next step date | Qualified | Date must be in the future |
| Pain (in their words) | Qualified | Text, 1–3 sentences |
| Economic buyer (contact role) | Discovery exit | At least one contact with that role |
| Amount (ACV, USD, annual) | Discovery exit | Number; annual recurring value only |
| Close date | Discovery exit | Date; changes are logged |
| POC success criteria | Solution exit | Link or text |
| Loss reason | Closed lost | Picklist: no decision, price, competitor, missing feature, timing, bad fit |

Most CRMs let you enforce these as stage validation rules. If yours does not, a weekly report of
violations does the job.

## Data quality: dedupe, normalise, validate

### Naming conventions

Consistent names make lists scannable and searches reliable:

| Object | Convention | Example |
| --- | --- | --- |
| Account | Legal or common name, no suffixes | `Contoso Retail` (not `Contoso Retail Inc.`) |
| Opportunity | `Account — product/plan — type — period` | `Contoso Retail — Enterprise — New — 2027Q1` |
| Opportunity type | Picklist | New, Expansion, Renewal |
| Partner deals | Add the partner in a field, not the name | `partner = Northstar Studio` |

### Deduplication

Duplicates are the most common CRM bug. Typical fixes:

1. **Match accounts on normalised domain** (`contoso.com`), not name. Watch for subsidiaries and
   shared email providers (never create an account for `gmail.com`).
2. **Match contacts on lowercased email**; fall back to name + account for people without email.
3. **Merge, do not delete**: merging keeps activities and history attached to the surviving record.
4. **Prevent at the source**: imports and integrations should upsert on the natural key instead of
   inserting blindly.

A first-pass duplicate finder for a spreadsheet export, in a few lines of TypeScript:

```ts
const normalise = (d: string) => d.trim().toLowerCase().replace(/^https?:\/\//, '').replace(/^www\./, '').split('/')[0]

const byDomain = new Map<string, string[]>()
for (const a of accounts) {
  const key = normalise(a.domain)
  byDomain.set(key, [...(byDomain.get(key) ?? []), a.name])
}
const dupes = [...byDomain].filter(([, names]) => names.length > 1)
```

### Ongoing hygiene

Run a short weekly hygiene report, the same way you would watch error budgets:

- Open opportunities with a close date in the past.
- Open opportunities without a next step date, or with no activity in 21 days.
- Accounts without a domain; contacts without an account.
- Opportunities missing source or amount after the Qualified stage.

## Choosing a CRM

You do not need an enterprise CRM to run a good pipeline. Pick based on stage and team size.
Pricing and free-tier limits change often, so check each vendor's current pricing page.

| Situation | Reasonable options | Notes |
| --- | --- | --- |
| Solo founder, under ~30 active deals | A spreadsheet or a Notion/Airtable database | Add the four entities as tabs/tables plus a stage history tab. Cheap, flexible, no lock-in. |
| Small team starting out | HubSpot (has a free CRM tier), Pipedrive, Attio | Pipeline boards, email sync, basic reporting; paid tiers add automation |
| Growing sales team, complex process | HubSpot paid tiers, Salesforce | Custom objects, permissions, forecasting, large ecosystems; real admin effort |

Questions that matter more than features: Can you export all your data easily (CSV, API)? Does
it have an API and webhooks for the automation in [lesson 4](/modules/10-pipeline/04-forecasting-automation)?
Does it sync with your email and calendar without capturing private messages you do not want in
it? Where is the data hosted, and does the vendor sign a DPA ([Module 08](/modules/08-negotiation/04-contracts))?

## Privacy: the CRM holds personal data

Contacts are people, and a CRM is a personal data store. Under laws such as the EU GDPR (and
similar laws elsewhere), you need a lawful basis for processing, must keep data accurate, collect
only what you need, keep it no longer than necessary, and honour access and deletion requests.
This is not legal advice; check with whoever owns privacy at your company. Practical rules that
hold almost everywhere:

| Rule | In practice |
| --- | --- |
| **Minimise** | Store business contact details and context needed for the deal; not home addresses, personal social profiles or gossip |
| **Write notes you would be fine with the person reading** | People can request their data, and notes count |
| **No secrets** | Never paste credentials, API keys or customer production data into CRM notes or tasks |
| **Respect opt-outs** | Unsubscribes and "do not contact" must sync to every tool that sends email |
| **Retention** | Define when inactive contacts are deleted or anonymised |
| **Access control** | Not everyone needs export rights; exports are where leaks happen |

## ▶ Walkthrough

<SequencePlayer
  title="One email becomes CRM records"
  :actors="[
    { id: 'lead', label: 'Priya (Contoso)', icon: '🙋' },
    { id: 'you', label: 'You', icon: '🧑‍💻' },
    { id: 'crm', label: 'CRM', icon: '🗄️' },
    { id: 'enrich', label: 'Enrichment', icon: '🔎' },
  ]"
  :steps="[
    { from: 'lead', to: 'you', label: 'email: rollbacks are painful', kind: 'event', say: 'Priya, a platform lead at Contoso Retail, replies to a webinar follow-up. Their storefront rollbacks take too long and she wants to talk.' },
    { from: 'you', to: 'crm', label: 'lookup account by domain', say: 'Before creating anything you search by the normalised domain contoso.com. An account already exists, created by a partner six months ago.' },
    { from: 'crm', to: 'you', label: 'found: Contoso Retail (1 match)', kind: 'res', say: 'One match, no duplicate. You attach the new records to the existing account instead of creating a second Contoso.' },
    { from: 'you', to: 'crm', label: 'upsert contact on email', say: 'You upsert Priya as a contact using her lowercased work email as the key, with persona set to platform lead and a note that she opted in via the webinar.' },
    { from: 'enrich', to: 'crm', label: 'company size, tech stack', kind: 'event', say: 'An enrichment step fills company size and public tech stack on the account. It only adds business data, never personal profiles.' },
    { from: 'you', to: 'crm', label: 'log activity: inbound email', say: 'The email is logged as an activity linked to Priya, so anyone on the team can see the history.' },
    { from: 'lead', to: 'you', label: 'call: 3 incidents, VP owns budget', kind: 'res', say: 'On the first call Priya confirms the pain in her own words and books a follow-up with her VP. The qualification guard passes.' },
    { from: 'you', to: 'crm', label: 'create opportunity: Qualified', say: 'You create an opportunity named Contoso Retail, Enterprise, New, 2027 Q1, with source webinar, pain, next step and next step date filled in.' },
    { from: 'crm', to: 'crm', label: 'stage history: Lead → Qualified', kind: 'self', say: 'The CRM appends a row to stage history with the timestamp. That row is what later powers conversion and aging reports.' },
    { label: 'one account, one contact, one opp, two activities', over: ['you', 'crm'], say: 'One email produced clean, linked records: one account, one contact with a role, one opportunity and two activities. No duplicates, no guesswork later.' },
  ]"
/>

## Common pitfalls

::: warning Free-text everything
Free-text source, industry and loss-reason fields cannot be reported on. Use picklists with a
short, maintained list and an "other" option that someone reviews monthly.
:::

::: warning Mixed units in the amount field
Monthly vs annual, one-time services mixed with subscriptions, different currencies: any of these
silently breaks pipeline totals. Document the unit (annual recurring, USD) and put services in a
separate field.
:::

::: warning The CRM as a diary
Notes such as "seems stressed, divorce?" are inappropriate, may be disclosed to the person on
request, and add nothing to the deal. Write facts about the business situation.
:::

::: warning Buying a heavy CRM too early
A three-person startup on an enterprise CRM spends its time administering fields. Start with a
spreadsheet or a light CRM, and migrate when the data model is stable.
:::

## Quiz

<Quiz :questions="[
  { q: 'An import created Contoso, Contoso Retail Inc. and contoso.com as three accounts. What is the best long-term fix?', options: ['Delete two of them', 'Merge them into one record, then make imports upsert on the normalised domain', 'Ask reps to be more careful', 'Add a fourth account called Contoso (master)'], answer: 1, explain: 'Merging keeps history attached. Using the domain as a natural key in imports and integrations prevents the duplicates from coming back.' },
  { q: 'A rep wants every field to be required when an opportunity is created, including amount and economic buyer. What is the problem?', options: ['No problem, more data is always better', 'Those facts are not known yet at creation, so people will enter junk; require fields when the stage makes them knowable', 'Required fields slow the CRM down', 'Amount should never be required'], answer: 1, explain: 'Required fields work like stage-specific constraints. Demanding unknowable data early produces fake values that corrupt reports.' },
  { q: 'An engineer helping on a deal pastes a customer staging API key into a CRM note so a colleague can test something. What should happen?', options: ['Nothing, the CRM is internal', 'Remove the key, rotate it with the customer, and share access through a proper secrets channel instead', 'Move it to the opportunity description field', 'Email it instead'], answer: 1, explain: 'CRMs are widely accessible and exported. Secrets do not belong there; treat it as a leaked credential and rotate it.' },
  { q: 'A solo founder with 20 active deals asks which CRM to buy. What is a sensible answer?', options: ['The most expensive enterprise CRM, to be ready for scale', 'A spreadsheet or a free or cheap CRM with export and an API, modelling accounts, contacts, opportunities, activities and stage history', 'No CRM at all, memory is enough', 'A custom-built CRM from scratch'], answer: 1, explain: 'At this stage the data model matters more than the tool. Choose something light that can export cleanly when you outgrow it.' },
]" />

## Key takeaways

- A CRM is a **relational database**: accounts, contacts, opportunities, activities, plus contact
  roles and an **append-only stage history**.
- Use **natural keys** (domain, email) and **upserts** to prevent duplicates; merge rather than delete.
- Require fields **per stage**, use **picklists** for anything you report on, and document units.
- Pick the **lightest tool** that has clean export, an API and webhooks; check current pricing.
- The CRM holds **personal data**: minimise, write notes the person could read, never store
  secrets, honour opt-outs and retention.
