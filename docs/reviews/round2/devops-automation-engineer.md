# Review: devops-automation-engineer

## Deployment runbook and rollback procedure

- Before score: 4/5
- Issues: Latency check (500 ms) did not match the 400 ms SLO in the monitoring configuration; no prerequisites section; escalation table had no heading.
- Changes: Aligned check to p95 < 400 ms on the Datadog dashboard incl. DLQ; added prerequisites and escalation heading; dropped the redundant "When to use" heading to keep one page.
- After score: 5/5

## Monitoring and alerting configuration

- Before score: 4/5
- Issues: Service tag (order-service) did not match the deployed service name; no monitor for the 2% 5xx rollback trigger used in the runbook; DLQ monitor lacked thresholds; placeholder runbook URL.
- Changes: Renamed to atlas-orders-api, added a 5xx error-rate monitor aligned to the runbook, added DLQ thresholds, realistic runbook URL, genericised adapter reference.
- After score: 5/5

Verdict: Approved
