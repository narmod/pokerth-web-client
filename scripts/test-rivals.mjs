#!/usr/bin/env node
// « Les Rivaux », step 2 (2.1.12-web.26): the 25 new bot characters are won in
// training mode — a rival by knocking it out yourself, a boss by winning a
// table it sits at — and saved in localStorage 'pth_rivals'.
// Run: node scripts/test-rivals.mjs
import path from 'path';
import { fileURLToPath } from 'url';
import { JSDOM } from 'jsdom';
const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const dom = new JSDOM('<!doctype html><html><body></body></html>', { url: 'http://localhost/' });
for (const k of ['window', 'document', 'localStorage', 'navigator', 'CustomEvent', 'Event']) { try { globalThis[k] = k === 'window' ? dom.window : dom.window[k]; } catch (e) {} }
const toasts = [];
dom.window.showToast = (msg, o) => toasts.push({ msg, icon: o && o.icon });
const events = [];
dom.window.addEventListener('pth-rival-unlocked', e => events.push(e.detail));

const { rivalUnlock, rivalsUnlocked, rivalIsUnlocked, RIVAL_TOTAL, RIVAL_NAMES } = await import(path.join(root, 'public/modules/offline/rivals.mjs'));
const { FakeServer } = await import(path.join(root, 'public/modules/offline/server.mjs'));
const sleep = ms => new Promise(r => setTimeout(r, ms));

let n = 0, fail = 0;
const ok = (c, m) => { n++; if (c) console.log('  ✓ ' + m); else { fail++; console.log('  ✗ ' + m); } };

// ── storage and API ──
localStorage.clear();
ok(RIVAL_TOTAL === 25 && RIVAL_NAMES.length === 25, '25 characters to win');
ok(rivalsUnlocked().size === 0, 'nothing won at first');
ok(rivalUnlock('Shark', 0) === false, 'a studio character (Shark) is not a rival: nothing to unlock');
ok(rivalUnlock('Nobody', 0) === false, 'unknown name: refused');
ok(rivalUnlock('Nit Nelson', 0) === true && rivalIsUnlocked('Nit Nelson'), 'a rival is unlocked once');
ok(rivalUnlock('Nit Nelson', 0) === false, '… and only once');
ok(JSON.parse(localStorage.getItem('pth_rivals')).includes('Nit Nelson'), 'saved in localStorage pth_rivals');
localStorage.setItem('pth_rivals', JSON.stringify(['Nit Nelson', 'Ghost', 42]));
ok(rivalsUnlocked().size === 1, 'stray names in storage are ignored');
localStorage.setItem('pth_rivals', '{oops');
ok(rivalsUnlocked().size === 0, 'corrupt storage reads as empty');
localStorage.clear();
rivalUnlock('Nit Nelson', 0); rivalUnlock('Vault Vera', 0);
await sleep(30);
ok(toasts.length === 1 && /Nit Nelson/.test(toasts[0].msg) && toasts[0].icon === '\uD83C\uDFAD', 'toast for a rival right away (delay 0), boss toast queued after it');
ok(events.length === 1 && events[0].name === 'Nit Nelson' && events[0].boss === false, 'pth-rival-unlocked event');
ok(rivalIsUnlocked('Vault Vera'), 'second unlock saved at once, its toast queued after the first');

