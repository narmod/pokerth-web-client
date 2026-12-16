#!/usr/bin/env node
// Notify-only channel back-off (web.20). Logs of 16/12: training tabs whose
// heartbeat pongs never reached the proxy redialled every 40 s all night.
// Run: node scripts/test-notify-backoff.mjs
import fs from 'fs';

let pass = 0, fail = 0;
function ok(cond, label) {
  if (cond) { pass++; console.log('  ✓ ' + label); }
  else { fail++; console.log('  ✗ ' + label); }
}

const pj = fs.readFileSync('public/pokerth.js', 'utf8');
const m = pj.match(/  function _notifyNextDelay\(prev, livedMs\) \{[\s\S]*?\n  \}\n/);
ok(!!m, '_notifyNextDelay found in pokerth.js');
const next = new Function(m[0] + '; return _notifyNextDelay;')();

// Same rule as sck.onclose: first wait 15 s, then the function.
function onclose(prevDelay, lived) { return prevDelay ? next(prevDelay, lived) : 15000; }

// A socket that never answers the heartbeat: killed ~24 s after opening.
let d = 0; const seq = [];
for (let i = 0; i < 9; i++) { d = onclose(d, 24000); seq.push(d / 1000); }
ok(seq.join() === '15,30,60,120,240,480,600,600,600', 'dying socket: 15 s, doubling, capped at 10 min (' + seq.join() + ')');

// Attaches per hour once settled: (24 s of life + 600 s wait) per cycle.
ok(Math.round(3600 / (24 + 600)) <= 6, 'settled: about 6 attaches/h instead of 90');

ok(onclose(600000, 130000) === 15000, 'a socket that lived 2 min resets the wait to 15 s');
ok(onclose(60000, 90000) === 60000, 'between 1 and 2 min: the wait stays where it was');
ok(onclose(30000, 0) === 60000, 'never opened (refused): counts as dying young');
ok(onclose(0, 5000) === 15000, 'first close: 15 s, as before');

// Wiring
ok(/S\._notifyDelay = 0;/.test(pj) && /function _closeNotifyWS\(\) \{\n    S\._notifyUrl = '';\n    S\._notifyDelay = 0;/.test(pj),
  'closing the channel on purpose resets the back-off');
ok(/sck\.onopen = function \(\) \{ openedAt = Date\.now\(\); \};/.test(pj), 'the socket life starts at open');
ok(/setTimeout\(dial, S\._notifyDelay\)/.test(pj) && !/setTimeout\(dial, 15000\)/.test(pj), 'redial uses the back-off delay');

const px = fs.readFileSync('proxy.js', 'utf8');
ok(/Notify-only client attached \(' \+ ws\._bcMode[\s\S]{0,200}_maskIp\(ws\._ip\) \+ ' ' \+ _uaPick\(UA_BROWSER/.test(px),
  'proxy: attach line names masked address, browser and version');
ok(/terminating dead client'\n\s+\+ ' \(' \+ \(ws\._notify \? 'notify '/.test(px), 'proxy: heartbeat line tells notify from bridge, with address and age');

console.log('\n' + (fail ? 'FAIL ' + fail : 'ALL OK') + ' (' + pass + ' passed)');
process.exit(fail ? 1 : 0);
