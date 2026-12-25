# Negotiation: BATNA, anchors & trades

> After this lesson you can prepare for a negotiation with a BATNA, a reservation price and a target,
> set a credible anchor, and trade every concession for something of value instead of giving it
> away.

## Why it matters

Acme Logistics has used Keelson for a year. The renewal is due in six weeks and they want to grow
from 80 to 110 seats. Their procurement manager emails: *"We are reviewing all vendors this year.
To renew we need a 25% reduction on the per-seat price. Two other vendors have quoted lower."* The
account executive asks you to join the call because Acme's platform lead will be there, and she
wants someone who can talk about scope and technical value.

Most engineers dislike negotiation because it feels adversarial and a little fake. It does not have
to be. Good negotiation is a **trade-off problem with several variables and two parties**: find an
agreement where both sides are better off than without it. The skills are preparation, clear
thinking about alternatives, and the discipline to trade rather than concede.

## The core vocabulary

| Term | Meaning | Acme renewal example |
| --- | --- | --- |
| **BATNA** | Best alternative to a negotiated agreement: what you do if there is no deal | Keelson: lose $33,600 ARR, keep the reference elsewhere. Acme: migrate to a cheaper competitor (about 6 weeks of migration work) or rebuild in-house |
| **Reservation price** | Your walk-away point, derived from your BATNA | Keelson: $29 / seat / month on a 2-year term. Acme (estimated): about $32 / seat |
| **Target** | The realistic good outcome you aim for | Keelson: $33 / seat, 2-year term |
| **Anchor** | The first number put on the table; it pulls the outcome toward it | List price $35 / seat in the renewal quote |
| **ZOPA** | Zone of possible agreement: the overlap between the two reservation prices | $29 to $32 per seat |

If the two reservation prices do not overlap, there is no ZOPA on price alone, and you either
change other variables or walk away.

**Your BATNA is your power.** The side with the better alternative can walk away more easily, and
both sides feel it. So improve yours before negotiating (a healthy pipeline means no single deal is
desperate), and estimate theirs honestly. Acme's "two cheaper vendors" claim matters less once you
remember that switching costs them a migration across 110 engineers and the risk of a bad launch
season.

::: tip 🌉 Engineering bridge
BATNA is your **fallback path**, like a circuit breaker's fallback response. You design it before
you need it, and it determines how hard you can push the primary path. A service with no fallback
has to accept whatever the dependency returns; a negotiator with no BATNA has to accept whatever the
other side offers.
:::

## Anchoring

The first credible number in a negotiation has a strong pull on where it ends, a well-documented
effect in negotiation research. Practical rules:

- **Anchor with a justified number**, not an arbitrary one. List price, backed by value delivered
  ("rollbacks went from 40 minutes to seconds, zero flag-related incidents this year"), is a strong
  anchor.
- **Anchor ambitiously but credibly.** An absurd anchor damages trust and the relationship.
- **When they anchor first, do not negotiate from their number.** Acknowledge it and re-anchor:
  *"I understand you are reviewing costs. Our renewal quote is $35 per seat for 110 seats, already well below the $45 list price.
  Let us talk about what would make a different structure work for both of us."*
- **Never split the difference by reflex.** Meeting halfway between their anchor and yours rewards
  whoever anchored more extremely.

## Trading, not conceding: the give-get

The single most useful rule: **never give something without getting something.** A concession
without a trade teaches the other side that pushing works, and they will push again. A trade keeps
the total value growing.

Phrase every give as a conditional: *"If you can do X, then we can do Y."* The "if" comes first, so
the condition is heard before the benefit.

To trade, you need more than one variable. Before any negotiation, list everything that can move
and what each is worth to each side:

| Variable | Cheap for you to give? | Valuable to them? | Valuable for you to get? |
| --- | --- | --- | --- |
| Per-seat price | No, it compounds every year | Yes | — |
| **Term** (1 vs 2–3 years) | — | Price stability | Yes: predictable revenue, lower churn risk |
| **Payment terms** (annual upfront vs quarterly) | — | Cash flow | Yes: cash now |
| **Seat volume** | Volume discount is fine if volume is real | Yes | Yes: expansion |
| **Scope** (premium support, extra environments) | Often low marginal cost | Yes | — |
| **Onboarding / services** | Some SE time | Yes for new teams | — |
| **Case study or logo rights** | — | Low cost to them | Yes: marketing value |
| **Price cap on future renewals** | Moderate | Yes for budgeting | — |
| **Signing date** (before quarter end) | — | Small | Yes, for forecasting |

The art is to give things that are **cheap for you and valuable for them**, in exchange for things
that are **cheap for them and valuable for you**. This is multi-issue negotiation: the pie gets
bigger before it is divided.

