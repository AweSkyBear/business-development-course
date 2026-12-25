# Workshop: build a 20-account outreach campaign

> Turn your ICP into a real, private outreach campaign: 20 target accounts, deep research on the top
> five, a four-touch sequence, personalised first emails and an experiment plan.

## Goal

By the end of this workshop you will have:

- a **target list** of 20 accounts that match your ICP, tiered A / B / C;
- **five account cards** for your A-tier accounts, each with dated signals, a hypothesis, people
  and one hook;
- a **four-touch sequence** (first email, value-add follow-up, different-angle follow-up, breakup)
  plus a LinkedIn note;
- **five personalised first emails**, ready to send;
- an **experiment plan** with one variable, a success metric and a tracking sheet.

You do not have to send anything to complete the workshop. If you do send, follow the compliance
rules from [Lesson 3](/modules/05-outreach/03-cold-outreach) and the deliverability checklist from
[Lesson 4](/modules/05-outreach/04-sequences-warm-intros).

Time: about 90 minutes (more if you research more deeply).

<WorkshopKit kit="05-outreach" :files="['README.md', 'target-accounts.csv', 'account-research-template.md', 'outreach-sequence-template.md']" />

::: warning Keep it private
Your target list will contain names and work details of real people. Copy the kit to a **private**
folder, document or spreadsheet. Never commit it to a public repository.
:::

## Pick your product

Use one of:

- **Your own product** or side project (best, because the outcome is real).
- **Your employer's product** (check with your sales or marketing team before contacting anyone).
- **Keelson**, the course's running example: a hosted feature-flag and release platform for
  frontend teams, Team plan around $20 per seat per month, Enterprise with SSO and audit logs.

Write your ICP in one sentence at the top of `target-accounts.csv` notes or your copy of the
README. If you did the [Module 02 workshop](/modules/02-markets/workshop), reuse that ICP.

## Step 1: build the list of 20 (20 min)

Open `target-accounts.csv`. Find 20 companies that match your ICP. Good sources: job boards
filtered by your key technology, customer lists of adjacent tools, conference sponsor and speaker
lists, GitHub organisations using relevant libraries, and "built with" directories.

For each row fill in: company, website, segment, size, why it fits (one line), and the first signal
you notice. Do not research deeply yet.

**Example of a good row:**

```csv
Contoso Retail,contoso.example,E-commerce,1200,45 FE engineers on React/Next.js; checkout is core revenue,Job post: fortnightly to daily releases (2026-12),A,Priya N. (EM Web Checkout),,,,,
```

Then **tier** them by fit × timing: about 5 A, 7 B and 8 C.

## Step 2: research your five A-accounts (30–40 min)

Copy `account-research-template.md` once per A-account. Set a **15-minute timer** per account and
follow the routine from [Lesson 2](/modules/05-outreach/02-research-signals): website, job posts,
engineering blog, GitHub / changelog / status page, news, people.

Stop when you have **one hook and one person**. Write a hypothesis you could be wrong about.

::: details Example answer: a finished account card (summary)
- **Account**: Contoso Retail, tier A.
- **Signals**: job post wants daily releases (Dec, strong); blog post on app router migration
  (Nov, strong); two checkout incidents after deploys on the status page (sensitive, do not cite).
- **Current solution**: flags in a JSON config, redeploy to change.
- **Hypothesis**: rollback time on checkout is the bottleneck for daily releases.
- **People**: Priya N. (EM Web Checkout, wrote the post) first; Tom R. (Staff Platform) second;
  Dana K. (VP Eng, new) later or via warm intro.
- **Hook**: her migration post + the daily-release goal.
- **Warm path**: an advisor worked with Dana; ask for a double opt-in intro.
:::

## Step 3: write the sequence (20 min)

Open `outreach-sequence-template.md` and write the four emails and the LinkedIn note **as
templates with clearly marked personalisation slots**. Each touch must pass the test: *is this
worth reading on its own?*

::: details Example answer: touch 2 (value-add follow-up)
```text
Subject: re: [same subject]

Hi [first name],

Whether or not tooling is on your list, this might help: a one-page checklist for keeping
rollback under 5 minutes during a [framework] migration. [link]

Still happy to send the [similar customer] write-up if useful.

[name]
```
:::

## Step 4: personalise five first emails (15 min)

For each A-account, write the full first email using your hook. Check each one against the
anatomy table:

| Part | Present? | Specific to this account? |
| --- | --- | --- |
| Relevance (first line) | | |
| Problem hypothesis | | |
| One proof point | | |
| Low-friction ask | | |
| Opt-out line and signature | | |

Read every email out loud. If any sentence could be sent unchanged to another company, rewrite it.

::: details Example answer: first email for Contoso Retail
See the "good one" in [Lesson 3](/modules/05-outreach/03-cold-outreach). Note that it has about 100
words, one hook that is both personal and relevant, one proof point and a one-word ask.
:::

## Step 5: design the experiment (10 min)

Fill in the experiment block at the bottom of the sequence template:

- **One variable** to test (for example: rollback angle vs PM self-serve angle in the first email).
- **Metric**: positive reply rate (replies that lead to a conversation).
- **Volume**: how many sends per variant before you decide (be honest: with 20 accounts, you are
  learning qualitatively, not statistically).
- **Funnel check**: use the calculator below to see how many accounts per week your target needs.

<FunnelMath :target="240000" :deal="40000" :win="25" :oppRate="50" :meetingRate="40" :replyRate="8" :weeks="46" />

## Self-review rubric

Score yourself 1 (weak) to 3 (strong) on each line.

| Criterion | 1 | 2 | 3 |
| --- | --- | --- | --- |
| **ICP fit of the list** | Mixed, many poor fits | Mostly fits, a few doubtful | All 20 clearly match a written ICP |
| **Research quality** | Generic facts (size, funding) | One real signal per account | Dated, specific signals, a testable hypothesis and 2–3 people |
| **Relevance of first lines** | Could go to anyone | Specific but unrelated to the problem | Specific and connected to the problem |
| **Asks** | Demo or 30-minute meeting | Meeting, but smaller | Answerable in one word |
| **Follow-ups** | "Bumping" | Some new content | Each touch valuable on its own, breakup is clean |
| **Compliance & deliverability** | Not considered | Opt-out present | Opt-out, identity, separate domain plan, SPF/DKIM/DMARC checked |
| **Experiment design** | None | Metric only | One variable, metric, volume and log |

A total of 17 or more means you are ready to send. Under 12: revisit Lessons 2 and 3.

## Stretch goals

- Find a **warm path** to at least one A-account and write the forwardable intro email.
- Check your sending domain's **SPF, DKIM and DMARC** records with `dig TXT yourdomain.com` and
  `dig TXT _dmarc.yourdomain.com`.
- Actually send the five A-tier emails (from a properly configured domain) and log the results for
  two weeks.
- Swap emails with a peer and review each other's first lines with the "could this go to anyone?"
  test.

## What you practised

- Turning an ICP into a **tiered list of accounts**.
- **Timeboxed research** that produces signals, a hypothesis, people and a hook.
- Writing **relevant, short, low-friction** cold emails and value-adding follow-ups.
- Planning outreach as an **experiment** with funnel math behind it.

Next: [Module 06](/modules/06-qualification/) shows what to do when someone says yes, from the
first meeting to qualification and a mutual action plan.
