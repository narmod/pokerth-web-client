#!/usr/bin/env node
// Connection loss in the middle of a hand, in real browser engines (phone
// profiles). The socket is a fixture, so the link can be cut and brought back
// at will - what a phone does when it leaves Wi-Fi for 4G.
//
//   A · the link dies on my turn, comes back at the first retry:
//       the table STAYS on screen (no jump to the lobby or the login), a
//       "reconnecting" notice appears on the table, translated, inside the
//       screen, says the seat is kept and counts down, the action bar is greyed
//       out and inert (nothing can be sent); one retry, to the same
//       URL (a rebind, never a fresh login that would kill the seat); the hand
//       goes on over the new socket, the notice goes away, the action bar is
//       live and my click leaves on the NEW socket.
//   B · the network stays down: six attempts with a growing delay (5 s, then
//       6 · 12 · 24 · 30 · 30 s) and NOT ONE MORE (hammering the server gets the
//       IP blocked), the counter reads n/6 from the first to the last, then
//       back to the login screen with a translated error - never a frozen table.
//   C · I leave on purpose: no reconnection is attempted.
//   D · the link comes back on MY turn and the server says nothing more (it is
//       waiting for me): the action bar is live as soon as the socket is open,
//       and the notice does not stay over the cards for my whole thinking time.
//   F · the game server restarts (proxy close 4504): its own notice, retries
//       every 20 s ± 5 s past the 6 attempts, back with the server.
//   G · the game server stays down 30 min: login screen + its own message.
//   H · the device is offline: its own notice, rebind once the network is back.
//   I · lobby, no seat, page hidden (a sleeping laptop that wakes for a moment,
//       claude/ANALYSE_LOGS_2026-12-08.md): the link dies, the network comes
//       back, nothing reconnects while hidden; shown again → ONE rebind.
//       Hidden at a TABLE: the usual retry after 5 s, unchanged.
//
// Timers are driven with Playwright's clock (the real delays add up to ~110 s).
// Run:  node scripts/test-reconnect-browser.mjs   (npm run test:reconnect-browser)
import assert from 'node:assert/strict';
import { startServer, createReporter, shot, openTable, settle, runPlan, ME, GAME } from './lib/mobile-harness.mjs';

const PHONES = [
  { name: 'iPhone 15', family: 'ios' },
  { name: 'Pixel 7', family: 'android' },
  { name: 'Galaxy A55 landscape', family: 'android' },
];
const { server, base } = await startServer();
const reporter = createReporter();
const check = reporter.check;

