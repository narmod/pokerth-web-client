#!/usr/bin/env node
// Classic table (modules/classic) in a real browser, on a network table: it is
// drawn from the same state, its buttons press the modern action bar, and
// switching it off gives the modern table back untouched.
//
// Run:  node scripts/test-classic-browser.mjs     (npm run test:classic-browser)
// Env:  PTH_DEVICES / PTH_ENGINE (see harness).
import assert from 'node:assert/strict';
import { startServer, createReporter, openTable, enterTable, runPlan, turnTo, dealTurn, ME } from './lib/mobile-harness.mjs';

const MATRIX = [{ name: 'Desktop Chrome', family: 'android', engine: 'chromium' }];
const { server, base } = await startServer();
const reporter = createReporter();
const check = reporter.check;

await runPlan('Classic table (browser)', reporter, async (browser, name, descriptor) => {
  const context = await browser.newContext({ ...descriptor, viewport: { width: 1280, height: 800 } });
  await context.addInitScript(() => {
    localStorage.setItem('pth_classic_mode', '1');
    // headless Firefox on a machine without a mouse answers « no hover » and « no
    // pointer at all », which turns the TV remote mode on (ui/remote.mjs)
    const mm = window.matchMedia.bind(window), q = '(hover: hover) and (pointer: fine)';
    window.__hover = mm(q).matches; window.matchMedia = (x) => mm(x === q ? 'all' : x === '(any-pointer: none)' ? 'not all' : x);
  });
  const page = await context.newPage();
  const errors = [];
  page.on('pageerror', (e) => errors.push(e.message));
  const cap = (sel) => page.locator('#cls-table ' + sel + ' .l').textContent();
  const sent = () => page.evaluate(() => window.__fx.socket.sent.length);
  const act = async (sel) => { const a = await sent(); await page.locator('#cls-table ' + sel).click(); await page.waitForTimeout(250); return (await sent()) - a; };
  try {
    await openTable(page, base, { seats: 10, stopAt: 'lobby' });
    console.log('  hover and fine pointer: ' + await page.evaluate(() => window.__hover));
    await page.locator('#cls-games').waitFor();
    await check('lobby: sortable game table, players, chat and info side by side', async () => {
      await page.evaluate(() => { const f = window.__fx, P = f.Proto;
        [[401, 'Zeta', 1, 4, 0, 15], [402, 'Alpha', 1, 3, 1, 20], [403, 'Beta', 2, 1, 0, 10]].forEach(([id, name, mode, type, priv, to]) => f.socket.receive(f.envelope(f.MSG.T.GameListNew, 14,
          [[1, 0, id], [2, 0, mode], [3, 0, priv], [4, 0, 50], [5, 0, 50], [6, 2, P.encode([[1, 2, name], [2, 0, type], [3, 0, 10], [4, 0, 1], [5, 0, 7], [10, 0, 5], [11, 0, to], [12, 0, 10], [13, 0, 5000]])]]))); });
      await page.waitForTimeout(300);
      const names = () => page.evaluate(() => [...document.querySelectorAll('#cls-games td.c0')].map((e) => e.textContent));
      const up = await names(); assert.deepEqual(up, up.slice().sort()); assert.equal(up.length, 4);
      await page.locator('#cls-games th.c0 button').click(); await page.waitForTimeout(100);
      assert.deepEqual(await names(), up.slice().reverse());
      const box = await page.evaluate(() => Object.fromEntries(['players-panel', 'cls-games', 'lobby-chat-panel', 'lobby-gameinfo'].map((id) => { const r = document.getElementById(id).getBoundingClientRect(); return [id, [r.left, r.top, r.right, r.bottom, r.width * r.height]]; })));
      assert.ok(box['players-panel'][2] <= box['cls-games'][0] && box['cls-games'][2] <= box['lobby-gameinfo'][0] && box['cls-games'][3] <= box['lobby-chat-panel'][1]);
      for (const k of Object.keys(box)) assert.ok(box[k][4] > 20000 && box[k][3] <= 801 && box[k][2] <= 1281, k);
    });
    await check('lobby: a click shows the game, the keyboard moves, a double click joins', async () => {
      await page.locator('#cls-games tr[data-gid="403"]').click(); await page.waitForTimeout(150);
      assert.equal(await page.locator('#lobby-foot-spec').isVisible(), true); assert.equal(await page.locator('#lobby-foot-join').isVisible(), false);
      await page.locator('#cls-games tr[data-gid="401"]').click(); await page.waitForTimeout(150);
      assert.equal(await page.locator('#lobby-foot-join').isVisible(), true);
      await page.locator('#cls-games').press('ArrowDown'); await page.waitForTimeout(200);
      assert.notEqual(await page.evaluate(() => window.PthState._selectedGame), 401);
      const a = await sent(); await page.locator('#cls-games tr[data-gid="401"]').dblclick(); await page.waitForTimeout(300);
      assert.ok((await sent()) > a);
    });
    await check('lobby: the menu of the right button offers the actions of the player', async () => {
      await page.locator('#players-list-body .pl-row').nth(3).click({ button: 'right' });
      assert.ok(await page.locator('#cls-lmenu button').count() >= 3);
      await page.keyboard.press('Escape'); assert.equal(await page.locator('#cls-lmenu').count(), 0);
    });
    await check('lobby: the Spectators tab follows the server', async () => {
      await page.evaluate(() => { const f = window.__fx; f.socket.receive(f.envelope(f.MSG.T.GameListSpectatorJoined, 79, [[1, 0, 403], [2, 0, 52]])); });
      await page.locator('#cls-games tr[data-gid="403"]').click(); await page.waitForTimeout(150);
      const tab = page.locator('.cls-tabs button').nth(1);
      assert.match(await tab.textContent(), /\(1\)/); await tab.click();
      assert.match(await page.locator('.cls-spec').textContent(), /Player 4/);
      await page.evaluate(() => { const f = window.__fx; f.socket.receive(f.envelope(f.MSG.T.GameListSpectatorLeft, 80, [[1, 0, 403], [2, 0, 52]])); }); await page.waitForTimeout(150);
      assert.match(await page.locator('.cls-tabs button').nth(1).textContent(), /\(0\)/); assert.equal(await page.locator('.cls-spec').isVisible(), true);
    });
    await check('lobby: only a server admin may close a game, after a question', async () => {
      const row = page.locator('#cls-games tr[data-gid="403"]');
      await row.click({ button: 'right' }); assert.equal(await page.locator('#cls-lmenu button').count(), 1); await page.keyboard.press('Escape');
      await page.evaluate(() => { window.PthState._playerRights[window.PthState.myId] = 3; });
      await row.click({ button: 'right' }); await page.locator('#cls-lmenu button').nth(1).click();
      const a = await sent(); await page.locator('#cls-ask button').nth(1).click(); assert.equal(await sent(), a);
      await row.click({ button: 'right' }); await page.locator('#cls-lmenu button').nth(1).click(); await page.locator('#cls-ask button.yes').click(); await page.waitForTimeout(100);
      const f = await page.evaluate(() => { const d = window.__fx.socket.sent.at(-1); return [...new Uint8Array(d.buffer || d)]; });
      assert.equal(await sent(), a + 1); assert.ok(f.join().endsWith('8,74,218,4,3,8,147,3'), f.join());
      await page.evaluate(() => { window.PthState._playerRights[window.PthState.myId] = 2; });
    });
    await check('lobby: while waiting only the game admin may kick, not in a ranking game, after a question', async () => {
      const kicks = (admin, type) => page.evaluate(([ad, ty]) => {
        const P = window.PthState, old = { gId: P.gId, amGameAdmin: P.amGameAdmin, _gameStarted: P._gameStarted, seatData: P.seatData, type: P.games[401].type };
        Object.assign(P, { gId: 401, amGameAdmin: ad, _gameStarted: false, seatData: { [P.myId]: {}, 51: {} } }); P.games[401].type = ty;
        window.renderGameInfoPanel(401); const b = [...document.querySelectorAll('#lobby-gameinfo .lgi-kick')], n = b.length; let q = 0;
        if (n) { b[0].click(); q = +(document.getElementById('kick-confirm-modal').style.display === 'flex' && window._pendingKickPid === 51); window.App.cancelKickConfirm(); }
        P.games[401].type = old.type; delete old.type; Object.assign(P, old); window.renderGameInfoPanel(null); return [n, q];
      }, [admin, type]);
      assert.deepEqual([await kicks(true, 1), await kicks(false, 1), await kicks(true, 4)], [[1, 1], [0, 0], [0, 0]]);
    });
    await check('lobby: a full game counts down to its start, the start button blinks, a seated player has a stats menu, flags name the country', async () => {
      const r = await page.evaluate(async () => {
        const P = window.PthState, old = { gId: P.gId, _gameStarted: P._gameStarted, seatData: P.seatData, amGameAdmin: P.amGameAdmin, _currentLoginMode: P._currentLoginMode }, mx = P.games[401].maxPlayers, ty = P.games[401].type;
        const shot = () => new Promise((ok) => setTimeout(() => { const c = document.getElementById('cls-count'); const z = (e) => +getComputedStyle(e).zIndex || 0; ok(c && c.offsetParent && z(c) > z(document.getElementById('lobby-gameinfo')) ? c.querySelector('b').textContent : ''); }, 60));
        P.games[401].maxPlayers = 2; P.games[401].type = 1; Object.assign(P, { gId: 401, _gameStarted: false, amGameAdmin: true, _currentLoginMode: 'auth', seatData: { 51: {} } }); window.renderGameInfoPanel(401);
        const out = [await shot(), !!document.querySelector('.wp-btn-start.wp-full')];
        const row = document.querySelector('#lobby-gameinfo .lgi-prow[data-pid="51"]'); row.dispatchEvent(new MouseEvent('contextmenu', { bubbles: true, cancelable: true, clientX: 300, clientY: 300 }));
        out.push(document.querySelectorAll('#cls-lmenu button').length); document.dispatchEvent(new KeyboardEvent('keydown', { key: 'Escape', bubbles: true }));
        P.seatData = { [P.myId]: {} }; window.renderGameInfoPanel(401); out.push(await shot(), !!document.querySelector('.wp-full'));
        P.seatData = { [P.myId]: {}, 51: {} }; P._currentLoginMode = 'lan'; window.renderGameInfoPanel(401); out.push(await shot());
        P.games[401].maxPlayers = mx; P.games[401].type = ty; Object.assign(P, old); window.renderGameInfoPanel(null); return out;
      });
      assert.equal(JSON.stringify(r), '["6",true,1,"",false,""]');
      const f = await page.evaluate(() => { const e = document.querySelector('.pl-flag[title]'); return e ? e.title.length : -1; }); assert.ok(f === -1 || f > 2);
    });
    await check('windows: settings open and close, the mailbox lists a single conversation', async () => {
      const shown = (id) => page.evaluate((i) => { const e = document.getElementById(i); return getComputedStyle(e).display !== 'none'; }, id);
      await page.evaluate(() => window.toggleAdvancedOptions()); assert.equal(await shown('adv-modal'), true);
      await page.evaluate(() => window.toggleAdvancedOptions()); assert.equal(await shown('adv-modal'), false);
      await page.evaluate(() => window.openPmModal('Player 3')); await page.waitForTimeout(300);
      assert.equal(await shown('pm-modal'), true); assert.match(await page.locator('#pm-partners').textContent(), /Player 3/); await page.evaluate(() => window.closePmModal());
    });
    await enterTable(page, { seats: 10, turn: 'me' });
    await page.locator('#cls-table').waitFor();
    await page.waitForTimeout(2600);

    await check('ten seats with names, my cards, the flop, four captions', async () => {
      const r = await page.evaluate(() => ({ names: [...document.querySelectorAll('#cls-table .cname')].map((e) => e.textContent),
        modern: getComputedStyle(document.querySelector('#s-game > .header')).visibility,
        board: [...document.querySelectorAll('#cls-table .chold .cc')].filter((e) => e.style.display !== 'none').length,
        own: [...document.querySelectorAll('#cls-table .own .cc')].filter((e) => e.style.display !== 'none').length }));
      assert.equal(r.names[0], 'MobileTester'); assert.equal(r.names.filter(Boolean).length, 10);
      assert.equal(r.modern, 'hidden'); assert.equal(r.board, 3); assert.equal(r.own, 2);
      assert.equal(await cap('.c3'), 'Fold'); assert.equal(await cap('.c2'), 'Check'); assert.match(await cap('.c1'), /^Bet \$/); assert.equal(await cap('.callin'), 'All-In');
    });
    await check('everything is inside the window, nothing covers a button', async () => {
      const bad = await page.evaluate(() => [...document.querySelectorAll('#cls-table .cbtn, #cls-table .cseat, #cls-table .ctool, #cls-table .cbet')].filter((e) => {
        const r = e.getBoundingClientRect(); if (!r.width) return false;
        if (r.left < -1 || r.top < 18 || r.right > innerWidth + 1 || r.bottom > innerHeight + 1) return true;
        if (!e.matches('.cbtn,.cbet')) return false;
        const h = document.elementFromPoint(r.left + r.width / 2, r.top + r.height / 2); return !(h && e.contains(h));
      }).map((e) => e.className));
      assert.deepEqual(bad, []);
    });
    await check('the bet field, the pot buttons and the wheel follow the modern bar', async () => {
      await page.locator('#cls-bet').fill('300');
      await page.waitForTimeout(120);
      assert.equal(await page.evaluate(() => document.getElementById('raise-amt').value), '300');
      assert.match(await cap('.c1'), /300/);
      await page.locator('#cls-table .csl').first().hover(); await page.mouse.wheel(0, -120); await page.waitForTimeout(150);
      assert.equal(await page.locator('#cls-bet').inputValue(), '310');
      await page.locator('#cls-bet').press('Escape');
      await page.locator('#cls-table .cpct').nth(2).click(); await page.waitForTimeout(150);
      assert.equal(await page.locator('#cls-bet').inputValue(), await page.evaluate(() => document.getElementById('raise-amt').value));
    });
    await check('Check sends one action, the bar goes back to pre-actions', async () => {
      assert.equal(await act('.c2'), 1);
      await turnTo(page, 51); await page.waitForTimeout(250);
      assert.equal(await page.locator('#cls-table .cseat[data-pid="51"]').evaluate((e) => /Active/.test(e.style.backgroundImage) && !/Inactive/.test(e.style.backgroundImage)), true);
    });
    await check('before my turn a button is ticked, a second click takes it back', async () => {
      await dealTurn(page, 20); await turnTo(page, 50); await page.waitForTimeout(300);
      assert.equal(await act('.c3'), 0);
      assert.equal(await page.locator('#cls-table .c3').evaluate((e) => e.classList.contains('on')), true);
      assert.equal(await act('.c3'), 0);
      assert.equal(await page.locator('#cls-table .c3').evaluate((e) => e.classList.contains('on')), false);
      await page.waitForTimeout(900);
      assert.equal(await page.evaluate(() => [...document.querySelectorAll('#cls-table .chold .cc')].filter((e) => e.style.display !== 'none').length), 4);
    });
    await check('F1 acts as in the official client', async () => {
      // with « focus the bet field » the field has the focus at my turn, never otherwise
      await turnTo(page, 50); await page.evaluate(() => document.activeElement.blur()); await turnTo(page, ME); await page.waitForTimeout(250);
      const foc = () => page.evaluate(() => document.activeElement.id); assert.notEqual(await foc(), 'cls-bet');
      await page.evaluate(() => localStorage.setItem('pth_focus_bet', '1'));
      await turnTo(page, 50); await page.waitForTimeout(150); await turnTo(page, ME); await page.waitForTimeout(250); assert.equal(await foc(), 'cls-bet');
      const a = await sent(); await page.keyboard.press('F1'); await page.waitForTimeout(200);
      assert.equal((await sent()) - a, 1);
    });
    await check('log: newest line at the bottom, a reader is left where he is', async () => {
      await page.evaluate(() => { localStorage.setItem('pth_log_interval', '0'); for (let i = 0; i < 60; i++) window.logAction('line ' + i, true); });
      await page.waitForTimeout(150);
      const last = await page.evaluate(() => { const l = document.getElementById('g-log-body'), f = l.children[0]; const r = f.getBoundingClientRect(), b = l.getBoundingClientRect(); return [f.textContent, r.bottom <= b.bottom + 1 && r.top > b.top]; });
      assert.deepEqual(last, ['line 59', true]);
      const top = () => page.evaluate(() => { const l = document.getElementById('g-log-body'), b = l.getBoundingClientRect(); return [...l.children].reverse().find((c) => { const r = c.getBoundingClientRect(); return r.bottom > b.top + 2; })?.textContent; });
      await page.evaluate(() => { document.getElementById('g-log-body').scrollTop = -300; }); await page.waitForTimeout(120);
      const before = await top(); await page.evaluate(() => { window.logAction('new a', true); window.logAction('new b', true); }); await page.waitForTimeout(120);
      assert.ok(before); assert.equal(await top(), before);
    });
    await check('chat: sent from the tool box', async () => {
      const a = await sent(); await page.locator('#cls-table #g-chat-in').fill('hello'); await page.locator('#cls-table #g-chat-in').press('Enter'); await page.waitForTimeout(200);
      assert.equal((await sent()) - a, 1);
    });
    await check('the note editor and the seat menu open from a seat', async () => {
      await page.locator('#cls-table .cseat[data-pid="51"] .cstars button').nth(3).click(); await page.waitForTimeout(120);
      assert.equal(await page.locator('#cls-table .cseat[data-pid="51"] .cstars').textContent(), '★★★★☆');
      await page.locator('#cls-table .cseat[data-pid="51"] .cav').click({ button: 'right' }); await page.waitForTimeout(150);
      assert.equal(await page.evaluate(() => { const m = [...document.querySelectorAll('[data-ctx-i]')][0]; return !!m && m.getBoundingClientRect().width > 0; }), true);
      await page.keyboard.press('Escape');
    });
    await check('the « i » opens the note in the left tool box, Save keeps it', async () => {
      await page.evaluate(async () => { (await import('/modules/notes/index.mjs')).notes.set('Player 3', { note: 'bluffs' }); window.renderSeats(); }); await page.waitForTimeout(200);
      await page.locator('#cls-table .cseat[data-pid="51"] .ctip').click();
      assert.equal(await page.locator('#cls-table .cnote textarea').inputValue(), 'bluffs');
      await page.locator('#cls-table .cnote textarea').fill('folds'); await page.locator('#cls-table .cnote button').click(); await page.waitForTimeout(150);
      assert.equal(await page.locator('#cls-table .cseat[data-pid="51"] .ctip').getAttribute('title'), 'folds');
    });
    await check('spectators are counted, the slowest speed follows the server', async () => {
      assert.equal(await page.locator('#cls-table .cspec').isVisible(), false);
      await page.evaluate(() => { window.PthState._specPids.add(51); window.renderSeats(); }); await page.waitForTimeout(150);
      assert.equal((await page.locator('#cls-table .cspec').textContent()).trim(), '1');
      assert.equal(await page.locator('#cls-table .csp').getAttribute('min'), '7');      // 12 - 5 s
    });
    await check('another table and deck from the gallery, at the running table', async () => {
      const css = (v) => page.evaluate((k) => document.getElementById('cls-table').style.getPropertyValue(k), v);
      for (const [kind, id, v] of [['tables', 'danuxi1', '--c-Table'], ['decks', 'bella_union', '--c-deck']]) {
        await page.evaluate((k) => window._clsPick(k), kind);
        await page.locator('#cls-pick .pg button').filter({ has: page.locator(`img[src*="/${id}/"]`) }).click(); await page.waitForTimeout(400);
        await page.keyboard.press('Escape'); await page.waitForTimeout(100);
        assert.match(await css(v), new RegExp('/' + id + '/')); assert.equal(await page.locator('#cls-pick').count(), 0);
      }
    });
    await check('Advanced options, Style: the Classic styles, applied to the running table', async () => {
      await page.evaluate(() => { window.openAdvancedOptions(); document.querySelector('.adv-cat[data-cat="style"]').click(); });
      const g = page.locator('#adv-theme-host .cls-pane .pg button'); await g.first().waitFor();
      assert.equal(await g.count(), 24); assert.equal(await page.locator('#adv-theme-host .cls-modern .tp-row').first().isVisible(), false);
      await g.filter({ has: page.locator('img[src*="/golden_palms/"]') }).click(); await page.waitForTimeout(400);
      assert.match(await page.evaluate(() => document.getElementById('cls-table').style.getPropertyValue('--c-Table')), /golden_palms/);
      await page.evaluate(() => window.closeAdvancedOptions());
    });
    await check('card backs: the deck\'s own, those of the official client, the imported picture', async () => {
      const src = () => page.evaluate(() => getComputedStyle(document.querySelector('#cls-table .ccb')).backgroundImage);
      const pick = async (n) => {
        await page.evaluate(() => window._clsPick('backs')); await page.locator('#cls-pick .pg button').nth(n).click(); await page.waitForTimeout(300);
        await page.keyboard.press('Escape'); await page.waitForTimeout(100);
      };
      await page.evaluate(() => localStorage.setItem('pth_cardback_img', 'data:image/png;base64,iVBORw0KGgo='));
      // image-set(…@2x.webp 2x) since the 2x art (the 1x url stays the
      // fallback for browsers without image-set)
      await pick(2); assert.match(await src(), /\/classic\/back\/mile_high_club(@2x)?\.webp/);
      await pick(4); assert.match(await src(), /data:image\/png/);
      await pick(0); assert.match(await src(), /\/classic\/cards\/bella_union\/deck(@2x)?\.webp/);
    });
    await check('Ctrl keys of the View menu; copy and « select all » stay in a text field', async () => {
      const tab = (s, i) => page.evaluate(([q, n]) => { const b = document.querySelector('#cls-table .' + q); return !b.classList.contains('off') && b.querySelectorAll('.ctt')[n].classList.contains('on'); }, [s, i]);
      await page.evaluate(() => { document.activeElement && document.activeElement.blur(); getSelection().removeAllRanges(); });
      const leave = await page.evaluate(() => { window.__left = 0; const o = window.App.confirmLeaveGame; window.App.confirmLeaveGame = () => { window.__left++; }; return !!o; }); assert.ok(leave);
      for (const [k, s, i] of [['h', 'left', 0], ['a', 'right', 1], ['c', 'right', 2], ['l', 'right', 0]]) {
        if (await tab(s, i)) await page.keyboard.press('Control+' + k);
        await page.keyboard.press('Control+' + k); assert.equal(await tab(s, i), true, k + ' shows');
      }
      await page.keyboard.press('Control+x'); assert.equal(await page.evaluate(() => window.__left), 1);
      await page.locator('#cls-bet').evaluate((e) => { e.disabled = false; e.focus(); });
      await page.keyboard.press('Control+a'); await page.keyboard.press('Control+x');
      assert.deepEqual([await tab('right', 0), await page.evaluate(() => window.__left)], [true, 1]);
    });
    await check('options of the seats and the chat: ignored avatar, reactions, bet focus, tool boxes, a player who left', async () => {
      await page.evaluate(() => { window.PthState._specPids.clear(); });
      const seat = (n) => page.evaluate((k) => { const s = document.querySelectorAll('#cls-table .cseat[data-pid]')[k]; return [s.querySelector('.cav img').style.visibility, s.className, s.querySelector('.cname').textContent, s.dataset.pid]; }, n);
      const [vis, , nick, pid] = await seat(1); assert.equal(typeof vis, 'string');
      await page.evaluate((n) => { window.__ign = window._isIgnored; window._isIgnored = (x) => x === n; window.renderSeats(); }, nick); await page.waitForTimeout(150);
      assert.equal((await seat(1))[0], 'hidden');
      await page.evaluate(() => { window._isIgnored = window.__ign; window.setReactMuted(true); window.renderSeats(); }); await page.waitForTimeout(150);
      assert.equal(await page.locator('.cls-react').isVisible(), false);
      await page.evaluate((p) => { window.setReactMuted(false); const d = window.PthState.seatData[p]; d.gone = true; d.active = false; window.renderSeats(); }, +pid); await page.waitForTimeout(200);
      const left = await seat(1); assert.match(left[1], /faded/); assert.match(left[1], /left/); assert.equal(left[2], nick);
      await page.evaluate(() => { document.activeElement.blur(); getSelection().removeAllRanges(); }); const hid = () => page.evaluate(() => localStorage.getItem('pth_classic_right'));
      await page.keyboard.press('Control+l'); if (await hid() !== '0') await page.keyboard.press('Control+l');
      assert.equal(await hid(), '0'); await page.keyboard.press('Control+l'); assert.equal(await hid(), '1');
    });
    await check('nicks lead to pokerth.net, the chat tab focuses its line, a lost connection is said', async () => {
      const L = () => page.evaluate(() => [...document.querySelectorAll('#cls-table .cseat[data-pid] .cname a')].map((a) => a.getAttribute('href')));
      const set = (m, ty) => page.evaluate(([a, b]) => { const P = window.PthState; P._currentLoginMode = a; (P.games[P.gId] = P.games[P.gId] || { name: 'T & 1' }).type = b; window.renderSeats(); }, [m, ty]);
      const mode = await page.evaluate(() => window.PthState._currentLoginMode);
      await set('lan', 1); await page.waitForTimeout(150);
      await page.evaluate(() => document.querySelectorAll('#cls-table .cname a').forEach((a) => a.removeAttribute('href'))); await page.evaluate(() => window.renderSeats()); await page.waitForTimeout(150);
      assert.ok((await L()).every((h) => h === null), 'none on another server');
      await set('auth', 1); await page.waitForTimeout(150); assert.match((await L())[0], /redirect_user_profile\.php\?nick=./);
      await page.evaluate(() => document.querySelectorAll('#cls-table .cname a').forEach((a) => a.removeAttribute('href')));
      await set('auth', 4); await page.waitForTimeout(150); const h = (await L())[0]; assert.match(h, /tableview=1&nick1=.+&nick2=.+&table=/); assert.ok(!/ /.test(h));
      await set(mode, 1);
      await page.locator('#cls-table .left .ctt, #cls-table .ctt').nth(0).click(); await page.locator('#cls-table .ctt').nth(1).click(); assert.equal(await page.evaluate(() => document.activeElement.id), 'g-chat-in');
      await page.evaluate(() => { document.activeElement.blur(); window._showBanner('x'); });
      assert.equal(await page.locator('#reconnect-banner').isVisible(), true); await page.evaluate(() => window._hideBanner ? window._hideBanner() : document.getElementById('reconnect-banner').classList.remove('visible'));
    });
    await check('the star burst of the modern table does not show', async () => {
      await page.evaluate(() => window.burstStars(400, 300, 3)); await page.waitForTimeout(150);
      assert.ok(await page.locator('.win-star').count()); assert.equal(await page.locator('.win-star:visible').count(), 0);
    });
    await check('a small window and the option bring the modern table back, with its log and chat', async () => {
      await page.setViewportSize({ width: 800, height: 700 }); await page.waitForTimeout(400);
      const r = await page.evaluate(() => [!!document.getElementById('cls-table'), document.getElementById('g-log-body').parentNode.id, document.getElementById('g-chat-msgs').parentNode.id,
        !!document.querySelector('#g-chat-panel .chat-input #g-chat-in'), document.querySelectorAll('.cls-react').length, getComputedStyle(document.querySelector('#s-game > .header')).visibility]);
      assert.equal(await page.evaluate(() => document.documentElement.hasAttribute('data-cls-lobby') || !!document.getElementById('cls-games')), false);
      assert.deepEqual(r, [false, 'g-log-panel', 'g-chat-panel', true, 0, 'visible']);
      await page.setViewportSize({ width: 1280, height: 800 }); await page.waitForTimeout(500);
      assert.equal(await page.locator('#cls-table').count(), 1);
      await page.evaluate(() => window.setAdvOpt('classic_mode', false)); await page.waitForTimeout(400);
      assert.equal(await page.locator('#cls-table').count(), 0);
    });
    await check('no script error', async () => { assert.deepEqual(errors, []); });
  } finally { await context.close(); }
}, MATRIX);
server.close();
process.exit(reporter.failed ? 1 : 0);
