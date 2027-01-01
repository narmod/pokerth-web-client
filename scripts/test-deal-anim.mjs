#!/usr/bin/env node
// Dealing animation (modules/ui/deal-fx.mjs): the order and pace of the official
// client's DealCardFx, the switches, and that nobody waits for his cards.
// Forum reports kept from the first version: it can be switched off, and no card
// flies to a knocked-out player. Run: node scripts/test-deal-anim.mjs
globalThis.window = globalThis;
const store = {};
globalThis.localStorage = { getItem: (k) => (k in store ? store[k] : null), setItem(k, v) { store[k] = String(v); }, removeItem(k) { delete store[k]; } };
const body = new Set(), byId = {};
let log = [];
const el = () => { const e = { style: {}, className: '', textContent: '', children: [], classList: { contains: () => false },
  remove() { body.delete(e); }, appendChild() {}, animate(fr, o) { e.frames = fr; e.opt = o; } }; return e; };
globalThis.document = { hidden: false, addEventListener() {}, querySelectorAll: () => [], getElementById: (id) => byId[id] || null,
  createElement: () => el(), head: { appendChild(e) { byId[e.id] = e; } }, body: { appendChild(e) { body.add(e); log.push(e); } } };
// A clock of our own: the timers run in order, without waiting.
let now = 0, q = [], seq = 0;
globalThis.setTimeout = (fn, ms) => { q.push({ at: now + (ms || 0), id: ++seq, fn }); return seq; };
globalThis.clearTimeout = (id) => { q = q.filter((x) => x.id !== id); };
const until = (t) => { for (;;) { q.sort((a, b) => a.at - b.at || a.id - b.id); if (!q.length || q[0].at > t) break; const x = q.shift(); now = x.at; x.fn(); } now = t; };

const { S } = await import('../public/modules/game/state.mjs');
const D = await import('../public/modules/ui/deal-fx.mjs');
let n = 0, fail = 0;
const ok = (c, m) => { n++; if (!c) { fail++; console.error('  ✗', m); } else console.log('  ✓', m); };

ok(D.dealOrder([1, 2, 3], 2, () => true).map((f) => f.pid + ':' + f.card).join(' ') === '3:0 1:0 2:0 3:1 1:1 2:1', 'two rounds, first the player after the dealer');
ok(D.dealPace(false, 11) === 1 && D.dealPace(true, 4) === 1 && D.dealPace(true, 1) === 1 && Math.abs(D.dealPace(true, 9) - 20 / 70) < 1e-9 && D.dealPace(true, 11) === 0, 'pace: local games above the default speed deal faster, not at all at the last one');

S.myId = 10; S.dealerPid = 10; S.seats = [10, 20, 30, 40, 50];
S._potCenter = { x: 200, y: 150 };
S._lastPixPids = [10, 20, 30, 40, 50];
S._lastPixPos = [{ left: 100, top: 300 }, { left: 60, top: 80 }, { left: 340, top: 80 }, { left: 200, top: 40 }, { left: 20, top: 40 }];
S.seatData = { 10: { money: 3000, active: true }, 20: { money: 1500, active: true }, 30: { money: 2200, active: true }, 40: { money: 0, active: false }, 50: { money: 900, active: true, gone: true } };
const css = () => (byId['deal-fx-css'] || {}).textContent || '';

D.animateCardDeal();
ok(/"10"/.test(css()) && /"20"/.test(css()) && /"30"/.test(css()) && !/"40"|"50"/.test(css()), 'the cards at the seats are hidden until they land, not those of players who are out');
until(300); ok(body.size === 1, 'one card after the other');
until(700); ok(/"20"\] \.seat-holecards>\.pk~\.pk\{/.test(css()), 'the first card of the first player has landed, the second is still to come');
until(5000);
ok(log.length === 6 && body.size === 0 && css() === '', '2 cards for each of the 3 players, everything removed at the end (' + log.length + ')');
ok(log.map((e) => e._pid).join() === '20,30,10,20,30,10' && log.filter((e) => /mine/.test(e.className)).length === 2, 'in the order of the deal');
const end = log[0].frames[12].transform;
ok(/translate\(60\.0px,80\.0px\)/.test(end) && /scale\(1\.0000\)|scale\(0\./.test(end), 'lands at the seat');

log = []; D.animateCardDeal(); until(now + 450); D.dealCatchUp(10);
ok(!/"10"/.test(css()) && /"20"|"30"/.test(css()), 'my turn: my cards are there at once, the others go on');
until(now + 5000); ok(!log.some((e) => e._pid === 10), 'and none flies to me any more');
log = []; D.animateCardDeal(); until(now + 450); D.dealFinish(); ok(body.size === 0 && css() === '' , 'board cards or a showdown end it');
until(now + 5000); ok(log.length === 2, 'no card after that (' + log.length + ')');

// The first style, an option: everything visible at once, small cards for show.
globalThis.requestAnimationFrame = (fn) => fn();
store.pth_deal_old = '1'; log = []; let hid = ''; D.animateCardDeal(); hid += css(); until(now + 700); hid += css();
ok(log.length > 1 && log.every((e) => /light/.test(e.className)), 'former style: the small cards fly');
until(now + 6000); hid += css();
ok(hid === '' && log.length === 6 && body.size === 0 && log.map((e) => e._p || e.style.left).join() === '87px,47px,327px,87px,47px,327px', 'former style: no hand is ever hidden, 2 cards for each player still in');
log = []; D.animateCardDeal(); until(now + 450); D.dealFinish(); ok(body.size === 0, 'former style: the board ends it'); until(now + 5000);
{ store.pth_deal_anim = '0'; log = []; D.animateCardDeal(); until(now + 5000); ok(!log.length, 'former style: the switch still turns it off'); delete store.pth_deal_anim; }
delete store.pth_deal_old;

const off = (m) => { log = []; D.animateCardDeal(); until(now + 5000); ok(!log.length && css() === '', m); };
store.pth_deal_anim = '0'; off('option off'); delete store.pth_deal_anim;
window._pthFeatureOff = { deal_anim: true }; off('switched off by the admin'); window._pthFeatureOff = null;
window._classicOn = true; off('Classic layout'); window._classicOn = false;
window.matchMedia = () => ({ matches: true }); off('reduced motion'); window.matchMedia = null;
document.hidden = true; off('page in the background'); document.hidden = false;
console.log(fail ? `\n${fail}/${n} FAILED` : `\n${n}/${n} OK`);
process.exit(fail ? 1 : 0);
