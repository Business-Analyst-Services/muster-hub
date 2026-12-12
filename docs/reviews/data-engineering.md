# Data Engineering (data-engineering) review

| Output name | Score before (1-5) | Issues found | Fixes made | Score after (1-5) |
|---|---|---|---|---|
| Data pipeline code | 4 | `days_overdue` was calculated for paid and void invoices and went negative before the due date, which would overstate AR ageing | Ageing now applies only to open invoices and is floored at 0 | 5 |
| Warehouse objects | 4 | Task `refresh_daily_sales` runs hourly despite its name and writes to `agg_daily_sales`, which is never created | Target table created; task renamed refresh_agg_daily_sales; comment clarified | 5 |
| Spark jobs | 3 | `replaceWhere` overwrite wrote every date from silver, so Delta would reject the write; GST hard-coded at 10% ignores GST-free lines (dbt uses gst_rate); duplicated the Snowflake orders pipeline with no stated role; PagerDuty is not in the toolset | Gold aggregate filtered to the replaceWhere window; GST taken from source; job scoped to ops event analytics with Snowflake as the finance record; alerting set to #data-alerts | 5 |
| Pipeline pull requests | 4 | Target date 04 Dec was already past for an open PR; the author (A. Lee) was listed as a reviewer | Target set to CAB 16 Dec; reviewers K. Ng and J. Patel | 5 |
| Pipeline design note | 3 | Schedule said 'AEST' (December is AEDT); Kafka to Snowpipe path was vague; no next actions; Databricks job not covered; PagerDuty reference | Australia/Sydney schedule, Kafka connector named, Databricks row added, next steps with owners added | 5 |

## Cross-deliverable consistency

All five outputs describe one pipeline: Postgres CDC to Kafka to Snowflake bronze, dbt to fct_orders / fct_invoices, Power BI AR ageing, plus a Databricks event feed with a clearly separate role. They share DATA-198 / DATA-212, the 3-day late-arriving window, hourly :05 Australia/Sydney cadence, the owner (A. Lee), reviewers (J. Patel, K. Ng), Privacy Act APP 11 masking, and release 2.5.0.

Verdict: Approved
