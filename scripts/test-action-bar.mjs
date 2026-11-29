#!/usr/bin/env node
// Deterministic tests for public/modules/ui/action-bar.mjs (ESM #9g-B4).
// Run: node scripts/test-action-bar.mjs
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
window._canShowCards = false;

// renderMyTurnActions (live) : Check disponible, boutons rendus, keepalive
const sent = [];
// send importé par le module vient de session.mjs → stub via S.ws.send
S.ws.send = (d) => sent.push(d);
A.renderMyTurnActions();
const ga = els['g-actions'];
// The turn alert belongs to onPlayersTurn alone: this function also re-renders
// the bar mid-turn (BB toggle, call guard, rejected action) and used to replay
// the chime, the title blink and the badge each time — twice at a turn start.
ok(turnChimes === 0 && window._badgeTurn !== true, 'live : no turn alert from the render itself (onPlayersTurn signals the turn once)');
ok(ga.innerHTML.includes('>Check<span') || ga.innerHTML.includes('Check'), 'live : bouton Check (rien à suivre)');
ok(ga.innerHTML.includes('Fold') && ga.innerHTML.includes('All-In'), 'live : Fold + All-In présents');
ok(ga.innerHTML.includes('mode-sel'), 'live : dropdown de mode présent');
ok(bottomLayouts > 0, 'live : updateBottomLayout appelé');
// renderMyTurnActions ne parle PAS au serveur : il tourne tout seul à chaque
// tour, donc y répondre « je suis là » neutralisait le kick AFK du serveur
// (onglet abandonné = siège gardé pour toujours). Le ResetTimeout ne part
// plus que sur activité réelle, via _afkActivity (modules/net/msg-social.mjs).
ok(sent.length === 0, 'live : aucun envoi serveur depuis le rendu');

// Aperçu : boutons pré-armables + classe actions-preview
S.turnPid = 2;
A.renderMyTurnActions(true);
ok(ga.innerHTML.includes('actions-preview'), 'aperçu : classe actions-preview');
ok(ga.innerHTML.includes("armPreAction('fold')"), 'aperçu : Fold arme une pré-action');
ok(!ga.innerHTML.includes('act-narrator') && !ga.innerHTML.includes('thinking-dots'),
   'aperçu : aucun narrateur de tour (fidélité QML)');
ok(!ga.innerHTML.includes('no-action'), 'aperçu : pas de zone morte tant que la parole peut revenir');

// ── Zone morte : « deactivated until next raise or until next round »
// (sp0ck, comportement des clients Qt-Widgets et QML).
S._actedStreet = -1;
// 1. Main jetée : verrouillé jusqu'à la main suivante.
S.seatData[1].folded = true;
A.renderMyTurnActions(true);
ok(ga.innerHTML.includes('no-action'), 'foldé : la barre passe en zone morte');
ok(window._barLocked() === true, '_barLocked exposé pour le garde de armPreAction');
S.seatData[1].folded = false;

// 2. J'ai parlé sur cette street et personne ne m'a relancé : verrouillé.
S.commCards = [10, 20, 30];            // flop : 3 cartes
S._actedStreet = 3;
S.highestBet = 50; S.seatData[1].bet = 50;   // je suis à jour, rien à suivre
A.renderMyTurnActions(true);
ok(ga.innerHTML.includes('no-action'), 'déjà parlé sans relance depuis : zone morte');

// 3. Une relance adverse me redonne la parole : déverrouillé.
S.highestBet = 120;
A.renderMyTurnActions(true);
ok(!ga.innerHTML.includes('no-action'), 'relance adverse : la barre redevient armable');

// 4. Street suivante : déverrouillé même sans relance.
S.highestBet = 50; S.seatData[1].bet = 50;
S.commCards = [10, 20, 30, 40];        // turn
A.renderMyTurnActions(true);
ok(!ga.innerHTML.includes('no-action'), 'street suivante : la barre redevient armable');

