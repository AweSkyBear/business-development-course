# Sequences, follow-ups & warm intros

> After this lesson you can design a multi-touch sequence that adds value with every follow-up,
> keep your emails out of the spam folder, ask for a warm introduction the right way, and measure
> your outreach like an experiment.

## Why it matters

You sent twenty carefully researched emails. Three people replied. Seventeen did not. What now?

Most beginners do one of two things: they give up after one email ("they were not interested"), or
they send "just bumping this to the top of your inbox" four times. The first leaves most of the
replies on the table, because many replies come from follow-ups rather than the first touch. The
second burns the relationship.

There is also a third problem that engineers in particular appreciate once they see it: some of
those seventeen people **never saw your email**. It went to spam because nobody configured the
domain properly. That is a DNS problem, not a copywriting problem.

## Multi-touch sequences

A **sequence** (or cadence) is a planned series of touches over a few weeks, across one or more
channels, that stops as soon as the person replies.

### A sensible default

| Day | Channel | Touch | Purpose |
| --- | --- | --- | --- |
| 1 | Email | First email (Lesson 3) | Relevance, problem, proof, small ask |
| 3 | LinkedIn | Connection note, no pitch | Second channel, human face |
| 5 | Email | Follow-up 1: **add value** (checklist, snippet, data point) | Give a new reason to reply |
| 10 | Email | Follow-up 2: **different angle** (another persona problem or a short case) | Test a second hypothesis |
| 17 | Email | **Breakup email**: close the loop politely | Permission to stop; often gets the most honest replies |

Five touches over about two and a half weeks is a reasonable rule of thumb for researched B2B
outreach. High-value accounts may warrant a phone call or a second contact at the same company;
low-tier accounts may get three emails only.

### Follow-ups that add value

Every follow-up should pass one test: **would this email be worth reading on its own?** If the only
content is "following up", the answer is no.

Value-add ideas for a developer product:

- A short **checklist or guide** ("7 things to check before moving releases behind flags").
- A **code snippet** or small open-source tool that solves a piece of their problem.
- A **relevant data point** from your own experience or a public source you can cite.
- A **different angle**: the first email was about rollback speed, the second is about letting
  product managers release without a deploy.

Example follow-up:

```text
Subject: re: rollback after the app router move

Hi Priya,

One more thing that might help regardless of tooling: we put together a one-page
checklist for keeping rollback under 5 minutes during an app router migration
(server components make some of the old tricks break). It is here: [link]

Still happy to send the Northwind write-up if useful.

Alex
```

### The breakup email

The last touch politely closes the loop. It respects their time, removes pressure, and often gets a
reply because it is easy to answer.

```text
Subject: closing the loop

Hi Priya,

I have not heard back, so I will assume release tooling is not a priority right now,
which is completely fine. I will not follow up again.

If it becomes relevant (for example once daily releases are on the roadmap), the
write-up is here: [link]. And if someone else owns this area, a name would be much
appreciated.

Alex
```

No guilt, no fake urgency ("this is my last attempt before I close your file"). Just a clean exit.

::: tip 🌉 Engineering bridge
A sequence is a **retry policy with exponential backoff and a circuit breaker**. Each retry waits
longer (day 1, 5, 10, 17), each one carries a slightly different payload, and the circuit opens
for good after the breakup email. A reply, an opt-out or a bounce are all terminal states that
stop the loop immediately. Never retry on a 4xx: an explicit "no" is not a transient error.
:::

## Deliverability basics

You cannot get a reply from an email that landed in spam. Mailbox providers (Google, Microsoft)
decide where your message goes based on **authentication**, **sender reputation** and **content**.

### Authentication: SPF, DKIM, DMARC

These are DNS records. If you have ever configured a domain, you can do this in an afternoon.

| Record | What it does | Example (TXT record) |
| --- | --- | --- |
| **SPF** | Lists which servers may send email for your domain | `v=spf1 include:_spf.google.com ~all` |
| **DKIM** | Signs each email with a private key; the public key lives in DNS so receivers can verify it was not altered | `selector._domainkey` → `v=DKIM1; k=rsa; p=MIIBIjAN...` |
| **DMARC** | Tells receivers what to do when SPF or DKIM fail, and where to send reports | `_dmarc` → `v=DMARC1; p=quarantine; rua=mailto:dmarc@yourdomain.com` |

Since 2024, Google and Yahoo require bulk senders to have SPF, DKIM and DMARC set up, and to offer
easy unsubscription. Even for small volumes, set all three.

### Reputation: warmup and volume

- **Use a separate sending domain or subdomain** for outreach (for example `try-keelson.com` or
  `mail.keelson.dev`), so a reputation problem never hurts your main product domain, which sends
  password resets and invoices.
- **Warm up new domains and mailboxes**: start with a handful of emails per day to people likely to
  reply, then increase over several weeks.
