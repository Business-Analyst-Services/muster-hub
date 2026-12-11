// Muster Hub "Try it" console. Runs entirely in the browser from window.MUSTER (built by build.js).
import { toMarkdown, toCsv, toSvg, toDrawio, toMermaid, dashboardSvg, wireframeSvg, extFor, esc, docHtml } from './render.browser.js';

const D = window.MUSTER;
const $ = (s, el = document) => el.querySelector(s);
const slug = (s) => String(s).toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
const store = {
  get(k, d) { try { const v = localStorage.getItem('muster:' + k); return v ? JSON.parse(v) : d; } catch { return d; } },
  set(k, v) { try { localStorage.setItem('muster:' + k, JSON.stringify(v)); } catch { /* storage unavailable: keep in memory */ } },
};

const S = { client: store.get('client', D.clients[0].id), agent: null, output: null, work: {}, log: [] };
const C = () => D.clients.find((c) => c.id === S.client);
const W = () => (S.output ? (S.work[S.client + '|' + S.output] ||= store.get('work:' + S.client + '|' + S.output, null) || fresh(S.output)) : null);
function fresh(id) { return { status: 'draft', versions: [{ v: 1, at: now(), by: 'agent', content: structuredClone(D.samples[id]) }], content: structuredClone(D.samples[id]) }; }
const now = () => new Date().toLocaleTimeString('en-AU', { hour: '2-digit', minute: '2-digit' });
const save = () => { if (S.output) store.set('work:' + S.client + '|' + S.output, W()); };
function log(msg) { S.log.unshift(`${now()}  ${msg}`); S.log = S.log.slice(0, 40); renderLog(); }

// ---------- Step 1: ask Muster
const STOP = new Set(['a', 'an', 'the', 'for', 'to', 'of', 'and', 'we', 'need', 'i', 'want', 'please', 'can', 'you', 'make', 'create', 'our', 'new', 'with', 'on', 'in', 'me', 'some']);
const SYN = { stories: 'user stories', story: 'user stories', process: 'process maps', map: 'process maps', risks: 'risk register', risk: 'risk register', tests: 'test cases', dashboard: 'dashboard', costs: 'cloud cost', pipeline: 'pipeline', incident: 'incident', roadmap: 'roadmap', architecture: 'architecture', wireframes: 'wireframes', budget: 'budget' };
function suggest(q) {
  const words = q.toLowerCase().split(/[^a-z0-9]+/).filter((w) => w && !STOP.has(w));
  if (!words.length) return [];
  const extra = words.map((w) => SYN[w]).filter(Boolean).join(' ').split(' ');
  return D.outputs.map((o) => {
    const name = o.name.toLowerCase(), agent = o.agent.replace(/-/g, ' '), sys = o.system.toLowerCase();
    let s = 0; for (const w of [...words, ...extra]) { if (!w) continue; if (name.includes(w)) s += 3; if (agent.includes(w)) s += 2; if (sys.includes(w)) s += 1; }
    if (D.agents.find((a) => a.id === o.agent)?.ppnPriority === 'High') s += 0.2;
    return { o, s };
  }).filter((x) => x.s > 0).sort((a, b) => b.s - a.s).slice(0, 5);
}
function renderAsk(q = $('#ask').value) {
  const res = suggest(q);
  $('#suggestions').innerHTML = res.length ? res.map(({ o }, i) => `<button class="sug" data-id="${esc(o.id)}"><b>${esc(o.name)}</b><span>${esc(o.agent)} · ${esc(D.system[S.client][o.id])}</span>${i === 0 ? '<em>best match</em>' : ''}</button>`).join('')
    : '<p class="hint">Try “user stories for order export”, “risk register”, “BPMN process map” or “cloud cost report”.</p>';
}

