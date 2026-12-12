# Review: data-architecture

## Data lineage map

- Before score: 3/5
- Issues: Review note applied: lineage is now solely owned here, but there was no governance section (owners, classification, CDE flags); meta lacked version and reviewers.
- Changes: Added a Governance table with data owner, classification and CDE flag per asset, an ownership callout stating data architecture is sole owner of lineage, and version/reviewer meta.
- After score: 5/5

## Target-state data architecture and roadmap

- Before score: 3/5
- Issues: Target used Azure (ADLS, Purview, Entra) while the agent's standards and the wider estate are AWS with Collibra; "target by Q4 FY27" contradicted phases running to Q2 FY28; two phases in the same quarter; Xero conflicted with SAP finance.
- Changes: Re-platformed the target on AWS Sydney (S3 + Iceberg, MSK, Collibra, IAM Identity Center); re-sequenced phases one per quarter; aligned dates in the context; replaced Xero with SAP reconciliation; added key decisions and reviewers.
- After score: 5/5

## Data modelling and integration standards

- Before score: 4/5
- Issues: Standard named a specific integration product as a pattern; no reviewers.
- Changes: Renamed pattern to Integration adapters; added reviewers.
- After score: 5/5

Verdict: Approved with notes

Notes: lineage ownership consolidated in this agent per review note; data-governance should link to the Data lineage map rather than maintain its own.
