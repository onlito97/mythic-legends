/* Mythic Legends — animated battle scene, hordes, bestiary, artwork, sprites. Loaded in order by index.html; all files share one global scope. */
/* ===== v17: ანიმირებული ბრძოლის სცენა: გმირები ცალ-ცალკე, მონსტრი, გარემო სამყაროს მიხედვით ===== */
const SCENES=[
 {sky:'linear-gradient(#3b82f6,#93c5fd 55%,#fde68a)',gr:'linear-gradient(#4d7c0f,#1a2e05)',deco:[['☁️',8,12,22,'drift'],['☁️',55,22,16,'drift'],['⛰️',30,80,52,''],['⛰️',46,58,74,''],['🌳',-2,90,42,'sway'],['🌳',63,98,34,'sway'],['🌾',57,124,16,'sway'],['🌼',68,131,13,'']],p:null},
 {sky:'linear-gradient(#064e3b,#166534 60%,#365314)',gr:'linear-gradient(#14532d,#052e16)',deco:[['🌲',-3,70,62,'sway'],['🌲',22,76,56,'sway'],['🌲',44,66,66,'sway'],['🌲',63,90,42,'sway'],['🍄',59,124,16,''],['🌿',69,128,16,'sway'],['🦋',30,40,14,'drift']],p:['🍃','fall']},
 {sky:'linear-gradient(#450a0a,#9a3412 60%,#ea580c)',gr:'linear-gradient(#292524,#0c0a09)',deco:[['🌋',38,52,80,''],['⛰️',2,102,30,''],['⛰️',64,108,24,''],['🔥',60,122,18,'sway'],['🔥',70,130,14,'sway']],p:['✨','rise']},
 {sky:'linear-gradient(#7dd3fc,#e0f2fe 70%,#fff)',gr:'linear-gradient(#f1f5f9,#cbd5e1)',deco:[['🏔️',0,58,74,''],['🏔️',38,70,62,''],['🌲',26,96,36,''],['☃️',63,106,30,'']],p:['❄️','fall']},
 {sky:'linear-gradient(#1e1b4b,#0f0a2e 60%,#020617)',gr:'linear-gradient(#1c1917,#020617)',deco:[['🌕',74,8,26,''],['🦇',20,22,16,'drift'],['🏚️',38,76,56,''],['💀',6,102,30,''],['⚰️',62,112,24,''],['🕯️',58,126,16,'sway'],['💀',69,130,14,''],['🕸️',0,0,26,'']],p:['✦','rise']},
 {sky:'linear-gradient(#38bdf8,#bae6fd 60%,#fef3c7)',gr:'linear-gradient(#f8fafc,#cbd5e1)',deco:[['🌈',30,10,58,''],['☁️',4,40,30,'drift'],['🏛️',40,72,60,''],['☁️',40,70,22,'drift'],['☁️',62,102,30,''],['🕊️',20,26,16,'drift']],p:['✨','fall']}];
let scTeamSig='',scHeroI=0,scLast=0;
function sceneBg(){if(!$('scene'))return;const sc=SCENES[S.realm%SCENES.length];{const b=$('sc-bg');if(b){const k='bg-'+REALM_BG[S.realm%REALM_BG.length];b.className='sc-bg';if(b.dataset.k!==k){b.dataset.k=k;b.innerHTML=`<div class="bgs" id="sc-bgs"><i class="${k}"></i></div>`;sceneAmbient(REALM_BG[S.realm%REALM_BG.length])}}$('scene').classList.add('painted');chapterTint()}{const L=SCN_LIGHT[S.realm%SCN_LIGHT.length]||SCN_LIGHT[0],st=$('scene').style;st.setProperty('--rim',L[0]);st.setProperty('--shd',L[1]);st.setProperty('--ray',L[2]);st.setProperty('--fog',L[3]);st.setProperty('--dust',L[4]);const d=$('sc-dust');if(d&&!d.childElementCount)d.innerHTML=Array.from({length:9},(_,i)=>`<i style="left:${(i*41+7)%95}%;top:${40+(i*29)%110}px;animation-delay:-${i*.8}s;animation-duration:${6+i%4}s"></i>`).join('')}$('sc-sky').style.background=sc.sky;$('sc-ground').style.background=sc.gr;
 let h=sc.deco.map(([e,x,y,sz,c],i)=>{const sky=c==='drift'||y<40,front=Math.max(0,y+sz-132),pos=sky?`top:${y}px;`:`bottom:${Math.round(Math.max(18,43-front*1.2))}px;`;return `<span class="${c}${sky?'':' gnd'}" style="left:${x}%;${pos}font-size:${sz}px;${c==='drift'?`animation-delay:-${i*9}s;`:''}">${e}</span>`}).join('');
 if(sc.p)for(let i=0;i<9;i++)h+=`<span class="${sc.p[1]==='fall'?'part':'rise'}" style="left:${(i*11+5)%100}%;font-size:${9+(i%3)*3}px;animation-duration:${4+(i%4)*1.5}s;animation-delay:-${i*0.9}s;color:#fde68a">${sc.p[0]}</span>`;
 $('sc-deco').innerHTML=h;const nt=$('sc-night');if(nt&&!nt.childElementCount)nt.innerHTML=Array.from({length:14},(_,i)=>`<i style="left:${(i*37)%100}%;top:${(i*23)%70}px;animation-delay:-${i*.3}s"></i>`).join('');$('scene').classList.toggle('nonight',S.realm%SCENES.length===4)}
function sceneTeam(force){if(!$('sc-team'))return;const tm=[champId()],sig=tm.join(',')+'|'+tm.map(h=>heroSprKey(h)).join(',')+'|'+tm.map(h=>{const p=petOf(h);return p&&S.pets.includes(p.id)?p.id+(isEvo(p.id)?'*':''):''}).join(',');
 if(sig===scTeamSig&&!force)return;scTeamSig=sig;const n=tm.length;$('sc-team').classList.toggle('solo',n===1);
 const ROLE={oracle:0,hunter:1,knight:2,assassin:3,guardian:4},LD=tm[0],rk=h=>h===LD?9:(ROLE[HEROES[h].key]??2);const fm=[...tm].sort((a,b)=>rk(a)-rk(b));
 $('sc-team').innerHTML=fm.map((h,i)=>{const p=petOf(h),pet=h===LD?'<span class="crown">👑</span>':'';
  const x=(n>4?0:4)+i*(n>4?19.5:n>3?21:n>2?26:32),y=(n>4?24:26)+(i%2)*(n>4?22:16);const pz=pzHtml(h),an=pz?'':anHtml(h,n>4?60:80),rg=!pz&&!an&&heroSprKey(h);return `<div class="sc-hero${pz?' pzh':rg?' rg':''}" data-h="${h}" style="left:${x}%;bottom:${y}px;z-index:${10-i%2}"><span class="av" style="animation-delay:-${i*.4}s">${pz||an||(rg?heroRig(h):spr(HEROES[h].avatar))}</span>${pet}<div class="sh"></div></div>`}).join('');
 {const pets=fm.map((h,i)=>[h,i]).filter(([h])=>{const p=petOf(h);return p&&S.pets.includes(p.id)});
  $('sc-team').insertAdjacentHTML('beforeend',pets.map(([h,i],j)=>{const p=petOf(h),x=(n>4?0:4)+i*(n>4?19.5:n>3?21:n>2?26:32)-3,fly=/eagle|hawk|raven|dragon|ქორ|ყვავ|დრაკონ/.test(p.id+p.name);
   return `<div class="sc-pet ${fly?'fly':'gnd'}" data-p="${p.id}" data-h="${h}" style="left:${x}%;bottom:${fly?70+(j%2)*10:6}px">${petSprKey(p)?spi(petSprKey(p),fly?28:30):spr(p.icon)}</div>`}).join(''))}
 $('sc-team').classList.remove('down')}