## Principled negotiation

The classic book here is *Getting to Yes* by Roger Fisher and William Ury (Harvard Negotiation
Project). Its four principles fit an engineer's instincts well:

1. **Separate the people from the problem.** The procurement manager is doing their job; attack the
   problem together.
2. **Focus on interests, not positions.** "25% off" is a position. The interest might be "my budget
   for tools was cut 15%" or "I must show savings on every renewal". Ask: *"Help me understand what
   is driving the 25%?"*
3. **Invent options for mutual gain.** Term, payment timing, scope, volume: options that meet their
   interest without destroying your price.
4. **Insist on objective criteria.** List price, the value numbers from the business case, published
   competitor pricing, typical multi-year discounts. Criteria beat willpower.

The book is listed in [Further resources](/reference/resources).

## Procurement tactics and how to respond

Professional procurement teams are trained negotiators, often measured on savings. Their tactics are
normal and not personal. Recognise them:

| Tactic | Sounds like | Response |
| --- | --- | --- |
| **Competitive pressure** | "Two vendors quoted lower." | "That makes sense to check. Are they quoting the same scope: SSO, audit log, relay proxy, support? Happy to compare like for like." |
| **Budget ceiling** | "We only have $30k." | Explore the interest; adjust scope or phase it rather than price. |
| **Deadline pressure** | "Sign today or we go elsewhere." | "I want to get this right for you. What happens if we finalise by Friday instead?" |
| **Nibbling** | After agreement: "And can you add premium support?" | "Sure, if we add it, the term becomes three years" or "That would be $X." |
| **Good cop / bad cop** | Champion loves you; procurement is harsh | Stay friendly with both; your champion cannot negotiate for you. |
| **Silence** | Long pause after your number | Wait. Do not fill the silence with a discount. |
| **Flinch** | "That is outrageous!" | Calmly restate the value and ask what they expected and why. |

## Discount governance

Inside your own company, set rules so negotiators do not invent prices on calls. A typical pattern
(rule of thumb; every company sets its own):

| Discount | Who approves | Typically requires |
| --- | --- | --- |
| Up to 10% | Account executive | Multi-year term or annual prepay |
| 10–20% | Sales manager | A trade: term, volume, case study |
| 20–30% | VP Sales / CRO | Strategic logo or large volume, deal desk review |
| Over 30% | CEO / CFO | Rare; documented business reason |

Governance protects you: *"I cannot approve that, but if we can agree on a two-year term I can take
it to my manager"* is honest and buys time. It also protects your unit economics (Module 3): a 20%
discount on a 75% gross margin product removes far more than 20% of the profit.

## Ethics

Negotiate hard on substance, never on honesty. Do not invent competing offers, fake deadlines or
non-existent approval limits. Do not misrepresent product capability to close. You can decline to
reveal your reservation price; you cannot lie about facts. The other side will be your customer for
years and will talk to peers. Reputation compounds like trust does.

## Worked example: the Acme renewal

Opening positions: Keelson quotes list, 110 × $35 × 12 = **$46,200 / year**. Acme asks for 25% off,
about $26.25 / seat.

Where it lands after a give-get negotiation:

| Keelson gives | Acme gives |
| --- | --- |
| Per-seat price to $31.50 (10% off) | Two-year term |
| Renewal price cap of 5% for year 3 | Annual payment upfront |
| Guided onboarding for 30 new engineers (low cost) | Case study and logo rights |
| | Signature by end of month |

Result: 110 × $31.50 × 12 = **$41,580 / year**, about $83,160 over two years, versus $33,600 / year
today. Acme gets a lower unit price, budget predictability and help onboarding new teams. Keelson
gets 24% more revenue than last year, a two-year commitment, cash upfront and a case study.

## ▶ Walkthrough

