// ═══════════════════════════════════════════════════════════════════
// Handlers réseau — social (invitations, chat,
// avertissement de timeout) — chantier ESM #9g-C2. Chaque fonction =
// le corps EXACT de l'ancienne case de handleMsg (signature (sub),
// `break` retiré ; RejectInvNotify était une case vide, conservée en
// no-op documenté). Adaptations : _inviteShow (petitions.mjs),
// handleIncomingReaction (reactions.mjs), addChat (chat.mjs), t
// (i18n.mjs), Proto, MSG, send importés ; addGameChat →
// window.addGameChat (2×, fonction top-level du script) ;
// notifyLobbyChat reste sous garde typeof (résolu via window,
// pont sounds.mjs). Interop /emoji (sp0ck) : interception [R] et
// « /emoji  » conservée à l'octet près.
// ═══════════════════════════════════════════════════════════════════
import { S } from '../game/state.mjs';
import { Proto } from './proto.mjs';
import { MSG } from './messages.mjs';
import { send, show } from './session.mjs';
import { t } from '../i18n.mjs';
import { _inviteShow } from './petitions.mjs';
import { handleIncomingReaction } from '../ui/reactions.mjs';
import { addChat, isLobbyChatSoundMuted, mentionsMe } from '../ui/chat.mjs';

const T = MSG.T;

function onInviteNotify(sub) {
  // InviteNotify: gameId=1, playerIdWho=2 (invitee), playerIdByWhom=3 (host)
  // /live : un spectateur ne peut pas rejoindre une partie, la bannière
  // n'a donc rien à proposer (sp0ck, 22/09). Cf. test-live-quiet.
  if (window.LIVE_MODE) return;
  if (Proto.u32(sub, 2) === S.myId) {
    _inviteShow({ gameId: Proto.u32(sub, 1), byWhom: Proto.u32(sub, 3) });
  }
}

function onRejectInvNotify(sub) {
  // Refus d'une invitation QUE NOUS avons envoyée — les invitations
  // sortantes ne sont pas encore une fonctionnalité web : rien à afficher.
}

// Sommes-nous assis à une table ? (écran de jeu affiché)
function _inGameScreen() {
  try {
    const el = document.getElementById('s-game');
    return !!(el && el.classList && el.classList.contains('active'));
  } catch (e) { return false; }
}

