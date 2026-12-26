// ═══════════════════════════════════════════════════════════════════
// classic/geometry.mjs — geometry and small rules of the "Classic" table,
// free of any DOM (tested by scripts/test-classic.mjs).
//
// Port of GameTableWindow.qml, SeatBox.qml, ClassicCard.qml, TimeoutBar.qml
// and tablelogic.js (src/gui/qt6-qml/classic/) of the official PokerTH client,
// which are themselves the widget client's gametable.ui.
// PokerTH — © the PokerTH project; Classic mode of the QML client by
// Kai Philipp (sp0ck), https://github.com/pokerth/pokerth — AGPL-3.0.
// ═══════════════════════════════════════════════════════════════════
export const BASE_W = 1024, BASE_H = 602, MENU_H = 19;

// Seats 0–2, 8, 9 are bottom seats (name at the bottom), 3–7 top seats.
export const SEAT_POS = [[416, 249], [209, 249], [2, 213], [2, 36], [209, 0],
                         [416, 0], [623, 0], [832, 36], [832, 213], [623, 249]];
// Share of the extra window space each seat takes.
export const SEAT_FX = [0.5, 0.25, 0, 0, 0.25, 0.5, 0.75, 1, 1, 0.75];
export const SEAT_FY = [1, 1, 2 / 3, 1 / 3, 0, 0, 0, 1 / 3, 2 / 3, 1];
export const isBottomSeat = (i) => i <= 2 || i >= 8;

// Styles of a fixed size (the seats are painted on the picture) are 21 px lower
// (FixedWindowHeight 600 less the menu bar): everything moves up a little and
// nothing is spread. 0 = 602 px, 1 = 581 px.
export function squeeze(st) {
  if (!st || !st._fixed) return 0;
  const base = Math.max(581, Math.min(602, (parseInt(st.FixedWindowHeight, 10) || 621) - 19));
  return (602 - base) / 21;
}
const SEAT_DY = [-11, -11, -7, -4, 0, 0, 0, -4, -7, -11];

// Uniform scale; what is left over is spread between the seats, the board and
// the controls stay centred, the tool boxes go to the bottom corners.
export function layout(w, h, st) {
  const q = squeeze(st), H = BASE_H - Math.round(21 * q), free = !(st && st._fixed);
  const scale = Math.max(0.3, Math.min(w / BASE_W, h / H));
  const ex = free ? Math.max(0, Math.floor(w / scale - BASE_W)) : 0;
  const ey = free ? Math.max(0, Math.floor(h / scale - H)) : 0;
  return {
    scale, ex, ey, w: BASE_W + ex, h: H + ey,
    seats: SEAT_POS.map((p, i) => [p[0] + Math.round(ex * SEAT_FX[i]), p[1] + Math.round(ey * SEAT_FY[i]) + Math.round(SEAT_DY[i] * q)]),
    boardX: Math.round(ex * 0.5), boardY: Math.round(ey * 0.5) + Math.round(-5 * q),
    ctrlX: Math.round(ex * 0.5), ctrlY: ey + Math.round(-11 * q), toolY: ey + Math.round(-21 * q), rightX: ex,
  };
}

// gameTableImpl::refreshButton(): with two players left the dealer has the
// small blind and shows the dealer puck.
export function puckOf(isDealer, isSb, isBb, activePlayers, showBlinds) {
  if (activePlayers > 2) {
    if (isDealer) return 'DealerPuck';
    if (isSb) return showBlinds ? 'SmallBlindPuck' : '';
  } else if (isDealer || isSb) return 'DealerPuck';
  return isBb && showBlinds ? 'BigBlindPuck' : '';
}

// MyCardsPixmapLabel::startFlipCards / startFadeOut, frames of 40 ms.
export function flipTimes(speed) {
  if (speed >= 11) return null;
  const step = speed <= 4 ? 0.1 : speed <= 6 ? 0.2 : speed <= 8 ? 0.25 : 0.5;
  return { shut: Math.ceil(0.9 / step) * 40, open: Math.ceil(0.95 / step) * 40 };
}
export function fadeTime(speed) {
  if (speed >= 11) return 0;
  return Math.round(0.75 / (speed <= 4 ? 0.01 : speed <= 7 ? 0.02 : 0.04)) * 40;
}
// dealFlopCards / dealTurnCards / dealRiverCards: laid face down one by one,
// then turned over one by one.
export function dealTimes(slot, speed) {
  const d = (11 - speed) * 50, k = slot < 3 ? slot : 0;
  return { back: k * d, flip: (slot < 3 ? 3 + k : 1) * d };
}

// MyTimeoutLabel: nothing for 3 s, then 52 px shrinking to 0. -1 = not drawn.
export function timeoutWidth(elapsedMs, seconds) {
  if (seconds < 4 || elapsedMs < 3000) return -1;
  const w = 52 - Math.floor((elapsedMs - 3000) * 52 / ((seconds - 3) * 1000));
  return w > 0 ? w : -1;
}

// The five cards that make the best hand. `strength(cards)`: lower is better
// (_pheStrength). null when it cannot tell.
export function bestFive(cards, strength) {
  const n = cards.length;
  if (n < 5) return null;
  let best = null, bs = Infinity;
  for (let a = 0; a < n - 4; a++) for (let b = a + 1; b < n - 3; b++) for (let c = b + 1; c < n - 2; c++)
    for (let d = c + 1; d < n - 1; d++) for (let e = d + 1; e < n; e++) {
      const five = [cards[a], cards[b], cards[c], cards[d], cards[e]];
      const s = strength(five);
      if (typeof s !== 'number') return null;
      if (s < bs) { bs = s; best = five; }
    }
  return best;
}

// ── Lobby (LobbyDialog.qml) ────────────────────────────────────────────────
// Columns: name, players, state, type, password, time.
const KEYS = [(g) => String(g.name || '').toLowerCase(), (g) => (g.players | 0) * 1000 + (g.maxPlayers | 0), (g) => (g.mode === 2 ? 1 : 0),
              (g) => g.type | 0, (g) => (g.priv ? 1 : 0), (g) => g.timeout | 0];
export function sortGames(list, col, asc) {
  const k = KEYS[col] || KEYS[0];
  return list.sort((a, b) => { const x = k(a), y = k(b), r = x < y ? -1 : x > y ? 1 : 0; return asc ? r : -r; });
}
// The font grows with the window: 13 px at 875 × 570, 20 px at most.
export const lobbyFont = (w, h) => Math.max(13, Math.min(20, Math.round(13 * Math.sqrt(Math.min(w / 875, h / 570)))));
