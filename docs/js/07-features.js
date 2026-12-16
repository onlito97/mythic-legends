/* Mythic Legends — daily quests, boss tower, great rebirth, talents, chapters, interactive coach. Loaded in order by index.html; all files share one global scope. */
/* NEW v6: ყოველდღიური დავალებები */
const QPOOL=[['kill','მოკალით {n} მონსტრი',120,20],['boss','დაამარცხეთ {n} ბოსი',8,25],['up','გააძლიერეთ {n}-ჯერ (გმირი, ნივთი, ცხოველი)',40,20],['spell','გამოიყენეთ 🔥 დარტყმა {n}-ჯერ',25,15],['spin','დაატრიალეთ 🎡 ბორბალი',1,15],['tower','სცადეთ 🏰 კოშკი',1,20]],Q_BONUS=50;
const today=()=>new Date().toDateString();
function questDay(){const q=S.quest;if(q.day===today()&&q.ids.length===3)return q;
 const pool=QPOOL.map(x=>x[0]);for(let i=pool.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[pool[i],pool[j]]=[pool[j],pool[i]]}
 S.quest={day:today(),ids:pool.slice(0,3),prog:{},claimed:[],bonus:false};return S.quest}
function qAdd(t,n){try{wqAdd(t,n)}catch(e){}const q=questDay();if(!q.ids.includes(t))return;const Q=QPOOL.find(x=>x[0]===t);const was=(q.prog[t]||0)>=Q[2];q.prog[t]=Math.min(Q[2],(q.prog[t]||0)+(n||1));if(!was&&q.prog[t]>=Q[2])toast('🎯 დავალება შესრულდა!')}
const qDone=id=>{const Q=QPOOL.find(x=>x[0]===id);return (S.quest.prog[id]||0)>=Q[2]};
const questReady=()=>{const q=questDay();return q.ids.some(id=>qDone(id)&&!q.claimed.includes(id))||(!q.bonus&&q.ids.every(id=>q.claimed.includes(id)))};
function claimQuest(id){const q=questDay();if(!qDone(id)||q.claimed.includes(id))return;const Q=QPOOL.find(x=>x[0]===id);q.claimed.push(id);S.crystals+=Q[3];snd('level');toast(`🎯 +${Q[3]}💎`);save();ui()}
function claimQBonus(){const q=questDay();if(q.bonus||!q.ids.every(id=>q.claimed.includes(id)))return;q.bonus=true;S.crystals+=Q_BONUS;snd('level');toast(`🎁 +${Q_BONUS}💎`);save();ui()}
function openQuests(){renderQuests();$('quest-modal').classList.remove('hidden')}
function renderQuests(){if(!$('q-list'))return;renderWQ();const q=questDay(),all=q.ids.every(id=>q.claimed.includes(id));
 $('q-list').innerHTML=q.ids.map(id=>{const Q=QPOOL.find(x=>x[0]===id),pr=q.prog[id]||0,dn=pr>=Q[2],cl=q.claimed.includes(id);
  return `<div class="card !p-2.5 space-y-1.5 ${cl?'opacity-60':dn?'!border-emerald-500':''}"><div class="flex justify-between gap-2 text-[11px] font-bold"><span>${Q[1].replace('{n}',fmt(Q[2]))}</span><span class="text-cyan-300 font-mono shrink-0">+${Q[3]}💎</span></div>
  <div class="h-1.5 bg-slate-950 rounded-full overflow-hidden"><div class="h-full bg-gradient-to-r from-emerald-500 to-teal-400" style="width:${Math.min(100,pr/Q[2]*100)}%"></div></div>
  <div class="flex justify-between items-center text-[10px]"><span class="font-mono text-slate-400">${fmt(pr)}/${fmt(Q[2])}</span>${cl?'<span class="text-emerald-400 font-bold">✔ აღებულია</span>':dn?`<button onclick="claimQuest('${id}')" class="btn !py-1 !px-3">🎁 აიღე</button>`:''}</div></div>`}).join('');
 $('q-bonus').innerHTML=q.bonus?'<div class="text-center text-emerald-400 text-[11px] font-bold">✅ დღევანდელი დავალებები დასრულდა. ახალი დავალებები ხვალ!</div>':`<button onclick="claimQBonus()" class="btn w-full !py-2 ${all?'':'off'}">🎁 სამივე დავალების ბონუსი: +${Q_BONUS}💎</button>`}

/* NEW v6: ბოსების კოშკი — დღეში 3 ცდა, სართულები არ ნულდება */
const TOWER_TRIES=3,towerTries=()=>TOWER_TRIES+(eventId()==='tower'?2:0)+(asc(2)?1:0),towerWave=f=>10+f*5,TOWER_CRY=10;
const towerBoss=f=>{const w=towerWave(f),m=monType(w);return {w,name:m[0],icon:m[1],hp:Math.round(monHpAt(w,true)*2),atk:Math.round(monAtkAt(w,true)*1.5)}};
/* v124: every tower win pays a flat 10💎. It used to be 20+3×floor (and ×relic bonus), so each win paid more than the last
   and climbing piled up millions of crystals. One-hit wins stay free (no try used). */
