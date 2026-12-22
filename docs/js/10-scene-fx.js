/* Mythic Legends — scene effects, best upgrade hint, auto upgrade, hero skills. Loaded in order by index.html; all files share one global scope. */
/* v18: სცენა უფრო ცოცხალი: ნაპერწკლები, მონსტრის უნარების ეფექტები, ბოსის გამოჩენა, სიარული ტალღებს შორის, კომბო, დონის ამაღლება */
/* v138: the scene's visibility is checked at most every 120 ms (each check forced a re-layout) */
let _scv=null,_scvT=-1e9;const scVis=()=>{if(document.hidden)return false;const t=performance.now();if(t-_scvT>120){_scvT=t;const e=$('scene');_scv=!!(e&&e.offsetParent)}return _scv};
function sceneSparks(x,y,n,ch){for(let i=0;i<n;i++){const e=sceneFx('spark',ch||'✦',x,y,null,460);if(!e)return;const a=Math.random()*6.28,d=18+Math.random()*22;e.style.setProperty('--sx',Math.cos(a)*d+'px');e.style.setProperty('--sy',Math.sin(a)*d+'px')}}

function hitStop(ms){const sc=$('scene');if(!sc||fxLow())return;sc.classList.add('hstop');clearTimeout(sc._hs);sc._hs=setTimeout(()=>sc.classList.remove('hstop'),ms||70)}
function sceneCrit(n){if(!scVis())return;hitStop(90);if(Math.random()<.45){const hs=[...document.querySelectorAll('#sc-team .sc-hero')];const he=hs[(scHeroI+hs.length-1)%hs.length];if(he)heroLine(HEROES[+he.dataset.h].key,'crit')}const m=scenePos($('sc-mi'));const rg=$('sc-mi').querySelector('.rig,.spr'),hh=rg?rg.offsetHeight:60;{const old=$('sc-fx')&&$('sc-fx').querySelector('.num.crit');if(old)old.remove()}const e=sceneFx('num crit','-'+fmt(n),m.x-14,m.y-hh*.14,'#fde047',850);scRe($('scene'),'critz');sceneSparks(m.x,m.y,8,'✦');if(mon&&mon.hp>0){scRe($('sc-mon'),'hit');const mo=$('sc-mon');mo.classList.add('critflash');setTimeout(()=>mo.classList.remove('critflash'),70)}}
/* v120: the realm hero's pet lunges at the monster on every 4th hero attack. Visual only: its bonus is already in the hero's ATK/DEF. */
/* v121: feedback when the active pet grows: the card flashes, a toast shows hero ATK before → after, and in battle the pet glows once. */
let petGlow='';function petGain(p,o,evo){if(!p||!team().includes(p.hero)||!S.pets.includes(p.id))return;const s=stats(),g=s.atk-o.atk;
 if(!evo)toast(`${p.icon} ❤️ +${fmt(Math.max(0,s.maxHp-o.maxHp))} ⚔️ +${fmt(Math.max(0,g))} 🛡️ +${fmt(Math.max(0,s.def-o.def))}`);petGlow=g>0?`⚔️ +${fmt(g)}`:'⬆';
 const c=document.querySelector(`[data-pet="${p.id}"]`);if(c){c.classList.remove('pet-up');void c.offsetWidth;c.classList.add('pet-up')}if(scVis())petShine()}
function petShine(){const el=document.querySelector('#sc-team .sc-pet');if(!el||!petGlow)return;const t=document.createElement('span');t.className='plv-t';t.textContent=petGlow;petGlow='';
 el.classList.remove('plv');void el.offsetWidth;el.classList.add('plv');el.appendChild(t);setTimeout(()=>{el.classList.remove('plv');t.remove()},1500)}
