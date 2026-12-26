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
ok('styles of a fixed size: 581 px high, nothing spread', () => {
  const st = { _fixed: true, FixedWindowHeight: '600' }, g = G.layout(1300, 581, st);
  assert.deepEqual([g.scale, g.ex, g.ey, g.h], [1, 0, 0, 581]);
  assert.deepEqual(g.seats[0], [416, 238]); assert.deepEqual(g.seats[5], [416, 0]); assert.deepEqual([g.boardY, g.ctrlY, g.toolY], [-5, -11, -21]);
  assert.equal(G.squeeze({ _fixed: false, FixedWindowHeight: '600' }), 0);
});
ok('the gallery: every style and deck listed exists, with an author, and is credited', () => {
  const c = JSON.parse(fs.readFileSync('public/classic/styles.json', 'utf8')), a = fs.readFileSync('public/classic/ATTRIBUTION.md', 'utf8');
  assert.equal(c.tables[0].id, 'default'); assert.equal(c.decks[0].id, 'default'); assert.ok(c.tables.length >= 24 && c.decks.length >= 24);
  for (const [k, d, f] of [['tables', 'table', 'style.json'], ['decks', 'cards', 'deck.webp']]) for (const s of c[k]) {
    assert.ok(s.name && s.by, s.id); assert.ok(a.includes('`' + d + '/' + s.id + '/`'), s.id);
    for (const x of [f, 'preview.webp']) assert.ok(fs.existsSync(`public/classic/${d}/${s.id}/${x}`), s.id + '/' + x);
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
ok('lobby: every column sorts both ways, the font grows with the window', () => {
  const l = [{ id: 1, name: 'b', players: 9, maxPlayers: 10, mode: 2, type: 1, timeout: 5 }, { id: 2, name: 'A', players: 2, maxPlayers: 10, mode: 1, type: 4, priv: true, timeout: 20 }];
  for (let c = 0; c < 6; c++) { const up = G.sortGames(l.slice(), c, true).map((g) => g.id); assert.deepEqual(G.sortGames(l.slice(), c, false).map((g) => g.id), up.slice().reverse(), 'column ' + c); }
  assert.equal(G.sortGames(l.slice(), 0, true)[0].id, 2);
  assert.deepEqual([G.lobbyFont(875, 570), G.lobbyFont(1500, 900), G.lobbyFont(4000, 3000), G.lobbyFont(600, 400)], [13, 16, 20, 13]);
});
ok('best five of seven', () => {
  assert.deepEqual(G.bestFive([9, 1, 8, 2, 7, 3, 4], (c) => c.reduce((a, b) => a + b)).sort(), [1, 2, 3, 4, 7]);
  assert.equal(G.bestFive([1, 2, 3], () => 1), null);
});
ok('style: default values, colours and pictures; nothing else gets into the CSS', () => {
  const v = styleVars(normalizeStyle({ TabWidgetBgColor: '112233', Table: 't.webp', MenuTextColor: 'red;}', DealerPuck: 'a") x' }), '/s/');
  assert.equal(v['--c-TabWidgetBgColor'], '#112233'); assert.equal(v['--c-Table'], 'url("/s/t.webp")');
  assert.equal(v['--c-PlayerCashTextColor'], '#FFFF00'); assert.equal(v['--c-MenuTextColor'], '#99D500'); assert.ok(!('--c-DealerPuck' in v));
});
ok('every picture named by a style is there, and every colour of the CSS has a value', () => {
  const css = fs.readFileSync('public/classic/classic.css', 'utf8') + fs.readFileSync('public/modules/classic/table.mjs', 'utf8');
  for (const s of fs.readdirSync('public/classic/table')) {
    const st = JSON.parse(fs.readFileSync(`public/classic/table/${s}/style.json`, 'utf8')), v = styleVars(normalizeStyle(st), '/');
    for (const k of Object.keys(st)) if (/\.webp$/.test(st[k])) assert.ok(fs.existsSync(`public/classic/table/${s}/${st[k]}`), s + '/' + st[k]);
    for (const m of css.matchAll(/var\((--c-\w+)\)/g)) if (/Color$/.test(m[1])) assert.ok(m[1] in v, s + ' ' + m[1]);
  }
});
ok('the PokerTH project and its author are credited in every file', () => {
  for (const f of ['public/classic/classic.css', 'public/classic/classic-lobby.css', 'public/classic/classic-windows.css', 'public/classic/ATTRIBUTION.md', ...fs.readdirSync('public/modules/classic').map((x) => 'public/modules/classic/' + x)])
    assert.match(fs.readFileSync(f, 'utf8'), /Kai Philipp \(sp0ck\)/, f);
});
console.log(`classic: ${n} checks passed`);