// ---------- Step 2/3: agent and tools
function renderAgentList() {
  const fams = [...new Set(D.agents.map((a) => a.roleFamily))].sort();
  $('#agentSel').innerHTML = '<option value="">Or pick an agent…</option>' + fams.map((f) => `<optgroup label="${esc(f)}">${D.agents.filter((a) => a.roleFamily === f).map((a) => `<option value="${a.id}" ${a.id === S.agent ? 'selected' : ''}>${a.id}</option>`).join('')}</optgroup>`).join('');
}
function pickAgent(id, why = 'picked') {
  S.agent = id; S.output = null; renderAgentList(); renderAgent(); renderWork();
  if (id) log(`Muster routed to agent ${id} (${why})`);
  step(id ? 3 : 1);
}
function renderAgent() {
  const a = D.agents.find((x) => x.id === S.agent);
  if (!a) { $('#agent').innerHTML = '<p class="hint">No agent yet. Ask Muster above, or pick one.</p>'; return; }
  const t = D.tools[S.client][a.id]; const writes = store.get('writes:' + S.client, C().writeAccess);
  const outs = D.outputs.filter((o) => o.agent === a.id);
  $('#agent').innerHTML = `<div class="agenthead"><div><h3>${esc(a.id)}</h3><p class="by">${esc(a.roleFamily)} · SFIA 9: ${a.sfiaSkills.map(esc).join(', ') || '—'}</p></div><span class="pill ${a.ppnPriority === 'High' ? 'bad' : a.ppnPriority === 'Medium' ? 'warn' : 'n'}">${esc(a.ppnPriority)}</span></div>
<p class="small">${esc(a.why)}</p>
<h4>Tools for ${esc(C().name)} <small>click a tool to grant or remove write access</small></h4>
<div class="tools">${t.tools.map((x) => { const w = writes.includes(x.name); return `<button class="tool ${x.builtIn ? 'built' : ''} ${w ? 'rw' : ''}" data-tool="${esc(x.name)}">${esc(x.name)} <small>${w ? 'read-write' : 'read-only'}</small></button>`; }).join('')}</div>
${t.unavailable.length ? `<p class="warn small">Not connected, no fallback: ${t.unavailable.map(esc).join(', ')}</p>` : ''}
${t.notes.length ? `<ul class="notes">${t.notes.map((n) => `<li>${esc(n)}</li>`).join('')}</ul>` : ''}
<h4>Outputs</h4><div class="outlist">${outs.map((o) => { const w = store.get('work:' + S.client + '|' + o.id, null); return `<button class="out ${o.id === S.output ? 'on' : ''}" data-out="${esc(o.id)}"><span>${esc(o.name)}</span><small>${esc(o.type)} · ${esc(D.system[S.client][o.id])}</small>${w ? `<span class="pill ${pillClass(w.status)}">${w.status}</span>` : ''}</button>`; }).join('')}</div>`;
}
const pillClass = (s) => ({ draft: 'n', 'in-review': 'warn', approved: 'ok', published: 'ok' }[s] || 'n');

