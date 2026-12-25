// @ts-check
// ─────────────────────────────────────────────────────────────────────────
// public/modules/sounds.mjs
//
// Sound effects module — extracted from pokerth.js as the second step of
// the Phase 2 modular refactor. Generates short tones via the Web Audio
// API (no audio file assets needed) and exposes both an ES-module API
// and the legacy global names.
//
// Notification taxonomy:
//   notifyCard       — short high chirp for a card being dealt
//   notifyAction     — low thud for a player action (fold/call/raise)
//   notifyMyTurn     — chime + vibration when it is the user's turn
//   notifyWinner     — fanfare on win, sad pair of tones on loss
//   notifyChat       — chat ping
//   playTone         — low-level helper (freq, duration, volume)
//   toggleSound      — flip the mute state and persist to localStorage
//
// Internal state:
//   _audioCtx        — lazily-created AudioContext (Safari/iOS require a
//                      user gesture before audio can play; we resume it
//                      on the first document click)
//   _soundEnabled    — boolean, persisted under localStorage key
//                      'pth_sound' ('1' = on, '0' = off)
//
// Legacy compatibility:
//   The rest of pokerth.js still calls these names as bare globals (e.g.
//   `notifyCard()`, `_soundEnabled`, `toggleSound()`). Until those call
//   sites are migrated to imports, we mirror everything on window.
// ─────────────────────────────────────────────────────────────────────────

let _audioCtx = null;
let _hadGesture = false;   // au moins un geste utilisateur depuis le chargement
function getAudioCtx() {
  // iOS peut FERMER le contexte (state 'closed') apres une interruption longue
  // (PWA restee en arriere-plan, appel telephonique). Un contexte 'closed' ne
  // redemarre JAMAIS via resume() : on le jette et on en recree un neuf.
  if (_audioCtx && _audioCtx.state === 'closed') _audioCtx = null;
  if (!_audioCtx) {
    // Ne JAMAIS creer le contexte avant le premier geste utilisateur : Chrome
    // loggue « The AudioContext was not allowed to start » a chaque tentative
    // (sons declenches par des evenements reseau au chargement), et un contexte
    // ne suspendu ne jouerait rien de toute facon — le son etait deja muet dans
    // ce cas. Les listeners d'unlock ci-dessous le creeront au 1er geste ;
    // aucun effet audible n'est retire.
    var ua = navigator.userActivation;
    if (!_hadGesture && !(ua && (ua.isActive || ua.hasBeenActive))) return null;
    try { _audioCtx = new (window.AudioContext||window.webkitAudioContext)(); } catch(e) {}
  }
  return _audioCtx;
}
// ─── Volume maître des effets de jeu ──────────────────────────────────────
// Tous les sons se branchent sur ce GainNode → un seul réglage pilote le
// niveau de TOUS les SFX. Recréé automatiquement si le contexte est recréé
// (iOS peut le fermer/recréer). Clé 'pth_sound_vol' : 0..1 (défaut 1 =
// loudness inchangée). Le mute reste géré séparément par 'pth_sound'.
var _master = null;
function getSoundVolume() {
  // Défaut 0.8 = SoundVolume 8/10 du client QML (configfile.cpp).
  try { var v = parseFloat(localStorage.getItem('pth_sound_vol')); return isNaN(v) ? 0.8 : Math.max(0, Math.min(1, v)); }
  catch(e) { return 0.8; }
}
function setSoundVolume(v) {
  v = parseFloat(v); if (isNaN(v)) v = 0.8; v = Math.max(0, Math.min(1, v));
  try { localStorage.setItem('pth_sound_vol', String(v)); } catch(e) {}
  // Le GainNode maitre existe deja des le premier son joue : sans cette ligne
  // le curseur n'agissait qu'apres recreation du contexte (donc au reload).
  if (_master) try { _master.gain.value = v; } catch(e) {}
  return v;
}

// ─── Catégories de sons (parité réglages Sound du client QML, bible §14) ──
// 5 interrupteurs indépendants, ACTIFS par défaut (valeur absente = on) :
//   pth_snd_actions — actions de jeu (fold…all-in, flop/turn/river, yourturn)
//   pth_snd_deal    — nouvelles cartes fermées (PlayDealCardsNotification,
//                     upstream 134265d) : seulement si je suis servi
//   pth_snd_blinds  — hausse des blinds (level 1/2/3)
//   pth_snd_lobby   — notification du chat lobby
//   pth_snd_net     — partie réseau (joueur connecté, partie prête)
// Écrits par setAdvOpt('snd_*') dans Options avancées → Son.
function sndCat(key) {
  try { return localStorage.getItem('pth_snd_' + key) !== '0'; } catch(e) { return true; }
}
// Destination des nœuds sonores = le gain maître (créé à la volée sur le
// contexte courant). Fallback direct sur la sortie si la création échoue.
function _dest(ctx) {
  if (!ctx) return null;
  if (!_master || _master.context !== ctx) {
    try { _master = ctx.createGain(); _master.gain.value = getSoundVolume(); _master.connect(ctx.destination); }
    catch(e) { _master = null; return ctx.destination; }
  }
  return _master;
}
// Relance le contexte dès qu'il n'est pas 'running'. iOS utilise DEUX états
// d'arrêt : 'suspended' (avant 1er geste) ET 'interrupted' (PWA passée en
// arrière-plan, appel entrant, autre app qui capte la sortie audio). Ne tester
// que 'suspended' laissait le son muet jusqu'à fermeture/réouverture de l'app.
// Sûr à appeler souvent ; resume() est idempotent.
// resume() RETOURNE UNE PROMESSE : un try/catch autour n'attrape pas son rejet.
// Sur iOS le rejet est courant (« Failed to start the audio device » quand le
// périphérique audio est pris ou le contexte interrompu) et remontait alors en
// unhandled rejection jusqu'au rapporteur d'erreurs. On passe donc TOUJOURS par
// ce helper, qui avale les deux formes d'échec : throw synchrone et rejet.
function _resumeCtx(ctx) {
  if (!ctx || ctx.state === 'running' || typeof ctx.resume !== 'function') return;
  try { var p = ctx.resume(); if (p && p.catch) p.catch(function() {}); } catch(e) {}
}
function _ensureRunning() {
  var ctx = getAudioCtx();
  _resumeCtx(ctx);
  return ctx;
}
// Déverrouillage iOS « pour de vrai » : à exécuter DANS un geste utilisateur.
// On reprend le contexte ET on joue un buffer silencieux de 1 échantillon —
// sans ce buffer, certaines versions d'iOS gardent le contexte muet jusqu'au
// geste suivant.
function _unlockAudio() {
  var ctx = getAudioCtx(); if (!ctx) return;
  try {
    // iOS : un contexte 'interrupted' (PWA passee en arriere-plan puis notif
    // tapee) ne repart PARFOIS JAMAIS via resume(), meme appele dans un geste.
    // On le ferme et on en recree un neuf : comme on est dans un geste
    // utilisateur, le nouveau contexte demarre immediatement. ('closed' est
    // gere en amont par getAudioCtx.)
    if (ctx.state === 'interrupted') {
      try { ctx.close(); } catch(e) {}
      _audioCtx = null;
      ctx = getAudioCtx(); if (!ctx) return;
    }
    _resumeCtx(ctx);
    var buf = ctx.createBuffer(1, 1, 22050);
    var src = ctx.createBufferSource();
    src.buffer = buf; src.connect(ctx.destination); src.start(0);
    _decodeAll();
  } catch(e) {}
}
// Vibration mobile (Android). Gated by the dedicated HAPTIC flag (pth_haptic),
// read straight from localStorage so it stays in sync with the page's haptic
// toggle. Muting SOUND no longer keeps the phone buzzing, and turning haptics
// OFF now silences every buzz (the bug: these were gated by _soundEnabled).
function _buzz(pattern) {
  try {
    if (typeof navigator !== 'undefined' && navigator.vibrate
        && localStorage.getItem('pth_haptic') !== '0') navigator.vibrate(pattern);
  } catch(e) {}
}
function playTone(freq, dur, vol) {
  if (!_muteSync()) return;
  var ctx = getAudioCtx(); if (!ctx) return;
  try {
    _resumeCtx(ctx);
    var o = ctx.createOscillator(), g = ctx.createGain();
    o.connect(g); g.connect(_dest(ctx));
    o.frequency.value = freq;
    g.gain.setValueAtTime(vol||0.2, ctx.currentTime);
    g.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + dur);
    o.start(); o.stop(ctx.currentTime + dur);
  } catch(e) {}
}

