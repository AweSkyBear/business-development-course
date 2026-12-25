# Writing proposals & business cases

> After this lesson you can write a short proposal and a business case with explicit, defensible
> numbers that your champion can forward to their CFO without you in the room.

## Why it matters

The POC at Acme Logistics passed all four criteria. Sam, the platform lead, is your champion. He
says: *"Dana (our VP) is in. But anything over $25k needs CFO sign-off, and the CFO will ask why we
cannot keep using our own toggle system. Can you send me something I can use?"*

Notice what just happened. The most important meeting of the deal, the one where the money is
approved, will happen **without you**. Sam will present. Your proposal and business case are the
only things in that room that speak for you. If they are 40 pages of features, Sam will not use
them. If they are one page with three numbers he believes and can defend, he will.

A proposal is not a brochure. It is a **design doc for a decision**: here is the problem, here is
the proposed solution, here is what it costs, here is what you get, here is what happens next.

## Proposal structure

Seven sections, in this order. Most proposals for a deal of this size fit in three to five pages,
plus appendices nobody has to read.

| # | Section | What goes in | Acme example |
| --- | --- | --- | --- |
| 1 | **Situation** | Their current state and pains, in their words | "Rollbacks take 40 min; two customer-facing incidents last quarter; in-house toggles cost 0.3 FTE" |
| 2 | **Objectives** | What they want to achieve, measurable, with a date | "Roll back any release in under 1 minute before Q3 peak season" |
| 3 | **Solution** | What you propose, briefly; link the technical proposal (Module 7) | "Keelson Enterprise, 80 seats, relay proxy, Okta SSO" |
| 4 | **Outcomes** | The results they can expect, tied to objectives, with evidence from the POC | "POC: rollback in 8 seconds; p95 SDK latency 1.8 ms" |
| 5 | **Investment** | Price, options, what is included | Good / better / best table |
| 6 | **Timeline** | Implementation plan and key dates | "Contract by May 30, SSO week 1, first squads live week 3" |
| 7 | **Next steps** | Who does what, by when, to reach a decision | "CFO review May 20; order form signature May 30" |

The **situation** and **objectives** sections are copied from discovery and the POC plan. If you
cannot write them, you are not ready to send a proposal.

::: tip 🌉 Engineering bridge
This is an **RFC or design doc**: context, goals, proposal, alternatives, cost, rollout plan, open
questions. Reviewers of an RFC skip to the trade-offs and the cost. Executives reading a proposal do
the same. Put the decision-relevant information where a skimmer will find it.
:::

## The business case: worked numbers

A business case answers one question: **is the value bigger than the cost, by enough, soon enough?**
Build it from the customer's own numbers gathered in discovery, not from your marketing deck. Every
input should be something Sam can point to: "these numbers came from our incident log and our
timesheets".

**Assumptions (from Acme discovery):**

| Input | Value | Source |
| --- | --- | --- |
| Fully loaded engineering cost | $90 / hour | Acme finance rule of thumb |
| Time spent maintaining in-house toggle system | 0.3 FTE = 540 h / year | Platform team estimate |
| Rollbacks per month | 8 | Deploy log |
| Engineer-hours per rollback today | 2 h (40 min × 3 people) | Incident reviews |
| Customer-facing incidents per year | 8 | Incident log |
| Average cost per incident | $12,000 (engineering time, SLA credits, lost orders) | Finance + support |

**Annual benefit:**

| Benefit | Calculation | Annual value |
| --- | --- | --- |
| A. Retire in-house toggle maintenance | 540 h × $90 | $48,600 |
| B. Faster rollbacks | 8 × 12 × 2 h = 192 h; save ~90% = 173 h × $90 | $15,570 |
| C. Fewer / shorter incidents | 8 × $12,000 = $96,000; assume 25% avoided | $24,000 |
| **Total annual benefit** | | **$88,170** |

**Annual cost (year 1):**

| Cost | Calculation | Value |
| --- | --- | --- |
| Keelson Enterprise | 80 seats × $35 / seat / month (volume price; list $45) × 12 | $33,600 |
| Internal implementation effort | 120 h × $90 | $10,800 |
| **Total year-1 cost** | | **$44,400** |

**Results:**

