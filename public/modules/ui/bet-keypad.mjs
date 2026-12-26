// ═══════════════════════════════════════════════════════════════════
// Bet keypad — web-only addition on top of the QML GameActionBar.
//
// On touch devices the OS keyboard is a poor fit for the bet field: it
// covers half of the table, it pushes the whole layout up on iOS, and a
// 24 px field is well below the 44/48 px touch target guidelines. This
// module replaces it with an in-bar keypad: the field goes readonly with
// inputmode="none" so the OS keyboard is never summoned, and the digits
// are entered from a grid that takes the place of the middle and action
// rows — same overall height, so the table above never reflows.
//
// The keypad is ADDITIVE: the slider, the quick-bet buttons and the
// regular field all keep working exactly as before. Validating simply
// writes the amount into #raise-amt and calls App.doRaise(), so every
// existing guard (clamp, guard_raise, all-in routing) still applies.
//
// Also hosts the QML raise-step helpers, used by the slider in
// action-bar.mjs (see raiseStepFor / roundedRaiseAmount in
// src/gui/qt6-qml/components/GameActionBar.qml).
// ═══════════════════════════════════════════════════════════════════
import { S } from '../game/state.mjs';
import { t } from '../i18n.mjs';
import { fmtChips, fmtBetExact, betBB, betChipsToText, betTextToChips, setBetField, readBetField } from './fmt.mjs';

// ─── QML parity helpers (GameActionBar.qml) ────────────────────────
// Slider granularity by stack size. Without it the web slider ran on
// step=1, which made a precise amount impossible to reach with a finger
// on a 4 px track — and diverged from the desktop client.
function raiseStepFor(maximum) {
  if (maximum <= 1000)   return 10;
  if (maximum <= 10000)  return 50;
  if (maximum <= 100000) return 500;
  return 5000;
}

// Floor to the step, with the maximum kept exact so the top of the
// slider is always a true all-in. Applied to the SLIDER only — typing in
// the field or on the keypad stays accurate to the chip.
// In BB entry mode the step is half a big blind (= the small blind), passed
// in by the caller; otherwise the QML step for the stack.
function roundedRaiseAmount(amount, min, max, step) {
  if (!Number.isFinite(amount)) return min;
  if (amount >= max) return max;
  const st = (step > 0) ? step : raiseStepFor(max);
  return Math.max(min, Math.floor(amount / st) * st);
}

// Slider step for the current bar: half a BB when bets are entered in BB,
// the QML step otherwise.
function betStepFor(maximum) {
  const bb = betBB();
  return bb ? bb / 2 : raiseStepFor(maximum);
}

// Mouse wheel over the bet slider or field (port of BetWheel.qml, upstream
// aa979957 + 0a5a7c0c): one notch = half a big blind, snapped to whole steps,
// kept within [min, max] with the all-in reached exactly.
function wheelBet(value, steps, min, max, smallBlind) {
  const st = Math.max(1, Math.round(smallBlind || 0));
  let v = value;
  if (steps > 0) {
    if (v >= max) return max;
    v = (Math.floor(v / st) + steps) * st;
  } else if (steps < 0) {
    v = (Math.ceil(v / st) + steps) * st;
  }
  return Math.max(min, Math.min(max, v));
}

// ─── State ─────────────────────────────────────────────────────────
let _buf   = '';     // digits typed so far
let _fresh = true;   // true until the first keypress: it replaces, not appends
let _min   = 0;
let _max   = 0;
let _keyH  = null;   // physical-keyboard handler while the keypad is open
let _open  = false;  // guard: close() must be a no-op when nothing is open
let _float = false;  // fine-pointer mode: keypad floats OVER the bar, rows stay
let _outH  = null;   // outside-click handler while floating

function _actionGrid() { return document.querySelector('#g-actions .action-grid'); }
function _field()      { return document.getElementById('raise-amt'); }

// True when the pointer is coarse: the field then goes readonly and a tap
// opens the keypad instead of the OS keyboard.
function isCoarsePointer() {
  try { return !!(window.matchMedia && window.matchMedia('(pointer: coarse)').matches); }
  catch (e) { return false; }
}

// True when a keypad makes sense at all — coarse pointers, but also
// touch-capable desktops, where the field keeps its physical keyboard and
// the keypad is reached through the small keypad button next to it.
function keypadAvailable() {
  if (isCoarsePointer()) return true;
  try { return (navigator.maxTouchPoints || 0) > 0; } catch (e) { return false; }
}

