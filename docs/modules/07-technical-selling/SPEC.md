# SPEC — Module 07: Technical Selling

Parent: [../../../SPEC.md](../../../SPEC.md) · Authoring rules: [../../SPEC.md](../../SPEC.md) ·
Workshop kit: [`workshops/07-technical-selling`](../../../workshops/SPEC.md)

## Objectives

After this module the learner can:

- Plan and run a **discovery-led demo** (tell-show-tell, outcome first, persona-specific stories)
  instead of a feature tour, on a demo environment that will not fail live.
- Decide **whether** a proof of concept is warranted, and if so scope, timebox and run it with
  **written success criteria** agreed before kickoff, ending in a readout that leads to a decision.
- Translate customer requirements into a **solution design**: architecture and integration
  diagrams, sizing, custom work vs roadmap, and a technical proposal document.
- Handle **RFPs, security questionnaires and procurement**: go/no-go for RFPs, an answer library,
  SOC 2 / ISO 27001 / GDPR / DPA basics, and accurate answers that never overclaim.

## Lessons

| File | Must cover | Walkthrough(s) |
| --- | --- | --- |
| `index.md` | Overview page | — |
| `01-demos.md` | Discovery-led demo vs feature tour; tell-show-tell; outcome first ("money shot"); persona demo stories; demo environments and data (seed scripts, reset, offline fallback, recorded backup, no live-production risk); handling questions mid-demo (park, answer, or "great question, it is in minute 12"); recording etiquette; demo script template | A 20-minute Keelson demo for Northwind Health |
| `02-poc-pilots.md` | POC vs pilot vs trial table; when NOT to do a POC; success criteria written upfront (template); scoping, timeboxing, resourcing on both sides; technical win vs business win; free-consulting trap; kickoff and readout agendas | A 2-week POC from kickoff to readout with Acme Logistics |
| `03-solution-design.md` | Requirements to architecture (must/should/could, constraints, non-functional requirements); reference architectures; integration diagrams; sizing and estimates (with ranges and assumptions); custom work vs roadmap vs partner; saying no gracefully (script); technical proposal document structure | Contoso Retail requirements to a solution proposal |
| `04-rfps-security.md` | RFI/RFP/RFQ; go/no-go scorecard for RFPs; answer library; security questionnaires (SIG, CAIQ), SOC 2 Type I/II, ISO 27001, GDPR, pen tests, trust centers, DPA, subprocessors; procurement and vendor onboarding steps; how engineers help (accurate, scoped answers, never overclaim) | Fabrikam Bank enterprise procurement path |
| `workshop.md` | Guided workshop (see below) | — |

## Workshop — `workshops/07-technical-selling`

"A discovery-led demo and POC plan". Using a discovery summary (Northwind Health, provided) or the
learner's own product, the learner writes a 20-minute demo script, a POC success plan with
measurable criteria and a timeline, and five entries of a security answer library.

Kit files: `README.md`, `demo-script-template.md`, `poc-success-plan.md`,
`security-answer-library.md`.

## Videos

Optional. None required; the walkthroughs are the lesson videos. Add only IDs verified with
`node scripts/verify-videos.mjs`.
