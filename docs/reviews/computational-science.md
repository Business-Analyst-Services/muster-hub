# Computational Science (SCMO) - review report

| Output name | Score before (1-5) | Issues found | Fixes made | Score after (1-5) |
|---|---|---|---|---|
| Scientific computing notebook | 4 | Valid Monte Carlo (seeded, Poisson with weekday seasonality, lead time); parameters plausible | No change | 4 |
| Model or simulation code | 4 | WORKERS constant unused and described as ECS tasks while Atlas runs on EKS | WORKERS now drives the sweep (2, 3, 4, 6) and is described as invoice-service pods on EKS | 5 |
| Pretrained model evaluation | 3 | Per-class "support" summed to 1,200 (full dataset), not the 20% test split; no business case | Split into total labelled vs test support (240); clarified GST class noise; added owner/date and hours-saved business case | 5 |
| Compute job configuration | 2 | Array job of 200 passed the same parameter batch=0 to every child, so all tasks would simulate the same SKUs | Removed Ref::batch; tasks use AWS_BATCH_JOB_ARRAY_INDEX with 5 SKUs per task and a SKU list URI (200 x 5 = 1,000 SKUs) | 5 |
| Method and results write-up | 4 | Recommendation without owner or decision date | Added owner and 18 Dec decision; documented array partitioning | 5 |

## Cross-deliverable consistency
The notebook, Batch job (5,000 sims, Sydney DC demand for Nov 2026) and write-up (1,000 SKUs, 5,000 runs each) now agree on scale and partitioning. All outputs are authored by R. Singh in late Nov-early Dec 2026 for Project Atlas; the queue simulation now uses the same EKS platform as the rest of Atlas.

Verdict: Approved
