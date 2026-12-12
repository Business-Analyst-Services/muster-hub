# Review: data-engineering

## Data quality tests

- Before score: 4/5
- Issues: Comment claimed a 10% GST check but the test only enforced non-negative; no timeliness or future-date check on invoices; no owner or schedule.
- Changes: Added a GST = 10% expression test for taxable invoices, issued_at not-null and no-future-date tests, and owner/run schedule header.
- After score: 5/5

## Data model and lineage documentation

- Before score: 4/5
- Issues: Staging converted UTC to AEST (loses DST correctness and breaks joins); no status; governance bullets lacked a heading.
- Changes: Kept UTC in staging and applied the Australia/Sydney day boundary at the snapshot; added status meta and a governance heading.
- After score: 5/5

Verdict: Approved
