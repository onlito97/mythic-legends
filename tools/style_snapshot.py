#!/usr/bin/env python3
"""Computed-style snapshot: proves a CSS change does not change what the player sees.

  python3 tools/style_snapshot.py save before.json     # on the old CSS
  python3 tools/style_snapshot.py save after.json      # on the new CSS
  python3 tools/style_snapshot.py diff before.json after.json

It opens the game with a fixed save, a fixed clock and a fixed random seed, freezes all animations,
and records every computed CSS property (and ::before/::after) of every element on each screen.
"""
import asyncio, json, os, sys
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import test_game as T

INIT = T.PIN_CLOCK + """;(()=>{let a=12345;Math.random=()=>{a|=0;a=a+0x6D2B79F5|0;let t=Math.imul(a^a>>>15,1|a);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296}})();
try{localStorage.setItem('ml_pro','1');localStorage.setItem('mythic_idle_rpg_settings',JSON.stringify({vol:.7,muted:true,lang:'ka',mul:1}));
localStorage.setItem('mythic_idle_rpg_save',JSON.stringify({tut:1,coach:-1,daily:{n:3,last:new Date().toDateString()},wave:37,highestWave:41,gold:5e6,crystals:420,souls:12,
 unlocked:[0,1],levels:{0:40,1:12},inv:{phoenix_sword:30,phoenix_armor:22,phoenix_helm:18},equip:{0:{weapon:{id:'phoenix_sword'},armor:{id:'phoenix_armor'},helmet:{id:'phoenix_helm'}}},
 pets:['pet_eagle'],petLv:{pet_eagle:12},stars:{phoenix_sword:1},lastSpin:Date.now(),lastSeen:Date.now()}))}catch(e){}"""

COLLECT = """((detail)=>{
 document.getAnimations().forEach(a=>{try{a.pause();a.currentTime=0}catch(e){}});
 const O=location.origin,out={},all=document.body.querySelectorAll('*');
 const key=e=>{let p=[];for(let x=e;x&&x!==document.body;x=x.parentElement){let k=x.tagName.toLowerCase();if(x.id)k+='#'+x.id;p.unshift(k)}return p.join('>')};
 const h=s=>{let a=0xdeadbeef,b=0x41c6ce57;for(let i=0;i<s.length;i++){const c=s.charCodeAt(i);a=Math.imul(a^c,2654435761);b=Math.imul(b^c,1597334677)}a=Math.imul(a^a>>>16,2246822507)^Math.imul(b^b>>>13,3266489909);b=Math.imul(b^b>>>16,2246822507)^Math.imul(a^a>>>13,3266489909);return (b>>>0).toString(36)+(a>>>0).toString(36)};
 const seen={};
 for(const e of all){if(e.closest('#log,#ach-pop,.toast,#toast'))continue;let k=key(e);seen[k]=(seen[k]||0)+1;k+='['+seen[k]+']';
  for(const pe of [null,'::before','::after']){const kk=k+(pe||'');if(detail&&!detail.includes(kk))continue;const cs=getComputedStyle(e,pe);if(pe&&(cs.content==='none'||cs.content===''))continue;
   const v=[];for(let j=0;j<cs.length;j++){const p=cs[j];v.push([p,cs.getPropertyValue(p).split(O).join('')])}v.sort((x,y)=>x[0]<y[0]?-1:x[0]>y[0]?1:0);out[kk]=detail?v:h(JSON.stringify(v))}}
 return out})"""

FREEZE = "(()=>{window.requestAnimationFrame=()=>0;const m=setTimeout(()=>{},0);for(let i=0;i<=m+50;i++){clearTimeout(i);clearInterval(i)}window.setTimeout=()=>0;window.setInterval=()=>0})()"

SCREENS = [
    ('battle', "tab('battle')"), ('heroes', "tab('heroes')"), ('pets', "tab('pets')"), ('shop', "tab('shop')"),
    ('vault', "tab('shop');subTab('vault')"), ('inv', "tab('inv')"), ('profile', "tab('profile')"),
    ('wheel', "tab('battle');openWheel()"), ('daily', "closeWheel();openDaily()"), ('slot', "$('daily-modal').classList.add('hidden');tab('inv');openSlot('weapon')"),
    ('quests', "closeSlot();tab('battle');openQuests()"), ('en', "$('quest-modal').classList.add('hidden');setLang('en');tab('profile')"),
]


async def snap(root, width=390, height=844, detail=None):
    from playwright.async_api import async_playwright
    srv, url = T.serve(root)
    res = {}
    async with async_playwright() as p:
        kw = {'args': ['--no-sandbox']}
        if os.environ.get('CHROME_PATH'): kw['executable_path'] = os.environ['CHROME_PATH']
        b = await p.chromium.launch(**kw)
        ctx = await b.new_context(viewport={'width': width, 'height': height}, device_scale_factor=1, locale='ka-GE')
        await ctx.add_init_script(INIT)
        pg = await ctx.new_page()
        await pg.goto(url); await pg.wait_for_timeout(1500)
        await pg.evaluate("paused=true;try{pauseUI()}catch(e){}document.querySelectorAll('#tut,#info,#ask,[id$=modal]').forEach(m=>m.classList.add('hidden'))")
        await pg.evaluate(FREEZE)
        for name, js in SCREENS:
            await pg.evaluate(js); await pg.wait_for_timeout(300)
            res[name] = await pg.evaluate(COLLECT + '(' + json.dumps(detail.get(name) if detail else None) + ')')
        await b.close()
    srv.shutdown()
    return res


def diff(a, b):
    keys = {}
    for scr in a:
        A, B = a[scr], b.get(scr, {})
        ks = [k for k in sorted(set(A) | set(B)) if A.get(k) != B.get(k)]
        if ks: keys[scr] = ks
    return keys


if __name__ == '__main__':
    cmd = sys.argv[1]
    default_root = os.path.join(T.ROOT, 'app', 'src', 'main', 'assets')
    if cmd == 'save':
        root = sys.argv[3] if len(sys.argv) > 3 else default_root
        r = asyncio.run(snap(root)); json.dump(r, open(sys.argv[2], 'w'))
        print('saved', sum(len(v) for v in r.values()), 'element styles')
    elif cmd == 'diff':
        a, b = json.load(open(sys.argv[2])), json.load(open(sys.argv[3]))
        keys = diff(a, b); n = sum(len(v) for v in keys.values())
        print(f'{n} of {sum(len(v) for v in a.values())} element styles differ')
        for scr, ks in keys.items():
            for k in ks[:5]: print(f'  [{scr}] {k}')
        sys.exit(1 if n else 0)
    elif cmd == 'detail':  # detail ROOT_A ROOT_B : list the differing properties
        ra, rb = sys.argv[2], sys.argv[3]
        a, b = asyncio.run(snap(ra)), asyncio.run(snap(rb))
        keys = {k: v[:20] for k, v in diff(a, b).items()}
        da, db = asyncio.run(snap(ra, detail=keys)), asyncio.run(snap(rb, detail=keys))
        for scr, ks in keys.items():
            for k in ks:
                pa, pb = dict(da[scr].get(k, [])), dict(db[scr].get(k, []))
                d = [f'{p}: {pa.get(p)!r} -> {pb.get(p)!r}' for p in sorted(set(pa) | set(pb)) if pa.get(p) != pb.get(p)]
                print(f'[{scr}] {k}\n    ' + '\n    '.join(d[:6]))
