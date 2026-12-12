# Infrastructure platform management — review report

| Output name | Score before (1-5) | Issues found | Fixes made | Score after (1-5) |
|---|---|---|---|---|
| Platform roadmap | 4 | Graviton saving (~A$4k/month) overstated: 20% of the A$17.4k EC2/EKS line in the cost report is ~A$3.5k | Metric corrected to ~A$3.5k/month | 5 |
| Platform change records | 3 | CAB approval dated 16 Dec, after the 11 Dec reporting date of the other outputs; backout for the one-way control plane upgrade was vague ("stg-tested procedure") | CAB moved to 9 Dec; backout now states node rollback timing and a fix-forward plan using version skew support | 5 |
| Platform cost and capacity report | 3 | Total MoM change shown as +6.4% but Oct line items sum to A$46.0k, giving +4.8% | Delta corrected to +4.8% with Oct baseline shown; capacity headroom maths verified | 5 |
| Platform health report | 5 | None; error budget figures and RDS 91% connections match the capacity report (182/200) | None | 5 |
| Platform backlog | 4 | PLAT-88 (RDS Proxy) and PLAT-91 due 20 Dec, the day the holiday change freeze starts | Due dates moved to 19 Dec to land before the freeze | 5 |

## Cross-deliverable consistency

All outputs share owner A. Lee, the same EKS atlas-prod / RDS atlas-db estate, EKS 1.30 upgrade (CHG0052 / PLAT-102 on 18 Dec), RDS Proxy (PLAT-88 / CHG0053) and the 20 Dec freeze. Cost figures now reconcile between the roadmap and cost report, and backlog due dates fall before the freeze set in the change record. Cross-agent note: the Technology finance outputs use a different AWS monthly figure (A$44k budget) and Savings Plan coverage (38%); align these through a single FinOps source next cycle.

Verdict: Approved with notes — Savings Plan decision needed from the CIO by 19 Dec; reconcile cloud cost baselines with Technology finance.
