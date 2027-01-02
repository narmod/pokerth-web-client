// ═══════════════════════════════════════════════════════════════════
// classic/table.mjs — the "Classic" game table (widget client look).
//
// Port of GameTableWindow.qml, SeatBox.qml, ActionButton.qml, ClassicCard.qml,
// TimeoutBar.qml, GreenTabWidget.qml, ChatLog.qml and ChanceLabel.qml
// (src/gui/qt6-qml/classic/) of the official PokerTH client.
// PokerTH — © the PokerTH project; Classic mode of the QML client by
// Kai Philipp (sp0ck), https://github.com/pokerth/pokerth — AGPL-3.0.
//
// This is a VIEW: it reads the shared state S and the modern table, which goes
// on running underneath (hidden), and never talks to the server. The buttons
// press the ones of the modern action bar, so every rule (minimum raise,
// pre-actions, call blocker, auto modes…) exists once.
// ═══════════════════════════════════════════════════════════════════
import { S } from '../game/state.mjs';
import { layout, isBottomSeat, puckOf, flipTimes, fadeTime, dealTimes, timeoutWidth, bestFive, MENU_H } from './geometry.mjs';
import { IMGSET, pic2x } from './style.mjs';
import { openSeatMenu } from '../ui/seat-menu.mjs';
import { notes } from '../notes/index.mjs';
import { _oddsCompute, _ensurePhe, _pheReady, _pheStrength } from '../game/cards.mjs';

const $ = (id) => document.getElementById(id);
const opt = (k, d) => (typeof window._advGet === 'function' ? window._advGet(k, d) : d);
const tr = (k) => window.t(k);
const noColon = (s) => String(s).replace(/\s*[::]\s*$/, '');
const ACTIONS = ['', 'fold', 'check', 'call', 'bet', 'raise', 'allin', 'winner'];
const HANDS = [[9, 'oddsRoyal'], [8, 'oddsSF'], [7, 'oddsQuads'], [6, 'oddsFull'], [5, 'oddsFlush'],
               [4, 'oddsStraight'], [3, 'oddsTrips'], [2, 'oddsTwoPair'], [1, 'oddsPair'], [0, 'oddsHigh']];

function el(cls, parent, tag) {
  const e = document.createElement(tag || 'div');
  if (cls) e.className = cls;
  if (parent) parent.appendChild(e);
  return e;
}
function text(e, s) { if (e._t !== s) { e._t = s; e.textContent = s; } }
function show(e, on) { if (e._on !== on) { e._on = on; e.style.display = on ? '' : 'none'; } }
function cls(e, c, on) { on = !!on; const k = '_c' + c; if (e[k] !== on) { e[k] = on; e.classList.toggle(c, on); } }
function bg(e, v) { if (e._bg !== v) { e._bg = v; e.style.backgroundImage = v ? 'var(--c-' + v + ')' : 'none'; } }

// ── A card (ClassicCard.qml): front and flip side, turned over by scaling ──
function face(e, n) {                                   // n = 0..51, 52 = flip side
  if (e._n === n) return;
  e._n = n;
  e.style.backgroundPosition = -(n % 13) * 50 + 'px ' + -Math.floor(n / 13) * 78 + 'px';
}
class Card {
  constructor(parent, x, y) {
    this.e = el('cc', parent); this.e.style.left = x + 'px'; this.e.style.top = y + 'px';
    this.front = el('ccf', this.e); this.back = el('ccf ccb', this.e); face(this.back, 52);
    this.card = -1; this.hidden = false; this.faded = false; this.jobs = [];
    this.cover(true);
  }
  cover(on) { this.back.style.display = on ? '' : 'none'; this.front.style.display = on ? 'none' : ''; }
  stop() { this.jobs.forEach((j) => { try { typeof j === 'number' ? clearTimeout(j) : j.cancel(); } catch (e) {} }); this.jobs = []; this.busy = false; }
  // The front, or the flip side when the value is unknown or covered (anti-peek).
  set(card, covered) {
    if (this.card === card && this.hidden === covered) return;
    this.card = card; this.hidden = covered;
    if (card >= 0) face(this.front, card);
    if (!this.busy) this.cover(card < 0 || covered);
  }
  flip(speed) {
    this.stop();
    const f = opt('anim_cards', true) ? flipTimes(speed) : null;
    const done = () => { this.busy = false; this.cover(this.card < 0 || this.hidden); if (this.faded) this.fadeNow(); };
    if (!f || !this.e.animate) { done(); return; }
    this.busy = true; this.cover(true);
    this.jobs.push(this.back.animate([{ transform: 'scaleX(1)' }, { transform: 'scaleX(.1)' }], f.shut));
    this.jobs.push(setTimeout(() => {
      this.cover(false);
      this.jobs.push(this.front.animate([{ transform: 'scaleX(0)' }, { transform: 'scaleX(1)' }], f.open));
      this.jobs.push(setTimeout(done, f.open));
    }, f.shut));
  }
  deal(slot, speed) {
    this.stop();
    const d = dealTimes(slot, speed);
    if (d.flip <= 0) { this.flip(speed); return; }
    this.busy = true; this.cover(true);
    this.e.style.visibility = d.back > 0 ? 'hidden' : '';
    if (d.back > 0) this.jobs.push(setTimeout(() => { this.e.style.visibility = ''; }, d.back));
    this.jobs.push(setTimeout(() => { this.e.style.visibility = ''; this.flip(speed); }, d.flip));
  }
  fade(on, speed) {
    if (this.faded === on) { return; }
    this.faded = on; this.fadeSpeed = speed;
    if (!on) { this.e.style.transition = ''; this.e.style.opacity = ''; } else if (!this.busy) this.fadeNow();
  }
  fadeNow() {
    const ms = fadeTime(this.fadeSpeed);
    if (!ms) return;
    this.e.style.transition = 'opacity ' + ms + 'ms linear'; this.e.style.opacity = '.25';
  }
}