function scenePos(el){const sc=$('scene').getBoundingClientRect(),r=el.getBoundingClientRect();return {x:r.left-sc.left+r.width/2,y:r.top-sc.top+r.height/3}}
function sceneFx(cls,txt,x,y,color,ms){const fx=$('sc-fx');if(/^(banner|combo|rise2|coin|spark|fx-ring|fx-burst|fx-arc|fx-swing|fx-claw)/.test(cls))return null;if(!fx||fx.childElementCount>18)return null;if(cls==='banner')fx.querySelectorAll('.banner').forEach(x=>x.remove());const e=document.createElement('div');e.className=cls;e.textContent=txt;if(cls!=='banner'&&cls!=='combo'){e.style.left=x+'px';e.style.top=y+'px'}if(color)e.style.color=color;fx.appendChild(e);setTimeout(()=>e.remove(),ms||900);return e}
/* v57: one-shot classes are cleaned up after they play; otherwise a stale class later in the CSS silently blocks newer animations */
const SC_MOVE_H=['k-adv','k-dash','k-leap','k-cast','k-draw','k-blink','lunge'],SC_MOVE_M=['mcast','mslam','mswoop','bossrise','roar'],SC_REACT_M=['hit','kb'],SC_KEEP=['die','flee'];
const SC_DUR={'stepin':520,'adv':600,'hhit':300,'hatk':500,'k-adv':900,'k-dash':1250,'k-blink':850,'bossrise':1000,'enter':1000,'k-leap':750,'cheer':600};
const scRe=(el,c)=>{if(!el)return;const cl=el.classList;
 if(cl.contains('sc-hero')&&SC_MOVE_H.includes(c))SC_MOVE_H.forEach(x=>cl.remove(x));
 if(cl.contains('sc-mon')){if(SC_MOVE_M.includes(c))SC_MOVE_M.concat(SC_REACT_M).forEach(x=>cl.remove(x));else if(SC_REACT_M.includes(c)&&SC_MOVE_M.some(x=>cl.contains(x)))return}
 cl.remove(c);void el.offsetWidth;cl.add(c);if(SC_KEEP.includes(c))return;
 el._scT=el._scT||{};clearTimeout(el._scT[c]);el._scT[c]=setTimeout(()=>cl.remove(c),SC_DUR[c]||700)};
// გმირის შეტევა: თითოეული გმირი თავისი ეფექტით

function anPlay(he){const a=he.querySelector('.anim');if(!a)return false;a.classList.remove('play');void a.offsetWidth;a.classList.add('play');clearTimeout(a._t);a._t=setTimeout(()=>a.classList.remove('play'),ANIM[HEROES[+he.dataset.h].key].d+40);return true}
function sceneAttack(manual){if(!scVis()||!mon)return;const hs=[...document.querySelectorAll('#sc-team .sc-hero')];if(!hs.length)return;
 const he=hs[(scHeroI++)%hs.length],key=HEROES[+he.dataset.h].key,mi=$('sc-mi'),m=scenePos(mi),h=scenePos(he);
 if(manual&&he._busyT&&performance.now()<he._busyT){const sm0=$('sc-mon');scRe(sm0,'hit');sceneSparks(m.x,m.y,2);sceneFx('fx-arc','',m.x-30,m.y-30,null,300);return}
 he._busyT=performance.now()+1050;
 const monW=(mi.querySelector('.rig')||mi).getBoundingClientRect().width||48;
 const dx=Math.max(20,m.x-h.x-(monW*.5+32));
 he.style.setProperty('--dx',dx+'px');
 const pzEl=he.querySelector('.pz');
 if(pzEl&&!lowfx){const stepPx=Math.max(24,PZ_H*.45),steps=Math.max(2,Math.min(8,Math.round(dx/stepPx))),dur=Math.max(.24,Math.min(.62,(steps*.11))).toFixed(2)+'s';pzEl.style.setProperty('--run-dur',dur)}
 const sm=$('sc-mon');
 const target=mon;const hit=(t,f)=>setTimeout(()=>{if(!mon||mon!==target||dying||!he.isConnected)return;f&&f();scRe(sm,'hit');scRe(sm,'kb');if(!lowfx)hitStop(45);sceneSparks(m.x,m.y,manual?4:2)},t);
 const el=(cls,x,y,ms,st)=>{const e=sceneFx(cls,'',x,y,null,ms);if(e&&st)Object.assign(e.style,st);return e};
 if(key==='knight'&&anPlay(he)){scRe(he,'k-adv');hit(570,()=>{el('fx-arc',m.x-30,m.y-30,380);el('fx-arc a2',m.x-26,m.y-22,380)})}
 else if(key==='knight'){scRe(he,'k-dash');[120,260].forEach(t=>setTimeout(()=>{try{const q=scenePos(he);sceneSparks(q.x+10,q.y+36,1,'💨')}catch(e){}},t));setTimeout(()=>{const q=scenePos(he);el('fx-swing',q.x-6,q.y-46,280)},560);hit(570,()=>{el('fx-arc',m.x-30,m.y-30,380);el('fx-arc a2',m.x-26,m.y-22,380)})}
 else if(key==='guardian'){const pzh=he.classList.contains('pzh');scRe(he,pzh?'k-dash':'k-leap');hit(570,()=>{el('fx-ring',m.x-40,m.y+26,520);el('fx-ring r2',m.x-30,m.y+28,520)})}
 else if(key==='oracle'){he.style.setProperty('--dx','0px');scRe(he,'k-cast');hit(570,()=>{const o=el('fx-orb',h.x+12,h.y-6,360);if(o)requestAnimationFrame(()=>requestAnimationFrame(()=>{o.style.left=m.x-12+'px';o.style.top=m.y-4+'px'}));el('fx-burst',m.x-26,m.y-24,360)})}
 else if(key==='hunter'&&anPlay(he)){he.style.setProperty('--dx','0px');const n=manual?3:1;for(let i=0;i<n;i++)setTimeout(()=>{const a=el('fx-arrow',h.x+14,h.y-2+i*4,280);if(a)requestAnimationFrame(()=>requestAnimationFrame(()=>{a.style.left=m.x-18+'px';a.style.top=m.y+4-i*5+'px'}))},570+i*60);hit(570,()=>el('fx-zap',m.x-14,m.y-30,280))}
 else if(key==='hunter'){he.style.setProperty('--dx','0px');scRe(he,'k-draw');const n=manual?3:1;for(let i=0;i<n;i++)setTimeout(()=>{const a=el('fx-arrow',h.x+12,h.y+2+i*4,280);if(a)requestAnimationFrame(()=>requestAnimationFrame(()=>{a.style.left=m.x-18+'px';a.style.top=m.y+4-i*5+'px'}))},570+i*60);hit(570,()=>el('fx-zap',m.x-14,m.y-30,280))}
 else if(key==='assassin'){scRe(he,'k-blink');hit(570,()=>{el('fx-x',m.x-24,m.y-22,340)})}
 else {scRe(he,'lunge');hit(570,()=>sceneFx('slash','⚔️',m.x-22,m.y-16,null,340))}}
function sceneSpell(){if(!scVis())return;const hs=[...document.querySelectorAll('#sc-team .sc-hero')],m=scenePos($('sc-mi'));
 hs.forEach((he,i)=>{he.classList.add('cast');setTimeout(()=>he.classList.remove('cast'),700);const h=scenePos(he);setTimeout(()=>{const p=sceneFx('proj','🔥',h.x,h.y,null,450);if(p)requestAnimationFrame(()=>{p.style.left=m.x-12+'px';p.style.top=m.y+'px';p.style.fontSize='30px'})},i*90)});
 setTimeout(()=>{sceneFx('slash','🔥',m.x-24,m.y-20,null,400);scRe($('sc-mon'),'hit');scRe($('scene'),'arenaShake')},330)}
