#!/usr/bin/env python3
"""Automatic checks for Mythic Legends (runs the real game in headless Chromium).

  python3 tools/test_game.py                 # run all checks against app/src/main/assets
  python3 tools/test_game.py --update-golden # accept the current balance numbers as the new reference
  python3 tools/test_game.py --shots out/    # also save screenshots of every tab

Checks:
  1. the game loads at several phone widths with no JavaScript errors and no missing files
  2. balance fingerprint (tools/fingerprint.js) matches tools/golden.json, so a refactor cannot change the game by accident
  3. first launch never shows more than one window at a time
  4. the monster, its name and its HP bar stay inside the battle scene
Needs: pip install playwright && playwright install chromium
"""
import argparse, asyncio, functools, http.server, json, os, sys, threading

HERE = os.path.dirname(os.path.abspath(__file__))
ROOT = os.path.dirname(HERE)
WIDTHS = [(320, 640), (360, 640), (390, 844), (412, 915)]
# pin the clock so weekly events (and anything else that reads Date.now) are the same on every run
PIN_CLOCK = "(()=>{const T0=1764892800000,p0=performance.now();Date.now=()=>T0+(performance.now()-p0)})()"
MODALS = """(()=>{const vis=e=>{if(!e||e.classList.contains('hidden'))return false;const c=getComputedStyle(e);if(c.display==='none'||c.visibility==='hidden'||+c.opacity===0)return false;const r=e.getBoundingClientRect();return r.width>0&&r.height>0};
 return ['pro','tut','info','daily-modal','wheel-modal','slot-modal','quest-modal','map-modal','raid-modal','art-modal','tower-modal','ach-pop','defeat']
   .filter(id=>vis(document.getElementById(id)))})()"""
MONSTER_BOX = """(()=>{const sc=document.getElementById('scene'),m=document.getElementById('sc-mon');if(!sc||!m||!m.offsetParent||m.classList.contains("enter")||m.classList.contains("die"))return null;
 const S=sc.getBoundingClientRect(),out=[];for(const sel of ['#sc-mi','#sc-mn','#sc-mhp']){const e=document.querySelector(sel);if(!e||!e.offsetParent)continue;
 const r=e.getBoundingClientRect();if(r.width<2)continue;if(r.left<S.left-1||r.right>S.right+1)out.push(sel+' '+Math.round(r.left)+'..'+Math.round(r.right)+' scene '+Math.round(S.left)+'..'+Math.round(S.right))}return out})()"""


def serve(root):
    class Quiet(http.server.SimpleHTTPRequestHandler):
        def log_message(self, *a): pass
    h = functools.partial(Quiet, directory=root)
    srv = http.server.ThreadingHTTPServer(('127.0.0.1', 0), h)
    threading.Thread(target=srv.serve_forever, daemon=True).start()
    return srv, f'http://127.0.0.1:{srv.server_address[1]}/index.html'


async def main(a):
    from playwright.async_api import async_playwright
    srv, url = serve(a.root)
    fails, notes = [], []
    async with async_playwright() as p:
        kw = {'args': ['--no-sandbox']}
        if a.chrome: kw['executable_path'] = a.chrome
        b = await p.chromium.launch(**kw)

        # 1 + 3 + 4: fresh first launch at each width
        for (w, h) in WIDTHS:
            ctx = await b.new_context(viewport={'width': w, 'height': h}, device_scale_factor=2, is_mobile=True, has_touch=True, locale='ka-GE')
            pg = await ctx.new_page()
            errs = []
            pg.on('pageerror', lambda e: errs.append('JS error: ' + str(e)[:200]))
            pg.on('response', lambda r: errs.append(f'HTTP {r.status}: {r.url}') if r.status >= 400 else None)
            await pg.goto(url)
            many = set()
            for _ in range(20):  # first ~6 s, clicking through whatever is in front like a player would
                vis = await pg.evaluate(MODALS)
                if len(vis) > 1: many.add('+'.join(sorted(vis)))
                await pg.wait_for_timeout(300)
            if many: fails.append(f'{w}px first launch: several windows at once: {sorted(many)}')
            # dismiss everything and watch the battle
            await pg.evaluate("localStorage.setItem('ml_pro','1')")
            await pg.evaluate("(()=>{try{S.tut=1;S.coach=-1;S.daily.last=new Date().toDateString();save()}catch(e){}})()")
            await pg.reload(); await pg.wait_for_timeout(800)
            await pg.evaluate("document.querySelectorAll('#pro,#tut,#info,[id$=modal]').forEach(m=>m.classList.add('hidden'))")
            bad = set()
            for _ in range(16):
                r = await pg.evaluate(MONSTER_BOX)
                for x in (r or []): bad.add(x.split(' ')[0])
                await pg.wait_for_timeout(400)
            if bad: fails.append(f'{w}px: outside the battle scene: {sorted(bad)}')
            if a.shots:
                os.makedirs(a.shots, exist_ok=True)
                await pg.screenshot(path=os.path.join(a.shots, f'{w}_battle.png'))
                if w == 390:
                    for t in ['heroes', 'pets', 'shop', 'inv', 'profile']:
                        await pg.evaluate(f"tab('{t}')"); await pg.wait_for_timeout(600)
                        await pg.screenshot(path=os.path.join(a.shots, f'{w}_{t}.png'), full_page=True)
            for e in sorted(set(errs)): fails.append(f'{w}px: {e}')
            await ctx.close()

        # 2: balance fingerprint
        ctx = await b.new_context(viewport={'width': 390, 'height': 844})
        await ctx.add_init_script(PIN_CLOCK)
        pg = await ctx.new_page()
        await pg.goto(url); await pg.wait_for_timeout(1200)
        fp = json.loads(await pg.evaluate(open(os.path.join(HERE, 'fingerprint.js')).read()))
        sim = json.loads(await pg.evaluate(open(os.path.join(HERE, 'progression_sim.js')).read()))
        gpath = os.path.join(HERE, 'golden.json')
        if a.update_golden or not os.path.exists(gpath):
            json.dump(fp, open(gpath, 'w'), ensure_ascii=False, indent=1, sort_keys=True)
            notes.append('golden.json written')
        else:
            g = json.load(open(gpath))
            diffs = []
            def cmp(x, y, path):
                if isinstance(x, dict) and isinstance(y, dict):
                    for k in set(x) | set(y): cmp(x.get(k), y.get(k), path + '.' + str(k))
                elif isinstance(x, list) and isinstance(y, list) and len(x) == len(y):
                    for i, (u, v) in enumerate(zip(x, y)): cmp(u, v, f'{path}[{i}]')
                elif x != y: diffs.append(f'{path}: {x} -> {y}')
            cmp(g, fp, 'balance')
            if diffs: fails.append(f'balance changed in {len(diffs)} places, e.g. ' + '; '.join(diffs[:5]))
        notes.append('progression (no rebirth): ' + json.dumps(sim))
        await b.close()
    srv.shutdown()
    for n in notes: print('  ' + n)
    if fails:
        print('FAILED:'); [print('  - ' + f) for f in fails]; return 1
    print('ALL CHECKS PASSED'); return 0


if __name__ == '__main__':
    ap = argparse.ArgumentParser()
    ap.add_argument('--root', default=os.path.join(ROOT, 'app', 'src', 'main', 'assets'))
    ap.add_argument('--update-golden', action='store_true')
    ap.add_argument('--shots')
    ap.add_argument('--chrome', default=os.environ.get('CHROME_PATH'))
    sys.exit(asyncio.run(main(ap.parse_args())))
