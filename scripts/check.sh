#!/bin/bash
# scripts/check.sh — checks that must pass before a PR. Runs in the Stop hook (cloud), CI and locally.
cd "$(dirname "$0")/.." || exit 1
failed=()

echo "── docs.json is valid JSON"
python3 -c "import json; json.load(open('docs.json'))" || failed+=("docs.json")

echo "── every page in docs.json navigation exists"
python3 - <<'PY' || failed+=("navigation pages")
import json, os, sys
nav = json.load(open("docs.json")).get("navigation", {})
pages = []
def walk(o):
    if isinstance(o, str): pages.append(o)
    elif isinstance(o, list): [walk(i) for i in o]
    elif isinstance(o, dict):
        for k, v in o.items():
            if k in ("pages", "tabs", "groups", "anchors", "dropdowns", "languages", "versions", "products", "menu"): walk(v)
            elif isinstance(v, (list, dict)): walk(v)
walk(nav)
missing = [p for p in pages if not p.startswith("http") and not any(os.path.exists(p + e) for e in (".mdx", ".md", ""))]
for m in missing: print("missing page:", m)
sys.exit(1 if missing else 0)
PY

echo "── mint broken-links"
if command -v mint >/dev/null 2>&1; then MINT="mint"; else MINT="npx --yes mint"; fi
timeout 240 $MINT broken-links || failed+=("broken-links")

if [ "${#failed[@]}" -gt 0 ]; then echo; echo "FAILED: ${failed[*]}"; exit 1; fi
echo "All checks passed"
