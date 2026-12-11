# Build plan

## What is in this first release

| Area | Status |
|---|---|
| Registry: 75 agents, 345 outputs, templates, 62 tools, validation | Done |
| Tool router: alternatives, fallbacks, read-only defaults, audit log | Done |
| Output store: versions, review workflow | Done (file-based) |
| Renderers: Markdown, CSV, SVG, draw.io, Mermaid, code | Done |
| Muster Risk Register (Essential Eight, ISO 27001 ids, evidence, maturity) | Done |
| Muster Catalogue Lite (dbt manifest, SQL DDL, glossary, lineage) | Done |
| MCP server for agents (11 tools) | Done |
| GitHub Pages site (every output, router, estimate, register, catalogue) | Done |
| Tests and CI | Done (19 tests) |

## Next

1. **Publishing connectors**: push approved outputs to Confluence pages and Jira issues (behind a per-client switch, write access required).
2. **Postgres/Neon store adapter** for a hosted multi-client service.
3. **Console with approvals**: a small app (Next.js on Vercel, Clerk login) for review and approval; the Pages site stays as the read-only catalogue.
4. **Credential vault integration** for client tool connections.
5. **ISO 27001 control titles** loaded from the client's licensed copy.
6. **More output templates** refined from real client work, starting with the High-priority PPN agents.

## Estimate (A$1,200/day)

| Item | Days | Cost |
|---|---|---|
| Output templates (345) | 285.5 | A$342,600 |
| Platform | 62 | A$74,400 |
| **Total** | **347.5** | **A$417,000** |

Phase 1 (platform core and the High-priority agents' templates): 78 days, about A$93,600. Run `node src/cli.js estimate --rate <rate>` for current figures.
