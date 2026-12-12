# Platform engineer — review report

| Output name | Score before (1-5) | Issues found | Fixes made | Score after (1-5) |
|---|---|---|---|---|
| Platform infrastructure-as-code | 5 | None; private endpoint, KMS secrets encryption, audit logs, tags and Graviton node group are sound | No change | 5 |
| Cluster configuration | 3 | Comment claimed default deny but no default-deny policy existed, leaving other pods open | Added namespace-wide default-deny ingress NetworkPolicy plus scoped allow | 5 |
| Edge / DNS configuration | 3 | Invalid HCL (comma-separated attributes inside edge_ttl block); comment referred to checkout instead of invoice API | Fixed block syntax and comment | 5 |
| Platform observability dashboards | 4 | Owner A. Lee clashes with A. Lee as PMO manager on Project Atlas; SLO budget maths verified correct | Owner set to T. Nguyen (IT platforms lead) | 5 |
| Platform runbook | 2 | No prerequisites or rollback section; DB step restarted pods (does not relieve connections); escalation named the BA, AR lead and CFO as DBA / IC / eng manager | Added prerequisites and rollback, DB step now caps pool (links PLAT-88), escalation table rebuilt with correct roles (6 rows) | 5 |

## Cross-deliverable consistency

All five outputs now describe the same atlas-prod EKS cluster in ap-southeast-2, namespace atlas, atlas-api deployment (HPA 10 max, port 8080), RDS atlas-db (200 connections), atlas.example.com edge and the "Atlas Platform - Golden Signals" dashboard; alert thresholds in the runbook match dashboard thresholds (190 connections) and ownership is consistently T. Nguyen.

Verdict: Approved
