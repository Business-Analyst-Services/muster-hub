#!/usr/bin/env node
// Muster Hub MCP server (stdio). Agents call these tools instead of being handed every MCP server:
// the hub answers which tools they may use for this client, gives them their output templates,
// and stores what they produce.
//   MUSTER_CLIENT=example-co node src/mcp/server.js
import { McpServer } from '@modelcontextprotocol/sdk/server/mcp.js';
import { StdioServerTransport } from '@modelcontextprotocol/sdk/server/stdio.js';
import { z } from 'zod';
import { createPlatform } from '../platform.js';
import { schemas } from '../registry.js';

const platform = createPlatform({ clientId: process.env.MUSTER_CLIENT || 'example-co', storeDir: process.env.MUSTER_STORE || undefined });
const server = new McpServer({ name: 'muster-hub', version: '0.1.0' });
const json = (x) => ({ content: [{ type: 'text', text: JSON.stringify(x, null, 2) }] });

server.tool('list_agents', 'List the SFIA role agents with their PPN priority and number of outputs', {}, async () =>
  json(platform.registry.agents.map((a) => ({ id: a.id, roleFamily: a.roleFamily, ppnPriority: a.ppnPriority, sfiaSkills: a.sfiaSkills, outputs: platform.registry.byAgent(a.id).length }))));

server.tool('get_agent_tools', 'Tools this agent may use for the current client, after one-of choices, fallbacks and read-only defaults', { agent: z.string() }, async ({ agent }) =>
  json(platform.toolsFor(agent)));

server.tool('list_outputs', 'Outputs an agent is expected to produce, with generating system, type and size', { agent: z.string() }, async ({ agent }) =>
  json(platform.registry.byAgent(agent)));

server.tool('get_output_template', 'The structured content shape and an example for one output', { output: z.string().describe('e.g. business-analysis/user-stories-with-acceptance-criteria') }, async ({ output }) => {
  const o = platform.registry.output(output); if (!o) throw new Error(`Unknown output ${output}`);
  return json({ output: o, example: platform.registry.samples[output], shapes: 'bullets{sections[]} | table{columns,rows} | flow{steps} | kpis{tiles,note} | wireframe{components} | code{language,code}' });
});

server.tool('save_output', 'Validate, render and store an output produced by an agent. Returns the version and rendered file names.', {
  output: z.string(), content: z.any(), by: z.string().default('agent'),
}, async ({ output, content, by }) => {
  const parsed = schemas.Sample.parse(content);
  const { record, files, system } = platform.generate(output, { content: parsed, by });
  return json({ version: record.version, status: record.status, unchanged: !!record.unchanged, system, files: files.map((f) => f.path) });
});

server.tool('set_output_status', 'Move an output through draft -> in-review -> approved -> published', { output: z.string(), status: z.enum(['draft', 'in-review', 'approved', 'published']), by: z.string() }, async ({ output, status, by }) =>
  json(platform.store.setStatus(platform.client.id, output, status, by)));

server.tool('risk_add', 'Add a risk to the Muster Risk Register', { title: z.string(), owner: z.string(), likelihood: z.number().int().min(1).max(5), impact: z.number().int().min(1).max(5), controls: z.array(z.string()).default([]) }, async (r) =>
  json(platform.riskRegister().addRisk(r)));
server.tool('risk_summary', 'Open risks by rating, Essential Eight maturity and evidence coverage', {}, async () => json(platform.riskRegister().summary()));

server.tool('catalog_search', 'Search the data catalogue by asset or column name', { q: z.string() }, async ({ q }) => json(platform.catalog().search(q)));
server.tool('catalog_lineage', 'Upstream and downstream assets for one asset id', { id: z.string() }, async ({ id }) => { const c = platform.catalog(); return json({ upstream: c.upstream(id), downstream: c.downstream(id) }); });

server.tool('estimate', 'Build estimate for output templates and the platform', { dayRate: z.number().default(1200) }, async ({ dayRate }) => json(platform.estimate({ dayRate })));

await server.connect(new StdioServerTransport());