// ---------- Step 4/5/6: the output workspace
function pickOutput(id, why = 'opened') {
  const o = D.outputs.find((x) => x.id === id); if (!o) return;
  if (S.agent !== o.agent) { S.agent = o.agent; renderAgentList(); }
  S.output = id; W(); renderAgent(); renderWork();
  log(`${o.agent} drafted “${o.name}” in ${D.system[S.client][id]} (${why})`);
  step(4);
}
function renderWork() {
  const o = D.outputs.find((x) => x.id === S.output);
  if (!o) { $('#work').innerHTML = '<div class="empty"><b>No output open</b><p>Choose an output from the agent panel. It opens as a draft you can edit.</p></div>'; return; }
  const w = W(); const sys = D.system[S.client][o.id]; const locked = w.status !== 'draft';
  $('#work').innerHTML = `<div class="win"><div class="bar"><i></i><i></i><i></i><span class="addr">${esc(slug(sys))}.example.app/atlas</span></div>
<div class="appbar"><b>${esc(sys)}</b><span>Project Atlas › ${esc(o.name)}</span><span class="pill ${pillClass(w.status)}">${w.status}</span></div>
<div class="wk"><div class="wkhead"><div><h3>${esc(o.name)}</h3><p class="by">v${w.versions.at(-1).v} · ${esc(o.agent)} · ${esc(o.type)} · size ${o.size}${locked ? ' · locked while in review' : ' · click any text to edit'}</p></div>
<div class="actions">${actionButtons(w.status)}</div></div>
<div id="editor" class="${locked ? 'locked' : ''}">${editor(w.content, locked)}</div><div id="preview"></div>
<div class="dlrow"><span>Download:</span>${files(o, w.content).map((f, i) => `<button class="dl" data-file="${i}">${esc(f.path.split('.').pop().toUpperCase())}</button>`).join('')}</div>
<details class="vers"><summary>Version history (${w.versions.length})</summary>${w.versions.slice().reverse().map((v) => `<div>v${v.v} · ${esc(v.by)} · ${v.at}${v.note ? ' · ' + esc(v.note) : ''}</div>`).join('')}</details></div></div>`;
  preview();
}
function actionButtons(st) {
  const b = (a, t, cls = '') => `<button class="act ${cls}" data-act="${a}">${t}</button>`;
  return { draft: b('save', 'Save version') + b('submit', 'Submit for review', 'primary'), 'in-review': b('reject', 'Send back') + b('approve', 'Approve', 'primary'), approved: b('reject', 'Reopen') + b('publish', 'Publish', 'primary'), published: b('reject', 'New draft') + '<span class="done">Published ✓</span>' }[st];
}
const ce = (locked) => (locked ? '' : 'contenteditable="true"');
function editor(c, locked) {
  switch (c.kind) {
    case 'doc': return docHtml(c, { editable: !locked }) + (locked ? '' : c.blocks.map((b, i) => b.t === 'table' ? `<button class="mini" data-add="row" data-b="${i}">+ row in table ${i + 1}</button>` : '').join(''));
    case 'bullets': return c.sections.map((s, i) => `<div class="sec" data-i="${i}"><h4 ${ce(locked)} data-f="heading">${esc(s.heading)}</h4><ul>${s.points.map((p) => `<li ${ce(locked)}>${esc(p)}</li>`).join('')}</ul>${locked ? '' : `<button class="mini" data-add="point" data-i="${i}">+ point</button>`}</div>`).join('') + (locked ? '' : '<button class="mini" data-add="section">+ section</button>');
    case 'table': return `<div class="scroll"><table><thead><tr>${c.columns.map((h) => `<th>${esc(h)}</th>`).join('')}</tr></thead><tbody>${c.rows.map((r) => `<tr>${c.columns.map((_, j) => `<td ${ce(locked)}>${esc(r[j] ?? '')}</td>`).join('')}</tr>`).join('')}</tbody></table></div>${locked ? '' : '<button class="mini" data-add="row">+ row</button>'}`;
    case 'flow': return `<ol class="steps">${c.steps.map((s) => `<li ${ce(locked)}>${esc(s)}</li>`).join('')}</ol>${locked ? '' : '<button class="mini" data-add="step">+ step</button>'}`;
    case 'kpis': return `<div class="tiles">${c.tiles.map((t) => `<div class="tile"><span ${ce(locked)} data-f="label">${esc(t.label)}</span><b ${ce(locked)} data-f="value">${esc(t.value)}</b></div>`).join('')}</div><p class="note" ${ce(locked)}>${esc(c.note || '')}</p>`;
    case 'wireframe': return `<ol class="steps">${c.components.map((s) => `<li ${ce(locked)}>${esc(s)}</li>`).join('')}</ol>${locked ? '' : '<button class="mini" data-add="component">+ component</button>'}`;
    case 'code': return `<textarea class="codeed" spellcheck="false" ${locked ? 'readonly' : ''}>${esc(c.code)}</textarea>`;
  }
  return '';
}
function readEditor() {
  const w = W(); const c = structuredClone(w.content); const ed = $('#editor');
  const txt = (el) => el.innerText.replace(/\n+$/, '').trim();
  switch (c.kind) {
    case 'doc':
      ed.querySelectorAll('[data-m]').forEach((tr) => { c.meta[tr.dataset.m].v = txt(tr.querySelector('td')); });
      ed.querySelectorAll('[data-b]').forEach((el) => { const b = c.blocks[el.dataset.b];
        if (['h', 'p', 'callout'].includes(b.t)) b.text = txt(el);
        if (b.t === 'ul' || b.t === 'ol') b.items = [...el.querySelectorAll('li')].map(txt).filter(Boolean);
        if (b.t === 'table') b.rows = [...el.querySelectorAll('tbody tr')].map((tr) => [...tr.children].map(txt));
        if (b.t === 'gherkin') { b.scenario = txt(el.querySelector('[data-f=scenario]')); ['given', 'when', 'then'].forEach((k) => { b[k] = [...el.querySelectorAll(`[data-k=${k}]`)].map(txt); }); } });
      break;
    case 'bullets': c.sections = [...ed.querySelectorAll('.sec')].map((s) => ({ heading: txt(s.querySelector('h4')), points: [...s.querySelectorAll('li')].map(txt).filter(Boolean) })); break;
    case 'table': c.rows = [...ed.querySelectorAll('tbody tr')].map((tr) => [...tr.children].map(txt)); break;
    case 'flow': c.steps = [...ed.querySelectorAll('li')].map(txt).filter(Boolean); break;
    case 'kpis': c.tiles = [...ed.querySelectorAll('.tile')].map((t) => ({ label: txt(t.querySelector('[data-f=label]')), value: txt(t.querySelector('[data-f=value]')) })); c.note = txt(ed.querySelector('.note')); break;
    case 'wireframe': c.components = [...ed.querySelectorAll('li')].map(txt).filter(Boolean); break;
    case 'code': c.code = ed.querySelector('textarea').value; break;
  }
  w.content = c; save(); preview();
}
function preview() {
  const c = W().content; const o = D.outputs.find((x) => x.id === S.output); const p = $('#preview');
  p.innerHTML = c.kind === 'flow' && c.steps.length > 1 ? `<div class="svg">${toSvg(c.steps)}</div>` : c.kind === 'kpis' ? `<div class="svg">${dashboardSvg(o, c)}</div>` : c.kind === 'wireframe' ? `<div class="svg narrow">${wireframeSvg(o, c)}</div>` : '';
}
function files(o, c) {
  const base = slug(o.name); const sys = D.system[S.client][o.id];
  const f = [{ path: base + '.md', content: toMarkdown(o, c, sys, C()), type: 'text/markdown' }];
  if (c.kind === 'table') f.push({ path: base + '.csv', content: toCsv(c), type: 'text/csv' });
  if (c.kind === 'flow') f.push({ path: base + '.svg', content: toSvg(c.steps, o.name), type: 'image/svg+xml' }, { path: base + '.drawio', content: toDrawio(c.steps, o.name), type: 'application/xml' }, { path: base + '.mmd', content: toMermaid(c.steps), type: 'text/plain' });
  if (c.kind === 'kpis') f.push({ path: base + '.svg', content: dashboardSvg(o, c), type: 'image/svg+xml' });
  if (c.kind === 'wireframe') f.push({ path: base + '.svg', content: wireframeSvg(o, c), type: 'image/svg+xml' });
  if (c.kind === 'code') f.push({ path: `${base}.${extFor(c.language)}`, content: c.code, type: 'text/plain' });
  if (c.kind === 'doc') { const t = c.blocks.find((b) => b.t === 'table'); if (t) f.push({ path: base + '.csv', content: toCsv(t), type: 'text/csv' });
    const fl = c.blocks.find((b) => b.t === 'flow'); if (fl) f.push({ path: base + '.svg', content: toSvg(fl.steps, o.name), type: 'image/svg+xml' }, { path: base + '.drawio', content: toDrawio(fl.steps, o.name), type: 'application/xml' });
    const cd = c.blocks.find((b) => b.t === 'code'); if (cd) f.push({ path: `${base}.${extFor(cd.language)}`, content: cd.code, type: 'text/plain' }); }
  return f;
}
function act(a) {
  const w = W(); const o = D.outputs.find((x) => x.id === S.output); const who = { save: 'A. Lee (BA)', submit: 'agent', approve: 'J. Patel (reviewer)', publish: 'J. Patel (reviewer)', reject: 'J. Patel (reviewer)' }[a];
  const ver = (note) => { w.versions.push({ v: w.versions.at(-1).v + 1, at: now(), by: who, note, content: structuredClone(w.content) }); };
  if (a === 'save') { ver('edited'); log(`Saved v${w.versions.at(-1).v} of “${o.name}”`); }
  if (a === 'submit') { w.status = 'in-review'; log(`“${o.name}” submitted for review`); step(5); }
  if (a === 'approve') { w.status = 'approved'; log(`“${o.name}” approved by ${who}`); step(6); }
  if (a === 'publish') { w.status = 'published'; ver('published'); const t = (D.tools[S.client][o.agent].tools.find((x) => D.system[S.client][o.id].startsWith(x.name.split(' + ')[0])) || {}).name; const writes = store.get('writes:' + S.client, C().writeAccess);
    log(t && writes.includes(t) ? `Published to ${t} (write access granted) and to the Muster Hub site` : `Published to the Muster Hub site; ${D.system[S.client][o.id]} is read-only, so files are ready to download and attach`); step(6); }
  if (a === 'reject') { w.status = 'draft'; log(`“${o.name}” returned to draft`); step(4); }
  save(); renderWork(); renderAgent();
}

