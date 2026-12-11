# Architecture

```
            ┌───────────────────────── Muster (orchestrator) ─────────────────────────┐
            │  routes a request to one of 75 SFIA role agents                          │
            └───────────────────────────────┬─────────────────────────────────────────┘
                                            │ MCP
                                ┌───────────▼───────────┐
                                │      Muster Hub       │
                                │  src/mcp/server.js    │
                                └───┬───────┬───────┬───┘
               get_agent_tools      │       │       │   save_output / set_output_status
          ┌─────────────────────────┘       │       └─────────────────────────┐
  ┌───────▼────────┐              ┌─────────▼────────┐              ┌──────────▼─────────┐
  │  Tool router   │              │    Registry      │              │  Renderers + Store │
  │  client choices│              │ 75 agents        │              │ md csv svg drawio  │
  │  fallbacks     │              │ 345 outputs      │              │ mmd code · versions│
  │  read-only     │              │ templates, tools │              │ review workflow    │
  │  audit log     │              └──────────────────┘              └──────────┬─────────┘
  └───────┬────────┘                                                           │
          │ client's own MCP servers                                           ▼
  Jira · Confluence · GitHub · Datadog …              GitHub Pages site (every output, router,
  or Muster's built-ins:                              estimate, risk register, catalogue)
  Muster Diagrams · Risk Register · Catalogue Lite
```

## Tool router rules

1. Start from the agent's recommended tools (`data/agents.json`).
2. Replace any tool that belongs to a set of alternatives with the client's choice, so an agent never gets Jira **and** Linear.
3. A tool the client has not connected is replaced by Muster's built-in tool where one exists (Muster Diagrams, Risk Register, Catalogue Lite, Docs); otherwise it is reported as unavailable.
4. Everything is read-only unless the client lists the tool in `writeAccess`.
5. Every decision and every saved output is appended to `store/<client>/audit.log`.

## Output lifecycle

`draft → in-review → approved → published`. Saving identical content does not create a new version. Each version records who produced it, which system generated it and which files were rendered.

## Output shapes

| Shape | Used for | Files |
|---|---|---|
| `bullets` | documents, plans, policies, reports | `.md` |
| `table` | backlogs, records, registers, datasets, test cases | `.md` `.csv` |
| `flow` | process maps, models, lineage, org charts | `.md` `.svg` `.drawio` `.mmd` |
| `kpis` | dashboards and metric reports | `.md` `.svg` `.json` |
| `wireframe` | screens, boards, layouts | `.md` `.svg` |
| `code` | IaC, SQL, pipelines, tests | `.md` + source file |

## Storage

The store is file-based so it runs anywhere and is easy to inspect. It exposes `save`, `latest`, `get`, `versions` and `setStatus`; a Postgres/Neon adapter can implement the same functions when Muster runs as a hosted service.

## Security

- Read-only by default; write access is opt-in per tool per client.
- No credentials are kept in this repo. Client tool credentials belong in the agent host's secret store.
- The Pages site is public unless the organisation uses private Pages; only placeholder data is published.
