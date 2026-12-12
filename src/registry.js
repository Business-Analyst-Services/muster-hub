// Registry: loads and validates the agents, outputs, samples and tool catalogue.
import { readFileSync, existsSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { dirname, join } from 'node:path';
import { z } from 'zod';

export const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..');
export const DATA = join(ROOT, 'data');

const Agent = z.object({
  id: z.string().regex(/^[a-z0-9-]+$/),
  roleFamily: z.string(),
  ppnPriority: z.enum(['High', 'Medium', 'Low', 'Not needed']),
  sfiaSkills: z.array(z.string()),
  sfia: z.array(z.object({ code: z.string(), name: z.string() })).optional(),
  repoTools: z.array(z.string()),
  recommendedTools: z.array(z.string()).min(1),
  missingFromRepo: z.array(z.string()),
  notRecommended: z.array(z.string()),
  ppnExtras: z.array(z.string()),
  why: z.string(),
});

export const OUTPUT_TYPES = ['Doc', 'Backlog', 'Record', 'Dataset', 'Diagram', 'Dashboard', 'Design', 'Code', 'Test'];

const Output = z.object({
  id: z.string(),
  agent: z.string(),
  name: z.string(),
  type: z.enum(OUTPUT_TYPES),
  system: z.string(),
  fallback: z.string(),
  size: z.enum(['S', 'M', 'L']),
  buildDays: z.number().positive(),
});

const Block = z.discriminatedUnion('t', [
  z.object({ t: z.literal('h'), text: z.string() }),
  z.object({ t: z.literal('p'), text: z.string() }),
  z.object({ t: z.literal('ul'), items: z.array(z.string()).min(1) }),
  z.object({ t: z.literal('ol'), items: z.array(z.string()).min(1) }),
  z.object({ t: z.literal('table'), columns: z.array(z.string()).min(1), rows: z.array(z.array(z.string())) }),
  z.object({ t: z.literal('callout'), tone: z.enum(['info', 'warn', 'ok', 'bad']).default('info'), text: z.string() }),
  z.object({ t: z.literal('gherkin'), scenario: z.string(), given: z.array(z.string()), when: z.array(z.string()), then: z.array(z.string()) }),
  z.object({ t: z.literal('flow'), steps: z.array(z.string()).min(2) }),
  z.object({ t: z.literal('kpis'), tiles: z.array(z.object({ label: z.string(), value: z.string(), delta: z.string().optional() })).min(1) }),
  z.object({ t: z.literal('code'), language: z.string(), code: z.string() }),
]);

const Sample = z.discriminatedUnion('kind', [
  z.object({ kind: z.literal('doc'), meta: z.array(z.object({ k: z.string(), v: z.string() })).default([]), blocks: z.array(Block).min(1) }),
  z.object({ kind: z.literal('bullets'), sections: z.array(z.object({ heading: z.string(), points: z.array(z.string()) })).min(1) }),
  z.object({ kind: z.literal('table'), columns: z.array(z.string()).min(1), rows: z.array(z.array(z.string())) }),
  z.object({ kind: z.literal('flow'), steps: z.array(z.string()).min(2) }),
  z.object({ kind: z.literal('kpis'), tiles: z.array(z.object({ label: z.string(), value: z.string() })).min(1), note: z.string().optional() }),
  z.object({ kind: z.literal('wireframe'), components: z.array(z.string()).min(1) }),
  z.object({ kind: z.literal('code'), language: z.string(), code: z.string() }),
]);

const Tool = z.object({
  name: z.string(),
  category: z.string(),
  alternativesGroup: z.string().nullable(),
  defaultAccess: z.enum(['read-only', 'read-write']),
});

const Client = z.object({
  id: z.string(),
  name: z.string(),
  choices: z.record(z.string()),
  connected: z.array(z.string()),
  writeAccess: z.array(z.string()).default([]),
  agents: z.union([z.literal('all'), z.array(z.string())]),
});

export const schemas = { Agent, Output, Sample, Tool, Client };

const readJson = (p) => JSON.parse(readFileSync(p, 'utf8'));

export function loadRegistry(dataDir = DATA) {
  const agents = z.array(Agent).parse(readJson(join(dataDir, 'agents.json')));
  const outputs = z.array(Output).parse(readJson(join(dataDir, 'outputs.json')));
  const samplesRaw = readJson(join(dataDir, 'samples.json'));
  const samples = Object.fromEntries(Object.entries(samplesRaw).map(([k, v]) => [k, Sample.parse(v)]));
  const toolsFile = readJson(join(dataDir, 'tools.json'));
  const tools = z.array(Tool).parse(toolsFile.tools);
  const groups = toolsFile.alternativeGroups;

  const agentIds = new Set(agents.map((a) => a.id));
  const problems = [];
  for (const o of outputs) {
    if (!agentIds.has(o.agent)) problems.push(`Output ${o.id} names unknown agent ${o.agent}`);
    if (!samples[o.id]) problems.push(`Output ${o.id} has no sample`);
  }
  const ids = outputs.map((o) => o.id);
  if (new Set(ids).size !== ids.length) problems.push('Duplicate output ids');
  if (problems.length) throw new Error('Registry problems:\n' + problems.join('\n'));

  const byAgent = (id) => outputs.filter((o) => o.agent === id);
  const agent = (id) => agents.find((a) => a.id === id);
  const output = (id) => outputs.find((o) => o.id === id);
  return { agents, outputs, samples, tools, groups, byAgent, agent, output };
}

export function loadClient(id, dataDir = DATA) {
  const p = join(dataDir, 'clients', `${id}.json`);
  if (!existsSync(p)) throw new Error(`No client profile at data/clients/${id}.json`);
  return Client.parse(readJson(p));
}

export const slug = (s) => String(s).toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