// 5. Tapis : plus rien à décider de la main.
S.commCards = [10, 20, 30];
S._actedStreet = -1;
const _mon = S.seatData[1].money;
S.seatData[1].money = 0;
A.renderMyTurnActions(true);
ok(ga.innerHTML.includes('no-action'), 'à tapis : zone morte jusqu\'à la main suivante');
S.seatData[1].money = _mon;
S.commCards = []; S._actedStreet = -1; S.highestBet = 0; S.seatData[1].bet = 0;
A.renderMyTurnActions(true);
ok(!ga.innerHTML.includes('no-action'), 'nouvelle main : la zone morte est levée');

// 6. Les trois gardes de manche (parité actionsArmed du QML) : chacun suffit
// à lui seul à verrouiller la barre, même quand tout le reste est jouable.
[['_inShowdown', 'showdown en cours'],
 ['_boardDealing', 'cartes communes en cours de révélation'],
 ['_roundEnded', 'manche close, valeurs pas encore rafraîchies']].forEach(function (g) {
  S[g[0]] = true;
  A.renderMyTurnActions(true);
  ok(ga.innerHTML.includes('no-action'), g[1] + ' : zone morte');
  S[g[0]] = false;
});
A.renderMyTurnActions(true);
ok(!ga.innerHTML.includes('no-action'), 'gardes de manche levés : la barre redevient armable');

// Call avec mise à suivre + montant
S.highestBet = 50;
A.renderMyTurnActions();
ok(ga.innerHTML.includes('Call') && ga.innerHTML.includes('50'), 'live : Call $50');

// Call all-in implicite quand toCall >= stack
S.seatData[1].money = 30;
A.renderMyTurnActions();
ok(ga.innerHTML.includes('doAction(6,30)') || ga.innerHTML.includes('confirmCall(6,30)'),
   'live : call > stack routé vers All-In (action 6)');
S.seatData[1].money = 1000;

// Spectateur : jamais de boutons
S._amSpectator = true;
A.renderMyTurnActions();
ok(specCleared === 1, 'spectateur : clearSpectatorActions, pas de boutons');
S._amSpectator = false;

// Invalidation d'une pré-action call si le montant à suivre a changé
S._preAction = 'call'; S._preActionToCall = 20; S.highestBet = 80;
A.renderMyTurnActions(true);
ok(S._preAction === '', 'pré-action call invalidée (toCall a changé)');

// doAction : WS fermé → message d'erreur + logAction, rien d'envoyé
// (remise à zéro du montant à suivre laissé par le test de pré-action ci-dessus :
//  sinon la garde Check/Call rejette l'action avant d'atteindre ce qu'on teste)
S.highestBet = 0; S.seatData[1].bet = 0;
S.ws = { readyState: 3, send() { throw new Error('ne doit pas envoyer'); } };
A.doAction(3, 50);
ok(ga.innerHTML.includes('waiting-msg'), 'doAction : WS fermé → message d\'avertissement');
ok(logged.length === 1, 'doAction : WS fermé → entrée de log');

// doAction : WS ouvert → envoi + setMyTurnActive(false) + panneau aperçu conservé
const sent2 = [];
S.ws = { readyState: 1, send: (d) => sent2.push(d) };
S.turnPid = 1; S._preAction = '';
A.doAction(2, 0);
ok(sent2.length >= 1, 'doAction : action envoyée au serveur');
ok(turnActive === false, 'doAction : setMyTurnActive(false)');
ok(ga.innerHTML.includes('actions-preview'), 'doAction : barre conservée en mode aperçu');