// ── A tab widget (GreenTabWidget.qml) ──────────────────────────────────────
// PlayerSeatActions.nickLink(): on pokerth.net the nick leads to the table view with
// all active players (ranking game) or to the profile; not for guests.
function nickLink(pid) {
  const nick = pid && S.players[pid];
  if (!nick || window._offlineMode || (S._currentLoginMode !== 'auth' && S._currentLoginMode !== 'guest') || S._playerRights[pid] === 1) return '';
  const g = S.games[S.gId] || S._gameMeta || {}, q = encodeURIComponent, base = 'https://www.pokerth.net/redirect_user_profile.php?';
  if (g.type !== 4) return base + 'nick=' + q(nick);
  const on = S.seats.filter((p) => S.players[p] && S.seatData[p] && !S.seatData[p].gone && S.seatData[p].active !== false);
  return base + 'tableview=1' + on.map((p, i) => '&nick' + (i + 1) + '=' + q(S.players[p])).join('') + '&table=' + q(g.name || '');
}
class Tabs {
  constructor(parent, x, y, w, h) {
    this.e = el('ctw', parent);
    Object.assign(this.e.style, { left: x + 'px', top: y + 'px', width: w + 'px', height: h + 'px' });
    this.bar = el('ctb', this.e); this.bar.setAttribute('role', 'tablist');
    this.body = el('ctp', this.e); this.pages = []; this.cur = -1; this.onChange = null;
  }
  add(id) {
    const b = el('ctt', this.bar, 'button'); b.type = 'button'; b.setAttribute('role', 'tab');
    const p = el('ctg', this.body); p.setAttribute('role', 'tabpanel'); p.style.display = 'none';
    const i = this.pages.length;
    b.addEventListener('click', () => { this.go(i); if (this.picked) this.picked(i); });
    this.pages.push({ id, b, p });
    return p;
  }
  go(i) {
    if (!this.pages[i] || this.pages[i].off) i = 0;
    this.cur = i;
    this.pages.forEach((q, k) => { q.p.style.display = k === i ? '' : 'none'; q.b.classList.toggle('on', k === i); q.b.setAttribute('aria-selected', k === i ? 'true' : 'false'); });
    if (this.onChange) this.onChange(this.pages[i].id);
  }
  title(i, s) { text(this.pages[i].b, s); }
  off(i, on) { const q = this.pages[i]; if (!!q.off === on) return; q.off = on; q.b.style.display = on ? 'none' : ''; if (on && this.cur === i) this.go(0); }
  get id() { return this.cur < 0 ? '' : this.pages[this.cur].id; }
}

export class ClassicTable {
  constructor(style) {
    this.st = style;
    this.board = [];
    this.turnKey = ''; this.turnAt = 0; this.turnSec = 0;
    this.break = 0;                    // breakState: 0 running, 1 stop asked, 2 stopped
    this.moved = [];                   // nodes borrowed from the modern table
    this.build();
  }

  // ── DOM ──────────────────────────────────────────────────────────────────
  build() {
    const root = this.root = el('', null); root.id = 'cls-table'; root.lang = document.documentElement.lang || 'en';
    this.pic = el('cpic', root);
    this.spec = el('cspec', root); this.specN = el('', this.spec); show(this.spec, false);
    this.menu = el('cmenu', root); this.menu.setAttribute('role', 'menubar');
    const cv = this.canvas = el('ccv', root);

    // seats
    this.seats = [];
    for (let i = 0; i < 10; i++) {
      const s = { e: el('cseat ' + (isBottomSeat(i) ? 'bot' : 'top') + (i === 0 ? ' own' : ''), cv) };
      s.timeout = el('cto', s.e); s.bar = el('ctobar', s.timeout);
      s.puck = el('cpuck', s.e);
      s.av = el('cav', s.e); s.img = el('', s.av, 'img'); s.img.alt = ''; s.img.draggable = false; s.ping = el('cping', s.av);
      s.stars = el('cstars', s.e);
      for (let k = 1; k <= 5; k++) {
        const b = el('', s.stars, 'button'); b.type = 'button'; b.setAttribute('aria-label', '★ ' + k);
        b.addEventListener('click', () => this.rate(s, k));
      }
      s.tip = el('ctip', s.e, 'button'); s.tip.type = 'button'; s.tip.textContent = 'i';
      s.tip.addEventListener('click', () => this.editNote(s.pid));
      const cy = isBottomSeat(i) ? 26 : 39;
      s.cards = [new Card(s.e, 86, cy), new Card(s.e, 110, cy)];
      s.set = el('ctx cset', s.e); s.cash = el('ctx ccash', s.e); s.name = el('ctx cname', s.e); s.link = document.createElement('a'); s.link.target = '_blank'; s.link.rel = 'noopener noreferrer'; s.link.tabIndex = -1; s.name.appendChild(s.link);
      // the target is made at the moment of the click; the right click is the browser's own menu (« copy link »)
      s.link.addEventListener('pointerdown', () => { const u = nickLink(s.pid); if (u) s.link.href = u; });
      s.link.addEventListener('contextmenu', (ev) => ev.stopPropagation());
      s.act = el('cact', s.e);
      s.av.addEventListener('contextmenu', (ev) => { ev.preventDefault(); if (s.pid != null) openSeatMenu(s.pid, ev.clientX, ev.clientY); });
      s.av.addEventListener('click', () => { if (s.pid != null && window.openPlayerInfoPopup) window.openPlayerInfoPopup(s.pid); });
      s.cash.addEventListener('click', () => { const q = this.src('#g-seats .seat-money'); if (q) q.click(); });
      this.seats.push(s);
    }
    // anti-peek: the own cards are shown while they are pressed
    const own = this.seats[0], peek = (on) => { if (this.peek !== on) { this.peek = on; this.draw(); } };
    own.cards.forEach((c) => c.e.addEventListener('pointerdown', () => peek(true)));
    own.act.addEventListener('pointerdown', () => peek(true));
    ['pointerup', 'pointercancel'].forEach((n) => root.addEventListener(n, () => peek(false)));
    this.showBtn = this.button(own.e, 'ShowMyCards', 'cshow', () => { if (window.App && window.App.showMyCards) window.App.showMyCards(); });

    // board
    const bd = this.bd = el('cboard', cv);
    const bt = (c) => el('cbt ' + c, bd);
    this.b = { pot: bt('big b-pot'), total: bt('lab b-l b-1'), totalV: bt('b-lv b-1'), bets: bt('lab b-l b-2'), betsV: bt('b-lv b-2'),
      phase: bt('big b-phase'), game: bt('lab b-r b-1'), gameV: bt('b-rv b-1'), hand: bt('lab b-r b-2'), handV: bt('b-rv b-2'), win: el('cwin', bd) };
    for (let i = 0; i < 5; i++) {
      const h = el('chold', bd); h.style.left = 177 + i * 55 + 'px';
      bg(h, i < 3 ? 'CardHolderFlop' : i === 3 ? 'CardHolderTurn' : 'CardHolderRiver');
      const c = new Card(h, 3, 3); show(c.e, false); this.board.push(c);
    }

    // controls
    const ct = this.ct = el('cctl', cv);
    this.bet = el('cbet', ct, 'input'); this.bet.id = 'cls-bet'; this.bet.type = 'text'; this.bet.inputMode = 'numeric'; this.bet.autocomplete = 'off';
    this.bet.addEventListener('input', () => { const a = this.src('#raise-amt'); if (a) { a.value = this.bet.value; a.dispatchEvent(new Event('input', { bubbles: true })); this.syncBet(true); } });
    this.bet.addEventListener('keydown', (ev) => {
      if (ev.key === 'Enter') { ev.preventDefault(); this.press('.btn-raise'); }
      else if (ev.key === 'Escape') this.bet.blur();
    });
    this.bet.addEventListener('focus', () => this.bet.select());
    this.bet.addEventListener('blur', () => this.syncBet());
    this.allin = this.button(ct, 'AllIn', 'callin', () => this.press('.btn-allin:not(.btn-show)'));
    this.sl = el('csl', ct, 'input'); this.sl.type = 'range'; this.sl.tabIndex = -1;
    this.sl.addEventListener('input', () => { const s = this.src('#raise-slider'); if (s) { s.value = this.sl.value; s.dispatchEvent(new Event('input', { bubbles: true })); this.syncBet(); } });
    [this.bet, this.sl].forEach((e) => e.addEventListener('wheel', (ev) => {
      const s = this.src('#raise-slider'); if (!s) return;
      ev.preventDefault();
      s.dispatchEvent(new WheelEvent('wheel', { deltaY: ev.deltaY, deltaMode: ev.deltaMode, cancelable: true }));
      this.syncBet();
    }, { passive: false }));
    this.pots = ['33%', '50%', '100%'].map((s, i) => {
      const b = el('cpct', ct, 'button'); b.type = 'button'; b.textContent = s; b.style.left = 2 + i * 56 + 'px';
      b.addEventListener('click', () => { const q = document.querySelectorAll('#g-actions .btn-pct')[i]; if (q) { q.click(); this.syncBet(); } });
      return b;
    });
    this.raise = this.button(ct, 'BetRaise', 'c1', () => this.press('.btn-raise'));
    this.call = this.button(ct, 'CheckCall', 'c2', () => this.press('.btn-check,.btn-call'));
    this.fold = this.button(ct, 'Fold', 'c3', () => this.press('.btn-fold'));

    // left tool box: Hands, Chat
    const lb = this.lb = el('ctool left', cv);
    this.lt = new Tabs(lb, 4, 4, 252, 180);
    el('chands', this.lt.add('hands'));
    this.chat = this.lt.add('chat'); this.chat.classList.add('cchat');
    const nt = this.lt.add('note'); nt.classList.add('cnote');
    this.noteIn = el('', nt, 'textarea'); this.noteSave = el('', nt, 'button'); this.noteSave.type = 'button';
    this.noteSave.addEventListener('click', () => this.saveNote());
    this.lt.off(2, true);
    this.lt.onChange = (id) => { if (id === 'chat' && window.clearUnreadChat) { window.clearUnreadChat(); if (window._liveReset) window._liveReset($('g-chat-msgs')); } };

    // right tool box: Log, Away, Chance + speed and break
    const rb = this.rb = el('ctool right', cv);
    this.rt = new Tabs(rb, 4, 4, 252, 158);
    this.log = this.rt.add('log');
    const aw = this.rt.add('away'); aw.classList.add('caway'); aw.setAttribute('role', 'radiogroup');
    this.away = [0, 2, 1].map((mode) => {
      const b = el('crad', aw, 'button'); b.type = 'button'; b.setAttribute('role', 'radio'); b._mode = mode;
      b.addEventListener('click', () => { if (window.App && window.App.setPlayingMode) window.App.setPlayingMode(mode); this.draw(); });
      return b;
    });
    const ch = this.rt.add('chance'); ch.classList.add('cchance');
    this.rows = HANDS.map((h, i) => { const r = el('crow', ch); r.style.top = i * 13 + 'px'; return { n: el('n', r), b: el('i', el('w', r)), p: el('p', r) }; });
    this.rt.onChange = (id) => { if (id === 'chance') this.chance(true); if (id === 'log' && window._liveReset) window._liveReset($('g-log-body')); };
    this.spL = el('cspl', rb); this.spV = el('cspv', rb);
    this.sp = el('csl csp', rb, 'input'); this.sp.type = 'range'; this.sp.min = 1; this.sp.max = 11; this.sp.step = 1; this.sp.value = this.speed;
    this.sp.addEventListener('input', () => this.setSpeed(+this.sp.value));
    this.br = el('cbreak', rb, 'button'); this.br.type = 'button';
    this.br.addEventListener('click', () => this.breakClick());
    // the mouse leaves the keyboard to the table (Qt.NoFocus)
    root.addEventListener('mousedown', (ev) => { if (ev.target.closest && ev.target.closest('button,input[type=range]') && ev.button === 0 && !ev.target.closest('input[type=range]')) ev.preventDefault(); });
    this.buildMenu();
    // Blinds badge at the right end of the menu bar (forum request, JeffHG):
    // fed by the very chip of the Modern status band, and honouring the same
    // "Blinds badge in the status bar" option (blinds_badge, default on).
    this.bl = el('cblinds', this.menu, 'button'); this.bl.type = 'button';
    this.bl.addEventListener('click', () => { if (window.showBlindsInfo) window.showBlindsInfo(); });
    show(this.bl, false);
  }

