# Outreach sequence

How to fill this in: write each touch as a **template** with personalisation slots in
`[square brackets]`. Every touch must pass one test: *is this email worth reading on its own?*
Keep emails between 50 and 125 words, plain text, at most one link. Then fill in the
personalisation checklist for each A-tier email and the experiment plan at the bottom.

## Sequence overview

| Touch | Day | Channel | Purpose | Ask |
| --- | --- | --- | --- | --- |
| 1 | 1 | Email | Relevance, problem, proof, small ask | _____ |
| 2 | 3 | LinkedIn | Connection note, no pitch | none |
| 3 | 5 | Email | Add value (resource, snippet, data point) | _____ |
| 4 | 10 | Email | Different angle or persona problem | _____ |
| 5 | 17 | Email | Breakup: close the loop politely | name of the right person, if not them |

Stop conditions: any reply, opt-out or bounce ends the sequence immediately.

## Touch 1: first email

Subject (2–5 words, no fake "Re:"): _____

```text
Hi [first name],

[Relevance: one sentence that proves you wrote this for them]

[Problem hypothesis: teams like yours often...]

[One concrete proof point]

[Low-friction ask, answerable in one word]

[Opt-out line, e.g. "If this is not relevant, just say so and I will not follow up."]
[Name, role, company]
```

## Touch 2: LinkedIn connection note (no pitch)

```text
Hi [first name], [specific reference to their work]. [Who you are in one line].
Happy to connect.
```

## Touch 3: value-add follow-up

*What useful thing will you give?* _____

```text

```

## Touch 4: different angle

*Which second problem or persona hypothesis will you test?* _____

```text

```

## Touch 5: breakup email

```text

```

## Personalisation checklist (one row per A-tier account)

| Account | Relevance line specific? | Connected to the problem? | Proof point fits them? | Ask is one word? | Opt-out present? |
| --- | --- | --- | --- | --- | --- |
| | | | | | |
| | | | | | |
| | | | | | |
| | | | | | |
| | | | | | |

## Experiment plan

| Field | Value |
| --- | --- |
| Variable tested (only one) | _____ |
| Variant A | _____ |
| Variant B | _____ |
| Primary metric | Positive reply rate |
| Sends per variant before deciding | _____ |
| Decision rule | _____ |
| Revenue target / deal size used in funnel math | _____ |
| Accounts to contact per week (from funnel math) | _____ |

## Deliverability checklist

- [ ] Sending from a separate domain or subdomain, not the main product domain
- [ ] SPF record present
- [ ] DKIM signing enabled
- [ ] DMARC record present (at least `p=none` with reports, ideally `quarantine`)
- [ ] Mailbox warmed up; daily volume kept modest
- [ ] Addresses verified to keep bounces low
- [ ] Tracking replies, not opens
