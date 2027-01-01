// Dealing animation: the hole cards fly face down from the community cards to
// the seats. It began here (animateCardDeal); the official client took it over
// with a better choreography, and this is that one: DealCardFx.qml of the
// PokerTH project, Kai Philipp (sp0ck), AGPL-3.0 (upstream 4f775334, b47297a2,
// a286b5f9). Two rounds, one card after the other from the player after the
// dealer; a card shows at a seat only once it has landed, and my own turn over
// then. The game does not wait: whoever acts, and I when it is my turn, has the
// cards at once.
// Our first style is still there as an option (pth_deal_old): every hand shows
// at once and small cards fly over the seats, for show only.
import { S } from '../game/state.mjs';

const STEP = 150, FLIGHT = 450, UNIT = 70;   // UNIT: pacing unit of the default game speed
const LEAD = 200;                            // the seats are laid out until then
let run = null;                              // { list, dealt: {pid: n}, timers, els }

/** Order of the flights: two rounds, first the player after the dealer. */
export function dealOrder(seats, dealerPid, served) {
  const d = Math.max(0, seats.indexOf(dealerPid)), order = [];
  for (let k = 1; k <= seats.length; k++) {
    const pid = seats[(d + k) % seats.length];
    if (served(pid)) order.push(pid);
  }
  return [0, 1].flatMap((card) => order.map((pid) => ({ pid, card })));
}

/** 1 = network pace; local games deal faster above the default speed; 0 = none. */
export function dealPace(offline, guiSpeed) {
  if (!offline) return 1;
  const speed = Math.max(1, Math.min(11, guiSpeed || 4));
  return Math.min(1, (11 - speed) * 10 / UNIT);
}

const served = (pid) => {
  const sd = S.seatData[pid];
  return !!sd && !sd.gone && sd.active !== false && !(sd.money != null && sd.money <= 0);
};
const enabled = () => {
  if (window._classicOn || document.hidden) return false;   // the widget client has none
  // Advanced option (default on, asked for on the forum); the admin's switch goes first.
  try {
    if (window._pthFeatureOff && window._pthFeatureOff.deal_anim) return false;
    if (localStorage.getItem('pth_deal_anim') === '0') return false;
    if (window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches) return false;
  } catch (e) {}
  return true;
};
const onTable = () => { const g = document.getElementById('s-game'); return !g || g.classList.contains('active'); };
const cardAt = (pid, card) => document.querySelectorAll('#g-seats .seat[data-pid="' + pid + '"] .seat-holecards > .pk')[card] || null;

// Rules instead of classes: the renderer replaces the seats at every update.
function hide() {
  let st = document.getElementById('deal-fx-css');
  if (!st) { if (!run) return; st = document.createElement('style'); st.id = 'deal-fx-css'; document.head.appendChild(st); }
  let css = '';
  if (run) for (const pid in run.dealt) {
    if (run.dealt[pid] > 1) continue;
    css += '#g-seats .seat[data-pid="' + pid + '"] .seat-holecards>.pk' + (run.dealt[pid] ? '~.pk' : '') + '{visibility:hidden!important}';
  }
  st.textContent = css;
}
const later = (fn, ms) => { run.timers.push(setTimeout(fn, ms)); };

/** All cards at once: the hand goes on, the table is left… */
export function dealFinish() {
  if (!run) return;
  run.timers.forEach(clearTimeout);
  run.els.forEach((e) => e.remove());
  run = null;
  hide();
}
/** This player acts: his cards are there. */
export function dealCatchUp(pid) {
  if (!run || !(pid in run.dealt) || run.dealt[pid] > 1) return;
  run.dealt[pid] = 2;
  run.els.forEach((e) => { if (e._pid === pid) { e.remove(); run.els.delete(e); } });
  hide();
}

function place(pid, card) {
  const pk = cardAt(pid, card), r = pk && pk.getBoundingClientRect();
  if (r && r.width > 4) return { pk, x: r.left + r.width / 2, y: r.top + r.height / 2, w: pk.offsetWidth, k: r.width / (pk.offsetWidth || r.width), h: pk.offsetHeight };
  // A table style without cards at the seats: the middle of the seat, as before.
  const i = (S._lastPixPids || []).indexOf(pid), p = i >= 0 && S._lastPixPos[i];
  return p ? { pk: null, x: p.left, y: p.top, w: 26, h: 37, k: 1 } : null;
}

