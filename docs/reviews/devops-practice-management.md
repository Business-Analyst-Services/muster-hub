# Review report: DevOps Practice Management (devops-practice-management)

| Output name | Score before (1-5) | Issues found | Fixes made | Score after (1-5) |
|---|---|---|---|---|
| DevOps standards | 4 | Said 4 repos lack branch protection but the repository check shows 3; E8 patch rule misstated as '48 h for critical' (ACSC uses exploit-exists) | Corrected to 3 named repos with staged dates; reworded E8 patch rule | 5 |
| DORA metrics report | 3 | Web team banded Elite despite deploying less than daily; SLO error-budget figures wrong (e.g. 99.94% vs 99.9% leaves 40%, not 62%) and availability/latency differed from the service owner's November report; action not linked to backlog | Web band set to High; SLO actuals aligned to service report (99.92%, 99.4%) with correct budgets (20%, 40%, 60%); action links ENG-36 and INFRA-312 with owner and review date | 5 |
| Engineering improvement backlog | 4 | ENG-44 said 4 repos, contradicting repository check (3 without branch protection) | Summary corrected to 3 repos | 5 |
| Repository standards check | 5 | Counts reconcile (18 of 22 = 82%; 2 critical gaps); clear owner and date | No change | 5 |

## Cross-deliverable consistency

R. Singh owns all four outputs; after fixes the branch-protection gap (3 repos, ENG-44, atlas-xero-sync by 13 Dec, rest by 20 Dec) is stated identically in the standards, backlog and repository check. The DORA report's SLO figures and the 30 Nov invoice batch incident now match the backlog's ENG-36 rationale and the November service figures used elsewhere in Project Atlas.

Verdict: Approved
