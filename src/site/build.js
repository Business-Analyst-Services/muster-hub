// Static site for GitHub Pages: every agent, every output (rendered inside a mockup of its system),
// the tool router matrix, the estimate, the risk register and the data catalogue.
import { mkdirSync, writeFileSync, rmSync, readFileSync, readdirSync } from 'node:fs';
import * as nodeCrypto from 'node:crypto';
const await_crypto = () => nodeCrypto;
import { loadClient, DATA } from '../registry.js';
import { resolveTools, systemFor } from '../router.js';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
import { createPlatform } from '../platform.js';
import { esc, toSvg, dashboardSvg, wireframeSvg, docHtml } from '../render.js';
import { slug } from '../registry.js';
import { rating, score } from '../lite/risk-register.js';

const HERE = dirname(fileURLToPath(import.meta.url));
const CSS = readFileSync(join(HERE, 'style.css'), 'utf8');
const CAT = {
  tracker: ['#2F4F86', ['Backlog', 'Board', 'Releases', 'Reports']], wiki: ['#1F5F7A', ['Overview', 'Requirements', 'Architecture', 'Decisions']],
  office: ['#2E5C9A', ['Home', 'Insert', 'Review', 'View']], chat: ['#3F2D4F', ['# atlas-delivery', '# atlas-incidents', '# general']],
  canvas: ['#4A4458', ['Frames', 'Shapes', 'Comments']], code: ['#24292E', ['Code', 'Issues', 'Pull requests', 'Actions']],
  dash: ['#26313C', ['Dashboards', 'Explore', 'Alerts']], scan: ['#5A2A35', ['Overview', 'Issues', 'Projects']],
  record: ['#274F43', ['List', 'Records', 'Reports']], test: ['#2C5234', ['Runs', 'Suites', 'Traces']], data: ['#25405A', ['Databases', 'Worksheets', 'History']],
};
const catOf = (system, kind) => {
  const p = system.split(/ \/ | \+ /)[0];
  if (/Jira|Azure DevOps|Linear/.test(p)) return 'tracker';
  if (/Confluence|Notion|LMS|SFIA|Muster Docs|Fetch/.test(p)) return 'wiki';
  if (/Microsoft 365|Google Drive|HubSpot/.test(p)) return 'office';
  if (/Slack/.test(p)) return 'chat';
  if (/Lucid|Miro|Figma|Canva|draw\.io|Visio|Muster Diagrams/.test(p)) return 'canvas';
  if (/GitHub|GitLab|Terraform|Kubernetes|Jupyter|Databricks|Cloudflare|Semgrep/.test(p) || kind === 'code') return 'code';
  if (/Sentry|Snyk|SonarQube|CVE|CrowdStrike|Splunk/.test(p) && kind === 'bullets') return 'scan';
  if (/Playwright|Postman|Burp/.test(p)) return 'test';
  if (/PostgreSQL|Snowflake|dbt|Atlan|Catalogue/.test(p)) return 'data';
  if (kind === 'kpis') return 'dash';
  if (/ServiceNow|Zendesk|PagerDuty|Salesforce|Workday|Vanta|Xero|Risk Register/.test(p)) return 'record';
  return 'wiki';
};
const pill = (t) => { const s = String(t).toLowerCase(); const c = /done|resolved|pass|closed|approved|complete|valid|low\b/.test(s) ? 'ok' : /progress|review|monitor|pending|medium|draft|planned/.test(s) ? 'warn' : /open|high|critical|fail|block|risk|extreme/.test(s) ? 'bad' : 'n'; return `<span class="pill ${c}">${esc(t)}</span>`; };
const statusCol = (h) => /status|state|priority|severity|result|outcome|rag|health|stage|rating/i.test(h);

