# What business development really is

> After this lesson you can explain what business development is (and is not), tell it apart from
> sales and marketing, and spot the BD work that is already happening around your code.

## Why it matters

Your product manager pings you: *"Can you join a call with a prospect tomorrow? They have questions
about our API and nobody on the sales side can answer them."* Or your CTO mentions that a cloud
provider wants to "explore a partnership", and asks whether an integration would take two weeks or
two quarters. Or you are building a side project and realise that shipping it was the easy part:
getting the first ten paying customers is the real work.

All three are **business development**. You are probably already doing some of it, just without a
name, a playbook or any training. Engineers are often pulled into BD at the most important moments,
when a deal hinges on a technical question or a partnership hinges on an integration, and then left
to improvise.

This course replaces improvisation with a toolkit. This first lesson gives you the map.

## A working definition

There are many definitions. This is the one we will use for the whole course:

> **Business development is the work of creating long-term value for a company by finding,
> building and growing relationships with customers, markets and partners.**

Three words carry the weight:

| Word | What it means in practice |
| --- | --- |
| **Long-term** | BD optimises for the next 1–3 years, not this quarter's number. A partnership that takes nine months to sign can be worth more than a hundred small deals. |
| **Value** | Value for *both* sides. A deal that only works for you does not renew, does not expand, and does not get referred. |
| **Relationships** | Companies do not buy from companies. People buy from people they trust, and trust compounds over time. |

Notice what is *not* in the definition: tricks, pressure, or "always be closing". The best BD people
you will meet behave much more like consultants or senior engineers than like the stereotype of a
used-car salesperson. They diagnose before they prescribe.

## BD vs sales vs marketing

The three get confused constantly, partly because small companies mix them in one person. The
cleanest way to separate them is by the question each answers:

| Function | Core question | Typical output | Time horizon |
| --- | --- | --- | --- |
| **Marketing** | *Who should hear about us, and what should they believe?* | Positioning, content, campaigns, inbound leads | Weeks to months |
| **Sales** | *How do we turn this specific opportunity into a signed contract?* | Closed deals, revenue this quarter | Weeks to months |
| **Business development** | *Where will our next big wave of growth come from, and with whom?* | New markets, partnerships, strategic accounts, channels | Months to years |
| **Customer success** | *How do we make sure customers get value, stay and grow?* | Adoption, renewals, expansion | Ongoing |

In a five-person startup, the founder does all four on the same Tuesday. In a 2,000-person company
they are separate departments with separate metrics. Either way, the *questions* are different, and
knowing which question you are answering tells you how to behave.

::: tip 🌉 Engineering bridge
Think of it as layers in a system. **Marketing** is the load balancer: it routes the right traffic
to you. **Sales** is the request handler: it processes one opportunity to completion. **BD** is
architecture: it decides which new services, regions and integrations the system needs next year.
**Customer success** is SRE: it keeps what is running healthy and growing.
:::

## What BD work actually looks like

"Business development" is broad, so it helps to see the concrete activities. Most BD work falls into
four buckets:

### 1. New markets

Taking an existing product to a new segment, geography or use case. Example: a feature-flag tool
built for frontend teams starts selling to mobile teams, or to regulated banks that need audit logs.
The work: research, discovery interviews, a few lighthouse customers, then a repeatable motion.

### 2. Partnerships

Working with *other companies* to reach customers you could not reach alone: integration
partnerships (your product plugs into theirs), channel partners (they resell you), cloud
marketplaces (customers buy you with their AWS/Azure/GCP budget), or co-marketing. This is the area
where engineers are most often pulled in, because every partnership eventually becomes an API.

### 3. Strategic accounts

A handful of large customers whose deals are big, slow and complicated enough to need dedicated
attention: multiple stakeholders, security reviews, custom terms, proofs of concept. BD here looks a
lot like enterprise sales, with a longer horizon.

### 4. Early customers

