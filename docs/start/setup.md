# Set up your BD toolkit

> In 15 minutes you will have a free, private workspace for the workshops, a simple CRM, and the
> habits that make the rest of the course stick.

## You do not need much

Engineers love tools. Business development mostly needs **a place to write things down, a place to
track people and deals, a calendar, and a phone**. Resist the urge to evaluate twelve CRMs before
talking to a single customer. You can upgrade later; early on, the bottleneck is conversations, not
software.

| Need | Minimum (free) | When to upgrade |
| --- | --- | --- |
| Notes & worksheets | A private folder of Markdown files, Notion, Obsidian or Google Docs | Never, really |
| Tracking people & deals | A spreadsheet (Google Sheets / Excel) | More than ~30 active conversations, or a team |
| CRM | The free tier of a CRM (HubSpot, Pipedrive trial, Attio, or similar) | When several people share the pipeline |
| Calendar booking | Your calendar's booking page, or a free scheduling tool | When back-and-forth emails waste real time |
| Calls | Whatever video tool your customers already use | — |
| Email | Your normal work email | Never use a personal address for company outreach |

::: tip 🌉 Engineering bridge
Think of this like starting a project: you would not set up Kubernetes for a prototype. A
spreadsheet is your SQLite: perfectly fine until you clearly need more. Module 10 covers CRMs
properly, including the data model behind them.
:::

## Step 1: get the workshop kits

All workshop templates live in the course repository under `workshops/`. Each module's kit is a
folder of Markdown worksheets and CSV templates.

```bash
# clone the course (or download the ZIP from GitHub)
git clone https://github.com/YOUR-USER/business-development-course.git
# copy the kits somewhere PRIVATE, outside the repo
cp -r business-development-course/workshops ~/bd-notes
```

::: warning Keep real data private
Workshops ask you to write about real companies, people and deals. **Never commit that into a
public repository.** Work in a private folder, a private Notion workspace or your company's
approved tools, and follow your employer's rules about customer data.
:::

You can also open any template on GitHub and copy-paste it into Notion or Google Docs. CSV files
open directly in Google Sheets, Excel or Numbers.

## Step 2: a five-column tracker

Create a spreadsheet called **BD tracker** with these columns. This is your CRM until Module 10:

| Name | Company | Role | Stage | Next step (with date) |
| --- | --- | --- | --- | --- |
| Dana Kim | Acme Logistics | Eng Manager, Web | Discovery call done | Send recap + POC outline — Thu 14 |
| Luis Ortega | Northwind Health | Staff Engineer | Intro requested | Follow up if no reply — Mon 18 |

The most important column is the last one. A row without a dated next step is a relationship you
are about to lose. Module 6 explains why next-step discipline is the single most valuable BD habit.

## Step 3: your professional presence

People will look you up before they reply to you. Spend ten minutes on:

- **LinkedIn headline** that says what you help with, not only your title. "Frontend engineer
  helping product teams ship safely with feature flags" beats "Software Engineer at X".
- **A short bio** (three sentences) you can paste into emails, event sign-ups and intros.
- **One link that proves you know your stuff**: a blog post, a talk, a GitHub repo, a demo.

You do not need to become an influencer. You need a stranger to conclude, in 20 seconds, that you
are a credible person worth 20 minutes.

## Step 4: a calendar that protects focus

Engineers fear that BD will fragment their day. It will, unless you design for it:

- Block **two or three "customer windows"** per week (for example Tue/Thu 14:00–17:00) and put all
  calls there. Deep-work mornings stay intact.
- Add **15 minutes before** each call for preparation and **10 minutes after** for notes and the
  follow-up email. Calls without both are half as valuable.
- Use a booking link that only offers your customer windows.

## Step 5: a BD journal

Create one note called **BD journal**. After each customer-facing interaction, add three lines:

```text
2026-03-12 — Acme Logistics discovery call (Dana, Eng Manager)
Expected: they need faster rollbacks.
Happened: real pain is coordinating releases across 4 teams; rollbacks are fine.
Next time: ask "walk me through your last bad release" earlier.
```

It takes two minutes and works like a retrospective for your BD skills.

## ▶ Walkthrough

<SequencePlayer
  title="Your weekly BD rhythm as an engineer"
  :actors="[
    { id: 'you', label: 'You', icon: '🧑‍💻' },
    { id: 'tools', label: 'Tracker+notes', icon: '🗂️' },
    { id: 'people', label: 'Customers', icon: '🏢' },
  ]"
  :steps="[
    { from: 'you', to: 'tools', label: 'Monday: review next steps', say: 'On Monday you spend fifteen minutes on your tracker. Every row has a dated next step, so you know exactly who you owe something this week.' },
    { from: 'you', to: 'people', label: 'send follow-ups', say: 'You send the follow-ups that are due. Short, specific, and each one adds something useful.' },
    { from: 'people', to: 'you', label: 'book a call in your window', kind: 'res', say: 'Replies come in and people book time through a link that only shows your customer windows, so your deep-work mornings stay protected.' },
    { from: 'you', to: 'tools', label: 'prep: 15 min before the call', say: 'Before each call you read your notes and the company research, and you write down three questions you must get answered.' },
    { label: 'the call itself', over: ['you', 'people'], say: 'During the call you listen more than you talk, and you agree on a concrete next step before hanging up.' },
    { from: 'you', to: 'tools', label: 'notes + journal: 10 min after', say: 'Right after the call you write notes, update the tracker, and add three lines to your BD journal.' },
    { from: 'you', to: 'people', label: 'same-day recap email', say: 'You send a recap email the same day. It confirms what you heard and the next step, and it is often the most valuable message in the whole deal.' },
    { from: 'you', to: 'you', label: 'Friday: what did I learn?', say: 'On Friday you reread the journal. Patterns appear quickly, and they become hypotheses you test next week.' },
  ]"
/>

## Checklist

- [ ] Workshop kits copied to a **private** location.
- [ ] A **BD tracker** spreadsheet with a "next step (with date)" column.
- [ ] LinkedIn headline and a three-sentence bio.
- [ ] Two or three customer windows blocked in your calendar.
- [ ] A **BD journal** note.

Next: [The business mental model](/start/mental-model).
