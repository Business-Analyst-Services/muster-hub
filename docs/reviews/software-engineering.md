# Software engineering — review report

| Output name | Score before (1-5) | Issues found | Fixes made | Score after (1-5) |
|---|---|---|---|---|
| Feature code and pull request | 3 | Upsert keyed on (customerId, version) would create a duplicate draft on a stale version instead of returning 409; P2025 never raised by upsert; customerId taken from body, contradicting design note | Rewrote to create-on-first-save plus versioned updateMany with 409 on 0 rows; customerId from token; unique-constraint handling | 5 |
| Unit and integration tests | 3 | 412 tests vs 410 passed + 1 failed did not reconcile; stale-version test logic would not prove the conflict; no business-impact action | Added 1 skipped to reconcile; rewrote test to v1/v2 conflict; callout adds Xero coverage risk with owner/due; summary heading | 5 |
| Static analysis results | 4 | High KPI (3) read as open while gate says 1 open; SG-140 open with no due date | KPI shows 3 (1 open); added due date to SG-140 | 5 |
| API specification | 3 | Request body included customerId (IDOR risk, contradicts design); 401/403/410/429 error codes not in endpoint responses | Removed customerId from body; aligned response codes and added HTTP column to error table; added sign-off action | 5 |
| Browser tests | 3 | Playwright code never saved a draft, added 1 line and expected 1 while Gherkin says 2 lines and toast | Code adds 2 lines, saves draft, asserts 2 lines and toast | 5 |
| Technical design note | 4 | None material; concise and consistent once code follows token-derived customer ID | No change | 4 |

## Cross-deliverable consistency

All six outputs now describe the same PR #218 / ATL-231 draft-orders change by K. Ng with reviewers R. Singh and A. Lee, the same 30-day TTL, 200-line limit, version-based optimistic locking and token-derived customer ID. The main contradiction (body-supplied customerId in code and API spec versus design note) has been removed, and release 2026.12.3 is consistently gated on SG-102.

Verdict: Approved with notes — SG-102 (JWT alg pinning) must be fixed before release 2026.12.3; flaky ATL-303 and ATL-315 remain open.
