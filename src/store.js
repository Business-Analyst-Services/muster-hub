// Output store: versioned JSON records on disk, one folder per client/agent/output.
// store/<client>/<agent>/<output-slug>/v<N>.json  (+ latest.json)
// Swap for Postgres/Neon later by implementing the same four functions.
import { mkdirSync, readdirSync, readFileSync, writeFileSync, existsSync } from 'node:fs';
import { join } from 'node:path';
import { createHash } from 'node:crypto';

export function createStore(root) {
  const dir = (client, outputId) => join(root, client, ...outputId.split('/'));

  function versions(client, outputId) {
    const d = dir(client, outputId);
    if (!existsSync(d)) return [];
    return readdirSync(d).filter((f) => /^v\d+\.json$/.test(f)).map((f) => Number(f.slice(1, -5))).sort((a, b) => a - b);
  }

  function save(client, outputId, record) {
    const d = dir(client, outputId);
    mkdirSync(d, { recursive: true });
    const body = JSON.stringify(record.content);
    const hash = createHash('sha256').update(body).digest('hex').slice(0, 16);
    const prev = latest(client, outputId);
    if (prev && prev.hash === hash) return { ...prev, unchanged: true };
    const version = (versions(client, outputId).at(-1) || 0) + 1;
    const full = { client, outputId, version, hash, savedAt: new Date().toISOString(), status: record.status || 'draft', ...record };
    writeFileSync(join(d, `v${version}.json`), JSON.stringify(full, null, 1));
    writeFileSync(join(d, 'latest.json'), JSON.stringify(full, null, 1));
    return full;
  }

  function latest(client, outputId) {
    const p = join(dir(client, outputId), 'latest.json');
    return existsSync(p) ? JSON.parse(readFileSync(p, 'utf8')) : null;
  }

  function get(client, outputId, version) {
    const p = join(dir(client, outputId), `v${version}.json`);
    return existsSync(p) ? JSON.parse(readFileSync(p, 'utf8')) : null;
  }

  function setStatus(client, outputId, status, by) {
    const cur = latest(client, outputId);
    if (!cur) throw new Error(`Nothing saved for ${outputId}`);
    const allowed = { draft: ['in-review'], 'in-review': ['approved', 'draft'], approved: ['published', 'draft'], published: ['draft'] };
    if (!allowed[cur.status]?.includes(status)) throw new Error(`Cannot move ${outputId} from ${cur.status} to ${status}`);
    const next = { ...cur, status, statusBy: by, statusAt: new Date().toISOString() };
    writeFileSync(join(dir(client, outputId), `v${cur.version}.json`), JSON.stringify(next, null, 1));
    writeFileSync(join(dir(client, outputId), 'latest.json'), JSON.stringify(next, null, 1));
    return next;
  }

  return { save, latest, get, versions, setStatus };
}
