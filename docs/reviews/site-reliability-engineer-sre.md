# Review report: Site Reliability Engineer (site-reliability-engineer-sre)

| Output name | Score before (1-5) | Issues found | Fixes made | Score after (1-5) |
|---|---|---|---|---|
| SLO definitions and error budgets | 3 | Error budget maths wrong: 99.93% vs 99.9% leaves 30% not 58%; latency (99.4 vs 99) leaves 40% not 71%; portal LCP (96.8 vs 95) leaves 36% not 64% | Availability set to 99.958% (consistent with 58% budget); corrected latency and portal budgets; callout links PIR, PR #482, ATL-313 and an owned freeze-exit action | 5 |
| On-call schedule and escalation policy | 5 | Rotation, escalation timings and holiday cover consistent with PIR roles | No change | 5 |
| Post-incident review | 4 | '42% of 30-day' budget burn contradicted the breached invoice generation SLO; no Detection section; action list missing ATL-310 fix referenced by SLO dashboard and PR | Budget tile now states SLO breached (100%); added Detection paragraph; added ATL-310 action (P. Shah, 13 Dec) | 5 |
| Alert rules and dashboards | 3 | 'Query (PromQL)' column contained prose, not PromQL; queue-age rule shown as live although ATL-313 is still open | Replaced with valid PromQL expressions; marked queue-age rule as new (ATL-313); added owned next action | 5 |
| Reliability fix pull requests | 3 | Referenced ATL-316 (auto-scale consumers) instead of the timeout/retry fix; statement_timeout passed as an unsupported query option; slept after final attempt; counted duplicates as issued | Re-linked to ATL-310; uses transaction with SET LOCAL lock_timeout/statement_timeout; no sleep after final attempt; rowCount distinguishes issued vs duplicate; client released in finally | 5 |

## Cross-deliverable consistency

All five outputs now tell one story: INC0012350 / PIR-2026-019 on 3 Dec 2026 breached the invoice generation SLO, triggering the invoicing-service freeze to 17 Dec; ATL-310 (PR #482) and ATL-313 (queue-age alert, 13 Dec) appear consistently in the SLO dashboard, PIR, alert rules and code. K. Ng (SRE owner/IC), T. Nguyen, D. Ortiz, P. Shah and L. Brown are used consistently with the PagerDuty rotation, and EP-Atlas-Prod is the routing target in both PagerDuty and Grafana.

Verdict: Approved with notes — freeze exit on 17 Dec depends on ATL-310 merge and 7-day burn < 1x.
