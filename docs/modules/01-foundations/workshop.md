# Workshop: map your company's revenue engine

> Draw how your company (or Keelson) turns attention into recurring revenue, test your map with two
> real people, and find three places where an engineer could add BD value.

**Goal:** a one-page revenue engine map plus a short list of concrete opportunities for you.
**Time:** about 60 minutes of solo work, plus two 30-minute interviews.
**You need:** the kit below, a whiteboard tool or paper, and (ideally) access to two colleagues in
sales, solutions engineering, customer success or marketing.

If you do not work at a software company, map **Keelson**, the course's fictional feature-flag
platform: Team plan at about $20 per seat per month, Enterprise plan with SSO and audit logs,
open-source SDKs, a free tier, and a small sales team. Skip the interviews or do them with a friend
who works in go-to-market anywhere.

<WorkshopKit kit="01-foundations" :files="['README.md', 'revenue-engine-map.md', 'stakeholder-interview-questions.md']" />

## Step 1: List the motions (10 minutes)

In `revenue-engine-map.md`, section 1, list every way customers arrive: inbound, outbound,
product-led, partner-led. For each, estimate the share of new revenue it brings and name one real
example (a deal, a customer type, a campaign). If you do not know the share, write your guess and
mark it with a question mark; the interviews will correct it.

**Good output looks like:**

| Motion | Share of new ARR (guess) | Example |
| --- | --- | --- |
| Product-led | ~50% | Teams that self-serve onto Team plan, then upgrade |
| Inbound | ~30% | Demo requests from the pricing page |
| Outbound | ~15% | SDR campaign to retail companies with large frontend teams |
| Partner-led | ~5%? | Hosting-platform integration listing |

## Step 2: Draw the stages and owners (15 minutes)

Draw the engine left to right as a bowtie: attract, qualify, win, commit, onboard, retain, expand.
Under each stage, write: **who owns it** (team or person), **the main metric**, and **the tool** the
data lives in (CRM, product analytics, billing). Fill section 2 of the worksheet.

::: details Example answer (Keelson)
| Stage | Owner | Metric | Tool |
| --- | --- | --- | --- |
| Attract | Marketing + DevRel | Sign-ups, MQLs | Website analytics, marketing automation |
| Qualify | 2 SDRs | SQLs, meetings booked | CRM |
| Win | 3 AEs + 1 SE | Pipeline, win rate, bookings | CRM |
| Commit | AE + legal | Bookings, cycle time | CRM, e-signature |
| Onboard | CS (1 person) | Time to first flag in production | Product analytics |
| Retain / expand | CS + AEs | Gross retention, NRR | Billing + CRM |
:::

## Step 3: Mark the handoffs and leaks (10 minutes)

Every arrow between owners is a handoff. In section 3, for each handoff write what information
*should* travel and what *actually* travels. Then circle the two leakiest places: where leads,
context or customers are most often lost.

**Good output:** "SDR → AE: should include pain, team size, current tool, timeline. Actually: just
a calendar invite with the company name. AEs re-ask everything on the first call."

## Step 4: Interview two people (2 × 30 minutes)

Use `stakeholder-interview-questions.md`. Pick two people from different stages, for example one AE
or SE and one CS manager. Tell them up front: "I am trying to understand how we make money so I can
be more useful. 30 minutes, no prep needed." Take notes in the worksheet, not in your head.

Listen especially for: what they are measured on, where deals get stuck, and when they last wished
an engineer was in the room.

::: details Example answer (notes excerpt)
*AE, 4 years at company:* "Quota is new ARR, paid quarterly. Biggest stall is security review,
average three weeks. I lose deals when nobody can answer SDK performance questions quickly. I would
love a one-page benchmark doc an engineer actually believes."
:::

## Step 5: Correct the map (10 minutes)

Update your map with what you learned. Expect to be wrong about shares of revenue, the length of
the sales cycle and who owns expansion. Note every correction in section 5; your wrong guesses are
the most valuable output, because they show the gaps in what engineers usually see.

## Step 6: Find three places an engineer could add BD value (15 minutes)

In section 6, list three opportunities. Each must name the **stage**, the **metric it would move**,
the **effort**, and **who you would need to talk to**.

::: details Example answer
1. **Win stage, win rate.** Write a public SDK performance benchmark with a reproducible repo; AEs
   send it when the question comes up. Effort: 3 days. Talk to: SE lead, DevRel.
2. **Commit stage, cycle time.** Pre-fill the 40 most common security questionnaire answers with the
   platform team. Effort: 2 days. Talk to: security, SE.
3. **Expand stage, NRR.** Add an in-product nudge when a team on the Team plan hits 80% of seats,
   with a link to talk to CS. Effort: 1 sprint. Talk to: CS, product.
:::

## Self-review rubric

| Criterion | Needs work | Good | Excellent |
| --- | --- | --- | --- |
| Motions | Only one motion listed | All motions with guessed shares | Shares verified in interviews, with examples |
| Stages and owners | Stages without owners | Owner and metric per stage | Owner, metric, tool and a known conversion rate per stage |
| Handoffs | Not identified | Listed | Leaks identified with evidence from interviews |
| Interviews | None | One interview | Two interviews from different stages, notes captured |
| Opportunities | Vague ("help sales more") | Three specific ideas | Each tied to a stage, a metric, an effort estimate and an owner |

## Stretch goals

- Get the real conversion rates for each stage from your CRM or a sales manager, and plug them into
  the funnel calculator in [Lesson 2](/modules/01-foundations/02-revenue-engine).
- Ask an AE to explain their comp plan (only if they are comfortable) and note how it explains
  behaviour you have seen.
- Pitch your best opportunity from step 6 to your manager in five sentences.

## What you practiced

- Seeing your company as a **revenue engine** with motions, stages, owners and metrics.
- Spotting **handoffs and leaks**, the places where context and money are lost.
- Running a short **stakeholder interview**, a preview of the discovery skills in Modules 4 and 6.
- Turning understanding into **specific, measurable opportunities** for an engineer to add value.

Next: [Module 02: Markets & Customers](/modules/02-markets/), where you decide who your best
customers are and why.