function sceneNum(n,spell,shield){if(!scVis())return;const m=scenePos($('sc-mi')),big=!shield&&mon&&mon.max>0&&n>=mon.max*.3;const rg=$('sc-mi').querySelector('.rig,.spr'),hh=rg?rg.offsetHeight:60;{const fx=$('sc-fx');if(fx){let q=[...fx.querySelectorAll('.num:not(.crit)')];while(q.length>1){q[0].remove();q=[...fx.querySelectorAll('.num:not(.crit)')]}}}const e=sceneFx('num'+(big?' big':''),shield?'🛡️':'-'+fmt(n)+(big?'':''),m.x-34+((window.__nc=(window.__nc||0)+1)%2)*30,m.y-hh*.26-(window.__nc%2)*10,spell?'#22d3ee':'#fde047',750);if(big&&mon.hp>0)scRe($('sc-mon'),'hit')}
function sceneMonAtk(dmgTaken){if(!scVis()||!mon)return;
 setTimeout(()=>{if(!mon||dying||!scVis())return;const mo=$('sc-mon'),hs=[...document.querySelectorAll('#sc-team .sc-hero')];if(!hs.length)return;
  const tg=hs[0];mo.classList.remove('enter');
  const a=scenePos($('sc-mi')),b=scenePos(tg);
  const safeGap=Math.max(0,a.x-b.x-96);
  mo.style.setProperty('--mx',-Math.min(46,Math.max(8,Math.floor(safeGap*.6)))+'px');
  scRe(mo,'atk');clearTimeout(mo._at);mo._at=setTimeout(()=>mo.classList.remove('atk'),440);
  setTimeout(()=>{if(!mon||dying)return;const p=scenePos(tg);
   if(dmgTaken<=0){sceneFx('num','🛡️',p.x-6,p.y-24,'#fbbf24',700);return}
   if(!lowfx){hitStop(40);sceneSparks(p.x+14,p.y-8,3)}sceneFx('num','-'+fmt(Math.round(dmgTaken)),p.x+6,p.y-26,'#f87171',850)},200)},380)}
function sceneMonDie(g){if(!scVis())return;const mo=$('sc-mon');if(!mo)return;
 mo.classList.remove('charge','ph2','hit','kb','atk','mcast','mslam','mswoop','roar');
 scRe(mo,'die');dieStrip=mo.classList.contains('hs');if(!S.hold)setTimeout(sceneWalk,dieStrip?520:180);
 const m=scenePos($('sc-mi'));if(mon)sceneSparks(m.x,m.y,4,DIE_FX[mon.trait]||'✦')}
/* v59: 👹 ხროვის რეჟიმი — ჩვეულებრივ ტალღაზე მონსტრების ჯგუფი მოდის; მათემატიკა იგივეა (ჯგუფი = მონსტრის საერთო სიცოცხლე) */
const hordeOk=()=>false;
const hordeN=(w,esc)=>lowfx?3:esc?6:(w<6?3:4+(w%3));
const HPOS=[[2,30,.84],[-3,46,.74],[12,50,.7],[7,64,.62],[-2,70,.58]];
function hordeRender(){const h=$('sc-horde');if(!h)return;h.innerHTML='';$('sc-mon').classList.remove('horde');if(!mon||!hordeOk()){if(mon)mon._hN=0;return}
 const N=hordeN(S.wave,!!mon.esc);mon._hN=N;$('sc-mon').classList.add('horde');mon._hK=N;const k=monSprKey(mon.base);
 h.innerHTML=Array.from({length:0},(_,i)=>{const [r,b,sc]=HPOS[i];return `<div class="hm" style="right:${r}%;bottom:${b}px;--hs:${sc};--hd:${(i*.11).toFixed(2)}s;z-index:${9-i}"><div class="hmh"><div></div></div>${rig(k,70,120)}</div>`}).join('');
 clearTimeout(h._in);h._in=setTimeout(()=>h.querySelectorAll('.hm').forEach(e=>e.classList.add('in')),1500);hordeCount()}
function hordeCount(){const w=$('sc-wave');if(w&&mon&&mon._hN)w.textContent=`${realmIcon()} ${LANG==='en'?'Wave':'ტალღა'} ${S.wave} · 👹 ${mon._hK}/${mon._hN}${mon.esc?' → 👑':''}`}
function hordeUpd(){if(!mon||!mon._hN)return;const f=Math.max(0,mon.hp/mon.max)*mon._hN,k=Math.max(1,Math.ceil(f-1e-9));
 const seg=Math.max(0,Math.min(1,f-(k-1)));const bar=$('sc-mhp');if(bar)bar.style.width=(seg*100)+'%';
 let d=0;while(mon._hK>k){mon._hK--;setTimeout(hordeKill,d);d+=140}hordeCount()}
function hordeKill(){if(!scVis()||!mon||!mon._hN||dying)return;const mi=$('sc-mi'),sc=$('scene').getBoundingClientRect(),r=mi.getBoundingClientRect();
 const c=document.createElement('div');c.className='hko';c.innerHTML=mi.innerHTML;c.style.left=(r.left-sc.left)+'px';c.style.top=(r.top-sc.top)+'px';c.style.width=r.width+'px';c.style.height=r.height+'px';$('sc-fx').appendChild(c);setTimeout(()=>c.remove(),800);
 const p=scenePos(mi);sceneSparks(p.x,p.y,8,'✦');sceneFx('fx-burst',' ',p.x-30,p.y-20,null,420);hitStop(60);
 const nx=document.querySelector('#sc-horde .hm:not(.gone)');if(nx){nx.classList.add('gone');setTimeout(()=>nx.remove(),260)}
 const mo=$('sc-mon');scRe(mo,'stepin');document.querySelectorAll('#sc-horde .hm:not(.gone)').forEach(e=>{e.classList.add('in');scRe(e,'adv')})}
function sceneSpawn(){if(!$('scene')||!mon)return;try{chapterCheck();sagaCheck()}catch(e){}const mo=$('sc-mon');
 mo.classList.remove('die','hit','kb','atk','mcast','mslam','mswoop','roar','charge','ph2','has-mz');
 const hasMz=!!(monSprKey(mon.base)&&MZ[monSprKey(mon.base)]);
 mo.className='sc-mon '+(hasMz?'has-mz ':'')+(STRIP_DIE.has(monShowKey(mon))?'hs ':'')+(isLord()?'lord':mon.boss?'boss':'')+' t-'+mon.trait+(mon.elite?' elite':'')+(mon.treasure?' treasure':'');
 $('sc-mi').innerHTML=`<span class="au" style="--au:${TRAIT_AU[mon.trait]||'#fff0'}"></span>`+(monSprKey(mon.base)?rig(monShowKey(mon),isLord()?144:mon.boss?122:mon.treasure?66:hordeOk()?88:96,isLord()?172:mon.boss?190:150):spr(mon.icon))+(mon.boss?`<span class="crown">${isLord()?'👑':'💢'}</span>`:'');
 if(mon.boss&&!mon.esc&&scVis()){try{const sc=$('scene'),o=sc.querySelector('.bossbn');if(o)o.remove();const d=document.createElement('div');d.className='bossbn';d.textContent=(isLord()?'👑 ':'💢 ')+mon.name.replace(/^👑\s*/,'');sc.appendChild(d);setTimeout(()=>d.remove(),1900)}catch(e){}}
 scRe(mo,'enter');clearTimeout(mo._et);mo._et=setTimeout(()=>mo.classList.remove('enter'),900);sceneHp();hordeRender();hordeUpd();sceneMonName();
 if($('sc-team').classList.contains('down')){$('sc-team').classList.remove('down')}}