// ─── Echantillons sonores PokerTH (sons de jeu) ──────────────────────────
// Sons officiels du serveur PokerTH (data/sounds/default, AGPL-3.0) convertis
// en MP3 et servis depuis /sounds/pokerth/. Decodes via decodeAudioData dans
// le MEME AudioContext que les bips -> pilotes par le meme volume maitre
// (_dest) et le meme mute (_soundEnabled). Si un sample n'est pas (encore)
// charge ou indisponible, on retombe sur le bip synthetise correspondant.
const SOUND_DIR = '/sounds/pokerth/';
const SAMPLE_FILES = {
  fold: 'fold', check: 'check', call: 'call', bet: 'bet',
  raise: 'raise', allin: 'allin', deal: 'dealtwocards', turn: 'yourturn',
  blinds1: 'blinds_raises_level1', blinds2: 'blinds_raises_level2', blinds3: 'blinds_raises_level3',
  playerconnected: 'playerconnected', gameready: 'onlinegameready', lobbychat: 'lobbychatnotify'
};
var _rawBytes = {};     // nom logique -> ArrayBuffer brut (conserve pour re-decodage)
var _userBytes = {};    // nom logique -> ArrayBuffer importe par le joueur (prioritaire)
var _userMeta = {};     // nom logique -> { file, size, mime } (affichage UI)
var _buffers = {};      // nom logique -> AudioBuffer decode
var _decodeCtx = null;  // contexte ayant servi a decoder _buffers
var _fetchStarted = false;
var _fetched = {};      // nom logique -> telechargement lance
// 2.1.11-web.4 (audit trafic 2026-11-01) : les 3 sons de montee des blinds
// (178 Ko sur 280) ne sont plus telecharges au demarrage mais au debut d'une
// partie (resetBlindRaises), bien avant la 1re montee — ou au 1er besoin
// (jeu, bouton ▶ des options). Le visiteur qui ne joue pas ne les charge
// jamais ; hors ligne ils viennent du precache comme avant.
const LATE_SAMPLES = { blinds1: 1, blinds2: 1, blinds3: 1 };
var _blindRaiseCount = 0;  // escalade montee de blinds (reset au GameStartInitial)

// Decode UN sample (callback form : la seule supportee par les vieux Safari).
function _decodeOne(name) {
  var ctx = getAudioCtx(); if (!ctx) return;
  if (_decodeCtx !== ctx) { _buffers = {}; _decodeCtx = ctx; } // ctx recree (iOS) -> re-decoder
  var src = _userBytes[name] || _rawBytes[name];  // son importe prioritaire sur l'original
  if (_buffers[name] || !src) return;
  try {
    var copy = src.slice(0); // decodeAudioData DETACHE son entree
    // Chrome also returns a promise that rejects even with an error callback
    // (« Unable to decode audio data », unhandled — web.14): swallow it, the
    // synth fallback plays instead.
    var pr = ctx.decodeAudioData(copy, function(b) { _buffers[name] = b; }, function() {});
    if (pr && typeof pr.catch === 'function') pr.catch(function() {});
  } catch(e) {}
}
function _decodeAll() { Object.keys(SAMPLE_FILES).forEach(_decodeOne); }

// Telecharge les octets d'UN sample (reseau seul ; decodage differe au geste).
// Apres un echec, un besoin en jeu ne retente qu'une minute plus tard (pas une
// requete par son joue hors ligne) ; le debut d'une partie retente toujours.
function _fetchOne(name, force) {
  if (_rawBytes[name] || !SAMPLE_FILES[name]) return;
  var st = _fetched[name];
  if (st === true || (st && !force && Date.now() - st < 60000)) return;
  _fetched[name] = true;
  fetch(SOUND_DIR + SAMPLE_FILES[name] + '.mp3')
    .then(function(r) { return r.ok ? r.arrayBuffer() : Promise.reject(new Error('http ' + r.status)); })
    .then(function(buf) { _rawBytes[name] = buf; if (_audioCtx) _decodeOne(name); })
    .catch(function() { _fetched[name] = Date.now(); /* sample indisponible -> repli synthe */ });
}
// Au chargement du module : tous les samples sauf LATE_SAMPLES.
function _fetchSamples() {
  if (_fetchStarted) return; _fetchStarted = true;
  Object.keys(SAMPLE_FILES).forEach(function(name) { if (!LATE_SAMPLES[name]) _fetchOne(name); });
}
function _fetchLateSamples() { Object.keys(LATE_SAMPLES).forEach(function(n) { _fetchOne(n, true); }); }

