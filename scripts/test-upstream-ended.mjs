#!/usr/bin/env node
// Clean close by the game server after login (2.1.12-web.12,
// claude/ANALYSE_LOGS_2026-12-06.md). When the same account logs in on
// another device while this one sits at a table, the official server removes
// the session but no ErrorMessage reaches the proxy: a bare close, which the
// client took for a network drop — both devices then took the account back
// from each other every few seconds. The proxy now closes the browser socket
// with 4003 « upstream-closed » in that case only, and the client allows one
// automatic reconnection, stopping at a second 4003 within a minute.
//   Proxy (real proxy.js + fake PokerTH server):
//   1. logged in, then the server closes cleanly        → browser gets 4003
//   2. the server closes cleanly BEFORE any InitAck     → no 4003
//   3. logged in, then the server resets the connection → no 4003
//   Client (the 4003 block of _closeIsTerminal in pokerth.js, run on stubs):
//   4. first 4003 → reconnection allowed; second within 60 s → stop with
//      connErrElsewhere; a 4003 more than 60 s later counts as a first one.
// Run: node scripts/test-upstream-ended.mjs   (about 15 s)
import net from 'net';
import fs from 'fs';
import { spawn } from 'child_process';
import path from 'path';
import { fileURLToPath } from 'url';
import WebSocket from 'ws';
import { freePort } from './lib/free-port.mjs';

const root = path.dirname(path.dirname(fileURLToPath(import.meta.url)));
let fails = 0;
function ok(cond, label) { console.log((cond ? '  ✓ ' : '  ✗ ') + label); if (!cond) fails++; }
const wait = (ms) => new Promise((r) => setTimeout(r, ms));

// ── Minimal protobuf ──────────────────────────────────────────────────
function varint(n) { const o = []; n >>>= 0; while (n > 0x7f) { o.push((n & 0x7f) | 0x80); n >>>= 7; } o.push(n); return Buffer.from(o); }
function fVar(fn, v) { return Buffer.concat([varint(fn << 3), varint(v)]); }
function fLen(fn, b) { b = Buffer.isBuffer(b) ? b : Buffer.from(String(b), 'utf8'); return Buffer.concat([varint((fn << 3) | 2), varint(b.length), b]); }
function frame(p) { const h = Buffer.alloc(4); h.writeUInt32BE(p.length, 0); return Buffer.concat([h, p]); }
function readVarint(b, pos) { let r = 0, s = 0, x; do { x = b[pos++]; r |= (x & 0x7f) << s; s += 7; } while (x & 0x80); return { v: r >>> 0, pos }; }
function decode(b) {
  const f = {}; let pos = 0;
  while (pos < b.length) {
    const t = readVarint(b, pos); pos = t.pos; const fn = t.v >>> 3, wt = t.v & 7;
    (f[fn] = f[fn] || []);
    if (wt === 0) { const v = readVarint(b, pos); pos = v.pos; f[fn].push(v.v); }
    else if (wt === 2) { const l = readVarint(b, pos); pos = l.pos; f[fn].push(b.slice(pos, pos + l.v)); pos += l.v; }
    else break;
  }
  return f;
}
const ANNOUNCE = frame(Buffer.concat([fVar(1, 1), fLen(2, Buffer.from('ANNOUNCE'))]));
function initFrame(nick, guid) {
  const parts = [fVar(5, 0), fLen(6, nick)];
  if (guid) parts.unshift(fLen(3, guid));
  return frame(Buffer.concat([fVar(1, 2), fLen(3, Buffer.concat(parts))]));
}

// ── Fake PokerTH server ───────────────────────────────────────────────
// Nick decides the scenario: « Ended » acked then closed cleanly, « NoAck »
// closed cleanly without an ack, « Reset » acked then reset (RST).
const socks = [];
let pidSeq = 100;
const fake = net.createServer((sock) => {
  socks.push(sock);
  sock.write(ANNOUNCE);
  let rx = Buffer.alloc(0);
  sock.on('data', (d) => {
    rx = Buffer.concat([rx, d]);
    while (rx.length >= 4 && rx.length >= 4 + rx.readUInt32BE(0)) {
      const n = rx.readUInt32BE(0), p = rx.slice(4, 4 + n); rx = rx.slice(4 + n);
      const o = decode(p);
      if (o[1] && o[1][0] === 2 && o[3]) {
        const im = decode(o[3][0]);
        const nick = im[6] ? im[6][0].toString() : '';
        if (nick === 'NoAck') { sock.end(); return; }
        sock.write(frame(Buffer.concat([fVar(1, 6), fLen(7, Buffer.concat([fLen(1, Buffer.alloc(16, 7)), fVar(2, ++pidSeq)]))])));
        if (nick === 'Ended') setTimeout(() => sock.end(), 300);
        if (nick === 'Reset') setTimeout(() => sock.resetAndDestroy(), 300);
      }
    }
  });
  sock.on('error', () => {});
});
await new Promise((res) => fake.listen(0, '127.0.0.1', res));
const FAKE_PORT = fake.address().port;

