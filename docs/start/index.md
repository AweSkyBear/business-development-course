# Welcome & how to learn

> You already build things people use. This course teaches you how those things find customers,
> turn into revenue, and grow, and how to take part in that with the same confidence you have in
> your code.

## Who this is for

You are a software engineer. Maybe you write React all day, maybe you are full-stack, maybe you
lead a team. You are comfortable with APIs, data, debugging and shipping. What happens **between a
product existing and a customer paying for it** is a bit of a black box, and the words people use
for it ("pipeline", "ICP", "MEDDICC", "champion", "NRR") sound like a different language.

You might be here because:

- you have been asked to join **sales calls** or give **demos** and want to be great at it;
- your company wants to build **integrations and partnerships**, and you are the one scoping them;
- you are thinking about a move into **Solutions Engineering, DevRel or a founding role**;
- you have a **side project or startup** and need your first customers;
- or you simply want to understand **how your work turns into revenue**, because that is what
  separates senior engineers from staff engineers, CTOs and founders.

This course does not assume any business background. It does assume you are a working professional:
we skip motivational fluff and go straight to the practices real BD and sales teams use every day.

## What you will be able to do

By the end of the course you will be able to:

- **Explain how a software company makes money**, and where BD, sales, marketing and success fit.
- **Define who your best customers are** (ICP, personas, buying committees) and size the market.
- **Articulate value** in business terms and reason about **pricing and unit economics**.
- **Run customer discovery interviews** that produce evidence rather than compliments.
- **Start conversations** with cold outreach and warm intros that people actually answer.
- **Run discovery calls and qualify** opportunities honestly with frameworks like MEDDICC.
- **Give discovery-led demos**, run **proofs of concept** with success criteria, and survive
  **security reviews and RFPs**.
- **Write proposals**, handle **objections**, **negotiate** and read the main **contracts**.
- **Build partnerships**: integrations, channels, cloud marketplaces and developer ecosystems.
- **Run a pipeline like a system**: stages, conversion math, CRM data and forecasting.
- **Grow relationships**: executive communication, networking, account management and expansion.

Everything comes together in a capstone: a **go-to-market plan and pitch** for a developer product.

## How every lesson works

Each lesson follows the same rhythm, so you always know where you are:

| Part | What it is |
| --- | --- |
| **Why it matters** | The real situation where an engineer meets this topic. |
| **Concepts** | Short sections with frameworks, templates, real email copy and call scripts. Look for the 🌉 *Engineering bridge* callouts: they connect each idea to something you already know from building software. |
| **▶ Walkthrough** | An animated, narrated diagram of a conversation, deal or handoff: the course's built-in video. Step through it, or press play and turn on 🔊 narration to have your browser read it aloud. |
| **🧮 Calculators** | Where numbers matter (unit economics, funnel math) you get a live calculator to play with. |
| **Common pitfalls** | The mistakes everybody makes once. Make them here instead of in front of a customer. |
| **Quiz** | 3–5 scenario questions with explanations. Wrong answers are where the learning happens. |
| **Key takeaways** | The lesson on a sticky note. |

At the bottom of every lesson you can **mark it complete**. Progress is stored only in your browser
(`localStorage`): no account, no tracking, works offline. Your dashboard lives at
[Your progress](/progress).

Each module ends with a **hands-on workshop**: a guided page with steps, model answers and a
self-review rubric, plus a kit of templates in the `workshops/` folder of the repository.

### Try the walkthrough player

This is what a walkthrough looks like. Press **Next** (or play) to step through it.

<SequencePlayer
  title="How a walkthrough works"
  :actors="[
    { id: 'you', label: 'You', icon: '🧑‍💻' },
    { id: 'customer', label: 'Customer', icon: '🏢' },
  ]"
  :steps="[
    { from: 'you', to: 'customer', label: 'a question or a message', say: 'This is a walkthrough. Each step draws one arrow and shows a caption like this one. Blue solid arrows are things you send or ask.' },
    { from: 'customer', to: 'you', label: 'a reply', kind: 'res', say: 'Replies are drawn as green dashed arrows.' },
    { from: 'customer', to: 'you', label: 'an objection', kind: 'error', say: 'Red arrows are objections, problems or lost deals. They are normal, and most lessons show you how to handle them.' },
    { label: 'Notes span several people', over: ['you', 'customer'], say: 'Yellow notes describe something that involves several people at once, like a meeting or a decision.' },
    { from: 'you', to: 'you', label: 'prepare, think, update notes', say: 'Self-steps show internal work, like preparing for a call. Turn on narration and your browser reads every caption aloud.' },
  ]"
/>

### Try a quiz

<Quiz :questions="[
  { q: 'Where is your course progress stored?', options: ['On a course server, linked to your email', 'In your browser localStorage', 'In a cookie sent to GitHub'], answer: 1, explain: 'Progress lives only in your browser. Clearing site data resets it, and nothing is sent anywhere.' },
  { q: 'What should you do before filling in a workshop template with real customer information?', options: ['Commit it to the public course repository', 'Copy the kit into a private folder or workspace first', 'Email it to the course author'], answer: 1, explain: 'Real names, deals and notes about customers are confidential. Always work in a private copy.' },
]" />

## How to get the most out of it

::: tip Use a real target
Pick one **real context** to apply every module to: your employer's product, a side project, or a
product you admire. If you have none, use the course's running example, **Keelson**, a fictional
hosted feature-flag and release platform for frontend teams. Workshops always include a Keelson
example answer so you can compare.
:::

::: tip Practice out loud
BD is a performance skill, like public speaking or pair programming. Reading about discovery
questions is not the same as asking them. The workshops include role-plays: do them with a
colleague or friend, even if it feels awkward. Especially if it feels awkward.
:::

::: tip Keep a BD journal
After every customer conversation, demo or partner call, write three lines: what you expected, what
happened, what you will do differently. It is a retrospective for your BD skills, and it compounds
quickly.
:::

## Next

1. [Set up your BD toolkit](/start/setup) (15 minutes, all free).
2. Read [The business mental model](/start/mental-model): the handful of ideas every other module
   builds on.
3. Start [Module 01: BD Foundations](/modules/01-foundations/).