// Joue un sample s'il est pret. true si un son a demarre, false sinon (muet,
// contexte absent, ou sample pas encore decode) -> l'appelant fait son repli.
function _playSample(name) {
  if (!_muteSync()) return false;
  var ctx = getAudioCtx(); if (!ctx) return false;
  if (_decodeCtx !== ctx) { _buffers = {}; _decodeCtx = ctx; }
  var b = _buffers[name];
  if (!b) { _fetchOne(name); _decodeOne(name); return false; }
  try {
    _resumeCtx(ctx);
    var src = ctx.createBufferSource();
    src.buffer = b; src.connect(_dest(ctx)); src.start(0);
    return true;
  } catch(e) { return false; }
}

// ─── Sons personnalises (import local) ─────────────────────────
// Parite « remplacer data/sounds/default/ » du client de bureau : chacun des
// echantillons ci-dessus peut etre remplace par un fichier audio du joueur.
// Les octets vivent dans IndexedDB 'pth_imports' (MEME base que les packs de
// style importes de theme.mjs, store 'items'), sous l'id 'snd-<nom logique>'.
// Le decodage emprunte exactement le meme chemin que les sons d'origine : le
// volume maitre, le mute global et les 4 categories s'appliquent sans rien
// changer. Un fichier que le navigateur ne sait pas decoder est REFUSE a
// l'import ; si un buffer venait a manquer, on retombe sur l'echantillon
// d'origine puis sur le bip synthetise (aucun son ne disparait jamais).
const CUSTOM_MAX_BYTES = 2 * 1024 * 1024;   // 2 Mo par son

function _cidb() {
  return new Promise(function(res, rej) {
    try {
      var r = indexedDB.open('pth_imports', 1);
      r.onupgradeneeded = function() { try { r.result.createObjectStore('items', { keyPath: 'id' }); } catch(e) {} };
      r.onsuccess = function() { res(r.result); };
      r.onerror = function() { rej(r.error); };
    } catch(e) { rej(e); }
  });
}
function _cidbPut(rec) { return _cidb().then(function(db) { return new Promise(function(res, rej) { var tx = db.transaction('items', 'readwrite'); tx.objectStore('items').put(rec); tx.oncomplete = function() { res(); }; tx.onerror = function() { rej(tx.error); }; }); }); }
function _cidbAll() { return _cidb().then(function(db) { return new Promise(function(res, rej) { var tx = db.transaction('items', 'readonly'); var rq = tx.objectStore('items').getAll(); rq.onsuccess = function() { res(rq.result || []); }; rq.onerror = function() { rej(rq.error); }; }); }); }
function _cidbDel(id) { return _cidb().then(function(db) { return new Promise(function(res, rej) { var tx = db.transaction('items', 'readwrite'); tx.objectStore('items').delete(id); tx.oncomplete = function() { res(); }; tx.onerror = function() { rej(tx.error); }; }); }); }

// Liste des noms logiques remplacables (ordre d'affichage de l'UI).
function sampleNames() { return Object.keys(SAMPLE_FILES); }
// { file, size, mime } si un son perso est en place, null sinon.
function customSampleInfo(name) { return (name && _userMeta[name]) ? _userMeta[name] : null; }
function hasCustomSample(name) { return !!_userBytes[name]; }

function _applyCustom(name, ab, meta) {
  _userBytes[name] = ab; _userMeta[name] = meta || {};
  delete _buffers[name]; _decodeOne(name);
}
function _dropCustom(name) {
  delete _userBytes[name]; delete _userMeta[name];
  delete _buffers[name]; _decodeOne(name);   // re-decode l'echantillon d'origine
}

// Verifie que le navigateur sait decoder le fichier AVANT de le stocker : un
// .txt renomme .mp3 doit echouer a l'import, pas rester silencieux en jeu.
function _decodeTest(ab) {
  var ctx = _ensureRunning();
  if (!ctx) return Promise.resolve(true);   // pas encore de contexte : on fait confiance
  return new Promise(function(res) {
    try {
      var pr = ctx.decodeAudioData(ab.slice(0), function() { res(true); }, function() { res(false); });
      if (pr && typeof pr.catch === 'function') pr.catch(function() { res(false); });
    }
    catch(e) { res(false); }
  });
}

// Remplace l'echantillon `name` par un File/Blob local.
// Rejette : nom inconnu ('unknown sound'), fichier trop gros ('too big'),
// audio non decodable ('bad audio').
function setCustomSample(name, file) {
  if (!SAMPLE_FILES[name]) return Promise.reject(new Error('unknown sound'));
  if (!file) return Promise.reject(new Error('no file'));
  if (file.size > CUSTOM_MAX_BYTES) return Promise.reject(new Error('too big'));
  return file.arrayBuffer().then(function(ab) {
    return _decodeTest(ab).then(function(ok) {
      if (!ok) throw new Error('bad audio');
      var meta = { file: String(file.name || ''), size: ab.byteLength, mime: String(file.type || '') };
      var rec = { id: 'snd-' + name, type: 'sound', snd: name, meta: meta,
                  blob: new Blob([ab], { type: file.type || 'audio/mpeg' }) };
      return _cidbPut(rec).then(function() { _applyCustom(name, ab, meta); return meta; });
    });
  });
}
function clearCustomSample(name) {
  if (!SAMPLE_FILES[name]) return Promise.resolve();
  return _cidbDel('snd-' + name).catch(function() {}).then(function() { _dropCustom(name); });
}
function clearAllCustomSamples() {
  var names = Object.keys(_userBytes);
  return Promise.all(names.map(function(n) { return _cidbDel('snd-' + n).catch(function() {}); }))
    .then(function() { names.forEach(_dropCustom); });
}
// Ecoute d'un echantillon (bouton test des options) : ignore volontairement le
// mute et les categories, l'appui sur ▶ est deja un choix explicite. Retourne
// false si le buffer n'est pas encore decode -> l'UI reessaie apres un instant.
function previewSample(name) {
  var ctx = _ensureRunning(); if (!ctx) return false;
  if (_decodeCtx !== ctx) { _buffers = {}; _decodeCtx = ctx; }
  var b = _buffers[name];
  if (!b) { _fetchOne(name); _decodeOne(name); return false; }
  try {
    var s = ctx.createBufferSource();
    s.buffer = b; s.connect(_dest(ctx)); s.start(0);
    return true;
  } catch(e) { return false; }
}
// Restauration au demarrage. Asynchrone : les sons d'origine jouent tant que
// la base n'a pas repondu, puis _applyCustom bascule sans rechargement.
function _loadCustomSamples() {
  return _cidbAll().then(function(recs) {
    return Promise.all((recs || [])
      .filter(function(r) { return r && r.type === 'sound' && SAMPLE_FILES[r.snd]; })
      .map(function(r) {
        var b = r.blob;
        if (!b || typeof b.arrayBuffer !== 'function') return null;
        return b.arrayBuffer()
          .then(function(ab) { _applyCustom(r.snd, ab, r.meta || {}); })
          .catch(function() {});
      }));
  }).catch(function() {});
}

