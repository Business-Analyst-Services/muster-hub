# Review: security-architecture

## Security controls mapping and patterns
- Before score: 4/5
- Issues: Application control mapped to CI/CD (E8 app control targets workstations/servers, not pipelines); patterns listed as loose bullets without 'use when'; patch row did not state internet-facing scope; KPI denominators unclear; no exception process.
- Changes: Re-scoped app-control row to container workloads (aligned, not an E8 claim), turned patterns into a table with use-when and settings, clarified KPI denominators, linked gap ID, added exception and ISM re-validation note.
- After score: 5/5

## Identity and access architecture
- Before score: 4/5
- Issues: Claimed E8 MFA ML3 while programme targets ML2; referenced SAP admin access though Atlas has no SAP; vendor product names (CyberArk, Auth0) inconsistent with Entra-based estate; risk R-014 had no owner or date.
- Changes: Aligned to ML2 and ISO A.5.15–5.18, used Entra External ID and a generic PAM vault, replaced SAP with database admin, added refresh rotation, access review cadence and R-014 owner/due date.
- After score: 5/5

Verdict: Approved with notes

Notes: ISM control identifiers are indicative and should be re-validated against the current ISM release before use with a real client.
