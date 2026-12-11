#!/usr/bin/env node
// Muster CLI
//   muster validate
//   muster agents
//   muster tools <agent> [--client id]
//   muster render <agent>/<output-slug> [--client id] [--out dir]
//   muster export [--client id] [--out dist/outputs]
//   muster estimate [--rate 1200]
//   muster risk list|add|md   (add: --title --owner --likelihood --impact --controls E8-1,E8-2)
//   muster catalog md|svg
//   muster site [--client id] [--out site]
import { mkdirSync, writeFileSync } from 'node:fs';
import { join, resolve } from 'node:path';
import { createPlatform } from './platform.js';
import { loadRegistry } from './registry.js';
import { buildSite } from './site/build.js';

const [cmd, ...rest] = process.argv.slice(2);
const flags = {}; const args = [];
for (let i = 0; i < rest.length; i++) { if (rest[i].startsWith('--')) flags[rest[i].slice(2)] = rest[i + 1]?.startsWith('--') || rest[i + 1] === undefined ? true : rest[++i]; else args.push(rest[i]); }
const clientId = flags.client || 'example-co';
const say = (x) => console.log(typeof x === 'string' ? x : JSON.stringify(x, null, 2));

try {
  switch (cmd) {
    case 'validate': { const r = loadRegistry(); say(`OK: ${r.agents.length} agents, ${r.outputs.length} outputs, ${Object.keys(r.samples).length} samples, ${r.tools.length} tools`); break; }
    case 'agents': { const r = loadRegistry(); r.agents.forEach((a) => say(`${a.id.padEnd(46)} ${a.ppnPriority.padEnd(10)} ${r.byAgent(a.id).length} outputs`)); break; }
    case 'tools': { const p = createPlatform({ clientId }); say(p.toolsFor(args[0])); break; }
    case 'render': {
      const p = createPlatform({ clientId }); const { files, record, system } = p.generate(args[0]);
      const out = resolve(flags.out || 'dist/render'); mkdirSync(out, { recursive: true });
      files.forEach((f) => writeFileSync(join(out, f.path), f.content));
      say(`Saved v${record.version} (${record.status}) via ${system}; wrote ${files.map((f) => f.path).join(', ')} to ${out}`); break;
    }
    case 'export': { const p = createPlatform({ clientId }); const w = p.exportAll(resolve(flags.out || 'dist/outputs')); say(`Exported ${w.length} files`); break; }
    case 'estimate': { const p = createPlatform({ clientId }); say(p.estimate({ dayRate: Number(flags.rate || 1200) })); break; }
    case 'risk': {
      const reg = createPlatform({ clientId }).riskRegister();
      if (args[0] === 'add') say(reg.addRisk({ title: flags.title, owner: flags.owner, likelihood: Number(flags.likelihood), impact: Number(flags.impact), controls: String(flags.controls || '').split(',').filter(Boolean) }));
      else if (args[0] === 'md') say(reg.toMarkdown());
      else say({ summary: reg.summary(), risks: reg.state.risks });
      break;
    }
    case 'catalog': { const c = createPlatform({ clientId }).catalog(); say(args[0] === 'svg' ? c.lineageSvg() : c.toMarkdown()); break; }
    case 'site': { const n = buildSite({ clientId, outDir: resolve(flags.out || 'site') }); say(`Site built: ${n} pages`); break; }
    default: say('Commands: validate | agents | tools <agent> | render <output-id> | export | estimate | risk [list|add|md] | catalog [md|svg] | site');
  }
} catch (e) { console.error(e.message); process.exit(1); }