const towerCry=f=>TOWER_CRY;
function towerDay(){const t=S.tower;if(t.day!==today()){t.day=today();t.tries=towerTries()}return t}
const twFree=r=>r.win&&r.ttk<1;
function towerFight(f){const s=stats(),b=towerBoss(f),dps=s.atk*1.15,ttk=b.hp/Math.max(1,dps),taken=Math.max(1,b.atk-s.def*.5)-s.regen,surv=taken<=0?1e9:s.maxHp/taken;return {win:ttk<=30&&surv>ttk,ttk,surv,ratio:Math.min(surv,30)/ttk}}
let towerBusy=false,twFight=0,twSpd=1;const twBossKey=b=>{const k=monSprKey(b.name);return k&&BOSS_SPR[k]||k};
const twBossHtml=b=>{const k=twBossKey(b);if(k&&MZ2[k])return mz2Html(k,104,190);if(!k||!SPR_AR[k])return spr(b.icon);if(!STRIP_DIE.has(k))return spi(k,104);const a=SPR_AR[k],h=104,w=Math.min(190,Math.round(h*a));return `<span class="spi twb sp-${k} ${SPR_FLIP.has(k)?'fl':''}" data-k="${k}" style="height:${h}px;width:${w}px;background:url(animations/${k}-idle.webp) 0 0/800% 100% no-repeat;animation:ml-idle 1.2s steps(1,end) infinite"></span>`};
const twMeter=(r,free)=>{const L=LANG==='en',sc=L?'s':'წმ',tk=Math.max(.1,r.ttk),sv=Math.min(r.surv,99);if(free)return `<div class="tw-meter"><div class="tw-mh"><span>${L?'Power balance':'ძალათა ბალანსი'}</span><span>⚡ ×∞</span></div><div class="tw-mb"><i style="width:100%;background:#10b981"></i><b></b></div></div>`;const pct=Math.round(Math.max(4,Math.min(100,r.ratio/2*100))),col=r.win?(r.ratio>2?'#10b981':'#f59e0b'):'#ef4444';return `<div class="tw-meter"><div class="tw-mh"><span>${L?'Power balance':'ძალათა ბალანსი'}</span><span>${r.win?'✔':'✖'} ${pct}%</span></div><div class="tw-mb"><i style="width:${pct}%;background:${col}"></i><b></b></div><div class="tw-mf"><span>⚔️ ${L?'kill':'მოკვლა'} ${tk<1?'<1':tk.toFixed(1)}${sc} / 30${sc}</span><span>🛡️ ${L?'survive':'გადარჩენა'} ${sv>=99?'∞':sv.toFixed(1)}${sc}</span></div></div>`};
const twAct=a=>{{const B=$('tw-boss');if(B&&B.querySelector('.m2')){if(a==='idle')B.classList.remove('tatk','tdie');else reCls(B,'tatk','tdie',a==='die'?'tdie':'tatk');return}}const e=document.querySelector('#tw-boss .twb');if(!e)return;const k=e.dataset.k;if(a==='idle'){e.style.backgroundImage=`url(animations/${k}-idle.webp)`;e.style.animation='ml-idle 1.2s steps(1,end) infinite'}else{e.style.backgroundImage=`url(animations/${k}-${a}.webp)`;e.style.animation=`ml-action ${a==='die'?.9:.62}s steps(1,end) 1 forwards`}};
const twPet=(pt,n)=>{const fly=/eagle|raven/.test(pt.id),z=n===1&&petzHtml(pt,fly,isEvo(pt.id),fly?36:34);return z?`<span class="pt ptz${fly?' fly':''}${pt.id==='pet_dragon'?' pfire':''}">${z}</span>`:`<span class="pt">${petSprKey(pt)?spi(petSprKey(pt),22):spr(pt.icon)}</span>`};
const twTeam=tm=>tm.map((h,i)=>{const pt=petOf(h);const hz=tm.length>=5?38:tm.length>=4?44:tm.length===3?50:58;const pz=tm.length===1&&pzHtml(h,74);return `<span class="twh${pz?' twpz':''}" id="twh${i}" style="margin-bottom:${(i%2)*8}px;margin-left:${i&&tm.length>=5?-14:i&&tm.length>=4?-8:0}px;z-index:${10-i%2};font-size:${tm.length>=4?23:tm.length===3?27:32}px">${pz||(heroSprKey(h)?spi(heroSprKey(h),hz):spr(HEROES[h].avatar))}${pt&&S.pets.includes(pt.id)?twPet(pt,tm.length):''}</span>`}).join('');
const TW_DECO='<div class="twbg bg-tower"></div><div class="wall"></div><div class="floor"></div><div class="glow" style="left:-50px"></div><div class="glow" style="right:-50px;animation-delay:-.5s"></div>';
function openTower(){towerDay();renderTower();$('tower-modal').classList.remove('hidden')}
function renderTower(){if(!$('tw-body')||towerBusy)return;const t=towerDay(),f=t.floor,b=towerBoss(f),r=towerFight(f),free=twFree(r),ch=free?'⚡ ერთი დარტყმა':r.win?(r.ratio>2?'🟢 მარტივი':'🟡 შესაძლებელი'):'🔴 ძალიან ძლიერია';
 const fl=[f+2,f+1,f,f-1].filter(x=>x>=1).map(x=>{const bb=towerBoss(x);return `<div class="tw-floor ${x===f?'cur':x<f?'opacity-50':''}"><span>${x<f?'✅':x===f?'⚔️':'🔒'} სართული ${x}</span><span class="inline-flex items-center gap-1">${monSprKey(bb.name)?thumb(monSprKey(bb.name),18,24):bb.icon} ${x<f?'დამარცხებული':'+'+towerCry(x)+'💎'}</span></div>`}).join('');
 $('tw-body').innerHTML=`<div class="twa" id="tw-arena">${TW_DECO}<span class="torch" style="left:10px">🔥</span><span class="torch" style="right:10px">🔥</span>
  <div class="absolute top-2 inset-x-0 text-center"><div class="text-[9px] text-amber-200/70 tracking-widest">სართული</div><div class="text-2xl font-black text-amber-400 font-mono leading-none">${f}</div></div>
  <div class="tw-side" style="left:3%"><div class="tw-team-ic">${twTeam(teamOrder())}</div><div class="tw-stat sky"><span>❤️ ${fmt(stats().maxHp)}</span><span>⚔️ ${fmt(stats().atk)}</span></div></div>
  <div class="absolute top-[42%] inset-x-0 text-center text-lg font-black text-rose-500/80 pointer-events-none" style="text-shadow:0 0 10px #000">VS</div>
  <div class="tw-side" style="right:3%"><div class="tw-boss-ic">${twBossHtml(b)}</div><div class="tw-ped"></div><div class="tw-stat rose"><span>❤️ ${fmt(b.hp)}</span><span>⚔️ ${fmt(b.atk)}</span></div></div>
  <div class="absolute bottom-1.5 inset-x-2 text-center text-[9.5px] leading-tight font-bold text-rose-300" style="text-shadow:0 1px 3px #000">👑 ${b.name} · ძალა: ${b.w}-ე ტალღის ბოსი ×2 · ${ch}</div></div>
 ${twMeter(r,free)}
 <div class="space-y-1">${fl}</div>
 <div class="text-[10px] text-center text-cyan-300">გამარჯვება: +${towerCry(f)}💎 +${bossSouls()} 🌌 (აღორძინებისას)</div>
 ${free?`<div class="grid grid-cols-2 gap-2"><button onclick="towerGo()" class="btn w-full !py-2.5">⚔️ ბრძოლა</button><button onclick="towerSkip()" class="btn w-full !py-2.5 !bg-gradient-to-r !from-amber-500 !to-orange-500">⏩ გამოტოვება</button></div>`:`<button onclick="towerGo()" class="btn w-full !py-2.5 ${t.tries>0?'':'off'}">⚔️ ბრძოლა (${t.tries}/${towerTries()})</button>`}
 <div class="text-[9px] text-slate-500 text-center">${free?'⚡ ერთი დარტყმით გამარჯვება ცდას არ ხარჯავს':t.tries>0?`დღეში ${towerTries()} ცდა. სართულები აღორძინებისას არ ნულდება.`:'ცდები ამოიწურა. ახალი ცდები ხვალ.'}</div>`}
