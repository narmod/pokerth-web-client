#!/usr/bin/env node
// Prepared bet (GameActionBar.qml raiseAmount, upstream 760b4098): the amount
// chosen before my turn stays when the opponents act, is played by a ticked
// raise, and goes with a new round; a raise above it unticks the button.
// Also: the actions in the game log follow the poker terms option (55fb53ea).
// Run: node scripts/test-prepared-bet-browser.mjs
import assert from 'node:assert/strict';
import { startServer, createReporter, openTable, runPlan, turnTo, dealTurn, ME } from './lib/mobile-harness.mjs';

const MATRIX = [{ name: 'Desktop Chrome', family: 'android', engine: 'chromium' }, { name: 'Pixel 7', family: 'android' }];
const { server, base } = await startServer();
const reporter = createReporter();
const check = reporter.check;

await runPlan('Prepared bet (browser)', reporter, async (browser, name, descriptor) => {
  const context = await browser.newContext(descriptor);
  await context.addInitScript(() => localStorage.setItem('pth_log_interval', '0'));
  const page = await context.newPage(); const errors = [];
  page.on('pageerror', (e) => errors.push(e.message));
  const st = () => page.evaluate(() => ({ v: +document.getElementById('raise-amt').value, pre: window.PthState._preAction, prep: window.PthState._prepBet, sent: window.__fx.socket.sent.length, preview: !!document.querySelector('#g-actions .actions-preview') }));
  // pid, action, total bet, money, highest set, minimum raise
  const act = (pid, a, bet, money, high, min) => page.evaluate((x) => { const f = window.__fx; f.socket.receive(f.envelope(f.MSG.T.PlayersActionDone, 45, [[1, 0, f.GAME], [2, 0, x[0]], [3, 0, 1], [4, 0, x[1]], [5, 0, x[2]], [6, 0, x[3]], [7, 0, x[4]], [8, 0, x[5]]])); }, [pid, a, bet, money, high, min]);
  const set = (v) => page.evaluate((x) => { const s = document.getElementById('raise-slider'); s.value = x; s.dispatchEvent(new Event('input', { bubbles: true })); }, v);
  try {
    await openTable(page, base, { seats: 5, turn: 'other' }); await page.waitForTimeout(900);
    await check('before my turn: slider, quick bets and field can be used', async () => {
      const pe = await page.evaluate(() => ['#raise-slider', '#raise-amt', '#g-actions .btn-pct'].map((s) => getComputedStyle(document.querySelector(s)).pointerEvents));
      assert.deepEqual(pe, ['auto', 'auto', 'auto']);
      await set(500); assert.equal((await st()).v, 500);
    });
    await check('it stays when opponents act, and a ticked raise too', async () => {
      await page.evaluate(() => window.App.armPreAction('raise'));
      await act(50, 2, 0, 3000, 0, 20); await turnTo(page, 51); await page.waitForTimeout(150);
      await act(51, 4, 100, 2900, 100, 100); await page.waitForTimeout(150);
      const s = await st(); assert.equal(s.preview, true); assert.equal(s.v, 500); assert.equal(s.pre, 'raise');
    });
    await check('a raise above it unticks the button, the amount moves to the new minimum', async () => {
      await act(52, 5, 600, 2400, 600, 500); await page.waitForTimeout(150);
      const s = await st(); assert.equal(s.pre, ''); assert.ok(s.v > 500, 'v=' + s.v);
    });
    await check('a new round starts at the minimum', async () => {
      await dealTurn(page, 20); await page.waitForTimeout(700);
      const s = await st(); assert.equal(s.prep, 0); assert.ok(s.v < 500, 'v=' + s.v);
    });
    await check('at my turn the ticked raise is sent with the prepared amount', async () => {
      await turnTo(page, 50); await page.waitForTimeout(150); await set(700);
      await page.evaluate(() => window.App.armPreAction('raise'));
      const before = (await st()).sent; await turnTo(page, ME); await page.waitForTimeout(900);
      const r = await page.evaluate((n) => { const f = window.__fx, P = f.Proto, d = f.socket.sent.slice(n); return d.map((x) => [...new Uint8Array(x.buffer || x)]); }, before);
      assert.equal(r.length, 1);
      const has = (a, sub) => a.some((_, i) => sub.every((b, k) => a[i + k] === b));
      assert.ok(has(r[0], [0xbc, 0x05]), 'amount 700 in the frame'); assert.equal((await st()).prep, 0);
    });
    await check('log: terms in English, or translated when the option says so', async () => {
      const last = () => page.evaluate(() => [...document.getElementById('g-log-body').children].map((e) => e.textContent).find((x) => /^Player 2: /.test(x)));
      await page.evaluate(async () => { await window.setLang('de'); }); await page.waitForTimeout(500);
      await act(50, 1, 0, 3000, 0, 20); await page.waitForTimeout(100); assert.equal(await last(), 'Player 2: Fold');
      await page.evaluate(() => window.setAdvOpt('poker_en', false)); await act(50, 1, 0, 3000, 0, 20); await page.waitForTimeout(100);
      assert.notEqual(await last(), 'Player 2: Fold'); assert.doesNotMatch(await last(), /actBadge/);
    });
    await check('no script error', async () => assert.deepEqual(errors, []));
  } finally { await context.close(); }
}, MATRIX);
server.close();
process.exit(reporter.failed ? 1 : 0);
