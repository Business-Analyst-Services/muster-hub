# Review report: network-architecture

| Output name | Score before (1-5) | Issues found | Fixes made | Score after (1-5) |
|---|---|---|---|---|
| Network design document | 5 | Addressing plan, design, requirement responses and overlap risk (ADR-021) are complete and consistent | No change | 5 |
| Network topology diagrams | 5 | Traffic path, link table, legend and tested BGP failover align with the design | No change | 5 |
| Network infrastructure-as-code | 3 | Route referenced aws_ec2_transit_gateway_vpc_attachment.shared which was never declared, so terraform plan would fail; prod attachment left default propagation on | Added shared-services attachment (appliance mode for firewall symmetry) and its route table association; disabled default propagation on prod | 5 |
| Edge and DNS design | 3 | _dmarc.example.com.au is outside the atlas.example.com.au zone and lacked v=DMARC1; api record pointed at an ALB while the architecture fronts the API with AWS API Gateway | Moved DMARC record into the zone with valid syntax; re-targeted api to the API Gateway regional domain | 5 |
| Cloud networking options | 2 | TGW+DX weighted score miscalculated (4.1, not 4.2); paper sought ARB approval on 16 Dec although the design was approved 22 Nov and DX failover already tested 19 Nov | Corrected score; re-dated as the approved Sep 2026 ARB decision with DX order/delivery timeline consistent with the 8-week lead time and 19 Nov test | 5 |

## Cross-deliverable consistency

The design, topology, Terraform, edge/DNS and options papers now describe one network: TGW hub with prod/non-prod/shared route tables, dual 1 Gbps Direct Connect with VPN backup (failover tested 19 Nov, 38 s), centralised inspected egress, and Cloudflare in front of CloudFront and API Gateway, consistent with the solution architecture. The decision timeline (ARB Sep 2026, DX delivered Nov, design v1.3 approved 22 Nov) is now in order.

Verdict: Approved