/* v124: skip — wins every floor the team kills in one hit, in one go, and stops at the first boss that needs 2+ hits.
   Same rewards as fighting each floor (10💎, souls, relic chance), no tries used. */
function towerSkip(){const t=towerDay();if(towerBusy||!twFree(towerFight(t.floor)))return;const f0=t.floor;let cry=0,sou=0,rel='';
 while(t.floor-f0<100000&&twFree(towerFight(t.floor))){cry+=towerCry(t.floor);sou+=bossSouls();rel+=dropRelic(.15,'tower');t.floor++;qAdd('tower')}
 S.crystals+=cry;S.runSouls+=sou;save();snd('level');vib([40,30,40]);ui();renderTower();
 const n=t.floor-f0,b=$('tw-body'),d=document.createElement('div');d.className='tw-skip';d.innerHTML=`⏩ გამოტოვებულია ${n} სართული (${f0}→${t.floor-1}) · +${fmt(cry)}💎 · +${fmt(sou)} 🌌${rel}`;b.prepend(d);setTimeout(()=>d.remove(),5000)}
function towerGo(){const t=towerDay();if(towerBusy)return;const f=t.floor,r=towerFight(f),b=towerBoss(f),s=stats(),free=twFree(r);if(t.tries<=0&&!free)return;
 if(!free)t.tries--;qAdd('tower');
 // result is decided now and saved before the animation (so closing the app can't change it)
 let rew=null;if(r.win){rew=[towerCry(f),bossSouls()];S.crystals+=rew[0];S.runSouls+=rew[1];t.floor++;rew[2]=dropRelic(.15,'tower')}
 save();towerBusy=true;const fid=++twFight;let arena0=null;const live=()=>fid===twFight&&!!arena0&&arena0.isConnected;
 const tm=teamOrder();
 $('tw-body').innerHTML=`<div class="twa" id="tw-arena">${TW_DECO}<span class="torch" style="left:10px">🔥</span><span class="torch" style="right:10px">🔥</span>
  <div class="absolute top-2 inset-x-0 text-center"><div class="text-[9px] text-amber-200/70 tracking-widest">სართული ${f}</div><div id="tw-rnd" class="text-[10px] font-black text-amber-300 font-mono">⚔️</div></div>
  <div class="tw-side" style="left:3%"><div id="tw-team" class="tw-team-ic">${twTeam(tm)}</div><div class="tw-bar"><div id="tw-thp" class="bg-gradient-to-r from-emerald-500 to-sky-400" style="width:100%"></div><span id="tw-tn" class="tw-bt">${fmt(s.maxHp)}</span></div></div>
  <div class="tw-side" style="right:3%"><div id="tw-boss" class="tw-boss-ic twin">${twBossHtml(b)}</div><div class="tw-ped"></div><div class="tw-bar"><div id="tw-bhp" class="bg-gradient-to-r from-rose-600 to-orange-400" style="width:100%"></div><span id="tw-bn" class="tw-bt">${fmt(b.hp)}</span></div></div>
  <div id="tw-fx"></div><div class="tw-intro">👑 ${b.name}</div><button class="tw-spd" onclick="twSpd=twSpd===1?2:1;this.textContent='×'+twSpd">×${twSpd}</button></div>
 <div class="text-center text-[10px] text-slate-400">👑 ${b.name} · ძალა: ${b.w}-ე ტალღის ბოსი ×2</div>`;
 arena0=$('tw-arena');
 const N=Math.max(1,Math.min(12,Math.ceil(r.win?r.ttk:Math.min(r.surv,30)))),Tf=r.win?r.ttk:Math.min(r.surv,30),bf=k=>Math.max(0,1-k/N*Tf/r.ttk),tf=k=>Math.max(0,1-k/N*Tf/r.surv);
 const ar=$('tw-arena'),fx=(txt,cls,side,big)=>{const e=document.createElement('div');e.className='fdmg '+cls;e.textContent=txt;e.style.left=(side==='b'?73:27)+(Math.random()*16-8)+'%';e.style.top=(38+Math.random()*14)+'%';if(big)e.style.fontSize='19px';ar.appendChild(e);setTimeout(()=>e.remove(),800)};
 const slash=(side,ic)=>{const e=document.createElement('div');e.className='slash';e.textContent=ic;e.style.left=(side==='b'?62:14)+'%';e.style.top='34%';ar.appendChild(e);setTimeout(()=>e.remove(),400)};
 const re=(el,c)=>reCls(el,c);
 let k=0;snd('spell');
 const step=()=>{if(!live()){if(fid===twFight)towerBusy=false;return}
  k++;const crit=N===1||Math.random()<.25,hitB=b.hp*(bf(k-1)-bf(k));
  {const a=$('twh'+((k-1)%tm.length));if(a)re(a,'lunge');else re($('tw-team'),'lungeR');const p=document.querySelector('#tw-team .pt.ptz');if(p&&(k%2===1||N===1)){re(p,'patk');setTimeout(()=>p.classList.remove('patk'),820)}}setTimeout(()=>{if(!live())return;re($('tw-boss'),'hitShake');re($('tw-boss'),'tw-hit');slash('b',crit?'💥':'⚔️');if(hitB>0)fx((crit?'💥 ':'-')+fmt(Math.round(hitB)),crit?'text-amber-300':'text-white','b',crit);if(crit)re(ar,'arenaShake');
   $('tw-bhp').style.width=bf(k)*100+'%';$('tw-bn').textContent=fmt(Math.round(b.hp*bf(k)));snd('hit')},150);
  if(bf(k)>0)setTimeout(()=>{if(!live())return;const hitT=s.maxHp*(tf(k-1)-tf(k));re($('tw-boss'),'wind');twAct('attack');setTimeout(()=>twAct('idle'),700);setTimeout(()=>{if(!live())return;$('tw-boss').classList.remove('wind');re($('tw-boss'),'lungeL');for(let d=0;d<3;d++){const e=document.createElement('div');e.className='tw-dust';e.textContent='💨';e.style.left=(30+d*10)+'%';e.style.setProperty('--dx',(d-1)*22+'px');ar.appendChild(e);setTimeout(()=>e.remove(),650)}},160);setTimeout(()=>{if(!live())return;re($('tw-team'),'redFlash');slash('t','🩸');fx(hitT>0?'-'+fmt(Math.round(hitT)):'🛡️ 0','text-rose-400','t');
   $('tw-thp').style.width=tf(k)*100+'%';$('tw-tn').textContent=fmt(Math.round(s.maxHp*tf(k)));if(tf(k)<.3)re(ar,'arenaShake')},300)},380);
  $('tw-rnd').textContent='⚔️ '+k+'/'+N;
  const over=r.win?bf(k)<=0:(tf(k)<=0||k>=N);
  if(!over){setTimeout(step,780/twSpd);return}
  setTimeout(()=>{if(!live()){if(fid===twFight)towerBusy=false;return}
   const bn=document.createElement('div');bn.className='tw-banner';
   if(r.win){re(ar,'slow');{const bx=$('tw-boss');if(bx){const R=bx.getBoundingClientRect(),A=ar.getBoundingClientRect();for(let i=0;i<14;i++){const e=document.createElement('div');e.className='tw-dust';e.textContent=['✦','💥','⛰️','✨'][i%4];e.style.left=(R.left-A.left+R.width/2-8)+'px';e.style.bottom=(A.bottom-R.bottom+R.height/2)+'px';e.style.setProperty('--dx',(Math.random()*120-60)+'px');e.style.animationDuration=(.6+Math.random()*.5)+'s';ar.appendChild(e);setTimeout(()=>e.remove(),1200)}}}re($('tw-boss'),'boom');twAct('die');vib([60,40,60]);snd('level');for(let i=0;i<18;i++){const c=document.createElement('div');c.className='conf';c.textContent=['✨','💎','🌌','⭐','🎉'][i%5];c.style.left=Math.random()*95+'%';c.style.animationDelay=Math.random()*.5+'s';ar.appendChild(c)}
    bn.innerHTML=`<div class="text-4xl">🏆</div><div class="text-lg font-black text-amber-300">${free?'⚡ ერთი დარტყმით!':'გამარჯვება!'}</div>${free?'<div class="text-[10px] text-emerald-300">ძალიან ძლიერი ხართ: ცდა არ დაიხარჯა</div>':''}<div class="text-sm font-black text-cyan-300">+${rew[0]}💎 · +${rew[1]} 🌌</div><div class="text-[10px] text-slate-300">შემდეგი: სართული ${t.floor}</div>`}
   else{vib(150);snd('die');re($('tw-team'),'boom');bn.innerHTML=`<div class="text-4xl">${tf(k)<=0?'💀':'⏰'}</div><div class="text-lg font-black text-rose-400">დამარცხება</div><div class="text-[10px] text-slate-300 px-4 text-center">${tf(k)<=0?'ბოსი ძალიან ძლიერი აღმოჩნდა.':'დრო ამოიწურა (30 წმ).'} გააძლიერეთ გუნდი და სცადეთ ისევ</div>`}
   setTimeout(()=>{if(!live()){if(fid===twFight)towerBusy=false;return}ar.appendChild(bn);const btn=document.createElement('button');btn.className='btn w-full !py-2.5';btn.textContent='➡️ გაგრძელება';btn.onclick=()=>{towerBusy=false;renderTower()};ar.parentNode.appendChild(btn);towerBusy=false},r.win?650:400);
   ui()},450)};
 setTimeout(step,1100/twSpd)}
