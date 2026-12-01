'use strict';
// ═══════════════════════════════════════════════════════════════════
// Proxy log kept on disk, one file per UTC day (2.1.12-web.3).
//
// The admin panel showed only the in-memory ring (400 lines, about 45 minutes
// on pokerth.net): the 01/12/2026 rejoin loops (09:29, 20:13) were already gone
// when the proxy log was copied at 21:30 (claude/ANALYSE_LOGS_2026-12-01.md).
// Every line of the ring is now also appended to <dir>/proxy-YYYY-MM-DD.log,
// buffered (one write per second at most), kept keepDays days, at most
// maxBytes per day (a log flood cannot fill the disk: one marker line, then
// nothing until the next day). The admin downloads a day, or all of them.
// ═══════════════════════════════════════════════════════════════════
const fs = require('fs');
const path = require('path');

const NAME_RE = /^proxy-(\d{4}-\d{2}-\d{2})\.log$/;
const DAY_RE = /^\d{4}-\d{2}-\d{2}$/;

function createLogFiles(opts) {
  opts = opts || {};
  const dir = opts.dir;
  const keepDays = Math.max(1, opts.keepDays || 7);
  const maxBytes = Math.max(1024, opts.maxBytes || 50 * 1024 * 1024);
  const flushMs = opts.flushMs == null ? 1000 : opts.flushMs;
  const now = opts.now || function () { return Date.now(); };
  const onError = opts.onError || function () {};

  let buf = [];            // { day, text }
  let timer = null;
  let ready = false;
  let broken = false;      // directory not writable: stop trying, say it once
  const sizes = {};        // day → bytes written (or found) this run
  const capped = {};       // day → cap reached
  let lastPruneDay = '';

  function dayOf(ms) { return new Date(ms).toISOString().slice(0, 10); }
  function fileOf(day) { return path.join(dir, 'proxy-' + day + '.log'); }

  function ensureDir() {
    if (ready || broken) return ready;
    try { fs.mkdirSync(dir, { recursive: true }); ready = true; }
    catch (e) { broken = true; onError('log dir not writable: ' + e.message); }
    return ready;
  }

  function prune(today) {
    if (lastPruneDay === today) return;
    lastPruneDay = today;
    const oldest = dayOf(Date.parse(today + 'T00:00:00Z') - (keepDays - 1) * 86400000);
    let names = [];
    try { names = fs.readdirSync(dir); } catch (e) { return; }
    names.forEach(function (n) {
      const m = NAME_RE.exec(n);
      if (m && m[1] < oldest) { try { fs.unlinkSync(path.join(dir, n)); } catch (e) {} }
    });
  }

  function sizeOf(day) {
    if (sizes[day] == null) { try { sizes[day] = fs.statSync(fileOf(day)).size; } catch (e) { sizes[day] = 0; } }
    return sizes[day];
  }

  /** Writes the buffered lines now (sync: also used on shutdown). */
  function flush() {
    if (timer) { clearTimeout(timer); timer = null; }
    if (!buf.length || !ensureDir()) { buf = []; return; }
    const byDay = {};
    buf.forEach(function (e) { (byDay[e.day] = byDay[e.day] || []).push(e.text); });
    buf = [];
    Object.keys(byDay).sort().forEach(function (day) {
      prune(day);
      if (capped[day]) return;
      let text = byDay[day].join('');
      const room = maxBytes - sizeOf(day);
      if (Buffer.byteLength(text) > room) {
        // Whole lines only, then one marker line.
        const keep = [];
        let used = 0;
        for (const l of byDay[day]) { const b = Buffer.byteLength(l); if (used + b > room) break; keep.push(l); used += b; }
        text = keep.join('') + new Date(now()).toISOString() + ' [warn] [log] daily size limit reached ('
          + Math.round(maxBytes / 1048576) + ' MB): nothing more is written today\n';
        capped[day] = true;
      }
      try { fs.appendFileSync(fileOf(day), text); sizes[day] = sizeOf(day) + Buffer.byteLength(text); }
      catch (e) { onError('log write failed: ' + e.message); }
    });
  }

  /** One log line (no trailing newline), as stored in the in-memory ring. */
  function write(line) {
    if (broken) return;
    buf.push({ day: dayOf(now()), text: String(line).replace(/\r?\n/g, ' ') + '\n' });
    if (flushMs === 0) flush();
    else if (!timer) { timer = setTimeout(flush, flushMs); if (timer.unref) timer.unref(); }
  }

  /** [{ day, size }] newest first. */
  function list() {
    let names = [];
    try { names = fs.readdirSync(dir); } catch (e) { return []; }
    return names.map(function (n) {
      const m = NAME_RE.exec(n);
      if (!m) return null;
      let size = 0;
      try { size = fs.statSync(path.join(dir, n)).size; } catch (e) { return null; }
      return { day: m[1], size: size };
    }).filter(Boolean).sort(function (a, b) { return a.day < b.day ? 1 : -1; });
  }

  /** Paths to send for day ('YYYY-MM-DD' or 'all'), oldest first; null if none / invalid. */
  function filesFor(day) {
    flush();
    if (day === 'all') {
      const days = list().map(function (e) { return e.day; }).reverse();
      return days.length ? days.map(fileOf) : null;
    }
    if (!DAY_RE.test(String(day || ''))) return null;
    try { fs.statSync(fileOf(day)); } catch (e) { return null; }
    return [fileOf(day)];
  }

  return { write, flush, list, filesFor, dir, keepDays, maxBytes };
}

module.exports = { createLogFiles, NAME_RE };