- **Net benefit, year 1:** $88,170 − $44,400 = **$43,770**
- **ROI, year 1:** $43,770 ÷ $44,400 ≈ **99%**
- **Payback:** $44,400 ÷ ($88,170 ÷ 12 = $7,348 per month) ≈ **6 months**
- **Year 2 onward** (no implementation cost): $88,170 − $33,600 = $54,570 net per year

**Sensitivity (the part that makes it credible):** if every benefit is only half as large as
estimated, annual benefit is $44,085, roughly equal to year-1 cost, so the investment still breaks
even in the first year and is clearly positive from year 2. Show this. A CFO trusts a business case
that shows its own worst case far more than one with a single heroic number.

Rules of thumb for business cases:

- Use **their** numbers and cite the source of each.
- Prefer **conservative** assumptions (25% of incidents avoided, not 80%) and say so.
- Separate **hard savings** (retiring a tool, cutting hours) from **soft benefits** (developer
  happiness, faster releases). Count only hard savings in the ROI; list soft ones in a sentence.
- Never present ROI as precise. "Roughly 6-month payback" is honest; "5.97 months" is theatre.

## The one-page executive summary

Sam will forward one page, so write it for him. Structure:

```text
Keelson for Acme Logistics — executive summary

Problem: Rollbacks take 40 minutes and contributed to 8 customer-facing incidents last year
(about $96k in cost). Our in-house toggle system takes 0.3 of an engineer to maintain.

Proposal: Keelson Enterprise for 80 engineers, with SSO and a relay proxy in our VPC.

Evidence: 2-week POC passed 4/4 criteria. Rollback in 8 seconds; 1.8 ms p95 latency.

Investment: $33,600 / year + ~120 internal hours to implement.
Return: ~$88k / year in hard savings (conservative). Payback ~6 months.
Even at half the estimated benefit, it breaks even in year 1.

Decision needed: CFO approval by May 20 to go live before Q3 peak season.
```

## Options: good, better, best

Offering **one** option invites a yes/no decision. Offering **three** turns the conversation into
"which one?", and lets the customer self-select scope. Keep them genuinely different, and make the
middle one the option you actually recommend.

| | Good | Better (recommended) | Best |
| --- | --- | --- | --- |
| Plan | Enterprise, 80 seats | Enterprise, 80 seats | Enterprise, 120 seats (incl. mobile teams) |
| Term | 1 year | 1 year | 2 years |
| Services | Self-serve onboarding | Guided onboarding + toggle migration (fixed fee $6,000) | Guided onboarding + migration + quarterly reviews |
| Support | Standard | Standard | Premium (4-hour response) |
| Price / year | $33,600 | $33,600 + $6,000 one-time | $45,360 (10% multi-year discount) + $6,000 one-time |

Options are also your negotiation preparation (lesson 3): each column shows what changes when scope
or term changes, so a request for "a lower price" has a natural answer: "which part of the scope
would you like to change?"

## Avoiding the 40-page proposal

Long proposals feel thorough to the writer and exhausting to the reader. Symptoms: a company
history section, every feature listed, generic case studies, the technical architecture inline.
The fix:

- Main proposal: **3–5 pages**, written for the economic buyer.
- **Appendices** for the technical proposal (Module 7), security documentation, full pricing
  terms and the business case spreadsheet.
- One **executive summary** page on top that stands alone.

Rule of thumb: if your champion cannot explain the proposal in two minutes, it is too long or too
vague.

## ▶ Walkthrough

