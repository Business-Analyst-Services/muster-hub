# Review: service-operations

## Problem record and post-incident review

- Before score: 4/5
- Issues: Tile labelled 'Customers affected' showed invoice count; no Impact/Detection narrative; problem-record elements (root cause, known error, workaround) missing; no went-well/poorly.
- Changes: Relabelled tile, added detection paragraph and problem-record table with root cause, known error, workaround and went well/poorly; status reflects open problem.
- After score: 5/5

## Service level performance report

- Before score: 4/5
- Issues: Good KPIs and SLA table but no owned action list; insight not tied to dated decisions.
- Changes: Added section headings and an action table with owners, due dates and status.
- After score: 5/5

## Standard operating procedures / runbooks

- Before score: 4/5
- Issues: Re-run command used server date (UTC) so could re-run the wrong business day; incident opened in Jira rather than the ITSM tool; rollback buried in callout; no approver.
- Changes: Fixed timezone in commands, used ServiceNow incident linked to problem, added explicit Rollback section and approver meta.
- After score: 5/5

Verdict: Approved
