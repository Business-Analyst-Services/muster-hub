# Software engineering practice management — review report

| Output name | Score before (1-5) | Issues found | Fixes made | Score after (1-5) |
|---|---|---|---|---|
| Engineering standards | 4 | DORA tiles had empty deltas so no baseline against targets; no consequence for non-compliance | Added current DORA values and compliance/enforcement rule | 5 |
| Code quality report across repos | 4 | Malformed change ID CHG0041; recommendation had no owner or date | Change CHG0041930 with owner/due; added action for other failing repos | 5 |
| Secure coding rules | 5 | None; rules valid Semgrep syntax mapped to CWE/OWASP/APP 11, consistent with secure-coding standard | No change | 5 |
| Repository health review | 4 | One action lacked owner and date | Added owner and date | 5 |

## Cross-deliverable consistency

Standards, SonarQube report, Semgrep rules and GitHub review cover the same 14 Atlas repos (order-service, invoice-service, portal-web, gateway, xero-adapter, reporting-jobs shown), owner G. Russo, and agree that invoice-service, xero-adapter and reporting-jobs are the weak repos; the Semgrep High+ gate matches the security standard.

Verdict: Approved
