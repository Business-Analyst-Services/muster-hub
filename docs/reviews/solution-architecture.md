# Review report: solution-architecture

| Output name | Score before (1-5) | Issues found | Fixes made | Score after (1-5) |
|---|---|---|---|---|
| Solution architecture document | 4 | R-014 callout cited ADR-007 (event-driven invoicing, already accepted 26 Nov) for an open Salesforce limit decision; Salesforce integration pattern contradicted the container view (MuleSoft adapters); no next actions | Re-pointed to ADR-008; Salesforce row now via MuleSoft; added Next steps with owners and dates | 5 |
| C4 context and container diagrams | 5 | None material; containers, trust boundaries and TM-003 align | No change | 5 |
| Architecture decision records | 5 | Complete Nygard structure; numbers consistent (650 ms vs ~600 ms saving) | No change | 5 |
| Options analysis with cloud costings | 3 | Claimed Option 2 had the lowest 3-year cost, but Option 1 (A$1.31m) is lower; no decision sought for a steering paper | Reworded recommendation to lowest cost option meeting target without rewrite; added Decision sought section | 5 |
| Non-functional requirements list | 4 | ATL-91 requirement not testable wording; ATL-92 'business hours' contradicts 99.9% monthly target; ADR-008 link missing | Reworded ATL-91/ATL-92 to measurable statements; added ADR-008 link | 5 |

## Cross-deliverable consistency

All five deliverables now use the same Project Atlas figures: 99.9% order API availability, p95 < 400 ms at 180 orders/s, RPO 15 min / RTO 2 h, EventBridge invoicing (ADR-007), MuleSoft for SAP and Salesforce, and the same people (M. Chen, K. Ng, A. Lee, J. Patel, R. Singh). The Salesforce limit risk R-014 is consistently tied to the pending ADR-008, and the A$34.8k/month Option 2 run cost sits within the SAD's A$38k cost ceiling.

Verdict: Approved
