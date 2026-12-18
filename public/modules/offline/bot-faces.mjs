/**
 * Bot faces — « Les Rivaux » (narmod 2026-12-17): every training-mode bot of
 * BOT_POOL gets a portrait from the avatar studio instead of its emoji.
 *   - 30 bots wear one of the studio's existing characters (6 per play style),
 *     already free in the studio;
 *   - 25 bots wear a NEW character (5 per style, the last one is the style's
 *     boss), to be unlocked in the studio: a rival by knocking it out
 *     yourself, a boss by winning a table it sits at (unlock flow: next step).
 * Recipes only use existing studio parts and pass avSanitize() unchanged
 * (scripts/test-bot-faces.mjs). Design record: claude/CONCEPTION_RIVAUX.md.
 *
 * botFaceUrl(name[, expression]) → cached data: URL of the portrait (SVG),
 * shown on seats and in the player card like an image avatar; null for an
 * unknown name (the emoji stays as fallback).
 */
import { AV_PRESETS, avSvg } from '../ui/avatar-vector.mjs';

// Bot name → existing studio character (preset id).
export const BOT_PRESET = {
  // rock
  'Granite Greg': 'grandpa',
  'Cautious Cathy': 'granny',
  'Patient Pat': 'sailor',
  'Nitty Gritty': 'detective',
  'The Rock': 'boxer',
  'Fold E. Roni': 'chef',
  // tag
  'Shark': 'shark',
  'Pro Paula': 'pro',
  'Card Sharp': 'dealer',
  'Sharp Shooter': 'cowboy',
  'Sniper Sam': 'ninja',
  'Flop Doctor': 'geek',
  // lag
  'Hustler Hugo': 'magician',
  'Sir Raise-a-lot': 'king',
  'Raise Hell': 'vampire',
  'Re-raise Royce': 'tycoon',
  'Pressure Pete': 'godfather',
  'Hammer Hannah': 'queen',
  // station
  'Calling Carl': 'tourist',
  'Drawin\' Dan': 'fish',
  'Loose Goose': 'surfer',
  'Never-Fold Nora': 'popstar',
  'Curious Cleo': 'streamer',
  'Donk Kong': 'clown',
  // maniac
  'Tilt Master': 'maniac',
  'Shove Sherman': 'pirate',
  'Send It Sid': 'rocker',
  'Pocket Rockets': 'rapper',
  'Bad Beat Betty': 'witch',
  'Yolo Yuki': 'diva',
};