- **Keep volume modest per mailbox.** A rule of thumb many practitioners use is a few dozen cold
  emails per mailbox per day, not hundreds.
- **Watch bounce and complaint rates.** Verify addresses before sending; a high bounce rate is one
  of the fastest ways to damage reputation. Google asks senders to keep spam complaint rates well
  under 0.3%.

### Content

- Plain text beats heavy HTML. At most one link; avoid link shorteners and images.
- Avoid spammy words and ALL CAPS. Write like a person.
- Open tracking pixels hurt deliverability and are increasingly unreliable (Apple Mail Privacy
  Protection pre-loads them). **Track replies, not opens.**

::: tip 🌉 Engineering bridge
Deliverability is a reputation system, like a rate-limited API that bans abusive clients. SPF and
DKIM are your API key and request signature; DMARC is your policy for unsigned requests. Warmup is
the slow-start algorithm in TCP: begin with a small window, grow it as acknowledgements (replies)
come back, and back off fast when you see loss (bounces and complaints).
:::

## Warm intros

A warm introduction borrows someone else's trust. It is the highest-converting source you have
(Lesson 1). The key is to make it **easy and safe** for the introducer.

### The double opt-in intro

Never ask someone to introduce you without checking with the person being introduced. The
**double opt-in** pattern asks both sides:

1. You ask the connector whether they would be willing to introduce you.
2. You send the connector a short **forwardable email** that stands on its own.
3. The connector forwards it to the target and asks: "Would you like an intro?"
4. Only if the target says yes does the connector introduce you both.
5. You reply promptly, move the connector to BCC, and take it from there.
6. You close the loop with the connector and thank them.

This protects the connector's relationship: they never put a friend on the spot.

### The forwardable email template

Write it so the connector can forward it without editing a word:

```text
Subject: Intro to Dana (VP Eng, Contoso Retail)?

Hi Sam,

Would you be open to introducing me to Dana at Contoso Retail? No worries at all if
not, or if now is a bad time.

A short note you can forward as-is:

---
Alex is an engineer at Keelson, a feature-flag and release platform for frontend
teams. Contoso is hiring to move checkout from fortnightly to daily releases, and
Keelson helped Northwind Health cut checkout rollback from about 40 minutes to under
a minute. Alex would like 20 minutes to compare notes on release safety at that
scale, and is happy to share the Northwind write-up whether or not it goes anywhere.
---

Thanks either way,
Alex
```

Notice: it is short, third person (so the connector can forward it), says who you are, why Dana in
particular, what you want, and offers value regardless of outcome.

### Finding warm paths

- Investors, advisors and former colleagues who know people at the target.
- Current customers who know peers at similar companies (ask after they have succeeded, not
  before).
- Shared communities: meetups, open-source projects, conference speaker groups.
- LinkedIn mutual connections, but only people you actually know. A mutual connection you have
  never spoken to is not a warm path.

## ▶ Walkthrough

<SequencePlayer
  title="A double opt-in introduction"
  :actors="[
    { id: 'you', label: 'You', icon: '🧑‍💻' },
    { id: 'sam', label: 'Sam (advisor)', icon: '🤝' },
    { id: 'dana', label: 'Dana (VP Eng)', icon: '💼' },
  ]"
  :steps="[
    { from: 'you', to: 'you', label: 'find warm path to Dana', kind: 'self', say: 'Your research shows that Sam, an advisor to your company, worked with Dana, the new VP of Engineering at Contoso Retail, at a previous job.' },
    { from: 'you', to: 'sam', label: 'ask: open to an intro?', say: 'You ask Sam whether he would be open to introducing you, and make it easy to say no. You include a short note he can forward without editing.' },
    { from: 'sam', to: 'you', label: 'happy to ask her', kind: 'res', say: 'Sam agrees to ask, but not to introduce you yet. That is the first opt-in: the connector chooses to spend his relationship capital.' },
    { from: 'sam', to: 'dana', label: 'forward: want an intro?', say: 'Sam forwards your note to Dana and asks whether she would like an introduction. She can decline privately without any awkwardness.' },
    { from: 'dana', to: 'sam', label: 'yes, timing is good', kind: 'res', say: 'Dana says yes. She is three months into the role and release reliability is on her list. That is the second opt-in.' },
    { from: 'sam', to: 'you', label: 'intro email: you meet Dana', kind: 'event', say: 'Sam sends a short introduction email to both of you. Now you have a warm thread with someone who agreed to talk.' },
    { from: 'you', to: 'dana', label: 'reply within hours, Sam to BCC', say: 'You reply the same day, thank Sam and move him to BCC so his inbox stays quiet, and propose two times plus the Northwind write-up.' },
    { from: 'dana', to: 'you', label: 'booked + brings EM Priya', kind: 'res', say: 'Dana books a call and adds Priya, the engineering manager you emailed earlier. The warm and cold threads have met inside the account.' },
    { from: 'you', to: 'sam', label: 'close the loop: thank you', say: 'After the call you send Sam a short update and a thank you. Closing the loop is what makes people willing to introduce you again.' },
  ]"