function sceneHp(){if(!$('sc-mhp')||!mon)return;$('sc-mhp').style.width=Math.max(0,Math.min(100,mon.hp/mon.max*100))+'%';$('sc-wave').textContent=`${realmIcon()} ტალღა ${S.wave}`+(mon.boss?' · 👑':'');if(mon._hN)hordeUpd()}
function sceneDown(){if(!$('sc-team'))return;$('sc-team').classList.add('down');if(scVis()){const h=document.querySelector('#sc-team .sc-hero');if(h){const p=scenePos(h);sceneFx('rise2','💀',p.x+20,p.y-10,'#fff',1200)}}}

/* ===== v21: მონსტრების პარკი — ელიტური მონსტრები, საგანძურის გობლინი, ბესტიარი ===== */
const TREASURE=['საგანძურის გობლინი','💰'],ELITE_P=.08,TREASURE_P=.025,TREASURE_T=10000;
var treasureCd=0;
function bestList(){if(bestList.c)return bestList.c;const a=[],add=(n,i,t)=>{if(!a.some(x=>x[0]===n))a.push([n,i,t])};
 MONSTERS.forEach(m=>add(m[0],m[1],m[5]));MONSTERS_B.forEach(m=>add(m[0],m[1],m[5]));REALM_MON.forEach(r=>r&&r.forEach(m=>add(m[0],m[1],m[5])));
 LORDS.forEach(L=>add(L[1],L[0],'lord'));add(TREASURE[0],TREASURE[1],'treasure');return bestList.c=a}
const bstStar=k=>k>=1000?3:k>=100?2:k>=10?1:0;
var bestStarsC=-1;
function bestStars(){if(bestStarsC<0){bestStarsC=0;for(const k in S.best)bestStarsC+=bstStar(S.best[k])}return bestStarsC}
const bestMul=()=>1+.01*bestStars();
function bestAdd(k,n,quiet){if(!k)return;const a=S.best[k]||0,b=Math.min(1e15,a+(n||1));S.best[k]=b;if(bstStar(b)>bstStar(a)){bestStarsC=-1;if(!quiet){const e=bestList().find(x=>x[0]===k);toast(`📖 ${e?e[1]:''} ${k} ${'★'.repeat(bstStar(b))} · +1% ATK`)}}}
function rollSpecial(w,boss){if(boss||w>=REALM_CAP)return null;const r=Math.random();
 if(w>=10&&Date.now()>treasureCd&&r<TREASURE_P)return 'treasure';if(w>=20&&r<TREASURE_P+ELITE_P)return 'elite';return null}
function bestBoxUI(){if(!$('bst'))return;const L=bestList();let seen=0;
 $('bst').innerHTML=L.map(([n,i,t],k)=>{const c=S.best[n]||0,st=bstStar(c);if(c)seen++;return `<button class="bst ${c?'s'+st:'un'}" onclick="bestInfo(${k})"><span>${monSprKey(n)?spi(monSprKey(n),30,'',36):i}</span><b>${'★'.repeat(st)}</b></button>`}).join('');
 $('bst-sum').textContent=`${seen}/${L.length} · ★${bestStars()} · +${bestStars()}% ATK`}
function bestInfo(k){const e=bestList()[k];if(!e)return;const c=S.best[e[0]]||0,st=bstStar(c),nx=[10,100,1000][st];
 if(!c)return toast('❓ ჯერ არ შეგხვედრიათ');if(openMonArt(e[0],e[1],`${'★'.repeat(st)||'☆'} · მოკლული: ${fmt(c)}`))return;toast(`${e[1]} ${e[0]} · ${'★'.repeat(st)||'☆'} · მოკლული: ${fmt(c)}${nx?` · შემდეგი ★: ${fmt(nx)}`:' · MAX'}`)}
function treasureEscape(){if(!mon||!mon.treasure||mon.hp<=0||dying)return;dying=true;treasureCd=Date.now()+60000;log('💨 საგანძურის გობლინი გაიქცა!');toast('💨 საგანძურის გობლინი გაიქცა!');
 if(scVis())scRe($('sc-mon'),'flee');clearTimeout(spT);spT=setTimeout(()=>{dying=false;mon=null;spawn();ui()},700)}
const TRAIT_AU={regen:'#22c55e88',drain:'#8b5cf688',breath:'#f9731688',armor:'#94a3b866',gold:'#facc1577',crit:'#ef444477',fast:'#38bdf866',pierce:'#e2e8f055'};
const DIE_FX={armor:'⛰️',regen:'🍃',breath:'🔥',drain:'🌀',gold:'💰',fast:'💨',crit:'💢',pierce:'🗡️'};
function sceneMonName(){const e=$('sc-mn');if(!e||!mon)return;let t=mon.name;if(mon.treasure)t+=` · ${Math.max(0,Math.ceil((TREASURE_T-(Date.now()-mon.t0))/1000))}წმ`;
 if(e.textContent!==t)e.textContent=t;e.className='mn'+(mon.elite?' el':mon.treasure?' tr':'')}
const spr=ic=>`<span class="spr"><i class="b">${ic}</i><i class="s">${ic}</i><i class="h">${ic}</i></span>`;
const SCN_LIGHT=[['#fff3c4','#14213d','#fff5','#ffffff26','#fffbe6'],['#d9f99d','#052e16','#d9f99d44','#bbf7d030','#d9f99d'],['#fdba74','#2a0a00','#fb923c44','#f9731630','#fed7aa'],['#e0f2fe','#0c1e3c','#e0f2fe55','#f0f9ff40','#ffffff'],['#d8b4fe','#12051f','#a855f733','#7c3aed30','#e9d5ff'],['#fef9c3','#1e3a5f','#fff8','#ffffff33','#fef9c3']];
const ART={assassin1:"art/ai-assassin1.webp",assassin2:"art/ai-assassin2.webp",assassin0:"art/ai-assassin0.webp",knight0:"art/ai-knight0.webp",knight1:"art/ai-knight1.webp",knight2:"art/ai-knight2.webp",oracle0:"art/ai-oracle0.webp",oracle1:"art/ai-oracle1.webp",oracle2:"art/ai-oracle2.webp",hunter0:"art/ai-hunter0.webp",hunter1:"art/ai-hunter1.webp",hunter2:"art/ai-hunter2.webp",gorgol0:"art/ai-gorgol0.webp",gorgol1:"art/ai-gorgol1.webp",gorgol2:"art/ai-gorgol2.webp",wraith0:"art/ai-wraith0.webp",void0:"art/ai-void0.webp",sentinel0:"art/ai-sentinel0.webp",maul0:"art/ai-maul0.webp",maul1:"art/ai-maul1.webp",maul2:"art/ai-maul2.webp",bow0:"art/ai-bow0.webp",bow1:"art/ai-bow1.webp",bow2:"art/ai-bow2.webp",cloak0:"art/ai-cloak0.webp",cloak1:"art/ai-cloak1.webp",cloak2:"art/ai-cloak2.webp",guardian1:"art/ai-guardian1.webp",guardian2:"art/ai-guardian2.webp"};

/* v28: 🎨 ნახატები: გმირების ევოლუცია (3 სახე) და მონსტრების პორტრეტები */
(function(){const st=document.createElement('style');st.textContent='';document.head.appendChild(st)})();
(function(){const st=document.createElement('style');st.textContent=Object.keys(ART).map(k=>`.ai-${k}{background-image:url(${ART[k]})}.skart.ai-${k}{background-image:linear-gradient(#0206172e,#020617d9 78%),url(${ART[k]})!important}`).join('');document.head.appendChild(st)})();
const HERO_ART={knight:{img:['knight0','knight1','knight2'],nm:['შეგირდი მჭედელი','ვულკანური რაინდი','მზის ავატარი']},
 oracle:{img:['oracle0','oracle1','oracle2'],nm:['ტყის ქურუმი','ჭაობის აჩრდილი','ეთერის ქალღმერთი']},
 assassin:{img:['assassin0','assassin1','assassin2'],nm:['კორვო','ღამის დანა','იისფერი ალი']},
 hunter:{img:['hunter0','hunter1','hunter2'],nm:['მთის მზვერავი','ქარიშხლის მაცნე','ცის მბრძანებელი']},
 guardian:{img:['sentinel0','guardian1','guardian2'],nm:['საათის მექანიზმის მცველი','მწვანე რუნების მბრძანებელი','ცისფერი კრისტალის ტიტანი']}};
