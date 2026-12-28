#!/usr/bin/env node
// modules/game/blind-schedule.mjs: the next raise of the blinds, by the rules of
// the engine (upstream BlindSchedule). Run: node scripts/test-blind-schedule.mjs [cases.jsonl]
// cases.jsonl: results of the upstream header itself, one JSON object per line
// ({ ...arguments, r: [sb, steps, hands] }).
import fs from 'node:fs';
globalThis.window = globalThis;
globalThis.localStorage = { getItem: () => null, setItem() {}, removeItem() {} };
globalThis.document = { documentElement: { getAttribute: () => null, setAttribute() {} }, getElementById: () => null, addEventListener() {}, querySelectorAll: () => [] };
const { S } = await import('../public/modules/game/state.mjs');
const { nextRaise, handsUntilRaise, blindsOfHand } = await import('../public/modules/game/blind-schedule.mjs');
let n = 0, fail = 0;
const ok = (c, m) => { n++; if (!c) { fail++; console.error('  ✗', m); } else console.log('  ✓', m); };
const nr = (o) => { const r = nextRaise({ sb: 10, hand: 1, byTime: false, every: 8, list: [], first: 10, after: 1, afterValue: 0, max: 15000, ...o }); return r.sb + '/' + r.steps; };

ok(nr({}) === '20/1', 'always double');
ok(nr({ sb: 10000 }) === '15000/1', 'never above half of all chips');
ok(nr({ sb: 15000 }) === '0/0', 'at the limit they do not rise any more');
ok(nr({ list: [20, 40], hand: 9, sb: 20 }) === '40/1', 'manual order by hands');
ok(nr({ list: [20, 40], hand: 17, sb: 40 }) === '80/1', 'after the list: double');
ok(nr({ list: [20, 40], hand: 17, sb: 40, after: 2, afterValue: 15 }) === '55/1', 'after the list: raise by');
ok(nr({ list: [20, 40], hand: 17, sb: 40, after: 3 }) === '0/0', 'after the list: keep the last one');
ok(nr({ list: [10, 40] }) === '40/2', 'an entry equal to the current blind takes a further interval');
ok(nr({ list: [20, 40], byTime: true, sb: 20 }) === '40/1', 'manual order by time');
ok(handsUntilRaise(8, 1) === 8 && handsUntilRaise(8, 8) === 1 && handsUntilRaise(8, 9) === 8, 'hands until the raise');

// The clock: a game seen from its start, then one joined while it runs.
const M = 60000;
Object.assign(S, { gId: 5, handNum: 1, smallBlind: 10, _raiseMode: 2, _raiseEvery: 5, _manualBlinds: [], _endRaiseMode: 1, seats: [1, 2, 3], gameStartMoney: 3000, _blindsClock: null });
let r = blindsOfHand(10, 1000);
ok(r.next === 20 && r.minutes === 5 && S._blindsDue === 1000 + 5 * M && !S._blindsEst, 'by time, from the start of the game');
S.handNum = 2; S.smallBlind = 20; blindsOfHand(10, 1000 + 5 * M + 25000);
ok(S._blindsDue === 1000 + 10 * M, 'the next level counts from the whole minute, as in the engine');
Object.assign(S, { gId: 6, handNum: 12, smallBlind: 40 });
blindsOfHand(20, 0);
ok(S._blindsDue === 0, 'joined the running game: time unknown');
S.handNum = 13; S.smallBlind = 80; blindsOfHand(40, 7 * M);
ok(S._blindsDue === 12 * M && S._blindsEst, 'known from the next raise on, approximately');
Object.assign(S, { handNum: 14, _raiseMode: 1, _raiseEvery: 8 });
r = blindsOfHand(80, 8 * M);
ok(r.hands === 3 && r.next === 160 && S._blindsDue === 0, 'by hands: right without having seen the start');

if (process.argv[2]) {
  let bad = 0, c = 0;
  for (const l of fs.readFileSync(process.argv[2], 'utf8').split('\n')) {
    if (!l) continue; const o = JSON.parse(l);
    if (o.max < o.sb) continue;           // a blind above the limit does not happen
    c++; const x = nextRaise(o);
    if (x.sb !== o.r[0] || x.steps !== o.r[1] || handsUntilRaise(o.every, o.hand) !== o.r[2]) { if (!bad++) console.log(l, x); }
  }
  ok(!bad, c + ' cases like the upstream header (' + bad + ' differ)');
}
console.log(fail ? `\n${fail}/${n} FAILED` : `\n${n}/${n} OK`);
process.exit(fail ? 1 : 0);
