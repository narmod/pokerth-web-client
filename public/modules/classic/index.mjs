// ═══════════════════════════════════════════════════════════════════
// classic/index.mjs — switches the "Classic" table on and off.
//
// The official client offers two layouts from 2.2.0 on: Modern and Classic
// (QmlClassicMode), the latter on the desktop only. Same rule here: a window of
// at least 900 × 560 px and a mouse; anything else keeps the modern table.
// Loaded on demand (window._classicApply), nothing of it costs a player who
// does not use it.
// PokerTH — © the PokerTH project; Classic mode of the QML client by
// Kai Philipp (sp0ck), https://github.com/pokerth/pokerth — AGPL-3.0.
// ═══════════════════════════════════════════════════════════════════
import { S } from '../game/state.mjs';
import { loadStyle, styleVars, catalogue, pickOf } from './style.mjs';
import { ClassicTable } from './table.mjs';

let table = null, style = null, wait = null, saved = null;

// Captions the modern table does not have. English until the mode is opened to
// everybody (docs/ROADMAP.md); the rest comes from the language catalogues.
const EN = { view: 'View', settings: 'Settings', modern: 'Modern layout', toggle: 'Show/Hide: %1', hands: 'Hands', away: 'Away',
  chance: 'Chance', speed: 'Speed', stop: 'Stop', start: 'Start', lobby: 'Lobby',
  save: 'Save', spectators: 'Spectators', tables: 'Game table style …', decks: 'Card deck style …' };
window.clsText = (k, a) => EN[k].replace('%1', a || '');

export function allowed() {
  return window.innerWidth >= 900 && window.innerHeight >= 560
    && !!(window.matchMedia && window.matchMedia('(hover: hover) and (pointer: fine)').matches);
}
const wanted = () => !!(window._advGet && window._advGet('classic_mode', false)) && allowed()
  && !!S._gameStarted && !!document.querySelector('#s-game.active');

function css() {
  if (document.getElementById('cls-css')) return Promise.resolve();
  return new Promise((ok, no) => {
    const l = document.createElement('link'); l.id = 'cls-css'; l.rel = 'stylesheet'; l.href = '/classic/classic.css';
    l.onload = ok; l.onerror = () => { l.remove(); no(new Error('classic.css')); };
    document.head.appendChild(l);
  });
}

// ── Style and deck: pth_classic_table / pth_classic_deck ───────────────────
const get = (k) => { try { return localStorage.getItem('pth_classic_' + k) || 'default'; } catch (e) { return 'default'; } };
async function load() {
  const c = await catalogue();
  const id = pickOf(c.tables, get('table')).id, d = pickOf(c.decks, get('deck'));
  const st = await loadStyle(id).catch(() => loadStyle('default'));
  const v = styleVars(st, st._base);
  v['--c-deck'] = 'url("/classic/cards/' + d.id + '/deck.webp")';
  st._vars = v; st._big = !!d.big;
  return st;
}
function dress() {
  const r = table.root;
  for (const n of [...r.style]) if (n.startsWith('--c-')) r.style.removeProperty(n);
  for (const k of Object.keys(style._vars)) r.style.setProperty(k, style._vars[k]);
  r.classList.toggle('bigidx', style._big);
}
// Picker with previews (settings dialog, « Game table style » / « Card deck style »)
window._clsPick = async function (kind) {
  const list = (await catalogue())[kind], key = kind === 'tables' ? 'table' : 'deck', dir = kind === 'tables' ? 'table' : 'cards';
  const dlg = document.createElement('dialog'); dlg.id = 'cls-pick';
  const h = document.createElement('div'); h.className = 'ph'; h.textContent = EN[kind].replace(' …', '');
  const x = document.createElement('button'); x.type = 'button'; x.textContent = '✕'; x.setAttribute('aria-label', window.t('closeTooltip')); x.onclick = () => dlg.close(); h.appendChild(x);
  const g = document.createElement('div'); g.className = 'pg'; dlg.append(h, g);
  const cur = pickOf(list, get(key)).id;
  for (const s of list) {
    const b = document.createElement('button'); b.type = 'button'; b.setAttribute('aria-pressed', s.id === cur ? 'true' : 'false');
    const i = document.createElement('img'); i.loading = 'lazy'; i.alt = ''; i.src = '/classic/' + dir + '/' + s.id + '/preview.webp';
    const n = document.createElement('b'); n.textContent = s.name;
    const a = document.createElement('span'); a.textContent = s.by;
    b.append(i, n, a);
    b.onclick = async () => {
      try { localStorage.setItem('pth_classic_' + key, s.id); } catch (e) {}
      g.querySelectorAll('button').forEach((q) => q.setAttribute('aria-pressed', q === b ? 'true' : 'false'));
      try { style = await load(); if (table) { dress(); table.restyle(style); } } catch (e) { console.error('[classic]', e); }
    };
    g.appendChild(b);
  }
  dlg.addEventListener('close', () => dlg.remove());
  dlg.addEventListener('click', (e) => { if (e.target === dlg) dlg.close(); });
  document.body.appendChild(dlg); dlg.showModal();
};

async function on() {
  if (table || wait) return;
  wait = Promise.all([css(), style || load()]);
  try { style = (await wait)[1]; } catch (e) { console.error('[classic]', e); wait = null; return; }
  wait = null;
  if (!wanted()) return;
  // Close the drawers of the modern table before their contents move.
  ['g-chat-panel', 'g-log-panel'].forEach((id) => { const p = document.getElementById(id); if (p) p.style.display = 'none'; });
  table = new ClassicTable(style);
  dress();
  document.documentElement.setAttribute('data-layout', 'classic'); window._classicOn = true;
  saved = { chat: window.toggleGameChat, log: window.toggleLog, tab: window.gipOpenTab, hands: window.toggleHandsHelp };
  // panel-keep.mjs restores the modern drawers at the start of a game
  const tab = (side, i) => () => { if (!window.__gpkRestoring && table) table.toggleTab(side, i); };
  window.toggleGameChat = tab('left', 1); window.toggleLog = tab('right', 0); window.toggleHandsHelp = tab('left', 0);
  window.gipOpenTab = (x) => tab('right', x === 'odds' ? 2 : 0)();
  table.mount();
}

function off() {
  if (!table) return;
  const t = table; table = null;
  t.unmount();
  document.documentElement.removeAttribute('data-layout'); window._classicOn = false;
  window.toggleGameChat = saved.chat; window.toggleLog = saved.log; window.gipOpenTab = saved.tab;
  window.toggleHandsHelp = saved.hands; saved = null;
  if (window.renderSeats) window.renderSeats();
}

export function apply() { if (wanted()) on(); else off(); }
export const isOn = () => !!table;

window.addEventListener('resize', apply);
new MutationObserver(apply).observe(document.getElementById('s-game'), { attributes: true, attributeFilter: ['class'] });
// The table window opens with the first hand, as in the widget client.
new MutationObserver(apply).observe(document.getElementById('g-seats'), { childList: true });
apply();
