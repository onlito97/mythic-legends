#!/usr/bin/env python3
"""Keep the web version (docs/, GitHub Pages) identical to the app (app/src/main/assets).

  python3 tools/sync_web.py          # rebuild sw.js file list + cache version, then mirror assets -> docs
  python3 tools/sync_web.py --check  # fail if sw.js or docs/ is out of date (used by CI)

sw.js keeps its logic; only the CACHE name (content hash) and the CORE file list are generated,
so nobody has to remember to bump the cache version by hand.
"""
import filecmp, hashlib, os, re, shutil, sys

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
ASSETS = os.path.join(ROOT, 'app', 'src', 'main', 'assets')
DOCS = os.path.join(ROOT, 'docs')
WEB_ONLY = {'privacy-policy.html'}  # files that live only in docs/
SKIP = {'.gitkeep', '.DS_Store'}


def asset_files():
    out = []
    for d, _, fs in os.walk(ASSETS):
        for f in fs:
            if f in SKIP: continue
            out.append(os.path.relpath(os.path.join(d, f), ASSETS).replace(os.sep, '/'))
    return sorted(out)


def build_sw():
    files = [f for f in asset_files() if f != 'sw.js']
    h = hashlib.sha256()
    for f in files: h.update(f.encode()); h.update(open(os.path.join(ASSETS, f), 'rb').read())
    core = ['./'] + ['./' + f for f in files]
    path = os.path.join(ASSETS, 'sw.js'); s = open(path, encoding='utf-8').read()
    s = re.sub(r"const CACHE = '[^']*';", f"const CACHE = 'mythic-legends-{h.hexdigest()[:10]}';", s, count=1)
    s = re.sub(r"const CORE = \[.*?\];", 'const CORE = ' + repr(core).replace('"', "'") + ';', s, count=1, flags=re.S)
    return path, s


def main(check):
    problems = []
    path, sw = build_sw()
    if open(path, encoding='utf-8').read() != sw:
        if check: problems.append('sw.js file list / cache version is out of date')
        else: open(path, 'w', encoding='utf-8').write(sw)
    want = set(asset_files())
    have = set()
    for d, _, fs in os.walk(DOCS):
        for f in fs:
            rel = os.path.relpath(os.path.join(d, f), DOCS).replace(os.sep, '/')
            if f in SKIP or rel in WEB_ONLY: continue
            have.add(rel)
    for rel in sorted(want):
        src, dst = os.path.join(ASSETS, rel), os.path.join(DOCS, rel)
        if not os.path.exists(dst) or not filecmp.cmp(src, dst, shallow=False):
            if check: problems.append('docs/ differs: ' + rel)
            else: os.makedirs(os.path.dirname(dst), exist_ok=True); shutil.copy2(src, dst)
    for rel in sorted(have - want):
        if check: problems.append('docs/ has a stale file: ' + rel)
        else: os.remove(os.path.join(DOCS, rel))
    if not check:
        for d, ds, fs in os.walk(DOCS, topdown=False):
            if d != DOCS and not os.listdir(d): os.rmdir(d)
    if problems:
        print('Web version is out of date (run: python3 tools/sync_web.py):'); [print('  - ' + p) for p in problems[:20]]
        return 1
    print('docs/ and sw.js are up to date' if check else 'synced: %d files' % len(want))
    return 0


if __name__ == '__main__':
    sys.exit(main('--check' in sys.argv))