// Dispatch d'une action de siege selon le code serveur (PlayersActionDone).
// 1 Fold - 2 Check - 3 Call - 4 Bet - 5 Raise - 6 All-In. Chaque cas joue le
// sample PokerTH dedie (repli sur le bip synthetise via les notify* existants).
function playActionSound(action) {
  if (!sndCat('actions')) return;
  switch (action) {
    case 1: notifyFold(); break;
    case 2: notifyAction('check'); break;
    case 3: notifyAction('call'); break;
    case 4: notifyAction('bet'); break;
    case 5: notifyRaise(); break;
    case 6: notifyAllIn(); break;
    default: notifyAction();
  }
}
function notifyCard() {
  // Bruit de carte distribuée : bref clic
  if (!sndCat('actions')) return;
  if (_playSample('deal')) return;
  playTone(1200, 0.04, 0.12);
}
// New hole cards dealt to me (QML onDealHoleCards, upstream 134265d): its own
// switch « New cards notification » (pth_snd_deal / PlayDealCardsNotification),
// not the game-actions one. The caller checks that I am dealt in. The sample
// already holds two cards, so it plays once; the synth fallback clicks twice.
function notifyHoleCards() {
  if (!sndCat('deal')) return;
  if (_playSample('deal')) return;
  playTone(1200, 0.04, 0.12);
  setTimeout(function() { playTone(1200, 0.04, 0.12); }, 120);
}
function notifyAction(kind) {
  // Action d'un joueur (Check, Call, Bet) : un « toc » bref et discret. Monté
  // de 220 Hz à 520 Hz : les petits haut-parleurs de smartphone (Android) ne
  // restituent quasiment pas le grave, l'ancien thud y était inaudible.
  if (kind && _playSample(kind)) return;
  playTone(520, 0.08, 0.10);
}
function notifyFold() {
  // Fold = "abandonner". Deux notes descendantes (effet défaitiste, qui tombe).
  // Remontées (392→294 Hz au lieu de 330→180) pour rester audibles sur les
  // haut-parleurs de smartphone tout en gardant le contour descendant.
  if (_playSample('fold')) return;
  playTone(392, 0.08, 0.10);
  setTimeout(function(){ playTone(294, 0.12, 0.08); }, 90);
}
function notifyRaise() {
  // Raise/Bet = "monter la mise". Deux notes ascendantes, plus brillantes.
  if (_playSample('raise')) return;
  playTone(440, 0.06, 0.14);
  setTimeout(function(){ playTone(660, 0.10, 0.16); }, 70);
}
function notifyAllIn() {
  // Casino roulette spin — a fast ascending arpeggio (the spinning ball
  // climbing rim notches) terminated by a clean high "ding!" (ball lands
  // on a slot). Six tones, exponentially spaced freq, then the bell.
  // Vibrate pattern mimics the rattle + the click.
  if (!_playSample('allin')) {
  var arp = [392, 466, 554, 659, 784, 932]; // G4 → A#5, 6 chip-drop notes
  arp.forEach(function(f, i) {
    setTimeout(function() { playTone(f, 0.07, 0.18 - i * 0.005); }, i * 55);
  });
  // The "ding!" — sharp, brilliant, longer decay. Plays after the trill.
  setTimeout(function() { playTone(1568, 0.5, 0.30); }, arp.length * 55 + 80);  // G6
  // Subtle bell harmonic right after for that casino chime feel.
  setTimeout(function() { playTone(2093, 0.4, 0.18); }, arp.length * 55 + 130); // C7
  }
  _buzz([30, 30, 30, 30, 30, 30, 30, 30, 30, 30, 30, 30, 100, 60, 200]); // casino rattle (haptic-gated)
}
function notifyMyTurn() {
  // Water-bubble "plop!" — a single short tone whose pitch sweeps upward
  // very quickly, mimicking a bubble surfacing. Designed to be DISTINCT
  // but UNFATIGUING over many hands: one event, ~180ms total, mid-range.
  // Replaces the previous "ding-dong" which felt obtrusive after a while.
  //
  // Implementation: instead of playTone() (which holds a fixed freq), we
  // schedule frequency.exponentialRampToValueAtTime so the oscillator
  // glides from 440Hz to 880Hz in 80ms. That upward chirp is the
  // hallmark of a bubble. A short exponential decay on gain provides
  // the natural "plop" envelope.
  if (!_muteSync() || !sndCat('actions')) return;
  if (!_playSample('turn')) {
  var ctx = getAudioCtx(); if (!ctx) return;
  try {
    _resumeCtx(ctx);
    var o = ctx.createOscillator(), g = ctx.createGain();
    o.type = 'sine'; // smoothest waveform, closest to a real bubble
    o.connect(g); g.connect(_dest(ctx));
    var t0 = ctx.currentTime;
    // Pitch sweep: 440Hz -> 880Hz over 80ms (the bubble rising)
    o.frequency.setValueAtTime(440, t0);
    o.frequency.exponentialRampToValueAtTime(880, t0 + 0.08);
    // Volume envelope: small attack, exp decay over 180ms
    g.gain.setValueAtTime(0.0001, t0);
    g.gain.exponentialRampToValueAtTime(0.25, t0 + 0.01);
    g.gain.exponentialRampToValueAtTime(0.001, t0 + 0.18);
    o.start(t0);
    o.stop(t0 + 0.20);
  } catch(e) {}
  }
  // Keep the gentle vibration cue on mobile (single short pulse)
  _buzz(80);
  // Keep the golden glow on the player zone
  var mz = document.querySelector('.my-zone');
  if (mz) { mz.style.borderTopColor='gold'; setTimeout(function(){ mz.style.borderTopColor=''; }, 1200); }
}
function notifyWinner(isMine) {
  if (isMine) {
    [523,659,784,1047].forEach(function(f,i){ setTimeout(function(){ playTone(f,0.15,0.28-i*0.03); }, i*110); });
    _buzz([100,50,100,50,200]);
  } else {
    playTone(440,0.15,0.15); setTimeout(function(){ playTone(349,0.2,0.1); },150);
    _buzz([60]);
  }
}
function notifyBigWin() {
  // Confetti pop! Fired when the user wins a substantially-sized pot.
  // Distinct from notifyWinner (which plays on any win): this is a
  // multi-burst celebration to underline the moment.
  //   • Burst 1: ascending arpeggio (the toss into the air)
  //   • Burst 2: shimmer cluster of high tones (confetti falling)
  //   • Burst 3: final triumphant chord
  // Total duration ~1.4 s; vibrates in three thumps on mobile.
  var arp = [523, 659, 784, 1047, 1319]; // C5 → E6, fast climb
  arp.forEach(function(f, i) {
    setTimeout(function() { playTone(f, 0.10, 0.26 - i * 0.02); }, i * 70);
  });
  // Shimmer: fast cluster of overlapping high tones (the "sparkle")
  setTimeout(function() {
    [1568, 1865, 2093, 2349].forEach(function(f, i) {
      setTimeout(function() { playTone(f, 0.18, 0.16); }, i * 35);
    });
  }, 450);
  // Final chord — C major triad (C6 + E6 + G6) for a "ta-daaa" feel.
  setTimeout(function() {
    playTone(1047, 0.45, 0.24);
    playTone(1319, 0.45, 0.22);
    playTone(1568, 0.45, 0.20);
  }, 900);
  _buzz([120, 80, 120, 80, 200]);
}
function notifyChat() {
  // Même bip que le QML : sample officiel lobbychatnotify.mp3 (repli bip synthé
  // s'il n'est pas encore décodé). La vibration reste toujours jouée.
  if (_muteSync() && sndCat('lobby')) {
    if (!_playSample('lobbychat')) playTone(880, 0.07, 0.1);
  }
  _buzz([25]);
}
// ─── Notifications réseau & lobby (samples officiels PokerTH) ─────────────
// playerconnected.wav : un joueur rejoint la table en attente.
function notifyPlayerConnected() {
  if (!_muteSync() || !sndCat('net')) return;
  if (_playSample('playerconnected')) return;
  playTone(660, 0.07, 0.12);
  setTimeout(function(){ playTone(880, 0.09, 0.12); }, 80);
}
// onlinegameready.wav : la partie réseau est prête à démarrer (StartEvent).
function notifyGameReady() {
  if (!_muteSync() || !sndCat('net')) return;
  if (_playSample('gameready')) return;
  [523, 659, 784].forEach(function(f, i){ setTimeout(function(){ playTone(f, 0.10, 0.16); }, i * 90); });
}
// lobbychatnotify.wav : pseudo cité dans le chat du lobby, ou message privé (cf. msg-social.mjs).
function notifyLobbyChat() {
  if (!_muteSync() || !sndCat('lobby')) return;
  if (_playSample('lobbychat')) return;
  playTone(880, 0.07, 0.10);
}
// Remet l'escalade de blinds a zero (appele au demarrage d'une partie).
function resetBlindRaises() { _blindRaiseCount = 0; _fetchLateSamples(); }
function notifyBlindsUp() {
  // Montée des blinds : trois notes ascendantes "level up", brèves et
  // brillantes, distinctes du notifyRaise (qui n'en a que deux).
  _blindRaiseCount++;
  if (!sndCat('blinds')) return;   // catégorie coupée : escalade comptée, son muet
  // Escalade fidele a l'upstream PokerTH : level1 aux hausses 1-2, level2 aux
  // 3-4, level3 a partir de la 5e.
  var lvl = _blindRaiseCount <= 2 ? 'blinds1' : (_blindRaiseCount <= 4 ? 'blinds2' : 'blinds3');
  if (!_playSample(lvl)) {
    // Repli synthe : trois notes ascendantes "level up".
    playTone(660, 0.08, 0.16);
    setTimeout(function(){ playTone(880, 0.08, 0.17); }, 90);
    setTimeout(function(){ playTone(1175, 0.16, 0.18); }, 190);
  }
  _buzz([40, 50, 40]);
}
// Décompte des dernières secondes (mon tour) : tic discret sur 5-4-3-2…
// Vibration via navigator.vibrate (Android). iOS/Safari n'expose pas d'API
// vibrate et son retour haptique web (<input switch>) ne se déclenche que sur
// un vrai geste tactile, jamais sur un timer — donc pas de vibration possible
// sur iPhone ici ; il reste le son et l'alerte visuelle (timer rouge).
function notifyTick() {
  playTone(900, 0.03, 0.06);
  _buzz(20);
}
// …puis bip plus marqué sur la toute dernière seconde.
function notifyTickFinal() {
  playTone(1397, 0.14, 0.20);
  _buzz(60);
}
// ─── Etat mute (cle 'pth_sound') ─────────────────────────────────────────
// Lu au chargement PUIS RELU avant chaque son. Plusieurs fenetres du meme
// navigateur (onglet + PWA installee, ou une table spectatee pendant qu'une
// autre est jouee) partagent le meme localStorage mais PAS la meme memoire :
// sans relecture, couper le son dans une fenetre laissait les autres bruyantes
// jusqu'a leur rechargement.
function _readMute() {
  try { return localStorage.getItem('pth_sound') !== '0'; } catch(e) { return true; }
}
let _soundEnabled = _readMute();
// Relit la cle ; si l'etat a change ailleurs, rafraichit le bouton du header et
// le popover, puis renvoie l'etat courant.
function _muteSync() {
  var v = _readMute();
  if (v !== _soundEnabled) {
    _soundEnabled = v;
    try { _applySoundBtn(); } catch(e) {}
    try { _syncSoundPop(); } catch(e) {}
  }
  return v;
}

