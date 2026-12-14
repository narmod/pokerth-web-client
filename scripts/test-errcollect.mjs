#!/usr/bin/env node
// Deterministic tests for the inline error collector in pokerth-client.html.
// Run: node scripts/test-errcollect.mjs
//
// The collector cannot live in a module — it has to be the first script in the
// document to catch boot failures — so it is inline, and inline code is easy to
// break without noticing. This test extracts the block from the page and
// replays real events against it.
//
// The rule most worth guarding is the origin filter. A third-party script cut
// by an ad blocker or a filtering DNS is not a bug in the client: it is the
// visitor's own choice, nothing can be done about it, and one widespread
// blocker would be enough to drown the log. That is exactly what happened with
// the Cloudflare analytics beacon.
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const root = path.dirname(path.dirname(fileURLToPath(import.meta.url)));
const html = fs.readFileSync(path.join(root, 'public', 'pokerth-client.html'), 'utf8');

let fails = 0;
function ok(cond, label) {
  console.log((cond ? '  \u2713 ' : '  \u2717 ') + label);
  if (!cond) fails++;
}

const m = html.match(/\(function \(\) \{\s*var Q = window\.__pthErrQ[\s\S]*?\n\}\)\(\);/);
ok(!!m, 'the collector block is still present in pokerth-client.html');
if (!m) { console.log('\nFAIL 1'); process.exit(1); }

const ORIGIN = 'https://webclient.pokerth.net';
const listeners = {};
globalThis.window = { addEventListener: (t, f) => { listeners[t] = f; }, __pthErrFlush: null };

// ── Fake page ─────────────────────────────────────────────────────
// Everything the collector touches besides the event itself, made
// deterministic: timers are queued and fired by hand (runTimers), fetch is
// scripted (the diagnostic probe), injected elements land in `injected`.
const timers = [];
const realSetTimeout = globalThis.setTimeout;
globalThis.setTimeout = (fn, ms) => { timers.push({ fn, ms }); return timers.length; };
function runTimers() { const due = timers.splice(0); due.forEach(t => t.fn()); return due.map(t => t.ms); }
const tick = () => new Promise(r => realSetTimeout(r, 0));

const injected = [];
function element(tag, props) {
  const attrs = {}, handlers = {};
  const node = Object.assign({
    tagName: tag,
    getAttribute: (k) => (k in attrs ? attrs[k] : null),
    setAttribute: (k, v) => { attrs[k] = String(v); },
    addEventListener: (t, f) => { handlers[t] = f; },
    fire: (t) => { if (handlers[t]) handlers[t](); },
    parentNode: { appendChild: (el) => { injected.push(el); } },
  }, props || {});
  return node;
}
let reloads = 0;
const session = {};
let probe = () => Promise.resolve({ status: 200 });
globalThis.location = { origin: ORIGIN, pathname: '/', reload: () => { reloads++; } };
globalThis.document = { createElement: (t) => element(String(t).toUpperCase()), head: { appendChild: (el) => { injected.push(el); } } };
globalThis.fetch = (u, o) => probe(u, o);
globalThis.sessionStorage = { getItem: (k) => (k in session ? session[k] : null), setItem: (k, v) => { session[k] = String(v); } };
Object.defineProperty(globalThis, 'navigator', { value: { onLine: true, serviceWorker: { controller: {} } }, configurable: true });
(0, eval)(m[0]);

ok(typeof listeners.error === 'function', 'an error listener is installed');
ok(typeof listeners.unhandledrejection === 'function', 'an unhandledrejection listener is installed');

const res = (tag, url, props) => ({ target: element(tag, Object.assign(tag === 'LINK' ? { href: url } : { src: url }, props || {})) });
const q = () => window.__pthErrQ;

// ── Origin filter ─────────────────────────────────────────────────
q().length = 0;
listeners.error(res('SCRIPT', 'https://static.cloudflareinsights.com/beacon.min.js/v4513226c'));
ok(q().length === 0, 'a blocked third-party analytics script is ignored');

listeners.error(res('LINK', 'https://fonts.example.com/x.css'));
ok(q().length === 0, 'a third-party stylesheet is ignored');

listeners.error(res('SCRIPT', ORIGIN + '/modules/gone.mjs'));
ok(q().length === 1, 'one of our own scripts failing IS reported');
ok(/gone\.mjs/.test(q()[0].src), 'the reported url is the failing one');
await tick(); timers.length = 0; injected.length = 0;   // drop this case's probe / retry

