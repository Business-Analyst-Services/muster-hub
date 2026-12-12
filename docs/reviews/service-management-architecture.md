# Service Management Architecture (service-management-architecture) review

| Output name | Score before (1-5) | Issues found | Fixes made | Score after (1-5) |
|---|---|---|---|---|
| Service management architecture document | 4 | Flow paged on-call 'via PagerDuty', which is outside the ServiceNow-centred toolset; said releases were 'weekly' but the change diagram shows Tue/Thu windows; gaps from the ITIL check were not carried into the architecture | On-call via ServiceNow On-Call Scheduling; release cadence aligned; open-items section added with owners and dates | 5 |
| ITSM process and tool diagrams | 5 | Minor: CAB step did not name the meeting slot shown in the swimlane table | CAB slot added to the flow step | 5 |
| ServiceNow configuration design | 3 | Priority matrix mixed impact levels with special cases (finance close, security), which is not a valid impact/urgency matrix; CI discovery source abbreviated as 'SG'; KEDB gap from the ITIL check left unconfigured | Special cases relabelled as explicit overrides; source named in full; KEDB configuration added | 5 |
| Framework reference checks (ITIL) | 4 | Single action line lumped both fixes under one owner and had no recheck | Split into owned actions plus a re-check before service acceptance | 5 |

## Cross-deliverable consistency

All four outputs describe the same Atlas service introduction for Example Co, owned by V. Shah. The CI name (atlas-order-api), 99.9% order API SLA, P1 15-minute response, problem trigger (any P1 or 3 repeat P3s), standard-change-via-pipeline model and Tue/Thu release windows match throughout. The two ITIL gaps (KEDB, experience measure) are tracked identically in the check, architecture document and ServiceNow design, with the same 31 Jan 2027 due date.

Verdict: Approved
