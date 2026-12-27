// My finishing place, by the server's own rule (ServerGame::UpdateRankingMap,
// RemoveDisconnectedPlayers): decided once, at the end of the hand that put me out.
//  · N = players the server dealt in: seatStates of HandStart, « NoMoney » = already out;
//  · out this hand = no chips left, or left the table for good (their chips go);
//  · out in the same hand: the bigger stack at the start of the hand ranks better,
//    the same stack shares the place.
// Before 2.1.12-web.39 the Ace compared the stacks once a second: chips just
// posted or pushed all-in read as « out », players who had left with chips still
// counted as in the game, and the place of an earlier game could be told again.
import { S } from './state.mjs';

const NO_MONEY = 2;     // NetPlayerState
const LEFT_ERROR = 2;   // GamePlayerLeftReason: connection lost, may come back

/**
 * @param {{ me:boolean, start:number, money:number, left:boolean, lost:boolean }[]} players
 *   dealt in this hand; left = gone for good, lost = connection lost
 * @returns {number} my place, 0 while I am still in (or was not dealt in)
 */
export function placeAtHandEnd(players) {
  const me = players.find((p) => p.me);
  if (!me) return 0;
  // one connected player left with chips: the server does not wait for the offline ones
  const last = players.filter((p) => p.money > 0 && !p.left && !p.lost).length === 1;
  const out = players.filter((p) => p.money <= 0 || p.left || (last && p.lost));
  if (me.money > 0) return players.length > 1 && out.length === players.length - 1 ? 1 : 0;   // the last one: won
  return players.length - out.filter((p) => p.start < me.start).length;
}

let dealt = null;       // { gid, idx: [seat indexes dealt in], start: [stack by seat index] }

/** HandStart: who is dealt in (S._seatStackAtHandStart = stacks before the blinds). */
export function placeHandStart(states) {
  const st = S._seatStackAtHandStart || {}, known = Array.isArray(states) && states.length === S.seats.length;
  const start = S.seats.map((p) => +st[p] || 0);
  dealt = { gid: S.gId, start, idx: S.seats.map((p, i) => i).filter((i) => (known ? Number(states[i]) !== NO_MONEY : start[i] > 0)) };
  if (S._myPlace && S._myPlace.gid !== S.gId) S._myPlace = null;
}
/** End of a hand, stacks up to date. Seats are kept by index: an id may change (PlayerIdChanged). */
export function placeHandEnd() {
  const d = dealt; dealt = null;
  if (!d || d.gid !== S.gId || S._amSpectator || (S._myPlace && S._myPlace.gid === S.gId)) return;
  const place = placeAtHandEnd(d.idx.map((i) => {
    const pid = S.seats[i], q = S.seatData[pid] || {};
    return { me: pid === S.myId, start: d.start[i], money: +q.money || 0, left: !!q.gone && q.leftWhy !== LEFT_ERROR, lost: !!q.gone && q.leftWhy === LEFT_ERROR };
  }));
  if (place) S._myPlace = { gid: S.gId, place };
}
/** EndOfGame names the winner (told already, unless the last hand was missed). */
export function placeWinner(pid) {
  if (pid && pid === S.myId && !S._amSpectator) S._myPlace = { gid: S.gId, place: 1 };
}