const ART_LV=[1,100,300],ART_ST=['ჩვეულებრივი','გამოღვიძებული','მითიური ევოლუცია'];
const heroMaxLv=id=>Math.max(S.heroMax[id]||1,S.levels[id]||1);
function heroStage(id){const a=HERO_ART[HEROES[id].key];if(!a)return -1;let st=0;for(let i=0;i<a.img.length;i++)if(heroMaxLv(id)>=ART_LV[i])st=i;return st}
function heroSkin(id){const a=HERO_ART[HEROES[id].key];if(!a)return null;const mx=heroStage(id);let k=S.heroSkin[id];if(!(k>=0&&k<=mx))k=mx;return a.img[k]}
function artTrack(){let up=null;for(const h of HEROES){const L=S.levels[h.id]||1;if(L>(S.heroMax[h.id]||1)){const a=HERO_ART[h.key],before=a?heroStage(h.id):0;S.heroMax[h.id]=L;if(a&&heroStage(h.id)>before)up=[h,heroStage(h.id)]}}
 if(up){const [h,st]=up,a=HERO_ART[h.key];S.heroSkin[h.id]=st;setTimeout(()=>{toast(`✨ ${h.name}: ${ART_ST[st]} · ${a.nm[st]}!`);if(typeof renderHeroes==='function'&&!$('heroes').closest('.hidden'))renderHeroes();renderSkills&&renderSkills()},0)}}
function heroThumb(h,big){const im=heroSkin(h.id);if(!im)return `<div class="w-12 h-12 bg-slate-950 rounded-xl flex items-center justify-center text-2xl">${h.avatar}</div>`;const st=heroStage(h.id);
 return `<button onclick="openHeroArt(${h.id})" class="hart st${st} ai-${im}"><span>${['','✦','✦✦'][st]||''}</span></button>`}
function openHeroArt(id){const h=HEROES[id],a=HERO_ART[h.key];if(!a)return;const mx=heroStage(id),cur=Math.min(S.heroSkin[id]>=0?S.heroSkin[id]:mx,mx);artView={t:'h',id,sel:cur};renderArt();$('art-modal').classList.remove('hidden')}
let artView=null;
function renderArt(){if(!artView)return;const b=$('art-body');if(artView.t==='h'){const h=HEROES[artView.id],a=HERO_ART[h.key],mx=heroStage(h.id),k=artView.sel;
 b.innerHTML=`<div class="art-big st${k} ai-${a.img[k]}"><div class="art-cap"><div class="text-[10px] tracking-widest text-amber-300/90">${ART_ST[k]}</div><div class="text-base font-black text-amber-100">${a.nm[k]}</div><div class="text-[10px] text-slate-300">${h.avatar} ${h.name} · Lv.${S.levels[h.id]||1}</div></div></div>
 ${a.img.length>1?`<div class="grid grid-cols-3 gap-2">${a.img.map((im,i)=>`<button onclick="artView.sel=${i};renderArt()" class="art-th ${i===k?'on':''} ${i>mx?'lock':''} ai-${im}">${i>mx?`<span>🔒<br>Lv.${ART_LV[i]}</span>`:''}</button>`).join('')}</div>`:''}
 <div class="text-[10px] text-slate-400 text-center">${a.img.length>1?`გმირის სახე იცვლება მაქსიმალური დონით: Lv.${ART_LV[1]} → ${ART_ST[1]}, Lv.${ART_LV[2]} → ${ART_ST[2]}. დონე აღორძინებისას ნულდება, მიღწეული სახე კი რჩება.`:'ამ გმირს ერთი სახე აქვს.'}</div>
 ${k<=mx&&a.img.length>1?`<button onclick="S.heroSkin[${h.id}]=${k};save();ui();$('art-modal').classList.add('hidden')" class="btn w-full !py-2">${(S.heroSkin[h.id]>=0?S.heroSkin[h.id]:mx)===k?'✅ არჩეულია':'✔️ ამ სახის არჩევა'}</button>`:''}`}
 else if(artView.t==='i'){const it=ITEMS.find(i=>i.id===artView.id),a=ITEM_ART[artView.id],mx=itemStage(it.id),k=artView.sel;
 b.innerHTML=`<div class="art-big st${k} ai-${a.img[k]}"><div class="art-cap"><div class="text-[10px] tracking-widest text-amber-300/90">${ART_ST[k]}</div><div class="text-base font-black text-amber-100">${a.nm[k]}</div><div class="text-[10px] text-slate-300">${it.name} · Lv.${S.inv[it.id]||0} · ⭐${(S.stars&&S.stars[it.id])||0}/${STAR_MAX}</div></div></div>
 <div class="grid grid-cols-3 gap-2">${a.img.map((im,i)=>`<button onclick="artView.sel=${i};renderArt()" class="art-th ${i===k?'on':''} ${i>mx?'lock':''} ai-${im}">${i>mx?`<span>🔒<br>⭐${ITEM_ST[i]}</span>`:''}</button>`).join('')}</div>
 <div class="text-[10px] text-slate-400 text-center">ნივთის სახე იცვლება ⭐ ვარსკვლავებით: ⭐${ITEM_ST[1]} → ${ART_ST[1]}, ⭐${ITEM_ST[2]} → ${ART_ST[2]}.</div><button onclick="$('art-modal').classList.add('hidden')" class="btn btn2 w-full !py-2">კარგი</button>`}
 else{const m=artView;b.innerHTML=`<div class="art-big sq ai-${m.img}"><div class="art-cap"><div class="text-base font-black text-rose-100">${m.icon} ${m.name}</div><div class="text-[10px] text-slate-300">${m.sub||''}</div></div></div><button onclick="$('art-modal').classList.add('hidden')" class="btn btn2 w-full !py-2">კარგი</button>`}}
const MON_ART={'მაგმის გოლემი':()=>'gorgol'+Math.min(2,Math.floor(S.realm/2)),'ჰადესი':()=>'wraith0','ობობა-დედოფალი':()=>'void0'};

function openMonArt(k,icon,sub){const f=MON_ART[k];if(!f)return false;artView={t:'m',img:f(),name:k,icon,sub};renderArt();$('art-modal').classList.remove('hidden');return true}

/* v29: 🗡️ ნივთების ნახატები (3 სახე ⭐ ვარსკვლავებით) */
const ITEM_ART={phoenix_sword:{img:['maul0','maul1','maul2'],nm:['ტიტანის ურო','ვულკანური ურო','მზის გული']},
 storm_bow:{img:['bow0','bow1','bow2'],nm:['ნიავის მშვილდი','ჭექა-ქუხილის მშვილდი','ცის რისხვა']},
 astral_mantle:{img:['cloak0','cloak1','cloak2'],nm:['ნისლის მოსასხამი და კოლბა','ჩრდილის ქსოვილი და ელექსირი','ეთერის ფრთები და ფენიქსის ცრემლი']}};
const ITEM_ST=[0,2,5];
const itemStage=id=>{const st=(S.stars&&S.stars[id])||0;return st>=ITEM_ST[2]?2:st>=ITEM_ST[1]?1:0};
function openItemArt(id){const it=ITEMS.find(i=>i.id===id),a=ITEM_ART[id];if(!it||!a)return;artView={t:'i',id,sel:itemStage(id)};renderArt();$('art-modal').classList.remove('hidden')}