  button(parent, kind, c, fn) {
    const b = el('cbtn ' + c, parent, 'button'); b.type = 'button'; b.dataset.kind = kind;
    for (const [n, s] of [['d', 'Default'], ['h', 'Hover'], ['k', 'Checked'], ['kh', 'CheckedHover']]) b.style.setProperty('--b-' + n, 'var(--c-' + kind + 'Button' + s + ')');
    b.style.setProperty('--b-t', 'var(--c-' + kind + 'ButtonTextColor)');
    b.style.setProperty('--b-u', 'var(--c-' + kind + 'ButtonCheckableTextColor)');
    b._k = el('k', b, 'span'); b._l = el('l', b, 'span');
    b.addEventListener('click', fn);
    // The bar freezes while a pre-action is pressed (action-bar.mjs): tell it.
    b.addEventListener('pointerdown', () => { const q = b._src && this.src(b._src); if (q) q.dispatchEvent(new PointerEvent('pointerdown', { bubbles: true })); });
    return b;
  }

  // ── Menu bar ─────────────────────────────────────────────────────────────
  buildMenu() {
    const mb = this.menu;
    const item = (box, label, fn, key) => {
      const b = el('cmi', box, 'button'); b.type = 'button'; b.setAttribute('role', 'menuitem');
      el('', b, 'span').textContent = label;
      if (key) el('ck', b, 'span').textContent = key;
      b.addEventListener('click', () => { this.closeMenu(); fn(); });
    };
    const top = (label, fill) => {
      const w = el('cmw', mb), b = el('cmb', w, 'button'); b.type = 'button'; b.setAttribute('aria-haspopup', 'menu'); b.setAttribute('aria-expanded', 'false');
      text(b, label());
      const p = el('cmp', w); p.setAttribute('role', 'menu');
      const open = () => {
        this.closeMenu(); p.textContent = ''; fill(p); w.classList.add('on'); b.setAttribute('aria-expanded', 'true');
        const f = p.querySelector('button'); if (f) f.focus({ preventScroll: true });
      };
      b.addEventListener('click', () => (w.classList.contains('on') ? this.closeMenu() : open()));
      b.addEventListener('pointerenter', () => { if (mb.querySelector('.cmw.on') && !w.classList.contains('on')) open(); });
      return { b, label };
    };
    const L = window.clsText;
    // Show/Hide … Window: ticked while the tab is shown
    const on = (box, tabs, i) => (!box.classList.contains('off') && tabs.cur === i ? '✓ ' : '\u2007 ') + tabs.pages[i].b.textContent;
    this.tops = [
      top(() => L('view'), (p) => {
        item(p, tr('fullscreenTooltip'), () => window.toggleFullscreen && window.toggleFullscreen(), 'Ctrl+F');
        if (!this.lt.pages[1].off) item(p, on(this.lb, this.lt, 1), () => this.toggleTab('left', 1), 'Alt+C');
        item(p, on(this.lb, this.lt, 0), () => this.toggleTab('left', 0), 'Ctrl+H');
        item(p, on(this.rb, this.rt, 0), () => this.toggleTab('right', 0), 'Ctrl+L');
        item(p, on(this.rb, this.rt, 1), () => this.toggleTab('right', 1), 'Ctrl+A');
        if (!this.rt.pages[2].off) item(p, on(this.rb, this.rt, 2), () => this.toggleTab('right', 2), 'Ctrl+C');
        item(p, tr('quitTooltip'), () => window.App.confirmLeaveGame(), 'Ctrl+X');
      }),
      top(() => L('settings'), (p) => {
        item(p, tr('advTitle'), () => window.toggleAdvancedOptions());
        item(p, L('tables') + ' …', () => window._clsPick('tables'));
        item(p, L('decks') + ' …', () => window._clsPick('decks'));
        item(p, L('backs') + ' …', () => window._clsPick('backs'));
        item(p, L('layout') + ' : ' + L('modern'), () => window.setAdvOpt('classic_mode', false));
      }),
      // What only the web client has (sound, forum, ranking, table admin…):
      // the visible buttons of the modern header.
      top(() => tr('moreTooltip'), (p) => {
        document.querySelectorAll('#s-game > .header > button').forEach((q) => {
          if (q.id === 'fs-btn-game' || getComputedStyle(q).display === 'none') return;
          const n = q.title || q.getAttribute('aria-label') || q.textContent.trim();
          if (!n || /confirmLeaveGame/.test(q.getAttribute('onclick') || '')) return;
          item(p, n, () => q.click());
        });
      }),
    ];
    this.onDoc = (ev) => { if (!ev.target.closest || !ev.target.closest('.cmw')) this.closeMenu(); };
    this.onKey = (ev) => {
      const w = mb.querySelector('.cmw.on');
      // Ctrl shortcuts of the View menu (GameTableWindow.qml). In a text field, or
      // with text selected, Ctrl+A / C / X stay select all / copy / cut. Browsers
      // keep Ctrl+T for themselves (new tab): it only works in the installed app.
      if (ev.ctrlKey && !ev.altKey && !ev.metaKey && !ev.shiftKey && !ev.repeat && !document.querySelector('dialog[open]')) {
        const a = document.activeElement, k = (ev.key || '').toLowerCase();
        const text = !!a && (/^(INPUT|TEXTAREA|SELECT)$/.test(a.tagName) || a.isContentEditable) || !!String(window.getSelection() || '');
        const cut = !text && { a: () => this.toggleTab('right', 1), c: () => !this.rt.pages[2].off && this.toggleTab('right', 2), x: () => window.App.confirmLeaveGame() }[k];
        const go = cut || { f: () => window.toggleFullscreen && window.toggleFullscreen(), t: () => !this.lt.pages[1].off && this.toggleTab('left', 1),
          h: () => this.toggleTab('left', 0), l: () => this.toggleTab('right', 0) }[k];
        if (go) { ev.preventDefault(); ev.stopPropagation(); this.closeMenu(); go(); return; }
      }
      if (!w) {
        // Shift stops / starts a local game (gameTableImpl::keyPressEvent)
        if (ev.key === 'Shift' && !ev.repeat && window._offlineMode && this.break !== 1
            && (document.activeElement === this.bet || !/^(INPUT|TEXTAREA|SELECT)$/.test(document.activeElement && document.activeElement.tagName))
            && getComputedStyle($('adv-modal') || document.body).display !== 'flex') this.breakClick();
        return;
      }
      const all = [...w.querySelectorAll('.cmi')], i = all.indexOf(document.activeElement);
      if (ev.key === 'Escape') { this.closeMenu(); w.firstChild.focus(); }
      else if (ev.key === 'ArrowDown') all[(i + 1) % all.length].focus();
      else if (ev.key === 'ArrowUp') all[(i + all.length - 1) % all.length].focus();
      else return;
      ev.preventDefault(); ev.stopPropagation();
    };
    document.addEventListener('pointerdown', this.onDoc, true);
    document.addEventListener('keydown', this.onKey, true);
  }
  closeMenu() { this.menu.querySelectorAll('.cmw.on').forEach((w) => { w.classList.remove('on'); w.firstChild.setAttribute('aria-expanded', 'false'); }); }

