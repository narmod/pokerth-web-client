#!/usr/bin/env node
// Deterministic tests: bet entry in big blinds (fmt.mjs bet helpers, keypad
// step, doRaise). Run: node scripts/test-bet-bb.mjs
globalThis.window = globalThis;
const store = {};
globalThis.localStorage = { getItem: (k) => (k in store ? store[k] : null),
  setItem(k, v) { store[k] = String(v); }, removeItem(k) { delete store[k]; } };
function makeEl() { return { style: {}, children: [], textContent: '', innerHTML: '',
  className: '', dataset: {}, _cls: new Set(), _handlers: {},
  classList: { add() {}, remove() {}, contains: () => false },
  appendChild(c) { this.children.push(c); }, remove() {},
  addEventListener(ev, fn) { this._handlers[ev] = fn; },
  querySelector: () => null, querySelectorAll: () => [] }; }
const els = {};
const visL = new Set();   // live 'visibilitychange' listeners
globalThis.document = { readyState: 'complete',
  addEventListener(ev, fn) { if (ev === 'visibilitychange') visL.add(fn); },
  removeEventListener(ev, fn) { if (ev === 'visibilitychange') visL.delete(fn); },
  hidden: false, title: 'PokerTH',
  querySelectorAll: () => [], querySelector: () => null,
  documentElement: { getAttribute: () => null },
  getElementById: (id) => (els[id] = els[id] || makeEl()), createElement: () => makeEl() };
globalThis.WebSocket = { OPEN: 1 };
globalThis.addEventListener = () => {};
globalThis.directWS = false; // requis par send() (session.mjs)
globalThis.removeEventListener = () => {};
try { Object.defineProperty(globalThis, 'navigator', { value: {}, configurable: true }); } catch (e) {}
// Globaux du script consommés via window.*
window.pkTerm = (b) => ({ fold: 'Fold', check: 'Check', call: 'Call', bet: 'Bet',
  raise: 'Raise', allin: 'All-In' }[b] || b);
window._keyBindings = () => ({ fold: 'f', call: 'c', raise: 'r', allin: 'a',
  bet1: '1', bet2: '2', bet3: '3' });
window.getPlayerName = (pid) => 'J' + pid;
let bottomLayouts = 0; window.updateBottomLayout = () => bottomLayouts++;
let specCleared = 0; window.clearSpectatorActions = () => specCleared++;
let waitingRendered = 0; window.renderGameWaiting = () => waitingRendered++;
const logged = []; window.logAction = (fn) => logged.push(typeof fn === 'function' ? fn() : fn);
let turnActive = null; window.setMyTurnActive = (v) => { turnActive = v; };
window._lastCallSeen = -1; window._lastBoardCount = -1;
window._callConfirmArmed = false; window._callConfirmTimer = null;
let turnChimes = 0; window.notifyMyTurn = () => { turnChimes++; };
window.setUrgentMode = () => {}; // requis par stopTurnTimer (turn-timer.mjs)

const { S } = await import('../public/modules/game/state.mjs');
const A = await import('../public/modules/ui/action-bar.mjs');

let n = 0, fail = 0;
function ok(cond, msg) { n++; if (!cond) { fail++; console.error('  ✗', msg); } else console.log('  ✓', msg); }

// Contexte de main : mon tour, rien à suivre
S.myId = 1; S.seats = [1, 2]; S._amSpectator = false;
S.seatData = { 1: { money: 1000, bet: 0 }, 2: { money: 1000, bet: 0 } };
S.highestBet = 0; S.minRaise = 0; S.smallBlind = 10; S.pot = 100;
S.commCards = [null, null, null, null, null];
S._preAction = ''; S._playingMode = 0; S._modeSelBusy = false;
S.ws = { readyState: 1, send() {} }; S.gId = 1; S.handNum = 1; S.gameState = 2;
const F = await import('../public/modules/ui/fmt.mjs');
const K = await import('../public/modules/ui/bet-keypad.mjs');
window._lang = 'fr';

