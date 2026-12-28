#!/usr/bin/env node
// modules/ui/chat-limit.mjs (128 bytes while typing) and modules/ui/strip-fit.mjs
// (place of the blinds badge). Run: node scripts/test-field-limits.mjs
const { fitAt } = await import('../public/modules/ui/chat-limit.mjs');
const { shift } = await import('../public/modules/ui/strip-fit.mjs');
let n = 0, fail = 0;
const ok = (c, m) => { n++; if (!c) { fail++; console.error('  ✗', m); } else console.log('  ✓', m); };
const bytes = (s) => new TextEncoder().encode(s).length;
let r = fitAt('a'.repeat(128), 128);
ok(r.text.length === 128, '128 letters fit');
r = fitAt('Я'.repeat(65), 65);
ok(r.text === 'Я'.repeat(64) && r.caret === 64, 'Cyrillic: 64 characters');
r = fitAt('😀'.repeat(33), 66);
ok(r.text === '😀'.repeat(32) && bytes(r.text) === 128, 'an emoji is never split');
r = fitAt('abX' + 'c'.repeat(126), 3);
ok(r.text === 'ab' + 'c'.repeat(126) && r.caret === 2, 'typed in the middle: the new character goes, not the end of the line');
r = fitAt('x' + 'é'.repeat(100), 1);
ok(bytes(r.text) <= 128, 'a text set by a script is cut at the end');
ok(shift(160, 80, 70, 250) === 0, 'room in the middle: no shift');
ok(shift(160, 80, 130, 250) === 10 && shift(160, 80, 70, 190) === -10, 'moves aside, not further than needed');
ok(shift(160, 80, 130, 200) === null, 'no room');
console.log(fail ? `\n${fail}/${n} FAILED` : `\n${n}/${n} OK`);
process.exit(fail ? 1 : 0);