// Un domaine qui commence comme le nôtre ne doit pas passer pour le nôtre.
q().length = 0;
listeners.error(res('SCRIPT', ORIGIN + '.evil.example/x.js'));
ok(q().length === 0, 'a lookalike domain prefix does not pass as same-origin');

// ── Noise floor ───────────────────────────────────────────────────
q().length = 0;
listeners.error(res('IMG', ORIGIN + '/avatars/x.png'));
ok(q().length === 0, 'a 404 avatar is not a client bug');
q().length = 0; timers.length = 0; injected.length = 0;
listeners.error(res('LINK', ORIGIN + '/via_inject_blocker.css', { rel: 'stylesheet' }));
await tick();
ok(q().length === 0 && timers.length === 0, 'the stylesheet Via Browser injects is neither reported nor retried');

// ── Injected-script noise ─────────────────────────────────────────
// Browser extensions and in-app browsers run their own code inside the page;
// their failures land in OUR error listener. None of it is a client bug.
const UC = ORIGIN + '/u.c.b.r.o.w.s.e.r/ucbrowser_script.js?UCFontSizeWebScriptDataSource=1&audio=1';
[
  ['an extension frame', { message: 'x is undefined', filename: 'chrome-extension://abc/content.js', error: { stack: 'at chrome-extension://abc/content.js:1:1' } }],
  ['an opaque cross-origin "Script error."', { message: 'Script error.', filename: '' }],
  ['a crypto-wallet injector', { message: 'TypeError: Cannot redefine property: ethereum', filename: ORIGIN + '/' }],
  ['a page-translation extension', { message: 'null is not an object', filename: ORIGIN + '/', error: { stack: 'checkInScreen@' + ORIGIN + '/:1:1' } }],
  ['the script UC Browser injects', { message: "TypeError: undefined is not an object (evaluating 'a.tagName.match')", filename: UC, error: { stack: '@' + UC + ':94:461' } }],
  ['a content script using wrappedJSObject', { message: "TypeError: undefined is not an object (evaluating 'self.wrappedJSObject[sentinel]')", filename: ORIGIN + '/', error: { stack: 'global code@' + ORIGIN + '/:54:11' } }],
  ['an iOS wallet browser emitting on window.ethereum', { message: "TypeError: undefined is not an object (evaluating 'window.ethereum.emit')", filename: ORIGIN + '/', error: { stack: 'global code@' + ORIGIN + '/:1:16' } }],
  ['an iOS wallet browser writing window.ethereum', { message: "TypeError: undefined is not an object (evaluating 'window.ethereum.selectedAddress = undefined')", filename: ORIGIN + '/', error: { stack: 'global code@' + ORIGIN + '/:1:16' } }],
  ['the Facebook/Instagram in-app browser logger', { message: 'Uncaught Error: Error invoking postMessage: Java object is gone', filename: 'iabjs://navigation_performance_logger_android', error: { stack: 'Error: Error invoking postMessage: Java object is gone\n    at sendDataToNative (iabjs://navigation_performance_logger_android:1:11722)' } }],
  ['Firefox for iOS reader-mode script', { message: "ReferenceError: Can't find variable: __firefox__", filename: ORIGIN + '/', error: { stack: 'global code@' + ORIGIN + '/:1:12' } }],
  ['Firefox for iOS reading window.__firefox__.reader', { message: "TypeError: undefined is not an object (evaluating 'window.__firefox__.reader')", filename: ORIGIN + '/', error: { stack: 'global code@' + ORIGIN + '/:1:19' } }],
  ['the script Chrome for iOS injects', { message: "ReferenceError: Can't find variable: __gCrWeb", filename: ORIGIN + '/', error: { stack: 'global code@' + ORIGIN + '/:1:9' } }],
  ['the Dark Reader extension', { message: "ReferenceError: Can't find variable: DarkReader", filename: ORIGIN + '/', error: { stack: 'global code@' + ORIGIN + '/:1:11' } }],
  ['the benign ResizeObserver loop notice', { message: 'ResizeObserver loop completed with undelivered notifications.', filename: ORIGIN + '/' }],
  ['the older ResizeObserver wording', { message: 'ResizeObserver loop limit exceeded', filename: ORIGIN + '/' }],
  ['a Safari extension (webkit-masked-url)', { message: "null is not an object (evaluating 'e.classList')", filename: '', error: { stack: 'x5@webkit-masked-url://hidden/:5678:611' } }],
  ['AdGuard extended CSS', { message: "undefined is not an object (evaluating 'n.standardSelectors')", filename: ORIGIN + '/', lineno: 17, colno: 6302 }],
  ['an Android WebView host script (processRandomSelector)', { message: 'Uncaught ReferenceError: processRandomSelector is not defined', filename: ORIGIN + '/?lang=zh', lineno: 1, colno: 1, error: { stack: 'ReferenceError: processRandomSelector is not defined\n    at <anonymous>:1:1' } }],
  ['an Android WebView host script (runCustomize)', { message: 'Uncaught ReferenceError: runCustomize is not defined', filename: ORIGIN + '/?lang=zh', lineno: 1, colno: 1 }],
  ['an Android WebView host script (insertStyle)', { message: "Uncaught TypeError: Cannot set property 'insertStyle' of undefined", filename: ORIGIN + '/?lang=zh', lineno: 1, colno: 106618 }],
  ['the Cloudflare analytics beacon', { message: "TypeError: can't access dead object", filename: 'https://static.cloudflareinsights.com/beacon.min.js/vce701823e78c4301a35b7e07294d87301792088814092', lineno: 1, colno: 220, error: { stack: 'a@https://static.cloudflareinsights.com/beacon.min.js/vce701823e78c4301a35b7e07294d87301792088814092:1:220' } }],
].forEach(([label, ev]) => {
  q().length = 0;
  listeners.error(ev);
  ok(q().length === 0, label + ' is ignored');
});
q().length = 0;
listeners.unhandledrejection({ reason: { message: "null is not an object (evaluating 'e.classList')", stack: 'x5@webkit-masked-url://hidden/:5678:611' } });
listeners.unhandledrejection({ reason: { message: "undefined is not an object (evaluating 'n.standardSelectors')", stack: '@' + ORIGIN + '/:17:6302' } });
listeners.unhandledrejection({ reason: 'Ad loaded,but response or ad data is empty, and reqId is : 462243bc05c44b8d997313eefc5ccc57' });
ok(q().length === 0, 'and their rejections (Safari extension, AdGuard, an ad SDK)');
listeners.error({ message: "ReferenceError: Can't find variable: SCDynimacBridge", filename: ORIGIN + '/', lineno: 1, colno: 16, error: { stack: 'global code@' + ORIGIN + '/:1:16' } });
listeners.unhandledrejection({ reason: { message: 'Object Not Found Matching Id:3, MethodName:update, ParamCount:4' } });
listeners.unhandledrejection({ reason: 'Object Not Found Matching Id:1, MethodName:update, ParamCount:4' });
listeners.unhandledrejection({ reason: { message: 'wallet must has at least one account' } });
ok(q().length === 0, 'the Snapchat in-app bridge, the Outlook link scanner and a wallet extension are ignored (web.14)');
listeners.error({ message: "TypeError: can't access dead object", filename: ORIGIN + '/modules/ui/remote.mjs', lineno: 35, error: { stack: 'detected@' + ORIGIN + '/modules/ui/remote.mjs:35:15' } });
ok(q().length === 1, 'the same dead-object error raised by OUR code is still reported');
[
].forEach(([label, ev]) => {
  q().length = 0;
  listeners.error(ev);
  ok(q().length === 0, label + ' is ignored');
});
q().length = 0;
listeners.unhandledrejection({ reason: { message: 'fail', stack: 'at moz-extension://abc/bg.js:2:2' } });
ok(q().length === 0, 'so is a rejection coming from an extension');
listeners.unhandledrejection({ reason: { message: 'Invalid call to runtime.sendMessage(). Tab not found.' } });
ok(q().length === 0, 'and a Safari extension messaging rejection with no stack');
listeners.error({ message: "TypeError: undefined is not an object (evaluating 'a.tagName.match')", filename: ORIGIN + '/pokerth.js', lineno: 10, error: { stack: 'x@' + ORIGIN + '/pokerth.js:10:5' } });
ok(q().length === 1, 'the same TypeError raised by OUR code is still reported');

