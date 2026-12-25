# Integration scoping

**How to fill this in:** this is the engineering half of an integration partnership. Fill it in
with the partner's engineer or product manager on a scoping call, then share it with both teams
before anyone commits to a date. Prompts are in *italics*; replace every `_____`. If a section
does not apply, write why instead of deleting it. Spend most of your time on events (idempotency)
and ownership: they decide whether the integration still works in a year.

---

**Integration:** _____ x _____ **Version of this doc:** _____ **Authors:** _____

## 1. Use cases (2–3 user stories)

1. *As a _____, when _____, I want _____ so that _____.*
2. _____
3. _____

**Explicitly not doing in v1:** _____

## 2. Auth

| Question | Answer |
| --- | --- |
| Mechanism *(OAuth app, signed app install, API key, service account)* | |
| Scopes requested on their side (least privilege) | |
| Scopes or keys needed on our side | |
| Where tokens are stored and how they are encrypted | |
| Token refresh and revocation (what happens on uninstall?) | |

## 3. Data flow

| Object | Direction *(us → them, them → us, both)* | Real-time or batch | Source of truth | Notes |
| --- | --- | --- | --- | --- |
| | | | | |
| | | | | |

**Personal data involved?** *(names, emails, IPs)* _____ **Legal basis / DPA needed?** _____

## 4. Events and webhooks

| Event | Producer | Consumer | Action taken | Idempotency key |
| --- | --- | --- | --- | --- |
| | | | | |
| | | | | |

- Signature verification method: _____
- Delivery guarantee *(at-least-once? ordering?)*: _____
- Retry behaviour and our response time budget: _____
- Duplicate handling *(e.g. store event id for N days)*: _____

## 5. Limits and environments

- Rate limits (theirs / ours): _____
- Pagination and payload limits: _____
- Sandbox or test accounts available: _____

## 6. Versioning

- Their deprecation policy and notice period: _____
- Who watches their changelog: _____
- How we version our side of the integration: _____

## 7. Ownership

| Item | Owner team | Backup |
| --- | --- | --- |
| Code | | |
| Marketplace listing | | |
| Docs | | |
| On-call / incidents | | |
| Synthetic end-to-end test | | |

## 8. Support routing

- Customer reports a bug to us: _____
- Customer reports a bug to them: _____
- Shared escalation channel and response time: _____

## 9. Estimate

| Work item | Estimate | Notes |
| --- | --- | --- |
| | | |
| Maintenance per month | | |

## 10. Launch checklist

- [ ] Private beta with _____ customers (names or count)
- [ ] Security review on both sides
- [ ] Listing submitted and approved
- [ ] Docs page and quickstart published
- [ ] Support teams briefed on both sides
- [ ] Analytics events for install, activation, usage
- [ ] Launch content (blog post, changelog, email)
- [ ] Success metrics and review date agreed: _____