function onChat(sub) {
  const pid  = Proto.u32(sub, 2);
  const ctype= Proto.u32(sub, 3);
  const text = Proto.str(sub, 4);
  // chatTypeBot (2) : le bot n'a pas de playerid → nom fixe « (chat bot) »
  // (parité clientstate.cpp). Sinon nom du joueur, ou #pid si inconnu.
  const who  = ctype === 2 ? '(chat bot)' : (S.players[pid] || (pid ? `#${pid}` : null));
  // chatTypeBroadcast (3) : announcements the operator sends to every client.
  // They address players — maintenance, events, the web client itself — and a
  // spectator embedded on the site is not their audience.
  if (ctype === 3 && window.LIVE_MODE) return;
  const cls  = ctype === 3 ? 'bc' : pid === S.myId ? 'mine' : '';
  // Logging de tous les messages chat (debug réactions)
  // Intercepter les réactions (préfixe ASCII [R])
  var _reEmoji = null;
  if (text && text.startsWith('[R]') && text.length < 12) _reEmoji = text.slice(3);
  else if (text && text.startsWith('/emoji ') && text.length < 18) _reEmoji = text.slice(7).trim();
  if (_reEmoji) {
    if (pid !== S.myId) {
      handleIncomingReaction(pid, _reEmoji, 'chat');
      // Pas d'affichage dans le chat — animation seule
    }
  } else if (!(pid === S.myId && ctype !== 3)) {
    // Son de notification du chat LOBBY (lobbychatnotify.wav) — messages
    // d'autrui uniquement (chatTypeLobby = 0) et SEULEMENT hors partie :
    // assis à une table, le panneau lobby n'est pas visible, le son n'avait
    // donc aucun référent à l'écran (remonté narmod 22/07). Le chat de partie
    // et les broadcasts (ctype 1 / 3) ne passent pas par ici.
    // Lobby message: sound ONLY when it quotes my nickname; private message:
    // always (QML LobbyHandler, widget chattools.cpp). It used to ring on every
    // line, so players turned the bell off and missed the calls (ollika, 25/12).
    // An ignored player never rings.
    // Coupé en LIVE_MODE (retour sp0ck 14/09) : un visiteur de /live reste
    // quasi en permanence sur la vue lobby, contrairement au client ordinaire
    // où ce son est un ping occasionnel — il jouait donc à chaque message.
    const rings = ctype === 4 || (ctype === 0 && mentionsMe(text));
    if (rings && pid && pid !== S.myId && !_inGameScreen() && !window.LIVE_MODE
        && !(typeof window._isIgnored === 'function' && window._isIgnored(who))) {
      try { if (typeof notifyLobbyChat === 'function' && !isLobbyChatSoundMuted()) notifyLobbyChat(); } catch (_e) {}
    }
    // Mon propre message : déjà affiché en optimiste à l'envoi (classe 'mine').
    // Le serveur le rediffuse à tous, expéditeur compris → on ignore l'écho
    // pour ne pas afficher la ligne en double (broadcast ctype===3 conservé).
    // ── Routage par chatType (parité QML LobbyHandler ↔ GameHandler) ──
    //   0 lobby → panneau lobby seul · 1 partie → chat de partie seul ·
    //   2 bot → chat de partie si gameId présent (field 1), sinon lobby ·
    //   3 broadcast → les deux panneaux · 4 privé → conversation + lobby ·
    //   autres → lobby.
    const gid    = Proto.u32(sub, 1);
    // chatTypePrivate (4) : stocké dans la conversation persistante ET
    // affiché dans le chat du lobby en « Nom(pm): texte » — le client QML
    // fait les deux (LobbyHandler::onPrivateChatMessage pousse la ligne
    // dans le log en plus de la persister). Le nom du partenaire est celui
    // de l'expéditeur ; un pid inconnu (#123) ne peut pas servir de clé de
    // conversation, on ne persiste alors rien et la ligne reste seule.
    if (ctype === 4) {
      const _pmName = (who && String(who).charAt(0) !== '#') ? who : '';
      if (_pmName) {
        try { if (typeof window._pmOnIncoming === 'function') window._pmOnIncoming(_pmName, text); } catch (_e) {}
      }
      addChat(who, text, (cls ? cls + ' ' : '') + 'pm');
      return;
    }
    const toGame = ctype === 1 || ctype === 3 || (ctype === 2 && gid > 0);
    // Waiting room: as on the QML GameWaitPage, the visible chat is the lobby
    // chat (with private messages); a table-chat line is kept for the game
    // panel only (QML GameHandler::appendChat), and makes no sound there
    // (addGameChat) — web.301 showed it in the lobby panel, not QML's way.
    const toLobby = !toGame || ctype === 3;
    if (toGame && typeof window.addGameChat === 'function') window.addGameChat(who, text, cls);
    if (toLobby) addChat(who, text, cls);
  }
}

function onTimeoutWarning(sub) {
  // timeoutReason (field 1): 0 = no data received (idle connection),
  // 1 = admin of an open game that is about to expire, 2 = did not act in the
  // game and is about to be removed. Each one gets its own wording, as in the
  // QML popup -- the three situations have very different consequences.
  const reason = Proto.u32(sub, 1);
  const sec = Proto.u32(sub, 2);
  S._timerSec = sec; // Sync avec le serveur
  // Si le serveur donne plus de temps que prévu, ajuster le total
  if (sec > S._timerTot) S._timerTot = sec;
  addChat(null, t('timerHurry', { s: sec }), 'sys', { key: 'timerHurry', params: { s: sec } });
  // Parité QML 2.1.6 (GameHandler::eventFilter) : PAS de ResetTimeout
  // automatique ici. L'ancienne réponse aveugle neutralisait le kick AFK du
  // serveur — un onglet oublié gardait sa session (et son siège) pour
  // toujours, à rebours de la politique que les clients QML/widget/Android
  // subissent. Le reset part désormais UNIQUEMENT sur activité utilisateur
  // réelle (_afkActivity ci-dessous). Après une warning, le prochain geste
  // réarme immédiatement (le rate-limit est court-circuité) ; un joueur
  // réellement absent est kické comme partout ailleurs.
  S._afkWarned = true;
  _afkStats.warnings++; _afkStats.lastWarning = Date.now();
  try { console.log('[afk] timeout warning, reason ' + reason + ', ' + sec + ' s left; ResetTimeouts sent so far: ' + _afkStats.sent + ', inputs dropped (not authenticated): ' + _afkStats.noAuth); } catch (_e) {}
  // A chat line is easy to miss, especially in the lobby where nobody is
  // watching the log -- reported on the forum as "the client disconnects from
  // the lobby and just stays there". The QML client plays a sound and opens a
  // modal countdown on top of every page; we now do the same. The chat line
  // stays: it leaves a trace in the log once the popup is gone.
  try { window.notifyMyTurn && window.notifyMyTurn(); } catch (e) {}
  _towShow(reason, sec);
}

