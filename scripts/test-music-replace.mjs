#!/usr/bin/env node
// Admin « Replace file » for an existing music track (web.21), run against the
// real proxy. Server move of 15/12: the catalogue came along, the MP3s (kept
// outside git) did not; the admin upload could only create NEW entries.
// Run: node scripts/test-music-replace.mjs
import { spawn } from 'node:child_process';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
const root = path.join(path.dirname(fileURLToPath(import.meta.url)), '..');
const cfgFile = path.join(fs.mkdtempSync(path.join(os.tmpdir(), 'mzrep-')), 'admin-config.json');
const ID = 'zz-replace-test';
fs.writeFileSync(cfgFile, JSON.stringify({ musicTracks: [
  { id: ID, title: 'Replace test', artist: 'A', file: '/music/' + ID + '.mp3', active: true },
  { id: 'zz-radio', title: 'Radio', file: 'https://example.org/s', stream: true, active: true } ] }));
try { fs.rmSync(root + '/public/music/' + ID + '.mp3', { force: true }); } catch (e) {}
const PORT = 18000 + Math.floor(Math.random() * 900), TOK = 'tok-test-' + Date.now();
const child = spawn(process.execPath, ['proxy.js', '--notls', String(PORT)], { cwd: root, env: { ...process.env, ADMIN_CONFIG_FILE: cfgFile, STATS_ADMIN_TOKEN: TOK } });
let log = ''; child.stdout.on('data', d => log += d); child.stderr.on('data', d => log += d);
await new Promise(r => setTimeout(r, 3000));
const B = 'http://127.0.0.1:' + PORT, H = { Authorization: 'Bearer ' + TOK };
const j = async (p, o) => { const r = await fetch(B + p, o); return [r.status, await r.json().catch(() => null)]; };
let ok = 0, bad = 0; const t = (c, m) => { c ? ok++ : bad++; console.log((c ? '  ✓ ' : '  ✗ ') + m); };
let [, L] = await j('/admin/music-list', { headers: H });
let me = L.tracks.find(x => x.id === ID), ra = L.tracks.find(x => x.id === 'zz-radio');
t(me && me.missing === true, 'track without file flagged missing');
t(ra && !ra.missing, 'radio never flagged');
const mp3 = Buffer.concat([Buffer.from('ID3'), Buffer.alloc(1500000, 7)]);   // > 1 chunk
const OLD = Date.UTC(2025, 4, 1);
let [s1, b1] = await j('/admin/music-upload-begin', { method: 'POST', headers: { ...H, 'Content-Type': 'application/json' }, body: JSON.stringify({ replace: 'nope', size: 10 }) });
t(s1 === 404, 'unknown id refused (404)');
[s1] = await j('/admin/music-upload-begin', { method: 'POST', headers: { ...H, 'Content-Type': 'application/json' }, body: JSON.stringify({ replace: 'zz-radio', size: 10 }) });
t(s1 === 404, 'radio refused (404)');
[s1, b1] = await j('/admin/music-upload-begin', { method: 'POST', headers: { ...H, 'Content-Type': 'application/json' }, body: JSON.stringify({ replace: ID, size: mp3.length, mtime: OLD }) });
t(s1 === 200 && b1.uid, 'begin with replace, no title needed');
let off = 0, seq = 0;
while (off < mp3.length) { const sl = mp3.subarray(off, off + b1.chunkMax); const [sc] = await j('/admin/music-upload-chunk?uid=' + b1.uid + '&seq=' + seq, { method: 'POST', headers: { ...H, 'Content-Type': 'application/octet-stream' }, body: sl }); if (sc !== 200) { t(false, 'chunk ' + seq); break; } off += sl.length; seq++; }
const [s3, b3] = await j('/admin/music-upload-finish', { method: 'POST', headers: { ...H, 'Content-Type': 'application/json' }, body: JSON.stringify({ uid: b1.uid }) });
t(s3 === 200 && b3.replaced === true && b3.id === ID, 'finish: replaced under the same id');
const fp = root + '/public/music/' + ID + '.mp3';
t(fs.existsSync(fp) && fs.statSync(fp).size === mp3.length, 'file written under <id>.mp3');
t(Math.abs(fs.statSync(fp).mtimeMs - OLD) < 2000, 'MP3 date = the local file date (no false NEW badge)');
[, L] = await j('/admin/music-list', { headers: H });
t(L.tracks.filter(x => x.id.startsWith('zz-')).length === 2 && !L.tracks.find(x => x.id === ID).missing, 'no new entry, no longer missing');
const r = await fetch(B + '/music/' + ID + '.mp3'); t(r.status === 200, 'served to players (' + r.status + ' ' + r.headers.get('content-type') + ')');
const cfg = JSON.parse(fs.readFileSync(cfgFile, 'utf8')); t(cfg.musicTracks.length === 2, 'admin config unchanged');
// second replace keeps the existing file date
fs.utimesSync(fp, OLD / 1000 - 86400, OLD / 1000 - 86400);
[s1, b1] = await j('/admin/music-upload-begin', { method: 'POST', headers: { ...H, 'Content-Type': 'application/json' }, body: JSON.stringify({ replace: ID, size: 4, mtime: Date.now() }) });
await j('/admin/music-upload-chunk?uid=' + b1.uid + '&seq=0', { method: 'POST', headers: { ...H, 'Content-Type': 'application/octet-stream' }, body: Buffer.from('ID3x') });
await j('/admin/music-upload-finish', { method: 'POST', headers: { ...H, 'Content-Type': 'application/json' }, body: JSON.stringify({ uid: b1.uid }) });
t(Math.abs(fs.statSync(fp).mtimeMs - (OLD - 86400000)) < 2000, 'file present: its own date is kept');
child.kill(); fs.rmSync(fp, { force: true });
t(/music file replaced: zz-replace-test/.test(log), 'logged on the proxy');

// Admin page wiring (static)
const adm = fs.readFileSync(path.join(root, 'public/admin.html'), 'utf8');
t(/function mzReplace\(p\)/.test(adm) && /\{replace:p\.id,mtime:f\.lastModified\|\|0,token:tok\(\)\}/.test(adm), 'admin: Replace file sends replace id + file date');
t(/if\(!p\.stream\)\{ var rf=document\.createElement\('button'\)/.test(adm), 'admin: button on every track, never on a radio');
t(/if\(p\.missing\)\{ var mb=/.test(adm) && /MP3 missing/.test(adm), 'admin: missing badge in the list and the tile');

console.log('\n' + (bad ? 'FAIL ' + bad : 'ALL OK') + ' (' + ok + ' passed)');
process.exit(bad ? 1 : 0);
