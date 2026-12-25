# Workshop: proposal and negotiation simulation

> Build a business case from real inputs, write a one-page proposal a champion could forward to a
> CFO, then prepare for and role-play a renewal negotiation using confidential briefs.

## Goal

By the end of this workshop you will have:

- a **business case** with cited assumptions, ROI, payback and a sensitivity case;
- a **one-page proposal** with good / better / best options;
- a completed **negotiation prep sheet** (BATNA, reservation price, target, anchor, give-get list);
- the experience of a **20-minute negotiation role-play**, and a debrief against a rubric.

Time: about 90 minutes. The role-play needs a partner; if you work alone, write both sides of the
dialogue for the first ten exchanges and review it with the rubric.

<WorkshopKit kit="08-negotiation" :files="['README.md', 'proposal-template.md', 'business-case-calculator.csv', 'negotiation-prep-sheet.md']" />

Copy the kit into a **private** folder, Notion page or Google Sheet before you fill it in. If you
use a real deal, never commit customer names or numbers to a public repository.

## The scenario

Keelson (hosted feature flags, Enterprise list price $45 per seat per month; Acme has been offered a volume price of $35) is proposing to
**Acme Logistics** after a successful two-week POC (Module 7). Discovery numbers:

```text
Engineers who would use Keelson: 80 (another 30 on mobile teams next year)
Fully loaded engineering cost: $90 / hour
In-house toggle system maintenance: 0.3 FTE (about 540 hours / year)
Rollbacks: 8 per month, 40 minutes each, 3 people involved
Customer-facing incidents: 8 per year, about $12,000 each
Implementation effort (Acme side): about 120 hours
Decision: VP Engineering supports it; CFO approval needed above $25k
```

## Step 1: Build the business case (20 min)

Open `business-case-calculator.csv` in a spreadsheet. Fill in the input rows with the scenario
numbers, add the formulas described in the kit README, and compute annual benefit, year-1 cost, net
benefit, ROI and payback. Then add a **sensitivity** row with every benefit halved.

Good output: every input has a source, the incident assumption is conservative (25% avoided, not
80%), and the sensitivity case is visible.

::: details Example answer
- Toggle maintenance: 540 h × $90 = $48,600
- Rollbacks: 192 h × 90% saved ≈ 173 h × $90 = $15,570
- Incidents: 8 × $12,000 × 25% = $24,000
- **Annual benefit:** $88,170. **Year-1 cost:** $33,600 license + $10,800 implementation = $44,400
- **Net year 1:** $43,770; **ROI** ≈ 99%; **payback** ≈ 6 months
- **Half-benefit case:** $44,085, roughly break-even in year 1, clearly positive from year 2
:::

## Step 2: Write the one-page proposal (20 min)

Open `proposal-template.md`. Fill the executive summary first (it must stand alone), then the seven
sections and a good / better / best table. Recommend the middle option. Keep the main body under
two pages.

Good output for the executive summary's investment line: *"$33,600 per year plus about 120 internal
hours. Conservative hard savings of about $88k per year; payback about 6 months; breaks even in year
1 even at half the estimated benefit."*

::: details Example answer
Options: **Good** Enterprise 80 seats, 1 year, $33,600. **Better (recommended)** same plus guided
onboarding and toggle migration, $6,000 one-time. **Best** 110 seats including mobile, 2 years, 10%
multi-year discount ($41,580 per year) plus onboarding. Next steps: CFO review May 20, order form
signature May 30, SSO setup week 1.
:::

## Step 3: Prepare the negotiation (20 min)

It is now one year later: the renewal. Open `negotiation-prep-sheet.md`. Decide who plays the
**seller** (Keelson) and who plays the **buyer** (Acme procurement). Each reads **only their own
confidential brief** at the bottom of the sheet, then fills in the prep section: BATNA, reservation
price, target, opening anchor, interests, and a give-get table of at least five variables.

Good output (seller): *"BATNA: pipeline covers the quarter even if Acme churns, but we lose a
reference. Reservation: $29 / seat on a 2-year term. Target: $33. Anchor: list $35 with value
evidence. Gives: onboarding for new engineers, renewal price cap. Gets: 2-year term, upfront payment,
case study."*

## Step 4: Role-play (20 min)

Run the negotiation for up to 20 minutes. Rules:

- Stay within your brief; do not invent facts that contradict it.
- The seller must phrase every concession as *"if you..., then we..."*.
- Either side may walk away if the deal is worse than their BATNA.
- Write down the final terms (price per seat, seats, term, payment terms, extras) or "no deal".

## Step 5: Debrief (10 min)

Reveal both briefs to each other. Compare: where was the ZOPA? Who anchored first and how did it
affect the result? Which trades created value for both sides? Which concessions were given without a
get? Score yourselves with the rubric below.

::: details Example answer
A typical good outcome: 110 seats, 2-year term, $31.50 per seat (10% off), annual upfront payment,
5% renewal cap, guided onboarding for 30 new engineers, case study rights. Annual value $41,580, up
from $33,600. The buyer met their per-seat savings goal; the seller grew revenue about 24% and won
commitment and cash upfront. A weaker outcome: $30 per seat on a 1-year term with nothing in return,
the result of splitting the difference.
:::

## Self-review rubric

| Criterion | Needs work | Good | Excellent |
| --- | --- | --- | --- |
| Business case inputs | Vendor marketing numbers | Customer numbers | Customer numbers with sources and conservative assumptions |
| Sensitivity | None | Mentioned | Half-benefit case computed and shown |
| Proposal length | Long, feature-led | Seven sections, concise | Stand-alone one-page summary a champion could present |
| Options | One option | Three options | Three genuinely different options, middle one recommended and justified |
| Preparation | No BATNA or floor | BATNA and reservation price | BATNA, reservation, target, anchor, interests and 5+ tradeable variables |
| Trading | Concessions without gets | Most gives traded | Every give conditional ("if you..., then we..."), value created on several variables |
| Ethics | Bluffed or invented facts | Honest | Honest, firm, and relationship intact after the deal |

## Stretch goals

- Add a three-year view to the calculator, including the 5% renewal cap.
- Rerun the role-play with roles swapped and the buyer anchoring first with an extreme number.
- Draft the order form fields for the agreed deal and list the SLA and DPA terms you would expect
  the buyer's legal team to redline ([lesson 4](/modules/08-negotiation/04-contracts)).

## What you practiced

- A **business case** from customer numbers, with a sensitivity case
  ([lesson 1](/modules/08-negotiation/01-proposals)).
- A short **proposal** with options a champion can use without you.
- **Negotiation preparation** and **give-get trading** under realistic pressure
  ([lesson 3](/modules/08-negotiation/03-negotiation)).
- Handling pushback by exploring interests ([lesson 2](/modules/08-negotiation/02-objections)).

Next: [Module 09: Partnerships & Ecosystems](/modules/09-partnerships/).