// ── Timeout warning popup (parity: timeoutWarningPopup, pokerth.qml) ─────
// Counts down once per second, then switches to the "expired" wording and
// disables OK -- at that point the server has already made its decision and a
// ResetTimeout would be pointless. Escape closes without resetting anything
// (QML: closePolicy CloseOnEscape), so dismissing the popup is not the same as
// answering it.
let _towTimer = 0;

function _towText(reason, sec, expired) {
  if (expired) return reason === 2 ? t('timeoutWarnExpiredGame') : t('timeoutWarnExpired');
  if (reason === 1) return t('timeoutWarnAdmin', { s: sec });
  if (reason === 2) return t('timeoutWarnAfk', { s: sec });
  return t('timeoutWarnIdle', { s: sec });
}

// ── Filet de sécurité : après l'expiration, la coupure DOIT arriver ───────
// À l'expiration le bouton OK est grisé (parité QML : le serveur a déjà
// tranché, un ResetTimeout ne servirait plus à rien) — ce n'est donc pas le
// clic qui ramène le client officiel à l'écran de connexion, c'est la coupure
// serveur qui suit : ErrorMessage 14 puis fermeture de session. Quand cette
// coupure ne nous parvient pas (WebSocket laissé ouvert par le proxy alors que
// le TCP côté serveur est mort), rien ne bougeait : lobby figé sous un
// décompte mort, et un OK inerte. Passé ce délai de grâce, on conclut la
// session nous-mêmes, exactement comme l'aurait fait la coupure.
// Armé UNIQUEMENT pour la raison 0 (connexion inactive) et hors partie : dans
// une partie le serveur retire seulement le joueur du jeu (SessionError →
// KickPlayer) et la session, elle, survit — y conclure serait un faux positif.
const TOW_GRACE_MS = 10000;
let _towGrace = 0;

function _towGraceCancel() { if (_towGrace) { clearTimeout(_towGrace); _towGrace = 0; } }

function _towArmGrace(reason) {
  _towGraceCancel();
  if (reason !== 0) return;
  if (S.gId) return;
  if (window._offlineMode) return;
  _towGrace = setTimeout(_towGiveUp, TOW_GRACE_MS);
}

function _towGiveUp() {
  _towGrace = 0;
  if (!S.ws) return;                 // la coupure est arrivée entre-temps
  _towClose();
  S._intentionalDisconnect = true;   // session finie : surtout pas de backoff
  S._connLostReason = '';            // l'annonce est faite ici, pas par onclose
  try { S.ws.close(); } catch (e) {}
  try { show('s-connect'); } catch (e) {}
  try { window._connLostShow && window._connLostShow(t('connErrIdle')); } catch (e) {}
}

function _towClose() {
  if (_towTimer) { clearInterval(_towTimer); _towTimer = 0; }
  const modal = document.getElementById('timeout-warn-modal');
  if (modal) modal.style.display = 'none';
}

function _towShow(reason, sec) {
  const modal = document.getElementById('timeout-warn-modal');
  const msgEl = document.getElementById('tow-msg');
  if (!modal || !msgEl) return;
  const hintEl = document.getElementById('tow-hint');
  const okEl = document.getElementById('tow-ok');
  let left = sec > 0 ? sec : 0;
  if (_towTimer) { clearInterval(_towTimer); _towTimer = 0; }
  const paint = function (expired) {
    msgEl.textContent = _towText(reason, left, expired);
    if (hintEl) hintEl.style.display = expired ? 'none' : '';
    if (okEl) okEl.disabled = !!expired;
  };
  paint(left <= 0);
  modal.style.display = 'flex';
  if (left > 0) {
    _towGraceCancel();
    _towTimer = setInterval(function () {
      left--;
      if (left <= 0) { clearInterval(_towTimer); _towTimer = 0; paint(true); _towArmGrace(reason); }
      else paint(false);
    }, 1000);
  } else {
    _towArmGrace(reason); // avertissement déjà expiré à l'arrivée
  }
}