const snap = (page) => page.evaluate(() => {
  const vis = (e) => { if (!e) return false; const c = getComputedStyle(e), r = e.getBoundingClientRect(); return c.display !== 'none' && c.visibility !== 'hidden' && parseFloat(c.opacity) > 0.05 && r.width > 1 && r.height > 1; };
  const rect = (e) => { const r = e.getBoundingClientRect(); return { left: r.left, top: r.top, right: r.right, bottom: r.bottom }; };
  const pill = document.getElementById('g-conn-pill'), bar = document.getElementById('reconnect-banner');
  const note = vis(pill) ? pill : (bar && bar.classList.contains('visible') && vis(bar) ? bar : null);
  const WS = window.WebSocket;
  return { screen: (document.querySelector('.screen.active') || {}).id, seats: document.querySelectorAll('#g-seats .seat:not(.seat-ghost)').length,
    myCards: [...document.querySelectorAll('#g-seats .seat.me .pk[data-c]')].map((c) => Number(c.getAttribute('data-c'))),
    note: note ? { where: note.id, text: note.innerText.replace(/\s+/g, ' ').trim(), ...rect(note) } : null, vw: innerWidth, vh: innerHeight,
    actions: [...document.querySelectorAll('.act-buttons-row .btn-action')].filter((b) => vis(b) && !b.disabled).length,
    inert: (function () { const g = document.querySelector('#s-game .my-zone .action-grid'); if (!g) return null; const c = getComputedStyle(g); return c.pointerEvents === 'none' && parseFloat(c.opacity) < 0.7; })(),
    sockets: WS.count || 0, url: WS.instance && WS.instance.url, sent: WS.instance ? WS.instance.sent.length : 0, open: !!(WS.instance && WS.instance.readyState === 1),
    status: ((document.querySelector('#s-connect .status, #status, .conn-status') || {}).textContent || '').trim(),
    keys: ['reconnIn', 'reconnInProgress', 'reauthBanner', 'reconnSeatKept', 'reconnFailed'].filter((k) => typeof window.t === 'function' && window.t(k) === k) };
});
async function fresh(browser, descriptor) {
  const context = await browser.newContext({ ...descriptor, serviceWorkers: 'block' });
  const page = await context.newPage();
  const errors = [];
  page.on('pageerror', (e) => errors.push(String(e && e.message || e)));
  page.on('dialog', (d) => d.dismiss().catch(() => {}));
  await openTable(page, base, { seats: 6, board: 'flop', turn: 'me' });
  await page.locator('#s-game.active .act-buttons-row .btn-action').first().waitFor();
  await page.clock.install();
  return { context, page, errors };
}
async function freshLobby(browser, descriptor) {
  const context = await browser.newContext({ ...descriptor, serviceWorkers: 'block' });
  const page = await context.newPage();
  const errors = [];
  page.on('pageerror', (e) => errors.push(String(e && e.message || e)));
  page.on('dialog', (d) => d.dismiss().catch(() => {}));
  await openTable(page, base, { seats: 6, stopAt: 'lobby' });
  await page.locator('#s-lobby.active').waitFor();
  await page.clock.install();
  return { context, page, errors };
}
// Page visibility as the browser reports it (background tab, sleeping screen).
const setHidden = (page, hidden) => page.evaluate((h) => {
  Object.defineProperty(document, 'visibilityState', { configurable: true, get: () => (h ? 'hidden' : 'visible') });
  Object.defineProperty(document, 'hidden', { configurable: true, get: () => h });
  document.dispatchEvent(new Event('visibilitychange'));
}, hidden);
const tick = async (page, ms) => { await page.clock.runFor(ms); await page.waitForTimeout(300); };   // fake time for the app's timers, a little real time for CSS fades

