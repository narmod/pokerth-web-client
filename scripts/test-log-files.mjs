#!/usr/bin/env node
// Tests for server/log-files.js and the admin download routes (2.1.12-web.3).
// Run: node scripts/test-log-files.mjs
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import net from 'node:net';
import { spawn } from 'node:child_process';
import { createRequire } from 'node:module';
const require = createRequire(import.meta.url);
const root = path.resolve(path.dirname(new URL(import.meta.url).pathname), '..');
const { createLogFiles } = require(path.join(root, 'server/log-files.js'));

let n = 0, fail = 0;
function ok(c, m) { n++; if (c) console.log('  ✓ ' + m); else { fail++; console.log('  ✗ ' + m); } }
const tmp = () => fs.mkdtempSync(path.join(os.tmpdir(), 'pth-logs-'));
const DAY = 86400000, T0 = Date.parse('2026-12-01T12:00:00Z');

// ── Module ──
{
  const dir = path.join(tmp(), 'logs');   // created on first write
  let t = T0;
  const L = createLogFiles({ dir, keepDays: 3, flushMs: 0, now: () => t });
  L.write('2026-12-01T12:00:00.000Z [log] hello');
  L.write('two\nlines');
  ok(fs.readFileSync(path.join(dir, 'proxy-2026-12-01.log'), 'utf8') === '2026-12-01T12:00:00.000Z [log] hello\ntwo lines\n',
     'one file per UTC day, one line per entry (newlines folded)');
  t = T0 + DAY; L.write('day two');
  ok(fs.existsSync(path.join(dir, 'proxy-2026-12-02.log')), 'a new day starts a new file');
  ok(L.list().map((e) => e.day).join() === '2026-12-02,2026-12-01', 'list: newest first');
  t = T0 + 3 * DAY; L.write('day four');
  ok(!fs.existsSync(path.join(dir, 'proxy-2026-12-01.log')) && fs.existsSync(path.join(dir, 'proxy-2026-12-02.log')),
     'days older than keepDays are deleted');
  const all = L.filesFor('all');
  ok(all && all.length === 2 && all[0].endsWith('2026-12-02.log'), 'all: every kept day, oldest first');
  ok(L.filesFor('2026-12-04').length === 1, 'one day');
  ok(L.filesFor('2026-11-01') === null && L.filesFor('../admin-config') === null && L.filesFor('') === null,
     'unknown day, path or empty: nothing');
  fs.writeFileSync(path.join(dir, 'other.txt'), 'x');
  ok(L.list().length === 2, 'other files in the folder are ignored');
}
{
  const dir = tmp();
  const L = createLogFiles({ dir, maxBytes: 1024, flushMs: 0, now: () => T0 });
  for (let i = 0; i < 100; i++) L.write('line ' + i + ' ' + 'x'.repeat(40));
  const txt = fs.readFileSync(path.join(dir, 'proxy-2026-12-01.log'), 'utf8');
  ok(Buffer.byteLength(txt) < 1024 + 200 && /daily size limit reached/.test(txt), 'daily cap: stops with one marker line');
  ok((txt.match(/size limit/g) || []).length === 1, 'the marker is written once');
}
{
  const dir = tmp();
  const L = createLogFiles({ dir, flushMs: 50, now: () => T0 });
  L.write('a'); L.write('b');
  ok(!fs.existsSync(path.join(dir, 'proxy-2026-12-01.log')), 'buffered: nothing written at once');
  L.flush();
  ok(fs.readFileSync(path.join(dir, 'proxy-2026-12-01.log'), 'utf8') === 'a\nb\n', 'flush() writes the buffer (shutdown)');
}
{
  const f = path.join(tmp(), 'file');
  fs.writeFileSync(f, 'not a dir');
  const errs = [];
  const L = createLogFiles({ dir: path.join(f, 'logs'), flushMs: 0, onError: (m) => errs.push(m) });
  L.write('x'); L.write('y');
  ok(errs.length === 1 && L.list().length === 0, 'folder not writable: said once, no crash');
}

// ── Proxy routes ──
function freePort() { return new Promise((r) => { const s = net.createServer(); s.listen(0, () => { const p = s.address().port; s.close(() => r(p)); }); }); }
const PORT = await freePort(), TOK = 'test-token-' + Date.now(), LOGDIR = tmp();
const proxy = spawn(process.execPath, [path.join(root, 'proxy.js')], {
  cwd: root, stdio: ['ignore', 'pipe', 'pipe'],
  env: Object.assign({}, process.env, { PORT: String(PORT), STATS_ADMIN_TOKEN: TOK, LOG_DIR: LOGDIR, PLAIN_LOGS: '1',
    ADMIN_CONFIG_FILE: path.join(tmp(), 'admin-config.json') }),
});
const base = 'http://127.0.0.1:' + PORT;
let up = false;
for (let i = 0; i < 80 && !up; i++) { await new Promise((r) => setTimeout(r, 150)); try { await fetch(base + '/__ver'); up = true; } catch (e) {} }
try {
  ok(up, 'proxy started');
  const auth = { headers: { Authorization: 'Bearer ' + TOK } };
  let r = await fetch(base + '/admin/logs/files');
  ok(r.status === 403, 'files: refused without the admin key');
  r = await fetch(base + '/admin/logs/files', auth);
  const d = await r.json();
  const today = new Date().toISOString().slice(0, 10);
  ok(d.ok && d.keepDays === 7 && d.maxMb === 50 && d.days.length >= 1 && d.days[0].day === today && d.days[0].size > 0,
     'files: today listed, with the retention settings');
  r = await fetch(base + '/admin/logs/download?day=' + today, auth);
  const txt = await r.text();
  ok(r.status === 200 && /attachment; filename="pokerth-web-proxy-\d{4}-\d{2}-\d{2}\.log"/.test(r.headers.get('content-disposition') || ''),
     'download: a file attachment');
  ok(/PokerTH WebSocket Proxy/.test(txt), 'download: holds the startup lines');
  r = await fetch(base + '/admin/logs/download?day=all', auth);
  ok(r.status === 200 && /pokerth-web-proxy-all\.log/.test(r.headers.get('content-disposition') || ''), 'download: all days');
  r = await fetch(base + '/admin/logs/download?day=..%2Fadmin-config', auth);
  ok(r.status === 404, 'download: anything but a day is refused');
  r = await fetch(base + '/admin/logs/download?day=' + today);
  ok(r.status === 403, 'download: refused without the admin key');
} finally {
  proxy.kill('SIGTERM');
}
console.log('\n' + (n - fail) + '/' + n + ' passed');
process.exit(fail ? 1 : 0);