/* v30: 🎨 ნამდვილი სპრაიტები: გმირები, ცხოველები, მონსტრები, ფონები, ნივთების ხატულები */
const SPR_AR={"b_mimic":1.25,"b_cerebrol":1.25,"b_minotaur":1.25,"b_assassin":1.25,"b_wasp":1.25,"b_spectral":1.5,"b_razor":1.25,"b_hydra":1.25,"m_cerebrol":1.25,"celdragon":1.183,"icearcher":0.914,"icemage":0.695,"icequeen":0.787,"penguin":0.778,"phoenix":0.966,"skywhale":2.222,"stormgiant":0.827,"treasure":0.798,"c_purpledemon":1.404,"h_guardian0":0.98,"h_hunter0":0.923,"h_knight0":0.709,"h_knight1":0.763,"h_knight2":0.899,"h_oracle0":0.922,"l_dragon":1.25,"l_lich":1.28,"l_magma":0.778,"l_treant":1.568,"p_dragon":1.017,"p_eagle":1.091,"p_panther":1.435,"p_wolf":1.415,"c_icedragon":1.595,"c_reaper":1.044,"pw2":1.271,"pg2":1.304,"pd2":2.0,"h_guardian1":1.178,"h_guardian2":1.149,"n_owl":1.675,"n_wyrm":1.367,"n_chimera":1.25,"b_chimera":1.25,"n_hydra":1.25,"n_ooze":1.25,"b_ooze":1.25,"n_icewolf":1.532,"n_lizking":1.25,"b_lizking":1.25,"n_medusa":0.789,"n_owlbear":1.009,"n_faerie":0.908,"n_assassin":1.25,"n_myconid":1.25,"b_myconid":1.25,"n_mech":1.006,"n_harpy":1.145,"n_sprites":1.25,"b_sprites":1.25,"n_gryphon":1.111,"n_shambler":1.246,"n_swamptree":1.221,"n_zombie":0.558,"n_ironbark":1.25,"b_ironbark":1.25,"n_gargoyle":1.538,"n_ettercap":1.13,"n_beetle":1.168,"n_magolem":1.0,"n_yeti":0.979,"n_magfiend":0.995,"n_minotaur":1.25,"n_rust":1.338,"n_hellhound":1.316,"n_voidgolem":1.059,"n_imp":1.246,"h_assassin0":0.834,"h_oracle1":0.838,"h_hunter1":0.599,"h_oracle2":0.938,"h_hunter2":0.956,"h_assassin1":0.83,"h_assassin2":0.852,"p_panther2":1.235,"p_raven":1.084,"p_raven2":1.21,"m_mimic":0.792,"m_razor":1.25,"m_cerebrol":0.672,"m_wasp":1.25,"m_spectral":1.5,"m_scarab":1.25,"b_scarab":1.25,"m_shade":1.25,"b_shade":1.25,"m_lurker":1.108,"m_verdant":1.129,"m_lavaliz":2.101,"m_wendigo":0.628,"m_crawler":1.246,"m_flesh":0.825,"m_toxic":0.963,"m_obsidian":0.94,"m_mechliz":0.889};
const MON_SPR={"ჭაობის არსება":"n_ooze","ტყის ყაჩაღი":"n_assassin","რკინისქერქა ხე":"n_ironbark","ტყის სული":"n_sprites","ხვლიკი მეომარი":"n_lizking","სოკო-მონსტრი":"n_myconid","ბოროტი ენტი":"n_swamptree","ობობა-დედოფალი":"n_ettercap","ცეცხლის იმპი":"n_imp","ლავის ძაღლი":"n_rust","მაგმის გოლემი":"n_magolem","ცეცხლის ფრინველი":"phoenix","ყინულის პინგვინი":"penguin","იეტი":"n_yeti","ყინულის ჯადოქარი":"icemage","ყინულის მშვილდოსანი":"icearcher","ყინულის დრაკონი":"c_icedragon","ქვესკნელის იმპი":"c_purpledemon","ჯოჯოხეთის ძაღლი":"n_hellhound","ზომბი":"n_zombie","სულების მომკელი":"c_reaper","ჯოჯოხეთის ეშმაკი":"n_voidgolem","ცის ვეშაპი":"skywhale","ჰარპია":"n_harpy","გრიფონი":"n_gryphon","ციური დრაკონი":"celdragon","ტიამატი":"l_dragon","უძველესი ენტი":"l_treant","ცეცხლის ტიტანი":"l_magma","ყინულის დედოფალი":"icequeen","ჰადესი":"l_lich","ზევსი":"stormgiant","საგანძურის გობლინი":"treasure","მინოტავრი":"n_minotaur","ქიმერა":"n_chimera","ჰიდრა":"n_hydra","ფერია-დრაკონი":"n_faerie","გორგონა":"n_medusa","ბუ-დათვი":"n_owlbear","ჭაობის ურჩხული":"n_shambler","ქვიშის ვეშაპი":"n_wyrm","მაგმის ეშმაკი":"n_magfiend","ოქროს ხოჭო-რაინდი":"n_beetle","ყინულის კრისტალის მგელი":"n_icewolf","ქარიშხლის გარგოილი":"n_gargoyle","ვარსკვლავური ბუ":"n_owl","მექანიკური ურჩხული":"n_mech","მიმიკი":"m_mimic","ბასრფრთა":"m_razor","ტვინთმწოველი":"m_cerebrol","კრაზანების დედოფალი":"m_wasp","აჩრდილი ქიმერა":"m_spectral","სკარაბეების ლორდი":"m_scarab","ჩრდილის ფანტომი":"m_shade","უფსკრულის ურჩხული":"m_lurker","ტყის მცველი":"m_verdant","ლავის ხვლიკი":"m_lavaliz","ვენდიგო":"m_wendigo","კრისტალის მხოხავი":"m_crawler","ხორცის გოლემი":"m_flesh","შხამიანი მუტანტი":"m_toxic","ობსიდიანის გოლემი":"m_obsidian","მექანიკური ხვლიკი":"m_mechliz"};
const ITEM_ICO={"phoenix_armor":["k_chest0","k_chest1","k_chest2","k_chest3"],"phoenix_helm":["k_helm0","k_helm1","k_helm2","k_helm3"],"phoenix_gloves":["k_glove0","k_glove1","k_glove2","k_glove3"],"phoenix_boots":["k_boot0","k_boot1","k_boot2","k_boot3"],"phoenix_amulet":["k_neck0","k_neck1","k_neck2","k_neck3"],"phoenix_ring":["k_ring0","k_ring1","k_ring2","k_ring3"],"phoenix_belt":["k_belt0","k_belt1","k_belt2","k_belt3"],"astral_wand":["o_staff0","o_staff1","o_staff2","o_staff3"],"astral_hood":["o_hat0","o_hat1","o_hat2","o_hat3"],"astral_gloves":["o_glove0","o_glove1","o_glove2","o_glove3"],"astral_slippers":["o_boot0","o_boot1","o_boot2","o_boot3"],"astral_amulet":["o_amu0","o_amu1","o_amu2","o_amu3"],"astral_ring":["o_ring0","o_ring1","o_ring2","o_ring3"],"astral_belt":["o_sash0","o_sash1","o_sash2","o_sash3"],"guardian_axe":["g_axe0","g_axe1","g_axe2","g_axe3"],"titan_armor":["g_chest0","g_chest1","g_chest2","g_chest3"],"guardian_helm":["g_helm0","g_helm1","g_helm2","g_helm3"],"titan_gauntlet":["g_glove0","g_glove1","g_glove2","g_glove3"],"titan_greaves":["g_boot0","g_boot1","g_boot2","g_boot3"],"titan_amulet":["g_amu0","g_amu1","g_amu2","g_amu3"],"titan_ring":["g_ring0","g_ring1","g_ring2","g_ring3"],"storm_armor":["h_tunic0","h_tunic1","h_tunic2","h_tunic3"],"storm_hood":["h_hood0","h_hood1","h_hood2","h_hood3"],"storm_gloves":["h_glove0","h_glove1","h_glove2","h_glove3"],"storm_boots":["h_boot0","h_boot1","h_boot2","h_boot3"],"storm_amulet":["h_pend0","h_pend1","h_pend2","h_pend3"],"storm_ring":["h_ring0","h_ring1","h_ring2","h_ring3"],"storm_belt":["h_quiver0","h_quiver1","h_quiver2","h_quiver3"],"shadow_daggers":["a_dag0","a_dag1","a_dag2","a_dag3"],"shadow_vest":["a_vest0","a_vest1","a_vest2","a_vest3"],"shadow_hood":["a_hood0","a_hood1","a_hood2","a_hood3"],"shadow_bracers":["a_brace0","a_brace1","a_brace2","a_brace3"],"shadow_boots":["a_boot0","a_boot1","a_boot2","a_boot3"],"shadow_amulet":["a_amu0","a_amu1","a_amu2","a_amu3"],"shadow_ring":["a_ring0","a_ring1","a_ring2","a_ring3"],"shadow_belt":["a_belt0","a_belt1","a_belt2","a_belt3"],"titan_belt":["g_belt0","g_belt1","g_belt2","g_belt3"]};
const BEST_MIG={"კერბერი":"მგელი","ჰიდრა":"ჭაობის არსება","გორგონა":"მოჩვენება","მინოტავრი":"რქიანი ხარი","ციკლოპი":"ტყის ყაჩაღი","ქიმერა":"გიგანტური ობობა","დრაკონი":"ლიჩი","ლეპრეკონი":"გიგანტური კურდღელი","ფენრირი":"გიგანტური რწყილი","კრაკენი":"რკინისქერქა ხე","ბაზილისკი":"ტყის სული","გოლემი":"ორკების ბელადი","გრიფონი":"გობლინების მხედართმთავარი","მანტიკორა":"ხვლიკი მეომარი","ლევიათანი":"სოკო-მონსტრი","ტყის მგელი":"კენტავრი","ბუ-ჯადოქარი":"ჭაობის ჯადოქარი","მაგმის ჭია":"მაგმის გველი","კვამლის აჩრდილი":"ცეცხლის ალი","ქვის გოლემი":"მაგმის გოლემი","ცეცხლის მორიელი":"ობსიდიანის რაინდი","თეთრი მელა":"თოვლის ჯიქი","ყინულის ბუ":"ყინულის ჯადოქარი","მამონტი":"ყინულის მშვილდოსანი","კობოლდი":"ქვესკნელის იმპი","ვამპირი":"სულების მომკელი","ბოროტი სული":"ბნელი ჯადოქარი","ძვლის დრაკონი":"ჯოჯოხეთის ეშმაკი","ქარიშხლის ცხენი":"მზის არწივი","ოქროს ლომი":"ეთერის გოლემი","პეგასი":"გრიფონი","ცის ტიტანი":"ცის მშვილდოსანი","ოქროს დრაკონი":"ციური დრაკონი"};
const BEST_MIG3={"რქიანი ხარი": "მინოტავრი", "გიგანტური კურდღელი": "ქიმერა", "გიგანტური რწყილი": "ჰიდრა", "ტყის ფერია": "ფერია-დრაკონი", "კენტავრი": "გორგონა", "ტყის ღორი": "ბუ-დათვი", "ჭაობის ჯადოქარი": "ჭაობის ურჩხული", "მაგმის გველი": "ქვიშის ვეშაპი", "ცეცხლის ალი": "მაგმის ეშმაკი", "ობსიდიანის რაინდი": "ოქროს ხოჭო-რაინდი", "თოვლის ჯიქი": "ყინულის კრისტალის მგელი", "ღრუბლის სპრაიტი": "ქარიშხლის გარგოილი", "მზის არწივი": "ვარსკვლავური ბუ", "ცის მშვილდოსანი": "მექანიკური ურჩხული"};
const BEST_MIG4={"გობლინი": "მიმიკი", "მგელი": "ბასრფრთა", "მოჩვენება": "ტვინთმწოველი", "გიგანტური ობობა": "კრაზანების დედოფალი", "ლიჩი": "აჩრდილი ქიმერა", "ორკების ბელადი": "სკარაბეების ლორდი", "გობლინების მხედართმთავარი": "ჩრდილის ფანტომი", "შხამიანი გველი": "უფსკრულის ურჩხული", "ტყის დრაკონი": "ტყის მცველი", "ლავის დრაკონი": "ლავის ხვლიკი", "ყინულის ელემენტალი": "ვენდიგო", "თოვლის აჩრდილი": "კრისტალის მხოხავი", "ჩონჩხი-რაინდი": "ხორცის გოლემი", "ღამურა-ლორდი": "შხამიანი მუტანტი", "ბნელი ჯადოქარი": "ობსიდიანის გოლემი", "ეთერის გოლემი": "მექანიკური ხვლიკი"};
const HERO_SPR={knight:['h_knight0','h_knight1','h_knight2'],oracle:['h_oracle0','h_oracle1','h_oracle2'],guardian:['h_guardian0','h_guardian1','h_guardian2'],hunter:['h_hunter0','h_hunter1','h_hunter2'],assassin:['h_assassin0','h_assassin1','h_assassin2']};
const PET_SPR={pet_eagle:['p_eagle','pg2'],pet_wolf:['p_wolf','pw2'],pet_panther:['p_panther','p_panther2'],pet_raven:['p_raven','p_raven2'],pet_dragon:['p_dragon','pd2']};
const REALM_BG=['field','forest','volcano','ice','under','sky'];
const SPR_FLIP=new Set(["n_shambler","n_owlbear","n_hellhound","n_imp","boar", "bull", "cerberus", "flea", "griffin", "leopard", "suneagle", "mserpent", "wyvern_a", "skyarcher", "centaur", "icearcher","m_mimic","m_razor"]);
const spi=(k,h,cls,mw)=>{if(!k||!SPR_AR[k])return '';const a=SPR_AR[k];mw=mw||Math.round(h*1.9);const w=Math.min(mw,Math.round(h*a)),hh=Math.round(w/a);return `<span class="spi sp-${k} ${SPR_FLIP.has(k)?'fl':''} ${cls||''}" style="height:${hh}px;width:${w}px"></span>`};
const PZM={"knight0": [316, 230, {"n":22,"run":[1,2,3,4,5,6],"wind":[7,8,9,10],"strike":[11,12,13,14,15],"follow":[16,17,18,19],"hurt":20,"down":21}], "knight1": [238, 230], "knight2": [285, 230], "oracle0": [334, 230], "oracle1": [381, 229], "oracle2": [369, 230], "guardian0": [267, 230], "guardian1": [308, 230], "guardian2": [262, 230], "hunter0": [235, 230], "hunter2": [289, 230], "assassin0": [263, 229], "assassin1": [250, 230], "assassin2": [263, 230]},PZ_H=104;
const PZ2D={};
function pz2css(id,sp){if(PZ2D[id])return;PZ2D[id]=1;const n=sp.n,P=i=>(i/(n-1)*100).toFixed(4)+'%',B=i=>`background-position:${P(i)} 0`,C='.pz.p2_'+id;
 const kf=(name,arr)=>`@keyframes ${name}{${arr.map(([t,f])=>`${t.toFixed(2)}%{${B(f)}}`).join('')}}`;
 const run=[];sp.run.forEach((f,j)=>run.push([j*100/sp.run.length,f]));
 const dash=[[0,sp.run[0]]];let t=4;const rs=30/sp.run.length;sp.run.forEach(f=>{dash.push([t,f]);t+=rs});
 sp.wind.forEach(f=>{dash.push([t,f]);t+=2.6});sp.strike.forEach(f=>{dash.push([t,f]);t+=3.8});sp.follow.forEach(f=>{dash.push([t,f]);t+=2.0});
 const rs2=(100-t)/sp.run.length;sp.run.forEach(f=>{dash.push([t,f]);t+=rs2});
 const css=`${C}{background-size:${n*100}% 100%}${kf('p2r_'+id,run)}${kf('p2d_'+id,dash)}${kf('p2h_'+id,[[0,sp.hurt]])}
.scene.walk .sc-hero.pzh ${C}{animation:p2r_${id} var(--run-dur,.44s) steps(1,end) infinite}
.sc-hero.pzh.k-adv ${C},.sc-hero.pzh.lunge ${C}{animation:p2r_${id} .44s steps(1,end) 2}
.sc-hero.pzh.k-dash ${C},.sc-hero.pzh.k-leap ${C}{animation:p2d_${id} 1.15s steps(1,end)}
.sc-hero.pzh.hurt1 ${C}{animation:p2h_${id} .38s steps(1,end)}
.sc-team.down .sc-hero.pzh ${C}{animation:none!important;${B(sp.down)}!important}`;
 const el=document.createElement('style');el.textContent=css;document.head.appendChild(el)}