  // tabSwitchAction(): the chat tab puts the cursor into the chat line, only when
  // the player switches, not as the table opens (the bet field would miss its turn).
  tabPicked() {
    const line = $('g-chat-in'); if (!line || window._offlineMode) return;
    if (this.lt.cur === 1 && !this.lb.classList.contains('off')) line.focus({ preventScroll: true }); else if (document.activeElement === line) line.blur();
  }
  // Show/Hide … Window (switchLeftTab / switchRightTab of the widget client)
  toggleTab(side, i) {
    const box = side === 'left' ? this.lb : this.rb, tabs = side === 'left' ? this.lt : this.rt;
    if (box.classList.contains('off')) { box.classList.remove('off'); tabs.go(i); }
    else if (tabs.cur === i) box.classList.add('off');
    else tabs.go(i);
    if (side === 'left') this.tabPicked();
    // ShowLeftToolBox / ShowRightToolBox
    try { localStorage.setItem('pth_classic_' + side, box.classList.contains('off') ? '0' : '1'); } catch (e) {}
  }

  // ── Mounting: the log and the chat of the modern table move in and out ───
  borrow(node, into) {
    if (!node) return;
    this.moved.push({ node, parent: node.parentNode, next: node.nextSibling, css: node.getAttribute('style') });
    into.appendChild(node); node.style.display = '';
  }
  mount() {
    $('s-game').appendChild(this.root);
    this.borrow($('g-log-body'), this.log);
    this.borrow($('g-chat-msgs'), this.chat);
    this.borrow($('g-chat-emoji-panel'), this.chat); $('g-chat-emoji-panel').style.display = 'none';
    this.borrow(document.querySelector('#g-chat-panel .chat-input'), this.chat);
    const row = this.chat.querySelector('.chat-input');
    if (row && !this.re) {
      this.re = document.createElement('button'); this.re.type = 'button'; this.re.className = 'chat-emoji-toggle cls-react'; this.re.textContent = '🎉';
      this.re.title = tr('reactionsLabel'); this.re.setAttribute('aria-label', this.re.title);
      this.re.addEventListener('click', () => window.toggleReactionPanel && window.toggleReactionPanel());
    }
    if (row) row.appendChild(this.re);
    // Bell that mutes the game-chat notification sound (report by ollika):
    // the Modern bell lives in the borrowed panel's HEADER, which stays in
    // the hidden Modern drawer — same state, same .muted look, next to the
    // reactions button.
    if (row && !this.mu) {
      this.mu = document.createElement('button'); this.mu.type = 'button'; this.mu.className = 'chat-mute-btn cls-mute'; this.mu.textContent = '\uD83D\uDD14';
      this.mu.addEventListener('click', () => { if (window.App && window.App.toggleGameChatMute) window.App.toggleGameChatMute(); this.muteUI(); });
    }
    if (row) { row.appendChild(this.mu); this.muteUI(); }
    if (window._offlineMode && (S.handNum || 0) <= 1) S._playingMode = 0;        // a new local game starts with manual actions
    this.lt.go(window._offlineMode ? 0 : 1); this.rt.go(0); this.lt.picked = () => this.tabPicked();
    cls(this.lb, 'off', !opt('classic_left', true)); cls(this.rb, 'off', !opt('classic_right', true));
    if (window._liveReset) { window._liveReset($('g-log-body')); window._liveReset($('g-chat-msgs')); }
    _ensurePhe();
    this.obs = new MutationObserver(() => this.draw());
    ['g-seats', 'g-actions', 'pot-strip', 'g-comm', 'g-win-hand', 'g-ping-dot'].forEach((id) => {
      const n = $(id); if (n) this.obs.observe(n, { childList: true, subtree: true, characterData: true, attributes: true, attributeFilter: ['class', 'style', 'disabled'] });
    });
    this.ro = new ResizeObserver(() => { this.place(); }); this.ro.observe(this.root);
    this.onLang = () => this.draw(); document.addEventListener('pth:langchange', this.onLang);
    this.tick = setInterval(() => { this.timeout(); this.blinds(!!(S.seats.length && S._gameStarted)); }, 100);
    this.place(); this.render();
  }
  // Another style at the running table
  restyle(style) { this.st = style; this.seats.forEach((s) => { s._a = -1; }); this.place(); this.render(); }

