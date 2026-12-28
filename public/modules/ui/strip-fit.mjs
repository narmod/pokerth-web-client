// The middle of the status bar (blinds, spectators) stays in the middle, but
// never over the amounts on the left or the hand on the right (upstream
// fe0ee5a0, ebab2a5a). Without enough room between them it moves aside, then
// gets tighter, at last the labels « Total: » / « Bets: » go: the amounts keep
// their place and colour. On the smallest screens the number of the game goes
// too (the details of the table have it).
const STEPS = ['', 'strip-tight', 'strip-tight strip-bare', 'strip-tight strip-bare strip-min'];
let bar = null, mid = null, left = null, right = null;

/** Offset from the middle so that a block of width w lies in [from, to]; null = no room. */
export function shift(center, w, from, to) {
  if (to - from < w) return null;
  return Math.min(Math.max(center, from + w / 2), to - w / 2) - center;
}

function fit() {
  if (!bar || !bar.offsetWidth) return;
  const set = (s) => { bar.classList.remove('strip-tight', 'strip-bare', 'strip-min'); if (s) bar.classList.add(...s.split(' ')); };
  mid.style.removeProperty('--mid-dx');
  if (getComputedStyle(mid).position !== 'absolute') { set(''); return; }
  const b = bar.getBoundingClientRect();
  let dx = null;
  for (const s of STEPS) {
    set(s);
    const r = right.getBoundingClientRect(), hasRight = r.width > 0;
    dx = shift(b.left + b.width / 2, mid.getBoundingClientRect().width,
      left.getBoundingClientRect().right + 5, (hasRight ? r.left : b.right) - 5);
    if (dx != null) break;
  }
  if (dx) mid.style.setProperty('--mid-dx', Math.round(dx) + 'px');
}

function init() {
  bar = document.getElementById('pot-strip');
  mid = bar && bar.querySelector('.gsb-mid');
  left = bar && bar.querySelector('.gsb-left');
  right = bar && bar.querySelector('.gsb-right');
  if (!mid || !left || !right || typeof ResizeObserver !== 'function') { bar = null; return; }
  const ro = new ResizeObserver(fit);
  for (const e of [bar, mid, left, right]) ro.observe(e);
}
if (typeof document !== 'undefined' && document.getElementById) {
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init); else init();
}
