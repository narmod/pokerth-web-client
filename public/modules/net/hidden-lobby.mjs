// ═══════════════════════════════════════════════════════════════════
// Hidden lobby — no automatic reconnect from a hidden page in the lobby
// (2.1.12-web.15, claude/ANALYSE_LOGS_2026-12-08.md §1).
//
// Server log 07–08/12/2026: one Web/Mac account logged in every ~16 min all
// day (73 sessions in 24 h, 12.5 % of the web sessions), each one dead 20–75 s
// later on the proxy heartbeat. A machine that sleeps and wakes for a moment:
// the network comes back (« online »), the client reconnects and logs in, the
// machine sleeps again. The 6-attempt cap never triggers, since every
// connection that stays up 10 s resets the counter.
//
// In the lobby with no seat there is nothing to keep, so a hidden page waits:
// session.mjs reconnects on « visibilitychange » as soon as the page is shown
// again (same path as any return to the tab). Unchanged: at a table, in the
// waiting room with a seat, as a spectator, on any other screen, in training.
// ═══════════════════════════════════════════════════════════════════
import { _waitingSeat } from '../ui/misc.mjs';

/**
 * Pure rule (tested by scripts/test-hidden-lobby.mjs).
 * s: { hidden, lobby, game, waitingSeat, offline }
 */
export function shouldDefer(s) {
  if (!s || !s.hidden || s.offline) return false;
  if (s.game || s.waitingSeat) return false;
  return !!s.lobby;
}

function _active(id) {
  try { const el = document.getElementById(id); return !!(el && el.classList.contains('active')); }
  catch (e) { return false; }
}

let _logged = false;   // one console line per hidden period

/** True when the automatic reconnect must wait for the page to be shown. */
export function defer(where) {
  let s;
  try {
    s = {
      hidden: document.visibilityState === 'hidden',
      lobby: _active('s-lobby'),
      game: _active('s-game'),
      waitingSeat: _waitingSeat(),
      offline: !!window._offlineMode,
    };
  } catch (e) { return false; }
  const d = shouldDefer(s);
  if (d && !_logged) {
    _logged = true;
    try { console.log('[net] page hidden in the lobby — reconnect postponed until it is shown (' + (where || '?') + ')'); } catch (e) {}
  }
  return d;
}

try {
  document.addEventListener('visibilitychange', function () { if (document.visibilityState !== 'hidden') _logged = false; });
} catch (e) {}

const api = { defer, shouldDefer };
try { window.PthHiddenLobby = api; } catch (e) {}
export default api;
