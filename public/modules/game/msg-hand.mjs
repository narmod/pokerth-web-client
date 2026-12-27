// ═══════════════════════════════════════════════════════════════════
// Handlers réseau — déroulé de main, partie 1/2 (GameStartInitial,
// HandStart) — chantier ESM #9g-C5a. Corps EXACTS des anciennes cases
// de handleMsg ; `break` de case → `return;` (règle C3).
// HandStart couvre : reset de main, déchiffrement des cartes
// (PTHCrypto, comptes auth pokerth.net), snapshot des stacks, dealer/
// blinds (+ toast et minuteur de montée), sons, distribution animée,
// pré-actions/odds. Adaptations comptées : 12 imports de modules ;
// window.* pour les fonctions pontées (renderSeats, getPlayerName,
// logAction, _wpHide, renderGameWaiting,
// _showBlindsToast, notifyCard, animateDealerMove, fadeOutAllActions,
// animateDealMyCards, resetBlindRaises), les vars top-level du script
// _sdLosers/_sdWinners/_ownReveal/_lastCallSeen/_callConfirmArmed
// (affectations nues = ReferenceError en module strict — leçon C5a :
// acorn-walk ne visite pas les Identifier en position de pattern,
// audit par tokens désormais obligatoire) et `_prevDealerPid` (var de
// module anim.mjs exposée par accesseur window get/set) ; $( réécrit.
// ═══════════════════════════════════════════════════════════════════
import { placeHandStart, placeHandEnd, placeWinner } from './rank-place.mjs';
import { S } from './state.mjs';
import { logSeatOf } from './log-seats.mjs';
import { Proto } from '../net/proto.mjs';
import { MSG } from '../net/messages.mjs';
import { PTHCrypto } from '../net/crypto.mjs';
import { send, setStatus, show } from '../net/session.mjs';
import { t } from '../i18n.mjs';
import { _groupThousands } from '../ui/fmt.mjs';
import { cardName } from '../ui/deck.mjs';
import { _fmtBlindsCountdown, _startBlindsCountdown, _stopBlindsCountdown } from '../ui/game-info.mjs';
import { _setCanShow, renderMyCards, renderComm, animateCardDeal } from '../ui/table-cards.mjs';
import { determineShowList, buildShowCtx, firstAfterDealer, trackLastActionPid } from './showlist.mjs';
import { clearTurnNotif } from '../ui/action-bar.mjs';
import { renderPreFlopStrength, renderOddsMonitor, _hsHide } from '../ui/odds-panel.mjs';
import { autoScaleTable } from '../game/seats.mjs';
import { renderStats, initStats } from '../game/stats.mjs';
import { _updateLobbyWaitStatus, _renderLobbyWaitActions } from '../ui/lobby.mjs';

import { esc } from '../ui/misc.mjs';
import { fmtChips, fmtChipsVoice } from '../ui/fmt.mjs';
import { evaluateBestHand, _qmlWinningHandText } from '../game/cards.mjs';
import { animateChipToPot } from '../ui/table-cards.mjs';
import { renderHandStrength } from '../ui/odds-panel.mjs';
import { startTurnTimer, stopTurnTimer } from '../game/turn-timer.mjs';
import { renderMyTurnActions, _runPreAction, _playAutoMode, notifyMyTurnVisuals } from '../ui/action-bar.mjs';
import { hapticBuzz, voiceActionPhrase } from '../ui/media.mjs';
import { announce } from '../ui/announcer.mjs';
import { recordHand } from '../game/stats.mjs';
import { addChat } from '../ui/chat.mjs';
import { _hlEliminatedPids, _snapshotHandResults, showWinnerOverlay, showWinHandBadge,
         dismissWinner, showEndGameOverlay } from '../game/showdown.mjs';

const T = MSG.T;

// Round label (« Pre-flop », « Flop »…). A browser translator can rename
// #g-round (Xiaomi: MI_TRANS_ID-<n>, web.121): a missing label must not stop
// the hand from being handled, so the write is skipped when it is gone.
function _setRound(txt) {
  const el = document.getElementById('g-round');
  if (el) el.textContent = txt;
}

// New betting round: the action codes go, folded and all-in stay (Classic table).
function _clearActs() {
  for (const p of S.seats) { const d = S.seatData[p]; if (d && d.act !== 1 && d.act !== 6) d.act = 0; }
}

function onGameStartInitial(sub) {
    S._gameStarted = true;
    try { _updateLobbyWaitStatus(); } catch(e) {}
    // La partie démarre → on quitte la wait-page du lobby et on bascule
    // sur le gametable (le feutre a été préparé au JoinGameAck).
    try { show('s-game'); } catch(e) {}
    try { _renderLobbyWaitActions(); } catch(e) {}  // restaure « + Créer une partie » côté lobby
    // Reset de l'escalade des sons de montee de blinds (nouvelle partie).
    if (typeof window.resetBlindRaises === 'function') window.resetBlindRaises();
    // Clear the waiting panel ("EN ATTENTE…") immediately when the
    // game starts. It used to linger until our first MyActionRequest
    // because that's the next thing that writes to #g-actions —
    // meaning if another player goes first, the user sees the
    // start-now banner and the live table at the same time.
    var _ga = document.getElementById('g-actions');
    if (_ga) _ga.innerHTML = '';
    // La partie démarre → on masque la wait-page et on révèle le feutre.
    try { window._wpHide(); } catch(e) {}
    // Same goes for the "▶ Start" / "▶ Bots" admin buttons in the
    // header: once the game has started they no longer make sense.
    // Hide all four (desktop + mobile-overflow variants) defensively.
    ['admin-start-btn','admin-start-mob','admin-startnobots-btn','admin-startnobots-mob'].forEach(function(id){
      var el = document.getElementById(id);
      if (el) el.style.display = 'none';
    });
    // GameStartInitialMessage: gameId=1, startDealerPlayerId=2, playerSeats=3 (packed uint32)
    S.gId       = Proto.u32(sub, 1);
    S.dealerPid = Proto.u32(sub, 2);

    // Décoder la liste de sièges envoyée par le serveur
    const newSeats = [];
    if (sub[3] && sub[3].length > 0) {
      if (sub[3][0] instanceof Uint8Array) {
        let pos = 0, buf = sub[3][0];
        while (pos < buf.length) {
          const r = Proto.decodeVarint(buf, pos);
          newSeats.push(r.value); pos = r.pos;
        }
      } else {
        newSeats.push(...sub[3].map(v => +v));
      }
    }

    // FIX : le serveur renvoie GameStartInitial avant chaque main avec un ordre
    // potentiellement différent (rotation du dealer). On fige l'ordre dès
    // la PREMIÈRE réception et on ne le change plus — évite que les joueurs
    // "tournent" visuellement autour de la table à chaque nouvelle main.
    //
    // PREVIOUS BUG: the freeze used `seats.length === 0` as the gate, which
    // is fragile — any path that empties seats[] without setting _seatsFrozen
    // back to false re-opens the freeze and the server's new (rotated) order
    // gets written. Browser logs proved this was happening: hand#1 seats
    // [724,722,723,712,721] but hand#2 [712,721,722,723,724], hand#3
    // [721,712,722,723,724], etc. The dealer rotation visibly cycled the
    // array on every GameStartInitial.
    //
    // The new gate is a dedicated one-way flag `_seatsFrozen`, set to true
    // here and only reset by RemovedFromGame / leaveGame / closeTable.
    const isFirstDeal = !S._seatsFrozen;
    if (isFirstDeal) {
      S.seats  = newSeats.slice(); // copy, defensive
      S._seatsFrozen = true;
      S.handNum = 0;
      // New game → empty game chat AND game log (parity QML
      // GameHandler::setGame, which clears m_chatLog and m_gameLogModel when
      // the game starts). Without it the lines of the previous games stayed
      // above the new one (forum report 20/10/2026). Only the first deal: the
      // rejoin path (GameStartRejoin) never comes here, so a reconnect keeps
      // both.
      try { if (typeof window.clearChatPanel === 'function') window.clearChatPanel('game'); } catch (_e) {}
      try { if (typeof window.clearGameLog === 'function') window.clearGameLog(); } catch (_e) {}
      // Nouvelle table → repartir de zéro pour les stats de session
      // (sinon le stack de départ et l'historique de la table précédente
      // persistent et faussent le « gain net »).
      S._stats.handsPlayed = 0; S._stats.handsWon = 0; S._stats.startMoney = 0;
      S._stats.peakMoney = 0; S._stats.totalGain = 0; S._stats.bigWin = 0;
      S._stats.bigLoss = 0; S._stats.history = [];
      S._statsInited = false;
      S._gameCounted = false;
      S._myPlace = null;
      S._gameEndedGid = 0;   // new game: the « one player left » fallback is armed again
      S._myStackAtHandStart = null; S._seatStackAtHandStart = {};
      if (S._statsOpen) renderStats();
      const scEl = document.getElementById('g-myseat-cards');
      if (scEl) scEl.innerHTML = '<div class="pk sm back"></div><div class="pk sm back"></div>';
    }
    // Late joins : ajouter les nouveaux joueurs à la fin
    for (const pid of newSeats) {
      if (!S.seats.includes(pid)) S.seats.push(pid);
    }

    // Mettre à jour seatData pour tous les joueurs
    // active = vrai UNIQUEMENT si le joueur est dans newSeats (cette main)
    for (const pid of S.seats) {
      const inGame = newSeats.includes(pid);
      if (!S.seatData[pid]) S.seatData[pid] = {};
      if (isFirstDeal) {
        // Use the table's configured startMoney as the initial stack
        // for every seat. The server only sends per-player money in
        // PlayersActionDone, which means a seat that has NOT acted yet
        // (everyone except SB/BB on hand #1) keeps its 0 default —
        // which then makes the Call button mis-route to All-In once
        // toCall >= 0. Seeding with the real startMoney fixes that
        // misfire until PlayersActionDone corrects each seat's value.
        Object.assign(S.seatData[pid], {money: S.gameStartMoney || 3000, bet:0, action:'', active:inGame, folded:false});
      } else {
        // Conserver le stack, réinitialiser uniquement l'état de la main
        Object.assign(S.seatData[pid], {bet:0, action:'', active:inGame, folded:false});
      }
    }

    // Mémoriser le stack de chaque joueur AU DÉBUT de la main (avant blinds),
    // pour calculer le gain/perte NET exact (mien + bonus popup gagnant).
    S._seatStackAtHandStart = {};
    for (const _sp of S.seats) {
      if (S.seatData[_sp] && S.seatData[_sp].money != null) S._seatStackAtHandStart[_sp] = S.seatData[_sp].money;
    }
    S._myStackAtHandStart = (S._seatStackAtHandStart[S.myId] != null) ? S._seatStackAtHandStart[S.myId] : null;

    S.commCards = [null, null, null, null, null];
    S.amInGame  = true;
    _setRound(t('gameStart'));

    // Demander les infos des joueurs inconnus
    for (const pid of S.seats) {
      if (!S.players[pid]) {
        const req = Proto.encode([[1,0,pid]]);
        send(Proto.encode([[1,0,T.PlayerInfoRequest],[19,2,req]]));
      }
    }

    if (isFirstDeal) {
      setTimeout(function(){ window.renderSeats(); }, 120);
      window.renderGameWaiting(t('gameStartedWaitHand'));
    } else {
      // Animer le déplacement du dealer + fade des actions.
      // FIX 9g-C5a-bis : capturer from/to AU MOMENT DE LA PLANIFICATION —
      // l'ancienne closure relisait _prevDealerPid au déclenchement (200 ms
      // plus tard), après son écrasement ci-dessous → anim(nouveau, nouveau),
      // no-op silencieux depuis l'introduction de l'animation.
      if (window._prevDealerPid >= 0 && window._prevDealerPid !== S.dealerPid) {
        var _dlFrom = window._prevDealerPid, _dlTo = S.dealerPid;
        setTimeout(function(){ window.animateDealerMove(_dlFrom, _dlTo); }, 200);
      }
      window.fadeOutAllActions();
      window.renderSeats();
    }
    window._prevDealerPid = S.dealerPid;
    try {
      if (window._handlog && isFirstDeal) {
        // Local player = Seat 1, as the official clients (log-seats.mjs).
        var _hlSeatMap = S.seats.map(function(pid){
          return { pid: pid, seat: logSeatOf(S.seats, S.myId, pid), name: window.getPlayerName(pid) };
        });
        window._handlog.onGameStart({
          gameID: S.gId, startMoney: S.gameStartMoney || 0,
          startSb: S.smallBlind || 0, dealerSeat: logSeatOf(S.seats, S.myId, S.dealerPid),
          seatMap: _hlSeatMap
        });
      }
    } catch (_e) {}
    if (isFirstDeal) _tdwGame();
    return;
}