var SND_ON_SVG = '<svg viewBox="0 0 24 24" style="display:block;width:22px;height:22px" fill="currentColor" aria-hidden="true"><path d="M3 9v6h4l5 5V4L7 9H3zm13.5 3c0-1.77-1.02-3.29-2.5-4.03v8.05c1.48-.73 2.5-2.25 2.5-4.02zM14 3.23v2.06c2.89.86 5 3.54 5 6.71s-2.11 5.85-5 6.71v2.06c4.01-.91 7-4.49 7-8.77s-2.99-7.86-7-8.77z"/></svg>';
var SND_OFF_SVG = '<svg viewBox="0 0 24 24" style="display:block;width:22px;height:22px" fill="currentColor" aria-hidden="true"><path d="M16.5 12c0-1.77-1.02-3.29-2.5-4.03v2.21l2.45 2.45c.03-.2.05-.41.05-.63zm2.5 0c0 .94-.2 1.82-.54 2.64l1.51 1.51C20.63 14.91 21 13.5 21 12c0-4.28-2.99-7.86-7-8.77v2.06c2.89.86 5 3.54 5 6.71zM4.27 3L3 4.27 7.73 9H3v6h4l5 5v-6.73l4.25 4.25c-.67.52-1.42.93-2.25 1.18v2.06c1.38-.31 2.63-.95 3.69-1.81L19.73 21 21 19.73 4.27 3zM12 4L9.91 6.09 12 8.18V4z"/></svg>';