let petN=0;function petHit(){if(petGlow)petShine();if(fxLow()||!scVis()||(++petN)%4)return;const pl=document.querySelectorAll('#sc-team .sc-pet'),el=pl[Math.floor(Math.random()*pl.length)],mi=$('sc-mi');if(!el||!mi)return;
 const a=el.getBoundingClientRect(),b=mi.getBoundingClientRect();el.style.setProperty('--px',Math.max(0,Math.round((b.left-a.right)*.75))+'px');
 el.style.setProperty('--py',Math.round(((b.top+b.height*.55)-(a.top+a.height/2))*.6)+'px');el.classList.remove('patk');void el.offsetWidth;el.classList.add('patk');setTimeout(()=>el.classList.remove('patk'),el.classList.contains('pzp')?820:650);if(el.classList.contains('pfire'))petFireball(el,mi)}
/* v121: the dragon stays put and spits a fireball: it leaves the mouth on attack frame 6 and flies to the monster */
function petFireball(el,mi){setTimeout(()=>{const fx=$('sc-fx'),z=el.querySelector('.pza');if(!fx||!z||!mi.isConnected)return;const sc=$('scene').getBoundingClientRect(),a=z.getBoundingClientRect(),b=mi.getBoundingClientRect();
 const x=a.left-sc.left+a.width*.9,y=a.top-sc.top+a.height*.32,e=document.createElement('div');e.className='pfb'+(el.classList.contains('evo')?' g':'');e.style.left=x+'px';e.style.top=y+'px';
 e.style.setProperty('--dx',Math.round(b.left-sc.left+b.width*.4-x)+'px');e.style.setProperty('--dy',Math.round(b.top-sc.top+b.height*.5-y)+'px');fx.appendChild(e);setTimeout(()=>e.remove(),700)},470)}
/* v118: the battle background is one still painting per realm (realms/*.webp). Life comes from a light particle layer:
   dust on the plains, spores in the forest, embers on the volcano, snow in the ice kingdom, soul wisps below, sparkles in the sky. */
const AMB_N={field:10,forest:14,volcano:16,ice:22,under:10,sky:12};
function sceneAmbient(k){const a=$('sc-amb');if(!a)return;a.className='sc-amb amb-'+k;let h='';const n=AMB_N[k]||10;
 for(let i=0;i<n;i++){const x=(i*37+11)%100,y=(i*53+17)%100,t=(k==='ice'?7:k==='volcano'?4.5:9)+(i*7%5),d=-((i*1.7)%t),s=(i%3)+2,dx=((i*29)%41)-20;
  h+=`<i style="--x:${x}%;--y:${y}%;--t:${t}s;--d:${d.toFixed(2)}s;--s:${s}px;--dx:${dx}px"></i>`}
 a.innerHTML=h}
function sceneWalk(){if(!scVis())return;const sc=$('scene');sc.classList.add('walk');const h=document.querySelector('#sc-team .sc-hero');if(h){const p=scenePos(h);sceneFx('slash','💨',p.x-34,p.y+12,null,380)}
 setTimeout(()=>{sc.classList.remove('walk')},fxLow()?650:1000)}
let scPendLvl=[];
function sceneLevel(id){if(!scVis()){if(!scPendLvl.includes(id))scPendLvl.push(id);return}const he=document.querySelector(`#sc-team .sc-hero[data-h="${id}"]`);if(!he)return;scRe(he,'lvl');setTimeout(()=>he.classList.remove('lvl'),700);const p=scenePos(he);sceneFx('rise2','⬆️',p.x-8,p.y-20,'#fbbf24',1200);sceneSparks(p.x,p.y,6,'⭐')}
function sceneRoar(){if(!scVis()||!mon||mon.hp<=0)return;scRe($('sc-mon'),'roar');const m=scenePos($('sc-mi'));sceneFx('slash','💢',m.x+8,m.y-34,null,380)}

/* v20: 💡 საუკეთესო ყიდვა (ყველაზე მეტი ძალა ოქროს ერთეულზე) და ⚙️ ავტო-გაძლიერება */

