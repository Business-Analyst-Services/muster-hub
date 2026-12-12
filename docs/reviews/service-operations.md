# Review report: service-operations

| Output name | Score before (1-5) | Issues found | Fixes made | Score after (1-5) |
|---|---|---|---|---|
| Operational health dashboard | 4 | Covered availability and demand but no golden signals (latency, traffic, errors, saturation) despite the Datadog/Grafana source | Added golden-signals table tying pdf-renderer saturation to the PDF incident and queue-age alert | 5 |
| Incident and change records | 4 | CHG0041895 (hotfix deployed 12 Dec per ops log) missing from the 7-day Atlas* query | Added CHG0041895 as an implemented standard change | 5 |
| On-call handover | 4 | Handover dated 'Mon 15 Dec 2026' but 15 Dec 2026 is a Tuesday | Corrected to Mon 14 Dec 2026 | 5 |
| Error review | 2 | Errors for 5-12 Dec attributed to portal 2.4.0 / api 2.4.1, which were not deployed until CHG0041872 on 13 Dec; ATL-312 reused (already the invoice-pending UI story) | Re-attributed to releases 2.3.8/2.3.9; TypeError fix targeted to 2.4.0 under CHG0041872; lock timeout ticket renumbered ATL-329 | 5 |
| Operations log | 3 | atlas-api 1.42.3 version scheme conflicts with 2.3.x/2.4.x releases elsewhere; WAF action not tied to emergency change CHG0041901 | Version set to 2.3.10; WAF entry references CHG0041901 | 5 |

## Cross-deliverable consistency

Records, ops log, handover, Sentry review and dashboard now share one timeline: INC0012418 PDF errors raised 11 Dec and mitigated at 6 pods, PRB0004107 in RCA, hotfix CHG0041895 and emergency WAF change CHG0041901 on 12 Dec, Atlas 2.4.0 deployed via CHG0041872 on 13 Dec, and handover on Mon 14 Dec. Release numbering (2.3.x before 13 Dec, 2.4.x after) and owners (S. Walker, P. Shah, A. Lee, K. Ng, M. Okafor) are consistent.

Verdict: Approved
