# Cold email & LinkedIn that gets replies

> After this lesson you can write a short cold email and a LinkedIn note that a skeptical engineer
> would actually answer, explain why each part is there, and stay within the basic rules on
> consent and opt-out.

## Why it matters

Open your own inbox and look at the last five cold emails you received. Most likely: a subject line
pretending to be a reply ("Re: our call"), a first line that mentions your company name and
nothing else, three paragraphs about the sender's product, and a request for "15 minutes this
week". You deleted them in two seconds.

Now you have to write one. The temptation is either to copy that style (because "that is how sales
emails look") or to avoid cold outreach altogether. Both are mistakes. Well-written cold email is
one of the fastest ways to start conversations with people who need what you build, and engineers
who write plainly and specifically have a real edge.

## The anatomy of a cold email

Every good cold email answers four questions, in order, in under 120 words:

| Part | Question it answers | Length |
| --- | --- | --- |
| **Relevance** | Why are you writing to *me*, *now*? | 1 sentence |
| **Problem** | What problem do you think I might have? | 1–2 sentences |
| **Credibility** | Why should I believe you can help? | 1 sentence |
| **Low-friction ask** | What is the smallest next step? | 1 sentence |

Notice what is missing: a description of your product's features, your company history, and a
paragraph about how excited you are. The email is about **their** problem, not your product.

### Relevance: earn the next sentence

The first line decides whether the rest is read. It should prove that this email was written for
this person, using what you found in research (Lesson 2):

- Good: "Your post on moving checkout to the Next.js app router was the clearest write-up of the
  caching trade-offs I have read."
- Bad: "I came across Contoso Retail and was impressed by your growth."

The test: **could this line be sent to anyone else?** If yes, it is not relevance, it is a mail
merge.

### Problem: a hypothesis, not an accusation

State the problem as something teams like theirs often face, and leave room to be wrong:
"Teams that move to daily releases often find that rollback becomes the bottleneck: reverting a
bad change means a full redeploy." Avoid "You are clearly struggling with...". You do not know that
yet; discovery (Module 6) is where you find out.

### Credibility: one concrete proof point

One sentence, specific: a similar customer, a measurable result, or your own relevant experience.
"Northwind Health cut their rollback time from 40 minutes to under a minute after moving checkout
releases behind flags." Not "we are the leading platform trusted by thousands".

### The ask: make yes cheap

The biggest single improvement most people can make is a **smaller ask**. "Can we book 30 minutes
for a demo?" is a big commitment to a stranger. Lower-friction alternatives:

- **Interest check**: "Is this on your radar this quarter?"
- **Permission to send**: "Want me to send the two-page write-up of how they did it?"
- **Opinion**: "Am I off base here?"
- **Referral**: "If this is someone else's area, who would be the right person?"

::: tip 🌉 Engineering bridge
A cold email is an API request to a busy service with a strict rate limiter and no documentation.
The first line is your auth header: without relevance, the request is dropped. Keep the payload
small, make the request idempotent (easy to answer later), and design for a fast `200 OK`. A
"yes, send it" is a successful response; a "book 30 minutes" request is a long-running job that
most services reject.
:::

## Subject lines and length

Subject lines should look like they come from a colleague, not a marketing department. Rules of
thumb:

- **2 to 5 words**, lowercase is fine, no clickbait, no fake "Re:" or "Fwd:".
- Reference the topic, not your product: "checkout release cadence", "rollback after app router
  migration", "question about your flag config".
- Do not use their first name in the subject; it is a known template trick.

**Length**: 50 to 125 words for the body is a good target. Mobile screens show about that much
without scrolling. Plain text, no images, at most one link (links and images hurt deliverability,
see Lesson 4).

## Bad vs good: full examples

### The bad one

```text
Subject: Quick question {first_name}!

Hi Priya,

I hope this email finds you well! I came across Contoso Retail and was really impressed
by your growth.

I'm reaching out because Keelson is the leading feature management platform trusted by
thousands of teams worldwide. Our AI-powered platform enables progressive delivery,
experimentation, targeting, remote config, and much more, with 99.99% uptime and SDKs
for 20+ languages.

Companies like yours typically see 10x faster releases and 90% fewer incidents.

Do you have 30 minutes this week for a quick demo? Here is my calendar link: ...

Best,
Alex
```

What is wrong: a broken merge tag in the subject, a filler opener, generic relevance, a feature
list, unverifiable claims ("10x", "90%"), and a big ask with a calendar link to a stranger.

### The good one

```text
Subject: rollback after the app router move

Hi Priya,

Your post on moving checkout to the Next.js app router was the clearest write-up of the
caching trade-offs I have seen. I also noticed the team is hiring to get from fortnightly
to daily releases.

Teams making that jump often find rollback becomes the bottleneck: undoing a bad change
means a full redeploy, which is painful on checkout during peak season.

Northwind Health moved their checkout releases behind flags and took rollback from about
40 minutes to under a minute (they wrote it up, two pages).

Worth sending you the write-up? If release tooling is someone else's area, happy to be
pointed elsewhere.

Alex
Engineer at Keelson
```

That is about 100 words. It is relevant, it states a hypothesis, it has one concrete proof point,
and the ask can be answered with one word.

## Personalisation that is real, not fake

There is a spectrum:

| Level | Example | Value |
| --- | --- | --- |
| **Fake** | "I see you are the Engineering Manager at Contoso Retail." | Negative: proves automation |
| **Shallow** | "Congrats on the recent funding!" | Near zero: everyone sends it |
| **Real** | "Your post on the app router migration..." | High: proves you read their work |
| **Relevant** | Real detail **connected to the problem** you solve | Highest |

The goal is the last row: the personal detail and the problem are the same thought. A compliment
about their conference talk followed by an unrelated pitch is still a template with a hat on.

## LinkedIn connection notes

LinkedIn notes are short (the limit is a few hundred characters) and should not pitch. The goal is
a connection and a conversation, not a meeting.

```text
Hi Tom, enjoyed your React meetup talk on build times, especially the part about
caching across the monorepo. I work on release tooling for frontend teams and would
like to follow your writing. Happy to connect.
```

After they accept, wait. Engage with something they post, or send one useful message later. Never
send a pitch within minutes of a connection being accepted; it is the LinkedIn equivalent of a
bait-and-switch.

## Engineer-to-engineer outreach

As an engineer, you can write emails that sales reps cannot. Use that:

- **Lead with a technical observation** that shows you understand their system: "Looks like your
  flags are in a JSON config compiled into the bundle, so a change needs a deploy."
- **Offer something useful**: a code snippet, a benchmark, an open-source tool, an answer to a
  GitHub issue they opened.
- **Ask a real question**: engineers love explaining their decisions. "Curious why you chose a
  config file over a runtime service, was it latency?"
- **Do not hide the commercial intent.** Say where you work. Engineers forgive vendors; they do not
  forgive being tricked.

::: tip 🌉 Engineering bridge
Think of it as a good pull request description written for a reviewer you have never met: context
first, the problem in one paragraph, evidence, and a small, reviewable change. A 2,000-line PR from
a stranger gets ignored; a 20-line fix with a clear description gets merged.
:::

## Compliance basics

This is not legal advice, and rules differ by country, but every outreach practitioner should know
the basics:

| Rule | Where | What it means in practice |
| --- | --- | --- |
| **CAN-SPAM** | United States | No misleading subject lines or headers, identify yourself, include a physical postal address, give a clear way to opt out and honour it promptly |
| **GDPR** | EU / EEA (and UK GDPR) | You need a lawful basis to process personal data. B2B outreach usually relies on "legitimate interest": relevant to their job, proportionate, and easy to object to. Tell people where you got their data if asked |
| **ePrivacy / PECR** | EU / UK | Some countries require prior consent for electronic marketing, even B2B. Check before mass emailing |
| **CASL** | Canada | Stricter consent rules for commercial email |

Practical rules that keep you on the right side almost everywhere:

- **Always include an easy opt-out** ("If this is not relevant, reply and I will not follow up")
  and honour it immediately, across all your tools.
- **Use work emails for work topics.** Do not email personal addresses.
- **Do not scrape personal data irresponsibly.** Bulk-harvesting emails from sites, buying
  dubious lists, or guessing addresses at scale damages your domain and may be unlawful.
- **Keep only what you need** and delete people who ask to be removed.
- **Never use deceptive tricks**: fake "Re:", fake meeting references, or pretending to know
  someone.

## ▶ Walkthrough

<SequencePlayer
  title="From cold email to a booked meeting"
  :actors="[
    { id: 'you', label: 'You (eng)', icon: '🧑‍💻' },
    { id: 'priya', label: 'Priya (EM)', icon: '🙋' },
    { id: 'tom', label: 'Tom (staff)', icon: '🛠️' },
  ]"
  :steps="[
    { from: 'you', to: 'you', label: 'hook: her app router post', kind: 'self', say: 'From your account card you take one hook: the blog post Priya wrote about the app router migration, and the job post about daily releases.' },
    { from: 'you', to: 'priya', label: 'email: 100 words, one ask', say: 'You send a plain text email of about one hundred words. Relevance, a problem hypothesis, one proof point, and a one word ask: want the write-up?' },
    { label: 'no reply for 4 days', over: ['you', 'priya'], kind: 'note', say: 'Four days pass with no reply. That is normal. Most replies come after a follow-up, not the first email.' },
    { from: 'you', to: 'priya', label: 'follow-up: adds a checklist', say: 'Your follow-up adds value instead of bumping. You attach a short rollback checklist for app router migrations and keep the same small ask.' },
    { from: 'priya', to: 'you', label: 'yes send it, rollback is painful', kind: 'res', say: 'Priya replies: yes please, rollback on checkout is a real pain, and they had a rough deploy last month. The problem hypothesis was right.' },
    { from: 'you', to: 'priya', label: 'write-up + one question', say: 'You send the write-up and ask one question: how long does a rollback take today, end to end? You still do not push for a meeting.' },
    { from: 'priya', to: 'you', label: 'about 40 min, need a redeploy', kind: 'res', say: 'She explains that a rollback takes about forty minutes because flags are compiled into the bundle. Now you understand the pain in her words.' },
    { from: 'you', to: 'priya', label: 'offer: 25 min, bring Tom?', say: 'Now a meeting is the natural next step. You suggest twenty five minutes to compare approaches and ask whether her platform colleague Tom should join.' },
    { from: 'priya', to: 'tom', label: 'invites platform engineer', kind: 'event', say: 'Priya forwards the thread to Tom. You now have two people engaged at the account, which will matter later.' },
    { from: 'priya', to: 'you', label: 'meeting booked: Thursday', kind: 'res', say: 'The meeting is booked for Thursday with Priya and Tom. It started cold, but every step was small, relevant and useful to them.' },
  ]"