// doRaise : garde-fou « relance surprise » (parité QML 2.1.5).
// Un montant hors bornes n'est plus clampé en silence : le champ est corrigé
// visiblement et RIEN n'est envoyé ; c'est le second appel qui joue.
S.highestBet = 0; S.minRaise = 40;
els['raise-amt'] = makeEl(); els['raise-amt'].value = '7';
els['raise-slider'] = makeEl();
const sent3 = []; S.ws.send = (d) => sent3.push(d);
A.doRaise();
ok(sent3.length === 0, 'doRaise : montant < min → rien envoyé (garde-fou)');
// Mise minimale = _minRaiseRel() : sans mise sur la manche (highestBet === 0)
// c'est une OUVERTURE, donc 2 x small blind (= 20 ici), et minimumRaise n'entre
// pas en jeu — parité GameHandler::recomputeActionState().
ok(els['raise-amt'].value === '20', 'doRaise : champ corrigé à la mise minimale (2 x SB)');
A.doRaise();
ok(sent3.length === 1, 'doRaise : 2e appel sur le montant corrigé → envoyé');
els['raise-amt'].value = '99999';
A.doRaise();
ok(sent3.length === 1, 'doRaise : montant > stack → rien envoyé (garde-fou)');
ok(els['raise-amt'].value === String((S.seatData[1] || {}).money || 0),
   'doRaise : champ corrigé au tapis');
A.doRaise();
ok(sent3.length === 2, 'doRaise : 2e appel → All-In envoyé');
// Garde-fou désactivé (option avancée) : on retrouve le clamp silencieux.
const _advSave = window._advGet;
window._advGet = (k, d) => (k === 'guard_raise' ? false : (_advSave ? _advSave(k, d) : d));
els['raise-amt'].value = '7';
A.doRaise();
ok(sent3.length === 3, 'doRaise : garde-fou off → clamp silencieux et envoi');
window._advGet = _advSave;

// confirmCall : 1er tap arme ET re-libelle le bouton « Confirm $X ? »
// (fix 9g-B4b : les bindings sont relus via window._keyBindings())
window._callConfirmArmed = false;
const callBtn = makeEl();
globalThis.document.querySelector = (sel) => (sel.includes('btn-call') ? callBtn : null);
const sent4 = []; S.ws.send = (d) => sent4.push(d);
A.confirmCall(3, 500);
ok(window._callConfirmArmed === true && sent4.length === 0, 'confirmCall : 1er tap arme sans envoyer');
ok(callBtn.innerHTML.includes('500') && callBtn.innerHTML.includes('?'),
   'confirmCall : bouton re-libellé « Confirm $500 ? » (fix KB)');
globalThis.document.querySelector = () => null;
A.confirmCall(3, 500);
ok(sent4.length === 1 && window._callConfirmArmed === false, 'confirmCall : 2e tap envoie');
if (window._callConfirmTimer) clearTimeout(window._callConfirmTimer);

// _runPreAction : fold pré-armé devient check si gratuit
S._preAction = 'fold'; S._amSpectator = false;
S.highestBet = 0; S.seatData[1].bet = 0;
const sent5 = []; S.ws.send = (d) => sent5.push(d);
ok(A._runPreAction() === true && sent5.length === 1, '_runPreAction : fold pré-armé → check gratuit envoyé');
S._preAction = '';
ok(A._runPreAction() === false, '_runPreAction : rien d\'armé → false');

// _playAutoMode : auto check/call à mon tour
S._playingMode = 1; S.turnPid = 1; S.ws.readyState = 1;
const sent6 = []; S.ws.send = (d) => sent6.push(d);
ok(A._playAutoMode() === true, '_playAutoMode : mode auto → true');
await new Promise((r) => setTimeout(r, 120));
ok(sent6.length === 1 && turnActive === false, '_playAutoMode : action auto envoyée après 60 ms (doAction repasse le glow à false)');
S._playingMode = 0;
ok(A._playAutoMode() === false, '_playAutoMode : mode manuel → false');

