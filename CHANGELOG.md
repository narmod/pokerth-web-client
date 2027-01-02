# Changelog

All notable changes to this project are summarised here. It loosely follows
[Keep a Changelog](https://keepachangelog.com/). Since `v2.1.4-web.0`
(2026-07-22) the version tracks the upstream PokerTH release the client is
aligned with, as `MAJOR.MINOR.PATCH-web.N` — a new upstream release resets the
web counter (`2.1.5` → `2.1.5-web.0`). Granular, per-build tags are published on the
[GitHub Releases](https://github.com/narmod/pokerth-web-client/releases) page;
this file captures what matters to players and operators.

## 2.2.0-web line (2027)

Opened with `v2.2.0-web.0` (2027-01-01), following the upstream **2.2.0**
release (`pokerth/pokerth` `v2.2.0`, `21f93f41`). Per-build detail is on the
[GitHub Releases](https://github.com/narmod/pokerth-web-client/releases) page;
highlights below.

### Added
- **Classic: chat-mute bell** (`web.6`, reported by ollika) — the game-chat sound toggle lives in the Modern panel's header,
  which stays behind when the Classic tab borrows the messages and input row; the bell now sits in the borrowed input row next
  to the reactions button, driving the same `setGameChatSoundMuted` state (`ui/chat.mjs`), `.muted` look included.
- **Classic: permanent blinds badge in the menu bar** (`web.4`, forum request by JeffHG) — right end of the Classic menu bar,
  mirroring the Modern band's chip (current SB/BB, raise countdown, click → schedule popup; 100 ms tick keeps the minutes-mode
  countdown current). Honours the existing `blinds_badge` option (default on) — no new i18n key needed.
- **Two dealing styles** (`web.1`, asked for by a player) — `pth_deal_old` brings the first `animateCardDeal` back (`dealLight()` in
  `ui/deal-fx.mjs`): nothing is hidden, small cards fly over the seats. The choreography of `DealCardFx.qml` stays the default.
- **Classic styles in Advanced options › Style** (`web.1`) — `window._clsStylePane()`; the Modern styles are folded below it.

### Changed
- **Stale style.json hid the 2x art for a day** (`web.10`, reported by ollika — `/diag` showed web.9 yet danuxi alone stayed
  pixelated while its byte-identical German twin was clean) — `.json` was missing from the always-revalidate list in proxy.js,
  so `style.json`/`styles.json` shipped with `max-age=86400`: a style visited before a deploy kept its old description (no
  `Table2x`/`Assets2x` keys) for up to a day, while a never-visited style fetched fresh. Fix on both sides: the client versions
  the gallery-JSON URLs (`?v=BUILD_VERSION`, heals existing caches at the next update), and proxy.js serves `.json` with
  `no-cache, must-revalidate` + ETag (needs a proxy restart on deploy).
- **Letterbox tiles regenerated seamlessly** (`web.9`, reported by ollika) — a tile upscaled in isolation no longer tiles: its
  borders get edge artefacts, visible as a grid every ~109 px in the letterbox bands of fixed styles. All 14 `tabletile@2x.webp`
  were redone with wrap context (source tiled 3×3 → Real-ESRGAN → centre crop), which also matches the denoised look of the
  adjacent `table@2x` surface.
- **The whole Classic gallery regenerated at 2x** (`web.8`, follows `web.7`) — every style's table picture, letterbox tile and
  UI bitmaps (seats, pucks, buttons, card holders, tool boxes, hand ranking, avatars), all 24 card decks, the gallery card backs
  and the shared action pictures ship `@2x` twins (Real-ESRGAN x2plus, tiled inference past 700², alpha upscaled separately over
  a mean-colour matte). Delivery: `Table2x`/`TableTile2x` keys (big pictures, swapped in by `place()` past scale 1.25) and
  `Assets2x=1` + `image-set(url(…@2x.webp) 2x)` in `styleVars` — the 2x descriptor halves the intrinsic size, so every
  `background` drawn at intrinsic size (classic.css sets no background-size) keeps its 1x geometry; browsers without `image-set`
  keep the 1x urls. ~900 files, ≈12 MB, loaded per style on demand.
- **danuxi table art regenerated at 2x** (`web.7`, reported by ollika) — the style's `table.webp`/`tabletile.webp` are 1024×600
  widget-era art; no rendering trick can add detail back (a HQ-resample prototype showed no visible gain over the browser's own
  filtering). The pictures were upscaled with Real-ESRGAN (x2plus) and shipped as `table@2x.webp`/`tabletile@2x.webp` (98 KB),
  declared by new web-only `Table2x`/`TableTile2x` keys in our `style.json` (the de/nl variants reference danuxi1's files);
  `place()` swaps them in past scale 1.25. Derivation noted in `ATTRIBUTION.md`. Other fixed styles can follow the same path.
- **Classic table sharp at high resolutions** (`web.5`, reported by ollika) — the 1024×602 canvas is enlarged with CSS `zoom`
  instead of `transform: scale()` where supported (Chrome/Edge/Safari, Firefox 126+; transform fallback kept): the subtree is
  re-laid out at the zoomed size, so text, emojis and SVG rasterise at device resolution (QML parity: `tableTextRender` switches
  to vector QtRendering off scale 1). Geometry unchanged (`left/top ÷ k`, own-seat box identical to 0.01 px). Style-pack bitmaps
  (1× widget art) scale as before — their softness is inherent and matches the QML client.
- **Upstream 2.2.0** (`web.0`) — version bumped in the three version files and in the two build-id fallbacks
  (`net/messages.mjs`, `proto/index.mjs`): the client introduces itself as 2.2.0. No protocol change (5.1), and no version floor for
  the web client type on either server release, so it logs in to a 2.1.12 server as well. What 2.2.0 brings (Classic layout, blinds in
  the status bar, dealing animation, local pacing…) was ported in `2.1.12-web.32`–`web.48`.

## 2.1.12-web line (2026)

Opened with `v2.1.12-web.0` (2026-11-30), following the upstream **2.1.12**
release (`pokerth/pokerth` `99e25e3`, server restarted on 2.1.12 the same day).
Per-build detail is on the
[GitHub Releases](https://github.com/narmod/pokerth-web-client/releases) page;
highlights below.

### Fixed
- **Departed and eliminated players linger as faded boxes** (`web.3`, forum report by JeffHG) — QML `keepEmptySeats` parity: a seat
  whose player left (`.gone`) or busted with the next hand started (new `.outGone`, stamped in the HandStart reset of
  `game/msg-hand.mjs`) is no longer drawn — `.seat-ghost` is now `visibility:hidden` (Modern) and the Classic box hides too — while
  keeping its slot, so nothing re-seats. A player who just busted stays dimmed through the showdown and inter-hand pause. The
  *Remove departed players* option (re-seat) now also removes eliminated players, matching `keepEmptySeats=false`.
- **Game speed ignored in local training games** (`web.3`, forum report by JeffHG) — the quick-create path sent
  `buildCreateGame` without `opts`, so the per-mode defaults and saved preferences (guiSpeed, raiseEvery, delayHands) fell back to
  hardcoded values; and changing the setting mid-game now drives `PokerOffline.setSpeed` live (QML 2.2.0 "settings take effect at
  the running table"), kept in sync with the Classic speed slider both ways (`window._clsSpeedSync`).
- **A drifting gamepad could fight the mouse for the focus** (`web.2`, reported by ollika) — a pad with a drifting stick or stuck
  button re-activated controller navigation every frame and `setCur()` stole the focus on each auto-repeat, pinning the `.pad-cur`
  ring on the login screen's guest checkbox and making the name/password fields untypable (only killing Chrome, which drops the
  phantom pad until the next button press, cleared it). Real pointer/keyboard input now silences the pad for 1.5 s
  (`QUIET_MS`, `ui/gamepad.mjs`), and `setCur()` never blurs or refocuses away from a text field the player focused themselves —
  only fields the pad opened (`st.padField`, `ui/ctl-nav.mjs`) are its to manage.
- **Classic: no flying cards while dealing; no invitations from spectators** (`web.47`, upstream `f06251fe`) — `animateCardDeal` is a
  Modern effect, like the flying chips; `canInviteFromCurrentGame()` is false while watching.
- **Log download, « ? » on the music player button, five stale tests** (`web.46`) — a cancelled `/admin/logs/download` closes its file;
  `.sp-mus-open` has its `hsMusic` text; the es-419 hand edits are folded back into `scripts/es-419-rules.mjs`.
- **Admin « Check » ignored the key pin on the screen** (`web.45`) — only saved pins counted, so a new self-signed server failed with
  `DEPTH_ZERO_SELF_SIGNED_CERT` and the advice was « Skip cert check ». The form's pins are sent and stand for the saved row; a
  malformed pin and a pin mismatch have their own message. `scripts/test-admin-check-pin.mjs`.
- **Mucked cards as in the QML client** (`web.44`, question by ollika) — the table log wrote my own cards like shown ones at every
  showdown. It now follows `GameHandler::onShowdown`: `shows [a, b] - "hand"` for the show list, then the winners, then `has [a, b]`
  for my cards nobody saw (folded and uncontested hands included); new key `logHas`, 83 languages. The `.pdb` log no longer gets a
  `shows` action for them (`Log::logPlayerHoleCards`), anti-peek keeps them covered, and Show turns my cards over (`playShowFlip`).
- **« Wait 2s before retrying » for ever** (`web.44`, reported by ollika) — since the tab claim (`web.2`) `connect()` runs in two halves
  250 ms apart; after a server refusal or a socket error the second half was held by the rate limiter against the first one, on every
  click until a reload. The limiter now counts real attempts only; same for the first training start, and the automatic nickname retry
  keeps its counter (3 tries). `scripts/test-offline-to-network-browser.mjs`.
- **Waiting game: buttons out of reach** (`web.43`, upstream `0ff8242f`, `db2164f9`) — on low screens the tables and the chat panel stand
  side by side; with `lobby_chat` off the panel, which holds `#lobby-wait-actions`, stays without its chat.
- **Community templates** (`web.43`) — « afterwards: double » is set with the template and restored with the other values.
- **Blinds badge** (`web.43`, upstream `fe0ee5a0`, `ebab2a5a`) — `modules/game/blind-schedule.mjs` ports `BlindSchedule` (checked against
  the upstream header on 199,135 random cases); `modules/ui/strip-fit.mjs` keeps the middle of the status bar off its columns.
- **BBC ranking by season** (`web.42`, reported by ollika) — the BBC site computes a season on request (about 20 s, then its own cache
  answers) and the relay gave up after 8 s. The limit is 45 s for this source, finished seasons are kept a day and refreshed behind,
  the cache key holds the season only, an unreadable page is a failure (502) instead of a copy to keep. The season selector stays on a
  failed or empty season, and a failure is no longer kept 30 s in the browser. `scripts/test-ranking-season.mjs`.
- **Classic: connection notice at the table** (`web.40`, upstream `2881ddb0`) — the pill lies on the modern felt, hidden in Classic;
  the banner is used there and the buttons are greyed out.
- **Ace's Help: finishing place and points of a Ranking game** (`web.39`, reported by ollika) — `modules/game/rank-place.mjs` ports
  `ServerGame::UpdateRankingMap`: decided once at the end of the hand, from the seat states of `HandStart`, the stacks at the start of
  the hand and the players who left. The stacks were compared once a second: chips posted or pushed all-in read as « out », players who
  had left with chips still counted as in the game, and an earlier result could be told again. `scripts/test-rank-place.mjs` compares
  it with the server's rule over thousands of games. Goes further than upstream `31ade1f8`, which only keeps the last stack seen.

### Added
- **Dealing animation of the QML client** (`web.48`, upstream `4f775334`, `b47297a2`, `a286b5f9`, by sp0ck after our `animateCardDeal`) —
  `modules/ui/deal-fx.mjs` ports `DealCardFx.qml`: a card every 150 ms, 450 ms of flight, the cards at the seats hidden by a style rule
  until they land. It lives in the table layer now (below windows and panels). `scripts/test-deal-anim.mjs`.
- **Chat limit while typing, password selected on focus, substitute for a missing card** (`web.43`, upstream `697c07d8`, `35da223b`) —
  `modules/ui/chat-limit.mjs` counts the 128 bytes of the server in the lobby and table chat (the private messages did it already).
- **Invite-only hint** (`web.41`, upstream `66431fef`) — one second after joining or creating an invite-only game, once per browser
  (`pth_inv_hint`), in both layouts and all 83 languages (`invOnlyHint`).
- **Classic: what sp0ck added on 27/12** (`web.40`, upstream `d136c973`, `66431fef`) — nick links to pokerth.net, countdown and blinking
  start button of a full game, stats menu in the game info, chat tab focus, manual actions in a new local game. Both layouts: question
  before (un)ignoring from the list (`confirm_social`), country names on the flags.
- **Kick while waiting** (`web.38`, `GameWaitPage.qml` `canKick`) — the game admin has a button per player in the game info panel and
  in the unfolded card of the own game; never in ranking games, always with the usual question. Until now it was only at the table.
- **Classic: the remaining options of `SeatBox.qml` / `GameTableWindow.qml`** (`web.38`) — `DontHideAvatarsOfIgnored`,
  `DisableEmojiReactions`, `EnableBetInputFocusSwitch` (always on in local games), `ShowLeftToolBox` / `ShowRightToolBox` (also in
  `config.xml`), notes as avatar tooltip, players who left stay dimmed on their seat, « … is playing in … » in the player menu.
- **Classic layout in Firefox and WebKit** (`web.38`) — new job of the mobile verification workflow.
- **Classic card backs** (`web.37`) — the deck's own, the three of `data/gfx/gui/backside` (BaShFX) or the imported picture, as
  `FlipsideTux` / `FlipsideStyle` / `FlipsideOwn` upstream (`pth_classic_back`).
- **Classic Ctrl keys** (`web.37`, `GameTableWindow.qml`) — Ctrl+F, H, L, A, C, X and T; in a text field, or with text selected,
  A / C / X keep their usual meaning. Browsers keep Ctrl+T for themselves, Alt+C opens the chat.
- **Help section « Layout: Modern / Classic »** (`web.37`) in all 83 languages.
- **Prepared bet** (`web.36`, upstream `760b4098` / `GameActionBar.qml` `raiseAmount`) — the amount can be chosen before my turn; it
  stays when opponents act (`S._prepBet`, only limited to the new range), a preselected raise plays it, and it goes with my action,
  every round and hand. A raise is no longer dropped because the call amount changed, only when the new minimum is above it.
- **Classic windows** (`web.36`) — login, create game, private messages, settings, questions in the look of Qt Fusion
  (`public/classic/classic-windows.css`); Spectators tab and « Close table » for server admins in the Classic lobby
  (`AdminRemoveGameMessage`).
- **Poker terms in the game log** (`web.36`, upstream `55fb53ea`) — follow the option and the language.
- **Layout Modern / Classic** (`web.35`) — first row of the interface options, on a computer only and Modern by default, like
  `QmlClassicMode` in the official client (same key in `config.xml`). Works in the lobby and during a game.
- **Classic lobby** (`web.35`) — port of `LobbyDialog.qml` by Kai Philipp (sp0ck): sortable game table, players with their menu on the
  right button, chat below the games, game info on the right, Qt Fusion colours in light and dark, font growing with the window.
  Players, chat and info stay the elements of the modern lobby (`modules/classic/lobby.mjs`, `public/classic/classic-lobby.css`).
- **Classic captions in all 83 languages** (`web.35`), upstream copyright notice shipped word for word
  (`public/classic/data-copyright.txt`).
- **Light theme contrast** (`web.35`, upstream `f92b74a2`) — secondary texts and the selected settings tab.
- **Classic table: the whole style gallery** (`web.34`) — 24 table styles and 24+ card decks of the widget client, with previews
  (Classic menu bar › Settings), loaded on demand and not precached. Every author is named in the picker and in
  `public/classic/ATTRIBUTION.md`; credited as upstream. Also: styles of a fixed size, the
  winner and « Pot » blinking, spectators, connection light, notes in the left tool box, the server's pace as the slowest speed.
- **Classic table, preview** (`web.33`) — first part of the « Classic » layout the official client gets in 2.2.0: the table of the
  widget client, ported from the QML sources by Kai Philipp (sp0ck), `src/gui/qt6-qml/classic/` at `4e2c4db6`. Desktop only
  (900 × 560 px or more, with a mouse). Not in the options yet: open the client with `?classic=1`, leave it with `?classic=0`.
  `public/modules/classic/` is a view over the shared state; its buttons press the modern action bar, so the rules exist once.
  Default style and deck only (`public/classic/`, built by `scripts/build-classic-assets.py`, credits in
  `public/classic/ATTRIBUTION.md`). Tests: `test:classic`, `test:classic-browser`.
- **Translators of the official client** (`web.33`) — named in « About › Thanks to » (`abTranslators`, all 83 languages).
- **Credit to sp0ck** (`web.32`) — « About › Thanks to » names Kai Philipp first, for the QML client this web client is based on
  (`abCredSp0ck`, all 83 languages).
- **Click on a note mark** (`web.32`, upstream `1e05854d`) — the tag or the stars at a seat open the note directly.
- **Join sound for my own seat** (`web.32`, upstream `763478c1`) — when I create or join a network game; not on a rejoin, not as
  a spectator.
- **Bets entered in big blinds** (`web.29`) — player request (forum/Discord, 18/12): with « Show amounts in big blinds »
  on, the bet field, the slider and the bet keypad now work in BB; the server still receives chips. New helpers in
  `fmt.mjs` (`betBB`, `betChipsToText`, `betTextToChips`, `setBetField`, `readBetField`, `fmtBetExact`): the field
  shows BB with up to two decimals (`type="text" inputmode="decimal"`), the exact chip value rides in `data-chips`
  while the text is untouched, and an amount within 0.01 BB of the min-raise or the stack snaps to it. Slider step
  in BB = half a BB (the small blind). The keypad swaps « 00 » for a decimal key and accepts « , » / « . » from the
  keyboard. Every writer of `#raise-amt` (slider, quick bets, keypad, raise guard) and reader (raise button,
  `doRaise`) goes through the helpers. Fixes the keypad reading digits as chips while showing BB.
- **Stack click switches BB / chips** (`web.29`) — a click on `.seat-money` calls `toggleDisplayBB()` (and syncs the
  advanced-options checkbox); the rest of the seat still opens the player card.
- **Mouse wheel on the bet slider and field** (`web.29`) — one notch = one slider step: half a BB in BB entry, the
  QML `raiseStepFor` step in chips (the QML client has no wheel on its slider: web addition). Touchpad deltas are
  accumulated to a notch. Help « Choosing your bet » updated in all 83 languages; `scripts/test-bet-bb.mjs` (23 checks).
- **Won bot faces follow the account** (`web.27`) — `pth_rivals` joins the account settings sync (`/prefs-web`) and is
  merged as a union like the trophies (`_rivalsMergeIn`: a face won anywhere is won everywhere; an older, empty or
  corrupt value never removes one). Restoring a backup file merges it too instead of replacing it; the file already
  carried the key. `rivals.mjs` fires `pth-rivals-changed` as soon as a face is saved, which marks the settings to
  push. Help « Rivals » section updated in all 83 languages; `scripts/test-rivals.mjs` covers the merge.
- **Win the rivals' faces — « Les Rivaux », step 2** (`web.26`) — the 25 new bot characters are locked in the avatar
  studio until won in training mode: a rival by knocking it out yourself (it busts in a hand where you win a share), a
  boss (one per play style) by winning a table it sits at. New `offline/rivals.mjs` (localStorage `pth_rivals`,
  queued toasts shown once the hand is dealt, event `pth-rival-unlocked`); hooks `_rivalKo` / `_rivalBosses` in the
  fake server read engine state only (no rng draw). The studio's Characters step lists them under « Rivals · n/25 »:
  dark silhouettes without a name until won, a tap tells how to win one. 5 new i18n keys and a « Rivals » help section
  (Training mode chapter) in all 83 languages; tests `scripts/test-rivals.mjs` and `test-avatar-studio.mjs`.
- **Bot portraits in training mode — « Les Rivaux », step 1** (`web.25`) — every bot of `BOT_POOL` (55) gets an avatar-studio
  portrait instead of its emoji, on the seat, in the player card and in avatar chips. New `offline/bot-faces.mjs`:
  30 bots wear the studio's existing characters (6 per play style), 25 wear new characters built from existing parts
  (5 per style, one boss each — unlockable in the studio in a later step: a rival by knocking it out yourself, a boss
  by winning a table it sits at). The portrait is a cached SVG `data:` URL published per player id in
  `window._offlineBotFace` by the fake server; `_offlineBotAv` (emoji) still identifies training bots and stays the
  fallback. Precached in `sw.js`; test `scripts/test-bot-faces.mjs`.
- **New cards notification** (`web.22`) — parity with upstream QML/widget `134265d` (16/12): the hole-card sound
  (`dealtwocards`) gets its own switch in Advanced options › Sound (`pth_snd_deal`, on by default), exported/imported
  as `PlayDealCardsNotification` in config.xml and counted in `PlaySoundEffects`. It no longer follows the
  game-actions switch (flop/turn/river clicks still do), plays only when I am dealt in (not as a spectator, not once
  bust — same rule as QML `onDealHoleCards`), and once per hand: the sample already holds two cards, it used to be
  played twice 120 ms apart. New `notifyHoleCards()` in `sounds.mjs`; label in all 83 languages (upstream `.ts`
  wording where it exists), one help sentence in the 56 help languages; `test-sounds` +2.
- **Admin › Music: « Replace file » and « MP3 missing »** (`web.21`) — after the server move of 15/12 the music
  catalogue came along but the MP3s did not (they live outside git, `/public/music/*.mp3`): every play failed, plays
  fell from ~400/day to 0. The admin upload could only create a NEW entry (new id, plays/votes/favourites left on the
  dead one). Now `/admin/music-list` flags `missing` for a track with no file on disk (row badge + Tracks tile), and
  every track (built-in or added, never a radio) has « Replace file »: the chunked upload with `replace: <id>` writes
  the MP3 under the entry's own file name (title, plays, votes, favourites kept, admin config untouched). The MP3
  date stays the old file's, else the uploaded file's own date (`File.lastModified`), so an entry without `addedAt`
  does not wear the NEW badge for weeks. Test `test-music-replace` (16, against the real proxy).
- **Game chat and info panel kept for the next game** (`web.18`) — parity with upstream QML `39c59d4` (12/12): the
  docked game chat and info panel start each game the way the last one was left, also after a restart. The web
  client already kept the info tab (`pth_gip_tab`) and the window size and place (`pth_winpos_*`); the shown state
  now too: new `public/modules/ui/panel-keep.mjs`, stored by `toggleGameChat` / `toggleLog` (`pth_gchat_shown`,
  `pth_ginfo_shown`, per device, not synced), restored by `net/session.mjs` `show('s-game')` without taking the
  keyboard focus. Large screens only (`_winGate`, ≥ 900 × 600, outside the adaptive extra-large layout): on a phone
  the panels cover the table, so they keep starting folded in. Test `test-panel-keep` (20).
- **NEW badge in the music player** (`web.9`) — automatic: every entry added from now on is dated (`addedAt`:
  upload, URL import, radio, M3U import); older tracks take the date of their MP3 on disk (read once, cached), older
  radios have no date. The manifest sends `added` per entry and `newDays`; the player shows the badge beside the
  current title (both layouts), at the end of the row, and a red dot on the Playlists / Radios count. Admin › Music:
  « NEW badge on entries added in the last » off / 1 / 7 / 15 / 30 days / 2 / 6 months (default 15, key
  `musicNewDays`, kept by config export/import), with the number of entries wearing it.
  `POST /admin/music-new-days { days }` (music scope). Strings `musicNew`, `musicNewTip` × 83. Test `test-music-new` (26).
- **Music favourites** (`web.7`) — a ☆ beside the 👍/👎 of the player (full and compact) stars the current entry.
  New `public/modules/music-favs.mjs`: `pth_music_favs` = `{ id: ms }`, a negative time is a dated removal, so the
  account channel (`/prefs-web`, `_MUSICFAV_SYNC_KEYS`, merged id by id, latest action wins — never overwritten)
  cannot bring back a star taken off elsewhere; bounded to 200 entries / 18 kB. New **Favourites** tab between
  Playlist and Radios: starred tracks in starring order, no radio (a stream never ends and would stall the
  playlist), no ↑/↓, a hint when empty; a starred radio is listed first in Radios (↑/↓ stay on their side of the
  boundary). Playing an entry that is not starred leaves the tab; unstarring the current track while it plays lets
  `next()` restart the tab. The star works offline / LAN (local list); the count does not. Proxy: `POST /__music-fav
  { id, vid, fav }`, one star per device on a salted hash (`mf|`), beacon rate limit, cap 20 000 per entry,
  `visitsStore.musicFavs` (cleared by a full stats reset); totals only (`musicFavs`, `/admin/music-list` `favs`).
  Admin: ★ column beside the thumbs, « Most starred » ranking under Music, ★ badge in the Music library, ★ total in
  the tiles. Privacy: new `pvSrvFavs` line (83 languages) + `privacy.html`, « Last updated » December 5, 2026.
  4 strings + 1 help sentence × 83 languages. Tests: `test-music-fav` (47).
- **Proxy log kept on disk, downloadable from the admin panel** (`web.3`) — the panel showed only the in-memory ring
  (400 lines, ~45 min): the 01/12 rejoin loops were gone when the log was copied. New `server/log-files.js`: every ring
  line is also appended to `logs/proxy-YYYY-MM-DD.log` (UTC day) beside `admin-config.json` (`/data/logs` in Docker),
  buffered (1 write/s, flushed on SIGTERM and exit), `LOG_KEEP_DAYS` days (7), `LOG_MAX_MB` per day (50, then one
  marker line), `LOG_DIR` to move it. Admin › Server › Recent logs: « Saved logs » day picker (or all days) +
  Download (`/admin/logs/files`, `/admin/logs/download?day=`, master key only, anything but a day refused). The
  proxy now logs `[i] Login "<nick>" (sid xxxxxxxx) → host:port` at a session's first Init, so its sids read against
  the game server's « Player "X" connected ». Privacy: new `pvSrvLog` line (83 languages) and `privacy.html`.
  Tests: `test-log-files` (21).

### Fixed
- **Zombie `git` processes in the Docker container** (`web.30`) — reported by sp0ck (589 after 6 days on pokerth.net):
  recent git detaches its automatic maintenance after every `fetch`; in the container the orphan went to PID 1
  (`npm start`), which never reaps it — one zombie per update check. Every fetch / merge of `proxy.js` (`GIT_FG`) and
  of `docker-entrypoint.sh` now keeps gc / maintenance in the foreground, so existing installs are fixed by the update
  itself. `init: true` added to `docker-compose.yml` and `docker-compose.pokerth-net.yml` (`--init` in the README's
  `docker run`) as a safety net for any other orphan. Reproduced with git 2.49.1 and node as PID 1: 10 fetches left
  10 zombies before, 0 after. Guard in `scripts/test-autoupdate.mjs`.
- **Chrome « Save password? » during games** (`web.28`) — reported by ollika (ranked games, Chrome): the bubble showed
  the table name (« Table de ollika ») as user name. Chrome read the create-table form as a login form (`cf-name` text
  field + `cf-password`) and fired its save prompt when the panel closed. `cf-password` and the join prompt `pp-pass`
  are now `type="text"` masked with `-webkit-text-security: disc` (class `.pw-mask`), `autocomplete="off"` plus the
  usual password-manager ignore attributes; browsers without that CSS property fall back to `type="password"`.
- **Home-page search snippet showed the privacy policy again** (`web.23`) — Google (17/12, English and French
  results) ignored the meta description and quoted the « Who runs this » paragraph of the in-app privacy page,
  which is in the served HTML of `/` (hidden until opened) and is by far its longest text. The web.157 fix (headings
  `<h3>`) only took it out of the outline. `#privacy-page` now carries `data-nosnippet`: still indexed and readable,
  never quoted as the snippet. Nothing visible changes; `/privacy` keeps its own snippet. `test-seo-geo` +2.
- **Wrong winner on the end-of-game banner** (`web.19`) — forum report 14/12: a 2nd-place finisher, a 4th-place player
  still seated, or (as a spectator) a player knocked out earlier was shown « You won the tournament! » / as the winner,
  sometimes as a second banner right after the correct one. Cause: the « only one player left » fallback of
  `onGamePlayerLeft` (for servers that skip `EndOfGame` on a voluntary leave) also ran after the real `EndOfGame`, as
  players left the finished table, and counted busted players who stayed seated as « still in »; its « banner already
  up » check read `offsetParent`, always `null` for the `position:fixed` overlay. Now: the game is marked over
  (`S._gameEndedGid`, set by `EndOfGame` and by the fallback, cleared on the next first deal), the fallback skips
  players with no chips since the start of the hand (an all-in player still counts), never shows a spectator as the
  winner, and reads the overlay's inline `display`. Test `test-msg-game-join` (+5, 34).
  Same report (« isn't Game and Tournament the same thing? »): the chat lines `gameOverMsg` / `onePlayerLeft` said
  « game » while the banner says « tournament »; in all 82 non-French catalogues they now reuse the banner's own
  `endGameTitleEnd` wording (en: « Tournament over! », « Only one player left — ending the tournament. »). French
  unchanged (« Partie terminée » on both already).
- **Notify-only channel no longer redials every 40 s** (`web.20`) — logs of 16/12: 2 991 notify attaches and 2 135
  heartbeat kills in 10.6 h (588 attaches on 08/12), flat all night: about three training tabs whose ping/pong never
  reached the proxy (a middlebox dropping control frames), killed ~24 s after each attach and redialled 15 s later.
  `_openNotifyWS` (pokerth.js) now backs off: first wait 15 s, then doubled while sockets die young (< 60 s), up to
  10 min, back to 15 s after one that lived 2 min (≈ 6 attaches/h instead of 90 for such a tab). proxy.js: the attach
  line names the masked address, browser and client version; the heartbeat line says notify or bridge, with masked
  address and socket age. Test `test-notify-backoff` (12).
- **Stale code cache after a long absence** (`web.17`) — error export 14/12: `misc.mjs` « does not provide an export
  named '_waitingSeat' » (Chrome) / « Importing binding name '_waitingSeat' is not found » (Safari), 4 players. The
  export exists since `web.150`: a returning player's old service worker served its stale `misc.mjs` while
  `net/hidden-lobby.mjs` (`web.15`, not in that cache) came from the network, and served it again after the one
  skew reload (`web.260`). The skew recovery (`pokerth-client.html`) now deletes every `pokerth-v*` cache except the
  current build's (kept only when `BUILD_VERSION` is already known; the share park is untouched) before reloading, so
  the old worker goes to the network. Still once per tab session and only before the first connect. Live CSP
  (report-only): `https://translate.googleapis.com` added to `connect-src` (chat translate, direct `gtx` route).
  Tests `test-errcollect` (+5), `test-live-csp` updated.
- **Empty .pdb left behind** (`web.16`) — reported by Spitessbir (09/12): with the automatic .pdb option on, the
  forced writes (`flush` on `pagehide` / `visibilitychange` and when the log interval is applied, `pick` on folder
  choice) wrote the file even with no game recorded, so a session without play left an empty `pokerth-log-*.pdb`.
  `pdb-autosave.mjs` `_writeNow` now never writes while the recorder holds no game; a started game still creates
  the file before its first hand (Log::init parity). Test `test-pdb-autosave` (+3).
- **Reconnect loop from a hidden lobby page** (`web.15`) — server log 07–08/12: one Web/Mac account logged in every
  ~16 min all day (73 sessions in 24 h, 12.5 % of the web sessions), each dead 20–75 s later on the proxy heartbeat:
  a sleeping laptop waking for a moment (network back → `online` → reconnect), and the 6-attempt cap never fired
  since any socket up 10 s resets the counter. New `public/modules/net/hidden-lobby.mjs`: in the lobby with no seat
  and the page hidden, every automatic path (first close, retry timers, `_reconnectOpen`, `_forceReconnect`,
  `_maybeReconnectOnResume`) waits; the `visibilitychange` handler rebinds once the page is shown. Unchanged at a
  table, in the waiting room with a seat, as a spectator, on other screens and in training. Tests
  `test-hidden-lobby` (13) and scenario I of `test-reconnect-browser` (fails without the fix).
- **LAN account password no longer prefilled** (`web.14`) — the optional user password (`#user-pass`, gear menu in
  LAN / dedicated mode) is now `autocomplete="new-password"`, so the browser keychain no longer drops the
  pokerth.net password into it, and it is cleared whenever the server mode changes. The nickname stays shared.
- **Local player always Seat 1 in the .pdb hand log** (`web.13`) — parity with the official clients:
  `ClientThread::MapPlayerDataList` renumbers the players so the local player is player 0, and `Log` writes
  `getMyID() + 1`. The web client used the server seat order, so the hero landed on any seat and the stored hole
  cards (always logged for the local player) were hard to find (forum report, 07/12). New pure
  `public/modules/game/log-seats.mjs` (`logSeatOf`), used by `msg-hand.mjs` for the player list, dealer, SB/BB and
  start-of-hand stacks; every other column already goes through the game-start map. Spectators keep the server order,
  as upstream. Logs already saved are not renumbered. Test `test-log-seats`.
- **Two devices taking one account back from each other** (`web.12`) — when the same account logs in elsewhere while
  this session sits at a table, the server removes it with `ERR_NET_PLAYER_NAME_IN_USE` but no ErrorMessage reaches
  the proxy (logs 06/12: alwaysforthelow, Windows ⇄ iOS, a re-login every 4–8 s, stopped only when the replaced side
  happened to be in the lobby). `proxy.js` now closes the browser socket with **4003 `upstream-closed`** when the game
  server ends a logged-in session cleanly (no socket error, not torn down by the proxy; log suffix « ended by the
  server after login »). `_closeIsTerminal` (`pokerth.js`) allows one automatic reconnection and stops at a second
  4003 within 60 s with `connErrElsewhere`, like the lobby case. Older proxies keep the bare close: no change there.
- **Stale stylesheet behind the edge cache** (`web.11`) — `pokerth.css`, `pokerth.js` and `chat-emotes.js` are now
  linked as `file?v=<mtime base36>`, stamped at serve time by `sendClientHtml` (`_bustTokens` / `_bustHtml`; the
  stamps key the HTML cache, so a CSS-only deploy re-stamps the page). Cloudflare had kept a pre-`web.7`
  `pokerth.css` while `pokerth.js` was `web.10`: the NEW badge showed as plain text on its own line and the
  favourites star sat under the thumbs. `sw.js` stores these requests under the bare path (`_codeKey`): one entry
  per file, offline fallback unchanged. The file on disk keeps the plain names.
- **Error log triage, 2026-12-06 export** (`web.10`) — `Blob.prototype.arrayBuffer` polyfill (FileReader) for Safari
  < 14 / UC Browser iOS 13 (avatar upload, themes, sounds, journal); a module cut short in transit (« Unexpected end
  of script / input », « got end of script », on a `.js`/`.mjs`) takes the once-per-session version-skew reload;
  collector noise: userscript managers (`GM_*`, « Expired userscript document ») and any error located on lines
  1–4 of the page itself (doctype/html/head/meta — injected code: Quark, UC Browser, Safari probes); `/live` CSP
  reports for Google Fonts are dropped (the client self-hosts its fonts — an extension). Crawler module-skew crashes
  (OAI-SearchBot, Googlebot, robotsOnly) and legacy EdgeHTML left as they are. Tests: `test-errcollect`,
  `test-live-csp`.
- **Copying a chat line no longer copies the 🌐** (`web.5`) — lobby chat 02–04/12: a quote pasted by hand ended
  with the translate globe. `.chat-tr-btn` (lobby, table and private chat) is now `user-select: none`, so a
  selection skips it.
- **Build-id fallbacks follow 2.1.12** (`web.4`) — the `BUILD_VERSION`-less fallbacks were left at 2.1.11 by
  `web.0`: `public/proto/index.mjs` (`P = 12`, build id 0x302010c) and `net/messages.mjs`
  (`UPSTREAM_PATCH = 12`). `test-build-id` green again. Privacy « Last updated » set to December 1, 2026
  (`privacy.html`, `pvUpdated` in 83 languages) for the `web.3` connection-log line, which the translated
  `/privacy` pages (`_seoPrivacyFromCat`, `PV_KEYS`) were missing.
- **One tab per nickname: no more rejoin ping-pong** (`web.2`) — server log 29/11–01/12
  (`claude/ANALYSE_LOGS_2026-12-01.md`): 4 web players logged in 5–8 times in under a minute, each session « replaced
  by rejoin session » the previous one, until the login rate limit blocked their address; Guest24878 alternated 2.1.11
  and 2.1.12 session by session (two tabs of one browser). New `modules/net/tab-lock.mjs`: before a new server
  session (`App.connect` without `preserve`) a tab claims « nickname@host:port » on a BroadcastChannel; a tab
  connected or reconnecting under that key calls `App.disconnect()` (close 4001, seat kept for the rejoin) and shows
  « Connection lost » with the reason and a « Play here » button; the claimant waits 250 ms for answers, then 1 s more
  if a tab stepped aside. Automatic reconnects never claim. Simultaneous claims: the tab id decides, one goes on.
  Training, « Play nearby » and browsers without BroadcastChannel unchanged. 2 strings × 83 languages.
  Tests: `test-tab-lock` (15).
- **History shows every action again** (`web.1`) — `logAction` no longer drops action lines when Log interval is
  « hand » / « game », nor every line when « Enable logging » is off. Upstream `guilog.cpp` always appends to the
  History browser; `LogOnOff` / `LogInterval` only gate the log *file* writes (here the `.pdb` autosave, unchanged).
  Reported on the forum (t=1223, p=17584).

### Changed
Preparing upstream 2.2.0 (due 2027-01-01), after the QML client by Kai Philipp (sp0ck, `q4z1`):

- **Training mode paced like the QML client** (`web.32`, upstream `45becb94`) — the widget client's formulas,
  g = (11 − game speed) × 10 ms: 10g after an action, 10g / 7g before a bot acts, the board and showdown timings, next
  hand after 96g (78g when all folded; the chosen delay between hands stays a minimum). No rng draw moved: seeded
  games are identical. Test `test-offline-pace`.
- **Mouse wheel on the bet** (`web.32`, upstream `aa979957`, `0a5a7c0c`) — half a big blind per notch in chips as well, snapped
  to whole steps, all-in reached exactly.
- **Game log** (`web.32`, upstream `a554e38a`, `dcef2a98`) — keeps 2000 lines (500 before) and no longer returns to the newest line
  after 15 s while an earlier hand is read; the chats still do.
- **Removed from a table** (`web.32`, upstream `e7541ad2`) — the reason (kicked, full, running, inactivity, start failed) is also
  shown as a message, not only in the lobby chat.
- Error text of the menus readable on both grounds (upstream `f92b74a2`); German interface says « du » throughout
  (upstream `ef68b883`).

- **Lobby chat sound: quoted nickname only** (`web.31`) — player report (ollika, 25/12): the lobby chat rang on every
  line, or never once the bell was off. QML / widget rule restored: `lobbychatnotify` plays when a lobby line quotes my
  nickname (anywhere, case-insensitive, `/me ` left out) and on every private message. `mentionsMe()` in `ui/chat.mjs`
  is shared by the gold highlight and the sound. Ignored players no longer ring. Unchanged: the bell and « Lobby chat
  notification » still silence both, nothing rings while seated or on `/live`, and the table chat is untouched. Help
  « Lobby chat and game chat » updated in all 83 languages; `scripts/test-msg-social.mjs` covers the rule.
- **Snugger hood in the avatar studio** (`web.24`) — the `hood` hat (`avatar-parts/extras.mjs`) is redrawn as a hoodie
  hood: it hugs the skull, narrows at the cheeks and rests on the shoulders instead of draping wide like a veil. The
  face opening is tighter (`hoodHole` ×1.08/1.07, was ×1.17/1.15); id unchanged, so saved recipes keep working and
  simply get the new look. Test `test-avatar-studio.mjs` follows the new outline.
- **Favourites become a playlist** (`web.8`) — no third tab: **Playlists | Radios**, and under Playlists a selector
  (`sel-wrap`, shown with the list) picks the playlist. One registry, `_playlists()` in `music.mjs`:
  `{ id, icon, key/fb, ids }` — « All tracks » (whole catalogue, custom order, ↑/↓) and « Favourites » (starring
  order); admin-defined playlists will join it in the same shape. Choice kept in `pth_music_plsel`; a device left
  on the web.7 Favourites tab opens the Favourites playlist. Playing a track outside the chosen playlist goes back
  to All tracks. `Music.getPlaylist()` / `setPlaylist(id)`. New strings `musicPlaylists`, `musicAllTracks`, help
  sentence reworded (83 languages). `test-music-fav` 53.
- **Bigger logo and « Web Client » on the landscape login screen** (`web.6`) — phones held sideways
  (≤ 540 px high): the chip goes from `clamp(52px, 18vh, 96px)` to `clamp(72px, 30vh, 128px)` (≈ 70 → 115 px on a
  390 px iPhone) and the `≤ 400px` step no longer hides `.card-subtitle`. Right column and portrait unchanged.
- **Upstream 2.1.12** (`web.0`) — version bumped to `2.1.12-web.0` in the three version files; `buildInit` derives
  the announced client version from `BUILD_VERSION`, so the web client now introduces itself as 2.1.12 (the server
  only accepts the current and the previous release, upstream `c3a2863`). No protocol change in this release.

## 2.1.11-web line (2026)

Opened with `v2.1.11-web.0` (2026-11-01), following the upstream **2.1.11**
release. Per-build detail is on the
[GitHub Releases](https://github.com/narmod/pokerth-web-client/releases) page;
highlights below.

### Added
- **Admin: « Listening now » card removed** (`web.170`) — the Music view of Live › Sessions replaces it (Arnaud's
  call); its « who is seen » note moves into the table's help. The per-title totals stay in `/admin/sessions` for the
  Overview Music card.
- **Admin: Music picked like a mode** (`web.169`) — on Live › Sessions and Live › Map the Music tile (and its new chip)
  now narrows the same table and map as the entry modes: one row per listener, the title and artist in place of the
  nickname (never both, the column reads « Playing »), each row keeping its own mode, country and device; the map folds
  the listeners by country in one colour. `/admin/sessions` rows carry `mu` (`musicLiveBySocket`: a tab heard on two
  sockets is given to one). Disconnecting from that view names the connection, not the player.
- **Privacy: listening now, every language** (`web.166`) — the sentence added to `pvSrvVotes` in `web.163` (what the
  music player plays is sent while connected, as a total per title, never stored) is translated in the 81 other
  catalogues; `es-419` derived from `es` (`scripts/es-419-rules.mjs`).
- **Admin: Music tile** (`web.165`) — beside the five entry-mode tiles of Overview, Live › Sessions and Live › Map:
  the players listening right now (tracks · radios; on Overview, the title most listened to). Not a filter — a player
  in any mode may listen — so on Sessions and Map a click opens « Listening now ». Six columns on a wide screen.
- **Admin: listening now** (`web.163`) — Live › Sessions gains a « Listening now » card: how many players listen to
  each track or radio station at this instant, refreshed with the connections (5 s). The proxy announces `MLIVE:1`
  on every connection it serves (game bridge and notice channels); only then does the client
  (`modules/net/music-live.mjs`, fed by the existing `pth-music-state` event) answer `M:<tab>:<id>` on each change
  (`M:<tab>:` = paused/stopped) — never on a direct pokerth.net socket, the offline server or an older proxy, which
  would take the frame for a malformed game packet. `<tab>` is random per page load and never stored, so a tab with
  two sockets counts once. Totals per title only (no nickname), in memory, gone with the socket; ids checked against
  the catalogue (cached 10 s), 30 frames / 10 s and 4 tabs per socket. Privacy text updated (English). Test:
  `test-music-live`.
- **GEO — what assistants read** (`web.157`) — audit `claude/AUDIT_GEO_2026-11-28.md`. Most AI fetchers run no
  JavaScript: the home page summary (`#seo-intro`) is now a `<noscript>` fallback instead of off-viewport text, and
  the in-app privacy overlay's seven headings are `<h3>` (CSS follows), so the raw home page no longer reads as a
  privacy policy. New `/llms-full.txt`: the English text of the 11 guide pages in Markdown, built by running each
  page renderer against a capturing response (same gate as `/llms.txt`, which links it and gains a sourced history
  figure). Dated guide pages show a visible « Last updated » line (`<time>`, Intl date in the page language, label
  `upd` in `seo-i18n/nav.js` for the 82 languages), the same day as `dateModified`; the article-date fingerprint
  ignores it. App entity `sameAs` + Wikidata Q182261 and Wikipedia. `/rules/`, `/Rules`… → 301 to the canonical
  guide path (query kept). Fonts cached 30 days. Test: `test-seo-geo`.
  `web.158`: competition `Event`s carry an `endDate` — no site publishes durations, so the upper end of estimates
  from each table's settings (`_SEO_COMP_DUR_MIN`: BBC 1 h 40, WeCup daily 1 h 45, WeCup final 2 h, Monthly Cup
  evening 3 h).
- **Clickable chat nicknames** (`web.153`) — lobby chat 21/11: a troll in the lobby, and « how do I ignore him? »
  answered with « find him in the player list ». New `public/modules/ui/chat-nick.mjs`: in the lobby and game chats
  a nickname does what a seat does — tap = player card, right-click / long-press (500 ms, cancelled past 10 px, the
  following click swallowed) = the seat menu (`ui/seat-menu.mjs`, new optional `opts.chat`) with « Player card »,
  « Private message » (not for guests, bots or myself), « Quote » (writes `Name: ` into that panel's input) in front
  of note / profile / ignore / report / kickban. Ignoring from the chat goes by name and does not reopen the card. A
  player gone from the server (no online pid, not seated at my table) gets « Quote » and « Ignore » only. The sender
  of a « /me » line is now a `.who` too (`who-act`, same look as the line), so it is clickable and ignoring a player
  removes his `/me` lines already shown (they used to stay); the abbreviation marker skips `.who`.
  `initSeatMenu()` is idempotent. Option Advanced options → Chat (`chat_nick_menu`, on; `body.adv-no-chatnick`; synced
  with the account). 3 strings and one help paragraph (Chat › Lobby chat and game chat) in the 83 languages; Ace's
  Help hotspot for the menu's « Private message ». Tests: `test-chat-nick-browser`.
- **Waiting out a game-server restart** (`web.152`) — lobby chat 17–22/11: two « Important Security Update » restarts,
  players reinstalling the app because they could not tell a dead server from their own network, and a reconnect that
  gave up after ~1 min 50 (6 attempts) while a restart takes 5 min or more. The proxy now closes the browser socket
  with **4504 « game-server-unreachable »** when the upstream connection fails before any exchange (`ECONNREFUSED`,
  `ETIMEDOUT`, `EHOSTUNREACH`, `ENETUNREACH`, `EHOSTDOWN`, `ECONNRESET`, `ENOTFOUND`, `EAI_AGAIN`; TLS and protocol
  failures keep 1011) — the reason no longer carries the server's internal `host:port` (it used to:
  `connect ECONNREFUSED 127.0.0.1:…`). New `public/modules/net/reconn-hold.mjs`, consulted by both reconnect paths
  before the usual backoff: on 4504 a notice of its own (« PokerTH server not responding… your connection is fine »,
  no n/6 counter, no « seat kept » line — a restart ends the games), a rebind every 20 s ± 5 s for up to 30 min, then
  the « Connection lost » window with its own message; with `navigator.onLine === false` it waits for the `online`
  event (safety try every 60 s). Any other close keeps the 6-attempt policy; an older proxy changes nothing. Not in
  training or « play nearby ». 3 new strings in the 83 languages. Tests: `test-proxy-server-down`, `test-reconn-hold`,
  `test-reconnect-browser` scenarios F (server down, back), G (30 min) and H (offline).
- **« Leave site? » while seated at a running table** (`web.149`) — server log (2026-11-21): 32 % of the web sessions
  end at a table (QML 12 %, Qt Widgets 6 %), 73 % of them without coming back within 10 min. `ui/back-guard.mjs` now
  also listens to `beforeunload`: closing the tab or reloading while seated at a running network table, still in
  play, makes the browser ask first (its own words). Not in training, as a spectator, in the waiting room or once out
  of chips; not for the client's own navigations (update banner, backup restore, reset, invite link, e-mail/SMS
  invites: `window._pthUnloadOkAt`, 3 s). Same option as the Back guard (`pth_back_guard`). Safari on iPhone never
  asks. Tests: `test-back-guard` extended.
- **Admin: real installs, iPhone included** (`web.147`) — `install.installed` only follows Chromium's own prompt
  (`appinstalled`): an iPhone install (Share → Add to Home Screen) was never counted, while 5.4 % of the visits run
  installed (admin, 2026-11-21). New Ace's Help event `install.launched`: the first start of the installed app on a
  device (`pth_inst_launched`, kept out of the backup file), tips on or off; the iOS home-screen app has a storage of
  its own, so its first start is that device's install. Devices installed before `web.147` are counted once at their
  next start. Shown in Admin › Ace's Help › Install. Tests: `test-guide-install` (scenario `launched`),
  `test-guide-admin` bound 175.
- **Admin: Mini-games live** (`web.144`) — the Mini-games page now shows on the live views as a fifth entry mode,
  next to Internet, LAN, Training and Live: Overview › « Right now » and its connection list, Live › Sessions
  (tile, filter chip, a row per player with the game on screen) and Live › Map. While the page is open the client
  opens the same light notice channel as training (`?notify=1&mode=arcade`, `public/modules/games/presence.mjs`, its
  own socket) and says the game on screen with one `G:<id>` frame — a known game id only, kept with the socket, no
  nickname. These players now also get « all modes » admin broadcasts. Overview's « Connections per day » chart
  shows the Mini-games sessions, already counted since `web.25`. Tests: `test-arcade-presence`, plus
  `test-stats-world`, `test-admin-overview` and `test-admin-live` extended.
- **Tapis!: bosses** (`web.143`, 7th and last of the « harder Tapis! » series) — the Shark from level 39, the Cheat
  from 40, one each level in turn, both from 45 (`levelKit.shark` / `cheat`), on the friends left and right of the
  middle (never the Dealer's). The Shark (a fin on his back) takes the top chip of the taller stack beside him every
  9 s, down to 5 s (`sharkSteal`: 2 chips or more there, not a card, a seal or a fuse); the Cheat (a curly moustache,
  an ace up his sleeve) slips a chip of another colour onto his stack every 10 s, down to 6 s (`cheatSlip`) — never
  over the top (Madness: one row under the red line). In his hole a boss is worth 3 friends (`BOSS_PAY`). `cast.mjs`
  (additive): `boss(kind)` and the two outfits. Not in Zen. New keys `tpNewShark`, `tpNewCheat` and a rules sentence,
  83 catalogues. Simulation: no measure — from level 37 the bot (no powers) already wins about 1 round in 100.
- **Tapis!: chameleon chips** (`web.142`, 6th of the « harder Tapis! » series) — from level 36 (`levelKit.cham`: 2,
  one more every 3 levels up to 6) plain chips change colour every `CHAM_S` 3 s, always to the next colour of the
  level, the Joker chip skipped (`chamNext`, `chamTick`; clocks dealt apart). A badge on the chip shows the colour to
  come with a white arc for the time left; in the last second the next colour shimmers on its top. Each turn: a pop
  and a few sparks, then the usual « No more moves! » check. A chip shuffled into a Joker chip stays one. Not in Zen.
  New key `tpNewCham` and a rules sentence, 83 catalogues. Simulation: rounds won at 36-39 within a few points of
  before (the bot plays a move every 1.8 s whatever the colours).
- **Tapis!: frozen chips** (`web.141`, 5th of the « harder Tapis! » series) — from level 33 the first seals of the
  deal are frozen (`levelKit.ice`: 2, one more every 3 levels up to 6, never more than the seals; `{ seal, ice: 1 }`):
  a group next to one breaks the ice (shards, `crack`), the next one the seal. Drawn as a translucent block of ice
  over the chip and its padlock, with frost streaks and a glint. Not in Zen (no seals there). New key `tpNewIce` and
  a rules sentence, 83 catalogues. Simulation: a small step on its own (rounds won at 33 / 34 / 36 within a few
  points of before) — it adds to the rows, rain and seals of those levels.
- **Tapis!: chip rain** (`web.140`, 4th of the « harder Tapis! » series) — from level 30 (`levelKit.rain`: a shower
  every 18 s, down to 10 s at 46; `rainN` 2 chips, one more every 4 levels up to 4), chips fall from the sky onto
  different stacks, never over the top (in Madness one row under the red line), half of them the colour of the chip
  they land on (`rainChips`); 3 showers in 10 bring a guest (`RAIN_GUEST`): landing on a stack with nobody on it,
  he sits down at once. A friend is not lifted by a chip still raining down (`b.rain` until it lands). Not in Zen.
  New key `tpNewRain` and a rules sentence, 83 catalogues. Simulation: rounds won at 30 / 33 / 35 about 12 / 8 / 8 %
  before, 7 / 7 / 8 % now (fully random colours: 5 / 3 / 3 % — a lone chip on top of every stack was too much).
- **Tapis!: guest chips** (`web.139`, 3rd of the « harder Tapis! » series, narmod's idea: « bring new characters ») —
  from level 27 (`levelKit.guests`: 1, one more every 4 levels up to 3) plain chips carry a guest, drawn as a white
  badge with someone in it. Taken in a group of 2-4 (`guestComes`), a new friend of the level's family drops onto the
  nearest stack with nobody on it, else onto a new 3-chip column at the nearest side (`guestColumn`: a pair at the
  bottom, so it can be played) — another one to put in his hole; with the table at its full width he cannot sit and
  goes. In a group of 5+, a fuse blast or a power, the guest is shown out and pays as a friend in his hole
  (`inPay`). New keys `tpNewGuest`, `tpGuestIn`, `tpGuestOut` and a rules sentence, 83 catalogues. Simulation: a
  bot that avoids letting them in lets in about 4 % of them — a chip that asks for big groups more than a wall.
- **Tapis!: fuse chips** (`web.138`, 2nd of the « harder Tapis! » series, narmod's idea: « chips that explode ») — from
  level 22 (`levelKit.fuses`: 1, one more every 3 levels up to 4), plain colour chips get a countdown (`fuseS` 16 s,
  down to 10 s at 34; each next one `FUSE_STEP` 5 s later), drawn as a little bomb with its seconds and a sparking
  wick over the stacks (red and beating in the last 5 s). Taken in its group in time, « Boom! »: the 8 cells around
  it go too, chips (sealed or not) and cards, a fuse caught in it goes off as well (`fuseBlast`), each chip blown up
  paying its value ×2. Burnt out, it seals the chips around it (not cards nor other fuses) and goes (`fuseOut`); the
  usual « No more moves! » refill still applies. Not in Zen. New keys `tpNewFuse`, `tpBoom` and a sentence at the
  end of the levels line of `tpRules`, 83 catalogues. Simulation (bot that goes for them): about neutral — 87 % of
  fuses taken in time; a risk/reward chip more than a wall.
- **Hall of Fame: the level beside the score** (`web.123`, narmod: « put the level number next to the score
  everywhere, even if the score decides ») — `hofEnd` sends `lv` (Tapis!, Ace Runner, Ace Dash, House of Cards,
  Poker Run, Who Wins? endless); `/__hof/score` passes it on; `hall-of-fame.js` keeps a whole level 1…999 on the
  line (`levelOf`) and publishes it; the board shows « Lv. n » (`hofLv`, 83 languages) and the Ranking tab a level
  column when a board has one. House of Cards' end screen gains a level chip.
- **Tapis!: smaller scores, a band that holds them** (`web.122`, narmod: « too many digits, from 3-4 million the
  level does not show ») — `tapis-rules.mjs` `lvFactor(lv)` = 1 + (lv − 1)/4 replaces × the level in every pay
  (holes 10, spirits 10, a cleared table 50, 1 a second left, a card hand 10 × its multiplier, a power 3 a chip,
  each × `lvFactor` via `lvPay`), and the chips are worth 1 / 2 / 5 / 20 / 100 (the Joker 10; were 5 / 10 / 25 /
  100 / 500 and 50): a long game's score is about 30 times smaller. The records restart once (`TP_SCORE_KEY` =
  `pth_tp_score3`; the server drops the old Tapis! boards once, `resets.tapis122`, and its ceiling becomes
  20 000 + 1 000 a second). The band: the hand's five slots sit between the score and the blinds, smaller if need
  be (`measureHud`, on every score and on resize), the blinds written 60K/120K past 10 000. The rules' chip values
  updated in the 83 languages.
- **Music player: a header button outside a game, a mini-player in the speaker menu** (`web.120`, audit
  `AUDIT_MUSIQUE_2026-11-15`, mock-ups B1/C1–C4/D1, narmod: « make the music player seen without disturbing
  the players ») — the player was only reachable from the ••• menus. Outside a game (login, lobby, create a
  table, mini-games) a `.music-hdr-btn` note button sits after the ranking trophy and opens the panel; at the
  table nothing is added: the existing `#sound-toggle-btn` carries the music. One visual code everywhere: gold
  equalizer bars (`.mus-eq`) = music playing — on the header button (`.is-playing`) and on the table's speaker
  (`.snd-music`, plus a small badge when the game sounds are muted). `music.mjs` `_render()` now starts with
  `_notifyState()`, which toggles the header buttons and fires `pth-music-state`; `sounds.mjs` listens to it.
  The speaker menu gains a music section (`_musicSectionHtml`): player link, title + previous / pause / next
  while playing, one quiet resume line when stopped (the loud invitation stays outside a game), music volume.
  No new UI string (existing `musicPanelTitle` / `musicPlay` / `musicPause` / `musicNext` / `musicPrev` /
  `musicNowPlaying`). Admin kill switch and `/live` hide the header buttons; the ••• entries stay. Phones: the
  create and mini-games headers use a 4 px gap below 560 px so their title keeps its room
  (`test-i18n-overflow` lobby + create, 83 languages, 360 px: pass). Help « Music player » gets a first
  paragraph in all 83 languages.
- **Poker Run: the arrival's bonus, crashes that cost time** (`web.119`, narmod: « the hard levels are not
  very hard ») — crossing the line multiplies the score by `ARRIVAL_MULT` of the arrival's row (×1 Atlantic City,
  ×1.2, ×1.4, ×1.6, ×1.8, ×2 St. Moritz; none on a time-out), shown on the end screen as « 🏁 town ×n ». A crash
  costs `HIT_TIME` of the road's level (0, 1, 1.5, 2, 2.5, 3 s) on top of the 20 % of chips, with a « −n s » float.
  The rules say both (one sentence in the 83 languages).
- **Poker Run: St. Moritz on ice** (`web.118`) — its theme gets `grip: ICE_GRIP` (0.7) and a bluish road: the
  stick's steering rate and how fast the car answers are scaled by it, and the drift's slip builds ×1.3 sooner.
  At full speed the tightest bend (`CURVE_MAX`) pulls harder than the stick steers: brake below ≈ 0.85 of top speed.
  The Ace warns (❄️⚠️) on taking the fork into it. Test: the same steering moves the car about 40 % less there than
  in Las Vegas.
- **Poker Run: an ending per arrival** (`web.117`, OutRun's goals) — the finish banner carries the town's
  name; crossing the line, the outro lasts `OUTRO_WIN` = 4.2 s (was 1.8, kept as `OUTRO_LOSE` for a time-out) with the
  town's name, « Arrivée » and its own line (`prArrive`, `prEnd_<town>`, 7 strings in the 83 languages) over
  `arrivalFx()` (`poker-run-decor.mjs`, stateless from the outro's time: fireworks for Atlantic City, Macau and
  St. Moritz, confetti for Deauville and Baden-Baden, petals for Sanremo; none with « Reduce animations »). A tap
  or Space after 0.8 s goes to the showdown, whose subtitle names the arrival.
- **Poker Run: a landscape per new circuit** (`web.116`, lot 2 of the OutRun map) — new module
  `games/poker-run-decor.mjs`: `skyLayer()` draws the skyline named by a theme's `skyX` over the sky (desert ridge
  and water tower, banded canyon, Half Dome over a fir line, rolling hills with the Ventoux or Tuscan villages,
  Verdon cliffs over emerald water, Dolomite spires, snowy Alps with St. Moritz's frozen lake, the Black Forest and
  its spa, Macau's neon and Grand Lisboa, Atlantic City's pier and Ferris wheel, Miami's art deco hotels, the
  Biarritz lighthouse, Sanremo's hillside, Deauville's villas and clouds), on its own fixed period and the same
  parallax; a `plain` sky type for those without the old skylines. `drawProp()`: new roadside kinds `route66`
  (shield, telephone poles, cacti), `miami` (lifeguard towers, palms), `lavender`, `snowpine` (snowy firs, red and
  white snow poles), `neon` (signs, lamps). `snowfall()`: screen-space flakes on fixed paths, by the theme's `snow`
  (Stelvio 0.35, St. Moritz 1), fading in with the scene, off with « Reduce animations ». Precached.
- **Poker Run: the OutRun map** (`web.115`, narmod: « the same map as OutRun », six stages kept) — `GRID`: stage
  k offers k + 1 fixed scenes, the row being the rights taken so far; a fork leads to the same row (left) or the
  next one (right) — `forkScenes(k, row)`, replacing the scenes drawn at random. 21 scenes, 32 routes, 6 arrivals
  (casino towns). 16 new scenes (palettes on the existing skylines and roadside props, a new `cypress` prop for
  Provence, Toscana and the Verdon), each with its hills (`HILLS`) and how tight its bends are (`CURV`, × the
  level's, capped at `CURVE_MAX` = 5 so the stick still holds a bend at full speed): flat and open by the sea at
  the top, hairpins in the mountains at the bottom. The course map (end screen and HUD) is drawn as the pyramid:
  rows coloured green → deep red, the route driven in gold with its cards, the scenes out of reach faded, a 🏁 per
  arrival; the ghost's dot follows its own row.
- **Poker Solitaire: the cards left on the pile** (`web.114`, narmod: mock-up « A ») — the badge of Higher or
  Lower's shoe, now `ui.mjs` `countBadge()` (used by both), at the pile's bottom-right corner: the cards left to place,
  the one showing included (25 − placed). The pile is drawn with the player's card backs (`drawBackCard`) instead of
  plain red rectangles, and thins out as it empties: `pileLayers(under)` = a back per 4 cards under the card shown, 6 at
  most.
- **Poker Run: speed and nitro in the band** (`web.113`, narmod: layout « D » of the mock-ups) — two more
  columns after Chips · Time · Level: `KM/H` (`kmhOf`: 240 at top speed, ≈ 350 with the nitro; its bar full at
  `KMH_DIAL` = 360) and `NITRO` (the % left, an orange bar), both orange while it burns; written only when a value
  changes, the bars as `scaleX`. The stage's nitro meter (`.prun-nitro`, web.66) is removed at narmod's request;
  the touch pad's NITRO button keeps its fill.
- **Poker Run: traffic by difficulty** (`web.112`, narmod: « the hard roads are too easy ») — a stage adds
  `extraCars(k, lv)` = 5 × its road's level + its index cars, out of sight ahead (was 3 × level). From level 2 a third
  are slow trucks (20–30 % of top speed) and a third fast sports cars (70–85 %); from level 3 a share of the stage's
  cars (25 / 35 / 45 %) change lane once, 60–130 segments ahead — towards the player's lane when he is beside them —
  after `SWERVE_WARN` = 1 s of amber indicator, sliding over `SWERVE_MOVE` = 0.8 s, never at a fork; from level 4
  convoys (2 then 3): two cars side by side, the third 14–22 segments behind in the lane they leave free. Drawn per
  car in the daily, so its traffic stays the same whatever the timing. Rules updated in the 83 languages;
  `scripts/test-poker-run-traffic.mjs` (9 checks).
- **Who Wins?: a new table and the TV ladder** (`web.111`, narmod) — chosen on mock-ups (layout « B2 »):
  nothing is drawn over the cards any more — banners, the Ace's words, the safe level and the result go to one
  line above the hands; the board sits in the middle with « The board, shared by both hands » above it and the pot
  under it; each hand is right above its own answer button (« ◀ Left » / « Right ▶ », « this hand wins », or the
  hand's name with L'As t'aide); a trap's card pushes the hands up instead of covering them. TV show: the 15-step
  ladder (safe levels ◆, questions won ✓) is a column on the right on a computer and a strip on a phone, where the
  whole ladder is shown between two questions (`STEP_S` = 2.6 s, a tap or Space skips; not with « Reduce
  animations »); the jokers are round medallions under the clock (keys 1 2 3), struck through once used. 14 new
  strings in the 83 languages.
- **Card games painted only when their picture changes — lot 4 of the audit** (`web.110`, narmod) — `games/calm.mjs`:
  a game returning `calm: true` (Who Wins?, Higher or Lower, Poker Solitaire, Bluff, Video Poker) draws into a recorder
  (every `CanvasRenderingContext2D` method and property noted; `measureText`, `getLineDash` and the gradients answered
  at once); when the calls, the canvas size, the transform, the fonts and the images are those of the last frame, the
  canvas already shows it and nothing is painted, else the calls are played as they were — the same picture by
  construction. A drawing changing for 30 frames in a row (a running clock) is drawn directly for a second; a call
  that answers (`getImageData`…), a `Path2D` or a canvas that may change (not `sprites.mjs`' ones, marked `__still`)
  turns it off for the game. Main thread on a still title (DPR 2, software canvas): ≈ 800-880 → 280-360 ms a second;
  Higher or Lower while choosing 953 → 378. Also: `fmt()` keeps one `Intl.NumberFormat` per language, `keyboardFirst()`
  its `matchMedia` query (both were made anew several times a frame).
- **Poker Run and Tapis!: lot 3 of the audit** (`web.109`, narmod) — Poker Run (11 445 canvas calls a frame → about
  2 700 driving straight): consecutive far segments less than a device pixel tall together are drawn as one (same
  theme and lanes; not near the finish, a gate, a ghost road or a theme blend) — road 6 381 → 1 870 calls; the
  sprite pass skips the segments with nothing on them (no clip set and undone: 1 824 → 492); the car (car3d, ~2 800
  calls) is copied from `sprites.mjs` while its yaw holds still (steps of 0.004 rad, under half a pixel), drawn as
  before while it turns and for the flickering nitro flames. Tapis!: the room, spotlight and felt are one picture per
  level when `sceneryStill()` (runner-scenery: no twinkling stars, sea or sparkles; always with reduced motion) —
  774 → 241 calls. `sprites.mjs` now reads the canvas' own transform (a shake's shift kept). Ace Dash left as it is:
  its felt and scenery change at every frame (the camera follows the lanes, the day goes by), keeping them would
  mean visible steps.
- **Video Poker and Tapis!: drawn once, then copied — lot 2 of the audit** (`web.108`, narmod) — `games/sprites.mjs`
  (`spriteCache(shell, max)`): a picture painted once at the canvas' resolution in a small canvas, keyed by what it
  depends on (+ the scale and a fonts epoch), copied with `drawImage` at a whole device pixel; least used beyond
  `max`. Video Poker: the cabinet and marquee, the rings of bulbs (2 or 3 patterns), the title, the screen, the pay
  table (bet, machine, lit row, blink), the panel and each button. Tapis!: every chip at rest (colour, top, seal);
  growing chips and cards drawn as before, the highlight over the copy. Canvas calls a frame: Video Poker 1 670 → 795,
  Tapis! 1 391 → 774; DPR 2 (software canvas), first visit: 33 → 43 and 41 → 50 fps. Same picture (screenshots).
- **Mini-games: smoother rendering, lot 1 of the audit** (`web.107`, narmod; `claude/AUDIT_PERF_MINIJEUX_2026-11-16.md`) —
  `games/quality.mjs` (pure, tested): the canvas starts at the screen's own sharpness (DPR ≤ 2) and steps down
  (1.75, 1.5, 1.25, 1; never below 1) only after two slow windows of 1.5 s (> 30 % of draws late; one window at
  > 70 %); the ratio is kept per game (`pth_gm_q`) and retried one step higher the next time. The refresh is read
  from the quick end of the rAF ticks (at most 60 Hz's; a steady 30 Hz battery saver is not taken for slowness).
  `shell.mjs`: on 120/144/165/240 Hz screens one frame out of `frameStep()` is drawn (60-82 a second; the games
  follow `dt`); `windowOver()` (getComputedStyle on ~36 windows) 4 times a second instead of every frame; the game
  canvas is opaque (`alpha:false`; every game paints its whole background, checked in every state). `cast.mjs`
  and the Ace (`common.mjs`) write `transform` / `clip-path` / `opacity` only when they change. Headless Chromium
  (software canvas, the worst case), DPR 2, first visit: Tapis! 23 → 41 i/s, Poker Run 34 → 41, Ace Dash 38 → 43,
  Video Poker 29 → 33; next visit (the kept ratio): 49 / 44 / 54 / 45. `scripts/perf-games.mjs` measures it.
- **Ranking › Mini-games: unlocked games only** (`web.106`, narmod) — `hofGames()` keeps the games open on this
  device (`currentState()`: trophies, a game played before, the secret word; the House of Cards once found); with
  none, `hofTabOn()` hides the tab.
- **Ranking › Mini-games: the Hall of Fame in one place** (`web.105`, narmod) — a fifth tab in the Ranking window
  (`data-src="hof"`, label `gmTitle`), shown when `/__hof` answers with a setting other than `off`, selected by
  itself when the window opens from the mini-games page. `modules/games/hof-view.mjs` draws it: a game (the
  arcade's order, Poker Drop out, the hidden House of Cards once found), its ranked modes (Video Poker: each
  machine, free and daily), the board as an `rk-table`, the player's line lit. Read only. The tabs wrap on a
  phone. The mini-games' welcome line (`gmIntroHof`, 83 languages) and Ace's Help (Trophies) follow.
- **Tapis!: fewer bonuses** (`web.104`, narmod: « too many rewards: at level 12, 30 Jokers ») — `powerFor()` gives a
  Dealer or a Shuffle from 9 chips (6 until now), the Joker from 13 (9); one power per level (`G.wonLv`) and
  `POWER_MAX` (3) of each; a new level tops the Shuffles up to 1 instead of adding one. A simulation of 12 levels
  gave about 28 Jokers, 15 Dealers and 27 Shuffles before; now 12 powers at most. `tpRules` says it, in the 83 languages.
- **Hall of Fame: back in after « Remove my scores », the field above the keyboard** (`web.103`, narmod) —
  removing one's scores now sets `pth_hof_opt` back to `ask` (the next score that gets in asks, as the first time;
  `hofForgetQ` says so, in the 83 languages); with `no`, the boards show « Take part again » (`hofRejoin`). On a
  phone the name's field is no longer under the keyboard: `keepVisible()` follows the visual viewport and moves the
  end card up while the field has the focus.
- **Hall of Fame: Poker Solitaire, the Ace's Bluff and the House of Cards** (`web.102`, narmod) — the last games:
  `solitaire` (daily, free; 1 000 whatever the time: ten lines, 100 a royal), `bluff` (free, daily, tourney;
  10 000 + 100 a second), `house` (free, daily, zen; 20 000 + 2 000 a second). Every mini-game with a score is ranked
  (Poker Drop and the two-player modes are not). The Bluff's `running()` and its notebook leave the boards out;
  Poker Solitaire gets a test hook (`__pthPS`).
- **Hall of Fame: Who Wins? and Higher or Lower** (`web.101`, narmod) — `server/hall-of-fame.js` ranks `whowins`
  (tv, endless, daily; 200 + 70 a second, the TV show 1 000 000 flat) and `hilo` (hand 20 000 + 5 000 a second;
  tourney and both 2 000 000 + 1 000 000 a second, the All-Ins doubling the stack): a mode may now have its own
  ceiling (`GAMES[g].caps[m]`). Who Wins?' daily gets a ticket for the first game of the day only, as its local
  record. Both games wire the title's 🏆 (↓ when it is on, else the next tile), the end screen's question and the
  boards. The admin names their modes.
- **Hall of Fame: Poker Run and Video Poker** (`web.100`, narmod) — `server/hall-of-fame.js` ranks `poker-run`
  (free, queen, daily; 50 000 + 30 000 a second) and `videopoker`: a board per machine, free (`jacks`, `bonus`,
  `deuces`, `joker`) and daily (`day-jacks`…; 200 000 + 20 000 a second). `GAMES[g].daily` may now list several daily
  modes (`isDaily`), their boards `<game>:<mode>:<day>`, pruned by any daily mode. Video Poker's boards follow the
  title's daily / free choice, its 🏆 key is 1 (↓ switches daily / free); its `running()` leaves the boards out, so
  Escape goes back to the title. The admin names the machines.
- **Hall of Fame: Tapis! and Ace Dash** (`web.99`, narmod) — `server/hall-of-fame.js` ranks `tapis` (classic, folie,
  daily, zen — not the Duel; ceiling 100 000 + 4 000 a second) and `ace-dash` (free, daily, time; 5 000 + 3 000 a
  second). Both games wire `hofStart` / `hofEnd` / `hofPanel` as Ace Runner does: the title's 🏆 chip (or ↓, which on
  Ace Dash's title moves to the next tile only while the Hall of Fame is off), the question on the end screen.
  The admin names their boards. `scripts/test-games-browser.mjs` `hofCheck()` drives any game.
- **Mini-games: the sound button in the header** (`web.98`, narmod) — `#sound-toggle-btn-arcade` in the `#s-arcade`
  header (shared by the games' page and every game), before the ranking: the table's popover (mute, game sounds,
  music volume). `sounds.mjs` keeps both header buttons in step (`SOUND_BTN_IDS`, `aria-pressed`) and closes the
  popover on a tap outside the button it hangs from (`_soundPopBtn`); Ace's Help explains it (`hsSound`).
- **Hall of Fame: taking part is the player's choice** (`web.97`, narmod: « some people will not want to take part, be
  more explicit ») — nothing is sent without a yes: `hofEnd` reads the board first and, when the score would get in,
  asks « N° 7! Enter your score? » with what everyone will see (name, score, date), « Enter it / No thanks » and
  « remember my choice ». `pth_hof_opt` = ask (default) / yes / no, also in Advanced options › Community
  (`adv-hofopt`, synced with the account: `_CFG_WEB_SYNC_KEYS`). « Remove my scores » on the boards
  (`POST /__hof/forget`): every score carries a random browser key (`pth_hof_dev`), kept by the server as a keyed hash
  on its line (`o`, never shown), so all of a browser's lines — and, with an account key, its nickname's — can be taken
  back, even while the Hall of Fame is off; then « never ». An ⓘ line on the boards, a paragraph in Ace's Help
  (Training › Trophies, 83 languages), the privacy page and the admin's note say so. 13 keys × 83 catalogues.
- **Mini-games Hall of Fame — Ace Runner, and « Off » by default** (`web.96`, narmod) — `games/hof.mjs`: `hofStart`
  (a ticket when a run starts), `hofEnd` (on the end screen: the rank, three letters or a nickname to type when the
  score gets in, kept in `pth_hof_name`, or « log in once with your pokerth.net account »), `hofPanel` (the boards on
  the title, a tab per mode, the player's line lit; keys and pad as on the end screen), `hofOn`. Ace Runner wires them:
  the title's 🏆 chip (or ↓) only while the Hall of Fame is on. New setting `off`, the default (narmod: « disable the
  ranking, and make it the default »): no ticket, no score, no board, no account key handed out (`HOFTOK:` only while
  the setting is `account`); the boards are kept for when it is turned back on. `end.mjs` exports its styles. 8 keys
  (`hofTitle`, `hofRank`, `hofOut`, `hofLogin`, `hofName3`, `hofNameFree`, `hofBad`, `hofEmpty`) × 83 catalogues.
- **Mini-games Hall of Fame — server and admin** (`web.95`, narmod; design note `claude/CONCEPTION_HALL_OF_FAME.md`) —
  `server/hall-of-fame.js` (pure) and `hall-of-fame.json` beside `stats.json`: the top 20 of each game and mode and
  the top 10 of the day of a daily challenge (7 days kept), one line per name (its best). The name shown is an admin
  setting (`hofNames`: `account` by default, `initials`, `free`), each setting with its own boards. Account: the proxy
  sends `HOFTOK:{t,n}` after an authenticated login only (like `SYNCTOK:`), a 90-day key the browser keeps
  (`pth_hof_tok`) to enter scores from the mini-games while not connected. Routes `GET /__hof?g=`,
  `POST /__hof/start` (an HMAC-signed ticket, nothing stored), `POST /__hof/score` (ticket, score possible in the time
  played, name, per-address limit in memory and one score per name every 5 s). Admin: Community › Hall of Fame
  (setting, blocked names, banned words for free nicknames, boards with Remove; scope `leaderboard`). Privacy page
  updated. Pilot game: Ace Runner (client next). `scripts/test-hall-of-fame.mjs`.
- **Ace Runner: Daily challenge and Time attack** (`web.94`, narmod) — the title now offers three modes. Daily: the
  obstacles, the items and the deck come from seeded streams (`rng('ar-<day>-obs|item|pow|deck')`, one per spawner so
  the course does not depend on the frame rate), record of the day in `pth_ar_daily`. Time attack: `TIME_S` 90 s to run
  as far as possible, a crash costs `TIME_HIT` 5 s (the obstacle breaks, a short blink) instead of the run; the HUD shows
  the seconds left (red from 10), « Time's up! » ends it, record in `pth_ar_best.time`. The free run keeps the arcade
  card's record. `newDeck(rnd)` takes an optional stream (additive). New key `arModeTimeD` × 83 catalogues.

### Changed
- **Accidental-call blocker: QML behaviour, on by default** (`web.168`) — chat 26/11: « I tried to click on Check but
  it had switched to Call ». Parity `GameActionBar.qml` / `gametableimpl.cpp` and `AccidentallyCallBlocker = 1` by
  default upstream (`configfile.cpp`; the web had it off). While the bar is live (my turn or pre-selection), a change
  of the Check/Call caption locks the Call button for 1 s (dimmed, clicks and keys dropped by its onclick), not in the
  first 0.5 s after the bar comes alive; a Check/Call refused by `doAction`'s race guard also locks it 1 s (QML
  `onActionRejected`). Replaces the web-only « second tap to confirm after a big raise » (`confirmCall`, no longer
  wired). Only the button is guarded: auto modes and pre-armed actions still play. Same option and label
  (`guard_call`, « Prevent accidental Call after a big raise », QML wording); an explicit choice already stored stays.
  `scripts/test-action-bar.mjs` +11.
- **Screen kept awake in the waiting room** (`web.150`) — server log (2026-11-21): 30 of the 33 late or missing
  start ACKs (« start timeout after 20s, starting anyway ») came from web pages, mostly iPhones, often the same
  players several games in a row: the screen locks while the table fills, the page is frozen, and the whole table
  waits up to 20 s. The waiting room lives on `s-lobby`, where the wake lock was released; it is now held while
  seated there (joined or created, not started, not spectating): `net/session.mjs` show() and the visibility
  handler, `ui/lobby.mjs` `_updateLobbyWaitStatus()` (not released while the table is on screen). `ui/misc.mjs`:
  one request at a time, a release while pending wins; `_waitingSeat()`. Tests: `test-misc` extended.
- **Backup offer: from the 3rd day of play** (`web.146`) — a newcomer who answered « Show me » (or did not answer
  « First time on PokerTH? ») used to get the local backup offer at his very next visit, with nothing to back up
  yet: 5 305 shown, 3 222 « Later », 45 backups made (admin, 2026-11-21). `backup-autosave.mjs`: the put-off offer
  (`pth_bak_offer_next`, now « <days>:<last local day> », the legacy `'1'` counting as one day) comes back on the
  3rd distinct day of play (`NEXT_DAYS`). « I already play » on a blank browser still asks « Had a backup? » at
  once; the Firefox offer and the fallback banner are unchanged. Tests: `test-backup-autosave` extended.
- **Tapis!: harder past the final table** (`web.137`, narmod: « too easy from level 20, nothing new, it loops ») —
  every difficulty knob topped out between levels 13 and 25 (5 colours, 0.7 s a chip, full stacks, 8 seals, a row
  every 8 s), so the game played the same from there on. `tapis-rules.mjs`: level 25 opens a new stage — a 6th
  colour (orange ✦, worth 50; `CHIPS[6]`, after the Joker chip so `WILD` keeps its index, colours drawn through
  `colorK`), the seals start again from 2 up to 12 at 45, the rows from 10 s down to 6 s at 41 — and the clock keeps
  tightening past 21 (0.005 s a chip a level, down to 0.6 s at 41). Simulation (greedy bot with one move of
  lookahead, no powers, 8 columns, 1.8 s a move): rounds won at 24 / 25 / 30 / 35 / 40 were 44 / 41 / 48 / 42 / 41 %,
  now 40 / 21 / 9 / 3 / 1 %. Adding the 6th colour on top of 8-12 seals was a wall (7 % at 25), hence the new stage.
  Levels 1-21 unchanged. The Joker chip's top shows the 6 colours. Rules (`tpRules`): « 50 ✦ » in the chip values,
  83 catalogues. First of the « harder Tapis! » series (next: fuse chip, guest chip, chip rain, frozen chip,
  chameleon chip, boss characters).
- **Action bar dead as soon as my action leaves** (`web.130`, narmod: « grey it right away ») — after `doAction`
  the preview bar looked live for a server round trip (until the next `PlayersTurn` re-render applied
  `_actedStreet`) while every click was ignored. `S._actionSent` (set after the send) makes `_barLocked()` true
  at once; it falls on my `PlayersActionDone`, any `PlayersTurn`, `YourActionRejected` (live bar back), a new
  street and `HandStart`. Same end state as before, reached a round trip earlier.
- **Game log: one row inserted, not 500 rebuilt** (`web.129`) — `renderLog(1)` re-ran every thunk and rewrote up
  to 500 rows for each new line (every street by default, every move with « log every action »): ~35 ms with
  CPU ×4 and the panel open, 6.5 ms now. The new row is inserted at the head and the oldest dropped at the cap;
  rows whose role is a function (main pot / side pot) are still re-resolved on every render. Any other case —
  retranslation, clear, a DOM or list it did not write — re-renders it all, as before. Old rows keep the text
  they were written with (a later full render — language change — still replays them). Checked by
  `test-gamelog-browser` (1300 random lines: same DOM as a full render; paused reader keeps its row).
- **Smoother table on every opponent move** (`web.128`) — per opponent message the preview bar was rebuilt and
  `updateBottomLayout` ran twice; z-order's `<body>` observer swept the whole document on every chip / flash
  node added or removed. Now: unchanged preview markup keeps its DOM, the duplicate layout pass is skipped, and
  the z-order sweep ignores removals, checks added subtrees at once and runs the full sweep when the page is
  idle. Measured (Pixel 7 profile, CPU ×4, 150 opponent moves): main-thread time per move median 38 → 19 ms,
  long tasks 160 → 52 (10.1 s → 3.2 s). No visual change.
- **Tapis!: scores toned down, a little harder** (`web.93`, narmod: « the score gets very high fast; 10 levels a bit
  easy ») — the poker multipliers (×2 … ×50) stacked on the chip tiers (×1 / ×2 / ×5) made one big group worth more
  than a round (≈ 1.1 M after 10 levels in a simulation, 85 % from groups). Now `handMult` ×1.25 (pair) … ×3.25
  (royal), tiers ×1 / ×2 / ×3, `inPay` 100 × level (was 250), `cleanPay` 500 × level (was 1 000): ≈ 200 k after 10
  levels. Harder: less colour clustering in `dealRound` (0.20 / 0.38, was 0.26 / 0.46: biggest group ≈ 13 chips
  instead of 16), clock 0.9 s a chip down to 0.7 (was 1.1 → 0.8), 35 s at least (was 45), +12 % a colour past 3 so
  level 13 is no wall: ≈ 20 s to spare a round instead of ≈ 33. Records restart once per device
  (`resetTapisRecord`, `pth_tp_score2`); the rules' « ×5 » is « ×3 » in all 83 catalogues.
- **Tapis!: one touch takes a group** (`web.92`, narmod) — the double touch of `web.86` (Monster Madness'
  « double touch connected tombstones ») felt clumsy on a phone: a single touch now takes the group, as a mouse
  click does; the rules' last line is back to « Tap a chip… » in all 83 catalogues.
- **Tapis!: « Couché ! » instead of « RIP »** (`web.91`, narmod) — when a friend lands in his hole, a little wooden
  sign « Folded! » (`tpFolded`, the poker word: he has folded) pops up by the hole, sways, with a few « z » above it,
  and goes after `SIGN_S` (2.4 s), drawn over the chips and under the friends; the « RIP » headstone is gone.
  `tpFolded` in the 83 catalogues.

### Security
- **Security audit of 2026-11-18** (`web.131`) — (1) `GET /__hof?g=constructor` (or `POST /__hof/start` with
  `g: "__proto__"`) threw in `hall-of-fame.js` (`GAMES[g]` read `Object.prototype`) and **stopped the whole
  proxy** — every player cut off, by one anonymous request, whenever the Hall of Fame is on: games and modes
  are now looked up as own keys only (`gameOf`, `own`); (2) the Hall of Fame account key (`HOFTOK:`) was
  handed out after an authenticated login to *any* server the proxy can reach, so a LAN server of the
  directory could vouch for any pokerth.net nickname and post scores as, or erase the lines of, that player:
  it is now issued only for a login to the active game server (`_hofFromActiveServer`); (3) with a free name
  or initials, a lower score typed under someone else's name took the owner mark of his line, and
  `/__hof/forget` then erased it: an existing mark is kept; (4) dashboard polls (`/admin/status`, `/logs`,
  `/sessions`, `/broadcasts`, `/clock`) never counted wrong keys, an unlimited oracle for guessing the admin
  key: the same stale key repeated stays free, each new wrong key now counts toward the block (10 / 15 min).
  Tests: `test-hall-of-fame` (+6), `test-admin-safety` (+3), `test-admin-clock` updated.
- **`/live` storage isolation fails closed** (`web.132`) — when a browser refused to replace
  `window.localStorage` / `sessionStorage`, `live-storage.js` only warned in the console and `/live` went on
  reading and writing the web client's own keys (same origin as `/` and `/admin`). The store is now
  namespaced through `Storage.prototype` for those objects instead (`getItem` / `setItem` / `removeItem` /
  `key` / `length` / `clear`), the ordinary client untouched. `test-live-storage` +5. Not a security boundary
  either way: same-origin script can still reach the real store — only a separate origin isolates `/live`.
- **`/live` content security policy, report-only** (`web.133`) — `/live` now also sends
  `Content-Security-Policy-Report-Only` (`LIVE_CSP_REPORT_ONLY`): own origin, plus `wss://www.pokerth.net` for
  the direct WebSocket; no external script, no `eval`, no plugin, no `<base>`, forms to the same origin, images
  `'self' data: blob:`. `'unsafe-inline'` stays (≈ 1 000 inline handlers), so this targets exfiltration and
  external payloads, not inline injection. Nothing is blocked yet: `report-uri` and `report-to`
  (`Reporting-Endpoints: live-csp="/__csp-report"`) feed `/__csp-report`, which records both report formats in
  Admin › Errors as mode `live-csp` (blocked URL without its query string, browser-extension reports dropped,
  `/clienterr`'s rate limit). The enforced header is unchanged (`frame-ancestors`). Plan: switch to enforcing
  once a week of reports shows nothing legitimate. `scripts/test-live-csp.mjs` (12 checks).
- **`/live` report-only policy, first week of reports** (`web.155`) — Admin › Errors showed three sources the policy
  would block: `wasm-eval` from `/vendor/sql-wasm.js` (sql.js compiling its `.wasm`, the `.pdb` export) →
  `'wasm-unsafe-eval'` added to `script-src` (WebAssembly only, JS `eval` still refused); the favicon of the
  « PokerTH.net » menu link → `https://www.pokerth.net` added to `img-src`; the Cloudflare Web Analytics beacon the
  pokerth.net zone injects (`static.cloudflareinsights.com`) → kept refused, and its reports (script and
  `cloudflareinsights.com` posts) are no longer recorded (`_CSP_IGNORE`). Still report-only.
  `test-live-csp` (13 checks).
- **Admin key kept per tab** (`web.134`) — the admin page stored its key in `localStorage`, shared by every page
  of the origin: a script injected into `/live` (embedded on pokerth.net, showing every player's names and chat)
  could have read it. It now lives in the tab's `sessionStorage`, which other tabs and frames cannot read; a
  « Remember on this device » box on the login screen keeps the old behaviour (`pth_admin_remember`). A key
  stored before web.134 without that choice moves into the tab on the next load (still logged in). Log out
  clears both stores. `scripts/test-admin-key-storage.mjs` (9 checks).

### Fixed
- **A bridge asked for pokerth.net reaches the game server** (`web.167`) — proxy log 29/11: a page without
  `/app-config` falls back on `pokerth.net:7234` (`pokerth.js`), the Cloudflare web front where no game server
  listens; the bridge never connected, « Mute bridge » after 20 s, « init timeout » for the player. `proxy.js`
  (`_facadeTarget`) now dials the Internet / PokerTH.net server it serves (serverlist or admin-selected: host, port,
  TLS) for `pokerth.net` / `www.pokerth.net`; with no such server nothing changes. `scripts/test-proxy-facade.mjs`.
- **Tab nickname completion in chat works again** (`web.164`) — client error log 26–28/11: « ReferenceError: S is
  not defined » in `_attachChatKeys` (`pokerth.js`). The Tab handler passed `S.myName` to `_rankNickMatches`, but `S`
  is not in scope there (it is local to other IIFEs); it now reads `window.PthState.myName`. Scope analysis
  (eslint-scope) confirms no other unresolved `S` in `pokerth.js`.
- **Long non-Latin chat messages no longer vanish** (`web.162`) — server log 26–28/11: « Invalid packet: 63 » from a web
  client. The server accepts 1–128 BYTES of UTF-8 (`ValidateChatRequestMessage`), the inputs cap 128 characters: in
  Cyrillic, Greek, Arabic, CJK or with emoji the packet was rejected and the message lost silently. New
  `MSG.fitChat` (cut on whole code points, never inside an emoji) used by `buildChat`, `buildGameChat` and
  `buildAdminGlobalNotice`; `sendChat` / `sendGameChat` also show the text as sent. Parity with the Qt client
  (`chattools.cpp`). Tests: `test-messages` (+5).
- **No more 20-second start delay for a sleeping browser** (`web.161`) — server log 26–28/11: 14 of the 17 « start
  timeout after 20 s, no start ACK » were web players (9 on iOS), most gone seconds later: the bridge held the
  session in its grace while the table waited for an answer that could not come. New `server/start-ack.js`: on a
  StartEvent, the bridge sends StartEventAck itself at once when no browser is attached (grace, overflow close),
  or after 3 s when an attached browser stays silent; cancelled by GameStartInitial / GameStartRejoin /
  RemovedFromGame. The browser's own late ack for that game is then dropped — the server counted one, and in the
  lobby the same packet ends the session (`ServerLobbyThread::HandlePacket` → `ERR_SOCK_INVALID_STATE`); in the
  running states it is ignored. Proxy change: needs a full deploy (restart), not a static one. Tests:
  `test-proxy-start-ack` (15), `test-proxy-start-ack-e2e` (real proxy, fake server).
- **Rejoin only when the server offers it** (`web.160`) — server log 26–28/11: ≈ 98 web `RejoinExistingGame` sent
  without an offer; 70 for a game already over (« not running » / « does not exist »), 18 refused (seat released,
  session id mismatch), each shown as « rejoining » then « rejoin failed », and 10 sent a player already out of
  chips back to his empty seat. All 43 offered rejoins succeeded. `onInitAck` now follows the QML client
  (`clientstate.cpp`): a seat is reclaimed only on `InitAck.rejoinGameId`; a local marker without an offer is
  cleared and the lobby shown quietly, and `onGameListNew` spectates that table if it is still running and open to
  spectators (`S._watchAfterResume`, 15 s window; `NetGameInfo.allowSpectators`, field 15). A spectator marker keeps
  its re-spectate join. Tests: `test-msg-lobby` (+3, one rewritten).
- **Same account in two places: no more 30-second ping-pong** (`web.159`) — server log 26–28/11
  (`claude/ANALYSE_LOGS_SERVEUR_2026-11-28.md`): one account, two clients on one machine, 349 logins in 3 h, one every
  32 s. The official server ends an account's session when it logs in elsewhere and sends the old one
  `initPlayerNameInUse` (`ServerLobbyThread::EstablishSession` → `InternalRemovePlayer(…, ERR_NET_PLAYER_NAME_IN_USE)`);
  the web client treated it like a refused login and retried after 30 s, ending the other client, and the 3-try cap
  never tripped because every accepted login reset it. `onError` now tells the two apart with `S._wasAuthenticated`
  (InitAck seen on this upstream; cleared by `onAnnounce`, kept by a proxy rebind): already logged in → no retry,
  login screen + « Connection lost » with the new `connErrElsewhere` (83 languages); a login refused with that code
  keeps the bounded retry. Tests: `test-msg-lobby` (+3).
- **Invite list: no more players seated at another table, no guests** (`web.156`) — reported by sp0ck on 27/11
  (forum t=1298): at an invite-only table, Jimbob2 invited gst while gst was playing a running game; the server
  does not check, relays InviteNotify to the whole table, then answers RejectInvNotify (busy), so the table read
  « Jimbob2 invited gst » for nothing. Since the invite modal arrived (June 2026) the list only left out me and my own
  table. Now parity QML `PlayerListItem.canInvite` (`!isSelf && !guestPlayer && !Lobby.isPlayerInAnyGame`): new
  `InviteLink.canInvitePlayer` / `inviteEligiblePids` (`net/invite-link.mjs`) also leave out anyone seated at a
  waiting or running table and guests (rights 1). Used by the ≡ menu modal and the waiting-room « Invite » column;
  `sendInvite` re-checks at send time and the open modal refreshes on game-list seat changes. `test-invite-link`
  (+9 checks).
- **Tab nickname completion: the exact nickname first** (`web.154`) — lobby chat 21/11 and 24/11: « noob » + Tab
  gave « noobass ». The candidates came in the order players arrived (QML `StaticData.nickComplete` does the same).
  New `public/modules/chat/nick-complete.mjs`: exact nickname (case ignored) first, then the latest speakers of that
  chat (read from its `.who` spans, most recent first), then the rest in list order, my own nickname last; Tab still
  cycles through every match. `pokerth.js` keeps the old order if the module is not loaded. Tests:
  `test-nick-complete`. Same fix worth proposing upstream (QML).
- **Reopened page: no more « nickname in use » for 2 minutes** (`web.151`, audit `claude/AUDIT_FANTOMES_2026-11-21.md`)
  — server log (48 h): 146 logins refused because the same nickname still had a session open, all from the web
  client, 144 of them guests; they also set off 12 of the 13 per-IP login limits. A page closed or killed and
  reopened gets a new proxy sid (sessionStorage), so its old bridge stays in grace (`SESSION_GRACE_MS`, 120 s) and
  the official server refuses the same guest nickname (it replaces an account session itself, never a guest's).
  Fix with the server's own secret, not the IP: the client keeps the GUID of its last session (`pth_lastguid`:
  nick, server, 16 bytes, 24 h; not in training; out of the backup file, kept by the factory reset) and replays it
  as `myLastSessionId` when it has neither the seat marker nor an in-memory GUID; the proxy records each session's
  GUID at InitAck (memory only, never logged) and, on an Init whose nickname AND GUID match a bridge still in grace
  (no browser attached, same upstream), closes that ghost and holds the Init 1 s so the server sees the close first.
  A live tab, another nickname or another GUID: untouched. Accounts too (same rule). Not covered: the `direct`
  transport. Tests: `scripts/test-proxy-ghost.mjs` (fake server + real proxy), `test-msg-lobby` extended.
- **Password table: an empty password no longer disconnects** (`web.148`) — « Join » in the 🔒 prompt with nothing
  typed sent JoinExistingGame with an EMPTY password; the server's validator (password absent or 1..64 bytes) closed
  the session: « Invalid packet: 21 », 32 web sessions in 48 h, mostly guests (server log, 2026-11-21).
  `joinGameWithPassword()` now goes through `MSG.buildJoinGame()`, which leaves an empty password out (→ JoinGameFailed
  invalidPassword: « Wrong password », prompt shown again) and cuts a longer one to 64 UTF-8 bytes; gameId 0 is never
  sent. Test: `scripts/test-join-password.mjs`.
- **Translation where Google is blocked** (`web.145`, player report from China) — a blocked
  `translate.googleapis.com` does not refuse the request, it hangs until the browser's own network timeout
  (20-75 s), so every 🌐 tap waited that long before MyMemory and the `/api/translate` relay (which reaches
  Google from the server) were tried. The direct gtx and MyMemory calls now abort after 4 s (`_trFetch`,
  `AbortController`); a timeout or network error marks that route dead for the rest of the page's life
  (`_trDirectDead`, in memory only), so the next taps go straight to the next step. An HTTP status (429) does
  not. Test: `test-translate-fallback` extended.
- **`inset` spelled out for browsers before Chrome 87 / Safari 14.1** (`web.136`) — older engines drop the `inset` shorthand, so fixed modals (`#game-info-modal`, `#player-info-modal`, `#password-prompt`, `#hands-overlay`…), scrims, the boot splash, the mini-game layers and the felt `::before` lost their position. Every `inset` (60 in `pokerth.css`, 7 in the `<style>` of `pokerth-client.html`/`admin.html`, 24 in CSS built by JS, `invite.mjs` `style.inset`) becomes `top/right/bottom/left` with the same values and `!important` — the exact expansion of the shorthand, so modern browsers compute the same thing. The three `inset: var(--…)` take single-value variables only. `test-bootgate` accepts the longhands.
- **sql.js on browsers before ES2021** (`web.135`, Admin › Errors: « Unexpected token '||=' » in `/vendor/sql-wasm.js:72`, Android 8 · Chrome 84, on every load) — the vendored Emscripten build used logical assignment (Chrome 85+); its five sites (`f||=`, `dc||=`, `jc||=`, `a||=`, `b&&=`, plain identifiers) are rewritten as `x||(x=…)` / `x&&(x=…)`. The file now parses as ES2020; a node round trip (create, insert, export, reopen) gives the same result.
- **« Id guard: » reads as a Diagnostic** (`web.135`) — the Xiaomi-translator id restore (`web.121`) was shown as a Script error: `admin.html` `_erKind`, `admin/overview.mjs` `errKind` and the `errreport.mjs` outcome lane now know it.
- **Pre-actions (off-turn buttons)** (`web.128`, narmod: « a check selected in advance reacts strangely ») —
  (1) any opponent message rebuilt `#g-actions`, so a press whose mousedown and mouseup landed on two different
  buttons fired no click: the preview re-render is now postponed while a preview button is held (pointerdown →
  pointerup, 1.5 s safety net) and skipped outright when the markup is unchanged; (2) a pre-armed Bet with
  `highestBet == 0` was sent as Raise (5), refused by the server's `checkMyAction()` — now 4, like `doRaise`;
  (3) `_runPreAction` disarmed only after `doAction` had re-rendered the preview, leaving the played button
  gold; (4) a bet arriving during the press no longer lets the click arm a Check/Call or Raise for an amount
  the player never saw (`_pressAmountStill`, same rule as doAction's race guard; Fold/All-In unaffected).
- **Proxy connection gap** (`web.127`) — `_scheduleConn` let a burst through: every call inside the window read the
  same `_lastConnAt` and fired together. Each connection now reserves the next free slot of its own `host:port`;
  no gap at all toward the active server while the PROXY protocol header goes to it (the server then rate-limits
  each player's own address), so a mass reconnect no longer queues players.
- **Messages for the new server limits** (`web.126`) — `initBlocked` (7) on a password login now shows
  `connErrPwBlocked` (upstream `d2ef9e2`: up to 15 min per account, 1 h per address, guest login still open) with
  no one-minute countdown nor connect gate; `invalidGame` (1) answering our own CreateGame within 15 s
  (`S._createSentAt`) shows `errCreateLimited` (upstream `4530ce0`: 3 creates in a row then 1 per 5 s, open-table
  cap). Two keys in the 83 languages.
- **PROXY protocol: IPv6 players kept their own address** (`web.125`) — an IPv6 browser on an IPv4 game
  server got `PROXY UNKNOWN`, so the server saw the proxy's address for every IPv6 player and put them all in one
  per-address bucket (guest game creation, failed password logins, upstream `4530ce0`/`d2ef9e2`); `_ppHeader` now
  sends `TCP6` with the IPv4 side IPv4-mapped (`::ffff:a.b.c.d`).
- **Game names with `<` or `>`** (`web.124`) — upstream `cb2d21a` makes the official server refuse them
  (`badGameName`); `_safeGameName` now swaps them for `‹` `›`, typed names and auto names built from the nick
  (« Table {name} », quick game) alike, including the empty-name fallback.
- **Xiaomi browser: the translator no longer breaks the login and the table** (`web.121`, Admin › Errors on
  web.20, Android 16 · Xiaomi) — the browser's page translator renames element ids to `MI_TRANS_ID-<n>`: the
  login form held `MI_TRANS_ID-95` where `#nick` should be, then `#g-round` was null on every turn and street
  (`msg-hand.mjs` `onPlayersTurn` / `onDealRiver`). `<html translate="no">`; an inline id guard (right after
  the error collector) puts a renamed id back at once, capped at 2000 restores, and sends one Diagnostic line
  « Id guard: restored N id(s) » so its effect shows on Admin › Errors; `msg-hand.mjs` writes the round label
  through a null-safe `_setRound()`.
- **Fullscreen refused by some Android WebViews** (`web.121`, « Unhandled rejection: Fullscreen is not
  supported », WebView 138) — `toggleFullscreen()` catches the promise of the request and of the exit; on a
  refusal the fullscreen buttons are hidden, as already done when the API is missing. They are also hidden up
  front when `document.fullscreenEnabled` is `false` (iframe without `allowfullscreen`, some WebViews).
- **Tapis!: the columns close up again, as on the arcade machine** (`web.90`, narmod: the video at 0:56-1:08, looked
  at again with the moon as a fixed point) — web.86 had read the video wrong (« columns never move »). An emptied
  column now goes once its friend is in his hole and the others close up in the middle (`G.xs` eases them, the
  hole closes); « No more moves! » first brings the table back to its full width (`cols0`): columns without a
  friend (`noFriend`, a grave for a hole) are put back on each side in turn, then `refillRows` brings its 2-3 rows
  under all of them (the video at 1:05). The round is won when every friend is in his hole, chips may be left in
  columns without a friend; the board empty too: « Table cleared! » and the bonus. The spirits fly up from the
  graves of the full table (`G.all`, `slot`). `riseRow` skips an empty column again. Tests: the columns close up,
  the refill brings the table back to its full width.

### Changed
- **Poker Drop looks like Connect Four** (`web.89`, narmod: « more like the real Connect Four's board », his pick
  « B » of the mock-ups) — `pokerdrop.mjs`: `frame()` a blue plastic frame (gradient, drop shadow, a light along the
  top, a notch over each column) with a card-shaped window cut in each cell (even-odd path), `feet()` two splayed
  feet; the cards and the one falling are drawn behind it, the marks (who dropped it, the last one) over it; on
  landing a small bounce (`G.bounce`) and a knock (`notifyTick`). `GAP` 3 → 7, room for the frame and the feet in
  the layout, the hand band lowered under them on narrow screens.
- **Tapis!: big groups pay more, the friends drop after their stack** (`web.88`, the two details of the arcade
  video narmod asked for) — in a group the 5th to 8th chips count ×2 and from the 9th ×5 (`tierOf`, Monster Madness'
  100 / 250 / 500 a block), before the hand's multiplier; each chip's points are written on it as it goes, in gold
  for the bigger tiers (`groupPay` returns `each`). When his stack comes down, a friend no longer rides it: he drops
  after it a moment later, the Joker floating down slowly like the arcade's ghost, and lands with a squash; a stack
  going up (a refill) still lifts him at once. Rules, line 4: the tiers (83 catalogues). `test-games.mjs` +1.

### Fixed
- **Tapis!: « No more moves! » no longer undoes itself** (`web.87`, narmod: « hard to finish with one or two
  characters left »; the arcade video looked at again, frame by frame, at 1:05, 1:47, 2:01, 3:40 and 3:55) — one row
  under every column was eaten by the very pair it made, under a lone stack too, so its height did not go down. As in
  Monster Madness, `refillRows` now pushes 2 or 3 rows under every column, in the colours still on the table (the
  video: two colours left, two colours come); the new chip touching a stack takes the colour of its bottom chip (the
  group reaches into the old stack) and an empty column copies its neighbour's new chips row by row. A simulation
  (300 boards, greedy player): two stacks of 8 left, 7.1 refills before → 3.3 now; of 12, 8.6 → 4.1. `recaveRow` stays
  for a fresh deal without a move. `test-games.mjs` +1; `test-games-browser.mjs`: the Duel waits for a falling friend.

### Changed
- **Tapis! plays like Monster Madness** (`web.86`, narmod after the Megatouch arcade video, choices « B » and « double
  touch ») — **columns never move**: an emptied column stays where it is, its friend in his hole (a little grave:
  a mound and a « RIP » headstone); the dealer's recave and the rising rows come up under every column, the empty
  ones too (`recaveRow`, `riseRow`). The round is won when every friend is in his hole, chips may be left: « All in
  their holes! » (`tpAllIn`); with the board empty too, « Table cleared! » and the clean-sweep bonus (it was always
  paid before). The closing-up of `web.77` is gone. **Double touch** on a touch screen: the first touch lights the
  group and its hand (« Touch again to take it », `tpTapAgain`), a touch on it takes it (also for an armed Joker or
  Dealer); the mouse still takes at one click, the keys and pads unchanged. **No more moves!** in the big banner
  (`tpNoMoves`, the recave line under it) and no time taken any more (it waits for a friend still going into his
  hole). **Spirits**: the round won, each friend's spirit flies up out of his hole, see-through, `SPIRIT_PAY` × level
  each (not in the Duel). Rules: the controls line explains the double touch (83 catalogues).
  `test-games.mjs`: recave and rising rows under every column; `test-games-browser.mjs`: columns stay, double touch,
  recave without time.

### Fixed
- **Help: the number of training trophies** (`web.85`, narmod) — the Training mode › Trophies chapter said 28
  trophies; there are 36 across the six categories (27, plus 9 secret ones: the Konami egg and the mini-games'),
  fixed in the 56 help catalogues that have the chapter (native digits kept; the others fall back to English).

### Added
- **Tapis!: the secret trophy and the full rules** (`web.84`, push 6 — the last — of `claude/CONCEPTION_TAPIS.md`;
  tag `v2.1.11-web.84`) — « Clean slate » (`ach_tapis`, « Table rase », secret, 🕳️; `GAME_TROPHY.tapis`): a round
  cleared from level 5 (`TROPHY_LV`) without the dealer recaving (`G.recaved`), Classic or Daily (narmod's choice
  A; not Madness, Zen or Two players). The rules sheet now has 8 lines: what the levels bring and the five modes
  (`tpRules`, 83 catalogues; `test-games.mjs` checks 8 lines and every Tapis! key). `test-games-browser.mjs`: the
  trophy granted without a recave, not with one. `test-login-arcade-browser.mjs`: waits (up to 8 s) for the light of
  the mode's first appearance instead of reading it at once (it waits for the login to settle and the warm-up: it
  failed now and then on a slow machine). `docs/ROADMAP.md`: Tapis! in Delivered.

### Added
- **Tapis!: the Duel** (`web.83`, push 5 of `claude/CONCEPTION_TAPIS.md`, narmod's form A) — a fifth tile, « Two
  players » (`pdTwo`): two players on one screen, each in turn on the same table, `DUEL_ROUNDS` = 3 rounds (each
  started by the other player). Each player has his own score, bonuses and hand of 5: `turnTo(i)` puts the
  current one's away and takes the other's out of `G` (score, inv, hand, bestHand, inTotal, bestCat). A move (a
  group or a power, not the Shuffle) passes the turn once its chips, cards and falling friend have landed
  (`HANDOVER_S`); `TURN_S` = 10 s a move, the HUD bar in the player's colour (gold, blue), the last 3 s ticking;
  too slow, the turn passes. Who empties a stack wins its friend; the dealer recaves free; no clean bonus. The HUD
  shows both scores (« ▶ Player 2 »); the end screen names the winner (`pdWins` / `pdTie`), both scores, the best
  hand of the two. Key `tpDuelD` (83 catalogues). `test-games-browser.mjs`: five tiles, +1 check per screen.

### Added
- **Tapis!: the modes** (`web.82`, push 4 of `claude/CONCEPTION_TAPIS.md`) — four tiles on the title (←/→ on the
  title, records per mode): Classic; **Madness** (no clock: a row rises under every column every
  `folieEvery(lv)` s — 6.5 s down to 2.5 s — and at once when no pair is left; the deal starts at 60 % of the
  height; a dashed red line at `maxRows`, flashing when a stack nears it; a stack over it ends the game, « Too
  high! »; the time bar counts down to the next row); **Daily** (the Classic, every level dealt by
  `rng('tp-' + dayKey() + '-' + level)`, recaves and rising rows too; `pth_tp_daily`); **Zen** (no clock, no
  rising rows, no seals, free recaves, 5 rounds then the end screen). Records: Classic `shell.best`, Madness and
  Zen `pth_tp_best`. `G.recaved` kept per round for the « Table rase » trophy (narmod: a round finished without a
  recave). Keys `tpFolie`, `tpFolieD`, `tpZenD`, `tpOver` (83 catalogues; Daily and Zen reuse `psDaily`,
  `hcModeDailyD`, `hcModeZen`). `test-games-browser.mjs`: four tiles, +1 check per screen.

### Added
- **Tapis!: the levels** (`web.80`, push 3 of `claude/CONCEPTION_TAPIS.md`) — Ace Runner's venues behind the board
  (`drawScenery`, a veil over it), a new one every 4 levels with its name in the banner and a fade, from day to
  night along its levels (`venueAt`, `dayOfLevel`). What each level brings (`levelKit`, `tapis-rules.mjs`): cards
  in the stacks from 2 (`CARD` cells, rank and suit on a cream chip; a group going next to one — or a power taking
  it — sends it flying to the hand of 5 drawn in the HUD's middle; 5 cards pay 100 × level × the hand's
  multiplier, `evalCards`; the best hand is shown on the end screen), Joker chips from 3 (`WILD`, with every
  colour, 50), the Dealer button in a friend's hand from 5 (`castActor().badge`; first into his hole: ×2), sealed
  chips from 9 (steel veil and padlock; never in a group until a group next to them breaks the seal,
  `freedBy`), rows rising from the felt from 13 (`riseRow`, every 14 s down to 8 s). The first time, the Ace says
  what is new (`tpNewCards`, `tpNewWild`, `tpNewDealer`, `tpNewSeal`, `tpNewRise`, 83 catalogues). The recave
  under a lone card or seal brings a pair; the Shuffle keeps cards and seals in place. `test-games.mjs` +8,
  `test-games-browser.mjs` +1 per screen.

### Changed
- **Ace Dash's buttons sideways** (`web.81`, narmod: « in landscape the buttons are badly placed », his pick of
  the layouts) — `ace-dash.mjs`: root class `adash-pad`; on a touch screen in landscape `.pg-play` is a 4-column
  grid: ◀ | the stage | ▲ over ▼ | ▶ (was ◀ ▶ | stage | ▲ ▼); checked in `test-ace-dash-jet.mjs` (21 checks).
- **Bands that hid the play** (`web.78`, narmod: « in Ace Dash and Poker Run you can't see anything ») — Ace Dash:
  `drawBanner` at `HOR − 20` (34 px, 17 px type) over the scenery instead of a third of the height, where it covered
  the far felt for 1.6 s. Poker Run: `.prun-prev` is now a flex row, the two choices at the sides
  (`clamp(84px, 24%, 150px)`, a little more see-through), the stage tag between them; on a phone held sideways the
  grid covered the road and the car.
- **Tapis!: columns close up, the dealer always tops up** (`web.77`, narmod) — once a friend is in his hole, his
  column and hole go and the others slide together in the middle (the chips keep the round's size, `cols0`;
  `G.xs` eases the drawn columns, hit tests follow them); no column is ever apart. No pair left → the dealer
  pushes a row of pairs in from the felt at once (−5 s), even with a Joker or a Dealer button in hand (they
  stay); the free shuffle is gone (the Shuffle stays a power); the check waits for a column to close up. The
  head-out-of-the-hole wave is shorter (1.1 s). `test-games-browser.mjs` +2 checks per screen.

### Added
- **Tapis!: the cast** (`web.76`, push 2 of `claude/CONCEPTION_TAPIS.md`) — `games/cast.mjs`: nine little SVG
  characters on a common rig (100 × 120, feet at 50, 116) — the Suits (Spade black, Heart red, Diamond blue, Club
  green, the colours of the chips), the Figures (King, Queen, Jack, Croupier) and the Joker in both — with poses
  (idle, balance, air, clap, wave, ko), moods (smile, jump, yay, wink, grin, dizzy, scared, ko, love), blinking,
  sweat, eyes that follow a point (`look`) and `clip()` to hide a body in a hole; `castActor()` has the interface of
  `aceActor`. In Tapis!: `castFamily(lv)` — Suits at levels 1-2, Figures at 3-4, two by two, all mixed from 21; the
  eyes follow the lit chip, sweat on a low stack or a short clock, a squash when the stack drops, the others clap
  when one falls, he jumps in, then pops his head out of the hole to wave; dizzy at a Shuffle, KO at the end.
  `test-games.mjs` +2 checks.
- **Tapis! replaces the House of Cards as mini-game n° 4** (`web.75`, narmod 2026-11-15, design note
  `claude/CONCEPTION_TAPIS.md`, in the spirit of Megatouch's Monster Madness) — `games/tapis.mjs` + pure rules
  `games/tapis-rules.mjs`: columns of chips on the felt, one of the Ace's friends on each (the mascot with a hat,
  several actors at once: `aceActor(layer, id)`), a hole under each. 2+ touching chips of one colour leave
  (`groupAt`, the column falls: `removeCells`); an empty column drops its friend into his hole; all in before the
  clock (`timeFor`: 1.1 → 0.8 s a chip) → next blind level. Chips with suit and value (5 ♥, 10 ♦, 25 ♣, 100 ♠,
  500 ★; 4th colour at level 5, 5th at 13); a group is named after a hand by its size (`handOf`) and pays its
  values × that hand; preview of the lit group (cursor or mouse). Powers won by big groups: Dealer (row + column),
  Shuffle, Joker from 9 (a colour); never stuck: a free shuffle then a recave row of pairs (−5 s). Classic mode,
  title / end screens of the arcade, cover in `art.mjs`, 17 keys in 80 languages; `test-games.mjs` 10 checks.
  **The House of Cards becomes the easter-egg bonus**: out of the path (`bonus: true`, `pathGames()`), shown after
  the secret word only (« Bonus 🥚 » card, rainbow « Easter egg » badge); its secret trophy is removed (narmod's
  choice). Server stats: `tapis` in the path, `house` as `BONUS` (open / end only); admin labels.
- **Ace Dash: the pool table in the air** (`web.74`, narmod's idea « a pool table in the air, climb on it for a super
  bonus ») — `ace-dash.mjs`: every `POOL_ROWS`+rnd rows from `POOL_LEVEL` 4 (never with the jetpack), a gold ramp in
  the free lane (nothing before it in that lane), then `G.pool` {z0, z1} at `POOL_Y` 1.35 m over the three lanes,
  `poolLen(speed)` long. Physics: the table is a floor from above (the ramp's backflip, or a well-timed one), its
  underside stops his head from below, he drops at its end. Balls (`kind: 'ball'`, a free lane per row): a hit
  knocks him off (`knockedOff`: the table no longer holds him, safety, no harm), All-In smashes them; gold chips ×2;
  the 8-ball (`eight`): `POOL_CHIPS` 25 chips and a card. No rows under the table and a gap after it. Drawn: its
  shadow on the felt, blue cloth in bands, cushions, wood, pockets, its near edge; what lies beyond it first.
  `adPoolRule` in 83 languages; `test-ace-dash-jet.mjs` 19 checks.
- **Ace Dash: roller skates and the hourglass** (`web.73`, narmod's « skates + a bonus that slows down ») —
  `ace-dash.mjs`: two more power chips in the rotation (`skates` from level 2, `slow`). Skates `SKATE_MS` 8 s:
  speed ×`SKATE_SPEED` 1.2, distance ×`SKATE_DIST` 1.5, lane changes ×2.6 faster; lanes −1 and 3 are the rails
  (`RAIL_X`): grinding there gives `GRIND_PTS` every `GRIND_EVERY` s with sparks (nothing to hit, nothing to pick
  up); the skates off, back on the edge lane. Hourglass `SLOW_MS` 5 s: the update's `dt` × `SLOW_K` 0.5 (the time
  attack's clock too), a warm vignette. Timer bars (teal, sand), skates on his feet. Rules `adBonusRule` in 83
  languages (`rulesMore`); `test-ace-dash-jet.mjs` 13 checks.
- **Ace Dash: the jetpack** (`web.72`, narmod's pick « A + C » of the proposals) — `ace-dash.mjs`: a `jet` pick-up
  every `JET_ROWS`+rnd rows (≈ 800 – 1 000 m) from `JET_LEVEL` 3, never while All-In (taking it ends an All-In).
  `jetHeight(f)`: a climb, `JET_S` 6 s at `JET_Y` 2.4 m, a landing; no collision in flight, jump and duck off, ← →
  on; the camera rises just enough to keep his head under the HUD. Up there a trail of chips (a lane change every
  five) and, ≈ 2.6 s ahead, three face-up cards (`trio`), one per lane, face on with the bonus they would bring;
  the one he flies through joins the hand, the others go back under the deck; better than a pair: fireworks. No
  ground pick-ups while flying; rows stop in time for a clear landing, then `JET_SAFE_MS`. Time attack +`JET_TIME`
  5 s; daily: the same sky (`ad-<day>-jet-<row>`). Drawn: two chip stacks with flames on his back, sparks, a timer
  bar; `look()` is off in flight (his back stays to us). The front canvas gets z-index 396, over the mascot
  (things past him and the texts had been drawn under him). Rules: `adJetRule` in 83 languages through a new
  registry field `rulesMore` (shell: lines added before the keys line). `scripts/test-ace-dash-jet.mjs` (8 checks).
- **Poker Run: « Défi du jour »** (`web.69`, narmod's pick of the proposed modes, OutRun 2's Time Attack) —
  `poker-run.mjs`: a third title tile (📅, today's score). `S(tag)`: in the daily, each draw comes from its own
  stream of the UTC date (`deal.mjs rng`): the deck, the traffic, each stage's road by (stage, scene, level), its
  chips, the scenes of each fork, the cards dealt at time-out — the same forks give the same road whatever the
  timing; no car is drawn anew once passed. The run is recorded (position and lateral every 0.1 s, the picks);
  the best of the day is kept in `pth_prun_daily` with its line and drives as a ghost: see-through car with 👻 when
  on the same road, a pale dot on the HUD's map, the gap in the HUD (time the ghost took to reach where you are).
  `scripts/test-poker-run-daily.mjs` (13 checks).
- **One end screen for every mini-game** (`web.67`, narmod: « no button to play again or go back to the game's
  menu, the scores are not pretty, you don't see the levels reached ») — new `games/end.mjs`: `endScreen(shell, o)`
  draws a card (title, mode line, the hand dealt face down then turned, the score counting up, « new record » ribbon
  or the record, the calculation as chips, a levels block, three stat tiles) and two buttons « Play again » (A) /
  « Game menu » (B); helpers `stepsHtml`, `barsHtml`, `listHtml`. `shell.mjs`: class `gm-end` on the panel, `endBack`
  (B / Esc → the game's menu), `endFocus` (←/→, D-pad), timers dropped when the panel changes. All ten games use it:
  Ace Runner and Ace Dash (the six venues), Poker Run (the course map or the Queen's requests; drifts, overtakes,
  bumps), House of Cards (the floors as bars, gold when the floor's goal was met), Poker Solitaire (the ten lines),
  Video Poker (the credits hand after hand), Who Wins? (answers, the TV ladder, the levels), Higher or Lower (the
  blinds), Ace's Bluff (the hands, 🎭 when a bluff was read), Poker Drop (both scores). Ace Dash's rebuy uses the same
  card (`btnA`/`btnB`, `count`: a ring and 5 s, `note`, `foot`, `keys`: ↓ still says no thanks). Nine new keys in all
  83 languages; `scripts/test-games-gamepad.mjs` drives an end screen with the pad.
- **Poker Run: « Dame de Cœur » mode** (`web.66`, narmod's pick of the proposed modes, OutRun 2's Heart Attack in a poker
  key) — `poker-run.mjs`: a second title tile; the Queen of Hearts (Q♥ in the passenger seat, `seatPoint(o, 0.17)`)
  asks one request per stage (`QUEEN`: drift 2 s, 5 chips, overtake 3, no bumps 10 s, nitro 2 s, flat out 4 s — or,
  30 % of the time before a fork, take the left / the right); a bubble under the HUD (under the fork preview when it
  shows) with progress and a draining bar; `queenHearts()`: ♥♥♥ in half the time, ♥♥ in 80 %, ♥ in time, none
  missed (no bumps and the fork ones: all or nothing); the hearts in the HUD's corner; score × `queenMult(♥)` =
  1 + ♥ / 10; the result lists the requests; record in `pth_prun_best.queen`. Ten new keys in all 83 languages.
  New `scripts/test-poker-run-queen.mjs`.

### Changed
- **Mini-games warmed up ahead** (`web.70`, narmod: « on a new computer, unlocking the arcade mode is very slow,
  the animation is not smooth ») — `ui/login-arcade.mjs warm()`: the page's modules (`games/menu`, `shell`, `title`,
  `end` and their imports — the art, the mascot engine, `ui/backlight`), the Ace's module (new
  `window._guideWarm` in `guide/index.mjs`, his own loader with its retries) and the Cinzel / Inconsolata faces.
  Run in idle time once the mode is on, at once when the secret word is typed; the egg, the trophies' light and
  the header's fold wait for it (2.5–3 s at most). Not attempted offline (a failed module stays failed).
- **Poker Run: no slowing down at forks, a nitro meter** (`web.66`, narmod) — `GATE_SLOW` removed; the rules lose
  « the car slows down before each fork » in all 83 languages. `.prun-nitro` on the stage (bottom left) when the touch
  pad is not shown.
- **Mini-games with a gamepad or a TV remote** (`web.65`, narmod: « with the pad it doesn't work at all — left/right
  like a real game, nitro on a button; up/down in the menus, the rest on buttons; with a pad or a remote only there
  is no way to quit ») — `games/shell.mjs` `pollPad()` reads the pad three ways: menus (the arcade page, a title
  screen: D-pad / stick move, ↑/↓ included — `up`/`down` to a game with `grid`, else previous/next —, A plays, Y
  rules or the title's option, X `n4`, B back), racing (`shell.padMode = 'racing'`, set by Poker Run: ←/→ held,
  A / RT nitro, B / LT / ↓ brake) and the others (as before); ←/→ releases are sent (games ignore them unless they
  steer), the stick counts on its main axis only. The pause panel gets Resume / Quit buttons (focused, ←/→ between
  them; pad A / Start resume, B quits); a remote's Back (`GoBack`, `BrowserBack`, key code 4) acts as Escape and ⏯
  as P. `menu.mjs`: `vert()` row moves, `rules` action (R, Y), the keys line. Poker Run: the car turns about its
  middle (`pivot` 1.0) and the camera no longer leads it to the side it steers to (that held the rear in place).
  New `scripts/test-games-gamepad.mjs` (fake standard pad: menu, title, Poker Run, pause, remote keys, every game).
- **Poker Run: easy left, hard right; truer scenes** (`web.64`, narmod: « left easier, right harder at each fork — all
  rights the hardest, and it pays more; Saint-Tropez is a desert, it should be the Côte d'Azur; climbs and descents in
  the mountains ») — `poker-run.mjs`: the track is a skeleton (`stageStart`, forks, finish) whose stages are shaped
  by templates (`genStage(k, scene, level)`: curve magnitude `0.8 + 0.25d … 1.6 + 0.55d`, fewer straights, shorter
  holds, more S-bends as the level rises; hills by scene × `HILLS`, Chamonix 2.6). A fork's two templates are made
  ready (`prepareFork`), the one the car heads for is laid out (`applyStage`: bends, heights relaid, chips denser),
  the gate makes it final and sets `lvl[k + 1] = lvl[k] + (right ? 1 : 0)`; a harder road adds traffic ahead
  (`addTraffic`, 3 × level) and pays `chipVal = 10 + 5 × level`. Each template starts with 60 straight segments so
  what is seen from the fork does not change. Preview: five pips and the chip value; gate arches green/red.
  `TH.tropez`: garrigue ground, `coast` (beach and sea bands right of the road), `riviera` roadside (umbrella pines,
  villas inland; palms, parasols on the beach). `prRules` gains a sentence on left/right in all 83 languages.
- **Poker Run: a continuous drift, a car with some play** (`web.63`, narmod: « the rear stays stuck, give it some play;
  the drift goes in steps, it should be continuous — the more you turn, the more you drift ») — `poker-run.mjs`: the
  on/off drift (hold 0.3 s, let-go timer, hop) is replaced by `slip` (0 … 1), eased towards a target set by steering
  into the bend × its tightness × the speed (a hard turn on a straight gives a little); lateral motion blends grip and
  slide by `slip`, as do the push out of bends, the tyre smoke and the car's turn; past 0.4 it is a drift (chips,
  charge, sparks), under 0.22 it ends (turbo). The car's yaw is a spring (`yawVel`, ω ≈ 8.4, ζ ≈ 0.6) towards
  sideways speed + slide; `car3d.mjs` takes `o.pivot` (1.3 car widths from the rear here, was 0.9) so the rear swings
  out more.
- **Poker Run: kart-like driving, mini-turbo** (`web.62`, narmod: « closer to Mario Kart, it feels a bit odd »; picked all
  four of: the car pivots, drift + turbo, less drift out of bends, more sense of speed) — `poker-run.mjs`: `CENTRI`
  0.27 → 0.17, `ACCEL` `MAXV / 3.2` (was 4.5); the car's yaw follows its sideways speed (`pv`) and the camera trails it
  (`slide`). Drift: holding into the bend now cancels the push out (`cf`) plus a touch, letting go widens it, steering
  out widens it more instead of ending it; a hop on the way in (`hop`, in `carFrame()`); `charge` grows while drifting,
  blue sparks past `MT_BLUE` (0.9 s), orange past `MT_ORANGE` (1.8 s); `endDrift()` grants `mt` (0.6 / 1.15 s at
  `MT_CAP` 1.32 × top speed, flames on the exhausts), none after a crash. A hit now bounces: pushed aside (`pv`), a
  short spin (`spin`), speed kept to 55–70 %. Speed lines from 78 % of top speed and with the turbo. `prRules` gains a
  sentence on the sparks and the turbo in all 83 languages. `car3d.mjs`: the windscreen lower and narrower, its top
  corners rounded, mapped bilinearly; `drawFinish()` loses the posts' flags.
- **Poker Run: a finish gantry** (`web.61`, narmod: « two posts either side of the road with a flag on top; now it's
  very bland ») — `poker-run.mjs`: `drawFinish()` at `finishSeg`: striped posts outside the verges, a two-row
  checkered banner, a waving chequered flag on each post; the finish line on the road is now a checkerboard (it was
  four black and white stripes).
- **Poker Run: the Ace's car in 3D** (`web.61`, narmod: « in a drift it's ugly; a car in 3/4 in the same style, a real
  rotation, not just the front appearing ») — new `games/car3d.mjs`: the convertible lofted from rounded cross-sections
  (`ST`, doubled to 22 sections × 32 points), the cockpit an opening in the deck, four wheels as cylinders, turned by
  a yaw about its middle, seen from a 0.22 rad pitch, projected orthographically, back-face culled, flat shaded and
  painted far to near; the tail (lights, plate, bumper, exhausts) is drawn on the rear plane by an affine map.
  `drawCar(ctx, o, 'back'|'front')` splits the faces at the driver's depth so the Ace (DOM actor) sits between the two
  canvases; `seatPoint()` places him. In `poker-run.mjs` the car's yaw is `yaw × 1.6 + turn × 0.5`; the hand-drawn
  rear view, `seatShape()`, `turnTf()` and `drawTurnSide()` are gone (tyre marks kept as `skidMarks()`). Fixed: a hit was only checked on the player's segment, so at a low frame
  rate a car could be driven through; it is now checked over the stretch covered in the frame.
- **Poker Run: a drift that looks like one, more traffic, the map while driving** (`web.60`, narmod: « the drift feels
  like the car rocking left and right, not a slide; a bit too quick now; more people; see where you are on the map
  while playing, top right ») — `poker-run.mjs`: new `turn` (−1 … 1, eased in over ~0.3 s): `turnTf()` narrows the
  rear face and pushes it out of the bend, `drawTurnSide()` draws the side that shows (door line, front wing and
  wheel) and the tyre marks; the roll in a drift drops from 0.2 to 0.035 rad. Drift threshold: bend over 1.1, 60 %
  speed, 0.3 s (web.59: 0.9, 55 %, 0.14 s). Traffic: `TRAFFIC = 64` (was 34) built by `newCar()`, three kinds
  (`car`, `van` via `drawVan()`, `sport` with a spoiler), every sixth one doubled side by side; `respawn()` deals a
  new car. HUD: `.prun-mini`, `courseMap(pr, true)` without names or cards, redrawn at each fork, its car moved
  along by `mapCar()`; hidden at the showdown.
- **Poker Run: traffic you can see and get through, easier drifts** (`web.59`, narmod: « I don't see the other cars very
  well; my car has trouble passing between two cars, I crash very often; drifting isn't obvious ») — `poker-run.mjs`:
  the hit distance was 0.36 half-road with lanes 0.66 apart, so two cars side by side left no way through; it is now
  `HIT = 0.25`. The player's car is `W × 0.24` wide (was 0.28: on a phone it was wider than the gap between two cars).
  Traffic in `CAR_COLS` (bright bodies instead of greys), with a dark outline, a plate and, on night scenes
  (`TH.night`: Las Vegas, Monaco), glowing tail lights. Drift: starts in a bend over 0.9 (was 1.3) above 55 % speed
  after 0.14 s (was 0.22 s); a let-go of up to 0.4 s keeps it (a phone swipe's pulse used to end it at once), steering
  the other way ends it; hands off, the car keeps leaning into the bend.
- **Poker Run: two roads at each fork, OutRun's course map** (`web.58`, narmod: « two, like OutRun, it's more logical
  and easier; show the course, how far you went and what was left ») — `games/poker-run.mjs`: a fork is now the
  road's two halves pulling apart (`BR_OFF`), two cards a gate, `branchOfLane()` sends the middle lane's traffic
  either way; the preview has two columns (◀ left / right ▶). The result replaces the text route with
  `courseMap()`: an SVG of the six stages, each fork's two scenes, the route taken in gold with its card, the rest
  in grey, the car at `progress()` and the 🏁. Fixed: the last stage was a short straight after the fifth gate —
  `stageLen(k)` now gives it the length of the others; the plate's « A♠ » slid off centre on iOS Safari (the ♠
  measured in one font and drawn in the emoji one) — the spade is now a vector path; the HUD level showed 6/6 on a
  time-out once the dealer had completed the board.
- **New covers, on the model of Ace Dash** (`web.57`, narmod) — `games/art.mjs`: new `club()` (the dark room and
  its two lamps) and `table()` (the felt in perspective, its wooden rim; returns `at(f, y)`) and `glow()`; Ace
  Runner, House of Cards, Poker Solitaire, Who Wins?, Higher or Lower, the Ace's Bluff and Poker Drop redrawn as
  scenes in the club, without any of the games' screens (buttons, pay table, Tilt gauge, hand slots); Poker Run's
  road no longer forks (one straight road, a card to pick up, chips on the verge); Video Poker at the bar (narmod's
  pick C of three: a bar-top machine showing a royal flush, the shelves of bottles, the Ace on his stool). `feltBg()`
  is gone. The covers are also the dark backdrop of the card games' title screens (`title.mjs`).

### Added
- **One title screen for every mini-game** (`web.55`, narmod: « like Ace Dash or Poker Run, a dark picture of the
  game with the choices over it; a common model, easy to reproduce for a new game ») — new `games/title.mjs`:
  `titleScreen(shell, { id, live, name, hint, modes: [{ icon, label, desc, rec }], sel, options, foot, onPick,
  onOption })` and `titleStep()`. A game with its own scene (Ace Runner, Ace Dash, Poker Run, House of Cards) passes
  `live`; the card games get their cover (`art.mjs`) as a dark backdrop (`.gm-bg`, `preserveAspectRatio slice`).
  Shared CSS in `common.mjs` (`.gm-rec`, `.gm-opts` / `.gm-opt` chips, `.gm-foot`, `.gm-many` for four tiles);
  `shell.panel()` drops the backdrop on every other panel. All ten games use it: Ace Runner and Poker Run get a
  single « Free run » tile; Video Poker's daily / free, Poker Drop's points / sudden death and the Bluff's hourglass
  become option chips; Poker Solitaire's tiles get descriptions. The per-game `*-rec`, `.vp-chip(s)`, `.vp-tiles`,
  `.pd-rule` and `.bl-timer` styles are gone.
- **The Ace's Bluff — the phone layout narmod picked** (`web.54`, mockups A + B, size 1) — `games/bluff.mjs` `L()`:
  on a narrow stage the Ace at `s` 0.26 on the left (0.32 on medium widths, at most 0.4 on wide ones), his two cards
  beside him with the bubble above, the table block (board, pot, your cards, your hand) centred between him and the
  buttons; smaller cards (board ≤ 28 / 44 world px, yours 34 / 44); the community cards 3 + 1 + 1 like the table's
  `.comm-row` (QML: spacing 3, an 8 px item after the flop and the turn) through `L().bx(i)`. The notebook's square
  button is replaced by a `.bl-pill` « 📓 Notebook n » in the HUD (hidden where the notebook is pinned).
- **The Ace's Bluff — all nine proposals** (`web.53`, narmod: « all of them ») — `games/bluff.mjs` rewritten: streets
  (flop / turn / river, `streetAction()` from who wins at the river: `STREET_VALUE`, `STREET_BLUFF` × the character's
  bluff rate); your own bets (Check / Bet / All-In after his check, Fold / Call / Raise facing his bet; he answers with
  `callsYou(cmp, repOf(bets, bluffs))`, a raise folds most of his bluffs); `PERSONAS` (ace, cowboy, gent, trap —
  the tell on value, joker, king; hats through the new `aceActor().hat()`), `personaAt()`; ten `TELLS` drawn bigger
  (sweat, whistle notes, riffled chips, scratch lines on the canvas; faces and poses on the actor); the notebook (HTML,
  pinned on wide stages, 📓 / key 4 on a phone: counts per tell 🎭 / 💪, ★ guesses, your image) with a page turn per
  table; `MODES` free / daily (`rng('bl-'+day)`, `pth_bl_daily`) / tourney (`T_START`, `T_ANTES`, his stack in the HUD,
  `pth_bl_best.tourney`); hourglass `pth_bl_timer` (`DECIDE_S`, quick read within `QUICK_S`: +`QUICK_BONUS`);
  chip flights, pot stacks, All-In shake; the tell's replay after a bluff; HTML buttons with the web client's
  `.btn-action` classes; registry aspect `[0.5, 2.4]`. i18n: 27 new keys (`blMode*D`, `blTimer`, `blQuick`,
  `blNotebook`, `blRep*`, `blReplay`, `blWin`, `blLose`, `blP_*`, `blT_*`) and new `blHint` / `blRules` (7 points)
  in all 83 languages.
- **House of Cards — all nine proposals** (`web.52`, narmod: « all of them ») — `games/house.mjs`: (1) portrait —
  registry aspect `[0.5, 2.4]`, `railAmp()` fits the rail to a narrow stage (speed scaled with it), the camera pans
  sideways (`G.pan`) when the top leans further than the rail reaches; (2) `drawBg()` — Ace Runner's club
  (`drawScenery` venue 0) at the foot (`ROOM_H`), a beamed ceiling with chandeliers up to `ROOF_Y`, then stars and
  moon (clouds and sun in light); (3) `aceActor` `fx` / `look` on land, Perfect streak, hands, misses, bumps;
  (4) Hold box left of the rail (← / → / 1 / tap), once per drop; (5) a goal per floor (`goalFor(level)`) paying
  ×2 (`floorPay`), shown in the HUD; (6) the Joker always Perfect, gold cards (`GOLD_P`) ×2, the glue pot
  (`GLUE`, from level 2) freezes the tilt for `GLUE_MS`; (7) hazards from `WIND_LV` (draught on the falling card)
  and `BUMP_LV` (the waiter: ±0.1 tilt, shake); (8) modes `MODES` free / daily (`rng('hc-'+day)`, `pth_hc_daily`)
  / zen (`ZEN_FLOORS`, `pth_hc_best.zen`) as title tiles; (9) collapse: fluttering, spinning cards that ride the
  camera down (`camDy`) before the showdown. i18n: `hcModeFreeD`, `hcModeDailyD`, `hcModeZen`, `hcModeZenD`,
  `hcGlue`, `hcWind`, `hcBump`, `hcGoalMet`, `hcGold`, `hcHold`, `hcHint` and `hcRules` (8 points) in all 83 languages.
- **Higher or Lower — « épuré » with the ladder, the table's buttons** (`web.51`, narmod's picks after mockups:
  layout 2, gold ▲ ▼) — `games/hilo.mjs`: new `L()` (phone: the ranks' ladder on the left, « Out » cards, the card
  and the shoe with the Ace on it, the hand, the bets or the pot, ▼ / ▲ side by side, Fold or Cash out; wide: the
  table on the left, a right column for the hand, bets and buttons, grown on short screens by `f`); `ladder()` (the
  card's rank gold, higher green, lower red, ranks without a card left faded; the chances beside it on wide). The
  buttons are HTML over the felt (`.hl-ui`) with the web client's classes: `.btn-action.btn-fold` / `.btn-allin`
  / `.btn-raise` (Cash out) — the player's button theme, images included — and `.btn-pct` for Bet / Raise; ▲ ▼
  are `.hl-ud` gold. Canvas buttons (`ui.mjs buttons()`) no longer used here. i18n: `hlOut`, `hlYourHand` in all
  83 languages.
- **Ace Dash — a livelier Ace** (`web.50`, narmod: « less stiff, faces for the events ») — `games/common.mjs`
  `aceActor()` gains `fx(kind)` (Web Animations over the poses: `land` squash, `jump` stretch, `hop`, `shiver`,
  `wobble`, `cheer`) and `look(mood, ms, fromDeg)` (the card turns from his back to us and back, the face held
  meanwhile: `mood()` waits for it), plus the moods `wink`, `grin`, `dizzy`, `love`, `scared`; nothing with
  « reduce animations ». Ace Dash: the card sways with the stride (`adSway`), the body rolls (`adRoll`), the card
  tips forward when he ducks; looks on Salto, Streak, Magnet, All-In, a better hand, a knock, a new venue, a
  rebuy (one at a time, `G.lookAt`).
- **Ace Dash — the long run** (`web.49`, narmod: ideas 1–8 « all of them », after Ace Runner) — `games/ace-dash.mjs`:
  **venues** every `VENUE_LV` 5 levels (`venueAt()`): Ace Runner's `drawScenery()` scaled into the band above the
  horizon (`BG_GY`), the floor beside the table per venue (`FLOOR`), the haze (`HAZE` / sky dimmed to the floor),
  the day going by (`dayAt`), a banner with the venue's name. **Difficulty**: `speedFor()` eases towards
  `SPEED_CAP` 27 m/s, `gapFor()` 1.45 → 0.8 s; venue patterns: low cards (`fly` low, jump), the bouncing button
  (`cy`, duck under or clear it), tall stacks (15 chips), zigzag pairs (`G.zig`), more blocks at the final
  table. Collisions by vertical span (`span()`). **Score**: `dashScore()` = (distance + chip points) + Ace
  Runner's `RUN_BONUS`; old records restart once (`games/index.mjs resetDashRecord`, `pth_ad_score2`), the game
  stays open where it was played (`pth_game_played_ace-dash`, read by `playedGames`). **Modes** (`MODES`, title
  tiles): free (`shell.best`), daily (`rng('ad-<day>-<row>')` per row, seeded deck; `pth_ad_daily`), time attack
  (`TIME_S` 60, `timeHit()` −`TIME_HIT` 5 s, `timeScore()`; `pth_ad_best.time`). **Salto** +25 over a wall /
  button / card / tall stack in a backflip (`o.flipOver`). **Streak**: chip lines as groups (`G.grps`), a whole
  line → `streakUp()` to ×5, a started line missed → ×1; chips worth `CHIP_PTS` × streak. **Magnet** chip
  (`MAGNET_MS` 6 s, purple, a bar over his head). **Rebuy** (`REBUY` 25 chips, once, free and daily; 5 s offer,
  Space / ↓). **Ramps** (`kind: 'ramp'`, `RAMP_V` 8.2, an arc of chips on the jump's path; the next row waits).
  i18n: 12 new keys and the 8-line `adRules` in all 83 languages (the venues' names from `arVenue*`).
- **Ace Dash — running from behind, the backflip** (`web.47`, narmod) — the run cycle seen from behind
  (`.adash-back .run`: `adLeg` lifts each foot with a `scaleY` from the hip, the arms swing short) instead of Ace
  Runner's side-view swing; a second jump in the air (`backflip()`: `JUMP2_V` 7.6, once per jump, buffered as a
  normal jump when falling below `FLIP_LOW`) with a backflip (`ace.place(…, flip)`: `rotateX` round his middle,
  `FLIP_S` 0.6 s, none with reduced motion; `flip` pose: tucked legs). Collisions by height: a card wall
  (1.6 m), the dealer button (its diameter) and a flying card (above `y1`) can now be cleared from above; close
  calls count over them too. `adHint` / `adRules` updated in all 83 languages.
- **Video Poker — a slot machine** (`web.46`, narmod: « more like a slot machine », cabinet B, ideas 1 2 6 8) —
  `games/videopoker.mjs` redrawn as a burgundy cabinet (marquee, chasing `bulbs()`, LED meters on wide screens),
  a green screen, the pay table (phone: two columns; wide: five bet columns, the current bet lit) and five reels
  (`spin()`: staggered stops with clicks, a bounce, the red pay line; reduced motion = quick). Panel buttons:
  HOLD ×5, BET ONE (1→5), BET MAX (5 and deal), Cash out, Deal / Draw / Collect. Rules moved to the new
  `games/videopoker-rules.mjs`: `VARIANTS` jacks (9/6), bonus (8/5, four aces 80), deuces (2s wild), joker
  (53 cards, `JOKER` 52 wild, kings or better); `facts()` counts wild cards, `payOf()` = per credit × bet with
  a natural royal 4,000 at 5 credits. Endless session from 100 credits (no hand limit); the meter counts up
  (`G.shown`). Records per machine: `pth_vp_best` (free) and `pth_vp_daily` (daily seed
  `vp-<day>-<variant>-<hand>`). Test hook `__pthVP` unchanged; `PAY` / `payRow` kept for Jacks or Better.
- **Higher or Lower — three poker modes** (`web.44`, narmod: « more like poker », A + B + C) —
  `games/hilo.mjs` rewritten: `MODES` on the arcade's tiles (records: `pth_game_best_hilo` for « The hand »,
  `pth_hl_best` {tourney, both}: best stack and level). **The hand**: a right guess or a push adds the card to
  the hand; five cards → `showdown()`: pot × `HAND_X[cat]` (×1 … ×4) banked; cash out = pot × `handX()` so far.
  **The tournament**: `STACK0` 1,000, `BLINDS` 12 levels × `BLIND_EVERY` 5 cards (`TOURNEY_CARDS` 60);
  `betAmount()` Bet / Raise (half the stack, ≥ 2 BB) / All-In (keys 1 2 3), `settleBet()` even money (a push
  gives the bet back) — with odds-based payouts every bet would be neutral, even money makes bet sizing matter;
  Fold (key 4, new `n4` in `shell.mjs`) costs the small blind; score = the final stack, 0 when out. **Hand +
  tournament**: the cards won build a hand, the showdown pays `HAND_BB[cat]` big blinds. Poker-table look: an
  oval of felt in a wooden rail, the shoe in a wooden box with its count, chip stacks for the pot / the bet, the
  hand in five places with its name, a showdown band. Trophy: 10 right guesses in a row. 12 keys + `hlHint` and
  `hlRules` (8 lines) × 83. Tests: `test-games` (modes, hand ×, BB, bets, even money, levels),
  `test-games-browser` (showdown, All-In, Fold).
- **The secret word, an easter egg** (`web.40`) — `games/index.mjs` `tryLaunch()` no longer opens the mini-games
  page: it unlocks the mode with every game (`unlockAll`, counted `unlock_word`) and calls
  `ui/login-arcade.mjs` `secretWord(already)`: `loginBackToStep1()` (the header unfolds as from any mode), then
  the card's appearance in its easter-egg variant — `backlight(el, { egg: true })`: a golden egg wobbles and
  cracks where the card will be, its shell flies apart at the flash, rainbow rays, confetti, `eggJingle()`; the
  card's glow runs through the rainbow (`.lc-egg`) — and the Ace's `arcadeEgg` note (« Play now » / « Close »,
  `window.guideArcadeEgg`). Every game already open: no light, the Ace's joke `arcadeEggAgain`. 2 guide keys × 83.
  Tests: `test-login-arcade-browser` (back on the modes, the egg, 10/10, the joke, from the trophies),
  `test-games-browser` (the page through the card).
- **Ace Runner — venues, day and night, the climb, a fairer score** (`web.39`) — new `games/runner-scenery.mjs`
  (precached): `VENUES` (club, Las Vegas, cruise, Monte-Carlo, Macao, final table), `venueOf(level)` one every
  `VENUE_EVERY` = 10 levels, `skyAt(p)` / `dayAt(t)` a day/night cycle of `DAY_S` = 150 s (sun, moon, stars, lit
  windows at night), `drawScenery()` with parallax; a new venue cross-fades in 1.6 s with its name on the banner.
  `ace-runner.mjs`: `speedFor(level, t)` climbs with no plateau (exponential towards 940 px/s, was capped at 800
  around level 18–20), `gapFor(level)` keeps closing; `TIERS` add an obstacle pattern per venue (combo, bouncing
  dealer, triple stacks, rain, drift). Score: `scoreOf(d, ev) = d + d × RUN_BONUS[cat]` (+0 … +300 %) instead of
  `d × MULT` (×1 … ×50), so the hand no longer outweighs the distance; `resetRunnerRecord()` (`index.mjs`, flag
  `pth_ar_score2`) clears the old record once. HUD always light on the painted sky (`.ar-sky`); test hook
  `window.__pthAR` (webdriver only). 6 venue keys + 2 rules lines × 83. Tests: `test-games` (climb, venues, sky,
  score, reset), `test-games-browser` (venue at level 11, « d + bonus (+x %) = score »).
- **Who Wins? — the traps explained** (`web.35`) — `games/whowins.mjs`: after a mistake (or a timeout) on a
  showdown `trapOf()` finds tricky, a card at the bottom of the felt explains it (`TRAP_KEYS`: board, counterfeit,
  wheel, flush, kicker, five; `wrapLines()` wraps by words, or by letters for scripts without spaces), in the three
  modes; the next hand waits 5 s instead of 2.6 s (Space still goes on). 7 keys + a rules sentence × 83. Tests:
  `test-games`, `test-games-browser`.
- **Who Wins? — the Daily challenge** (`web.34`) — `games/whowins.mjs`: mode `daily`: `DAILY_HANDS` = 10 hands
  dealt by `dailyDeals(day)` (seed `pth-whowins-<UTC day>`, levels `DAILY_LEVEL`, from pairs to the Ace's), the same
  for every player, no server; mistakes go on; points as in Endless; only the first game of the day counts
  (`pth_ww_daily` { day, score, right, streak }, `dailyAfter()` / `dayBefore()`), later ones are practice. Tile:
  today's score · 🔥 streak; phone portrait: one mode per line. 8 keys + a rules line × 83. Tests: `test-games`,
  `test-games-browser`.
- **Who Wins? — the TV show** (`web.33`) — `games/whowins.mjs`: mode `tv` (first on the title): 15 questions up
  `LADDER` (100 → 1 000 000 chips), dealt from `TV_LEVEL` (the Endless levels, harder as it climbs), clock
  `TV_EXTRA` = 3 s longer; one mistake or a timeout ends it with the last safe level passed (`SAFE` = questions 5
  and 10, `keptAfter()`); jokers once each — 50/50 (`fiftyOut()`: a wrong answer taken away, its hand crossed out
  or Split greyed), the Ace's help (both hands named in blue), +5 s — as a row of buttons and keys 1 2 3 (new
  shell actions `n1`–`n3`, ignored by the other games). HUD: chips · Question n/15; best chips in `pth_ww_best.tv`.
  Secret trophy: the million (was the Ace's level in Endless). 11 keys + `ach_whowins_d` + a rules line × 83.
- **Storage on this device** (`web.29`) — Advanced options › Reset & backup: `ui/storage-usage.mjs` shows the size of
  the `pth_*` localStorage entries (2 bytes a character) with the five largest groups (`pth_av_*`, `pth_game_best_*`…),
  whether saving works (a probe written, read back, removed) and the other data from `navigator.storage.estimate()`.
  Read only, measured when the section comes into view and on « Refresh ». To check devices where trophies and
  settings are not kept (full or blocked storage; an iOS home-screen app has its own storage). 8 keys × 83 languages.
  Test: `test-storage-usage`.
- **Mini-games mode — 5. the statistics** (`web.25`) — `server/arcade-stats.js` (pure, like `guide-stats.js`): a
  closed list of events posted to `POST /__arcade { ev }` (no visitor id, no name; 400 for anything else), stored
  in `visits.json` (all time, day bucket `ar`, hour cell; bots apart). The unlocking funnel (`unlock_trophies` /
  `unlock_word` once per device, `toast`, `celebrated`, `celebrate_play`, `login_open`, `menu_open`), the path
  (`reveal_1…10`), the games (`open_<id>`, `end_<id>` — `shell.ended()` called once per round by the 10 games),
  training games ended with or without the mode (`train_on` / `train_off`, from a `pth-training-over` event the
  offline server now dispatches, additive). Client: `games/stats.mjs` (offline queue `pth_arcade_q`,
  `pth_no_count` and /live respected). `arcade` is a fifth entry mode (`VISIT_MODES`, `cube-stats.js`,
  `geo-stats.js`, `_pthCountConnect`): one per browser session when the page opens. Admin › Statistics ›
  Mini-games: tiles (unlocked, pages opened, games played, furthest game), the funnel, the path game by game, the
  games, training with / without the mode; the mode in the entry-mode charts and filters (`--m-arc`), left out of
  « game sessions per 100 visits ». `scripts/test-arcade-stats.mjs`; the admin structure tests count the new
  section and mode.
- **Mini-games mode — 4. the animations** (`web.24`) — `modules/ui/backlight.mjs`: a full-screen canvas where the
  page darkens round an element, gold light spills round its edges and rays turn behind it (never over it), then
  a white flash (`onFlash`, where the caller shows the element), sparks and twinkling stars; a short fanfare of our
  own at the flash (`playTone`, so the sound settings apply); « Reduce animations » / `prefers-reduced-motion`: no
  canvas, a fade. Used three times: (1) at the table, the trophy that unlocks the mode is followed by a toast
  « 🕹️ New mode unlocked! » that does not say what it is (`arcadeToast`, `pth_arcade_toast`); (2) the first time
  the unlocked mode is on the login (`pth_arcade_shown`, also after the secret word), its card waits as an empty
  box in the light and rises out of the flash (`.lc-mat`), then the Ace congratulates — tips on or off — with
  « Play now » (`window.guideArcadeMode`, key `arcadeMode` in the 83 guide catalogues; the bubble goes when the
  card is tapped); (3) on the mini-games page, each game newly opened by the trophies is first shown as a mystery
  game, then brought into view and revealed in the light — cover clearing, name written letter by letter, kind and
  buttons popping in — one after the other (`pth_arcade_revealed`; the secret word reveals everything at once).
  `test-login-arcade-browser.mjs` covers the toast, the light, the Ace and the reveal.
- **Mini-games mode — 3. the mini-games page** (`web.23`) — `games/menu.mjs`: every card is numbered in the path
  (`.gm-step`) and the open ones carry their kind, « 🎓 Get better » / « 🎉 Just for fun » (`.gm-kind`, light-theme
  variants). A game its trophies have not opened is a « mystery game » (`.gm-card.lock`): its cover blurred,
  greyed and darkened under a gold « ? » (`.gm-myst`, repainted with the theme), « Mystery game » instead of its
  name, no icon, kind, rules or Play button (a tap, Space or ↓ does nothing), and « 🏆 2 more trophies · 12/14 »
  with a progress bar. Under the page's intro, « 🕹️ 3/10 games open · 7 mystery games to discover » (« All 10
  games are open » after the secret word). 8 keys (`gmKindLearn`, `gmKindFun`, `gmMystery`, `gmNeedOne`, `gmNeed`,
  `gmCountOne`, `gmCount`, `gmCountAll`) in the 83 catalogues; `test-login-arcade-browser.mjs` checks the mystery
  cards.
- **Mini-games mode — 2. the login page** (`web.22`) — a fourth login card « 🕹️ Mini-games » (`#login-card-arcade`,
  `modules/ui/login-arcade.mjs`): hidden until the mode is unlocked (8 trophies or the secret word), it says how
  many games are open (`loginArcadeDesc`, « The Ace's games · 3/10 open », never which ones) and carries a « NEW »
  pill (`loginArcadeNew`) until it is opened once (`pth_arcade_seen`); a tap opens the mini-games page. Refreshed
  when the login comes back on screen, a trophy is won or the language changes. Until the mystery games come
  (step 3), the page lists only the games already open (all of them after the secret word). Help › Trophies says
  that enough trophies bring a fourth mode. 2 keys in the 83 catalogues, 1 paragraph in the 83 help corpora.
  `scripts/test-login-arcade-browser.mjs`.
- **Mini-games mode — 1. the rules** (`web.21`; design note `claude/CONCEPTION_MODE_ARCADE.md`) — the groundwork
  of a fourth login mode, « Mini-games », hidden until enough training trophies are won. `games/index.mjs`: the
  games in a new order that alternates a game to get better at poker (`kind: 'learn'`) and a game for fun
  (`kind: 'fun'`) — Who Wins?, Ace Runner, Higher or Lower, House of Cards, Video Poker, Poker Drop, Poker
  Solitaire, Ace Dash, The Ace's Bluff, Poker Run; `ARCADE_UNLOCK` 8 trophies, then one game every 2 trophies,
  the last at 27 (every trophy that is not secret; the secret ones count too). `arcadeState()` /
  `currentState()` / `trophiesWon()` give the mode's state; the secret word now also unlocks the mode with every
  game, for good, on this device only (`pth_arcade_all`, not synced). Nothing new is shown yet besides the order.
- **Poker Run** (`web.16`; `web.17`: the car's body drawn over the Ace — the mascot kit's z-index kept him on top — and a smaller car; `web.18`: the touch pad becomes ◀ NITRO ▶ — the shell's ▲ relabelled with a nitro gauge, ▼ hidden (↓ still brakes), in landscape ◀ left of the stage, NITRO and ▶ right of it; ▲ / ▼ dropped from the texts; `web.19`: gentler hills, ±420 instead of ±1100, so a crest no longer hides the far road while the signs and chips beyond it show — 22 views in 80 hid more than 20 segments, now about 3; `web.20`: the real cause of the road ending halfway — far away a segment is thinner than a pixel and the next one's ground, drawn 1 px taller to hide seams, covered it; the ground is now painted first and the road over all of it) — a tenth mini-game in the arcade, unlocked at 36 trophies (`unlock`, for the future
  Arcade mode): the Ace drives his convertible on an OutRun-style road. A segment road in pseudo-3D (curves, hills)
  on the shell's canvas, the camera behind the car; six stages from Las Vegas, the first five ending in a fork into
  three branches: the branch taken deals that board card (flop ×3, turn, river) and leads to the next scene
  (Las Vegas, Saint-Tropez, Monument Valley, Chamonix, Monaco — sky, ground, roadside and skyline of their own). The
  car slows down before each fork and a preview names the hand each card makes; every fork adds 22 s to the clock,
  a clock run out lets the dealer complete the board. Steer (held, a swipe nudges), nitro (▲ / Space, refilled by
  chips and drifts), brake (▼), drifts in tight bends, traffic (a hit costs 20 % of the chips). Score: (chips + 5 per
  second left) × the best five-card hand (`poker-hand.mjs`). The SVG Ace sits at the wheel with his card back to us,
  the car's body and his seat painted over him on a second canvas; he reacts to the road (arms up, flails, shrugs,
  waves at the cars he passes, a spin at the finish) with the mascot's bubbles. `games/poker-run.mjs`, a cover in
  `art.mjs`, `prHint` / `prRules` / `prTimeUp` in the 83 catalogues (the rest reuses shared keys).
- **Ace Dash** (`web.15`) — a ninth mini-game in the arcade, unlocked at 33 trophies (`unlock`, for the future
  Arcade mode): Ace Runner seen from behind, on three lanes. Pseudo-3D on the shell's 2D canvas (one perspective
  camera, felt bands scrolling towards the Ace, rails, fog; the camera rises on a portrait stage so the three lanes
  stay in view); the SVG Ace turned round (his card back shows), facing us again when he stops; what has passed him is
  painted on a second canvas over him. Lane changes, a fixed-height jump with the landing buffer, duck held or a
  short roll on a swipe; chip stacks, flying cards, card walls and the rolling dealer button; every row leaves a lane
  free (from level 4 it may hold a stack or a card). Chips (10 points each), face-up cards whose best hand
  multiplies distance + chips (`poker-hand.mjs`, Joker wild), Ace Runner's All-In, insurance, close calls, Blinds up
  and showdown. `games/ace-dash.mjs`, a cover in `art.mjs`, `adHint` / `adRules` in the 83 catalogues (the rest
  reuses Ace Runner's keys). The shell gets a lane mode (`shell.lanes(true)`): swipes on the stage (← → ↑ ↓, a tap
  jumps once the finger is lifted) and ◀ ▶ on the touch pad — one row under the stage in portrait, ◀ ▶ on the left
  and ▲ ▼ on the right in landscape; the other games are unchanged.

### Changed
- **Higher or Lower — the printed felt** (`web.45`, narmod's pick « C » among 4 mockups) — `games/hilo.mjs`:
  `backdrop()` replaces the oval table in its wooden rail: a double gold line round the playing area, the card
  places in dashes, « PokerTH » faintly where there is room; `shoeStack()` replaces the wooden shoe box (a stack
  of backs, the count on a badge); the plain tournament (no hand) gives the cards its room; the hand row and its
  name stay inside the lines. Test hook `__pthHL.layout()`.
- **Ace Runner — the club's furniture** (`web.43`, narmod's pick 2-3-4-5-6-7-8) — `games/runner-scenery.mjs`:
  `tables()` draws `PROPS` in the order of `CLUB_PROPS`: `players` (the card table with players' silhouettes,
  chips, two cards; a seat empty now and then), `bar` (counter, stools, a lit shelf of bottles), `billiard`,
  `slots`, `jukebox`, `lounge` (armchair, side table, floor lamp), `darts` (board and a high table); the final
  table keeps its plain `table`. `drawScenery()` takes `clubProps` to try another order.
- **Ace Runner — softer venues** (`web.42`, narmod: « hard on the eyes, the windows ») — `games/runner-scenery.mjs`:
  muted sky palette (`SKY`), a softer sun and moon, dimmer stars; `haze()` fades far layers into the sky; skyline
  windows 22 % lit at 0.4 alpha (was 45 % at 0.75), thinner neon with less glow; the club's tall windows (bright
  stripes going by) become small arched windows with curtains, wainscoting and wall lamps; the cruise railing
  posts 90 px apart in a soft grey; muted lanterns and lotus tower; dimmer spotlights and flashes; a light veil
  (`VEIL` 0.12) over the whole scenery.
- **The Ace's word on the Mini-games mode** (`web.41`) — `guide/index.mjs`: `arcadeMode` / `arcadeEgg` /
  `arcadeEggAgain` show « Close » only (no « Play now »); `loginPickMode()` calls
  `guideArcadeModeClose(false)` — a mode picked closes it as « Close »; the card's tap
  (`openArcade` → `guideArcadeModeClose(true)`) is now the funnel's `celebrate_play` step (admin label « Mini-games
  opened while the Ace's word is up »). `arcadeReveal` (every trophy): « It opens my arcade of hidden games » →
  « Try it and see what happens… » × 83, since the word now gives the Ace's joke once everything is open.
- **Who Wins? — no Split, the Ace top right, arcade tiles** (`web.38`, narmod) — `games/whowins.mjs`: the Split
  button and ↓ are gone; `find()` never returns a tie, `TRAPS` loses `board`, level 5 `wwT5` becomes Strong hands
  (a full house or better, was Split pots), so the Daily hands change too. The Ace stands top right (in the HUD band,
  the timer bar shortened on phones, the streak label padded), his bubble on his left; the trap card uses the freed
  bottom-left corner. The modes' title uses the arcade's `.gm-tiles` / `.gm-tile` (as Video Poker); `.ww-tab` CSS
  removed. `wwT5`, `wwHint` and rules lines 1 and 7 × 83. Tests updated.
- **Who Wins? — new jokers** (`web.37`, narmod: the 50/50 was useless with three answers) — `JOKERS`: `jswap`
  New hand (another showdown of the question's level, turned over again, a fresh clock), `jace` the Ace's help
  (unchanged), `jsave` Second chance (armed for the question: a wrong answer is crossed out — hand or Split — and the
  question goes on; a timeout still ends it). `fiftyOut()` and +5 s removed. Keys: +`wwJSwap`, `wwJSave`,
  `wwJSaveSay`; −`wwJ50`, `wwJTime`; the TV rules line's jokers sentence × 83.
- **Who Wins? — a trap explained pauses the game** (`web.36`) — no auto-advance while the trap card is shown (was
  5 s): the player goes on with a tap or Space, « Continue ▶ » (`continueBtn`) blinking in the card (steady with
  « Reduce animations »). Test: `test-games-browser`.
- **Who Wins? — modes, Endless** (`web.32`, narmod: no tables; three modes instead — Endless, TV show, Daily
  challenge) — `games/whowins.mjs`: the tables page and its stars are gone (`TABLES` → `LEVELS`, `starsFor` /
  `tableOpen` / `pth_ww_tables` removed); the title shows the modes (`MODES`), first `endless`: 3 hearts, a level
  every `LEVEL_EVERY` = 5 right answers (`levelOf`), a banner on the board at each level, HUD « Level n », best level
  per mode in `pth_ww_best`, result with again / modes. Trophy: 30 right answers (the Ace's level cleared). Keys:
  +`wwModeEndless(D)`, `wwLevel`, `wwLevelLab`, `wwModes`; −7 table keys; rules line 4 × 83. Tests updated.
- **Who Wins? — the tables, 2/3** (`web.31`) — `games/whowins.mjs`: six tables of `TABLE_DEALS` = 10 showdowns,
  3 hearts each (`TABLES`: pairs & high card · flushes & straights · kickers · traps · split pots · the Ace's table,
  5 s, a mix), each dealing what it teaches by rejection sampling (`dealOnce`, `trapOf`: board plays, counterfeited
  pocket pair, wheel, flush vs flush, kicker, only five cards count). Stars (`starsFor`): ★ cleared, ★★ one mistake
  at most, ★★★ none; a star opens the next table (`tableOpen`); stars and best per table in `pth_ww_tables`. Tables
  page (keys ← → ↓, Space) and result (next / again / tables). Secret trophy: the Ace's table cleared (was 20 right
  answers in one game). 14 keys + `ach_whowins_d` + rules lines 3–4 × 83 languages. Tests: `test-games`, `test-games-browser`.
- **Who Wins? — the show, 1/3** (`web.30`, narmod's redesign: TV reveal, tables with stars, traps explained,
  effects) — `games/whowins.mjs`: the hands are dealt face up and the board turned over (`REVEAL`: flop, turn, river,
  card flips) before the clock starts (state `deal`; a tap turns the rest over without answering); a pot of chips
  (3 + streak, up to 10) flies to the winning hand (half to each on a split); a wrong answer shakes the table;
  « On fire » from `FEVER_STREAK` = 5 in a row: gold glow on the board, points doubled (`points()`), HUD label.
  « Reduce animations »: board at once, no shake. Key `wwFever` × 83. Tests: `test-games`, `test-games-browser`.
- **Mini-games: the login header folds like the other modes** (`web.27`) — `ui/login-arcade.mjs`: the card's tap
  folds the header (`loginHeaderFold(true)`, 0.38 s) before the page opens; back on the login, the header (unfolded
  at once by `loginBackToStep1`) is folded again for a frame without its transition, then unfolds in it. Nothing
  with « Reduce animations ». Test: `test-login-arcade-browser`.
- **Login page in landscape** (`web.22`) — on a short landscape screen (≤ 540 px tall, phones) the brand block and
  the Ace's Help button go to the left and the list of modes to the right, under the header bar
  (`#login-step1` lends its children to the card's grid): the four modes fit even at 740 × 360, where the title and
  the last mode used to be cut off. The form step now starts under the header bar too. The brand block's spacing
  moves from inline styles to `pokerth.css`, so the short-screen steps no longer need `!important` (pixel-identical
  on 8 screen sizes × 2 interface sizes, both steps).
- **Default table felt in WebP** — the official fullscreen felt (`table/pokerth-official-fs/felt.png`, 1,980 × 1,200,
  1 MB) is served as `felt.webp` (quality 90, 92 kB): the felt's grain is kept, only slightly softer at 4× zoom
  (approved on side-by-side screenshots of the same table). `theme.mjs`, the inline boot script and the precache point
  at it; `felt.png` stays for table styles saved earlier in `pth_table_css` (`web.7`).
- **Unused Inter faces out of the app** — `fonts/fonts.css` declared, and the service worker precached, the two
  Google Fonts Inter subsets (`inter-latin-wght`, `inter-latin-ext-wght`, 133 kB); the app never loaded them, every
  one of their characters being in the QML Inter declared after them. Both removed from `fonts.css` and the precache;
  the files stay for the SEO pages (`web.6`).
- **Inter split by script** — the QML client's `InterVariable.woff2` (342 kB, loaded whole) is served as nine
  `unicode-range` subsets (`fonts/inter-qml-*.woff2`, `scripts/build-inter-subsets.py`): a Latin page loads Latin +
  symbols, 196 kB instead of 342 kB; Cyrillic, Greek, Vietnamese and Latin-extended pages add their own part.
  Glyphs, advances, axes (opsz, wght) and features are unchanged (checked glyph by glyph); screenshots in 8 languages
  are pixel-identical except a sub-pixel kerning shift where two neighbouring letters fall in two subsets (Polish,
  Turkish, Vietnamese). Latin and symbols are precached; `InterVariable.woff2` stays as the source and for the admin
  page (`web.5`).
- **Blinds sounds loaded when a game starts** — the three « blinds raise » samples (178 kB of the 280 kB of game
  sounds) are fetched at the start of a game (`resetBlindRaises`) or at first need, not at boot: a visitor who does
  not play never downloads them. Offline they still come from the precache. A sample that failed to download is
  tried again (game start, or one minute later at the next sound) instead of falling back to the synth for good
  (`web.4`).
- **No double requests at boot** — the splash's progress bar counts the critical files the app itself loads
  (`PerformanceObserver`, Resource Timing) instead of fetching them a second time: 67 fewer requests per launch.
  A critical file that fails (status ≥ 400) or has not arrived after 6 s is still fetched with retries, which warms
  the cache for « Retry »; browsers without `PerformanceObserver` keep the former behaviour (`web.3`).
- **A lighter first visit** — the service worker precaches English only for the interface, help and Ace's Help
  texts; the player's own language is cached at run time (`CACHE_LANG` message, `modules/sw-lang-cache.mjs`):
  after boot, on a language change and when a new worker takes over. Precache ≈ 10.1 → 4.3 MB (496 → 251 files),
  so offline play is ready much sooner, still complete in the player's language. Offline, a language never used on
  the device cannot be picked (the current one stays, with the usual error toast) (`web.2`).
- **Lighter launches** — the service worker and the boot splash revalidate code with the proxy's ETag
  (`cache:'no-cache'`) instead of downloading it again (`cache:'reload'`). A returning player's launch drops from
  ≈ 2.2 MB / 240 full downloads to 304s only; the precache reuses what the first page load fetched. Freshness
  (the origin answers every request) and offline play are unchanged (`web.1`).
- **The client follows PokerTH 2.1.11** — the build ID sent to the server and the
  build-ID fallbacks in `net/messages.mjs` and `proto/index.mjs` move to 2.1.11 (`web.0`).

### Fixed
- **Under the pool table, he looked on it** (`web.79`, narmod: « when you don't take the pool level it's as if you
  had, except you can't get the chips ») — the Ace (a DOM sprite over the stage canvas) was drawn over the table;
  `ace-dash.mjs`: while he is under it, the table and what lies on it (balls, gold chips, the 8-ball) are drawn on an
  offscreen canvas laid over him at 38 % (`underView()` for the tests); `test-ace-dash-jet.mjs` 20 checks.
- **The backlight under its element on iPhone** (`web.71`, narmod's screen recording) — `ui/backlight.mjs`: the
  canvas was `100vw × 100vh` while drawn in `innerWidth × innerHeight`; in Safari with its bars shown 100vh is the
  tallest viewport, so the bitmap was stretched down (≈ 12 %) and the light and the egg landed under the Mini-games
  card, over « Ace's Help » (the trophies' light and a mystery game's reveal too). Now sized in px to the window,
  resized with `visualViewport` too; checked in `test-login-arcade-browser`.
- **Mini-games' end screen cut off on phones** (`web.68`, narmod's iPhone screenshot) — the card lived in the
  stage, a short band in portrait: `end.mjs` moves the panel to the top of the game root (class `gm-eout`, first
  child so `.pg-panel` still finds it), zooms the card out (`--gm-ez`, ≥ 0.55) when it is still taller than the
  area, a `ResizeObserver` keeps it fitted; `shell.panel()` puts the panel back in the stage.
- **Music player entries** (`web.56`, audit `AUDIT_MUSIQUE_2026-11-15`) — the 🎵 entry of the mini-games overflow
  menu had no id, so `_applyMusicFlag` (admin music kill switch) left it visible as a dead button; it is now
  `#music-toggle-arcade-mob`. `toggleMusicPanel`'s active-state list targeted a non-existent `music-btn-connect`
  and missed the create and arcade entries; it and the `_WIN_BTN` registry now list all five entries.
- **iPad home-screen app — blurred header** (`web.48`, narmod) — iPadOS 26 draws its scroll-edge effect over the
  top of the web view and only replaces the blur by a plain colour when a fixed/sticky element touches the top
  edge (WebKit `fixedContainerEdges`). The headers are in normal flow, so the bar looked fogged. New
  `#pth-top-tint` (`pokerth-client.html` + `pokerth.css`, `data-pwa-iphone` only): fixed, full width, the
  header's opaque `--panel`, `max(5px, safe-area-inset-top)` high, `pointer-events:none`, z-index 21. The
  centred `.cp-title` (create / privacy / arcade) now centres on the content box in standalone (it took the
  inset into account and sat in the status bar); same for the table name on wide screens and the lobby
  « Waiting for players » status.
- **Mini-games already played stay open** (`web.28`) — before the mode (`web.21`) the secret word opened every game
  and kept nothing on the device, so those players fell back to the trophy thresholds and lost games they played.
  `games/index.mjs`: `playedGames(owned)` — a game's own secret trophy (`GAME_TROPHY`) or a best score above 0 — and
  `arcadeState()` keeps those games open (and shows the mode, even below 8 trophies); the menu does not reveal them in
  the light. The others still follow the trophies (narmod, choice B). Tests: `test-games`, `test-login-arcade-browser`.
- **Mini-games light replayed at every visit** (`web.26`) — when the browser refuses to keep the mode's flags
  (storage full or blocked: `setItem` throws), the login appearance, the toast and the menu reveals were replayed on
  every login, every menu visit and after every game. `ui/login-arcade.mjs` and `games/menu.mjs` now also keep the
  flags for the page's life and check that a write was kept; when it is not, there is no light at all (the card and
  the open games are simply shown) instead of a loop. Test: `test-login-arcade-browser` (storage refusing `pth_arcade*`).
- **Sounds: no more « Unable to decode audio data » rejection** — Chrome's `decodeAudioData` returns a promise that
  rejects even when an error callback is given; both call sites in `sounds.mjs` now catch it (the synth fallback
  already played) (`web.14`).
- **Error log noise** — the inline collector ignores the Snapchat iOS in-app bridge (`SCDynimacBridge`), the Outlook
  SafeLinks / CefSharp scanner (« Object Not Found Matching Id:… ») and a crypto-wallet extension (« wallet must has
  at least one account ») (`web.14`).
- **A tap made before the app has started is no longer lost** — the boot overlay holds taps until `pokerth.js` has run,
  but something outside the client can hide it (Android · Chrome 121: overlay `display:none` with none of our classes,
  tap at 6–8 s → « App is not defined »; the web.263 « Retry » safety net cannot show a hidden overlay). The inline
  error collector now holds, in capture phase, any gesture (click, change, input, keydown, mousedown, submit) whose
  inline `on*` handler calls a global that does not exist yet, and replays those handlers once `window.App` appears
  (newest per element, dropped after 20 s). `Boot hold:` diagnostic lines in Admin › Errors; test
  `scripts/test-boot-hold.mjs` (`web.13`).
- **Lobby player count** — `onStatistics` / player-list updates no longer throw when the `#h-players` pill is missing
  (« Cannot set properties of null », seen once on Chrome 156) (`web.13`).
- **Ace's Help survives a failed load** — `modules/guide/index.mjs` imported `mascot/guide.mjs` once with no retry: a
  transient failure surfaced as an unhandled rejection (« Failed to fetch dynamically imported module », seen in the
  error journal) and Ace stayed silent all page. The import is now shared by concurrent callers and retried with a
  cache-buster (`?r=1` after 700 ms, `?r=2` after 2 s, same cadence as the language catalogues); a final failure is
  remembered for the page and `ensureDock()` resolves `null`, which every caller already handles. Outcome lines
  (`Load-failure retry #N recovered` / `… failed, giving up`) go to the error journal (`web.8`).
- **Firefox: objects left behind by an extension** — once an extension that replaced `navigator` is unloaded, reading
  `navigator.userAgent` throws (« can't access dead object »); a node it added from its own compartment throws on any
  property read (« Permission denied to access property "nodeType" »). Seen in the error journal from
  `ui/remote.mjs` (on every key press), `ui/z-order.mjs` (the throw aborted the whole MutationObserver batch, so a
  window opened in it stayed behind) and `guide/index.mjs` `installable()` (unhandled rejection from a timer). These
  reads are now guarded: not a TV, never one of our surfaces, desktop install steps. Regression cases added to
  `test-remote-browser`, `test-z-order` and `test-guide-install` (all three fail on the previous code) (`web.9`).
- **No false Boot stall from browser-injected scripts** — the collector took any « X is not defined » raised by the
  page while `App` was absent for a lost tap on an inline handler, and brought the boot overlay back in its « Retry »
  state. Some browsers inject scripts that report the page as their file (Android 9 WebView: `processRandomSelector`,
  `runCustomize` at `/?lang=zh:1:1`, the page still loading), so a page that was loading fine showed « Retry ». A
  bare global now counts only when one of the page's `on*` attributes calls it (`inHandler()`, one scan per name, a
  miss not remembered while the document is loading; no scan possible → the rule as before). `App is not defined`
  is unchanged. Cases added to `test-errcollect` (`web.10`).
- **More injected-script noise out of the error journal** — `isExtNoise()` now also drops Safari extension frames
  (`webkit-masked-url://`), AdGuard's extended CSS (`standardSelectors`), the Android WebView host scripts
  (`processRandomSelector`, `runCustomize`, `property 'insertStyle'`), the Cloudflare analytics beacon
  (`static.cloudflareinsights.com`) and an in-app ad SDK (« Ad loaded,but … »), errors and rejections alike. None of
  these names exists in the client; the same error raised by our own files is still reported (`web.11`).
- **Admin › Deployment: the Running tile shows the served build** — after a client-only deploy (no restart) it showed
  the proxy's boot version (`2.1.11-web.7`) next to « Up to date », as if the update had not been applied. It now
  shows the build players get, with « proxy code from … » underneath; the boot version stays the headline, in red,
  only when the proxy's own code changed and a restart is needed (`web.12`).

### Upstream 2.1.11 parity
Every client-side item of the upstream 2.1.11 release was already in the 2.1.10-web line:
- **Held-back private messages** — to a player at a running table or offline, and writing to offline partners
  from an existing conversation (upstream `bc4dfb8`, `c3b75c2`; `web.346`).
- **Empty inbox after a same-nick reconnect** (upstream `96ccd04`): nothing to port, the web client resets the
  inbox owner on every session (noted with `web.346`).
- **Connection watchdog** — notice on a stalled connection, faster drop of dead ones (upstream `934457e`;
  `net/watchdog.mjs`, `web.107`).
- **Invitations rejected as busy after a logout** (upstream `52661f2`): a pending invitation is declined with
  its session (`web.106`).
- **Ghost player in the lobby after a second rejoin login** (upstream `31c0166`): stale homonyms dropped,
  running tables exempt (`web.105`); session GUID kept for the rejoin (upstream `fcd25c4`; `web.104`).
- **Start game button for server admins who are not the table admin** (upstream `536c270`): already gated on
  the game admin (`S.amGameAdmin`, from JoinGameAck / GameAdminChanged), never on the server-admin flag.
- **Ace's Help finishing place counting players who left after being knocked out** (upstream `31ade1f`): the
  web guide reads stacks from `S.seatData`, which keeps a player who left (`gone`) with his last stack.
- **Ukrainian** (upstream `d018f0b`): the web client already ships `lang/uk.mjs`.

Not applicable: the Android-only fixes (docked chat and log panels on tablets, chat input keyboard and the last
word lost on send — a browser input already holds the word being typed), the widget 2.1.9.3 build, and the
server-only changes (lobby chat log for moderation, logging of leaves, kicks, TLS handshakes and rejoin decisions,
no server password in the log, idle-restart script). The server keeps accepting the web client at any version
(`MIN_BUILD_ID_WEB` = 0.0.0); `MIN_BUILD_ID_QML` moves to 2.1.10.

## 2.1.10-web line (2026)

Opened with `v2.1.10-web.0` (2026-10-05), following the upstream **2.1.10**
release. Per-build detail is on the
[GitHub Releases](https://github.com/narmod/pokerth-web-client/releases) page;
highlights below.

### Added
- **« Play nearby », step 5: help and Ace's Help** (`web.351`) — a help section « Play nearby (no Internet) »
  (`start.nearby`, in the 83 help corpora: host, guest, same Wi-Fi, seat kept 2 minutes); Ace's Help: `login-nearby`
  (the entry picked → host or join), `lobby-nearby-host` (add each player with a QR code, keep the app open) and
  `lobby-nearby-guest` (the evening scoreboard), in place of the LAN tips (`login-lan` / `lobby-lan` step aside);
  world flags `nearby`, `nearbyHost`, `nearbySel`; « ? » mode on the list entry, Host / Join, Add a player and the
  scoreboard → `start:nearby`. 8 guide keys × 83 catalogues (es-419 = derive(es)); `server/guide-stats.js` counts
  the three contexts.
- **« Play nearby », step 4: in the client** (`web.350`) — the feature is now visible. LAN mode → server list → an
  entry « 👥 Play nearby » after the servers (`ui/lan-directory.mjs`; also shown with no directory at all, i.e. offline),
  remembered per device (`pth_nearby_sel`); picking it swaps Connect for « Host a game » / « Join a game »
  (`body.lan-nearby`). `ui/nearby.mjs`: the host starts the local server and logs in through an in-page socket
  (`window._nearbyConnect`, taken by a new branch of `App.connect`, which also skips the /app-config gate, the
  mode-swap delay and the address check for it); « Add a player » (lobby header, game menu) shows the invitation QR /
  Share / Copy and reads the answer (scanner, paste, or a link relayed from another tab); the guest scans / pastes /
  opens the host's link, shows his answer, and is logged in when the link is up (`guestAnswer({ deferOpen })` +
  `start()`, so the client never misses the Announce). Session treated as LAN except: no family leaderboard push, no
  lifetime stats (`S._nearbyBoard`, `msg-lobby.mjs`), the stats overlay's leaderboard tab and a « 📊 Evening
  scoreboard » window show the host's board (`renderBoard` reads it, message type 240 wired in `messages.mjs` /
  `pokerth.js`), no automatic reconnection: a dropped guest gets the join dialog back with « pair again within 2
  minutes » (`_closeIsTerminal`, `_armRejoin` so the next login reclaims the seat), `App.disconnect` stops the host's
  server; « one table at a time » for JoinGameFailed 9; a host gets a leave warning and a screen wake lock; an offer
  link opened at start-up selects LAN → Play nearby and opens the join dialog. Admin switch **`nearby_play`**
  (Features, on by default). 21 keys (`nbEntry` … `nbOneTable`) in 83 languages. Tests:
  `scripts/test-nearby-ui-browser.mjs` (30, two Chrome contexts on the real client, page served with no proxy and no
  /app-config: entry, Host / Join, pairing by copy / paste, lobby chat, a table created with the usual form, joined,
  started with bots, each player dealt his own cards, the host leaving, the admin switch). Still to come: the help
  page and Ace's Help.
- **« Play nearby », step 3: handing the codes over** (`web.349`) — still no visible change (the UI is step 4); the
  building blocks carry no player-facing text, step 4 brings it, translated. `lan/codes.mjs`: every code travels as a
  link to the client (`#lan-offer=<code>` / `#lan-answer=<code>`), so the phone's own camera app works too;
  `readCode()` takes the link, the bare code or any message containing either (wrapped lines included) and checks
  it; `drawQr()` (vendored `qrcode-generator`, level M, black on white, quiet zone, sharp on dense screens) — an
  offer link is about 175–200 characters, a 53×53 to 57×57 QR code; `shareLink()` uses the system share sheet
  (AirDrop / Quick Share / messengers) and falls back to the clipboard. `lan/qr-scan.mjs`: in-app scanner, the
  browser's BarcodeDetector where it exists, otherwise **jsQR** (`public/vendor/jsqr.mjs`, v1.4.0, Apache-2.0,
  minified, loaded on demand and precached for offline use), clean error codes (`insecure`, `no-camera`,
  `camera-denied`, `camera-error`). `lan/link-relay.mjs`: a code link opened in a NEW tab (camera app, AirDrop) is
  handed to the game tab over a BroadcastChannel, which confirms. Tests: `scripts/test-nearby.mjs` (101: links,
  paste, QR round trip through jsQR, tab relay) and `scripts/test-nearby-codes-browser.mjs` (14, two Chrome
  browsers: the host's QR shown on screen is read by the guest's camera — Chrome's fake capture fed with the very
  picture — the answer link opens in a new host tab and is relayed, the pairing completes over WebRTC).
- **« Play nearby », step 2: the WebRTC link and seat recovery** (`web.348`) — still no visible change (the UI
  comes in step 4). `lan/signal.mjs`: the connection code exchanged by people (QR / share sheet / paste in step 3)
  — the host's offer, then the guest's answer, each about 130–180 characters instead of a 1–3 KB SDP: protocol
  version, slot (pairs an answer with its invitation), BUILD_VERSION (host and guests must match), the host's
  nickname, ICE credentials, SHA-256 DTLS fingerprint, DTLS role and the UDP host candidates (IPv4, IPv6, mDNS
  `<uuid>.local`); the SDP is rebuilt from a fixed template. `lan/rtc-link.mjs`: `hostInvite()` / `guestAnswer()`,
  one private DataChannel per guest, no STUN / TURN / server, one PokerTH frame per message; a Wi-Fi hiccup is
  tolerated for 15 s before the link is given up; an unfinished pairing is dropped after 3 minutes.
  `lan/protocol.mjs`: the shared wire constants (a guest never loads the server). Seat recovery in
  `local-server.mjs`: a player whose link drops during a game keeps his seat for 2 minutes (« away »: his turns are
  checked or folded at once, seat state sessionInactive, nickname reserved), pairs again and logs in with the same
  nickname + the session GUID of his InitAck (what the client already replays) → `InitAck.rejoinGameId`, his
  `RejoinExistingGame` → `JoinGameAck` + `GameStartRejoin`, same player id, dealt in from the next hand.
  `PipeSocket` keeps frames that arrive before `onopen`. Tests: `scripts/test-nearby.mjs` (90: codes from Chrome,
  Firefox and Safari style SDPs, malformed codes, away / grace / recovery) and `scripts/test-nearby-rtc-browser.mjs`
  (26, two Chrome contexts over real DataChannels: pairing, other build and wrong slot refused, lobby chat both
  ways, a table across the link, drop mid-game and recovery after a new pairing).
- **« Play nearby », step 1: the local server** (`web.347`) — groundwork for playing together in one room with no
  Internet and no server (design: one phone hosts, the others connect peer-to-peer). No visible change yet: nothing
  imports these modules until the UI step. `public/modules/lan/local-server.mjs` is a small PokerTH server that runs
  in a tab: lobby (PlayerList, lobby / game / private chat, PlayerInfo), ONE table at a time (create, join, admin
  hand-over, kick before the start, « + Bots » with the training bots, StartEvent acks), the training engine
  untouched, HandStart carrying each player's OWN hole cards only, every frame checked (own seat, own turn, admin
  rights), duplicate nicknames refused (`initPlayerNameInUse`), a dropped player folds out. No achievements, bot
  reactions or easter eggs. `lan/scoreboard.mjs`: the evening scoreboard (LAN leaderboard columns), adding up while
  the same humans play, wiped when the line-up changes, bots ignored, never stored; sent in a message of our own
  (type 240, outside PokerTH's numbering). `lan/pipe-socket.mjs`: a WebSocket look-alike (in-page socket for the
  host); `lan/bc-link.mjs`: a BroadcastChannel carrier between tabs, for tests and development only. Precached
  for offline use. Tests: `scripts/test-nearby.mjs` (58, deterministic, plus real BroadcastChannels).

### Changed
- **« Play nearby »: adding players without looking for a button** (`web.354`) — once the host is in his lobby,
  « Add a player » opens by itself; when a player has joined, the window offers « ＋ Add another player » or « Done,
  let's play » (keys `nbAddAnother`, `nbDone` × 83). In the waiting room, the host's « Invite friends » opens « Add a
  player » instead of a useless server link (`App.shareTableLink`), and a guest no longer has that button.
  `scripts/test-nearby-ui-browser.mjs` 30 → 35.
- **« Play nearby » is off by default** (`web.353`) — the admin switch `nearby_play` is now unticked until an admin
  ticks it. Feature switches can be `defaultOff`: `featureOffList()` adds them to the list sent to the clients and to
  the dashboard unless they are in `_adminConfig.featureOn` (saved from the dashboard, kept by backup / restore). The
  client offers the entry only once the site's switches are known (`/app-config` now, or the list kept from the last
  visit). `scripts/test-admin-config-io.mjs` checks off by default, ticked, saved and unticked.
- **Held-back private messages** (`web.346`) — parity upstream `bc4dfb8a` (server holds PMs to players at a running
  table or offline, `pending_private_message`, delivered at game end / next login; limits 2 per sender and target,
  20 per target, 20 per sender, 30 days). The envelope stays on players at a running table and `sendTo` no longer
  refuses them; an offline partner of an existing conversation is written to by name
  (`MSG.buildPrivateChatToName`: `ChatRequestMessage.targetPlayerName` = field 4, explicit `targetPlayerId` 0 so an
  older server rejects it). The dialogue shows the playing / offline notice above the input (`noticeKey`, parity
  `privateMessageNotice`), `/msg` posts it once in the lobby chat; `ChatRejectMessage.rejectReason` = 1
  (`rejectReasonPendingLimit`, fields 3/4 name the partner) drops the line and switches to the « not delivered »
  wording until that game ends or the partner is back. 4 keys (`pmNoticePlaying`, `pmNoticeOffline`,
  `pmLimitPlaying`, `pmLimitOffline`) in 83 languages (upstream `.ts` reused where present), help note updated.
  Upstream `96ccd04c` (empty inbox after a same-nick reconnect) needs nothing here: the owner is reset per session.
- **Restore picks the backup file** (`web.345`) — admin stats (2026-10-29): since `web.267` counted the outcomes,
  27 restores tapped → 27 `restore_abort`, 0 `restored`; 22 backups created in all. The folder picker did not show
  the `.json` the player was looking for (nor the one the manual export left in Downloads), and « I already play »
  put Restore first to players who had never made a backup. Restore (Ace's bubble and fallback banner) now opens
  `showOpenFilePicker` (`.json`, starts in Downloads, any file name), shared tail `_applyBackupFile()`; a remembered
  folder is still read first. Restoring from a file does not remember a folder: automatic writing waits for one
  (Create, or Advanced options). « I already play » now asks « Already have a backup file of your settings on this
  computer? » (`bakReturning`, 83 languages) with Create first in line. Same events, server unchanged. Tests:
  `scripts/test-backup-autosave.mjs` (+10), `scripts/test-guide-offer-order.mjs`, `scripts/test-backup-restore-browser.mjs`.
- **No Assistance on pokerth.net** (`web.338`) — the hand-strength assistance (web-only extra) was available at
  every non-Ranking table on pokerth.net, BBC Steps and WEC games included. Connected to pokerth.net (guest or account)
  it is now gone: no banner, no detached window, and its two rows (Assistance, Assistance display) are hidden in
  Advanced options and left out of the options search. It stays in training and on LAN / dedicated servers (still
  off at Ranking tables there); the player's choice is kept. The Odds tab (QML parity) is unchanged. Help updated in
  all languages. Tests: `scripts/test-odds-panel.mjs` (+8).
- **Admin › Overview: « Update check failed »** (`web.336`) — when reading the upstream failed (`git fetch` refused,
  network…), `update.available` stayed false and the Overview showed no card, or « All clear », while updates could be
  waiting; the error was on Deployment only. An amber card now gives the error (120 characters) and when the check ran,
  and leads to Deployment. Not shown on an install without git. Test: `scripts/test-admin-overview.mjs` (+4).

### Fixed
- **« Play nearby »: the in-app scanner did not read the connection QR code on a real phone** (`web.352`) — the
  code (~210-character link, 61 modules at level M) gave the camera about 3 pixels per module: the camera was left at
  its default resolution (often 640 × 480) and the fallback decoder (jsQR: Safari / iOS, Firefox) read a frame cut
  down to 720 px wide. Now: the camera is asked for 1920 × 1080 with continuous autofocus; jsQR alternates the centre
  square at full resolution with the whole frame (`frameRect`, ≤ 1080 px a side); the code is drawn at level L (53–57
  modules), larger (up to 300 CSS px) and sharp (whole device pixels per module, no resampling); a QR code read but
  not the one awaited now says so instead of scanning in silence. `scripts/test-nearby-scan-browser.mjs` (8: blurred,
  low-contrast « photos » of the code through Chrome's fake camera).
- **Client address could be forged** (`web.344`) — `clientIp()` feeds bans, per-IP caps, the admin brute-force
  guard, the anti-abuse limits of web.342 and the PROXY header sent to the game server. Behind a reverse proxy it
  trusted the *first* `X-Forwarded-For` entry, which the client chooses under nginx's
  `$proxy_add_x_forwarded_for`, and any `CF-Connecting-IP`, forgeable by reaching the origin without Cloudflare: a
  player could dodge a ban or pin one on another address. It now takes the rightmost entry (the one the reverse
  proxy appended), else `X-Real-IP`; `CF-Connecting-IP` counts only when that hop is a Cloudflare edge (published
  ranges built in, `CLOUDFLARE_IPS` to override), or when the reverse proxy forwards no hop at all (as before).
  `docs/SECURITY.md` and `.env.example` updated. Test: `scripts/test-client-ip.mjs` (new).
- **Pack import on the Docker image; follow-ups of the audit** (`web.343`) — a review of web.340–342 found:
  - *Every pack upload refused in Docker* (`web.342` regression) — the size check before extraction called
    `unzip -Zt`; the image (`node:20-alpine`) has BusyBox unzip, which has no `-Z`, so every deck / seat / table
    pack got « not a valid .zip archive ». The check could also be fooled: the sizes it read are declared by the
    archive (a member declared 1000 bytes wrote 314 MB). Packs are now unpacked in JS (`_unzipFlat`): flat
    (basename only, like `unzip -j`), regular files only (no symlink ever written), at most 400 entries, and
    `inflateRawSync`'s `maxOutputLength` stops at the real 200 MB budget. No dependency on the system `unzip`
    for packs any more.
  - *Music links without a scheme* — `musicUrl` (`web.340`) dropped `creativecommons.org/licenses/by/4.0/`;
    a bare domain is now completed with `https://`.
  - `scripts/test-proxy-hardening.mjs` waits for the two held readers to close (failed about 1 run in 3).
  - Tests: `scripts/test-pkg-unzip.mjs` (new), `scripts/test-proxy-hardening.mjs` (+1).
- **Proxy hardening from an audit, part 3: abuse and robustness** (`web.342`):
  - *LAN directory* — the private-address check knew only the dotted `::ffff:a.b.c.d` form: `::ffff:7f00:1`,
    `::ffff:a00:5`, `0:0:0:0:0:0:0:1`, IPv4-compatible, 6to4 and Teredo spellings passed and the probe dialled them
    (anonymous scan of the operator's network on the allowed ports). It now goes through `net.BlockList`, which
    knows every spelling. A proposal starts a probe whether or not it is accepted: proposals now share the tests'
    hourly budget per address (only accepted ones were counted).
  - *REACT relay* — handled before any login, with a free sender id and up to 32 KB: anyone could show any text
    over any seat to every player of the same server. Now only from a session the server accepted (InitAck), under
    the player id the server gave it, one emoji (64 bytes) without markup characters.
  - *Public beacons and relays* — `/__visit`, `/__music`, `/__guide`, `/__music-vote`: 600 per 10 min per address
    (300 000 random visitor ids took `visits.json` to 20 MB and stalled the event loop on each save), counted in
    memory under a per-process salted hash (the statistics routes still never read the address); poll answers:
    30 new votes per hour per address (3000 in 2 s from one script); `/pdb-analyse`: 10 per hour per address
    (pokerth.net blocks this host after 4 failed uploads, for everyone), and an oversized upstream answer now gets a
    reply instead of a request left hanging. `/api/ranking` is cached on the parameters it uses (any `&x=N` was a
    miss and an upstream fetch); `/api/player` refuses a nickname past 64 characters; the relay cache is bounded at
    insert, not only at the 10-minute purge. User-Agents are cut to 512 characters (a 16 KB one cost ~29 ms of
    event loop per beacon).
  - *Image relays* — `/api/forumimg` and `/api/award-img` forwarded any content type from this origin; only raster
    image types go through (415 otherwise).
  - *Connections* — browser → server bytes stop at 256 KB queued on an upstream that does not read (the socket is
    closed, like the 1 MiB guard the other way).
  - *Packs* — a zip is checked from its central directory before extraction: at most 400 files and 200 MB
    unpacked (a 1.4 MB zip unpacking to 1.5 GB froze every game); `unzip` gets a timeout.
  - *State files* — `admin-config.json` (Discord webhook, Arena key) is written 0600 through a temp file and a
    rename; `lan-boards.json` through a temp file too. A file that does not parse at boot is kept aside
    (`.corrupt-<time>`) instead of being overwritten with defaults. « Accept-Language: constructor » stored the
    string `function Object()…1` in the language counters; counters are own properties only. `.gitignore` and
    `.dockerignore` now list every runtime state file (`db-config.json` held the database password).
  - Test: `scripts/test-proxy-abuse.mjs` (new).
- **Client hardening from an audit, part 2** (`web.341`):
  - *Any website could plant a script in the client* — the PWA's share target (`/share-target`) accepts a POST from
    any page, and the service worker cannot tell it from a real share from another app; the page imported a received
    `.json` backup at boot, with no question. A backup could set `pth_avatar` / `pth_avatar_img` to markup, which
    the avatar button (`innerHTML`) and the seats (`<img src>`) inserted on every load, on the origin that also holds
    `/admin`'s token. A received file is now imported only after a confirm (« Import the received file {name}? »,
    new key `shareImportQ` in all 83 languages); a backup import refuses markup in those two keys; the custom image
    is used only when it is a `data:image/(png|jpeg|webp|gif);base64` URL, wherever it is read; the avatar button
    sets the emoji as text; the seat initial and my name (seat bar, spectator list) are escaped.
  - *The admin token in player backups* — `pth_admin_*` keys travelled in `pokerth-web-backup.json` and the
    automatic backups. They are never exported, nor written by an import.
  - *A crafted .pdb ran script in the Journal* — version, date/time, cash and action columns went raw into the
    preview's `innerHTML`. They are escaped; on import, cash and cards are read as numbers.
  - Test: `scripts/test-client-audit-1029.mjs` (new).
- **Proxy hardening from an audit, part 1** (`web.340`):
  - *One request could stop the proxy* — `url.parse()` throws on some request targets (`GET //%C0@x/`,
    `GET http://[::1/`), on the HTTP handler and on the WebSocket upgrade; with no handler the process exited and
    every game in progress dropped. The query is now read by `_safeQuery()`, which never throws. `wss` also gets an
    `error` listener: `EADDRINUSE` killed the process before the listen retry could run. Close codes: the TLS pin
    mismatch used the reserved 1015 (`ws` throws) and a long socket error message exceeded 123 bytes, so the
    browser never got the reason; now 4495 and a 100-character reason.
  - *Arena relay could carry the link key anywhere on the Arena* — the allowlist was tested on the raw path, then
    `new URL()` resolved `..`, `%2e%2e` and `\`: `/arena/api/players/..\..\x` reached `/x` with `x-arena-link`.
    The path is checked again after normalisation, and `\` is refused in a player name.
  - *SVG from packs could run script on this origin* — deck/seat/table packs (imported with a `packages`
    delegate key) are served same-origin, where `/admin` keeps its token; a `<script>` in `flipside.svg` ran when
    the file was opened. Every SVG is now served with a sandboxing CSP (`default-src 'none'; sandbox`, inline
    styles and `data:` images allowed); as an `<img>` nothing changes. `/admin` is sent with
    `frame-ancestors 'none'`, and the service worker no longer caches `/admin.html`.
  - *Music credit links* — `licenseUrl` / `sourceUrl` accepted any scheme; a `music` delegate could put a
    `javascript:` link in front of every player. Only `http(s)` is kept (server and client).
  - *Audit log* — every anonymous `POST /admin/*` (403/429) was logged: 500 of them pushed every real entry out.
    Anonymous attempts are still shown, at most 50.
  - *Memory* — the large admin bodies (config import 8 MB, config 2 MB…) are read in full before the token check;
    60 anonymous ones at once took the process past 1 GB. Without an admin key in the header or query, at most two
    are now read at a time (a key sent in the body, as older scripts do, still works); the others get the 16 KB cap.
  - *Accented text corrupted* — admin saves and `/prefs` decoded each network chunk on its own; a character split
    between two chunks became two `U+FFFD`. The body is decoded as a stream.
  - Tests: `scripts/test-proxy-hardening.mjs` (new), `scripts/test-arena-link-host.mjs` (+4, now with raw paths
    as `proxy.js` passes them).
- **Client errors, web.339 batch** (`web.339`) — three reports from Admin › Client errors:
  `arena-witness.mjs` read the `localStorage` global unguarded as a default dependency, which throws a
  `SecurityError` when site data is blocked (Windows · Edge 156): the module died, now it runs without storage;
  training: leaving or re-creating the table within the 300 ms before the first hand made the paced start read a
  null table (`Cannot read properties of null (reading 'start')`, ChromeOS · Chrome 156): only the table that call
  created is started, if still current and the server not stopped; `Can't find variable: __gCrWeb` (the script
  Chrome for iOS injects) is now filtered as browser noise. Tests: `scripts/test-offline-start-leave.mjs` (new),
  `scripts/test-arena-witness-client.mjs` (+1), `scripts/test-errcollect.mjs` (+1).
- **Safari extension rejection in the error journal** (`web.337`) — `Invalid call to runtime.sendMessage(). Tab not
  found.` (iPhone · Safari 26) reached Admin › Client errors as an « Unhandled rejection »; the client never calls
  `runtime.*`, so `isExtNoise` now drops any `runtime.sendMessage()` message. Test: `scripts/test-errcollect.mjs` (+1).
- **Connect with no `#nick` field** (`web.335`) — `App.connect()` read `$('nick').value` unguarded; on Android 16 ·
  Xiaomi the field was gone while `#host` / `#port` were there (nothing in the client removes it), so every tap on
  Connect threw `Cannot read properties of null (reading 'value')` and the player was stuck. It now falls back on the
  stored nickname (Guest name in guest mode) and sends one `Login form: nick missing …` diagnostic per page (ids,
  counts, translation flag, modes — never a typed value) to find the cause. Test: `scripts/test-connect-nick.mjs`.
- **Poisoned module graph after a load failure** (`web.334`) — when a module's *import* fails, the browser keeps
  that failure in the page's module map: re-injecting the root with `?r=N` linked the same dead dependency again, so
  both in-page retries failed while the probe of the root answered 200 (`seat-render.mjs` dead after `layout.mjs`
  recovered as `layout.mjs?r=1`; `forumnews.mjs` + `guide/index.mjs` dead together through `feature-off.mjs`, then
  `toggleForumModal is not defined`). The page auto-reload only ran without `App`, so the client stayed half
  broken all session. When a module retry gives up and the app is present: one silent reload per tab session before
  the first connect (`pth_graphreload`), otherwise the update banner offers « Reload » (keeps the session, no
  teardown). New report lines `Module graph: reloading / reload offered` (diagnostic type, outcome budget). New keys
  `loadPartialFail`, `reloadNow` in all catalogues. Test: `scripts/test-errcollect.mjs`.
- **Lost taps on bare inline globals during boot** (`web.333`) — the boot-stall safety net (web.263) only caught
  `App is not defined`; an inline handler calling a bare global (`onclick="toggleConnectOverflow(event)"`, seen on
  Android · Chrome 121) before `pokerth.js` ran threw a ReferenceError and the tap was silently lost. Any
  `X is not defined` / `Can't find variable: X` raised by the page itself (not by one of our `.js`/`.mjs` files,
  same origin) while the app is absent now sends the Boot stall line and brings the overlay back in its « Retry »
  state. Test: `scripts/test-errcollect.mjs` (+4).
- **« Your turn » alert once per turn** (`web.332`) — `renderMyTurnActions()` (live) played the chime, the
  notification, the title blink, the badge and the vibration, and `onPlayersTurn` then played them all again: two
  identical samples at once at every turn start, and the whole alert replayed on mid-turn re-renders (BB display
  toggled, call guard, rejected action). The alert now comes from `onPlayersTurn` alone. The title-blink
  `visibilitychange` listener is kept to one (it piled up while the tab stayed visible) and `clearTurnNotif` removes
  it. Test: `scripts/test-action-bar.mjs` (+3).
- **Client fixes from an audit** (`web.331`):
  - *One handler exception froze the session* (proxy mode) — `onRawData` removed a frame only after `handleMsg`
    returned; a throw left it at the head of the buffer, replayed on every chunk while later frames piled up, and the
    watchdog never fired (`_lastRxTime` kept moving). The frame is now consumed first and the error rethrown
    asynchronously (still reported by `window.onerror`).
  - *Automatic-reconnect sockets lost the connection handling* — their `onmessage` dropped text frames (NOTICE:/INFO:
    broadcasts, REACT:, the SYNCTOK: re-sent on reattach) and their `onclose` skipped the kick / LAN per-IP cap /
    intentional-leave cases, so a kick after a reconnection left a frozen lobby or table. Shared `_onProxyText` and
    `_closeIsTerminal`; the reconnect sockets also start from an empty receive buffer.
  - *XSS through a player name* — `esc()` (`modules/ui/misc.mjs`) did not escape `"`, and the notes block builds
    `data-nv-name="…"` from the server-provided name. It now escapes `"` (apostrophes left alone). Test:
    `scripts/test-esc-attr.mjs`.
  - *A typed LAN address could be replaced before connecting* — when `/app-config` or the LAN directory answered after
    the player had typed, the form was re-derived and the directory applied its first entry (port 7234). A typed or
    picked address is now kept (`data-typed`); this was also the cause of the flaky first case of
    `scripts/test-offline-to-network-browser.mjs`, which now types like a player.
  - Smaller ones: emoji in a chat link no longer break the link; opening a table's player list asks for missing names
    again (`MSG.T`, `T` only exists in `handleMsg`); the street label follows a language switch; turn and river are
    placed in slots 3 and 4 (after a mid-hand rejoin the turn went to an undrawn slot 5, a spectator's to slot 0); the
    service worker's cached app shell no longer stands in for `/live`, `/privacy`, `/faq`… on a slow first visit; a
    notification's Fold / Check-Call reaches the tab that posted it. Test: `scripts/test-client-audit-fixes.mjs`.
  - Tests: `test-stats-cube` and `test-stats-world` seeded the hour cells by stepping back 3600000 ms while the
    server reads local hour labels; on the night clocks go back two instants shared a cell and both failed on that
    date only. They now seed by label.
- **Server hardening from an audit** (`web.330`):
  - *Pack upload could publish any file the server can read* — `unzip -j` stops path traversal on write but still
    recreates symlink members; a `felt.png` pointing at `admin-config.json` or `/etc/passwd` was followed by
    `copyFileSync` and served from `/table/<id>/`. Reachable with a delegate key holding the `packages` scope.
    `importPackage` now keeps regular files only. Test: `scripts/test-pkg-symlink.mjs` (runs from a scratch copy).
  - *Unbounded historical leaderboard* — `POST /stats` needs no token; endless new names grew the store and
    `stats.json` (rewritten on each save) without limit. A new name is refused (409 « board full ») past
    `STATS_MAX_PLAYERS` (50000 by default, env override), a known name is still updated; `__proto__` is refused here
    and on LAN boards. Test: `scripts/test-stats-cap.mjs`.
  - *« Music off » and `/admin.html` bypassed by an encoded path* — the gates tested the raw URL while the static
    branch serves the decoded one (`/%6Dusic/tracks.json`, `//music/…`, `/%61dmin.html`). The static branch applies
    them again on the resolved file. Test: `scripts/test-static-gates.mjs`.
  - *Upstream socket leak* — a browser that left while its dial waited for the anti-throttle gap had its session
    destroyed with nothing to close; the deferred dial then opened a socket nobody owned. `_openUpstream` now gives
    up when the session is gone (checked again after the DNS lookup). Test: `scripts/test-upstream-defer-leak.mjs`.
- **A rejected WebSocket could crash the whole proxy** (`web.329`) — a connection turned away by the bridge (host or
  port not in the allowlist, server at capacity, LAN per-IP cap) returned before `_attachWs`, where the `'error'`
  listener was added. The socket stays open during the close handshake, so one frame over `maxPayload` (64 KiB) or an
  unmasked frame raised an unhandled `'error'` event and killed the process, dropping every game on the instance, with
  no login needed. The connection handler now listens for `'error'` before any early return. Test:
  `scripts/test-ws-reject-crash.mjs` (new).
- **Serbian SEO pages fully Cyrillic** (`web.329`) — `/hand-rankings`, `/how-to-play` and `/glossary` were still in
  Latin script after the catalogue moved to Cyrillic (`web.281`), so the hand names on `/hand-rankings` no longer
  matched the game (`scripts/test-seo-hands-i18n.mjs` failed). Transliterated; action terms, brands, domains and card notation
  kept. Page dates moved in `seo-i18n/article-dates.json` for the seven pages whose text changed.
- **es-419 tournament-witness strings** (`web.329`) — three strings hand-edited away from `derive(es)`; re-derived so
  `scripts/test-es-419-derivation.mjs` passes again.

### Changed
- **Admin › Overview: the client errors card follows how serious the errors are** (`web.328`) — it used to count every
  group not seen from robots only, retries that recovered and diagnostics included, and turned red as soon as one was
  seen in the last 24 h. It now reads each group with the same five types as Admin › Errors (`errKind` in
  `modules/admin/overview.mjs`, kept in step with `_erKind` by the test): the title counts script errors, rejections
  and load failures only; red when a script error or a rejection was seen in the last 24 h, amber when only a file
  that never arrived was, calm otherwise (« No client error to act on » when only recoveries and diagnostics remain).
  Under the title, a bar split by type in the colours of the Errors chips and a legend; a segment or a legend entry
  opens Admin › Errors filtered on that type (`PthAdmin.errKindPick`), « Open » on all types. Test:
  `scripts/test-admin-overview.mjs` (+18).

### Removed
- **The Arena that ran inside the web client** (`web.327`) — the Arena is an application of its own
  (`narmod/pokerth-arena`, with its history and its design notes, `docs/ARENA.md` there). Removed here: `arena/` (the
  service, its pages, tests and tools), `server/arena-host.js` (launching and supervising it, the IPC, the relay to
  it, its code watch), the « Inside this web client » option and the install-key card of Admin › Community › Arena,
  `docs/ARENA.md`, the `test:arena-*` scripts that ran its tests, `ARENA_DIR` in the Docker image, the restart rule
  for `arena/`, and the checks of its catalogues in `test-lang-count` / `test-create-presets`. Kept, in
  `server/arena-link.js` (`docs/ARENA_LINK.md`): the link — the Arena's address and link key, « Test and save »,
  the servers and events sent every minute, `/arena` sent to the Arena (302) with the players' API relayed (the
  witness), `/admin/arena/settings` and `/link-test` (the rest points to the Arena's organizer page); the link key is
  left out of configuration exports. Moving an install that used the embedded Arena: install it apart, copy
  `arena-data/` into its `ARENA_DIR`, link it. Test: `scripts/test-arena-link-host.mjs` against a fake Arena.
- **`POST /admin/servers/probe`** (`web.174`, audit of 2026-10-19, C9) — no screen called it since the game-server
  « Check » moved to `/admin/servers/lobby` (which also reads the lobby); removed with its README line.
- **Theme packages** (`web.143`) — `public/themes/<id>/theme.json` packages (button colours/images, pucks, an
  optional palette or felt) no longer reached players: the style window has no theme, buttons or pucks picker,
  the two built-in themes carried no palette, and an imported one only surfaced as a `pkg-<id>` first-visit
  default in Admin › Defaults. Removed end to end: the admin « Theme » tile, chip, library section and import
  kind; the `pkg-` options of the default-theme menu (a saved one now reads « No default », which is what
  players get); in `proxy.js` the theme upload / remove / toggle kind, its listing, `BUILTIN_THEMES` (four ids
  long gone) and the `/themes/themes.json` manifest; in `theme.mjs` the manifest fetch, package palettes /
  felts / presets, the never-shown « Export theme (.zip) » block and its ZIP writer; the Studio « Themes » tab;
  `install.sh theme-add / theme-list / theme-remove` (now a clear error) and the manifest regeneration;
  `scripts/themes-manifest.mjs`, `public/themes/pokerth-new/` and `casino-vert/theme.json`; the orphan
  `themeExport` / `sectionAdvanced` strings in every language. Tables, decks, seats and the Green Casino table
  render exactly as before (`scripts/test-theme-legacy.mjs` compares with web.142).

### Changed
- **Tournaments: updated on their own, « beta »** (`web.300`, service `0.2.1`) — the tournament director now has its own
  version and changelog (`arena/CHANGELOG.md`): a change that only touches `tournament/` bumps the service's
  version, not the web client's. The update check no longer asks to restart the web client for it (static update),
  and the web client restarts the tournament service alone once its new code is on disk (checked every 15 s); Admin ›
  Tournaments shows the running and the on-disk version and gets « Restart the service ». A « beta » badge in the admin
  menu, the panel and on `/tournament`.
- **Admin › Community › Tournaments in the style of the other sections** (`web.298`) — four tiles at the top (module,
  service state and version, watches running, install key), a « Tournament director » card with the shared On/Off
  switch, « Open /tournament » and « Refresh », the « Where it runs » details, and the install key in a card of its
  own; saving says whether the service started. `scripts/test-admin-boot.mjs` covers the panel.
- **Tournaments: a service of its own** (`web.297`, decided 2026-10-23) — the tournament director moves out of the web
  client into `tournament/` with its own `package.json` and version (`0.1.0`, shown at the foot of `/tournament`):
  `arena/server.mjs` (HTTP on 127.0.0.1, IPC), `arena/lib/` (manager, routes, journal, spectator, worker,
  `.pdb` reader, tournaments), `arena/public/` (the page, now served by the service: its files under
  `/tournament/…`, the manifest at `/tournament/manifest.json`), `arena/bin/arena-spectate.mjs` and
  `arena/test/` (`npm run test:td`). The web client keeps `server/arena-host.js` only: while Admin ›
  Community › Tournaments is on it launches the service, restarts it if it stops (1 s … 30 s) and stops it when
  turned off; it relays `/tournament` and `/admin/tournaments/*` after checking the admin token, with a secret made
  at each launch, and tells the service which servers it may use (LAN directory, local server). The service gets no
  admin token and no database password. Nothing to change for Docker, PM2, the admin page's update or pokerth.net;
  the admin panel shows the service state and version. Replaces `server/tournament-manager.js`,
  `server/tournament/`, `public/tournament.html`, `public/tournament-manifest.json`, `public/modules/tournament/` and
  `scripts/*td*` (moved, same behaviour).
- **Tournaments: the server's login limit, and any device** (`web.295`) — a director whose login is refused with
  `initBlocked` (the game server's `ServerBruteForceProtection`: 5 logins in a row per address, then one every
  30 s — and every web player, lobby read and director shares the proxy's address) now waits 31 s and tries again,
  up to 5 times, instead of failing at once; the page explains it and points to `ServerBruteForceProtectionExempt`
  (seen on a test install: the watch ended on « serverError initBlocked »). `/tournament` is laid out for phones,
  tablets and desktops (safe areas, 44 px targets, narrow-screen tweaks) and installs as its own app
  (`tournament-manifest.json`, standalone, scope `/tournament`); the app bar colour follows the theme.
- **Tournaments: LAN only** (`web.293`, decided 2026-10-23) — the « Table check » offers the LAN directory and the
  local server only, no longer the Internet-mode game servers; the « servers with accounts (pokerth.net) » option of
  `web.292` is withdrawn (a saved value is dropped) and such a server is always refused, by the director process
  itself. A watch that fails or crashes now says why: uncaught errors are written to its state with the journal
  kept, and the page shows the end of the process output (`worker.log`). `web.294`: that output also carries the
  manager's lines — the process being started (Node binary and version), the task it received, and how it ended
  (exit code or signal) — so a watch that dies at once is no longer a blank « crashed »; a worker with no task
  leaves after 30 s.

### Changed
- **Arena ready to stand alone** (`web.326`, service `0.37.0`, step 3) — the relay lets the Arena's own font through
  (`/arena/fonts/…`, the pages no longer load the web client's `/fonts`); `arena/shared/` (the Arena's copy of what it
  takes from the web client, filled by `arena/scripts/sync-shared.mjs`) and `arena/data/` are ignored in this
  repository. Everything else is in `arena/` (its own changelog): `platform.mjs` looks in `shared/` first, then here;
  Dockerfile, compose file, `install.sh`, README; its tests run on their own.
- **Arena « its own app »: the witness works across sites** (`web.325`, service `0.36.0`, step 2) — the players' API on
  this site (`/arena/api/…`: the witness's table lookup and reports) is no longer redirected (a cross-site redirect
  broke `fetch` and `sendBeacon`) but relayed server-side to the Arena's own API with the link key (`x-arena-link`) and
  the player's address (`x-td-client`); the browser stays on this site, no CORS; bodies over the limits are refused
  here (413). The personal codes, kept by the Arena's pages on the Arena's site, come back through the Arena's new
  « Play on the web client » button: `#arena=<base64url JSON>` in the link (a fragment, never sent to a server), which
  `arena-witness.mjs` (`takeHandoff`) files under `pth_td_regs` and removes from the address at once (an invite link's
  `#join=` in the same fragment is kept). Tests: `scripts/test-arena-witness-client.mjs` (+7),
  `scripts/test-arena-link-host.mjs` (relay), `arena/test/test-arena-play-browser.mjs`.
- **Arena « its own app »: only the Arena has an API** (`web.324`, service `0.35.0`, Arnaud's decision of
  2026-10-24) — the web client no longer exposes `/api/arena-link/*` (removed with `handleArenaLink`). It now SENDS
  the Arena, with the key the Arena made, its public address, its version, the servers the Arena may use (LAN
  directory and local server) and the community events: `POST /arena/api/link/sync` at « Test and save », then every
  minute (events every fifth send) while the mode is on. The admin card shows the last send (servers, events, or the
  error, e.g. a key renewed on the Arena). The players' witness reports keep going to the Arena's own API (`/arena/api`
  on this site answers 307 to it).

### Added
- **Arena: « its own app »** (`web.323`, service `0.34.0`) — first step of turning the Arena into an application of
  its own (decided 2026-10-24). Admin › Community › Arena › « Where the Arena runs »: inside this web client (as
  before) or as its own app elsewhere, linked with the Arena's address and its link key (`alk_…`, shown by the Arena
  on `/arena/organize` › Web client). « Test and save » calls the Arena's `POST /arena/api/link/hello` with the key
  and this web client's public address; the Arena then reads `GET /api/arena-link/servers` and
  `/api/arena-link/events` here with the same key (`handleArenaLink`: GET only, ten wrong keys block an address for
  ten minutes, a 404 unless the mode is on). In that mode no service is started here, `/arena` pages answer 302 to the
  Arena (the players' API 307) and the organizer API is refused with a pointer to the Arena's organizer page. The
  key is never sent back to the admin page (a hint only). Next: the witness and the web client's link on another
  domain, then the Arena's own repository. Tests: `scripts/test-arena-link-host.mjs`, `arena/test/test-arena-link.mjs`.
- **Arena: one account for everything** (`web.322`, service `0.33.0`) — the relay lets a player account's session
  (`ps_…`) through to `/admin/arena/*` as it does an organizer account's (`as_…`): the Arena checks it and the role the
  super admin gave that account (organizer, referee, read only).
- **Arena: the home page shows what is on** (`web.321`, service `0.31.0`) — the proxy hands the community events
  (the Events relay's cache: BBC, WEC, Monthly Cup) to the Arena over IPC (`events`, `server/arena-host.js` →
  `deps.communityEvents`) for its showcase home page; the relay lets `/arena/img/<name>.webp` through (the hero
  picture, now served by the Arena itself).
- **Arena: an installable app** (`web.320`, service `0.30.0`) — the relay (`server/arena-host.js`) lets through the
  app's views (`/arena/<view>`, one lowercase segment, and `/arena/organize/…`), its service worker (`/arena/sw.js`),
  its own icons (`/arena/icons/…`) and the `showcase` API to come. The Arena serves the language list with flags
  itself (`/arena/lang-meta.mjs`, read through `arena/lib/platform.mjs`).
- **Arena: no more organizer keys** (`web.319`, service `0.21.1`) — the « Arena (organizer) » category of Admin › Keys
  is removed (`ADMIN_SCOPES`, `install.sh token add`): organizers sign in with their Arena account; the master key stays
  the super admin's.
- **Arena: organizer accounts and roles** (`web.318`, service `0.21.0`) — login + password accounts made by the super
  admin (master key) with a one-time invitation link; roles organizer, referee, read only, checked by the service. The
  web client relays the sign-in (`/arena/api/account/*`) and lets `as_…` session tokens through to the service
  (`X-Arena-Session`). The super admin can also delete a tournament. Details in `arena/CHANGELOG.md`.
- **Arena: only the new names; cups deleted by the super admin** (`web.317`, service `0.20.0`) — the compatibility kept
  for the old « tournaments » names is gone (redirects from `/tournament…`, `/admin/tournaments`, the `tournaments` scope
  and config key, `TD_DIR`, the data move): a fresh start. The master key can delete a cup and all its data (Arena
  › Cups › Delete this cup). Details in `arena/CHANGELOG.md`.
- **Tournaments renamed « Arena »** (`web.316`, service `0.19.0`) — the module holds tournaments, cups and medals:
  `tournament/` → `arena/`, `server/tournament-host.js` → `server/arena-host.js`, `/tournament…` → `/arena…` (the old
  addresses answer 301/308, query kept), `/admin/tournaments/*` → `/admin/arena/*` (old path kept), key scope
  `tournaments` → `arena` (old keys mapped), admin config `tournaments` → `arena`, `TD_*` → `ARENA_*` (`TD_DIR` honoured;
  the old data folder is moved once), Admin › Community › Arena. Mapping in `docs/ARENA.md`.
- **`/tournament` never indexed** (`web.315`, service `0.17.1`) — the relay sets `X-Robots-Tag: noindex, nofollow,
  noimageindex` on every answer under `/tournament` (pages, images, API, errors), whatever the service sends; it stays
  out of the sitemap, `robots.txt` and `llms.txt`.
- **Tournaments: images of tournaments and cups** (`web.314`, service `0.17.0`) — the web client relays
  `/tournament/img/<id>.jpg` and passes the site's public address (Admin › SEO, else the request's host) to the
  director, which builds the picture of a shared link (og:image) of a tournament's or cup's page. Details in
  `arena/CHANGELOG.md`.
- **One source for the « Create a table » choices** (`web.313`, service `0.16.0`) — the game styles, the community
  templates and the field limits move to `public/modules/create-presets.mjs`, read by the form (`pokerth.js`,
  `botsuggest.mjs`) and by the tournament director's table settings (served to its organizer page by
  `/admin/tournaments/table-presets`). Limits aligned with the server's `ValidateGameInfo`: manual blinds at most 30
  levels of 1–1 000 000, « raise blinds by » at most 1 000 000 (the form allowed 9 999 999, which made the server close
  the session). `scripts/test-create-presets.mjs` checks the form against the module.
- **Tournaments: medals** (`web.311`, service `0.14.0`) — the web client relays the players' pages
  (`/tournament/p/<nick>`) and the open medals API (`/tournament/api/players/<nick>`, `/tournament/api/badges`),
  passing its `Access-Control-Allow-Origin: *` and `ETag` through so another client or site can read it. Details in
  `arena/CHANGELOG.md`.
- **Tournaments: cups** (`web.310`, service `0.13.0`) — the web client relays the cup pages (`/tournament/c/<key>`)
  and their API (`/tournament/api/cups`, `/tournament/api/c/<key>`). Details in `arena/CHANGELOG.md`.
- **Tournaments: several tables** (`web.309`, service `0.12.0`) — the web client's witness, at a table of a tournament
  on several tables, finds the personal code kept under the tournament's key (`arena-witness.mjs`). Details in
  `arena/CHANGELOG.md`.
- **Tournaments: the director's avatar** (`web.308`, service `0.11.0`) — the web client serves `/tournament/avatar`
  (the image the director shows on the server). Details in `arena/CHANGELOG.md`.
- **Tournaments: organizer keys** (`web.307`, service `0.9.0`) — a new key category, « Tournaments (organizer) »
  (`ADMIN_SCOPES`, Admin › Keys, `pokerth-web token add NAME tournaments`): such a key signs in to
  `/tournament/organize` and the web client passes its name to the tournament service, which records it in the
  journal; the module's settings stay master-only. Details in `arena/CHANGELOG.md`.
- **Tournaments: QML players as witnesses** (`web.306`, service `0.8.0`) — the web client relays a player's game log
  (`/tournament/api/t/<key>/witnesslog`, up to 14 MB: a 10 MB `.pdb` in base64) to the tournament service. Details in
  `arena/CHANGELOG.md`.
- **Tournaments: witnesses** (`web.305`, service `0.7.0`) — at a table opened by the tournament director, the web
  client is a witness (`public/modules/arena-witness.mjs`, hooked in `modules/game/msg-hand.mjs`): it recognises the
  table (`GET /tournament/api/table?game=&name=`), records the stacks of the players still in at the start of each
  hand and the winner — never cards — and sends them (`POST /tournament/api/t/<key>/witness`, keepalive, under 60 KB)
  every 10 hands, when the player is out, at the end and when the page is hidden, with the personal code kept by
  `/tournament` in this browser. LAN servers through this site only (not pokerth.net, not training). A line in the
  chat the first time; Advanced options › Network › « Tournaments: … send it a summary » (on by default) turns it off;
  the privacy notice says what is sent. The web client relays `/tournament/api/table` and witness reports up to 64 KB.
  Details in `arena/CHANGELOG.md`.
- **Tournaments: check-in** (`web.304`, service `0.5.0`) — the web client relays any players' action of a tournament
  (`/tournament/api/t/<key>/<word>`, lowercase letters) instead of a fixed list, starting with the check-in of the
  Official profile: only the players who confirmed with their personal code are invited to the table. Details in
  `arena/CHANGELOG.md`.
- **Tournaments: the players' page** (`web.303`, service `0.4.0`) — the web client relays the tournament pages
  (`/tournament` for players, `/tournament/organize`, `/tournament/t/<key>`, language files) and, without a token,
  the players' API `/tournament/api/*` (list, a tournament, register, unregister, files) to the service, with the
  player's address in a header it sets itself (the service's per-address limits) and bodies capped at 8 KB.
  `scripts/test-lang-count.mjs` now requires a tournament catalogue (`arena/public/lang/`) for every language
  of the app; `docs/ADDING_A_LANGUAGE.md` says so. Details in `arena/CHANGELOG.md`.
- **Tournaments: the director opens the table** (`web.299`, service `0.2.0`) — from a tournament with its LAN server
  and at least two players, « Open the table »: the director creates an invite-only table with the tournament's table
  settings (new: stack, first small blind, blinds every N hands or minutes, after the last level, time to act, pause
  between hands), invites each registered player as soon as they are in the lobby, kicks anyone seated who is not
  registered, and once everyone is seated — or when the organizer chooses « Start without the absent » — leaves its
  seat so that the first player becomes admin, comes back as a spectator, asks the new admin to start, follows the game
  and seals the result, which reaches the tournament by itself. Never stays seated at a full table (a non-LAN server
  would start it 6 s later). The page shows each player's state live (seated, invited, connected, absent…), the kicks,
  the admin and the director's log; « Invite again », « Close the table ». Players and the result are locked while
  the table is open. `arena/lib/host.mjs`, `arena/test/test-arena-host.mjs`.
- **Tournaments: manual mode on `/tournament`** (`web.296`, off by default) — a « Tournaments » tab next to the
  Table check: create a Sit & Go tournament (name, LAN server for the record, date, Friendly / Club / Official /
  Custom profile, visibility — a private one gets an invitation code), add the players by hand (up to 10), then set
  the result one of three ways: typed in (arrange the players, winner first), the sealed result of a finished Table
  check (its signature is checked first), or a PokerTH log (`.pdb`) uploaded with the game picked, ranked by the BBC
  site's rule (`server/tournament/pdb.mjs`: « wins game », then last hand played, then the stack at its start; same
  hand and stack = same place). Every action goes into the tournament's own hash-chained journal with its author;
  a complete result is validated at once on Friendly / Club, waits for an organizer on Official or when flagged
  (tie, unknown hand, unfinished game); validation seals and signs it with the install key. A correction is added
  with its reason and the result signed again, never written over (Official: needs a second organizer, so not yet).
  Stored as JSON in `TD_DIR/tournaments/<id>/` (the log kept as evidence); routes under `/admin/tournaments/t/*`;
  `server/tournament/tournaments.mjs`, `public/modules/tournament/tournaments-ui.mjs`,
  `scripts/test-arena-tournaments.mjs`. Decided the same day: the tournament director becomes a service of its own in
  this repository (own process, port and version), the proxy only relaying `/tournament`.
- **Tournaments: « Table check » on `/tournament`** (`web.292`, off by default) — first organizer tool of the
  tournament director. Admin › Community › Tournaments turns the module on (until then `/tournament` and
  `/tournament.html` answer 404), shows the install's Ed25519 public key (created on first enable) and how many
  watches run; a second switch allows servers with accounts (pokerth.net), off. On `/tournament` (master token,
  same browser key as `/admin`; English for now, like the admin): pick a server this install already knows (game
  servers, LAN directory, local server — never a free address), read its lobby, watch a table as a spectator, follow
  hands and eliminations live, then the sealed ranking with its checks (chain, signed head, signature, replay) and the
  journal / result downloads. Each watch runs in its own detached process (`server/tournament/worker.mjs`) that
  survives an update, talks back through files in `TD_DIR` (`/data/tournament` in the image) and refuses a server
  with accounts by itself when the option is off; at most 4 at once. Light and dark themes (system choice or the
  header switch). Proxy side: `server/tournament-manager.js` (routes `/admin/tournaments/*`), `server/tournament/lobby.mjs`;
  the service worker leaves `/tournament` alone like `/admin`. Tests `test:td-manager`, `test:td-route` (real proxy,
  fake game server, the page driven in jsdom).
- **Tournament director, prototype** (after `web.291`, not wired into the app) — `server/tournament/`:
  a spectator that joins one table (`JoinExistingGame` spectate-only), never acts, turns what the server sends
  into events, keeps them in a hash-chained journal (`journal.mjs`), ranks the table with the BBC rule (later
  elimination first, then bigger stack at the start of the hand; ties flagged — `tracker.mjs`) and signs head and
  ranking with the install's Ed25519 key. Keeps its session alive on `TimeoutWarning`, reconnects and resyncs on
  `GameStartRejoin` (missed hands reported), waits for late player names. `scripts/arena-spectate.mjs` writes and
  `--verify`s the files; tests `test:td-core`, `test:td-spectator` (scripted fake server over TCP). Design and the
  remaining steps: `docs/ARENA.md`.
- **Game announcements for screen readers** (`web.280`) — the « Voice » checkbox (Advanced options → Betting &
  turn) becomes a three-way choice in the Accessibility window: Off, Built-in voice (speech synthesis, as before)
  or Screen reader. New `modules/ui/announcer.mjs`: one `announce(text, {urgent})` for every game event (actions,
  your turn, winner); in Screen-reader mode the text goes to two visually hidden ARIA live regions under
  `<body>` (polite log, lines appended and pruned to 6; assertive for « your turn »), so NVDA, JAWS, VoiceOver or
  TalkBack read it in their own voice and the two voices never overlap. `pth_voice` stays authoritative for the
  built-in voice (admin first-visit default, settings sync, older clients), `pth_announce` adds `sr` and joins
  the synced keys; a player who had the voice on keeps it. Accessibility « Reset » turns announcements off.
  `toggleVoice` moved from `media.mjs` to the announcer. Help « Voice and vibration » and the /accessibility page
  (« Hearing the game », screen-reader FAQ) updated in every language. Test: `scripts/test-announcer.mjs`.
- **Waiting room alerts when the tab is in the background** (`web.270`) — a Ranking table only starts with 10/10;
  the player went to another tab, the game started without him and, at 5 s per action, he was folded hand after
  hand: the sounds existed (QML parity), nothing visible. `modules/ui/wait-alert.mjs`: with `document.hidden`, a
  Ranking table at max-1 → « One more player! » (once per table), the StartEvent → « Your table is starting! »,
  each a system notification (service worker first, Android) when allowed AND a blinking tab title. The
  permission is now asked on « 🔔 Notify me » in the waiting room (seated, not host, not spectator, online,
  not answered yet) instead of cold on entering the lobby (`msg-lobby.mjs`); it also serves the « your turn »
  notification. Keys `notifStartTitle`, `notifStartBody`, `notifAlmostTitle`, `notifAlmostBody`, `wpNotify`,
  `wpNotifyTip` (83 catalogues), `hsNotify` for « ? » mode (83 guide catalogues); precached.
- **The Ace offers to install the app after a finished game** (`web.269`) — admin (2026-10-22): the installed app
  holds 4 % of the sessions, 77 % of them from returning players against 47 % in the browser, and installing
  was never proposed. Back in the lobby or on the login screen after a game played, tips on or off, never at a
  table: « Want PokerTH on your home screen? » + why, Install now (Chromium's prompt) or Show me (the steps of
  the device). Twice per device, 20 h apart, never when installed or not installable (desktop without the
  prompt), after « First time on PokerTH? » when that is still to come. Counted: `install.shown` / `later` /
  `install` / `howto` / `installed` (admin row). New key `instAsk` in the 83 guide catalogues.
- **`/host-a-server`** (`web.231`–`web.234`, SEO) — « host your own poker server »: why (private, yours to
  shape, free), the two pieces (PokerTH dedicated server + web client), three steps (build
  `pokerth_dedicated_server` 2.1.10+ from source per the upstream server guide — the distributions' `pokerth-server`
  package is older —, TCP 7234; the installation script, Docker multi-arch image or CasaOS; port 8080 on the LAN),
  with the build and `install.sh` commands shown in `<pre>` blocks (`web.232`), Raspberry Pi
  advice, HTTP on the LAN vs HTTPS for the PWA extras, the admin panel, invitation links and the public server
  list, links to the README guides (built in code), five questions; `HowTo` + `FAQPage` JSON-LD. Linked from the
  /faq answer « Can I host my own server? » and from « Host it yourself » on /play-with-friends. Wired like the
  other pages (nav « Host a server » gated on the language). Guard: `scripts/test-seo-host.mjs`, which checks the
  page's claims and every guide link against the repository. `web.233`: the QML and widget clients join the same LAN
  server (« everything stays compatible »: parts, step 3 with port 7234, FAQ), and the page in all 82 other languages
  (`seo-i18n/host.js`; « LAN / Dedicated server » is each catalog's `loginLanTitle`) with a « Host a server » nav label. `web.234`: step 1 links the
  official PokerTH repository (github.com/pokerth/pokerth, always the latest server) and its server guide, under the
  build commands — written as their own addresses, so no translation changes.
- **`/accessibility`** (`web.228`, `web.229`, SEO) — « accessible poker »: where the Accessibility button is,
  interface size and high contrast (synced with the account), four-colour decks, the table magnifier and pinch
  zoom, light/dark, keyboard (official F-keys and re-bindable letters), gamepad and Android TV remote, voice
  announcements and vibration, reduced motion, anti-peek and the accidental-call guard, 83 languages and Ace's
  Help, five questions — including a plain « not fully yet » for screen-reader play. `Article` (with schema.org
  `accessibilityFeature` / `accessibilityControl`) + `FAQPage` JSON-LD. Wired like the other pages (nav
  « Accessibility » gated on the language). Guard: `scripts/test-seo-a11y.mjs`, which checks every feature the
  page names against the client's code. `web.229`: translated into all 82 other languages (`seo-i18n/a11y.js`; the
  names of the Accessibility window and its settings are each catalog's own words) with an « Accessibility » nav label.
- **`/starting-hands`** (`web.226`, `web.227`, SEO) — the 169 starting hands in a 13 × 13 chart coloured by
  strength, the top twenty against 1, 3 and 6 opponents, how the ranking shifts in multiway pots, suited vs
  offsuit, the worst hand, how often each kind is dealt, how to use a chart, five questions; `Article` +
  `ItemList` (the full ranking) + `FAQPage` JSON-LD. No figure is typed by hand: `scripts/gen-starting-hands.mjs`
  writes `seo-i18n/starting-hands.json` (seeded simulation with the vendored evaluator: 1,000,000 deals per hand
  heads-up, 200,000 against 3, 100,000 against 6; `--check` recomputes it), and every claim the text makes about
  the data is asserted by `scripts/test-seo-starting.mjs`, which also re-simulates three hands with
  `game/cards.mjs`. Linked from /hand-rankings and /poker-odds; wired like the other pages (nav « Starting
  hands » gated on the language). `_seoFill` now accepts `_` in placeholder names. `web.227`: translated into all 82 other
  languages (`seo-i18n/starting.js`, same `{placeholders}` as the English) with a « Starting hands » nav label.
- **`?go=train` opens the app on the training form** (`web.225`) — like the `?go=play` / `?go=create` shortcuts:
  the connect screen lands on Local / training (the player still presses Connect; nothing starts by itself). The
  mode is saved before the saved-prefs restore so the restore and the select watcher agree; skipped when the
  operator disabled training. Cleaning a shortcut URL now keeps `?lang=`. Used by the « Play » button of
  `/play-against-computer`; guarded in `scripts/test-seo-bots.mjs`.
- **`/play-against-computer`** (`web.224`, `web.225`, SEO) — training mode for « poker against the
  computer / offline »: three steps, the four difficulty levels (with the mixed split), how the bots think
  (equity by dealing out the cards, position, c-bets, semi-bluffs, push/fold from normal up), the five playing
  styles, the practice formats, trophies and separate statistics, offline on every device, five questions;
  `HowTo` + `FAQPage` JSON-LD; links on to /how-to-play, /hand-rankings and /poker-odds, and from the /faq answer
  « Can I play against the computer? ». Wired like the other pages (nav « Vs computer » gated on the language,
  sitemap, IndexNow, llms.txt, crawler block, admin coverage); `seo-i18n/bots.js` is empty until the translations.
  Guard: `scripts/test-seo-bots.mjs`, which also checks the page's claims against the bot and trophy code.
  `web.225`: translated into all 82 other languages (`seo-i18n/bots.js`; level names, « Local / training »,
  « Start » and format names are each catalog's own words) with a « Vs computer » nav label; its « Play » button
  now opens the app straight on the training form.
- **Poker Drop in the arcade** (`web.223`) — `games/pokerdrop.mjs` (« Puissance Poker » in French): an upright
  7 × 6 grid, a card dropped in a column falls to the lowest free cell; the cards belong to no one, each player
  holds two face up, plays one and draws. Every line of five (across, up, both diagonals: 44 lines) is a poker
  hand scored by whoever fills it (pair 1 … royal flush 150), the best line of each direction counting.
  Opponents: the Ace (`aceMove()`: what a drop scores minus the best reply the opponent's two cards allow, plus
  the promise of the lines, with an occasional slip), two players on one screen (a coloured mark on each card
  dropped), or the daily challenge alone (the same deck for everyone on a UTC day, its best kept per day).
  Rules: Points, or Sudden death — the first straight or better wins at once (a full house, tried first, came
  up in about 10 % of simulated games). The landing cell and what the drop would score are shown before the
  drop. Pure rules in `games/pokerdrop-rules.mjs` (unit-tested); cover picture; secret trophy « Poker Drop » for
  beating the Ace with 40 points or more; 20 new keys in 83 languages.
- **Poker odds calculator on `/poker-odds`** (`web.221`) — pick your two cards, the board (flop, turn, river) and
  either an opponent's hand or 1–9 random opponents: win / tie / lose and the distribution of your final hand.
  Exact enumeration whenever the deals fit (always heads-up against a known hand: up to 1,712,304 boards; one
  random opponent from the flop on), a 60,000-deal simulation otherwise; evaluation by the vendored phe, work cut
  into ~12 ms slices, a newer request cancels the running one. New module `public/modules/seo/odds-calc.mjs`
  (pure `computeOdds()` + DOM); its texts and the hand names of `/hand-rankings` in the page's language arrive as
  JSON in the page. `WebApplication` JSON-LD; `<noscript>` note. Guard: `scripts/test-odds-calc.mjs` (exact
  heads-up equals `odds-data.json`, plan, river, seeded simulation, cancel).
- **`/poker-odds`** (`web.220`, `web.222`, SEO) — outs and the chance to hit them (turn, river, flop to
  river), the rule of 2 and 4, pot odds with a worked example, eight preflop matchups and starting-hand odds, five
  questions; `Article` + `FAQPage` JSON-LD, tables that scroll inside their box on a phone. No figure is typed
  by hand: `scripts/gen-poker-odds.mjs` writes `seo-i18n/odds-data.json` (matchups by exact enumeration of all
  1,712,304 boards with the vendored evaluator — cross-checked board by board against `game/cards.mjs` — the rest
  by combinatorics) and the text carries `{placeholders}` formatted per language. Wired like `/play-with-friends`
  (nav « Poker odds » gated on the language, sitemap, IndexNow, llms.txt, crawler block, admin coverage);
  Guard: `scripts/test-seo-odds.mjs`. `web.222`: translated into all 82 other languages (`seo-i18n/odds.js`, same
  `{placeholders}` as the English, checked string by string), « Poker odds » nav label in `nav.js`, and linked
  from /hand-rankings and /glossary in the reader's language (built in code, fingerprints unchanged). Numbers
  follow the digits of the text: Latin for Nepali and Marathi (`_seoNumLocale`, page and calculator), native
  for Persian, Bengali and Burmese; the Outs column is formatted too.
- **`/play-with-friends`** (`web.217`–`web.219`, SEO) — a server-rendered page for « play poker with friends online »: the
  three steps (log in, create a Normal table, « Invite friends » with link, QR code, WhatsApp / Telegram / SMS /
  email), private tables (the password never travels in the link), home-game settings, phones and computers at one
  table, chat (account only on pokerth.net), hosting it yourself at home (PC, home server or Raspberry Pi; one-liner,
  Docker or CasaOS, linked to the README install guide), and five questions; `HowTo` + `FAQPage` JSON-LD. Wired into
  the sitemap, IndexNow, llms.txt, the crawler block and the admin coverage check. `web.219`: translated into all
  82 other languages (`seo-i18n/friends.js`, UI labels taken from each catalog) with a « Play with friends » nav
  label in `nav.js`; /faq (under « How do I play poker online with friends? ») and /how-to-play (after « Playing
  with friends ») link to it in the reader's language, built in code so their English and translation fingerprints
  are unchanged. Step titles no longer get a « . » appended (wrong in CJK, Thai, Amharic…).
  `scripts/test-seo-friends-i18n.mjs` guards content, links and wiring.
- **A row of four tiles on every Statistics page** (`web.182`, audit of 2026-10-19c, S3) — like every other admin
  page, each Statistics page now opens on four tiles, read from what the page already received (no extra request;
  « — » until a figure is there). World: countries reached, first country, Internet online, LAN servers up.
  Audience: visits, new devices, returning devices, back within 7 days. Activity: last 48 h, busiest hour of an
  average day, connections today, /live today. Visitors: first system, first browser, installed-app share, first
  language (by name). Music: plays, most played, titles played, votes. Ace's Help: help offered, accepted, tips
  shown, Ranking games. Data: MySQL mirror, visits stored, devices known, whether this browser is counted.

### Changed
- **Content pages in the PokerTH look** (`web.279`, asked by narmod) — `_SEO_PAGE_CSS` (proxy.js) dressed `/rules`,
  `/faq` and the guides in the old « classic » theme (green felt, brass, Cinzel titles), which matched neither the
  app's default `pokerth` theme nor pokerth.net. Now: the `pokerth` palette (slate `#161b23`/`#1d222b`, text
  `#a0acc4`, QML yellow `#e3c800` as accent), the start screen's flames (`/img/pokerth-login-bg.webp`) under a
  slate veil behind the title, the four suits drawn from CSS (decoration, not page text), Inter 800 for the
  title, H2 as the forum's grey-blue → navy category bars (mirrored in RTL), a solid red chip button and the
  closing button in a start-screen panel under the chip. Cinzel is no longer loaded or preloaded there
  (`test-seo-page-delivery.mjs` updated); the page text is unchanged (`test-seo-article-ld.mjs` fingerprints hold).
- **The Ace's dances: twelve more** (`web.278`, asked by narmod) — the fast and rush ranges had one dance each
  (disco, techno), repeated for the whole song. `POOLS` now hold slow 6 (+ `wave`, `taichi`), mid 7 (+ `poplock`,
  `dab`), fast 5 (+ `runningman`, `macarena`, `swing`, `cabbage`), rush 5 (+ `shuffle`, `pogo`, `cancan`,
  `jumpstyle`); the leads (`danceFor`) are unchanged. A `poses()` helper sets one arm pose per beat (macarena,
  pop-lock). All go through the joins of `web.277`; pop-lock, pogo and jumpstyle keep their sharp moves (not in
  `SMOOTH`). The join replay of `test-mascot-groove.mjs` now covers all 22 non-robot dances.
- **The Ace's dances, smoother** (`web.277`, `modules/mascot/acts-dance.mjs`) — reported by narmod: the dances
  did not flow. Causes: every move is `fill:'none'`, so at each change of figure or bar a limb snapped back to rest
  then to the next pose; bars were chained by a `setTimeout` after the previous one ended (a gap, then a re-phase);
  most keyframes were linear.
  · Every dance move is set on the timeline in absolute time (`startTime`), and the next bar is scheduled about
  one beat before the current one ends, on the beat grid (`nextStart`: nudged by ≤ 0.15 beat, else the next beat).
  · `smoothJoins()` records what each limb shows and lays an eased blend (≈ 0.22 beat each side, 70–170 ms) over
  every jump — between bars, between the halves of hip-hop / disco, at a release to rest; it also handles composed
  transforms (moonwalk steps). Face and suit windows overlap the next bar by 40 ms.
  · The soft dances (`SMOOTH`) ease every keyframe left linear; robot, techno and moon keep their sharp moves.
  · A new dance every two bars (`PHRASE`, 16 beats) instead of every bar; the tempo range sticks within ±3 BPM of
  its limits (`groove.mjs` `rangeStick`, `pickDanceIn`); the spin between ranges lasts whole beats.
  · Slow dance: the arms' hold starts on its first beat (it overrode the end of the previous bar).
  · `scripts/test-mascot-groove.mjs` replays twelve bars against a fake engine: no limb moves more than 12° in 4 ms
  with the joins (180° without).
- **Ace Runner: All-In timer** (`web.276`) — reported by narmod: the end of the All-In could not be seen
  coming (only the last second blinked). A gold bar over the Ace empties over `ALLIN_MS` (kept below the HUD,
  y ≥ 52); for the last `ALLIN_WARN_MS` (1.5 s, was 1 s for the crown blink) it turns red and flashes (steady
  with reduced motion), the crown blinks, and one short buzz. A new All-In refills it.
- **Ace Runner: easy start, card heights by level** (`web.275`) — asked by narmod.
  · Start speed 330 → 280 (`SPEED0`); first obstacle after 1.8 s (was 1.1 s).
  · Sparse start: `EASY_START` (1 s) added between obstacles at level 1, `EASY_STEP` (0.25 s) less per level,
    nothing from level 5 (then the existing tightening, −0.06 s per level, max −0.3 s).
  · Flying cards: mid height (duck) only at first; from `FLY_LOW_LVL` (3) also low (22 px, jump over: a `jump`
    for the arrival spacing); from `FLY_HIGH_LVL` (5) also high (110 px, stay on the ground: jumping hits);
    ±`FLY_JITTER` (4 px) random offset; from `FLY_DRIFT_LVL` (7) mid / high cards drift ±`FLY_DRIFT` (8 px).
    Every band checked against the Ace's boxes: mid hits standing and clears ducking (≥ 7 px), low hits both
    (jump), high clears standing (≥ 5 px).
  · `arRules` gains one line on the heights, 83 languages.
  · Touch pad of every mini-game (`games/shell.mjs`), reported by narmod (taps landing beside ▲ ▼): 96 × 64 px
    under the stage (was 72 × 52, `PAD_H` 64 → 78); in landscape they stretch to the stage's height.
- **Ace Runner: fairer, richer runs** (`web.274`) — asked by narmod after `web.273`.
  · Jump buffer: a jump pressed up to `JUMP_BUFFER_MS` (140 ms) before landing fires on landing (held → full
    jump, released → short hop). There is no ledge, so no coyote time is needed.
  · Spacing by arrival time: obstacles were spaced in spawn time only, and the dealer button (+150 px/s) or a
    flying card (+110 px/s) could close the gap on the previous one. `place()` now pushes a new group right so
    it reaches the Ace at least `GAP[previous][next]` seconds after the last one (jump→jump 0.5 s,
    jump→duck 0.74 s, duck→jump 0.46 s, duck→duck 0.36 s).
  · HUD: blind level beside the distance (new key `arLevel`, 83 languages).
  · Close call: an obstacle passed within `CLOSE_PX` (12 px) without touching gives `+CLOSE_BONUS` (10 m),
    not while All-In or just after the insurance paid.
  · Insurance: a blue shield chip every 40–65 s while none is held; it absorbs one hit (the obstacle is
    smashed, no bonus) then `SAFE_MS` (0.9 s) of blinking protection; 🛡️ in the HUD and a blue halo while held.
    `aceActor().fade()` added in `games/common.mjs`.
  · Vibration through `window.hapticBuzz` (respects the player's haptic setting): crash, blinds up, insurance.
  · `arRules` gains one line (insurance + close call) in all 83 languages.
- **Ace Runner: gentler speed curve** (`web.273`) — reported by narmod: the run sped up too fast and each
  level was a jolt. Speed was `330 + 55·(level−1) + 2·t`, capped at 900; since levels are counted in distance,
  speed and levels fed each other and the cap came at ≈ 50 s (level 11). Now `+20` per level, `+0.7·t`, cap 800,
  and the speed eases toward its target (`SPEED_EASE`) instead of stepping: cap at ≈ 1 min 50 s (level 20).
  Constants `SPEED0 / SPEED_LVL / SPEED_T / SPEED_MAX / SPEED_EASE` at the top of `games/ace-runner.mjs`.
- **Ace's Help on a LAN / dedicated server** (`web.272`) — reported by narmod: the help did not adapt to the
  connection mode. On a LAN server the lobby had no tip at all, a tap on a free table spoke of the ranking,
  the creation tour's game type step spoke of the pokerth.net account and Ranking tables, and a table named
  « BBC… » triggered the cup bubble. `where.lan`; new context `lobby-lan` (once: this server's tables, join or
  create, invite friends, nothing counts towards the pokerth.net ranking); `c1OpenLan`, `c5CreateLan` (type
  names taken from each language's `c5Create`); cup bubbles on pokerth.net only. There are no ranked games on a
  LAN server: none of these texts names one, and the full tour's players / password steps get `cfPlayersLan` /
  `cfPasswordLan` (players also in training). 83 guide catalogues.
- **Guests: what an account brings, how to come back with it, and whether they do** (`web.268`) — most players
  with Ace's Help on were guests, who cannot play Ranking games (sp0ck's goal), and the admin stopped at « Create
  an account » tapped (245). The guest bubble (`c1Guest`) now says what the free account brings (points at every
  table, a seasonal ranking, the chat, the flag); after the tap the Ace says how to come back — log in on
  Internet with the new account, Guest mode unticked (`signupThen`, the labels of each language). The device
  remembers the tap (`pth_guide_signup`, local) and, the first time it reaches the lobby with an account
  within 30 days, counts `lobby-guest.account` / `login.account` (admin, Guests line). 83 guide catalogues.
- **Backup offer: why a Create / Restore did not succeed is counted** (`web.267`) — the admin showed 23
  restores tapped and 0 restored, 86 creates tapped and 11 created, with no way to tell a bug from a closed
  picker. A new Chromium end-to-end test (`scripts/test-backup-restore-browser.mjs`, the folder picker handing
  out an Origin Private File System folder) shows the restore works: the settings come back after the
  reload and `backup.restored` is posted. The failures are now counted by reason, from the Ace's bubble and
  from the fallback banner (`backup-autosave.mjs` `failEv`): `create_abort` / `_exists` / `_noperm` / `_bad`,
  `restore_abort` / `_nofile` / `_noperm` / `_empty` / `_bad` (`server/guide-stats.js`, admin rows « not
  created » / « not restored »). Nothing changes for players.
- **A quick tour of the game creation page, the full one on demand** (`web.266`) — admin counters
  (2026-10-22): the tour of every field (up to 16 steps) was shown 1,221 times, finished 254 times and put
  off 623 times (« Later » brings it back at every visit). `create-game` is now a quick tour — intro, game
  style, game type, the buttons — whose last step offers « Full tour » (`create-game.full`), opening the
  former tour as the manual context `create-game-full`. New keys `cfIntroShort`, `fullTour` in the 83 guide
  catalogues; admin rows and `docs/GUIDE.md` follow.
- **First visit: « First time on PokerTH? » comes first, the backup offer after** (`web.265`) — admin counters
  (2026-10-22): the first-launch offer was accepted on 16 % of devices and left unanswered on 45 %; on a
  blank desktop Chrome / Firefox the Ace's very first words were the local backup offer (2,247 shown, 11
  backups made). The offer now reads « First time on PokerTH? I'll show you how to join a game in a few taps »
  with « Show me » / « I already play » (guide catalogues, 83 languages); the welcome is one short line that
  goes by itself after 6 s. The backup offer waits for that answer (`backup-autosave.mjs` keep / defer /
  known): « Show me » puts it off to a later visit (`pth_bak_offer_next`), « I already play » shows it at
  once as « Had a backup of your settings? I can restore it. » with Restore first (new `backup.returning`
  counter, admin). A remembered backup folder still gets the restore offer first.
- **About: the tab bar scrolls sideways when it does not fit** (`web.261`) — on a phone the seven tabs were clamped to
  two lines and cut mid-word (« A prop… », « Journa / l des… »). When they do not fit, the bar now scrolls
  horizontally with each name whole on one line, a fade on the side where tabs remain, and the active tab brought
  into view; when they fit (desktop) the usual row of equal tabs stays. `abFitTabs` in `pokerth.js`, re-measured on
  resize and language change.
- **About › « Poker guides » tab** (`web.243`, SEO audit of 2026-10-21, point 5) — of the 14 content pages only
  /rules and /faq were linked visibly from the home page; the rest only from the off-screen crawler block. The About
  window gets a « Poker guides » tab listing the 12 guide pages. The list is written into the served HTML by
  `proxy.js` (`seoAboutGuides`, placeholder `<!--__ABOUT_GUIDES__-->`) in the page language, on every install, so
  search engines and AI crawlers that run no JavaScript find every guide from the home page; when the player's
  interface language differs, `modules/seo/about-guides.mjs` relabels it from `/seo-guides.json`. Tab label
  `abGuides` in all 83 catalogs. Guarded by `scripts/test-seo-about-guides.mjs`.
- **Content pages: lighter and validated** (`web.242`, SEO audit of 2026-10-21) — the pages were sent raw and re-downloaded
  on every visit, and pulled the full 343 KB Inter file. Now: brotli/gzip (/rules 27 KB → 6 KB), an ETag answered
  by 304 and a Last-Modified from the page's date (shared sender with the sitemaps); Inter in its Latin (48 KB) and
  Latin Extended (85 KB) subsets, the full file only for Greek, Cyrillic and Vietnamese; text and title faces
  preloaded on Latin-script pages; a local fallback sized like Inter so the text barely moves when the font
  arrives (Russian page CLS 0.107 → 0.058); the header logo at 68 px (`logo-chip-68.png`, 3 KB instead of 28 KB);
  favicon, apple-touch-icon and theme-color in `<head>`. A first visit to /rules went from about 400 KB to 70 KB.
  Guarded by `scripts/test-seo-page-delivery.mjs`.
- **New look for the content pages** (`web.240`, SEO) — /rules, /faq, /poker-odds and the other server-rendered pages
  take the app's classic theme: a header with the PokerTH chip, a red « Play now » button and the page links in one
  row (a sideways strip on a phone, current page marked); the title and opening paragraph on a felt band with the
  card-back lozenge, edged with the chip's red and ivory rim; Cinzel for the title (Latin scripts; other scripts
  keep the text face) and Inter for the text, both from `/fonts`; gold links and table headings; the call to action
  shaped like the chip, now also under the opening paragraph. The odds calculator follows the same colours
  (CSS variables in `modules/seo/odds-calc.mjs`). Text, headings, links and structured data are unchanged; the date
  fingerprints in `test-seo-article-ld.mjs` now read the page's words rather than its markup. `web.241`: the header
  reads « PokerTH Web Client », the site name search engines are given (« Web Client » lighter, stacked on a phone).
- **Sitemap index, real dates, compression** (`web.239`, SEO) — `/sitemap.xml` was one 8.5 MB file (83 languages ×
  15 pages, every URL repeating its hreflang set), fetched whole on every crawl, and every page's `<lastmod>` was
  `proxy.js`'s mtime, which moves on each deploy. It is now an index of 14 child sitemaps (`/sitemap-home.xml`,
  `/sitemap-rules.xml`, …), each with the day its page last changed: from `seo-i18n/article-dates.json` (now dating
  every content page, fingerprinted over all its languages by `scripts/test-seo-article-ld.mjs` — run it with
  `--update` after editing a page), the « Last updated » line for /privacy, today for /competitions. Sitemaps are
  served gzip/brotli (930 KB → 13 KB), with an ETag answered by 304 and a Last-Modified. Guarded by
  `scripts/test-seo-sitemap.mjs`.
- **/faq and /glossary in themed sections** (`web.237`, SEO) — both pages were one flat list under the H1. The FAQ
  now has five H2 themes (Free and private · Getting started · Friends and tournaments · Devices and languages ·
  About PokerTH) with each question as an H3, and FAQPage lists the questions in the same reading order; the
  glossary has four (Actions · Cards and hands · Bets and the pot · Table and tournaments), alphabetical inside
  each. Headings in all 83 languages (`seo-i18n/sections.js`); `scripts/test-seo-sections.mjs` checks every
  question and term sits in exactly one section and that every language renders them.
- **Article pages carry dates, image and publisher** (`web.236`, SEO) — /rules, /hand-rankings, /poker-odds,
  /starting-hands and /accessibility: the Article JSON-LD now has `datePublished`, `dateModified`, the social card
  as `image`, and the PokerTH Development Team as author and publisher (with its logo), plus
  `article:published_time` / `article:modified_time` for link cards. Dates live in `seo-i18n/article-dates.json`
  with a fingerprint of each English body; `scripts/test-seo-article-ld.mjs` fails when a body changes and its
  date does not (`--update` records the day).
- **Search titles and descriptions sized for a result snippet** (`web.235`, SEO) — the audit found home, /faq and
  /how-to-play descriptions of 190–290 characters in most of the 83 languages, plus long titles. Home, /faq,
  /how-to-play, /competitions, /rules, /hand-rankings, /glossary and /starting-hands were rewritten to fit
  (English title ≤ 60 / description ≤ 160; other languages ≤ 70 / ≤ 200 in snippet width, where a Chinese,
  Japanese or Korean glyph counts double, so CJK texts were tightened rather than padded). Guarded by
  `scripts/test-seo-meta-length.mjs`, which renders the 14 content pages in every language through the proxy.
- **README: the PokerTH server is built from source** (`web.232`) — the Raspberry Pi guide no longer says
  `apt install pokerth-server`: that package is an older version. It now builds `pokerth_dedicated_server` 2.1.10+
  from the upstream sources and links the PokerTH server guide.
- **Default site name « PokerTH Web Client »** (`web.216`) — `og:site_name` on every page now defaults to the
  same name as the `<title>` prefix and the `WebSite` JSON-LD (was « PokerTH »); the admin placeholder and the
  pokerth.net preset follow. A site name already saved in Admin › Search engines is kept as is.
- **Search engines: visible `<h1>`, site name and publisher** (`web.215`, SEO audit of 2026-10-20) — the
  connect screen's brand block (chip `alt="PokerTH"` · suits · Web Client) is now the page's `<h1>`, styled exactly
  as before (the suits are `aria-hidden`); the off-viewport `#seo-intro` heading becomes an `<h2>`, so no heading
  lives only in hidden text. With SEO on, the home page also carries a `WebSite` + `Organization` JSON-LD graph
  (name « PokerTH Web Client », publisher PokerTH Development Team with its logo) — the site-name signal results
  otherwise replace with the bare host name. `visits.json` (runtime footfall store) is now git-ignored.
- **Live before Statistics; World without Live now** (`web.196`) — the Live group moves up the side menu, right
  under Overview. The « Live now » layer of Statistics › World is removed (with its own 15 s read of
  `/admin/sessions`): the open connections by country are Live › Map. World keeps five layers; a browser that
  remembered Live now opens on Visits.
- **Live › Map, a page of its own** (`web.195`) — the live map of `web.194` moves out of Sessions: Live is now a
  group of two pages, **Sessions** and **Map**, each opening on the four mode tiles. A tile picked on one page
  narrows the other too; one 5 s read serves both while either is open. The map card is « Connections by country ».

### Added
- **Visitors: Client Hints and major versions** (`web.257`, `server/ua-hints.js`) — Chromium browsers send their
  brand list (`Sec-CH-UA`) and platform on every HTTPS request with no opt-in; the proxy now reads them to refine a
  « Chrome » read from the User-Agent (**Brave**, whose UA is Chrome's, plus Opera, Edge, Yandex, Samsung, WebView,
  Vivaldi, DuckDuckGo, Whale) and to fill an OS left at « other ». A UA label that is already specific is kept.
  « What visitors run » gains **System version** (iOS N; Android N outside Chrome, whose reduced UA always says 10;
  Windows and macOS freeze theirs) and **Browser version** (Chrome 141, Safari 18…). Since iOS 26 the iPhone UA keeps
  « OS 18_6 »: Safari's `Version/` gives the real major. Versions are per-day maps only (`ev.osv` / `ev.brv`,
  `envPeriod.verDays`), never a running total that only grows. Nothing new is asked of the client.
  `scripts/test-ua-hints.mjs`.
- **Client errors: Copy all and Export** (`web.197`) — two buttons next to Refresh on Operations › Client errors. Both
  take the errors the list shows (text filter, type chip and « Hide robot-only errors » included; without a filter,
  all of them). **Copy all** copies one plain-text report — host, server build, collection start, then per error its
  type, count, message, file:line:col, builds, devices, modes, players, first / last seen (ISO) and the stack — ready
  to paste into an issue or a chat. **Export** downloads `pokerth-client-errors-<date>.json` with every field of each
  group plus its type, robots-only flag and ISO dates. No IP address is in either: the proxy only ever sends a count.
- **Live map on Live › Sessions** (`web.194`) — the « Live now » layer of Statistics › World, on the page that already
  reads the connections every 5 s: the connections listed below it, folded by country. Each country takes the colour
  of its main entry mode (Internet, LAN, Training, /live), deeper the more connections it holds; its title and the
  list beside it give the split. It follows the mode tiles and the text filter of the list, has the World / Europe /
  Americas / Asia / Africa views (remembered per browser) and the day / night shading. No extra request: the map
  outline is the one Statistics › World already loads. World keeps its own Live now layer.
- **PostgreSQL for the database mirror** (`web.192`) — the optional mirror (traffic_daily, leaderboard, broadcasts)
  now writes to MySQL / MariaDB **or PostgreSQL**. The SQL that differs (driver, column types, upsert, placeholders)
  lives in `server/db-dialects.js`; the MySQL statements are byte for byte those of `web.191`, so an existing mirror
  sees no change (`scripts/test-db-dialects.mjs`, with a live PostgreSQL part under `PTH_TEST_PG=1`). Infrastructure ›
  Database gains a **Type** select (its usual port and user follow it), the tiles and status say which database;
  `db-config.json` stores `type`; `pokerth-web db-config` asks for it first and `db-show` prints it; from the
  environment, `DB_TYPE=postgres` with the standard `PG*` variables. New runtime dependency `pg` (pure JavaScript):
  « Update & restart » installs it. An idle connection lost by the server is recorded, never fatal.

### Fixed
- **Boot stall overlay could stay hidden** (`web.312`) — when a tap reached an inline `App.*` handler before the app
  existed, the safety net (`web.263`) put the boot overlay back but left it hidden: the production report
  (Android · Chrome 121) showed it computed `display:none` / opacity 0 with none of our classes, i.e. a stylesheet
  we do not serve. `window.__pthBootStall` now pins `display`, `opacity` and `visibility` inline with `!important`;
  `reveal()` releases the pinned opacity / pointer-events so the fade and click-through still work.
- **Client error log: injected-script noise** (`web.312`) — the inline collector also drops the scripts Firefox for
  iOS (`window.__firefox__`) and the Dark Reader extension inject at `/:1`, and the benign
  « ResizeObserver loop … » notice. Covered by `scripts/test-errcollect.mjs` and `scripts/test-bootgate.mjs`.
- **Waiting room: the table chat played a sound with nothing to read** (`web.301`, settled in `web.302`) — before
  the start, the visible chat is the lobby chat, as on the QML GameWaitPage (`Lobby.chatLog`, « Lobby Chat »); a
  table-chat line (`chatTypeGame`) goes to the game chat only (QML `GameHandler::appendChat`, no sound). The web client
  played its game-chat sound for it, with nothing on screen (seen with the tournament director's lines). `web.301`
  showed such lines in the lobby panel; `web.302` returns to QML's behaviour — the line waits in the game panel and
  makes no sound while waiting (`public/pokerth.js` addGameChat, `public/modules/net/msg-social.mjs`). The tournament
  director now writes to waiting players privately (service `0.3.2`).
- **Admin: « Tournamentsbeta »** (`web.302`) — the page title read the menu entry with its badge glued on; the badge
  is left out of the title text and shown apart (`public/modules/admin/shell.mjs`).
- **Logs › « Analyse on pokerth.net » linked the wrong game** (`web.291`) — the client opened
  `logfile-analysis.pokerth.net/?ID=<hash>`, which redirects to `www.pokerth.net/gamelog?game_id=1&pdb=<hash>`:
  in a session holding several games, always the first one (the official clients share this; it is why the BBC
  rules say « make sure the correct Game ID is displayed »). The link now targets `gamelog?pdb=<hash>&game_id=<n>`
  for the game picked in « Game: », or the last game of the session — the format the BBC/WEC sites read when a
  result is recorded. After the upload the link shows under the buttons (`#jr-link`) with « Copy link » and ↗;
  picking another game rewrites it from the same hash, without a second upload. The tab still opens in the click.
- **Admin › Statistics: stale « now », empty samples, filters applied alike** (`web.290`) — pokerth.net « online
  now » kept the last sample forever: with the live figures switched off or the upstream silent, an hours-old
  figure read as current on World, Activity and the World tiles; it now expires after two missed samples
  (« no recent sample (last … ago) »). The pokerth.net vs web-client charts drew hours and days without a sample
  (before the first one, or live figures off) as 0 players / 0 %, which read as a rise once sampling began: no
  point is drawn there now. The admin home chart ignored « Hide bots »: it follows the Statistics switch.
  « Where sessions open » shows the chosen period beside today and the total. A robot's running language
  diagnostics (`otherRaw*`, `otherCombo`, `bot`, `langLocale`) go with its counts in `bt.env`, as its per-day
  ones already did, so the people's « No usable language header » row is explained by people's pings only.
  `scripts/test-stats-fair.mjs`, `scripts/test-lang-stats.mjs`.
- **Admin › Statistics › Music (and Sources, Ace's Help): days counted, complete days** (`web.289`) — « plays per
  day » and « plays per 100 visits » counted today so far and the day counting began (from its first play) as
  whole days: 340 / 14 = 24.3 instead of 26. They now read complete days only, as the trend does (the hour in
  progress is left out over 24 h). The period summaries carry `counted` (`visitCountedIn`: days of the window on
  which the counter ran) instead of « days with an event »: a week without a play no longer falls back to
  all-time figures beside a period mean, and two quiet days no longer read « 12 days counted » for 14. The trend
  tip asks for a period that can show it (30 days, or a range of 15 days or more). `scripts/test-stats-fair.mjs`.
- **Admin › Statistics: one unit on each side of every ratio** (`web.288`) — country card: « sessions per 100
  visits » added /live spectators (sessions with no web-client visit, counted apart) to the games: 350 per 100
  for a country with 10 visits, 5 games and 30 spectators; it now reads « game sessions », /live apart, and
  « new devices » becomes « first visits » (first visits ÷ visits). Language « % new » badge: first visits ÷ all
  visits of known devices, reloads included — relabelled « % first visits ». pokerth.net « share at peak »
  divided the online peak by a web-client peak taken at another moment: each hour now keeps the web-client
  count of the online-peak sample (`wbAtX`), days recorded before have no point. Ace's Help « per device »
  set acceptances since the counters began against devices counted from 2.1.10-web.6 (190 %): only the
  acceptances of days from the first counted device are used (`visitGuideDevRate`), and a rate above 100 % is
  not shown; « Ranking games » / « Game started » count players, now said so. Overview and Operations:
  « Connections 80 of 60 » set every socket (notify channels, /live) against the cap on game bridges;
  `/admin/status` now returns `bridges`, shown against the cap. `scripts/test-stats-fair.mjs`.
- **Admin › Statistics › Audience: honest return rates** (`web.287`) — `visitCohorts` judged yesterday's newcomers
  on today so far (their next-day window), and the last day of every 3- and 7-day window too, so the rates read
  low; it now stops at the last complete day (`last`: yesterday, or the end of a past range). « Active days of
  newcomers » set a device first seen yesterday (one day to be active) against regulars with the whole window:
  both sides are now read over 7 days — a newcomer's first 7 days (`actTotal` devices with 7 complete days behind
  them, buckets 1–7) and the established base's last 7 complete days. Devices first seen on the day counting
  began (or restarted after a reset), which includes every regular of that day, are the base, not newcomers
  (`countedFrom`). « Back within 7 days » asks for a 9-day window when it ends today (8 for a past range).
  `scripts/test-visit-hours.mjs`.
- **« Assistance » no longer reads « Help »** (`web.286`) — in 49 languages the Advanced options section that holds
  the play aids (Assistance pane, odds, hands button, HUD, Ace's Help) was labelled with the word for « Help »
  (Aide, Hilfe, ヘルプ…), easy to confuse with the Help menu. `advSecHelp` now carries the language's assistance
  term — the `assist` label where it already was one, otherwise a new term also given to `assist` where that
  one read « Help » too (ru, uk, lt, hu, nl, pl, tr…). The help's menu paths follow (audit: 0 mismatch).
- **Admin › Statistics › World and Activity: « vs before » like for like** (`web.285`) — the arrows on the
  Internet and LAN connection cards, each LAN server, the logins and the « Connections per day » note set the
  period including today so far against as many complete days before: about −11 % in red every morning on flat
  traffic. They now compare the last complete days (24 complete hours) with as many before, as Summary does:
  `visitFullLists` / `visitFullSum` give `logins.full` and `lanServers.full`, connections read `full.period.m`,
  the narrowing cube carries `full` and `fullPrevCovered`, with covers `loginsFull` / `lanFull`. The figures
  shown are unchanged. The 24-hour « average day » (Busiest hour, Visits per hour, quietest stretch) reads the
  24 complete hours, without the hour in progress. On a 1- or 2-day custom range ending today, Summary means and
  halves now leave the day in progress out too. `scripts/test-stats-fair.mjs`.
- **Malay was largely Indonesian** (`web.284`) — the `ms` catalogue had been derived from `id`: ~900 of 1857
  strings rewritten in Malaysian Malay with one glossary (tetapan, tetingkap, kata laluan, pelayan, hantar,
  Pilihan lanjutan, Kebolehcapaian, « anda »…), then a consistency pass; 219 help fields, 113 Ace's Help texts
  (« Bantuan Sat ») and the /accessibility page follow the same terms and the exact menu labels. A few
  corrupted words from an old find-and-replace (« peskrin », « mengpadam ») are gone. The strings rewritten in
  `web.280`–`281` keep the quote style of their file (a test reads `advAceDance:'…'` literally).
- **Admin › Statistics: an average day read hour by hour** (`web.283`) — the hour profile divided all 24 hours
  by one number of days, the day in progress counting for its elapsed fraction: hours still to come today, and
  those before counting began on its first day, were read as zero visits, so the evening looked quieter every
  afternoon. `visitHourProfile` now returns `dh`, the days on which each hour was counted whole (the hour in
  progress and the hour counting began are left out); « Visits per hour », « Busiest hour », the quietest
  stretch and the new-device index read per-hour means. `scripts/test-visit-hours.mjs`, `test-stats-fair.mjs`.
- **Admin › Statistics › Summary: figures that set like against like** (`web.282`) — « Returning » counted the
  *visits* of devices already known (a newcomer's second page load the same day included) and set them against
  *new devices*: a day of 762 devices, 496 of them new, read about 660 returning instead of 266. Day points and
  windows now carry `rd` = devices seen − devices new (`proxy.js` `visitWindowList` / `visitPointRd`); « Returning /
  day », the Returning line of the chart, the Audience tile, « New share » (new devices ÷ devices) and the
  acquisition/retention verdict all read it. `rt` (visits) is unchanged in the summary, the CSV and the database.
  « Unique devices », « New share » and the closing lines followed 30 days whatever the period: they now read the
  period picked in Filters (24 h, presets, custom range). Days before counting began (`countedFrom`: the day after
  the oldest bucket, which seldom starts at midnight) are left out of every mean, slope, half and the trend line
  instead of counting as zero visits. « Yesterday at this hour » weighs the hour in progress by the minutes passed
  instead of a whole hour. `scripts/test-stats-fair.mjs`.
- **Help menu paths and the Serbian script** (`web.281`) — in 49 languages the help named settings sections
  (Advanced options → Seats / Log messages / Assistance / Local game / Betting & turn…) differently from the
  labels the options window shows; 337 help fields now use the exact catalogue labels (es-419 re-derived). The
  Serbian catalogue mixed scripts (≈560 strings and the language name « Srpski » in Latin): now Serbian Cyrillic
  throughout (« Српски »), action terms, brands, acronyms and placeholders kept as they are. `es-419` was
  hand-edited away from `derive(es)` on four strings: the edits are folded into `scripts/es-419-rules.mjs`
  (« ¡Ganaste! » now also for the other win messages), so `test-es-419-derivation` passes again.
- **iPad app: no band under the screen either** (`web.271`, to be confirmed on a device) — the `web.248`/`web.249`
  height correction was iPhone-only because an iPad app can run in a window; the same band was reported on an iPad.
  `fullH()` now also applies on an iPad home-screen app (iPadOS sends a Mac user agent, detected by touch support),
  but only while the app fills the screen width: in a window, Split View or Slide Over the measure is kept. The
  full-screen layers (`data-pwa-iphone`) follow `--app-h` on the iPad too. `scripts/test-pwa-height.mjs`.
- **Ace's Help no longer repeats a tip the player simply carried on from** (`web.264`) — the admin counters
  (2026-10-22) showed tips shown far more often than answered (login 1274 shown · 155 done; nickname/avatar
  906 · 300; ranked result 452 · 136). When the player moved on without answering (picked a mode, connected,
  started the game, left the page, closed the window), `modules/guide/index.mjs::evaluate` only folded the
  bubble: the tip was never marked seen and came back at every visit. It is now marked seen and counted as a
  new `acted` event (`server/guide-stats.js`, admin « moved on » column, `docs/GUIDE.md`). Live tips
  (`lobby-ranking`, `lobby-ranking-create`, `wait-ranking`) and tips opened by a tap on a table keep their
  rules. Also: a tip opened by a tap on a table now counts `shown` once per table, like its `done` (the guest
  bubble showed more « done » than « shown »). `proxy.js` is unchanged but `server/guide-stats.js` is: restart
  the container for `acted` to be counted (until then the proxy refuses it, harmlessly).
- **A tap before the app exists brings back « Retry » and reports why** (`web.263`) — a player's error log showed
  three « App is not defined » errors from inline handlers (mode card, guest box, Connect) on Android 15 ·
  Chrome 121, with no load failure and no other error from that device: `pokerth.js` never ran, and the boot
  overlay let the taps through, so the home screen silently ignored every gesture. The inline error collector
  (`pokerth-client.html`) now recognises that error (Chrome/Firefox and Safari wordings), once per page sends a
  « Boot stall: … » line describing the page (pokerth.js tag and resource timing, overlay classes / computed
  style / geometry, element at the viewport centre, language gate, service worker), and calls the boot gate's
  new `window.__pthBootStall`, which puts the overlay back on top in its « Retry » state (inline geometry as a
  fallback) and keeps watching for the app. The line uses the outcome budget in `modules/errreport.mjs` and is
  classed as a Diagnostic in Admin › Errors.
- **Version skew between modules recovers on its own** (`web.260`) — a player's error log showed
  `ctl-nav.mjs` (fresh) failing to link against a `keynav.mjs` older than `web.72` (« does not provide an export
  named 'openSurfaces' »). An old service worker still in control falls back to ITS cache when one code request
  fails or gets a 5xx, while the neighbours arrive fresh from the network: the stale file comes back as a 200, so
  the load-failure retry never fired and the gamepad stayed broken for the session. The inline error collector
  (`pokerth-client.html`) now recognises the link error (Chrome, Firefox and Safari wordings) on our origin and,
  once per session (`sessionStorage` `pth_skewreload`) and only before the first connect (`window._swReadyOnce`),
  activates a waiting service worker and reloads. A « Module skew: reloading » line reaches the admin log
  (outcome budget in `modules/errreport.mjs`). The `handleCode` comment in `sw.js` no longer claims the cache
  fallback can never skew.
- **Community cards no longer flicker on iPhone** (`web.259`) — on iOS Safari the board faces went blank for one or
  two frames, in pairs ~150 ms apart, with nothing else changing on screen. `autoScaleTable()` (`modules/game/seats.mjs`),
  called by every `renderSeats` then again 150 ms later, set the scaler to `scale(1)` and `--comm-scale` to 1 to
  measure, then restored them: same final render, but WebKit repainted the row and the `background-image: var(--cf)`
  faces came out transparent. It now reads the current layout first without writing anything and reuses the last
  reference measure when nothing moved (zone/scaler size, `--comm-scale`, viewport); the final `transform` /
  `transform-origin` writes only happen when the value changes. Layout changes still re-measure exactly as before.
  Guard: `scripts/test-seats.mjs` (4b).
- **Errors and Sessions show versions** (`web.258`) — the device label now reads « iPhone iOS 17 · Safari 17 »,
  « Android 14 · Firefox 143 », « Windows · Chrome 141 »: same reading as Visitors › System / Browser version, from the
  raw User-Agent the error already keeps (nothing new collected). `_seUaVer` in `admin.html` is a copy of
  `server/ua-hints.js` (`BR_VER`, `iosMajor`, `versions`) that `scripts/test-ua-browser.mjs` keeps word for word.
  The text filter of Client errors matches versions too.
- **Errors and Sessions name a device like Visitors** (`web.256`) — `_seDev` in `admin.html` had its own shorter
  detection (no in-app, WebView, Yandex, HarmonyOS, Smart TV…; the installed iPhone app had no browser). It now reads
  `SE_UA_OS` / `SE_UA_BROWSER`, copies of the `proxy.js` tables that `scripts/test-ua-browser.mjs` keeps identical
  entry for entry; « macOS » still shows as « Mac ».
- **Visitors: more browsers and platforms told apart** (`web.255`) — `UA_OS` / `UA_BROWSER` in `proxy.js`. New
  browser labels: **In-app** (Facebook, Instagram, the Google app, WeChat, TikTok…), **WebView** (Android `; wv)`),
  **Yandex**, **UC**, **Huawei**, **Xiaomi**, **Silk**, **DuckDuckGo**, **Meta Quest**; Opera on iOS (`OPT/`) counts as
  Opera. The installed app on iPhone / iPad (no `Safari/` token) counted as « other » and now counts as Safari, so the
  « iOS Safari » share no longer misses it. New platforms: **HarmonyOS**, **KaiOS**, **Smart TV** (Tizen, webOS,
  Fire TV, Android TV…), **Console** (PlayStation, Xbox, Switch), **VR headset**, **BSD** — each tested before the OS
  its UA borrows (Android, Windows NT, Linux). HarmonyOS and KaiOS count as mobile in the cube and the map
  (`UA_MOBILE_OS`, one list for both). Still impossible from the UA alone: iPadOS Safari (signs Macintosh, stays
  macOS), Brave and Vivaldi (Chrome's exact UA). History keeps its old labels; the new ones start with this build.
- **Visitor language: « No usable language header » no longer hides a language** (`web.254`) — only the first
  tag of `Accept-Language` was read, so `*, fr-FR`, `und, en` or `,en` counted as « other ». `server/lang-stats.js`
  now walks the tags in order (at most 8) and keeps the first usable one; when the header holds none (absent, as in
  some WebViews), the visit ping's new `nl` field — `navigator.languages`, first three, ≤ 128 chars, run through the
  same parser — is read instead (`resolve()`). The header always wins when it carries a language. Such pings count in
  their language, and a new capped diagnostic map `langRecovered` (« * → later tag », « (none) → navigator ») is
  shown under « Behind “No usable language header” ». No new kind of data: the language was already counted as totals.
- **Statistics: filters said where they apply** (`web.253`, filter audit of 2026-10-21) — « Narrow to » was greyed
  on Activity although it narrows the Internet and LAN cards there; the Bottom line's mode shares were all-time in
  a card that follows the period (now the period, named); a custom range got no /live row of its own (or one
  labelled « Last N days »); the music chart said « per day » over 24 h, with a raw date; the Busiest hour,
  Visitors and Ace's Help tiles now name their window (or « running totals » / « all time » on a fallback); the
  period tooltip no longer claims only three windows stay fixed.
- **Statistics: Internet and LAN cards move to Activity** (`web.252`) — the « Internet · pokerth.net » and « LAN
  servers » cards leave World for Activity, just above « pokerth.net vs web client »; the Internet card drops its
  48 h chart, which repeated that card's own. World keeps the map, connections per day and the countries.
- **Audit log and deployment history kept in `/data`** (`web.251`) — `admin-audit.json` and `deploy-history.json`
  defaulted to the app dir, the only persisted state outside the `/data` volume: an image-baked container lost the
  audit log and the roll-back list on every recreation. They now sit beside `admin-config.json` (the Dockerfile also
  sets `AUDIT_FILE` / `DEPLOY_HISTORY_FILE`), which moves them into `/data` on existing containers without an image
  rebuild; in a container, a copy left in the app dir is carried over once. Plain installs are unchanged.
  `scripts/test-state-files.mjs` checks that every relocatable file points into `/data`.
- **Admin Live › Map: local-time band** (`web.250`) — the hour band of Statistics › World now heads the live map
  too, following its region.
- **iPhone app: full-screen layers reach the bottom too** (`web.249`) — follow-up of `web.248`: the screens take the
  corrected height, but a layer anchored to the bottom of the window (About, privacy, boot splash, end-of-game and
  award overlays, dialogs, lobby drawers…) would still stop where iOS believes the window ends, leaving a strip of
  the screen beneath. On an iPhone home-screen app (`data-pwa-iphone`, set by the `--app-h` script) they take
  `height: var(--app-h)`; Android keeps `inset:0` so its dialogs still shrink with the keyboard.
  `test-pwa-height.mjs` now emulates an iPhone app whose window is 34 px short.
- **iPhone app: no band under the screen after a reload or a navigation** (`web.248`, confirmed on an iPhone 2026-10-21; the band the August and September attempts never fully removed) —
  started from the home screen the login screen fills the iPhone, but loaded by a navigation (« Play now » on a guide
  page) or by the « new version » reload a black band showed under it: iOS can report a viewport short by the
  home-indicator inset and keep it. On an iPhone home-screen app the window is the screen, so the `--app-h` script
  now takes the screen size in layout pixels when the measure is short by an inset-sized gap (≤ 60 px); iPad,
  Android, Safari tabs and larger gaps (keyboard) are untouched. `scripts/test-pwa-height.mjs`.
- **Ace's Help: the « x/10 » frame in a ranked waiting room** (`web.247`) — the gold frame around the waiting-room
  notice went out at the next arrival and never came back: the lobby re-renders that notice, and the highlight
  kept following the old, detached node. `guide/highlight.mjs` now re-finds a replaced target with the step's own
  rule (`highlight(el, refind)`; a selector re-finds itself). `test-guide-browser.mjs` C2 failed on 1–2 devices
  out of 4 before; 177/177 now.
- **Guide pages in the player's language with indexing off** (`web.246`) — on an install with SEO disabled (a
  self-hosted or test server), /rules, /faq and the other guide pages ignored `?lang=` and always answered in
  English, so a guide opened from About › Poker guides was English whatever the interface language. They now
  answer in the requested language on every install, like /privacy; only the robots tags follow the SEO toggle
  (noindex, no canonical or hreflang). Checked in `scripts/test-seo-about-guides.mjs`.
- **Content pages no longer widen a small phone** (`web.244`, SEO re-audit of 2026-10-21) — at 360 px, /privacy and
  /poker-odds in German were 409 and 394 px wide: one long compound in the large title (« Datenschutzerklärung »)
  could not break. Titles now hyphenate (`hyphens:auto`, `overflow-wrap:break-word`), so does the text; a sweep of
  the 13 content pages in all 83 languages at 360 px finds no overflow.
- **Web app manifest: the wide screenshot's real size** (`web.238`) — `social-preview.png` was declared 1280×640
  but is 1200×630; install prompts and stores that check the size skip a screenshot that does not match.
  `scripts/test-manifest-sizes.mjs` now reads every icon and screenshot the manifest lists and compares.
- **« Via proxy » is obeyed even when `/app-config` is slow** (`web.230`, Live › Sessions, 21/10/2026) — the admin's
  Internet transport only reaches the browser with `/app-config`, and the gate of `App.connect()` waited for it at
  most 5 s: past that, or on any failed fetch (network error, 5xx, the service worker's 503 « Offline »), the dial
  went ahead with the transport unknown, read as « Direct », and the host still on its built-in `pokerth.net`. A
  player on a slow network (seen from China) thus played straight on `wss://www.pokerth.net/pthlive` on an instance
  set to « Via proxy », listed in the admin as a « Direct client » notice channel. The gate is no longer bounded:
  the dial waits for the answer, and the loader asks again after 1, 2, 4, 8 s then every 10 s (10 s timeout per
  request), showing « Connection is taking a while… » after three misses. Only a 404 — a site serving the
  client without any admin config — releases the dial on the built-in defaults. Waiting no longer locks the form:
  another click, the training button or Disconnect replaces or drops the held dial. `scripts/test-transport-gate.mjs`
  now covers a down-then-back `/app-config`, a 503, a 9 s answer, a 404 and training picked while a dial is held.
- **Content-page nav overhung a phone screen by a pixel** (`web.222`) — inline links with a right margin let a
  two-word label (« Comment jouer ») break at the line end, so /rules, /faq… scrolled sideways at 375 px in some
  languages. The nav is now a wrapping flex row of unbreakable labels (`dir=rtl` handled by flex); checked on 70
  page × language pairs at 375 px.
- **Statistics › Filters › Narrow to: the list opens under its row** (`web.214`, audit of 2026-10-20, S8) — the list of
  values opened below all six rows, a screen away from the one tapped on a phone; it now opens right under it, as an
  accordion, and follows when another row is tapped (it goes back to its place before the rows are redrawn). In the
  country list, « Unknown » sat in the middle of its row: its empty flag slot took the name's flexible width.
  Guarded in `scripts/test-admin-filters.mjs`.
- **Admin: every card folds the same way** (`web.213`, audit of 2026-10-20, S7) — only cards opening on their bare
  `<h2>` folded; the 35 whose title sits in a `.boardhead` beside a note or buttons (Daily visits, World map, Game
  servers, Audit log…) did not, so a page mixed both. They fold now: the head stays, the body folds, the head's
  buttons keep their own job. The first `<h2>` is the title (Deployment › Maintenance keeps its « Last action log »
  subtitle), a `<style>` opening a card is skipped (Content › Music › Library), and the arrow follows the title on
  every card instead of the far right edge on some. The only card of a page still does not fold (web.187). Guarded in
  `scripts/test-admin-layout.mjs`.
- **Statistics: one date format, « 7 Oct 2026 »** (`web.212`, audit of 2026-10-20, S6) — the pages mixed ISO day keys
  (« 2026-10-07 » in the filters bar, Coming back and the New devices readout), « 10 Oct » and the browser's numeric
  locale (« since 9/5/2026 » under the map, Narrow, Visitors, Music, Ace's Help). `_stDate()` writes every date of
  Statistics the same way, with the time when it matters (« hourly counting started 7 Oct 2026, 14:05 »); months are
  written out (three letters, so no « Sept »), custom ranges included. Other admin sections are unchanged. Guarded in
  `scripts/test-admin-period.mjs`.
- **Statistics › Audience › New devices per day: averages in the header** (`web.211`, audit of 2026-10-20, S5) — the
  « avg 127.2 » labels of the two per-half lines sat on the bar figures and the lines crossed them. The labels are gone;
  the header note gives both (« avg 127.2 → 135.9 per day · up 1.1x the first half »), the lines are drawn under the
  bars, and bar figures keep a halo in the card colour. Guarded in `scripts/test-admin-charts.mjs`.
- **Statistics charts readable on a phone** (`web.210`, audit of 2026-10-20, S4) — the charts are 700 units wide and
  stretched to their box: on a phone (~330 px) the 9-unit text came out at about 4 px and a chart was ~80 px tall; the
  half-width ones (Time of day, Active days) were ~7 px even on a desktop. `_chartDraw()` now measures the box and
  scales text, margins, strokes, dots and height by `k` (`_chartK()`, 1 to 3) so that text shows at about 10 px; a
  full-width desktop chart keeps k = 1. X labels widen their step with k so they never touch, the pointer reading
  uses the scaled margins, and a ResizeObserver redraws a chart drawn hidden or resized. Guarded in
  `scripts/test-admin-charts.mjs`.
- **Statistics charts: round axis steps, last label inside the frame** (`web.209`, audit of 2026-10-20, S1–S3) —
  the top of every line, bar and stacked chart (1, 2, 5 × 10ⁿ) was cut in four: 50 read 0 · 13 · 25 · 38 · 50, 10 read
  0 · 3 · 5 · 8 · 10, a ratio 0 · 0 · 1 · 1 · 1, and Daily visits topped at 500 for ~300. `_niceAxis()` now picks the
  smallest round step (1, 2, 5 × 10ⁿ, and 25, 250… from 10 up) that keeps the axis to five intervals, never under 1
  for counts, with decimals for ratios. `_xTicks()` draws the X labels of the three charts: the last one is anchored
  inside the right edge (it was cut: « 10-2( », « 16l ») and a label too close before it is left out. Guarded in
  `scripts/test-admin-charts.mjs`.
- **Statistics › Summary: a past range keeps its last day** (`web.208`, audit of 2026-10-20, B6) — the mean, slope
  and halves of « Visits / day », « Returning / day » and the Bottom line leave out the day in progress so that it
  does not pull every reading down each morning; a past custom range has none, yet lost its last day too (10 → 16 Oct
  read « mean over 6 complete days »). The last point is now dropped only when it is in progress: always for 24 h,
  for a window ending today, never for a range that ended before (`periodEnd` > 0). Guarded in
  `scripts/test-stats-fair.mjs`.
- **Statistics: edge-case labels** (`web.207`, audit of 2026-10-20, B5) — a one-day range read « window 1 days »,
  « mean over 1 complete days », « first half was empty » and « first half 0.0 → second half … » (one day has no
  halves: now « a single day: no halves to compare »); « Back within 7 days » said « too recent to tell » for a window
  100 days old with nobody in it — it now says why there is no rate (needs whole days · no new device in the window ·
  needs a window of 8 days or more · too recent to tell); the 24-hour date line said « server days » (now « server
  time »). Music's « all time » with no per-day history was right and stays. Guarded in `scripts/test-admin-period.mjs`.
- **Statistics: a filter a page does not use is greyed there** (`web.206`, audit of 2026-10-20, B4) — the pills
  of the bar (« Training », « Country France ») stayed as they were on Summary, Audience, Visitors, Music and Ace's
  Help, which they do not change, and read as applied. Entry modes act on World and Activity, Narrow on World, bots
  on every page: elsewhere a pill is drawn greyed (outline, muted text, ≥ 5.8:1 in both themes), says « not used on
  this page » (one visible line, and to a screen reader on the pill) and can still be removed. Changing page repaints
  them. Guarded in `scripts/test-admin-filters.mjs`.
- **Statistics: the entry-mode filter reaches every figure split by mode** (`web.205`, audit of 2026-10-20,
  B3) — with Training alone picked, Activity › « Connections today » still counted every mode, the note of « Last 48 h
  by entry mode » read « 336 sessions (all modes) · Internet 55 %… » above a Training-only chart, and the bars of
  World › Countries kept all four modes although the Filters panel says the filter applies to the countries. The tile
  now counts and names the modes picked (and is drawn again when they change), the note gives their sessions and
  share of every mode (« 101 Training sessions · 30 % of 336 across every mode »), and each country bar keeps only the
  modes picked, out of every mode's sessions. Guarded in `scripts/test-admin-filters.mjs`.
- **Statistics: no « vs before » against a period that was not fully counted** (`web.204`, audit of
  2026-10-20, B2) — a young store, or one just reset, set a full period against a few days: « Last 30 days »
  read « +152 % » with 16 days of data in the 30 before. `/admin/visits` now returns `cover` (today, week, month,
  period, prev, logins, lan) and `/admin/cube` `prevCovered`, from `visitCovered()`: the window before is covered
  when an older day bucket exists (the first counted day never counts as whole) and, for logins, LAN servers and
  the cube, when that figure was already kept. Where it is not, Summary's tiles, World's Internet and LAN cards and
  « Connections per day » say « previous period incomplete » instead of a percentage; logins and per-server counts
  drop theirs. Guarded in `scripts/test-visit-hours.mjs`.
- **Statistics › Audience › Coming back: « the earliest on »** (`web.203`, audit of 2026-10-20, B1) — the line
  under the return rates gave the earliest dated device of the whole history (`cohorts.since`, e.g. 5 Sep) while
  saying « N first seen in the window, the earliest on … » for a window that began on 7 Oct. `visitCohorts()` now
  also returns `first`, the earliest first visit inside the window (custom ranges included); the card reads it.
  `since` keeps its meaning (when dating started). Guarded in `scripts/test-visit-hours.mjs`.
- **AFK kick after a transparent reconnection** (`web.202`, report sp0ck: Teressa, BBC game 802, kicked in hand 36
  while playing by hand) — `connect({preserve:true})` (wake from sleep / tab return with a dead socket, RX watchdog,
  `online` event) cleared `S._wasAuthenticated`, but the proxy rebinds such a page to the SAME authenticated server
  session: no Announce, no InitAck, so the flag stayed false for the rest of the session. `_afkActivity` is gated on
  it, so no `ResetTimeout` ever left again (the warning popup's OK included) and the in-game activity timer kicked
  the player 21 min later. The flag is now cleared only on a fresh handshake, and by `onAnnounce` (a new server
  session when the grace has expired) until its InitAck. Diagnostics: `window._pthAfkStats` (ResetTimeouts sent,
  inputs dropped for no socket / not authenticated, warnings) in `/netdbg`, plus `[afk]` console lines on a
  warning. Tests: scenario E of `test-reconnect-browser.mjs` (fails on `web.201`), guards in
  `test-afk-single-sender.mjs`, counters in `test-msg-social.mjs`.
- **Game log emptied at every new game** (`web.201`) — `S.actionLog` (the game log box) was never reset either.
  The same first-deal gate now calls `clearGameLog()` (`pokerth.js`, empties the array in place, re-renders,
  resets the live-scroll anchor), like QML `GameHandler::setGame` (`m_gameLogModel.clear()`). A rejoin keeps it;
  the `.pdb` hand history (`handlog.mjs`) is separate and unaffected.
- **Game chat emptied at every new game** (`web.200`, forum report) — `#g-chat-msgs` was never cleared, so the
  messages of earlier games stayed above the new one. The first deal of a game (`GameStartInitial`, first-deal
  gate of `onGameStartInitial`) now empties it, like QML `GameHandler::setGame` (`m_chatLog.clear()`). Messages
  typed in the waiting room go too, as in QML; a rejoin (`GameStartRejoin`) keeps the conversation. The lobby chat
  and the unread badge (shared with the lobby) are untouched.
- **Gamepad / TV remote players kicked for inactivity** (`web.199`) — the server's in-game AFK timer (warning at
  20 min, kick 60 s later) is only reset by real input reported as `ResetTimeout`; plays themselves
  (`MyActionRequest`) do not count. The web sender `_afkActivity` listens to pointer / key / wheel / touch events,
  but a pad raises none and the remote stops its keys at window capture, so a controller player never sent one.
  `ctl.do()` (the single entry of both adapters) now reports activity through the same rate-limited helper
  (`window._afkActivity`). Guarded in `test-afk-single-sender.mjs`.
- **SB / BB swapped in heads-up** (`web.198`, forum report) — once a table that started with three players or more
  got down to two, the pucks showed the dealer as big blind and the other player as small blind for the rest of the
  game. `seat-render.mjs` decided heads-up on `seats.length === 2`, but `seats[]` is frozen at the first deal and
  keeps busted / gone players, so the 3+ rule ran (SB = next after dealer, BB = the dealer again). Heads-up is now
  read from the players still in the game, and the blinds the server announces for the hand (`PlayersActionDone`
  with `netStatePreflopSmallBlind` / `BigBlind`, which is what the official clients use) take precedence once they
  arrive. Tests: `test-seat-render.mjs`, `test-msg-hand.mjs`, `test-state.mjs`.
- **No scroll bar in the side menu on a laptop screen** (`web.193`) — with Statistics open (7 pages) and the « My
  visits » row added to the foot in `web.184`, the menu outgrew a ~900 px tall window (or a zoomed browser) and
  scrolled, the last group half hidden. Under 1000 px of height the menu tightens (groups 36 px, pages 30 px,
  smaller gaps and foot); it now fits down to about 770 px. Taller screens keep the roomier rhythm.
- **Database: the « Enabled » box matches the mirror** (`web.191`) — with no host and database set, the box read
  ticked (`/admin/db` reported `enabled: true` for any file without `enabled: false`) while the status said Off,
  since `resolveDbCfg()` needs both to mirror. The box now says what the server does (`_dbEnabledBox`); « Set by »
  reads « not set up yet »; saving with the box ticked but no host or database says why the mirror stays off.

### Changed
- **The login page's LAN list is set on Game servers** (`web.190`, audit of 2026-10-19c, P6; Arnaud's choice C) —
  what the LAN / dedicated button offers was split: its default server on Infrastructure › Game servers, and the
  offline servers, the « Local server » entry and manual address entry in Community › LAN directory › Settings.
  Those three options are now a « LAN list on the login page » card on Game servers, right under the button's
  card, with their own Save (the directory merges settings, so each card sends only its own). LAN directory keeps
  what runs the directory: health checks, auto-hide, requests per IP, refusing private addresses. A re-read no
  longer undoes an unsaved edit in either card.
- **Arrival notices live on Login screen only** (`web.189`, audit of 2026-10-19c, P2; Arnaud's choice B) — the
  welcome / rules message and the guest, LAN and registered-account notices open when a player arrives. Their cards
  followed the operator between Broadcasts and Login screen (`pxNoticesTo`); they now stay on Login screen, and
  Broadcasts has an « Arrival notices » card that links there. Its fourth tile, which counted those notices, now
  shows the Discord chat relay (On / Off).
- **Sections and Features point at each other** (`web.188`, audit of 2026-10-19c, P3; Arnaud's choice A) — the
  lobby clock, the Events tab and the polls are set up in their section (zone, community sites, polls) and turned
  off for players by a switch in Player experience › Features; neither page said so, and the Events tab card read
  « On » while « Community content » hid it from everyone. Each card now says whether players see it and which
  switch decides, with a link to Features (master key only); the Lobby clock and Events tab tiles say « turned off
  for players in Features » when that is the case; each of the three switches in Features links back to its
  section.
- **The only card of a page no longer folds** (`web.187`, audit of 2026-10-19c, P7) — a click on its title left the
  page empty under its tiles. Proxy, Database, Search engines, Features, Sessions, Client errors, Audit log, Blocked
  addresses and the Music and Ace's Help pages of Statistics keep their card open, even where this browser had
  folded it before; cards that share their page fold as before.
- **Deployment: « Check now » before the update buttons** (`web.186`, audit of 2026-10-19c, P5) — the check and its
  status line (branch, up to date or what is waiting, whether it needs a restart) sat under « Update automatically »,
  though they serve the manual updates as much. They now head the Maintenance card, above « Update (no restart) »,
  « Update & restart » and « Restart »: read what is waiting, then apply it.
- **Client errors under Operations** (`web.185`, audit of 2026-10-19c, P4) — the script errors players' browsers
  report are not « live »: they sat in Live beside Sessions. They are now Operations › Client errors, next to
  Health & logs, where a server problem is looked into. Live keeps Sessions alone and opens it directly, like
  Overview.
- **Statistics › Data split up** (`web.184`, audit of 2026-10-19c, P1; Arnaud's choice B) — the page mixed four
  things that are not statistics to read. The MySQL mirror (it also copies the leaderboard and the broadcasts) is
  now Infrastructure › Database, with tiles (mirror, set by, last write, tables) read from `/admin/db` when the
  page opens. The CSV / JSON visit export is a « Visit data » card of Operations › Backup, which already said the
  traffic is kept apart from the settings backup. « Exclude my own visits », a preference of this browser, is
  « My visits: counted / left out » in the side menu foot, beside the theme and the idle logout (same
  `pth_no_count` key the client reads). The reset stays in Statistics, at the foot of Summary. The Data entry is
  gone; `#traffic/data` opens Summary.
- **Visitors › « Source × language »** (`web.183`, audit of 2026-10-19c, S6) — « Where visitors come from » named its
  source-by-language view « Languages », right under the « Language » view of « What visitors run », which reads
  something else (the language of every visit, not first visits by source). The button now says what it shows.
- **Statistics › Summary tiles like every other page** (`web.181`, audit of 2026-10-19c, S3) — its eight figures sat
  as boxes inside a card, with their own size and grid (one column on a phone for the second row). They are now two
  rows of the admin tile: panel colour, coloured top edge, four across and two on a phone. The top edge carries the
  trend the box border used to carry (green rising, red falling, grey flat or nothing to compare).
- **Statistics: one card per subject** (`web.180`, audit of 2026-10-19c, S4; reverses the sections of `web.119`,
  Arnaud's decision) — every other admin page gives each subject its own card; Statistics packed a page into one
  or two cards split by rules, headed by a group name that often repeated the page (Visitors › « Who visits »).
  The 17 subjects of Audience, Activity, Visitors, Music, Ace's Help and Data are now cards headed by their own
  name (Daily visits, Time of day, What visitors run…); the group headings (Trends, Retention, Recent activity,
  Connections, Who visits, Ace's Help, Data & settings) are gone. Summary and World were already built this way.
  On Data, the MySQL mirror is a card of its own, so its « Unsaved changes » marker no longer spans the exports.
- **Statistics opens on Summary** (`web.179`, audit of 2026-10-19c, S1–S2; reverses the « World first » of `web.119`,
  Arnaud's decision) — every other group of the side menu opens on its overview, Statistics opened on the map, its
  heaviest page. Summary is now first, and the landing page for an unknown address. Its address says what the menu
  says, `#traffic/summary`; the former `#traffic/overview` still opens it.
- **Statistics › Data without the filter card** (`web.178`, audit of 2026-10-19c, S5) — Data holds the visit counter
  exclusion, the MySQL mirror, the exports and the reset: no period, entry mode or bot filter applies to any of them,
  yet the filter card headed the page. It now shows on the seven reading pages only.
- **Admin field alignment** (`web.177`, audit of 2026-10-19c, lot 2) — the fixed control width of the settings rows
  (260 px) applied to Login screen, Lobby & tables, First visit and the LAN card only; elsewhere a text field started
  where its label ended and numbers or lists kept 110 / 130 px, so the fields of Search engines, Proxy and the MySQL
  mirror formed a staircase. The rule is now global (music keeps its own layout; check boxes and radio buttons keep
  their size; phones still get full-width fields). « Use this address » sits under the Public URL field; the
  leaderboard reset period is a settings row with its Save below, like the other cards.
- **Admin theme coverage** (`web.176`, audit of 2026-10-19c, lot 1) — the theme now reaches what it missed: links
  between sections used the browser's default blue (contrast 1.8 on the dark panels); check boxes, radio buttons,
  the date picker, drop-down lists and scroll bars ignored the theme (no `color-scheme` / `accent-color`); the
  literal state colours had no light version on the evening clocks of Overview, the rises and falls of
  Statistics and the LAN directory states (contrast down to 1.7 on white); the count inside the picked Tracks /
  Radios button and the « Off » of the MySQL mirror were unreadable. Dark-theme colours are unchanged.
- **Admin ergonomics** (`web.175`, audit of 2026-10-19, lot 4) — without automatic updates nothing read the
  upstream until « Check now »: Overview and Deployment said « not checked yet » (and « All clear ») while an update
  waited. A read-only check now runs 2 minutes after the start, then hourly; it never applies anything. A restart
  planned while its folded card was closed showed neither its time nor Cancel: arriving on Deployment opens the
  card once per plan. Health & logs › Status no longer repeats the tiles above it (uptime, connections, build —
  the build row returns only to say a restart is needed) and says when nothing supervises the process.
  `scripts/test-admin-ergonomics.mjs`.
- **Gamepad, TV remote and Ace's Help switches** (`web.168`) — Player experience › Features › « App & the Ace » can
  now turn off the gamepad, the TV remote and the Ace's Help tips for everyone. The pad and the remote already read
  their option through `_advGet`, and `padApply` runs on the switch refresh. For the Ace, the switch stops what he
  does by himself — tips, the first-launch offer, « Turn on tips » in his menu — and never writes the player's own
  option, which takes effect again once the switch is back on. Help on request stays: since H4 the Help entries of
  the menus, « More help » and « ? » are the Ace, so cutting him would cut the in-app help. Checked in a browser
  with all three off and the three options stored on: the checkboxes locked and tagged, no tip, More help opens.
  `web.169`: with the switch off, the Ace's menu text no longer mentions « Turn on tips » (`menuOffSite`, the
  `menuOff` text without its last sentence, in the 83 guide languages).
- **Eight more feature switches** (`web.167`) — Player experience › Features can now turn off for everyone: the winner
  window, the card dealing animation, the lobby's Forum button, « Invite friends », chat translation (switched off,
  nothing is sent to Google — chat, private messages and the auto-translated operator texts alike), the avatar
  window's « Create » tab, the account settings sync and the automatic backup file. Five were already read through
  `_advGet`; the three direct readers (`pth_chat_translate` ×3, `pth_deal_anim`, `pth_bak_auto`) now check the
  switch first. The two checkboxes whose `onchange` is not `setAdvOpt` (chat translation, account sync) name their
  switch in `data-feat`, so they get the lock and the « off (admin) » tag too. The last group is renamed « Data &
  privacy ». Checked in a browser with all eight off: every checkbox locked and tagged, no translate button, no
  Forum button.
- **First-visit look, axis by axis** (`web.166`) — Player experience › First visit replaces the style preset (PokerTH
  Dark / Light / Green Casino) by one setting per axis: palette, table style, card deck, seats (the built-in ones
  and the installed packs, a hidden pack not offered), interface size and high contrast, plus sound with the other
  settings. New config key `lookDefaults` (`proxy.js` checks each value; in `ADMIN_CONFIG_KEYS`, served by
  `/app-config` and the admin reads); `sound` and `contrast` join the on/off `defaults`. A preset saved before is
  shown converted (PokerTH Dark → dark palette + PokerTH table + Royal Classic) with Save marked; saving clears
  `defaultTheme`. Client: the `<head>` notes which axes this browser never set (`window._pthLookFresh`, read before
  anything writes one), `theme.mjs` `applyFirstVisit()` waits for the gallery manifests then sets only those axes,
  skipping an id the server no longer offers; size, contrast and sound are written only when never set.
  **Fixed** on the way: the preset default itself never applied — `theme.mjs` writes every axis as it boots, so
  `_applyDefaultTheme` always found a stored key; it now reads the same `<head>` flags. The /live « Style » keeps
  its presets and « Same as the main client » now follows the per-axis look. New `test-look-defaults-browser.mjs`.
- **Admin: idle logout chosen per device, Sessions paused in a hidden tab, two dead defaults dropped** (`web.165`) —
  the side menu has « Log out when idle »: after 10 min (default), after 1 h or never, remembered on that device
  (`pth_admin_idle`), for a screen left open to watch the server; the logout message names the delay. Live ›
  Sessions no longer polls every 5 s while the browser tab is hidden, and reads at once when it comes back, like
  Health & logs. `proxy.js` no longer accepts `autobtn` and `quickbet` in the first-visit defaults: nothing in the
  admin set them and the client never applied them.
- **Admin: every card opens on a short summary** (`web.164`) — the long explanations fold under a « details » line,
  word for word, in SEO (4), Backup, Blocked addresses, Roll back, LAN directory (pending requests, settings), Discord
  relay, Sessions, Client errors (the colour legend included), music votes, Audit log, Proxy (the always-allowed
  hosts, with a link to the effective allowlist), auto-update, the three login popups, Polls and the LAN / dedicated
  button. Nothing is removed. `test-admin-layout.mjs` now fails when a card summary outside « details » runs past
  45 words (the Statistics explanations, behind their own Explain switch, are left out).
- **Admin: Identity & reach becomes Search engines; world clock set from the Overview; Discord relay in
  Broadcasts** (`web.163`) — the world-clock settings move under the strip they draw: a « Customize the clocks »
  button (master key) opens them on the Overview, read again at each opening, with the long explanation folded
  under « How the dials read ». The Discord chat relay joins Community › Broadcasts (master key only, its field
  not overwritten while edited). What is left of Identity & reach is the SEO card: the page is « Search engines »,
  with tiles for indexing, verification tokens, the last IndexNow submission and AI crawlers. The LAN directory
  settings and the LAN / dedicated button card link to each other (`data-goto`, any section).
- **Admin: Security gathers keys, audit log and blocked addresses; Clear logs moves to the logs** (`web.162`) —
  Security has three pages instead of one: **Keys** (create and list delegate keys; tiles: keys, sections granted,
  newest key, master key), **Audit log** (its own page; tiles: changes in 24 h, refused, last change, by delegates;
  the Overview's « Recent changes » leads there) and **Blocked addresses** (from Operations › Access & backup, with
  its tiles). Operations › Access & backup becomes **Backup**, with tiles (last restore, last change, Discord
  webhook, what a backup keeps apart). **Clear logs** leaves Deployment › Maintenance for the head of Health &
  logs › Recent logs, asks first, and says there that the files on disk are kept (it only empties the in-memory
  ring). The log verbosity stays settable from both Proxy and Health & logs.
- **Admin: unsaved edits shown everywhere, popup state in the title, auto-update notice labelled** (`web.161`) —
  the « Unsaved changes » mark (accent Save + note) now covers every settings card: Save buttons carry
  `data-save`, the card gets `.unsaved` on its first edit and loses it when its write succeeds (20 cards: Proxy,
  SEO, Discord, world clock, the four popups, LAN directory settings, music player, leaderboard reset, MySQL…).
  The welcome, guest, LAN and registered-account popups show On / Off in their title, folded or not, in Broadcasts
  and on Login screen — the saved state, like the tiles. Deployment: the auto-update notice field has its label
  (« Notice before a restart », seconds, saved on change) instead of a bare « 60 », and the state line is coloured
  (red when the install cannot self-update or a check failed, green when up to date).
- **Admin: texts and limits put right** (`web.160`) — one name per mode across the panel, the statistics' own pair
  (long · short): Internet (pokerth.net) · Internet, LAN / dedicated · LAN, Training (bots) · Training — the panel
  used four names for Training and five for LAN; the guest and registered-account popups are titled « (Internet) ».
  Lobby & tables › Create a table takes the limits of the players' own form (blind 5–20000, stack 1000–1000000,
  timer 5–60 s; it allowed 1–1000000, 500–1000000 and 5–120, and a value outside was clipped in the form), with
  « app default » as placeholder since that default depends on the mode; `proxy.js` accepts the same limits. Polls:
  the poll is on by default and opens in a window (the text said opt-in and « lobby card »). Proxy: 7234 and 7236
  are the default ports (it said « 7234 is always allowed »), the ALLOWED_HOSTS variable and the effective
  allowlist are named, and the private-address placeholder is gone. A new welcome, notice or poll starts with
  English as its fallback language (it was French); a welcome already written without a stored fallback keeps
  French, so no player sees a different text (`_welcomeDef`).
- **Admin popups on Login screen too** (`web.159`) — the welcome, guest, LAN and registered-account popups are edited
  from Community › Broadcasts and from Player experience › Login screen. One editor per popup, not two copies: its
  card moves into whichever of the two sections is opened, with its unsaved text, its fold and its handlers
  (`pxNoticesTo`).
- **Admin › Player experience reorganised around the player** (`web.158`) — the two pages *Modes & features* and
  *Defaults* become four, in the order a player meets them. **Login screen**: the entry modes with the mode a first
  visit opens on (saved on change like the modes; a hidden mode cannot be picked, and a default pointing at one is
  flagged), the server identity (from Infrastructure › Identity & reach) and the live figures of the Internet card.
  **Lobby & tables**: one « Create a table » card for the starting values and the per-mode table names (one Save),
  the lobby clock (from Identity & reach) and the Events tab. **First visit**: palette and in-game settings in one
  card (one Save posts `defaultTheme` and `defaults`), and the /live spectator defaults. **Features**: the kill
  switches grouped (At the table · Lobby & community · App & the Ace · Data on the device; an unknown key lands in
  « Other »), each an On / Off switch that applies at once, like the entry modes — the ticked-means-off checkboxes
  and their batch Save are gone; one tile per group. The LAN / dedicated server defaults (Automatic / Forced, host,
  port, TLS, forced proxy URL, hidden field) move to Infrastructure › Game servers as « LAN / dedicated button »,
  next to the Internet button they mirror; `loginDefaults` stays one object on the server, each card sending its
  half over the stored one, so an unsaved edit on the other page is never written. Tiles on every page; long
  explanations folded under « details »; an edited card marks its Save « Unsaved changes » until the write succeeds;
  no player card starts folded. Identity & reach tiles: world clock, Discord relay, search engines, AI crawlers. No
  config key or API changed. `test-admin-players.mjs` rewritten (46 checks).
- **`/privacy` translated on every install, indexing on or off** (`web.157`) — the route no longer drops `?lang=` and
  the catalog loads whatever the SEO toggle, so a self-hosted or test copy serves the same translated policy as the
  live site; only the robots tags follow the toggle (`noindex`, no canonical or hreflang while off, so a copy is never
  indexed as a duplicate). The footer link always opens the web page (the in-app window only offline). `llms.txt`
  now lists `/privacy`, its `?lang=` variants and the pokerth.net account policy. Checked with SEO on: `/privacy?lang=xx`
  returns the full server-rendered text with JSON-LD to Googlebot, GPTBot, ClaudeBot and PerplexityBot alike.
- **Connect footer « Privacy » opens `/privacy?lang=<UI language>`** (`web.156`) — it opened the in-app window. Where the
  server publishes the content pages (the footer carries `#cf-seo`) and the device is online, `openPrivacyPage()` now
  goes to the web page in the current UI language, the same format as `/faq` and `/rules`; the link's `href` follows
  language changes. With indexing off (English-only `/privacy`) or offline, the in-app window opens as before.
- **Privacy: account section aligned with the pokerth.net policy** (`web.155`) — `pvAcct` (every catalogue) and
  `privacy.html` now follow `ucp.php?mode=privacy` (2026-09-23): account data as pokerth.net lists it (password kept
  only as a hash, optional country / gender / avatar, results, ranking), the connection data its game server processes
  for every player, guests included, and webmaster@pokerth.net for account deletion.
- **Privacy: « Your pokerth.net account » section** (`web.154`) — `privacy.html`, the in-app overlay (`pvAcctH`, `pvAcct`,
  in every catalogue) and `/privacy?lang=xx` now say that the account (nickname, e-mail, password, forum profile,
  statistics, ranking) is kept by pokerth.net under its own policy (linked: `ucp.php?mode=privacy`), and that the login
  travels browser → this server → game server over encrypted connections without being kept; « Last updated » moves
  to 2026-10-19 in every language. To keep that promise true even in debug, `proxy.js` no longer hex-dumps the
  client's `Init` / `AuthClientResponse` frames at log level 2. `scripts/test-seo-privacy.mjs` guards both.
- **`/privacy?lang=xx` in all 82 translated languages; in-app privacy text brought level with `privacy.html`** (`web.153`) —
  the in-app privacy overlay (`pv*` keys) had fallen behind the reference page: `pvSrv1` now also covers the live
  per-country connection count, guest / account logins and LAN servers counted by list entry, and the combined totals;
  `pvSrvGuide` the local backup offer; the new `pvSrvLan` item covers server proposals from the login page (admin-only
  fields, contact erased on decision, salted IP hash kept 30 days). Translated into every catalogue. `/privacy?lang=xx`
  is now built from those strings through the `seo-i18n/ssr.js` catalog (English still comes from `privacy.html`),
  with heading and search description in `seo-i18n/privacy.js`; it joins the nav, crawler links, sitemap, hreflang,
  IndexNow and the Admin › SEO coverage check like the other content pages. `scripts/test-seo-privacy.mjs` now also
  checks that every catalogue holds the whole policy and that the English strings match `privacy.html`.
- **`/privacy` in the same page shell as `/faq` and `/rules`** (`web.152`) — the privacy policy was sent as
  `public/privacy.html` with its own header and colours, no site nav, no Open Graph card and no breadcrumbs. It is now
  rendered by `seoContentPage()` like the other content pages: shared nav and styles, canonical, Open Graph /
  Twitter tags, `BreadcrumbList` and a `WebPage` JSON-LD with `dateModified` taken from the « Last updated » line,
  and the « Play » call to action; still `noindex` while indexing is off in Admin. The text itself still lives in
  `public/privacy.html` (only the part between « Last updated » and the back link is lifted), so the in-app overlay,
  the tests and the policy stay edited in one place. `scripts/test-seo-privacy.mjs` guards the extraction.
- **Admin › Visitors: « Where visitors come from » in three views** (`web.148`) — the flat list of sources is now read
  three ways from the same period figures (`ref-stats.js` period(), no proxy change): **Channels** (visits, new, new
  rate; a stacked share bar; sources folded into channels — direct, AI assistants, PokerTH.net, search engines,
  social and chat apps, invite links, ?lang= links, our pages, real campaigns, other sites — each unfolding to its
  sources), **New visitors** (channels ranked by first visits, new against returning, top languages) and
  **Languages** (first visits by source × browser language, five largest languages then the rest, plus up to three
  facts the numbers carry). `utm_source=chatgpt.com` is ChatGPT tagging its own links, so it reads as an AI
  assistant, no longer as a « Campaign ». The chosen view is remembered per browser
  (`scripts/test-admin-sources.mjs`).
- **Admin Overview: daily totals and a reading that works on a phone** (`web.146`) — « Connections, last 14 days »
  writes each day's total on its bar (shortened to 1.6k / 23k on a phone) and drops the bar titles, which a phone
  never showed, for the reading of the Statistics charts (`.chartro`): the day, each entry mode, then the total
  (today marked « so far »), with the guide line. The mouse moves it and takes it away when it leaves; a tap leaves
  it open until a tap outside the chart, and a refresh keeps it open.
- **Admin Statistics: new filters (maquette A); mode colours** (`web.144`) — the filter card became a summary bar:
  the period (a button), Refresh, and **Filters** with a count; the active filters show as pills that remove them
  (entry modes, each narrowing, bots shown), then the dates read. Filters opens one panel — a drawer on the right,
  a sheet from the bottom on a phone: the period as a six-step segmented control and Custom range, the entry modes
  as tiles (All modes across), Hide bots and Explanations as switches, Narrow to as rows with the value on the
  right, Reset, Show results. The controls kept their ids and handlers and still apply at once; the panel is a
  modal dialog (Escape, focus kept inside and given back, page locked behind). Colours (narmod): Internet green,
  Live/spectator tool blue, all modes rose (`--m-all`); Errors keep load failures blue (`--m-live`). New test `test-admin-filters.mjs`.
- **Admin › Packages: one kind filter for tiles, import and library** (`web.142`) — the four tiles at the top
  are buttons that filter the library (the same tile clicked again goes back to All), and the kind picked in
  « Import a package » shows that kind in the library; a kind chosen in the library, by chip or tile, preselects
  it for the import. « All » leaves the import kind as it was. The choice is remembered.
- **Admin › Errors: filter and colour by type** (`web.141`) — each error group is typed from its message:
  script error (red), rejection (amber), load failure (blue), recovered (green), diagnostic (grey; a probe that
  answers 404 or 5xx counts as a load failure). The type shows as a bar on the left of the card, the colour of
  the count badge and a chip in words; a row of chips above the list filters by type, with a count per type that
  follows the text filter and « Hide robot-only errors », and the choice is remembered. Copy prefixes the type.
  The chips of a card with a stack no longer stretch to the height of its buttons.
- **Admin icon** (`web.139`) — the dashboard has an icon of its own, the red and white TH chip: browser tab
  (`admin.ico` 16/32/48, 32 px and 192 px PNG), iOS home screen (180 px on the theme colour) and the installed
  admin app (192/512 px, maskable versions inside the safe zone). Files under `public/admin-icons/`; the player
  client keeps its icon.
- **Admin: world clock on the Overview only; « Live/spectator tool »** (`web.138`) — the clock strip moved from
  under the page header (every section) to the top of the Overview, and waits until it shows to centre on its
  reference. The /live entry mode is named « Live/spectator tool » everywhere in the dashboard (Overview and
  Sessions tiles, entry-mode chips, legends, Where sessions open, the last-48 h chart): plain « Live » read as
  « live, right now », like the Live menu (sessions and errors). Overview and Sessions tiles share their rows, so
  a two-line name keeps the figures level.
- **Admin Security in the new layout — the redesign is complete** (`web.134`) — tiles (delegate keys by name,
  changes of the last 24 hours, refused writes, the last change and who made it), the categories of a new key as a
  grid where a ticked one is marked, one row per key with its categories as chips and the key masked, and the audit
  log as a table: the action in words (the endpoint beside it, the labels shared with Overview through
  `PthAdmin.auditLabel`), the master key or the delegate key by name, the masked address, how long ago (the full
  date beside it), done or refused with its status; a filter and « Refused only », a change count, still ten rows
  then a scroll. Every section of the admin page now follows the same layout. New test `test-admin-security.mjs`.
- **Admin Operations in the new layout** (`web.133`) — Health & logs: tiles (uptime, connections and game
  sessions, the served build and whether it still waits for a restart, open files), a filter and « Problems only »
  over the log lines (errors, warnings, refused or failed connections), with a line count; Copy copies what is shown.
  Deployment: tiles (running build and install, update waiting and whether it needs a restart, auto-update, the
  scheduled restart), the action log's buttons grouped, the separator in the theme colour. Access & backup: tiles
  (your address, failed sign-ins, blocked right now, banned) and a count on each list. New test
  `test-admin-ops.mjs`.
- **Admin Infrastructure in the new layout** (`web.132`) — Game servers: tiles (what the Internet button
  dials and why, source, transport with /live and PROXY protocol, the dial allowlist), the three steps in one framed
  block instead of a card nested in a card, each registered server in its own frame, the allowlist as chips, every
  warning in the theme's warning colour (it was a fixed yellow, hard to read on the light theme). Proxy: tiles
  (connected and the cap, session grace, extra hosts and ports, log level). Identity & reach: tiles (server name,
  lobby clock zone, Discord relay, search engines). The tiles show what the server holds, never an unsaved edit;
  they span both columns of a two-column page. A bare textarea now gets the base field style too. New test
  `test-admin-infra.mjs`.
- **Admin Player experience in the new layout** (`web.131`) — Modes & features: tiles (entry modes offered,
  features switched off by name, live figures and community events on or off with their interval), each entry
  mode with its colour and what it is, the kill switches as a grid where a feature switched off is marked in red
  as soon as it is ticked, and a head note counting them. Defaults: labels and fields aligned, one width per
  field, full width on a phone. Every text or number field without a class of its own now gets the base field
  style (they were bare white boxes in the dark theme), in every section. New test `test-admin-players.mjs`.
- **Built-in packs protected** (`web.130`) — the table styles, card decks and seat packs shipped with the
  repository are built in like the themes: `/admin/pkg-list` marks them, the admin shows no Remove for them (they
  can still be hidden), `/admin/pkg-remove` refuses them, and an uploaded pack whose id clashes is renamed
  (`table-…`, `deck-…`, `seat-…`) instead of replacing the shipped one. One list per kind in `proxy.js`
  (`BUILTIN_TABLES`, `BUILTIN_DECKS`, `BUILTIN_SEATS`), kept equal to the folders git tracks by
  `test-pkg-builtin.mjs`. Needs a proxy restart.
- **Admin Content in the new layout** (`web.129`) — Packages: one tile per kind (table styles, card decks,
  seats, themes: offered out of installed), the import card says what a pack does, the library gets a head note,
  All / kind chips (kept per browser) beside the filter, a count per kind, hidden entries marked in words and rows
  that wrap on a phone. Music: tiles (player on or off, tracks and radios offered out of installed, plays and
  votes), the add form's fields styled like every other input (they were bare browser boxes), a library filter
  (title, artist) that keeps each entry's real position. New test `test-admin-content.mjs`.
- **Admin Community in the new layout** (`web.128`) — each section opens on four tiles. Leaderboard: players,
  leader, best streak, reset period; one table (medals for the top three, net in green or red, games and hands won
  out of played with the share, best streak), a header sorts by its column (the rank stays the board's own; kept
  per browser), board picker and filter side by side. Polls: the list first (live / inactive badge, languages and
  answers as chips, one bar per option, the one ahead marked), the editor below with numbered options; tiles for
  the live poll, the option ahead, the polls and all answers. Broadcasts: tiles (scheduled, next send, sent,
  notices switched on), one card per scheduled message (active / paused, schedule, target, next, last, sent as
  chips). LAN directory: tiles (listed, online, players now, waiting), a filter and All / Online / Offline / Not
  listed chips over the table (kept per browser). Same endpoints. New test `test-admin-community.mjs`.
- **Admin Live: Sessions and Errors in the new layout** (`web.127`) — Sessions: four tiles by entry mode
  (Internet bridged / direct, LAN with its servers, Training, Live), one table for bridges and notice channels
  (mode, who, country with flag, where, device · version · masked IP, since and traffic, state, Disconnect), a
  filter and mode chips (a tile clicked filters too, again lets go; kept per browser); on a phone each row folds
  into a card. Errors: tiles (distinct, occurrences, last 24 h, robots only), one card per group with a count
  badge, the source line, chips (robots, last / first seen, builds, devices, players, modes in words), Stack
  folded, Copy, Dismiss; a filter and « Hide robot-only errors » (kept per browser). Same endpoints, nothing new
  is recorded. New test `test-admin-live.mjs`.
- **Admin Statistics: « Narrow to »** (`web.126`) — a third row in the filter card: Country, Device, App,
  New or known, LAN server, Account, each a chip opening the list of values counted over the period (with their
  counts), kept per browser, Clear lifts them all. While narrowed, the World page reads `/admin/cube`: the map's
  Connections layer and the countries (`by=cc`, entry modes included), the Internet and LAN cards and connections
  per day (`by=mode`, with the period before dashed), the LAN servers (`by=lan`), the logins (`type=l`, `by=acc`);
  account narrows the logins only. Visits and the other pages are not narrowed, and the bar says so, as it says
  when the period starts before counting did. Masked cells (`"<3"`) are drawn as 1 and written « <3 » / « fewer
  than 3 ». `/admin/cube` also returns `prevSeriesBy`.
- **Statistics: cross-tabulated session counts, step 2 — reading** (`web.125`) — `GET /admin/cube` (admin only):
  sessions (`type=c`) or logins (`type=l`) over the same windows as `/admin/visits` (preset, `hours=24`, a custom
  range) and the window before, filtered (`f=mode:lan|pokerthnet,cc:DE`) and broken down by one dimension (`by=`),
  one point a day (an hour over 24 h) with its breakdown, the series of the window before, robots on request, the
  values each dimension takes over the period (for the « Narrow to » lists), the LAN names and the start date.
  Filters keep only dimensions of the type and values a fact can hold (`parseFilters`: nothing is rewritten into
  another value). Small cells: a count of 1 or 2 in a cell defined by two dimensions or more (filters plus the
  breakdown), or a total under two filters or more, is returned as `"<3"`. Fixed on the way: the start dates of the
  LAN-server, login and cube counters (`lanSrvSince`, `loginSince`, `cubeSince`) were saved but not read back, so a
  restart forgot them.
- **Statistics: cross-tabulated session counts, step 1 — recording** (`web.124`) — `server/cube-stats.js`: each
  session start (mode ping) and each login adds 1 to ONE key holding all its dimensions — `c|mode|country|device|app|
  new|lan server` and `l|account|country|device|app|new` — in `fx` of the day bucket and of the hour cell (robots in
  their mirror). Closed value sets only (no free text, no separator can be smuggled in), at most 2,000 keys a bucket,
  overflow under `*`, reported apart. Country from the time zone, device from the User-Agent, new / known from the
  first-seen day the visit counter already keeps — no identifier, address or time zone stored. The client adds
  `pwa` (installed app) to the mode and login pings, and the time zone to the login ping (`window._pthIsApp`).
  Nothing is shown yet: the read route and the « Narrow to » row follow. Design note:
  `claude/CONCEPTION_CUBE_STATS.md` (project docs). `scripts/test-stats-cube.mjs`.
- **Admin Statistics: connections per LAN server, guests and accounts** (`web.123`) — the LAN mode ping now carries
  the server (`srv`, host:port; counted once per server and browser session) and the proxy files it under its LAN
  directory entry, or « other » (local server, typed address, unlisted), never keeping the address (`ls` per day
  and hour cell, at most 200 keys). On a confirmed login on pokerth.net (`onInitAck`) the client sends a login ping
  (`login: guest|auth`, once per kind and session, honours « do not count me », /live left out); the proxy counts
  `lo: { g, a }`, robots apart. `/admin/visits` returns `lanServers` (period, period before, entry names, since) and
  `logins` (period, period before, since), and each series point its `lo`. The World page's LAN card gains a
  Connections column with the change against the period before and a line for unlisted servers; the Internet card
  gives logins with the share of guests and accounts. Privacy page and player changelog updated.
- **Admin Statistics › World: « Live now »** (`web.122`) — a sixth map layer: the connections open at this moment,
  by country, in the entry modes picked in the filter bar, read from `/admin/sessions` every 15 s while on screen
  (country card, list and legend included; a client too old to say counts as Unknown). The web client now adds
  `&tz=` (browser time zone) to the game connection and to the notice channel; the proxy keeps only the country
  (`GEO_STATS.countryOfTz`) on the socket and the session, hands it out as `cc` with each bridge and notice channel,
  and never stores it. The Sessions page names the country of each connection; the Overview shows its flag. The
  privacy page says so.
- **Admin Statistics: a custom date range** (`web.121`) — the period list ends with « Custom range… »: two dates
  (server days, both included) and Apply; remembered per browser, put away by picking a preset. `/admin/visits` and
  `/admin/geo` read `?from=YYYY-MM-DD&to=YYYY-MM-DD` (`visitRange`: dates put in order, the end stopped at today, the
  start at the retention, a year at most, impossible dates refused) as P days ending E days back; every window
  that read « the last P days » takes that offset — series, comparison with the range before, complete-day
  comparison (a past range is complete as it stands), hour profile, cohorts (judged at the range's last day),
  language trend, environment, music, sources, Ace's Help, pokerth.net share, robots taken out, the map. The answer
  carries the range as read (`range`, `periodEnd`) and the zone of the server's days (`tz`), shown under the period.
  The third tile names the range. 24 hours ignores a range.
- **Admin Statistics › World: Internet, LAN and connections per day** (`web.120`) — under the map, an Internet card
  (players online on the server now and on the web client, from the live samples; connections over the period
  against the period before; players online over 48 h, whole server and web client; busiest hour) and a LAN card
  (players online on listed servers, servers up, connections over the period against the period before, the listed
  servers with their state, players now and last check), then « Connections per day, by entry mode »: stacked bars
  for the modes picked in the filter bar, with the same count over the period before as a dashed line, point for
  point. `/admin/visits` now returns `prevM`, the per-mode counts of the window just before (days, or hours over
  24 h; robots included when shown); the stacked chart helper takes `opt.prevBy`. `scripts/test-stats-world.mjs`.
- **Admin Statistics: World first, sections in the menu, one filter bar** (`web.119`) — the Statistics group of the
  side menu lists its pages, World first, then Summary (the former Overview tab), Audience, Activity, Visitors, Music,
  Ace's Help and Data; the tab row inside the panel is gone, and each page has its address (`#traffic/world`…).
  Entering Statistics reads the figures once; moving between its pages reads nothing again. One filter card heads
  every page: entry-mode chips (All, Internet, LAN, Training, Live; one narrows, more add, kept per browser) next to
  the period, robots and explanations. The modes apply to connection counts — the map's Connections layer, the
  countries, the 48 h chart by mode, Where sessions open — and the bar says that a visit is counted before any mode
  is chosen. The map gets five layers (Visits, New devices, Connections, Installed app, Phones) and a band of local
  time along it, placed in the map's projection (every 2 h on the world, every hour on a region, the evening in
  green), redrawn each minute. One set of themed mode colours for the whole admin (`--m-net`, `--m-lan`, `--m-off`,
  `--m-live`).
- **Admin page: an Overview to land on** (`web.118`) — the first page after logging in with the master key. What needs
  attention, most urgent first (client errors seen in the last 24 h — robots aside —, a restart the files are waiting
  for, an update, LAN servers to review, a scheduled restart), each leading to its section; who is connected right
  now by entry mode (Internet through the proxy or direct, with the server-wide figure from `/api/live`; LAN with
  its number of servers; Training; /live spectators); connections per day over 14 days by entry mode; the server
  card; the newest connections and the latest changes from the audit log, in words. Read-only, from the endpoints
  the other sections use; refreshed every 10 s (live parts) and every minute while open and visible. The visit
  series now carries each day's (or hour's) per-mode counts (`m`). `public/modules/admin/overview.mjs`,
  `icons.mjs`, `scripts/test-admin-overview.mjs`.
- **Admin page: a side menu** (`web.117`) — the three families on top and their horizontal section bars give way to a
  side menu grouped by task: Statistics, Live (sessions, errors), Community (leaderboard, polls, broadcasts, LAN
  directory), Content (packages, music), Player experience (modes & features, defaults), Infrastructure (game servers,
  proxy, identity & reach), Operations (health & logs, deployment, access & backup) and Security (keys), with the
  Phosphor icons of the QML client. Full width (up to 1600 px of content), light and dark themes on shared tokens,
  Inter self-hosted. Under 900 px the menu is a drawer behind a menu button, with a sticky page header. Each section
  has its address (`/admin#traffic`, `/admin#keys`…): reload, bookmarks and the back button land on it. The page
  installs as an app of its own (`admin-manifest.json`, scope `/admin`). The section buttons keep their classes, so
  every loader and scope rule is unchanged; `public/modules/admin/shell.mjs` only adds the drawer, the routes, the
  page title and the group badges. The panels are still the former ones; they move to the new layout next.
- **Mini-games without categories** (`web.102`) — the « Just for fun » heading is gone: the page lists the games
  directly, in the registry's order (`SHELVES`, the `shelf` field and `gmShelfPlay` removed, 83 languages).
- **Mini-games instead of Arcade, the lessons removed** (`web.101`) — the page and its title are now « Mini-games »
  (`gmTitle`, 83 languages). The « Learn poker » shelf is gone with its six lessons (`games/preflop*.mjs`,
  `nuts`, `outs`, `potodds`, `equity`), their secret trophies, covers, strings and tests; « Who Wins? » is back
  on the « Just for fun » shelf (future unlock at 21 trophies, Higher or Lower 24, The Ace's Bluff 27). Trophies
  no longer defined are left out of the trophy counts (`achievements/index.mjs`), so a lesson's trophy won
  before stops counting.
- **Search engines and AI assistants get the real picture** — the help and the FAQ no longer say a pokerth.net
  account is required: guest login (Normal games), nickname-only LAN / dedicated servers and offline
  training are spelled out, in the 83 languages. Five new FAQ answers (playing with friends, invitation
  links that seat the invitee automatically, the demo server, the BBC / WeCup / Monthly Cup with links
  to their calendars, results and rankings, project activity) and two corrected ones (account; own
  server, now with « Propose my server »). English home page served with its full SEO title; home JSON-LD typed
  `WebApplication` + `VideoGame` (genre, play modes, 2–10 players, platforms, licence, author, upstream
  repo); `llms.txt` rewritten as quick, factual answers with version and last-update date; content-page
  nav and call to action localized (`seo-i18n/nav.js`); sharper English meta and manifest descriptions (`web.74`). Home JSON-LD: explicit `operatingSystem` list and `publisher` (`web.76`).
- **The client follows PokerTH 2.1.10** — the build ID sent to the server and the
  build-ID fallbacks in `net/messages.mjs` and `proto/index.mjs` move to 2.1.10 (`web.0`).
- **A shorter changelog in « About »** — the « Web client » tab now shows this file, one
  summary per release line, instead of the build-by-build `ChangeLog-web` list (`web.2`).
- **The Ace's first-launch offer no longer comes back forever** — left unanswered, it reappeared
  at every visit and every return to the lobby (4 270 showings for 1 270 answers in six days). It
  is now shown at most 3 times per device (`pth_guide_offer_n`, local, not synced); Ace's Help
  stays one tap away from the login button and Advanced options. The admin card counts the offer
  per device too (`offer.first`), next to the rate among those who answered (`web.6`).
- **The local backup offer is the Ace's** — on a browser whose storage comes up blank, the offer to
  create the backup file or restore it (Create / Restore / Later, with the folder and file path) is
  now said by the Ace in his bubble, tips off included: the one exception to his « silent until
  asked » rule, once per blank storage. `backup-autosave.mjs` hands it over through
  `window._bakOffer` / `pth:bakoffer`; its banner stays as the safety net when the Ace does not
  claim it within 3 s or show it within 30 s, and under automation. The Ace's first-launch offer
  waits for it. New help section `options:backup` in the 83 languages; `test-guide-backup` (`web.20`).
  Answering « Later » (or Escape) now tells where to find it again — Advanced options → Backup &
  reset → Automatic backup, then « Choose folder… », built from the panel's own labels, path and
  button in bold — before he leaves; the banner's Later / ✕ say it in a toast. New key
  `bakLaterHint` in the 83 catalogues (`web.21`). A « Show me » button next to « Got it » opens
  Advanced options on Backup & reset, scrolls to Automatic backup and flashes the « Choose folder… »
  row like an options-search hit (`window._bakOffer.show`, key `bakShowMe` in the 83 guide
  catalogues) (`web.22`). The offer is counted in the Ace's Help statistics (context `backup` of
  `server/guide-stats.js`: shown by the Ace or by the fallback banner, Create / Restore tapped and
  done, « Later », « Show me »), with its own block « Local backup offer » on the admin card; the
  privacy page says so. Needs a proxy restart to be recorded (`web.27`).
- **Firefox: the Ace offers to protect the settings** — Firefox has no folder access, so instead
  of the backup file the Ace offers « Protect my settings »: `navigator.storage.persist()` asked on
  the player's click after an explanation (Firefox shows its own prompt; granted, it never evicts
  the site's data on its own). At most 3 showings per device (`pth_persist_n`), never once granted,
  a refusal is final; a « Protect my settings » row in Advanced options → Backup & reset shows the
  state. The cold request on load in `pokerth.js` is skipped on Firefox (other browsers keep the
  silent one). Counted as `backup.persist_*`; third paragraph in help `options:backup`; 5 new keys
  in the 83 catalogues; `test-backup-persist`, Firefox scenario in `test-guide-backup` (`web.31`).
- **No Assistance at Ranking tables** — the hand-strength banner and its win % are a web extra:
  the QML client shows no such thing (its Chancen tab only lists hand categories). At a Ranking
  table (game type 4, online) the banner is replaced by a short note and nothing is computed, so
  every seat plays with the same information; the player's own setting (`pth_assist`) is left
  untouched and the banner comes back at other tables. The Odds tab (QML parity) stays. Key
  `assistRankingOff` in the 83 catalogues, help « Assistance » updated in the 56 that carry it
  (`web.23`).
- **pokerth.net figures as badges on the « Internet » button** — the counters row under the
  button's subtitle becomes a badge cluster pinned to its top-right corner: players online as the
  main green badge, tables running and players waiting beside it. Games today is dropped from the
  button (still on `/live`, whose layout is untouched — the badge rules are scoped to
  `.login-card`). Each figure's wording moves from `title` to a new `ui/hold-tip.mjs` bubble shown
  on hover and on touch long-press; the click that follows a long-press is swallowed so the
  button does not open (`web.24`). The badges are dropped again in `web.33`: the figures go back
  on the card's own line under the subtitle, players online first in green with its wording,
  tables and waiting players muted (icon + figure); hold-tip and the games-today removal stay.
  In `web.34` the tables and waiting icons take a gold and a red (casino-chip trio with the
  green), figures in the plain text colour; local `--lcs-gold` / `--lcs-red` per theme.
  `web.35`: players online lose their wording on the card too (icon + figure, still green), so
  the line fits on a phone; the wording stays in the tooltip.
- **The Ace on a tap in the game list: « watch it » for running games, no more nagging** — tapping a
  game already being played makes the Ace explain that it can be watched as a spectator (select it,
  then **Spectate**) and offer **Watch**, for everyone, guests included (`lobby-watch`, manual
  context, counted as `lobby-watch.watch`). The guest free-account bubble now only answers taps on
  *open* Ranking / registered-only tables. Both come at most once per table and per session, and
  « Later » silences them for the session — the bubble used to come back at every tap (`web.64`).
  Cup games (BBC, WEC, Monthly Cup…: an invite-only or password table whose name names a cup,
  `guide/cup.mjs`) get their own text: running, the cup admins invite the players but anyone can
  watch; not started, it cannot be joined by a tap and **See the events** opens the Events window
  (`lobby-cup`, counted as `lobby-cup.events`; it replaces the guest bubble on such tables, `web.65`).
- **Country flags explained** — a player's flag is the Country of their pokerth.net account (User
  Control Panel → Profile → Edit profile → Country → Submit, shown from the next login; guests have
  none). Said in the help (pokerth.net → Avatars and flags, all languages), by the Ace in « ? » mode
  on any flag (`hsFlag`), and once in the lobby to an account holder whose own player info came
  back without a country (`lobby-flag`, after the Ranking tips; **Edit my profile** opens that page,
  counted as `lobby-flag.profile`; `S._myInfoLoaded` set by `onPlayerInfoReply`). The guide modules
  added in `web.64`–`web.65` join the service-worker precache list (`web.66`).
- **The Ace on a tap on an open, non-ranked table: « join it »** — a Normal table (or registered-only
  for an account holder) with a free seat and no password, not a cup game: the Ace says it does not
  count for the ranking (guests: a game open to them) and offers **Join**, which joins that table
  (`lobby-open`, counted as `lobby-open.join`; once per table and per session, silent after « Later »,
  `web.67`). An account holder tapping an open Ranking table hears that it counts for the ranking and
  starts by itself once full (**n/max**), with the same **Join** (`c1OpenRanked`; not counted in the
  `lobby-ranking` funnel, `web.68`).

### Added
- **Microsoft Edge in the screen matrix** — `test-screen-matrix` runs the desktop profiles and the resize run in
  the real Edge too (Playwright `msedge` channel, `Desktop Edge` user agent; `PTH_ENGINES=edge`), as a fourth
  `screen-matrix (edge)` job in the Mobile verification workflow. Without Edge installed the engine is skipped
  with a notice, like the others (`scripts/lib/mobile-harness.mjs`).
- **Who's Ahead? — lesson 6** (`web.100`) — `games/equity.mjs`: your two cards against the Ace's, all-in before the
  flop; set your guess on a 0–100 % bar (± 5 %, or tap), the answer is a 4,000-run Monte Carlo (`equity`, a split
  counts half). Matchups drawn evenly from seven classic kinds (`kindOf`: pair v lower pair, race, pair v one
  overcard, pair v undercards, dominated, two overcards, any); 3 / 2 / 1 points within 5 / 10 / 15; secret trophy
  at 24/30; unlocked by Call or Fold?. The « Learn poker » path now has six lessons.
- **Call or Fold? — lesson 5** (`web.99`) — `games/potodds.mjs`: the turn, a pure draw (your cards add nothing to
  the board yet), the Ace bets 1/6 pot … 1.5 pot. Chances = outs / 46, needed = B / (P + 2B); never closer than
  3.5 points, half the spots are calls; the sums are shown after each answer. Secret trophy at 10/12; unlocked by
  Count the Outs.
- **Count the Outs — lesson 4** (`web.98`) — `games/outs.mjs`: your two cards and a flop (60 %) or a turn; an
  out is an unseen card after which you hold a straight or better, of a higher kind than the board with that card
  alone (`outsOf`). Four counts to choose from (the right one and three within ± 4); then the outs, what they make
  (« Flush 9 · Straight 6 ») and the rule of 4 / 2 next to the exact odds (`oddsOf`). Four-out draws are mostly
  passed over so flush draws, open-enders and combo draws come up; secret trophy at 10/12.
- **Find the Nuts — lesson 2** (`web.97`) — `games/nuts.mjs`: a board that says something (three of a suit, a pair,
  three close ranks), four pairs of hole cards that share no card — the nuts, the next two hands down and one
  further down; every pair is then named (with its five cards when two share a kind: « Full · A A A 3 3 »)
  and the nuts' cards lit. Straight / flush / four of a kind / straight
  flush nuts about 37 / 25 / 22 / 15 %; secret trophy at 13/15; « Who Wins? » now follows it in the path.
- **Open or Fold? — lesson 1** (`web.96`) — `games/preflop.mjs` + `games/preflop-chart.mjs` (a prudent full-ring
  first-in chart, UTG 7 % … BTN 35 %, range notation parser, 13 × 13 grid): a 9-seat table with the folded seats
  greyed, Raise or Fold, the chart of the position after each answer, a green / red grid of your hands at the end;
  half of the hands from the edge of the range; secret trophy at 18/20.
- **Two shelves in the arcade** (`web.95`) — `SHELVES` in `games/index.mjs`: « Learn poker » (a numbered path) and
  « Just for fun ». Each game also states how it will unlock in a future « Arcade » login mode (`unlock`:
  from the start, a given trophy — each lesson's opens the next — or a number of trophies; `ARCADE_UNLOCK`
  for the mode itself; `unlocked()`), not active yet: the secret word still opens everything.
- **The Ace's Bluff in the arcade** (`web.94`) — `games/bluff.mjs`: heads-up on the river, the Ace bets his better
  hands and bluffs half of his worse ones; Call or Fold. Every table of 5 hands he gets a tell (sweat,
  stare, sunglasses, fidget, wave, grin) shown on 80 % of his bluffs and 15 % of his value bets, among
  harmless habits; 20 hands from 100 chips; secret trophy « Mind Reader » at 5 bluffs called.
- **Higher or Lower in the arcade** (`web.93`) — `games/hilo.mjs`: one-deck shoe (cards out shown, reshuffled
  under 8), each button shows its chance and the multiplier a right guess pays (fair odds × 0.95, at least
  ×1.05), cash out to bank the pot (from 10), three hearts; secret trophy at 10 right guesses on one pot.
- **Who Wins? in the arcade** (`web.92`) — `games/whowins.mjs`: a Hold'em board and two hands, tap the winner or
  Split before the bar runs out (9 s down to 3.5 s), three hearts; deals get harder (same-kind showdowns,
  split pots from the third level, `makeDeal`), each answer names both hands and lights the winning five;
  secret trophy at 20 right answers.
- **Video Poker in the arcade** (`web.91`) — `games/videopoker.mjs`: Jacks or Better (9/6 paytable, bet 5),
  20 hands from 100 credits, daily challenge (decks seeded by day and hand, `games/deal.mjs`) or free game,
  double or nothing against the Ace (up to 5 times), secret trophy at three doubles in a row. Card games
  share `games/ui.mjs` (felt, canvas buttons, bubble) and a tall stage in portrait (aspect from 0.6).
  `rankHand` / `compareHands` added to `poker-hand.mjs` for the games to come. Arcade intro without a game count.
- **House of Cards: easier to aim, harder to keep up** (`web.90`) — the place of the next card is
  filled and pulsing, with a dotted plumb line to a mark on the rail (theme colours). Harder: rail
  92 px/s +20 per level (max 250), a pendulum pace from level 2 (fastest mid-rail), tolerance 10 / 13 px
  (was 12 / 16), Perfect within 2 px, a miss tilts 0.25 (was 0.16), an off-centre drop up to 0.14.
- **Cover pictures in the arcade** (`web.89`) — each game card shows a small SVG scene of its game
  (`games/art.mjs`, no image file), painted from `ink(light)` and repainted when the theme changes;
  tapping it plays the game.
- **The arcade becomes a page** (`web.88`) — `#s-arcade`, a screen with the header of « Create a table »
  (back arrow, game name, « ? » rules, trophies, accessibility, ⚙ menu) instead of a full-screen overlay.
  Back (arrow, Esc, pad Select, Android Back via `back-guard.mjs`) goes rules sheet → arcade home →
  the screen it was opened from (the login's training form is kept). The home is a page of cards
  (`menu.mjs`: best score, « Play », « Rules »); each game has a rules sheet (`arRules`, `hcRules`,
  `psRules`, 83 languages). The stage is sized from the room left (ResizeObserver, per-game aspect
  range) so portrait ↔ landscape works mid-game, the ▲ ▼ buttons going beside it in landscape. Light
  and dark themes: page from the theme's tokens, worlds painted from `ink(light)` (`common.mjs`).
- **Every trophy won: the Ace gives away the arcade** — Ace's Help gets a tip on the Trophies tab
  (`w-trophies`, window `trophies`): win every trophy in the list and there is a surprise at the end.
  When the last trophy that is not secret falls (the secret ones need the word itself), the Ace comes —
  tips on or off, on the login screen or in the lobby, never at a table nor over the offer or what the
  player asked for — and says the secret word (`gameWordAce`, the player's language), with « Play now »
  opening the arcade directly. Once per device (`pth_arcade_told`); also on the first visit after this
  update for players who already had them all. Texts in the 83 Ace's Help catalogues; stats pairs
  `w-trophies` and `arcade` (revealed / play) in `server/guide-stats.js` and the admin page;
  `test-games-browser` covers the reveal (`web.87`).
- **Poker Solitaire in the arcade** — the third hidden game (`games/solitaire.mjs`, rules in the pure
  `games/solitaire-rules.mjs`): 25 cards, one at a time, each into an empty cell of a 5 × 5 grid for
  good; every row and column is a poker hand, scored on the American scale (royal flush 100 … pair 2).
  « Daily challenge » deals the same 25 cards to every player on a UTC day (seeded from the date, no
  server; the day's best kept on the device) or « Free game ». The Ace calls flush and straight draws
  and cheers the hands; the ten lines are counted one by one at the end, then the score and the best
  line. Arrows / D-pad and Space / A, or a tap on the cell; the ▲ ▼ touch buttons are hidden for it.
  Secret trophy « Poker Solitaire » at 75 points. The shell now tells a game where an action came from
  (key, tap position, pad button) and can hide the touch buttons; the choice tiles move to
  `games/common.mjs`. Strings in the 83 languages, reusing the hands panel's short hand names
  (`web.86`).
- **House of Cards and the arcade menu** — the secret training nickname now opens an arcade menu
  (`games/menu.mjs`: ← → / tap / pad, best score per game, the Ace waving) listing Ace Runner and a
  second game, House of Cards (`games/house.mjs`). A card slides along the dealer's rail, a tap drops it
  on its place; a floor is five cards the real way (two A-frames and a flat card), so every floor is a
  poker hand paid 20 × its multiplier (Joker wild). Off-mark drops lean the house — the « Tilt » gauge —
  and at 100 % it comes down; a Perfect drop steadies it (+5, up to +15 in a row); a straight or a flush
  halves the tilt, a full house or better resets it with the All-In fanfare and a crown for the Ace;
  ↓ burns the hanging card (3 per game, +1 per blind level, 5 max); the next card shows on the shoe;
  Blinds up every 5 floors (faster rail); chips stacked on each winning floor; a showdown of the best
  floor at the end; casino → chandelier → night sky as it grows. The Ace lives in the house (drawn
  between two canvases) and climbs a floor at a time. Secret trophy « House of Cards » at 10 floors.
  Shared pieces move to `games/common.mjs` (the Ace actor, the player's deck, the HUD); the shell
  gains in-place switching (`shell.open`, Esc / Select back to the menu, then out), ←/→ actions and a
  trophy queue (`shell.grant`). Strings in the 83 languages; `test-games-browser` covers the menu and
  the house (`web.85`).
- **Ace Runner, a hidden mini-game** — in training, the nickname « mascot » (or its translation in the
  player's language, key `gameWordAce`; case and accents ignored) opens a runner game instead of a
  table, and the real nickname is put back in the field and in `pth_nick` (the field saves every
  keystroke, so the name held before it was edited is restored). The Ace (the mascot's SVG, via
  `actorKit`) jumps chip stacks and the rolling dealer button, ducks flying cards in the player's card
  back, and picks up face-up cards in the player's deck; the best five-card hand among them (the Joker
  is wild) multiplies the distance. Blinds up every 300 m (faster, blinds sound), an All-In gold chip
  (crown and sceptre, invincible for a few seconds, smashes what it hits, distance ×2), sunglasses on a
  flush or better, a showdown that turns the five cards one by one, best score per device, secret
  trophy « Ace Runner ». Keyboard, touch (tap / swipe down, ▲ ▼ on touch screens) and gamepad. A small
  registry, `modules/games/` (`index.mjs` trigger and registry, `shell.mjs` overlay / loop / input /
  best score, `poker-hand.mjs`, `ace-runner.mjs`), so more games can be added; precached for offline
  use. While a game is open the gamepad navigation (`window._pthPadOwner`) and the mascot
  (`window._pthGameOn`) step aside. Strings in the 83 languages, hand names shared with the hands panel;
  `test-games`, `test-games-browser` (`web.84`).
- **TV remote (Android TV / Google TV)** — `ui/remote.mjs`, a second adapter of the controller core
  `ui/ctl-nav.mjs`: arrows (also DPAD keyCodes 19–22), OK (Enter / DPAD_CENTER 23), Back (Escape,
  GoBack, keyCode 4, and the history step handled by `back-guard.mjs`, which now asks
  `CtlNav.backFallback()` first), Play/Pause = Game ⇄ Navigation, Menu and OK held 600 ms = controller
  menu, colour keys 403–406 = Fold · Check/Call · Bet/Raise · All-In. A remote has no action buttons,
  so in Game mode the core keeps a ring on the action bar (`barDo`: Check/Call first, ←/→ adjust the
  slider and the amount, pre-actions reachable off-turn; a re-rendered bar only shows the ring again,
  and each new turn puts it back on Check/Call). On by itself on a TV (Android TV user agent or
  `any-pointer: none`), option `remote_on`. The controller menu gains a Game / Navigation tile. Help
  section « TV remote » and the option in the 83 languages; `test-remote-browser` (`web.82`).
- **Gamepad, second iteration: modes, menu, keyboard** — the gamepad logic is split into a
  device-agnostic core, `ui/ctl-nav.mjs` (modes, focus ring, zones, table actions, abstract actions
  sent by an adapter), and the gamepad adapter `ui/gamepad.mjs`; a TV-remote adapter can reuse the
  core. **Select** switches Game ⇄ Navigation (badge `#ctl-badge`); the table's side panels (chat,
  history/odds, reactions, music, hands) no longer stop play, only real windows force Navigation;
  my turn switches back to Game automatically. In Navigation, LB/RB cycle *zones* (screen, open
  panels, the Ace's dock, which lives outside the screens and was unreachable), X jumps to the chat,
  Y opens Ace's Help, LT/RT switch tabs. **Start** opens `ui/ctl-menu.mjs`, a tile menu (keynav
  surface). Text fields open `ui/ctl-keyboard.mjs`, an on-screen keyboard (AZERTY / QWERTZ /
  Cyrillic / QWERTY by language, accents and symbols, quick chat phrases; the field is never
  focused, so phones do not pop their own keyboard; option `pad_kb`). A window can take the
  controller's buttons through its `__ctl` hook (the keyboard: ⌫, space, shift, send). New keys and
  a rewritten help section in the 83 languages; `test-gamepad-browser` extended (`web.81`).
- **Gamepad support** — new `ui/gamepad.mjs` (browser Gamepad API, standard mapping; Xbox,
  PlayStation, Switch Pro and most Bluetooth pads; web addition, the QML client has none). Two
  modes switched automatically. *Table* (game screen, nothing open): the action-bar buttons are
  clicked exactly as with the mouse — A Check/Call, X Fold, Y Bet/Raise, Y held 600 ms All-In (or
  Show) with a fill gauge, LT/RT step the slider (accelerating), LB/RB 1/3 · 1/2 · Pot, D-pad ←/→
  playing mode, ↑ browse the table, Start settings, Select chat; a double rumble on my turn.
  *Navigation* (outside the table, or any keynav surface open — table buttons are then dead): the
  D-pad / left stick moves a focus ring chosen by `ui/spatial-nav.mjs` (pure geometry, unit-tested)
  inside the topmost surface (`keynav.topSurfaceEl()`, new), A activates, B = Escape
  (`closeTop`) and never folds, ←/→ change lists, sliders and numbers, LB/RB and LT/RT switch the
  first / second tab list, the right stick scrolls; text fields are only focused on A (no
  on-screen keyboard on the way through). Glyphs of the detected pad (Xbox / PlayStation /
  Nintendo) replace the key badges while the pad is the last input used. Options `pad_on`,
  `pad_rumble`, `pad_nintendo` (A/B swapped) in Advanced options → User interface → Gamepad; new
  help section « Gamepad », both in the 83 languages; `test-spatial-nav`, `test-gamepad-browser`
  (`web.79`).
- **`/competitions` page** — BBC, WeCup and Monthly Cup in the 83 languages (`seo-i18n/competitions.js`):
  what each one is, how to take part, links to calendars, results and rankings, and the coming
  dates read from the community-events relay (plus the WeCup daily game, 22:00 Berlin), never
  waiting more than 1.5 s for it. Structured data: the three competitions as `EventSeries`, each
  coming date as a free online `Event`. Linked from the content-page nav, the crawler block,
  `llms.txt`, the sitemap (daily) and IndexNow; `test-seo-competitions-i18n` (`web.75`).
- **LAN server directory, server side** — players will be able to propose their own PokerTH
  server from the LAN login screen; an admin approves or rejects each request, and approved
  servers are listed for everyone. This first step is the proxy part (new module
  `server/lan-directory.js`): `GET /api/lan-directory`, `POST /api/lan-directory/test` and
  `/propose` for players, `GET`/`POST /admin/lan-directory` for the master key, and a
  `lanDirectory` block in `/app-config`. An approved server joins the dial allowlist and carries
  its own TLS settings (« skip cert check » is pre-set when the submit check found a self-signed
  certificate); « visible » off keeps it dialable but unlisted, and a server offline for more than
  7 days drops off the list on its own. The submit check only reads the server's greeting (no
  login), refuses ports outside the PokerTH ports and hosts resolving to a private address, dials
  the address it checked, and is rate-limited per IP; nothing about the sender is stored and
  there is no follow-up on a request. Approved servers are re-checked every 5 minutes. Setting
  `manualEntry` (on by default, so existing installs keep the free address field) will let
  pokerth.net hide that field. `test-lan-directory` (`web.41`).
  The admin side is the new tab Server › LAN directory: pending requests with the result of the
  submit check (self-signed certificates flagged, plain-language advice when a server did not
  answer), Approve only for a server that answered, Reject, Edit and a full lobby Check; the
  published directory with status, players, last seen, a « Visible » switch, Edit, Check and
  Remove, plus « Add manually »; and the settings (health-check period, auto-hide, per-IP limit,
  offline servers, private addresses, manual address entry). A badge on the tab counts the
  requests waiting. The Game servers allowlist card now lists the approved LAN servers too
  (`web.42`).
  On the player side (`web.43`, new module `ui/lan-directory.mjs`), the LAN login form shows a
  « LAN server » drop-down of the approved servers (online first, with their players; offline ones
  marked), and a status line under it (online, country, language, players, description). Picking a
  server fills the usual address fields, which then hide; « Enter an address… » at the end of the
  list brings them back when the admin allows manual entry. « Propose my server » opens a form
  (name, address, port, TLS, country, language, description): Send stays disabled until the
  connection test passes for the values on screen, the request goes to the admin queue, and
  nothing about it is kept on the device. An instance with no listed server, manual entry on and
  requests closed shows the form exactly as before. Ace's Help: a new tip `login-lan` and four
  « ? » explanations (list, Propose, Test, TLS) plus the form window; a paragraph in the LAN help
  section. 40 UI keys, 6 Ace keys and the help paragraph in the 83 languages (`es-419` derived);
  `test-lan-directory-browser` (real proxy, fake PokerTH server, Chromium).
  « Local server » (`web.44`): a self-hosted install lists its own game server first in the
  drop-down and pre-selects it — the address the LAN form used before the directory (the forced
  address of the default login form, else the page's host on 7234), with a gold dot and its
  address on the status line. New setting `localEntry` (on by default; to turn off on
  pokerth.net) in admin › LAN directory; new key `lanDirLocal` in the 83 languages. Manual address
  entry is now off by default (`manualEntry`), the admin can turn it back on.
  One leaderboard per LAN server (`web.46`, new module `server/lan-boards.js`, file
  `lan-boards.json` next to `stats.json`): each listed server has its own family leaderboard with
  its own reset period (never / daily / weekly / monthly / yearly), chosen in the « Propose my
  server » form (monthly by default) and changeable afterwards by the admin only (LAN directory ›
  Edit; a period change restarts the count without wiping). `/stats?board=<id>` (GET and POST
  `board`), unknown boards refused; removing a server drops its board. The historical board stays
  the board of the local server and of typed addresses (file, MySQL mirror and reset setting
  unchanged). Client: the LAN lifetime store follows the board (`pth_life@<id>`, `pth_life` for
  the main board), the leaderboard names its server and period. Admin › Leaderboard gains a
  board picker (`/admin/lan-boards`, scope leaderboard) for viewing, removing players and
  resetting one board. 7 new keys and a help sentence (famboard) in the 83 languages;
  `test-lan-boards`. The LAN drop-down shows each server's reset period next to its name
  (« · 🏆 Every month », nothing for « Never ») and a pill on the status line; the admin board
  picker no longer overflows on a phone (`web.47`).
  Players per IP on each listed server (`web.48`): how many players may be connected at the same
  time from one IP address to that server through the proxy — 3 by default, 1 to 5 in the
  proposal form, more only by the admin (LAN directory › Edit), never above the proxy-wide
  per-IP cap (`PROXY_MAX_WS_PER_IP`, 20 by default), which the admin settings now state. Grace
  sessions count; a reconnection on the same session does not. Refused connections close with
  4430 (`lan-ip-cap:N`): the client goes back to the login form with a translated message and
  no automatic retry. 3 new keys in the 83 languages.
  The reset period is no longer repeated in the drop-down option labels; the pill under the
  list is the only place it is shown (`web.49`). The options now carry the server name only
  (players and the local address moved to the status line), and the reset period is a plain
  line styled like the status line instead of a pill (`web.50`).
  Broadcasts to one LAN server (`web.51`): besides « LAN (all servers) », both target pickers
  of the Broadcasts tab list each directory server (target `lan:<id>`, resolved to its
  host:port at send time — an edited address is followed, a removed server reaches nobody and
  its scheduled messages say « removed server »). The list comes with `GET /admin/broadcasts`
  (`lanTargets`, names only), so a broadcast-scope token can use it. MySQL mirror:
  `broadcasts.target` widened to VARCHAR(48).
  Admin Leaderboard tab (`web.52`): the board picker and its reset note now sit above the
  reset button, which reads « Reset this board » once LAN boards exist; the confirmation names
  the board and says the other boards are not touched (the reset already only wiped the board
  picked — now tested both ways).
  « Propose my server » dialog (`web.53`): padded by the safe areas, so in the installed iOS
  app its title no longer sits under the status bar and the Send button clears the home bar.
  Core allowlist (`web.54`): `pokerth.ddns.net` (former demo server, used as the default LAN
  server) is no longer always allowed — LAN servers now come from the directory. Installs that
  still dial it add it under Proxy › Extra allowed hosts (or `ALLOWED_HOSTS`). The admin Proxy
  text, README and `.env.example` now list the real core hosts (incl. `pthsrv.pokerth.net`).
  Richer proposals (`web.55`). Form: community link (public, http/https only), kind of server
  (permanent / event with a last day — after it the server leaves the list, still dialable and
  still listed for the admin), and a « For the admins only » block: nickname (pre-filled from
  the login), note (500 chars, line breaks kept), optional contact, and a required « I run this
  server or its owner agrees » box (`owner`; Send stays disabled until it is ticked). New error
  codes `owner`, `link`, `until`. Admin: each request shows that block plus the interface
  language and how many requests came from the same address over 30 days (salted SHA-256 of
  the IP, per-install salt; only the count leaves the server); approving turns « From nick:
  note » into the entry's internal note (editable, never public) and drops the contact;
  rejecting asks for a reason kept in a « Refused requests » list (180 days, 50 max, no
  contact/note). Editor: link, event end, internal note. Privacy page updated. 18 UI keys and
  2 new Ace's Help hotspots (+ the dialog text) in the 83 languages, help paragraph updated.
  Invite links and the LAN list (`web.56`): an invite to a server missing from the list as
  shown (unlisted, auto-hidden, event ended, or allowlisted outside the directory) was replaced
  by the first listed server when manual entry is off — the invitee landed on the wrong server.
  `withInvite()` now gives the link target its own « ✉ host:port » entry, first and selected
  (released when the player picks another server). A selected entry also sets the TLS box
  (hidden while locked) instead of keeping this device's last state. Browser tests land on
  listed / unlisted / local targets with a stale saved server.
  Leaderboard of an unlisted server (`web.57`): the client only knew the board ids of the
  servers in the public list, so a game on an unlisted / auto-hidden / ended-event server fed
  the historical board. `GET /api/lan-directory/board?host=&port=` (→ `{ board, name,
  resetPeriod }`, `board: ''` outside the directory) resolves it by address at connect;
  `_lifeSeedFromServer` waits for that answer. Nothing new is listed publicly: the answer only
  goes to whoever already has the address.
  The LAN drop-down label reads « Choose a server » instead of « LAN server », which repeated
  the screen title (`web.58`); Ace's Help (`c3LanDir`) and the help paragraph that cite it
  follow, in the 83 languages.
  Login modes leak nothing but the nickname (`web.59`). Training: the early return in
  `onServerOrGuestChange()` skipped the LAN list re-derive, so the list (and its lock on the
  address fields) stayed after LAN → training; it now calls `LanDirUI.sync()` and hides it.
  Internet: the TLS row read the gear state before the gear was closed for that mode, so it
  showed after LAN with the gear open. Guest tick: the first visit of a mode inherited the tick
  of the mode left; it now starts unticked (each mode then keeps its own). New
  `scripts/test-login-modes-browser.mjs` walks the 30 two- and three-step paths and compares
  each final screen with a fresh visit (10 of them failed before).
  LAN list as a custom drop-down (`web.60`): same family as « Game type » (`.gt-dd`): the
  native `#lan-dir-sel` stays the source of truth (hidden), a button + `role=listbox` list
  opens right under the field instead of the system picker (iOS wheel / popover), with real
  status dots; keyboard (↑ ↓ Home End Enter Space Esc Tab), outside click, and a keynav
  surface so Escape closes the list without leaving the LAN form. « Propose my server » is the
  list's last line (`__propose__`: opens the dialog, the selection stays); the button remains
  only when there is no list. Label « Server » (was « Choose a server »); Ace's Help, help
  paragraph and hotspots follow, 83 languages.
  The selected server's details (status, board reset, event end, description, link) are centred
  like the `.status` sentence under « Connect » (`web.61`).
  Login header fold (`web.62`, variant « C » of the mock-up): in a mode (step 2) the
  `.card-logo` block folds (max-height / opacity, 0.38 s, none with reduced motion) and gets
  `aria-hidden`; a 28 px chip (`.lb-chip`) fades in at the end of the « ‹ mode » bar; back on
  step 1 the logo returns. Driven by `loginHeaderFold()` from `loginPickMode` /
  `loginBackToStep1`. About 175 px freed on a phone.
  Shared motion (`web.63`): `pthMotion` (inline in the client head) — `slide(el, show,
  guard)` for in-flow blocks (height + opacity, the parent's flex gap absorbed by a negative
  margin) and `pop(el, show, parts, done)` for overlays (veil fade, card rise); both skip to the
  end state with reduced motion (system or `html.reduce-fx`) or without `element.animate`. Used
  by the gear (`#conn-advanced` and the rows it drives, with a guard so a quick reopen wins), the
  avatar window (fade-out before the usual close; a fading window counts as closed for its toggle
  and for Escape/keynav) and the LAN server list (CSS entry animation). Motion checks added to
  `test-login-modes-browser`.
- **Day and night on the admin world map** — a « Day / night » button on Traffic › World (on by
  default, remembered per browser) shades where it is night right now, in four steps: below the
  horizon, then the end of the civil, nautical and astronomical twilights, with the point where the
  sun stands overhead. The sun is placed with the NOAA formulas (declination and equation of
  time), so the night leans with the season and the hemisphere (midnight sun, polar night). The
  country card adds the local time (legal time through `Intl`, summer time included; the main zone
  for a country on several) and the sunset at the centre of the country. Everything is computed in
  the admin page and redrawn every minute while the map is on screen; the map asset gains the
  projection parameters, a centroid and a main zone per country (`public/vendor/world-110m.json`).
  No proxy change (`web.39`). The button is an On / Off switch that shows its state (`web.40`).
  The map is fetched by revision (`world-110m.json?rev=2`, `GEO_MAP_REV`): an installed app or a
  browser could keep the previous file for a day (HTTP cache, service worker), with no projection
  or zones, and showed the switch On with no night drawn (`web.45`).
- **Save, share or copy a studio portrait** — a ⋯ button on the « Create » preview (also a long
  press or right click on it) opens a small menu: save as `pokerth-avatar.png`, share (Web Share,
  when the browser can share files) or copy to the clipboard. The portrait is re-rendered from its
  recipe as a 512 px PNG, prepared when the menu opens so Share / Copy keep the tap's user
  activation (`ui/avatar-studio.mjs`, 6 new keys in every language, `web.38`).
- **« Hide bots » in the admin traffic stats** — visits from detected automation are counted
  apart and left out of every Traffic view by default (toggle in the Traffic header, remembered
  per browser; off = everything, `?bots=1`). A ping is automated when its User-Agent is a robot's
  (the existing `UA_BOT` list: Googlebot, HeadlessChrome, curl…) or when the browser says it is
  driven by a program: the client now sends `navigator.webdriver` as `wd` with the visit, mode,
  Ace's Help and music pings. Such pings go to `bt` — in the day bucket, the hourly cell and the
  all-time store (`visitsStore.bt`: own device sets, so cohorts never see a bot) — and are never
  deleted; the header and « Who visits » say how many were hidden. The World country card adds
  sessions per 100 visits, the bot visits hidden for that country, and flags a country that still
  looks automated (5+ visits, all new devices, no game opened) with a « bot? » tag: a well
  disguised robot passes the filter, it is shown, not removed. Applies to pings counted from this
  version on (`web.36`).
- **« Last 24 hours » in the admin traffic period selector** — true sliding 24 hours on every
  view of the Traffic tab, not the calendar day: the proxy now also keeps an hourly cell per hour
  in the day bucket (`hc[h]`, same fields as the day: visits, hashed ids, new / returning,
  sessions per mode, /live, systems, browsers, languages, sources, music plays, Ace's Help, world
  map), kept three days (the previous 24 hours are the comparison) then pruned. `/admin/visits
  ?hours=24` builds the usual summary from those cells: 24 hourly points, the tile against the
  previous 24 hours, « Who visits », sources, music, Ace's Help, language trend (last 24 h vs the
  24 before), time of day and the pokerth.net share by hour. Cohorts, measured in whole days, are
  not shown at 24 hours; no view falls back to all-time totals there. Hour-by-hour figures are
  complete one day after the proxy restarts (`web.29`).
- **A world map in the admin traffic stats (Traffic › World)** — visits and sessions by country,
  as a choropleth (log scale) with a filter by entry mode (all visits, Internet, Training, LAN,
  /live), region views (World, Europe, Americas, Asia, Africa), a country card (sessions per mode,
  new devices, installed app, phone or tablet) and the ranked list of countries, all following the
  common period selector. The country comes from the browser time zone sent with the anonymous
  `/__visit` ping (`tz`), mapped by a closed table (`server/geo-stats.js`; unknown zones → `ZZ`):
  no IP address is read and no GeoIP database is shipped. Only per-country totals are kept — per
  day in the visit bucket (`geo`), and per hour for a sliding 24 h view (`/admin/geo?hours=24`;
  in the hourly cells `hc[h].geo` since `web.29`). Pings without `tz` (older clients) are left out of the map.
  The map is a pre-projected SVG path set (`public/vendor/world-110m.json`, Natural Earth 1:110m
  via world-atlas, ISC), not precached: admin only. The privacy notice says it, in every language
  (`pvSrv1`, `privacy.html`) (`web.28`).
- **pokerth.net vs web client, in the admin traffic stats** — every 5 minutes the proxy records the
  official live counters (online, tables, waiting, today; same cached read as the login card) and
  the web client players signed in to pokerth.net at that instant (proxy bridges + direct players'
  notify channels; /live apart), folded hourly into the daily bucket (`ps`, `pthSince`). The
  « Connections » card charts players online vs web client over 48 h, the web client share per
  hour, and the daily share (mean, at peak, /live) over the selected period (`web.9`).
- **Sessions per hour by entry mode, in the admin traffic stats** — a stacked 48-hour bar chart at
  the top of the « Connections » card (Activity tab): Internet (pokerth.net), Training (bots), LAN /
  dedicated and /live, hour by hour, with a toggleable legend and a tap/hover readout. The proxy now
  keeps an hourly bucket per mode next to the daily one (`hm`, `modeHourSince`); hours before the
  restart are empty, not quiet (`web.7`). Every other bar chart of the traffic tabs (last 48 h
  visits, time of day, active days, new devices per day) now answers a tap on mobile too, with the
  same readout as the line and stacked charts, instead of a mouse-only tooltip (`web.8`).
- **Page lifecycle and disconnect reasons in the debug log** — each page start now records how it
  was opened (`navigate` / `reload` / `back_forward`), whether the browser had discarded the tab,
  and how the previous page ended (normal unload, killed in the background, or died in the
  foreground), from a lifecycle marker kept in `localStorage` (`pth_dbg_life`). Background /
  foreground switches, browser freeze, offline / online, the WebSocket close code and every
  automatic reconnect with its trigger are logged too, flushed to disk immediately — so a player
  dropped from a game can hand over the cause, which the server only sees as a TCP close (`web.4`).
- **Where visitors come from, in the admin traffic stats** — the visit ping now carries the
  landing source, read in the page head before share and invite links are cleaned from the
  address bar: the `utm_source` tag, else the referring site's host name (never its path or
  query), else a table invite link, else one of the site's own pages, else a `?lang=` link, else
  direct. One key per visit, counted per day for all visits, for new visitors, and for new
  visitors by language (`server/ref-stats.js`, capped per day); shown in « Who visits » for the
  selected period and included in the JSON export. The privacy page says so (`web.5`).
- **Type anywhere in the lobby to chat** — a printable key pressed while no text field has the
  focus goes into the lobby chat input (forum request). Lobby only: at the table single keys are
  actions (Fold/Call/Raise/All-In letters, Space, 1/2/3). Modifier shortcuts, IME composition,
  open windows and Space on a focused control are left alone; AltGr characters and dead keys
  work. New module `ui/lobby-typechat.mjs`, option `lobby_type_chat` (Chat, on by default, admin
  kill switch), key `advLobbyTypeChat` and a help row in the 83 languages,
  `test-lobby-typechat` (`web.32`).

### Fixed
- **Delegate keys and scheduled messages** (`web.173`, audit of 2026-10-19, lot 3) — the sidebar showed « scoped
  key » for every delegate key: `whoami` now gives its name (`label`). « Send now » counted toward « max runs » but
  the timer already armed sent one more: the job is re-armed from the new count, and a timer firing past the
  maximum stands down. `pokerth-web token add` did not know the `polls` scope (now the same list as
  `ADMIN_SCOPES`). `scripts/test-admin-scopes.mjs`.
- **Deployment reliability** (`web.172`, audit of 2026-10-19, lot 2) —
  - With « Update automatically » on, a rollback was undone about a minute later. The version rolled back from
    (and the upstream one known then) is now set aside: the automatic updates leave it alone until a newer one is
    published; an update made by hand goes forward and clears it (`_autoSkip`, kept in `autoUpdate.skip`).
    Cancelling an automatic restart sets its version aside the same way instead of being re-armed within a minute.
  - The « set by the automatic updates » flag outlived its action: a restart planned by hand afterwards showed as
    automatic, and unticking the option cancelled it. It now goes with the planned action.
  - Every release changes `package.json` (the version), so every release « needed a restart » and the no-restart
    path of the automatic updates never fired. Its diff needs a restart only when something other than the
    version or a `node scripts/…` entry changed; `scripts/` and `install.sh` no longer count. « Restart needed »
    compares the proxy's own code (proxy.js, server/, lock file, dependencies — `codeStale`), not the version
    string.
  - One deploy action at a time: update, static update, rollback and restart are refused (409) while another runs,
    a scheduled action waits for it; the panel locks during a rollback, which now reports its outcome like the
    static update; « Check now » no longer unlocks what a running action locked.
  - Stats, polls, visits and the audit log are flushed on SIGTERM: the audit entry of the restart click itself
    was lost.
  - Installs updating through `UPDATE_CMD` keep « Update & restart » and the scheduled update.
  - An automatic restart sends the usual notice to players connected outside a game.
  - Started by hand (no PM2, Docker or systemd), a restart stops the server for good: the confirmation says so.
  `scripts/test-admin-deploy.mjs` (a throw-away clone with a real origin: rollback, check, update, restart).
- **Admin data safety** (`web.171`, audit of 2026-10-19, lot 1) —
  - A restore that changed the leaderboard reset period left the period marker on the old one: the hourly
    rotation then wiped the leaderboard. The restore now moves it, as the Statistics setting does.
  - A restore kept the game servers, the proxy allowlist and the ban list as the file had them: they now go
    through the same checks as their Save buttons (`_cleanServers`, `_cleanProxyCfg`, `_cleanBanned` — never the
    loopback or the requester), and connections already open from newly banned addresses are dropped.
  - The audit hook depended on the brute-force limiter: with `RATE_LIMIT_DISABLED=1` or without
    `rate-limiter-flexible`, nothing was logged. The leaderboard wipe and player removal (through `/stats`, outside
    `/admin`) were neither audited nor guarded: they now are (« Leaderboard reset », « Player removed from the
    leaderboard »; a wrong token counts toward the block).
  - `POST /admin/config` applied its blocks one after the other: a later refusal (an SEO token, a time zone…) left
    the earlier ones live — robots.txt switched while the page said « Failed » — until the next restart. A refused
    request now changes nothing.
  - Values out of range (proxy grace / gap / max clients / hosts / ports, table defaults, the login proxy URL and
    LAN port) were dropped in silence under « Saved. »: they are refused with the reason.
  - Radio playlists over ~15 KB and polls in many languages died as « Network error » (16 KB body cap): the
    routes now take 1 MB. Poll actions (activate, reset, delete) say when they fail. A scheduled message whose end
    date has passed is refused instead of repeating forever.
  `scripts/test-admin-safety.mjs`.
- **« Check now » of the automatic updates** (`web.170`) — Operations › Deploy: after every check the message
  turned red with « this install cannot self-update », even on a git install that was up to date —
  `/admin/update-check` answered without `gitUpdatable` / `installKind`, which the shared painter reads. Both
  routes now answer the same view (`_autoUpdView`). A second click during a check got the previous reading at
  once: a running check is now joined (`_updWaiters`), so every caller, the 15-minute poll included, gets the
  fresh result. The button is busy while it checks, the Deploy status tile is refreshed with it, and with
  automatic updates off an available update names the button that applies it instead of « applied without
  restart ». `scripts/test-admin-update-check.mjs`.
- **Edge on Android and iPhone counted as Edge** (`web.151`) — Admin › Visitors (`UA_BROWSER` in `proxy.js`) and
  the device label of Admin › Errors / sessions (`_seDev`, `admin.html`) only knew desktop Edge's `Edg/`: Edge on
  Android (`EdgA/`) was counted as Chrome, on iPhone / iPad (`EdgiOS/`) as Safari, legacy Edge (`Edge/`) as Chrome.
  Totals already recorded keep their old label. `scripts/test-ua-browser.mjs` (`npm run test:ua-browser`).
- **Avatar « Save image » no longer relaunches the iOS app** (`web.149`, `150`) — in a home-screen app on
  iPhone / iPad, the `<a download>` of the blob navigated the app's single web view to the file preview, and
  closing it relaunched the app. There the menu now hides Save and keeps Share (`navigator.share`; the sheet's
  « Save Image » writes to Photos); `web.149` routed Save to the same sheet, a duplicate. Safari tabs and other
  platforms keep both entries (`ui/avatar-studio.mjs`).
- **Code file answered with a 5xx no longer breaks the page** (`web.147`) — the service worker's network-first
  handler for JS/MJS/CSS passed any non-200 straight to the page, so a Cloudflare 52x burst between the edge
  and the origin failed the `<script type=module>` even though the same build's copy sat in the precache. A
  5xx now falls back to that cached copy (same `CACHE_VERSION`, no version skew); a 404 still passes through.
- **Load-failure outcomes reach Admin › Errors** (`web.147`) — `errreport.mjs` caps a session at 5 distinct
  signatures; three failed module tags filled them with « Failed to load » + two probes, so the third probe and
  the « retry recovered / giving up » line that says how it ended were dropped. Probes and retry outcomes
  (scripts and language files) now have their own budget of 8 (`scripts/test-errreport.mjs`).
- **Training → LAN / Internet without a reload** (`web.145`) — the training fake server answered Init with a
  4-byte session GUID, which the client kept and replayed as `InitMessage.myLastSessionId` on the next network
  login. The server's `NetPacketValidator::ValidateInitMessage` only accepts 16 bytes and closes the session
  otherwise, so every attempt (and every automatic retry) dropped at once until a page reload. `onInitAck` no
  longer keeps a training GUID, `buildInit` sends the field only when it is exactly 16 bytes, and the fake
  server now issues 16 bytes. `scripts/test-offline-to-network-browser.mjs` covers it through `proxy.js`.
- **Training → LAN / Internet without a reload** (`web.145`) — the training fake server answered Init with a
  4-byte session GUID, which the client kept and replayed as `InitMessage.myLastSessionId` on the next network
  login. The server's `NetPacketValidator::ValidateInitMessage` only accepts 16 bytes and closes the session
  otherwise, so every attempt (and every automatic retry) dropped at once until a page reload. `onInitAck` no
  longer keeps a training GUID, `buildInit` sends the field only when it is exactly 16 bytes, and the fake
  server now issues 16 bytes. `scripts/test-offline-to-network-browser.mjs` covers it through `proxy.js`.
- **sql.js load no longer hangs; less injected-script noise** (`web.140`) — sql.js fetches its `.wasm` with
  `fetch().then()` and no rejection handler: one failed fetch raised « Unhandled rejection: Failed to fetch » and
  left `initSqlJs()` pending forever, so .pdb export, import and autosave waited on it for the whole session.
  `handlog.mjs` now fetches the binary itself (3 attempts, cache-busted), passes it as `wasmBinary`, rejects on
  final failure and starts over on the next call (`scripts/test-sqljs-load.mjs`). The error collector also drops
  two kinds of browser-injected noise: inline scripts of iOS wallet browsers touching `window.ethereum`, and the
  `/via_inject_blocker.css` stylesheet Via Browser (Android) adds under a fake same-origin path.
- **Admin audit of 2026-10-18** (`web.137`) — on a phone the game-server strip of the header covered the page
  title and pushed the whole page 8 px past the right edge (it is painted with an inline display, so the rule
  meant to hide it never applied): the header now wraps, the title keeps its room and the strip takes a second
  row. « Update available <sha> » kept naming the commit of the first check: after « Update (no restart) », a
  static roll-back or an automatic static deploy the reading is dropped and the upstream read again (20 s and
  90 s later); auto-update re-reads the upstream every 15 minutes even while an update waits for an empty
  server; an open dashboard keeps an existing reading fresh; the announcement says how old it is. Statistics ›
  /live spectator view lists the chosen period in order (14 days came after 30). On a phone a source name kept
  only « Campaign · ... »: bar rows give the name 11em before the counts wrap. A folded card's fields were still
  reachable with Tab (now hidden once folded, aria-expanded on the title). Internet tile: a figure no longer
  splits from its words. New test `test-admin-audit-fixes.mjs`.
- **Extra large on a phone: community cards over the side seats** (`web.136`) — in portrait the seat layout
  now receives the Interface size too, and above standard size the side columns hug the 4 px wall instead of
  stopping at the QML 15 %/85 % minimum (both the touch rows and the fixed fractions), so the doubled cards keep
  the width between them (10 seats at 390×844). Last failure of `test-accessibility-browser` (41/41);
  `docs/screenshots/25` regenerated.
- **Failing browser tests: three player bugs behind them** (`web.135`) — the desktop action bar
  (`data-abar-desk`, `#s-game#s-game` rules) fixed Fold / Call / Raise at 15 px and beat the low-vision scaling:
  its row, buttons and labels now follow `--active-play-scale`, and changing the Interface size re-measures the room
  kept under the table (`updateBottomLayout`) before the seats are placed again. The table's connection pill
  (`#g-conn-pill`) ran off a phone screen with a long message: `_fitConnPill()` caps it at the widest the screen
  allows (in the table's own scale) and wraps its lines, on resize too. `keynav.mjs` let Escape go back to the mode choice while the LAN
  server list was open: an open drop-down (`[aria-haspopup][aria-expanded=true]`, a visible listbox) now handles its
  own Escape. Tests: the guide tests count six header menus (the arcade page) and switch off the local backup
  offer of a fresh browser, which comes first (`test-guide-lang-first` now checks that offer in French too); the
  accessibility screenshots hide the build number and accept a sub-pixel layout difference (2 % of pixels at most),
  text fit is measured with the login suits at rest, and an Interface size is applied before anything is measured.
  `test-screen-matrix` and `test-table-sweep` pass; they need about 14 and 6 minutes. Still failing:
  `test-accessibility-browser`, Extra large on a phone with ten seats (a community card overlaps a side seat).
- **Table and deck names with an « & »** (`web.129`) — the name read from a pack's XML kept its entity
  (`Ivoire &amp; Chene` in the admin list): `tables-manifest.mjs` and `decks-manifest.mjs` now decode it.
- **What the proxy stores for Traffic and Errors** (`web.116`) — one robot rule, `server/ua-bot.js`, for the visit
  counts, the language diagnostics and the Errors list: the old `/bot/` caught CUBOT phones (real players) while the
  Errors tab used a narrower regex of its own; the proxy now sends the classification with each error group. A
  robot's system, browser and language go to `bt.env` instead of the people's running totals (merged back when bots
  are shown). *All time* devices come from `totalU` / `totalLU`, counters that only grow — `allU` is pruned with the
  day buckets, so its size was not "all time" after 400 days; the buckets now go by date, not by count, so gaps no
  longer keep year-old days. MySQL mirror: the first flush after midnight writes yesterday's row once more (its last
  seconds were lost) and connecting writes every day still held. Errors: the group signature drops line, column and
  `?v=`, so a bug stays one group across deployments; IPs are counted up to 500 (`500+` said) instead of stopping
  at 12, user agents up to 40; the list says it counts since the proxy started. `scripts/test-stats-store.mjs`.
- **Traffic figures compare like with like** (`web.115`) — *Last 7 days* and the period tile set today so far plus the
  days before against as many complete days, and the mean, slope, halves and trend line read a series ending with
  today so far: a drop every morning. The arrows now compare complete days (complete hours for 24 h, new `full`
  windows in `/admin/visits`) and say so; the readings leave the day in progress out, the charts still draw it.
  On the night clocks go back, hour 02 was read twice in every 24 h / 48 h view: the hours are walked through
  `_hourInstants`, one per local cell. The music trend took "today" and its start day from the browser's zone; it
  uses the server's day keys (`todayKey`, `musicSinceKey`). A slow Traffic answer can no longer paint over a newer
  one. Cohorts say they count people only when bots are shown. `test-music-stats` follows the web.114 wording
  (it still looked for the removed `pm2` advice). `scripts/test-stats-fair.mjs`.
- **Admin leftovers** (`web.114`) — the panel no longer advises `pm2 restart pokerth-web` (the *Restart* button now works
  on every install) and the login screen says the token is `STATS_ADMIN_TOKEN` in `.env` on Docker. The last entry
  mode on cannot be switched off (refused by `/admin/config` before anything changes, and by the panel), and a
  refused or failed toggle goes back to the stored state. A new delegate key is copied through `copyText` (works on
  an http LAN panel), leaves the screen after two minutes or when the Keys tab is left, and revocation errors are
  shown inline instead of `alert()`. *Effective target* mirrors the client's rule: Direct only applies to a
  pokerth.net host, which the browser reaches at `wss://www.pokerth.net/pthlive`; any other host goes through the
  proxy. `scripts/test-admin-guards.mjs`.
- **Admin tabs show what the server holds** (`web.113`) — Deployment, Access, Identity, Proxy and Defaults loaded once at
  login and then went stale; each now reloads on opening. After every successful save the settings are re-read, so a
  field shows what was really stored (the proxy trims, clamps and drops invalid values; before, *Saved.* sat next to a
  value that had been refused). A card holds its unsaved edit until a save made from it succeeds, and no re-read runs
  over it — including the one *Health & logs* used to trigger, and the kill-switch save that reset the live-figures
  and community-events cards, and the Traffic refresh that reset the database form. A failed request no longer leaves
  *Loading…* on screen (Game servers, LAN directory, Traffic, Sessions). The two session-expiry messages are in
  English like the rest of the panel. `scripts/test-admin-reload.mjs`.
- **Scheduled messages fire at the time typed; edited notices keep their languages** (`web.112`) — the proxy computes
  *Daily / Weekly / Monthly at HH:MM* in its own zone, while the Broadcasts tab read the date fields (once, start,
  end, countdown) and showed every time in the browser's zone, labelled with the server's: from a browser in another
  zone a message went out hours off. The whole tab now reads and shows server time (`bcWall` / `bcFmt`, DST-safe),
  and says how far the browser is from it. `_parseHM` refuses minute 60; *Enable / Send now / Delete* report a
  refusal. Guest / account / LAN notices: the editor shows every built-in language pre-filled and an unchanged one
  is not stored, so as soon as one language was edited the other 82 were no longer served (machine translation
  instead); `_noticeWithDefaults` now lays the authored languages over the built-in ones, and `es-419` reads the
  Spanish text. `scripts/test-broadcast-tz.mjs`.
- **Admin settings backup: nothing lost, nothing secret leaked** (`web.111`) — `musicVotesPublic` was missing from the
  import allow-list and a backup → restore wiped it; the list is now `ADMIN_CONFIG_KEYS`, and
  `scripts/test-admin-config-io.mjs` fails when code writes a key it does not hold. The file leaves out the Discord
  webhook and the contact of pending LAN requests unless *Include…* is ticked (`?secrets=1`), says so in a
  `redacted` list, and restoring it keeps the current values instead of erasing them. The download goes through the
  `Authorization` header (it put the token in the URL); a restore rebuilds the SEO and serverlist caches and reloads
  the panel. *Game servers*: the rows keep their TLS pins (*Save all* used to erase them) and gain a *Key pins* field;
  *Remove* asks first and no longer shifts the unsaved markers onto the wrong rows; the host placeholder no longer
  shows a private address.
- **Admin kill switches switch features off** (`web.110`) — 9 of the 21 switches only greyed out the checkbox: the
  module behind them read `localStorage` directly and kept running (`err_report`, `polls`, `hud_on`,
  `stats_track`, `chat_abbrev`, `keynav`, `back_guard`, `pdb_auto`, `splash`; `table_zoom` in part). New
  `modules/feature-off.mjs` (`featureOff(key)`), asked by every direct reader; the last list is kept in
  `pth_feature_off` and restored by `pokerth-client.html` before the modules load, so what runs only at startup
  (splash, back guard) follows from the next visit, and the back guard and the loupe re-read their switch when
  `/app-config` lands. `ace_scenes` and `ace_dance`, already checked by the mascot, join `FEATURE_SWITCHES` (the
  server dropped them). Account sync now writes the player's own choice, not the admin override, and the list is
  left out of the player backup. `scripts/test-feature-off.mjs` fails on any reader that skips the check.
- **First-visit defaults apply on the first visit** (`web.110`) — vibration, voice, assistance and BB display are
  read into `PthState` when the modules load, before `/app-config`; the default written then is now pushed into the
  live state as well, so it no longer waits for the second visit.
- **Admin › Deployment tells the truth** (`web.109`) — *Restart* used `pm2 restart` unconditionally, so it did
  nothing on a Docker install; it now takes the same path as a scheduled *Restart only* (`restartOnlyCmd()`).
  *Back online* waited for any answer and so reported the old process, still serving while git and npm ran: it now
  waits for a process whose uptime is shorter than the time since the click (3 min ceiling). *Update (no restart)*
  reported success after a fixed 2.5 s whatever git returned: the pull now ends with an `[update-nr] ok|failed`
  line that the panel reads. An install without a git checkout gets its update buttons disabled with the reason,
  scheduling falls back to *Restart only*, and `/admin/schedule-restart` refuses an update it could not perform
  (409). Every maintenance button, rollback and schedule button is locked while an action runs; a refused
  *Update automatically* save puts the controls back to what is stored.
- **es-419 derivation test green again** (`web.108`) — the mini-game strings (`web.84`–`102`) and two login help fields
  were written by hand in Latin-American Spanish, so `es-419` was no longer `derive(es)` (29 failures). Those wordings
  are folded into `scripts/es-419-rules.mjs` (narrow rules, as for the Events tab and the avatar maker); `póquer` →
  `póker` is general, so the two advanced options that still said « póquer » in es-419 now match the other 21 strings.
- **Connection watchdog with an active probe** (`web.107`, upstream `934457e` parity) — new `net/watchdog.mjs`: after a
  silence the client sends a PlayerInfoRequest for id `0xFFFFFFFF`, which every server answers and none counts as player
  activity. Table: probe 5 s / notice 10 s / drop 30 s (QML values; the passive watchdog waited up to the action
  timeout + 20 s). Lobby: probe 50 s (just past the 45 s heartbeat) / 60 s / 80 s instead of ~110 s. A late tick (sleep)
  probes at once. Only against servers announcing 2.1+ (`S._srvVer`, from Announce); training, `/live`, hidden tabs
  and older servers keep the passive watchdog, which stands down while the active one runs. The answer is dropped in
  `onPlayerInfoReply`; the notice (`connStalledTitle`, `connStalledMsg`, 83 languages — 30 from the QML catalogues)
  is cleared by the first frame received. A drop runs the usual forced reconnect, which rebinds through the proxy
  under session grace (`scripts/test-watchdog-probe.mjs`).
- **A table invitation does not outlive its session** (`web.106`, upstream `52661f2` parity) — the banner was only
  cleared by Accept / Decline / a newer invitation, so it stayed over the login screen or a new lobby, and Accept joined
  with an invitation made to the previous playerId. `petitions.mjs::_inviteDrop`: `disconnect()` declines it while the
  socket is still open; `onInitAck` (a new server session) drops it silently. A proxy rebind under session grace has no
  InitAck, so the invitation stays valid then (`scripts/test-invite-drop.mjs`).
- **Ghost homonyms: running tables exempt** (`web.105`, upstream `31c0166` parity) — like
  `LobbyHandler::removeStalePlayerListDuplicates`, an older homonym seated at a started table is not hidden: during a
  rejoin the seat keeps the old pid until the next hand. `presence.mjs`: `runningSeatPids(S.games)` passed to
  `ghostPids` by the players panel and the live list; PMs still go to the newest session.
- **A second drop during a rejoin keeps the seat** (`web.104`, upstream `fcd25c4` / `31c0166`) — the server binds a
  reclaimed seat to the new session GUID only when it performs the rejoin at the next hand (`PerformRejoin`), but
  `onJoinGameAck` already stored the new GUID in `pth_resume`, and Init replayed the in-memory GUID first: a drop in
  that window sent a GUID the seat did not carry, and the rejoin was refused. The marker now keeps the seat's GUID
  (`seatGuidForJoin`), moves on at `GameStartRejoin` (`commitSeatGuid`), and Init replays it before the dropped
  session's GUID. Nothing changes in proxy mode while the session grace holds (no new Init); `scripts/test-seat-guid.mjs`.
- **Private messages to a quick reconnect** (`web.103`) — the server can briefly list a nickname twice, the
  dead session keeping its old pid; it rejects every PM. `playerIdByName` walked the never-purged `S.players` cache
  and took the lowest (oldest) pid, so PMs went to the ghost — and to any old pid for the rest of the session.
  New `game/presence.mjs`: only online pids (`S._lobbyPids`), newest session among homonyms (my own session for
  my name). The players panel and the live list hide the ghost rows; the PM « not in the lobby » marker is
  accurate again (`scripts/test-presence.mjs`).
- **Bet keypad keys finger-sized again on very low landscape phones** — the action bar zoom of web.227
  (`--abar-kp` = h/380) also shrank the keypad: 29 px keys drawn 26 px tall on an iPhone in landscape
  (734×343). Under `data-abar-short` the keys and Cancel / OK are lengthened by 1/`--abar-kp`: 29 px on
  screen, as before the zoom. The CI had missed it: WebKit returns zoomed boxes in their unzoomed coordinates,
  which also made the action bar look off-screen there; the test harness now measures drawn boxes
  (`installVisualRect`). (2.1.10-web.77–78)
- **Community cards sized like the QML client with few players (wide tables)** — the landscape
  `communityScale` measured the painted plates: it ignored the QML floor that never counts the top of
  the ring below 0.13 × the zone height (`topOpponentBottomY`), and dropped the bet strip that the QML
  boxes always include, so the cards came out 12–25 % smaller than upstream at 2–4 players (at 3, the
  two side boxes were taken for the top box and the row fell to its floor). Seated, non-compact
  landscape now takes `topOpponentBottomY`, `selfVisualTopY` and `communityCenterY` from the seat
  model (same bisection as `seatlayout.js`); the web guards measured on the real plates (side corridor,
  pot-badge clearance) still apply. Compact landscape, spectator and portrait unchanged (`web.69`).
- **Community cards fill the free band in portrait** — on a phone held upright the row was capped by the
  width of the felt image, which the autofit shrinks to ~74 %: the cards stayed at 1.03–1.08 whatever
  the room (35–38 px wide, up to −45 % vs the band). `#g-table-scaler` now gets the uncapped value
  (band formula of `GamePage.qml`, the empirical ×1.17 of 15/09 kept, screen cap (width − 16)/264
  re-applied after it); the root keeps the capped value, so large own cards and the mini-board are
  unchanged. `autoScaleTable` measures the scaler at `--comm-scale: 1`, so the row size can no longer
  feed back into the autofit (`web.70`). The empirical ×1.17 is then dropped: the portrait scale is now
  strictly `GamePage.qml`'s `max(0.55, min(1.8, band/62, (width − 16)/264))` — with 2–3 players the row
  spans the screen width like upstream, and it no longer runs ~12 % larger than upstream at 4–6 players
  (where the pucks touched the pot badge) (`web.71`).
- **Dealer / blind pucks off the pot in portrait (4 players)** — with TL · TC · TR the side boxes leave
  ~45 px for a 40 px puck: at its 8 px gap the left puck hit the right box, `puck-dodge.mjs` moved it
  below the box, and the pot badge was not an obstacle, so it landed on the pot. The pot badge and the
  winning-hand badge are now obstacles; a side puck that does not fit is first squeezed into the gap
  (centred, `--seat-bet-gap-r/l` on the seat, at most half over its own box) before changing side; with
  no free side, the least-overlap placement wins (pot and cards weigh 3×, off-zone excluded) (`web.72`).
- **Portrait phone: steadier seat and card sizes (web adjustment, deliberate departure from QML)** —
  upstream's mobile `fillCap` ramps from 1.15 (1 opponent) to 2.0 (6), so with 4 players (TL · TC · TR)
  nothing else limits the seats and they peaked at ~1.45 vs ~1.15 at 3 and 5 players; and with 2–3
  players the band is so tall that the community row spanned the screen width. Seats are now capped at
  1.2 and the row at 70 % of the zone width (upstream's own landscape bound) on portrait phones: on a
  393 px wide phone the cards are 44–48 px at every table size, seats 1.11–1.2. Desktop portrait and
  landscape unchanged (`web.73`).
- **Desktop: the board never shrinks when players leave (web adjustment)** — upstream has the same dip:
  from 3 to 6 players the boxes grow (box scale ~1.75 vs ~1.2–1.3 at 10) and eat the middle band, so the
  board came out smaller than at a full table (1912×729: 1.24–1.55 vs 1.80; 1366×573: 0.98–1.17 vs 1.63).
  Seated, non-compact landscape now never goes below the QML `communityScale` of a full table (9
  opponents) in the same window (`_qmlLandscapeCommScale`, `layout.mjs`), bounded by the real room
  between the top box (bet strip included; + 26·s in classic style) and the self box (pot badge 69·cs
  above the centre, winning-hand badge 62·cs below); when the QML barycentre sits too close to the self
  box, the row moves up just enough. The measured guards (side corridor, pot-badge clearance) still
  apply. Constant board size on 1280×720 → 2560×1300, 2–10 players; overlap audit clean (`web.80`).
- **Studio / photo avatars fill a square seat frame** — the avatar image kept a forced
  circle (`border-radius: 50%`) even in the QML seat structure, whose frame is square: it now
  inherits the frame's shape, round in classic seats, square in QML seats (`pokerth.css`, `web.37`).
- **« More help » usable on a phone from the create page** — the Ace stands at mid-screen there,
  and the panel was capped to the room above him: only its title, search box and tabs showed. When
  that room is too short the panel now opens under the header with the full screen height, over
  the Ace (`mascot/guide.mjs`, `web.30`).
- **Admin chart readouts line up on mobile** — the value of each row floated right after its label;
  in a bubble measured narrow (near the right edge of a phone screen) it dropped onto the next row,
  so values read against the wrong series and the first row showed none. Rows are now one flex line
  (swatch, label shortened with an ellipsis if needed, value), and the bubble is measured at full
  width before it is placed (`web.26`).
- **Split pots in the win % estimate** — a tie always counted as half a pot, whatever the number
  of players sharing it (a board royal flush at four seats gave 50 % instead of 25 %). The sync
  and async estimates now credit `1/(n+1)` for `n` tied opponents, the formula of upstream's
  `EquityCalculator`; `scripts/test-odds-panel.mjs` covers 2, 3 and 4-way splits. Reported in
  issue #5 (`web.23`).
- **The local backup offer speaks the player's language** — it was drawn at boot, before the
  language catalogue had loaded, and kept the English fallback; the Ace's bubble and the banner now
  follow `pth:langchange` (`web.20`).
- **The board no longer changes size at every action** — the size of the community cards (and the
  width of the action bar, which follows it) was computed from the position of my own box before
  that box was pinned to the bottom of the table, so each render measured where the previous one
  had left it: the size alternated between two values at every player action (1.684 / 1.699 at
  1440x900, 0.551 / 0.605 on an iPhone in landscape - the cards changed by 10 %), and a window
  resize left the table 2 px off. The box is now pinned before the measure (`web.19`).
- **The create-table buttons are no longer cut in long languages** — from 600 px wide the
  Reset / Cancel / Create buttons share one line; on a landscape phone « Create » was cut in
  Greek, Hungarian, Armenian, Kyrgyz and Malayalam, « Cancel » in Armenian, Kyrgyz and Tajik.
  A button is now never narrower than its label and « Create » wraps to its own line when the
  three do not fit, as on portrait phones; where everything fits nothing moves (`web.18`).
- **The top seat stays inside the table in a short desktop window** — under 600 px tall without a
  touch screen, the top box went 2 to 4 px under the info bar: the QML geometry puts it against the
  zone top for a box of the QML base height, and the web box is a few pixels taller on desktop.
  New `game/seat-top-clamp.mjs` moves a seat whose plate starts above the zone down by exactly
  that amount after the layout; the QML geometry is unchanged, phones are untouched (`web.17`).
- **The table name no longer runs under the header buttons** — the name is centred on the bar
  with a maximum of 72 % of the screen, whatever the buttons on its right; on a portrait tablet
  (iPad Mini, 768 px) a long name went under the sound button. New `ui/header-title-fit.mjs`
  measures the room the visible buttons leave (admin buttons included, re-measured on resize) and
  the name ends in « … » there (`web.16`).
- **The login card no longer hides the Discord / pokerth.net / GitHub links on short screens** —
  on a desktop or tablet 600 to 900 px tall (1280x720, 1366x768, a tablet in landscape) the
  Internet login card was taller than the room above the footer and, stacked above it on
  purpose, covered the three links, with « Not registered yet? » on top of them. The footer now
  follows the card there, as on phones since `web.97`; the screen scrolls when both do not fit
  (`web.15`).
- **Player names are back in the lobby's « Players online » list on wide screens** — from 900 px
  wide, the fixed columns (avatar, star, in game, country, actions: 228 px) filled the whole row
  of the 240 px default column, so the name column was 0 px and no nickname showed, on every
  desktop and in all three engines. The column now never gets narrower than its visible columns
  plus 60 px for the name (recomputed for hidden columns, the admin hammer, the Invite column and
  a classic scroll bar); the centre column keeps 334 px so the « Create a table » button still
  fits at 900 px. A column the player widened by hand is unchanged (`web.14`).
- **The admin error list scrolls** — past 15 errors the list keeps the height of its first 15
  lines and scrolls vertically inside the card, instead of stretching the page; a Dismiss keeps
  the scroll position (`web.13`).
- **A file vanishing mid-request can no longer crash the proxy** — static files that are not
  compressed (fonts, images, audio, wasm) were streamed with no error listener, so a file removed
  or replaced between the 5-second stat cache and the open (a deploy, a disk hiccup) raised an
  uncaught exception: proxy down, every game dropped, pages half-loaded during the PM2 restart.
  The response is now aborted cleanly (the page's load-failure retry takes over) and logged, and
  the read stream is closed when the client disconnects, which also stops aborted audio range
  requests from holding a file descriptor (`web.12`).
- **Search-engine crawlers are marked in the admin error list** — Googlebot's renderer keeps
  our scripts cached for days regardless of HTTP headers, then runs a fresh module next to a
  stale one (« does not provide an export named … »): 76 reports in one evening, none from a
  player. Errors are still recorded, but a crawler User-Agent (`xxxbot/`, `xxxbot;`, a `+http`
  contact URL, spider/crawl/slurp, HeadlessChrome, Lighthouse) is shown as « Bot (name) » and the
  line is tagged « Bot only » or « incl. bots » — deliberately narrower than the bot *measure*
  `UA_BOT`, which would also catch real players on CUBOT phones. `web.10` dropped those reports
  outright; `web.11` keeps them, tagged.
- **Seat recovery after a reload in a long game** — the `pth_resume` marker that replays
  `myLastSessionId` after a full page reload was only stamped at `JoinGameAck`, so its 5-minute
  window had always expired in a game older than 5 minutes: the reloaded tab logged in without
  the previous session GUID and landed in the lobby while its game was still running (server
  log, 2026-10-08). The timestamp is now refreshed on every hand and when the page is hidden or
  unloaded, so the window counts from the drop, like the server's 300 s (`web.3`).
- **Ace's Help on iOS 16.3 and older** — `guide/knowledge.mjs` used a regex lookbehind, a parse
  error on Safari < 16.4 that kept the whole assistant from loading (seen in the client error
  reports); the sentence splitter is rewritten without it (fuzz-checked identical output), and
  `scripts/test-no-lookbehind.mjs` keeps lookbehinds out of served code (`web.1`).

### Upstream 2.1.10 parity
Every client-side item of the upstream 2.1.10 release was already in the 2.1.9-web line:
- **Ace's Help** — the QML port of the web client's assistant (upstream `42127b5`, `7dadfa8`; web since `web.259`).
- **BBC game dates** in the forum news (upstream `43382ba`, `c0fdc89`, `f0ea7de`; Events tab, `web.237`, `241`).
- **Lobby footer server time** (upstream `f01d1db`, `735a793`; `web.167`–`168`).
- **Reports reserved for registered players** (upstream `04f5839`; `web.251`).
- **Mobile zoom follows a redistributed seat ring** (upstream `a6d4f05`; `web.65`).
- **Big blind never posted twice in a row** (upstream `b6f5f7c`, issue #541; offline engine, `web.64`).
- **A short-stack call is an all-in** (upstream `660eaed`; offline engine, `web.309`).
- **Spelling and grammar pass** (upstream `449c34b`, `2dea699`): none of the corrected strings exist in the web client.

Not applicable: the audio-device crash (native audio stack), the widget invitation crash and the
widget discontinuation, Android and Windows builds, and server-only changes (shadow mute,
ProtonVPN block, game report after disconnects, avatar cache). The server keeps accepting
the web client at any version (`MIN_BUILD_ID_WEB` = 0.0.0).

## 2.1.9-web line (2026)

Opened with `v2.1.9-web.0` (2026-09-12), following the upstream **2.1.9**
release. Per-build detail is on the
[GitHub Releases](https://github.com/narmod/pokerth-web-client/releases) page;
highlights below.

### Added
- **Ace's Help, the in-app assistant** — the Ace explains every screen in context (login, lobby, waiting rooms, game creation, windows, table), answers a tap on any element in « ? » mode, opens the help corpus in his panel (« More about it », « More help »), gives a guided tour of the game creation form and explains bot levels, rankings and forum posts; anonymous usage statistics in the admin dashboard (`web.259`–`291`; `proxy.js` and `server/guide-stats.js` changed). The old help window is retired (`web.270`, maintainer's agreement).
- **« The Ace », animated mascot** — idle scenes and gags with props, lobby reactions, friends, seasons (`web.217`–`232`, `265`–`266`); he dances to the music player, a dance per tempo changing every bar (`web.281`–`282`); option « The Ace's antics » to turn it off (`web.285`).
- **36 new languages — 83 in total**, each with UI, help and SEO pages: Slovenian, Bosnian, Macedonian, Malay, Albanian, Punjabi, Amharic, Latin-American Spanish (derived from Spanish), Khmer, Telugu, Malayalam, Marathi, Kannada, Gujarati, Icelandic, Uzbek, Burmese, Georgian, Kazakh, Sinhala, Azerbaijani, Armenian, Belarusian, Nepali, Basque, Welsh, Irish, Esperanto, Hausa, Yoruba, Zulu, Kyrgyz, Tajik, Turkmen, Mongolian, Traditional Chinese (Hong Kong); language tooling and a language-count audit (`web.5`–`166`).
- **Forum news « Events » tab** — community events relay `GET /api/events` (`proxy.js`): BBC games with their sign-ups, WEC daily game and finals, Monthly Cup night, the player's own days next to the site's Berlin time, Champions of the day (`web.109`–`130`, `236`–`296`).
- **Avatar studio: toon portraits and « From a photo » (beta)** — toon style with silhouettes, face shapes, hairstyles, beards, outfits, hats, seven skin tones, expressions, a « meaner » poker catalogue and starter characters; a photo becomes a portrait with guided framing (`web.176`–`215`).
- **Help sections on the BBC and the We Cup (WeC)**, opened by the Ace from their elements (`web.273`, `308`); ranking games and cups clarified (`web.256`).
- **Lobby server clock** (Berlin by default, QML parity) and **login screen flourish** (`web.128`, `167`–`168`, `173`).
- **Admin dashboard** — Traffic period selector, phone layout and touch charts, language trend arrows, community events card, Music and Ace's Help sub-tabs with thumbs and trends (`web.121`–`123`, `254`, `299`–`307`; `proxy.js` changed).
- **Smaller additions** — chat notification-sound mute per panel (`web.37`), mobile magnifier mini-board on « my turn » (`web.91`), « full table needed » notice on ranking tables (`web.246`), `/live` one expanded row at a time and « Currently idle » players (`web.28`–`47`, requested by sp0ck).

### Changed
- **Forum news window** — Events tab first, one card look for both tabs, post view and in-place translation, only ↗ opens a site; shared relay cache, fewer upstream requests (`web.172`, `242`–`254`).
- **« More help » is a window on desktop** — moved by its title line, resized from its edges, its box kept and cleared by the reset-windows button; a chapter change updates it in place, no more flicker; command lists wrap instead of pushing their descriptions off a phone screen (`web.310`–`312`).
- **Game style presets** open in training and LAN, folded on pokerth.net (`web.288`); **WeCup renamed We Cup (WeC)** everywhere (`web.308`).
- **Tab names as in the QML client**, 28 languages (`web.279`–`280`).
- **Reports reserved for registered players** (`web.251`); **language catalogues load on demand** (`web.62`).
- **Music player** — the playlist follows the current track, thumbs on the collapsed widget (`web.233`).
- **Table skins** — High Roller, Onyx-Pill and Boardwalk use the generic avatar placement (`web.53`).
- **Chances panel readability**, impossible categories shown dimmed (`web.0`, upstream `f7a8e26d`).

### Fixed
- **Table layout at every size** — desktop action bar (QML geometry, small and low windows fall back to the phone layout), community cards at QML size without jumps, spectator ring, short landscape phones, bet keypad, Large / Extra Large interface sizes (`web.93`–`104`, `221`–`227`, `300`–`301`, [#4](https://github.com/narmod/pokerth-web-client/issues/4)).
- **Mobile magnifier** follow logic at parity with QML 2.1.9 (`web.65`–`66`, `89`–`92`).
- **Reconnection, end of hand and text overflow**, found by new browser tests (`web.95`–`101`).
- **iPhone and installed app** — stray band, bottom strip colour, notch, login card, operator notices, music loop with CarPlay (`web.102`, `105`, `111`, `124`, `291`, `297`).
- **Menus and panels in front of open windows** — header menus, server time panel, login ☰ menu (`web.252`, `255`, `298`).
- **Translations and SEO** — keys left in English, private-message backlog, Traditional Chinese browsers, `pt` / `es-419` hreflang, translated pages synced, es-419 derivation (`web.80`–`108`, `169`–`170`, `277`, `305`).
- **`/live`** — sticky tab bar, folded seats, duplicate players, invite banner shown to spectators, stale online count (`web.15`–`27`, `216`).
- **Offline mode** — boot with no network, big blind posted twice in a row, a call for the whole stack shown as « Call » instead of « All-In » (`web.57`, `64`, `309`, upstream `660eaed`).
- **Avatars** — silent upload failures (`web.1`, upstream `665d80a`), red X on folded players (`web.58`, reported by sp0ck).
- **Ace's Help: first bubble's buttons in English** until it was reopened — labels now read when drawn, catalogue loaded with the help (`web.313`).
- **Miscellaneous** — SVG table-style buttons on reload, double boot splash after an update, invite links to a table, lobby player search autofill, « Via proxy » mode on slow loads, server invitations only at invite-only tables (`web.3`, `171`, `175`, `257`, `283`, `302`).

## 2.1.8-web line (2026)

Opened with `v2.1.8-web.0` (2026-09-01), following the upstream **2.1.8**
release. Per-build detail is on the
[GitHub Releases](https://github.com/narmod/pokerth-web-client/releases) page;
highlights below.

### Added
- **Latvian and Estonian**, full UI + help + SEO content pages — 47 languages total (`web.144`–`149`).
- **Player profile reorganised** into Coupes / Local-Entraînement / LAN tabs, reachable and resettable regardless of connection mode (`web.136`–`140`).
- **Low-vision accessibility panel** — interface size, high contrast, browser zoom, extended to login/lobby/desktop/mobile play (`web.122`–`135`, community contribution @seanpianka).
- **LAN tab** in both ranking windows (`web.120`, `136`).
- **Lobby table list navigable by keyboard** (`web.114`, upstream `b170786`).
- **Admin dashboard**: world clock strip with real per-city sky, live server figures, traffic charts, language breakdown (`web.47`–`63`).
- **Game log table-style colours, seat context menu, player notes with star ratings and colour labels**, note exchange with official clients (`web.24`–`46`).
- **Guest and registered-account notices** (`web.28`–`31`, proxy.js changed).
- **Thumbs up/down on the music player** (`web.32`, proxy.js changed).
- **Ivoire & Chêne table style**, upstream port (`web.4`–`5`).

### Changed
- **`/live` embedded spectator mode** built out (own login/header/chat/table list, server figures, storage) then trimmed of player-only features and told apart from the web client in the admin dashboard (`web.63`–`119`).
- **Client identifies as `CLIENT_TYPE_WEB` (0x03)** on the wire (`web.0`, `1`, `119`, `167`, upstream `c7e2959`).
- **Keyboard/focus overhaul** — default buttons, safe-button popup focus, per-screen start focus, arrow-key lists (`web.111`–`118`, upstream `b170786` and follow-ups).
- **Training mode shuffles with a cryptographic RNG** instead of `Math.random` (`web.118`, upstream `40122fe`).
- **Avatars behave like the QML client** — one per session, fixed at login, web-only relay removed (`web.95`, `137`, `166`).
- **Privacy page rewritten** to match what the code actually does (`web.105`).
- **Mobile table geometry and bet placement synced** with upstream 2.1.8 (`web.12`–`14`).

### Fixed
- Assorted **`/live` layout, identification and chrome bugs** across its rollout (`web.66`–`115`).
- **Players-online list** column alignment and hidden-column width bugs (`web.141`, `143`, `154`).
- **Forum news**: a topic already marked read could reappear as unread (`web.142`) — same bug exists upstream, unfixed there.
- **Stale service-worker cache** could serve mismatched JS/CSS after a deploy, or survive a cold boot with no update prompt (`web.121`, `155`).
- **Localized pages served the wrong language to crawlers** instead of the page's own (`web.102`).
- **Offline training mode failed to start with no network** — missing modules now precached (`web.103`).
- **Dead/expired sessions** (inactivity, AFK, disconnect) could leave the client hanging instead of returning to the connect screen (`web.62`, `64`).
- Assorted **table-background, bet-display and reaction-panel colour glitches** on skinned tables (`web.106`, `150`, `152`, `157`, `158`).
- **Accessibility modal focus and touch-target regressions** on mobile (`web.146`, `147`, `153`).

## 2.1.7-web line (2026)

Opened with `v2.1.7-web.0` (2026-08-13), following the upstream **2.1.7**
release, closed at `web.179`. Per-build detail is on the
[GitHub Releases](https://github.com/narmod/pokerth-web-client/releases) page;
highlights below.

### Added
- **Disco table style, Blacklight 4c deck and card back**, upstream ports (`web.171`).
- **90 emoji reactions** across three themed pages, new choreographies (`web.151`–`164`).
- **Bet display setting** — bet chip inside the player box or classic (`web.158`, upstream `414a89c`).
- **All content pages translated into all 45 languages** — rules, FAQ, hand-rankings, how-to-play, glossary (`web.82`–`146`).
- **Private messages and a player profile window**, both parity with the QML client (`web.72`–`114`).
- **Five new languages** (Indonesian, Thai, Filipino, Bengali, Swahili) bringing the client to 45 (`web.11`–`15`).
- **Invite friends via link**, bet keypad on touch, custom sounds, music play counter, PWA integration (`web.6`–`70`).
- **BBC Anthem table theme** (`web.5`); automatic updates and weekly leaderboard reset (`web.17`, `40`).
- **Community suggest opened to BBC/WEC admins**, upstream ports (`web.120`–`174`).

### Changed
- **Own client type on the wire** — `CLIENT_TYPE_WEB` (`web.167`, upstream `c7e2959`).
- **Translation fallback and per-account private messages hardened** (`web.161`–`163`).
- **Admin dashboard reorganised** — Traffic tab, SEO panel, session logs (`web.21`–`104`).
- **Static asset delivery hardened** — proxy disk-cache, precache throttling, cache-first app code (`web.178`–`179` + proxy-side).
- **Frozen avatar upload bytes**; long labels wrap instead of truncating (`web.149`, `166`).

### Fixed
- **Reconnect, AFK-kick and dead-session bugs** (`web.56`–`132`).
- **Static asset load failures** now retried in-page against transient Cloudflare errors (`web.176`–`177`).
- **LAN invite links, community suggest output and idle-spectator detection** bugs (`web.169`–`175`).
- **Players list, backup/update banners, iOS status-bar and launch-screen** bugs (`web.4`, `25`, `67`, `94`, `98`, `108`).
- **Contrast bugs on skinned buttons; stale language counts** across docs (`web.16`, `20`, `63`, `64`).

## 2.1.6-web line (2026)

Opened with `v2.1.6-web.0`, following the upstream **2.1.6** release. Granular,
per-build changes for this line are on the
[GitHub Releases](https://github.com/narmod/pokerth-web-client/releases) page;
highlights below.

### Added
- **Four right-to-left languages** — Arabic (`ar`), Persian (`fa`), Hebrew
  (`he`) and Urdu (`ur`) — bringing the client to **40 languages**
  (`web.58`/`web.59`). Full UI catalogues and help corpora; like the official
  QML client, the interface layout stays LTR and the browser renders the RTL
  text runs natively. Poker action terms stay in English, as everywhere else.
  Localised hreflang metadata added for the four languages (`web.60`).

## 2.1.5-web line (2026)

Opened with `v2.1.5-web.0` (2026-07-30), following the upstream **2.1.5**
release. The whole 2.1.5 delta is covered; a few items were already in place
ahead of it.

### Added
- **Community suggest.** In an invite game created from a BBC Step or WEC
  preset, the game admin can propose eligible idle players from the lobby chat
  header. Same selection as the legacy bbcbot, so a suggestion matches the one
  the official client would give. The line is shown only to whoever asked and is
  never sent. Off by default, like the official setting.
- **Three table packs and their card backs** — Pirates, Mile High Club and
  Terminus Hotel 2, with the portrait previews the official client uses when the
  screen is in portrait. Upstream attribution kept: the two packs by BaShFX are
  credited to him.
- **Alt+S** opens the settings from anywhere, as in the official client, and
  **Alt+T** opens the statistics panel — a web addition, since the official
  client has no shortcut for it.
- **A search field in the advanced options.** Type a couple of letters and every
  matching setting is listed, whatever category, sub-tab or folded section it
  sits in — a setting can also be found by the name of its section or by one of
  its choices ("Portrait" finds "Seat placement"). Picking a result opens the
  right panel, unfolds the section and highlights the row. Same field and same
  behaviour as the Help window search.
- **The card-dealing animation can be switched off** — a new toggle in the
  advanced options, Cards section (web, on by default), asked for on the
  forum. In the same pass the animation stops flying cards to the chairs of
  knocked-out or departed players: it now targets only the seats actually
  dealt this hand, using the seat list the renderer publishes.

### Changed
- **The translate globe now appears on the line under the pointer**, or on the
  line you tap on a touch screen, instead of on every line. An advanced option
  restores the permanent button.
- **Auto-scroll resumes by itself.** Fifteen seconds after you stop scrolling,
  the chat and the game log return to the newest entry, as the official client
  does. The "jump to latest" bar is gone with it.
- **A bet amount outside the allowed range now asks for a second confirmation**
  instead of being silently clamped — typing 300 with a 250 stack no longer
  fires an all-in with nothing announcing it.
- **The lobby chat is cleared on every new connection**, so the previous
  session's history no longer lingers under a different nickname.
- **Action buttons use their pack's own corner radius.** Fourteen of the
  seventeen table packs declare something other than the default; they were all
  being drawn at the default until now.
- **One automatic reload when a core script fails to load.** The probe added
  in web.94 showed the pattern: a script fails while the very same URL
  answers HTTP 200 a second later — a transient hiccup, not a broken file.
  When that happens before the app has started, the page now reloads itself
  once (per session), after letting the report leave; the boot guard's
  Retry screen remains the fallback.
- **Script load failures now carry a diagnosis.** "Failed to load script" alone
  never said why. When one of our own scripts or stylesheets fails, the page
  now probes the same URL once and reports the HTTP status — or the network
  error name — along with the online state and service-worker presence, so the
  error dashboard can tell a deployment 404 from a flaky connection or a
  content blocker.
- **The disk button on the create form now says "Save prefs".** It shared its
  label with the star pill right above it — both read "My prefs" — so saving
  and loading were two buttons with the same name, and pressing the wrong one
  quietly loaded old settings over freshly typed ones. The star pill keeps
  "My prefs" (it loads them); the disk button now names the action, in all 36
  languages.

### Fixed
- **The "My prefs" pill now works with a ranking game selected.** Ranking
  locks the server-imposed fields, and the lock also disabled the pill that
  loads your saved preferences — trapping anyone whose preferences ARE a
  ranking game: they had to switch to Normal, load, and watch the pill lock
  itself again. The pill stays usable everywhere (it also loads the name,
  timeout and delay, which ranking leaves free, and re-applies the type);
  the style pills stay locked as before. Reported on the forum.
- **Recognising an auto-filled game name no longer depends on the server
  config being loaded.** "My online game" and friends are known statically,
  and admin names once seen are remembered, so a stale auto name saved by an
  earlier build can never masquerade as a player's choice again — not even
  before /app-config answers, and not even if the admin renames the default.
- **A stale tab could keep resetting your preferences.** A sync push is a
  full settings file rebuilt from the pushing device's storage; from a tab or
  installed app left open for days it re-sent old preferences and flattened
  what was set elsewhere in the meantime — the endless "My online game" of
  the forum thread. (Before web.89, a prefix bug meant the game name was the
  only field those stale pushes could touch — hence the original "everything
  is remembered except the game name".) A push now reconciles first: it reads
  the server, applies anything newer — the existing holds protect what was
  just edited locally — and then pushes the merged state. Page-close pushes
  go straight out as before; the next regular push reconciles. The
  preferences panel is also refreshed after every sync descent so it never
  shows values that are no longer stored.
- **A pre-filled table name could bury the one set in the preferences.** Since
  the create form started remembering the last game, it saved the name "as
  typed" — including the default it had filled in itself ("My online game" on
  servers where the admin sets one). That auto name, once saved, permanently
  outranked the name configured in the settings panel. An auto-filled name
  (mode default, admin name, their "… 2" variants, in any language) is no
  longer treated as a player's choice: creating a game with it saves nothing,
  and one saved by an earlier build is ignored on restore — the preferences
  name shines through again. A typed name still wins, as designed. Follow-up
  to the forum report.
- **Killing the app and relaunching it left the connection stuck on "waiting
  for the PokerTH server" for minutes.** The proxy keeps a closed browser's
  game session alive for a grace window so a wifi blip can resume seamlessly
  — and the installed app deliberately keeps the same session id across
  relaunches. But a relaunched page is a blank slate: it waits for the
  server's greeting, and the kept session had greeted long ago, so the two
  waited each other out until the grace expired (connecting the desktop
  client happened to break the deadlock by tearing the ghost down
  server-side). The client now tells the proxy when a connection is a brand
  new handshake; the proxy then closes the ghost — freeing the nickname —
  and opens a fresh line, while a genuine mid-game resume reattaches exactly
  as before. Reconnecting right after closing the app now takes seconds, not
  minutes. Requires a proxy restart to take effect. Reported on the forum.
- **A reconnecting player could end up seated twice** — two identical boxes
  with the same name and stack, doubled dealer and blind pucks, and a table
  crowded enough to shrink the community cards. Nobody can join a running
  game except a rejoin, and the server announces the returning player's new
  session while his old seat still stands, then swaps the ids at the next
  hand. The client treated that announcement as a brand-new chair, and the
  id swap then seated the new id twice. The original chair now wins in every
  message order: no chair is created for a mid-game arrival (players), and
  the id swap drops any duplicate before renaming. Reported on the forum,
  with screenshots.
- **After folding, the action bar kept quoting the live betting.** The buttons
  were already inert once the hand was thrown away, but their amounts went on
  following every raise, which read like an invitation to act. The bar is now
  frozen exactly as it was at the moment of the fold — dead zone and figures
  alike — until the next hand deals it back to life. The playing-mode dropdown
  stays usable, its state is updated surgically. Reported on the forum.
- **An unpushed preferences save could be flattened by the account sync.** The
  sync descent already protected locally-changed toggles (the "I mute the
  sound and it comes back" fix); the table preferences had no such shield, so
  a save made just before closing the page could be overwritten by a newer
  server config.xml on the next login — and, worse, silently dropped, since an
  empty hold also cleared the to-push flag. The whole table-prefs family is
  now held from the descent when locally dirty and pushed back, like the
  toggles. A guard test derives the covered keys from the merge code itself so
  the two can never drift apart.
- **Three internet table settings never merged down from a config.xml.** The
  merge helper prepends the Net prefix itself; handing it already-prefixed
  names made it look up doubly-prefixed keys that never exist, so the internet
  game speed, action timeout and between-hands delay were skipped on every
  import or sync descent while the surrounding fields merged fine.
- **The create form remembered nothing across sessions, and the game name not
  even within one.** The snapshot taken on every game creation still referenced
  two variables that left with the old fill-with-bots checkbox; the resulting
  error was swallowed by the surrounding guard, so the "last form used" memory
  was never written at all — masked for anyone with saved preferences (the disk
  button), which restore most of the same fields. On top of that the writer
  deliberately left the game name out, a leftover from before the name had its
  guards (a blank name is skipped on restore, a name still open in the lobby is
  shifted to "Name 2"). Both fixed: the snapshot is written again, name
  included, as typed. Reported on the forum (ranking-game name lost on
  re-login, and no training-game setting remembered).
- **In a training game the action buttons had the wrong labels for the whole
  pre-flop.** Blinds are money already on the table, and a real PokerTH server
  says so with a dedicated message; the offline engine posted them in silence.
  The client therefore opened every hand believing nobody had bet: under the
  gun it offered Check/Bet instead of Call/Raise, in the big blind Call/Raise
  instead of Check/Bet, and in the small blind it quoted a call worth a whole
  big blind instead of the difference. The pot also ignored the blinds until
  someone actually spoke. Reported on the forum.
- **Community cards, pot badge and felt pills were too small in phone
  portrait.** The table is scaled down to about three quarters in narrow
  portrait so the seat boxes have room around the felt — but the seat boxes
  live outside that scaler, and the community row was paying the reduction
  twice: once through the official portrait formula (which already accounts
  for the free band between the rows) and once through the table scaler. The
  row now reaches the size the official client gives it, and the middle of the
  felt stops looking empty.
- **The poker-hands window now takes the table's colours**, like the chat, the
  game log and the reactions window. It was the only in-game window still
  painted with the application palette, which made it stand out on the skinned
  tables.
- The scrollbar gutter is reserved on the chat and log panels, so text no longer
  shifts when the scrollbar appears.

## 2.1.4-web line (2026)

The `2.1.4-web.N` line opened with `v2.1.4-web.0` (2026-07-22), replacing the
`0.3.x` beta numbering. The in-game screen now tracks the official **2.1.4**
QML build, and the client is live on the official infrastructure at
**[webclient.pokerth.net](https://webclient.pokerth.net/)**. Highlights of the
line so far — fidelity and interface work bringing the client closer to the
official QML client:

### Added
- **Training-mode achievements.** A new **Trophées** tab in the ranking window — shown only inside Training mode, once connected — tracks 27 achievements across Progress, Skill, Play-style, Fun and PokerTH formats: play 100 / 500 / 1000 hands, win 1 / 10 / 50 games, win-streaks, a comeback from under 15% of your stack, a heads-up win, patience, bluffs, all-ins, beating the three difficulty "schools", a completionist meta, and PokerTH-format wins (Ranking, WeCup, BBC, plus a Triple Crown, a Blitz and a rising-blinds milestone). Locked ones are greyed out, a 👥 badge flags achievements that require a set number of players, and unlocking one pops a toast. A compact "X / 27" counter also shows on your own profile card and the end-of-game screen. Fully localised in the 36 languages. Under the hood it's a mode-agnostic module (`public/modules/achievements/`) driven purely by the engine's event stream, so the same system can later plug into other modes.
- **Startup loading screen.** A boot splash matching the login look (theme-aware colours, labels in 36 languages) covers startup until the app is ready, preloading the critical assets with automatic retry and offering a **Retry** button if the connection drops mid-load — so a flaky network no longer leaves a half-loaded UI.
- **Seven official PokerTH card decks** in the deck gallery, plus one-click import
  of a table, card deck or card-back from a `.zip`.
- **A dedicated Music player panel** (game-sound settings moved to Advanced options).
> **Offline needs HTTPS.** A Service Worker — and therefore the whole offline cache — only registers over **HTTPS** (or `localhost`). On a plain `http://` server the game still works online, but there is **no offline cache**, so an installed PWA can't launch (not even Training mode) without a connection. Serve the app over `https://` for offline play.

### Changed
- **Smarter training bots — multi-street aggression.** Bots no longer play each
  street in isolation. When a bot was the last to bet and gets checked to on the
  turn or river, it now keeps *telling the story*: it barrels made hands for
  value, semi-bluffs strong draws on the turn, and on the river polarises into
  value bets, bluffs with busted draws (a draw it chased that missed), and
  checks medium hands down for a free showdown instead of spewing. How often —
  and how far — a bot barrels is tuned by its difficulty and archetype (a
  Calling-station never barrels; a Maniac fires relentlessly), so play feels
  more varied and less predictable than the old "bet once, then give up".
- **Independent Guest-mode toggle per server.** The **Guest mode** checkbox on
  the login screen is now remembered *separately* for the Internet and
  LAN / Dedicated choices — ticking it for one no longer changes the other, and
  each server remembers your last preference across reloads.
- **Closer to the official 2.1.3 client.** The in-game action bar now matches the
  official layout -- localised "Suivre \$X / Relancer \$X" labels, a compact
  All-In / "Tapis" button, and 1/3 / 1/2 / Pot quick-bets in the official green --
  alongside the official gold accent (`#E3C800`), the official app-header height,
  and seat geometry tuned to 2.1.3.
- **Reworked interface.** A unified header banner spans the connect, lobby and
  in-game screens, with frameless monochrome icons and floating menus; the in-game
  header centres the table name with Admin / Public-Private status badges. The
  waiting room was redesigned (your details and chat centre-stage, with an
  expandable per-table player list), and in-game chat, emoji, the hand log and a
  new hand-odds window now open as compact, movable floating windows on the felt
  instead of taking over the screen.
- **Resilient offline cache.** The Service Worker now precaches the app shell **asset by asset (with retries)** instead of one all-or-nothing batch whose failure was silently swallowed, so a network hiccup during install can no longer leave the cache incomplete.

### Removed
- The **Auto-mode selector**, **Quick-bet buttons** and **4-color deck** settings.
  The auto-mode selector and the 1/3 / 1/2 / Pot quick-bets are now always shown
  in the action bar (as in the official client); the web-only 4-color deck option
  is gone — cards use the standard two suit colours.

## 0.3 line — public beta (2026)

The `0.3` line marks the move into public beta. What landed across the
`0.2` -> `0.3` cycle:

### Added
- **Training mode (offline).** 100% in-browser solo play against bots, with no
  server or connection needed -- it works even as an installed PWA.
- **Smarter bots.** Monte-Carlo equity against the real number of opponents,
  five play-style archetypes (Rock, TAG, LAG, Calling-station, Maniac),
  position-aware pre-flop play, continuation bets and semi-bluffs.
- **Multi-axis theming.** Independently selectable UI palette, table felt,
  card deck, action-button style, chip pucks and seat style, with one-click
  presets and live previews.
- **Internationalisation in 36 languages,** auto-detected from the browser
  locale and switchable on the fly.
- **PWA.** Installable app, network-first Service Worker with a "new version"
  banner, and your-turn browser notifications.
- **Shared family leaderboard** with configurable auto-reset, an optional
  MySQL/MariaDB mirror, and per-device session statistics.
- **Admin console** at `/admin` (token-protected and fully hideable): live
  status, one-click self-update, scheduled restarts, package and music
  management, broadcasts, anonymous traffic analytics, and scoped delegate keys.
- **Cross-client emoji reactions** through a shared `/emoji` chat command, plus
  avatars (emoji or custom image) that also reach the official desktop/mobile
  clients over PokerTH's native avatar protocol.
- **Seamless reconnect** across Wi-Fi <-> cellular switches (a 2-minute upstream
  grace period in the proxy) on top of exponential-backoff auto-reconnect.

### Changed
- The in-game table -- its layout, colours and poker terms -- now deliberately
  tracks the official PokerTH QML client for visual and behavioural parity.

### Security
- Proxy hardening: upstream host **and** port allowlists (anti open-relay and
  anti-SSRF), a token-gated admin API, scoped delegate keys, and a relay
  frame-size cap. See [`docs/SECURITY.md`](docs/SECURITY.md).
---
Earlier history (the `0.2.x` build series) is on the
[Releases](https://github.com/narmod/pokerth-web-client/releases) page.