function renderExtras(){if(!$('ex-q'))return;const q=questDay(),t=towerDay(),dn=q.ids.filter(id=>q.claimed.includes(id)).length;
 $('ex-q').innerHTML=`🎯 დავალებები <span class="font-mono">${dn}/3</span>${questReady()||wqReady()?'<span class="ndot"></span>':''}`;$('ex-t').innerHTML=unlocked('tower')?`🏰 კოშკი · ${t.floor} <span class="font-mono">(${t.tries}/${towerTries()})</span>`:`🔒 კოშკი · ტ.${UNL.tower}`;$('ex-t').classList.toggle('opacity-60',!unlocked('tower'));
 if($('ex-r')){const rl=raidLeft(),ul=unlocked('raid');$('ex-r').innerHTML=ul?`🐲 რეიდი <span class="font-mono">${Math.floor(raidPct())}%</span>${rl?'<span class="ndot"></span>':''}`:`🔒 რეიდი · ტ.${UNL.raid}`;$('ex-r').classList.toggle('opacity-60',!ul)}}

/* NEW v13: 🌟 დიდი აღორძინება, 💠 ტალანტები, 🐉 ევოლუცია */
function ascend(){const g=sparksGain();
 if(!S.realmClear)return toast(`🌟 ჯერ დაამარცხეთ 👑 სამყაროს მბრძანებელი (ტალღა ${REALM_CAP})!`);
 if(ascLeft()>0)return toast(`⏳ შემდეგი დიდი აღორძინება: ${hms(ascLeft())}`);
 ask(`🌟 დიდი აღორძინება: გადახვალთ სამყაროში „${realmName(S.realm+1)}“ ${realmIcon(S.realm+1)} და მიიღებთ +${fmt(g)} 💠 ნაპერწკალს. ნულდება: ტალღები, 🌌 სულები, ნივთები, დონეები, კოშკი. რჩება: ნაყიდი გმირები, ცხოველები და ევოლუცია, ⭐ ვარსკვლავები, 💍 რელიქვიები, 💠 ტალანტები, 💎 კრისტალები, სულების ბეჭედი და დამჭერი. ახალ სამყაროში მონსტრები თანდათან ძლიერდებიან (${realmCap(S.realm+1)}-ე ტალღაზე ×${fmt(Math.round(Math.pow(REALM_HP,S.realm+1)))}-ჯერ მეტად), ოქრო ×${REALM_GOLD}.`,()=>{
  S.sparks+=g;S.ascends++;S.realm++;S.lastAsc=Date.now();S.realmClear=false;S.souls=0;S.runSouls=0;S.soulWave=0;S.highestWave=1;S.lastReb=0;
  S.tower={floor:1,day:'',tries:towerTries()};
  S.wave=1;S.hold=false;S.rev={};S.gold=150;S.levels=Object.fromEntries(HIDS.map(i=>[i,1]));S.inv={};S.equip={};S.vault=[];S.up={hp:0,mp:0};Object.keys(S.petLv).forEach(k=>S.petLv[k]=1);
  save();startBattle();applyRealm();ui();tab('profile');toast(`🌟 ${realmIcon()} ${realmName()}! +${fmt(g)} 💠`);setTimeout(()=>{try{const k=sagaLead(),h=HEROES.find(x=>x.key===k);if(h&&!S.unlocked.includes(h.id))toast(`🔓 ${hName(k)} — ${LANG==='en'?'can join your team':'შეიძლება შემოგიერთდეთ'}: ${fmt(heroCry(h.id))}💎`)}catch(e){}},2200);snd('level');vib([80,50,80,50,120])})}