// OK: the deliberate "I am still here" click. Routed through _afkActivity so
// there is a single place that emits ResetTimeout; S._afkWarned is set, which
// short-circuits the 3 min rate limit, so the packet really does leave now.
function _timeoutWarnAck() {
  _towGraceCancel();   // on répond avant l'échéance : plus rien à conclure
  _towClose();
  _afkActivity();
}

try {
  document.addEventListener('keydown', function (ev) {
    if (ev.key !== 'Escape') return;
    const m = document.getElementById('timeout-warn-modal');
    if (m && m.style.display === 'flex') _towClose();
  });
} catch (e) {}

window._timeoutWarnAck = _timeoutWarnAck;
// Real input that raises no DOM event (gamepad, TV remote: ui/ctl-nav.mjs).
window._afkActivity = function () { _afkActivity(); };
// Called from the socket's onclose: the warning belongs to a session that no
// longer exists, and leaving a dead countdown on screen would be worse than
// the silence it was meant to fix (QML does the same in onConnectionFailed).
window._timeoutWarnClose = function () { _towGraceCancel(); _towClose(); };
// Exposée pour le diagnostic et les tests : conclut la session sur-le-champ.
window._towGiveUp = _towGiveUp;

function onChatReject(sub) {
  const rejText = Proto.str(sub, 1);
  // rejectReasonPendingLimit (field 2 = 1, upstream bc4dfb8a): a private
  // message to a partner at a running table or offline was not held back,
  // too many of ours wait already. Fields 3/4 name the partner. The PM module
  // drops the line and returns the notice; it goes to the lobby chat once
  // (parity: onPrivateChatLimitReached -> postLocalChatNote).
  if (Proto.u32(sub, 2) === 1) {
    const tpid  = Proto.u32(sub, 3);
    const tname = Proto.str(sub, 4) || (tpid ? (S.players[tpid] || '') : '');
    let n = null;
    try { if (typeof window._pmOnLimit === 'function') n = window._pmOnLimit(tname, rejText); } catch (_e) {}
    if (n) addChat(null, n.text, 'sys', { force: true, key: n.key, params: n.params });
    S._lastMsgWasReaction = false;
    return;
  }
  // Message privé refusé : le serveur renvoie un ChatReject NU (aucun motif),
  // identique à celui d'un chat lobby refusé. Le module PM sait s'il attendait
  // une réponse pour ce texte exact ; si oui il retire la ligne écrite en
  // optimiste (le serveur n'accuse jamais réception d'un PM accepté, la ligne
  // ne peut donc pas rester dans l'historique comme si elle était partie) et
  // prévient lui-même. Rien à ajouter dans le chat dans ce cas.
  try {
    if (typeof window._pmOnReject === 'function' && window._pmOnReject(rejText)) {
      S._lastMsgWasReaction = false;
      return;
    }
  } catch (_e) {}
  if (S._lastMsgWasReaction) {
    // Réaction rejetée (mode LAN/invité) — afficher badge local uniquement
    S._lastMsgWasReaction = false;
    if (!S._chatRejectShown) {
      S._chatRejectShown = true;
      // Note discrète dans la barre de réactions
      var rb = document.getElementById('reaction-bar');
      if (rb) {
        var note = document.createElement('div');
        note.style.cssText = 'font-size:0.52rem;color:var(--orange);text-align:center;width:100%;margin-top:2px;font-style:italic';
        note.textContent = S._currentLoginMode === 'lan'
          ? t('reactLanLocalNote')
          : t('reactLocalOnlyNote');
        rb.appendChild(note);
        setTimeout(function(){ note.style.opacity='0'; note.style.transition='opacity 1s'; setTimeout(function(){ note.remove(); }, 1000); }, 5000);
      }
    }
  } else {
    S._lastMsgWasReaction = false;
    if (!S.amInGame) addChat(null, t('chatRefusedReason', { r: rejText }), 'sys', { key: 'chatRefusedReason', params: { r: rejText } });
    else if (!S._chatRejectShown) {
      S._chatRejectShown = true;
      if (S._currentLoginMode === 'lan') {
        window.addGameChat(null, t('chatLanDisabled'), 'sys', { key: 'chatLanDisabled' });
      } else {
        window.addGameChat(null, t('chatServerRefused'), 'sys', { key: 'chatServerRefused' });
      }
    }
  }
}

