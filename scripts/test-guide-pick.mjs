#!/usr/bin/env node
// Ace's Help — the Ranking rules (modules/guide/ranking-pick.mjs):
// which Ranking table the Ace points at (the fullest open one, the oldest on a
// tie, never a full / started / password / non-Ranking table, never for a
// guest), the point scale, and my finishing place read from the stacks.
// Run: node scripts/test-guide-pick.mjs
import path from 'path';
import { pathToFileURL } from 'url';

const R = await import(pathToFileURL(path.resolve('public/modules/guide/ranking-pick.mjs')).href);
let pass = 0, fail = 0;
function ok(cond, label) {
  if (cond) { pass++; console.log('  ✓ ' + label); }
  else { fail++; console.log('  ✗ ' + label); }
}
const G = (id, players, o = {}) => Object.assign({ id, type: 4, players, max: 10, mode: 1, started: false, priv: false }, o);
const id = (g) => (g ? g.id : null);

// ── choosing the table ──
ok(id(R.pickRankingTable([G(5, 3), G(6, 7), G(7, 2)])) === 6, 'the fullest open Ranking table');
ok(id(R.pickRankingTable([G(9, 7), G(4, 7), G(6, 7)])) === 4, 'tie → the oldest (lowest id)');
ok(id(R.pickRankingTable([G(1, 10), G(2, 4)])) === 2, 'a full table is skipped');
ok(id(R.pickRankingTable([G(1, 9, { mode: 2, started: true }), G(2, 4)])) === 2, 'a started table is skipped');
ok(id(R.pickRankingTable([G(1, 9, { started: true }), G(2, 4)])) === 2, 'started flag alone is enough');
ok(id(R.pickRankingTable([G(1, 9, { mode: 3 }), G(2, 4)])) === 2, 'a closed table is skipped');
ok(id(R.pickRankingTable([G(1, 9, { type: 1 }), G(2, 4, { type: 2 }), G(3, 1)])) === 3, 'only Ranking games (type 4)');
ok(id(R.pickRankingTable([G(1, 9, { priv: true }), G(2, 4)])) === 2, 'no password-protected table');
ok(id(R.pickRankingTable([G(1, 5, { max: 6 }), G(2, 6, { max: 6 })])) === 1, 'uses each table’s own maximum');
ok(id(R.pickRankingTable([G(1, 0), G(2, 0)])) === 1, 'empty tables: the oldest');
ok(R.pickRankingTable([]) === null, 'no table → null (C1 offers to create one)');
ok(R.pickRankingTable([G(1, 10), G(2, 9, { mode: 2 })]) === null, 'only full or running tables → null');
ok(R.pickRankingTable(null) === null, 'no list → null');
ok(R.pickRankingTable([G(1, 5)], { guest: true }) === null, 'a guest is never pointed at a Ranking table (D16)');
ok(R.pickRankingTable([null, undefined, G(3, 2)]).id === 3, 'holes in the list are ignored');

// ── points ──
ok([1, 2, 3, 4, 5, 6, 7].map(R.pointsFor).join() === '15,9,6,4,3,2,1', 'points 15/9/6/4/3/2/1');
ok([8, 9, 10, 0, -1, 11].every((p) => R.pointsFor(p) === 0), 'no points from 8th, nor for nonsense');
ok(R.POINTS.reduce((a, b) => a + b, 0) === 40, '40 points per table');

console.log(`\n${pass} passed, ${fail} failed`);
process.exit(fail ? 1 : 0);
