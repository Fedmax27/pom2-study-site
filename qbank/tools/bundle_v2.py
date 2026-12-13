#!/usr/bin/env python3
"""Bundle qbank/data/v2/src/<lecture-id>.js into one file per unit-week and list them in qbank/index.html.

    python3 qbank/tools/bundle_v2.py          # writes qbank/data/v2/msk-w7.js … neuro-w15.js and the script tags
"""
import json, os, re, glob, collections
ROOT = os.path.abspath(os.path.join(os.path.dirname(__file__), "..", ".."))
V2 = os.path.join(ROOT, "qbank", "data", "v2")
t = open(os.path.join(ROOT, "qbank", "data", "lectures.js")).read()
LECS = {o["id"]: o for o in (json.loads(m.group(0)) for m in re.finditer(r'\{[^{}]*"id":[^{}]*\}', t))}
order = {lid: i for i, lid in enumerate(LECS)}
groups = collections.defaultdict(list)
for f in glob.glob(os.path.join(V2, "src", "*.js")):
    lid = os.path.basename(f)[:-3]
    l = LECS[lid]
    short = {"musculoskeletal": "msk", "neurology": "neuro"}[l["unit"]]
    groups[f"{short}-w{l['week']}"].append(lid)
for old in glob.glob(os.path.join(V2, "msk-w*.js")) + glob.glob(os.path.join(V2, "neuro-w*.js")):
    os.remove(old)
names = []
for name in sorted(groups, key=lambda n: (n.startswith("neuro"), int(n.split("-w")[1]))):
    lids = sorted(groups[name], key=lambda x: order[x])
    parts = [f"/* {name}: bundled from qbank/data/v2/src/ by qbank/tools/bundle_v2.py. Edit the src files, not this one. */"]
    for lid in lids:
        parts.append(open(os.path.join(V2, "src", lid + ".js")).read().strip())
    open(os.path.join(V2, name + ".js"), "w").write("\n\n".join(parts) + "\n")
    names.append(name)
    print(f"{name}.js  {len(lids)} lectures")
idx = os.path.join(ROOT, "qbank", "index.html")
h = open(idx).read()
v = re.search(r'data/v2/_kit\.js\?v=(\d+)', h).group(1)
tags = "".join(f'  <script src="data/v2/{n}.js?v={v}"></script>\n' for n in names)
h = re.sub(r"(  <!-- v2:start[^\n]*-->\n)(.*?)(  <!-- v2:end -->)", lambda m: m.group(1) + tags + m.group(3), h, flags=re.S)
open(idx, "w").write(h)
