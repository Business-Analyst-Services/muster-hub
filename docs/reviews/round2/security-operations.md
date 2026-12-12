# Review: security-operations

## Detection rules and use cases
- Before score: 4/5
- Issues: Bug: 'sort - risk_score' ran after 'table' dropped risk_score, so results were unsorted; convert ctime ran before sort; null Country (private/unknown IPs) not handled; no test evidence or performance KPIs.
- Changes: Moved sort before formatting and kept risk_score in output, used strftime, treated unknown geolocation as outside AU, added test replay note, cron schedule, response detail and Nov tuning KPIs.
- After score: 5/5

## Incident response playbooks
- Before score: 4/5
- Issues: Data-breach step routed NDB assessment to the playbook owner rather than the Privacy Officer and gave no timeframe; flow decision lacked a branch label; no review cadence.
- Changes: Routed to Privacy Officer with 30-day NDB assessment timeframe, labelled decision branch, added escalation end state, evidence preservation detail and review cadence; bumped version.
- After score: 5/5

Verdict: Approved