// Etat visuel du bouton du header (factorise : sert aussi quand le mute est
// change depuis une AUTRE fenetre, via l'evenement 'storage').
// The buttons: the table's header and the mini-games' header (web.98, narmod:
// « the sound button in the header of the mini-games and of each mini-game »).
var SOUND_BTN_IDS = ['sound-toggle-btn', 'sound-toggle-btn-arcade'];
// In a game the table's speaker button also carries the music (web.120, audit
// AUDIT_MUSIQUE_2026-11-15): while a track plays it shows the same gold
// equalizer bars as the header music buttons outside a game, plus a small badge
// when the game sounds are muted. The mini-games header has its own music
// button, so its speaker keeps the plain icon.
var MUS_EQ_HTML = '<span class="mus-eq" aria-hidden="true"><i></i><i></i><i></i></span>';
var MUS_MUTE_BADGE = '<span class="snd-mute-badge" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3.2" stroke-linecap="round"><path d="M6 6l12 12M18 6L6 18"/></svg></span>';
function _musicAvail() {
  return !window._musicOff && !window.LIVE_MODE && !!window.Music && typeof window.Music.isPlaying === 'function';
}
function _musicPlaying() {
  try { return _musicAvail() && window.Music.isPlaying(); } catch (e) { return false; }
}
function _applySoundBtn() {
  var mp = _musicPlaying();
  SOUND_BTN_IDS.forEach(function (id) {
    var btn = document.getElementById(id);
    if (!btn) return;
    var mus = mp && id === 'sound-toggle-btn';
    btn.innerHTML     = mus ? MUS_EQ_HTML + (_soundEnabled ? '' : MUS_MUTE_BADGE) : (_soundEnabled ? SND_ON_SVG : SND_OFF_SVG);
    btn.style.opacity = (_soundEnabled || mus) ? '' : '0.5';
    try { btn.classList.toggle('snd-music', mus); } catch (e) {}
    btn.title         = _soundEnabled ? 'Mute' : 'Unmute';
    try { btn.setAttribute('aria-pressed', String(!_soundEnabled)); } catch (e) {}
  });
}

function toggleSound() {
  _soundEnabled = !_soundEnabled;
  try { localStorage.setItem('pth_sound', _soundEnabled ? '1' : '0'); } catch(e) {}
  _applySoundBtn();
}

function isSoundEnabled() {
  return _muteSync();
}

// ─── Popover de réglage du son (volume + mute), ancré au bouton du header ──
// Tap sur #sound-toggle-btn → ouvre/ferme un petit popover : bouton mute +
// curseur de volume des effets de jeu. L'icône du bouton reflète toujours
// l'état coupé/actif (toggleSound met le bouton du header à jour).
var _soundPop = null, _soundPopBtn = null;   // the popover, and the header button it hangs from
function _stxt(key, fb) {
  try { if (typeof window.t === 'function') { var s = window.t(key); if (s && s !== key) return s; } } catch(e) {}
  return fb;
}
function _syncSoundPop() {
  if (!_soundPop) return;
  var mb = _soundPop.querySelector('.sound-pop-mute');
  var rg = _soundPop.querySelector('.sound-pop-range');
  if (mb) { mb.textContent = _soundEnabled ? '\uD83D\uDD0A' : '\uD83D\uDD07'; mb.setAttribute('aria-pressed', String(!_soundEnabled)); }
  _soundPop.classList.toggle('is-off', !_soundEnabled);
  if (rg) rg.value = Math.round(getSoundVolume() * 100);
}
function closeSoundPopover() {
  if (!_soundPop) return;
  try { _soundPop.remove(); } catch(e) {}
  _soundPop = null; _soundPopBtn = null;
  document.removeEventListener('pointerdown', _soundPopOutside, true);
  window.removeEventListener('resize', closeSoundPopover);
}
function _soundPopOutside(e) {
  if (!_soundPop) return;
  var btn = _soundPopBtn || document.getElementById('sound-toggle-btn');
  if (_soundPop.contains(e.target) || (btn && btn.contains(e.target))) return;
  closeSoundPopover();
}
// ── Music section of the speaker menu (web.120) ──
// Playing: the track title with the equalizer, previous / pause / next, the
// music volume and a link to the full player. Stopped: one quiet line that
// resumes the last track (or the first one) — a game must stay calm, so the
// loud invitation lives in the header button outside a game, not here.
function _mEsc(v) { return String(v == null ? '' : v).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }
var MI_PREV = '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M6 6h2v12H6zm3.5 6l8.5 6V6z"/></svg>';
var MI_NEXT = '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M6 18l8.5-6L6 6v12zM16 6v12h2V6h-2z"/></svg>';
var MI_PLAY = '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M8 5v14l11-7z"/></svg>';
var MI_PAUSE = '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M6 19h4V5H6v14zm8-14v14h4V5h-4z"/></svg>';
var MI_OPEN = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M14 4h6v6"/><path d="M20 4l-8 8"/><path d="M18 14v5H5V6h5"/></svg>';
function _musicNowTrack() {
  var M = window.Music;
  try {
    var all = M.tracks() || [], id = M.current(), i;
    for (i = 0; i < all.length; i++) if (all[i].id === id) return all[i];
    for (i = 0; i < all.length; i++) if (!all[i].stream) return all[i];
    return all[0] || null;
  } catch (e) { return null; }
}
function _musicSectionHtml() {
  var M = window.Music;
  var playing = _musicPlaying();
  var t = _musicNowTrack();
  var ttl = t ? _mEsc(t.title || t.id) : '';
  var player = _stxt('musicPanelTitle', 'Music player');
  var h = '<button type="button" class="sp-mus-open" data-mact="open">' +
          '<span>' + _mEsc(player) + '</span>' + MI_OPEN + '</button>';
  if (t && playing) {
    h += '<div class="sp-mus-now" title="' + _mEsc(_stxt('musicNowPlaying', 'Now playing')) + '">' +
         '<span class="mus-eq" aria-hidden="true"><i></i><i></i><i></i></span>' +
         '<span class="sp-mus-ttl">' + ttl + '</span></div>' +
         '<div class="sp-mus-ctl">' +
         '<button type="button" data-mact="prev" aria-label="' + _mEsc(_stxt('musicPrev', 'Previous')) + '" title="' + _mEsc(_stxt('musicPrev', 'Previous')) + '">' + MI_PREV + '</button>' +
         '<button type="button" class="is-main" data-mact="pp" aria-label="' + _mEsc(_stxt('musicPause', 'Pause')) + '" title="' + _mEsc(_stxt('musicPause', 'Pause')) + '">' + MI_PAUSE + '</button>' +
         '<button type="button" data-mact="next" aria-label="' + _mEsc(_stxt('musicNext', 'Next')) + '" title="' + _mEsc(_stxt('musicNext', 'Next')) + '">' + MI_NEXT + '</button>' +
         '</div>';
  } else if (t) {
    var pl = _stxt('musicPlay', 'Play');
    h += '<button type="button" class="sp-mus-start" data-mact="pp" aria-label="' + _mEsc(pl) + ' \u2014 ' + ttl + '" title="' + _mEsc(pl) + '">' +
         MI_PLAY + '<span class="sp-mus-ttl">' + ttl + '</span></button>';
  }
  var mvol = 50;
  try { mvol = Math.round((M.getVolume() || 0) * 100); } catch (e) {}
  var mlbl = _stxt('musicVolume', 'Music');
  h += '<div class="sp-row">' +
       '<span class="sound-pop-ico" aria-hidden="true">🎵</span>' +
       '<input type="range" class="sound-pop-range sp-music-range" min="0" max="100" value="' + mvol + '" aria-label="' + _mEsc(mlbl) + '">' +
       '<span class="sound-pop-val sp-music-val">' + mvol + '%</span>' +
       '</div>';
  return h;
}
function _syncSoundPopMusic() {
  if (!_soundPop) return;
  var sec = _soundPop.querySelector('.sp-music');
  if (!sec) return;
  if (!_musicAvail()) { sec.remove(); _soundPop.classList.remove('has-music'); return; }
  var ae = document.activeElement, keep = ae && sec.contains(ae) ? ae.getAttribute('data-mact') : null;
  sec.innerHTML = _musicSectionHtml();
  if (keep) {                         // keyboard users keep their place after play/pause
    var nb = sec.querySelector('[data-mact="' + keep + '"]') || sec.querySelector('[data-mact="pp"]');
    if (nb) try { nb.focus(); } catch (e) {}
  }
}
document.addEventListener('pth-music-state', function () {
  try { _applySoundBtn(); } catch (e) {}
  try { _syncSoundPopMusic(); } catch (e) {}
});

