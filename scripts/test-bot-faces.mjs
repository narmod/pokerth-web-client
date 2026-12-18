// Bot faces (« Les Rivaux », 2.1.12-web.25): every training bot has a studio
// portrait — 30 existing studio characters (6 per style) + 25 new ones
// (5 per style, one boss each), all built from existing parts.
globalThis.window = globalThis;
import { readFileSync } from 'node:fs';
// BOT_POOL read from source: offline/index.mjs pulls the DOM-bound i18n in through server.mjs.
const _src = readFileSync(new URL('../public/modules/offline/index.mjs', import.meta.url), 'utf8');
const _a = _src.indexOf('export const BOT_POOL = ['), _b = _src.indexOf('];', _a);
const BOT_POOL = Function('return ' + _src.slice(_src.indexOf('[', _a), _b + 1))();
const { BOT_PRESET, BOT_RIVAL, botFaceRecipe, botFaceKind, botFaceUrl } = await import('../public/modules/offline/bot-faces.mjs');
const { AV_PRESETS, avSanitize, avPart } = await import('../public/modules/ui/avatar-vector.mjs');

let pass = 0, fail = 0;
const ok = (c, m) => { if (c) { pass++; console.log('ok  ', m); } else { fail++; console.log('FAIL', m); } };

const names = BOT_POOL.map(b => b[0]);
const arch = Object.fromEntries(BOT_POOL.map(b => [b[0], b[2]]));
ok(names.every(n => botFaceRecipe(n)), 'every BOT_POOL bot has a portrait (' + names.length + ')');
ok(Object.keys(BOT_PRESET).concat(Object.keys(BOT_RIVAL)).every(n => names.includes(n)), 'no face for a name outside BOT_POOL');
ok(!Object.keys(BOT_PRESET).some(n => BOT_RIVAL[n]), 'a bot is either a studio character or a new one, never both');

const presetIds = new Set(AV_PRESETS.map(p => p.id));
const used = Object.values(BOT_PRESET);
ok(used.length === presetIds.size && new Set(used).size === used.length && used.every(id => presetIds.has(id)), 'each of the ' + presetIds.size + ' studio characters is worn by exactly one bot');

const styles = ['rock', 'tag', 'lag', 'station', 'maniac'];
for (const s of styles) {
  const st = Object.keys(BOT_PRESET).filter(n => arch[n] === s).length;
  const nw = Object.keys(BOT_RIVAL).filter(n => arch[n] === s);
  const boss = nw.filter(n => BOT_RIVAL[n].boss).length;
  ok(st === 6 && nw.length === 5 && boss === 1, s + ': 6 studio characters, 5 new ones, 1 boss');
}

let clean = true;
for (const [n, rv] of Object.entries(BOT_RIVAL)) {
  for (const [k, v] of Object.entries(rv.r)) if (k !== 'sex' && !avPart(k, v)) { clean = false; console.log('  unknown part', n, k, v); }
  const s = avSanitize(rv.r);
  for (const k in rv.r) if (s[k] !== rv.r[k]) { clean = false; console.log('  sanitized', n, k, rv.r[k], '->', s[k]); }
}
ok(clean, 'new characters only use existing parts and pass avSanitize() unchanged');

ok(botFaceKind('Shark') === 'studio' && botFaceKind('Nit Nelson') === 'rival' && botFaceKind('Vault Vera') === 'boss' && botFaceKind('Nobody') === null, 'botFaceKind: studio / rival / boss / unknown');
const u = botFaceUrl('Bluff Bot');
ok(typeof u === 'string' && u.startsWith('data:image/svg+xml;charset=utf-8,') && decodeURIComponent(u.slice(33)).startsWith('<svg') && /xmlns="http:\/\/www\.w3\.org\/2000\/svg"/.test(decodeURIComponent(u)), 'botFaceUrl gives a self-contained SVG data: URL');
ok(botFaceUrl('Bluff Bot') === u, 'portrait URL is cached');
ok(botFaceUrl('Nobody') === null, 'unknown bot → null (emoji fallback)');
ok(botFaceUrl('Bluff Bot', 'win') !== u, 'an expression gives a different portrait');

console.log(fail ? `FAILED ${fail}/${pass + fail}` : `ALL OK (${pass})`);
if (fail) process.exit(1);
