#!/usr/bin/env node
// Admin « Check » of a game server uses the key pins of the form, saved or not
// (narmod 28/12/2026: a self-signed server failed although its pin was typed in).
// Run: node scripts/test-admin-check-pin.mjs
import { spawn, execFileSync } from 'child_process';
import crypto from 'crypto'; import fs from 'fs'; import os from 'os'; import path from 'path'; import tls from 'tls';
import { fileURLToPath } from 'url';
import { JSDOM } from 'jsdom';
import { freePort, waitForServer } from './lib/free-port.mjs';
const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const dom = new JSDOM('<!doctype html><html><body></body></html>', { url: 'http://localhost/' });
for (const k of ['window', 'document', 'localStorage', 'navigator', 'CustomEvent', 'Event']) { try { globalThis[k] = k === 'window' ? dom.window : dom.window[k]; } catch (e) {} }
const { FakeServer } = await import(path.join(root, 'public/modules/offline/server.mjs'));
const tmp = fs.mkdtempSync(path.join(os.tmpdir(), 'pin-'));
const K = path.join(tmp, 'k.pem'), C = path.join(tmp, 'c.pem');
execFileSync('openssl', ['req', '-x509', '-newkey', 'rsa:2048', '-nodes', '-keyout', K, '-out', C, '-days', '2', '-subj', '/CN=pokerth.net'], { stdio: 'ignore' });
const cert = fs.readFileSync(C);
const PIN = crypto.createHash('sha256').update(new crypto.X509Certificate(cert).publicKey.export({ type: 'spki', format: 'der' })).digest('base64');
const WRONG = 'A'.repeat(43) + '=';
const game = tls.createServer({ key: fs.readFileSync(K), cert }, (s) => {
  s.on('error', () => {});
  const srv = new FakeServer({ me: { name: 'X' }, botPool: [['B1', 'x', 'rock']], rng: Math.random, pace: (fn, ms) => setTimeout(fn, ms || 0) });
  srv.deliver = (fr) => { try { s.write(Buffer.from(fr)); } catch (e) {} };
  s.on('close', () => { srv.stopped = true; });
  srv.begin();
});
game.on('tlsClientError', () => {});
await new Promise((r) => game.listen(0, '127.0.0.1', r));
const port = game.address().port, PORT = await freePort();
const env = { PORT: String(PORT), ALLOWED_HOSTS: '127.0.0.1', ALLOWED_PORTS: String(port), STATS_ADMIN_TOKEN: 'x', ADMIN_CONFIG_FILE: path.join(tmp, 'cfg.json') };
for (const k of ['STATS_FILE', 'STATS_META_FILE', 'AUDIT_FILE', 'VISITS_FILE', 'BROADCASTS_FILE', 'POLLS_FILE', 'SCOPED_TOKENS_FILE', 'DEPLOY_HISTORY_FILE', 'DB_CONFIG_FILE']) env[k] = path.join(tmp, k.toLowerCase() + '.json');
const px = spawn(process.execPath, [path.join(root, 'proxy.js')], { cwd: root, env: Object.assign({}, process.env, env), stdio: 'ignore' });
const base = 'http://127.0.0.1:' + PORT;
const post = (p, b) => fetch(base + p, { method: 'POST', headers: { 'Content-Type': 'application/json', Authorization: 'Bearer x' }, body: JSON.stringify(b) }).then((r) => r.json());
let n = 0, fail = 0;
const ok = (c, m, x) => { n++; if (!c) fail++; console.log((c ? '  ✓ ' : '  ✗ ') + m + (c ? '' : ' ' + JSON.stringify(x))); };
const row = { host: '127.0.0.1', port, tls: true, sni: '', noverify: false };
const check = (o) => post('/admin/servers/lobby', Object.assign({}, row, o));
try {
  await waitForServer(base, px);
  let r = await check({ pins: [] });
  ok(!r.reachable && /SELF_SIGNED/.test(r.error), 'self-signed, no pin: refused', r);
  r = await check({ pins: [PIN] });
  ok(r.reachable && r.pinned === true, 'unsaved pin of the form: accepted on the key', r);
  r = await check({ pins: [WRONG] });
  ok(!r.reachable && r.error === 'tls pin mismatch', 'wrong pin: refused', r);
  r = await check({ pins: [WRONG], noverify: true });
  ok(!r.reachable && r.error === 'tls pin mismatch', 'wrong pin with "Skip cert check": still refused', r);
  await post('/admin/servers', { servers: [Object.assign({ id: 's', name: 'S', pins: [PIN] }, row)] });
  r = await check({ pins: [WRONG] });
  ok(!r.reachable && r.error === 'tls pin mismatch', 'the pin on screen replaces the saved one', r);
  r = await check({ pins: [] });
  ok(!r.reachable && /SELF_SIGNED/.test(r.error), 'pin emptied on screen: tested without it', r);
  r = await check({});
  ok(r.reachable && r.pinned === true, 'no pins in the request: the saved ones', r);
} finally { px.kill(); game.close(); }
console.log(fail ? `${fail}/${n} FAILED` : `${n}/${n} OK`);
process.exit(fail ? 1 : 0);
