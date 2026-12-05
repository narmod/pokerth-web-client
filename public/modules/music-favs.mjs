// @ts-check
// ═══════════════════════════════════════════════════════════════════
// Music favourites (web extension, narmod 2026-12-05). Not in the official
// QML client.
//
// The star next to the thumbs of the music player. A starred track joins the
// « Favourites » tab, a playlist of its own; a starred radio moves to the top
// of the Radios tab (a stream never ends, so it would stall a playlist).
//
// Stored on the device as pth_music_favs = { "<id>": <ms> }: a positive time
// is « starred at », a negative one « unstarred at ». Keeping the removals
// lets two devices agree: on the account channel (/prefs-web, pokerth.js
// _MUSICFAV_SYNC_KEYS) each id keeps its most recent action, so a star taken
// off on the phone does not come back from the desktop. The Favourites tab is
// in starring order (oldest first).
//
// Pure store, no DOM: music.mjs draws it, pokerth.js syncs it through
// window._musicFavStore (or window._musicFavPendingSync while this module is
// not loaded yet), the server only counts stars (POST /__music-fav, in
// music.mjs) and never sees this list.
// ═══════════════════════════════════════════════════════════════════

export const KEY = 'pth_music_favs';
/** Entries kept: removals go first, then the oldest stars. */
export const MAX_ENTRIES = 200;
/** The account channel drops values over 20000 characters. */
const MAX_CHARS = 18000;
const ID_RE = /^[A-Za-z0-9_-]{1,64}$/;

/**
 * Parses a stored value; anything malformed is an empty record.
 * @param {any} raw
 * @returns {Record<string, number>}
 */
export function parse(raw) {
  /** @type {Record<string, number>} */
  const out = {};
  if (typeof raw !== 'string' || !raw || raw.length > 20000) return out;
  let o;
  try { o = JSON.parse(raw); } catch (e) { return out; }
  if (!o || typeof o !== 'object' || Array.isArray(o)) return out;
  for (const id of Object.keys(o)) {
    const t = Number(o[id]);
    if (ID_RE.test(id) && Number.isFinite(t) && t !== 0) out[id] = Math.trunc(t);
  }
  return out;
}

/**
 * Stable text form, bounded in entries and in size.
 * @param {Record<string, number>} rec
 */
export function serialize(rec) {
  let ids = Object.keys(rec || {}).filter((id) => ID_RE.test(id) && Number.isFinite(rec[id]) && rec[id] !== 0);
  // Removals first (oldest first), then the oldest stars.
  const drop = () => ids.slice().sort((a, b) => {
    const ra = rec[a] < 0, rb = rec[b] < 0;
    if (ra !== rb) return ra ? -1 : 1;
    return Math.abs(rec[a]) - Math.abs(rec[b]);
  });
  if (ids.length > MAX_ENTRIES) { const keep = new Set(drop().slice(ids.length - MAX_ENTRIES)); ids = ids.filter((id) => keep.has(id)); }
  ids.sort();
  const build = () => { /** @type {Record<string, number>} */ const o = {}; ids.forEach((id) => { o[id] = rec[id]; }); return JSON.stringify(o); };
  let s = build();
  while (s.length > MAX_CHARS && ids.length) { const gone = drop()[0]; ids = ids.filter((id) => id !== gone); s = build(); }
  return s;
}

function ls() { try { return window.localStorage; } catch (e) { return null; } }
export function raw() { const l = ls(); try { return (l && l.getItem(KEY)) || ''; } catch (e) { return ''; } }
export function read() { return parse(raw()); }
/** @param {Record<string, number>} rec */
function write(rec) {
  const l = ls(); if (!l) return;
  try { l.setItem(KEY, serialize(rec)); } catch (e) {}
  try { document.dispatchEvent(new CustomEvent('pth-music-favs')); } catch (e) {}
}

/** @param {string} id */
export function isFav(id) { const t = read()[id]; return typeof t === 'number' && t > 0; }

/**
 * Stars or unstars an entry. The time is kept strictly increasing for that
 * id, so a quick star-unstar on a device with a clock behind never loses.
 * @param {string} id
 * @param {boolean} on
 * @param {number} [now]
 * @returns {boolean} the new state
 */
export function set(id, on, now) {
  if (!ID_RE.test(String(id || ''))) return false;
  const rec = read();
  const prev = Math.abs(rec[id] || 0);
  const t = Math.max(now || Date.now(), prev + 1);
  rec[id] = on ? t : -t;
  write(rec);
  return !!on;
}
/** @param {string} id */
export function toggle(id) { return set(id, !isFav(id)); }

/** Starred ids in starring order (oldest first). */
export function list() {
  const rec = read();
  return Object.keys(rec).filter((id) => rec[id] > 0).sort((a, b) => (rec[a] - rec[b]) || (a < b ? -1 : 1));
}

/**
 * Merges the record of two devices: per id, the most recent action wins.
 * @param {Record<string, number>} a
 * @param {Record<string, number>} b
 */
export function merge(a, b) {
  /** @type {Record<string, number>} */
  const out = {};
  [a || {}, b || {}].forEach((r) => {
    Object.keys(r).forEach((id) => {
      const t = r[id];
      if (!ID_RE.test(id) || !Number.isFinite(t) || t === 0) return;
      if (out[id] === undefined || Math.abs(t) > Math.abs(out[id])) out[id] = t;
    });
  });
  return out;
}

/**
 * The account blob arrived (pokerth.js _cfgWebApply). Merges it in.
 * @param {any} o the /prefs-web object
 * @returns {boolean} true when this device knows more than the account (push back)
 */
export function mergeIn(o) {
  const theirsRaw = o ? o[KEY] : null;
  if (typeof theirsRaw !== 'string') return false;
  const theirs = parse(theirsRaw), mine = read();
  const merged = merge(mine, theirs);
  const sm = serialize(merged);
  if (sm !== serialize(mine)) write(merged);
  return sm !== serialize(theirs);
}

if (typeof window !== 'undefined') {
  /** @type {any} */ (window)._musicFavStore = { mergeIn, raw };
  const w = /** @type {any} */ (window);
  if (w._musicFavPendingSync) {
    const o = w._musicFavPendingSync;
    w._musicFavPendingSync = null;
    try { if (mergeIn(o) && typeof w._cfgSyncMark === 'function') w._cfgSyncMark(KEY); } catch (e) {}
  }
}