function buyTalent(id){const t=TALENTS.find(x=>x[0]===id);if(!t)return;if(tl(id)>=t[4])return toast('მაქსიმალური დონეა!');const c=talentCost(id);
 if(S.sparks<c)return toast('არ გაქვთ საკმარისი 💠 ნაპერწკალი!');grow(()=>{S.sparks-=c;S.talents[id]=tl(id)+1});snd('level');toast(`${t[1]} ${t[2]} Lv.${tl(id)}`);save();ui()}
function evolvePet(id){const p=PETS.find(x=>x.id===id);if(!p||isEvo(id)||(S.petLv[id]||1)<p.max)return;const c=petEvoCost(p);
 if(S.crystals<c)return toast('არ გაქვთ საკმარისი კრისტალები!');const o=stats();grow(()=>{S.crystals-=c;S.petEvo[id]=true});snd('level');vib([60,40,60]);toast(`✨ ${p.icon} ${p.name} ევოლუცია! ბონუსი ×2, მაქს. Lv.${PET_EVO_MAX}`);save();ui();petGain(p,o,true)}
const CHAPTERS=[
 [['სოფლის განაპირა','Village Outskirts'],['ძველი გზა','The Old Road'],['ქარიანი გორაკები','Windy Hills'],['დაცემული ციხე','Fallen Castle'],['ველის გული','Heart of the Valley']],
 [['ტყის პირი','Forest Edge'],['სოკოების ხეობა','Mushroom Hollow'],['ბნელი ტევრი','Dark Thicket'],['ელფების ნანგრევები','Elven Ruins'],['უძველესი ხე','The Ancient Tree']],
 [['ფერფლის ველი','Ash Fields'],['ლავის მდინარე','River of Lava'],['ობსიდიანის გადასასვლელი','Obsidian Pass'],['ცეცხლის სამჭედლო','Fire Forge'],['კრატერის გული','Crater Heart']],
 [['თოვლიანი ბილიკი','Snowy Trail'],['გაყინული ტბა','Frozen Lake'],['ყინულის მღვიმეები','Ice Caves'],['ჩრდილოეთის ციხე','Northern Citadel'],['მარადიული ზამთარი','Eternal Winter']],
 [['მკვდრების კარიბჭე','Gate of the Dead'],['ძვლების ხიდი','Bone Bridge'],['სულების მდინარე','River of Souls'],['ჩრდილების ტაძარი','Temple of Shadows'],['ჰადესის ტახტი','Throne of Hades']],
 [['ღრუბლების კიბე','Cloud Stairs'],['მცურავი კუნძულები','Floating Isles'],['ქარიშხლის ზღვა','Storm Sea'],['ოქროს ტაძრები','Golden Temples'],['ოლიმპოს მწვერვალი','Peak of Olympus']]];