Before a product has a repeatable sales process, *someone* has to find the first customers by hand.
That is BD too, and it is usually done by founders and early engineers. Module 4 (Customer
Discovery) and Module 5 (Prospecting & Outreach) are built for exactly this situation.

::: info Real-world example
Stripe's early growth is a well-documented case of engineers doing BD. The founders personally
installed Stripe for early users instead of sending them a link, an approach Paul Graham later
described as "Collison installation" in his essay *Do Things That Don't Scale*. That is founder-led
business development: high-touch, technical, and focused on learning.
:::

## The BD loop

Whatever the bucket, good BD follows the same loop. You will see this loop again in almost every
module:

1. **Understand** the market and the people in it (Modules 2–4).
2. **Reach** the right people with a reason to talk (Module 5).
3. **Diagnose** their situation honestly, including deciding *not* to pursue them (Module 6).
4. **Prove** that you can solve the problem (Module 7).
5. **Agree** on terms that work for both sides (Module 8).
6. **Grow** the relationship and use it to reach others (Modules 9 and 11).
7. **Measure** every step so you can improve it (Module 10).

::: tip 🌉 Engineering bridge
This is a feedback loop, like build → measure → learn or write → test → refactor. The fastest
learners in BD treat every conversation as an experiment with a hypothesis ("teams with more than
20 frontend engineers feel this pain"), collect evidence, and update their model.
:::

## Where engineers fit

You do not need "BD" in your job title to do BD work. Engineers show up in this loop in four
recurring ways:

| Situation | Your role | Module |
| --- | --- | --- |
| A prospect has deep technical questions | The credible expert on a sales call | 6, 7 |
| A partner wants to integrate | Scoping, designing and estimating the integration | 9 |
| A deal needs a proof of concept | Building the POC and defining success criteria | 7 |
| You are founding something or freelancing | Doing the whole loop yourself | all |

In each case, your technical credibility is an asset that a typical salesperson does not have. A
prospect's engineers will tell *you* things they would never tell a sales rep. Lesson 4 of this
module is about using that advantage well, and about the blind spots that come with it.

## ▶ Walkthrough

<SequencePlayer
  title="One BD loop: from market signal to a growing account"
  :actors="[
    { id: 'you', label: 'You (eng)', icon: '🧑‍💻' },
    { id: 'market', label: 'Market', icon: '🌍' },
    { id: 'champ', label: 'Champion', icon: '🙋' },
    { id: 'buyer', label: 'Econ. buyer', icon: '💼' },
  ]"
  :steps="[
    { from: 'market', to: 'you', label: 'signal: teams fear Friday deploys', kind: 'event', say: 'It starts with a signal. Several support tickets and forum threads show that frontend teams are afraid to deploy on Fridays because rollbacks are slow.' },
    { from: 'you', to: 'you', label: 'hypothesis: flags fix this', say: 'You turn the signal into a hypothesis: teams with more than twenty frontend engineers would pay to release behind feature flags and roll back instantly.' },
    { from: 'you', to: 'champ', label: 'short, specific email', say: 'You reach out to an engineering lead at a company that matches the profile, with one specific problem and no pitch deck.' },
    { from: 'champ', to: 'you', label: 'yes, this hurts', kind: 'res', say: 'The lead replies. The problem is real, and they had two incidents last quarter caused by slow rollbacks.' },
    { from: 'you', to: 'champ', label: 'discovery call', say: 'On the call you diagnose instead of pitching. You learn the cost of the incidents, who else cares, and how they buy tools.' },
    { label: 'qualify: real pain, budget owner exists', over: ['you', 'champ'], say: 'You qualify the opportunity. The pain is real, there is a budget owner, and there is a deadline: a big launch in three months.' },
    { from: 'you', to: 'champ', label: 'two-week proof of concept', say: 'You agree on a small proof of concept with written success criteria, so both sides know what a win looks like.' },
    { from: 'champ', to: 'buyer', label: 'internal case: incidents down', kind: 'event', say: 'Your champion takes the results to the VP of Engineering, who owns the budget. You helped them build that internal business case.' },
    { from: 'buyer', to: 'you', label: 'terms that work for both', kind: 'res', say: 'The economic buyer agrees to a one-year contract. You traded a longer commitment for a lower first-year price.' },
    { from: 'you', to: 'champ', label: 'onboard, measure, expand', say: 'After signing, you make sure they get value. Six months later two more teams adopt the product, and the champion introduces you to a peer company.' },
    { label: 'the loop restarts, with a referral', over: ['you', 'market'], say: 'The loop restarts, but this time with a warm introduction and a case study. That compounding is what long-term business development is about.' },
  ]"
