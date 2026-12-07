#!/usr/bin/env node
// Deterministic tests for public/modules/game/log-seats.mjs — seat numbers in
// the .pdb hand log: the local player is always Seat 1 (upstream
// ClientThread::MapPlayerDataList), spectators keep the server order.
// Run: node scripts/test-log-seats.mjs
import { readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { dirname, join } from 'node:path';
import { logSeatOf } from '../public/modules/game/log-seats.mjs';

let n = 0, fail = 0;
function ok(cond, msg) { n++; if (!cond) { fail++; console.error('  ✗', msg); } else console.log('  ✓', msg); }

const seats = [724, 722, 723, 712, 721];

// Local player first in the server order: identity.
ok(seats.map((p) => logSeatOf(seats, 724, p)).join() === '1,2,3,4,5', 'me at server index 0 → identity');

// Local player in the middle: me = 1, the others follow in table order, wrapping.
ok(logSeatOf(seats, 712, 712) === 1, 'me at server index 3 → Seat 1');
ok(seats.map((p) => logSeatOf(seats, 712, p)).join() === '3,4,5,1,2', 'others follow in table order and wrap');

// Local player last.
ok(seats.map((p) => logSeatOf(seats, 721, p)).join() === '2,3,4,5,1', 'me at last index → Seat 1');

// Bijection 1..n for every possible hero position.
for (const me of seats) {
  const got = seats.map((p) => logSeatOf(seats, me, p)).sort((a, b) => a - b).join();
  ok(got === '1,2,3,4,5', 'seats stay a permutation of 1..5 (me=' + me + ')');
}

// Same rotation as upstream: (number + numPlayers - myNumber) % numPlayers, + 1.
for (let me = 0; me < seats.length; me++) {
  for (let i = 0; i < seats.length; i++) {
    const up = ((i + (seats.length - me)) % seats.length) + 1;
    if (logSeatOf(seats, seats[me], seats[i]) !== up) { ok(false, 'upstream formula me=' + me + ' i=' + i); }
  }
}
ok(true, 'matches the upstream MapPlayerDataList formula for every pair');

// Spectator: not seated → server order kept.
ok(seats.map((p) => logSeatOf(seats, 999, p)).join() === '1,2,3,4,5', 'spectator → server order');

// Unknown player → 0.
ok(logSeatOf(seats, 712, 555) === 0, 'player not seated → 0');
ok(logSeatOf([], 712, 712) === 0, 'empty table → 0');

// Heads-up.
ok(logSeatOf([5, 9], 9, 9) === 1 && logSeatOf([5, 9], 9, 5) === 2, 'heads-up: me 1, opponent 2');

// msg-hand.mjs routes every seat sent to the hand log through logSeatOf.
const here = dirname(fileURLToPath(import.meta.url));
const src = readFileSync(join(here, '..', 'public', 'modules', 'game', 'msg-hand.mjs'), 'utf8');
ok(/import \{ logSeatOf \} from '\.\/log-seats\.mjs';/.test(src), 'msg-hand imports logSeatOf');
ok(!/seat: i \+ 1/.test(src), 'game-start seat map no longer uses the raw server index');
ok(!/S\.seats\.indexOf\(S\.dealerPid\) \+ 1/.test(src), 'game-start dealer no longer uses the raw server index');
ok(!/_hlStacks\[_sp3 \+ 1\]/.test(src), 'start-of-hand stacks no longer use the raw server index');
ok(/_hlSeatOf = function\(pid\)\{ return logSeatOf\(S\.seats, S\.myId, pid\); \}/.test(src), 'dealer/SB/BB go through logSeatOf');

// The service worker precaches the new module.
const sw = readFileSync(join(here, '..', 'public', 'sw.js'), 'utf8');
ok(sw.includes("'/modules/game/log-seats.mjs'"), 'sw.js precaches log-seats.mjs');

console.log('\n' + (n - fail) + '/' + n + ' passed');
process.exit(fail ? 1 : 0);
