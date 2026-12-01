#!/usr/bin/env node
// Deterministic tests for public/modules/net/tab-lock.mjs (2.1.12-web.2).
// Run: node scripts/test-tab-lock.mjs
// Each « tab » is a fresh module instance on a shared in-memory channel bus.
let failed = 0, passed = 0;
function ok(c, m) { if (c) { passed++; console.log('  ✓ ' + m); } else { failed++; console.log('  ✗ ' + m); } }

const bus = new Set();
function channel() {
  const ch = { onmessage: null, postMessage(m) {
    const data = JSON.parse(JSON.stringify(m));
    for (const o of bus) if (o !== ch) setTimeout(() => o.onmessage && o.onmessage({ data }), 1);
  } };
  bus.add(ch);
  return ch;
}
let n = 0;
async function tab(live) {
  const L = await import('../public/modules/net/tab-lock.mjs?tab=' + (++n));
  const t = { L, yields: [], live: live !== false };
  L.init({ channel: channel(), onYield: (pending) => { t.yields.push(pending); return pending || t.live; } });
  return t;
}
const wait = (ms) => new Promise((r) => setTimeout(r, ms));

// keyOf
const L0 = await import('../public/modules/net/tab-lock.mjs');
ok(L0.keyOf(' Bob ', 'PokerTH.net', '7234') === 'bob@pokerth.net:7234', 'keyOf: nickname and host case-insensitive, trimmed');

// 1) A connected as bob; B claims bob on the same server → A steps aside once.
const A = await tab(), B = await tab(), C = await tab();
let r = await A.L.claim('Bob', 'pokerth.net', '7234');
ok(r.go && r.yielded === 0, 'first claim: goes on, nobody to wait for');
r = await B.L.claim('bob', 'pokerth.net', '7234');
ok(r.go && r.yielded === 1, 'second tab, same nickname: goes on after one tab stepped aside');
ok(A.yields.length === 1 && A.yields[0] === false && A.L.holding() === '', 'connected tab: steps aside, key released');
ok(C.yields.length === 0, 'idle tab: untouched');

// 2) Nothing more happens by itself: no ping-pong.
await wait(400);
ok(A.yields.length === 1 && B.yields.length === 0 && B.L.holding() === 'bob@pokerth.net:7234', 'no automatic claim back: B keeps the session');

// 3) Other nickname or other server: no effect.
r = await C.L.claim('alice', 'pokerth.net', '7234');
ok(r.go && r.yielded === 0 && B.yields.length === 0, 'other nickname: no effect');
r = await C.L.claim('bob', 'lan.example', '7234');
ok(r.go && r.yielded === 0 && B.yields.length === 0, 'same nickname, other server: no effect');

// 4) « Play here » in A takes it back; B steps aside.
r = await A.L.claim('bob', 'pokerth.net', '7234');
ok(r.go && r.yielded === 1 && B.yields.length === 1, 'Play here: the session moves back, the other tab steps aside');

// 5) A tab back on the login screen (not live) does not answer.
const D = await tab(false), E = await tab();
await D.L.claim('carol', 'pokerth.net', '7234');
r = await E.L.claim('carol', 'pokerth.net', '7234');
ok(r.go && r.yielded === 0 && D.yields.length === 1, 'tab not playing: told, but no yield answer, no extra wait');

// 6) release() voids a pending claim (disconnect during the wait).
const F = await tab();
const p = F.L.claim('dave', 'pokerth.net', '7234');
F.L.release();
r = await p;
ok(!r.go && F.L.holding() === '', 'release during the wait: the connect does not go on');

// 7) A newer claim in the same tab voids the older one (double click).
const p1 = F.L.claim('dave', 'pokerth.net', '7234');
const p2 = F.L.claim('dave', 'pokerth.net', '7234');
const [r1, r2] = await Promise.all([p1, p2]);
ok(!r1.go && r2.go, 'double click: only the last connect goes on');

// 8) Two tabs claiming at the same moment: exactly one goes on.
const G = await tab(), H = await tab();
const [g, h] = await Promise.all([G.L.claim('eve', 'pokerth.net', '7234'), H.L.claim('eve', 'pokerth.net', '7234')]);
ok((g.go ? 1 : 0) + (h.go ? 1 : 0) === 1, 'simultaneous claims: exactly one tab goes on');
ok((g.go ? H : G).yields[0] === true, 'simultaneous claims: the other one is told (pending)');

// 9) No BroadcastChannel: no claim, no wait.
const N = await import('../public/modules/net/tab-lock.mjs?tab=nobc');
N.init({});
r = await N.claim('frank', 'pokerth.net', '7234');
ok(r.go && r.yielded === 0, 'no BroadcastChannel: connect goes on as before');

console.log('\n' + passed + ' passed, ' + failed + ' failed');
process.exit(failed ? 1 : 0);