/>

## Common pitfalls

::: warning Talking about yourself
If more than a third of the email is about your product or company, rewrite it. The reader cares
about their problem.
:::

::: warning The big ask too early
"30 minutes for a demo" from a stranger is a big commitment. Ask for something answerable in one
word, and earn the meeting.
:::

::: warning Fake personalisation and tricks
Merge-field compliments, fake "Re:" subjects and invented mutual connections destroy trust
instantly, and some are unlawful. Be real or be brief.
:::

::: warning Unverifiable claims
"10x faster" and "90% fewer incidents" make engineers stop reading. Use one specific, checkable
proof point, or none.
:::

## Quiz

<Quiz :questions="[
  { q: 'Which opening line is the strongest for a cold email to an engineering manager?', options: ['I hope this email finds you well.', 'I came across your company and was impressed by your growth.', 'Your post on splitting the monorepo build was the clearest explanation of remote caching I have read.', 'I am the founder of the leading feature flag platform.'], answer: 2, explain: 'It is specific to this person, proves real research and connects to their work. The others could be sent to anyone.' },
  { q: 'Your cold email ends with: Can we book 30 minutes this week for a demo? Reply rates are low. What is the best single change?', options: ['Add a calendar link', 'Make the ask smaller, for example offer to send a short write-up', 'Add more product features', 'Send it at 6am'], answer: 1, explain: 'A low-friction ask that can be answered in one word dramatically lowers the cost of replying. Earn the meeting after a first exchange.' },
  { q: 'A prospect replies: please remove me from your list. What do you do?', options: ['Send one more email explaining the value', 'Remove them from all sequences and tools immediately and do not contact them again', 'Wait a month and try a different colleague email', 'Move them to a newsletter'], answer: 1, explain: 'Honouring opt-outs promptly is required under CAN-SPAM and GDPR-style rules, and it is basic respect. Remove them everywhere.' },
  { q: 'You want to reach a staff engineer who gave a conference talk. What is the best LinkedIn connection note?', options: ['A pitch with a demo link', 'A short note referencing a specific point from the talk, no pitch', 'An empty connection request', 'A message saying you have a mutual friend when you do not'], answer: 1, explain: 'A short, specific, non-salesy note earns a connection. The conversation comes later, ideally after you add something useful.' },
]" />

## Key takeaways

- A cold email answers four questions: **relevance, problem, credibility, low-friction ask**, in
  roughly 50 to 125 words of plain text.
- **Relevance must be specific**: if the first line could go to anyone, it is not relevance.
- State the problem as a **hypothesis**, back it with **one concrete proof point**, and make the
  ask answerable in one word.
- Engineers have an edge: **technical observations, useful artefacts and honest questions**.
- Respect the basics: **identify yourself, offer an easy opt-out and honour it**, use professional
  data only, and never use deceptive tricks.