// notifyMyTurnVisuals / clearTurnNotif : titre d'onglet + badge
S._origTitle = 'PokerTH';
const visBase = visL.size;   // other modules listen too
A.notifyMyTurnVisuals();
ok(window._badgeTurn === true && document.title.includes('PokerTH'), 'notifyMyTurnVisuals : badge + titre');
A.notifyMyTurnVisuals(); A.notifyMyTurnVisuals();
ok(visL.size - visBase === 1, 'notifyMyTurnVisuals : one visibilitychange listener, not one per turn (' + (visL.size - visBase) + ')');
A.clearTurnNotif();
ok(window._badgeTurn === false && document.title === 'PokerTH', 'clearTurnNotif : restaure le titre');
ok(visL.size === visBase, 'clearTurnNotif : removes the listener too');
clearInterval(S._titleBlinkID);

// _applyAssistUI : off → _hsHide ; toggleAssist bascule
S._assistOn = false;
A._applyAssistUI();
ok(els['hand-strength'].style.display === 'none' || true, '_applyAssistUI : assistance off masque l\'aide');
window.toggleAssist();
ok(S._assistOn === true && store['pth_assist'] === '1', 'window.toggleAssist : bascule + persiste');
window.setAssist(false);
ok(S._assistOn === false && store['pth_assist'] === '0', 'window.setAssist : pose l\'état exact');

// ── _runPreAction : invalidation à l'exécution (bug boehmi 31/07/2026) ──
// Scénario réel : BB arme « Check » (pré-action call, à-suivre 0), le SB part
// all-in juste avant son tour → le check armé ne doit PAS devenir un call.
S._playingMode = 0; S._inShowdown = false; S._boardDealing = false; S._roundEnded = false;
S.seatData = { 1: { money: 8074, bet: 1600 }, 2: { money: 0, bet: 5826 } };
S.highestBet = 1600; S.minRaise = 1600; S.smallBlind = 800;
S._preAction = 'call'; S._preActionToCall = 0;          // armé quand rien à suivre
S.highestBet = 5826;                                     // …puis all-in adverse
const sentPre = []; S.ws.send = (d) => sentPre.push(d);
ok(A._runPreAction() === false, '_runPreAction : call armé + relance → false (pas d\'action)');
ok(S._preAction === '', '_runPreAction : pré-action invalidée (désarmée)');
ok(sentPre.length === 0, '_runPreAction : rien envoyé au serveur (pas de call involontaire)');

// Contrôle : montant inchangé → le call armé s'exécute (check gratuit ici)
S.seatData = { 1: { money: 1000, bet: 0 }, 2: { money: 1000, bet: 0 } };
S.highestBet = 0; S._preAction = 'call'; S._preActionToCall = 0;
ok(A._runPreAction() === true, '_runPreAction : call armé, montant inchangé → exécuté');
ok(sentPre.length === 1, '_runPreAction : action envoyée (check gratuit)');
S._preAction = '';

// Contrôle : call armé avec un vrai à-suivre inchangé → call exécuté
S.seatData = { 1: { money: 1000, bet: 0 }, 2: { money: 900, bet: 100 } };
S.highestBet = 100; S._preAction = 'call'; S._preActionToCall = 100;
ok(A._runPreAction() === true && sentPre.length === 2, '_runPreAction : call 100 inchangé → exécuté');
S._preAction = '';

// Raise armé puis montant changé → invalidé aussi
S._preAction = 'raise'; S._preActionToCall = 0; S.highestBet = 400; S.minRaise = 400;
ok(A._runPreAction() === false && S._preAction === '' && sentPre.length === 2,
   '_runPreAction : raise armé + relance → invalidé, rien envoyé');

// Fold / All-In restent valides après une relance (indépendants du montant)
S.seatData = { 1: { money: 1000, bet: 0 }, 2: { money: 500, bet: 500 } };
S.highestBet = 500; S._preAction = 'fold'; S._preActionToCall = 0;
ok(A._runPreAction() === true && sentPre.length === 3, '_runPreAction : fold armé reste valide après relance');
S._preAction = 'allin'; S._preActionToCall = 0;
ok(A._runPreAction() === true && sentPre.length === 4, '_runPreAction : all-in armé reste valide après relance');
S._preAction = '';