const CH_TINT=['saturate(1.05) brightness(1.04)','saturate(1.15) hue-rotate(-8deg)','saturate(1.1) sepia(.18) brightness(.98)','saturate(.95) hue-rotate(12deg) brightness(.92)','saturate(1.2) brightness(.86) contrast(1.08)'];
const chapterOf=(w=S.wave)=>Math.max(0,Math.min(4,Math.floor((Math.max(1,w)-1)/(REALM_CAP/5))));
const chapterName=(w=S.wave)=>{const c=CHAPTERS[S.realm%CHAPTERS.length][chapterOf(w)];return LANG==='en'?c[1]:c[0]};
let lastCh=null;function chapterTint(){const l=$('ch-line');if(l)l.textContent='· '+chapterLine();const b=$('sc-bg');if(b)b.style.filter=CH_TINT[chapterOf()]}
function chapterCheck(){const k=S.realm+':'+chapterOf();if(lastCh===null){lastCh=k;chapterTint();return}if(k===lastCh)return;lastCh=k;chapterTint();if(!scVis())return;
 const sc=$('scene');sc.querySelectorAll('.chcard').forEach(e=>e.remove());const c=document.createElement('div');c.className='chcard';c.innerHTML=`<div class="c1"></div><div class="c2"></div>`;c.querySelector('.c1').textContent=(LANG==='en'?'📜 Chapter ':'📜 თავი ')+(chapterOf()+1);c.querySelector('.c2').textContent=chapterName();sc.appendChild(c);setTimeout(()=>c.remove(),2600);snd('ach')}
