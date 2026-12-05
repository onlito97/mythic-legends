#!/usr/bin/env python3
"""Remove CSS declarations that can never win (safe clean-up of the layered styles).

A declaration is dead when, inside the same @media/@supports context, a LATER rule with the SAME selector
sets the SAME property with equal or higher importance: same selector text means same specificity, so the
later one always wins for every element. Declarations inside @keyframes that carry !important are ignored
by browsers, so they are dead too. Rules left empty are removed.

  python3 tools/css_prune.py app/src/main/assets/styles.css        # report only
  python3 tools/css_prune.py app/src/main/assets/styles.css --write
"""
import re, sys


def skip_str(t, i):
    q = t[i]; i += 1
    while t[i] != q:
        i += 2 if t[i] == '\\' else 1
    return i + 1


def parse(t, i=0, ctx=()):
    """yield nodes: ('rule', ctx, sel, body_start, body_end, rule_start, rule_end) and recurse into at-rules"""
    n = len(t); out = []
    while i < n:
        # skip whitespace and comments
        while i < n and (t[i].isspace() or t.startswith('/*', i)):
            i = t.find('*/', i) + 2 if t.startswith('/*', i) else i + 1
        if i >= n or t[i] == '}': return out, i
        start = i
        # read prelude up to '{' or ';'
        while i < n and t[i] not in '{;':
            if t[i] in '"\'': i = skip_str(t, i)
            elif t.startswith('/*', i): i = t.find('*/', i) + 2
            else: i += 1
        prelude = t[start:i].strip()
        if i >= n: return out, i
        if t[i] == ';': i += 1; continue  # @import/@charset
        if prelude.startswith('@') and re.match(r'@(media|supports|layer|container|document)\b', prelude):
            inner, j = parse(t, i + 1, ctx + (re.sub(r'\s+', ' ', prelude),))
            out += inner; i = j + 1; continue
        # a style rule or a leaf at-rule (@keyframes, @font-face...)
        depth = 0; b = i
        while True:
            c = t[i]
            if c in '"\'': i = skip_str(t, i); continue
            if t.startswith('/*', i): i = t.find('*/', i) + 2; continue
            if c == '{': depth += 1
            elif c == '}':
                depth -= 1
                if depth == 0: break
            i += 1
        out.append((ctx, prelude, b + 1, i, start, i + 1)); i += 1
    return out, i


def split_decls(body):
    parts, cur, depth, i = [], '', 0, 0
    while i < len(body):
        c = body[i]
        if c in '"\'':
            j = skip_str(body, i); cur += body[i:j]; i = j; continue
        if c == '(': depth += 1
        elif c == ')': depth -= 1
        if c == ';' and depth == 0: parts.append(cur); cur = ''
        else: cur += c
        i += 1
    if cur.strip(): parts.append(cur)
    return parts


def main(path, write):
    t = open(path, encoding='utf-8').read()
    nodes, _ = parse(t)
    rules = []  # (ctx, selectors, decls[(prop, important, text)], node)
    keyframe_dead = 0
    for ctx, sel, bs, be, rs, re_ in nodes:
        if sel.startswith('@'):
            continue
        decls = []
        for d in split_decls(t[bs:be]):
            if ':' not in d: decls.append((None, False, d)); continue
            prop = d.split(':', 1)[0].strip().lower()
            decls.append((prop, bool(re.search(r'!\s*important\s*$', d.strip(), re.I)), d))
        sels = tuple(sorted(s.strip() for s in re.sub(r'\s+', ' ', sel).split(',')))
        rules.append([ctx, sels, decls, (bs, be, rs, re_)])
    # later winners: for each (ctx, single selector, prop) remember the best importance seen AFTER this rule
    dead = 0; imp_dead = 0; edits = []
    later = {}
    for r in reversed(rules):
        ctx, sels, decls, pos = r
        keep = []
        for prop, imp, text in decls:
            if prop and not prop.startswith('--') and all(later.get((ctx, s, prop), -1) >= imp for s in sels):
                dead += 1; imp_dead += imp
                continue
            keep.append((prop, imp, text))
        for prop, imp, text in decls:
            if prop:
                for s in sels:
                    later[(ctx, s, prop)] = max(later.get((ctx, s, prop), -1), int(imp))
        if len(keep) != len(decls): edits.append((pos, keep))
    # !important inside @keyframes is ignored by the browser
    def kf_fix(m):
        global_kf = m.group(0)
        return re.sub(r'[^;{}]*!\s*important\s*;?', '', global_kf)
    before_imp = len(re.findall(r'!\s*important', t))
    for (bs, be, rs, re_), keep in sorted(edits, key=lambda e: -e[0][0]):
        body = ';'.join(x[2] for x in keep)
        t = t[:rs] + t[rs:bs] + body + t[be:re_] + t[re_:] if keep else t[:rs] + t[re_:]
    kf = 0
    def strip_kf(m):
        nonlocal kf
        inner = m.group(0)
        new = re.sub(r'(?<=[{;])\s*[\w-]+\s*:[^;{}]*!\s*important\s*;?', '', inner)
        kf += inner.count('!important') - new.count('!important')
        return new
    t = re.sub(r'@keyframes[^{]*\{(?:[^{}]*\{[^{}]*\})*[^{}]*\}', strip_kf, t)
    after_imp = len(re.findall(r'!\s*important', t))
    print(f'dead declarations removed: {dead} (of them !important: {imp_dead}); ignored !important in @keyframes removed: {kf}')
    print(f'!important: {before_imp} -> {after_imp}; size {len(open(path, encoding="utf-8").read())} -> {len(t)}')
    if write: open(path, 'w', encoding='utf-8').write(t)


if __name__ == '__main__':
    main(sys.argv[1], '--write' in sys.argv)