function toggleSoundPopover(btn) {
  if (_soundPop) { closeSoundPopover(); return; }          // 2e tap = fermer
  btn = btn || document.getElementById('sound-toggle-btn');
  if (!btn) { toggleSound(); return; }                     // pas d'ancre → mute simple
  var vol = Math.round(getSoundVolume() * 100);
  var lbl = _stxt('soundVolume', 'Game sounds');
  var pop = document.createElement('div');
  pop.className = 'sound-pop' + (_soundEnabled ? '' : ' is-off');
  pop.setAttribute('role', 'group');
  pop.setAttribute('aria-label', lbl);
  var musicRow = '';
  try {
    // Lecteur MP3 coupe par l'admin (/app-config.musicEnabled -> window._musicOff) :
    // pas de curseur musique dans le menu rapide du son, il ne piloterait plus rien
    // de joignable (les entrees de menu sont masquees et /music/* repond 404).
    // Same reason on /live: the spectator tool ships no music player, so a
    // music slider would drive nothing reachable.
    if (_musicAvail() && typeof window.Music.getVolume === 'function') {
      musicRow = '<div class="sp-music">' + _musicSectionHtml() + '</div>';
      pop.classList.add('has-music');
    }
  } catch (e) {}
  pop.innerHTML =
    '<div class="sp-row">' +
    '<button type="button" class="sound-pop-mute" aria-pressed="' + String(!_soundEnabled) + '" title="' + lbl + '">' + (_soundEnabled ? '\uD83D\uDD0A' : '\uD83D\uDD07') + '</button>' +
    '<input type="range" class="sound-pop-range" min="0" max="100" value="' + vol + '" aria-label="' + lbl + '">' +
    '<span class="sound-pop-val">' + vol + '%</span>' +
    '</div>' +
    musicRow;
  document.body.appendChild(pop);
  // Position : sous le bouton, bord droit aligné, clampé dans l'écran.
  var r = btn.getBoundingClientRect();
  var pw = pop.offsetWidth || 210;
  var left = Math.min(r.right - pw, window.innerWidth - pw - 8);
  if (left < 8) left = 8;
  pop.style.top = (r.bottom + 6) + 'px';
  pop.style.left = left + 'px';
  // Câblage
  var mb = pop.querySelector('.sound-pop-mute');
  mb.addEventListener('click', function (ev) { ev.stopPropagation(); toggleSound(); _syncSoundPop(); });
  var rg = pop.querySelector('.sound-pop-range');
  var val = pop.querySelector('.sound-pop-val');
  rg.addEventListener('input', function () {
    var pct = parseInt(rg.value, 10) || 0;
    if (val) val.textContent = pct + '%';
    setSoundVolume(pct / 100);
  });
  rg.addEventListener('change', function () {                // bip de test au niveau choisi
    try { _unlockAudio(); if (_soundEnabled) playTone(660, 0.08, 0.25); } catch(e) {}
  });
  var _msec = pop.querySelector('.sp-music');
  if (_msec) {
    // Delegated, so the section can be re-rendered on every play/pause.
    _msec.addEventListener('input', function (ev) {
      var r = ev.target;
      if (!r || !r.classList || !r.classList.contains('sp-music-range')) return;
      var pct = parseInt(r.value, 10) || 0;
      var mv = _msec.querySelector('.sp-music-val');
      if (mv) mv.textContent = pct + '%';
      try { if (window.Music && typeof window.Music.setVolume === 'function') window.Music.setVolume(pct / 100); } catch (e) {}
    });
    _msec.addEventListener('click', function (ev) {
      var b = ev.target && ev.target.closest ? ev.target.closest('[data-mact]') : null;
      if (!b) return;
      ev.stopPropagation();
      var M = window.Music, act = b.getAttribute('data-mact');
      try {
        if (act === 'open') { closeSoundPopover(); if (typeof window.toggleMusicPanel === 'function') window.toggleMusicPanel(); return; }
        if (!M) return;
        if (act === 'pp')   M.toggleTrack();
        if (act === 'prev') M.prev();
        if (act === 'next') M.next();
      } catch (e) {}
    });
    // First open of the session: the manifest is not loaded yet, so there is no
    // title to show. Load it, then fill the section in.
    try {
      if (window.Music && typeof window.Music.tracks === 'function' && !window.Music.tracks().length
          && typeof window.Music.loadManifest === 'function') {
        window.Music.loadManifest().then(function () { _syncSoundPopMusic(); }).catch(function () {});
      }
    } catch (e) {}
  }
  _soundPop = pop; _soundPopBtn = btn;
  // Fermer au clic extérieur (différé pour ne pas capter le clic d'ouverture).
  setTimeout(function () { document.addEventListener('pointerdown', _soundPopOutside, true); }, 0);
  window.addEventListener('resize', closeSoundPopover);
}

