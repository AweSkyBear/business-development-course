# SPEC — Module 05: Prospecting & Outreach

Parent: [../../../SPEC.md](../../../SPEC.md) · Authoring rules: [../../SPEC.md](../../SPEC.md) ·
Workshop kit: [`workshops/05-outreach`](../../../workshops/SPEC.md)

Depends on: Module 02 (ICP, personas) and Module 04 (customer discovery). Feeds: Module 06
(discovery calls) and Module 10 (pipeline and funnel math).

## Objectives

After this module the learner can:

- Name the main lead sources (inbound, outbound, community, events, partners/referrals), explain
  which fit which ACV, and tell a lead from an account and an MQL from an SQL and a PQL.
- Research an account in about 15 minutes from public sources and spot trigger events (hiring,
  new leaders, outages, migrations, funding) that make outreach timely.
- Find the right person to contact and organise research so it is reusable.
- Write a cold email and a LinkedIn note that are relevant, specific, credible and low-friction,
  with real (not mail-merge) personalisation, and stay inside CAN-SPAM / GDPR basics.
- Design a multi-touch sequence with value-add follow-ups and a breakup email, explain SPF, DKIM,
  DMARC and warmup, run a double opt-in warm intro, and treat reply rates as experiments.

## Lessons

| File | Must cover | Walkthrough(s) |
| --- | --- | --- |
| `index.md` | Overview page | — |
| `01-lead-sources.md` | Inbound (content, docs, SEO, free tier signups / PQLs), outbound, community (GitHub, Discord, meetups, open source), events, partners and referrals; lead vs contact vs account; MQL / SQL / PQL definitions; which sources fit which ACV (table); source mix for Keelson | A PQL from signup to sales conversation |
| `02-research-signals.md` | 15-minute account research routine (site, job posts, engineering blog, GitHub, changelog, funding news, tech stack); trigger events and buying signals (hiring, new VP, outages, migrations, funding) with strength; finding the right person (persona → title → name); organising research (one-page account card, CRM fields) | Researching one account (Contoso Retail) |
| `03-cold-outreach.md` | Anatomy (relevance, problem, credibility, low-friction ask); subject lines; length; real vs fake personalisation; full bad vs good emails; LinkedIn connection notes; engineer-to-engineer outreach; compliance basics (CAN-SPAM, GDPR legitimate interest, opt-out, no irresponsible scraping) | Email to reply to booked meeting |
| `04-sequences-warm-intros.md` | Multi-touch sequences (cadence, channels, value-add follow-ups, breakup email); deliverability (SPF, DKIM, DMARC, warmup, volume limits, separate sending domain); warm intros (double opt-in, forwardable email template); reply rates as experiments (one variable, sample size); `<FunnelMath />` | A double opt-in intro |
| `workshop.md` | Guided workshop (see below) | — |

## Workshop — `workshops/05-outreach`

"Build a 20-account outreach campaign". The learner picks a product (their own, their employer's,
or Keelson), builds a list of 20 target accounts that match an ICP, researches the top 5 deeply
(15 minutes each), writes a 4-touch sequence, personalises the first touch for 5 accounts, sets up
tracking as an experiment, and self-reviews against a rubric.

Kit files: `README.md`, `target-accounts.csv`, `account-research-template.md`,
`outreach-sequence-template.md`.

## Videos

Optional. Only include a verified ID (`node scripts/verify-videos.mjs <id>`). The walkthroughs are
the lessons' videos.