// ─── Quick picks (4th column) ──────────────────────────────────────
// 1/2 and Pot are read back from the existing quick-bet buttons rather
// than recomputed, so the two paths can never disagree on the amount.
function _quickPicks(min, max) {
  const picks = [{ label: 'Min', value: min }];
  const btns  = document.querySelectorAll('#g-actions .pct-row .btn-pct');
  const want  = [{ i: 1, label: '1/2' }, { i: 2, label: 'Pot' }];
  for (let k = 0; k < want.length; k++) {
    const b = btns[want[k].i];
    if (!b) continue;
    const m = /setPct\((\d+)\)/.exec(b.getAttribute('onclick') || '');
    if (m) picks.push({ label: want[k].label, value: Math.max(min, Math.min(parseInt(m[1], 10), max)) });
  }
  // All-In n'est PAS une mise rapide : dans la barre c'est un bouton d'action
  // a part entiere (.btn-allin), avec sa propre couleur et sa propre image de
  // theme. Il porte donc ses vraies classes ici aussi, au lieu du vert des
  // mises rapides que portent Min / 1-2 / Pot.
  picks.push({ label: window.pkTerm ? window.pkTerm('allin') : 'All-In', value: max, cls: 'btn-action btn-allin' });
  return picks;
}

function _esc(s) {
  return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
}

// ─── Rendering ─────────────────────────────────────────────────────
function _html(min, max) {
  const picks = _quickPicks(min, max);
  const _bb   = betBB();
  const rows  = [['1', '2', '3'], ['4', '5', '6'], ['7', '8', '9']];
  let g = '';
  for (let r = 0; r < 3; r++) {
    for (let c = 0; c < 3; c++) g += '<button type="button" class="kp-k" data-k="' + rows[r][c] + '">' + rows[r][c] + '</button>';
    g += _pickBtn(picks[r]);
  }
  g += '<button type="button" class="kp-k kp-del" data-del="1" aria-label="' + _esc(t('delete')) + '">\u232b</button>'
     + '<button type="button" class="kp-k" data-k="0">0</button>'
     + (_bb
        ? '<button type="button" class="kp-k kp-dec" data-k=".">' + _decSep() + '</button>'
        : '<button type="button" class="kp-k" data-k="00">00</button>')
     + _pickBtn(picks[3]);
  const raiseWord = window.pkTerm ? window.pkTerm(S.highestBet > 0 ? 'raise' : 'bet') : 'Raise';
  return '<div class="bet-keypad" id="bet-keypad" role="group" aria-label="' + _esc(t('betKeypad')) + '">'
    + '<div class="kp-head">'
    +   '<span class="kp-amt" id="kp-amt"></span>'
    +   '<span class="kp-range">\u2265 ' + _fmtExact(min) + ' \u00b7 \u2264 ' + _fmtExact(max) + '</span>'
    + '</div>'
    + '<div class="kp-grid" id="kp-grid">' + g + '</div>'
    + '<div class="kp-foot">'
    // Les deux boutons du pied portent les VRAIES classes de la barre
    // (.btn-action / .btn-raise) : ils heritent ainsi de la forme, des
    // couleurs et des images de boutons du theme en vigueur, sans
    // qu'aucune regle n'ait a etre dupliquee ici.
    +   '<button type="button" class="btn-action kp-cancel" id="kp-cancel">' + _esc(t('cancelBtn')) + '</button>'
    +   '<button type="button" class="btn-action btn-raise kp-ok" id="kp-ok">' + raiseWord + ' <b id="kp-ok-amt"></b></button>'
    + '</div>'
    + '</div>';
}

// Decimal separator shown on the keypad (BB mode): comma except in English.
function _decSep() {
  try { return (window._lang === 'en') ? '.' : ','; } catch (e) { return ','; }
}

// Exact amount for the keypad (fmt.mjs fmtBetExact).
const _fmtExact = fmtBetExact;

function _pickBtn(p) {
  if (!p) return '<span></span>';
  return '<button type="button" class="kp-s' + (p.cls ? ' ' + p.cls : '') + '" data-set="' + p.value + '">'
    + _esc(p.label) + '</button>';
}

// The buffer holds what was typed: chips, or BB with a « . » decimal point
// in BB mode. _value() is always in chips.
function _value() {
  const n = betBB() ? betTextToChips(_buf, _min, _max) : parseInt(_buf || '', 10);
  return Number.isFinite(n) ? n : 0;
}

// Buffer text for an amount in chips (BB mode: two decimals, « . »).
function _bufFor(chips) {
  return betBB() ? betChipsToText(chips).replace(',', '.') : String(chips);
}

// An amount is valid exactly when the action bar would accept it: something
// typed, at least the minimum raise, no more than the stack.
function _valid() {
  const n = _value();
  return _buf !== '' && n >= _min && n <= _max;
}

