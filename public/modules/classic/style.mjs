// ═══════════════════════════════════════════════════════════════════
// classic/style.mjs — table style of the "Classic" table.
//
// Port of ClassicStyle (src/gui/qt6-qml/classic/cpp/classicstyle.cpp) of the
// official PokerTH client: reads the values of a widget client table style and
// publishes them as CSS custom properties on the Classic table.
// PokerTH — © the PokerTH project; Classic mode of the QML client by
// Kai Philipp (sp0ck), https://github.com/pokerth/pokerth — AGPL-3.0.
// Styles: see public/classic/ATTRIBUTION.md.
// ═══════════════════════════════════════════════════════════════════
const BASE = '/classic/table/';

// Defaults of GameTableStyleReader for values a style leaves out.
const DEFAULTS = {
  FKeyIndicatorColor: 'FFFFFF', ChanceLabelPossibleColor: '9CD500', ChanceLabelImpossibleColor: '55632F',
  ChatLogTextColor: 'F0F0F0', ChatLogBgColor: '1D3B00',
  ChatLogScrollBarBorderColor: '104600', ChatLogScrollBarBgColor: '135000',
  ChatLogScrollBarHandleBorderColor: '1B7200', ChatLogScrollBarHandleBgColor: '176400',
  LogWinnerMainPotColor: 'FFFF00', LogWinnerSidePotColor: 'FFFFCC',
  LogPlayerSitsOutColor: 'FF6633', LogNewGameAdminColor: '69FF33',
  TabWidgetBorderColor: '286400', TabWidgetBgColor: '145300', TabWidgetTextColor: '99D500',
  MenuBgColor: '145300', MenuTextColor: '99D500',
  BreakLobbyButtonBgColor: '145300', BreakLobbyButtonTextColor: '99D500',
  BreakLobbyButtonBgDisabledColor: '145300', BreakLobbyButtonTextDisabledColor: '486F3E',
  BreakLobbyButtonBgBlinkColor: '6E9E00', BreakLobbyButtonTextBlinkColor: '000000',
  PlayerCashTextColor: 'FFFF00', PlayerBetTextColor: 'FFFF00', PlayerNickTextColor: 'F0F0F0',
  BoardBigTextColor: '669900', BoardSmallTextColor: '669900', SpeedTextColor: '99D500',
  BetInputTextColor: 'F0F0F0', BetInputBgColor: '1D3B00',
  BetInputDisabledTextColor: '6D7B5F', BetInputDisabledBgColor: '316300',
  FoldButtonTextColor: 'F0F0F0', FoldButtonCheckableTextColor: 'F0F0F0',
  CheckCallButtonTextColor: 'F0F0F0', CheckCallButtonCheckableTextColor: 'F0F0F0',
  BetRaiseButtonTextColor: 'F0F0F0', BetRaiseButtonCheckableTextColor: 'F0F0F0',
  AllInButtonTextColor: 'F0F0F0', AllInButtonCheckableTextColor: 'F0F0F0',
  ShowMyCardsButtonTextColor: 'F0F0F0',
  BetSpeedSliderGrooveBgColor: '145300', BetSpeedSliderGrooveBorderColor: '286400',
  BetSpeedSliderHandleBgColor: '99D500', BetSpeedSliderHandleBorderColor: '286400',
  RatingStarsColor: 'FFD700', PlayerInfoHintTextColor: 'FFFF00', ChatLogTextSize: '11',
};

export function normalizeStyle(raw) {
  const st = Object.assign({}, DEFAULTS);
  for (const k of Object.keys(raw || {})) {
    const v = raw[k];
    // an unreadable colour keeps the default one
    if (v === '' || v == null || (/Color$/.test(k) && !/^[0-9a-f]{6}$/i.test(v))) continue;
    st[k] = v;
  }
  return st;
}

// image-set(…2x) support: twins drawn by Real-ESRGAN ship next to the 1x
// pictures ("<name>@2x.webp", web-only). The 2x descriptor HALVES the
// intrinsic size, so every rule that draws at intrinsic size (buttons,
// pucks, card sprites — classic.css sets no background-size) keeps its 1x
// geometry while the rasteriser gets double the pixels: sharp on 2K/4K
// screens and retina laptops alike. Styles opt in with Assets2x=1 in our
// style.json, written only once every picture has its twin.
export const IMGSET = (() => {
  try { return typeof CSS !== 'undefined' && !!CSS.supports && CSS.supports('background-image', 'image-set(url("a.webp") 2x)'); }
  catch (e) { return false; }
})();
export const pic2x = (base, v) => 'image-set(url("' + base + String(v).replace(/\.webp$/i, '@2x.webp') + '") 2x)';

// { css custom property: value } — colours as #rrggbb, pictures as url().
export function styleVars(st, base) {
  const out = {};
  const hi = IMGSET && String(st.Assets2x) === '1';
  for (const k of Object.keys(st)) {
    const v = String(st[k]);
    if (/Color$/.test(k) && /^[0-9a-f]{6}$/i.test(v)) out['--c-' + k] = '#' + v;
    else if (/^[\w./-]+\.webp$/i.test(v)) out['--c-' + k] = hi ? pic2x(base, v) : 'url("' + base + v + '")';
  }
  const px = parseInt(st.ChatLogTextSize, 10);
  out['--c-logpx'] = (px >= 6 && px <= 24 ? px : 11) + 'px';
  return out;
}

// The gallery JSONs were served with max-age=86400 until web.10: a returning
// player could keep a style.json from BEFORE the 2x art for a whole day —
// danuxi looked pixelated while a never-visited variant, fetched fresh, was
// clean (report by ollika, /diag at web.9). Versioning the URL skips every
// stale copy the moment the client updates; the server now also serves
// .json with no-cache for everyone else.
const VQ = () => { try { return 'v=' + encodeURIComponent(window.BUILD_VERSION || '0'); } catch (e) { return 'v=0'; } };

// Catalogue of the gallery (public/classic/styles.json).
let cat = null;
export async function catalogue() {
  if (!cat) { const r = await fetch('/classic/styles.json?' + VQ()); if (!r.ok) throw new Error('styles.json: HTTP ' + r.status); cat = await r.json(); }
  return cat;
}
export const pickOf = (list, id) => list.find((x) => x.id === id) || list[0];

export async function loadStyle(name) {
  const dir = BASE + encodeURIComponent(name) + '/';
  const r = await fetch(dir + 'style.json?' + VQ());
  if (!r.ok) throw new Error('style ' + name + ': HTTP ' + r.status);
  const st = normalizeStyle(await r.json());
  st._name = name; st._base = dir;
  st._fixed = String(st.IfFixedWindowSize) === '1';
  return st;
}
