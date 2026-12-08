#!/usr/bin/env node
// Hidden lobby (2.1.12-web.15, claude/ANALYSE_LOGS_2026-12-08.md §1).
// A page hidden in the lobby with no seat does not reconnect on its own: it
// waits until it is shown again. Checks the pure rule of
// public/modules/net/hidden-lobby.mjs and that every automatic reconnect path
// asks it before opening a socket.
// Run: node scripts/test-hidden-lobby.mjs
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const root = path.dirname(path.dirname(fileURLToPath(import.meta.url)));
let fails = 0;
function ok(cond, label) { console.log((cond ? '  ✓ ' : '  ✗ ') + label); if (!cond) fails++; }

// The module imports ../ui/misc.mjs (DOM, window): test the rule on its own
// source, without the import line.
const src = fs.readFileSync(path.join(root, 'public/modules/net/hidden-lobby.mjs'), 'utf8');
const m = src.match(/export function shouldDefer\(s\) \{[\s\S]*?\n\}/);
ok(!!m, 'shouldDefer found');
const shouldDefer = new Function(m[0].replace('export ', '') + '\nreturn shouldDefer;')();

const base = { hidden: true, lobby: true, game: false, waitingSeat: false, offline: false };
console.log('Rule');
ok(shouldDefer(base) === true, 'hidden lobby, no seat → wait');
ok(shouldDefer({ ...base, hidden: false }) === false, 'visible lobby → reconnect');
ok(shouldDefer({ ...base, waitingSeat: true }) === false, 'hidden waiting room with a seat → reconnect');
ok(shouldDefer({ ...base, game: true }) === false, 'hidden table (player or spectator) → reconnect');
ok(shouldDefer({ ...base, lobby: false }) === false, 'hidden, other screen → unchanged');
ok(shouldDefer({ ...base, offline: true }) === false, 'training → unchanged');
ok(shouldDefer(null) === false, 'no state → unchanged');

console.log('Wiring');
const pj = fs.readFileSync(path.join(root, 'public/pokerth.js'), 'utf8');
const ses = fs.readFileSync(path.join(root, 'public/modules/net/session.mjs'), 'utf8');
const n = (s, re) => (s.match(re) || []).length;
ok(n(pj, /_deferHiddenLobby\('close'\)/g) === 1, 'pokerth.js: first close handler asks');
ok(n(pj, /_deferHiddenLobby\('retry'\)/g) === 3, 'pokerth.js: first retry timer, _reconnectContinue and _reconnectOpen ask');
ok(n(ses, /_deferHiddenLobby\('resume'\)/g) === 1, 'session.mjs: _maybeReconnectOnResume asks');
ok(/function _forceReconnect[\s\S]{0,1600}_deferHiddenLobby\(/.test(ses), 'session.mjs: _forceReconnect asks');
const sw = fs.readFileSync(path.join(root, 'public/sw.js'), 'utf8');
ok(sw.includes("'/modules/net/hidden-lobby.mjs'"), 'sw.js precaches the module');

console.log(fails ? '\n✗ ' + fails + ' failure(s)' : '\n✓ all good');
process.exit(fails ? 1 : 0);
