# Review report: machine-learning-engineering

| Output name | Score before (1-5) | Issues found | Fixes made | Score after (1-5) |
|---|---|---|---|---|
| Model training pipeline | 2 | fs.feature_lookups is not a Feature Store API; no timestamp key so lookups are not point-in-time despite the comment; unpaid/immature invoices give null or wrong labels; early stopping on the test set leaks; gate checks AUC only though the model card lists AP gate; FY comment wrong | Used FeatureLookup with timestamp_lookup_key; matured-invoice filter and unpaid-as-late labels; separate validation split; AUC and AP gates; corrected period comment | 5 |
| Model deployment configuration | 3 | Invalid single-line HCL block with two arguments (canary_size); Graviton ml.m6g instance with an x86 inference image | Expanded canary_size block; switched to ml.m5.large; tied version to registry v14 | 5 |
| Model registry entry | 4 | No link to MLflow source run or serving endpoint; label definition incomplete | Added source and serving meta; clarified label and matured-invoice scope | 5 |
| Model monitoring dashboard | 5 | None material; PSI threshold, prediction mean vs 18% base rate and live AUC gate align with the model card | Unchanged | 5 |
| ML code repository | 3 | Claims no long-lived keys but uses a stored Databricks PAT secret | Switched to Databricks GitHub OIDC federation with a service principal | 5 |

## Cross-deliverable consistency

The five outputs now describe one model: atlas late-payment risk v14 (LightGBM, AUC 0.842, gates AUC 0.81 / AP 0.55), trained weekly in Databricks by N. Okafor, served from SageMaker endpoint atlas-late-payment in ap-southeast-2 with 20% data capture feeding the Datadog drift monitor (PSI warn 0.2). Note: the pack lists data-analytics SFIA skills (DTAN, BINT etc.) for this agent; MLNG fits, but the skill set should be reviewed in the registry.

Verdict: Approved with notes — agent sfiaSkills in the registry duplicate the data-analytics set and should be reviewed