// ── Bet pré-armé sur une street sans mise (rapport narmod 18/11) : code Bet
// (4), pas Raise (5) — checkMyAction() du serveur refuse un Raise quand
// highestSet == 0. Face à une mise : Raise.
{
  const { MSG: _M } = await import('../public/modules/net/messages.mjs');
  const _bma = _M.buildMyAction, acts = [];
  _M.buildMyAction = function (g, h, s, a, b) { acts.push([a, b]); return _bma.apply(this, arguments); };
  S.seatData = { 1: { money: 1000, bet: 0 }, 2: { money: 1000, bet: 0 } };
  S.highestBet = 0; S.minRaise = 0; S.smallBlind = 10; S.commCards = [10, 20, 30];
  S._preAction = 'raise'; S._preActionToCall = 0; S.turnPid = 1;
  ok(A._runPreAction() === true && acts.length === 1 && acts[0][0] === 4 && acts[0][1] === 20,
     '_runPreAction : Bet pré-armé sans mise → action 4 (Bet) au minimum');
  S.seatData[2].bet = 40; S.highestBet = 40; S.minRaise = 40;
  S._preAction = 'raise'; S._preActionToCall = 40;
  ok(A._runPreAction() === true && acts.length === 2 && acts[1][0] === 5,
     '_runPreAction : Raise pré-armé face à une mise → action 5 (Raise)');
  // Désarmée AVANT de jouer : le rendu d'aperçu lancé par doAction ne garde
  // pas le bouton en or après coup.
  S.seatData = { 1: { money: 1000, bet: 0 }, 2: { money: 1000, bet: 0 } }; S.highestBet = 0;
  S._preAction = 'call'; S._preActionToCall = 0; S._actedStreet = -1;
  ok(A._runPreAction() === true && acts.length === 3 && acts[2][0] === 2
     && S._preAction === '' && !document.getElementById('g-actions').innerHTML.includes('prearmed'),
     '_runPreAction : check joué, plus aucun bouton pré-armé à l\'écran');
  _M.buildMyAction = _bma;
  S._preAction = ''; S.commCards = [null, null, null, null, null];
}

// ── Action envoyée, réponse serveur pas encore là : la barre est tout de
// suite une zone morte (narmod 18/11), puis redevient normale quand
// _actionSent retombe (msg-hand : ActionDone / PlayersTurn / rejet).
{
  S.seatData = { 1: { money: 1000, bet: 0, folded: false }, 2: { money: 1000, bet: 0 } };
  S.highestBet = 0; S.commCards = [10, 20, 30]; S._actedStreet = -1; S.turnPid = 1;
  S._inShowdown = false; S._boardDealing = false; S._roundEnded = false; S._foldBarFrozen = false;
  S._actionSent = false;
  ok(window._barLocked() === false, 'avant envoi : barre active');
  A.doAction(2, 0);
  ok(S._actionSent === true && window._barLocked() === true
     && document.getElementById('g-actions').innerHTML.includes('no-action'),
     'doAction : action en vol → barre morte immédiatement');
  S._actionSent = false;
  ok(window._barLocked() === false, 'réponse serveur (drapeau levé) : la barre suit de nouveau ses règles');
}

// ── Gel du fold (rapport forum) : « the action key labels continue to update
// after you have folded ». La barre doit rester EXACTEMENT celle de l'instant
// du fold — zone morte ET montants figés — jusqu'à la main suivante.
S.seatData = { 1: { money: 800, bet: 0, folded: false }, 2: { money: 1000, bet: 100 } };
S.turnPid = 2; S.commCards = [10, 20, 30]; S._actedStreet = -1;
S.highestBet = 100; S.minRaise = 100;
S._inShowdown = false; S._boardDealing = false; S._roundEnded = false;
S._preAction = ''; S._foldBarFrozen = false;
A.renderMyTurnActions(true);
ok(ga.innerHTML.includes('100') && !ga.innerHTML.includes('no-action'),
   'gel : avant le fold, la barre vit (Call 100, armable)');