// ── Automatic retry of our own files ──────────────────────────────
// A static tag that fails stays dead for the session, while the same URL
// usually answers a second later (CDN ↔ origin TLS bursts): the file is
// re-injected with a cache-buster, twice at most, then the page reloads once.
const FILE = ORIGIN + '/modules/i18n.mjs';
q().length = 0; timers.length = 0; injected.length = 0; reloads = 0;
window.__pthErrRetry = {}; window.__pthErrProbed = {};
listeners.error(res('SCRIPT', FILE, { type: 'module' }));
ok(q().length === 1 && q()[0].msg === 'Failed to load script', 'first failure: one journal line');
await tick();
ok(q().length === 2 && q()[1].msg === 'Load-failure probe: HTTP 200 online sw', 'the probe reports status, connectivity and service worker');
ok(String(runTimers()) === '700' && injected.length === 1, 'retry #1 is scheduled 700 ms later');
ok(injected[0].src === FILE + '?r=1' && injected[0].type === 'module' && injected[0].getAttribute('data-pth-retry') === '1',
   'it re-injects the same module with a cache-buster');
injected[0].fire('load');
ok(q().length === 3 && q()[2].msg === 'Load-failure retry #1 recovered' && q()[2].src === FILE, 'a retry that loads says so, against the original url');
ok(reloads === 0 && !session.pth_autoreload, 'no page reload while retries remain');

