#!/usr/bin/env node
// Game chat / info panel shown state kept for the next game (web.18,
// public/modules/ui/panel-keep.mjs, parity with upstream QML 39c59d4).
// Run: node scripts/test-panel-keep.mjs
import fs from 'fs';
import path from 'path';

let pass = 0, fail = 0;
function ok(cond, label) {
  if (cond) { pass++; console.log('  ✓ ' + label); }
  else { fail++; console.log('  ✗ ' + label); }
}

// ── Fake page ──
const store = {};
globalThis.localStorage = {
  getItem: (k) => (k in store ? store[k] : null),
  setItem: (k, v) => { store[k] = String(v); },
  removeItem: (k) => { delete store[k]; },
};
const els = {
  'g-chat-panel': { style: { display: 'none' } },
  'g-log-panel': { style: { display: 'none' } },
};
globalThis.document = { getElementById: (id) => els[id] || null };
globalThis.window = globalThis;
let big = true, adaptive = false;
window._winGate = () => big;
window.isAdaptivePlay = () => adaptive;
const calls = [];
// Same shape as pokerth.js: flip the display, store through _gpkRemember,
// and note whether the focus would have been taken.
window.toggleGameChat = function () {
  const p = els['g-chat-panel'], open = p.style.display === 'none';
  p.style.display = open ? 'flex' : 'none';
  window._gpkRemember('chat', open);
  calls.push({ which: 'chat', open, quiet: !!window.__gpkRestoring });
};
window.toggleLog = function () {
  const p = els['g-log-panel'], open = p.style.display === 'none';
  p.style.display = open ? '' : 'none';
  window._gpkRemember('info', open);
  calls.push({ which: 'info', open, quiet: !!window.__gpkRestoring });
};

const M = await import('../public/modules/ui/panel-keep.mjs');

// Pure rule
ok(M.canRestore({ bigScreen: true, adaptive: false }), 'large screen: restored');
ok(!M.canRestore({ bigScreen: false, adaptive: false }), 'phone / small screen: not restored (option B)');
ok(!M.canRestore({ bigScreen: true, adaptive: true }), 'adaptive extra-large layout (drawers): not restored');
ok(!M.canRestore(null), 'no environment: not restored');

// Default
ok(M.wanted('chat') === false && M.wanted('info') === false, 'nothing stored: both folded in (QML default)');
ok(M.restore().length === 0 && calls.length === 0, 'nothing stored: restore changes nothing');

// The user opens both during a game
window.toggleGameChat(); window.toggleLog();
ok(store.pth_gchat_shown === '1' && store.pth_ginfo_shown === '1', 'opening stores « shown »');

// New page (reload / next visit): panels start hidden in the HTML
els['g-chat-panel'].style.display = 'none'; els['g-log-panel'].style.display = 'none';
calls.length = 0;
let done = M.restore();
ok(done.join() === 'chat,info' && els['g-chat-panel'].style.display === 'flex' && els['g-log-panel'].style.display === '',
  'next game on a large screen: both come back shown');
ok(calls.every(c => c.quiet), 'reopened without taking the keyboard focus');
ok(window.__gpkRestoring === false, 'focus flag cleared afterwards');

// Same page, next game: nothing to do
calls.length = 0;
ok(M.restore().length === 0 && calls.length === 0, 'already in the stored state: nothing toggled');

// The user closes the chat
window.toggleGameChat();
ok(store.pth_gchat_shown === '0', 'closing stores « folded in »');
els['g-chat-panel'].style.display = 'flex';   // e.g. state left open in another tab's DOM
calls.length = 0;
done = M.restore();
ok(done.join() === 'chat' && els['g-chat-panel'].style.display === 'none', 'stored « folded in » closes a shown panel');

// Phone: stored « shown » but nothing opens
store.pth_gchat_shown = '1';
els['g-chat-panel'].style.display = 'none';
big = false; calls.length = 0;
ok(M.restore().length === 0 && els['g-chat-panel'].style.display === 'none', 'phone: stays folded in even if stored shown');
big = true; adaptive = true;
ok(M.restore().length === 0, 'adaptive layout: stays folded in');
adaptive = false;

// A toggle that throws does not leave the focus flag set
const real = window.toggleGameChat;
window.toggleGameChat = () => { throw new Error('x'); };
M.restore();
ok(window.__gpkRestoring === false, 'a failing toggle does not leave the focus flag on');
window.toggleGameChat = real;

// Wiring
const root = path.resolve('.');
const pj = fs.readFileSync(path.join(root, 'public/pokerth.js'), 'utf8');
const ss = fs.readFileSync(path.join(root, 'public/modules/net/session.mjs'), 'utf8');
const sw = fs.readFileSync(path.join(root, 'public/sw.js'), 'utf8');
ok(/_gpkRemember\('chat', open\)/.test(pj) && /_gpkRemember\('info', isHidden\)/.test(pj), 'pokerth.js toggles store the state');
ok(/inp && !window\.__gpkRestoring\) setTimeout/.test(pj), 'toggleGameChat skips the focus while restoring');
ok(/from '\.\.\/ui\/panel-keep\.mjs'/.test(ss) && /id === 's-game'\) setTimeout\(function \(\) \{ try \{ _restoreGamePanels\(\)/.test(ss),
  'session.mjs restores on the game screen');
ok(sw.includes("'/modules/ui/panel-keep.mjs'"), 'precached by the service worker');

console.log('\n' + (fail ? 'FAIL ' + fail : 'ALL OK') + ' (' + pass + ' passed)');
process.exit(fail ? 1 : 0);