  unmount() {
    document.removeEventListener('pth:langchange', this.onLang);
    clearTimeout(this.blinkT);
    this.obs.disconnect(); this.ro.disconnect(); clearInterval(this.tick);
    document.removeEventListener('pointerdown', this.onDoc, true); document.removeEventListener('keydown', this.onKey, true);
    if (this.re) this.re.remove();
    for (const m of this.moved.reverse()) {
      if (m.css == null) m.node.removeAttribute('style'); else m.node.setAttribute('style', m.css);
      m.parent.insertBefore(m.node, m.next && m.next.parentNode === m.parent ? m.next : null);
    }
    this.moved = [];
    this.board.concat(...this.seats.map((s) => s.cards)).forEach((c) => c.stop());
    window._clsBreak = false;
    this.root.remove();
  }

  place() {
    const w = this.root.clientWidth, h = this.root.clientHeight - MENU_H;
    if (!w || h <= 0) return;
    const g = layout(w, h, this.st), px = (e, x, y) => { e.style.left = x + 'px'; e.style.top = y + 'px'; };
    const cx = (w - g.w * g.scale) / 2, cy = MENU_H + (h - g.h * g.scale) / 2;
    this.canvas.style.width = g.w + 'px'; this.canvas.style.height = g.h + 'px';
    // CSS zoom instead of transform: scale() wherever the browser has it:
    // the canvas is RELAID OUT at the zoomed size, so text, emojis and SVG
    // are rasterised at the real device resolution — on a 2K/4K screen the
    // table is sharp where the transform gave upscaled, blurry glyphs
    // (report by ollika). Same QML intent: tableTextRender switches to the
    // vector QtRendering as soon as canvasScale leaves 1. Geometry is
    // unchanged: zoom multiplies the canvas's own left/top too, hence ÷ k
    // (verified: own-seat box identical to 0.01 px either way). Bitmaps of
    // the style packs scale exactly as before.
    if (this._zoomOk == null) { try { this._zoomOk = !!(window.CSS && CSS.supports && CSS.supports('zoom', '2')); } catch (e) { this._zoomOk = false; } }
    if (this._zoomOk) {
      this.canvas.style.transform = '';
      this.canvas.style.zoom = String(g.scale);
      this.canvas.style.left = (cx / g.scale) + 'px'; this.canvas.style.top = (cy / g.scale) + 'px';
    } else {
      this.canvas.style.zoom = '';
      this.canvas.style.left = cx + 'px'; this.canvas.style.top = cy + 'px';
      this.canvas.style.transform = 'scale(' + g.scale + ')';
    }
    this.seats.forEach((s, i) => px(s.e, g.seats[i][0], g.seats[i][1]));
    px(this.bd, 212 + g.boardX, 154 + g.boardY); px(this.ct, 428 + g.ctrlX, 399 + g.ctrlY);
    px(this.lb, 2, 414 + g.toolY); px(this.rb, 762 + g.rightX, 414 + g.toolY);
    const tw = +this.st.TableWidth || 1980, th = +this.st.TableHeight || 1200;
    // bottom centre of the canvas; a fixed style goes on with tiles of its corner
    const ix = (w - tw * g.scale) / 2, iy = cy + (g.h - th) * g.scale, tile = 48 * g.scale;
    this.pic.style.backgroundSize = tw * g.scale + 'px ' + th * g.scale + 'px' + (this.st.TableTile ? ', ' + tile + 'px ' + tile + 'px' : '');
    this.pic.style.backgroundPosition = ix + 'px ' + iy + 'px' + (this.st.TableTile ? ', ' + ix + 'px ' + iy + 'px' : '');
    this.pic.classList.toggle('tiled', !!this.st.TableTile);
    // 2x art (web extension, Table2x/TableTile2x in our style.json, drawn by
    // Real-ESRGAN from the 1x originals): used as soon as the picture is
    // enlarged past ~1.25, where the widget-sized art turns to mush on
    // 2K/4K screens (report by ollika). backgroundSize above already maps
    // it to the same logical size, so only the sharpness changes.
    this.pic.style.backgroundImage = g.scale > 1.25 && this.st.Table2x
      ? 'url("' + this.st._base + this.st.Table2x + '")'
        + (this.st.TableTile ? ', url("' + this.st._base + (this.st.TableTile2x || this.st.TableTile) + '")' : '')
      : '';
  }

