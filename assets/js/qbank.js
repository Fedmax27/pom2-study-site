/*
 * Question bank (engine v2, 2026-12-12).
 *
 * Data (loaded before this file):
 *   window.QB_LECTURES = [{ id, unit, unitLabel, week, num, title, href }]
 *   window.QB = entries. An entry without `type` is the original format:
 *     { id, lec, q, options, a, why, img?, alt?, src?, ref? }  (`a` array = select-all)
 *   Typed entries (qbank/data/v2/kit.js builds these):
 *     sba    { q, options, a: i, why }                    single best answer
 *     sata   { q, options, a: [i, ...], why }             select all that apply, all-or-nothing
 *     pick   { q, options, a: [i, ...], why }             "choose the N best", exactly a.length picks
 *     order  { q, options: [in the right order], why }    shown shuffled, all-or-nothing
 *     match  { q, options, items: [{ q, a: i, why? }], why }   extended matching, one unit, all-or-nothing
 *     case   { stem, parts: [{ type, q, options, a, why, add? }], wrap? }   one unit per part
 *   Any entry may carry img/alt, ref ("#section" on the lecture page) and
 *   src ({ t, u? } or { t, list: [{ label, u }] }).
 *
 * Units: a unit is what gets marked and scheduled. A plain entry is one unit
 * whose id is the entry id (a matching set is one unit too); case parts are
 * "<id>.<k>" (k from 1).
 * Blocks are built from whole entries, so a case is never split and its parts
 * always run in order. A case part locks once you move on to the next part,
 * because the next part may give its answer away. Options shuffle each time a
 * block is built (matching options keep their order, as in real matching sets).
 *
 * Views (hash-routed so the back button works):
 *   #home  #block  #results  #lec=<id>
 *
 * Progress lives in localStorage ("pom2-qbank-v1"): the last result, attempts,
 * a Leitner box + due date per unit, flags per entry, and the running block
 * so a refresh resumes it. Export/import moves it between browsers.
 */