// Same file, nothing recovers: #1 fails → #2 (2 s) → gives up → one reload.
q().length = 0; timers.length = 0; injected.length = 0;
window.__pthErrRetry = {}; window.__pthErrProbed = {};
probe = () => Promise.reject({ name: 'TypeError' });
navigator.onLine = false; navigator.serviceWorker.controller = null;
listeners.error(res('SCRIPT', FILE, { type: 'module' }));
await tick();
ok(q()[1] && q()[1].msg === 'Load-failure probe: TypeError offline no-sw', 'a probe that cannot connect reports the network error instead');
runTimers();
listeners.error({ target: injected[0] });
ok(q().length === 2, 'a failed retry adds no line while another one is coming');
ok(String(runTimers()) === '2000' && injected[1] && injected[1].src === FILE + '?r=2', 'retry #2 follows 2 s later');
listeners.error({ target: injected[1] });
ok(q().length === 3 && q()[2].msg === 'Load-failure retry #2 failed, giving up', 'then a single "giving up" line');
ok(injected.length === 2, 'never a third attempt');
ok(session.pth_autoreload === '1' && String(timers.map(t => t.ms)) === '1800', 'retries exhausted, app not started: one reload is armed');
runTimers();
ok(reloads === 1, 'and performed');
listeners.error(res('SCRIPT', ORIGIN + '/pokerth.js'));
runTimers(); listeners.error({ target: injected[2] }); runTimers(); listeners.error({ target: injected[3] });
runTimers();
ok(reloads === 1, 'only once per session (no reload loop)');

// A stylesheet is retried too; other <link> kinds are reported, not retried.
q().length = 0; timers.length = 0; injected.length = 0; probe = () => Promise.resolve({ status: 200 });
listeners.error(res('LINK', ORIGIN + '/pokerth.css?v=3', { rel: 'stylesheet', media: 'all' }));
runTimers();
ok(injected.length === 1 && injected[0].rel === 'stylesheet' && injected[0].href === ORIGIN + '/pokerth.css?r=1' && injected[0].media === 'all',
   'a failed stylesheet is re-injected (query replaced by the cache-buster)');
injected.length = 0;
listeners.error(res('LINK', ORIGIN + '/manifest.json', { rel: 'manifest' }));
runTimers();
ok(injected.length === 0 && q().some(e => /manifest/.test(e.src)), 'a non-stylesheet <link> is reported but not retried');
await tick(); timers.length = 0;

// ── Real errors still get through ─────────────────────────────────
q().length = 0;
listeners.error({ message: 'boom', filename: 'p.js', lineno: 7, colno: 3, error: { stack: 'Error: boom\n    at f' } });
ok(q().length === 1 && q()[0].line === 7, 'a script error is reported with its position');

listeners.unhandledrejection({ reason: { message: 'nope', stack: 'Error: nope\n    at g' } });
ok(q().length === 2 && /Unhandled rejection/.test(q()[1].msg), 'an unhandled rejection is reported');

