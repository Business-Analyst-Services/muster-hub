# Review report: Data Architecture (data-architecture)

| Output name | Score before (1-5) | Issues found | Fixes made | Score after (1-5) |
|---|---|---|---|---|
| Conceptual / logical data model | 4 | Invoice related 1:1 to Shipment but no Shipment entity modelled; open decision date passed with no owner or interim position; no next actions | Added Shipment entity row; marked cardinality as proposed; updated callout with owner and interim approach; added next-actions callout | 5 |
| Physical schema and migration script | 3 | Comment asserted one invoice per shipment while decision is open and no shipment_id column; backfill forced all legacy invoices to ISSUED, losing paid state; invoice_line FK nullable | Added nullable shipment_id with note; backfill maps SAP cleared flag to PAID/ISSUED; invoice_line.invoice_id NOT NULL | 4 |
| Data dictionary | 5 | None material; fields, PII flags, lineage and quality rules consistent with schema | No change | 5 |
| Data lineage map | 4 | int_customer_orders depends on stg_orders, which was missing from flow and model table; no dated next action for the breaking-change risk | Added stg_orders to flow and table; added owned, dated contract-test action (ATL-411) | 5 |
| Data architecture decision record | 4 | No explicit Consequences section per ADR structure; follow-up had no owner | Added Consequences and follow-ups heading, saving arithmetic, overlap dates, owners and a BW decommission follow-up | 5 |

## Cross-deliverable consistency

All five outputs now describe the same Project Atlas billing domain: K. Ng as data architect, J. Patel (Orders), M. Chen (Finance), A. Lee (Sales Ops) and R. Singh (analytics). Invoice number format INV-2026-nnnnnn, ABN copy-at-issue, GST at 10%, the stg_sap_invoices staging model and Snowflake/dbt platform are consistent across the model, schema, dictionary, lineage and ADR, and the shipment-level invoicing decision is flagged identically as open.

Verdict: Approved with notes — Finance decision on invoice-per-shipment is overdue and must be closed before ATL-318 is merged.
