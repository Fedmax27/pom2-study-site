#!/usr/bin/env python3
"""Print v2 question files as plain text for review.

    python3 qbank/tools/dump_v2.py src/w14-stroke.js            # NO keys, options shuffled (for a cold solve)
    python3 qbank/tools/dump_v2.py src/w14-stroke.js --keys     # with keys and explanations
    python3 qbank/tools/dump_v2.py src/w14-stroke.js --ids n14-stroke-03 n14-stroke-07   # only these entries
"""
import json, os, random, re, sys
sys.path.insert(0, os.path.dirname(__file__))
from check_v2 import load_bank, DATA

L = "ABCDEFGHIJKLMNOP"
strip = lambda s: re.sub(r"\s+", " ", re.sub(r"<[^>]+>", " ", re.sub(r"</p>\s*<p>", "\n", str(s or "")))).strip()


def choice(q, keys, rnd, indent=""):
    t = q.get("type") or ("sata" if isinstance(q.get("a"), list) else "sba")
    opts = q["options"]
    idx = list(range(len(opts)))
    rnd.shuffle(idx)
    out = []
    n = len(q["a"]) if isinstance(q.get("a"), list) else 1
    tag = {"sba": "single best answer", "sata": "select all that apply", "pick": f"choose exactly {n}", "order": "put in order (give the letters first to last)"}[t]
    out.append(f"{indent}[{tag}] {strip(q['q'])}")
    for i, k in enumerate(idx):
        out.append(f"{indent}  {L[i]}. {strip(opts[k])}")
    if keys:
        if t == "order":
            out.append(f"{indent}  KEY: " + " ".join(L[idx.index(k)] for k in range(len(opts))))
        else:
            want = q["a"] if isinstance(q["a"], list) else [q["a"]]
            out.append(f"{indent}  KEY: " + ", ".join(sorted(L[idx.index(k)] for k in want)))
        out.append(f"{indent}  WHY: {strip(q.get('why'))}")
    return out


def main(argv):
    keys = "--keys" in argv
    only = []
    if "--ids" in argv:
        only = argv[argv.index("--ids") + 1:]
        argv = argv[:argv.index("--ids")]
    files = [a for a in argv if not a.startswith("--")]
    paths = []
    for f in files:
        for cand in (f, os.path.join(DATA, "v2", f), os.path.join(DATA, "v2", "src", os.path.basename(f)), os.path.join(DATA, "v2", "src", os.path.basename(f) + ".js")):
            if os.path.exists(cand):
                paths.append(os.path.abspath(cand)); break
    data, errs = load_bank(paths)
    for e in errs:
        print("LOAD ERROR:", e)
    rnd = random.Random(7)
    for e in data["bank"]:
        if only and e["id"] not in only:
            continue
        t = e["type"]
        print(f"\n=== {e['id']} ({t}) · {e['lec']} {e.get('ref', '')}" + (f" · src {', '.join(e.get('srcIds') or [])}" if keys and e.get("srcIds") else ""))
        if e.get("img"):
            print(f"[image: {e['img']} | alt: {e.get('alt', '')}]")
        if t == "case":
            print("CASE: " + strip(e["stem"]))
            for k, p in enumerate(e["parts"]):
                print(f"-- Part {k + 1}" + (f" [NEW INFO: {strip(p['add'])}]" if p.get("add") else ""))
                print("\n".join(choice(p, keys, rnd, "   ")))
            if keys and e.get("wrap"):
                print("WRAP: " + strip(e["wrap"]))
        elif t == "match":
            print("[matching] " + strip(e["q"]))
            for i, o in enumerate(e["options"]):
                print(f"  {L[i]}. {strip(o)}")
            for k, x in enumerate(e["items"]):
                print(f"  ({k + 1}) {strip(x['q'])}")
                if keys:
                    print(f"      KEY: {L[x['a']]}  WHY: {strip(x.get('why'))}")
            if keys and e.get("why"):
                print("  WHY: " + strip(e["why"]))
        else:
            print("\n".join(choice(e, keys, rnd)))


if __name__ == "__main__":
    main(sys.argv[1:])
