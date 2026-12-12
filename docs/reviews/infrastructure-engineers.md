# Infrastructure Engineers (infrastructure-engineers) review

| Output name | Score before (1-5) | Issues found | Fixes made | Score after (1-5) |
|---|---|---|---|---|
| Infrastructure-as-code | 3 | RDS used `module.vpc.database_subnet_group_name`, but the VPC module had no database subnets, so it resolved to null and the apply would fail; no master credentials or security group; no provider block | Added database subnets and subnet group, Secrets Manager-managed password, security group reference, and AWS provider with default tags | 5 |
| Cloud resource configuration | 3 | Worker role could not decrypt KMS-encrypted SQS messages and lacked ChangeMessageVisibility / GetQueueAttributes, so jobs would fail at runtime | Added kms:Decrypt and the missing SQS actions; DLQ URL exported for replay | 5 |
| Cluster configuration | 4 | ECR registry account '4410' is not a valid 12-digit AWS account ID (it looks like the cost centre) | Account ID corrected to 123456789012 | 5 |
| Edge configuration | 4 | Comment promised rate limiting on login and export, but only login was covered; timestamp said AEST in December | Export endpoint added to the rule expression; AEDT; cache comment clarified | 5 |
| Infrastructure pull requests | 3 | Cost maths wrong (4 x m6g.large x 6 h is about A$4, not A$38); SLA timezone AEST in November | Cost basis restated (~60 peak h, ~A$36/month) and weighed against the late-billing impact; AEDT | 5 |

## Cross-deliverable consistency

All outputs target the same Example Co Project Atlas production estate in ap-southeast-2, owned by M. Chen's platform team: account 123456789012, cost centre CC-4410, and consistent tags. The change records run in sequence (CHG0041 core stack, CHG0042 node group, CHG0043 edge), alongside INFRA-312/318 and runbook RB-07. Capacity lines up: the orders-api HPA max of 12 pods fits the node group raised to 10 m6g.large, and that increase answers the 30 Nov invoicing peak.

Verdict: Approved