// ── Boot stall (web.263) ──────────────────────────────────────────
// A tap reached an inline App.* handler before the app existed: besides the
// error itself, one line describing the page, and the boot overlay comes back
// in its « Retry » state. Once per page, never once the app exists.
const appErr = (msg) => ({ message: msg, filename: ORIGIN + '/', lineno: 1479, colno: 146,
  error: { stack: 'ReferenceError: App is not defined\n    at HTMLSelectElement.onchange (' + ORIGIN + '/:1479:146)' } });
let stalls = 0;
window.__pthBootStall = () => { stalls++; };
q().length = 0;
listeners.error(appErr('Uncaught ReferenceError: App is not defined'));
ok(q().length === 2 && q()[0].line === 1479 && /^Boot stall: up=\d+s/.test(q()[1].msg),
   'an "App is not defined" tap is reported, followed by one Boot stall line');
ok(stalls === 1, 'and the boot overlay is brought back');
listeners.error(appErr('Uncaught ReferenceError: App is not defined'));
ok(q().length === 3 && stalls === 1, 'only once per page');
window.__pthBootStallSent = 0; window.App = {};
listeners.error(appErr('Uncaught ReferenceError: App is not defined'));
ok(stalls === 1 && !q().slice(3).some(e => /^Boot stall/.test(e.msg)), 'never once the app exists');
delete window.App; q().length = 0;
listeners.error(appErr("ReferenceError: Can't find variable: App"));
ok(stalls === 2 && q().some(e => /^Boot stall/.test(e.msg)), 'the Safari wording is recognised too');
window.__pthBootStallSent = 0; q().length = 0;
// A bare global called by an inline handler (onclick="toggleConnectOverflow(event)",
// Android · Chrome 121) is the same lost tap: the page itself raised it.
const handlerEl = (name, value) => ({ attributes: [{ name: 'class', value: 'x' }, { name, value }] });
document.querySelectorAll = () => [handlerEl('onclick', 'toggleConnectOverflow(event)'), handlerEl('onchange', 'App.setLang(this.value)')];
document.readyState = 'interactive';
listeners.error(appErr('Uncaught ReferenceError: toggleConnectOverflow is not defined'));
ok(stalls === 3 && q().length === 2 && /^Boot stall/.test(q()[1].msg),
   'a missing inline-handler global brings the overlay back too');
window.__pthBootStallSent = 0; q().length = 0;
listeners.error(appErr("ReferenceError: Can't find variable: toggleConnectOverflow"));
ok(stalls === 4, 'Safari wording for a bare global too');
window.__pthBootStallSent = 0; q().length = 0;
listeners.error({ message: 'Uncaught ReferenceError: foo is not defined', filename: ORIGIN + '/modules/x.mjs',
  lineno: 3, colno: 1, error: { stack: 'ReferenceError: foo is not defined\n    at ' + ORIGIN + '/modules/x.mjs:3:1' } });
ok(stalls === 4 && q().length === 1, 'a missing name inside one of our scripts stays a plain error');
listeners.error({ message: 'Uncaught ReferenceError: foo is not defined', filename: 'https://ads.example/x.html',
  lineno: 3, colno: 1, error: { stack: 'ReferenceError: foo is not defined' } });
ok(stalls === 4, 'so does one from another origin');
// A script the browser injects into the page reports the page as its file
// (Android 9 WebView, « processRandomSelector is not defined » at /?lang=zh:1:1
// while the page was loading): no on* attribute calls it, so no Boot stall.
const injectedErr = (name) => ({ message: 'Uncaught ReferenceError: ' + name + ' is not defined', filename: ORIGIN + '/?lang=zh',
  lineno: 1, colno: 1, error: { stack: 'ReferenceError: ' + name + ' is not defined\n    at <anonymous>:1:1' } });
q().length = 0; document.readyState = 'loading';
// (those two names are dropped as noise since web.11: two unknown ones stand in)
listeners.error(injectedErr('hostPageHelper'));
listeners.error(injectedErr('hostPageInit'));
// web.10: at line 1 of the page they are dropped as injected code altogether.
ok(stalls === 4 && q().length === 0,
   'a name no on* attribute calls (browser-injected script at line 1): not reported, no Boot stall, no overlay');
