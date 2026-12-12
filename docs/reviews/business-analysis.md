# Business analysis — review report

| Output name | Score before (1-5) | Issues found | Fixes made | Score after (1-5) |
|---|---|---|---|---|
| User stories with acceptance criteria | 4 | INVEST callout flagged a problem but was tone "ok" | Changed callout tone to warn | 5 |
| Business requirements document (BRD) | 4 | Assumptions/scope, requirements and open questions had no headings, so the BRD structure was hard to navigate | Added section headings | 5 |
| BPMN process maps (as-is / to-be) | 3 | Titled as-is / to-be but only the to-be flow was mapped; as-is was only a callout | Added as-is flow (7 steps incl. decision) matching the pain points | 5 |
| Stakeholder map and RACI | 4 | None material (single A per row; legal risk flagged) | No change | 4 |
| Workshop board and synthesis | 5 | None; counts consistent (42 stickies, top themes 14/11/8) | No change | 5 |
| Traceability matrix | 3 | QA action given to M. Chen (AR lead); BR-04 called a Must gap though BRD lists it as Should; no action for unexecuted BR-04 | Assigned QA lead D. Okafor, corrected priority wording, added BR-04 execution action | 5 |
| UAT scenarios | 3 | Negative scenario used INV-2026-08817 as Paid, contradicting the user stories where it is Issued | Used separate invoice INV-2026-08655 | 5 |
| Data validation query results | 2 | 7 open invoices missing yet GST total reported as Pass with identical totals - impossible | Atlas total corrected to $41,195,310.85, Fail with $12,242.35 variance; callout gives owners for both fixes | 5 |

## Cross-deliverable consistency

All outputs now share Project Atlas R2 (Mar 2027), the same people (J. Patel BA, M. Chen AR lead, R. Singh CFO sponsor, A. Lee PMO, K. Ng legal, D. Okafor QA), BR-01..06 IDs, ATL story keys, account EC-10442 and the timeline (workshop 28 Nov, process validated 5 Dec, Mock 4 18 Dec, UAT 6–17 Jan). Invoice IDs no longer clash between stories and UAT.

Verdict: Approved
