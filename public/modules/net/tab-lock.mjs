// ═══════════════════════════════════════════════════════════════════
// One connected tab per nickname (2.1.12-web.2).
//
// Server log 29/11–01/12/2026 (claude/ANALYSE_LOGS_2026-12-01.md): four web
// players logged in 5 to 8 times in under a minute, each new session
// « replaced by rejoin session » the previous one, until the server's login
// rate limit blocked their address. Guest24878 alternated 2.1.11 and 2.1.12
// session by session: two tabs of one browser taking the same seat from each
// other, every lost tab reconnecting on its own.
//
// Tabs of one origin talk on a BroadcastChannel. A tab about to open a NEW
// server session (App.connect without preserve) first claims its key
// (nickname + server); a tab connected — or reconnecting — under the same key
// steps aside: App.disconnect() (close 4001, the proxy frees the session at
// once, the seat stays for the rejoin) and a « Connection lost » window that
// says why, with « Play here » to take it back by hand. Automatic reconnects
// (rebind, backoff, watchdog) never claim, so two tabs can no longer push
// each other off in a loop: only a player's own action moves the session.
// Other nicknames, training and « Play nearby » are not concerned. No
// BroadcastChannel (very old browsers): no claim, behaviour as before.
// ═══════════════════════════════════════════════════════════════════

export const CHANNEL = 'pth-tab-lock';
export const CLAIM_WAIT_MS = 250;     // time given to the other tabs to answer
export const AFTER_YIELD_MS = 1000;   // lets the server see the old close first

const TAB = (function () {
  try { if (globalThis.crypto && crypto.randomUUID) return crypto.randomUUID(); } catch (e) {}
  return Date.now().toString(36) + '-' + Math.random().toString(36).slice(2);
})();

let chan = null;
let held = '';        // key this tab is connected / connecting under ('' = none)
let token = 0;        // bumped by release() and by a yield: voids a pending claim
let waiting = null;   // { key, yielded } while a claim waits for answers
let onYield = null;   // (pending) => boolean — true when the tab really stepped aside

export function tabId() { return TAB; }
export function holding() { return held; }

/** Key of a server session: nickname (case-insensitive) on host:port. */
export function keyOf(nick, host, port) {
  return String(nick || '').trim().toLowerCase() + '@'
    + String(host || '').trim().toLowerCase() + ':' + String(port || '').trim();
}

function post(m) { try { if (chan) chan.postMessage(m); } catch (e) {} }

function stepAside(m, pending) {
  held = ''; token++;
  if (pending) waiting = null;
  let did = false;
  try { did = !!(onYield && onYield(pending)); } catch (e) {}
  if (did) post({ t: 'yield', to: m.tab, tab: TAB });
}

function onMessage(m) {
  if (!m || typeof m !== 'object' || m.tab === TAB) return;
  if (m.t === 'claim' && typeof m.key === 'string') {
    if (waiting && waiting.key === m.key) {
      // Two tabs claiming the same key at the same moment: one id decides,
      // so exactly one of them goes on.
      if (TAB > m.tab) stepAside(m, true);
      return;
    }
    if (held && held === m.key) stepAside(m, false);
  } else if (m.t === 'yield' && m.to === TAB && waiting) {
    waiting.yielded++;
  }
}

/** opts.channel: a BroadcastChannel-like object (tests); opts.onYield: see above. */
export function init(opts) {
  opts = opts || {};
  onYield = typeof opts.onYield === 'function' ? opts.onYield : null;
  if (opts.channel) chan = opts.channel;
  else if (!chan) {
    try { if (typeof BroadcastChannel === 'function') chan = new BroadcastChannel(CHANNEL); } catch (e) { chan = null; }
  }
  if (chan) chan.onmessage = function (ev) { onMessage(ev && ev.data); };
}

/**
 * Claims the key before a new server session. Resolves { go, yielded }:
 * go false when release() or another claim came meanwhile (the connect must
 * not go on); yielded = tabs that stepped aside (wait AFTER_YIELD_MS then).
 */
export function claim(nick, host, port) {
  const my = ++token;
  const key = keyOf(nick, host, port);
  held = key;
  if (!chan) return Promise.resolve({ go: true, yielded: 0 });
  const w = waiting = { key, yielded: 0 };
  post({ t: 'claim', tab: TAB, key });
  return new Promise(function (resolve) {
    setTimeout(function () {
      if (waiting === w) waiting = null;
      resolve({ go: my === token, yielded: w.yielded });
    }, CLAIM_WAIT_MS);
  });
}

/** The tab is no longer connected under its key (disconnect, server refusal). */
export function release() { held = ''; token++; waiting = null; }

const api = { init, claim, release, keyOf, holding, tabId, CLAIM_WAIT_MS, AFTER_YIELD_MS };
try { if (typeof window !== 'undefined') window.PthTabLock = api; } catch (e) {}
export default api;
