# Muster Hub

The tools and outputs platform for **Muster** and its 75 SFIA 9 role agents.

Muster Hub answers three questions for every client:

1. **Which tools may each agent use?** The tool router starts from each agent's recommended tools, swaps in the one tool the client uses from each set of alternatives (Jira *or* Azure DevOps *or* Linear), falls back to Muster's own tools where the client has none, and makes everything read-only unless the client grants write access. Every decision is logged.
2. **What does each agent produce?** 345 outputs across the 75 agents, each with its generating system, type, size and a structured template.
3. **Where does the work go?** Every output is validated, rendered to real files (Markdown, CSV, SVG, draw.io, Mermaid, source code), stored with versions and a review workflow, and published to GitHub Pages.

It also includes two lite tools for clients without the paid products:

- **Muster Risk Register** (instead of Vanta or Drata): risks with likelihood × impact scoring, Essential Eight and ISO 27001 control links, maturity levels and evidence.
- **Muster Catalogue Lite** (instead of Atlan or Purview): assets, columns, owners, glossary and lineage, built from a dbt `manifest.json` and SQL DDL.

> All content is generic placeholder material for a fictional client, Example Co. Output pages show the *type* of system each output comes from, not real product screens.

## Try it

The published site has an interactive console at `try.html`: ask Muster for something in plain words, see which agent and tools it picks for the client, edit the draft, take it through review to publication and download the files. **▶ Play guided demo** walks through the whole flow. A second demo client (`northside-gov`) shows how tool choices change per client. It runs entirely in the browser.

## Website, deck and workbook stay in sync

Every push to `main` rebuilds the website, the PowerPoint mockups deck (`tools/deck/build.cjs`) and the Excel workbook (`tools/sheet/build.py`) from `data/`, then runs `npm run sync-check`. The check compares a fingerprint of every output on the website (`sync.json`), in the deck's speaker notes and in the workbook's Sync tab, and fails the publish if anything is missing or out of date. The deck and workbook are published at `downloads/` on the site.

Review reports for all 75 agents are in [docs/reviews](docs/reviews/README.md). The SFIA 9 gap analysis (corrected skills, 80 core deliverables added, 77 recommended) is in [docs/gaps](docs/gaps/README.md).

## Quick start

```bash
npm install
npm run validate          # checks 75 agents, 345 outputs, samples and tools
npm test                  # 19 tests
npm run site              # builds the GitHub Pages site into ./site
npx serve site            # browse it locally
```

CLI examples:

```bash
node src/cli.js tools business-analysis                      # tools for an agent, for example-co
node src/cli.js render business-analysis/bpmn-process-maps-as-is-to-be --out out
node src/cli.js export --out dist/outputs                    # every output as files
node src/cli.js estimate --rate 1200
node src/cli.js risk add --title "Shared admin accounts" --owner "M. Chen" --likelihood 3 --impact 4 --controls E8-4,E8-3
node src/cli.js catalog md
```

## Connecting agents (MCP)

Agents connect to Muster Hub as one MCP server instead of being handed every tool:

```json
{
  "mcpServers": {
    "muster-hub": {
      "command": "node",
      "args": ["/path/to/muster-hub/src/mcp/server.js"],
      "env": { "MUSTER_CLIENT": "example-co" }
    }
  }
}
```

Tools: `list_agents`, `get_agent_tools`, `list_outputs`, `get_output_template`, `save_output`, `set_output_status`, `risk_add`, `risk_summary`, `catalog_search`, `catalog_lineage`, `estimate`.

## Publishing to GitHub Pages

The `Publish outputs to GitHub Pages` workflow builds and deploys the site on every push to `main`.

1. In the repo, open **Settings → Pages** and set **Source** to **GitHub Actions**.
2. Push to `main` (or run the workflow by hand).

Notes:

- GitHub Pages from a **private** repo needs a paid GitHub plan (Pro, Team or Enterprise).
- The published site is **public** unless your organisation is on Enterprise Cloud with private Pages turned on. Keep client data out of `data/` and the store while the site is public.

## Adding a client

Copy `data/clients/example-co.json` and set:

- `choices`: the one tool the client uses from each set of alternatives (see `data/tools.json → alternativeGroups`).
- `connected`: the tools the client has connected.
- `writeAccess`: tools agents may write to (empty means read-only everywhere).
- `agents`: `"all"` or the list of agents the client has licensed.

Then run `node src/cli.js site --client <id>`.

## Layout

```
data/            agents, outputs, samples, tool catalogue, client profiles, control frameworks
src/registry.js  loads and validates everything (zod)
src/router.js    tool router: alternatives, fallbacks, read-only defaults, audit log
src/store.js     versioned output store with draft → in-review → approved → published
src/render.js    Markdown, CSV, SVG, draw.io, Mermaid and code renderers
src/lite/        Muster Risk Register and Muster Catalogue Lite
src/platform.js  ties it together
src/mcp/         MCP server for agents
src/site/        GitHub Pages site generator
examples/        dbt manifest, SQL schema and risk register seed for Example Co
docs/            architecture and build plan
```

See [docs/ARCHITECTURE.md](docs/ARCHITECTURE.md) and [docs/BUILD-PLAN.md](docs/BUILD-PLAN.md).
