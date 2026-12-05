#!/usr/bin/env node
// Deterministic guards for the NEW badge of the music player.
// Run: node scripts/test-music-new.mjs
//
// The admin picks how long a freshly added entry wears the badge (off, 1, 7,
// 15, 30, 60 or 180 days). The server sends each entry's date (`added`) and the
// duration (`newDays`); the player decides. Failures that matter: a setting
// lost on a config export/import, a track uploaded before the setting with no
// date at all, an odd value reaching players, or the badge shown with the
// setting off.
import { readFileSync, mkdtempSync, writeFileSync, utimesSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { fileURLToPath } from 'node:url';
import { dirname, join } from 'node:path';
import * as fs from 'node:fs';
import * as path from 'node:path';

const here = dirname(fileURLToPath(import.meta.url));
const root = join(here, '..');
const R = (...p) => readFileSync(join(root, ...p), 'utf8');
const proxy = R('proxy.js');
const music = R('public', 'modules', 'music.mjs');
const admin = R('public', 'admin.html');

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
function lift(src, names, params, extra) {
  const fns = names.map(function (fn) {
    const h = src.indexOf('function ' + fn + '(');
    const args = src.slice(h + ('function ' + fn + '(').length, src.indexOf(')', h));
    return 'function ' + fn + body(src, fn).replace(/^\{/, '(' + args + ') {');
  });
  return new Function(...params, (extra || '') + fns.join('\n') + '\nreturn {' + names.join(',') + '};');
}

// ── 1. Server: duration and dates, actually run ───────────────────────────
const dir = mkdtempSync(join(tmpdir(), 'mnew-'));
writeFileSync(join(dir, 'old.mp3'), 'x');
const OLD = Date.UTC(2026, 0, 2);
utimesSync(join(dir, 'old.mp3'), OLD / 1000, OLD / 1000);
const cfg = {};
const srv = lift(proxy, ['musicNewDays', 'musicAddedAt', '_musicWithAdded'],
  ['_adminConfig', 'fs', 'path', 'MUSIC_DIR'],
  'const MUSIC_NEW_DAYS = [0, 1, 7, 15, 30, 60, 180]; const MUSIC_NEW_DAYS_DEFAULT = 15; const _musicMtime = new Map();\n')(cfg, fs, path, dir);
ok(srv.musicNewDays() === 15, 'never set: 15 days');
cfg.musicNewDays = 0; ok(srv.musicNewDays() === 0, 'off is kept');
cfg.musicNewDays = 60; ok(srv.musicNewDays() === 60, 'two months is kept');
cfg.musicNewDays = 45; ok(srv.musicNewDays() === 15, 'an odd value falls back to the default');
ok(srv.musicAddedAt({ addedAt: 1234 }) === 1234, 'an entry added since the setting carries its date');
ok(Math.abs(srv.musicAddedAt({ file: '/music/old.mp3' }) - OLD) < 2000, 'an older track takes the date of its MP3');
ok(srv.musicAddedAt({ file: 'https://radio.example/a', stream: true }) === 0, 'an older radio has no date');
ok(srv.musicAddedAt({ file: '/music/missing.mp3' }) === 0, 'a missing file has no date');
ok(srv._musicWithAdded({ id: 'r', stream: true, file: 'https://x' }).added === undefined, 'no date, no field');

ok(/'musicNewDays'/.test(proxy.slice(proxy.indexOf('const ADMIN_CONFIG_KEYS'), proxy.indexOf(']);', proxy.indexOf('const ADMIN_CONFIG_KEYS')))),
  'the setting survives a config export/import');
ok((proxy.match(/active: true, addedAt: Date\.now\(\)/g) || []).length === 4, 'upload, URL import, radio and M3U import all date the entry');
ok(/tracks: musicListForClient\(\), newDays: musicNewDays\(\)/.test(proxy), 'the manifest tells players the duration');
ok(/_musicWithAdded\(t\)/.test(body(proxy, 'musicListForClient')), 'and each entry its date');
const route = proxy.slice(proxy.indexOf("'/admin/music-new-days'"), proxy.indexOf("'/admin/music-new-days'") + 700);
ok(/hasScope\('music'/.test(route) && /MUSIC_NEW_DAYS\.indexOf\(d\.days\) < 0/.test(route), 'the route needs the music scope and refuses other values');

// ── 2. Player ─────────────────────────────────────────────────────────────
const mk = (d) => new Function('return function(t){ var _newDays=' + d + ';' + body(music, '_isNew').slice(1, -1) + '};')();
const now = Date.now();
ok(mk(7)({ added: now - 6 * 86400000 }) === true, 'six days old with 7 days: NEW');
ok(mk(7)({ added: now - 8 * 86400000 }) === false, 'eight days old with 7 days: not NEW');
ok(mk(0)({ added: now }) === false, 'setting off: never NEW');
ok(mk(180)({}) === false, 'no date: never NEW');
ok(mk(1)({ added: now + 3600000 }) === true, 'a date ahead of the device clock still counts as NEW');
ok(/_newDays = \(j && typeof j\.newDays === 'number'/.test(music), 'the duration comes from the manifest');
ok((music.match(/_isNew\(cur\) \? _newBadge\(\)/g) || []).length === 2, 'badge beside the title in both player layouts');
ok(/\(_isNew\(t\) \? _newBadge\(\) : ''\)/.test(music), 'and at the end of the row in the list');
ok((music.match(/_anyNew\((true|false)\) \?/g) || []).length === 2, 'a dot on the count of a tab holding something new');

// ── 3. Admin ──────────────────────────────────────────────────────────────
ok(/id="mzNewDays"/.test(admin) && ['0', '1', '7', '15', '30', '60', '180'].every((v) => admin.includes('<option value="' + v + '">', admin.indexOf('id="mzNewDays"'))),
  'the admin picks off, 1, 7, 15, 30 days, 2 or 6 months');
ok(/'\/admin\/music-new-days'/.test(admin), 'Save sends it');
ok(/function mzNewHint\(/.test(admin), 'and the card says how many entries wear the badge');

console.log(fail ? `FAIL ${fail}/${n}` : `OK ${n}/${n}`);
process.exit(fail ? 1 : 0);