  // ── Drawing ──────────────────────────────────────────────────────────────
  draw() { if (this.raf) return; this.raf = requestAnimationFrame(() => { this.raf = 0; if (this.root.isConnected) this.render(); }); }
  src(sel) { return sel[0] === '#' ? document.querySelector(sel) : document.querySelector('#g-actions ' + sel.split(',').join(',#g-actions ')); }
  press(sel) { const q = this.src(sel); if (q && !q.disabled && !q.closest('.no-action')) q.click(); this.draw(); }

  get speed() {
    let v = 4;
    try { v = parseInt((JSON.parse(localStorage.getItem(window._offlineMode ? 'pth_prefs_local' : 'pth_prefs_internet') || '{}') || {}).guiSpeed, 10) || 4; } catch (e) {}
    return Math.max(this.minSpeed, Math.min(11, this._sp || v));
  }
  // In a network game the animations never lag behind the server's pace.
  get minSpeed() {
    const d = !window._offlineMode && S._gameMeta ? S._gameMeta.delay | 0 : 0;
    return d > 0 && d < 11 ? Math.max(1, 12 - d) : 1;
  }
  setSpeed(v) {
    this._sp = v;
    if (window._offlineMode && window.PokerOffline && window.PokerOffline.setSpeed) window.PokerOffline.setSpeed(v);
    if (window._offlineMode && window.advPrefSet) { try { window.advPrefSet('local', 'guiSpeed', { type: 'select', value: v }); } catch (e) {} }
    this.draw();
  }

  // Stop / Start of a local game, Lobby in an internet game
  breakClick() {
    if (!window._offlineMode) { window.App.confirmLeaveGame(); return; }
    if (this.break === 2) {
      window._clsBreak = false; this.break = 0;
      if (window.App.dismissWinner) window.App.dismissWinner();
    } else { window._clsBreak = true; this.break = 1; }
    this.draw();
  }

  rate(s, k) {
    const n = window.getPlayerName(s.pid);
    notes.set(n, { stars: notes.starsOf(n) === k ? k - 1 : k });
    this.draw();
  }

  order() {
    let r = S.seats.slice();
    const me = r.indexOf(S.myId);
    if (me > 0) r = r.slice(me).concat(r.slice(0, me));
    if (opt('remove_gone', false)) { const k = r.filter((p) => { const d = S.seatData[p] || {}; return !(d.gone || d.outGone); }); if (k.length) r = k; }
    return r;
  }

  // At a showdown the cards that do not make the winning hand fade out.
  winning() {
    const win = window._sdWinners;
    if (!win || !win.size || !_pheReady() || !opt('fade_losers', true)) return null;
    const bd = S.commCards.filter((c) => c != null);
    if (bd.length !== 5) return null;
    const keep = new Set();
    for (const p of win) {
      const h = p === S.myId && S.myCards[0] != null ? S.myCards : [(S.seatData[p] || {}).card1, (S.seatData[p] || {}).card2];
      if (h[0] == null || h[1] == null) return null;
      const five = bestFive(bd.concat(h), _pheStrength); if (!five) return null;
      five.forEach((c) => keep.add(c));
    }
    return window._winHandLabel || (window._sdLosers && window._sdLosers.size) ? keep : null;
  }

  render() {
    const order = this.order(), sp = this.speed, keep = this.winning();
    const shown = !!(S.seats.length && S._gameStarted);
    let alive = 0;
    for (const p of S.seats) { const d = S.seatData[p]; if (d && !d.gone && d.active !== false && !(d.active !== true && d.money != null && d.money <= 0)) alive++; }
    for (let i = 0; i < 10; i++) this.seat(this.seats[i], i, order[i], alive, sp, keep, shown);

    // board
    const b = this.b, tx = (id) => { const n = $(id); return n ? n.textContent.trim() : ''; };
    const label = (window._winHandLabel && $('g-win-hand') && $('g-win-hand').style.display !== 'none') ? tx('g-win-hand') : '';
    cls(this.bd, 'sd', !!label); text(b.win, label);
    text(b.pot, this.hide ? '' : noColon(tr('pot'))); text(b.total, tr('gsbTotal')); text(b.bets, tr('gsbBets')); text(b.game, tr('gsbGame')); text(b.hand, tr('gsbHand'));
    text(b.totalV, tx('g-pot')); text(b.betsV, tx('g-bets')); text(b.phase, tx('g-round')); text(b.gameV, tx('g-gameid')); text(b.handV, tx('g-handn'));
    for (let i = 0; i < 5; i++) {
      const c = this.board[i], v = S.commCards[i] != null ? S.commCards[i] : -1, was = c.card;
      if (v < 0) { if (was >= 0) c.stop(); c.set(-1, false); c.fade(false); show(c.e, false); continue; }
      show(c.e, true);
      if (was !== v) { c.set(v, false); if (was < 0) c.deal(i, sp); }
      c.fade(!!(keep && !keep.has(v)), sp);
    }

    this.controls();
    this.blinds(shown);

    // spectators: number, names in the tooltip
    const sn = [...(S._specPids || [])].map((p) => S.players[p] || '#' + p); if (S._amSpectator) sn.unshift(S.myName);
    show(this.spec, !window._offlineMode && sn.length > 0); text(this.specN, String(sn.length));
    const st = window.clsText('spectators') + ':\n' + sn.join('\n'); if (this.spec.title !== st) this.spec.title = st;
    this.potBlink(!!(window._sdWinners && window._sdWinners.size), !!label, sp);

    // tool boxes
    this.lt.title(0, window.clsText('hands')); this.lt.title(1, tr('chatTooltip')); this.lt.off(1, !!window._offlineMode);
    this.muteUI();
    text(this.noteSave, window.clsText('save'));
    if (this.re) show(this.re, !window._reactMuted && !window._offlineMode);     // DisableEmojiReactions
    this.rt.title(0, tr('gipTabLog')); this.rt.title(1, window.clsText('away')); this.rt.title(2, window.clsText('chance')); this.rt.off(2, !opt('show_odds', true));
    const names = [tr('modeManual'), tr('modeAutoCheckFold'), tr('modeAutoCheckCall')];
    this.away.forEach((r, i) => { text(r, names[i]); cls(r, 'on', S._playingMode === r._mode); r.setAttribute('aria-checked', S._playingMode === r._mode ? 'true' : 'false'); });
    text(this.spL, window.clsText('speed') + ':'); text(this.spV, String(sp)); this.sp.setAttribute('aria-label', window.clsText('speed'));
    if (+this.sp.min !== this.minSpeed) this.sp.min = this.minSpeed;
    if (document.activeElement !== this.sp) this.sp.value = sp;
    this.tops.forEach((q) => text(q.b, q.label()));

    if (window._offlineMode) {
      const w = this.waiting();
      if (w) this.break = 2; else if (this.break === 2) this.break = 0;
    }
    cls(this.br, 'blink', this.break === 2); this.br.disabled = this.break === 1;
    text(this.br, window._offlineMode ? window.clsText(this.break === 2 ? 'start' : 'stop') : window.clsText('lobby'));
    this.chance(false);
  }

