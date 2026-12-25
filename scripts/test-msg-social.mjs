#!/usr/bin/env node
// Deterministic tests for public/modules/net/msg-social.mjs (ESM #9g-C2).
// Run: node scripts/test-msg-social.mjs
globalThis.window = globalThis;
globalThis.localStorage = { getItem: () => null, setItem() {}, removeItem() {} };
function makeEl() { return { style: {}, children: [], textContent: '', innerHTML: '',
  appendChild(c) { this.children.push(c); }, remove() {}, addEventListener() {}, setAttribute() {},
  classList: { _on: {}, add(c) { this._on[c] = 1; }, remove(c) { delete this._on[c]; },
    contains(c) { return !!this._on[c]; }, toggle(c, on) { if (on) this._on[c] = 1; else delete this._on[c]; } },
  querySelector: () => null, querySelectorAll: () => [] }; }
const els = {};
globalThis.document = { readyState: 'complete', addEventListener() {}, removeEventListener() {},
  querySelectorAll: () => [], querySelector: () => null,
  documentElement: { getAttribute: () => null },
  body: { appendChild() {}, removeChild() {} },
  getElementById: (id) => (els[id] = els[id] || makeEl()), createElement: () => makeEl() };
globalThis.addEventListener = () => {};
globalThis.removeEventListener = () => {};
globalThis.WebSocket = { OPEN: 1 };
globalThis.directWS = false;
const gameChats = []; window.addGameChat = (who, txt) => gameChats.push(txt);
let lobbyDings = 0; window.notifyLobbyChat = () => lobbyDings++;
window._isIgnored = () => false; // requis par addChat (chat.mjs)
window._chatTs = () => '[00:00:00]';
window.emT = (x) => x; window._emojiToHtml = (x) => x;

const { S } = await import('../public/modules/game/state.mjs');
const { Proto } = await import('../public/modules/net/proto.mjs');
const { MSG } = await import('../public/modules/net/messages.mjs');
const M = await import('../public/modules/net/msg-social.mjs');
const ChatM = await import('../public/modules/ui/chat.mjs');
const T = MSG.T;

let n = 0, fail = 0;
function ok(cond, msg) { n++; if (!cond) { fail++; console.error('  ✗', msg); } else console.log('  ✓', msg); }
function subOf(inner) { return Proto.decode(Proto.encode(inner)); } // sub = sous-message décodé directement

S.myId = 5; S.players = { 5: 'Moi', 9: 'Bob' };
S.ws = { readyState: 1, send: () => {} };

// ── État de départ commun aux handlers sociaux
S.games = {}; S.amInGame = false; S.gId = 3;
window._offlineMode = false;
let sub;

// ── InviteNotify : seulement si l'invité, c'est moi
S._inv = null;
sub = subOf([[1, 0, 12], [2, 0, 5], [3, 0, 9]]);
M.onInviteNotify(sub);
ok(S._inv && S._inv.gameId === 12, 'onInviteNotify : invitation pour moi affichée (S._inv posé)');
S._inv = null;
if (els['game-invite-banner']) delete els['game-invite-banner'];
sub = subOf([[1, 0, 12], [2, 0, 999], [3, 0, 9]]);
M.onInviteNotify(sub);
ok(S._inv === null, 'onInviteNotify : invitation pour un autre → ignorée');

// onRejectInvNotify : no-op assumé
M.onRejectInvNotify(subOf([[1, 0, 1]]));
ok(true, 'onRejectInvNotify : no-op sans erreur');

// ── Chat : message normal d'autrui → addChat + son lobby (ctype 0)
const chatLines = [];
els['chat'] = makeEl(); // cible d'addChat (chat.mjs → #chat)
// addChat réel écrit dans le DOM stub ; on observe via son innerHTML

lobbyDings = 0;
function chatSub(pid, ctype, text) {
  return subOf([[2, 0, pid], [3, 0, ctype], [4, 2, new TextEncoder().encode(text)]]);
}
S.myName = 'Narmod';
M.onChat(chatSub(9, 0, 'salut'));
ok(lobbyDings === 0, 'onChat : message lobby ordinaire → aucun son');
M.onChat(chatSub(9, 0, 'salut NARMOD, une partie ?'));
ok(lobbyDings === 1, 'onChat : pseudo cité (casse ignorée) → notifyLobbyChat');
M.onChat(chatSub(9, 0, '/me attend narmod'));
ok(lobbyDings === 2, 'onChat : pseudo cité dans un /me → son');
M.onChat(chatSub(9, 4, 'coucou'));
ok(lobbyDings === 3, 'onChat : message privé → son sans citation');
M.onChat(chatSub(5, 0, 'je suis Narmod'));
ok(lobbyDings === 3, 'onChat : mon propre message → aucun son');
window._isIgnored = () => true;
M.onChat(chatSub(9, 0, 'Narmod !')); M.onChat(chatSub(9, 4, 'Narmod !'));
ok(lobbyDings === 3, 'onChat : joueur ignoré → aucun son');
window._isIgnored = () => false;
ChatM.setLobbyChatSoundMuted(true);
M.onChat(chatSub(9, 0, 'Narmod !'));
ok(lobbyDings === 3, 'onChat : cloche coupée → aucun son');
ChatM.setLobbyChatSoundMuted(false);
const _me = S.myName; S.myName = '';
M.onChat(chatSub(9, 0, 'personne'));
ok(lobbyDings === 3, 'onChat : pseudo inconnu → aucun son');
S.myName = _me;