/>

## Common pitfalls

::: warning Treating BD as "sales with a fancier title"
Sales optimises for closing a specific opportunity. BD optimises for the shape of future growth. If
every conversation you have is about this quarter's deal, you will miss the partnership or the new
segment that would have mattered more.
:::

::: warning Pitching before understanding
Engineers love their solution. The instinct is to open with the architecture diagram. In BD, the
first job is to understand the other side's world: their goals, constraints and politics. A demo
given too early answers questions nobody asked.
:::

::: warning Thinking it is not your job
"I am an engineer, I just build things" is a comfortable position, and it limits your career. The
engineers who get promoted to staff, principal, CTO or founder roles are almost always the ones who
understand how their work turns into revenue.
:::

::: warning Optimising for a win you do not want
A deal with a customer who is a poor fit costs more in support, custom work and churn than it
brings in. Saying "we are not the right fit for you" is a legitimate, and often respected, BD
outcome.
:::

## Quiz

<Quiz :questions="[
  { q: 'Your company signs a deal with a cloud provider to list your product on their marketplace. Which function does this most clearly belong to?', options: ['Marketing', 'Sales', 'Business development', 'Customer success'], answer: 2, explain: 'Opening a new channel through another company is a partnership, a classic business development activity with a long time horizon.' },
  { q: 'A sales rep asks you to join a call because a prospect has detailed questions about your API rate limits. What is the most valuable thing you bring?', options: ['A faster close by promising custom features', 'Technical credibility and honest, specific answers', 'A full architecture walkthrough of the whole product', 'A discount the sales rep cannot offer'], answer: 1, explain: 'Prospects trust engineers to tell the truth about technical constraints. Honest, specific answers build the trust that deals depend on.' },
  { q: 'Which statement best matches the definition of BD used in this course?', options: ['Maximising revenue this quarter', 'Creating long-term value by building relationships with customers, markets and partners', 'Generating as many leads as possible', 'Negotiating the highest possible price'], answer: 1, explain: 'Long-term, mutual value and relationships are the core of the definition. Short-term revenue is the main job of sales.' },
  { q: 'After a discovery call you realise the prospect needs on-premise deployment, which your product does not support and will not support this year. What is the best BD move?', options: ['Say yes and figure it out later', 'Stop replying to their emails', 'Tell them honestly it is not a fit now, and ask what would make it a fit later', 'Offer a big discount to compensate'], answer: 2, explain: 'Disqualifying honestly protects your team from a bad deal, preserves the relationship, and gives you useful product feedback.' },
]" />

## Key takeaways

- **Business development** creates long-term value by finding, building and growing relationships
  with customers, markets and partners.
- Marketing, sales, BD and customer success answer **different questions**; knowing which question
  you are answering tells you how to behave.
- BD work falls into four buckets: **new markets, partnerships, strategic accounts and early customers**.
- Good BD follows a loop: **understand → reach → diagnose → prove → agree → grow → measure**.
- Engineers are pulled into BD at the highest-stakes moments, and their **technical credibility** is
  a real advantage.
- Honesty, including saying "not a fit", is a feature, not a weakness.