function onDialog(sub) {
  // DialogMessage (type 66) : notificationText=1 — message d'information
  // libre du serveur (MOTD, annonces d'admin). Le client officiel l'affiche
  // dans une boite de dialogue ; cote web on le route vers le chat courant
  // (partie ou lobby) en ligne systeme + toast.
  const text = Proto.str(sub, 1);
  if (!text) return;
  if (S.amInGame && typeof window.addGameChat === 'function') {
    window.addGameChat(null, text, 'sys');
  } else {
    addChat(null, text, 'sys');
  }
  try { if (typeof window.showToast === 'function') window.showToast(text, { icon: '\u2139' }); } catch (e) {}
  return;
}

// ── AFK : ResetTimeout sur activité réelle (parité QML 2.1.6) ──────────────
// Équivalent web de GameHandler::eventFilter + isUserActivityEvent : le QML
// compte MouseButtonPress / KeyPress / Shortcut / Wheel / TouchBegin+Update.
// Ici, des listeners document en capture couvrent nativement souris, clavier
// (F-touches et raccourcis inclus — pas de piège QShortcutMap dans un
// navigateur), molette et touch. Rate-limit identique au QML : 3 min
// (kAfkResetIntervalMs). Après un TimeoutWarning (S._afkWarned), le premier
// geste envoie le reset immédiatement, sans attendre la fenêtre.
// Conditions d'envoi : WS ouvert, session authentifiée, pas en Training
// (aucun serveur à rassurer — et surtout ne pas réveiller le moteur local).
const AFK_RESET_INTERVAL_MS = 3 * 60 * 1000; // = kAfkResetIntervalMs QML
let _afkLastReset = 0;
// Diagnostic counters (shown by /netdbg, chat.mjs): how many ResetTimeouts
// left, when, and how many real inputs were dropped and why. noAuth growing
// while playing means the session flag is wrong — the cause of the AFK kicks
// fixed in web.202.
const _afkStats = { sent: 0, lastSent: 0, noSocket: 0, noAuth: 0, warnings: 0, lastWarning: 0 };
window._pthAfkStats = _afkStats;
function _afkActivity() {
  try {
    if (window._offlineMode) return;
    if (!S.ws || S.ws.readyState !== WebSocket.OPEN) { _afkStats.noSocket++; return; }
    if (!S._wasAuthenticated) {
      _afkStats.noAuth++;
      if (S._afkWarned) { try { console.warn('[afk] ResetTimeout NOT sent: session not marked authenticated'); } catch (_e) {} }
      return;
    }
    const now = Date.now();
    if (!S._afkWarned && now - _afkLastReset < AFK_RESET_INTERVAL_MS) return;
    _afkLastReset = now;
    const _wasWarned = S._afkWarned;
    S._afkWarned = false;
    if (send(Proto.encode([[1,0,68],[69,2,new Uint8Array(0)]]))) { // ResetTimeoutMessage
      _afkStats.sent++; _afkStats.lastSent = now;
      if (_wasWarned) { try { console.log('[afk] ResetTimeout sent after the timeout warning'); } catch (_e) {} }
    }
  } catch (e) {}
}
try {
  ['pointerdown', 'keydown', 'wheel', 'touchstart'].forEach(function (ev) {
    document.addEventListener(ev, _afkActivity, { capture: true, passive: true });
  });
} catch (e) {}

export { onInviteNotify,
         onRejectInvNotify, onChat, onTimeoutWarning, onChatReject, onDialog };

for (const [k, v] of Object.entries({
  onInviteNotify, onRejectInvNotify, onChat,
  onTimeoutWarning, onChatReject, onDialog })) window[k] = v;
