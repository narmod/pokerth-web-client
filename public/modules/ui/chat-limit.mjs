// The chat lines take 128 BYTES of UTF-8, the server's limit (MSG.fitChat).
// maxlength counts UTF-16 units: a line in Cyrillic, Greek or Arabic or with
// emojis went past it and lost its end when it was sent, without a word. Now the
// field stops accepting there, like the official client.
const MAX = 128;
const enc = new TextEncoder();
const bytes = (s) => enc.encode(s).length;

/** What does not fit goes where the caret is: the characters just typed or pasted. */
export function fitAt(text, caret) {
  if (bytes(text) <= MAX) return { text, caret };
  const before = Array.from(text.slice(0, caret)), tail = text.slice(caret);
  while (before.length && bytes(before.join('') + tail) > MAX) before.pop();
  const b = before.join('');
  let after = Array.from(tail);
  while (after.length && bytes(b + after.join('')) > MAX) after.pop();
  return { text: b + after.join(''), caret: b.length };
}

function limit(inp) {
  if (bytes(inp.value) <= MAX) return;
  const at = inp.selectionStart == null ? inp.value.length : inp.selectionStart;
  const r = fitAt(inp.value, at);
  inp.value = r.text;
  try { inp.setSelectionRange(r.caret, r.caret); } catch (e) {}
}

if (typeof document !== 'undefined' && document.addEventListener) {
  const is = (e) => e.target && (e.target.id === 'chat-in' || e.target.id === 'g-chat-in');
  // capture: before the listeners that read the field. Not while an input method
  // is composing: changing the field would break the word off.
  document.addEventListener('input', (e) => { if (is(e) && !(/** @type {InputEvent} */ (e).isComposing)) limit(/** @type {HTMLInputElement} */ (e.target)); }, true);
  document.addEventListener('compositionend', (e) => { if (is(e)) limit(/** @type {HTMLInputElement} */ (e.target)); }, true);
}
