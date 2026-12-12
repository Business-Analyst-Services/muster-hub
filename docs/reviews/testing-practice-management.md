# Testing Practice Management (testing-practice-management) review

| Output name | Score before (1-5) | Issues found | Fixes made | Score after (1-5) |
|---|---|---|---|---|
| Test standards and templates | 4 | Gave entry criteria but no exit criteria, so the coverage report's 95%/0 S1 gate had no source standard | Exit criteria callout added, consistent with the coverage report | 5 |
| Test coverage report | 4 | Labelled 'R1 test plan' but includes R2 invoicing epic; gaps list missed the uncovered NFR story and the failing accessibility tests, which breach the practice standard; projection had no fallback | Plan label corrected; pass-rate basis shown (325/359); NFR and a11y gaps added with actions; projection quantified with a fallback | 5 |
| Test automation framework standards | 4 | Expected totals relied on unstated prices (A$1,320 and the credit-limit breach could not be checked) | Price comments make both assertions traceable; negative-path assertion strengthened | 5 |

## Cross-deliverable consistency

All three outputs apply one practice owned by L. Brooks. The levels, tools (Playwright, axe, k6, Xray), 80% new-code coverage, accessibility gate of 0 critical/serious, and 95% coverage / 0 S1 exit criteria are the same wherever they appear. The coverage report uses the Project Atlas epics (ATL-20/30/40/90) and the SAP sandbox dependency (I-009), and the reference Playwright spec follows the role-locator, fixture and @a11y tagging rules in the standards.

Verdict: Approved
