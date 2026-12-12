# Infrastructure operations — review report

| Output name | Score before (1-5) | Issues found | Fixes made | Score after (1-5) |
|---|---|---|---|---|
| Infrastructure health dashboard | 2 | Error budget remaining wrong for 4 of 5 SLOs (e.g. 99.94% vs 99.9% leaves 40%, not 62%; checkout and event delivery only 20% left, so status should not be OK); widgets referred to Aurora/ECS while the Atlas platform runs on RDS Postgres and EKS | Recomputed error budgets and set two SLOs to At risk; renamed widgets to RDS/EKS; insight callout now references CHG0043 and a release freeze | 5 |
| Infrastructure incidents and changes | 3 | CHG0043 "Scheduled 10 Dec" was already past while the dashboard still asked for the same fix "today"; ECS AMI refresh conflicted with EKS estate | CHG0043 rescheduled to 15 Dec and referenced from dashboard; CHG0044 now an EKS node AMI refresh | 5 |
| On-call escalation | 5 | None; levels, timings and alert routing consistent with dashboard thresholds (DLQ > 100) | None | 5 |
| Capacity report | 3 | Used ECS/Aurora terms inconsistent with the EKS/RDS platform; storage row lacked capacity and exhaustion date | Renamed to EKS pods / RDS writer; RDS storage row now 1.4 of 2 TB, 30% headroom, Aug 2027 (matches platform report) | 5 |

## Cross-deliverable consistency

All outputs now describe the same Project Atlas production estate (EKS atlas-api pods, RDS atlas-db, Peppol adapter) and share incident INC0089213, change CHG0043 and owners K. Ng and A. Lee. The dashboard, incident record and on-call policy agree on the Peppol timeout issue and the DLQ > 100 alert. Monthly cost (A$41.2k) and Savings Plan coverage (64%) still differ from the Platform and Finance agents and should be reconciled from one Cost Explorer source.

Verdict: Approved with notes — implement CHG0043 on 15 Dec and reconcile cost figures with Platform and Technology finance.