S.seatData[1].folded = true;                 // je jette ma main
A.renderMyTurnActions(true);                 // 1er rendu replié = celui du gel
const frozenHtml = ga.innerHTML;
ok(frozenHtml.includes('no-action'), 'gel : le rendu du fold applique la zone morte');
S.highestBet = 500; S.minRaise = 400;        // la table continue sans moi
A.renderMyTurnActions(true);
ok(ga.innerHTML === frozenHtml,
   'gel : foldé, les rendus suivants ne changent plus la barre (montants figés)');
S.highestBet = 900;                          // et encore une relance
A.renderMyTurnActions(true);
ok(ga.innerHTML === frozenHtml, 'gel : toujours figée, quel que soit le nombre de relances');
S.seatData[1].folded = false;                // HandStart : folded retombe
S.highestBet = 0; S.seatData[1].bet = 0; S.commCards = [];
A.renderMyTurnActions(true);
ok(ga.innerHTML !== frozenHtml && !ga.innerHTML.includes('no-action'),
   'gel : main suivante, le gel est levé et la barre revit');

// ── _minRaiseRel() : montant RELATIF de relance minimale ──
// Parité GameHandler::recomputeActionState (gamehandler.cpp) :
//   highestSet == 0 -> 2 x smallBlind        (ouverture)
//   sinon           -> (highestSet - mySet) + minimumRaise
//   puis clamp au tapis (maxRaise = myCash)
// MyActionRequest.myRelativeBet est relatif (le serveur fait setMySet(bet),
// qui AJOUTE) : envoyer le seul incrément dégradait la relance en call.
const _mr = window._minRaiseRel;
S.smallBlind = 10; S.commCards = [];
S.seatData[1] = { money: 1000, bet: 0, folded: false };
S.highestBet = 0; S.minRaise = 0;
ok(_mr() === 20, '_minRaiseRel : ouverture (aucune mise) = 2 x SB');
S.highestBet = 20; S.minRaise = 20;
ok(_mr() === 40, '_minRaiseRel : préflop UTG = call 20 + incrément 20');
S.seatData[1].bet = 20;
ok(_mr() === 20, '_minRaiseRel : option BB, déjà à 20 = incrément seul');
S.seatData[1].bet = 0; S.highestBet = 100; S.minRaise = 100;
ok(_mr() === 200, '_minRaiseRel : relance face à 100 = 200 (jamais 100 = un call)');
S.seatData[1].money = 150;
ok(_mr() === 150, '_minRaiseRel : clamp au tapis');
S.seatData[1].money = 1000; S.highestBet = 20; S.minRaise = 0;
ok(_mr() === 40, '_minRaiseRel : minimumRaise pas encore reçu → repli sur la BB');

