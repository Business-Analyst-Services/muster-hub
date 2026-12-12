# Review: application-development

## Unit and integration test suite

- Before score: 4/5
- Issues: GST example used a sub-cent amount ($10.005) and the expected total ($11.01) contradicted round half-even; no run instructions.
- Changes: Changed the example to $10.05 → $1.00 GST, total $11.05 in both table and test code; added local run instructions.
- After score: 5/5

## Release notes

- Before score: 4/5
- Issues: Good content but the tables and known-issue/rollback content had no headings, making it hard to scan.
- Changes: Added "Jira issues and test evidence" and "Known issues, support and rollback" headings.
- After score: 5/5

Verdict: Approved
