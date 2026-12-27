// ═══════════════════════════════════════════════════════════════════
// classic/lobby.mjs — the "Classic" lobby (gamelobbydialog of the widget
// client): sortable game table, the rest of the lobby placed and coloured as
// there by classic-lobby.css.
//
// Port of dialogs/internet/LobbyDialog.qml (src/gui/qt6-qml/classic/) of the
// official PokerTH client.
// PokerTH — © the PokerTH project; Classic mode of the QML client by
// Kai Philipp (sp0ck), https://github.com/pokerth/pokerth — AGPL-3.0.
//
// Players list, chat, game info, filters and buttons are the ones of the
// modern lobby, with all their menus and rules. Only the cards of the games
// give way to the table below, which follows every rendering of them.
// ═══════════════════════════════════════════════════════════════════
import { S } from '../game/state.mjs';
import { _gamePresentPids, _tableMatches, MODE_LABEL, GTYPE, _renderInfoRowsFromPids } from '../ui/lobby.mjs';
import { MSG } from '../net/messages.mjs';
import { sortGames, lobbyFont } from './geometry.mjs';

const $ = (id) => document.getElementById(id);
const tr = (k) => window.t(k);
let box = null, obs = null, ro = null, raf = 0;
let sort = { col: 0, asc: true };
try { const m = /^([0-5])([01])$/.exec(localStorage.getItem('pth_classic_lobbysort') || ''); if (m) sort = { col: +m[1], asc: m[2] === '1' }; } catch (e) {}

function node(tag, cls, txt) { const e = document.createElement(tag); if (cls) e.className = cls; if (txt != null) e.textContent = txt; return e; }

function heads() {
  const none = (s) => String(s).replace(/\s*[::]\s*$/, '');
  return [none(tr('gsbGame')), tr('hlPlayers'), '', '', '', tr('gameTimeLabel')];
}
const titles = () => ['', '', tr('gameDetailsTooltip'), tr('infoTypeLabel'), tr('passwordLabel'), ''];

function select(gid) {
  if (S.gId) return;                         // seated: the info stays on my game
  window.App.selectGame(gid);
}
function activate() {                        // double click, Enter: join or watch
  const j = $('lobby-foot-join'), w = $('lobby-foot-spec');
  if (j && j.style.display !== 'none') window.App.joinSelectedGame();
  else if (w && w.style.display !== 'none') window.App.spectateSelectedGame();
}

function render() {
  raf = 0;
  if (!box) return;
  const keep = box.scrollTop, focus = box.contains(document.activeElement);
  const list = Object.keys(S.games).map((id) => Object.assign({ id: +id }, S.games[id]))
    .filter((g) => (S.gId && g.id === S.gId) || _tableMatches(g, S._tableFilter));
  sortGames(list, sort.col, sort.asc);
  const t = node('table'); t.setAttribute('role', 'grid'); t.setAttribute('aria-label', tr('tableCount'));
  const hr = node('tr'), tt = titles();
  heads().forEach((h, i) => {
    const th = node('th', 'c' + i), b = node('button', '', h || '\u00a0'); b.type = 'button'; b.title = tt[i]; if (!h) b.setAttribute('aria-label', tt[i]);
    if (sort.col === i) { b.dataset.dir = sort.asc ? 'a' : 'd'; th.setAttribute('aria-sort', sort.asc ? 'ascending' : 'descending'); }
    b.onclick = () => {
      sort = sort.col === i ? { col: i, asc: !sort.asc } : { col: i, asc: true };
      try { localStorage.setItem('pth_classic_lobbysort', sort.col + (sort.asc ? '1' : '0')); } catch (e) {}
      draw();
    };
    th.appendChild(b); hr.appendChild(th);
  });
  const th = node('thead'); th.appendChild(hr); t.appendChild(th);
  const tb = node('tbody'); t.appendChild(tb);
  for (const g of list) {
    const r = node('tr'); r.dataset.gid = g.id;
    if (S.gId && g.id === S.gId) r.className = 'mine';
    if (g.id === S._selectedGame) { r.classList.add('sel'); r.setAttribute('aria-selected', 'true'); }
    const type = node('td', 'c3'), ic = node('i', 'gt gt' + (g.type || 1)); ic.title = GTYPE(g.type) || ''; type.appendChild(ic);
    const pw = node('td', 'c4', g.priv ? '🔒' : ''); if (g.priv) pw.title = tr('piPrivate');
    const name = node('td', 'c0', g.name); name.title = g.name;
    r.append(name, node('td', 'c1', g.players + '/' + (g.maxPlayers || 10)), node('td', 'c2', MODE_LABEL(g.mode)), type, pw,
      node('td', 'c5', (g.timeout || 0) + 's/' + (g.delay || 0) + 's'));
    tb.appendChild(r);
  }
  box.replaceChildren(t);
  if (!list.length) box.appendChild(node('p', 'none', tr(!S.loaded ? 'loadingTables' : Object.keys(S.games).length ? 'noTablesForFilter' : 'noTablesAvailable')));
  box.scrollTop = keep; if (focus) box.focus({ preventScroll: true });
}
function draw() { if (!raf) raf = requestAnimationFrame(render); }

