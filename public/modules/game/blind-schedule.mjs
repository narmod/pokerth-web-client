// When the blinds rise next and to what, for the badge in the status bar.
// Port of src/gui/qt6-qml/cpp/blindschedule.h and GameHandler::updateBlinds()
// (PokerTH project, Kai Philipp, AGPL-3.0; upstream fe0ee5a0): derived from the
// hand number, the blind of the hand and the settings of the game, so it is also
// right after a rejoin and for spectators.
import { S } from './state.mjs';

/**
 * @param {{ sb:number, hand:number, byTime:boolean, every:number, list:number[], first:number,
 *   after:number, afterValue:number, max:number }} g
 *   list: manual order (empty = always double); after: 1 double, 2 add afterValue,
 *   3 keep the last one; first: the first small blind; max: limit of the engine, half of all chips (0 = unknown)
 * @returns {{ sb:number, steps:number }} the next small blind and the number of
 *   intervals until then; sb 0 = the blinds do not rise any more
 */
export function nextRaise(g) {
  const list = g.list || [], every = Math.max(1, g.every || 1);
  const manual = list.length > 0;
  // The entry of the list which is next: by hands the number of raises so far is
  // known, by time the current blind tells.
  let pos = 0;
  if (manual) {
    if (!g.byTime) pos = Math.floor(Math.max(0, g.hand - 1) / every);
    else {
      const last = list.lastIndexOf(g.sb);
      if (last >= 0) pos = last + 1;
      else if (g.first && g.sb !== g.first) pos = list.length;
    }
  }
  // A raise may leave the blind as it is (an entry equal to the current blind).
  for (let step = 1; step <= list.length + 1; step++, pos++) {
    let v = g.sb;
    if (!manual) v *= 2;
    else if (pos < list.length) v = list[pos];
    else if (g.after === 2) v += g.afterValue || 0;
    else if (g.after !== 3) v *= 2;
    if (g.max > 0) v = Math.min(v, Math.max(g.max, g.sb));
    if (v !== g.sb) return { sb: v, steps: step };
  }
  return { sb: 0, steps: 0 };
}

/** Hands until the first of the next raises: 1 = with the next hand. */
export function handsUntilRaise(every, hand) {
  const n = Math.max(1, every || 1);
  return n - Math.max(0, hand - 1) % n;
}

/**
 * Called with every new hand. Keeps in S what the badge needs:
 * _blindsDue (ms; 0 = unknown or not by time) and _blindsEst (only known roughly).
 * @returns {{ next:number, hands:number, minutes:number }}
 */
export function blindsOfHand(prevSb, now) {
  const byTime = S._raiseMode === 2, every = S._raiseEvery || 0;
  const c = S._blindsClock, hand = S.handNum;
  if (!c || c.gid !== S.gId || hand < c.hand || (hand <= 1 && c.hand !== hand)) {
    // Joined the running game: the time is known from the next raise on.
    const fromStart = hand <= 1;
    S._blindsClock = { gid: S.gId, hand, start: now, raised: fromStart ? now : 0, est: !fromStart };
  } else {
    if (prevSb > 0 && S.smallBlind !== prevSb && c.hand !== hand) {
      // The engine counts whole minutes of the game time from the last raise.
      c.raised = c.est ? now : c.start + Math.floor((now - c.start) / 60000) * 60000;
      if (hand > c.hand + 1) c.est = true;      // hands missed: the raise was one of them
    }
    c.hand = hand;
  }
  const cl = S._blindsClock;
  const n = every > 0 ? nextRaise({
    sb: S.smallBlind, hand, byTime, every, list: S._manualBlinds || [],
    first: (S.games && S.games[S.gId] && S.games[S.gId].smallBlind) || 0,
    after: S._endRaiseMode, afterValue: S._endRaiseValue,
    max: Math.floor((S.seats || []).length * (S.gameStartMoney || 0) / 2),
  }) : { sb: 0, steps: 0 };
  const minutes = n.steps && byTime ? every * n.steps : 0;
  S._blindsDue = minutes && cl.raised ? cl.raised + minutes * 60000 : 0;
  S._blindsEst = !!cl.est;
  return { next: n.sb, minutes, hands: n.steps && !byTime ? handsUntilRaise(every, hand) + (n.steps - 1) * every : 0 };
}