function page(title, body, depth = 0, active = '') {
  const up = '../'.repeat(depth);
  const nav = [['index.html', 'Home'], ['try.html', 'Try it'], ['outputs.html', 'Outputs'], ['summary.html', 'Summary']]
    .map(([h, t]) => `<a href="${up}${h}" class="${active === h ? 'on' : ''}">${t}</a>`).join('');
  return `<!DOCTYPE html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>${esc(title)} · Muster Hub</title><link rel="stylesheet" href="${up}style.css"><link rel="icon" href="${up}favicon.svg"></head>
<body><header class="top"><a class="brand" href="${up}index.html">Muster Hub</a><nav>${nav}</nav></header><main>${body}</main>
<footer>Muster Hub · generic placeholder content for Example Co · mockups show the type of system, not real product screens</footer></body></html>`;
}

function contentHtml(output, sample) {
  switch (sample.kind) {
    case 'doc': return docHtml(sample, { output });
    case 'bullets': return sample.sections.map((s) => `<h3>${esc(s.heading)}</h3><ul>${s.points.map((p) => `<li>${esc(p)}</li>`).join('')}</ul>`).join('');
    case 'table': return `<div class="scroll"><table><thead><tr>${sample.columns.map((c) => `<th>${esc(c)}</th>`).join('')}</tr></thead><tbody>${sample.rows.map((r) => `<tr>${sample.columns.map((c, i) => `<td>${statusCol(c) ? pill(r[i] ?? '') : esc(r[i] ?? '')}</td>`).join('')}</tr>`).join('')}</tbody></table></div>`;
    case 'flow': return `<div class="svg">${toSvg(sample.steps)}</div>`;
    case 'kpis': return `<div class="svg">${dashboardSvg(output, sample)}</div>`;
    case 'wireframe': return `<div class="svg narrow">${wireframeSvg(output, sample)}</div>`;
    case 'code': return `<pre class="code"><code>${sample.code.split('\n').map((l, i) => `<span class="ln">${i + 1}</span>${esc(l)}`).join('\n')}</code></pre>`;
  }
  return '';
}

function frame(output, sample, system) {
  const cat = catOf(system, sample.kind); const [color, items] = CAT[cat];
  const app = system.replace(' (read-only)', '');
  return `<div class="win"><div class="bar"><i></i><i></i><i></i><span class="addr">${esc(app.toLowerCase().replace(/[^a-z0-9]+/g, ''))}.example-co.app/atlas</span></div>
<div class="appbar" style="background:${color}"><b>${esc(app)}</b><span>Project Atlas › ${esc(output.name)}</span></div>
<div class="appbody"><aside>${items.map((t, i) => `<div class="${i === 1 ? 'sel' : ''}">${esc(t)}</div>`).join('')}</aside><section class="doc k-${sample.kind}"><h2>${esc(output.name)}</h2><p class="by">Owner A. Lee · generated by Muster · ${esc(output.agent)}</p>${contentHtml(output, sample)}</section></div></div>`;
}

