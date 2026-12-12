# Performance analysis — review report

| Output name | Score before (1-5) | Issues found | Fixes made | Score after (1-5) |
|---|---|---|---|---|
| Performance dashboard | 3 | Order API error budget shown as 61% left (should be 40% for 99.94% vs 99.9%); credit notes 1.9% contradicts 99.3% invoice accuracy (0.7% credited); empty availability delta; 'n/a' API row; SLO table unheaded | Recomputed budget; aligned credit-note measure; filled delta; API row zeroed; added SLOs heading; callout quantified with owners/dates | 5 |
| KPI definitions | 4 | No definition for portal order share used in the review pack | Added Portal order share KPI and usage rule | 5 |
| Digital usage report | 4 | No overview heading; next actions lacked owner and impact | Added heading and owned action with impact | 5 |
| Performance review pack | 3 | Billing accuracy rated Green at 99.3% against a 99.5% target; 'portal adoption 46% of orders' conflates two KPIs; no risks or next steps | RAG set to Amber; wording uses portal order share; added risks and next steps | 5 |

## Cross-deliverable consistency

Figures now agree across dashboard, definitions and pack: DSO 41 days vs < 42 target, invoice accuracy 99.3% vs 99.5%, billing calls 8,900 vs 7,500 (19% over, 38% freight), cost per invoice AUD 0.31, availability 99.94%, portal channel 46% of 612k orders. KPI owner N. Fraser and ATL-355 / ATL-330 references are consistent, and Q2 FY27 timing (Nov data, 11 Dec review) is coherent.

Verdict: Approved with notes — Xero export SLO breach needs a fix plan by 20 Dec; ATL-355 awaits decision.