// Assis à une table : le panneau lobby n'est pas visible → pas de son.
els['s-game'] = makeEl(); els['s-game'].classList.add('active');
lobbyDings = 0;
M.onChat(chatSub(9, 0, 'Narmod, pendant la partie'));
ok(lobbyDings === 0, 'onChat : en partie, aucun son de chat lobby');
els['s-game'].classList.remove('active');
M.onChat(chatSub(9, 0, 'Narmod, de retour au lobby'));
ok(lobbyDings === 1, 'onChat : de retour au lobby, le son revient');
ok(els['chat'].children.length >= 1, 'onChat : ligne ajoutée au chat');

// Écho de mon propre message (ctype ≠ 3) → ignoré (déjà affiché en optimiste)
const before = els['chat'].children.length;
M.onChat(chatSub(5, 0, 'mon echo'));
ok(els['chat'].children.length === before, 'onChat : écho de mon message ignoré');

// Réaction /emoji d'autrui → interceptée, pas de ligne de chat
S._reactMuted = false; S.seats = [9]; S.seatData = { 9: {} };
const beforeR = els['chat'].children.length;
M.onChat(chatSub(9, 1, '/emoji 🎉'));
ok(els['chat'].children.length === beforeR, 'onChat : /emoji intercepté (aucune ligne de chat)');

// Ma propre réaction rediffusée → dédupliquée (pas d\'animation double, pas de ligne)
M.onChat(chatSub(5, 1, '[R]🔥'));
ok(els['chat'].children.length === beforeR, 'onChat : écho [R] de ma réaction ignoré');

// ── Salle d'attente (parité QML GameWaitPage) : le chat visible est celui du
// lobby ; une ligne du chat de table (ctype 1) reste dans le panneau de partie.
function gameChatSub(gid, pid, text) {
  return subOf([[1, 0, gid], [2, 0, pid], [3, 0, 1], [4, 2, new TextEncoder().encode(text)]]);
}
S.gId = 3; S._gameStarted = false; S.players[9] = 'Bob';
let lb = els['chat'].children.length, gb = gameChats.length;
M.onChat(gameChatSub(3, 9, 'welcome narmod, seated 1 of 2.'));
ok(els['chat'].children.length === lb && gameChats.length === gb + 1, 'onChat : salle d\'attente, ligne de table gardée pour la partie, pas dans le chat lobby (QML)');
lb = els['chat'].children.length;
M.onChat(gameChatSub(8, 9, 'autre table'));
ok(els['chat'].children.length === lb, 'onChat : ligne d\'une autre table : pas dans le chat visible');
S._gameStarted = true; lb = els['chat'].children.length;
M.onChat(gameChatSub(3, 9, 'en jeu'));
ok(els['chat'].children.length === lb, 'onChat : partie lancée, le chat de table reste dans le panneau de partie');
S._gameStarted = false;

// ── TimeoutWarning : sync du timer + popup modal, SANS keepalive automatique
// (le reset ne part que sur activité réelle — sinon un onglet oublié garderait
// sa session pour toujours, cf. commentaire de onTimeoutWarning).
S._timerSec = 0; S._timerTot = 10;
const sent = []; S.ws.send = (f) => sent.push(f);
els['timeout-warn-modal'] = makeEl();
els['tow-msg'] = makeEl(); els['tow-hint'] = makeEl(); els['tow-ok'] = makeEl();
sub = subOf([[1, 0, 1], [2, 0, 15]]);   // reason 1 = admin d'une partie ouverte
M.onTimeoutWarning(sub);
ok(S._timerSec === 15 && S._timerTot === 15, 'onTimeoutWarning : timer resynchronisé (15 s > total)');
ok(sent.length === 0, 'onTimeoutWarning : AUCUN keepalive automatique');
ok(els['timeout-warn-modal'].style.display === 'flex', 'onTimeoutWarning : popup ouvert');
ok(els['tow-msg'].textContent.includes('15'), 'onTimeoutWarning : compte à rebours affiché');
ok(S._afkWarned === true, 'onTimeoutWarning : prochain geste = reset immédiat');