async function runDevice(browser, name, descriptor) {
  // ── A · link lost on my turn, back at the first retry ───────────────────
  {
    const { context, page, errors } = await fresh(browser, descriptor);
    try {
      const before = await snap(page);
      await page.evaluate(() => window.WebSocket.instance.drop());
      await tick(page, 300);
      const lost = await snap(page);
      await shot(page, name, 'reconnect-a1-lost');
      await check('A link lost: the table stays, a translated notice appears on it and keeps the seat', async () => {
        assert.deepEqual(before.keys, [], 'reconnection strings missing from the catalogue: ' + before.keys.join(' '));
        assert.equal(lost.screen, 's-game', `the app jumped to ${lost.screen}`);
        assert.equal(lost.seats, before.seats); assert.deepEqual(lost.myCards, before.myCards);
        assert.ok(lost.note, 'no reconnection notice is shown');
        assert.ok(lost.note.left >= -1 && lost.note.right <= lost.vw + 1 && lost.note.top >= -1 && lost.note.bottom <= lost.vh + 1, `notice leaves the screen: ${JSON.stringify(lost.note)}`);
        assert.match(lost.note.text, /5\s*s/, `no 5 s countdown in "${lost.note.text}"`);
        assert.match(lost.note.text, /1\s*\/\s*6/, `attempt counter is not 1/6 in "${lost.note.text}"`);
        assert.equal(lost.sockets, before.sockets, 'a new socket was opened at once (no back-off)');
        assert.equal(before.inert, false, 'the action bar is greyed out before any loss');
        assert.equal(lost.inert, true, 'the action bar still looks live although nothing can be sent');
      });
      await tick(page, 5200);
      const back = await snap(page);
      await check('A retry after 5 s: ONE new socket, same URL (rebind, not a fresh login)', async () => {
        assert.equal(back.sockets, before.sockets + 1, `${back.sockets - before.sockets} sockets opened`);
        const strip = (u) => String(u || '').replace(/([?&])fresh=1(&|$)/, '$1').replace(/[?&]$/, '');
        assert.equal(strip(back.url), strip(before.url), `the retry goes to another URL: ${back.url} (session: ${before.url})`);
        assert.ok(!/fresh=1/.test(back.url || ''), 'the retry asks the proxy for a FRESH session: the seat would be lost');
        assert.ok(back.open);
        assert.equal(back.inert, false, 'the action bar stays greyed out although the socket is open again');
      });
      // the proxy re-attached the upstream: the hand simply goes on
      await page.evaluate(({ ME, GAME }) => { const f = window.__fx, s = window.WebSocket.instance, opp = f.ids[1];
        const frame = (payload) => { const b = new ArrayBuffer(4 + payload.byteLength); new DataView(b).setUint32(0, payload.byteLength, false); new Uint8Array(b).set(payload, 4); s.onmessage({ data: b, target: s }); };
        frame(f.envelope(f.MSG.T.PlayersActionDone, 45, [[1, 0, GAME], [2, 0, opp], [3, 0, 1], [4, 0, 4], [5, 0, 100], [6, 0, 2880], [7, 0, 100], [8, 0, 100]]));
        frame(f.envelope(f.MSG.T.PlayersTurn, 42, [[1, 0, GAME], [2, 0, ME], [3, 0, 1]])); }, { ME, GAME });
      await tick(page, 2500);
      const live = await snap(page);
      await shot(page, name, 'reconnect-a2-back');
      await check('A back: notice gone, same table, action bar live, my click leaves on the new socket', async () => {
        assert.equal(live.note, null, `notice still shown: "${live.note && live.note.text}"`);
        assert.equal(live.screen, 's-game'); assert.equal(live.seats, before.seats); assert.deepEqual(live.myCards, before.myCards);
        assert.ok(live.actions >= 2, 'action bar is not live after the reconnection');
        assert.equal(live.inert, false, 'the action bar stays greyed out after the reconnection');
        await page.locator('.act-buttons-row .btn-action').first().tap();
        await tick(page, 300);
        const after = await snap(page);
        assert.ok(after.sent > live.sent, 'my action was not sent on the new socket');
      });
      await check('A: no JavaScript error', async () => assert.equal(errors.length, 0, errors.join(' | ')));
    } catch (error) { reporter.fail('A aborted', String(error && error.message || error).split('\n')[0]); await shot(page, name, 'reconnect-a-aborted'); }
    finally { await context.close(); }
  }
  // ── D · the link comes back on MY turn and the server has nothing to say ──
  {
    const { context, page, errors } = await fresh(browser, descriptor);
    try {
      await page.evaluate(() => window.WebSocket.instance.drop());
      await tick(page, 5300);                        // retry -> socket open, the proxy re-attached the session
      const opened = await snap(page);
      await check('D back on my turn, silent server: the action bar is live as soon as the socket is open', async () => {
        assert.ok(opened.open, 'the retry socket is not open');
        assert.equal(opened.inert, false, 'the action bar is still greyed out although the link is back - my thinking time is running');
        assert.ok(opened.actions >= 2);
      });
      await tick(page, 11000);                       // nothing arrives: the server is waiting for me
      const quiet = await snap(page);
      await check('D the notice does not stay over the cards for the whole of my turn', async () => {
        assert.equal(quiet.note, null, `the notice is still shown 11 s after the link came back: "${quiet.note && quiet.note.text}"`);
        const sentBefore = quiet.sent;
        await page.locator('.act-buttons-row .btn-action').first().tap(); await tick(page, 300);
        assert.ok((await snap(page)).sent > sentBefore, 'my action was not sent');
      });
      await check('D: no JavaScript error', async () => assert.equal(errors.length, 0, errors.join(' | ')));
    } catch (error) { reporter.fail('D aborted', String(error && error.message || error).split('\n')[0]); }
    finally { await context.close(); }
  }
  // ── E · forced rebind (wake from sleep / dead socket): AFK reset keeps working ──
  // connect({preserve:true}) rebinds to the SAME authenticated server session:
  // no Announce, no InitAck. It used to clear S._wasAuthenticated, so no
  // ResetTimeout ever left again and the player was AFK-kicked 21 min later,
  // warning popup and OK click included (sp0ck 20/10/2026, BBC game 802).
  {
    const { context, page, errors } = await fresh(browser, descriptor);
    try {
      const before = await snap(page);
      await page.evaluate(() => window._forceReconnect('test: wake from sleep'));
      await tick(page, 600);
      const back = await snap(page);
      await check('E forced rebind: one new socket, not a fresh login, session still authenticated', async () => {
        assert.equal(back.sockets, before.sockets + 1, `${back.sockets - before.sockets} sockets opened`);
        assert.ok(back.open, 'the rebind socket is not open');
        assert.ok(!/fresh=1/.test(back.url || ''), 'the rebind asks the proxy for a FRESH session');
        assert.equal(await page.evaluate(() => !!window.PthState._wasAuthenticated), true,
          'the session lost its authenticated flag on a transparent rebind');
      });
      // A timeout warning arrives; the player taps: ResetTimeout must leave on the new socket.
      await page.evaluate(() => { window.PthState._afkWarned = true; });
      const sentBefore = (await snap(page)).sent;
      await page.locator('.act-buttons-row .btn-action').first().tap();
      await tick(page, 300);
      const hasReset = await page.evaluate((from) => window.WebSocket.instance.sent.slice(from).some((f) => {
        const b = new Uint8Array(f instanceof ArrayBuffer ? f : f.buffer || f);
        const p = b.length >= 4 ? b.subarray(4) : b;   // 4-byte length prefix (proxy mode)
        return p.length === 5 && p[0] === 0x08 && p[1] === 0x44 && p[2] === 0xaa && p[3] === 0x04 && p[4] === 0x00;
      }), sentBefore);
      await check('E after the rebind, real input still sends ResetTimeout', async () => {
        assert.ok(hasReset, 'no ResetTimeoutMessage left on the rebound socket: the player would be AFK-kicked');
      });
      await check('E: no JavaScript error', async () => assert.equal(errors.length, 0, errors.join(' | ')));
    } catch (error) { reporter.fail('E aborted', String(error && error.message || error).split('\n')[0]); }
    finally { await context.close(); }
  }
  // ── B · the network stays down ──────────────────────────────────────────
  {
    const { context, page, errors } = await fresh(browser, descriptor);
    try {
      const before = await snap(page);
      await page.evaluate(() => { window.__fxRefuse = true; window.WebSocket.instance.drop(); });
      const seen = [];
      for (const ms of [5300, 6300, 12300, 24300, 30300, 30300, 90000]) { await tick(page, ms); const s = await snap(page); seen.push({ sockets: s.sockets - before.sockets, screen: s.screen, note: s.note && s.note.text }); }
      const end = await snap(page);
      await shot(page, name, 'reconnect-b-gave-up');
      await check('B network down: six attempts with a growing delay and no more, counter n/6 throughout, then the login screen with a translated error', async () => {
        assert.deepEqual(seen.map((x) => x.sockets), [1, 2, 3, 4, 5, 6, 6], 'attempts over time: ' + JSON.stringify(seen.map((x) => [x.sockets, x.note])));
        seen.filter((x) => x.note && /\d\s*\/\s*\d/.test(x.note)).forEach((x) => assert.match(x.note, /\d\s*\/\s*6/, `counter not out of 6: "${x.note}"`));
        assert.equal(end.screen, 's-connect', `the app is stuck on ${end.screen}`);
        assert.equal(end.note, null, 'the reconnection notice is still shown on the login screen');
        const msg = await page.evaluate(() => { const want = window.t('reconnFailed', { n: 6 }); const m = document.getElementById('conn-lost-modal'), r = m && m.getBoundingClientRect();
          return { want, found: document.body.innerText.includes(want), modal: !!m && getComputedStyle(m).display !== 'none' && r.width > 10, translated: want !== 'reconnFailed' }; });
        assert.ok(msg.translated && msg.found && msg.modal, `the player is thrown out of his table without a word: "${msg.want}" is not shown (${JSON.stringify(msg)})`);
      });
      await check('B: no JavaScript error', async () => assert.equal(errors.length, 0, errors.join(' | ')));
    } catch (error) { reporter.fail('B aborted', String(error && error.message || error).split('\n')[0]); await shot(page, name, 'reconnect-b-aborted'); }
    finally { await context.close(); }
  }
  // ── F · the game server restarts (proxy close 4504) ─────────────────────
  //   the notice says the server is down and the player's connection works,
  //   the retries keep coming every 20 s ± 5 s well past the 6 attempts, the
  //   attempt counter never shows, and the table comes back with the server.
  {
    const { context, page, errors } = await fresh(browser, descriptor);
    try {
      const before = await snap(page);
      await page.evaluate(() => { window.__fxRefuse = 4504; window.WebSocket.instance.drop(); });
      await tick(page, 5300);                       // the usual first retry meets the 4504
      const down = await snap(page);
      await shot(page, name, 'reconnect-f1-server-down');
      const want = await page.evaluate(() => window.t('srvDownBanner', { s: 0 }).split('—')[0].trim());
      await tick(page, 10 * 60 * 1000);             // ten minutes later: still waiting
      const later = await snap(page);
      await check('F server down: its own notice, no n/6 counter, still retrying after 10 min', async () => {
        assert.ok(down.note, 'no notice while the game server is down');
        assert.ok(want && want !== 'srvDownBanner' && down.note.text.includes(want), `the notice does not say the server is down: "${down.note.text}"`);
        assert.ok(!/\d\s*\/\s*6/.test(down.note.text), `attempt counter shown: "${down.note.text}"`);
        assert.equal(later.screen, 's-game', `gave up after 10 min: ${later.screen}`);
        const tries = later.sockets - down.sockets;
        assert.ok(tries >= 24 && tries <= 40, `retries in 10 min: ${tries} (expected one every 20 s ± 5 s)`);
        assert.ok(later.note && later.note.text.includes(want));
      });
      await page.evaluate(() => { window.__fxRefuse = false; });
      await tick(page, 26000);
      const back = await snap(page);
      await check('F server back: one more rebind, socket open, the notice changes', async () => {
        assert.ok(back.open, 'the socket is not open once the server is back');
        assert.ok(!/fresh=1/.test(back.url || ''), 'the retry asks the proxy for a FRESH session');
        assert.ok(!back.note || !back.note.text.includes(want), `the server-down notice stays: "${back.note && back.note.text}"`);
      });
      await check('F: no JavaScript error', async () => assert.equal(errors.length, 0, errors.join(' | ')));
    } catch (error) { reporter.fail('F aborted', String(error && error.message || error).split('\n')[0]); await shot(page, name, 'reconnect-f-aborted'); }
    finally { await context.close(); }
  }
  // ── G · the game server stays down for 30 min ───────────────────────────
  {
    const { context, page, errors } = await fresh(browser, descriptor);
    try {
      await page.evaluate(() => { window.__fxRefuse = 4504; window.WebSocket.instance.drop(); });
      await tick(page, 5300);
      for (let i = 0; i < 4; i++) await tick(page, 8 * 60 * 1000);
      const end = await snap(page);
      await check('G server down 30 min: back to the login screen with its own translated message', async () => {
        assert.equal(end.screen, 's-connect', `still waiting after 32 min: ${end.screen}`);
        const msg = await page.evaluate(() => { const want = window.t('srvDownGaveUp'); const m = document.getElementById('conn-lost-modal');
          return { want, found: document.body.innerText.includes(want), modal: !!m && getComputedStyle(m).display !== 'none' }; });
        assert.ok(msg.want !== 'srvDownGaveUp' && msg.found && msg.modal, JSON.stringify(msg));
      });
      await check('G: no JavaScript error', async () => assert.equal(errors.length, 0, errors.join(' | ')));
    } catch (error) { reporter.fail('G aborted', String(error && error.message || error).split('\n')[0]); }
    finally { await context.close(); }
  }
  // ── H · the device is offline ───────────────────────────────────────────
  {
    const { context, page, errors } = await fresh(browser, descriptor);
    try {
      const before = await snap(page);
      await context.setOffline(true);
      await page.evaluate(() => { window.__fxRefuse = true; window.WebSocket.instance.drop(); });
      await tick(page, 5 * 60 * 1000);
      const off = await snap(page);
      const want = await page.evaluate(() => window.t('netOfflineBanner').split('—')[0].trim());
      await check('H offline: its own notice, the table stays, at most one safety try a minute', async () => {
        assert.equal(off.screen, 's-game', `gave up while offline: ${off.screen}`);
        assert.ok(off.note && want !== 'netOfflineBanner' && off.note.text.includes(want), `notice: "${off.note && off.note.text}"`);
        assert.ok(off.sockets - before.sockets <= 6, `${off.sockets - before.sockets} sockets in 5 min while offline`);
      });
      await page.evaluate(() => { window.__fxRefuse = false; });
      await context.setOffline(false);
      await tick(page, 4000);
      const on = await snap(page);
      await check('H network back: rebind within a few seconds', async () => {
        assert.ok(on.open, 'no socket open after the network came back');
        assert.ok(!/fresh=1/.test(on.url || ''));
      });
      await check('H: no JavaScript error', async () => assert.equal(errors.length, 0, errors.join(' | ')));
    } catch (error) { reporter.fail('H aborted', String(error && error.message || error).split('\n')[0]); }
    finally { await context.close(); }
  }
  // ── I · hidden page: lobby waits, table unchanged ───────────────────────
  {
    const { context, page, errors } = await freshLobby(browser, descriptor);
    try {
      const before = await snap(page);
      await setHidden(page, true);
      await page.evaluate(() => window.WebSocket.instance.drop());
      await tick(page, 6000);
      await page.evaluate(() => { window.dispatchEvent(new Event('online')); window.dispatchEvent(new Event('focus')); window.dispatchEvent(new Event('pageshow')); });
      await tick(page, 120000);
      const hidden = await snap(page);
      await check('I hidden lobby: no reconnection while hidden, even when the network comes back', async () => {
        assert.equal(hidden.sockets, before.sockets, `${hidden.sockets - before.sockets} sockets opened while hidden`);
        assert.equal(hidden.screen, 's-lobby');
      });
      await setHidden(page, false);
      await tick(page, 3000);
      const shown = await snap(page);
      await check('I shown again: ONE rebind, not a fresh login', async () => {
        assert.equal(shown.sockets, before.sockets + 1, `${shown.sockets - before.sockets} sockets opened`);
        assert.ok(shown.url && !/[?&]fresh=1/.test(shown.url), 'fresh login: ' + shown.url);
      });
      await check('I: no JavaScript error', async () => assert.equal(errors.length, 0, errors.join(' | ')));
    } catch (error) { reporter.fail('I aborted', String(error && error.message || error).split('\n')[0]); }
    finally { await context.close(); }
  }
  {
    const { context, page, errors } = await fresh(browser, descriptor);
    try {
      const before = await snap(page);
      await setHidden(page, true);
      await page.evaluate(() => window.WebSocket.instance.drop());
      await tick(page, 5300);
      const s = await snap(page);
      await check('I hidden at the table: the usual retry after 5 s', async () => {
        assert.equal(s.sockets, before.sockets + 1, `${s.sockets - before.sockets} sockets opened`);
        assert.equal(s.screen, 's-game');
      });
      await check('I table: no JavaScript error', async () => assert.equal(errors.length, 0, errors.join(' | ')));
    } catch (error) { reporter.fail('I table aborted', String(error && error.message || error).split('\n')[0]); }
    finally { await context.close(); }
  }
  // ── C · leaving on purpose ──────────────────────────────────────────────
  {
    const { context, page, errors } = await fresh(browser, descriptor);
    try {
      const before = await snap(page);
      await page.evaluate(() => { window.PthState._intentionalDisconnect = true; window.WebSocket.instance.close(); });
      await tick(page, 40000);
      const s = await snap(page);
      await check('C leaving on purpose: no notice, no reconnection attempt', async () => {
        assert.equal(s.sockets, before.sockets, 'a socket was reopened after a voluntary disconnect');
        assert.equal(s.note, null);
      });
      await check('C: no JavaScript error', async () => assert.equal(errors.length, 0, errors.join(' | ')));
    } catch (error) { reporter.fail('C aborted', String(error && error.message || error).split('\n')[0]); }
    finally { await context.close(); }
  }
}

const code = await runPlan('test-reconnect-browser', reporter, runDevice, PHONES, 15);
server.close();
process.exit(code);
