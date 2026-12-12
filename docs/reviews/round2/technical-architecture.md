# Review: technical-architecture

## Architecture decision records

- Before score: 3/5
- Issues: Used AWS DynamoDB while the same agent's NFR and sizing targets Azure; no Consequences section (only a callout); follow-ups lacked dates.
- Changes: Switched to Azure Cosmos DB with TTL, added Options heading, positive/negative consequences and a dated follow-up table.
- After score: 5/5

## Non-functional requirements and sizing

- Before score: 4/5
- Issues: Sizing as loose bullets without cost; 'DR test BRT' unclear; odd forecast versioning; currency missing on cost.
- Changes: Turned sizing into a component table with baseline, peak and monthly cost summing to ~A$21k, clarified DR measure and assumption wording.
- After score: 5/5

Verdict: Approved