function _paint() {
  const n    = _value();
  const good = _valid();
  const amt  = document.getElementById('kp-amt');
  const okA  = document.getElementById('kp-ok-amt');
  const okB  = document.getElementById('kp-ok');
  if (amt) {
    // BB mode: show the digits as typed (« 2, » while typing 2,5), not a
    // rounded reading of them.
    amt.textContent = betBB() ? ((_buf || '0').replace('.', _decSep()) + ' BB') : fmtChips(n);
    // Out of range is SHOWN, never silently corrected.
    if (good) amt.classList.remove('kp-bad');
    else      amt.classList.add('kp-bad');
  }
  // The confirm button always shows what was actually typed, and greys out
  // while that amount is unplayable — same guard as the bar, where Bet/Raise
  // is disabled whenever a raise is not available. Showing a clamped amount
  // here would contradict the greyed-out state and hide the real problem.
  if (okA) okA.textContent = _fmtExact(n);
  if (okB) okB.disabled = !good;
}

// ─── Open / close ──────────────────────────────────────────────────
function openBetKeypad() {
  const grid = _actionGrid();
  const fld  = _field();
  if (!grid || !fld || fld.disabled) return;
  if (document.getElementById('bet-keypad')) return;
  // Same preconditions as the bar itself. The out-of-turn preview is inert,
  // and a frozen bar (.no-action, e.g. after folding) must stay frozen — the
  // keypad cannot become a side door onto a bar that refuses clicks.
  if (grid.closest('.actions-preview')) return;
  if (grid.closest('.no-action')) return;
  // A closed socket makes any action pointless; doAction would only show the
  // "connection lost" panel. Better not to open a keypad over it.
  if (!S.ws || S.ws.readyState !== 1) return;
  // Not my turn any more: the panel is about to be re-rendered anyway.
  if (S.turnPid !== S.myId) return;
  _min = parseInt(fld.getAttribute('min'), 10) || 0;
  _max = parseInt(fld.getAttribute('max'), 10) || 0;
  if (_max <= 0) return;
  const _cur = readBetField(fld, _min, _max);
  _buf = _bufFor(Number.isFinite(_cur) && _cur > 0 ? _cur : _min);
  _fresh = true;
  const row = grid.querySelector('.bet-row');
  if (!row) return;
  row.insertAdjacentHTML('afterend', _html(_min, _max));
  // Pointeur fin (desktop) : le pave FLOTTE au-dessus de la barre, qui reste
  // entierement visible et active — la vue de jeu ne bouge pas d'un pixel.
  // Pointeur grossier : remplacement in-place inchange (pas de clavier OS,
  // pas de reflow de la table).
  _float = !isCoarsePointer();
  if (_float) {
    const el = document.getElementById('bet-keypad');
    if (el) el.classList.add('kp-float');
    grid.classList.add('kp-open-float');
    // Un clic hors du pave = Annuler. pointerdown en capture : le pave se
    // ferme AVANT que le clic n'atteigne un bouton de la barre, qui garde
    // donc son comportement normal dans la foulee.
    _outH = function (e) {
      const kp = document.getElementById('bet-keypad');
      if (!kp) { closeBetKeypad(); return; }
      const t2 = e.target;
      if (kp.contains(t2)) return;
      if (t2 && t2.closest && t2.closest('.kp-open-btn')) return;
      closeBetKeypad();
    };
    document.addEventListener('pointerdown', _outH, true);
  } else {
    grid.classList.add('kp-open');
  }
  try { fld.blur(); } catch (e) {}
  const kg = document.getElementById('kp-grid');
  if (kg) kg.addEventListener('click', _onGridClick);
  const kc = document.getElementById('kp-cancel');
  if (kc) kc.addEventListener('click', function (e) { e.preventDefault(); closeBetKeypad(); });
  const ko = document.getElementById('kp-ok');
  if (ko) ko.addEventListener('click', function (e) { e.preventDefault(); _commit(); });
  _keyH = _onKeyDown;
  _open = true;
  document.addEventListener('keydown', _keyH, true);
  _paint();
  try { if (window.updateBottomLayout) window.updateBottomLayout(); } catch (e) {}
  _relayoutTable();
}

// The in-place keypad is taller than the rows it replaces: the table zone
// shrinks. In portrait the change is large and the table re-renders by itself;
// in landscape (~40px) it did not, and the player's own box - his hole cards -
// stayed under the keypad while he was choosing his bet.
function _relayoutTable() {
  if (_float) return;
  try { requestAnimationFrame(function () { try { if (typeof window.renderSeats === 'function') window.renderSeats(); } catch (e) {} }); } catch (e) {}
}

