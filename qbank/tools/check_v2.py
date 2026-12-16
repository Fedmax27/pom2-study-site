#!/usr/bin/env python3
"""Check the engine-v2 MSK + Neuro question files (qbank/data/v2/*.js).

    python3 qbank/tools/check_v2.py                     # every file in qbank/data/v2/src/
    python3 qbank/tools/check_v2.py src/w14-stroke.js   # some files (paths, or lecture ids)
    python3 qbank/tools/check_v2.py --lec w14-stroke --lec w14-headache   # report only these lectures

The JS is run with macOS JavaScriptCore (jsc), so the files are checked exactly
as the browser loads them. ERRORS must be fixed; WARN lines are judgement calls.
Classmate coverage uses qbank/tools/classmate_map.json (qid -> our lecture id).
"""
import json, os, re, subprocess, sys, tempfile, collections, glob

ROOT = os.path.abspath(os.path.join(os.path.dirname(__file__), "..", ".."))
DATA = os.path.join(ROOT, "qbank", "data")
JSC = "/System/Library/Frameworks/JavaScriptCore.framework/Versions/Current/Helpers/jsc"
MAP = os.path.join(ROOT, "qbank", "tools", "classmate_map.json")
SKIP_SECTIONS = {"objectives", "checks", "practice", "lecture-toc"}
TYPES = {"sba", "sata", "pick", "order", "match", "case"}
PART_TYPES = {"sba", "sata", "pick", "order"}
NUMWORDS = {2: "two", 3: "three", 4: "four", 5: "five"}


def load_bank(files):
    js = ["var window = this;", f'load({json.dumps(os.path.join(DATA, "lectures.js"))});',
          f'load({json.dumps(os.path.join(DATA, "v2", "_kit.js"))});', "var __n = window.QB.length; var __where = [];"]
    for f in files:
        js.append(f"try {{ load({json.dumps(f)}); }} catch (e) {{ print('LOADERROR ' + {json.dumps(os.path.basename(f))} + ': ' + e); }}")
        js.append(f"while (__where.length < window.QB.length - __n) __where.push({json.dumps(os.path.basename(f))});")
    js.append("print('JSON' + JSON.stringify({lectures: window.QB_LECTURES, bank: window.QB.slice(__n), where: __where}));")
    with tempfile.NamedTemporaryFile("w", suffix=".js", delete=False) as t:
        t.write("\n".join(js))
        path = t.name
    try:
        out = subprocess.run([JSC, path], capture_output=True, text=True, timeout=120)
    finally:
        os.unlink(path)
    errs = [l for l in out.stdout.splitlines() if l.startswith("LOADERROR")] + ([out.stderr.strip()] if out.stderr.strip() else [])
    line = next((l for l in out.stdout.splitlines() if l.startswith("JSON")), None)
    if not line:
        print("Could not load the bank:\n" + "\n".join(errs) + "\n" + out.stdout[-2000:])
        sys.exit(2)
    return json.loads(line[4:]), errs


def strip(s):
    return re.sub(r"\s+", " ", re.sub(r"<[^>]+>", " ", str(s or ""))).strip()


_pages = {}
def page_info(lec):
    if lec["id"] in _pages:
        return _pages[lec["id"]]
    p = os.path.join(ROOT, lec["href"]) if lec.get("href") else None
    html = open(p, encoding="utf-8").read() if p and os.path.exists(p) else ""
    ids = set(re.findall(r'\sid="([^"]+)"', html))
    secs = [s for s in re.findall(r'<section[^>]*\sid="([^"]+)"', html) if s not in SKIP_SECTIONS]
    _pages[lec["id"]] = (ids, secs)
    return _pages[lec["id"]]


def is_patient(text):
    t = strip(text)
    return bool(re.search(r"\b\d{1,3}[- ](year|yr|month|week|day)s?[- ]old\b|\b[A-Z][a-z]+, (an? )?\d{1,3}\b|\baged \d|\b\d{1,3}-year\b|\bnewborn\b|\binfant\b|\btoddler\b", t))


