# Review report: Security Risk Management, Audit and Compliance (security-risk-management-audit-and-compliance)

| Output name | Score before (1-5) | Issues found | Fixes made | Score after (1-5) |
|---|---|---|---|---|
| Risk register entries | 4 | First heading 'Next review' did not describe the table; heat summary did not tie exposure to risk IDs or give a review date | Renamed heading; heat summary now cites R-007/R-011/R-014, expected rating movement and next review date | 5 |
| Control evidence pack | 5 | Counts reconcile (79 passing + 7 exceptions = 86); exceptions match Jira and gap assessment | No change | 5 |
| Compliance gap assessment (Essential Eight / ISO 27001) | 3 | Patch-applications gap misstated the ML2 requirement (14d vs 48h); backups gap contradicted the passing restore test in the evidence pack; roadmap omitted three strategies; no decision sought | Corrected patch gap to ACSC wording; reworded backups gap to reference 14 Nov test and ATL-SEC-61; linked admin gap to R-011; added roadmap rows; callout now asks CISO for budget decision with date | 5 |
| Security policy documents | 3 | Policy v3.2 shown effective 1 Jan 2027, contradicting the evidence pack (signed 12 Aug, passing in Jul-Nov audit period); policy mandates JIT/no shared accounts without noting current exceptions | Meta now Approved 12 Aug 2026, Effective 1 Sep 2026, Next review Aug 2027; callout lists the transitional exceptions R-011 and ATL-SEC-58 | 5 |
| Audit findings and remediation tickets | 5 | Keys, due dates and statuses consistent with evidence pack (ATL-SEC-58 due 13 Dec) and auditor follow-up | No change | 5 |

## Cross-deliverable consistency

After fixes, all outputs share R. Singh as GRC owner, the same Atlas scope, ATL-SEC ticket keys, risk IDs and dates: the MFA service-account exception (ATL-SEC-58, 13 Dec), the 9 Dec audit fieldwork, policy ISP-04 v3.2 approved 12 Aug, and the backup/restore position (14 Nov restore test passed; invoice archive untested). Gap assessment and risk register now cross-reference the same risks.

Verdict: Approved with notes — ML2 budget (AUD 410k) awaits CISO decision on 18 Dec; ATL-SEC-58 must close before auditor follow-up on 20 Jan 2027.