function upgCands(){const c=[];for(const h of team())c.push({k:`levelHero(${h})`,cost:heroCost(h),f:()=>S.levels[h]++,u:()=>S.levels[h]--});
 for(const it of ITEMS){const L=S.inv[it.id]||0;if(!L||!team().some(h=>HEROES[h].key===it.cls)||wearer(it.id)<0)continue;c.push({k:`buy('${it.id}'`,cost:itemCost(it),f:()=>S.inv[it.id]++,u:()=>S.inv[it.id]--})}
 for(const p of PETS){if(!S.pets.includes(p.id)||!S.unlocked.includes(p.hero)||(S.petLv[p.id]||1)>=petMax(p))continue;c.push({k:`levelPet('${p.id}')`,cost:petCost(p.id),f:()=>S.petLv[p.id]=(S.petLv[p.id]||1)+1,u:()=>S.petLv[p.id]--})}
 return c}
function bestUpg(){const c=upgCands();if(!c.length)return null;const b0=stats(),p0=Math.log(b0.atk)+Math.log(b0.maxHp);let best=null;
 for(const x of c){if(!(x.cost>0))continue;x.f();const b=stats();x.u();const gain=(Math.log(b.atk)+Math.log(b.maxHp)-p0)/x.cost;if(!best||gain>best.gain)best={...x,gain}}return best}
let bestKey='',bestT=0;
function markBest(){const vis=['heroes','pets','shop','inv'].some(t=>{const e=$('tab-'+t);return e&&!e.classList.contains('hidden')&&e.offsetParent});if(!vis)return;if(Date.now()-bestT>3000){bestT=Date.now();const b=bestUpg();bestKey=b?b.k:''}
 document.querySelectorAll('.best-tag').forEach(e=>e.remove());if(!bestKey)return;
 document.querySelectorAll(`[onclick^="${bestKey.replace(/"/g,'\\"')}"]`).forEach(btn=>{if(!btn.offsetParent)return;const t=document.createElement('span');t.className='best-tag';t.textContent='💡';btn.style.position='relative';btn.appendChild(t)})}

/* v20: ⚔️ გმირების აქტიური უნარები (თითო გმირს ერთი, დატენვის დროით) */
const SKILLS={knight:['🛡️','ფენიქსის ფარი','6 წამი ზიანის გარეშე',30],oracle:['💚','განკურნება','+50% HP და სრული MP',40],hunter:['⚡','ელვის წვიმა','5 დარტყმა 4× ATK-ით',35],assassin:['🗡️','ჩრდილის დარტყმა','ერთი დარტყმა 15× ATK-ით',30]};
let shieldUntil=0,stunUntil=0;const skCd={};
const skLeft=h=>Math.max(0,(skCd[h]||0)-Date.now());
function useSkill(h){if(paused||dying||!mon||!S.unlocked.includes(h))return;if(skLeft(h)>0)return toast(`⏳ ${Math.ceil(skLeft(h)/1000)} წმ`);const H=HEROES[h],sk=SKILLS[H.key];if(!sk)return;resume();skCd[h]=Date.now()+sk[3]*1000;const s=stats();
 if(H.key==='knight'){shieldUntil=Date.now()+6000;log('🛡️ ფენიქსის ფარი: 6 წამი ზიანის გარეშე!');sceneSkill('shield')}
 else if(H.key==='oracle'){hp=Math.min(s.maxHp,hp+Math.round(s.maxHp*.5));mp=s.maxMp;log('💚 განკურნება!');sceneSkill('heal')}
 else if(H.key==='guardian'){stunUntil=Date.now()+3000;sceneSkill('quake');dmg(Math.round(s.atk*10),true);log('🌋 მიწისძვრა: მონსტრი გაშეშდა!')}
 else if(H.key==='hunter'){sceneSkill('storm');for(let i=0;i<5;i++)setTimeout(()=>{if(mon&&mon.hp>0&&!dying)dmg(Math.round(stats().atk*4),true)},i*450)}
 else if(H.key==='assassin'){sceneSkill('shadow');log('🗡️ ჩრდილის დარტყმა!');setTimeout(()=>{if(mon&&mon.hp>0&&!dying)dmg(Math.round(stats().atk*15),true)},380)}
 qAdd('spell');snd('spell');bars();renderSkills();sceneCastLbl(h,sk)}
