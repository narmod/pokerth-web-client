// @ts-check
// ─────────────────────────────────────────────────────────────────────────
// public/modules/net/messages.mjs
//
// MSG — constructeurs et parseur des messages du protocole PokerTH
// (PokerTHMessage.PokerTHMessageType) : Init/Join/Action/Chat/CreateGame…
// et l'authentification SCRAM-SHA-1 (client-first/client-final, HMAC via
// crypto.subtle — contexte sécurisé requis, comme avant). Dépend uniquement
// du codec Proto (modules/net/proto.mjs).
//
// Historique : extrait de public/pokerth.js (extraction #4 du plan
// docs/ESM_PLAN.md), au verbatim — seule différence : Proto arrive par un
// import ES explicite au lieu du global. Alias window.MSG conservé pour les
// ~32 appelants legacy. window._pthScram (état SCRAM partagé avec le flux
// InitAck du monolithe) reste géré tel quel.
// ─────────────────────────────────────────────────────────────────────────

import Proto from './proto.mjs';

// ═══════════════════════════════════════════════════════════
//  MESSAGES POKERTH
//  Types définis dans PokerTHMessage.PokerTHMessageType (proto)
// ═══════════════════════════════════════════════════════════
const MSG = (() => {
  // Type IDs → numéro de champ dans PokerTHMessage
  const TYPE_FIELD = {
    1:2, 2:3, 3:4, 4:5, 5:6, 6:7,           // Announce,Init,AuthChallenge,…,InitAck
    7:8, 8:9, 9:10, 10:11, 11:12,             // AvatarRequest, AvatarHeader, AvatarData, AvatarEnd, UnknownAvatar
    12:13,                                     // PlayerList
    13:14, 14:15, 15:16, 16:17, 17:18,        // GameList*
    18:19, 19:20,                              // PlayerInfo req/reply
    20:21,                                     // SubscriptionRequest (lobby feed on/off)
    21:22, 22:23, 23:24, 24:25, 25:26,        // Join*
    26:27, 27:28, 28:29, 29:30,               // GamePlayer*
    32:33, 33:34, 34:35, 35:36,                // Invite*: InvitePlayerToGame, InviteNotify, RejectGameInvitation, RejectInvNotify
    36:37, 37:38, 38:39, 39:40,                // StartEvent, StartEventAck, GameStartInitial, GameStartRejoin
    40:41, 41:42, 42:43,                       // HandStart, PlayersTurn, MyActionRequest
    43:44,                                     // YourActionRejected
    44:45,                                     // PlayersActionDone
    45:46, 46:47, 47:48,                       // DealFlop, DealTurn, DealRiver
    48:49,                                     // AllInShowCards
    49:50, 50:51, 53:54, 54:55, 66:67,         // EndOfHandShow, EndOfHandHide, EndOfGame, PlayerIdChanged, Dialog
    51:52, 52:53,                              // ShowMyCardsRequest + AfterHandShowCards
    62:63, 63:64, 64:65, 65:66,               // Statistics, Chat*
    67:68, 68:69,                              // TimeoutWarning, ResetTimeout
    69:70, 70:71, 71:72, 72:73,               // Report Avatar/Game + Acks
    73:74,                                     // Error
    240:241,                                   // « Play nearby » scoreboard (lan/protocol.mjs)
    74:75, 75:76,                              // AdminRemoveGame + Ack (close a game)
    76:77, 77:78,                              // AdminBanPlayer + Ack (kickban total)
    82:83, 83:84,                              // AdminGlobalNotice + Ack (durchsage serveur)
    78:79, 79:80, 80:81, 81:82, 55:56, 56:57, 57:58, 58:59, 59:60, 60:61, 61:62,              // Spectator*
  };

  const T = {
    Announce:1, Init:2, AuthChallenge:3, AuthClientResp:4, AuthServerVerif:5, InitAck:6,
    // Avatar download flow (step 2 of pokerth.net avatar feature):
    // client sends AvatarRequest with a unique requestId + 16-byte hash,
    // server replies with AvatarHeader (size+type), then 1..N
    // AvatarData chunks (~256 bytes each), then AvatarEnd. If the server
    // does not have the avatar, it replies with UnknownAvatar instead.
    AvatarRequest:7, AvatarHeader:8, AvatarData:9, AvatarEnd:10, UnknownAvatar:11,
    PlayerList:12,
    GameListNew:13, GameListUpdate:14, GameListPlayerJoined:15, GameListPlayerLeft:16,
    GameListAdminChanged:17,
    PlayerInfoRequest:18, PlayerInfoReply:19,
    // Lobby feed on/off — sent by /live while watching a table, so a viewer
    // does not receive every update of every other table (parity with the
    // official spectator tool). subscriptionAction: 1 = off, 2 = on.
    SubscriptionRequest:20,
    JoinExisting:21, JoinNew:22, RejoinExisting:23,
    JoinGameAck:24, JoinGameFailed:25,
    GamePlayerJoined:26, GamePlayerLeft:27, GameAdminChanged:28, RemovedFromGame:29,
    InvitePlayerToGame:32, InviteNotify:33, RejectGameInvitation:34, RejectInvNotify:35,
    StartEvent:36, StartEventAck:37, GameStartInitial:38, GameStartRejoin:39,
    HandStart:40, PlayersTurn:41, MyActionRequest:42,
    YourActionRejected:43,
    PlayersActionDone:44, DealFlop:45, DealTurn:46, DealRiver:47,
    AllInShowCards:48, EndOfHandShow:49, EndOfHandHide:50, EndOfGame:53,
    PlayerIdChanged:54, Dialog:66,
    ShowMyCardsRequest:51, AfterHandShowCards:52,
    Statistics:62, ChatRequest:63, Chat:64, ChatReject:65,
    TimeoutWarning:67, ResetTimeout:68, Error:73,
    ReportAvatar:69, ReportAvatarAck:70, ReportGame:71, ReportGameAck:72,
    AdminBanPlayer:76, AdminBanPlayerAck:77,
    // Durchsage serveur (2.1.5, sp0ck 28/07/2026) : l'admin envoie 82, le
    // serveur répond 83 puis rediffuse le texte à tous en ChatMessage
    // broadcast (chatType 3) — rien de neuf à la réception.
    AdminGlobalNotice:82, AdminGlobalNoticeAck:83,
    GameListSpectatorJoined:78, GameListSpectatorLeft:79,
    // Spectators on the table we're currently in (or watching).
    // Type 80/81 — separate from the lobby-level 78/79 which track
    // spectator counts across all tables.
    GameSpectatorJoined:80, GameSpectatorLeft:81,
    AskKickPlayer:55, AskKickDenied:56, StartKickPetition:57, VoteKickRequest:58,
    VoteKickReply:59, KickPetitionUpdate:60, EndKickPetition:61,
  };

  // Parse un buffer en {type, sub: champs du sous-message}
  function parse(buf) {
    const fields = Proto.decode(buf);
    const type = Proto.u32(fields, 1);
    const fn = TYPE_FIELD[type];
    const sub = fn && fields[fn] ? Proto.decode(fields[fn][0]) : {};
    return { type, sub };
  }

  // ─── SCRAM-SHA-1 (RFC 5802) — authenticated login to pokerth.net ──────
  // The official client authenticates via libgsasl SCRAM-SHA-1
  // (SessionData::CreateClientAuthSession(Gsasl*, user, password)). We reproduce
  // the same exchange with Web Crypto so account login is instant like the
  // native client, instead of the old empty-response shortcut that pokerth.net
  // no longer accepts directly:
  //   InitMessage.clientUserData = client-first-message  "n,,n=user,r=cnonce"
  //   AuthServerChallengeMessage = server-first-message  "r=..,s=..,i=.."
  //   AuthClientResponseMessage  = client-final-message  "c=biws,r=..,p=proof"
  // Maths: PBKDF2-SHA1 / HMAC-SHA1 / SHA1 (all in SubtleCrypto). Password is used
  // as-is; SASLprep of non-ASCII passwords is not implemented yet.
  const _scEnc = new TextEncoder();
  const _scDec = new TextDecoder();
  function _scNonce() {
    const r = new Uint8Array(18); crypto.getRandomValues(r);
    let bin = ''; for (let i = 0; i < r.length; i++) bin += String.fromCharCode(r[i]);
    return btoa(bin); // base64 is SCRAM-safe (contains no comma)
  }
  function _scName(x) { return String(x).replace(/=/g, '=3D').replace(/,/g, '=2C'); }
  function _scB64ToBytes(b64) {
    const bin = atob(b64); const o = new Uint8Array(bin.length);
    for (let i = 0; i < bin.length; i++) o[i] = bin.charCodeAt(i); return o;
  }
  function _scBytesToB64(b) {
    let bin = ''; for (let i = 0; i < b.length; i++) bin += String.fromCharCode(b[i]); return btoa(bin);
  }
  async function _scHmac(keyBytes, dataBytes) {
    const k = await crypto.subtle.importKey('raw', keyBytes, { name: 'HMAC', hash: 'SHA-1' }, false, ['sign']);
    return new Uint8Array(await crypto.subtle.sign('HMAC', k, dataBytes));
  }
  async function _scSha1(b) { return new Uint8Array(await crypto.subtle.digest('SHA-1', b)); }
  async function _scPbkdf2(passBytes, saltBytes, iters) {
    const k = await crypto.subtle.importKey('raw', passBytes, 'PBKDF2', false, ['deriveBits']);
    return new Uint8Array(await crypto.subtle.deriveBits(
      { name: 'PBKDF2', salt: saltBytes, iterations: iters, hash: 'SHA-1' }, k, 160));
  }
  function scramClientFirst(username) {
    const cnonce = _scNonce();
    const bare = 'n=' + _scName(username) + ',r=' + cnonce;
    return { clientFirst: 'n,,' + bare, clientFirstBare: bare, cnonce: cnonce };
  }
  // Find the server-first-message among a decoded message's fields, so we don't
  // depend on its exact field number (it looks like "r=..,s=..,i=..").
  function scramFindServerFirst(subObj) {
    for (const k in subObj) {
      if (!Object.prototype.hasOwnProperty.call(subObj, k)) continue;
      const v = subObj[k] && subObj[k][0];
      if (v instanceof Uint8Array) {
        try {
          const t = _scDec.decode(v);
          if (/(^|,)r=/.test(t) && /,s=/.test(t) && /,i=\d/.test(t)) return t;
        } catch (e) {}
      }
    }
    return '';
  }
  async function scramClientFinal(password, clientFirstBare, serverFirst) {
    const a = {};
    serverFirst.split(',').forEach(function (kv) {
      const i = kv.indexOf('='); if (i > 0) a[kv.slice(0, i)] = kv.slice(i + 1);
    });
    const rnonce = a.r || '';
    const salt = _scB64ToBytes(a.s || '');
    const iters = parseInt(a.i || '0', 10);
    if (!rnonce || !salt.length || !(iters > 0)) throw new Error('bad SCRAM server-first');
    const finalBare = 'c=biws,r=' + rnonce;            // biws = base64("n,,")
    const authMsg = _scEnc.encode(clientFirstBare + ',' + serverFirst + ',' + finalBare);
    const salted = await _scPbkdf2(_scEnc.encode(String(password)), salt, iters);
    const clientKey = await _scHmac(salted, _scEnc.encode('Client Key'));
    const storedKey = await _scSha1(clientKey);
    const clientSig = await _scHmac(storedKey, authMsg);
    const proof = new Uint8Array(clientKey.length);
    for (let i = 0; i < proof.length; i++) proof[i] = clientKey[i] ^ clientSig[i];
    const serverKey = await _scHmac(salted, _scEnc.encode('Server Key'));
    const serverSig = await _scHmac(serverKey, authMsg);
    return { clientFinal: finalBare + ',p=' + _scBytesToB64(proof), serverSignatureB64: _scBytesToB64(serverSig) };
  }

  // ── InitMessage.clientPlatform (field 9, upstream 864bc53, PokerTH 2.1.9) ──
  // The build id says WHICH client speaks (type 0x03 = web); this says which
  // operating system it runs on. Upstream added it because a single QML binary
  // serves desktop and Android alike, so the build id alone cannot tell the two
  // apart in the server logs and the activity table. The same holds here: a web
  // client is a browser on Windows, on a phone, or on a Mac.
  // Enum (pokerth.proto InitMessage.ClientPlatform): 0 unknown, 1 Windows,
  // 2 Linux, 3 Mac, 4 Android, 5 iOS. There is no "web" value on purpose -- the
  // client TYPE already carries that, this field is only the OS.
  // Field 9 is optional: a server older than 2.1.9 (pokerth.net runs 2.1.8 as
  // of this writing) simply skips the unknown field, and older clients are
  // counted as platformUnknown -- so sending it is safe either way.
  function clientPlatform() {
    try {
      const P = { UNKNOWN: 0, WINDOWS: 1, LINUX: 2, MAC: 3, ANDROID: 4, IOS: 5 };
      if (typeof navigator === 'undefined') return P.UNKNOWN;
      // Preferred source: the UA-Client-Hints platform, which is a clean token
      // ("Windows", "macOS", "Android", "iOS", "Linux", "Chrome OS") instead of
      // a string to be pattern-matched. Only Chromium exposes it today.
      const hint = (navigator.userAgentData && navigator.userAgentData.platform) || '';
      if (hint) {
        const h = hint.toLowerCase();
        if (h.indexOf('android') >= 0) return P.ANDROID;
        if (h === 'ios' || h.indexOf('iphone') >= 0 || h.indexOf('ipad') >= 0) return P.IOS;
        if (h.indexOf('win') >= 0) return P.WINDOWS;
        if (h.indexOf('mac') >= 0) return P.MAC;
        // Chrome OS is a Linux system and has no value of its own upstream.
        if (h.indexOf('linux') >= 0 || h.indexOf('chrome os') >= 0 ||
            h.indexOf('chromium os') >= 0 || h.indexOf('cros') >= 0) return P.LINUX;
        return P.UNKNOWN;
      }
      const ua = navigator.userAgent || '';
      // Order matters, exactly as in upstream clientstate.cpp: an Android user
      // agent also says "Linux", and iPadOS 13+ says "Macintosh" (told apart by
      // the touch points, same test as _isIOS() in pokerth.js).
      if (/Android/i.test(ua)) return P.ANDROID;
      if (/iP(hone|ad|od)/.test(ua) ||
          (/Macintosh/.test(ua) && (navigator.maxTouchPoints || 0) > 1)) return P.IOS;
      if (/Windows/i.test(ua)) return P.WINDOWS;
      if (/Mac OS X|Macintosh/i.test(ua)) return P.MAC;
      if (/CrOS|Linux|X11/i.test(ua)) return P.LINUX;
      return P.UNKNOWN;
    } catch (e) { return 0; }
  }

  // Construit un InitMessage (guest, unauth ou authenticated user)
  // buildId = (CLIENT_TYPE_QT_WIDGET<<24)|(MAJOR<<16)|(MINOR<<8)|REV.
  // POLITIQUE SERVEUR (game_defs.h, verifiee sur le tag v2.1.2 du 2026-07-08) :
  // MIN_BUILD_ID_* = release PRECEDENTE ; seules la release courante et la
  // precedente sont acceptees. En 2.1.3 : min Qt-Widget = 0x01020102 (2.1.2).
  // => A CHAQUE release PokerTH, bumper BUILD_ID ci-dessous sinon
  // ERR_NET_VERSION_NOT_SUPPORTED (« Version incompatible »").
  // TYPE DE CLIENT : CLIENT_TYPE_WEB (0x03), officiel depuis le commit upstream
  // c7e2959 (game_defs.h). MIN_BUILD_ID_WEB = 0.0.0 : aucun plancher de version
  // pour le web (déployé indépendamment des releases desktop). Le triple encodé
  // (dérivé de BUILD_VERSION) apparaît dans les logs serveur comme « Web X.Y.Z ».
  // Auth (loginType=1) : password en clair dans clientUserData (tag 7),
  //   sécurisé par TLS (mandatory côté serveur v2.0+).
  //   Ref: pokerth/src/net/clientstate.cpp:1465-1469 + serverlobbythread.cpp:1255-1256
  function buildInit(nick, major, minor, loginType, password, serverPass, lastSessionId) {
    loginType = loginType !== undefined ? loginType : 0;
    // --- Identification client auprès du serveur --------------------------
    // Version upstream annoncée = dérivée de BUILD_VERSION ('MAJ.MIN.PATCH-web.N',
    // ex. 2.1.4-web.0) : bumper la version de build suffit à suivre les releases
    // PokerTH (politique serveur : release courante ou précédente uniquement,
    // sinon ERR_NET_VERSION_NOT_SUPPORTED). Repli : triple en dur ci-dessous.
    let UPSTREAM_MAJOR = 2, UPSTREAM_MINOR = 1, UPSTREAM_PATCH = 12;
    try {
      const _bv = /^(\d+)\.(\d+)\.(\d+)-web\.\d+$/.exec(window.BUILD_VERSION || '');
      if (_bv) { UPSTREAM_MAJOR = +_bv[1]; UPSTREAM_MINOR = +_bv[2]; UPSTREAM_PATCH = +_bv[3]; }
    } catch (e) {}
    const CLIENT_TYPE_QT_WIDGET = 0x01; // client officiel Qt-Widgets
    const CLIENT_TYPE_WEB       = 0x03; // upstream game_defs.h (commit c7e2959, 2026-08)
    const USE_CLIENT_TYPE_WEB   = true;  // actif depuis 2.1.8-web.0 (2026-09-01) : le serveur
    // pokerth.net tourne sur v2.1.8, qui inclut c7e2959. Un serveur plus ancien
    // (sans CLIENT_TYPE_WEB) répondrait initVersionNotSupported → repasser à false.
    // FALLBACK LAN (web.17) : un pokerth-server d'avant le commit c7e2959
    // (< 2.1.8, ex. paquets distro) ne connait pas le type 0x03 et rejette
    // l'Init avec initVersionNotSupported. Le handler Error(1) de
    // msg-lobby.mjs arme window._forceQtWidgetInit puis retente : on
    // s'annonce alors CLIENT_TYPE_QT_WIDGET, comme avant web.0. Limite
    // volontaire aux modes lan/unauth -- pokerth.net (guest/auth) garde
    // toujours le type web (statistiques serveur, sonde admin), /live compris.
    let _lanWidgetFallback = false;
    try {
      const _lmEl = document.getElementById('login-mode');
      _lanWidgetFallback = !!window._forceQtWidgetInit && !!_lmEl &&
        (_lmEl.value === 'lan' || _lmEl.value === 'unauth');
    } catch (e) {}
    // /live (mode spectateur, successeur de pokerth-live) s'annonce lui aussi
    // CLIENT_TYPE_WEB (0x03), comme le webclient joueur : demande sp0ck du
    // 10/09/2026 — les sessions serveur du tableau de bord doivent le compter
    // comme client web, et non plus comme client Qt-Widget (0x01, type de
    // l'ancien pokerth-live, que /live reprenait jusqu'en 2.1.8-web.118).
    const clientType = (USE_CLIENT_TYPE_WEB && !_lanWidgetFallback) ? CLIENT_TYPE_WEB : CLIENT_TYPE_QT_WIDGET;
    // buildId composite (type<<24)|(major<<16)|(minor<<8)|patch.
    // Web 2.1.8 = 0x03020108 (aucun plancher de version pour le type web).
    const BUILD_ID = ((clientType << 24) | (UPSTREAM_MAJOR << 16) | (UPSTREAM_MINOR << 8) | UPSTREAM_PATCH) >>> 0;
    const ver = Proto.encode([[1,0,major],[2,0,minor]]);
    const fields = [
      [1,2,ver],       // requestedVersion (= protocolVersion from Announce)
      [2,0,BUILD_ID],  // buildId composite: (type<<24)|(major<<16)|(minor<<8)|patch
      [5,0,loginType], // login: 0=guestLogin, 1=authenticatedLogin, 2=unauthenticatedLogin
      [6,2,nick],      // nickName (utilisé aussi pour authenticated login)
    ];
    // Seat recovery after a drop (InitMessage.myLastSessionId, field 3, bytes).
    // The server compares this GUID against the one stored on the seat; without
    // it GetOldGuid() stays empty and rejoining a RUNNING game is refused with
    // removedAlreadyRunning -- see serverlobbythread.cpp:1315 and
    // servergamestate.cpp:943. Mirrors the QML client (guid.tmp,
    // clientstate.cpp:1380). Omitted when absent: a first login has nothing to
    // replay, and an empty value would never match a live seat anyway.
    // Exactly 16 bytes or nothing: the server's NetPacketValidator
    // (ValidateInitMessage) rejects any other size and CLOSES the session, so
    // a malformed GUID turns every login into an instant drop (seen after the
    // training mode, whose fake server handed out a 4-byte GUID).
    if (lastSessionId && lastSessionId.length === 16) {
      fields.push([3, 2, lastSessionId]); // myLastSessionId
    }
    // Mot de passe SERVEUR (authServerPassword, champ 4, string). Le serveur
    // le vérifie pour TOUS les types de login sur un build non-officiel
    // (config ServerPassword) — cf. serverlobbythread.cpp HandleNetPacketInit,
    // AVANT la branche guest/unauth/auth. Vide/absent → champ totalement omis,
    // pour qu'un serveur sans mot de passe voie "" == "" et accepte. Ignoré
    // par pokerth.net (build officiel : tout le bloc est compilé out).
    if (serverPass) {
      fields.push([4, 2, String(serverPass)]); // authServerPassword
    }
    // Authenticated login : clientUserData (tag 7) carries the SCRAM-SHA-1
    // *client-first-message*. NOTE: real SCRAM is temporarily DISABLED — our
    // proof was rejected by pokerth.net (the password->secret derivation needs
    // to be matched against the PokerTH source). Until then we use the legacy
    // path that connects (password in clientUserData + empty AuthClientResponse).
    if (loginType === 1 && password) {
      try { window._pthScram = null; } catch (e) {}
      let pwd = String(password);
      const enc = new TextEncoder().encode(pwd);
      if (enc.length > 256) {
        console.warn('[buildInit] password > 256 bytes UTF-8, truncated');
        pwd = new TextDecoder().decode(enc.slice(0, 256));
      }
      fields.push([7, 2, pwd]); // clientUserData = password (legacy)
    }
    // PokerTH avatar UPLOAD (scope A): advertise the prepared custom image's
    // MD5 so the server requests the bytes and relays the avatar to official
    // clients. InitMessage field 8 (avatarHash).
    try {
      var _up = (typeof window !== 'undefined') ? window._pthMyUpload : null;
      if (_up && _up.hashBytes && _up.hashBytes.length === 16) fields.push([8, 2, _up.hashBytes]);
    } catch(e) {}
    // Operating system of this browser (InitMessage field 9, see clientPlatform
    // above). Omitted when it cannot be determined: the field defaults to
    // platformUnknown on the server, so an empty value carries no information
    // and would only grow the packet.
    const _plat = clientPlatform();
    if (_plat) fields.push([9, 0, _plat]); // clientPlatform
    const init = Proto.encode(fields);
    return Proto.encode([[1,0,T.Init],[3,2,init]]);
  }

  // Chat text as the server accepts it: 1 to 128 BYTES of UTF-8
  // (NetPacketValidator::ValidateChatRequestMessage, MAX_CHAT_TEXT_SIZE).
  // The inputs cap 128 characters, which in Cyrillic, Greek, Arabic, CJK or
  // with emoji is up to 4× more bytes: the whole packet was then rejected
  // (« Invalid packet: 63 ») and the message lost without a word. Parity with
  // the Qt client (chattools.cpp: while (text.toUtf8().size() > 128) chop(1)),
  // cut on whole code points so an emoji is never split in half.
  const CHAT_MAX_BYTES = 128;
  const _chatEnc = new TextEncoder();
  function fitChat(text) {
    const s = String(text == null ? '' : text);
    if (_chatEnc.encode(s).length <= CHAT_MAX_BYTES) return s;
    const cps = Array.from(s);
    while (cps.length && _chatEnc.encode(cps.join('')).length > CHAT_MAX_BYTES) cps.pop();
    return cps.join('');
  }

  // Chat lobby
  function buildChat(text) {
    const req = Proto.encode([[3,2,fitChat(text)]]);
    return Proto.encode([[1,0,T.ChatRequest],[64,2,req]]);
  }

  // Private message to one player (targetPlayerId = field 2, no
  // targetGameId). The server relays it to that player alone as a
  // ChatMessage with chatType 4, and never echoes it back to us --
  // the sent line only exists in our local history.
  function buildPrivateChat(playerId, text) {
    const req = Proto.encode([[2,0,playerId],[3,2,text]]);
    return Proto.encode([[1,0,T.ChatRequest],[64,2,req]]);
  }

  // Private message to an OFFLINE partner of an existing conversation, by
  // name (ChatRequestMessage.targetPlayerName = field 4, upstream bc4dfb8a).
  // targetPlayerId is sent as an explicit 0 so that an older server rejects
  // the message instead of taking it for lobby chat.
  function buildPrivateChatToName(playerName, text) {
    const req = Proto.encode([[2,0,0],[3,2,text],[4,2,playerName]]);
    return Proto.encode([[1,0,T.ChatRequest],[64,2,req]]);
  }

  // Chat scoped to a specific table (targetGameId = field 1). The
  // server admin bot uses this scoping to know whether to interpret
  // a leading "/" as a game-admin command (notably /kick <name>).
  function buildGameChat(gameId, text) {
    const req = Proto.encode([[1,0,gameId],[3,2,fitChat(text)]]);
    return Proto.encode([[1,0,T.ChatRequest],[64,2,req]]);
  }

  // Rejoindre une table existante
  function buildJoin(gameId) {
    const join = Proto.encode([[1,0,gameId]]);
    return Proto.encode([[1,0,T.JoinExisting],[22,2,join]]);
  }


  // A game password as the server takes it: at most 64 UTF-8 bytes, cut on a
  // character boundary ('' when there is none).
  function _pw64(p) {
    const s = p == null ? '' : String(p);
    if (!s) return '';
    const enc = new TextEncoder();
    if (enc.encode(s).length <= 64) return s;
    let out = '', n = 0;
    for (const ch of s) { const b = enc.encode(ch).length; if (n + b > 64) break; out += ch; n += b; }
    return out;
  }

  // JoinExistingGameMessage: gameId=1, password=2, autoLeave=3, spectateOnly=4
  function buildJoinGame(gameId, spectateOnly, password) {
    // JoinExistingGameMessage per proto:
    //   field 1: gameId       (required uint32)
    //   field 2: password     (optional string)
    //   field 3: autoLeave    (optional bool, default false)
    //   field 4: spectateOnly (optional bool, default false)
    //
    // The previous version set autoLeave=true whenever the caller asked
    // for spectate. That's wrong: autoLeave has nothing to do with
    // spectator mode (it tells the server 'kick me out of any other
    // games I'm in'). Sending autoLeave=true alongside a spectate request
    // was confusing the server enough that it never replied with
    // JoinGameAck — the 'Joining…' status hung forever.
    //
    // Emit only the fields the caller actually requested:
    const fields = [[1, 0, gameId]];
    // web.148 — the server closes the session on a password outside 1..64 bytes
    // (netpacketvalidator.cpp ValidateJoinExistingGameMessage → « Invalid
    // packet: 21 »): an empty one is not sent (→ JoinGameFailed invalidPassword,
    // « Wrong password »), a longer one is cut to 64 bytes (no table has more).
    const pw = _pw64(password);
    if (pw) fields.push([2, 2, pw]);
    if (spectateOnly) fields.push([4, 0, 1]);
    const msg = Proto.encode(fields);
    return Proto.encode([[1,0,T.JoinExisting],[22,2,msg]]);
  }

  // RejoinExistingGameMessage: gameId=1, autoLeave=2 — message type 23,
  // envelope field 24. Reclaims the seat the server held after we dropped
  // (restores stack/position) instead of joining the table fresh.
  function buildRejoinGame(gameId) {
    const msg = Proto.encode([[1, 0, gameId]]);
    return Proto.encode([[1,0,T.RejoinExisting],[24,2,msg]]);
  }

  // StartEventAckMessage: gameId=1
  function buildStartEventAck(gameId) {
    const msg = Proto.encode([[1,0,gameId]]);
    return Proto.encode([[1,0,T.StartEventAck],[38,2,msg]]);
  }

  // MyActionRequestMessage: gameId=1, handNum=2, gameState=3, myAction=4, myRelativeBet=5
  function buildMyAction(gameId, handNum, gameState, action, bet) {
    const msg = Proto.encode([
      [1,0,gameId],
      [2,0,handNum],
      [3,0,gameState],
      [4,0,action],
      [5,0,bet || 0],
    ]);
    return Proto.encode([[1,0,T.MyActionRequest],[43,2,msg]]);
  }

  // Build create/join new game (JoinNewGameMessage, type 22)
  function buildCreateGame(name, maxPlayers, smallBlind, startMoney, timeout, opts) {
    opts = opts || {};
    const raiseMode    = opts.raiseMode    || 1;
    const raiseEvery   = opts.raiseEvery   || 7;
    const endRaiseMode = opts.endRaiseMode || 1;
    const endRaiseVal  = opts.endRaiseValue|| 0;
    const guiSpeed     = opts.guiSpeed     || 5;
    const delayHands   = opts.delayHands   || 7;
    const gameType     = opts.gameType     || 1;
    // allowSpectators: proto field 15, optional bool, default true server-side.
    // We forward the bit explicitly so the UI can flip it.
    // - When opts.allowSpectators is undefined (older callers): omit the
    //   field so the server's default of true applies.
    // - When opts.allowSpectators is false: emit [15, 0, 0].
    // - When opts.allowSpectators is true: emit [15, 0, 1] (explicit, in
    //   case a future server changes the default).
    const allowSpec    = (typeof opts.allowSpectators === 'boolean')
                         ? (opts.allowSpectators ? 1 : 0)
                         : null;
    // manualBlinds : proto champ 14, repeated uint32 [packed = true] →
    // wire type 2 (length-delimited) contenant les varints concaténés.
    // Sémantique serveur (netpacket.cpp) : liste non vide = MANUAL_BLINDS_ORDER,
    // et endRaiseMode (champ 7) devient le comportement APRÈS la liste.
    let manualBlindsBytes = null;
    if (opts.manualBlinds && opts.manualBlinds.length) {
      const mb = [];
      for (const v of opts.manualBlinds) mb.push(...Proto.encodeVarint(v >>> 0));
      manualBlindsBytes = new Uint8Array(mb);
    }
    const gameInfo = Proto.encode([
      [1,  2, name || 'WebGame'],
      [2,  0, gameType],
      [3,  0, maxPlayers||2],
      [4,  0, raiseMode],
      raiseMode === 1 ? [5, 0, raiseEvery] : [6, 0, raiseEvery],
      [7,  0, endRaiseMode],
      ...(endRaiseMode === 2 ? [[8, 0, endRaiseVal]] : []),
      [9,  0, guiSpeed],
      [10, 0, delayHands],
      [11, 0, timeout||30],
      [12, 0, smallBlind||10],
      [13, 0, startMoney||3000],
      ...(manualBlindsBytes ? [[14, 2, manualBlindsBytes]] : []),
      ...(allowSpec !== null ? [[15, 0, allowSpec]] : []),
    ]);
    const joinFields = [[1, 2, gameInfo]];
    if (opts.password) joinFields.push([2, 2, opts.password]);
    const msg = Proto.encode(joinFields);
    return Proto.encode([[1, 0, 22], [23, 2, msg]]);
  }

  function buildAuthResponse(token) {
    const tok = (token instanceof Uint8Array) ? token
              : (typeof token === 'string') ? _scEnc.encode(token)
              : new Uint8Array(0);
    const msg = Proto.encode([[1, 2, tok]]);
    return Proto.encode([[1, 0, T.AuthClientResp], [5, 2, msg]]);
  }

  // StartEventMessage with fillWithComputerPlayers
  function buildStartWithBots(gameId, fill) {
    const msg = Proto.encode([[1,0,gameId],[2,0,0],[3,0,fill?1:0]]);
    return Proto.encode([[1,0,36],[37,2,msg]]);
  }

  // LeaveGameRequestMessage
  function buildLeaveGame(gameId) {
    const msg = Proto.encode([[1,0,gameId]]);
    return Proto.encode([[1,0,31],[32,2,msg]]);
  }

  // KickPlayerRequestMessage (type 30, sub-field 31). Admin only.
  // The server replies with GamePlayerLeft (leftKicked) broadcast to
  // all clients and a RemovedFromGame (kickedFromGame) to the kicked
  // player. We don't need to await a direct ack — the existing handlers
  // already update the seat list when they see GamePlayerLeft.
  function buildKickPlayer(gameId, playerId) {
    const msg = Proto.encode([[1,0,gameId],[2,0,playerId]]);
    return Proto.encode([[1,0,30],[31,2,msg]]);
  }

  // ShowMyCardsRequestMessage (type 51, champ enveloppe 52) : corps VIDE.
  // Fenêtre WaitNextHand du serveur (entre EndOfHand et la main suivante) :
  // n'importe quel joueur de la partie peut montrer ses cartes ; le serveur
  // rediffuse AfterHandShowCardsMessage à tous (cf. servergamestate.cpp).
  function buildShowMyCards() {
    return Proto.encode([[1,0,51],[52,2,Proto.encode([])]]);
  }

  // AdminBanPlayerMessage (type 76, champ enveloppe 77) : banPlayerId=1.
  // « Kickban total » — réservé aux admins pokerth.net (playerRights=3),
  // comme Lobby.adminBanPlayer du client QML (PlayerListItem, bible §16).
  function buildAdminBanPlayer(playerId) {
    const msg = Proto.encode([[1,0,playerId]]);
    return Proto.encode([[1,0,76],[77,2,msg]]);
  }

  // AdminRemoveGameMessage (type 74, envelope field 75): removeGameId=1. For
  // the admins of pokerth.net, as Lobby.adminCloseGame in the QML client.
  function buildAdminRemoveGame(gameId) {
    return Proto.encode([[1,0,74],[75,2,Proto.encode([[1,0,gameId]])]]);
  }

  // ReportAvatarMessage (type 69, champ enveloppe 70) : reportedPlayerId=1,
  // reportedAvatarHash=2. Le hash est le MD5 BRUT sur 16 octets, jamais sa
  // forme hexadécimale — ClientThread::SendReportAvatar passe par MD5Buf
  // ::FromString puis set_reportedavatarhash(data, MD5_DATA_SIZE). Le client
  // officiel refuse aussi d'émettre sur un hash nul (MD5Buf::IsZero), d'où le
  // garde ci-dessous : un avatar absent ou un hash tout à zéro n'est pas
  // signalable. Réponse : ReportAvatarAck (0 accepté · 1 déjà signalé ·
  // 2 invalide).
  function buildReportAvatar(playerId, hashBytes) {
    if (!hashBytes || hashBytes.length !== 16) return null;
    let allZero = true;
    for (let i = 0; i < 16; i++) { if (hashBytes[i] !== 0) { allZero = false; break; } }
    if (allZero) return null;
    const msg = Proto.encode([[1,0,playerId],[2,2,hashBytes]]);
    return Proto.encode([[1,0,69],[70,2,msg]]);
  }

  // Hex (32 caractères) → Uint8Array de 16 octets. S._pthAvatarHashes stocke
  // le hash sous forme hexadécimale (lisible dans les journaux) ; le protocole
  // veut les octets. Renvoie null sur toute entrée mal formée.
  function hexToMd5Bytes(hex) {
    if (typeof hex !== 'string' || !/^[0-9a-fA-F]{32}$/.test(hex)) return null;
    const out = new Uint8Array(16);
    for (let i = 0; i < 16; i++) out[i] = parseInt(hex.substr(i * 2, 2), 16);
    return out;
  }


  // AdminGlobalNoticeMessage (type 82, champ enveloppe 83) : noticeText=1.
  // Durchsage à tous les clients — réservée aux admins pokerth.net, mais le
  // client n'envoie aucun droit : le serveur seul juge (ServerLobbyThread
  // ::HandleNetPacketAdminGlobalNotice, liste d'admins en base, comme kickban).
  // Le serveur rediffuse le texte en ChatMessage broadcast, donc la même limite
  // de 128 OCTETS que le chat : au-delà, le validateur de paquets rejette tout
  // le message. On tronque donc en octets UTF-8 (pas en caractères).
  function buildAdminGlobalNotice(text) {
    const s = fitChat(String(text == null ? '' : text).trim());
    const msg = Proto.encode([[1,2,s]]);
    return Proto.encode([[1,0,82],[83,2,msg]]);
  }

  // RejectGameInvitationMessage (type 34, env field 35): gameId=1, myRejectReason=2.
  //   reason: 0 = rejectReasonNo (polite decline), 1 = rejectReasonBusy.
  function buildRejectInvite(gameId, reason) {
    const msg = Proto.encode([[1,0,gameId],[2,0,reason?reason:0]]);
    return Proto.encode([[1,0,T.RejectGameInvitation],[35,2,msg]]);
  }
  // InvitePlayerToGameMessage (type 32, env field 33): gameId=1, playerId=2.
  // Outgoing invite — ask the server to invite <playerId> to <gameId>.
  function buildInvitePlayer(gameId, playerId) {
    const msg = Proto.encode([[1,0,gameId],[2,0,playerId]]);
    return Proto.encode([[1,0,T.InvitePlayerToGame],[33,2,msg]]);
  }
  return { T, parse, b64ToBytes: _scB64ToBytes, bytesToB64: _scBytesToB64, scramClientFirst, scramClientFinal, scramFindServerFirst, buildInit, fitChat, buildChat, buildGameChat, buildPrivateChat, buildPrivateChatToName, buildJoin, buildJoinGame, buildRejoinGame, buildStartEventAck, buildMyAction, buildCreateGame, buildLeaveGame, buildStartWithBots, buildKickPlayer, buildShowMyCards, buildAdminBanPlayer, buildAdminRemoveGame, buildAdminGlobalNotice, buildRejectInvite, buildInvitePlayer, buildReportAvatar, hexToMd5Bytes };
})();

// ─── Exports ES + alias legacy ───────────────────────────────────────────
export default MSG;
export { MSG };
if (typeof window !== 'undefined') window.MSG = MSG;