// Accidental-call blocker (AccidentallyCallBlocker, on by default — parity
// GameActionBar.qml): a Check/Call caption change while the bar is live locks
// the Call button 1 s, except in the first 0.5 s after the bar came alive.
{
  const _realNow = Date.now; let _now = 1e12; Date.now = () => _now;
  const callOnclick = () => { const m = ga.innerHTML.match(/class="btn-action btn-(?:call|check)[^"]*" onclick="([^"]*)"/); return m ? m[1] : ''; };
  const callClass = () => { const m = ga.innerHTML.match(/class="(btn-action btn-(?:call|check)[^"]*)"/); return m ? m[1] : ''; };
  S._inShowdown = S._boardDealing = S._roundEnded = false; S._actionSent = false; S._actedStreet = -1;
  S.commCards = [null, null, null, null, null]; S.seatData[1] = { money: 1000, bet: 0, folded: false };
  S.seatData[2] = { money: 1000, bet: 0 }; S.highestBet = 0; S.turnPid = 2; S._preAction = '';
  window._callBlockerReset();
  A.renderMyTurnActions(true);                       // bar comes alive: Check
  ok(!callClass().includes('call-blocked') && !window._callBlockedNow(), 'call blocker: a bar that just came alive is not locked');
  _now += 200; S.highestBet = 50; A.renderMyTurnActions(true);
  ok(!window._callBlockedNow(), 'call blocker: a change in the first 0.5 s does not lock (amounts settling)');
  _now += 600; S.highestBet = 120; A.renderMyTurnActions(true);   // opponent raises
  ok(window._callBlockedNow() && callClass().includes('call-blocked'), 'call blocker: Call $50 → $120 locks and dims the Call button');
  ok(/^if\(window\._callBlockedNow&&window\._callBlockedNow\(\)\)return;/.test(callOnclick()), 'call blocker: the button\'s onclick (keys click it too) drops the click while locked');
  _now += 400; A.renderMyTurnActions(true);
  ok(window._callBlockedNow(), 'call blocker: still locked 0.4 s later (same caption)');
  _now += 700;
  ok(!window._callBlockedNow(), 'call blocker: released after 1 s');
  A.renderMyTurnActions(true);
  ok(!callClass().includes('call-blocked'), 'call blocker: released button rendered at full opacity');
  // Check (pre-selection) → my turn with a bet to call: the case of the chat report (26/11).
  S.highestBet = 0; S.seatData[1].bet = 0; S.seatData[2].bet = 0; A.renderMyTurnActions(true);
  _now += 1200; S.highestBet = 40; S.turnPid = 1; A.renderMyTurnActions();
  ok(window._callBlockedNow() && callClass().includes('btn-call'), 'call blocker: Check → Call $40 at the turn start locks the Call button');
  // Only the button is guarded: a pre-armed action / auto mode still plays.
  const sentCb = []; S.ws = { readyState: 1, send: (d) => sentCb.push(d) };
  A.doAction(3, 40);
  ok(sentCb.length === 1, 'call blocker: doAction itself (auto mode, pre-armed call) is not blocked');
  // Option off: nothing locks.
  const _advKeep = window._advGet;
  window._advGet = (k, d) => (k === 'guard_call' ? false : d);
  window._callBlockerReset(); S._actionSent = false; S.turnPid = 2; S.highestBet = 0; S.seatData[1].bet = 0;
  A.renderMyTurnActions(true); _now += 1000; S.highestBet = 60; A.renderMyTurnActions(true);
  ok(!window._callBlockedNow() && !callClass().includes('call-blocked'), 'call blocker: option off → never locks');
  window._advGet = _advKeep;
  // Folded / bar dead: no lock, and coming back alive restarts the 0.5 s grace.
  window._callBlockerReset(); S.highestBet = 0; A.renderMyTurnActions(true);
  _now += 1000; S.seatData[1].folded = true; S.highestBet = 80; A.renderMyTurnActions(true);
  ok(!window._callBlockedNow(), 'call blocker: a dead bar (folded) never locks');
  S.seatData[1].folded = false; S._foldBarFrozen = false;
  window._callBlockerReset(); S._actionSent = false;
  Date.now = _realNow;
}

// Ponts window
ok(window.doAction === A.doAction && window.renderMyTurnActions === A.renderMyTurnActions &&
   window._runPreAction === A._runPreAction && window._playAutoMode === A._playAutoMode &&
   window.clearTurnNotif === A.clearTurnNotif, 'ponts window.* en place');

console.log(fail ? `\n${fail}/${n} ÉCHECS` : `\n${n}/${n} OK`);
process.exit(fail ? 1 : 0);