function applyRealm(){sceneBg();const r=REALMS[S.realm%REALMS.length];document.body.style.background=`radial-gradient(ellipse at 50% 0%,${r[2]} 0%,${r[3]} 55%,#020617 100%)`;if($('arena-title'))$('arena-title').textContent=`${realmIcon()} ${realmName()}`;renderWeak()}
function chapterLine(){return `📜 ${chapterOf()+1}/5 · ${chapterName()}`}
function renderAscend(){if(!$('asc-info'))return;const g=sparksGain(),ok=S.realmClear;
 $('asc-info').innerHTML=`<div>🌍 ახლა: <b class="text-amber-300">${realmIcon()} ${realmName()}</b> · მონსტრები ×${fmt(Math.round(realmHp()))} (ტალღა ${REALM_CAP}-ზე)</div><div>🏆 რეკორდი ამ სამყაროში: <b>${S.highestWave}</b>/${REALM_CAP}${S.realmClear?' ✅':''}</div><div>👑 მბრძანებელი: ${lordOf()[0]} ${lordOf()[1]} (${lordOf()[3]})</div><div>💠 მიიღებთ: <b class="text-cyan-300">+${fmt(ok?g:Math.max(1,Math.floor((REALM_CAP-150)/5)+Math.floor((S.souls+S.runSouls)/100)))}</b> ${ok?'':`(👑 ტალღა ${REALM_CAP}-ის ბოსის შემდეგ)`}</div><div class="text-slate-500">➡️ შემდეგი: ${realmIcon(S.realm+1)} ${realmName(S.realm+1)}</div><div class="text-slate-500">⏳ დიდი აღორძინება: 24 საათში ერთხელ</div>`;
 $('asc-rank').innerHTML=`<div class="flex justify-between items-center"><span class="text-[11px] font-black text-amber-300">${ascRank()}</span><span class="text-[10px] font-mono text-cyan-300">🌟 დონე ${S.ascends}</span></div><div class="text-[9px] text-slate-300">ბონუსი: +${Math.round((ascMul()-1)*100)}% ATK/HP/DEF და ოქრო (+25% ყოველ დონეზე)</div>`+
  ASC_MS.map(m=>`<div class="text-[9px] ${asc(m[0])?'text-emerald-400':'text-slate-500'}">${asc(m[0])?'✅':'🔒'} დონე ${m[0]}: ${m[1]}</div>`).join('');
 $('asc-btn').classList.toggle('off',!ok||ascLeft()>0);$('asc-btn').textContent=ascLeft()>0?`⏳ ${hms(ascLeft())}`:'🌟 დიდი აღორძინება';
 $('tal-head').textContent=`💠 ${fmt(S.sparks)}`;
 $('talents').innerHTML=TALENTS.map(t=>{const L=tl(t[0]),mx=L>=t[4],c=t[5](L);return `<div class="bg-slate-950 rounded-xl p-2 flex flex-col gap-1 border ${L?'border-cyan-500/40':'border-slate-800'}"><div class="flex items-center gap-1.5">${ico2(t[0],30)}<div class="min-w-0"><div class="text-[10px] font-bold truncate">${t[2]}</div><div class="text-[9px] text-cyan-300 font-mono">Lv.${L}${t[4]<999?'/'+t[4]:''}</div></div></div><div class="text-[8px] text-slate-400 leading-tight min-h-[20px]">${t[3]}</div>${mx?'<div class="text-[9px] text-emerald-400 font-bold text-center">MAX</div>':`<button onclick="buyTalent('${t[0]}')" class="btn !py-1 !text-[10px] ${S.sparks>=c?'':'off'}" style="background:linear-gradient(90deg,#06b6d4,#6366f1)">💠 ${c}</button>`}</div>`}).join('');
 $('relic-head').textContent=`${relicCount()}/${RELICS.length*RELIC_MAX}`;
 $('relics').innerHTML=RELICS.map(r=>{const L=rl(r[0]);return `<div class="bg-slate-950 rounded-xl p-1.5 text-center border ${L?'border-amber-500/50':'border-slate-800 opacity-50'}"><div class="text-xl flex justify-center">${L?(RELIC_ICO[r[0]]?ico2(RELIC_ICO[r[0]],34):r[1]):'❔'}</div><div class="text-[8px] font-bold leading-tight">${L?r[2]:'???'}</div><div class="text-[8px] text-amber-300 font-mono">${L?`Lv.${L} +${L*r[4]}% ${RELIC_STAT[r[3]]}`:''}</div></div>`}).join('')}