  // Chat-mute bell: reflect the shared game-chat mute state (ui/chat.mjs).
  muteUI() {
    if (!this.mu) return;
    const m = !!(window.isGameChatSoundMuted && window.isGameChatSoundMuted());
    this.mu.classList.toggle('muted', m);
    this.mu.setAttribute('aria-pressed', m ? 'true' : 'false');
    const t = tr('chatMuteTitle');
    if (this.mu.title !== t) { this.mu.title = t; this.mu.setAttribute('aria-label', t); }
  }

  // Blinds badge: mirror the Modern band's chip (text + tooltip). Called on
  // every render and from the 100 ms tick, so the minutes-mode countdown
  // (#blinds-cd, retimed each second by the Modern code) stays current.
  blinds(shown) {
    if (!this.bl) return;
    const src = document.querySelector('#g-blinds-slot .blinds-next');
    const on = opt('blinds_badge', true) && shown && !!src;
    const txt = on ? (tr('blinds') + ': ' + src.textContent.replace(/\s+/g, ' ').trim()) : '';
    if (this._blTxt !== txt) { this._blTxt = txt; text(this.bl, txt); show(this.bl, !!txt); }
    const tt = on && src.title ? src.title : '';
    if (this.bl.title !== tt) this.bl.title = tt;
  }

  seat(s, i, pid, alive, sp, keep, shown) {
    const d = pid != null ? S.seatData[pid] || {} : null;
    const present = !!d, active = present && !d.gone && d.active !== false;
    // Widget/QML parity: who left, and who was eliminated once the next hand
    // has started (.outGone), is no longer drawn — the box is hidden but the
    // seat keeps its place (no re-seating). A player just busted stays
    // visible, dimmed, until the next hand starts.
    s.e.style.visibility = present && (d.gone || d.outGone) ? 'hidden' : '';
    const old = s.pid; s.pid = present ? pid : null;
    const turn = present && pid === S.turnPid;
    bg(s.e, 'Player' + (isBottomSeat(i) ? 'Bottom' : 'Top') + 'Seat' + (turn ? 'Active' : 'Inactive'));
    if (present) s.e.dataset.pid = pid; else delete s.e.dataset.pid;
    cls(s.e, 'faded', present && !active); cls(s.e, 'left', present && !!d.gone);
    show(s.av, present);
    const me = pid === S.myId, name = present ? window.getPlayerName(pid) : '';
    text(s.link, name); const nl = nickLink(pid); if (!nl) s.link.removeAttribute('href'); else if (!s.link.hasAttribute('href')) s.link.href = nl;
    s.name.style.visibility = this.hide && window._sdWinners && window._sdWinners.has(pid) ? 'hidden' : ''; if (s.name.title !== name) s.name.title = name;
    if (present) {
      // the picture of an ignored player is not drawn (DontHideAvatarsOfIgnored)
      const ign = !me && !opt('no_hide_ignored', false) && !!(window._isIgnored && window._isIgnored(name));
      const u = ign ? '' : this.avatar(pid);
      if (s._u !== u) { s._u = u; if (u) s.img.src = u; else s.img.removeAttribute('src'); }
      cls(s.av, 'def', !u && !ign); s.img.style.visibility = u ? '' : 'hidden';
    }
    if (me) {
      const q = $('g-ping-dot'), up = !!q && q.style.display !== 'none' && !!q.style.background && !window._offlineMode;
      show(s.ping, up); if (up && s.ping.title !== q.title) { s.ping.style.background = q.style.background; s.ping.title = q.title; }
    } else show(s.ping, false);
    const m = me ? null : name, note = m ? notes.noteOf(m) : '', stars = m ? notes.starsOf(m) : 0;
    show(s.stars, present && !me); show(s.tip, present && !me && !!note);
    if (s.tip.title !== note) s.tip.title = note;
    if (s.av.title !== note) s.av.title = note;
    if (s._st !== stars) { s._st = stars; [...s.stars.children].forEach((b, k) => { b.textContent = k < stars ? '★' : '☆'; }); }
    bg(s.puck, active && shown ? puckOf(pid === S.dealerPid, pid === S._lastSbPid, pid === S._lastBbPid, alive, opt('show_blinds', true)) : '');
    text(s.cash, present && d.money != null && (active || d.money > 0) ? window.fmtChips(d.money) : '');
    text(s.set, active && d.bet > 0 ? window.fmtChips(d.bet) : '');

    // hole cards: folded opponents have none, the own ones fade away
    const h = me ? S.myCards : [d && d.card1, d && d.card2];
    const known = h && h[0] != null && h[1] != null, fold = active && !!d.folded;
    const dealt = active && shown && S.handNum > 0 && (me ? known : !fold);
    const cover = me && !this.peek && window._ownCardsHidden && window._ownCardsHidden();
    s.cards.forEach((c, k) => {
      if (old !== s.pid || !dealt) { c.stop(); c.fade(false); }
      const v = dealt && known ? h[k] : -1, was = c.card;
      c.set(v, !!cover);
      show(c.e, dealt);
      if (dealt && !me && v >= 0 && was !== v) c.flip(sp);
      c.fade(!!(dealt && ((me && fold) || (keep && known && !keep.has(v)) || (keep && !known))), me && fold ? 10 : sp);
    });

    const won = !!(window._sdWinners && window._sdWinners.has(pid));
    const a = active ? (won ? 7 : (d.act || 0)) : 0;
    if (s._a !== a) { s._a = a; const own = a && !opt('poker_en', false) && 'Action' + ['', 'Fold', 'Check', 'Call', 'Bet', 'Raise', 'AllIn', 'Winner'][a] + 'I18NPic'; s.act.style.backgroundImage = !a ? 'none' : own && this.st[own] ? 'var(--c-' + own + ')' : (IMGSET ? pic2x('/classic/action/', ACTIONS[a] + '.webp') : 'url("/classic/action/' + ACTIONS[a] + '.webp")'); }
    show(s.act, a > 0);
    if (me) {
      const can = !!window._canShowCards; show(this.showBtn, can);
      if (can) { text(this.showBtn._l, tr('showCards')); text(this.showBtn._k, 'F5'); }
    }
  }

  // The winner's name and « Pot » blink five times (potBlinkTimer).
  potBlink(on, label, sp) {
    if (on === !!this.blinking) return;
    this.blinking = on; clearTimeout(this.blinkT); this.hide = false;
    if (!on) return;
    const g = (11 - sp) * 10; let n = 0;
    if (!g) return;
    const step = () => { this.hide = n < 10 && n % 2 === 0; this.draw(); if (n++ < 10) this.blinkT = setTimeout(step, g * 3); };
    this.blinkT = setTimeout(step, g * (label ? 30 : 12));
  }

