# Review: solution-architecture

## Integration and interface specification

- Before score: 4/5
- Issues: Peak throughput of 180 orders/s inconsistent with 6k/day volumes and the 420 orders/min EOFY forecast; ADR-008 due date already passed but shown as pending; no status in catalogue.
- Changes: Corrected throughput to 20 orders/s design load, marked ADR-008 overdue with new date, added status to the catalogue component.
- After score: 5/5

## Architecture risks, assumptions and dependencies register

- Before score: 3/5
- Issues: KPIs contradicted the table (said 4 open risks with 1 High; table has 2, both High); R-014 past due but still 'Open'.
- Changes: Recalculated KPI tiles from the table, marked R-014 overdue with a new date, added headings.
- After score: 5/5

Verdict: Approved
