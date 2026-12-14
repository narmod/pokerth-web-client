// ═══════════════════════════════════════════════════════════════════
// Game chat and info panel keep their shown state for the next game
// (2.1.12-web.18, parity with upstream QML 39c59d4, 12/12/2026).
//
// QML: the docked game chat and the info panel (history / odds) start each
// game the way the last one was left (config keys QmlGameChatShown /
// QmlGameInfoShown), also after a restart. The web client already keeps the
// info tab (pth_gip_tab) and the window size and place (pth_winpos_*); the
// shown state lived in the page only, so a reload or a new visit started
// with both panels folded in.
//
// Stored on every toggle (toggleGameChat / toggleLog in pokerth.js), restored
// when the game screen is shown (net/session.mjs show). Restored only on a
// large screen (window._winGate: ≥ 900 × 600, where the panels are windows
// beside the table) and outside the adaptive extra-large layout: on a phone
// they are full-width bands / drawers over the table, so they keep starting
// folded in (decision Arnaud 14/12/2026, option B).
// ═══════════════════════════════════════════════════════════════════

export const KEYS = { chat: 'pth_gchat_shown', info: 'pth_ginfo_shown' };
const PANELS = { chat: 'g-chat-panel', info: 'g-log-panel' };

/** Pure rule (tested by scripts/test-panel-keep.mjs). env: { bigScreen, adaptive } */
export function canRestore(env) {
  return !!(env && env.bigScreen && !env.adaptive);
}

/** Stored state: true = shown, false = folded in (the default, as in QML). */
export function wanted(which) {
  try { return localStorage.getItem(KEYS[which]) === '1'; } catch (e) { return false; }
}

/** Called by the toggles: the user's last choice, kept for the next game. */
export function remember(which, shown) {
  if (!KEYS[which]) return;
  try { localStorage.setItem(KEYS[which], shown ? '1' : '0'); } catch (e) {}
}

function _env() {
  let bigScreen = false, adaptive = false;
  try { bigScreen = typeof window._winGate === 'function' && !!window._winGate(); } catch (e) {}
  try { adaptive = typeof window.isAdaptivePlay === 'function' && !!window.isAdaptivePlay(); } catch (e) {}
  return { bigScreen, adaptive };
}

/**
 * Brings both panels to their stored state. Goes through the regular toggles
 * (button state, aria, window placement), without taking the keyboard focus
 * (window.__gpkRestoring): the action keys stay on the table.
 * Returns the list of panels it opened or closed.
 */
export function restore() {
  const done = [];
  if (!canRestore(_env())) return done;
  const toggles = { chat: window.toggleGameChat, info: window.toggleLog };
  window.__gpkRestoring = true;
  try {
    Object.keys(PANELS).forEach(function (which) {
      const el = document.getElementById(PANELS[which]);
      const fn = toggles[which];
      if (!el || typeof fn !== 'function') return;
      const shown = el.style.display !== 'none';
      if (shown === wanted(which)) return;
      try { fn(); done.push(which); } catch (e) {}
    });
  } finally {
    window.__gpkRestoring = false;
  }
  return done;
}

window._gpkRemember = remember;
