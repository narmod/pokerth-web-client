#!/usr/bin/env node
// Pacing of a training game: the widget / QML client's formulas (upstream
// 45becb94). Drives the real FakeServer with a recorded clock.
// Run: node scripts/test-offline-pace.mjs
const el = () => ({ style: {}, classList: { add() {}, remove() {}, toggle() {} }, setAttribute() {}, appendChild() {}, addEventListener() {}, querySelectorAll: () => [], querySelector: () => null });
globalThis.window = globalThis; globalThis.addEventListener = globalThis.addEventListener || (() => {});
globalThis.localStorage = { getItem: () => null, setItem() {}, removeItem() {} };
globalThis.document = { ...el(), documentElement: el(), body: el(), head: el(), createElement: el, getElementById: () => null, readyState: 'complete' };
const { FakeServer } = await import('../public/modules/offline/server.mjs');
const { wheelBet } = await import('../public/modules/ui/bet-keypad.mjs');

let fails = 0;
const eq = (a, b, m) => { const ok = JSON.stringify(a) === JSON.stringify(b); if (!ok) fails++; console.log((ok ? 'ok   ' : 'FAIL ') + m + (ok ? '' : ' — got ' + JSON.stringify(a) + ', want ' + JSON.stringify(b))); };

function rig(speed) {
  let now = 0; const q = [];
  const srv = new FakeServer({ deliver() {}, me: { name: 'Me' }, rng: () => 0.5, pace: (fn, ms) => q.push({ at: now + (ms || 0), fn, i: q.length }) });
  const out = [];
  srv._send = (name) => out.push({ name, at: now });
  srv.cfg.guiSpeed = speed; srv.meId = 1; srv.gameId = 1;
  const acts = [];
  srv.table = { act: (id) => acts.push({ id, at: now }), nextHand: () => out.push({ name: 'next', at: now }), players: [], h: {} };
  srv.players = []; srv.botCfg = {}; srv._reactBotTurn = srv._reactShowdown = srv._react = () => {};
  const run = () => { while (q.length) { q.sort((a, b) => a.at - b.at || a.i - b.i); const e = q.shift(); now = e.at; e.fn(); } };
  return { srv, out, acts, run, t: () => now };
}
const act = { type: 'actionDone', playerId: 2, gameState: 'preflop', action: 'call' };

for (const speed of [4, 9]) {
  const g = (11 - speed) * 10;
  let r = rig(speed);
  r.srv._onEngine(act); r.srv._onEngine({ type: 'dealFlop', cards: [1, 2, 3] });
  r.srv._onEngine({ type: 'turn', playerId: 1, gameState: 'flop', legal: {} }); r.srv._clearHumanTimer(); r.run();
  const at = n => (r.out.find(o => o.name === n) || {}).at;
  eq(at('DealFlop'), 35 * g, 'speed ' + speed + ': flop shown 10g + 25g after the last action');
  eq(at('PlayersTurn'), 64 * g, 'speed ' + speed + ': next player 10g + 50g + 4g');

  r = rig(speed);
  r.srv._onEngine(act); r.srv._onEngine({ type: 'turn', playerId: 1, gameState: 'preflop', legal: {} }); r.srv._clearHumanTimer(); r.run();
  eq(r.out.find(o => o.name === 'PlayersTurn').at, 10 * g, 'speed ' + speed + ': same round, 10g');

  r = rig(speed);
  r.srv._onEngine(act);
  r.srv._onEngine({ type: 'dealFlop', cards: [1, 2, 3], runOut: true });
  r.srv._onEngine({ type: 'dealTurn', card: 4, runOut: true });
  r.srv._onEngine({ type: 'dealRiver', card: 5, runOut: true });
  r.srv._onEngine({ type: 'showdown', results: [], board: [], runOut: true });
  r.srv._onEngine({ type: 'handComplete' }); r.run();
  eq(r.out.map(o => o.name), ['PlayersActionDone', 'DealFlop', 'DealTurn', 'DealRiver', 'EndOfHandShow', 'next'], 'speed ' + speed + ': all-in, everything in order');
  const o = Object.fromEntries(r.out.map(x => [x.name, x.at]));
  eq([o.DealFlop, o.DealTurn, o.DealRiver, o.EndOfHandShow], [35 * g, 80 * g, 115 * g, 157 * g], 'speed ' + speed + ': all-in, card by card');
  eq(o.next - o.EndOfHandShow, Math.max(96 * g, 760), 'speed ' + speed + ': next hand 96g after the showdown');
}
{ // the player left: nothing is sent to the next game
  const r = rig(4);
  r.srv._onEngine(act); r.srv._onEngine({ type: 'dealFlop', cards: [1, 2, 3] });
  r.srv.table = { other: true }; r.run();
  eq(r.out.map(o => o.name), ['PlayersActionDone'], 'a new table never gets the old one\'s cards');
}
// Mouse wheel (BetWheel.qml)
eq(wheelBet(100, 1, 100, 5000, 50), 150, 'wheel: up half a big blind');
eq(wheelBet(130, 1, 100, 5000, 50), 150, 'wheel: snaps to a whole step going up');
eq(wheelBet(130, -1, 100, 5000, 50), 100, 'wheel: snaps to a whole step going down');
eq(wheelBet(4990, 1, 100, 4990, 50), 4990, 'wheel: the all-in is kept exactly');
eq(wheelBet(4980, 1, 100, 4990, 50), 4990, 'wheel: the all-in is reached exactly');
eq(wheelBet(110, -3, 100, 4990, 50), 100, 'wheel: never below the minimum');
console.log(fails ? '\nFAIL ' + fails : '\nALL OK'); process.exit(fails ? 1 : 0);