function renderEvent(){if(!$('ev-banner'))return;const e=eventCur(),d=eventDaysLeft();$('ev-banner').innerHTML=`<span class="text-lg">${e[1]}</span><div class="flex-1 min-w-0"><div class="text-[11px] font-black text-amber-300">${e[2]}</div><div class="text-[9px] text-slate-300">${e[3]}</div></div><span class="text-[9px] font-mono text-slate-400 shrink-0">⏳ ${d} დღე</span>`}

/* v16: ინტერაქტიული სწავლება დამწყებისთვის: ისარი და მინიშნება, ნაბიჯი იცვლება სწორ ღილაკზე დაჭერისას */
const COACH=[['.btn[onclick="manualAttack()"]','👆 დააჭირეთ: ხელით შეტევა დამატებით ზიანს აყენებს'],['#nav [data-t="heroes"]','👆 გახსენით გმირები'],['[onclick="levelHero(0)"]','👆 გააძლიერეთ რაინდი ოქროთი'],
 ['#nav [data-t="shop"]','👆 გახსენით მაღაზია'],['#shop [onclick^="buy("]','👆 იყიდეთ პირველი ნივთი: ავტომატურად ჩაიცმება'],['#nav [data-t="battle"]','👆 დაბრუნდით ბრძოლაში. წარმატებები! 🎉']];
let coachTimer=null;
function coachStart(){if(S.coach<0||S.coach>=COACH.length)return;if(!$('coach')){const d=document.createElement('div');d.id='coach';d.innerHTML='<div id="coach-ring"></div><div id="coach-tip"><span id="coach-txt"></span><button onclick="coachEnd()" class="ml-2 text-[9px] text-slate-400 underline pointer-events-auto">გამოტოვება</button></div>';document.body.appendChild(d)}
 clearInterval(coachTimer);coachTimer=setInterval(coachPos,250);coachPos()}
function coachPos(){const st=COACH[S.coach];if(!st){coachEnd();return}const el=[...document.querySelectorAll(st[0])].find(e=>e.offsetParent);const ring=$('coach-ring'),tip=$('coach-tip');
 $('coach-txt').textContent=st[1]+(S.coach===4&&el&&el.classList.contains('off')?' (ჯერ დააგროვეთ ოქრო)':'');
 if(!el||!$('tut').classList.contains('hidden')){ring.style.display='none';tip.style.display=el?'none':'block';tip.style.top='70px';tip.style.left='8px';return}
 const r=el.getBoundingClientRect();ring.style.display='block';tip.style.display='block';Object.assign(ring.style,{left:r.left-5+'px',top:r.top-5+'px',width:r.width+10+'px',height:r.height+10+'px'});
 const below=r.top<window.innerHeight/2;tip.style.left=Math.max(6,Math.min(window.innerWidth-246,r.left+r.width/2-120))+'px';tip.style.top=(below?r.bottom+12:r.top-58)+'px'}
function coachEnd(){S.coach=-1;clearInterval(coachTimer);const c=$('coach');if(c)c.remove();save();setTimeout(maybeDaily,900)}
document.addEventListener('click',e=>{if(S.coach<0||S.coach>=COACH.length)return;const st=COACH[S.coach];const t=e.target.closest&&e.target.closest(st[0]);
 if(!t)return;if(S.coach===4&&t.classList.contains('off'))return;S.coach++;save();if(S.coach>=COACH.length){coachEnd();toast('🎉 სწავლება დასრულდა! დანარჩენს ❓ ღილაკში ნახავთ')}else setTimeout(coachPos,120)},true);