/>

## Reply rates as experiments

Treat outreach like an A/B test, with the same discipline:

- **Primary metric: positive reply rate** (replies that lead to a conversation), not opens.
- **Change one variable at a time**: subject line, first line, problem angle, ask, or persona.
- **Get enough volume.** With 20 emails per variant, the difference between 2 and 4 replies is
  noise. As a rule of thumb, aim for at least 50 to 100 sends per variant before drawing
  conclusions, and look for big differences.
- **Log everything**: account, persona, variant, touch number, outcome. A spreadsheet is enough.

A simple tracking table:

| Variant | Hypothesis | Sent | Positive replies | Rate | Meetings |
| --- | --- | --- | --- | --- | --- |
| A: rollback angle | EMs care about rollback speed | 60 | 6 | 10% | 4 |
| B: PM self-serve angle | EMs care about fewer release requests from PMs | 60 | 2 | 3.3% | 1 |

Then use the reverse funnel to see how much activity your goal actually needs. Module 10 covers
this in depth; here is a version tuned for Keelson Enterprise deals. Change the reply rate and see
how sensitive the weekly activity is to it.

<FunnelMath :target="480000" :deal="40000" :win="25" :oppRate="50" :meetingRate="40" :replyRate="8" :weeks="46" />

Play with it: halving the reply rate doubles the number of prospects you need to contact every
week. That is why the quality work of Lessons 2 and 3 pays off more than any volume hack.

## Common pitfalls

::: warning "Just bumping this"
A follow-up with no new content trains people to ignore you. Every touch should be worth reading
on its own.
:::

::: warning Sending from your main domain without authentication
One bad campaign can push your company domain into spam, including password resets and invoices.
Use a separate, authenticated, warmed-up sending domain.
:::

::: warning Single opt-in intros
"I have cc'd my friend Alex, you two should talk" puts the target on the spot and spends the
connector's goodwill. Always ask the target first.
:::

::: warning Declaring a winner on 20 emails
Small samples lie. Run enough volume, change one thing at a time, and look for large effects.
:::

## Quiz

<Quiz :questions="[
  { q: 'Your second follow-up says only: Just bumping this to the top of your inbox. What is the best rewrite?', options: ['Add a red URGENT flag', 'Send the same text again', 'Replace it with something useful on its own, for example a short checklist or a different problem angle', 'Call their personal phone'], answer: 2, explain: 'Every follow-up should add value and give a new reason to reply. Bumping with no content trains people to ignore you.' },
  { q: 'Reply rates suddenly dropped to near zero after you started sending from a brand new domain at 300 emails a day. What is the most likely cause?', options: ['Your copy got worse overnight', 'Deliverability: a new domain with high volume and possibly missing SPF, DKIM or DMARC is landing in spam', 'Everyone is on holiday', 'Plain text emails are blocked'], answer: 1, explain: 'New domains need authentication and a gradual warmup. High volume from an unwarmed domain is a classic way to land in spam.' },
  { q: 'An advisor knows the VP of Engineering at a target account. What is the best way to get introduced?', options: ['Ask the advisor to cc you both immediately', 'Double opt-in: send a forwardable note, the advisor asks the VP first, and introduces you only if she agrees', 'Email the VP and say the advisor told you to write', 'Connect with the VP on LinkedIn and mention the advisor'], answer: 1, explain: 'Double opt-in protects the connector and the target, and the target arrives at the conversation by choice.' },
  { q: 'Variant A got 3 replies from 20 emails; variant B got 1 reply from 20. What should you conclude?', options: ['A is three times better, switch everything to A', 'The sample is too small to conclude much; keep testing with more volume', 'B is better because it is more concise', 'Reply rate is not a useful metric'], answer: 1, explain: 'With 20 sends per variant, a difference of two replies is well within noise. Collect more data before deciding.' },
]" />

## Key takeaways

- A **sequence** is a planned set of touches over a few weeks that stops on any reply; a sensible
  default is about five touches across email and LinkedIn ending in a polite **breakup email**.
- Every follow-up should be **worth reading on its own**: add a resource, a snippet or a new angle.
- **Deliverability is engineering**: SPF, DKIM, DMARC, a separate sending domain, warmup, modest
  volume, low bounces, and tracking replies rather than opens.
- **Warm intros** convert best; use **double opt-in** and a **forwardable email** that the
  connector can send without editing.
- Treat reply rates as **experiments**: one variable at a time, enough volume, and use funnel math
  to see how much activity your target needs.