def main(argv):
    only_lecs = set()
    files = []
    i = 0
    while i < len(argv):
        if argv[i] == "--lec":
            only_lecs.add(argv[i + 1]); i += 2; continue
        f = argv[i]
        for cand in (f, os.path.join(DATA, "v2", f), os.path.join(DATA, "v2", "src", os.path.basename(f)), os.path.join(DATA, "v2", "src", os.path.basename(f) + ".js")):
            if os.path.exists(cand):
                f = cand
                break
        files.append(os.path.abspath(f)); i += 1
    if not files:
        files = sorted(glob.glob(os.path.join(DATA, "v2", "src", "*.js")))
    data, load_errs = load_bank(files)
    lecs = {l["id"]: l for l in data["lectures"]}
    bank, where = data["bank"], data["where"]
    cmap = json.load(open(MAP)) if os.path.exists(MAP) else {}
    errors, warns = [], []
    E = lambda e, m: errors.append(f"{e.get('id', '?')} [{where_of.get(e.get('id'), '?')}]: {m}")
    W = lambda e, m: warns.append(f"{e.get('id', '?')} [{where_of.get(e.get('id'), '?')}]: {m}")
    where_of = {e.get("id"): where[k] if k < len(where) else "?" for k, e in enumerate(bank)}
    for le in load_errs:
        errors.append(le)

    seen = collections.Counter(e.get("id") for e in bank)
    for k, v in seen.items():
        if v > 1:
            errors.append(f"{k}: duplicate id ({v} times)")

    used_src = collections.defaultdict(list)
    per = collections.defaultdict(lambda: {"units": 0, "types": collections.Counter(), "patient": 0, "stems": 0, "refs": set(), "rank": collections.Counter(), "nsba": 0})

    def check_choice(e, q, where_txt):
        t = q.get("type") or ("sata" if isinstance(q.get("a"), list) else "sba")
        opts = q.get("options") or []
        if not isinstance(opts, list) or len(opts) < 2:
            E(e, f"{where_txt}: needs options"); return t
        if len(set(strip(o).lower() for o in opts)) != len(opts):
            E(e, f"{where_txt}: duplicate option text")
        a = q.get("a")
        if t == "sba":
            if not isinstance(a, int) or not (0 <= a < len(opts)):
                E(e, f"{where_txt}: sba key out of range")
            if not (4 <= len(opts) <= 6):
                W(e, f"{where_txt}: sba with {len(opts)} options (aim for 5)")
        elif t in ("sata", "pick"):
            if not isinstance(a, list) or not a or any((not isinstance(x, int)) or x < 0 or x >= len(opts) for x in a) or len(set(a)) != len(a):
                E(e, f"{where_txt}: {t} key must be a list of distinct option indexes")
            elif t == "pick":
                n = len(a)
                if len(opts) < n + 2:
                    E(e, f"{where_txt}: pick-{n} needs at least {n + 2} options")
                stem = strip(q.get("q")).lower()
                if str(n) not in stem and NUMWORDS.get(n, "#") not in stem:
                    E(e, f"{where_txt}: pick stem must say how many to choose ({n})")
                if n < 2:
                    E(e, f"{where_txt}: pick needs 2+ answers (use sba)")
            elif t == "sata" and len(a) == len(opts):
                W(e, f"{where_txt}: every option is right")
        elif t == "order":
            if not (3 <= len(opts) <= 7):
                E(e, f"{where_txt}: order needs 3-7 steps")
            if "a" in q and q["a"] is not None:
                W(e, f"{where_txt}: order ignores `a` (options are listed in the right order)")
        else:
            E(e, f"{where_txt}: unknown part type {t}")
        joined = " ".join(strip(o).lower() for o in opts)
        if "all of the above" in joined or "none of the above" in joined:
            W(e, f"{where_txt}: all/none of the above")
        for o in opts:
            if re.search(r"\b\d+(\.\d+)?\s?(mg|mcg|µg|units|IU)(?!\s*/\s*(d?L|mmol))\b", strip(o)):
                W(e, f"{where_txt}: option looks like a dose: {strip(o)[:60]}")
        if not strip(q.get("why")) or len(strip(q.get("why"))) < 60:
            E(e, f"{where_txt}: explanation missing or too short")
        if re.search(r"\b(previous|preceding|last|next|above|following) question\b|\bquestion \d+\b|\bpart [a-d1-4]\b", strip(q.get("q")), re.I):
            W(e, f"{where_txt}: stem points at another question/part")
        if t == "sba" and isinstance(a, int) and 0 <= a < len(opts):
            lens = [len(strip(o)) for o in opts]
            rank = 1 + sum(1 for L in lens if L > lens[a])
            per[e["lec"]]["rank"][rank] += 1
            per[e["lec"]]["nsba"] += 1
        return t

    for e in bank:
        if not isinstance(e, dict) or not e.get("id"):
            errors.append(f"entry without id: {str(e)[:80]}"); continue
        t = e.get("type")
        if t not in TYPES:
            E(e, f"type must be one of {sorted(TYPES)}"); continue
        if not re.fullmatch(r"[mn]\d{1,2}-[a-z0-9]+(-[a-z0-9]+)*", e["id"]):
            E(e, "id must look like n14-stroke-07 or m9-knee1-c02")
        lec = lecs.get(e.get("lec"))
        if not lec:
            E(e, f"unknown lecture {e.get('lec')}"); continue
        if lec["unit"] not in ("musculoskeletal", "neurology"):
            E(e, "lecture is not MSK/Neuro")
        if only_lecs and lec["id"] not in only_lecs:
            pass
        ids, secs = page_info(lec)
        P = per[lec["id"]]
        refs = [e.get("ref")] + [p.get("ref") for p in (e.get("parts") or [])] + [x.get("ref") for x in (e.get("items") or [])]
        for r in refs:
            if not r:
                continue
            if not r.startswith("#") or r[1:] not in ids:
                E(e, f"ref {r} is not an anchor on the lecture page")
            else:
                P["refs"].add(r[1:])
        if not e.get("ref"):
            E(e, "needs ref (#section on the lecture page)")
        for s in e.get("srcIds") or []:
            used_src[s].append(e["id"])
            if cmap and s not in cmap:
                E(e, f"src {s} is not a class-qbank id")
        for key in ("img",):
            imgs = [e.get(key)] + [p.get(key) for p in (e.get("parts") or [])]
            for im in imgs:
                if im and not os.path.exists(os.path.join(ROOT, im)):
                    E(e, f"image not found: {im}")
        if t == "case":
            parts = e.get("parts") or []
            if not (2 <= len(parts) <= 4):
                E(e, "case needs 2-4 parts")
            if len(strip(e.get("stem"))) < 120:
                W(e, "case stem is short")
            if not strip(e.get("wrap")):
                W(e, "case has no wrap-up line")
            P["stems"] += 1
            P["patient"] += is_patient(e.get("stem"))
            for k, p in enumerate(parts):
                pt = p.get("type") or "sba"
                if pt not in PART_TYPES:
                    E(e, f"part {k + 1}: type {pt} not allowed in a case")
                check_choice(e, p, f"part {k + 1}")
                P["types"]["case-part"] += 1
            P["units"] += len(parts)
        elif t == "match":
            opts, items = e.get("options") or [], e.get("items") or []
            if not (5 <= len(opts) <= 12):
                E(e, "match needs 5-12 options")
            if not (2 <= len(items) <= 6):
                E(e, "match needs 2-6 items")
            for k, x in enumerate(items):
                if not isinstance(x.get("a"), int) or not (0 <= x["a"] < len(opts)):
                    E(e, f"item {k + 1}: key out of range")
                if len(strip(x.get("q"))) < 25:
                    W(e, f"item {k + 1}: very short stem")
                P["stems"] += 1
                P["patient"] += is_patient(x.get("q"))
            if len(set(x.get("a") for x in items)) == 1 and len(items) > 1:
                W(e, "every item has the same answer")
            if not strip(e.get("why")) and not all(strip(x.get("why")) for x in items):
                E(e, "match needs an overall why or a why on every item")
            if len(set(strip(o).lower() for o in opts)) != len(opts):
                E(e, "duplicate option text")
            P["types"]["match-item"] += len(items)
            P["units"] += 1  # a matching set is one question (engine scores it all-or-nothing)
        else:
            check_choice(e, dict(e, type=t), t)
            P["types"][t] += 1
            P["units"] += 1
            P["stems"] += 1
            P["patient"] += is_patient(e.get("q"))

    # report
    shown = [l for l in data["lectures"] if l["unit"] in ("musculoskeletal", "neurology") and (not only_lecs or l["id"] in only_lecs)]
    in_files = set(e.get("lec") for e in bank)
    total_units = 0
    print(f"{len(bank)} entries from {len(files)} file(s)\n")
    for l in shown:
        if l["id"] not in in_files and not only_lecs:
            continue
        P = per[l["id"]]
        _, secs = page_info(l)
        missing = [s for s in secs if s not in P["refs"]]
        mapped = [q for q, lid in cmap.items() if lid == l["id"]]
        unused = [q for q in mapped if q not in used_src]
        total_units += P["units"]
        mix = ", ".join(f"{k} {v}" for k, v in sorted(P["types"].items()))
        pat = f"{round(100 * P['patient'] / P['stems'])}%" if P["stems"] else "-"
        rk = P["rank"]; n = P["nsba"]
        cue = f"longest {round(100 * rk[1] / n)}% 2nd {round(100 * rk[2] / n)}%" if n else "-"
        print(f"{l['num']:>6} {l['title'][:44]:44} units {P['units']:3}  patient {pat:>4}  sba-cue {cue}")
        print(f"       mix: {mix}")
        if missing:
            print(f"       sections with no question: {', '.join(missing)}")
        if unused:
            print(f"       classmate qids not used ({len(unused)}): {', '.join(unused)}")
        if n >= 8 and (rk[1] / n > 0.30 or rk[2] / n > 0.36):
            warns.append(f"{l['num']}: answer-length cue (longest {rk[1]}/{n}, 2nd {rk[2]}/{n})")
    print(f"\nTotal units in these files: {total_units}")
    if warns:
        print(f"\nWARN ({len(warns)})")
        for w in warns:
            print("  " + w)
    if errors:
        print(f"\nERRORS ({len(errors)})")
        for e in errors:
            print("  " + e)
        return 1
    print("\nNo errors.")
    return 0


if __name__ == "__main__":
    sys.exit(main(sys.argv[1:]))
