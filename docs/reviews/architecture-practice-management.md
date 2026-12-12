# Architecture Practice Management (ARCH, STPL, DTAN, NTDS) - review report

| Output name | Score before (1-5) | Issues found | Fixes made | Score after (1-5) |
|---|---|---|---|---|
| Architecture standards and principles | 4 | FTP bank feed listed as an active waiver while the ARB pack asked to "approve" a new one; no conformance measure | Marked as renewal at ARB 14; added conformance figure and owner | 5 |
| Architecture review board pack | 3 | Waiver item framed as new approval (contradicts active waiver); no recommendations or follow-ups for the papers | Item reworded to renewal with expiry; added recommendation and owner/date per paper plus overdue action | 5 |
| Reference architecture diagrams | 3 | Listed ADR-012 as a settled decision with no date, although ADR-012 was only up for endorsement at ARB 14 | Added last-updated 11 Dec (after ARB 14) and endorsement reference | 5 |
| Architecture review board | 4 | Miro board covers intake, compliance, decisions, waivers and actions | No change | 4 |

## Cross-deliverable consistency
Principles AP-01 to AP-06 are referenced on the Miro board; ARB 14 (10 Dec 2026, chair J. Patel) is the same meeting in the pack and board; ADR-012 Snowflake, the Peppol adapter risk and the FTP waiver are now described the same way in standards, pack and reference architecture. Note: this agent's reference architecture shows ECS while the Technical Architecture agent's outputs specify EKS (ADR-012 there is "EKS over ECS"); ADR numbering differs between the two agents' sample sets.

Verdict: Approved with notes — cross-agent ADR numbering and ECS vs EKS hosting differ from the Technical Architecture agent's samples; align in the shared sample set.
