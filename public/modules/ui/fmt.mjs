// ═══════════════════════════════════════════════════════════════════
// Formatage des montants — chantier ESM #9f-1.
// Fonctions déplacées telles quelles depuis l'IIFE App (pokerth.js) ;
// seule adaptation de portée : `_lang` (global exposé par i18n.mjs via
// defineProperty) est lu via window._lang — même valeur, même repli.
// Pont legacy : window.* (les appels de l'IIFE résolvent la chaîne de
// portées jusqu'au global — zéro site d'appel modifié).
// ═══════════════════════════════════════════════════════════════════
import { S } from '../game/state.mjs';

function _curLang() {
  try { return (typeof window._lang === 'string') ? window._lang : ''; } catch (e) { return ''; }
}

// Group a whole number with thousands separators following the active
// language: French (and most others) use a thin/regular space — 1 000 000;
// English uses a comma — 1,000,000. Improves readability of big stacks/pots.
export function _groupThousands(n) {
  var neg = n < 0;
  var s = String(Math.abs(Math.round(n)));
  var sep = (_curLang() === 'en') ? ',' : '\u202F'; // narrow no-break space
  s = s.replace(/\B(?=(\d{3})+(?!\d))/g, sep);
  return (neg ? '-' : '') + s;
}

export function fmtChips(amount) {
  var v = (typeof amount === 'number') ? amount : parseInt(amount, 10) || 0;
  if (!S._displayBB) return '$' + _groupThousands(v);
  var bb = (S.smallBlind || 0) * 2;
  if (!bb) return '$' + _groupThousands(v);
  var n = v / bb;
  // Round to 1 decimal, drop a trailing .0
  var r = Math.round(n * 10) / 10;
  var s = (Math.abs(r % 1) < 1e-9) ? String(Math.round(r)) : r.toFixed(1);
  // Localised decimal separator: comma for every language except English.
  if (_curLang() !== 'en') s = s.replace('.', ',');
  return s + ' BB';
}

// Amount formatted for SPEECH. Mirrors fmtChips' BB mode (already TTS-clean,
// e.g. "12,5 BB"), but in chip mode returns the bare integer WITHOUT the
// thousands separator: the narrow no-break space in _groupThousands makes
// engines read "12 345" as two numbers. No $ glyph (its reading varies).
export function fmtChipsVoice(amount) {
  var v = (typeof amount === 'number') ? amount : parseInt(amount, 10) || 0;
  var bb = (S.smallBlind || 0) * 2;
  if (S._displayBB && bb) {
    var n = v / bb;
    var r = Math.round(n * 10) / 10;
    var s = (Math.abs(r % 1) < 1e-9) ? String(Math.round(r)) : r.toFixed(1);
    if (_curLang() !== 'en') s = s.replace('.', ',');
    return s + ' BB';
  }
  return String(v);
}

// ─── Bet entry in big blinds ───────────────────────────────────────
// When amounts are displayed in BB, the bet field and the keypad speak BB
// too (player request 18/12: typing chips while everything reads BB was
// unusable). The SERVER still gets chips: the field is only a view. Returns
// the big blind in chips while that mode applies, 0 otherwise.
export function betBB() {
  if (!S._displayBB) return 0;
  var bb = (S.smallBlind || 0) * 2;
  return bb > 0 ? bb : 0;
}

// Chips → text shown in the bet field: chips in chip mode, BB with up to
// two decimals in BB mode (localised separator, like fmtChips).
export function betChipsToText(chips) {
  var c = Math.round(Number(chips) || 0);
  var bb = betBB();
  if (!bb) return String(c);
  var s = String(Math.round(c / bb * 100) / 100);
  if (_curLang() !== 'en') s = s.replace('.', ',');
  return s;
}

// Text typed in the bet field → chips (NaN when nothing usable). Accepts
// both « , » and « . » as the decimal separator in BB mode. An amount
// within a hundredth of a BB of the minimum or the maximum snaps to it, so
// the two-decimal display can never cost a true all-in or a min-raise.
export function betTextToChips(txt, min, max) {
  var s = String(txt == null ? '' : txt).trim();
  var bb = betBB();
  if (!bb) return parseInt(s, 10);
  s = s.replace(/[\s\u202F\u00A0]/g, '').replace(',', '.');
  if (!/^\d*\.?\d*$/.test(s) || s === '' || s === '.') return NaN;
  var v = Math.round(parseFloat(s) * bb);
  if (!Number.isFinite(v)) return NaN;
  var tol = bb * 0.006;
  if (Number.isFinite(max) && Math.abs(v - max) <= tol) return max;
  if (Number.isFinite(min) && Math.abs(v - min) <= tol) return min;
  return v;
}

// Exact bet amount for labels next to the field (raise button, keypad):
// BB with the field's two decimals in BB mode — fmtChips rounds to one,
// which would show 150,8 BB on the button for a 150,75 BB all-in.
export function fmtBetExact(chips) {
  return betBB() ? betChipsToText(chips) + ' BB' : fmtChips(chips);
}

// Write an amount (chips) into the bet field. The exact chip value rides
// along in data-chips, tied to the text written: as long as the player has
// not edited the field, reading it back gives the exact chips, with no
// rounding through the BB display.
export function setBetField(el, chips) {
  if (!el) return;
  var c = Math.round(Number(chips) || 0);
  var txt = betChipsToText(c);
  el.value = txt;
  try { el.dataset.chips = String(c); el.dataset.txt = txt; } catch (e) {}
}

// Read the bet field in chips (NaN when empty / unusable).
export function readBetField(el, min, max) {
  if (!el) return NaN;
  try {
    if (el.dataset && el.dataset.txt === el.value && el.dataset.chips !== undefined && el.dataset.chips !== '') {
      var c = parseInt(el.dataset.chips, 10);
      if (Number.isFinite(c)) return c;
    }
  } catch (e) {}
  return betTextToChips(el.value, min, max);
}

window._groupThousands = _groupThousands;
window.betBB = betBB;
window.setBetField = setBetField;
window.readBetField = readBetField;
window.fmtChips = fmtChips;
window.fmtChipsVoice = fmtChipsVoice;