listeners.error(injectedErr('setLang'));
ok(stalls === 4, 'a name only reached as a member (App.setLang) is not a bare global of ours');
listeners.error(appErr('Uncaught ReferenceError: toggleConnectOverflow is not defined'));
ok(stalls === 5, 'while loading, a real handler name still brings the overlay back');
window.__pthBootStallSent = 0; q().length = 0; document.readyState = 'interactive';
document.querySelectorAll = () => { throw new Error('no DOM'); };
listeners.error(appErr('Uncaught ReferenceError: otherHandler is not defined'));
ok(stalls === 6, 'when the page cannot be scanned: the rule as before');
delete document.querySelectorAll; delete document.readyState;
delete window.__pthBootStall; window.__pthBootStallSent = 0;

// ── Poisoned module graph (web.334) ───────────────────────────────
// A module whose IMPORT failed stays dead for the page (the browser keeps the
// failure in its module map), so the two in-page retries cannot help even
// though the probe answers 200. With the app present, the old reload never ran.
const giveUp = (url, props) => {
  window.__pthErrRetry = {}; window.__pthErrProbed = {}; timers.length = 0; injected.length = 0;
  listeners.error(res('SCRIPT', url, props || { type: 'module' }));
  runTimers(); listeners.error({ target: injected[0] });
  runTimers(); listeners.error({ target: injected[1] });
};
const SEAT = ORIGIN + '/modules/game/seat-render.mjs';
let banners = 0;
window.__pthReloadBanner = () => { banners++; };
window.App = {}; navigator.onLine = true; reloads = 0; q().length = 0;
giveUp(SEAT);
ok(session.pth_graphreload === '1' && q().some(e => e.msg === 'Module graph: reloading' && e.src === SEAT),
   'module retries exhausted with the app present, before any connect: one reload is armed');
runTimers();
ok(reloads === 1 && banners === 0, 'and performed');
q().length = 0;
giveUp(ORIGIN + '/modules/ui/forumnews.mjs'); runTimers();
ok(reloads === 1 && banners === 1 && q().some(e => e.msg === 'Module graph: reload offered'),
   'a second time in the same tab session: the banner offers it instead (no reload loop)');
q().length = 0;
giveUp(ORIGIN + '/modules/guide/index.mjs'); runTimers();
ok(banners === 1 && !q().some(e => /^Module graph/.test(e.msg)), 'offered once per page');
window.__pthGraphBanner = 0; delete session.pth_graphreload; window._swReadyOnce = true; q().length = 0;
giveUp(SEAT); runTimers();
ok(reloads === 1 && banners === 2 && !session.pth_graphreload, 'once connected, the session is never cut: banner only');
window.__pthGraphBanner = 0; window._swReadyOnce = false; q().length = 0;
giveUp(ORIGIN + '/chat-emotes.js', {}); runTimers();
ok(reloads === 1 && banners === 2 && !q().some(e => /^Module graph/.test(e.msg)), 'a classic script is not a module graph: nothing');
navigator.onLine = false;
giveUp(SEAT); runTimers();
ok(reloads === 1 && banners === 2, 'offline: nothing (a reload would not help)');
navigator.onLine = true;
delete window.App; delete window.__pthReloadBanner; delete window._swReadyOnce; window.__pthGraphBanner = 0;
await tick(); timers.length = 0;

