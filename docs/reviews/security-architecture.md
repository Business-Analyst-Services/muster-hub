# Security Architecture (SCTY, VUAS, PENT, AUDT, SCAD) - review report

| Output name | Score before (1-5) | Issues found | Fixes made | Score after (1-5) |
|---|---|---|---|---|
| Threat model | 4 | Customer identity named as Entra ID B2C (no longer sold to new tenants; successor is Entra External ID); no follow-up actions | Renamed to Entra External ID; added owner/date actions linking to pen test and Semgrep | 5 |
| Security architecture document | 4 | Same B2C naming; no measurable posture summary | Updated identity control; added KPI tiles (E8 ML2 coverage, open threats, Security Hub score) consistent with other outputs | 5 |
| Static analysis rule set | 3 | atlas-long-presigned-url fired on every expiry including compliant 1-5 min values (false positives) | Added metavariable-comparison $N > 5 | 5 |
| Dependency risk report | 3 | KPI shows 6 High but only 3 listed | Added the three missing High findings with owners and dates; added verification owner | 5 |
| Cloud security configuration review | 5 | Findings, CIS/FSBP control IDs, owners and dates coherent | No change | 5 |

## Cross-deliverable consistency
Threats in TM-003 (T-02, T-04) are enforced by named Semgrep rules, the security architecture zones match the threat model trust boundaries, and the Security Hub score (87%) and Feb 2027 pen test are quoted consistently. Owner R. Singh, account atlas-prod in ap-southeast-2/-4 and Dec 2026 dates align across all five.

Verdict: Approved
