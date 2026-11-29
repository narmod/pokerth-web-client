#!/usr/bin/env node
// pokerth.net is the web front (Cloudflare), never a game server. A page that
// missed /app-config falls back on pokerth.net:7234; the proxy must dial the
// Internet / PokerTH.net server it serves instead (proxy log 29/11: « Mute
// bridge », « init timeout »). Any other host is dialled as asked.
// Run: node scripts/test-proxy-facade.mjs
import net from 'net';
import fs from 'fs';
import os from 'os';
import { spawn } from 'child_process';
import path from 'path';
import { fileURLToPath } from 'url';
import WebSocket from 'ws';
import { freePort } from './lib/free-port.mjs';

const root = path.dirname(path.dirname(fileURLToPath(import.meta.url)));
let fails = 0;
function ok(cond, label) {
  console.log((cond ? '  ✓ ' : '  ✗ ') + label);
  if (!cond) fails++;
}
function frame(payload) {
  const b = Buffer.alloc(4 + payload.length);
  b.writeUInt32BE(payload.length, 0);
  payload.copy(b, 4);
  return b;
}

// The game server the Internet / PokerTH.net entry points to.
let dials = 0;
const fake = net.createServer((sock) => { dials++; sock.write(frame(Buffer.from('ANNOUNCE-HELLO'))); sock.on('error', () => {}); });
await new Promise((res) => fake.listen(0, '127.0.0.1', res));
const LIVE_PORT = fake.address().port;

const tmp = fs.mkdtempSync(path.join(os.tmpdir(), 'pth-facade-'));
const cfg = path.join(tmp, 'admin-config.json');
fs.writeFileSync(cfg, JSON.stringify({
  pokerthnetSource: 'manual',
  servers: [{ id: 'srv1', name: 'test', host: '127.0.0.1', port: LIVE_PORT, tls: false }],
  activeServerId: 'srv1',
}));

const PROXY_PORT = await freePort();
const proxy = spawn(process.execPath, [path.join(root, 'proxy.js')], {
  cwd: root,
  env: Object.assign({}, process.env, {
    PORT: String(PROXY_PORT),
    ALLOWED_HOSTS: '127.0.0.1',
    ALLOWED_PORTS: '7234,' + LIVE_PORT,
    ADMIN_ENABLED: '0',
    ADMIN_CONFIG_FILE: cfg,
  }),
  stdio: ['ignore', 'pipe', 'pipe'],
});
let plog = '';
proxy.stdout.on('data', (d) => { plog += d; });
proxy.stderr.on('data', (d) => { plog += d; });
await new Promise((res) => {
  const t0 = Date.now();
  (function poll() {
    if (/listening|ready|démarré/i.test(plog) || Date.now() - t0 > 4000) return res();
    setTimeout(poll, 100);
  })();
});
await new Promise((r) => setTimeout(r, 400));

function attempt(qs, ms) {
  return new Promise((resolve) => {
    const ws = new WebSocket('ws://127.0.0.1:' + PROXY_PORT + '/?' + qs + '&v=test&fresh=1');
    ws.binaryType = 'arraybuffer';
    const got = [];
    let done = false;
    const finish = (code) => { if (!done) { done = true; resolve({ ws, got, code }); } };
    // The proxy speaks first (« MLIVE:1 »): wait for the server's own frame.
    ws.on('message', (d) => { const b = Buffer.from(d); got.push(b); if (b.includes('ANNOUNCE-HELLO')) finish(null); });
    ws.on('close', (code) => finish(code));
    ws.on('error', () => {});
    setTimeout(() => finish(null), ms);
  });
}
const hello = (r) => r.got.some((b) => b.includes('ANNOUNCE-HELLO'));

try {
  const a = await attempt('host=pokerth.net&port=7234&tls=1&sid=facade-sid-000001', 15000);
  ok(hello(a), 'pokerth.net:7234 (TLS asked) reaches the configured game server');
  await new Promise((r) => setTimeout(r, 300));
  ok(/TCP → 127\.0\.0\.1:/.test(plog) && !/→ pokerth\.net/i.test(plog), 'the bridge dials the server\'s own host, port and TLS flag');
  try { a.ws.close(4001, 'bye'); } catch (e) {}

  const b = await attempt('host=WWW.PokerTH.net&port=7234&tls=0&sid=facade-sid-000002', 15000);
  ok(hello(b), 'www.pokerth.net (any case) is redirected too');
  try { b.ws.close(4001, 'bye'); } catch (e) {}

  const n = dials;
  const c = await attempt('host=127.0.0.1&port=' + LIVE_PORT + '&tls=0&sid=facade-sid-000003&mode=lan', 15000);
  ok(hello(c) && dials === n + 1, 'any other host is dialled as asked');
  try { c.ws.close(4001, 'bye'); } catch (e) {}
} finally {
  try { proxy.kill('SIGTERM'); } catch (e) {}
  try { fake.close(); } catch (e) {}
  try { fs.rmSync(tmp, { recursive: true, force: true }); } catch (e) {}
}
await new Promise((r) => setTimeout(r, 200));
if (fails) console.log(plog.split('\n').slice(-30).join('\n'));
console.log(fails ? '\nFAIL ' + fails : '\nALL OK');
process.exit(fails ? 1 : 0);