export function buildSite({ clientId = 'example-co', outDir }) {
  rmSync(outDir, { recursive: true, force: true });
  mkdirSync(outDir, { recursive: true });
  const p = createPlatform({ clientId, storeDir: join(outDir, '..', '.muster-store') });
  const { registry: r, client } = p;
  writeFileSync(join(outDir, 'style.css'), CSS);
  writeFileSync(join(outDir, '.nojekyll'), '');
  writeFileSync(join(outDir, 'favicon.svg'), '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 32 32"><rect width="32" height="32" rx="7" fill="#0E4D57"/><text x="16" y="23" font-family="Georgia,serif" font-size="20" font-weight="bold" fill="#fff" text-anchor="middle">M</text></svg>');
  let pages = 0; const put = (rel, html) => { const f = join(outDir, rel); mkdirSync(dirname(f), { recursive: true }); writeFileSync(f, html); pages++; };

  // outputs
  const rows = [];
  for (const o of r.outputs) {
    const { files, system, record } = p.generate(o.id);
    const s = r.samples[o.id]; const base = `outputs/${o.agent}/${slug(o.name)}`;
    files.forEach((f) => { const fp = join(outDir, 'files', o.agent, f.path); mkdirSync(dirname(fp), { recursive: true }); writeFileSync(fp, f.content); });
    const dl = files.map((f) => `<a class="dl" href="../../files/${o.agent}/${f.path}" download>${esc(f.path.split('.').pop().toUpperCase())}</a>`).join('');
    put(`${base}.html`, page(o.name, `<p class="crumb"><a href="../../agents/${o.agent}.html">${esc(o.agent)}</a> › ${esc(o.name)}</p><h1>${esc(o.name)}</h1>
<div class="meta">${pill(o.type)} <span>Generated in <b>${esc(system)}</b></span><span>Size ${o.size} · ${o.buildDays} day template</span><span>v${record.version} · ${record.status}</span><span>Fallback: ${esc(o.fallback)}</span></div>
<div class="dls">Download: ${dl}</div>${frame(o, s, system)}`, 2, 'outputs.html'));
    rows.push({ o, system, href: `${base}.html` });
  }

  // agents
  const fams = [...new Set(r.agents.map((a) => a.roleFamily))].sort();
  for (const a of r.agents) {
    const t = p.toolsFor(a.id);
    const outs = r.byAgent(a.id);
    put(`agents/${a.id}.html`, page(a.id, `<p class="crumb"><a href="../agents.html">Agents</a> › ${esc(a.roleFamily)}</p><h1>${esc(a.id)}</h1><p>${esc(a.why)}</p>
<div class="meta">${pill(a.ppnPriority)} <span>SFIA 9: ${(a.sfia || a.sfiaSkills.map((c) => ({ code: c, name: '' }))).map((x) => `<b>${esc(x.code)}</b> ${esc(x.name)}`).join(' · ') || '—'}</span><span>${outs.length} outputs · ${outs.reduce((s, o) => s + o.buildDays, 0)} days</span></div>
<h2>Tools for ${esc(client.name)}</h2><div class="tools">${t.tools.map((x) => `<span class="tool ${x.builtIn ? 'built' : ''}">${esc(x.name)} <small>${x.access}</small></span>`).join('')}</div>
${t.unavailable.length ? `<p class="warn">Not connected, no fallback: ${t.unavailable.map(esc).join(', ')}</p>` : ''}${t.notes.length ? `<ul class="notes">${t.notes.map((n) => `<li>${esc(n)}</li>`).join('')}</ul>` : ''}
<h2>Outputs</h2><table><thead><tr><th>Output</th><th>Type</th><th>System</th><th>Size</th></tr></thead><tbody>${outs.map((o) => `<tr><td><a href="../outputs/${a.id}/${slug(o.name)}.html">${esc(o.name)}</a></td><td>${esc(o.type)}</td><td>${esc(o.system)}</td><td>${o.size}</td></tr>`).join('')}</tbody></table>`, 1, 'outputs.html'));
  }
  put('agents.html', page('Agents', `<h1>Agents</h1><p>${r.agents.length} SFIA 9 role agents in ${fams.length} role families.</p>${fams.map((f) => `<h2>${esc(f)}</h2><div class="cards">${r.agents.filter((a) => a.roleFamily === f).map((a) => `<a class="card" href="agents/${a.id}.html"><b>${esc(a.id)}</b><span>${r.byAgent(a.id).length} outputs</span>${pill(a.ppnPriority)}</a>`).join('')}</div>`).join('')}`, 0, 'outputs.html'));
  put('outputs.html', page('Outputs', `<h1>All outputs</h1><p class="small">Browse by <a href="agents.html">agent</a>, or filter below.</p><input id="q" placeholder="Filter by output, agent, system or type" oninput="for(const tr of document.querySelectorAll('tbody tr'))tr.hidden=!tr.textContent.toLowerCase().includes(this.value.toLowerCase())">
<table><thead><tr><th>Output</th><th>Agent</th><th>Type</th><th>System</th><th>Size</th></tr></thead><tbody>${rows.map(({ o, system, href }) => `<tr><td><a href="${href}">${esc(o.name)}</a></td><td>${esc(o.agent)}</td><td>${esc(o.type)}</td><td>${esc(system)}</td><td>${o.size}</td></tr>`).join('')}</tbody></table>`, 0, 'outputs.html'));

  // router matrix
  const groups = Object.keys(r.groups);
  put('router.html', page('Tool router', `<h1>Tool router — ${esc(client.name)}</h1><p>Each agent gets its recommended tools, with one tool chosen from each set of alternatives and Muster's own tools where the client has none. Everything is read-only unless the client grants write access.</p>
<h2>Client choices</h2><table><tbody>${groups.map((g) => `<tr><th>${esc(g)}</th><td>${esc(client.choices[g] || '—')}</td><td>${r.groups[g].map(esc).join(' · ')}</td></tr>`).join('')}</tbody></table>
<h2>Agents</h2><table><thead><tr><th>Agent</th><th>Tools</th><th>Unavailable</th></tr></thead><tbody>${r.agents.map((a) => { const t = p.toolsFor(a.id); return `<tr><td><a href="agents/${a.id}.html">${esc(a.id)}</a></td><td>${t.tools.map((x) => `<span class="tool sm ${x.builtIn ? 'built' : ''}">${esc(x.name)}</span>`).join(' ')}</td><td>${t.unavailable.map(esc).join(', ') || '—'}</td></tr>`; }).join('')}</tbody></table>`, 0, 'router.html'));

  // estimate
  const e = p.estimate(); const money = (n) => 'A$' + Math.round(n).toLocaleString('en-AU');
  const tbl = (obj) => `<table><thead><tr><th></th><th>Outputs</th><th>Days</th><th>Cost</th></tr></thead><tbody>${Object.entries(obj).map(([k, v]) => `<tr><td>${esc(k)}</td><td>${v.outputs}</td><td>${v.days}</td><td>${money(v.days * e.dayRate)}</td></tr>`).join('')}</tbody></table>`;
  put('estimate.html', page('Estimate', `<h1>Estimate</h1><div class="kpis"><div><b>${e.templates.outputs}</b>output templates</div><div><b>${e.templates.days}</b>template days</div><div><b>${e.platform.days}</b>platform days</div><div><b>${money(e.grandTotal.cost)}</b>total at ${money(e.dayRate)}/day</div></div>
<h2>By PPN priority</h2>${tbl(e.byPriority)}<h2>By output type</h2>${tbl(e.byType)}<h2>Platform</h2><table><tbody>${e.platform.items.map(([t, d]) => `<tr><td>${esc(t)}</td><td>${d} days</td><td>${money(d * e.dayRate)}</td></tr>`).join('')}</tbody></table>`, 0, 'estimate.html'));

  // risk register
  const reg = p.riskRegister(); const sum = reg.summary();
  put('risk.html', page('Risk register', `<h1>Risk register — ${esc(client.name)}</h1><p>Muster Risk Register (lite), for clients without Vanta or Drata.</p>
<div class="kpis">${Object.entries(sum.openRisks).map(([k, v]) => `<div><b>${v}</b>${k}</div>`).join('')}<div><b>ML${sum.essentialEightMaturity}</b>Essential Eight (lowest)</div><div><b>${sum.controlsWithEvidence}</b>controls with evidence</div></div>
<table><thead><tr><th>ID</th><th>Risk</th><th>Owner</th><th>Score</th><th>Rating</th><th>Controls</th><th>Status</th></tr></thead><tbody>${[...reg.state.risks].sort((a, b) => score(b) - score(a)).map((x) => `<tr><td>${x.id}</td><td>${esc(x.title)}</td><td>${esc(x.owner)}</td><td>${score(x)}</td><td>${pill(rating(score(x)))}</td><td>${x.controls.join(', ')}</td><td>${pill(x.status)}</td></tr>`).join('')}</tbody></table>
<h2>Essential Eight</h2><table><thead><tr><th>Control</th><th>Maturity</th><th>Evidence</th></tr></thead><tbody>${[...reg.controls.values()].filter((c) => c.id.startsWith('E8-')).map((c) => `<tr><td>${c.id} ${esc(c.name)}</td><td>ML${reg.state.maturity[c.id] ?? 0}</td><td>${reg.state.evidence.filter((x) => x.control === c.id).map((x) => `<a href="${esc(x.url)}">${esc(x.title)}</a>`).join(', ') || '—'}</td></tr>`).join('')}</tbody></table>`, 0, 'risk.html'));

  // catalogue
  const c = p.catalog(); const st = c.stats();
  put('catalog.html', page('Data catalogue', `<h1>Data catalogue — ${esc(client.name)}</h1><p>Muster Catalogue Lite, built from a dbt manifest and SQL DDL.</p>
<div class="kpis"><div><b>${st.assets}</b>assets</div><div><b>${st.withOwner}</b>with owner</div><div><b>${st.withDescription}</b>described</div><div><b>${st.glossaryTerms}</b>glossary terms</div></div>
<h2>Lineage</h2><div class="svg">${c.lineageSvg()}</div><h2>Assets</h2><table><thead><tr><th>Asset</th><th>Kind</th><th>Owner</th><th>Columns</th><th>Description</th></tr></thead><tbody>${c.assets.map((a) => `<tr><td>${esc(a.name)}</td><td>${esc(a.kind)}</td><td>${esc(a.owner || '—')}</td><td>${a.columns.map((x) => esc(x.name)).join(', ')}</td><td>${esc(a.description || '—')}</td></tr>`).join('')}</tbody></table>
<h2>Glossary</h2><ul>${c.glossary.map((g) => `<li><b>${esc(g.term)}</b> — ${esc(g.definition)}${g.owner ? ` (owner: ${esc(g.owner)})` : ''}</li>`).join('')}</ul>`, 0, 'catalog.html'));


  // interactive console
  const clients = readdirSync(join(DATA, 'clients')).filter((f) => f.endsWith('.json')).map((f) => loadClient(f.slice(0, -5)));
  const bundle = {
    clients: clients.map((c) => ({ id: c.id, name: c.name, writeAccess: c.writeAccess })),
    agents: r.agents.map(({ id, roleFamily, ppnPriority, sfiaSkills, sfia, why }) => ({ id, roleFamily, ppnPriority, sfiaSkills: sfia ? sfia.map((x) => `${x.code} ${x.name}`) : sfiaSkills, why })),
    outputs: r.outputs, samples: r.samples,
    tools: Object.fromEntries(clients.map((c) => [c.id, Object.fromEntries(r.agents.map((a) => [a.id, resolveTools(r, c, a.id)]))])),
    system: Object.fromEntries(clients.map((c) => [c.id, Object.fromEntries(r.outputs.map((o) => [o.id, systemFor(r, c, o)]))])),
  };
  writeFileSync(join(outDir, 'app-data.js'), 'window.MUSTER=' + JSON.stringify(bundle) + ';');
  writeFileSync(join(outDir, 'render.browser.js'), readFileSync(join(HERE, '..', 'render.js'), 'utf8').replace("import { slug } from './registry.js';", "const slug = (s) => String(s).toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');"));
  writeFileSync(join(outDir, 'app.js'), readFileSync(join(HERE, 'app.js'), 'utf8'));
  put('try.html', page('Try it', `<div class="tryhead"><div><h1>Try Muster Hub</h1><p class="lead">Ask for something, watch Muster route it to an agent, edit the draft, take it through review and download the files. Nothing leaves your browser.</p></div>
<div class="trybtns"><label>Client <select id="clientSel"></select></label><button id="tourBtn" class="act primary">▶ Play guided demo</button><button id="resetBtn" class="act">Reset</button></div></div>
<ol id="steps" class="stepbar"></ol><div id="caption" class="caption" hidden></div>
<div class="trygrid"><div class="col"><section class="panel"><h2>1. Ask Muster</h2><input id="ask" placeholder="e.g. We need user stories for the order export feature" autocomplete="off"><div id="suggestions"></div><select id="agentSel"></select></section>
<section class="panel" id="agent"></section><section class="panel"><h2>Audit log</h2><div id="log" class="log"></div></section></div>
<div class="col wide"><section id="work"></section></div></div>
<script src="app-data.js"></script><script type="module" src="app.js"></script>`, 0, 'try.html'));

  // sync manifest: one fingerprint per output, shared with the deck notes and the Sheet's Sync tab
  const { createHash } = await_crypto(); const rawSamples = JSON.parse(readFileSync(join(DATA, 'samples.json'), 'utf8'));
  writeFileSync(join(outDir, 'sync.json'), JSON.stringify({ outputs: r.outputs.map((o) => ({ id: o.id, name: o.name, sha: createHash('sha256').update(JSON.stringify(rawSamples[o.id])).digest('hex').slice(0, 12) })) }, null, 1));

  // one-page summary of all agents and artefacts
  {
    const famList = [...new Set(r.agents.map((a) => a.roleFamily))].sort();
    const body = famList.map((f) => {
      const ags = r.agents.filter((a) => a.roleFamily === f).sort((x, y) => x.id.localeCompare(y.id));
      return `<section class="sum-fam"><h2>${esc(f)} <span class="small">${ags.length} agent${ags.length > 1 ? 's' : ''} · ${r.outputs.filter((o) => ags.some((a) => a.id === o.agent)).length} artefacts</span></h2><div class="sum-grid">${ags.map((a) => {
        const outs = r.outputs.filter((o) => o.agent === a.id);
        return `<div class="sum-card"><h3><a href="agents/${a.id}.html">${esc(a.id)}</a> <span class="small">(${outs.length})</span></h3><ul>${outs.map((o) => `<li><a href="outputs/${a.id}/${slug(o.name)}.html">${esc(o.name)}</a> <span class="small">${esc(o.system)}</span></li>`).join('')}</ul></div>`;
      }).join('')}</div></section>`;
    }).join('');
    put('summary.html', page('Summary', `<h1>Summary</h1><p class="lead">All ${r.agents.length} agents and the ${r.outputs.length} artefacts they generate, on one page, grouped by role family.</p><input id="q" placeholder="Filter by agent, artefact or system" oninput="const v=this.value.toLowerCase();for(const c of document.querySelectorAll('.sum-card'))c.hidden=!c.textContent.toLowerCase().includes(v);for(const s of document.querySelectorAll('.sum-fam'))s.hidden=![...s.querySelectorAll('.sum-card')].some(c=>!c.hidden)">${body}`, 0, 'summary.html'));
  }
  // home
  const types = [...new Set(r.outputs.map((o) => o.type))];
  put('index.html', page('Home', `<h1>Muster Hub</h1><p class="lead">The tools and outputs platform for Muster's ${r.agents.length} SFIA 9 role agents: which tools each agent may use for a client, what each agent produces, and every output rendered and published.</p>
<div class="kpis"><div><b>${r.agents.length}</b>agents</div><div><b>${r.outputs.length}</b>outputs</div><div><b>${r.tools.length}</b>tools catalogued</div><div><b>${fams.length}</b>role families</div></div>
<div class="cards"><a class="card big" href="try.html"><b>Try it</b><span>Ask for something and watch Muster produce it</span></a><a class="card big" href="outputs.html"><b>Outputs</b><span>All ${r.outputs.length} outputs from ${r.agents.length} agents</span></a><a class="card big" href="summary.html"><b>Summary</b><span>Every agent and its artefacts on one page</span></a></div>
<h2>Downloads</h2><p class="small">Built from the same data as this site on every publish: <a href="downloads/Muster_Agent_Output_Mockups.pptx">PowerPoint mockups</a> · <a href="downloads/Muster_Agent_Catalogue.xlsx">Agent catalogue (Excel)</a> · <a href="downloads/Muster_Cost_Estimates.xlsx">Cost and estimates (Excel)</a> · <a href="sync.json">sync fingerprints</a> · <a href="https://github.com/Business-Analyst-Services/muster-hub/tree/main/docs/reviews">review reports</a></p><h2>Platform details</h2><p class="small"><a href="agents.html">Agents</a> · <a href="router.html">Tool router</a> · <a href="estimate.html">Estimate</a> · <a href="risk.html">Risk register</a> · <a href="catalog.html">Data catalogue</a></p>`, 0, 'index.html'));
  return pages;
}