const pzHtml=h=>{const k=HEROES[h].key,st=Math.max(0,heroStage(h)),m=PZM[k+st];if(!m)return '';try{const i=new Image();i.src='hero/'+k+st+'.webp'}catch(e){}const sp=m[2];if(sp)pz2css(k+st,sp);return `<span class="pz${sp?' p2_'+k+st:''}" style="width:${Math.round(PZ_H*m[0]/m[1])}px;height:${PZ_H}px;background-image:url(hero/${k}${st}.webp);${sp?'':'background-size:800% 100%'}"></span>`};
const swordSvg='<span class="wpn"><svg viewBox="0 0 12 46"><path d="M6 1 9 6V30H3V6Z" fill="#e5e7eb" stroke="#94a3b8" stroke-width=".7"/><path d="M6 4V29" stroke="#cbd5e1" stroke-width="1"/><rect x="0" y="30" width="12" height="3" rx="1" fill="#fbbf24" stroke="#b45309" stroke-width=".6"/><rect x="5" y="33" width="2" height="9" fill="#7c2d12"/><circle cx="6" cy="44" r="2" fill="#fbbf24" stroke="#b45309" stroke-width=".6"/></svg></span>';
const heroRig=h=>{const k=heroSprKey(h);if(!k)return '';let r=rig(k,74,120);if(HEROES[h].key==='knight'&&heroStage(h)>0){const i=r.lastIndexOf('</span></span>');if(i>0)r=r.slice(0,i)+swordSvg+r.slice(i)}return r};
const MZ={"c_purpledemon": {"w": 241, "h": 200, "ch": 151, "b": 199, "f": [0, 1, 4, 6, 7]}, "c_icedragon": {"w": 221, "h": 200, "ch": 111, "b": 156, "f": [0, 1, 4, 6, 7]}, "icequeen": {"w": 258, "h": 200, "ch": 197, "b": 200, "f": [0, 5, 4, 6, 7]}, "c_reaper": {"w": 232, "h": 200, "ch": 182, "b": 199, "f": [0, 1, 4, 6, 7]}, "l_lich": {"w": 257, "h": 200, "ch": 186, "b": 198, "f": [0, 1, 4, 6, 7]}, "l_treant": {"w": 258, "h": 200, "ch": 155, "b": 199, "f": [0, 1, 4, 5, 7]}, "n_swamptree": {"w": 235, "h": 200, "ch": 163, "b": 198, "f": [0, 1, 4, 5, 7]}};
const rig=(k,h,mw)=>{if(MZ[k]){const m=MZ[k],sc=h/m.ch*1.0,H=Math.round(m.h*sc),W=Math.round(m.w*sc),off=Math.round((m.h-m.b)*sc),f=m.f;return `<span class="rig mzr" style="height:${h}px;width:${Math.min(mw||999,Math.round(h*(m.w/m.ch)*.8))}px"><span class="mz" style="width:${W}px;height:${H}px;bottom:${-off}px;margin-left:${-Math.round(W/2)}px;background-image:url(mon/${k}.webp);--a:${f[0]};--b:${f[1]};--k:${f[2]};--h:${f[3]};--d:${f[4]}"></span></span>`}const x=spi(k,h,'',mw);if(!x)return '';const m=x.match(/height:(\d+)px;width:(\d+)px/);return `<span class="rig" style="height:${m[1]}px;width:${m[2]}px"><span class="rl">${x}</span><span class="ru">${x}</span></span>`};
const ANIM={"knight": {"n": 14, "w": 135, "h": 200, "d": 800}, "hunter": {"n": 15, "w": 146, "h": 200, "d": 760}};
const anHtml=(h,H)=>{const k=HEROES[h].key,a=ANIM[k];if(!a||(typeof heroStage==='function'&&heroStage(h)>0))return '';return `<span class="anim an-${k}" style="height:${H}px;width:${Math.round(H*a.w/a.h)}px"></span>`};
const heroSprKey=id=>{const a=HERO_SPR[HEROES[id].key];if(!a)return null;const st=(typeof heroStage==='function'?heroStage(id):0);return a[Math.max(0,Math.min(a.length-1,st))]};
const petSprKey=p=>{const a=p&&PET_SPR[p.id];return a?a[isEvo(p.id)?1:0]:null};
const BOSS_SPR={m_mimic:'b_mimic',n_ooze:'b_ooze',m_cerebrol:'b_cerebrol',n_minotaur:'b_minotaur',n_assassin:'b_assassin',m_wasp:'b_wasp',m_spectral:'b_spectral',m_razor:'b_razor',n_hydra:'b_hydra',n_ironbark:'b_ironbark',n_sprites:'b_sprites',m_scarab:'b_scarab',n_myconid:'b_myconid',n_lizking:'b_lizking',n_chimera:'b_chimera',m_shade:'b_shade'},STRIP_DIE=new Set(['m_mimic','m_razor','n_ooze','m_cerebrol','n_minotaur','n_assassin','m_wasp','m_spectral','b_mimic','b_ooze','b_cerebrol','b_minotaur','b_assassin','b_wasp','b_spectral','b_razor','b_hydra','n_hydra','b_ironbark','n_ironbark','b_sprites','n_sprites','m_scarab','b_scarab','n_myconid','b_myconid','n_lizking','b_lizking','n_chimera','b_chimera','m_shade','b_shade','l_dragon']);var dieStrip=false;const monSprKey=n=>MON_SPR[n]||null;const monShowKey=m=>{const k=monSprKey(m.base);return k&&m.boss&&!m.esc&&BOSS_SPR[k]?BOSS_SPR[k]:k};
const ico2=(k,sz,cls)=>`<span class="ico2 ic2-${k} ${cls||''}" style="width:${sz}px;height:${sz}px"></span>`;
const RELIC_ICO={r_atk:'r_horn',r_hp:'r_seed',r_def:'r_shield',r_gold:'r_crown',r_boss:'r_skull',r_mp:'r_star',r_regen:'r_herb',r_spell:'r_feather',r_pet:'r_fang',r_tower:'r_key'};
const VAULT_ICO={ring:'v_dragonring',eye:'v_eye',scroll:'v_scroll',orb:'v_orb',glass:'v_hourglass',feather:'v_feather',totem:'v_totem',chest:'v_chest'};
const SKILL_ICO={knight:'b_shield',oracle:'b_heal',hunter:'b_bolt',assassin:'b_shadow'};
const avKey=a=>{const i=[...AVATARS,...AV_EXTRA.map(x=>x[0])].indexOf(a);return i>=0&&i<15?'av'+i:null};
const avHtml=(a,sz)=>avKey(a)?ico2(avKey(a),sz,'rounded-lg'):a;
