# Technology finance — review report

| Output name | Score before (1-5) | Issues found | Fixes made | Score after (1-5) |
|---|---|---|---|---|
| Technology budget and forecast | 2 | "Forecast drivers" heading was empty (stub); savings plan said to recover ~$40k from Feb, but $3.3k/month for Feb–Jun is ~$16k in FY27; callout claimed it brings forecast within 1% of budget, but arithmetic gives +2.9% even with the FTE conversion | Added a forecast drivers list tied to cost lines; restated savings (FY27 vs annualised) with owners; corrected decision callout to ~$2.47M (+2.9%) and named the remaining gap | 5 |
| Cloud cost report | 3 | Callout said "three low-effort actions" bring December within budget, but savings plan benefits start in February and four actions were marked Low; ~$59k/yr did not match any combination exactly | Named the three actions (~$5.0k/month, ~$60k/yr), stated run-rate within budget from February and the December position, with owner | 5 |
| Billing and revenue summary | 4 | Headline revenue +11% vs Oct contradicted the table (1,120 x $1,090 = $1.22M in Oct vs 1,610 x $1,143 = $1.84M in Nov, +51%) | KPI relabelled as online (Stripe) revenue with +51% vs Oct ($1.22M) | 5 |
| Business case financials | 1 | Headline NPV $1.41M, IRR 34% and 26-month payback do not follow from the net cash flows shown (-740, -240, +540, +545, +550 give NPV ~$0.34M at 8%, IRR ~21%, payback ~46 months); sensitivity table and slippage cost (~$45k/month) also wrong | Recomputed NPV, IRR, payback and all five sensitivities from the table; rewrote recommendation as conditional; corrected slippage impact to ~$15k benefit (~$12k NPV) per month | 4 |

## Cross-deliverable consistency

All four outputs share Project Atlas, Example Co, owner J. Patel (Financial Controller) and M. Chen (cloud cost), AUD ex GST and the Nov–Dec 2026 timeline. The savings plan figures ($3.3k/month, Feb start, $210k commitment) now agree between the budget forecast and cloud cost report, and the budget cloud variance now explains the $44k December budget. Cross-agent note: Infrastructure platform/operations report different monthly AWS totals ($48.2k / $41.2k) and Savings Plan coverage (71% / 64% vs 38% here); these need to come from one Cost Explorer source.

Verdict: Approved with notes — the business case value fell from $1.41M to $0.34M NPV after recalculation; take it back to the sponsor and gate board before Phase 2 funding is released, and reconcile cloud cost baselines with the infrastructure agents.