function _tdwGame() {
  // Tournament witness (modules/arena-witness.mjs): is this a director's table?
  try {
    if (!window._tdWitness || !S.gId) return;
    var g = S.games && S.games[S.gId];
    window._tdWitness.onGameStart({ gameId: S.gId, name: g && g.name, say: function (k) { addChat(null, t(k), 'sys', { key: k }); } });
  } catch (_e) {}
}

function onGameStartRejoin(sub) {
    // GameStartRejoinMessage (type 39) : gameId=1, startDealerPlayerId=2,
    // handNum=3, rejoinPlayerData=4 (repeated {playerId=1, playerMoney=2}).
    // Envoye A LA PLACE de GameStartInitial quand notre RejoinExistingGame
    // aboutit en cours de partie : il porte l'ordre des sieges ET les stacks
    // reels (le serveur ne rejoue pas les PlayersActionDone passes). Sans ce
    // handler, la reprise restait bloquee sur la wait-page (bug historique :
    // on emettait Rejoin sans jamais ecouter la reponse).
    S._gameStarted = true;
    // The rejoin is done: the seat now carries this session's GUID.
    try { window._resumeCommitGuid && window._resumeCommitGuid(); } catch (e) {}
    try { _updateLobbyWaitStatus(); } catch(e) {}
    try { show('s-game'); } catch(e) {}
    try { _renderLobbyWaitActions(); } catch(e) {}
    if (typeof window.resetBlindRaises === 'function') window.resetBlindRaises();
    var _ga = document.getElementById('g-actions');
    if (_ga) _ga.innerHTML = '';
    try { window._wpHide(); } catch(e) {}
    ['admin-start-btn','admin-start-mob','admin-startnobots-btn','admin-startnobots-mob'].forEach(function(id){
      var el = document.getElementById(id);
      if (el) el.style.display = 'none';
    });
    S.gId       = Proto.u32(sub, 1);
    S.dealerPid = Proto.u32(sub, 2);
    // handNum serveur = main courante ; la reprise prend effet a la main
    // suivante (comme le client officiel) : le prochain onHandStart fera ++.
    S.handNum   = Proto.u32(sub, 3);
    _tdwGame();

    // Sieges + stacks reels depuis rejoinPlayerData (ordre serveur).
    const newSeats = [];
    const stacks = {};
    if (sub[4]) {
      for (const raw of sub[4]) {
        if (!(raw instanceof Uint8Array)) continue;
        const d = Proto.decode(raw);
        const pid = Proto.u32(d, 1);
        if (!newSeats.includes(pid)) newSeats.push(pid);
        stacks[pid] = Proto.u32(d, 2);
      }
    }
    // Meme politique de gel qu'onGameStartInitial : figer l'ordre recu.
    if (newSeats.length) {
      S.seats = newSeats.slice();
      S._seatsFrozen = true;
    }
    for (const pid of S.seats) {
      if (!S.seatData[pid]) S.seatData[pid] = {};
      Object.assign(S.seatData[pid], {
        money: stacks[pid] != null ? stacks[pid] : (S.gameStartMoney || 3000),
        bet: 0, action: '', active: true, folded: false, gone: false
      });
    }
    S._seatStackAtHandStart = {};
    for (const _sp of S.seats) {
      if (S.seatData[_sp] && S.seatData[_sp].money != null) S._seatStackAtHandStart[_sp] = S.seatData[_sp].money;
    }
    S._myStackAtHandStart = (S._seatStackAtHandStart[S.myId] != null) ? S._seatStackAtHandStart[S.myId] : null;

    S.commCards = [null, null, null, null, null];
    S.amInGame  = true;
    var _gr = document.getElementById('g-round');
    if (_gr) _gr.textContent = t('gameStart');

    // Demander les infos des joueurs inconnus
    for (const pid of S.seats) {
      if (!S.players[pid]) {
        const req = Proto.encode([[1,0,pid]]);
        send(Proto.encode([[1,0,T.PlayerInfoRequest],[19,2,req]]));
      }
    }
    window._prevDealerPid = S.dealerPid;
    setTimeout(function(){ window.renderSeats(); }, 120);
    window.renderGameWaiting(t('gameStartedWaitHand'));
    return;
}

