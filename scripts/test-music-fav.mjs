#!/usr/bin/env node
// Deterministic guards for the music favourites (the star next to the thumbs).
// Run: node scripts/test-music-fav.mjs
//
// The list lives on the device and follows a registered account through
// /prefs-web; the server only counts stars for the admin. The failures that
// matter are the quiet ones: a star taken off on one device coming back from
// another, a radio stalling the Favourites playlist, the list growing past
// what the account channel accepts, a star counted twice, or the totals
// leaking device hashes.
import { readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { dirname, join } from 'node:path';

const here = dirname(fileURLToPath(import.meta.url));
const root = join(here, '..');
const R = (...p) => readFileSync(join(root, ...p), 'utf8');
const proxy = R('proxy.js');
const music = R('public', 'modules', 'music.mjs');
const pjs = R('public', 'pokerth.js');
const admin = R('public', 'admin.html');
const sw = R('public', 'sw.js');

let n = 0, fail = 0;
function ok(cond, msg) { n++; if (!cond) { fail++; console.error('  ✗', msg); } else console.log('  ✓', msg); }
function body(src, name) {
  const head = src.indexOf('function ' + name + '(');
  if (head < 0) return '';
  let i = src.indexOf('{', head), depth = 0;
  for (let j = i; j < src.length; j++) {
    if (src[j] === '{') depth++;
    else if (src[j] === '}') { depth--; if (!depth) return src.slice(i, j + 1); }
  }
  return '';
}

// ── 1. The store, in isolation ─────────────────────────────────────────────
const mem = {};
const events = [];
globalThis.window = globalThis;
globalThis.localStorage = { getItem: (k) => (k in mem ? mem[k] : null), setItem: (k, v) => { mem[k] = String(v); }, removeItem: (k) => { delete mem[k]; } };
globalThis.CustomEvent = class { constructor(t) { this.type = t; } };
globalThis.document = { dispatchEvent: (e) => { events.push(e.type); } };
let marked = 0;
window._cfgSyncMark = () => { marked++; };
window._musicFavPendingSync = { pth_music_favs: JSON.stringify({ early: 1000 }) };
const F = await import(join(root, 'public', 'modules', 'music-favs.mjs'));

ok(F.isFav('early') && window._musicFavPendingSync === null, 'an account blob that came before the module is merged when it loads');
ok(marked === 0, 'nothing pushed back: the account already holds exactly that');
ok(typeof window._musicFavStore.mergeIn === 'function', 'pokerth.js reaches the store through window._musicFavStore');

delete mem[F.KEY];
ok(F.list().length === 0, 'nothing starred: an empty list');
F.set('t1', true, 100); F.set('t2', true, 200); F.set('r1', true, 300);
ok(F.list().join() === 't1,t2,r1', 'the list keeps the starring order');
ok(events.includes('pth-music-favs'), 'each change tells the player to redraw');
F.set('t1', false, 400);
ok(!F.isFav('t1') && F.read().t1 === -400, 'unstarring keeps a dated removal');
F.set('t1', true, 50);
ok(F.read().t1 === 401, 'a clock behind still moves the action forward');
F.set('t1', false, 402);

// Two devices: the most recent action wins, id by id.
const phone = { a: 1000, b: -2000, c: 3000 };
const desk = { a: -1500, b: 1800, d: 2500 };
const m = F.merge(phone, desk);
ok(m.a === -1500 && m.b === -2000 && m.c === 3000 && m.d === 2500, 'merge: per id, the latest star or removal wins');
mem[F.KEY] = JSON.stringify(phone);
ok(F.mergeIn({ pth_music_favs: JSON.stringify(desk) }) === true, 'this device knew more: push back');
ok(F.isFav('d') && !F.isFav('a') && !F.isFav('b') && F.isFav('c'), 'a star removed elsewhere does not come back');
ok(F.mergeIn({ pth_music_favs: F.raw() }) === false, 'same record on both sides: nothing to push');
ok(F.mergeIn({}) === false && F.mergeIn(null) === false, 'no favourites in the blob: nothing changes');

ok(Object.keys(F.parse('{"ok":1,"bad id!":2,"z":0,"n":"x"}')).join() === 'ok', 'malformed ids and values are dropped');
ok(Object.keys(F.parse('[1,2]')).length === 0 && Object.keys(F.parse('nope')).length === 0, 'anything but an object is empty');

const big = {};
for (let i = 0; i < 400; i++) big['id' + String(i).padStart(3, '0') + 'x'.repeat(50)] = (i % 3 ? 1 : -1) * (10000 + i);
const ser = F.serialize(big);
const kept = JSON.parse(ser);
ok(ser.length <= 18000 && Object.keys(kept).length <= F.MAX_ENTRIES, 'bounded in entries and in size for the account channel');
ok(Object.values(kept).every((t) => t > 0) || Object.values(kept).filter((t) => t < 0).length < Object.values(big).filter((t) => t < 0).length,
  'removals are dropped before stars');

// ── 2. The player ──────────────────────────────────────────────────────────
ok(/import \* as Favs from '\.\/music-favs\.mjs'/.test(music), 'the player reads the store');
const grp = body(music, '_group'), pls = body(music, '_playlists'), plt = body(music, '_plTracks');
ok(/id: 'all'/.test(pls) && /id: 'fav'/.test(pls) && /Favs\.list\(\)/.test(pls), 'Favourites is a playlist beside All tracks, in one registry');
ok((plt.match(/!_isStream\(t\)/g) || []).length === 2, 'no playlist ever holds a radio');
ok(/_plTracks\(_plDef\(_plSel\)\)/.test(grp), 'the Playlists tab plays the chosen playlist');
ok(/on\.concat/.test(grp), 'a starred radio moves to the top of the Radios tab');
ok(!/data-mtab="fav"/.test(music) && /data-mtab="pl"/.test(music) && /'musicPlaylists'/.test(music), 'two tabs: Playlists and Radios, no Favourites tab');
ok(/class="sel-wrap music-plsel"/.test(music) && /_playlists\(\)\.map/.test(music), 'the playlist is picked in a selector built from the registry');
ok(/setPlaylist\(plSel\.value\)/.test(music), 'choosing it switches the playlist');
ok(/data-mfav="1"/.test(body(music, '_favBtn')), 'the star is drawn');
ok(/class="music-rate/.test(music) && (music.match(/_favBtn\(\)/g) || []).length === 2, 'beside the thumbs in both player layouts, outside their hidden row');
ok(/_cfgSyncMark\(Favs\.KEY\)/.test(body(music, '_favClick')), 'a star marks the account for sync');
const post = body(music, '_favPost');
ok(/'\/__music-fav'/.test(post) && /method: 'POST'/.test(post) && !/\?vid=/.test(post), 'the count is a POST, the vid never in a URL');
ok(/LS_PLSEL/.test(body(music, 'setPlaylist')) && /localStorage\.getItem\(LS_PLSEL\)/.test(music), 'the chosen playlist is remembered');
ok(/_mm === 'fav'\) \{ _mode = 'pl'; _plSel = 'fav'; \}/.test(music), 'a device left on the old Favourites tab (web.7) opens the Favourites playlist');
ok(/!\(_mode === 'pl' && _plSel !== 'all'\) && !_group\(\)\.length/.test(music), 'an empty playlist keeps its hint instead of switching to Radios');
ok(/_plSel !== 'all' && _gIndex\(t\.id, _group\('pl'\)\) < 0/.test(body(music, 'play')), 'playing a track outside the chosen playlist goes back to All tracks');
ok(/if \(i < 0\) return play\(g\[0\]\.id\)/.test(body(music, 'next')), 'a track unstarred while playing: next starts the tab over');
ok(/'\/modules\/music-favs\.mjs'/.test(sw), 'the store is precached');

// ── 3. Account sync ───────────────────────────────────────────────────────
ok(/var _MUSICFAV_SYNC_KEYS = \['pth_music_favs'\]/.test(pjs), 'the key travels on the account channel');
ok(/_MUSICFAV_SYNC_KEYS\.forEach/.test(body(pjs, '_cfgWebCollect')), 'it is collected for the push');
ok(/_musicFavMergeIn\(o\)/.test(body(pjs, '_cfgWebApply')), 'and merged, not overwritten, on arrival');
ok(!/'pth_music_favs'/.test(pjs.slice(pjs.indexOf('var _CFG_WEB_SYNC_KEYS'), pjs.indexOf('];', pjs.indexOf('var _CFG_WEB_SYNC_KEYS')))),
  'not in the overwrite list');

// ── 4. The count, actually run ────────────────────────────────────────────
const lifted = ['_musicFavHash', 'recordMusicFav', 'musicFavTotals'].map(function (fn) {
  const h = proxy.indexOf('function ' + fn + '(');
  const args = proxy.slice(h + ('function ' + fn + '(').length, proxy.indexOf(')', h));
  return 'function ' + fn + body(proxy, fn).replace(/^\{/, '(' + args + ') {');
});
const store = { musicFavs: {}, musicFavsSince: 0 };
let saves = 0;
const api = new Function('crypto', 'visitsStore', 'MUSIC_FAVERS_MAX', 'musicVotable', 'saveVisitsSoon',
  lifted.join('\n') + '\nreturn { recordMusicFav, musicFavTotals };')(
  await import('node:crypto'), store, 3, (id) => id === 'a' || id === 'radio1', () => { saves++; });

ok(api.recordMusicFav('a', 'dev1', true).fav === true && store.musicFavs.a.n === 1, 'a star counts once');
api.recordMusicFav('a', 'dev1', true);
ok(store.musicFavs.a.n === 1, 'reposting the same star does not count twice');
api.recordMusicFav('a', 'dev1', false);
ok(store.musicFavs.a.n === 0 && !Object.keys(store.musicFavs.a.favers).length, 'unstarring takes it back and forgets the device');
api.recordMusicFav('a', 'dev1', false);
ok(store.musicFavs.a.n === 0, 'never below zero');
ok(api.recordMusicFav('nope', 'dev1', true) === null && api.recordMusicFav('a', '', true) === null, 'unknown id or no vid: refused');
ok(api.recordMusicFav('radio1', 'dev1', true) && store.musicFavs.radio1.n === 1, 'a radio can be starred');
['d1', 'd2', 'd3', 'd4'].forEach((d) => api.recordMusicFav('a', d, true));
ok(store.musicFavs.a.n === 3, 'past the cap a new device is not recorded');
ok(store.musicFavsSince > 0 && saves > 0, 'the start of counting is dated and saved');
const tot = api.musicFavTotals();
ok(tot.a === 3 && tot.radio1 === 1 && typeof tot.a === 'number', 'the totals are plain numbers per entry, no hashes');

// ── 5. Route and dashboard ────────────────────────────────────────────────
ok(/reqPathOnly === '\/__music-fav'/.test(proxy) && /_beaconOk\(req\)/.test(proxy.slice(proxy.indexOf("'/__music-fav'"), proxy.indexOf("'/__music-fav'") + 900)),
  'the route exists and is rate-limited like the other beacons');
ok(/musicFavs: \{\}, musicFavsSince: 0/.test(body(proxy, 'emptyVisitsStore')), 'a full stats reset clears the stars too');
ok(/musicFavs: musicFavTotals\(\)/.test(proxy) && /favs: musicFavTotals\(\)/.test(proxy), 'the totals reach the traffic tab and the Music library');
ok(/function _musFavTop\(/.test(admin) && /function mzFavBadge\(/.test(admin), 'the dashboard ranks the most starred entries and badges the library');
ok(/if\(!_musFavsKnown\) return '';/.test(body(admin, '_musFavCell')), 'a proxy that does not count stars shows nothing, not zero');

console.log(fail ? `FAIL ${fail}/${n}` : `OK ${n}/${n}`);
process.exit(fail ? 1 : 0);