  // Note about a player: a tab of the left tool box titled with the nick
  editNote(pid) {
    const n = window.getPlayerName(pid);
    this.noteOf = n; this.noteIn.value = notes.noteOf(n); this.noteIn.maxLength = 500;
    this.lt.title(2, n); this.lt.off(2, false); this.lb.classList.remove('off'); this.lt.go(2); this.noteIn.focus();
  }
  saveNote() { notes.set(this.noteOf, { note: this.noteIn.value.trim() }); this.lt.off(2, true); if (!window._offlineMode) this.lt.go(1); this.draw(); }

  avatar(pid) {
    const q = document.querySelector('#g-seats [data-pid="' + pid + '"] .seat-av img, #g-seats [data-pid="' + pid + '"] img.seat-av');
    const u = q && q.getAttribute('src');
    if (u) return u;
    if (pid === S.myId) { const m = document.querySelector('#g-myseat-av img'); if (m && m.getAttribute('src')) return m.getAttribute('src'); }
    return (window._pthAvatarFor && window._pthAvatarFor(pid)) || (window._offlineBotFace && window._offlineBotFace[pid]) || '';
  }

  waiting() { const o = window.PokerOffline; return !!(window._offlineMode && o && o.isPaused && o.isPaused()); }

  timeout() {
    if (window._offlineMode && this.waiting() !== (this.break === 2)) this.draw();
    const run = !window._offlineMode && S._timerID && S.turnPid;
    const key = run ? S.turnPid + ':' + S.handNum + ':' + S.commCards.filter((c) => c != null).length : '';
    if (key !== this.turnKey || (run && S._timerSec > this.lastSec + 1)) { this.turnKey = key; this.turnAt = performance.now(); this.turnSec = S._timerSec; }
    this.lastSec = S._timerSec;
    for (const s of this.seats) {
      const w = run && s.pid === S.turnPid ? timeoutWidth(performance.now() - this.turnAt, this.turnSec) : -1;
      if (s._w !== w) { s._w = w; s.timeout.style.display = w > 0 ? 'block' : 'none'; if (w > 0) s.timeout.style.width = w + 'px'; }
    }
  }

  // The buttons follow the modern action bar; captions on two lines as there.
  controls() {
    const bar = document.querySelector('#g-actions .action-grid'), pv = !!document.querySelector('#g-actions .actions-preview');
    const none = !bar || !!document.querySelector('#g-actions .no-action');
    const alt = opt('fkeys_alt', false);
    const one = (b, sel, key) => {
      b._src = sel;
      const q = this.src(sel), on = !!q && !none;
      let s = '';
      if (on) { const c = q.cloneNode(true); c.querySelectorAll('.act-key').forEach((k) => k.remove()); s = c.textContent.replace(/\s+/g, ' ').trim(); if (q.disabled) s = ''; }
      text(b._l, s); text(b._k, s ? key : '');
      cls(b, 'pre', pv); cls(b, 'on', on && q.classList.contains('prearmed')); cls(b, 'dead', !s); cls(b, 'block', on && q.classList.contains('call-blocked'));
      b.setAttribute('aria-disabled', s ? 'false' : 'true');
      if (pv) b.setAttribute('aria-pressed', on && q.classList.contains('prearmed') ? 'true' : 'false'); else b.removeAttribute('aria-pressed');
    };
    one(this.fold, '.btn-fold', alt ? 'F4' : 'F1'); one(this.call, '.btn-check,.btn-call', alt ? 'F3' : 'F2');
    one(this.raise, '.btn-raise', alt ? 'F2' : 'F3'); one(this.allin, '.btn-allin:not(.btn-show)', alt ? 'F1' : 'F4');
    const s = this.src('#raise-slider'), a = this.src('#raise-amt'), live = !!s && !s.disabled && !none;
    this.bet.disabled = this.sl.disabled = !live;
    this.pots.forEach((p) => { p.disabled = !live; show(p, opt('pot_btns', true)); });
    if (live && s) { if (this.sl.min !== s.min) this.sl.min = s.min; if (this.sl.max !== s.max) this.sl.max = s.max; if (this.sl.step !== s.step) this.sl.step = s.step; }
    if (a) this.bet.setAttribute('aria-label', tr('raise') || 'Bet');
    this.syncBet(document.activeElement === this.bet);
    const mine = live && !pv;
    if (mine && !this.mine) this.focusBet();
    this.mine = mine;
  }
  // focusBetField(): at my turn the bet field takes the focus in local games, in
  // network games with « focus the bet field » only, never from another text field
  // or a window, nor with a line begun in the chat (Enter would bet).
  focusBet() {
    const a = document.activeElement, line = $('g-chat-in');
    if (!window._offlineMode && (!opt('focus_bet', false) || (line && line.value))) return;
    if (a && a !== document.body && (!this.root.contains(a) || /^(INPUT|TEXTAREA|SELECT)$/.test(a.tagName))) return;
    if (document.querySelector('dialog[open]') || this.menu.querySelector('.cmw.on') || getComputedStyle($('adv-modal') || document.body).display === 'flex') return;
    this.bet.focus({ preventScroll: true }); this.bet.select();
  }
  syncBet(typing) {
    const s = this.src('#raise-slider'), a = this.src('#raise-amt');
    if (s && !this.sl.disabled) this.sl.value = s.value;
    if (!typing) this.bet.value = a && !this.bet.disabled ? a.value : '0';
  }

  // ChanceLabel.qml: percentages as whole numbers, a bar per hand
  chance(force) {
    if (this.rt.id !== 'chance' || this.rb.classList.contains('off')) return;
    this.rows.forEach((r, i) => text(r.n, tr(HANDS[i][1])));
    const c = S.myCards, bd = S.commCards.filter((x) => x != null);
    const folded = !!(S.seatData[S.myId] || {}).folded;
    this.rows.forEach((r) => cls(r.n.parentNode, 'fold', folded));
    const key = c[0] == null || c[1] == null ? '' : c.concat(bd).join();
    if (!force && key === this.chKey) return;
    this.chKey = key;
    const paint = (pct) => this.rows.forEach((r, i) => {
      const v = pct ? pct[HANDS[i][0]] : 0, p = Math.round(v * 100);
      cls(r.n.parentNode, 'imp', !(v > 0)); text(r.p, p + '%'); r.b.style.width = v > 0 ? Math.floor(108 * p / 100) + 'px' : '0';
      r.b.style.display = v > 0 ? '' : 'none';
    });
    if (!key) { paint(null); return; }
    _oddsCompute([c[0], c[1]], bd, (r) => { if (this.chKey === key) paint(r && r.pct); }, () => this.chKey !== key);
  }
}