// ── Menus of the right button (showNickListContextMenu, showGameListContextMenu)
let menu = null;
function closeMenu() { if (menu) { menu.remove(); menu = null; } }
function openMenu(x, y, items, info) {
  closeMenu();
  if (!items.length) return;
  menu = node('div'); menu.id = 'cls-lmenu'; menu.setAttribute('role', 'menu');
  for (const [label, fn] of items) { const b = node('button', '', label); b.type = 'button'; b.setAttribute('role', 'menuitem'); b.onclick = () => { closeMenu(); fn(); }; menu.appendChild(b); }
  if (info) menu.appendChild(node('p', '', info));
  document.body.appendChild(menu);
  const r = menu.getBoundingClientRect();
  menu.style.left = Math.max(4, Math.min(x, innerWidth - r.width - 4)) + 'px'; menu.style.top = Math.max(4, Math.min(y, innerHeight - r.height - 4)) + 'px';
  menu.firstChild.focus({ preventScroll: true });
}
function onDown(e) { if (menu && !menu.contains(e.target)) closeMenu(); }
function onKey(e) {
  if (!menu) return;
  const all = [...menu.querySelectorAll('button')], i = all.indexOf(document.activeElement);
  if (e.key === 'Escape') closeMenu(); else if (e.key === 'ArrowDown') all[(i + 1) % all.length].focus(); else if (e.key === 'ArrowUp') all[(i + all.length - 1) % all.length].focus(); else return;
  e.preventDefault(); e.stopPropagation();
}
// The entries are the buttons of the row: same rights, same confirmations.
function onPlayer(e) {
  const r = e.target.closest('.pl-row'); if (!r) return;
  e.preventDefault();
  const n = r.querySelector('.pl-name-link'), items = n ? [[n.textContent.trim(), () => n.click()]] : [];
  r.querySelectorAll('button.pl-act').forEach((b) => { if (b.title && !b.disabled) items.push([b.title, () => b.click()]); });
  // nickListPlayerInfoSubMenu: where the player sits right now
  const info = n ? n.title : '';
  openMenu(e.clientX, e.clientY, items, info);
}
function onGame(e) {
  const r = e.target.closest('tr[data-gid]'); if (!r) return;
  e.preventDefault();
  const gid = +r.dataset.gid, items = [];
  if (!(window._amMyPlayerGuest && window._amMyPlayerGuest())) items.push([tr('reportGameTitle'), () => window.App.reportGameName(gid)]);   // guests may not report
  // server admins: close the game, never the own one
  if (S._playerRights[S.myId] === 3 && gid !== S.gId) items.push([tr('closeTableTooltip'), () => closeGame(gid)]);
  openMenu(e.clientX, e.clientY, items);
}

// showConnectedPlayersContextMenu(): the players of the game, not for guests
function onSeated(e) {
  const r = e.target.closest('.lgi-prow[data-pid]'), pid = r && +r.dataset.pid; if (!pid || !S.players[pid]) return;
  e.preventDefault();
  openMenu(e.clientX, e.clientY, S._playerRights[pid] === 1 ? [] : [[tr('plStats'), () => window._plOpenStats(pid)]]);
}

// showAutoStartTimer(): on pokerth.net a full game starts by itself after six seconds.
let count = null;
function autoStart() {
  const g = S.gId && !S._gameStarted ? S.games[S.gId] : null, pane = $('lobby-gameinfo');
  const n = g ? _gamePresentPids().length : 0;
  const full = !!g && n >= (g.maxPlayers || 10) && (S._currentLoginMode === 'auth' || S._currentLoginMode === 'guest');
  if (!full) { if (count) { clearInterval(count.t); count.e.remove(); count = null; } return; }
  if (!count) {
    const e = node('div'), num = node('b', '', '6'); e.id = 'cls-count'; e.setAttribute('role', 'status'); e.append(node('span', '', tr('gameStarting')), num);
    count = { e, n: 6, t: setInterval(() => { if (--count.n > 0) num.textContent = count.n; else { clearInterval(count.t); e.remove(); } }, 1000) };
  }
  if (count.n > 0 && count.e.parentNode !== pane.parentNode) pane.parentNode.appendChild(count.e);
}

// « Are you sure you want to close the game »: the button names the action.
function closeGame(gid) {
  const g = S.games[gid]; if (!g) return;
  const d = node('dialog'); d.id = 'cls-ask';
  const no = node('button', '', tr('leaveCancel')), yes = node('button', 'yes', tr('closeTableTooltip')), b = node('div');
  no.type = yes.type = 'button'; no.onclick = () => d.close();
  yes.onclick = () => { d.close(); if (S.games[gid]) window.send(MSG.buildAdminRemoveGame(gid)); };
  b.append(yes, no); d.append(node('p', '', tr('closeTableTooltip') + ' : « ' + g.name + ' » ?'), b);
  d.addEventListener('close', () => d.remove()); document.body.appendChild(d); d.showModal(); no.focus();
}