// ---------- tour, steps, log
const STEPS = ['Ask Muster', 'Agent chosen', 'Tools resolved', 'Output drafted', 'Review', 'Published'];
function step(n) { $('#steps').innerHTML = STEPS.map((s, i) => `<li class="${i + 1 < n ? 'done' : i + 1 === n ? 'now' : ''}">${i + 1}. ${s}</li>`).join(''); }
function renderLog() { $('#log').innerHTML = S.log.map((l) => `<div>${esc(l)}</div>`).join('') || '<div class="hint">Actions appear here, like the audit log Muster keeps for each client.</div>'; }
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
async function tour() {
  const cap = $('#caption'); const say = async (t, ms = 2600) => { cap.textContent = t; cap.hidden = false; await sleep(ms); };
  $('#tourBtn').disabled = true;
  const q = 'We need user stories for the order export feature';
  await say('1. A manager asks Muster for something in plain words.');
  $('#ask').value = ''; for (const ch of q) { $('#ask').value += ch; await sleep(22); } renderAsk(q); step(1); await sleep(900);
  const best = suggest(q)[0].o;
  await say(`2. Muster finds the best match: “${best.name}” from the ${best.agent} agent.`);
  pickAgent(best.agent, 'matched the request'); document.querySelector('#agent').scrollIntoView({ behavior: 'smooth', block: 'start' });
  await say(`3. The tool router gives the agent only ${C().name}'s tools, read-only by default. Built-in Muster tools (amber) stand in where the client has none.`, 3800);
  pickOutput(best.id, 'drafted from the template'); document.querySelector('#work').scrollIntoView({ behavior: 'smooth', block: 'start' });
  await say('4. The agent drafts the output in the client’s system. Anyone can edit it while it is a draft.', 3200);
  const cell = $('#editor td[contenteditable], #editor li[contenteditable], #editor p[contenteditable]'); if (cell) { cell.focus(); cell.textContent = cell.textContent + ' (edited by A. Lee)'; readEditor(); }
  act('save'); await say('Edits are saved as new versions.', 2000);
  act('submit'); await say('5. It goes to review. The draft is locked so the reviewer sees exactly what will ship.', 3000);
  act('approve'); await sleep(900); act('publish');
  await say('6. Approved and published. Files download in the right formats, and every step is in the audit log.', 3800);
  cap.hidden = true; $('#tourBtn').disabled = false;
}