const PROXY_PORT = await freePort();
const proxy = spawn(process.execPath, [path.join(root, 'proxy.js')], {
  cwd: root,
  env: Object.assign({}, process.env, { PORT: String(PROXY_PORT), ALLOWED_HOSTS: '127.0.0.1', ALLOWED_PORTS: String(FAKE_PORT), ADMIN_ENABLED: '0' }),
  stdio: ['ignore', 'pipe', 'pipe'],
});
let plog = '';
proxy.stdout.on('data', (d) => { plog += d; });
proxy.stderr.on('data', (d) => { plog += d; });
await new Promise((res) => { const t0 = Date.now(); (function poll() { if (/ready/i.test(plog) || Date.now() - t0 > 5000) return res(); setTimeout(poll, 100); })(); });
await wait(300);

const url = (sid) => 'ws://127.0.0.1:' + PROXY_PORT + '/?host=127.0.0.1&port=' + FAKE_PORT + '&tls=0&sid=' + sid + '&mode=lan&v=test&fresh=1';
// Opens a page, logs in with `nick`, resolves with the close code it gets.
function page(sid, nick) {
  return new Promise((resolve) => {
    const ws = new WebSocket(url(sid)); ws.binaryType = 'nodebuffer';
    const res = { ack: false, code: 0, reason: '' };
    let sent = false;
    ws.on('message', (d) => {
      const b = Buffer.from(d);
      if (!sent && b.includes(Buffer.from('ANNOUNCE'))) { sent = true; ws.send(initFrame(nick, null)); }
      else if (sent) { const o = decode(b.slice(4)); if (o[1] && o[1][0] === 6) res.ack = true; }
    });
    ws.on('close', (code, reason) => { res.code = code; res.reason = String(reason || ''); resolve(res); });
    ws.on('error', () => {});
    setTimeout(() => { try { ws.terminate(); } catch (e) {} resolve(res); }, 12000);
  });
}

try {
  const p1 = await page('sid-ended-00000001', 'Ended');
  ok(p1.ack, 'logged in');
  ok(p1.code === 4003 && p1.reason === 'upstream-closed', 'clean close by the server after login → 4003 upstream-closed (got ' + p1.code + ')');
  ok(/ended by the server after login/.test(plog), 'logged « ended by the server after login »');

  const p2 = await page('sid-noack-00000002', 'NoAck');
  ok(!p2.ack && p2.code !== 4003, 'clean close before any login → no 4003 (got ' + p2.code + ')');

  const p3 = await page('sid-reset-00000003', 'Reset');
  ok(p3.ack && p3.code !== 4003, 'connection reset after login → no 4003 (got ' + p3.code + ')');
} finally {
  try { proxy.kill('SIGTERM'); } catch (e) {}
  try { fake.close(); socks.forEach((s) => { try { s.destroy(); } catch (e) {} }); } catch (e) {}
}

// ── Client: the 4003 block of _closeIsTerminal ─────────────────────────
const js = fs.readFileSync(path.join(root, 'public', 'pokerth.js'), 'utf8');
const a = js.indexOf('if (e && e.code === 4003 && !S._intentionalDisconnect) {');
const b = js.indexOf('// User asked to leave (clicked', a);
ok(a > 0 && b > a, 'pokerth.js: 4003 block found in _closeIsTerminal, before the intentional-close guard');
if (a > 0 && b > a) {
  let now = 1000000;
  const S = { _intentionalDisconnect: false, _wasAuthenticated: true };
  const status = [];
  const run = new Function('S', 't', 'setStatus', 'Date', 'e', js.slice(a, b));
  const D = { now: () => now };
  const t = (k) => k;
  const setStatus = (m) => status.push(m);
  run(S, t, setStatus, D, { code: 4003 });
  ok(!S._intentionalDisconnect, 'first 4003: automatic reconnection still allowed');
  now += 20000; S._wasAuthenticated = true;
  run(S, t, setStatus, D, { code: 4003 });
  ok(S._intentionalDisconnect && S._connLostReason === 'connErrElsewhere' && !S._wasAuthenticated, 'second 4003 within 60 s: stop, reason connErrElsewhere');
  ok(status[0] === 'connErrElsewhere', 'status shows connErrElsewhere');
  S._intentionalDisconnect = false; S._connLostReason = '';
  now += 1000; run(S, t, setStatus, D, { code: 4003 });
  ok(!S._intentionalDisconnect, 'after a stop, the next 4003 counts as a first one');
  now += 61000; run(S, t, setStatus, D, { code: 4003 });
  ok(!S._intentionalDisconnect, 'a 4003 more than 60 s after the previous one: reconnection allowed');
  run(S, t, setStatus, D, { code: 1006 });
  ok(!S._intentionalDisconnect, 'other close codes are not counted');
}
await wait(200);
console.log(fails ? '\nFAIL ' + fails : '\nALL OK');
process.exit(fails ? 1 : 0);