// ── web.10: userscripts, injected head code, truncated modules ────
[
  ['a userscript manager (GM_info)', { message: "ReferenceError: Can't find variable: GM_info", filename: ORIGIN + '/?lang=zh', lineno: 71, colno: 16, error: { stack: '@' + ORIGIN + '/:71:16' } }],
  ['the iOS Userscripts app', { message: 'Error: Expired userscript document', filename: ORIGIN + '/?lang=zh', lineno: 1, colno: 154 }],
  ['Quark injecting on line 2 of the page', { message: "TypeError: null is not an object (evaluating 'c.getAttribute')", filename: ORIGIN + '/', lineno: 2, colno: 169 }],
  ['Safari probing document.body on line 1', { message: "TypeError: null is not an object (evaluating 'document.body.scrollHeight')", filename: ORIGIN + '/', lineno: 1, colno: 54 }],
  ['UC Browser parsing a regex on line 3', { message: 'SyntaxError: Invalid regular expression: invalid group specifier name', filename: ORIGIN + '/?lang=zh', lineno: 3, colno: 0 }],
].forEach(([label, ev]) => {
  q().length = 0;
  listeners.error(ev);
  ok(q().length === 0, label + ' is ignored');
});
q().length = 0;
listeners.error({ message: 'TypeError: x is null', filename: ORIGIN + '/', lineno: 640, colno: 3 });
ok(q().length === 1, 'an error further down the page (our inline scripts) is still reported');
q().length = 0;
listeners.error({ message: 'TypeError: x is null', filename: ORIGIN + '/modules/ui/remote.mjs', lineno: 2, colno: 3 });
ok(q().length === 1, 'line 2 of one of our modules is still reported');
{
  delete session.pth_skewreload; delete window._swReadyOnce; q().length = 0; timers.length = 0;
  const before = reloads;
  listeners.error({ message: 'SyntaxError: Unexpected end of script', filename: ORIGIN + '/modules/lang/en.mjs', lineno: 208, colno: 0 });
  runTimers();
  ok(reloads === before + 1 && session.pth_skewreload === '1', 'a module cut short on the way reloads once, like a version skew');
  listeners.error({ message: 'SyntaxError: Unexpected end of script', filename: ORIGIN + '/modules/lang/en.mjs', lineno: 208, colno: 0 });
  runTimers();
  ok(reloads === before + 1, 'and only once per session');
  delete session.pth_skewreload; timers.length = 0;
  listeners.error({ message: 'SyntaxError: Unexpected end of input', filename: ORIGIN + '/', lineno: 900, colno: 0 });
  runTimers();
  ok(reloads === before + 1, 'not for the page itself');
  q().length = 0; timers.length = 0;
}

// ── web.17: a version skew drops the stale code caches before reloading ──
{
  const names = ['pokerth-v2.1.11-web.140', 'pokerth-v2.1.12-web.17', 'pokerth-share', 'other-cache'];
  const deleted = [];
  const mock = { keys: () => Promise.resolve(names.slice()), delete: (k) => { deleted.push(k); return Promise.resolve(true); } };
  window.caches = mock; globalThis.caches = mock;
  delete session.pth_skewreload; delete window._swReadyOnce; q().length = 0; timers.length = 0;
  const before = reloads;
  listeners.error({ message: "SyntaxError: The requested module '../ui/misc.mjs' does not provide an export named '_waitingSeat'", filename: ORIGIN + '/modules/net/hidden-lobby.mjs', lineno: 17, colno: 10 });
  await tick(); await tick();
  ok(deleted.length === 4 - 2 && deleted.includes('pokerth-v2.1.11-web.140') && deleted.includes('pokerth-v2.1.12-web.17'),
     'build unknown yet: every pokerth-v cache is dropped');
  ok(!deleted.includes('pokerth-share') && !deleted.includes('other-cache'), 'the share park and foreign caches are kept');
  runTimers();
  ok(reloads === before + 1 && q().some(e => e.msg === 'Module skew: reloading'), 'then the page reloads once');
  deleted.length = 0; delete session.pth_skewreload; timers.length = 0;
  window.BUILD_VERSION = '2.1.12-web.17';
  listeners.error({ message: "SyntaxError: Importing binding name '_waitingSeat' is not found.", filename: '', lineno: 0, colno: 0 });
  await tick(); await tick();
  ok(deleted.length === 1 && deleted[0] === 'pokerth-v2.1.11-web.140', 'build known: its own cache is kept');
  deleted.length = 0; delete session.pth_skewreload; timers.length = 0; window._swReadyOnce = true;
  listeners.error({ message: "SyntaxError: Importing binding name '_waitingSeat' is not found.", filename: '', lineno: 0, colno: 0 });
  await tick(); await tick();
  ok(deleted.length === 0, 'once connected: no purge');
  delete window.caches; delete globalThis.caches; delete window.BUILD_VERSION; delete window._swReadyOnce;
  delete session.pth_skewreload; q().length = 0; timers.length = 0;
}

// ── Queue ceiling ─────────────────────────────────────────────────
// Une page qui part en boucle ne doit pas faire gonfler la file sans fin.
q().length = 0;
for (let i = 0; i < 60; i++) listeners.error({ message: 'e' + i, filename: 'p.js', lineno: i, colno: 0 });
ok(q().length === 20, 'the queue is capped at 20 entries');

console.log(fails ? '\nFAIL ' + fails : '\nALL OK');
process.exit(fails ? 1 : 0);
