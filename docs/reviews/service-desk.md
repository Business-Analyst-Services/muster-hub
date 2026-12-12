# Review report: service-desk

| Output name | Score before (1-5) | Issues found | Fixes made | Score after (1-5) |
|---|---|---|---|---|
| Ticket responses | 3 | Customer reply sent Fri 11 Dec promised an update 'by Friday'; fix referenced only as '16 Dec' with no release | Dated meta; reply now names release 2.4.2 on Wed 16 Dec and commits to an update by Thu 17 Dec | 5 |
| Knowledge articles | 4 | Fix release 2.5.0 conflicted with the 2.4.x release train (2.4.0 deployed 13 Dec, 2.4.2 next); sender address on example.co instead of example.com.au | Release set to 2.4.2 (16 Dec); corrected sender domain | 5 |
| Escalations to resolver groups | 3 | KPI showed 7 open escalations but queue lists 6; release 2.5.0 inconsistent | KPI set to 6; release 2.4.2 and KE0007 referenced | 5 |
| Service desk updates | 2 | Dated Fri 12 Dec (12 Dec 2026 is Saturday); 'Tue 16 Dec' is a Wednesday so every follow-on ask date was off by a day; referenced an unrecorded '3 Dec outage'; release number inconsistent | Re-dated to Fri 11 Dec; release Wed 16 Dec with Thu rostering and corrected ask dates; tied to INC0012418; release 2.4.2 noted as approved fix under freeze | 5 |

## Cross-deliverable consistency

The four outputs now follow a single thread: GST-on-discount defect (ticket #40124, ATLSUP-212, tag atl-340) and export timeouts (KE0007, #40133, ATLSUP-214, KB0012) both fixed in release 2.4.2 on Wed 16 Dec, with weekday-correct dates throughout and K. Ng as service desk lead. The release numbering matches the service-operations records (2.4.0 deployed 13 Dec). Note: weekly FCR (71%, +5 pts) differs in delta from the 30-day ops dashboard figure because of the different period.

Verdict: Approved with notes — weekly FCR delta (+5 pts) is a 7-day view and differs from the 30-day ops dashboard (-4 pts); label periods explicitly in future packs