// Le bouton OK ferme le popup ET envoie ResetTimeout (S._afkWarned court-circuite
// la fenêtre de 3 min). C'est le pendant de Lobby.resetNetworkTimeout() en QML.
S._wasAuthenticated = true;
window._timeoutWarnAck();
ok(els['timeout-warn-modal'].style.display === 'none', 'OK : popup fermé');
ok(sent.length === 1, 'OK : ResetTimeout envoyé');
ok(S._afkWarned === false, 'OK : avertissement consommé');
ok(window._pthAfkStats && window._pthAfkStats.sent === 1 && window._pthAfkStats.warnings === 1,
   'compteurs AFK : 1 avertissement, 1 ResetTimeout envoyé');
// Session non marquée authentifiée : l'entrée est comptée comme perdue (noAuth),
// rien ne part — c'est ce que /netdbg expose pour diagnostiquer un kick AFK.
S._wasAuthenticated = false;
M.onTimeoutWarning(subOf([[1, 0, 0], [2, 0, 60]]));
const _noAuth0 = window._pthAfkStats.noAuth;
window._timeoutWarnAck();
ok(sent.length === 1 && window._pthAfkStats.noAuth === _noAuth0 + 1,
   'non authentifié : rien n\'est envoyé, entrée comptée dans noAuth');
S._wasAuthenticated = true; S._afkWarned = false;

// Fermeture d'autorité à la mort du socket : pas de compte à rebours orphelin.
M.onTimeoutWarning(subOf([[1, 0, 0], [2, 0, 30]]));
ok(els['timeout-warn-modal'].style.display === 'flex', 'nouvel avertissement : popup réouvert');
window._timeoutWarnClose();
ok(els['timeout-warn-modal'].style.display === 'none', 'onclose : popup fermé');

// ── Expiration du décompte : le serveur doit couper. Sans coupure (WebSocket
// laissé ouvert alors que le TCP est mort), le filet de sécurité conclut la
// session à sa place : retour à l'écran de connexion + fenêtre « Connexion
// perdue ». Armé pour la raison 0 seulement, et hors partie.
const _realST = globalThis.setTimeout;
let _armed = [];
globalThis.setTimeout = (fn, ms) => { _armed.push({ fn, ms }); return 99; };
S.gId = 0; S.ws = { readyState: 1, send: () => {}, close() { this.closed = true; } };
S._intentionalDisconnect = false; S._connLostReason = 'x';
let _shown = null; window._connLostShow = (m) => { _shown = m; };
M.onTimeoutWarning(subOf([[1, 0, 2], [2, 0, 0]]));   // raison 2 (AFK en partie)
ok(!_armed.some(a => a.ms === 10000), 'expiration raison 2 : aucun filet (la session survit)');
_armed = [];
S.gId = 7;
M.onTimeoutWarning(subOf([[1, 0, 0], [2, 0, 0]]));   // raison 0 mais assis à une table
ok(!_armed.some(a => a.ms === 10000), 'expiration à une table : aucun filet (le serveur ne kicke que du jeu)');
_armed = [];
S.gId = 0;
M.onTimeoutWarning(subOf([[1, 0, 0], [2, 0, 0]]));   // raison 0, hors partie
const _grace = _armed.find(a => a.ms === 10000);
ok(!!_grace, 'expiration raison 0 hors partie : filet armé à 10 s');
ok(els['tow-ok'].disabled === true, 'expiration : OK grisé (parité QML)');
_grace.fn();
ok(S.ws.closed === true, 'filet : socket fermé');
ok(S._intentionalDisconnect === true, 'filet : pas de reconnexion automatique');
ok(els['timeout-warn-modal'].style.display === 'none', 'filet : décompte mort retiré');
ok(!!els['s-connect'].classList.contains('active'), 'filet : retour à l\'écran de connexion');
ok(typeof _shown === 'string' && _shown.length > 0, 'filet : fenêtre « Connexion perdue » avec motif');
globalThis.setTimeout = _realST;
S.ws = { readyState: 1, send: () => {} }; S.gId = 3; S._intentionalDisconnect = false;

// ── ChatReject : réaction rejetée en LAN → note locale discrète, pas de chat
S._lastMsgWasReaction = true; S._chatRejectShown = false; S._currentLoginMode = 'lan';
els['reaction-bar'] = makeEl();
sub = subOf([[1, 2, new TextEncoder().encode('no')]]);
M.onChatReject(sub);
ok(S._lastMsgWasReaction === false && els['reaction-bar'].children.length === 1,
   'onChatReject : réaction LAN → note locale dans la barre de réactions');

// Chat refusé en partie (serveur) → message système via window.addGameChat
S.amInGame = true; S._chatRejectShown = false; S._currentLoginMode = 'server';
gameChats.length = 0;
M.onChatReject(sub);
ok(gameChats.length === 1, 'onChatReject : refus en partie → addGameChat système');

// Ponts window
ok(window.onChat === M.onChat && window.onInviteNotify === M.onInviteNotify &&
   window.onChatReject === M.onChatReject, 'ponts window.* en place');

console.log(fail ? `\n${fail}/${n} ÉCHECS` : `\n${n}/${n} OK`);
process.exit(fail ? 1 : 0);
