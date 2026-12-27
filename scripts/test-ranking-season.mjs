#!/usr/bin/env node
// BBC ranking by season through /api/ranking. The site computes a season it has
// not served for a while on request (about 20 s): the relay gave up after 8 s,
// so only the current season ever showed. A stand-in site is put in place of
// fetch() in the proxy; its first answer for a season takes 9.5 s.
// Run: node scripts/test-ranking-season.mjs
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { spawn } from 'node:child_process';
import { freePort, waitForServer } from './lib/free-port.mjs';

let n = 0, fail = 0;
const ok = (c, m) => { n++; if (!c) { fail++; console.error('  ✗', m); } else console.log('  ✓', m); };

const tmp = fs.mkdtempSync(path.join(os.tmpdir(), 'rkseason-'));
const calls = path.join(tmp, 'calls.log');
fs.writeFileSync(calls, '');
const stub = path.join(tmp, 'site.cjs');
fs.writeFileSync(stub, `
const fs = require('fs'); const done = new Set();
const esc = (s) => s.replace(/&/g, '&amp;').replace(/"/g, '&quot;');
globalThis.fetch = function (url, init) {
  const u = new URL(String(url));
  if (u.hostname !== 'bbc.pokerth.net' || u.pathname !== '/results/ranking') return Promise.reject(new Error('offline'));
  const s = u.searchParams.get('season'), sn = s == null ? 22 : +s;
  fs.appendFileSync(${JSON.stringify(calls)}, sn + '\\n');
  const rows = [{ nickname: 'player' + sn, score: '50.00', points: 10, games: 2 }];
  const html = sn === 7 ? '<html>maintenance</html>'
    : '<ranking-component :results="' + esc(JSON.stringify(rows)) + '" :season="' + sn + '" :allseasons="[' + Array.from({ length: 22 }, (_, i) => i + 1) + ']">';
  const wait = (sn === 22 || sn === 7 || done.has(sn)) ? 0 : 9500;
  return new Promise((res, rej) => {
    const t = setTimeout(() => { done.add(sn); res(new Response(html, { status: 200 })); }, wait);
    if (init && init.signal) init.signal.addEventListener('abort', () => { clearTimeout(t); rej(new Error('aborted')); });
  });
};
`);
const env = { ...process.env };
for (const k of ['ADMIN_CONFIG_FILE', 'STATS_FILE', 'STATS_META_FILE', 'AUDIT_FILE', 'VISITS_FILE', 'BROADCASTS_FILE', 'POLLS_FILE', 'SCOPED_TOKENS_FILE', 'DEPLOY_HISTORY_FILE', 'DB_CONFIG_FILE']) env[k] = path.join(tmp, k + '.json');
const port = await freePort();
env.PORT = String(port);
const base = 'http://127.0.0.1:' + port;
const px = spawn(process.execPath, ['--require', stub, 'proxy.js'], { cwd: path.resolve(import.meta.dirname, '..'), env, stdio: 'ignore' });
const count = (s) => fs.readFileSync(calls, 'utf8').split('\n').filter((l) => l === String(s)).length;
const get = async (q) => { const r = await fetch(base + '/api/ranking?src=bbc' + q); return { status: r.status, note: r.headers.get('x-ranking-cache'), d: await r.json() }; };

try {
  await waitForServer(base, px, 20000);
  let r = await get('');
  ok(r.d.ok && r.d.season === 22 && r.d.seasons.length === 22, 'the current season with the list of seasons');

  const [a, b] = await Promise.all([get('&season=5'), get('&season=5&page=3&q=zz')]);
  ok(a.status === 200 && a.d.season === 5 && a.d.rows[0].player === 'player5', 'a season the site needs 9.5 s for arrives');
  ok(b.status === 200 && count(5) === 1, 'the same season asked twice (with other parameters) is one read of the site');
  r = await get('&season=5');
  ok(r.note === 'hit' && count(5) === 1, 'then it comes from the cache');

  r = await get('&season=7');
  ok(r.status === 502 && r.d.ok === false, 'a page without a ranking is a failure, not a result to keep');
  r = await get('&season=0');
  ok(r.status === 200 && r.d.rows[0].player === 'player0', 'All-Time arrives too');
} catch (e) { ok(false, String(e && e.stack || e)); }
px.kill('SIGKILL');
try { fs.rmSync(tmp, { recursive: true, force: true, maxRetries: 5 }); } catch (e) {}
console.log(fail ? `\n${fail}/${n} FAILED` : `\n${n}/${n} OK`);
process.exit(fail ? 1 : 0);
