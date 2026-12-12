import { describe, it, expect, beforeAll } from 'vitest';
import { mkdtempSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { loadRegistry, loadClient } from '../src/registry.js';
import { resolveTools, systemFor } from '../src/router.js';
import { createStore } from '../src/store.js';
import { renderOutput, toCsv, toDrawio, toSvg } from '../src/render.js';
import { createPlatform } from '../src/platform.js';
import { openRegister, rating, score } from '../src/lite/risk-register.js';
import { fromSqlDdl, createCatalog } from '../src/lite/catalog.js';

const r = loadRegistry();
const client = loadClient('example-co');
const tmp = () => mkdtempSync(join(tmpdir(), 'muster-'));

describe('registry', () => {
  it('has 75 agents and at least 345 outputs, each with a sample', () => {
    expect(r.agents).toHaveLength(75);
    expect(r.outputs.length).toBeGreaterThanOrEqual(345);
    r.outputs.forEach((o) => expect(r.samples[o.id]).toBeTruthy());
  });
  it('gives every agent at least one output', () => r.agents.forEach((a) => expect(r.byAgent(a.id).length).toBeGreaterThan(0)));
});

describe('tool router', () => {
  it('never gives an agent two tools from the same set of alternatives', () => {
    for (const a of r.agents) {
      const groups = resolveTools(r, client, a.id).tools.map((t) => t.group).filter(Boolean);
      expect(new Set(groups).size).toBe(groups.length);
    }
  });
  it('makes everything read-only by default', () => {
    for (const a of r.agents) resolveTools(r, client, a.id).tools.forEach((t) => expect(t.access).toBe('read-only'));
  });
  it('grants write access only where the client allows it', () => {
    const c = { ...client, writeAccess: ['GitHub'] };
    const t = resolveTools(r, c, 'software-engineering').tools.find((x) => x.name === 'GitHub');
    expect(t.access).toBe('read-write');
  });
  it('swaps in the client choice and falls back to Muster tools', () => {
    const t = resolveTools(r, client, 'business-analysis');
    expect(t.tools.map((x) => x.name)).toContain('Muster Diagrams');
    expect(t.tools.map((x) => x.name)).not.toContain('Lucid');
  });
  it('treats a combined connector as connected for each part', () => {
    expect(systemFor(r, client, r.output('business-analysis/user-stories-with-acceptance-criteria'))).toBe('Jira');
  });
  it('blocks unlicensed agents', () => {
    expect(resolveTools(r, { ...client, agents: ['testing'] }, 'business-analysis').enabled).toBe(false);
  });
});

describe('renderers', () => {
  it('renders every output to at least a Markdown file', () => {
    for (const o of r.outputs) {
      const files = renderOutput(o, r.samples[o.id]);
      expect(files[0].path.endsWith('.md')).toBe(true);
      expect(files[0].content).toContain(o.name);
    }
  });
  it('escapes CSV correctly', () => expect(toCsv({ columns: ['a', 'b'], rows: [['x,y', 'say "hi"']] })).toBe('a,b\n"x,y","say ""hi"""\n'));
  it('produces valid-looking SVG and draw.io for flows', () => {
    const steps = ['Receive request', 'Validate?', 'Approve', 'Notify'];
    expect(toSvg(steps)).toMatch(/^<svg[\s\S]*<\/svg>$/);
    const x = toDrawio(steps);
    expect(x).toContain('<mxfile');
    expect((x.match(/vertex="1"/g) || []).length).toBe(steps.length + 2);
  });
  it('escapes HTML in content', () => expect(toSvg(['<script>', 'b'])).not.toContain('<script>'));
});

describe('store', () => {
  it('versions outputs and skips unchanged saves', () => {
    const s = createStore(tmp());
    expect(s.save('c', 'a/b', { content: { x: 1 } }).version).toBe(1);
    expect(s.save('c', 'a/b', { content: { x: 1 } }).unchanged).toBe(true);
    expect(s.save('c', 'a/b', { content: { x: 2 } }).version).toBe(2);
    expect(s.versions('c', 'a/b')).toEqual([1, 2]);
  });
  it('enforces the review workflow', () => {
    const s = createStore(tmp()); s.save('c', 'a/b', { content: {} });
    expect(() => s.setStatus('c', 'a/b', 'published', 'x')).toThrow();
    s.setStatus('c', 'a/b', 'in-review', 'x'); s.setStatus('c', 'a/b', 'approved', 'y');
    expect(s.setStatus('c', 'a/b', 'published', 'y').status).toBe('published');
  });
});

describe('platform', () => {
  let p; beforeAll(() => { p = createPlatform({ storeDir: tmp() }); });
  it('generates and stores an output', () => {
    const g = p.generate('business-analysis/bpmn-process-maps-as-is-to-be');
    expect(g.files.map((f) => f.path.split('.').pop())).toEqual(expect.arrayContaining(['md', 'svg', 'drawio']));
    expect(g.record.version).toBe(1);
  });
  it('estimates template days as the sum of output sizes', () => expect(p.estimate().templates.days).toBe(p.registry.outputs.reduce((a, o) => a + { S: 0.5, M: 1, L: 2 }[o.size], 0)));
  it('gives every agent valid-looking SFIA 9 codes', () => p.registry.agents.forEach((a) => a.sfiaSkills.forEach((c) => expect(c).toMatch(/^[A-Z]{4}$/))));
});

describe('risk register', () => {
  it('scores, rates and rejects unknown controls', () => {
    const reg = openRegister(join(tmp(), 'r.json'));
    const x = reg.addRisk({ title: 'Test risk', owner: 'A. Lee', likelihood: 4, impact: 5, controls: ['E8-1'] });
    expect(x.id).toBe('R-001'); expect(rating(score(x))).toBe('Extreme');
    expect(() => reg.addRisk({ title: 'Bad', owner: 'A', likelihood: 1, impact: 1, controls: ['E8-99'] })).toThrow();
    expect(reg.summary().openRisks.Extreme).toBe(1);
  });
});

describe('data catalogue', () => {
  it('parses DDL and follows lineage', () => {
    const c = createCatalog();
    c.ingest(fromSqlDdl('CREATE TABLE s.a (id INT PRIMARY KEY); CREATE TABLE s.b (id INT, a_id INT REFERENCES s.a(id));'));
    expect(c.assets).toHaveLength(2);
    expect(c.downstream('table.s.a')).toEqual(['table.s.b']);
  });
  it('builds the example catalogue from dbt and SQL', () => {
    const c = createPlatform({ storeDir: tmp() }).catalog();
    expect(c.upstream('exposure.atlas.revenue_dashboard')).toContain('source.atlas.crm.customers');
  });
});

describe('rich documents', () => {
  const doc = { kind: 'doc', meta: [{ k: 'Owner', v: 'A. Lee' }, { k: 'Status', v: 'In review' }], blocks: [
    { t: 'h', text: 'Stories' }, { t: 'table', columns: ['ID', 'Story', 'Priority'], rows: [['ATL-1', 'As a buyer I want to export orders so that I can reconcile', 'Must']] },
    { t: 'gherkin', scenario: 'Export orders', given: ['I am signed in'], when: ['I export'], then: ['a CSV downloads'] },
    { t: 'callout', tone: 'warn', text: 'Depends on ATL-90' }, { t: 'flow', steps: ['Start', 'Valid?', 'End'] }] };
  it('validates against the schema', async () => { const { schemas } = await import('../src/registry.js'); expect(schemas.Sample.safeParse(doc).success).toBe(true); });
  it('renders Markdown with Gherkin and meta', () => {
    const md = renderOutput({ id: 'x/y', agent: 'x', name: 'Y', type: 'Doc', system: 'Jira' }, doc)[0].content;
    expect(md).toContain('Scenario: Export orders'); expect(md).toContain('| **Owner** | A. Lee |');
  });
  it('adds CSV and SVG files for doc tables and flows', () => {
    const f = renderOutput({ id: 'x/y', agent: 'x', name: 'Y', type: 'Doc', system: 'Jira' }, doc).map((x) => x.path.split('.').pop());
    expect(f).toEqual(expect.arrayContaining(['md', 'csv', 'svg', 'drawio']));
  });
});