// ---------- wiring
function init() {
  $('#clientSel').innerHTML = D.clients.map((c) => `<option value="${c.id}" ${c.id === S.client ? 'selected' : ''}>${esc(c.name)}</option>`).join('');
  $('#clientSel').onchange = (e) => { S.client = e.target.value; store.set('client', S.client); log(`Switched to client ${C().name}: tools re-resolved`); renderAsk(); renderAgent(); renderWork(); };
  $('#ask').oninput = () => renderAsk();
  $('#ask').onkeydown = (e) => { if (e.key === 'Enter') { const r = suggest($('#ask').value)[0]; if (r) { pickAgent(r.o.agent, 'matched the request'); pickOutput(r.o.id, 'best match'); } } };
  $('#agentSel').onchange = (e) => pickAgent(e.target.value, 'picked by hand');
  $('#tourBtn').onclick = tour;
  $('#resetBtn').onclick = () => { try { Object.keys(localStorage).filter((k) => k.startsWith('muster:work:') || k.startsWith('muster:writes:')).forEach((k) => localStorage.removeItem(k)); } catch {} S.work = {}; S.log = []; pickAgent(null); renderLog(); renderAsk(''); $('#ask').value = ''; };
  document.addEventListener('click', (e) => {
    const t = e.target.closest('button'); if (!t) return;
    if (t.dataset.id) { const o = D.outputs.find((x) => x.id === t.dataset.id); pickAgent(o.agent, 'matched the request'); pickOutput(o.id, 'chosen from suggestions'); }
    else if (t.dataset.out) pickOutput(t.dataset.out);
    else if (t.dataset.act) act(t.dataset.act);
    else if (t.dataset.tool) { const k = 'writes:' + S.client; const w = store.get(k, C().writeAccess); const n = t.dataset.tool; const next = w.includes(n) ? w.filter((x) => x !== n) : [...w, n]; store.set(k, next); log(`${n}: ${next.includes(n) ? 'write access granted' : 'set back to read-only'} for ${C().name}`); renderAgent(); }
    else if (t.dataset.file) { const o = D.outputs.find((x) => x.id === S.output); const f = files(o, W().content)[Number(t.dataset.file)]; const a = document.createElement('a'); a.href = URL.createObjectURL(new Blob([f.content], { type: f.type })); a.download = f.path; a.click(); log(`Downloaded ${f.path}`); }
    else if (t.dataset.add) { readEditor(); const c = W().content;
      if (t.dataset.add === 'row') (c.kind === 'doc' ? c.blocks[t.dataset.b] : c).rows.push((c.kind === 'doc' ? c.blocks[t.dataset.b] : c).columns.map(() => '')); if (t.dataset.add === 'point') c.sections[t.dataset.i].points.push('New point'); if (t.dataset.add === 'section') c.sections.push({ heading: 'New section', points: ['New point'] });
      if (t.dataset.add === 'step') c.steps.push('New step'); if (t.dataset.add === 'component') c.components.push('New component'); save(); renderWork(); }
  });
  document.addEventListener('input', (e) => { if (e.target.closest('#editor')) readEditor(); });
  renderAgentList(); renderAsk(''); renderAgent(); renderWork(); renderLog(); step(1);
}
init();
