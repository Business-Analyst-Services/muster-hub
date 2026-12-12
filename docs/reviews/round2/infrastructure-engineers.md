# Review: infrastructure-engineers

## Infrastructure design document

- Before score: 4/5
- Issues: No container/flow view; Risk callout contradicted itself (NAT per AZ as both risk and mitigation)
- Changes: Added C4-style container flow; Rewrote risk as a concrete EIP allow-list risk with mitigation
- After score: 5/5

## Operational runbooks

- Before score: 4/5
- Issues: Escalation said 'Enterprise Support (Business plan)', a contradiction; Restore wait command missing the admin profile; No numbered cutover/verification steps
- Changes: Fixed AWS support tier; Added profile to wait command; Added numbered cutover and verification steps
- After score: 5/5

## Monitoring and alerting configuration

- Before score: 4/5
- Issues: Single-line monitor_thresholds blocks with two attributes are invalid HCL; RDS message suggested 'read replica failover' with no replica in design
- Changes: Expanded threshold blocks to valid multi-line HCL; Clarified latency thresholds vs SLO; pointed RDS alert to a runbook
- After score: 5/5

Verdict: Approved
