# Data Science (DATM, DTAN, DBDS, DENG, MLNG, BINT) - review report

| Output name | Score before (1-5) | Issues found | Fixes made | Score after (1-5) |
|---|---|---|---|---|
| Analysis notebook | 4 | Sound RFM analysis; 18-month window and 60-day threshold match findings | No change | 4 |
| Trained model and model card | 3 | Holdout Sep-Oct 2026 is impossible as at Dec 2026 (90-day labels not matured); training window overlapped holdout | Training snapshots Jun 2024-May 2026, out-of-time holdout Jun-Aug 2026; label-maturity note; next steps with owners | 5 |
| Feature dataset | 4 | Clear grain, point-in-time and PII controls | No change | 4 |
| Model code | 3 | Random stratified split contradicted the out-of-time holdout in the model card; loaded a single snapshot only; gate comment vague | Loads all snapshots to cut-off, time-based split at 1 Jun 2026, gate references v1 production AUC 0.79 | 5 |
| Findings summary | 4 | Holdout period inconsistent with corrected model card; recommendation lacked owners | Updated method line; added owners and 90-day review date | 5 |

## Cross-deliverable consistency
All outputs refer to atlas-churn-xgb-v2, FEATURES.CUSTOMER_90D, the five behavioural features, AUC 0.84, 18% positive/at-risk rate (scale_pos_weight 4.5 matches) and owner R. Singh with A. Lee for Sales Ops. The evaluation period is now the same (Jun-Aug 2026) in the model card, training code and findings.

Verdict: Approved