// ── fake-server hooks ──
function rig(bots) {
  localStorage.clear();
  const srv = new FakeServer({ me: { name: 'Me' }, botPool: [['B1', 'x', 'rock']], rng: Math.random, pace: () => {} });
  srv.deliver = () => {};
  srv.players = [{ id: 1, name: 'Me', isBot: false }].concat(bots.map((b, i) => ({ id: i + 2, name: b, isBot: true })));
  srv.meId = 1;
  return srv;
}
{
  const s = rig(['Fold Freddy', 'Shark']);
  s.table = { h: { results: [{ playerId: 1, won: 400 }, { playerId: 2, won: 0 }] } };
  s._rivalKo(2);
  ok(rivalIsUnlocked('Fold Freddy'), 'rival busts in a hand I win → unlocked');
}
{
  const s = rig(['Fold Freddy']);
  s.table = { h: { results: [{ playerId: 1, won: 0 }, { playerId: 3, won: 400 }] } };
  s._rivalKo(2);
  ok(!rivalIsUnlocked('Fold Freddy'), 'rival knocked out by another bot → not unlocked');
}
{
  const s = rig(['Vault Vera']);
  s.table = { h: { results: [{ playerId: 1, won: 400 }] } };
  s._rivalKo(2);
  ok(!rivalIsUnlocked('Vault Vera'), 'a boss is not won by a knock-out');
  s._rivalBosses(2, 0);
  ok(!rivalIsUnlocked('Vault Vera'), 'table won by a bot → boss not unlocked');
  s._rivalBosses(1, 0);
  ok(rivalIsUnlocked('Vault Vera'), 'table won by me → boss at the table unlocked');
}
{
  const s = rig(['Big Slick', 'Steady Eddie']);
  s._rivalBosses(1, 0);
  ok(rivalIsUnlocked('Big Slick') && !rivalIsUnlocked('Steady Eddie'), 'table win unlocks the bosses only, not the rivals');
}
{
  const s = rig(['Fold Freddy']);
  s.table = null;
  let threw = false; try { s._rivalKo(2); s._rivalBosses(undefined, 0); } catch (e) { threw = true; }
  ok(!threw && !rivalIsUnlocked('Fold Freddy'), 'no table / no winner: no throw, nothing unlocked');
}

// ── account sync + backup file (pokerth.js, web.27): union merge ──
{
  const fs = await import('fs');
  const pjs = fs.readFileSync(path.join(root, 'public/pokerth.js'), 'utf8');
  const body = (name) => { const h = pjs.indexOf('function ' + name + '('); if (h < 0) return ''; let i = pjs.indexOf('{', h), d = 0; for (let j = i; j < pjs.length; j++) { if (pjs[j] === '{') d++; else if (pjs[j] === '}') { d--; if (!d) return pjs.slice(h, j + 1); } } return ''; };
  const ls = {}; const _cfgLs = k => (k in ls ? ls[k] : null);
  const localStorage = { setItem: (k, v) => { ls[k] = String(v); }, getItem: _cfgLs };
  const merge = Function('_cfgLs', 'localStorage', body('_rivalsList') + '\n' + body('_rivalsMergeIn') + '\nreturn _rivalsMergeIn;')(_cfgLs, localStorage);
  ls.pth_rivals = JSON.stringify(['Nit Nelson', 'Big Slick']);
  const push = merge({ pth_rivals: JSON.stringify(['Big Slick', 'Lucky Luna']) });
  ok(JSON.parse(ls.pth_rivals).sort().join() === 'Big Slick,Lucky Luna,Nit Nelson', 'remote faces are added, local ones kept (union)');
  ok(push === true, 'local had a face the account lacked → push back');
  ok(merge({ pth_rivals: ls.pth_rivals }) === false, 'same list → nothing to push');
  const before = ls.pth_rivals;
  merge({ pth_rivals: '[]' }); merge({ pth_rivals: '{bad' }); merge({ pth_rivals: JSON.stringify([42, '<x>'.repeat(20)]) }); merge({});
  ok(ls.pth_rivals === before, 'an older, empty or corrupt value never removes a face');
  ok(/_RIVALS_SYNC_KEYS\.forEach/.test(body('_cfgWebCollect')), 'pth_rivals is sent with the account settings');
  ok(/_rivalsMergeIn\(o\)/.test(body('_cfgWebApply')), 'and merged on arrival, not overwritten');
  const rest = body('_applyWebBackupRec');
  ok(/_rivalsMergeIn\(rec\.keys\)/.test(rest) && /k === 'pth_rivals'\) return/.test(rest), 'restoring a backup file merges the won faces instead of replacing them');
  ok(!/pth_rivals/.test(pjs.slice(pjs.indexOf('var _BACKUP_SKIP'), pjs.indexOf('};', pjs.indexOf('var _BACKUP_SKIP')))), 'the backup file carries pth_rivals');
  ok(/addEventListener\('pth-rivals-changed'/.test(pjs), 'a new face marks the settings to push');
}
{
  let got = 0; dom.window.addEventListener('pth-rivals-changed', () => got++);
  localStorage.clear(); rivalUnlock('Sticky Steve', 99999);
  ok(got === 1, 'pth-rivals-changed fires as soon as a face is saved (before its toast)');
}

console.log(`${n - fail}/${n} passed`);
process.exit(fail ? 1 : 0);