// ── Tab « Spectators » next to « Players » in the game info ───────────────
let specTab = false, infoObs = null;
function tabs() {
  const el = $('lobby-gameinfo'), title = el && el.querySelector('.lgi-ptitle'), list = el && el.querySelector('.lgi-players');
  if (!title || !list || el.querySelector('.cls-tabs')) return;
  const gid = S.gId && !S._gameStarted ? S.gId : S._selectedGame, g = S.games[gid] || {};
  const pids = gid === S.gId ? [...(S._specPids || [])].concat(S._amSpectator ? [S.myId] : []) : (g.watchers || []);
  const bar = node('div', 'cls-tabs'); bar.setAttribute('role', 'tablist');
  const a = node('button', '', title.textContent), b = node('button', '', tr('piSpectators') + ' (' + pids.length + ')');
  const spec = node('div', 'lgi-players cls-spec'); if (pids.length) spec.innerHTML = _renderInfoRowsFromPids(pids, 0);
  const paint = () => { a.setAttribute('aria-selected', String(!specTab)); b.setAttribute('aria-selected', String(specTab)); list.style.display = specTab ? 'none' : ''; spec.style.display = specTab ? '' : 'none'; };
  [a, b].forEach((q, i) => { q.type = 'button'; q.setAttribute('role', 'tab'); q.onclick = () => { specTab = i === 1; paint(); }; });
  bar.append(a, b); title.before(bar); title.style.display = 'none'; list.after(spec); paint();
}
function noTabs() {
  const el = $('lobby-gameinfo');
  el.querySelectorAll('.cls-tabs, .cls-spec').forEach((e) => e.remove());
  el.querySelectorAll('.lgi-ptitle, .lgi-players').forEach((e) => { e.style.display = ''; });
}

function size() { const l = $('s-lobby'); if (l && l.clientWidth) l.style.setProperty('--cls-px', lobbyFont(l.clientWidth, l.clientHeight) + 'px'); }

function css() {
  for (const n of ['lobby', 'windows']) {
    if ($('cls-' + n + '-css')) continue;
    const l = document.createElement('link'); l.id = 'cls-' + n + '-css'; l.rel = 'stylesheet'; l.href = '/classic/classic-' + n + '.css'; document.head.appendChild(l);
  }
}

export function lobbyOn() {
  if (box) return;
  css();
  document.documentElement.setAttribute('data-cls-lobby', '1');
  box = node('div'); box.id = 'cls-games'; box.tabIndex = 0;
  const g = $('g-list'); g.parentNode.insertBefore(box, g);
  box.addEventListener('click', (e) => { const r = e.target.closest('tr[data-gid]'); if (r) select(+r.dataset.gid); });
  box.addEventListener('dblclick', (e) => { if (e.target.closest('tr[data-gid]')) activate(); });
  box.addEventListener('keydown', (e) => {
    if (e.key === 'Enter' && e.target === box) { e.preventDefault(); activate(); return; }
    if (e.key !== 'ArrowDown' && e.key !== 'ArrowUp') return;
    e.preventDefault(); e.stopPropagation();
    const ids = [...box.querySelectorAll('tr[data-gid]')].map((r) => +r.dataset.gid); if (!ids.length) return;
    const i = ids.indexOf(S._selectedGame), n = e.key === 'ArrowDown' ? Math.min(ids.length - 1, i + 1) : Math.max(0, i < 0 ? 0 : i - 1);
    select(ids[n]);
    requestAnimationFrame(() => { const r = box && box.querySelector('tr.sel'); if (r) r.scrollIntoView({ block: 'nearest' }); });
  });
  box.addEventListener('contextmenu', onGame); $('players-list-body').addEventListener('contextmenu', onPlayer);
  document.addEventListener('pointerdown', onDown, true); document.addEventListener('keydown', onKey, true);
  obs = new MutationObserver(draw); obs.observe(g, { childList: true });
  infoObs = new MutationObserver(() => { tabs(); autoStart(); }); infoObs.observe($('lobby-gameinfo'), { childList: true }); $('lobby-gameinfo').addEventListener('contextmenu', onSeated); tabs(); autoStart();
  window._classicWatchers = (id) => { if (id === S._selectedGame && !S.gId && window.renderGameInfoPanel) window.renderGameInfoPanel(id); };
  ro = new ResizeObserver(size); ro.observe($('s-lobby'));
  document.addEventListener('pth:langchange', draw);
  size(); render();
}
export function lobbyOff() {
  if (!box) return;
  obs.disconnect(); ro.disconnect(); infoObs.disconnect(); noTabs(); $('lobby-gameinfo').removeEventListener('contextmenu', onSeated); if (count) { clearInterval(count.t); count.e.remove(); count = null; } window._classicWatchers = null; document.removeEventListener('pth:langchange', draw);
  $('players-list-body').removeEventListener('contextmenu', onPlayer); closeMenu();
  document.removeEventListener('pointerdown', onDown, true); document.removeEventListener('keydown', onKey, true);
  box.remove(); box = null;
  document.documentElement.removeAttribute('data-cls-lobby');
  $('s-lobby').style.removeProperty('--cls-px');
}
