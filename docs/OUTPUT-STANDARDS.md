# Output standards

Every Muster output should look like a strong real-world example of that artefact, not a stub. These standards are drawn from published practice (Atlassian, Google SRE, Michael Nygard's ADRs, OWASP/UK Government threat models, Datadog and Grafana dashboard guidance, BABOK, ITIL, ISO/IEC 29119-style test documentation) and are what the sample content in `data/samples.json` follows.

## General rules

- Specific, not generic: real-looking IDs (ATL-142, CHG0041, R-007, ADR-012), names (A. Lee, J. Patel, M. Chen, K. Ng, R. Singh), dates (Oct–Dec 2026), numbers with units, owners and due dates.
- Fictional client: **Example Co**, project **Project Atlas** (an order and invoicing platform modernisation). Australian context (AEST, GST, Essential Eight, Privacy Act) where relevant.
- Every document starts with **meta** (owner, status, version, last updated, reviewers or similar).
- Tables have 5–8 rows, not 3. Prose paragraphs are one to three sentences.
- Show business impact: link to outcomes, risks, money, customers or service levels.
- Use the right structure for the artefact (below). Never write commentary about the template itself.

## Content format (`kind: "doc"`)

```json
{ "kind": "doc",
  "meta": [{ "k": "Owner", "v": "A. Lee" }, { "k": "Status", "v": "In review" }],
  "blocks": [
    { "t": "h", "text": "Heading" },
    { "t": "p", "text": "Short paragraph." },
    { "t": "ul", "items": ["..."] }, { "t": "ol", "items": ["..."] },
    { "t": "table", "columns": ["..."], "rows": [["..."]] },
    { "t": "callout", "tone": "info|warn|ok|bad", "text": "..." },
    { "t": "gherkin", "scenario": "...", "given": ["..."], "when": ["..."], "then": ["..."] },
    { "t": "flow", "steps": ["Start task", "Decision?", "..."] },
    { "t": "kpis", "tiles": [{ "label": "p95 latency", "value": "420 ms", "delta": "-12% vs last week" }] },
    { "t": "code", "language": "sql", "code": "..." } ] }
```

Code outputs use `{ "kind": "code", "language", "code" }` (20–45 real, runnable-looking lines with comments). Design outputs use `{ "kind": "wireframe", "components": [...] }` with 7–10 components, each "Component — what it shows or does".

## Structures by artefact

| Artefact | Structure |
|---|---|
| User stories | Epic line; table: ID, Story ("As a … I want … so that …"), Priority (MoSCoW), Points, Status; 2–3 Gherkin scenarios for the top story incl. one negative path; Definition of Ready / Done notes; INVEST check callout |
| BRD / PRD / requirements | Meta (owner, stakeholders, status, target release); Background and goals with success metrics; Assumptions; Scope in/out; Requirements table (ID, Requirement, Priority, Acceptance, Source); Non-functional; Open questions table; Not doing |
| Process maps (BPMN) | Purpose and scope; flow (6–8 steps incl. a decision); swimlane/role table (Step, Role, System, SLA); pain points callout; to-be improvements with measurable effect |
| Architecture decision record | Title ADR-NNN; Status; Context (forces); Decision; Options considered table (Option, Pros, Cons, Cost); Consequences (positive/negative); Follow-ups |
| Solution / technical architecture | Context, quality attributes table (attribute, target, tactic), C4 container flow, integration table, risks and decisions |
| Postmortem / incident report | Incident ID, date, severity, status, authors; Summary; Impact (users, duration, SLO burn, $); Detection; Timeline table (time AEST, event); Contributing factors (not one root cause); What went well / poorly; Action items table (action, type prevent/mitigate/detect, owner, due, ticket); blameless callout |
| Runbook | Service, owner, on-call; when to use; prerequisites; numbered steps with commands; verification; rollback; escalation table |
| RAID log | Table: ID, Type (Risk/Assumption/Issue/Dependency), Description, Impact, Likelihood, Owner, Action, Due, Status; summary KPIs |
| Risk register | Table: ID, Risk (cause → event → consequence), Likelihood, Impact, Rating, Controls (E8/ISO ids), Treatment, Owner, Due; heat summary |
| Threat model | Scope and assets; data-flow (flow block); trust boundaries; STRIDE table (ID, Component, STRIDE, Threat, Likelihood, Impact, Mitigation, Status); residual risk callout |
| Test strategy / plan | Scope, approach by level (unit, API, E2E, UAT, performance, accessibility), environments, entry/exit criteria, defect severity definitions, schedule, risks |
| Test cases / results | Table: ID, Title, Preconditions, Steps, Expected, Result, Defect; summary KPIs (pass rate, blocked); Gherkin for key cases |
| Dashboards / metric reports | Audience and question it answers; KPIs with deltas (golden signals: latency, traffic, errors, saturation; or business KPIs); grouped sections (Overview, Traffic, Reliability, Cost); SLO table; insight callout with recommended action |
| Status / closure reports | RAG overall and by dimension (scope, schedule, budget, risk); achievements; next steps; decisions needed; key risks |
| Roadmaps | Now / Next / Later table with outcome, metric, owner, quarter; dependencies |
| Data dictionary / glossary / catalogue | Table: Field, Table, Type, Definition, Example, PII, Owner; lineage flow; quality rules |
| Change / service records | Record header meta (number, state, priority, CI, assignment group); description; risk and impact; implementation, test and backout plans; approvals table |
| Strategy / board papers | Purpose, recommendation up front, context, options table, financials, risks, decision sought |
| Comms (Slack, email) | Short message blocks with clear asks, dates and owners |

## Size

Small outputs: 4–6 blocks. Medium: 6–9 blocks. Large: 8–12 blocks.