function closeBetKeypad() {
  if (!_open) return;
  _open = false;
  const el = document.getElementById('bet-keypad');
  if (el && el.parentNode) el.parentNode.removeChild(el);
  const grid = _actionGrid();
  if (grid) { grid.classList.remove('kp-open'); grid.classList.remove('kp-open-float'); }
  // The grid may already have been wiped by a re-render; the class lives on
  // the removed node in that case, so nothing else to clean there.
  const anyGrid = document.querySelector('#g-actions .kp-open, #g-actions .kp-open-float');
  if (anyGrid) { anyGrid.classList.remove('kp-open'); anyGrid.classList.remove('kp-open-float'); }
  if (_outH) { document.removeEventListener('pointerdown', _outH, true); _outH = null; }
  _float = false;
  if (_keyH) { document.removeEventListener('keydown', _keyH, true); _keyH = null; }
  if (el) { try { if (window.updateBottomLayout) window.updateBottomLayout(); } catch (e) {} _relayoutTable(); }
}

// ─── Input ─────────────────────────────────────────────────────────
function _push(d) {
  if (_fresh) { _buf = ''; _fresh = false; }
  if (d === '.') {
    // Decimal point: BB mode only, once, and « 0. » when nothing typed yet.
    if (!betBB() || _buf.indexOf('.') >= 0) return;
    _buf = (_buf === '' ? '0' : _buf) + '.';
    _paint();
    return;
  }
  if (_buf.length >= 9) return;
  // Two decimals at most (a hundredth of a BB).
  const _dp = _buf.indexOf('.');
  if (_dp >= 0 && _buf.length - _dp > 2) return;
  if (_buf === '0') _buf = '';
  _buf += d;
  _paint();
}

function _del() {
  _fresh = false;
  _buf = _buf.slice(0, -1);
  _paint();
}

function _set(v) {
  _fresh = false;
  _buf = _bufFor(parseInt(v, 10) || 0);
  _paint();
}

function _onGridClick(e) {
  const b = e.target && e.target.closest ? e.target.closest('button') : null;
  if (!b) return;
  e.preventDefault();
  try { if (navigator.vibrate) navigator.vibrate(8); } catch (_e) {}
  if (b.hasAttribute('data-k'))        _push(b.getAttribute('data-k'));
  else if (b.hasAttribute('data-del')) _del();
  else if (b.hasAttribute('data-set')) _set(b.getAttribute('data-set'));
}

function _onKeyDown(e) {
  // Self-heal: a server re-render can wipe the keypad without going through
  // closeBetKeypad(), which would leave this listener attached forever.
  if (!document.getElementById('bet-keypad')) { closeBetKeypad(); return; }
  const k = e.key || '';
  if (/^[0-9]$/.test(k))       { e.preventDefault(); e.stopPropagation(); _push(k); }
  else if ((k === ',' || k === '.' || k === 'Decimal') && betBB()) { e.preventDefault(); e.stopPropagation(); _push('.'); }
  else if (k === 'Backspace')  { e.preventDefault(); e.stopPropagation(); _del(); }
  else if (k === 'Enter')      { e.preventDefault(); e.stopPropagation(); _commit(); }
  else if (k === 'Escape')     { e.preventDefault(); e.stopPropagation(); closeBetKeypad(); }
}

// Validating writes the amount through the normal path: the field is the
// single source of truth for doRaise(), so every existing guard applies.
function _commit() {
  const fld = _field();
  if (!fld) { closeBetKeypad(); return; }
  // Nothing leaves the keypad while the amount is unplayable: the confirm
  // button is disabled, and Enter must not be a way around it.
  if (!_valid()) return;
  // The amount is written AS TYPED, never pre-clamped. Clamping here would
  // short-circuit doRaise()'s guard_raise check — typing 300 with a 250 stack
  // would have gone all-in silently, exactly the surprise that guard exists
  // to prevent. doRaise() re-reads the live minimum and stack at send time,
  // so a raise that arrived while the keypad was open is still caught.
  const v = _value();
  setBetField(fld, v);
  const sl = document.getElementById('raise-slider');
  if (sl) sl.value = String(Math.max(_min, Math.min(v, _max)));
  if (window._syncRaiseBtnAmt) window._syncRaiseBtnAmt();
  closeBetKeypad();
  // Before my turn the amount is only prepared: tick the raise.
  const g = _actionGrid();
  if (g && g.closest('.actions-preview')) {
    try { const a = window.PthState && window.PthState._preAction; if (a !== 'raise') window.App.armPreAction('raise'); } catch (e) {}
    return;
  }
  // Passe par App.doRaise : un appui manuel doit aussi repasser le mode de
  // jeu a Manuel, exactement comme un clic sur le bouton Relancer.
  try {
    if (window.App && window.App.doRaise) window.App.doRaise();
    else if (window.doRaise) window.doRaise();
  } catch (e) {}
}

export { raiseStepFor, roundedRaiseAmount, betStepFor, wheelBet, isCoarsePointer, keypadAvailable,
         openBetKeypad, closeBetKeypad };

for (const [k, v] of Object.entries({ openBetKeypad, closeBetKeypad }))
  window[k] = v;
