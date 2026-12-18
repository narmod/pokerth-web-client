/**
 * Rivals unlocks — « Les Rivaux », step 2 (2.1.12-web.26).
 *
 * The 25 new bot characters of bot-faces.mjs (BOT_RIVAL) are locked in the
 * avatar studio until the player wins them in training mode:
 *   - a rival: knock it out yourself (it busts in a hand you win a share of);
 *   - a boss (one per play style): win a table it sits at.
 * The fake server (offline/server.mjs) reports both; the studio lists the
 * collection under Characters › Rivals.
 *
 * Storage: localStorage 'pth_rivals' = JSON array of bot names (unknown names
 * are ignored, so a renamed or removed bot never breaks the list). It follows
 * the account (union merge, pokerth.js _rivalsMergeIn) and the backup file.
 * Event: 'pth-rival-unlocked' { name, boss } on window, with the toast.
 */
import { BOT_RIVAL } from './bot-faces.mjs';

const KEY = 'pth_rivals';
export const RIVAL_NAMES = Object.keys(BOT_RIVAL);
export const RIVAL_TOTAL = RIVAL_NAMES.length;

function _t(k, p) { try { return (typeof window !== 'undefined' && typeof window.t === 'function') ? window.t(k, p) : k; } catch (e) { return k; } }

/** Set of unlocked rival names. */
export function rivalsUnlocked() {
  try {
    const a = JSON.parse(localStorage.getItem(KEY) || '[]');
    return new Set(Array.isArray(a) ? a.filter(n => typeof n === 'string' && BOT_RIVAL[n]) : []);
  } catch (e) { return new Set(); }
}

export function rivalIsUnlocked(name) { return rivalsUnlocked().has(name); }

// Toasts are queued (a knock-out and a table win can come in the same hand)
// and shown after `delay` ms so they never spoil a showdown still being dealt.
let _nextToastAt = 0;
function _toast(name, boss, delay) {
  const now = Date.now();
  const at = Math.max(now + (delay || 0), _nextToastAt);
  _nextToastAt = at + 4800;
  setTimeout(() => {
    try {
      if (typeof window !== 'undefined' && typeof window.showToast === 'function')
        window.showToast(_t(boss ? 'rivalBossUnlocked' : 'rivalUnlocked', { name }), { icon: boss ? '\uD83D\uDC51' : '\uD83C\uDFAD', duration: 4500 });
    } catch (e) {}
    try { if (typeof window !== 'undefined' && window.dispatchEvent) window.dispatchEvent(new CustomEvent('pth-rival-unlocked', { detail: { name, boss } })); } catch (e) {}
  }, at - now);
}

/** Unlocks a rival or boss by bot name (saved at once, announced after
 *  `delay` ms). Returns true only when newly unlocked. */
export function rivalUnlock(name, delay) {
  if (!BOT_RIVAL[name]) return false;
  const s = rivalsUnlocked();
  if (s.has(name)) return false;
  s.add(name);
  try { localStorage.setItem(KEY, JSON.stringify([...s])); } catch (e) { return false; }
  // Saved now → account sync / backup pick it up at once (pokerth.js, web.27).
  try { if (typeof window !== 'undefined' && window.dispatchEvent) window.dispatchEvent(new CustomEvent('pth-rivals-changed')); } catch (e) {}
  _toast(name, !!BOT_RIVAL[name].boss, delay);
  return true;
}