function onHandStart(sub) {
    // HandStartMessage: gameId=1, plainCards=2 {card1:1, card2:2}, smallBlind=4, seatStates=5, dealerPlayerId=6
    S.handNum++;
    // Resume marker kept fresh while seated (see touchResume, msg-game-join.mjs).
    try { window._resumeTouch && window._resumeTouch(); } catch (e) {}
    // Mode de jeu PERSISTANT entre les mains (comme le client officiel) :
    // pas de reset par main. Le joueur le change via le dropdown ou un
    // clic manuel sur une action.
    S._preActionOpen = false; // referme tout panneau "aperçu" à chaque main
    S._actionSent = false;    // aucune action en vol au début d'une main
    S._prepBet = 0;
    S._preAction = '';        // désarme toute pré-action à chaque nouvelle main
    S._actedStreet = -1;      // je n'ai pas encore parlé dans cette main
    S._handSbPid = 0; S._handBbPid = 0; // blinds of this hand: set by PlayersActionDone
    S._roundEnded = false;    // nouvelle main → verrous de manche levés
    S._boardDealing = false;
    S._inShowdown = false;
    // Zoom-follow : reset du suivi + restauration d'un zoom suspendu au showdown
    try { if (window._zoomHandStart) window._zoomHandStart(); } catch (_e) {}
    // Badge « main gagnante » : masqué dès la nouvelle main
    try { if (window._hideWinHandBadge) window._hideWinHandBadge(); } catch (_e) {}
    try { window._sdLosers = new Set(); } catch (e) {} // reset estompage perdants (nouvelle main)
    try { window._sdWinners = new Set(); } catch (e) {} // reset surbrillance gagnants (nouvelle main)
    window._ownReveal = false; // cartes propres re-masquées à chaque main (si option active)
    window._lastCallSeen = -1; window._callConfirmArmed = false; // reset anti-Call (nouvelle main)
    try { if (window._callBlockerReset) window._callBlockerReset(); } catch (_e) {} // call blocker: new hand

    // ── SPECTATOR BOOTSTRAP ──
    // When the user joined as spectator of a hand-in-progress, the
    // server never sends GameStartInitial — only the live messages
    // (HandStart, DealFlop, PlayersTurn, etc.). Both _gameStarted
    // and seats[] therefore stay at their initial empty/false state,
    // and the table shows the waiting panel forever with no seats
    // around the felt.
    //
    // Use the FIRST HandStart we receive as a synthetic 'game has
    // started' event to repair both:
    //   * _gameStarted = true → the waiting panel gets hidden
    //   * _seatsFrozen = true → the freeze latch is armed so no later
    //                            GameStartInitial (unlikely but possible)
    //                            can shuffle the order under us
    //   * seats[] is populated from every pid we know about via the
    //     GamePlayerJoined messages that arrived since join time.
    //     The .gone filter excludes pids that have already left.
    //
    // For a normal player join this branch is a no-op: GameStartInitial
    // already flipped _gameStarted and populated seats[] before the
    // first HandStart fires, so the condition is false.
    if (!S._gameStarted) {
      S._gameStarted = true;
      S._seatsFrozen = true;
      try { window._wpHide(); } catch(e) {}
      try { show('s-game'); } catch(e) {}
    }
    if (S.seats.length === 0) {
      S.seats = Object.keys(S.seatData)
        .map(Number)
        .filter(function(pid) { return !S.seatData[pid].gone; });
    }
    // Re-snapshot de chaque stack AU DÉBUT de cette main (avant blinds).
    // GameStartInitial le fait déjà sur le vrai serveur (il précède CHAQUE
    // main) ; mais le moteur offline n'envoie GameStartInitial qu'une fois
    // par partie, puis un simple HandStart à chaque main. Sans ce re-snapshot,
    // _myStackAtHandStart restait figé au buy-in initial → « solde net » de
    // session gonflé et « pire perte » jamais enregistrée. En ligne : idempotent
    // (seatData porte déjà la même valeur que celle figée par GameStartInitial).
    S._seatStackAtHandStart = {};
    for (const _sp2 of S.seats) {
      if (S.seatData[_sp2] && S.seatData[_sp2].money != null) S._seatStackAtHandStart[_sp2] = S.seatData[_sp2].money;
    }
    S._myStackAtHandStart = (S._seatStackAtHandStart[S.myId] != null) ? S._seatStackAtHandStart[S.myId] : null;
    placeHandStart(sub[5]);
    try {
      if (window._handlog) {
        // Sièges (base 1) via l'ordre figé seats[], tournés pour que le joueur
        // local soit Seat 1 (parité clients officiels, log-seats.mjs).
        // Dealer/SB/BB dérivés de la rotation des sièges ACTIFS.
        var _hlSeatOf = function(pid){ return logSeatOf(S.seats, S.myId, pid); };
        var _hlActive = function(pid){ var d = S.seatData[pid]; return d && !d.gone && d.active !== false && !(d.money != null && d.money <= 0); };
        // Le donneur de CETTE main arrive dans le champ 6 du message ;
        // S.dealerPid n'est réaffecté que plus bas dans ce handler, donc le
        // lire ici décalait dealer/SB/BB d'une main entière dans le .pdb.
        var _hlDealerPid = Proto.u32(sub, 6) || S.dealerPid;
        var _hlDealerIdx = S.seats.indexOf(_hlDealerPid);
        var _hlNextActive = function(fromIdx, step){
          var stepped = 0;
          for (var k = 1; k <= S.seats.length; k++) {
            var idx = (fromIdx + k) % S.seats.length;
            if (_hlActive(S.seats[idx])) { stepped++; if (stepped === step) return S.seats[idx]; }
          }
          return -1;
        };
        var _hlSbPid, _hlBbPid;
        var _hlActiveCount = S.seats.filter(_hlActive).length;
        if (_hlActiveCount === 2) { _hlSbPid = _hlDealerPid; _hlBbPid = _hlNextActive(_hlDealerIdx, 1); }
        else { _hlSbPid = _hlNextActive(_hlDealerIdx, 1); _hlBbPid = _hlNextActive(_hlDealerIdx, 2); }
        var _hlStacks = {};
        for (var _sp3 = 0; _sp3 < S.seats.length; _sp3++) {
          var _pid3 = S.seats[_sp3];
          if (_hlActive(_pid3) && S._seatStackAtHandStart[_pid3] != null) _hlStacks[_hlSeatOf(_pid3)] = S._seatStackAtHandStart[_pid3];
        }
        window._handlog.onHandStart({
          handID: S.handNum,
          dealerSeat: _hlSeatOf(_hlDealerPid),
          sbSeat: _hlSeatOf(_hlSbPid), sbAmount: S.smallBlind || 0,
          bbSeat: _hlSeatOf(_hlBbPid), bbAmount: (S.smallBlind || 0) * 2,
          stacks: _hlStacks
        });
      }
    } catch (_e) {}
    // Tournament witness: the stacks of the players still in, by name.
    try {
      if (window._tdWitness) {
        var _twS = {};
        for (var _twi = 0; _twi < S.seats.length; _twi++) {
          var _twp = S.seats[_twi], _twv = S._seatStackAtHandStart[_twp];
          if (_twv != null && _twv > 0) _twS[window.getPlayerName(_twp)] = _twv;
        }
        window._tdWitness.onHandStart({ hand: S.handNum, stacks: _twS });
      }
    } catch (_e) {}
    // N° de main seul : le Game ID vit dans le popup d'info de table
    // (titre « … · #id ») — retiré de la strip (feedback : trop chargée).
    // GameStatusBar : « Partie : <gId> · Main : <n> » (droite du bandeau)
    var _ghn = document.getElementById('g-handn');  if (_ghn) _ghn.textContent = S.handNum;
    var _ggi = document.getElementById('g-gameid'); if (_ggi) _ggi.textContent = S.gId || '\u2013';
    var _gbs = document.getElementById('g-blinds-slot'); if (_gbs) _gbs.innerHTML = '';
    _setRound(t('preflop'));
    S.gameState = 0; // preflop
    S.commCards = [null, null, null, null, null];
    S.pot = 0; S.collectedPot = 0; S.highestBet = 0; S.minRaise = 0;

    // My cards (plainCards sub-message at field 2)
    // FIX : pour un SPECTATEUR le serveur peut envoyer plainCards vide ou sans les champs 1/2.
    // u32orNull distingue "champ absent" (null → carte cachée) de "valeur 0" (carte 2♣ valide).
    const pc = sub[2] ? Proto.decode(sub[2][0]) : {};
    S.myCards = [Proto.u32orNull(pc, 1), Proto.u32orNull(pc, 2)];
    // Comptes pokerth.net authentifiés : pas de plainCards (champ 2),
    // les cartes arrivent dans encryptedCards (champ 3), chiffrées AES-128
    // avec une clé dérivée du mot de passe. On les déchiffre ici. Le
    // déchiffrement est synchrone (clé/IV déjà dérivés à l'Init).
    // ── DIAG temporaire (bug « cartes invisibles en mode auth ») ──
    // Trace chaque étape de la voie encryptedCards ; retirer une fois le
    // bug identifié. Visible : console + setStatus (2 premières mains).
    var _cd = { hand: S.handNum, plain: !!sub[2], enc: sub[3] ? (sub[3][0] && sub[3][0].length) : -1,
                encU8: !!(sub[3] && sub[3][0] instanceof Uint8Array),
                key: !!(S._cardKey && S._cardIV), dec: null, cleared: false };
    if ((S.myCards[0] == null || S.myCards[1] == null) && sub[3] && S._cardKey && S._cardIV) {
      const cipher = (sub[3][0] instanceof Uint8Array) ? sub[3][0] : null;
      const dec = cipher ? PTHCrypto.decryptCards(cipher, S._cardKey, S._cardIV) : null;
      _cd.dec = !!dec;
      if (dec) S.myCards = [dec[0], dec[1]];
    }
    // If I'm bust (lost my whole stack last hand), the server may
    // still echo cards for the deal but I'm not actually in the
    // hand. Force-clear so the player bar shows card backs and
    // matches the eliminated state shown on my seat.
    if (S.seatData[S.myId] && S.seatData[S.myId].money <= 0 && !S.seatData[S.myId].gone) {
      if (S.myCards[0] != null || S.myCards[1] != null) _cd.cleared = true;
      S.myCards = [null, null];
    }
    // Log .pdb : mes cartes fermées, connues dès HandStart. Le client officiel
    // les écrit à chaque main, abattage ou non.
    try {
      if (window._handlog && S.myCards[0] != null && S.myCards[1] != null)
        window._handlog.onOwnCards({ pid: S.myId, card1: S.myCards[0], card2: S.myCards[1] });
    } catch (_e) {}
    try {
      _cd.money = S.seatData[S.myId] ? S.seatData[S.myId].money : undefined;
      window._pthCardDiag = _cd;
      var _cdh = window._pthCardDiagHist || (window._pthCardDiagHist = []);
      _cdh.push(_cd); if (_cdh.length > 20) _cdh.shift();
      // Anomalie = cartes toujours nulles alors qu'on est assis avec des
      // données serveur (plain ou enc). Statut visible sur mobile.
      // Pas une anomalie quand on vient d'être éliminé : les cartes sont
      // volontairement vidées (force-clear ci-dessus) — le toast partait
      // à chaque knockout (forum : « error message pops up every time I
      // get knocked out », clr=true $=0).
      if (S.myCards[0] == null && S.myCards[1] == null && (_cd.plain || _cd.enc >= 0)
          && !_cd.cleared && !(_cd.money != null && _cd.money <= 0)) {
        window._pthCardDiagN = (window._pthCardDiagN || 0) + 1;
        if (window._pthCardDiagN <= 2) {
          setStatus('cards diag: plain=' + _cd.plain + ' enc=' + _cd.enc +
                    ' u8=' + _cd.encU8 + ' key=' + _cd.key + ' dec=' + _cd.dec +
                    ' clr=' + _cd.cleared + ' $=' + _cd.money, 'err');
        }
      }
    } catch (_de) {}
    const hsFields = Object.keys(sub).sort((a,b)=>+a-+b).map(f=>f+':'+Proto.u32(sub,+f)).join(' ');

    const sb = Proto.u32(sub, 4);
    var _prevSB = S.smallBlind;
    S.smallBlind = sb;
    // ── Compteur + explication "blinds" ──
    // On (re)construit à chaque main : la pastille compacte du bandeau
    // (cliquable) et le texte d'explication détaillé stocké pour le tap.
    try {
      var grp = (typeof _groupThousands === 'function') ? _groupThousands : function(n){ return String(n); };
      // Prochaine valeur de small blind — sémantique officielle
      // (Game::raiseBlinds) : avec une liste manuelle, la prochaine SB est
      // la première valeur de la liste > SB courante ; liste épuisée →
      // endRaiseMode (1=doubler, 2=+valeur, 3=garder). Sans liste (mode
      // auto), les blinds doublent toujours — endRaiseMode ne s'applique
      // qu'après une liste manuelle côté serveur.
      var _nextSB = null;
      var _mbNext = null;
      if (S._manualBlinds && S._manualBlinds.length) {
        for (var _bi = 0; _bi < S._manualBlinds.length; _bi++) {
          if (S._manualBlinds[_bi] > sb) { _mbNext = S._manualBlinds[_bi]; break; }
        }
      }
      if (_mbNext != null) _nextSB = _mbNext;                                        // liste manuelle
      else if (S._manualBlinds && S._manualBlinds.length) {                              // liste épuisée → Ensuite
        if (S._endRaiseMode === 2 && S._endRaiseValue > 0) _nextSB = sb + S._endRaiseValue;
        else if (S._endRaiseMode === 3) _nextSB = null;
        else _nextSB = sb * 2;
      }
      else _nextSB = sb * 2;                                                         // auto : doubler

      // Blinds actuelles (small/big) : affichées DANS la pastille du
      // bandeau (demande narmod 2026-07-15) en plus du compteur de montée.
      var _curStr  = grp(sb) + '/' + grp(sb * 2);

      // Le "quand" + la pastille compacte selon le mode d'intervalle.
      // Pastille = blinds actuelles + éventuel compteur de montée ;
      // blinds fixes (aucune montée) → blinds seules, sans flèche.
      var _whenTxt = '', _chip = _curStr;
      if (S._raiseMode === 1 && S._raiseEvery > 0) {
        var _left = S._raiseEvery - ((S.handNum - 1) % S._raiseEvery);
        _whenTxt = t('blindsNextTip', { n: _left });
        _chip = _curStr + ' ↑\u202F' + _left;
      } else if (S._raiseMode === 2 && S._raiseEvery > 0) {
        // Ancre du niveau courant : 1re main (ou rejoint en cours) et à
        // chaque montée effective du small blind.
        if (!S._blindsClockStart || S.handNum <= 1) S._blindsClockStart = Date.now();
        else if (_prevSB > 0 && sb > _prevSB) S._blindsClockStart = Date.now();
        _whenTxt = t('blindsEveryMin', { n: S._raiseEvery });
        _chip = _curStr + ' ↑ <span id="blinds-cd" style="font-variant-numeric:tabular-nums">'
          + _fmtBlindsCountdown() + '</span>';
      }

      // Texte d'explication (affiché au tap et lors de la montée).
      // Ex : "Blinds 1600/3200 → 3200/6400 · dans 1 main".
      var _nextStr = (_nextSB != null) ? (grp(_nextSB) + '/' + grp(_nextSB * 2)) : null;
      window._blindsInfoHtml =
        '<span class="bu-icon">↑</span>'
        + '<span class="bu-text">' + t('blinds') + '</span>'
        + '<span class="bu-val">' + _curStr + (_nextStr ? '<span class="bu-arrow">→</span>' + _nextStr : '') + '</span>'
        + (_whenTxt ? '<span class="bu-when">' + _whenTxt + '</span>' : '');

      // Pastille du bandeau : cliquable → affiche l'explication.
      if (_chip) {
        var _tip = (_whenTxt || '').replace(/"/g, '');
        var _slot = document.getElementById('g-blinds-slot');
        if (_slot) _slot.innerHTML =
          '<span class="blinds-next" role="button" tabindex="0" title="' + _tip + '"'
          + ' onclick="window.showBlindsInfo&&window.showBlindsInfo()">' + _chip + '</span>';
      }
      if (S._raiseMode === 2 && S._raiseEvery > 0) _startBlindsCountdown();
      else _stopBlindsCountdown();
    } catch (e) {}
    // Fin de la fenêtre « Show » de la main précédente
    try { _setCanShow(false); } catch (e) {}
    // ── Alerte au moment de la montée (les 2 modes) ──
    // Si le small blind a augmenté (hors 1ʳᵉ main) : bandeau + son, en
    // réutilisant l'explication qu'on vient de préparer.
    if (S.handNum > 1 && _prevSB > 0 && sb > _prevSB && S._lastBlindsUpHand !== S.handNum) {
      S._lastBlindsUpHand = S.handNum;
      if (typeof window._showBlindsToast === 'function') window._showBlindsToast(window._blindsInfoHtml, true);
    }
    S.dealerPid = Proto.u32(sub, 6) || S.dealerPid;

    // Reset seat data for new hand. IMPORTANT exclusions:
    //  - .gone pids (player left voluntarily, GamePlayerLeft set
    //    this) → keep as ghost seats forever.
    //  - players with money <= 0 (eliminated last hand by losing
    //    their stack, e.g. lost an all-in) → keep .active = false
    //    so window.renderSeats keeps the .seat-out greyed-out class and
    //    OUT badge, and skip them in the dealer rotation. The
    //    server doesn't deal them cards anyway; this just prevents
    //    the UI from showing them as live + clearing their stale
    //    cards from the previous hand.
    for (const pid of S.seats) {
      var __sd = S.seatData[pid];
      if (!__sd || __sd.gone) continue;
      __sd.bet    = 0;
      __sd.action = '';
      __sd.act    = 0;     // action code of the round (action picture of the Classic table)
      __sd.folded = false;
      __sd.card1  = null;
      __sd.card2  = null;
      // Mark as eliminated ONLY if we KNOW for sure the player is
      // bust (money is defined AND <= 0). When money is null/
      // undefined we have no info yet — default to active=true so
      // we don't incorrectly grey out live players. This matters
      // particularly in spectator mode where HandStart arrives
      // before the stacks have been synced to seatData, so a
      // bare `money > 0` check was making EVERY seat look OUT.
      var __knownBust = (__sd.money != null && __sd.money <= 0);
      __sd.active = !__knownBust;
      // getMyRoundStartCash() (clienthand.cpp): stack at the start of the hand,
      // needed by determinePlayerNeedToShowCards() to compare how much each
      // player put in when two hands have the same value.
      __sd.handStartMoney = (__sd.money != null) ? __sd.money : null;
    }
    // Showdown bookkeeping for the next hand (LocalHand ctor + LocalBoard):
    // allInCondition starts false, and lastActionPlayerID starts at the first
    // active player after the dealer — "first player after dealer have to show
    // his cards first (in showdown)".
    S._allInCondition = false;
    try { S._lastActionPid = firstAfterDealer(); } catch (_e) { S._lastActionPid = 0; }

    clearTurnNotif();
    renderMyCards();
    renderComm();
    window.renderSeats();
    // Fix #3: was 'autoScaleTable + window.renderSeats' — the second window.renderSeats
    // here was redundant (we just called it 100ms earlier) and produced
    // a brief flicker as the same DOM was rebuilt twice in quick
    // succession. autoScaleTable() is enough — it adjusts the CSS
    // transform of the parent without touching the seat DOM at all.
    setTimeout(autoScaleTable, 100);
    setTimeout(animateCardDeal, 200);
    setTimeout(renderPreFlopStrength, 350);
    setTimeout(renderOddsMonitor, 400); // moniteur d'odds (préflop)
    // Init stats
    var startMon = (S.seatData[S.myId]||{}).money || 0;
    if (!S._statsInited && startMon > 0) initStats(startMon);
    // Sons + animations deal
    // New-cards sound only when I am dealt in (QML onDealHoleCards): no cards
    // for a spectator, cleared above once I am bust.
    var _dealtIn = !S._amSpectator && S.myCards[0] != null && S.myCards[1] != null;
    setTimeout(function(){
      // Guarded: sounds.mjs may have failed to load (transient network cut)
      if (_dealtIn && typeof window.notifyHoleCards === 'function') window.notifyHoleCards();
      window.animateDealMyCards();
    }, 250);
    var hs = document.getElementById('hand-strength');
    if (hs) _hsHide(hs);
    window.renderGameWaiting(t('handOf') + ' ' + S.handNum + ' — Blinds: ' + sb + '/' + (sb*2));
    const _lhN = S.handNum, _lhSB = sb;
    window.logAction(function(){ return '══ ' + t('handOf') + ' ' + _lhN + ' — ' + t('blinds') + ' ' + _lhSB + '/' + (_lhSB*2) + ' ══'; });
    // Donneur (bouton) de la main — dealerPid déjà résolu plus haut (champ 6).
    if (S.dealerPid && window.getPlayerName(S.dealerPid)) {
      const _lhD = S.dealerPid;
      window.logAction(function(){ return '\uD83D\uDD18 ' + t('logDealer', { name: window.getPlayerName(_lhD) }); });
    }
    // Show my hole cards in log
    if (S.myCards[0] != null && S.myCards[1] != null) {
      const _lhMy0 = S.myCards[0], _lhMy1 = S.myCards[1];
      window.logAction(function(){ return t('myCards') + ' ' + cardName(_lhMy0, false) + ' ' + cardName(_lhMy1, false); });
    }
    return;
}

// ── #9g-C5b : déroulé de main 2/2 (tours, actions, streets, showdown, fin) ──

function onPlayersTurn(sub) {
    // PlayersTurnMessage: gameId=1, playerId=2, gameState=3
    // Quelqu'un reprend la parole : les montants de la nouvelle manche sont
    // à jour (équivalent de onRoundValuesReady côté QML) → verrou de manche levé.
    S._roundEnded = false;
    S._actionSent = false;   // a new turn: whatever I sent has been answered
    S.turnPid   = Proto.u32(sub, 2);
    S.gameState = Proto.u32(sub, 3);
    // Defensive guard: if the server (older PokerTH versions, e.g.
    // the Debian 1.1.2-2 package) mistakenly sends PlayersTurn for
    // a player who has already left the table, ignore it. The
    // server should normally skip gone pids and assign the turn to
    // the next live one. We still set turnPid above (for any UI
    // consistency code that may inspect it) but bail out of the
    // turn-handling logic so we don't render a ghost as active.
    if (S.turnPid && S.seatData[S.turnPid] && S.seatData[S.turnPid].gone) {
      console.warn('[PlayersTurn] server assigned turn to a gone pid', S.turnPid, '— ignoring');
      window.renderSeats();
      return;
    }
    // A seat whose turn the server just assigned is by definition
    // in the hand — force active=true. Safety net for spectators
    // who joined mid-hand and missed the HandStart reset.
    if (S.turnPid && S.seatData[S.turnPid]) S.seatData[S.turnPid].active = true;
    const rounds = [t('preflop'),t('flop'),t('turn'),t('river'),t('preflop')+' (SB)',t('preflop')+' (BB)'];
    _setRound(rounds[S.gameState] || t('preflop'));
    startTurnTimer();
    if (S.turnPid === S.myId) {
      // Mobile loupe (QML onMyTurnChanged): show the self box zone at once.
      try { if (window._loupeMyTurn) window._loupeMyTurn(); } catch (_e) {}
      // C'est notre tour : on referme tout panneau "aperçu" pour ne pas
      // interférer avec la barre d'actions normale (et tous ses effets).
      S._preActionOpen = false;
      // Pré-action armée (comme l'officiel) : si une action a été armée avant
      // notre tour et qu'elle est encore valide, on la joue directement sans
      // afficher les boutons live.
      if (S._preAction) { var _pdid = _runPreAction(); S._preAction = ''; if (_pdid) return; }
      // Mode auto PERSISTANT (Manuel/Auto Check-Call/Auto Check-Fold) :
      // si un mode auto est actif, jouer l'action sans afficher les boutons.
      // Le mode reste actif (pas de désarmement), comme le client officiel.
      if (_playAutoMode()) return;
      renderMyTurnActions();
      window.setMyTurnActive(true);
      // Play the audio ding-dong (from sounds.mjs, attached to window)
      // AND trigger the visual cue (tab title blink, browser notification).
      // These used to be one call but the visual function shadowed the
      // audio one, silencing the chime entirely.
      if (typeof window.notifyMyTurn === 'function') window.notifyMyTurn();
      notifyMyTurnVisuals();
      hapticBuzz([90, 50, 90]); // "your turn" double-buzz
    } else {
      clearTurnNotif();
      window.setMyTurnActive(false);
      // Zoom-follow : planifie le cadrage du siège actif (parité QML §3.4)
      try { if (window._zoomFollowTurn) window._zoomFollowTurn(S.turnPid, S.gameTimeout); } catch (_e) {}
      // Narrateur de tour retiré (fidélité QML : aucun texte sous la table,
      // le tour est signalé par la surbrillance du siège). Chaîne vide =>
      // renderGameWaiting conserve sa logique aperçu/pin côté joueur et
      // vide simplement #g-actions côté spectateur.
      window.renderGameWaiting('', true);
    }
    return;
}

function onPlayersActionDone(sub) {
    // gameId=1, playerId=2, gameState=3, playerAction=4, totalPlayerBet=5, playerMoney=6, highestSet=7, minimumRaise=8
    const pid    = Proto.u32(sub, 2);
    const action = Proto.u32(sub, 4);
    const bet    = Proto.u32(sub, 5);
    const money  = Proto.u32(sub, 6);
    S.highestBet   = Proto.u32(sub, 7);
    S.minRaise     = Proto.u32(sub, 8);
    // Blind postings carry gameState netStatePreflopSmallBlind (4) /
    // netStatePreflopBigBlind (5): the authoritative SB / BB of this hand
    // (seat-render.mjs prefers them over its own derivation).
    const _gs = Proto.u32(sub, 3);
    if (_gs === 4) S._handSbPid = pid;
    else if (_gs === 5) S._handBbPid = pid;
    try { trackLastActionPid(pid, action, bet, S.highestBet); } catch (_e) {}
    // Zoom-follow : le joueur a agi → pan en attente exécuté tout de suite
    try { if (window._zoomFollowActed) window._zoomFollowActed(); } catch (_e) {}
    try {
      if (window._handlog) window._handlog.onAction({ pid: pid, actionCode: action, totalBet: bet });
    } catch (_e) {}
    // The server also emits PlayersActionDone with netActionNone (0) when the
    // blinds are posted: there is no action to show, and the old `|| '?'`
    // fallback printed a stray question mark under the SB/BB seats for the
    // whole pre-flop (forum report). An empty label is the right answer for 0
    // and for any code we do not know, exactly like voiceActionPhrase().
    const aLabels = ['','Fold','Check','Call','Bet','Raise','All-in'];
    const aLabel  = aLabels[action] || '';
    if (S.seatData[pid]) {
      S.seatData[pid].bet    = bet;
      S.seatData[pid].money  = money;
      S.seatData[pid].folded = action === 1;
      S.seatData[pid].action = aLabel;
      S.seatData[pid].act    = action;
    }
    S.pot = S.collectedPot;
    for (const p of S.seats) if (S.seatData[p]) S.pot += S.seatData[p].bet;
    window.setPot(S.pot);
    // No log line for the blinds either: "Computer3: " says nothing.
    // Poker terms translated unless the option keeps them in English (upstream
    // 55fb53ea); a function, so the log follows the option and the language.
    if (aLabel) {
      const _lgN = window.getPlayerName(pid), _lgK = ['', 'fold', 'check', 'call', 'bet', 'raise', 'allin'][action];
      window.logAction(function () { return _lgN + ': ' + (window.pkTerm ? window.pkTerm(_lgK, 'actBadge' + _lgK[0].toUpperCase() + _lgK.slice(1)) : aLabel) + (bet ? ' ' + bet : ''); }, true);
    }
    announce(voiceActionPhrase(action, pid, bet));
    if (pid === S.myId) {
      S._actionSent = false;   // the server took my action (_actedStreet takes over below)
      // Street de ma prise de parole : la barre d'action reste inerte tant
      // que rien ne me redonne la parole (relance adverse ou street
      // suivante) — comportement des clients Qt-Widgets et QML.
      // …mais PAS pour la pose des blinds (action 0 = netActionNone) : en BB
      // préflop le blind n'est pas une prise de parole — la barre doit rester
      // pré-armable, la BB garde l'option check/raise (rapport forum 30/07).
      if (action !== 0) S._actedStreet = (S.commCards || []).filter(function (c) { return c != null; }).length;
      const myMon = (S.seatData[S.myId] || {}).money || 0;
      if (document.getElementById('g-mystack')) document.getElementById('g-mystack').textContent = myMon > 0 ? fmtChips(myMon) : '';
    }
    window.renderSeats();
    // Refresh the preview action bar after every opponent action (boehmi bug
    // 31/07/2026): the render-time invalidation of a pre-armed Check/Call or
    // Raise (renderMyTurnActions, onCallAmountChanged parity) only runs when
    // the preview re-renders — but a raise happening right before our turn
    // got no PlayersTurn preview pass, so the stale gold highlight (and the
    // stale Call amount) stayed on screen until execution. _runPreAction now
    // also guards at execution time; this refresh keeps the UI honest.
    try { if (pid !== S.myId && S.turnPid !== S.myId) window.renderGameWaiting('', true); } catch (_e) {}
    // Sons d'action : 6 sons PokerTH distincts (fold/check/call/bet/raise/
    // all-in) via window.playActionSound(), repli automatique sur les bips
    // synthetises si un sample n'est pas charge. La pop visuelle
    // window.animateAllIn() reste appairee a l'audio pour l'all-in.
    if (typeof window.playActionSound === 'function') {
      window.playActionSound(action);
    } else if (action === 6) {
      if (typeof window.notifyAllIn === 'function') window.notifyAllIn();
    } else if (typeof window.notifyAction === 'function') {
      window.notifyAction();
    }
    window.flashActionLabel(pid);
    if (action === 6) window.animateAllIn(pid); // All-in
    if (bet > 0) {
      // Fix #2: chip starts moving immediately (was 80ms) so the
      // user's click → visual response loop feels instant.
      animateChipToPot(pid, bet);
      // Fix #1: pot updates 200ms after instead of 550ms. The chip
      // animation lasts ~700ms so the pot grows roughly as the
      // chip arrives — looks coherent without the long lag that
      // made rapid bot turns feel choppy.
      setTimeout(function(){
        window.animatePot(S.pot);
        window.updatePotSize(S.pot);
      }, 200);
    }
    return;
}

// Frontière de manche : de nouvelles cartes communes closent la manche
// précédente. Comme le QML (onPhaseTextChanged + onBoardDealingChanged) la
// pré-sélection est effacée et la barre d'action reste verrouillée pendant la
// révélation, puis jusqu'au premier tour de parole de la manche suivante
// (S._roundEnded, levé par onPlayersTurn).
function _beginStreet(dealMs) {
    S._prepBet = 0;
    S._preAction    = '';
    S._actionSent   = false;
    S._actedStreet  = -1;
    S._roundEnded   = true;
    S._boardDealing = true;
    // Mobile loupe (QML onBoardCardsChanged): pan to the community cards.
    try { if (window._loupeBoardCards) window._loupeBoardCards(); } catch (_e) {}
    setTimeout(function () {
      S._boardDealing = false;
      // Rafraîchit l'aperçu : s'il reste verrouillé c'est que la manche n'a
      // pas encore repris la parole, ce qui est justement le comportement voulu.
      try { if (S.turnPid !== S.myId) window.renderGameWaiting('', true); } catch (_e) {}
    }, dealMs);
}

function onDealFlop(sub) {
    _beginStreet(520);   // flop échelonné 0/120/240 ms + fondu 260 ms
    // DealFlopCardsMessage : deux formats possibles selon la version proto.
    // Essai A : gameId=1, card1=2, card2=3, card3=4 (proto officiel actuel)
    // Essai B : card1=1, card2=2, card3=3 (ancienne version, sans gameId)
    // FIX bug rare : on utilise u32orNull pour DISTINGUER "champ absent" (null) de "valeur 0" (le 2♦).
    // L'ancienne logique avec u32 (défaut 0) confondait les deux et pouvait accepter fA = [card2, card3, 0]
    // dans le format ancien, traitant 0 comme une 3e carte valide (le 2♦) à tort.
    const fA = [Proto.u32orNull(sub,2), Proto.u32orNull(sub,3), Proto.u32orNull(sub,4)];
    const fB = [Proto.u32orNull(sub,1), Proto.u32orNull(sub,2), Proto.u32orNull(sub,3)];
    const allFields = Object.keys(sub).sort((a,b)=>+a-+b);
    const allVals = allFields.map(f => f+'='+Proto.u32(sub,+f)).join(' ');
    // Une carte est valide si elle est PRÉSENTE (≠null) et dans la plage 0..51
    const isValidCard = n => n !== null && n >= 0 && n <= 51;
    const allValid = a => a.every(isValidCard);
    // Préférer fA (format officiel) ; basculer sur fB si fA incomplet ; sinon garder fA tel quel (cardToHtml affichera des dos)
    S.commCards = allValid(fA) ? fA : (allValid(fB) ? fB : fA);
    const dbg = 'FLOP sub:'+allVals+' →['+S.commCards.join(',')+']';
    if (document.getElementById('g-debug')) document.getElementById('g-debug').textContent = dbg;
    try { if (window._handlog) window._handlog.onFlop(S.commCards.slice(0, 3)); } catch (_e) {}
    _setRound(t('flop'));
    S.gameState = 1;
    // Collect preflop bets into pot
    let flopBets = 0;
    for (const p of S.seats) if (S.seatData[p] && S.seatData[p].bet) { flopBets += S.seatData[p].bet; S.seatData[p].bet = 0; }
    S.collectedPot += flopBets;
    S.pot = S.collectedPot;
    // FIX 2024-XX : reset des stats par round.
    // Sans ce reset, le premier joueur à parler au flop voyait son
    // bouton afficher "Call X" (X étant la mise du round précédent)
    // alors que personne n'avait encore misé → le serveur rejetait
    // (rejectedActionNotAllowed) et le joueur restait coincé.
    S.highestBet = 0;
    S.minRaise   = 0;
    _clearActs();
    window.setPot(S.pot);
    const flopStr = S.commCards.filter(n=>n!=null).map(n=>cardName(n,true)).join(', ');
    renderComm(true); // flip animation
    window.renderSeats();
    setTimeout(renderHandStrength, 150); // force de la main au flop (was 500ms)
    setTimeout(renderOddsMonitor, 220); // moniteur d'odds (flop)
    const _lhPotF = S.pot;
    // Role 'board' : les etapes de tableau ont leur propre couleur dans le
    // journal du client officiel (upstream e90593e, TableChatColors::Board).
    window.logAction(function(){ return '--- ' + t('flop') + ' [' + flopStr + '] · ' + t('pot') + ' ' + _groupThousands(_lhPotF) + ' ---'; }, false, 'board');
    window.notifyCard(); window.notifyCard(); window.notifyCard();
    return;
}

function onDealTurn(sub) {
    _beginStreet(280);   // turn immédiat + fondu 260 ms
    // Fix : utiliser sub[2] pour détecter la présence du champ
    const tv = sub[2] !== undefined ? Proto.u32(sub, 2) : Proto.u32(sub, 1);
    // By index, not push: after a mid-hand rejoin the board is 5 nulls (push went
    // to slot 5, never drawn) and a spectator who joined after the flop starts
    // from [] (push put the turn in slot 0).
    S.commCards[3] = tv;
    try { if (window._handlog) window._handlog.onTurn(tv); } catch (_e) {}
    _setRound(t('turn'));
    S.gameState = 2;
    let turnBets = 0;
    for (const p of S.seats) if (S.seatData[p] && S.seatData[p].bet) { turnBets += S.seatData[p].bet; S.seatData[p].bet = 0; }
    S.collectedPot += turnBets;
    S.pot = S.collectedPot;
    // Voir DealFlop pour le commentaire — reset des stats par round
    // pour éviter que le bouton Call affiche un montant périmé.
    S.highestBet = 0;
    S.minRaise   = 0;
    _clearActs();
    window.setPot(S.pot);
    const tvCard = S.commCards[3]; const tvName = tvCard != null ? cardName(tvCard, true) : '?';
    const _lhPotT = S.pot;
    window.logAction(function(){ return '--- ' + t('turn') + ' [' + tvName + '] · ' + t('pot') + ' ' + _groupThousands(_lhPotT) + ' ---'; }, false, 'board');
    renderComm(true); // flip animation
    setTimeout(renderHandStrength, 150); // force de la main au turn (was 500ms)
    setTimeout(renderOddsMonitor, 220); // moniteur d'odds (turn)
    window.notifyCard();
    return;
}

function onDealRiver(sub) {
    _beginStreet(280);   // river immédiate + fondu 260 ms
    // Fix : sub[2] présent ? utiliser field 2 ; sinon field 1
    // rv || fallback est FAUX pour rv=0 (carte 2♦)
    const rv = sub[2] !== undefined ? Proto.u32(sub, 2) : Proto.u32(sub, 1);
    S.commCards[4] = rv;   // by index, as the turn
    try { if (window._handlog) window._handlog.onRiver(rv); } catch (_e) {}
    _setRound(t('river'));
    S.gameState = 3;
    let rvBets = 0;
    for (const p of S.seats) if (S.seatData[p] && S.seatData[p].bet) { rvBets += S.seatData[p].bet; S.seatData[p].bet = 0; }
    S.collectedPot += rvBets;
    S.pot = S.collectedPot;
    // Voir DealFlop pour le commentaire — reset des stats par round
    // pour éviter que le bouton Call affiche un montant périmé.
    S.highestBet = 0;
    S.minRaise   = 0;
    _clearActs();
    window.setPot(S.pot);
    const rvCard = S.commCards[4]; const rvName = rvCard != null ? cardName(rvCard, true) : '?';
    const _lhPotR = S.pot;
    window.logAction(function(){ return '--- ' + t('river') + ' [' + rvName + '] · ' + t('pot') + ' ' + _groupThousands(_lhPotR) + ' ---'; }, false, 'board');
    renderComm(true, true); // flip animation + dramatic river
    setTimeout(renderHandStrength, 200); // force de la main à la river (was 600ms)
    setTimeout(renderOddsMonitor, 240); // moniteur d'odds (river)
    window.playTone(350, 0.08, 0.08); setTimeout(function(){ window.notifyCard(); }, 200);

    return;
}

function onAllInShowCards(sub) {
    // Show cards of all-in players during the hand
    // AllInShowCardsMessage: gameId=1, playersAllIn=2 (repeated PlayerAllIn {playerId=1, allInCard1=2, allInCard2=3})
    // ClientState: an AllInShowCards message IS the all-in condition; every
    // player still in the hand will have to show at showdown.
    S._allInCondition = true;
    const allIns = sub[2] || [];
    for (const ab of allIns) {
      const a   = Proto.decode(ab);
      const pid = Proto.u32(a, 1);
      // FIX : un joueur sans carte révélée → null (pas 0 qui serait le 2♣)
      const c1  = Proto.u32orNull(a, 2);
      const c2  = Proto.u32orNull(a, 3);
      if (S.seatData[pid]) { S.seatData[pid].card1 = c1; S.seatData[pid].card2 = c2; }
      try { if (window._handlog) window._handlog.onRevealCards([{ pid: pid, card1: c1, card2: c2 }]); } catch (_e) {}
    }
    window.renderSeats();
    return;
}

function onEndOfHandShow(sub) {
    // Showdown : la barre d'action est morte jusqu'à la main suivante, sinon on
    // clique d'avance pour la manche d'après (parité QML « inShowdown »).
    S._inShowdown = true;
    S._prepBet = 0;
    S._preAction  = '';
    window._ownReveal = true; // showdown : mes cartes sont publiques, on les montre
    // Zoom-follow : suspension du zoom pour la vue d'ensemble du showdown
    try { if (window._zoomShowdownSuspend) window._zoomShowdownSuspend(); } catch (_e) {}
    try { renderMyCards(); } catch (e) {}
    const results = sub[2] || [];
    // Parite QML / Qt-Widgets (gameTableImpl::postRiverRunAnimation2 +
    // ClientState::determinePlayerNeedToShowCards) : seules les cartes des
    // joueurs de playerNeedToShowCards sont retournees ; ceux qui ont le droit
    // de mucker gardent leurs cartes face cachee. Le serveur envoie bien un
    // PlayerResult pour TOUS les joueurs actifs (c'est necessaire aux mises a
    // jour de stack), c'est donc au client de filtrer — exactement ce que fait
    // le client officiel.
    const _shSet = new Set();
    try {
      const _shRes = [];
      for (const _rb of results) {
        const _r = Proto.decode(_rb);
        _shRes.push({ pid: Proto.u32(_r, 1), cardsValue: Proto.u32(_r, 7),
                      playerMoney: Proto.u32(_r, 6), moneyWon: Proto.u32(_r, 5) });
      }
      for (const _p of determineShowList(buildShowCtx(_shRes))) _shSet.add(_p);
      // Filet de securite : dans le moteur officiel un gagnant montre TOUJOURS
      // ses cartes. Si nos donnees divergeaient on ne veut surtout pas masquer
      // la main gagnante — le badge, l'overlay et le journal en dependent.
      for (const _w of _shRes) if (_w.moneyWon > 0) _shSet.add(_w.pid);
    } catch (_e) {
      // Repli sur l'ancien comportement (tous les non-couches) plutot que de
      // n'afficher aucune carte si quelque chose tourne mal.
      for (const _p of (S.seats || [])) if (S.seatData[_p] && !S.seatData[_p].folded) _shSet.add(_p);
    }
    window._showList = _shSet;
    const winners = [];
    for (const rb of results) {
      const r   = Proto.decode(rb);
      const pid = Proto.u32(r, 1);
      // FIX : joueur qui a foldé ne révèle pas ses cartes → null (pas 0 = 2♣ fantôme)
      // Parité QML 2.1.4 (bugfix « folded players at showdown ») : les champs
      // PlayerResult.resultCard1/2 sont *required* dans le proto — le serveur
      // les remplit aussi pour les joueurs couchés. Filtrage client sur l'état
      // folded suivi par siège (posé à chaque PlayersActionDone, action=1).
      // Mes propres cartes restent visibles POUR MOI quoi qu'il arrive (comme
      // la box du joueur humain cote officiel) ; pour les autres, seuls les
      // joueurs de la showList sont retournes.
      const _shows = _shSet.has(pid) || pid === S.myId;
      const c1  = _shows ? Proto.u32orNull(r, 2) : null;
      const c2  = _shows ? Proto.u32orNull(r, 3) : null;
      const won = Proto.u32(r, 5);
      const cash= Proto.u32(r, 6);
      if (S.seatData[pid]) {
        S.seatData[pid].money  = cash;
        S.seatData[pid].card1  = c1;
        S.seatData[pid].card2  = c2;
        S.seatData[pid].action = won ? '🏆 +' + won : '';
      }
      // Abattage : cartes révélées + nom de la combinaison. Le label vient
      // de evaluateBestHand (clés hs* déjà traduites dans les 47 langues).
      // Joueurs couchés avant l'abattage : c1/c2 == null → pas de ligne.
      if (c1 != null && c2 != null) {
        const _bd = S.commCards.slice(); // fige le board de CETTE main
        window.logAction(function(){
          var ev = (typeof evaluateBestHand === 'function') ? evaluateBestHand([c1, c2], _bd) : null;
          return t('logShowdown', {
            name:  window.getPlayerName(pid),
            cards: cardName(c1, false) + ' ' + cardName(c2, false),
            hand:  ev ? ev.label : ''
          });
        });
      }
      if (won > 0) {
        winners.push({ pid, won, cash, c1, c2 });
        // Stats si c'est moi
        if (pid === S.myId) {
          // Gain NET de la main = stack final − stack au début de la main
          // (et NON le pot brut « won », qui inclut ma propre mise).
          var myStartHand = (S._myStackAtHandStart != null) ? S._myStackAtHandStart : ((S._stats.startMoney || 0) + S._stats.totalGain);
          var netWin = cash - myStartHand;
          var myPair2 = S.myCards.map && S.myCards.map(function(c){ return { r: cardName(c,false).slice(0,-1), s: cardName(c,false).slice(-1), red: ['♥','♦'].indexOf(cardName(c,false).slice(-1))>=0 }; });
          recordHand(true, netWin, myPair2);
        }
        // Gain affiché dans le Journal 📋 (pas dans le chat, pour ne pas le noyer)
        // Role resolu au RENDU : le protocole ne dit pas quel pot un joueur a
        // ramasse, on applique donc la convention deja tenue par handlog.mjs —
        // le plus gros gain de la main est le pot principal, les autres sont
        // des side pots. Ex aequo = partage du pot principal, donc 'win' pour
        // les deux. Ecrite tout de suite, la ligne ne peut pas savoir : le
        // gagnant suivant n'est pas encore arrive.
        const _wonHere = won;
        window.logAction('🏆 ' + window.getPlayerName(pid) + ' +' + _groupThousands(won), false, function(){
          var top = 0;
          for (var _wi = 0; _wi < winners.length; _wi++) if (winners[_wi].won > top) top = winners[_wi].won;
          return _wonHere >= top ? 'win' : 'win-side';
        });
    announce(t('voiceWins', { name: window.getPlayerName(pid), n: fmtChipsVoice(won) }));
      }
    }
    // Enregistrer la perte si je ne suis pas dans les gagnants
    if (!winners.some(function(w){ return w.pid === S.myId; })) {
      var myEndMon = (S.seatData[S.myId] || {}).money;
      if (myEndMon != null) {
        var myStartMon = (S._myStackAtHandStart != null) ? S._myStackAtHandStart : ((S._stats.startMoney || 0) + S._stats.totalGain);
        var myLoss = myEndMon - myStartMon;
        var myPairLoss = S.myCards.map && S.myCards.map(function(c){
          return { r: cardName(c,false).slice(0,-1), s: cardName(c,false).slice(-1), red: ['♥','♦'].indexOf(cardName(c,false).slice(-1))>=0 };
        });
        recordHand(false, myLoss, myPairLoss);
      }
    }
    // Options avancées : marquer les perdants du showdown (cartes révélées
    // mais pas gagnantes) pour estomper leurs cartes (fadeOutLosingCards, ON par défaut).
    try {
      window._sdLosers = new Set();
      if (localStorage.getItem('pth_fade_losers') !== '0') {
        var _winPids = {};
        winners.forEach(function (w) { _winPids[w.pid] = 1; });
        for (var _lp in S.seatData) {
          var _ls = S.seatData[_lp];
          if (_ls && _ls.card1 != null && _ls.card2 != null && !_winPids[_lp])
            window._sdLosers.add(parseInt(_lp, 10));
        }
      }
    } catch (e) {}
    // PlayerWinnerOverlay QML : marquer les sièges gagnants jusqu'à la main suivante.
    try { window._sdWinners = new Set(winners.map(function (w) { return w.pid; })); } catch (e) {}
    // WinningHandBadge QML (bible §9) : libellé de la main gagnante sous
    // les community cards pendant TOUT le showdown, au format Qt-Widgets
    // anglais (winningHandText). Indépendant de la fenêtre du gagnant
    // (option winner_popup) — comme le client officiel.
    try {
      var _whBd = S.commCards.filter(function (n) { return n != null; });
      var _whLabel = '';
      if (_whBd.length >= 3) {
        for (var _whI = 0; _whI < winners.length && !_whLabel; _whI++) {
          var _whW = winners[_whI];
          if (_whW.c1 != null && _whW.c2 != null) {
            var _whEv = evaluateBestHand([_whW.c1, _whW.c2], _whBd);
            if (_whEv) _whLabel = _qmlWinningHandText(_whEv);
          }
        }
      }
      if (_whLabel) showWinHandBadge(_whLabel);
    } catch (e) {}
    try {
      if (window._handlog) {
        var _bdSD = S.commCards.slice();
        var _hlResults = [];
        for (var _ri = 0; _ri < results.length; _ri++) {
          var _rr = Proto.decode(results[_ri]);
          var _rpid = Proto.u32(_rr, 1);
          // Meme filtre showList que la boucle de revelation ci-dessus.
          var _rsh = _shSet.has(_rpid) || _rpid === S.myId;
          var _rc1 = _rsh ? Proto.u32orNull(_rr, 2) : null;
          var _rc2 = _rsh ? Proto.u32orNull(_rr, 3) : null;
          // champ 5 = moneyWon ; le champ 6 est playerMoney (stack final) —
          // le lire ici faisait gagner à CHAQUE joueur la valeur de son stack.
          var _rwon = Proto.u32(_rr, 5);
          var _htext = null, _hint = null;
          if (_rc1 != null && _rc2 != null && typeof evaluateBestHand === 'function') {
            var _ev = evaluateBestHand([_rc1, _rc2], _bdSD);
            if (_ev) { _htext = _ev.label || null; }
          }
          _hlResults.push({ pid: _rpid, card1: _rc1, card2: _rc2, won: _rwon, handText: _htext, handInt: _hint });
        }
        window._handlog.onShowdown(_hlResults, _hlEliminatedPids(), null);
        try { if (typeof window._hudRefresh === 'function') window._hudRefresh(); } catch (_e) {}
      }
    } catch (_e) {}
    S.pot = 0; window.setPot(0);
    window.renderSeats();
    // Animations de fin de main
    var iWon = winners.some(function(w){ return w.pid === S.myId; });
    var bigWin = winners.reduce(function(s,w){ return s + w.won; }, 0) > 500;
    if (iWon && window._advGet('winner_popup', true)) {
      var ov = document.getElementById('g-winner-overlay');
      var cx = ov ? ov.getBoundingClientRect().left + ov.offsetWidth/2 : window.innerWidth/2;
      var cy = ov ? ov.getBoundingClientRect().top  + 80 : window.innerHeight * 0.3;
      window.burstStars(cx, cy, 16);
      setTimeout(function(){ window.burstStars(cx - 80, cy + 40, 8); }, 300);
      setTimeout(function(){ window.burstStars(cx + 80, cy + 40, 8); }, 500);
      if (bigWin) setTimeout(function(){ window.launchConfetti(70); }, 200);
    }
    // Showdown flip cartes adversaires
    setTimeout(window.animateShowdownCards, 300);
    // Reset glow pot
    setTimeout(function(){
      var p1 = document.getElementById('g-pot');
      var p2 = document.getElementById('g-potbar');
      if (p1) p1.classList.remove('pot-huge');
      if (p2) p2.classList.remove('pot-huge');
    }, 800);
    window.logEliminations();
    _snapshotHandResults();
    showWinnerOverlay(winners);
    // « Show » volontaire apres un abattage (GameHandler::onShowdown, branche
    // nonFold > 1) : proposee au joueur actif qui n'a pas foldé ET qui n'est
    // PAS dans playerNeedToShowCards — il a le droit de muck, donc le droit de
    // montrer quand meme. Reseau seulement (le FakeServer offline ignore le
    // type 51) et jamais en spectateur.
    try {
      var _shSd = S.seatData[S.myId] || null;
      var _shOk = !S._amSpectator && !window._offlineMode && !!_shSd
                  && _shSd.active !== false && !_shSd.folded && S.myCards[0] != null;
      if (_shOk && !_shSet.has(S.myId)) _setCanShow(true);
    } catch (_e) {}
    placeHandEnd();
    window.renderGameWaiting(t('nextHand'));   // was a hard-coded French string in every language
    return;
}

function onEndOfHandHide(sub) {
    // playerId=2, moneyWon=3, playerMoney=4
    const pid  = Proto.u32(sub, 2);
    const won  = Proto.u32(sub, 3);
    const cash = Proto.u32(sub, 4);
    if (S.seatData[pid]) { S.seatData[pid].money = cash; if(won) S.seatData[pid].action = '+'+won; }
    placeHandEnd();
    // Fin de main sans abattage : un seul gagnant annonce, donc pot principal.
    if (won > 0) window.logAction('🏆 ' + window.getPlayerName(pid) + ' +' + _groupThousands(won), false, 'win');
    try { if (window._handlog) window._handlog.onHandHideEnd({ pid: pid, won: won, round: (typeof S.gameState === 'number' ? S.gameState : undefined), eliminated: _hlEliminatedPids(), gameOverPid: null }); } catch (_e) {}
    try { if (typeof window._hudRefresh === 'function') window._hudRefresh(); } catch (_e) {}
    try { window._sdWinners = won > 0 ? new Set([pid]) : new Set(); } catch (e) {}
    // Enregistrer le résultat de la main pour moi (fin sans abattage).
    var myHideMon = (S.seatData[S.myId] || {}).money;
    if (myHideMon != null) {
      var myHideStart = (S._myStackAtHandStart != null) ? S._myStackAtHandStart : ((S._stats.startMoney || 0) + S._stats.totalGain);
      var myHideNet   = myHideMon - myHideStart;
      var myPairHide  = S.myCards.map && S.myCards.map(function(c){
        return { r: cardName(c,false).slice(0,-1), s: cardName(c,false).slice(-1), red: ['♥','♦'].indexOf(cardName(c,false).slice(-1))>=0 };
      });
      if (pid === S.myId) {
        // J'ai gagné sans abattage (tout le monde s'est couché) → victoire comptée.
        recordHand(true, myHideNet, myPairHide);
      } else if (myHideNet < 0) {
        // Quelqu'un d'autre a gagné et j'ai perdu des jetons (blinds/mise).
        recordHand(false, myHideNet, myPairHide);
      }
    }
    S.pot = 0; window.setPot(0);
    window.renderSeats();
    // Détection élimination (stack à 0)
    for (var _ep of S.seats) {
      if (_ep !== S.myId && S.seatData[_ep] && S.seatData[_ep].money === 0) {
        setTimeout(function(p){ window.animatePlayerEliminated(p); }, 600, _ep);
      }
    }
    window.logEliminations();
    if (won > 0) { _snapshotHandResults(); showWinnerOverlay([{pid, won, cash, c1:null, c2:null}]); }
    // « Show » volontaire : main terminée SANS abattage → mes cartes
    // n'ont pas été révélées. Réseau seulement (le FakeServer offline
    // ignore le type 51) et jamais en spectateur.
    // Parite GameHandler::onShowdown (branche nonFold == 1) : le bouton n'est
    // propose qu'au joueur actif qui n'a PAS foldé — sans abattage c'est le
    // gagnant, et lui seul a des cartes a montrer.
    var _hdSd = S.seatData[S.myId] || null;
    if (!S._amSpectator && !window._offlineMode && S.myCards[0] != null
        && _hdSd && _hdSd.active !== false && !_hdSd.folded) _setCanShow(true);
    return;
}

function onYourActionRejected(sub) {
    S._actionSent = false;   // refused: the live bar comes back (below)
    // YourActionRejectedMessage: gameId=1, gameState=2, yourAction=3,
    //   yourRelativeBet=4, rejectionReason=5
    // Sent by the server when our MyActionRequest is invalid (game state
    // drift, no longer our turn, or action not allowed). Without this
    // handler the UI used to hang on "Action envoyée" and the server
    // would silently time-out our turn → counted as Fold.
    // Most common trigger: 4-player all-in cascades where local
    // gameState lags the server's by one round.
    const rejGameState = Proto.u32(sub, 2);
    const rejAction    = Proto.u32(sub, 3);
    const rejBet       = Proto.u32(sub, 4);
    const reason       = Proto.u32(sub, 5);
    const actNames     = ['','Fold','Check','Call','Bet','Raise','All-in'];
    const reasonLabels = {
      1: t('rejInvalidState'),
      2: t('rejNotYourTurn'),
      3: t('rejNotAllowed'),
    };
    const reasonStr = reasonLabels[reason] || ('code ' + reason);
    const actStr    = actNames[rejAction] || ('?' + rejAction);
    window.logAction(function(){
      var rl = { 1: t('rejInvalidState'), 2: t('rejNotYourTurn'), 3: t('rejNotAllowed') };
      var rs = rl[reason] || ('code ' + reason);
      return '⚠ ' + actStr + (rejBet ? ' ' + rejBet : '') + ' — ' + rs;
    });
    window.addGameChat(null, '⚠ ' + t('actionRejected') +
                      ' (' + actStr + ') — ' + reasonStr, 'sys', { prefix: '⚠ ', key: 'actionRejected', suffix: ' (' + actStr + ') — ' + reasonStr });
    // If we're still the active player according to the local state,
    // the server may give us a second chance — re-render the action
    // buttons so the user can retry. The local turn timer was already
    // stopped by doAction; restart it so the user has the full delay
    // again instead of a stale countdown.
    if (S.turnPid === S.myId && !S._amSpectator) {
      renderMyTurnActions();
      startTurnTimer();
    }
    return;
}

function onAfterHandShowCards(sub) {
    S._inShowdown = true;
    // Show volontaire d'un joueur (rediffusion serveur du
    // ShowMyCardsRequest). PlayerResult : playerId=1, resultCard1=2,
    // resultCard2=3 (moneyWon/playerMoney ignorés : déjà appliqués par
    // EndOfHand*). Même chemin de révélation que le showdown :
    // seatData.card1/2 + window.renderSeats + ligne logShowdown.
    const _sPr  = Proto.sub(sub, 1);
    const _sPid = Proto.u32(_sPr, 1);
    const _sC1  = Proto.u32orNull(_sPr, 2);
    const _sC2  = Proto.u32orNull(_sPr, 3);
    if (_sPid && _sC1 != null && _sC2 != null) {
      if (S.seatData[_sPid]) { S.seatData[_sPid].card1 = _sC1; S.seatData[_sPid].card2 = _sC2; }
      if (_sPid === S.myId) { window._ownReveal = true; try { renderMyCards(); } catch (e) {} _setCanShow(false); }
      try { window.renderSeats(); } catch (e) {}
      const _sBd = S.commCards.slice();
      window.logAction(function () {
        // Parité QML/widget (upstream stable 1bf7a73 « showdown/log
        // fine-tuning ») : le nom de la combinaison n'est ajouté qu'à partir
        // de la river (5 cartes de board posées). Show volontaire après un
        // fold-out preflop/flop/turn → cartes seules, sans nom de blatt —
        // le widget gatte au même endroit (showHoleCards: currentRound <
        // GAME_STATE_RIVER ⇒ cartes sans valeur de main).
        var ev = (_sBd.length >= 5 && typeof evaluateBestHand === 'function') ? evaluateBestHand([_sC1, _sC2], _sBd) : null;
        var line = t('logShowdown', {
          name:  window.getPlayerName(_sPid),
          cards: cardName(_sC1, false) + ' ' + cardName(_sC2, false),
          hand:  ev ? ev.label : ''
        });
        // Sans blatt : retirer le « — » final du gabarit (identique dans
        // les 47 langues, toujours en fin de chaîne).
        return ev ? line : line.replace(/\s*—\s*$/, '');
      });
    }
    return;
}

function onEndOfGame(sub) {
    const winnerPid = Proto.u32(sub, 2);
    const _egPlace = Proto.u32(sub, 3);    // offline: classement à l'élimination (0 si absent)
    const _egElim  = !!Proto.u32(sub, 4);  // offline: joueur humain éliminé
    // Game over for this table: players leaving afterwards must not fire the
    // « only one player left » fallback (msg-game-join.mjs, forum 14/12/2026).
    S._gameEndedGid = S.gId || -1;
    placeWinner(winnerPid);
    addChat(null, t('gameOverMsg'), 'sys', { key: 'gameOverMsg' });
    // Keep amInGame true until the user dismisses the overlay, so the
    // table screen stays visible behind it. Stop the turn timer and
    // suppress any further winner pop-ups.
    stopTurnTimer();
    dismissWinner();
    try { _setCanShow(false); } catch (_e) {}
    showEndGameOverlay(winnerPid, { eliminated: _egElim, place: _egPlace });
    try { if (window._handlog) window._handlog.onGameOver(winnerPid); } catch (_e) {}
    try { if (window._tdWitness) window._tdWitness.onGameOver(window.getPlayerName(winnerPid)); } catch (_e) {}
    // Retour automatique au lobby (parité NetAutoLeaveGameAfterFinish,
    // bible §15) — OPT-IN, parties réseau seulement. 12 s pour laisser
    // lire l'écran de fin ; annulé si l'utilisateur quitte avant
    // (leaveGame purge le timer).
    if (window._advGet('auto_leave', false) && !window._offlineMode) {
      try { clearTimeout(window._autoLeaveTimer); } catch (_e) {}
      window._autoLeaveTimer = setTimeout(function () {
        try { if (S.amInGame && window.App && App.leaveGame) App.leaveGame(); } catch (_e) {}
      }, 12000);
    }
    return;
}

export { onGameStartInitial, onGameStartRejoin, onHandStart, onPlayersTurn, onPlayersActionDone, onDealFlop, onDealTurn, onDealRiver, onAllInShowCards, onEndOfHandShow, onEndOfHandHide, onYourActionRejected, onAfterHandShowCards, onEndOfGame };

for (const [k, v] of Object.entries({ onGameStartInitial, onGameStartRejoin, onHandStart, onPlayersTurn, onPlayersActionDone, onDealFlop, onDealTurn, onDealRiver, onAllInShowCards, onEndOfHandShow, onEndOfHandHide, onYourActionRejected, onAfterHandShowCards, onEndOfGame }))
  window[k] = v;
