/**
 * Offline mode entry point. Exposes a WebSocket-compatible FakeSocket the
 * client uses in place of `new WebSocket(...)`. The local FakeServer behaves
 * like a LAN server: you land in the lobby, create a table via the normal
 * form, and "+ Bots" fills empty seats. No network, no proxy.
 */
import { FakeServer } from './server.mjs';
import { cryptoRandom } from './rand.mjs';

export const BOT_POOL = [
  // [name, avatar, archetype] — the name/flavour matches the hidden play-style
  ['The Rock','🪨','rock'],        ['Nit Nelson','🧊','rock'],     ['Fold Freddy','🍃','rock'],
  ['Granite Greg','🗿','rock'],    ['Patient Pat','⏳','rock'],     ['Cautious Cathy','🐢','rock'],
  ['Tight Tina','🔒','rock'],      ['Vault Vera','🏦','rock'],
  ['Shark','🦈','tag'],            ['Steady Eddie','🎯','tag'],    ['Ice Veins','❄️','tag'],
  ['Sniper Sam','🏹','tag'],       ['Cool Hand Luke','🃏','tag'],  ['Pro Paula','🎓','tag'],
  ['Sharp Shooter','⚔️','tag'],    ['Falcon Fay','🦅','tag'],
  ['Sir Raise-a-lot','👑','lag'],  ['Bluff Bot','🤖','lag'],       ['Pressure Pete','⚡','lag'],
  ['Re-raise Rex','🐉','lag'],     ['Wild Will','🌪️','lag'],       ['Hammer Hannah','🔨','lag'],
  ['Aggro Ace','🅰️','lag'],        ['Hustler Hugo','🎩','lag'],
  ['Calling Carl','📞','station'], ['Lucky Luna','🍀','station'],  ['Donk Kong','🦍','station'],
  ['Limpin Larry','🐌','station'], ['Chasey Chase','🐶','station'],['Never-Fold Nora','🧲','station'],
  ['Curious Cleo','🐱','station'], ['Sticky Steve','🍯','station'],
  ['Maniac Max','🔥','maniac'],    ['All-in Annie','🎰','maniac'], ['Botzilla','🦖','maniac'],
  ['Crazy Ivan','💥','maniac'],    ['Tilt Master','🌋','maniac'],  ['Yolo Yuki','🚀','maniac'],
  ['Shove Sherman','💣','maniac'], ['Gamble Gabe','🎲','maniac'],
  // poker wordplay / puns
  ['Sir Folds-a-Lot','🙅','rock'], ['Fold E. Roni','🍝','rock'],    ['Nitty Gritty','🧱','rock'],
  ['Card Sharp','🗡️','tag'],       ['Big Slick','🛢️','tag'],        ['Flop Doctor','🩺','tag'],
  ['Bluffalo','🐃','lag'],         ['Raise Hell','😈','lag'],       ['Re-raise Royce','🚗','lag'],
  ['River Rat','🐀','station'],    ['Loose Goose','🪿','station'],  ["Drawin' Dan",'✏️','station'],
  ['Bad Beat Betty','💢','maniac'],['Send It Sid','📤','maniac'],   ['Pocket Rockets','🚀','maniac'],
];

class FakeSocket {
  constructor(server){
    this.CONNECTING=0; this.OPEN=1; this.CLOSING=2; this.CLOSED=3;
    this.readyState=0; this.binaryType='arraybuffer';
    this.onopen=null; this.onmessage=null; this.onerror=null; this.onclose=null;
    this._server=server;
    server.deliver=(framed)=>{ setTimeout(()=>{ if(this.readyState===1 && this.onmessage)
      this.onmessage({ data: framed.buffer.slice(framed.byteOffset, framed.byteOffset+framed.byteLength) }); }, 0); };
    setTimeout(()=>{ this.readyState=1; if(this.onopen) this.onopen({}); this._server.begin(); }, 0);
  }
  send(data){ const u8 = data instanceof ArrayBuffer ? new Uint8Array(data) : new Uint8Array(data.buffer||data);
    try { this._server.onClientFrame(u8); } catch(e){} }
  close(){ this.readyState=3; this._server.stopped=true; if(this.onclose) this.onclose({ code:1000, reason:'offline' }); }
}

export function createSocket(config){
  config = config || {};
  // Hasard cryptographique pour le paquet et les bots (parité upstream
  // 40122fe, cf. rand.mjs) ; un rng injecté (tests) reste prioritaire.
  const rng = config.rng || cryptoRandom;
  const server = new FakeServer({ me:{ name: config.nick || 'You' }, botPool: BOT_POOL, rng,
    botSkill: config.botSkill || 'mixed',
    pauseGate: config.pauseGate || null,
    pace: (fn, ms)=> setTimeout(fn, ms||0) });
  // Reprise de la pause entre les mains : exposée pour le bouton Continuer
  // du client (idempotente ; remplacée à chaque nouvelle connexion offline).
  if (typeof window !== 'undefined' && window.PokerOffline)
    window.PokerOffline.resumeNextHand = ()=>{ try { server.resumeNextHand(); } catch(e){} };
  // Classic table: speed slider and Stop / Start button, live during the game.
  if (typeof window !== 'undefined' && window.PokerOffline) {
    window.PokerOffline.setSpeed = (v)=>{ server.cfg.guiSpeed = Math.max(1, Math.min(11, v|0)); };
    window.PokerOffline.getSpeed = ()=> server.cfg.guiSpeed;
    window.PokerOffline.isPaused = ()=> !!server._pendingNext && !server.stopped && Date.now() >= (server._pausedAt || 0);
  }
  return new FakeSocket(server);
}

if (typeof window !== 'undefined') window.PokerOffline = { createSocket, BOT_POOL };