// ─── iOS / Safari: déverrouillage & reprise audio robustes ─────────────
// Les navigateurs refusent de démarrer l'AudioContext tant qu'un geste
// utilisateur n'a pas eu lieu, et iOS le ré-arrête (suspended/interrupted)
// quand la PWA passe en arrière-plan. Sans reprise, le son tombe muet
// jusqu'à fermeture/réouverture de l'app — exactement le bug observé,
// notamment après le rechargement consécutif à une mise à jour.
//
// 1) On déverrouille à CHAQUE geste tant que le contexte n'est pas 'running'
//    (et non une seule fois) : un premier tap survenu sur un contexte pas
//    encore prêt ne nous coince plus. Une fois 'running', on se désabonne.
function _onUnlockGesture() {
  _hadGesture = true;
  // Ne JAMAIS se desabonner : iOS re-interrompt le contexte quand la PWA
  // repasse en arriere-plan, et seul un geste utilisateur peut le relancer.
  // En restant abonnes, le prochain tap reveille le son -- au lieu de rester
  // muet jusqu'a fermeture/reouverture de l'app.
  var ctx = getAudioCtx();
  if (ctx && ctx.state === 'running') return;
  _unlockAudio();
}
['touchend', 'click', 'pointerdown', 'keydown'].forEach(function(ev) {
  document.addEventListener(ev, _onUnlockGesture, true);
});

// 2) Au retour au premier plan (changement d'onglet, app PWA ré-ouverte) on
//    relance le contexte. Couvre le cas iOS 'interrupted' après backgrounding.
document.addEventListener('visibilitychange', function() {
  if (!document.hidden) { _ensureRunning(); _muteSync(); }
});
// 3) Mute partage entre fenetres : 'storage' n'est livre qu'aux AUTRES onglets
//    du meme navigateur -- exactement le cas a couvrir (couper le son ici doit
//    faire taire la fenetre restee ouverte a cote). key === null = storage vide.
window.addEventListener('storage', function(e) {
  if (e && e.key != null && e.key !== 'pth_sound') return;
  _muteSync();
  // Rafraichissement inconditionnel : si un son avait deja resynchronise l'etat
  // en silence, _muteSync ne voit plus de changement et le bouton resterait a
  // l'ancienne icone.
  try { _applySoundBtn(); } catch(e2) {}
  try { _syncSoundPop(); } catch(e2) {}
});
window.addEventListener('pageshow', function() { _ensureRunning(); });
window.addEventListener('focus', function() { _ensureRunning(); });

// Precharge les samples PokerTH des le chargement du module (decodage differe
// au 1er geste). Repli synthe tant qu'un sample n'est pas pret / indisponible.
_fetchSamples();
// Sons personnalises deja importes : restaures depuis IndexedDB (asynchrone).
_loadCustomSamples();

// ─── Modern ES module exports ───────────────────────────────────────────
export {
  getAudioCtx, playTone, playActionSound, resetBlindRaises,
  notifyCard, notifyHoleCards, notifyAction, notifyFold, notifyRaise, notifyAllIn,
  notifyMyTurn, notifyWinner, notifyBigWin, notifyChat, notifyBlindsUp,
  notifyPlayerConnected, notifyGameReady, notifyLobbyChat,
  notifyTick, notifyTickFinal,
  toggleSound, isSoundEnabled,
  sampleNames, hasCustomSample, customSampleInfo,
  setCustomSample, clearCustomSample, clearAllCustomSamples, previewSample,
};

// ─── Legacy global compatibility ────────────────────────────────────────
window.getAudioCtx   = getAudioCtx;
window.playTone      = playTone;
window.notifyCard    = notifyCard;
window.notifyHoleCards = notifyHoleCards;
window.notifyAction  = notifyAction;
window.notifyFold    = notifyFold;
window.notifyRaise   = notifyRaise;
window.notifyAllIn   = notifyAllIn;
window.playActionSound = playActionSound;
window.notifyMyTurn  = notifyMyTurn;
window.notifyWinner  = notifyWinner;
window.notifyBigWin  = notifyBigWin;
window.notifyChat    = notifyChat;
window.notifyBlindsUp = notifyBlindsUp;
window.notifyPlayerConnected = notifyPlayerConnected;
window.notifyGameReady = notifyGameReady;
window.notifyLobbyChat = notifyLobbyChat;
window.resetBlindRaises = resetBlindRaises;
window.notifyTick      = notifyTick;
window.notifyTickFinal = notifyTickFinal;
window.toggleSound   = toggleSound;
window.isSoundEnabled    = isSoundEnabled;
window.getSoundVolume    = getSoundVolume;
window.setSoundVolume    = setSoundVolume;
window.toggleSoundPopover = toggleSoundPopover;
window.closeSoundPopover  = closeSoundPopover;

// _audioCtx and _soundEnabled were declared with `var` at the top of
// pokerth.js, so they used to be plain window properties. Mirror them
// via getter/setter so legacy reads and writes flow back into the
// module's internal state.
Object.defineProperty(window, '_audioCtx', {
  configurable: true,
  get() { return _audioCtx; },
  set(v) { _audioCtx = v; },
});
Object.defineProperty(window, '_soundEnabled', {
  configurable: true,
  get() { return _muteSync(); },
  set(v) { _soundEnabled = v; },
});

// Single namespaced entry point for migration-aware code.
window.SOUNDS = {
  sampleNames, hasCustomSample, customSampleInfo,
  setCustomSample, clearCustomSample, clearAllCustomSamples, previewSample,
  getAudioCtx, playTone, playActionSound, resetBlindRaises,
  notifyCard, notifyHoleCards, notifyAction, notifyFold, notifyRaise, notifyAllIn,
  notifyMyTurn, notifyWinner, notifyBigWin, notifyChat, notifyBlindsUp,
  notifyPlayerConnected, notifyGameReady, notifyLobbyChat,
  notifyTick, notifyTickFinal,
  toggleSound, isSoundEnabled,
};