<SequencePlayer
  title="The champion takes your business case to the CFO"
  :actors="[
    { id: 'you', label: 'You', icon: '🧑‍💻' },
    { id: 'champ', label: 'Sam (champion)', icon: '🙋' },
    { id: 'vp', label: 'Dana (VP Eng)', icon: '💼' },
    { id: 'cfo', label: 'CFO', icon: '🧮' },
  ]"
  :steps="[
    { from: 'champ', to: 'you', label: 'CFO will ask why not build it', say: 'Sam tells you the deal needs CFO approval and the CFO will challenge it. He asks for something he can present without you.' },
    { from: 'you', to: 'champ', label: 'which numbers does finance trust?', say: 'Before writing, you ask which numbers finance already trusts. Sam points you to the incident log, the deploy log and a standard hourly cost.' },
    { from: 'you', to: 'you', label: 'model: $88k benefit vs $44k cost', kind: 'self', say: 'You build the business case from their numbers: about eighty eight thousand dollars of yearly hard savings against forty four thousand of first year cost, with a six month payback.' },
    { from: 'you', to: 'champ', label: '1-page summary + spreadsheet', say: 'You send a one page executive summary, a four page proposal with three options, and the spreadsheet so Sam can change any assumption himself.' },
    { from: 'champ', to: 'vp', label: 'dry run: is this defensible?', say: 'Sam rehearses with Dana. She asks to lower the incident assumption. At half the estimated benefit it still breaks even in year one, which convinces her.' },
    { from: 'vp', to: 'cfo', label: 'request: Better option, 1 year', say: 'Dana and Sam present the recommended middle option to the CFO, using the one page summary.' },
    { from: 'cfo', to: 'vp', label: 'why not keep the in-house tool?', kind: 'error', say: 'The CFO asks the expected question: why pay for something we already have?' },
    { from: 'vp', to: 'cfo', label: '0.3 FTE + incidents cost more', kind: 'res', say: 'Dana answers with the business case: the in-house tool costs about forty nine thousand dollars a year in engineering time alone, more than the license.' },
    { from: 'cfo', to: 'vp', label: 'approved, negotiate the terms', kind: 'res', say: 'The CFO approves the budget and asks procurement to negotiate terms. The business case did its job without you in the room.' },
    { from: 'champ', to: 'you', label: 'approved; procurement next', kind: 'event', say: 'Sam tells you the good news and introduces you to procurement. The negotiation, which is lesson three, begins.' },
  ]"
/>

## Common pitfalls

::: warning Using your numbers instead of theirs
"Customers typically save 30%" from your marketing page convinces nobody in finance. Numbers from
their own incident log and timesheets do.
:::

::: warning One heroic ROI figure
A 900% ROI makes a CFO suspicious, not excited. Show conservative assumptions and a sensitivity
case where benefits are halved.
:::

::: warning The 40-page proposal
Length signals effort, not value. If the champion cannot summarise it in two minutes, the economic
buyer will not read it.
:::

::: warning Sending the proposal too early
A proposal before discovery and proof is a price list. Send it when you can write the situation and
objectives in the customer's own words.
:::

## Quiz

<Quiz :questions="[
  { q: 'Your champion must present to the CFO without you. Which deliverable helps most?', options: ['A 40-page proposal covering every feature', 'A one-page summary with problem, evidence, investment, return and decision needed, plus an editable spreadsheet', 'A link to your pricing page', 'A product demo recording'], answer: 1, explain: 'The champion needs something short and defensible that they can explain and adjust. The spreadsheet lets them own the assumptions.' },
  { q: 'Which business case input is most credible to a CFO?', options: ['Our customers save 40% on average', 'Industry reports say incidents cost millions', '8 incidents last year from your incident log at about $12,000 each, assuming 25% are avoided', 'Our ROI is 900%'], answer: 2, explain: 'Their own data, with a cited source and a conservative assumption, is far more defensible than generic claims.' },
  { q: 'Annual benefit is $88,000 and year-1 cost is $44,000. What should the sensitivity section show?', options: ['Nothing, it makes the case look weaker', 'That even at half the benefit, the investment roughly breaks even in year 1', 'A best case where benefits triple', 'The exact payback to two decimal places'], answer: 1, explain: 'Showing the downside case builds trust and pre-empts the obvious challenge from finance.' },
  { q: 'Why offer good, better and best options?', options: ['To confuse the buyer', 'To shift the decision from whether to buy to which option, and to prepare natural trades for negotiation', 'Because the best option always wins', 'To hide the real price'], answer: 1, explain: 'Options let buyers self-select scope and give you ready-made trades when price comes up later.' },
]" />

## Key takeaways

- A proposal is a **design doc for a decision**: situation, objectives, solution, outcomes,
  investment, timeline, next steps.
- Build the **business case from the customer's own numbers**, cite sources, stay conservative and
  show a **sensitivity case**.
- Count **hard savings** in ROI; mention soft benefits separately.
- Write a **one-page executive summary** your champion can present without you.
- Offer **good / better / best** options, recommending the middle one.
- Keep the main proposal to **3–5 pages**; everything else goes in appendices.
