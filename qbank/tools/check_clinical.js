#!/usr/bin/env node
/* Check the clinical disease set (qbank/data/clinical/*.js):  node qbank/tools/check_clinical.js
   Loads the bank exactly as qbank/index.html does, then checks keys, refs, ids and answer-length cues. */
const fs = require("fs"), path = require("path"), vm = require("vm");
const ROOT = path.join(__dirname, "..", "..");
const ctx = {}; ctx.window = ctx; vm.createContext(ctx);
const html = fs.readFileSync(path.join(ROOT, "qbank/index.html"), "utf8");
for (const m of html.matchAll(/<script src="(data\/[^"?]+)/g)) vm.runInContext(fs.readFileSync(path.join(ROOT, "qbank", m[1]), "utf8"), ctx, { filename: m[1] });
const lecs = new Map(ctx.QB_LECTURES.map((l) => [l.id, l])), errors = [], seen = new Set(), stats = {};
const text = (s) => String(s || "").replace(/<[^>]+>/g, "").replace(/\s+/g, " ").trim();
const count = (e) => (e.parts ? e.parts.length : 1);
for (const e of ctx.QB) { if (seen.has(e.id)) errors.push(e.id + ": duplicate id"); seen.add(e.id); }
for (const e of ctx.QB.filter((x) => x.set === "clinical")) {
  const bad = (m) => errors.push(e.id + ": " + m), l = lecs.get(e.lec);
  if (!l) { bad("unknown lecture " + e.lec); continue; }
  if (e.ref && (!l.href || !fs.readFileSync(path.join(ROOT, l.href), "utf8").includes(`id="${e.ref.slice(1)}"`))) bad(`ref ${e.ref} not on the lecture page`);
  const s = (stats[l.unit] = stats[l.unit] || { units: 0, sba: 0, longest: 0 });
  s.units += count(e);
  for (const q of e.parts || [e]) {
    const t = q.type || "sba", n = q.options.length;
    if (new Set(q.options.map((o) => text(o).toLowerCase())).size !== n) bad("duplicate options");
    if (t === "match") {
      for (const it of q.items) { if (!(it.a >= 0 && it.a < n)) bad("item key out of range"); if (!text(it.why)) bad("item has no why"); }
    } else if (t !== "order") {
      const a = [].concat(q.a);
      if (!a.length || a.some((i) => !(i >= 0 && i < n)) || a.length === n) bad("key out of range");
      if (t === "sba") { s.sba++; const len = q.options.map((o) => text(o).length); if (len[a[0]] > Math.max(...len.filter((_, i) => i !== a[0]))) { s.longest++; if (process.argv.includes("-v")) console.log("longest:", e.id, "|", text(q.options[a[0]])); } }
    }
    if (text(q.why).length < 40) bad("explanation too short");
  }
}
for (const [u, s] of Object.entries(stats)) console.log(`${u}: ${s.units} questions; the key is the single longest option in ${s.longest}/${s.sba}`);
console.log(`Whole bank: ${ctx.QB.reduce((n, e) => n + count(e), 0)} questions`);
console.log(errors.length ? "ERRORS\n  " + errors.join("\n  ") : "No errors.");
process.exit(errors.length ? 1 : 0);
