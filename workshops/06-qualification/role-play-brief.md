# Role-play brief: Northwind Health

How to fill this in: this file has two parts. The **seller** reads Part A only and prepares with
it. The person playing the **prospect** reads both parts and follows the reveal rules strictly
during the call. After the call, the seller reads Part B and uses the hidden-facts checklist in
`discovery-call-scorecard.md` to see what they uncovered. All companies and people are fictional.

---

## Part A: seller brief (public information)

**You are:** an engineer at **Keelson**, a hosted feature-flag and release platform for frontend
teams. Team plan about $20 per seat per month. Enterprise plan adds SSO, audit logs, EU or US data
residency and an SLA. Open-source SDKs for React, Next.js, Vue and Node.

**Prospect:** **Northwind Health** builds a web app that about 300 outpatient clinics use for patient
scheduling and check-in. About 400 employees, about 35 frontend engineers (React, TypeScript).
Customers are in the US and the EU.

**What you found in research (15 minutes):**

- Job post (last month): "Senior Frontend Engineer: help us ship smaller changes more often, safely."
- Engineering blog (two months ago): a post about moving to a monorepo.
- Status page: one "scheduling degraded" incident in October, lasting about an hour, during the day.
- Press release: Northwind signed a large clinic group, **Contoso Clinics**, last year.

**Your contact:** **Sam Okafor**, Engineering Manager, Scheduling Web. Replied to your cold email
("Sure, 30 minutes, but I am not sure we are buying anything right now").

**Your call:** 30 minutes, video. Goal: understand their situation and agree a next step, or decide
there is no fit.

*Prepare using the workshop Step 1: upfront contract, three hypotheses, six to eight questions, the
next step you want, and your walk-away condition.*

---

## Part B: prospect brief (CONFIDENTIAL, sellers do not read before the call)

**You are:** Sam Okafor, Engineering Manager, Scheduling Web at Northwind Health. Friendly, busy,
slightly skeptical of vendors. You took the call because the cold email mentioned rolling out
changes clinic by clinic, which is on your mind.

**How to play:**

- Answer situation questions openly but briefly.
- Only reveal a hidden fact when the seller asks a question that meets its **reveal rule**. Do not
  volunteer.
- If the seller pitches for more than a minute, get visibly less engaged ("OK... interesting").
- If the seller summarises accurately, warm up a little.
- Agree to a next step only if it is specific and you can see value in it. If asked for "a demo next
  week" without context, say "maybe, send me something first".

### Situation (share freely when asked)

- Monthly releases, done at night (10 pm to 1 am) to avoid clinic hours.
- Flags are environment variables; changing one needs a deploy.
- Rollback is a full redeploy, about 50 minutes.
- 35 frontend engineers in 5 teams; a platform team of 4 led by **Raj Patel**.

### Hidden facts and reveal rules

| # | Hidden fact | Reveal rule (what the seller must do) |
| --- | --- | --- |
| H1 | Three incidents this year hit clinics during opening hours. The worst (October) broke check-in for about an hour across 40 clinics. | Seller asks about the last time a release went wrong, or what happened in a specific incident |
| H2 | The October incident triggered **SLA credits of about $60k** to Contoso Clinics. | Seller asks an implication question about consequences or cost ("what did that cost?", "who noticed?") |
| H3 | Contoso Clinics' contract **renews in April**, and their ops director has asked for "a credible plan to stop release incidents" before renewing. The contract is worth about $1.2M a year. | Seller asks "why now?", "what happens if nothing changes?", or about deadlines |
| H4 | A new **self check-in feature** is ready but is waiting, because leadership wants it rolled out to a few clinics first and there is no safe way to do that. | Seller asks what the slow release process is holding back, or about the roadmap |
| H5 | Two engineers lose about two nights a month on release duty; one senior engineer has said she will leave if night releases continue. | Seller asks how the process affects the team, or a follow-up like "tell me more" about release nights |
| H6 | The VP of Engineering, **Lena Fischer**, owns the tooling budget; anything over $50k a year also needs CFO approval. | Seller asks who else would be involved in a decision, or how tools are bought |
| H7 | Raj (platform) has proposed **building an internal flag service** in Q1, estimated at "a few weeks" (Sam privately thinks it would take a quarter). | Seller asks what they have tried or considered, or about alternatives |
| H8 | Any vendor touching production needs a **security review** (questionnaire, DPA, HIPAA considerations for US data, EU data residency for EU clinics). Usually 4 to 6 weeks. | Seller asks about the decision process, requirements or what a vendor must have |
| H9 | Must-haves: audit trail of who changed which flag (compliance), gradual rollout by clinic, EU/US data residency, SSO. | Seller asks what a solution would need to do, or a need-payoff question |

### Hard constraint (only if asked directly about hosting)

Northwind accepts SaaS vendors with a signed DPA and data residency. It does **not** require
on-premise hosting.

### What would make Sam agree to a next step

A specific proposal such as a technical session with Raj, and a short written summary Sam can
forward to Lena. Sam will offer to set up a meeting with Lena **only if** the seller has uncovered
H2 or H3 and asks for it.