// ── Chip mode: nothing changes ──
S._displayBB = false; S.smallBlind = 10;
ok(F.betBB() === 0, 'chips: betBB() = 0');
ok(F.betChipsToText(150) === '150', 'chips: field text = chips');
ok(F.betTextToChips('150') === 150, 'chips: text read as chips');
ok(K.betStepFor(1000) === K.raiseStepFor(1000), 'chips: slider step = QML step');

// ── BB mode ──
S._displayBB = true; S.smallBlind = 10;   // BB = 20
ok(F.betBB() === 20, 'BB: betBB() = 2 x SB');
ok(F.betChipsToText(50) === '2,5', 'BB: 50 chips → « 2,5 » (French)');
ok(F.betChipsToText(3015) === '150,75', 'BB: two decimals kept');
ok(F.betTextToChips('2,5') === 50 && F.betTextToChips('2.5') === 50, 'BB: comma and point both read');
ok(F.betTextToChips('3') === 60, 'BB: integer BB');
ok(Number.isNaN(F.betTextToChips('')) && Number.isNaN(F.betTextToChips('abc')), 'BB: empty / junk → NaN');
ok(F.betTextToChips('150,8', 40, 3015) === 3016, 'BB: no snap beyond a hundredth of a BB');
S.smallBlind = 15;                         // BB = 30, 100 chips = 3,33 BB
ok(F.betChipsToText(100) === '3,33', 'BB: 100 chips with BB 30 → 3,33');
ok(F.betTextToChips('3,33', 60, 100) === 100, 'BB: max snapped exactly');
S.smallBlind = 10;
window._lang = 'en';
ok(F.betChipsToText(50) === '2.5', 'BB: point in English');
window._lang = 'fr';
ok(K.betStepFor(100000) === 10, 'BB: slider step = half a BB');
ok(K.roundedRaiseAmount(57, 40, 1000, 10) === 50, 'BB: slider rounds to half-BB');
ok(K.roundedRaiseAmount(2000, 40, 1000, 10) === 1000, 'BB: top of slider = all-in');

// setBetField / readBetField: exact chips survive the display
const fld = makeEl();
S.smallBlind = 200;                        // BB = 400; 1010 chips = 2,525 BB
F.setBetField(fld, 1010);
ok(fld.value === '2,53' && F.readBetField(fld, 800, 5000) === 1010, 'BB: written amount read back exactly');
fld.value = '3';
ok(F.readBetField(fld, 800, 5000) === 1200, 'BB: edited field parsed in BB');
S.smallBlind = 10;

// doRaise in BB mode: typed BB → chips sent
S.myId = 1; S.seatData = { 1: { money: 1000, bet: 0 }, 2: { money: 1000, bet: 0 } };
S.highestBet = 0; S.minRaise = 0; S.turnPid = 1; S._preAction = '';
const sent = []; S.ws = { readyState: 1, send: (d) => sent.push(d) }; S.gId = 1;
els['raise-amt'] = makeEl(); els['raise-amt'].value = '0,5';
els['raise-slider'] = makeEl();
A.doRaise();
ok(sent.length === 0 && els['raise-amt'].value === '1', 'BB: 0,5 BB < min → field corrected to « 1 » (BB), nothing sent');
A.doRaise();
ok(sent.length === 1, 'BB: second call sends the min bet');
els['raise-amt'].value = '50';
A.doRaise();
ok(sent.length === 2, 'BB: 50 BB = whole stack → All-In sent');
els['raise-amt'].value = '60';
A.doRaise();
ok(sent.length === 2 && els['raise-amt'].value === '50', 'BB: over the stack → corrected to 50 BB, nothing sent');

S._displayBB = false;
console.log('\n' + (n - fail) + '/' + n + (fail ? ' FAILED' : ' OK'));
process.exit(fail ? 1 : 0);
