#!/usr/bin/env node
// My finishing place (modules/game/rank-place.mjs) against a port of the server's
// ServerGame::RemoveDisconnectedPlayers + UpdateRankingMap. Run: npm run test:rank-place
globalThis.window = globalThis;
const { S } = await import('../public/modules/game/state.mjs');
const R = await import('../public/modules/game/rank-place.mjs');
let pass = 0, fail = 0;
const ok = (c, m) => { if (c) { pass++; console.log('  ✓ ' + m); } else { fail++; console.log('  ✗ ' + m); } };

/** The C++ rule, line by line. Returns { id: place } for those who go out now, and the winner. */
function server(active, isOnline, isLost) {
  const connected = active.filter((p) => p.cash > 0 && isOnline(p)).length;
  for (const p of active) if (!isOnline(p) && (!isLost(p) || connected === 1)) p.cash = 0;
  const place = {};
  let rank = active.length, n = 0;
  const gone = active.filter((p) => p.cash < 1).sort((a, b) => a.start - b.start);
  gone.forEach((p, i) => { place[p.id] = rank; n++; if (gone[i + 1] && p.start < gone[i + 1].start) { rank -= n; n = 0; } });
  const left = active.filter((p) => p.cash > 0);
  if (left.length === 1) place[left[0].id] = 1;
  return place;
}

const P = (start, money, o = {}) => ({ me: false, start, money, left: false, lost: false, ...o });
const me = (start, money) => P(start, money, { me: true });
ok(R.placeAtHandEnd([me(500, 0), P(3000, 3500), P(2000, 2000)]) === 3, 'out with two players left: 3rd');
ok(R.placeAtHandEnd([me(500, 0), P(3000, 3520), P(20, 0)]) === 2, 'two out in the same hand, mine was the bigger stack: 2nd');
ok(R.placeAtHandEnd([me(20, 0), P(3000, 3520), P(500, 0)]) === 3, '… mine was the smaller one: 3rd');
ok(R.placeAtHandEnd([me(500, 0), P(3000, 4000), P(500, 0)]) === 3, '… the same stack: shared');
ok(R.placeAtHandEnd([me(500, 0), P(3000, 3500), P(100, 100, { left: true })]) === 2, 'a player who left with chips goes out before me');
ok(R.placeAtHandEnd([me(500, 0), P(3000, 3500), P(100, 100, { lost: true }), P(900, 900)]) === 4, 'a lost connection still counts as in the game');
ok(R.placeAtHandEnd([me(500, 40), P(3000, 3460)]) === 0, 'still in: nothing decided');
ok(R.placeAtHandEnd([me(500, 3500), P(3000, 0), P(900, 900, { left: true })]) === 1, 'the others out or gone: 1st at once, before the end-of-game message');

// through the state, whole games, seat states of every hand
let seed = 7; const rnd = (n) => { seed = (seed * 1103515245 + 12345) & 0x7fffffff; return seed % n; };
let games = 0, bad = 0, wins = 0, sharedHands = 0;
for (let g = 1; g <= 4000; g++) {
  const n = 2 + rnd(9), ids = Array.from({ length: n }, (_, i) => 100 + i), mine = ids[rnd(n)];
  const pl = ids.map((id) => ({ id, cash: 1000, on: true, dead: false, lost: false }));
  Object.assign(S, { gId: g, myId: mine, seats: ids.slice(), seatData: Object.fromEntries(ids.map((i) => [i, { money: 1000 }])), _amSpectator: false, _myPlace: null });
  let truth = 0;
  for (let h = 0; h < 300 && !truth; h++) {
    const act = pl.filter((p) => !p.dead); if (act.length < 2) break;
    act.forEach((p) => { p.start = p.cash; });
    S._seatStackAtHandStart = Object.fromEntries(ids.map((i) => [i, S.seatData[i].money]));
    R.placeHandStart(pl.map((p) => (p.dead ? 2 : p.on ? 0 : 1)));
    for (const p of act) if (p.id !== mine && p.on && !rnd(25)) { p.on = false; p.lost = !rnd(3); Object.assign(S.seatData[p.id], { gone: true, leftWhy: p.lost ? 2 : 0 }); }
    const w = act[rnd(act.length)]; let pot = 0;
    for (const p of act) if (p !== w && rnd(3)) { const b = Math.min(p.cash, w.start, rnd(3) ? 100 * (1 + rnd(6)) : 1e9); p.cash -= b; pot += b; }
    w.cash += pot;
    act.forEach((p) => { S.seatData[p.id].money = p.cash; });     // the results come before the server drops the players who left
    const r = server(act, (p) => p.on, (p) => p.lost);
    if (act.filter((p) => p.cash < 1).length > 1) sharedHands++;
    act.forEach((p) => { if (p.cash < 1) p.dead = true; });
    R.placeHandEnd();
    truth = r[mine] || 0;
  }
  if (truth) { games++; if (truth === 1) wins++; if (!S._myPlace || S._myPlace.place !== truth) bad++; }
}
ok(games > 3900 && wins > 200 && sharedHands > 500 && bad === 0, `${games} games as the server ranks them (${wins} won, ${sharedHands} hands with several players out): ${bad} differ`);

// the reported cases
Object.assign(S, { gId: 9001, myId: 1, seats: [1, 2, 3, 4], _myPlace: null, _seatStackAtHandStart: { 1: 100, 2: 3000, 3: 3000, 4: 3000 }, seatData: { 1: { money: 0, bet: 100 }, 2: { money: 3000 }, 3: { money: 3000 }, 4: { money: 3000 } } });
R.placeHandStart([0, 0, 0, 0]);
ok(!S._myPlace, 'all my chips posted as blind: not out');
S.seatData[1].money = 300; R.placeHandEnd(); ok(!S._myPlace, '… and the hand won: still nothing');
R.placeWinner(1); ok(S._myPlace.place === 1, 'then the game won: 1st, not 4th');
S.gId = 9002; R.placeHandStart([0, 0, 0, 0]); ok(!S._myPlace, 'the next game starts without the place of the last one');
S.seats[1] = 77; S.seatData[77] = { money: 9000 }; delete S.seatData[2]; S.seatData[1].money = 0; S._amSpectator = true; R.placeHandEnd(); ok(!S._myPlace, 'a spectator has no place');
S._amSpectator = false; S._seatStackAtHandStart = { 1: 5, 77: 9, 3: 9, 4: 9 }; R.placeHandStart([0, 0, 2, 2]); S.seats[1] = 78; S.seatData[78] = { money: 14 }; R.placeHandEnd();
ok(S._myPlace && S._myPlace.place === 2, 'an id changed during the hand (reconnection): same seat, 2nd');
console.log(`\n${pass} passed, ${fail} failed`);
process.exit(fail ? 1 : 0);
