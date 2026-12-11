// Platform facade: one object that ties the registry, router, renderers, store and lite tools together.
// Used by the CLI, the MCP server and the site builder.
import { mkdirSync, writeFileSync, readFileSync, existsSync } from 'node:fs';
import { join } from 'node:path';
import { loadRegistry, loadClient, ROOT } from './registry.js';
import { resolveTools, systemFor, audit } from './router.js';
import { createStore } from './store.js';
import { renderOutput } from './render.js';
import { openRegister } from './lite/risk-register.js';
import { createCatalog } from './lite/catalog.js';

export function createPlatform({ clientId = 'example-co', storeDir = join(ROOT, 'store'), dataDir } = {}) {
  const registry = loadRegistry(dataDir);
  const client = loadClient(clientId, dataDir);
  const store = createStore(storeDir);
  const logPath = join(storeDir, client.id, 'audit.log');

  function toolsFor(agentId) {
    const r = resolveTools(registry, client, agentId);
    audit(logPath, { event: 'resolve-tools', agent: agentId, tools: r.tools.map((t) => `${t.name}:${t.access}`), unavailable: r.unavailable });
    return r;
  }

  // Generate one output: content comes from the caller (an agent) or, by default, the registry sample.
  function generate(outputId, { content, by = 'muster' } = {}) {
    const output = registry.output(outputId);
    if (!output) throw new Error(`Unknown output ${outputId}`);
    const sample = content ?? registry.samples[outputId];
    const system = systemFor(registry, client, output);
    const files = renderOutput(output, sample, { system, client });
    const record = store.save(client.id, outputId, { agent: output.agent, name: output.name, type: output.type, system, by, content: sample, files: files.map((f) => f.path) });
    audit(logPath, { event: 'save-output', output: outputId, version: record.version, by, system });
    return { output, system, files, record };
  }

  function exportAll(outDir, filter = () => true) {
    const written = [];
    for (const o of registry.outputs.filter(filter)) {
      const { files } = generate(o.id);
      const dir = join(outDir, o.agent);
      mkdirSync(dir, { recursive: true });
      for (const f of files) { writeFileSync(join(dir, f.path), f.content); written.push(join(o.agent, f.path)); }
    }
    return written;
  }

  function estimate({ dayRate = 1200, sizeDays = { S: 0.5, M: 1, L: 2 } } = {}) {
    const by = (key) => registry.outputs.reduce((m, o) => {
      const k = key(o); m[k] ||= { outputs: 0, days: 0 }; m[k].outputs++; m[k].days += sizeDays[o.size]; return m; }, {});
    const pr = Object.fromEntries(registry.agents.map((a) => [a.id, a.ppnPriority]));
    const total = registry.outputs.reduce((s, o) => s + sizeDays[o.size], 0);
    const platform = [['Foundation: registry, client profiles, vault, login', 8], ['Tool router (MCP proxy, read-only defaults, logging)', 8], ['Output store and publishing', 8], ['Muster Diagrams', 6], ['Muster Risk Register', 12], ['Muster Catalogue Lite', 12], ['Hardening, security review, pilot', 8]];
    const pDays = platform.reduce((s, [, d]) => s + d, 0);
    return { dayRate, byPriority: by((o) => pr[o.agent]), byType: by((o) => o.type), templates: { outputs: registry.outputs.length, days: total, cost: total * dayRate }, platform: { items: platform, days: pDays, cost: pDays * dayRate }, grandTotal: { days: total + pDays, cost: (total + pDays) * dayRate } };
  }

  function riskRegister() {
    const file = join(storeDir, client.id, 'risk-register.json');
    const reg = openRegister(file, dataDir);
    const seed = join(ROOT, 'examples', 'risk-register.seed.json');
    if (!reg.state.risks.length && client.id === 'example-co' && existsSync(seed)) {
      const s = JSON.parse(readFileSync(seed, 'utf8'));
      s.risks.forEach((r) => reg.addRisk(r)); s.evidence.forEach((e) => reg.addEvidence(e)); Object.entries(s.maturity).forEach(([c, l]) => reg.setMaturity(c, l));
    }
    return reg;
  }

  function catalog() {
    const c = createCatalog();
    const dbt = join(ROOT, 'examples', 'dbt', 'manifest.json'), sql = join(ROOT, 'examples', 'sql', 'schema.sql');
    if (client.id === 'example-co') { if (existsSync(dbt)) c.ingestDbtFile(dbt); if (existsSync(sql)) c.ingestSqlFile(sql);
      c.define('Net revenue', 'Order value after discounts, excluding GST', { owner: 'M. Chen', assets: ['model.atlas.fct_orders'] });
      c.define('Active customer', 'Customer with at least one order in the last 12 months', { owner: 'A. Lee' }); }
    return c;
  }

  return { registry, client, store, toolsFor, generate, exportAll, estimate, riskRegister, catalog };
}
