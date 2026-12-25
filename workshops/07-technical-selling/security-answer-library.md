# Security answer library

**How to fill this in:** each entry is one canonical question with an approved answer that is true
*today* for a specific product and plan. State what is supported **and what is not**. Link evidence
(SOC 2 section, documentation, policy). Every entry has an owner and a last-reviewed date; review at
least every six months or after any architecture change. If you do not know an answer, write
`ROUTE TO: <owner>` instead of guessing. Never answer for the roadmap. One example entry (fictional,
for Keelson) is filled in; replace the `_____` blanks in the rest.

## Example entry

| Field | Value |
| --- | --- |
| Canonical question | Do you encrypt customer data at rest? |
| Approved answer | Yes. All customer data at rest is encrypted with AES-256 using keys managed by our cloud provider's KMS. Customer-managed keys (BYOK) are not currently supported. |
| Applies to | All plans |
| Evidence | SOC 2 Type II, control CC6.1; Security whitepaper section 3 |
| Variants | "Is stored data encrypted?" / "Describe encryption of data at rest" |
| Owner | Security lead |
| Last reviewed | 2026-10-01 |

## Entry 1: Encryption at rest

| Field | Value |
| --- | --- |
| Canonical question | _____ |
| Approved answer | _____ |
| Applies to (plan / product) | _____ |
| Not supported / limits | _____ |
| Evidence | _____ |
| Variants | _____ |
| Owner | _____ |
| Last reviewed | _____ |

## Entry 2: SSO and MFA

| Field | Value |
| --- | --- |
| Canonical question | _____ |
| Approved answer | _____ |
| Applies to (plan / product) | _____ |
| Not supported / limits | _____ |
| Evidence | _____ |
| Variants | _____ |
| Owner | _____ |
| Last reviewed | _____ |

## Entry 3: Data residency and transfers

| Field | Value |
| --- | --- |
| Canonical question | _____ |
| Approved answer | _____ |
| Applies to (plan / product) | _____ |
| Not supported / limits | _____ |
| Evidence | _____ |
| Variants | _____ |
| Owner | _____ |
| Last reviewed | _____ |

## Entry 4: Audit logging and retention

| Field | Value |
| --- | --- |
| Canonical question | _____ |
| Approved answer | _____ |
| Applies to (plan / product) | _____ |
| Not supported / limits | _____ |
| Evidence | _____ |
| Variants | _____ |
| Owner | _____ |
| Last reviewed | _____ |

## Entry 5: Subprocessors

| Field | Value |
| --- | --- |
| Canonical question | _____ |
| Approved answer | _____ |
| Applies to (plan / product) | _____ |
| Not supported / limits | _____ |
| Evidence | _____ |
| Variants | _____ |
| Owner | _____ |
| Last reviewed | _____ |

## Evidence index

| Document | Where it lives | Access (public / NDA / on request) | Valid until |
| --- | --- | --- | --- |
| SOC 2 Type II report | _____ | _____ | _____ |
| ISO 27001 certificate | _____ | _____ | _____ |
| Pen test summary letter | _____ | _____ | _____ |
| CAIQ / SIG Lite response | _____ | _____ | _____ |
| DPA template | _____ | _____ | _____ |
| Subprocessor list | _____ | _____ | _____ |

## Review checklist before sending any questionnaire

- [ ] Every answer is true today for the plan the customer is buying
- [ ] "Partially" answers explain exactly what is and is not covered
- [ ] No roadmap items answered as "yes"
- [ ] Unknowns routed to the owner, not guessed
- [ ] New approved answers added back to this library