(function () {
  "use strict";
  const LECS = window.QB_LECTURES || [];
  const root = document.getElementById("qb-app");
  if (!root) return;

  const KEY = "pom2-qbank-v1";
  const PREFS = "pom2-qbank-prefs";
  const DAY = 86400000;
  const BOX_DAYS = [0, 1, 3, 7, 16, 35];
  const EXAM_SECONDS = 90;
  const LETTERS = "ABCDEFGHIJKLMNOP";
  const PART = "abcdefgh";

  /* ------------------------------------------------------------ bank */
  const typeOf = (e) => e.type || (Array.isArray(e.a) ? "sata" : "sba");
  function valid(e) {
    if (!e || !e.id || !e.lec) return false;
    const t = typeOf(e);
    if (t === "case") return Array.isArray(e.parts) && e.parts.length > 0 && e.parts.every((p) => Array.isArray(p.options));
    if (t === "match") return Array.isArray(e.options) && Array.isArray(e.items) && e.items.length > 0;
    return Array.isArray(e.options);
  }
  const BANK = (window.QB || []).filter(valid);
  BANK.forEach((e) => {
    e._t = typeOf(e);
    e._u = e._t === "case" ? e.parts.map((_, k) => e.id + "." + (k + 1))
      : [e.id];
    e._n = e._u.length;
  });

  const byId = new Map(BANK.map((e) => [e.id, e]));
  const lecById = new Map(LECS.map((l) => [l.id, l]));
  const qsByLec = new Map();
  BANK.forEach((e) => {
    if (!qsByLec.has(e.lec)) qsByLec.set(e.lec, []);
    qsByLec.get(e.lec).push(e);
  });
  const unitCount = (list) => list.reduce((n, e) => n + e._n, 0);

  /* ------------------------------------------------------------ storage */
  function load(key, fallback) {
    try {
      const raw = localStorage.getItem(key);
      return raw ? JSON.parse(raw) : fallback;
    } catch (e) {
      return fallback;
    }
  }
  function save() {
    try {
      localStorage.setItem(KEY, JSON.stringify(S));
    } catch (e) { /* storage blocked: keep going in memory */ }
  }
  function savePrefs() {
    try {
      localStorage.setItem(PREFS, JSON.stringify(P));
    } catch (e) { /* ignore */ }
  }
  const S = load(KEY, null) || { q: {}, history: [], block: null };
  S.q = S.q || {};
  S.history = S.history || [];
  const P = Object.assign({ unit: "endocrinology", sel: [], filter: "unused", count: 40, mode: "tutor" }, load(PREFS, {}));

  // A block saved by the first engine has items { id, ... }: carry it over.
  function upgradeBlock(b) {
    if (!b || !Array.isArray(b.items)) return null;
    b.items = b.items.map((x) => {
      if (x && x.e) return byId.has(x.e) ? x : null;
      if (!x || !byId.has(x.id)) return null;
      const e = byId.get(x.id);
      if (e._t === "case" || e._t === "match" || e._t === "order") return null;
      return { e: x.id, p: null, order: x.order, pick: x.pick || [], struck: x.struck || [], done: !!x.done, locked: !!x.done, guess: !!x.guess, t: x.t || 0 };
    }).filter(Boolean);
    if (!b.items.length) return null;
    b.cur = Math.min(b.cur || 0, b.items.length - 1);
    return b;
  }
  // When questions move (separate questions joined into a case, a matching set
  // made one question), window.QB_MOVED maps old unit ids (u) and old entry ids
  // (e) to the new ones, "" meaning dropped. Saved answers and flags are carried
  // over once per map version (st.mv). Answers that land on the same new unit
  // merge cautiously: right only if all were right, earliest due date.
  function migrate(st) {
    const M = window.QB_MOVED;
    if (!M || (st.mv || 0) >= M.v) return false;
    const U = M.u || {}, E = M.e || {}, q = {};
    const put = (k, s) => {
      const t = q[k];
      if (!t || !t.n) { q[k] = Object.assign({}, s, t && t.flag ? { flag: true } : {}); return; }
      t.n = Math.max(t.n, s.n);
      t.r = Math.min(t.r || 0, s.r || 0);
      t.ok = !!(t.ok && s.ok);
      t.guess = !!(t.guess || s.guess);
      t.box = Math.min(t.box || 0, s.box || 0);
      t.last = Math.max(t.last || 0, s.last || 0);
      t.due = Math.min(t.due || s.due || 0, s.due || t.due || 0);
    };
    Object.keys(st.q || {}).forEach((k) => {
      const s = st.q[k];
      if (!s) return;
      if (s.n) {
        const nk = k in U ? U[k] : k;
        if (nk) { const u = Object.assign({}, s); delete u.flag; put(nk, u); }
      }
      if (s.flag) {
        const ne = k in E ? E[k] : k;
        if (ne) { q[ne] = q[ne] || { n: 0, r: 0, box: 0 }; q[ne].flag = true; }
      }
    });
    // A block left open across the move may point at parts that shifted: drop it
    // (its answers were already recorded in tutor mode).
    if (st.block && Array.isArray(st.block.items) && st.block.items.some((x) => x && ((x.e in E) || (x.e + (x.p === null || x.p === undefined ? "" : "." + (x.p + 1))) in U))) st.block = null;
    st.q = q;
    st.mv = M.v;
    return true;
  }
  const migrated = migrate(S);
  S.block = upgradeBlock(S.block);
  if (migrated) save();

  /* ------------------------------------------------------------ helpers */
  const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
  const strip = (s) => String(s || "").replace(/<[^>]+>/g, " ").replace(/\s+/g, " ").trim();
  const pct = (a, b) => (b ? Math.round((100 * a) / b) : 0);
  function shuffle(arr) {
    const a = arr.slice();
    for (let i = a.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [a[i], a[j]] = [a[j], a[i]];
    }
    return a;
  }
  function fmtTime(sec) {
    sec = Math.max(0, Math.round(sec));
    const h = Math.floor(sec / 3600);
    const m = Math.floor((sec % 3600) / 60);
    const s = sec % 60;
    return (h ? h + ":" + String(m).padStart(2, "0") : m) + ":" + String(s).padStart(2, "0");
  }
  const rel = (href) => (href ? "../" + href : null);
  function lecLabel(l) {
    return l ? l.num + " · " + l.title : "";
  }
  const stat = (id) => S.q[id] || null;
  const flagged = (e) => !!(stat(e.id) && stat(e.id).flag);
  function isDue(id, now) {
    const s = stat(id);
    return !!(s && s.n && s.due && s.due <= now);
  }
  function entryStat(e, now) {
    const r = { used: 0, right: 0, wrong: 0, guess: 0, due: 0, box: 99, next: Infinity };
    e._u.forEach((id) => {
      const s = stat(id);
      if (!s || !s.n) return;
      r.used++;
      if (s.ok) r.right++; else r.wrong++;
      if (s.guess) r.guess++;
      if (s.due && s.due <= now) { r.due++; r.box = Math.min(r.box, s.box || 0); r.next = Math.min(r.next, s.due); }
    });
    return r;
  }

  function lecStats(lecId) {
    const list = qsByLec.get(lecId) || [];
    let total = 0, used = 0, right = 0;
    list.forEach((e) => {
      e._u.forEach((id) => {
        total++;
        const s = stat(id);
        if (s && s.n) {
          used++;
          if (s.ok) right++;
        }
      });
    });
    return { total, used, right };
  }

  function heat(p, used) {
    if (!used) return "qb-heat-none";
    if (p >= 80) return "qb-heat-4";
    if (p >= 70) return "qb-heat-3";
    if (p >= 55) return "qb-heat-2";
    return "qb-heat-1";
  }

  const UNITS = [];
  LECS.forEach((l) => {
    if (!UNITS.some((u) => u.id === l.unit)) UNITS.push({ id: l.unit, label: l.unitLabel });
  });
  if (!UNITS.some((u) => u.id === P.unit) && UNITS.length) P.unit = UNITS[0].id;

  /* ------------------------------------------------------------ pool */
  function pool(lecIds, filter) {
    const now = Date.now();
    const set = new Set(lecIds);
    return BANK.filter((e) => {
      if (!set.has(e.lec)) return false;
      const s = entryStat(e, now);
      switch (filter) {
        case "unused": return !s.used;
        case "wrong": return s.wrong > 0;
        case "flagged": return flagged(e);
        case "guessed": return s.guess > 0;
        case "due": return s.due > 0;
        default: return true;
      }
    });
  }
  // Whole entries, in order, until at least n units are in.
  function takeUnits(list, n) {
    const out = [];
    let u = 0;
    for (const e of list) {
      if (u >= n) break;
      out.push(e);
      u += e._n;
    }
    return out;
  }
  const ids = (list) => list.map((e) => e.id);

  /* ------------------------------------------------------------ screens */
  // One block item = one screen: a plain question, a matching set, or one case part.
  function view(it) {
    const e = byId.get(it.e);
    if (e._t === "case") {
      const p = e.parts[it.p];
      return { e, t: p.type || (Array.isArray(p.a) ? "sata" : "sba"), q: p.q, options: p.options, a: p.a, why: p.why, img: p.img, alt: p.alt, part: it.p };
    }
    return { e, t: e._t, q: e.q, options: e.options, a: e.a, why: e.why, items: e.items, img: e.img, alt: e.alt, part: null };
  }
  const unitsOf = (it) => {
    const e = byId.get(it.e);
    return e._t === "case" ? [e._u[it.p]] : e._u;
  };
  function newItem(e, p) {
    const it = { e: e.id, p, pick: [], struck: [], done: false, locked: false, guess: false, t: 0 };
    const v = view(it);
    const idx = v.options.map((_, i) => i);
    if (v.t === "order") {
      let arr = shuffle(idx);
      for (let k = 0; k < 6 && idx.length > 1 && arr.every((x, i) => x === i); k++) arr = shuffle(idx);
      it.order = arr;
      it.touched = false;
    } else if (v.t === "match") {
      it.order = idx;
      it.sel = v.items.map(() => null);
    } else {
      it.order = shuffle(idx);
    }
    return it;
  }
  function answered(it) {
    const v = view(it);
    if (v.t === "order") return !!it.touched;
    if (v.t === "match") return (it.sel || []).some((x) => x !== null);
    return it.pick.length > 0;
  }
  function canCheck(it) {
    const v = view(it);
    if (v.t === "order") return true;
    if (v.t === "match") return (it.sel || []).every((x) => x !== null);
    if (v.t === "pick") return it.pick.length === v.a.length;
    return it.pick.length > 0;
  }
  const sameSet = (a, b) => a.length === b.length && a.slice().sort((x, y) => x - y).join() === b.slice().sort((x, y) => x - y).join();
  // One boolean per unit on the screen.
  function marks(it) {
    const v = view(it);
    if (v.t === "match") return [v.items.every((x, k) => (it.sel || [])[k] === x.a)];
    if (v.t === "order") return [it.order.every((x, i) => x === i)];
    if (v.t === "sata" || v.t === "pick") return [sameSet(it.pick, v.a)];
    return [it.pick.length === 1 && it.pick[0] === v.a];
  }
  const judge = (it) => marks(it).every(Boolean);
  const scoreOf = (items) => items.reduce((a, it) => { const m = marks(it); a.t += m.length; a.r += m.filter(Boolean).length; return a; }, { t: 0, r: 0 });

  function makeBlock(entryIds, mode, label) {
    const items = [];
    entryIds.forEach((id) => {
      const e = byId.get(id);
      if (!e) return;
      if (e._t === "case") e.parts.forEach((_, k) => items.push(newItem(e, k)));
      else items.push(newItem(e, null));
    });
    if (!items.length) return;
    const units = items.reduce((n, it) => n + unitsOf(it).length, 0);
    S.block = { v: 2, mode, label, items, cur: 0, start: Date.now(), elapsed: 0, limit: mode === "exam" ? units * EXAM_SECONDS : 0, submitted: false };
    save();
    if (location.hash === "#block") renderBlock();
    else location.hash = "block";
  }
  // "7", or "7a", "7b" for case parts; numbered by entry.
  function labels(items) {
    let n = 0, prev = null;
    return items.map((it) => {
      if (it.p === null || it.p === 0 || it.e !== prev) n++;
      prev = it.e;
      return it.p === null ? String(n) : n + PART[it.p];
    });
  }

  /* ------------------------------------------------------------ record */
  function record(uid, correct, guess) {
    const s = S.q[uid] || { n: 0, r: 0, box: 0 };
    s.n += 1;
    if (correct) s.r += 1;
    s.ok = correct;
    s.guess = !!guess && correct;
    s.last = Date.now();
    if (!correct || guess) s.box = 1;
    else s.box = Math.min((s.box || 0) + 1, BOX_DAYS.length - 1);
    s.due = s.last + BOX_DAYS[s.box] * DAY;
    S.q[uid] = s;
  }
  function recordItem(it) {
    const m = marks(it);
    unitsOf(it).forEach((uid, k) => record(uid, m[k], it.guess));
  }

  /* ------------------------------------------------------------ HOME */
  function renderHome(preLec) {
    stopTimer();
    if (preLec && lecById.has(preLec)) {
      const l = lecById.get(preLec);
      P.unit = l.unit;
      P.sel = [preLec];
      P.filter = lecStats(preLec).used >= lecStats(preLec).total ? "all" : P.filter;
      savePrefs();
    }
    const now = Date.now();
    let total = 0, used = 0, right = 0, due = 0, nflag = 0;
    BANK.forEach((e) => {
      e._u.forEach((id) => {
        total++;
        const s = stat(id);
        if (s && s.n) {
          used++;
          if (s.ok) right++;
          if (s.due && s.due <= now) due++;
        }
      });
      if (flagged(e)) nflag++;
    });

    const unitLecs = LECS.filter((l) => l.unit === P.unit);
    const weeks = [...new Set(unitLecs.map((l) => l.week))];
    const sel = new Set(P.sel.filter((id) => lecById.has(id)));
    const mock = mockUnits();
    const clin = clinicalSet();
    const clinUnit = (UNITS.find((u) => u.id === P.unit) || {}).label || "";
    const clinLeft = clin.reduce((n, e) => n + e._n - entryStat(e, now).used, 0);

    let h = "";
    if (S.block && !S.block.submitted) {
      const b = S.block;
      const doneN = b.items.filter((i) => i.done || answered(i)).length;
      h += `<div class="qb-resume"><div><strong>Block in progress</strong> · ${esc(b.label)} · ${doneN}/${b.items.length} answered</div>
        <div class="qb-resume-actions"><button class="qb-btn" data-act="resume">Resume</button><button class="qb-btn qb-btn-ghost" data-act="discard">Discard</button></div></div>`;
    }

    h += `<div class="qb-stats">
      <div class="qb-stat"><span class="qb-stat-num">${used}<small>/${total}</small></span><span class="qb-stat-label">answered</span></div>
      <div class="qb-stat"><span class="qb-stat-num ${used ? heat(pct(right, used), used).replace("qb-heat", "qb-ink") : ""}">${used ? pct(right, used) + "%" : "–"}</span><span class="qb-stat-label">correct (last try)</span></div>
      <div class="qb-stat"><span class="qb-stat-num">${due}</span><span class="qb-stat-label">due for review</span></div>
      <div class="qb-stat"><span class="qb-stat-num">${nflag}</span><span class="qb-stat-label">flagged</span></div>
    </div>`;

    h += `<div class="qb-quick">
      <button class="qb-quick-btn" data-act="due" ${due ? "" : "disabled"}><strong>Review what's due</strong><span>${due} question${due === 1 ? "" : "s"} you missed, guessed or haven't seen in a while</span></button>
      <button class="qb-quick-btn" data-act="weak" ${used ? "" : "disabled"}><strong>Hit my weak spots</strong><span>40 from your lowest-scoring lectures, unseen first</span></button>
      <button class="qb-quick-btn" data-act="clinical" ${clin.length ? "" : "disabled"}><strong>Clinical diseases: ${esc(clinUnit)}</strong><span>${unitCount(clin)} questions on diagnosis and treatment, ${clinLeft} not tried yet</span></button>
      <button class="qb-quick-btn" data-act="mock"><strong>Mock progress test</strong><span>100 questions across ${esc(mock.label)}, timed at ${EXAM_SECONDS} s each</span></button>
    </div>`;

    h += `<div class="qb-tabs" role="tablist">` + UNITS.map((u) => {
      const n = unitCount(BANK.filter((e) => (lecById.get(e.lec) || {}).unit === u.id));
      return `<button role="tab" class="qb-tab${u.id === P.unit ? " is-active" : ""}" data-unit="${u.id}" aria-selected="${u.id === P.unit}">${esc(u.label)} <span>${n}</span></button>`;
    }).join("") + `</div>`;

    h += `<div class="qb-layout"><div class="qb-tree">`;
    weeks.forEach((w) => {
      const wl = unitLecs.filter((l) => l.week === w);
      const st = wl.reduce((a, l) => { const s = lecStats(l.id); a.t += s.total; a.u += s.used; a.r += s.right; return a; }, { t: 0, u: 0, r: 0 });
      const allSel = wl.every((l) => sel.has(l.id) || !lecStats(l.id).total);
      h += `<section class="qb-week">
        <header class="qb-week-head">
          <label class="qb-check"><input type="checkbox" data-week="${w}" ${allSel && wl.some((l) => sel.has(l.id)) ? "checked" : ""}><span>Week ${w}</span></label>
          <span class="qb-week-meta">${st.t} Q · ${st.u} done${st.u ? ` · <b class="${heat(pct(st.r, st.u), st.u).replace("qb-heat", "qb-ink")}">${pct(st.r, st.u)}%</b>` : ""}</span>
          <button class="qb-mini" data-act="week" data-week="${w}" ${st.t ? "" : "disabled"}>Practise week</button>
        </header>
        <ul class="qb-lecs">`;
      wl.forEach((l) => {
        const s = lecStats(l.id);
        const p = pct(s.right, s.used);
        h += `<li class="qb-lec${s.total ? "" : " is-empty"}">
          <label class="qb-check"><input type="checkbox" data-lec="${l.id}" ${sel.has(l.id) ? "checked" : ""} ${s.total ? "" : "disabled"}>
            <span class="qb-lec-num">${esc(l.num)}</span><span class="qb-lec-title">${esc(l.title)}</span></label>
          <span class="qb-lec-bar" title="${s.used}/${s.total} answered"><i style="width:${pct(s.used, s.total)}%"></i></span>
          <span class="qb-chip ${heat(p, s.used)}" title="${s.used ? s.right + " of " + s.used + " right on the last try" : "not started"}">${s.used ? p + "%" : s.total + " Q"}</span>
          <button class="qb-mini" data-act="lec" data-lec="${l.id}" ${s.total ? "" : "disabled"} aria-label="Practise ${esc(l.title)}">▶</button>
        </li>`;
      });
      h += `</ul></section>`;
    });
    h += `</div>`;

    // builder
    const selIds = [...sel];
    const counts = {};
    ["unused", "all", "wrong", "guessed", "flagged", "due"].forEach((f) => { counts[f] = unitCount(pool(selIds, f)); });
    const avail = counts[P.filter] || 0;
    const n = Math.min(P.count, avail);
    h += `<aside class="qb-builder">
      <h2>Build a block</h2>
      <p class="qb-muted">${selIds.length ? `${selIds.length} lecture${selIds.length === 1 ? "" : "s"} selected` : "Tick lectures or whole weeks in the list."}</p>
      <div class="qb-field"><span class="qb-field-label">Questions</span>
        <div class="qb-seg qb-seg-wrap">
          ${[["unused", "Unused"], ["all", "All"], ["wrong", "Missed"], ["guessed", "Guessed"], ["flagged", "Flagged"], ["due", "Due"]].map(([f, t]) =>
            `<button class="qb-seg-btn${P.filter === f ? " is-on" : ""}" data-filter="${f}">${t} <span>${counts[f]}</span></button>`).join("")}
        </div></div>
      <div class="qb-field"><label class="qb-field-label" for="qb-count">How many</label>
        <div class="qb-count"><input type="range" id="qb-count" min="1" max="${Math.max(1, Math.min(150, avail))}" value="${Math.max(1, n)}" ${avail ? "" : "disabled"}><output>${n}</output></div></div>
      <div class="qb-field"><span class="qb-field-label">Mode</span>
        <div class="qb-seg">
          <button class="qb-seg-btn${P.mode === "tutor" ? " is-on" : ""}" data-mode="tutor">Tutor</button>
          <button class="qb-seg-btn${P.mode === "exam" ? " is-on" : ""}" data-mode="exam">Timed exam</button>
        </div>
        <p class="qb-muted qb-small">${P.mode === "tutor" ? "Marked as you go, with the full explanation." : `Nothing marked until you submit. ${EXAM_SECONDS} s a question, like the progress test.`}</p></div>
      <button class="qb-btn qb-btn-big" data-act="start" ${n ? "" : "disabled"}>Start ${n || ""} question${n === 1 ? "" : "s"}</button>
      <p class="qb-muted qb-small">Each case part counts as a question; a matching set counts as one. Neither is ever split.</p>
      ${selIds.length ? `<button class="qb-btn qb-btn-ghost qb-small" data-act="clear">Clear selection</button>` : ""}
      <div class="qb-search">
        <label class="qb-field-label" for="qb-q">Search the bank</label>
        <input id="qb-q" type="search" placeholder="e.g. denosumab, HELLP, 21-hydroxylase" autocomplete="off">
        <div class="qb-search-out" aria-live="polite"></div>
      </div>
      <details class="qb-data"><summary>Progress &amp; backup</summary>
        <p class="qb-muted qb-small">Saved automatically in this browser. Export a file to move it to another device.</p>
        <div class="qb-data-row"><button class="qb-btn qb-btn-ghost qb-small" data-act="export">Export</button>
        <label class="qb-btn qb-btn-ghost qb-small">Import<input type="file" accept="application/json" data-act="import" hidden></label>
        <button class="qb-btn qb-btn-ghost qb-small" data-act="reset">Reset all</button></div>
      </details>
    </aside></div>`;

    if (S.history.length) {
      h += `<h2 class="qb-h2">Recent blocks</h2><ul class="qb-history">` + S.history.slice(-8).reverse().map((b) =>
        `<li><span>${new Date(b.date).toLocaleDateString(undefined, { month: "short", day: "numeric" })}</span><span>${esc(b.label)}</span><span class="${heat(pct(b.right, b.total), b.total).replace("qb-heat", "qb-ink")}">${b.right}/${b.total} · ${pct(b.right, b.total)}%</span></li>`).join("") + `</ul>`;
    }

    root.innerHTML = h;
    bindHome();
  }

  function bindHome() {
    root.querySelectorAll("[data-unit]").forEach((b) => b.addEventListener("click", () => { P.unit = b.dataset.unit; savePrefs(); renderHome(); }));
    root.querySelectorAll("input[data-lec]").forEach((c) => c.addEventListener("change", () => {
      const set = new Set(P.sel);
      c.checked ? set.add(c.dataset.lec) : set.delete(c.dataset.lec);
      P.sel = [...set]; savePrefs(); renderHome();
    }));
    root.querySelectorAll("input[data-week]").forEach((c) => c.addEventListener("change", () => {
      const w = +c.dataset.week;
      const lecIds = LECS.filter((l) => l.unit === P.unit && l.week === w && lecStats(l.id).total).map((l) => l.id);
      const set = new Set(P.sel);
      lecIds.forEach((id) => (c.checked ? set.add(id) : set.delete(id)));
      P.sel = [...set]; savePrefs(); renderHome();
    }));
    root.querySelectorAll("[data-filter]").forEach((b) => b.addEventListener("click", () => { P.filter = b.dataset.filter; savePrefs(); renderHome(); }));
    root.querySelectorAll("[data-mode]").forEach((b) => b.addEventListener("click", () => { P.mode = b.dataset.mode; savePrefs(); renderHome(); }));
    const range = root.querySelector("#qb-count");
    if (range) {
      range.addEventListener("input", () => {
        range.nextElementSibling.textContent = range.value;
        const btn = root.querySelector('[data-act="start"]');
        btn.textContent = `Start ${range.value} question${range.value === "1" ? "" : "s"}`;
      });
      range.addEventListener("change", () => { P.count = +range.value; savePrefs(); });
    }
    const search = root.querySelector("#qb-q");
    if (search) search.addEventListener("input", () => runSearch(search.value));

    root.querySelectorAll("[data-act]").forEach((el) => {
      if (el.tagName === "INPUT") {
        el.addEventListener("change", () => importFile(el.files[0]));
        return;
      }
      el.addEventListener("click", () => homeAction(el.dataset.act, el));
    });
  }

  // Entries tagged set: "clinical" (qbank/data/clinical/) for the unit tab you're on.
  function clinicalSet() {
    return BANK.filter((e) => e.set === "clinical" && (lecById.get(e.lec) || {}).unit === P.unit);
  }

  // The mock follows the unit tab you're on: Endo + Repro, or MSK + Neuro.
  function mockUnits() {
    const later = ["musculoskeletal", "neurology"];
    return later.includes(P.unit)
      ? { units: later, label: "MSK + Neuro" }
      : { units: ["endocrinology", "female-reproductive"], label: "Endo + Repro" };
  }

  function homeAction(act, el) {
    if (act === "resume") { location.hash = "block"; return; }
    if (act === "discard") { if (confirm("Discard the block in progress? Answers you already submitted stay saved.")) { S.block = null; save(); renderHome(); } return; }
    if (act === "clear") { P.sel = []; savePrefs(); renderHome(); return; }
    if (act === "start") {
      const range = root.querySelector("#qb-count");
      const n = range ? +range.value : P.count;
      P.count = n; savePrefs();
      const list = takeUnits(shuffle(pool(P.sel, P.filter)), n);
      if (list.length) makeBlock(ids(list), P.mode, blockLabel(P.sel));
      return;
    }
    if (act === "lec") {
      const id = el.dataset.lec;
      let list = pool([id], "unused");
      if (!list.length) list = pool([id], "all");
      makeBlock(ids(shuffle(list)), "tutor", lecLabel(lecById.get(id)));
      return;
    }
    if (act === "week") {
      const w = +el.dataset.week;
      const lecIds = LECS.filter((l) => l.unit === P.unit && l.week === w).map((l) => l.id);
      let list = pool(lecIds, "unused");
      if (!list.length) list = pool(lecIds, "all");
      makeBlock(ids(takeUnits(shuffle(list), 40)), "tutor", "Week " + w);
      return;
    }
    if (act === "due") {
      const now = Date.now();
      const list = BANK.map((e) => ({ e, s: entryStat(e, now) })).filter((x) => x.s.due > 0)
        .sort((a, b) => (a.s.box - b.s.box) || (a.s.next - b.s.next)).map((x) => x.e);
      makeBlock(ids(takeUnits(list, 50)), "tutor", "Due review");
      return;
    }
    if (act === "weak") {
      const ranked = LECS.map((l) => ({ l, s: lecStats(l.id) })).filter((x) => x.s.used >= 3)
        .sort((a, b) => pct(a.s.right, a.s.used) - pct(b.s.right, b.s.used)).slice(0, 6);
      if (!ranked.length) return;
      const lecIds = ranked.map((x) => x.l.id);
      let list = shuffle(pool(lecIds, "unused"));
      if (unitCount(list) < 40) list = list.concat(shuffle(pool(lecIds, "wrong")).filter((e) => !list.includes(e)));
      if (unitCount(list) < 40) list = list.concat(shuffle(pool(lecIds, "all")).filter((e) => !list.includes(e)));
      makeBlock(ids(takeUnits(list, 40)), "tutor", "Weak spots: " + ranked.map((x) => x.l.num).join(", "));
      return;
    }
    if (act === "clinical") {
      // Unseen first, then missed, then the rest.
      const now = Date.now();
      const rank = (e) => { const s = entryStat(e, now); return s.used < e._n ? 0 : s.wrong ? 1 : 2; };
      const list = shuffle(clinicalSet()).sort((a, b) => rank(a) - rank(b));
      makeBlock(ids(takeUnits(list, 20)), "tutor", "Clinical diseases · " + (UNITS.find((u) => u.id === P.unit) || {}).label);
      return;
    }
    if (act === "mock") {
      const m = mockUnits();
      const picked = [];
      m.units.forEach((u) => {
        const lecIds = LECS.filter((l) => l.unit === u).map((l) => l.id);
        const unused = shuffle(pool(lecIds, "unused"));
        const rest = shuffle(pool(lecIds, "all")).filter((e) => !unused.includes(e));
        takeUnits(unused.concat(rest), 50).forEach((e) => picked.push(e.id));
      });
      makeBlock(shuffle(picked), "exam", "Mock progress test · " + m.label);
      return;
    }
    if (act === "export") {
      const blob = new Blob([JSON.stringify({ app: "pom2-qbank", v: 1, saved: new Date().toISOString(), data: S })], { type: "application/json" });
      const a = document.createElement("a");
      a.href = URL.createObjectURL(blob);
      a.download = "pom2-qbank-progress-" + new Date().toISOString().slice(0, 10) + ".json";
      document.body.appendChild(a); a.click(); a.remove();
      return;
    }
    if (act === "reset") {
      if (confirm("Erase every answer, flag and block history in this browser? Export first if you might want it back.")) {
        S.q = {}; S.history = []; S.block = null; save(); renderHome();
      }
    }
  }

  function importFile(file) {
    if (!file) return;
    const r = new FileReader();
    r.onload = () => {
      try {
        const j = JSON.parse(r.result);
        if (!j || j.app !== "pom2-qbank" || !j.data || !j.data.q) throw new Error("not a qbank file");
        migrate(j.data);
        S.q = j.data.q; S.history = j.data.history || []; S.mv = j.data.mv; S.block = upgradeBlock(j.data.block || null);
        save(); renderHome();
      } catch (e) {
        alert("That file isn't a POM2 qbank export.");
      }
    };
    r.readAsText(file);
  }

  function blockLabel(lecIds) {
    if (lecIds.length === 1) return lecLabel(lecById.get(lecIds[0]));
    const weeks = [...new Set(lecIds.map((id) => (lecById.get(id) || {}).week))].sort((a, b) => a - b);
    return (weeks.length === 1 ? "Week " + weeks[0] : "Weeks " + weeks.join(", ")) + ` · ${lecIds.length} lectures`;
  }

  function entryText(e) {
    const bits = [e.q, e.stem, e.why, e.wrap].concat(e.options || []);
    (e.parts || []).forEach((p) => bits.push(p.q, p.add, p.why, ...(p.options || [])));
    (e.items || []).forEach((x) => bits.push(x.q, x.why));
    return strip(bits.filter(Boolean).join(" ")).toLowerCase();
  }
  const firstLine = (e) => strip(e.stem || e.q);
  function runSearch(text) {
    const out = root.querySelector(".qb-search-out");
    const t = text.trim().toLowerCase();
    if (t.length < 3) { out.innerHTML = ""; return; }
    const hits = BANK.filter((e) => entryText(e).includes(t));
    if (!hits.length) { out.innerHTML = `<p class="qb-muted qb-small">No questions mention “${esc(text)}”.</p>`; return; }
    const n = unitCount(takeUnits(hits, 60));
    out.innerHTML = `<p class="qb-small"><b>${unitCount(hits)}</b> question${unitCount(hits) === 1 ? "" : "s"} · <button class="qb-link" data-search-start>Practise ${n}</button></p>
      <ul class="qb-search-list">${hits.slice(0, 6).map((e) => `<li><span class="qb-lec-num">${esc((lecById.get(e.lec) || {}).num || "")}</span> ${esc(firstLine(e).slice(0, 110))}…</li>`).join("")}</ul>`;
    out.querySelector("[data-search-start]").addEventListener("click", () => makeBlock(ids(takeUnits(shuffle(hits), 60)), "tutor", `Search: “${text.trim()}”`));
  }

  /* ------------------------------------------------------------ BLOCK */
  let timer = null;
  let tick = 0;
  function stopTimer() {
    if (timer) clearInterval(timer);
    timer = null;
  }
  function startTimer() {
    stopTimer();
    tick = Date.now();
    timer = setInterval(() => {
      const b = S.block;
      if (!b) return stopTimer();
      const now = Date.now();
      const dt = (now - tick) / 1000;
      tick = now;
      b.elapsed += dt;
      const it = b.items[b.cur];
      if (it && !it.done) it.t += dt;
      const el = root.querySelector(".qb-timer");
      if (el) {
        if (b.mode === "exam") {
          const left = b.limit - b.elapsed;
          el.textContent = fmtTime(left) + " left";
          el.classList.toggle("is-low", left < 300);
          if (left <= 0) { submitBlock(true); return; }
        } else {
          el.textContent = fmtTime(b.elapsed);
        }
      }
      if (Math.round(b.elapsed) % 10 === 0) save();
    }, 1000);
  }

  const revealed = (b, it) => it.done && (b.mode === "tutor" || b.submitted);
  const frozen = (b, it) => revealed(b, it) || it.locked || b.submitted;

  function renderSource(src) {
    if (!src) return "POM2 original";
    if (src.list && src.list.length) {
      return esc(src.t) + ": " + src.list.map((s) => (s.u ? `<a href="${esc(s.u)}" target="_blank" rel="noopener">${esc(s.label)}</a>` : esc(s.label))).join(", ");
    }
    return src.u ? `<a href="${esc(src.u)}" target="_blank" rel="noopener">${esc(src.t)}</a>` : esc(src.t);
  }
  const fig = (img, alt) => (img ? `<figure class="qb-fig"><img src="${esc(rel(img))}" alt="${esc(alt || "")}" loading="lazy"></figure>` : "");

  function renderChoice(b, it, v) {
    const show = revealed(b, it);
    const lock = frozen(b, it);
    const want = Array.isArray(v.a) ? v.a : [v.a];
    let h = "";
    if (v.t === "sata") h += `<p class="qb-multi">Select all that apply.</p>`;
    if (v.t === "pick") h += `<p class="qb-multi">Choose ${v.a.length}. <span class="qb-muted">${it.pick.length} of ${v.a.length} chosen</span></p>`;
    h += `<div class="qb-opts" role="${v.t === "sba" ? "radiogroup" : "group"}">`;
    it.order.forEach((k, i) => {
      const picked = it.pick.includes(k);
      let cls = picked ? " is-picked" : "";
      if (it.struck.includes(k)) cls += " is-struck";
      if (show) {
        if (want.includes(k)) cls += " is-right";
        else if (picked) cls += " is-wrong";
      }
      h += `<button class="qb-opt${cls}" data-k="${k}" ${lock ? "disabled" : ""} role="${v.t === "sba" ? "radio" : "checkbox"}" aria-checked="${picked}">
        <span class="qb-opt-key">${LETTERS[i]}</span><span class="qb-opt-text">${v.options[k]}</span></button>`;
    });
    return h + `</div>`;
  }

  function renderOrder(b, it, v) {
    const show = revealed(b, it);
    const lock = frozen(b, it);
    let h = `<p class="qb-multi">Put these in order, first step at the top.</p><ol class="qb-order">`;
    it.order.forEach((k, pos) => {
      const cls = show ? (k === pos ? " is-right" : " is-wrong") : "";
      h += `<li class="qb-order-row${cls}"><span class="qb-opt-key">${pos + 1}</span><span class="qb-opt-text">${v.options[k]}</span>
        ${lock ? "" : `<span class="qb-order-btns"><button class="qb-order-btn" data-mv="${pos}" data-dir="-1" ${pos === 0 ? "disabled" : ""} aria-label="Move up">↑</button><button class="qb-order-btn" data-mv="${pos}" data-dir="1" ${pos === it.order.length - 1 ? "disabled" : ""} aria-label="Move down">↓</button></span>`}
        ${show && k !== pos ? `<span class="qb-order-fix">belongs at ${k + 1}</span>` : ""}</li>`;
    });
    h += `</ol>`;
    if (show && !judge(it)) {
      h += `<div class="qb-order-key"><b>Right order:</b><ol>${v.options.map((o) => `<li>${o}</li>`).join("")}</ol></div>`;
    }
    return h;
  }

  function renderMatch(b, it, v) {
    const show = revealed(b, it);
    const lock = frozen(b, it);
    let h = `<p class="qb-multi">Pick the best option for each one. Each option may be used once, more than once, or not at all.</p>
      <ol class="qb-match-opts">${v.options.map((o, i) => `<li><span class="qb-opt-key">${LETTERS[i]}</span><span>${o}</span></li>`).join("")}</ol>
      <ol class="qb-match-items">`;
    v.items.forEach((x, k) => {
      const s = it.sel[k];
      const cls = show ? (s === x.a ? " is-right" : " is-wrong") : "";
      h += `<li class="qb-match-item${cls}">
        <div class="qb-match-q">${x.q}</div>
        <select class="qb-match-sel" data-sel="${k}" ${lock ? "disabled" : ""} aria-label="Answer for item ${k + 1}">
          <option value="">Choose…</option>
          ${v.options.map((o, i) => `<option value="${i}" ${s === i ? "selected" : ""}>${LETTERS[i]}. ${esc(strip(o))}</option>`).join("")}
        </select>
        ${show && s !== x.a ? `<div class="qb-match-key">Answer: <b>${LETTERS[x.a]}</b> · ${v.options[x.a]}</div>` : ""}
        ${show && x.why ? `<div class="qb-match-why">${x.why}</div>` : ""}
      </li>`;
    });
    return h + `</ol>`;
  }

  function renderBlock() {
    const b = S.block;
    if (!b) { location.hash = "home"; return; }
    if (b.submitted && b.mode === "exam" && !b.review) { location.hash = "results"; return; }
    const it = b.items[b.cur];
    if (!it || !byId.has(it.e)) { b.items.splice(b.cur, 1); if (!b.items.length) { S.block = null; save(); location.hash = "home"; return; } b.cur = Math.min(b.cur, b.items.length - 1); save(); return renderBlock(); }
    const v = view(it);
    const e = v.e;
    const l = lecById.get(e.lec);
    const show = revealed(b, it);
    const labs = labels(b.items);

    let h = `<div class="qb-bar">
      <button class="qb-btn qb-btn-ghost qb-small" data-b="home">← Bank</button>
      <span class="qb-bar-title">${esc(b.label)}</span>
      <span class="qb-timer">${b.mode === "exam" ? fmtTime(b.limit - b.elapsed) + " left" : fmtTime(b.elapsed)}</span>
      <button class="qb-btn qb-btn-ghost qb-small" data-b="grid" aria-expanded="false">Q ${labs[b.cur]} of ${labs.length ? labs[labs.length - 1].replace(/[a-h]$/, "") : 0} ▾</button>
      ${b.submitted ? `<button class="qb-btn qb-small" data-b="results">Results</button>` : `<button class="qb-btn qb-small" data-b="end">${b.mode === "exam" ? "Submit block" : "End block"}</button>`}
    </div>
    <div class="qb-grid" hidden>${b.items.map((x, i) => {
      let cls = "";
      if (revealed(b, x)) cls = judge(x) ? "is-right" : "is-wrong";
      else if (answered(x)) cls = "is-answered";
      return `<button class="qb-grid-cell ${cls}${i === b.cur ? " is-cur" : ""}${flagged(byId.get(x.e)) ? " is-flag" : ""}" data-go="${i}">${labs[i]}</button>`;
    }).join("")}</div>
    <div class="qb-track"><i style="width:${pct(b.items.filter((x) => x.done || (b.mode === "exam" && answered(x))).length, b.items.length)}%"></i></div>`;

    const isCase = e._t === "case";
    h += `<article class="qb-card">
      <div class="qb-card-top">
        <span class="qb-tag">${esc(l ? "Week " + l.week + " · " + lecLabel(l) : e.lec)}</span>
        <button class="qb-flag${flagged(e) ? " is-on" : ""}" data-b="flag" title="Flag (F)">⚑ ${flagged(e) ? "Flagged" : "Flag"}</button>
      </div>`;
    if (isCase) {
      const adds = e.parts.slice(0, it.p + 1).map((p) => p.add).filter(Boolean);
      h += `<section class="qb-case">
        <div class="qb-case-head"><span>Case</span><span class="qb-case-step">Part ${it.p + 1} of ${e.parts.length}</span></div>
        <div class="qb-case-stem">${e.stem}</div>
        ${fig(e.img, e.alt)}
        ${adds.map((a) => `<div class="qb-case-add">${a}</div>`).join("")}
      </section>`;
    }
    if (e._t === "match") h += `<div class="qb-kind">Matching · ${e.items.length} to match</div>`;
    h += `<div class="qb-stem">${v.q}</div>${fig(v.img, v.alt)}`;
    if (b.msg) { h += `<p class="qb-warn" role="alert">${esc(b.msg)}</p>`; b.msg = null; }
    if (v.t === "order") h += renderOrder(b, it, v);
    else if (v.t === "match") h += renderMatch(b, it, v);
    else h += renderChoice(b, it, v);

    const next = b.cur < b.items.length - 1;
    const nextLabel = next ? (b.items[b.cur + 1].e === it.e ? "Next part" : "Next") : (b.submitted ? "See results" : "See results");
    if (!show) {
      const lockedNote = it.locked && !b.submitted ? `<span class="qb-muted qb-small">Locked: you've moved on in this case.</span>` : "";
      h += `<div class="qb-actions">
        ${it.locked || b.submitted ? lockedNote : `<label class="qb-guess"><input type="checkbox" data-b="guess" ${it.guess ? "checked" : ""}> I'm guessing <kbd>G</kbd></label>`}
        <span class="qb-spacer"></span>
        ${b.cur > 0 ? `<button class="qb-btn qb-btn-ghost" data-b="prev">← Back</button>` : ""}
        ${b.mode === "tutor"
          ? `<button class="qb-btn" data-b="check" ${canCheck(it) && !it.done ? "" : "disabled"}>Check <kbd>↵</kbd></button>`
          : `<button class="qb-btn" data-b="next">${next ? nextLabel + " →" : "Review &amp; submit"}</button>`}
      </div>
      <p class="qb-hint">${v.t === "match" ? "Choose an option for every item, then check." : v.t === "order" ? "Use the arrows to move a step up or down." : `Keys: <kbd>A</kbd>–<kbd>E</kbd> pick · right-click an option to cross it out`} · <kbd>F</kbd> flag · <kbd>←</kbd><kbd>→</kbd> move${isCase ? " · a case part locks once you go on to the next part" : ""}</p>`;
    } else {
      const m = marks(it);
      const r = m.filter(Boolean).length;
      const ok = r === m.length;
      const lastPart = isCase && it.p === e.parts.length - 1;
      let verdict;
      if (e._t === "match") { const n = v.items.filter((x, k) => it.sel[k] === x.a).length; verdict = ok ? "Right: all " + n + " matched." : `Not quite: ${n} of ${v.items.length} matched.`; }
      else if (ok) verdict = it.guess ? "Right, but you guessed: it'll come back tomorrow." : "Right.";
      else if (!answered(it)) verdict = "Not answered.";
      else if (v.t === "pick") verdict = `Not quite: ${it.pick.filter((k) => v.a.includes(k)).length} of ${v.a.length} picks right.`;
      else verdict = "Not quite.";
      const lecHref = l && l.href ? rel(l.href) + (e.ref || "") : null;
      h += `<div class="qb-why ${ok ? "is-right" : "is-wrong"}">
        <div class="qb-verdict">${verdict} <span class="qb-time">${fmtTime(it.t)}</span></div>
        <div class="qb-why-body">${v.why || ""}</div>
        ${lastPart && e.wrap ? `<div class="qb-case-wrap"><b>The case in one line:</b> ${e.wrap}</div>` : ""}
        <div class="qb-why-foot">
          ${lecHref ? `<a class="qb-lec-link" href="${esc(lecHref)}" target="_blank" rel="noopener">Review ${esc(lecLabel(l))} →</a>` : `<span class="qb-muted">${esc(lecLabel(l))}</span>`}
          <span class="qb-src">Source: ${renderSource(e.src)}</span>
        </div>
      </div>
      <div class="qb-actions"><span class="qb-spacer"></span>
        ${b.cur > 0 ? `<button class="qb-btn qb-btn-ghost" data-b="prev">← Back</button>` : ""}
        ${next ? `<button class="qb-btn" data-b="next">${nextLabel} <kbd>↵</kbd></button>` : `<button class="qb-btn" data-b="${b.submitted ? "results" : "end"}">See results</button>`}
      </div>`;
    }
    h += `</article>`;
    root.innerHTML = h;
    bindBlock();
    if (!b.submitted) startTimer(); else stopTimer();
  }

  function bindBlock() {
    const b = S.block;
    const it = b.items[b.cur];
    root.querySelectorAll(".qb-opt").forEach((o) => {
      o.addEventListener("click", () => pick(+o.dataset.k));
      o.addEventListener("contextmenu", (e) => { e.preventDefault(); strike(+o.dataset.k); });
    });
    root.querySelectorAll("[data-mv]").forEach((btn) => btn.addEventListener("click", () => move(+btn.dataset.mv, +btn.dataset.dir)));
    root.querySelectorAll("[data-sel]").forEach((s) => s.addEventListener("change", () => {
      if (frozen(b, it)) return;
      it.sel[+s.dataset.sel] = s.value === "" ? null : +s.value;
      save(); renderBlock();
    }));
    root.querySelectorAll("[data-go]").forEach((g) => g.addEventListener("click", () => go(+g.dataset.go)));
    root.querySelectorAll("[data-b]").forEach((el) => {
      const act = el.dataset.b;
      if (act === "guess") { el.addEventListener("change", () => { it.guess = el.checked; save(); }); return; }
      el.addEventListener("click", () => blockAction(act, el));
    });
  }

  function blockAction(act, el) {
    const b = S.block;
    const it = b.items[b.cur];
    if (act === "home") { save(); location.hash = "home"; return; }
    if (act === "grid") {
      const g = root.querySelector(".qb-grid");
      g.hidden = !g.hidden;
      if (el) el.setAttribute("aria-expanded", String(!g.hidden));
      return;
    }
    if (act === "flag") {
      const s = S.q[it.e] || (S.q[it.e] = { n: 0, r: 0, box: 0 });
      s.flag = !s.flag;
      save(); renderBlock(); return;
    }
    if (act === "check") return check();
    if (act === "next") return go(b.cur + 1);
    if (act === "prev") return go(b.cur - 1);
    if (act === "end") return submitBlock(false);
    if (act === "results") { location.hash = "results"; }
  }

  function pick(k) {
    const b = S.block;
    const it = b.items[b.cur];
    if (frozen(b, it)) return;
    const v = view(it);
    if (v.t === "order" || v.t === "match") return;
    if (v.t === "sba") {
      it.pick = [k];
    } else if (it.pick.includes(k)) {
      it.pick = it.pick.filter((x) => x !== k);
    } else {
      if (v.t === "pick" && it.pick.length >= v.a.length) { b.msg = `You can choose ${v.a.length}. Unpick one first.`; return renderBlock(); }
      it.pick = it.pick.concat(k);
    }
    it.struck = it.struck.filter((x) => x !== k);
    save();
    renderBlock();
  }

  function strike(k) {
    const b = S.block;
    const it = b.items[b.cur];
    if (frozen(b, it)) return;
    it.struck = it.struck.includes(k) ? it.struck.filter((x) => x !== k) : it.struck.concat(k);
    if (it.struck.includes(k)) it.pick = it.pick.filter((x) => x !== k);
    save();
    renderBlock();
  }

  function move(pos, dir) {
    const b = S.block;
    const it = b.items[b.cur];
    if (frozen(b, it)) return;
    const to = pos + dir;
    if (to < 0 || to >= it.order.length) return;
    [it.order[pos], it.order[to]] = [it.order[to], it.order[pos]];
    it.touched = true;
    save();
    renderBlock();
  }

  function check() {
    const b = S.block;
    const it = b.items[b.cur];
    if (it.done || b.mode !== "tutor" || !canCheck(it)) return;
    it.done = true;
    it.locked = true;
    recordItem(it);
    save();
    renderBlock();
    const why = root.querySelector(".qb-why");
    if (why && why.getBoundingClientRect().top > window.innerHeight * 0.7) why.scrollIntoView({ behavior: "smooth", block: "nearest" });
  }

  // Entering a later part of a case: the earlier parts must be checked (tutor)
  // or answered (exam), and they lock. Returns a message if not allowed.
  function enterCasePart(i) {
    const b = S.block;
    const target = b.items[i];
    if (b.submitted || target.p === null || target.p === 0) return null;
    const earlier = b.items.filter((x, j) => j < i && x.e === target.e && x.p < target.p);
    if (b.mode === "tutor") {
      if (earlier.some((x) => !x.done)) return "Check this part first: the next part of the case can give the answer away.";
      return null;
    }
    if (earlier.some((x) => !answered(x))) return "Answer this part first: the next part of the case can give the answer away, so it locks once you move on.";
    earlier.forEach((x) => { x.locked = true; });
    return null;
  }

  function go(i) {
    const b = S.block;
    if (i < 0) return;
    if (i >= b.items.length) {
      if (b.mode === "exam" && !b.submitted) return submitBlock(false);
      if (b.submitted) { location.hash = "results"; return; }
      if (b.items.every((x) => x.done)) return submitBlock(false);
      return;
    }
    const msg = enterCasePart(i);
    if (msg) { b.msg = msg; return renderBlock(); }
    b.cur = i;
    save();
    renderBlock();
    window.scrollTo({ top: root.offsetTop - 12, behavior: "auto" });
  }

  function submitBlock(timeUp) {
    const b = S.block;
    if (b.submitted) { location.hash = "results"; return; }
    const unanswered = b.items.filter((x) => !(x.done || (b.mode === "exam" && answered(x)))).length;
    if (!timeUp && unanswered) {
      const msg = b.mode === "exam"
        ? `${unanswered} question${unanswered === 1 ? " is" : "s are"} unanswered and will be marked wrong. Submit anyway?`
        : `End the block? The ${unanswered} question${unanswered === 1 ? "" : "s"} you haven't checked won't count.`;
      if (!confirm(msg)) return;
    }
    if (b.mode === "exam") {
      b.items.forEach((x) => {
        x.done = true;
        x.locked = true;
        recordItem(x);
      });
    } else {
      b.items = b.items.filter((x) => x.done);
      b.cur = 0;
    }
    b.submitted = true;
    stopTimer();
    const sc = scoreOf(b.items);
    if (b.items.length) S.history.push({ date: Date.now(), label: b.label, total: sc.t, right: sc.r, mode: b.mode, secs: Math.round(b.elapsed) });
    if (S.history.length > 60) S.history = S.history.slice(-60);
    save();
    location.hash = b.items.length ? "results" : "home";
  }

  /* ------------------------------------------------------------ RESULTS */
  function renderResults() {
    stopTimer();
    const b = S.block;
    if (!b || !b.submitted) { location.hash = b ? "block" : "home"; return; }
    const sc = scoreOf(b.items);
    const total = sc.t;
    const right = sc.r;
    const guessed = b.items.filter((x) => x.guess && judge(x)).reduce((n, x) => n + marks(x).length, 0);
    const p = pct(right, total);
    const per = new Map();
    b.items.forEach((x) => {
      const e = byId.get(x.e);
      if (!per.has(e.lec)) per.set(e.lec, { t: 0, r: 0 });
      const s = per.get(e.lec);
      const m = marks(x);
      s.t += m.length;
      s.r += m.filter(Boolean).length;
    });
    const rows = [...per.entries()].map(([id, s]) => ({ l: lecById.get(id), s })).sort((a, c) => pct(a.s.r, a.s.t) - pct(c.s.r, c.s.t));
    const labs = labels(b.items);
    const missed = [...new Set(b.items.filter((x) => !judge(x)).map((x) => x.e))];

    let h = `<div class="qb-bar"><button class="qb-btn qb-btn-ghost qb-small" data-r="home">← Bank</button><span class="qb-bar-title">${esc(b.label)}</span></div>
    <div class="qb-score">
      <div class="qb-ring ${heat(p, total).replace("qb-heat", "qb-ring")}" style="--p:${p}"><span>${p}%</span></div>
      <div>
        <h2>${right} of ${total} right</h2>
        <p>${p >= 70 ? "Above the 70% progress test pass mark." : "Below the 70% progress test pass mark: the lectures at the top of the list are where to look."}</p>
        <p class="qb-muted qb-small">${fmtTime(b.elapsed)} total · ${fmtTime(b.elapsed / Math.max(1, total))} a question${guessed ? ` · ${guessed} right by guessing (they'll come back tomorrow)` : ""}</p>
        <div class="qb-res-actions">
          <button class="qb-btn" data-r="review">Review answers</button>
          ${missed.length ? `<button class="qb-btn qb-btn-ghost" data-r="misses">Redo my misses</button>` : ""}
        </div>
      </div>
    </div>
    <h2 class="qb-h2">By lecture</h2>
    <table class="qb-table"><tbody>${rows.map(({ l, s }) => `<tr><td>${esc(l ? l.num : "")}</td><td>${l && l.href ? `<a href="${esc(rel(l.href))}" target="_blank" rel="noopener">${esc(l.title)}</a>` : esc(l ? l.title : "")}</td>
      <td class="qb-num">${s.r}/${s.t}</td><td class="qb-bar-cell"><span class="qb-lec-bar"><i class="${heat(pct(s.r, s.t), s.t)}" style="width:${pct(s.r, s.t)}%"></i></span></td></tr>`).join("")}</tbody></table>
    <h2 class="qb-h2">Every question</h2>
    <ol class="qb-res-list">${b.items.map((x, i) => {
      const v = view(x);
      const m = marks(x);
      const ok = m.every(Boolean);
      const mark = m.length > 1 ? `${m.filter(Boolean).length}/${m.length}` : ok ? "✓" : "✗";
      const lead = v.e._t === "case" ? (x.p === 0 ? strip(v.e.stem) + " · " : "") + strip(v.q) : strip(v.q);
      return `<li class="${ok ? "is-right" : "is-wrong"}"><button class="qb-link" data-open="${i}"><span class="qb-res-mark">${labs[i]} ${mark}</span> ${esc(lead.slice(0, 140))}${lead.length > 140 ? "…" : ""}</button></li>`;
    }).join("")}</ol>`;
    root.innerHTML = h;
    root.querySelectorAll("[data-r]").forEach((el) => el.addEventListener("click", () => {
      const a = el.dataset.r;
      if (a === "home") { location.hash = "home"; return; }
      if (a === "review") { b.review = true; b.cur = 0; save(); location.hash = "block"; renderBlock(); return; }
      if (a === "misses") makeBlock(shuffle(missed), "tutor", "Misses · " + b.label);
    }));
    root.querySelectorAll("[data-open]").forEach((el) => el.addEventListener("click", () => {
      b.review = true; b.cur = +el.dataset.open; save(); location.hash = "block"; renderBlock();
    }));
  }

  /* ------------------------------------------------------------ keys */
  document.addEventListener("keydown", (e) => {
    if (location.hash.replace("#", "") !== "block" || !S.block) return;
    if (e.target.matches("input[type=search], input[type=text], textarea, select")) return;
    if (e.metaKey || e.ctrlKey || e.altKey) return;
    const b = S.block;
    const it = b.items[b.cur];
    if (!it || !byId.has(it.e)) return;
    const v = view(it);
    const key = e.key.toLowerCase();
    const letters = "abcdefgh";
    const choice = v.t !== "order" && v.t !== "match";
    if (choice && !frozen(b, it) && (letters.includes(key) || /^[1-8]$/.test(key)) && key.length === 1) {
      const idx = letters.includes(key) ? letters.indexOf(key) : +key - 1;
      if (idx < it.order.length) { e.preventDefault(); pick(it.order[idx]); }
      return;
    }
    if (key === "enter") {
      e.preventDefault();
      if (b.mode === "tutor" && !it.done && !b.submitted) return check();
      return go(b.cur + 1);
    }
    if (key === "arrowright") return go(b.cur + 1);
    if (key === "arrowleft") return go(b.cur - 1);
    if (key === "f") return blockAction("flag");
    if (key === "g" && !frozen(b, it)) { it.guess = !it.guess; save(); renderBlock(); }
  });

  /* ------------------------------------------------------------ router */
  function route() {
    const h = location.hash.replace("#", "");
    if (h === "block") return renderBlock();
    if (h === "results") return renderResults();
    if (h.startsWith("lec=")) return renderHome(decodeURIComponent(h.slice(4)));
    return renderHome();
  }
  window.addEventListener("hashchange", route);
  window.addEventListener("beforeunload", save);
  route();
})();