function takeOff(f, pace) {
  if (!enabled() || !onTable()) { dealFinish(); return; }
  if (run.dealt[f.pid] > f.card) return;
  const to = place(f.pid, f.card), me = place(S.myId, 0);
  const comm = document.getElementById('g-comm'), c = comm && comm.getBoundingClientRect();
  const from = c && c.width > 10 ? { x: c.left + c.width / 2, y: c.top + c.height / 2 } : S._potCenter;
  const land = () => {
    if (run.dealt[f.pid] <= f.card) run.dealt[f.pid] = f.card + 1;
    hide();
  };
  if (!to || !from || !from.x) { land(); return; }
  // The size of my own cards, down to the size at the seat on the last part of
  // the way. While watching: that of the community cards.
  const own = me && me.pk ? me : null, one = comm && comm.children[0];
  const W = own ? own.w * own.k : Math.max(to.w * to.k, one ? one.getBoundingClientRect().width * 0.85 : 0);
  const el = document.createElement('div');
  el.className = 'fly-card' + (f.pid === S.myId ? ' mine' : '');
  el._pid = f.pid;
  el.style.width = W + 'px';
  el.style.height = W * to.h / to.w + 'px';
  const tilt = Math.random() * 16 - 8, ms = Math.round(FLIGHT * pace), N = 12, frames = [];
  for (let i = 0; i <= N; i++) {
    const q = i / N, p = q * (2 - q);        // OutQuad
    const w = W + (to.w * to.k - W) * Math.max(0, (p - 0.7) / 0.3);
    frames.push({ transform: 'translate(' + (from.x + (to.x - from.x) * p).toFixed(1) + 'px,' + (from.y + (to.y - from.y) * p).toFixed(1)
      + 'px) translate(-50%,-50%) rotate(' + (tilt * (1 - p)).toFixed(2) + 'deg) scale(' + (w / W).toFixed(4) + ')' });
  }
  const last = frames[N].transform;
  el.style.transform = frames[0].transform;
  // In the layer of the table: windows and panels stay above.
  (document.getElementById('g-table-zone') || document.body).appendChild(el);
  run.els.add(el);
  if (el.animate) el.animate(frames, { duration: ms, fill: 'forwards' });
  const gone = () => { el.remove(); if (run) run.els.delete(el); };
  later(() => {
    let flip = false;
    try { flip = f.pid === S.myId && !!to.pk && !!el.animate && window._advGet('anim_cards', true) && !(cardAt(f.pid, f.card) || to.pk).classList.contains('back'); } catch (e) {}
    if (!flip) { land(); gone(); return; }
    // My card: the back turns away, then the face appears.
    el.animate([{ transform: last }, { transform: last + ' scaleX(0)' }], { duration: 170, easing: 'cubic-bezier(.11,0,.5,0)', fill: 'forwards' });
    later(() => {
      land(); gone();
      const pk = cardAt(f.pid, f.card);
      if (pk && pk.animate) pk.animate([{ transform: 'scaleX(0)' }, { transform: 'scaleX(1)' }], { duration: 300, easing: 'cubic-bezier(.34,1.38,.64,1)' });
    }, 170);
  }, ms);
}

const old = () => { try { return localStorage.getItem('pth_deal_old') === '1'; } catch (e) { return false; } };
/** The first style: nothing is hidden, 26 × 37 px cards from the pot to the seats. */
function dealLight() {
  const { x: cx, y: cy } = S._potCenter || {}, pids = S._lastPixPids || [], pos = S._lastPixPos || [];
  const to = pids.map((pid, i) => ({ pid, p: pos[i] })).filter((t) => t.p && served(t.pid));
  if (!cx || !to.length) { dealFinish(); return; }
  [...to, ...to].forEach((t, i) => later(() => {
    if (!enabled() || !onTable()) { dealFinish(); return; }
    const el = document.createElement('div'), at = (x, y, tf) => { el.style.left = (x - 13) + 'px'; el.style.top = (y - 18) + 'px'; el.style.transform = tf; };
    el.className = 'fly-card light' + (t.pid === S.myId ? ' mine' : '');
    at(cx, cy, 'rotate(' + (Math.random() * 16 - 8) + 'deg) scale(0.7)');
    (document.getElementById('g-table-zone') || document.body).appendChild(el);
    run.els.add(el);
    requestAnimationFrame(() => at(t.p.left, t.p.top, 'rotate(0deg) scale(1)'));
    later(() => { el.style.opacity = '0'; }, 380);
    later(() => { el.remove(); if (run) run.els.delete(el); }, 580);
  }, i * 180));
  later(dealFinish, to.length * 360 + 600);
}

/** At the start of a hand, right after the seats have been drawn. */
export function animateCardDeal() {
  dealFinish();
  if (!enabled() || !onTable()) return;
  if (old()) { run = { dealt: {}, timers: [], els: new Set() }; later(dealLight, LEAD); return; }
  const pace = dealPace(!!window._offlineMode, window.PokerOffline && window.PokerOffline.getSpeed && window.PokerOffline.getSpeed());
  const list = dealOrder(S.seats || [], S.dealerPid, served);
  if (!pace || !list.length) return;
  run = { dealt: {}, timers: [], els: new Set() };
  list.forEach((f) => { run.dealt[f.pid] = 0; });
  hide();
  list.forEach((f, i) => later(() => takeOff(f, pace), LEAD + Math.round(i * STEP * pace)));
  later(dealFinish, LEAD + Math.round((list.length * STEP + FLIGHT) * pace) + 700);
}

if (typeof document !== 'undefined' && document.addEventListener)
  document.addEventListener('visibilitychange', () => { if (document.hidden) dealFinish(); });
Object.assign(window, { animateCardDeal, dealFinish, dealCatchUp });
