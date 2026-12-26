#!/usr/bin/env node
// Classic table (modules/classic): geometry, rules and style values against
// the figures of the official QML client (src/gui/qt6-qml/classic/).
// Run: node scripts/test-classic.mjs
import assert from 'node:assert/strict';
import fs from 'node:fs';
import * as G from '../public/modules/classic/geometry.mjs';
import { normalizeStyle, styleVars } from '../public/modules/classic/style.mjs';

let n = 0;
const ok = (name, fn) => { fn(); n++; console.log('  ✓ ' + name); };

ok('base window: scale 1, seats where the widget client has them', () => {
  const g = G.layout(1024, 602);
  assert.deepEqual([g.scale, g.ex, g.ey], [1, 0, 0]);
  assert.deepEqual(g.seats, G.SEAT_POS);
});
ok('wide window: the seats go to the edges, board and controls stay centred', () => {
  const g = G.layout(1424, 602);
  assert.equal(g.scale, 1); assert.equal(g.ex, 400);
  assert.equal(g.seats[7][0], 832 + 400); assert.equal(g.seats[2][0], 2); assert.equal(g.seats[0][0], 416 + 200);
  assert.equal(g.boardX, 200); assert.equal(g.rightX, 400);
});
ok('no window size puts a seat outside or on top of another', () => {
  for (let w = 900; w <= 2560; w += 83) for (let h = 541; h <= 1400; h += 61) {
    const g = G.layout(w, h), W = 1024 + g.ex, H = 602 + g.ey;
    g.seats.forEach((a, i) => {
      assert.ok(a[0] >= 0 && a[1] >= 0 && a[0] + 190 <= W && a[1] + 142 <= H, `seat ${i} at ${w}×${h}`);
      g.seats.forEach((b, k) => { if (k > i) assert.ok(a[0] + 190 <= b[0] || b[0] + 190 <= a[0] || a[1] + 142 <= b[1] || b[1] + 142 <= a[1], `seats ${i}/${k} at ${w}×${h}`); });
    });
  }
});
ok('pucks, also with two players left', () => {
  assert.equal(G.puckOf(true, false, false, 5, true), 'DealerPuck');
  assert.equal(G.puckOf(false, true, false, 5, true), 'SmallBlindPuck');
  assert.equal(G.puckOf(false, false, true, 5, false), '');
  assert.equal(G.puckOf(true, true, false, 2, true), 'DealerPuck');
  assert.equal(G.puckOf(false, false, true, 2, true), 'BigBlindPuck');
});
ok('timeout bar: nothing for 3 s, then 52 px down to nothing', () => {
  assert.equal(G.timeoutWidth(2999, 15), -1); assert.equal(G.timeoutWidth(3000, 15), 52);
  assert.equal(G.timeoutWidth(9000, 15), 26); assert.equal(G.timeoutWidth(15000, 15), -1); assert.equal(G.timeoutWidth(5000, 3), -1);
});
ok('card animations follow the speed, none at 11', () => {
  assert.equal(G.flipTimes(11), null); assert.equal(G.fadeTime(11), 0);
  assert.equal(G.fadeTime(4), 3000); assert.ok(G.flipTimes(4).shut > G.flipTimes(10).shut);
  assert.deepEqual(G.dealTimes(2, 4), { back: 700, flip: 1750 }); assert.deepEqual(G.dealTimes(4, 4), { back: 0, flip: 350 });
});
ok('best five of seven', () => {
  assert.deepEqual(G.bestFive([9, 1, 8, 2, 7, 3, 4], (c) => c.reduce((a, b) => a + b)).sort(), [1, 2, 3, 4, 7]);
  assert.equal(G.bestFive([1, 2, 3], () => 1), null);
});
ok('style: default values, colours and pictures; nothing else gets into the CSS', () => {
  const v = styleVars(normalizeStyle({ TabWidgetBgColor: '112233', Table: 't.webp', MenuTextColor: 'red;}', DealerPuck: 'a") x' }), '/s/');
  assert.equal(v['--c-TabWidgetBgColor'], '#112233'); assert.equal(v['--c-Table'], 'url("/s/t.webp")');
  assert.equal(v['--c-PlayerCashTextColor'], '#FFFF00'); assert.ok(!('--c-MenuTextColor' in v)); assert.ok(!('--c-DealerPuck' in v));
});
ok('every picture named by a style is there, and every variable of the CSS has a value', () => {
  const css = fs.readFileSync('public/classic/classic.css', 'utf8') + fs.readFileSync('public/modules/classic/table.mjs', 'utf8');
  for (const s of fs.readdirSync('public/classic/table')) {
    const st = JSON.parse(fs.readFileSync(`public/classic/table/${s}/style.json`, 'utf8')), v = styleVars(normalizeStyle(st), '/');
    for (const k of Object.keys(st)) if (/\.webp$/.test(st[k])) assert.ok(fs.existsSync(`public/classic/table/${s}/${st[k]}`), s + '/' + st[k]);
    for (const m of css.matchAll(/var\((--c-\w+)\)/g)) assert.ok(m[1] in v, m[1]);
  }
});
ok('the PokerTH project and its author are credited in every file', () => {
  for (const f of ['public/classic/classic.css', 'public/classic/ATTRIBUTION.md', ...fs.readdirSync('public/modules/classic').map((x) => 'public/modules/classic/' + x)])
    assert.match(fs.readFileSync(f, 'utf8'), /Kai Philipp \(sp0ck\)/, f);
});
console.log(`classic: ${n} checks passed`);
