#!/usr/bin/env node
// Checks that the website, the PowerPoint deck and the Sheet workbook all hold the same 345 outputs
// with the same content as data/samples.json.
//   node tools/sync-check.mjs --site site --deck dist/Muster_Agent_Output_Mockups.pptx --sheet dist/Muster_Agent_Output_Tabs.xlsx
import { readFileSync, existsSync } from 'node:fs';
import { execFileSync } from 'node:child_process';
import { join } from 'node:path';
import { createHash } from 'node:crypto';
import { loadRegistry, slug } from '../src/registry.js';

const arg = (k, d) => { const i = process.argv.indexOf('--' + k); return i > 0 ? process.argv[i + 1] : d; };
const r = loadRegistry();
const sha = (o) => createHash('sha256').update(JSON.stringify(o)).digest('hex').slice(0, 12);
const raw = JSON.parse(readFileSync(new URL('../data/samples.json', import.meta.url), 'utf8')); // fingerprint the file as written, before validation defaults
const want = new Map(r.outputs.map((o) => [o.id, sha(raw[o.id])]));
const problems = []; const report = {};
const compare = (label, got) => {
  let missing = 0, stale = 0, extra = 0;
  for (const [id, h] of want) { if (!got.has(id)) { missing++; if (missing <= 5) problems.push(`${label}: missing ${id}`); } else if (got.get(id) !== h) { stale++; if (stale <= 5) problems.push(`${label}: out of date ${id}`); } }
  for (const id of got.keys()) if (!want.has(id)) { extra++; problems.push(`${label}: unknown ${id}`); }
  report[label] = { outputs: got.size, missing, outOfDate: stale, unknown: extra };
};
const unzipList = (f) => execFileSync('unzip', ['-Z1', f], { encoding: 'utf8' }).split('\n').filter(Boolean);
const unzipCat = (f, member) => execFileSync('unzip', ['-p', f, member], { encoding: 'utf8', maxBuffer: 64 * 1024 * 1024 });

// website
const site = arg('site', 'site');
if (existsSync(join(site, 'sync.json'))) {
  const m = JSON.parse(readFileSync(join(site, 'sync.json'), 'utf8'));
  const got = new Map(m.outputs.map((o) => [o.id, o.sha]));
  for (const o of r.outputs) if (!existsSync(join(site, 'outputs', o.agent, slug(o.name) + '.html'))) { got.delete(o.id); }
  compare('website', got);
} else problems.push(`website: no ${site}/sync.json (run npm run site)`);

// deck: fingerprints live in each slide's speaker notes
const deck = arg('deck');
if (deck && existsSync(deck)) {
  const got = new Map(); let slides = 0;
  for (const n of unzipList(deck).filter((x) => /^ppt\/notesSlides\/notesSlide\d+\.xml$/.test(x))) {
    const t = unzipCat(deck, n).replace(/<[^>]+>/g, ' ');
    const m = t.match(/muster-id:\s*(\S+)\s*\|\s*sha:\s*([0-9a-f]{12})/); if (m) { got.set(m[1], m[2]); slides++; }
  }
  compare('deck', got); report.deck.slides = slides;
} else if (deck) problems.push(`deck: ${deck} not found`);

// sheet: the Sync tab lists id and fingerprint
const sheet = arg('sheet');
if (sheet && existsSync(sheet)) {
  const files = unzipList(sheet);
  const wbXml = unzipCat(sheet, 'xl/workbook.xml'); const rels = unzipCat(sheet, 'xl/_rels/workbook.xml.rels');
  const rid = (wbXml.match(/<sheet [^>]*name="Sync"[^>]*r:id="([^"]+)"/) || [])[1];
  const target = rid && (rels.match(new RegExp(`Id="${rid}"[^>]*Target="([^"]+)"`)) || rels.match(new RegExp(`Target="([^"]+)"[^>]*Id="${rid}"`)) || [])[1];
  const shared = files.includes('xl/sharedStrings.xml') ? [...unzipCat(sheet, 'xl/sharedStrings.xml').matchAll(/<si>([\s\S]*?)<\/si>/g)].map((m) => m[1].replace(/<[^>]+>/g, '')) : [];
  const xml = target ? unzipCat(sheet, 'xl/' + target.replace(/^\/?xl\//, '')) : '';
  const cell = (c) => { const v = (c.match(/<v>([\s\S]*?)<\/v>/) || c.match(/<t[^>]*>([\s\S]*?)<\/t>/) || [])[1] ?? ''; return /t="s"/.test(c) ? shared[Number(v)] : v; };
  const got = new Map();
  for (const row of xml.match(/<row[\s\S]*?<\/row>/g) || []) { const cells = (row.match(/<c [\s\S]*?(?:\/>|<\/c>)/g) || []).map(cell); if (cells[0] && cells[3] && cells[0] !== 'Output id') got.set(cells[0], cells[3]); }
  compare('sheet', got);
  const tabs = [...wbXml.matchAll(/<sheet [^>]*name="([^"]+)"/g)].map((m) => m[1]).filter((n) => n !== 'Sync');
  report.sheet.agentTabs = tabs.length;
} else if (sheet) problems.push(`sheet: ${sheet} not found`);

console.log(JSON.stringify({ expected: want.size, ...report }, null, 2));
if (problems.length) { console.log('\nProblems:\n' + problems.join('\n')); process.exit(1); }
console.log('\nIn sync: website, deck and sheet all match data/samples.json');
