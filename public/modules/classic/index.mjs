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
import { loadStyle, styleVars, catalogue, pickOf, IMGSET, pic2x } from './style.mjs';
import { ClassicTable } from './table.mjs';
import { lobbyOn, lobbyOff } from './lobby.mjs';

let table = null, style = null, wait = null, saved = null;

// Captions: clsXxx of the language catalogues, the others are shared with the
// modern table.
const KEYS = { chance: 'gipTabOdds', spectators: 'piSpectators', tables: 'sectionTable', decks: 'sectionDeck', backs: 'sectionCardback' };
window.clsText = (k) => window.t(KEYS[k] || 'cls' + k[0].toUpperCase() + k.slice(1));

export function allowed() {
  return window.innerWidth >= 900 && window.innerHeight >= 560
    && !!(window.matchMedia && window.matchMedia('(hover: hover) and (pointer: fine)').matches);
}
const chosen = () => !!(window._advGet && window._advGet('classic_mode', false)) && allowed();
const wanted = () => chosen()
  && !!S._gameStarted && !!document.querySelector('#s-game.active');

function css() {
  if (document.getElementById('cls-css')) return Promise.resolve();
  return new Promise((ok, no) => {
    const l = document.createElement('link'); l.id = 'cls-css'; l.rel = 'stylesheet'; l.href = '/classic/classic.css';
    l.onload = ok; l.onerror = () => { l.remove(); no(new Error('classic.css')); };
    document.head.appendChild(l);
  });
}

// ── Style, deck and card back: pth_classic_table / _deck / _back ───────────────────
const get = (k) => { try { return localStorage.getItem('pth_classic_' + k) || 'default'; } catch (e) { return 'default'; } };
// The deck's own back, those of the official client, and the imported picture
// (« Card back › Imported image » of the modern table).
function backs(c) {
  const l = [{ id: 'default', name: window.t('cardbackAuto'), by: '' }].concat(c.backs.map((x) => ({ ...x, src: '/classic/back/' + x.id + '.webp' })));
  let own = null; try { own = localStorage.getItem('pth_cardback_img'); } catch (e) {}
  if (own && /^data:image\/[\w.+-]+;base64,[\w+/=]+$/.test(own)) l.push({ id: 'own', name: window.t('cardbackCustom'), by: '', src: own });
  return l;
}
async function load() {
  const c = await catalogue();
  const id = pickOf(c.tables, get('table')).id, d = pickOf(c.decks, get('deck'));
  const st = await loadStyle(id).catch(() => loadStyle('default'));
  const v = styleVars(st, st._base);
  // Every gallery deck ships a deck@2x.webp twin (see ATTRIBUTION.md).
  v['--c-deck'] = IMGSET ? pic2x('/classic/cards/' + d.id + '/', 'deck.webp') : 'url("/classic/cards/' + d.id + '/deck.webp")';
  const b = backs(c).find((x) => x.id === get('back')) || {};
  if (b.src) v['--c-back'] = (IMGSET && b.src[0] === '/') ? pic2x('', b.src) : 'url("' + b.src + '")';
  st._vars = v; st._big = !!d.big; st._back = !!b.src;
  return st;
}
function dress() {
  const r = table.root;
  for (const n of [...r.style]) if (n.startsWith('--c-')) r.style.removeProperty(n);
  for (const k of Object.keys(style._vars)) r.style.setProperty(k, style._vars[k]);
  r.classList.toggle('bigidx', style._big); r.classList.toggle('ownback', style._back);
}
// Picker with previews (settings dialog, « Game table style » / « Card deck style » / flipside)
window._clsPick = async function (kind) {
  await css();
  const dlg = document.createElement('dialog'); dlg.id = 'cls-pick';
  const h = document.createElement('div'); h.className = 'ph'; h.textContent = window.clsText(kind);
  const x = document.createElement('button'); x.type = 'button'; x.textContent = '✕'; x.setAttribute('aria-label', window.t('closeTooltip')); x.onclick = () => dlg.close(); h.appendChild(x);
  dlg.append(h, await grid(kind));
  dlg.addEventListener('close', () => dlg.remove());
  dlg.addEventListener('click', (e) => { if (e.target === dlg) dlg.close(); });
  document.body.appendChild(dlg); dlg.showModal();
};
// The choices of one kind, used by the picker and by Advanced options › Style.
async function grid(kind) {
  const cat = await catalogue(), list = kind === 'backs' ? backs(cat) : cat[kind], key = kind.slice(0, -1), dir = kind === 'tables' ? 'table' : 'cards';
  const g = document.createElement('div'); g.className = 'pg';
  const cur = pickOf(list, get(key)).id;
  for (const s of list) {
    const b = document.createElement('button'); b.type = 'button'; b.setAttribute('aria-pressed', s.id === cur ? 'true' : 'false');
    const i = document.createElement('img'); i.loading = 'lazy'; i.alt = ''; i.src = s.src || '/classic/' + dir + '/' + (kind === 'backs' ? pickOf(cat.decks, get('deck')).id : s.id) + '/preview.webp';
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
  return g;
}
// Advanced options › Style while the layout is Classic: its own table styles,
// decks and card backs. Returns false when the layout is Modern.
let paneTab = 'tables';
window._clsStylePane = function (host) {
  if (!chosen()) return false;
  host.className = 'cls-pane'; host.textContent = '';
  const bar = document.createElement('div'), out = document.createElement('div'); bar.className = 'cls-pt'; bar.setAttribute('role', 'tablist');
  const show = (kind) => {
    paneTab = kind;
    bar.querySelectorAll('button').forEach((b) => b.setAttribute('aria-selected', b.dataset.k === kind ? 'true' : 'false'));
    grid(kind).then((g) => { if (paneTab === kind) out.replaceChildren(g); }).catch((e) => console.error('[classic]', e));
  };
  for (const k of ['tables', 'decks', 'backs']) {
    const b = document.createElement('button'); b.type = 'button'; b.dataset.k = k; b.setAttribute('role', 'tab'); b.textContent = window.clsText(k); b.onclick = () => show(k); bar.appendChild(b);
  }
  host.append(bar, out); show(paneTab);
  return true;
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

// The Game speed setting (Settings → Local game) changed while a Classic
// table is open: follow it live — slider thumb and label included.
window._clsSpeedSync = function (v) { if (table) { table._sp = v; table.draw(); } };
// An advanced option the Classic table displays changed: redraw it.
window._clsDraw = function () { if (table) table.draw(); };

function off() {
  if (!table) return;
  const t = table; table = null;
  t.unmount();
  document.documentElement.removeAttribute('data-layout'); window._classicOn = false;
  window.toggleGameChat = saved.chat; window.toggleLog = saved.log; window.gipOpenTab = saved.tab;
  window.toggleHandsHelp = saved.hands; saved = null;
  if (window.renderSeats) window.renderSeats();
}

export function apply() { if (chosen()) lobbyOn(); else lobbyOff(); if (wanted()) on(); else off(); }
export const isOn = () => !!table;

window.addEventListener('resize', apply);
new MutationObserver(apply).observe(document.getElementById('s-game'), { attributes: true, attributeFilter: ['class'] });
// The table window opens with the first hand, as in the widget client.
new MutationObserver(apply).observe(document.getElementById('g-seats'), { childList: true });
apply();