/* v49: გმირები უნარებს თავად იყენებენ, სიტუაციის მიხედვით */
function autoSkill(s){if(!mon||mon.treasure)return;const tm=team();let mh=0;try{mh=monHit(s)}catch(e){}
 const want={knight:()=>(mon.ph3&&mon.p3%4===2)||hp<s.maxHp*.45||(mh>s.maxHp*.2),
  oracle:()=>hp<s.maxHp*.5||mp<spellCost(),
  guardian:()=>mon.hp>s.atk*12||mon.boss,
  hunter:()=>mon.hp>s.atk*8||mon.boss,
  assassin:()=>mon.hp>s.atk*16||mon.boss};
 for(const h of tm){const k=HEROES[h].key;if(SKILLS[k]&&skLeft(h)<=0&&want[k]&&want[k]()){useSkill(h);return}}}
function renderSkills(){const el=$('skills');if(!el)return;const tm=team().filter(h=>SKILLS[HEROES[h].key]);el.classList.toggle('hidden',!tm.length);el.style.gridTemplateColumns=`repeat(${tm.length},1fr)`;
 el.innerHTML=tm.map(h=>{const sk=SKILLS[HEROES[h].key],l=skLeft(h),im=heroSkin(h);return `<button onclick="useSkill(${h})" class="btn btn2 !py-2 !px-1 leading-tight relative overflow-hidden ${l?'opacity-60':''} ${im?'skart ai-'+im:''}">${SKILL_ICO[HEROES[h].key]?ico2(SKILL_ICO[HEROES[h].key],24):`<span class="text-lg">${sk[0]}</span>`}<br><span class="text-[9px]">${l?Math.ceil(l/1000)+' წმ':sk[1]}</span>${l?`<span class="absolute left-0 bottom-0 h-1 bg-cyan-400" style="width:${100-l/(sk[3]*10)}%"></span>`:''}</button>`}).join('')}
function sceneCastLbl(h,sk){return;if(!scVis())return;const he=document.querySelector(`#sc-team .sc-hero[data-h="${h}"]`);if(!he)return;scRe(he,'k-cast');const p=scenePos(he);const e=sceneFx('castlbl',sk[0]+' '+sk[1],p.x-40,p.y-52,null,1300);if(e){e.style.minWidth='80px'}}
function sceneSkill(t){if(!scVis())return;const sc=$('scene'),m=scenePos($('sc-mi'));
 if(t==='shield'){document.querySelectorAll('#sc-team .sc-hero').forEach(h=>{const p=scenePos(h);sceneFx('slash','🛡️',p.x-20,p.y-14,'#fbbf24',900)});sceneFx('banner','🛡️',0,0,'#fbbf24',900)}
 if(t==='heal')document.querySelectorAll('#sc-team .sc-hero').forEach(h=>{const p=scenePos(h);sceneSparks(p.x,p.y,7,'💚');sceneFx('rise2','+💚',p.x,p.y-20,'#4ade80',1100)});
 if(t==='quake'){scRe(sc,'arenaShake');setTimeout(()=>scRe(sc,'arenaShake'),260);for(let i=0;i<6;i++)sceneFx('spark','⛰️',m.x-40+i*14,m.y+30,null,500);sceneFx('slash','🌋',m.x-22,m.y-10,null,500)}
 if(t==='shadow'){sceneFx('banner','🌑',0,0,'#c084fc',700);for(let i=0;i<3;i++)setTimeout(()=>{sceneFx('slash','🗡️',m.x-34+i*18,m.y-24+i*8,'#c084fc',380);scRe($('sc-mon'),'hit')},120+i*90)}
 if(t==='storm')for(let i=0;i<5;i++)setTimeout(()=>{sceneFx('slash','⚡',m.x-30+Math.random()*30,m.y-40,null,350);scRe($('sc-mon'),'hit')},i*450)}