<SequencePlayer
  title="A give-get negotiation over the Acme renewal"
  :actors="[
    { id: 'ae', label: 'Account exec', icon: '🤝' },
    { id: 'you', label: 'You (SE)', icon: '🧑‍💻' },
    { id: 'proc', label: 'Procurement', icon: '📋' },
    { id: 'lead', label: 'Platform lead', icon: '🛠️' },
  ]"
  :steps="[
    { from: 'ae', to: 'you', label: 'prep: BATNA, floor, target, trades', kind: 'self', say: 'Before the call you prepare together. Your floor is 29 dollars per seat on a two year term, your target is 33, and you list what you can give and what you want.' },
    { from: 'proc', to: 'ae', label: '25% off or we switch', kind: 'error', say: 'Procurement anchors hard: a twenty five percent reduction, citing two cheaper vendors.' },
    { from: 'ae', to: 'proc', label: 're-anchor: value + list price', say: 'The account executive does not negotiate from their number. She restates the list quote and the value delivered this year.' },
    { from: 'you', to: 'lead', label: 'value: 0 flag-related incidents', say: 'You add the technical facts: rollbacks in seconds, no flag related incidents this year, and thirty more engineers waiting to onboard.' },
    { from: 'ae', to: 'proc', label: 'what is driving the 25%?', say: 'She asks about interests, not positions. Procurement reveals that the tool budget is fixed for two years and they must show savings per seat.' },
    { from: 'proc', to: 'ae', label: 'budget fixed; need per-seat savings', kind: 'res', say: 'Now there is something to work with. A lower per seat price can be traded for things Keelson values.' },
    { from: 'ae', to: 'proc', label: 'if 2-year + upfront, then 10% off', say: 'She proposes a conditional trade: if Acme commits to two years and pays annually upfront, the per seat price drops ten percent.' },
    { from: 'proc', to: 'ae', label: 'also add premium support?', kind: 'error', say: 'Procurement nibbles for premium support at no extra cost.' },
    { from: 'ae', to: 'proc', label: 'if case study, then onboarding', say: 'Instead of giving support away, she offers guided onboarding for the new engineers in exchange for a case study and signature this month.' },
    { from: 'lead', to: 'proc', label: 'onboarding matters more to us', kind: 'res', say: 'The platform lead says onboarding is more useful than premium support. The trade meets a real interest at low cost to Keelson.' },
    { label: 'deal: $31.50, 2 years, upfront', over: ['ae', 'proc'], say: 'Agreement: thirty one fifty per seat, two year term, upfront payment, a five percent renewal cap, onboarding and a case study. Revenue grows about twenty four percent.' },
  ]"
/>

## Common pitfalls

::: warning Negotiating without preparation
If you do not know your BATNA, reservation price and tradeable variables before the call, you will
decide them under pressure, and badly.
:::

::: warning Conceding instead of trading
Every free concession invites the next request. Always phrase gives as "if you..., then we...".
:::

::: warning Negotiating only on price
A single-variable negotiation is a tug of war. Add term, payment, scope and rights to create value
before dividing it.
:::

::: warning Bluffing
Fake deadlines and invented competing offers are discovered eventually, and they poison a
relationship that has to last for years.
:::

## Quiz

<Quiz :questions="[
  { q: 'Procurement opens with: we need 30% off to renew. What is the best first move?', options: ['Counter at 15% to meet halfway', 'Accept to protect the renewal', 'Acknowledge, restate your quote and value, and ask what is driving the request', 'End the call'], answer: 2, explain: 'Do not negotiate from their anchor. Re-anchor with justification, then explore interests behind the position.' },
  { q: 'Which trade best follows the give-get principle?', options: ['We can do 10% off.', 'If you commit to two years and pay upfront, then we can reduce the per-seat price by 10%.', 'Fine, we will add premium support for free.', 'Let us split the difference.'], answer: 1, explain: 'A conditional trade, with the condition first, exchanges something valuable to you for something valuable to them.' },
  { q: 'Your reservation price is $29 per seat. The buyer, you estimate, will not go above $32. What is the ZOPA?', options: ['$0 to $29', '$29 to $32', '$32 to $35', 'There is none'], answer: 1, explain: 'The zone of possible agreement is the overlap between the seller minimum and the buyer maximum.' },
  { q: 'After agreeing terms, the buyer asks you to also include premium support at no cost. What is this tactic and a good response?', options: ['Anchoring; accept it', 'Nibbling; offer it only in exchange for something, or price it', 'Good cop bad cop; escalate to legal', 'Silence; wait'], answer: 1, explain: 'Nibbling adds small asks after agreement. Treat each as a new trade rather than a free add-on.' },
  { q: 'What most strengthens your position before a renewal negotiation?', options: ['A healthy pipeline and clear evidence of value delivered', 'A tough tone', 'Refusing to discuss price', 'Inventing a competing customer'], answer: 0, explain: 'A strong BATNA and objective value evidence give you power. Bluffing is unethical and backfires.' },
]" />

## Key takeaways

- Prepare **BATNA, reservation price, target and a list of tradeable variables** before every
  negotiation.
- The first credible **anchor** pulls the outcome; anchor with justified numbers and re-anchor when
  they go first.
- **Trade, never concede**: "if you..., then we...".
- Negotiate on **many variables** (price, term, payment, scope, case study rights) to grow the pie.
- Use **principled negotiation**: interests over positions, objective criteria.
- Recognise procurement tactics calmly, follow **discount governance**, and never lie.
