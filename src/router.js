// Tool router: decides which tools an agent may use for a client.
// Rules:
//  1. Start from the agent's recommended tools.
//  2. Where a tool belongs to a set of alternatives (tracker, wiki, diagram, BI ...),
//     replace it with the one the client chose, so the agent never gets Jira AND Linear.
//  3. A tool the client has not connected is replaced by Muster's built-in fallback where one exists,
//     otherwise reported as unavailable.
//  4. Every tool is read-only unless the client lists it in writeAccess.
//  5. Every decision is written to an audit log.
import { appendFileSync, mkdirSync } from 'node:fs';
import { dirname } from 'node:path';

export const BUILT_IN = {
  diagram: 'Muster Diagrams',
  grc: 'Muster Risk Register',
  catalog: 'Muster Catalogue Lite',
  wiki: 'Muster Docs',
  bi: 'Muster Docs',
};

export const isConnected = (client, name) => client.connected.some((c) => c === name || c.split(' + ').includes(name));

export function groupOf(registry, toolName) {
  for (const [g, members] of Object.entries(registry.groups)) if (members.includes(toolName)) return g;
  for (const [g, members] of Object.entries(registry.groups)) if (members.some((m) => m.split(' + ').includes(toolName))) return g;
  return null;
}

export function resolveTools(registry, client, agentId) {
  const agent = registry.agent(agentId);
  if (!agent) throw new Error(`Unknown agent ${agentId}`);
  if (client.agents !== 'all' && !client.agents.includes(agentId)) {
    return { agent: agentId, client: client.id, enabled: false, tools: [], unavailable: [], notes: ['Agent not licensed for this client'] };
  }
  const seen = new Set();
  const tools = [];
  const unavailable = [];
  const notes = [];
  for (const rec of agent.recommendedTools) {
    const g = groupOf(registry, rec);
    let name = rec;
    if (g && client.choices[g] && client.choices[g] !== rec) {
      notes.push(`${rec} replaced by client choice ${client.choices[g]} (${g})`);
      name = client.choices[g];
    }
    const builtIn = Object.values(BUILT_IN).includes(name);
    if (!builtIn && !isConnected(client, name)) {
      const fb = g && BUILT_IN[g];
      if (fb) { notes.push(`${name} not connected; using ${fb}`); name = fb; }
      else { unavailable.push(name); continue; }
    }
    const parts = name.split(' + ');
    if (seen.has(name) || parts.every((x) => seen.has(x))) continue;
    seen.add(name); parts.forEach((x) => seen.add(x));
    tools.push({ name, group: g, access: client.writeAccess.includes(name) ? 'read-write' : 'read-only', builtIn: Object.values(BUILT_IN).includes(name) });
  }
  return { agent: agentId, client: client.id, enabled: true, tools, unavailable, notes };
}

export function audit(logPath, event) {
  mkdirSync(dirname(logPath), { recursive: true });
  appendFileSync(logPath, JSON.stringify({ at: new Date().toISOString(), ...event }) + '\n');
}

// Which system generates an output for this client, after alternatives and fallbacks.
export function systemFor(registry, client, output) {
  const primary = output.system.split(/ \/ | \+ /)[0].trim();
  const g = groupOf(registry, primary);
  const choice = g && client.choices[g];
  let sys = choice && !choice.split(' + ').includes(primary) ? choice : primary;
  if (!Object.values(BUILT_IN).includes(sys) && !isConnected(client, sys)) sys = /^None/.test(output.fallback) ? `${sys} (not connected)` : output.fallback.split(' (')[0];
  return sys;
}