// Bot name → new character (locked in the studio until unlocked).
// role: design note, not shown to players yet.
export const BOT_RIVAL = {
  // rock
  'Nit Nelson': { role: 'Retired accountant', r: { sex: 0, face: 'm-long', skin: 'porcelain', hair: 'side-part', hairc: 'grey', glasses: 'rect', brows: 'worried', mouth: 'neutral', hat: 'bowler', outfit: 'suit-charcoal', bg: 'white' } },
  'Fold Freddy': { role: 'Night watchman', r: { sex: 0, face: 'm-oval', skin: 'brown', hair: 'close-curls', hairc: 'black', beard: 'stubble', brows: 'sad', eyes: 'heavy', mouth: 'frown', hat: 'beanie', outfit: 'bomber', outfitc: 'blue', bg: 'teal' } },
  'Tight Tina': { role: 'Librarian', r: { sex: 1, face: 'f-oval', skin: 'light', hair: 'bun', hairc: 'dark-brown', glasses: 'round', brows: 'raised', mouth: 'small-o', ears: 'pearl-studs', outfit: 'blouse-bow', bg: 'offwhite' } },
  'Sir Folds-a-Lot': { role: 'Butler', r: { sex: 0, face: 'm-long', skin: 'light', hair: 'senior-sweep', hairc: 'white', nose: 'aquiline', brows: 'one-raised', eyes: 'heavy', mouth: 'neutral', outfit: 'tux', bg: 'felt-green' } },
  'Vault Vera': { boss: true, role: 'Banker', r: { sex: 1, face: 'f-slim', skin: 'dark', hair: 'short-bob', hairc: 'black', brows: 'thin-arched', eyes: 'narrowed', glasses: 'cat-eye', mouth: 'lipstick', ears: 'gold-studs', outfit: 'pinstripe-f', badge: 'stack', bg: 'teal' } },
  // tag
  'Steady Eddie': { role: 'Golfer', r: { sex: 0, face: 'm-square', skin: 'medium', hair: 'side-part', hairc: 'brown', mouth: 'smile', hat: 'cap', outfit: 'polo', outfitc: 'white', bg: 'green' } },
  'Ice Veins': { role: 'Figure skater', r: { sex: 1, face: 'f-diamond', skin: 'porcelain', hair: 'crown-braid', hairc: 'light-blonde', eyes: 'almond', eyec: 'blue', mouth: 'neutral', ears: 'pearl-studs', outfit: 'turtleneck', outfitc: 'white', bg: 'sky' } },
  'Cool Hand Luke': { role: 'Mechanic', r: { sex: 0, face: 'm-rugged', skin: 'brown', hair: 'flat-top', hairc: 'black', beard: 'short', eyes: 'heavy', mouth: 'smirk', outfit: 'denim-jacket', bg: 'peach' } },
  'Falcon Fay': { role: 'Pilot', r: { sex: 1, face: 'f-oval', skin: 'tan', hair: 'pixie', hairc: 'auburn', eyes: 'narrowed', glasses: 'aviators', mouth: 'smile', outfit: 'trench-f', bg: 'blue' } },
  'Big Slick': { boss: true, role: 'High roller', r: { sex: 0, face: 'm-long', skin: 'deep', hair: 'close-curls', hairc: 'black', beard: 'short', eyes: 'side-glance', brows: 'one-raised', mouth: 'smirk', hat: 'fedora-ace', outfit: 'dinner-jacket', badge: 'aces', bg: 'felt-green' } },
  // lag
  'Bluff Bot': { role: 'Masked player', r: { sex: 0, face: 'm-oval', skin: 'medium', hair: 'short', hairc: 'black', glasses: 'sunglasses', mouth: 'smirk', hat: 'hood', outfit: 'hoodie', outfitc: 'black', bg: 'card-back' } },
  'Re-raise Rex': { role: 'Biker', r: { sex: 0, face: 'm-rugged', skin: 'tan', hair: 'long-straight-m', hairc: 'dark-brown', beard: 'long', eyes: 'narrowed', marks: 'brow-scar', mouth: 'grin', outfit: 'biker-vest', bg: 'felt-burgundy' } },
  'Wild Will': { role: 'Rugby player', r: { sex: 0, face: 'm-square', skin: 'light', hair: 'curly', hairc: 'light-red', marks: 'nose-scar', brows: 'angry', mouth: 'laugh', outfit: 'jersey', outfitc: 'green', bg: 'green' } },
  'Bluffalo': { role: 'Lumberjack', r: { sex: 0, face: 'm-square', skin: 'dark', hair: 'afro', hairc: 'black', beard: 'full', nose: 'wide', mouth: 'grin', outfit: 'plaid', bg: 'cream' } },
  'Aggro Ace': { boss: true, role: 'Lawyer', r: { sex: 1, face: 'f-slim', skin: 'brown', hair: 'asym-bob', hairc: 'black', brows: 'angry', eyes: 'narrowed', mouth: 'smirk', ears: 'hoop-left', outfit: 'blazer-scarf', badge: 'aces', bg: 'neon' } },
  // station
  'Limpin Larry': { role: 'Retiree in slippers', r: { sex: 0, face: 'm-round', skin: 'light', hair: 'bald', beard: 'short', hairc: 'white', glasses: 'round', mouth: 'smile', outfit: 'sweater-crew', outfitc: 'green', bg: 'offwhite' } },
  'Chasey Chase': { role: 'Jogger', r: { sex: 0, face: 'm-oval', skin: 'medium', hair: 'curly', hairc: 'black', eyes: 'wide', mouth: 'grin', hat: 'headphones', outfit: 'tee', outfitc: 'red', bg: 'peach' } },
  'Sticky Steve': { role: 'Beekeeper', r: { sex: 0, face: 'm-round', skin: 'tan', hair: 'mid-tucked', hairc: 'brown', beard: 'goatee', mouth: 'wavy', hat: 'panama', outfit: 'shirt-suits', bg: 'cream' } },
  'River Rat': { role: 'River fisherman', r: { sex: 0, face: 'm-long', skin: 'light', hair: 'long-curly-m', hairc: 'dark-brown', beard: 'stubble', eyes: 'side-glance', mouth: 'grin', hat: 'flat-cap', outfit: 'shirt-collar', bg: 'teal' } },
  'Lucky Luna': { boss: true, role: 'Lucky charm', r: { sex: 1, face: 'f-round', skin: 'medium', hair: 'pigtails', hairc: 'pink', marks: 'freckles', eyes: 'wide', mouth: 'smile', outfit: 'tee-scoop', outfitc: 'yellow', badge: 'dice', bg: 'peach' } },
  // maniac
  'Maniac Max': { role: 'Rally driver', r: { sex: 0, face: 'm-oval', skin: 'light', hair: 'undercut', hairc: 'blonde', eyes: 'wide', brows: 'raised', mouth: 'gritted', outfit: 'bomber', outfitc: 'red', bg: 'grey' } },
  'All-in Annie': { role: 'Biker', r: { sex: 1, face: 'f-heart', skin: 'tan', hair: 'big-curls', hairc: 'light-red', mouth: 'tongue', hat: 'bandana', outfit: 'biker-vest-f', bg: 'pink' } },
  'Botzilla': { role: 'Wrestler', r: { sex: 0, face: 'm-square', skin: 'tan', hair: 'flat-top', hairc: 'blue', eyes: 'bloodshot', brows: 'angry', marks: 'nose-scar', mouth: 'gritted', outfit: 'tee-royal-flush', bg: 'purple' } },
  'Gamble Gabe': { role: 'Gambler', r: { sex: 0, face: 'm-oval', skin: 'tan', hair: 'side-part', hairc: 'auburn', beard: 'goatee', mouth: 'gold-tooth', hat: 'visor', outfit: 'dealer-vest', badge: 'dice', bg: 'felt-burgundy' } },
  'Crazy Ivan': { boss: true, role: 'Snow bear', r: { sex: 0, face: 'm-square', skin: 'porcelain', hair: 'long-straight-m', hairc: 'light-red', beard: 'full', eyes: 'wide', brows: 'raised', mouth: 'laugh', marks: 'brow-scar', outfit: 'sweater-crew', outfitc: 'red', bg: 'white' } },
};

const _byPreset = {};
for (const p of AV_PRESETS) _byPreset[p.id] = p.recipe;

/** Recipe for a bot name, or null. */
export function botFaceRecipe(name) {
  const pid = BOT_PRESET[name];
  if (pid) return _byPreset[pid] || null;
  const rv = BOT_RIVAL[name];
  return rv ? rv.r : null;
}

/** True when the bot wears a new (unlockable) character; 'boss' for a boss. */
export function botFaceKind(name) {
  const rv = BOT_RIVAL[name];
  return rv ? (rv.boss ? 'boss' : 'rival') : (BOT_PRESET[name] ? 'studio' : null);
}

const _cache = new Map();
/** Cached data: URL of the bot's portrait (96 px), or null. */
export function botFaceUrl(name, expression) {
  const key = name + '|' + (expression || '');
  if (_cache.has(key)) return _cache.get(key);
  const r = botFaceRecipe(name);
  let url = null;
  if (r) {
    try { url = 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(avSvg(r, 96, expression ? { expression } : undefined)); } catch (e) { url = null; }
  }
  _cache.set(key, url);
  return url;
}
