/* Phoenix Oath — achievement banner, weekly raid, defeat tips, weekly quests, hero saga, realm champion. Loaded in order by index.html; all files share one global scope. */
/* v35: 🏆 მიღწევის ბარათი, 🐲 კვირის რეიდი, 🔊 ხმა */
let achQ=[],achShowing=false,achT=0;
function achWatch(){if(Date.now()-achT<1500)return;achT=Date.now();const cl=S.achClaimed||[];
 for(const a of ACHS)if(a[2](S)&&!cl.includes(a[0])&&!S.achSeen.includes(a[0])){S.achSeen.push(a[0]);if(achQ.length<2)achQ.push(a)}
 if(!achShowing&&achQ.length)achPop(achQ.shift())}
function achPop(a){if(a&&uiBusy()){achQ.unshift(a);achShowing=false;return}achShowing=true;const e=$('ach-pop');if(!e){achShowing=false;return}
 e.innerHTML=`<div class="text-2xl">🏆</div><div class="min-w-0 flex-1"><div class="text-[9px] tracking-widest text-amber-300/80">მიღწევა!</div><div class="font-black text-[12px] text-amber-100 truncate">${a[1]}</div></div><button class="btn !py-1.5 !px-2.5 shrink-0" onclick="claimAch('${a[0]}');achHide()">+${a[3]} 💎</button>`;
 e.classList.remove('hidden');e.classList.remove('out');void e.offsetWidth;e.classList.add('in');snd('ach');clearTimeout(e._t);e._t=setTimeout(achHide,5200)}
function achHide(){const e=$('ach-pop');if(!e)return;e.classList.remove('in');e.classList.add('out');setTimeout(()=>{e.classList.add('hidden');achShowing=false;if(achQ.length)achPop(achQ.shift())},350)}
const RAID_BOSS=[['l_dragon','🐉','ცეცხლოვანი ტიამატი'],['l_treant','🌳','უძველესი ენტი'],['l_magma','🌋','მაგმის ტიტანი'],['icequeen','❄️','ყინულის დედოფალი'],['l_lich','💀','ლიჩების მეფე'],['stormgiant','⚡','ქარიშხლის გიგანტი']];
const RAID_TRIES=3,RAID_MS=[25,50,75,100],RAID_REW={25:15,50:20,75:30,100:50};
const raidBoss=()=>RAID_BOSS[((weekNo()%RAID_BOSS.length)+RAID_BOSS.length)%RAID_BOSS.length];
// სიცოცხლე ყოველდღე თავიდან ითვლება მოთამაშის ძალით (r.dmg = პროცენტი), ასე რეიდი არც ძალიან ადვილია, არც შეუძლებელი
function raidHp(){const r=S.raid;if(!r.hp){r.hp=Math.min(1e300,Math.max(1e4,stats().atk*30*1.15*24))}return r.hp}
function raidDay(){const r=S.raid,w=weekNo();if(r.w!==w){S.raid={w,dmg:0,tries:0,ads:0,hp:0,day:todayKey(),got:[]}}else if(r.day!==todayKey()){r.day=todayKey();r.tries=0;r.ads=0;r.hp=0}return S.raid}
const raidLeft=()=>Math.max(0,RAID_TRIES-raidDay().tries);
const raidPct=()=>Math.min(100,raidDay().dmg);
let raidBusy=false;
function openRaid(){raidDay();renderRaid();$('raid-modal').classList.remove('hidden')}
function renderRaid(){const b=$('raid-body');if(!b||raidBusy)return;const r=raidDay(),B=raidBoss(),pct=raidPct(),left=raidLeft();
 const dLeft=Math.max(0,7-Math.floor(((Date.now()/864e5-4)%7+7)%7));
 b.innerHTML=`<div class="raid-ar"><div class="raid-bg bg-${REALM_BG[(weekNo()%6+6)%6]}"></div>${raidTeam()}<div class="raid-boss${MZ2[B[0]]?' rb2':''}" id="raid-boss">${MZ2[B[0]]?mz2Html(B[0],126,170):spi(B[0],120)}</div><div class="raid-num" id="raid-num"></div><div id="raid-time" class="raid-time hidden"></div>
 <div class="absolute top-2 inset-x-3"><div class="flex justify-between text-[10px] font-bold text-white" style="text-shadow:0 1px 3px #000"><span>${B[1]} ${B[2]}</span><span id="raid-pct">${pct.toFixed(1)}%</span></div><div class="h-2.5 rounded-full bg-black/60 border border-white/30 overflow-hidden mt-1"><div id="raid-bar" class="h-full" style="width:${100-pct}%;background:linear-gradient(90deg,#dc2626,#f97316,#facc15)"></div></div></div></div>
 <div class="grid grid-cols-4 gap-1.5">${RAID_MS.map(m=>{const got=r.got.includes(m),ok=pct>=m;return `<div class="rounded-lg p-1.5 text-center border ${got?'border-emerald-500/60 bg-emerald-950/40':ok?'border-amber-400 bg-amber-950/40':'border-slate-700 bg-slate-950/50'}"><div class="text-[10px] font-black ${ok?'text-amber-300':'text-slate-400'}">${m}%</div><div class="text-[10px]">${got?'✅':'+'+RAID_REW[m]+'💎'}</div></div>`}).join('')}</div>
 <div class="text-[10px] text-slate-400 text-center">ერთი კვირის ბოსი: ყოველ დღე ${RAID_TRIES} შეტევა (30 წამი). დაზიანება გროვდება მთელი კვირა. დარჩა ${dLeft} დღე.</div>
 <button onclick="raidGo()" class="btn w-full !py-2.5 ${left?'':'off'}">⚔️ შეტევა (${left}/${RAID_TRIES})</button>
 ${!left&&(r.ads||0)<2?`<button onclick="showAd('raid')" class="btn btn2 w-full !py-2">📺 +1 შეტევა რეკლამით</button>`:''}`}
/* v131: the raid is a real 30-second fight: every owned hero (with its pet) attacks the weekly boss in turn, as on the main battlefield */
const RAID_SEC=30;
/* v145: positions in the raid arena hardly move during the fight, so each is measured at most every 1.5 s
   (measuring on every hit forced the page to recalculate its layout many times a second) */
const _rr=new WeakMap();function raidRect(e){const t=performance.now(),c=_rr.get(e);if(c&&t-c.t<1500)return c.r;const r=e.getBoundingClientRect();_rr.set(e,{t,r});return r}
function raidTeam(){const tm=teamOrder(),n=tm.length,hh=n>4?50:n>3?56:n>2?66:n>1?76:88;
 return `<div class="raid-team">${tm.map((h,i)=>{const p=petOf(h),pz=pzHtml(h,hh),pt=p&&S.pets.includes(p.id)?p:null,fly=pt&&/eagle|raven/.test(pt.id),z=pt&&petzHtml(pt,fly,isEvo(pt.id),fly?30:28);
  return `<span class="twh twpz rth" id="rh${i}" style="z-index:${10-i%2};margin-bottom:${(i%2)*14}px">${pz||spi(heroSprKey(h),hh)}${z?`<span class="pt ptz${fly?' fly':''}" id="rp${i}">${z}</span>`:''}</span>`}).join('')}</div>`}
let raidRun=null;
function raidGo(){if(raidBusy)return;if(!raidLeft())return toast('⏳ დღევანდელი შეტევები ამოიწურა');const r=raidDay(),s=stats();
 const dmg=Math.min(1e300,s.atk*30*1.15*(eventId()==='boss'?1.5:1)*relicMul('boss'));
 raidBusy=true;r.tries++;const before=raidPct();r.dmg=Math.min(100,r.dmg+dmg/raidHp()*100);save();
 const B=$('raid-boss'),N=$('raid-num'),bar=$('raid-bar'),T=$('raid-time'),ar=document.querySelector('#raid-body .raid-ar');
 $('raid-body').querySelectorAll('button').forEach(x=>x.classList.add('hidden'));
 const go=document.createElement('div');go.className='grid grid-cols-2 gap-1.5';go.id='raid-ctl';
 go.innerHTML=`<button onclick="raidEnd()" class="btn btn2 !py-2">⏩ ${LANG!=='ka'?'Skip':'გამოტოვება'}</button><button onclick="raidEnd(1)" class="btn btn2 !py-2">✕ ${LANG!=='ka'?'Close':'დახურვა'}</button>`;$('raid-body').appendChild(go);
 if(T)T.classList.remove('hidden');
 const tm=teamOrder(),n=tm.length,re=(e,c)=>reCls(e,c),TICK=250,TOT=RAID_SEC*1000/TICK,gap=Math.max(1,Math.round(1000/TICK/n)),hits=Math.floor(TOT/gap),per=dmg/hits;
 const RNG=['oracle','hunter'],COL={knight:'#fb923c',oracle:'#a78bfa',guardian:'#fbbf24',hunter:'#34d399',assassin:'#e879f9'};
 let k=0,h=0;raidRun={before,dmg,r,iv:0};
 const hit=(col,crit,key)=>{re(B,'hit');if(N){const e=document.createElement('div');e.className='rn'+(crit?' rc':'');e.textContent='-'+fmt(per*(crit?1.6:1));e.style.left=(52+Math.random()*30)+'%';e.style.color=col;N.appendChild(e);setTimeout(()=>e.remove(),900)}
  if(ar&&B){const f=document.createElement('div');f.className='rspark';const a=raidRect(ar),b=raidRect(B);f.style.left=(b.left-a.left+b.width*(.35+Math.random()*.3))+'px';f.style.top=(b.top-a.top+b.height*(.3+Math.random()*.35))+'px';f.style.setProperty('--c',col);ar.appendChild(f);setTimeout(()=>f.remove(),450)}
  if(crit&&ar)re(ar,'rshake');snd(crit?'crit':'hit',key)};
 raidRun.iv=setInterval(()=>{k++;if(T)T.textContent=`⏱ ${Math.max(0,Math.ceil(RAID_SEC-k*TICK/1000))}`;
  if(k%gap===0){const i=h%n,hid=tm[i],key=HEROES[hid].key,el=$('rh'+i),col=COL[key]||'#fde047',crit=Math.random()<.15;h++;
   if(el){{const go=()=>{el.classList.add('ratk');if(!RNG.includes(key))el.classList.add('rstep')};const had=el.classList.contains('ratk')||el.classList.contains('rstep');el.classList.remove('ratk','rstep');if(had)requestAnimationFrame(go);else go()}clearTimeout(el._t);el._t=setTimeout(()=>el.classList.remove('ratk','rstep'),880)}
   if(i%2===0||n===1){const p=$('rp'+i);if(p){re(p,'patk');clearTimeout(p._t);p._t=setTimeout(()=>p.classList.remove('patk'),820)}}
   if(RNG.includes(key)&&el&&ar&&B){setTimeout(()=>{const a=raidRect(ar),e=raidRect(el),b=raidRect(B),x=e.right-a.left-6,y=e.top-a.top+e.height*.4,o=document.createElement('div');o.className='rproj '+key;o.style.left=x+'px';o.style.top=y+'px';o.style.setProperty('--c',col);o.style.setProperty('--dx',(b.left-a.left+b.width*.45-x)+'px');o.style.setProperty('--dy',(b.top-a.top+b.height*.45-y)+'px');ar.appendChild(o);setTimeout(()=>o.remove(),330);setTimeout(()=>hit(col,crit,key),300)},380)}
   else setTimeout(()=>hit(col,crit,key),420);
   const p=before+(raidPct()-before)*h/hits;if(bar)bar.style.width=(100-p)+'%';const pe=$('raid-pct');if(pe)pe.textContent=p.toFixed(1)+'%'}
  if(k%24===12)re(B,'tatk');else if(k%48===0)re(B,'tspc');
  if(k>=TOT)raidEnd()},TICK)}
/* end the fight: at the timer, with ⏩ skip, or with ✕ close (the damage was already counted when the fight started) */
function raidEnd(close){const R=raidRun;if(!R)return;raidRun=null;clearInterval(R.iv);const r=R.r,B=$('raid-boss'),T=$('raid-time');if(T)T.classList.add('hidden');
 let gain=0;for(const m of RAID_MS)if(raidPct()>=m&&!r.got.includes(m)){r.got.push(m);gain+=RAID_REW[m]}
 if(gain){S.crystals=Math.min(1e300,S.crystals+gain);snd('ach')}
 qAdd('boss');save();renderExtras();ui();
 const done=()=>{raidBusy=false;if(close){$('raid-modal').classList.add('hidden');renderRaid();toast(`🐲 ${fmt(R.dmg)} (+${(raidPct()-R.before).toFixed(1)}%)${gain?` · +${gain}💎`:''}`);return}
  renderRaid();const b=$('raid-body');if(!b)return;const d=document.createElement('div');d.className='raid-sum';
  d.innerHTML=`<div class="text-[11px] font-black text-amber-200">${LANG!=='ka'?'Attack finished':'შეტევა დასრულდა'}</div><div class="text-[10px] text-slate-200">⚔️ ${fmt(R.dmg)} · 📈 +${(raidPct()-R.before).toFixed(1)}% → ${raidPct().toFixed(1)}%${gain?` · 💎 +${gain}`:''}</div>${raidPct()>=100?`<div class="text-[10px] text-emerald-300 font-bold">🏆 ${LANG!=='ka'?'Weekly boss defeated!':'კვირის ბოსი დამარცხებულია!'}</div>`:''}`;
  b.insertBefore(d,b.children[1]||null)};
 if(close)done();else{if(raidPct()>=100&&B){B.classList.remove('tatk','tspc');void B.offsetWidth;B.classList.add('tdie')}setTimeout(done,raidPct()>=100?1200:350)}}

/* v37: 💀 დამარცხების რჩევა, 💡 რესურსების მინიშნება, 👑 ბოსის 3 ფაზა, 📅 კვირის დავალებები, 🔓 ეტაპობრივი გახსნა, 🗺️ რუკა და ისტორია */
const UNL={tower:15,raid:25};
const unlocked=k=>S.highestWave>=UNL[k]||S.ascends>0||S.souls>0||S.lastReb>0||S.realm>0;
function tryOpen(k){if(!unlocked(k))return toast(`🔒 გაიხსნება, როცა რეკორდი ${UNL[k]}-ე ტალღას მიაღწევს`);if(k==='tower')openTower();else openRaid()}
let lastDefeat=0;
function upgLabel(b){if(!b)return null;let m;if((m=b.k.match(/^levelHero\((\d+)\)/)))return [HEROES[+m[1]].avatar+' '+HEROES[+m[1]].name,()=>levelHero(+m[1])];
 if((m=b.k.match(/^buy\('([^']+)'/))){const it=ITEMS.find(i=>i.id===m[1]);return [it.icon+' '+it.name,()=>buy(it.id)]}
 if((m=b.k.match(/^levelPet\('([^']+)'\)/))){const pt=PETS.find(x=>x.id===m[1]);return [pt.icon+' '+pt.name,()=>levelPet(pt.id)]}return null}
let defAct=null;
function defeatTip(){if(Date.now()-lastDefeat<45000)return;if([...document.querySelectorAll('.fixed.inset-0')].some(e=>!e.classList.contains('hidden')&&e.getClientRects().length))return;lastDefeat=Date.now();const e=$('defeat');if(!e)return;const b=bestUpg(),L=upgLabel(b);defAct=L?L[1]:null;const ok=b&&S.gold>=b.cost;
 e.innerHTML=`<div class="flex items-start gap-2"><div class="text-2xl leading-none">💀</div><div class="min-w-0 flex-1"><div class="font-black text-[12px] text-rose-300">მონსტრი ძალიან ძლიერია</div><div class="text-[10px] text-slate-300">${L?`საუკეთესო გაძლიერება: <b class="text-amber-200">${L[0]}</b> · ${fmt(b.cost)}💰`:'შეაგროვეთ ოქრო და გააძლიერეთ გუნდი'}</div></div><button onclick="$('defeat').classList.add('hidden')" class="text-slate-400 font-bold px-1">✕</button></div>
 <div class="grid grid-cols-2 gap-1.5 mt-1.5">${L?`<button onclick="if(defAct)defAct();$('defeat').classList.add('hidden')" class="btn !py-1.5 !text-[10px] ${ok?'':'off'}">💡 გაძლიერება</button>`:'<span></span>'}${S.hold?'<span></span>':`<button onclick="toggleHold();$('defeat').classList.add('hidden')" class="btn btn2 !py-1.5 !text-[10px]">🔒 ადგილზე დარჩენა</button>`}</div>`;
 e.classList.remove('hidden');clearTimeout(e._t);e._t=setTimeout(()=>e.classList.add('hidden'),9000)}
const RES_INFO={gold:['💰 ოქრო','გმირების, ნივთებისა და ცხოველების გასაძლიერებლად.','მონსტრები, ბოსები, offline შემოსავალი, ოქროს პაკეტები.'],
 cry:['💎 კრისტალი','კრისტალების მაღაზია, ვარსკვლავები ⭐, ცხოველები, ბორბალი.','ბოსები (5💎), დავალებები, კოშკი, რეიდი, მიღწევები, კალენდარი.'],
 soul:['🌌 სული','ყოველი სული: +1.5% ATK/DEF/HP და +1% ოქრო სამუდამოდ.','ახალი ბოსები და კოშკი. ემატება აღორძინებისას.']};
function resInfo(k){const r=RES_INFO[k];if(!r)return;$('info-title').textContent=r[0];$('info-text').innerHTML=`<div class="text-left space-y-1.5"><div><b class="text-amber-300">რისთვის:</b> ${r[1]}</div><div><b class="text-cyan-300">საიდან:</b> ${r[2]}</div></div>`;$('info').classList.remove('hidden')}
const WQ=[['kill','მოკალით {n} მონსტრი',2000,50],['boss','დაამარცხეთ {n} ბოსი',60,50],['up','გააძლიერეთ {n}-ჯერ',300,40],['spell','გამოიყენეთ 🔥 დარტყმა {n}-ჯერ',150,40]],WQ_BONUS=100;
function wkqDay(){const w=weekNo();if(S.wkq.w!==w)S.wkq={w,prog:{},claimed:[],bonus:false};return S.wkq}
function wqAdd(t,n){const q=wkqDay(),Q=WQ.find(x=>x[0]===t);if(!Q)return;const was=(q.prog[t]||0)>=Q[2];q.prog[t]=Math.min(Q[2],(q.prog[t]||0)+(n||1));if(!was&&q.prog[t]>=Q[2])toast('📅 კვირის დავალება შესრულდა!')}
const wqDone=t=>{const Q=WQ.find(x=>x[0]===t);return (wkqDay().prog[t]||0)>=Q[2]};
const wqReady=()=>{const q=wkqDay();return WQ.some(Q=>wqDone(Q[0])&&!q.claimed.includes(Q[0]))||(!q.bonus&&WQ.every(Q=>q.claimed.includes(Q[0])))};
function claimWQ(t){const q=wkqDay(),Q=WQ.find(x=>x[0]===t);if(!Q||!wqDone(t)||q.claimed.includes(t))return;q.claimed.push(t);S.crystals+=Q[3];snd('level');toast(`📅 +${Q[3]}💎`);save();ui();renderQuests()}
function claimWQBonus(){const q=wkqDay();if(q.bonus||!WQ.every(Q=>q.claimed.includes(Q[0])))return;q.bonus=true;S.crystals+=WQ_BONUS;snd('ach');toast(`🎁 +${WQ_BONUS}💎`);save();ui();renderQuests()}
function renderWQ(){const el=$('wq-list');if(!el)return;const q=wkqDay(),all=WQ.every(Q=>q.claimed.includes(Q[0]));const dl=eventDaysLeft();
 el.innerHTML=`<div class="flex justify-between items-center pt-1"><h3 class="font-black text-sm text-purple-300">📅 კვირის დავალებები</h3><span class="text-[10px] text-slate-400">დარჩა ${dl} დღე</span></div>`+WQ.map(Q=>{const pr=q.prog[Q[0]]||0,dn=pr>=Q[2],cl=q.claimed.includes(Q[0]);
 return `<div class="rounded-xl border p-2 space-y-1 ${cl?'opacity-60 border-slate-800':dn?'border-emerald-500':'border-slate-800'} bg-slate-950/50"><div class="flex justify-between gap-2 text-[11px] font-bold"><span>${Q[1].replace('{n}',fmt(Q[2]))}</span><span class="text-cyan-300 font-mono shrink-0">+${Q[3]}💎</span></div>
 <div class="h-1.5 bg-slate-900 rounded-full overflow-hidden"><div class="h-full bg-gradient-to-r from-purple-500 to-fuchsia-400" style="width:${Math.min(100,pr/Q[2]*100)}%"></div></div>
 <div class="flex justify-between items-center text-[10px]"><span class="font-mono text-slate-400">${fmt(pr)}/${fmt(Q[2])}</span>${cl?'<span class="text-emerald-400 font-bold">✔ აღებულია</span>':dn?`<button onclick="claimWQ('${Q[0]}')" class="btn !py-1 !px-3">🎁 აიღე</button>`:''}</div></div>`}).join('')+
 (q.bonus?'':`<button onclick="claimWQBonus()" class="btn w-full !py-2 ${all?'':'off'}" style="background:linear-gradient(90deg,#7c3aed,#c026d3)">🎁 კვირის ბონუსი: +${WQ_BONUS}💎</button>`)}
const LORE=['ძველი მაგიური ენერგია დაიმსხვრა და მშვიდ ველებზე მონსტრები გამოჩნდნენ. აქ იწყება შენი ლეგენდა.','უძველესი ტყე გაბოროტდა: ხეები იღვიძებენ და ყველა მოგზაურს თავს ესხმიან. ტყის გულში ენტი გელოდება.',
 'მთების გულში ცეცხლის ტიტანი იღვიძებს. ლავა მდინარეებად მიედინება და ცა ფერფლით არის სავსე.','მარადიული ზამთარი. ყინულის დედოფალმა მთელი სამეფო გაყინა და მისი მცველები არავის ინდობენ.',
 'ჩრდილების სამყაროში მკვდრები აღარ ისვენებენ. ჰადესი ტახტზე ზის და ცოცხლების მოსვლას ელოდება.','ღრუბლებს ზემოთ ზეციური ციხე დგას. აქ ზევსი წყვეტს ყველა ლეგენდის ბედს.'];

/* v54: 📖 გმირების საგა — თითო სამყარო, თითო გმირის თავგადასავალი; ცოცხალი რეპლიკები */
const HNAME={"knight": ["ლეონი", "Leon"], "oracle": ["ელარა", "Elara"], "guardian": ["ბორინი", "Borin"], "hunter": ["სილვა", "Silva"], "assassin": ["კორვო", "Corvo"]},SAGA_LEAD=["knight", "hunter", "guardian", "oracle", "assassin", null],SAGA=[[["knight", "ჩემი სოფელი დაიწვა. მონსტრები ველიდან მოვიდნენ — უნდა ვიპოვო, ვინ გამოუშვა ისინი.", "My village is burning. The monsters came from the fields — I must find who unleashed them."], ["knight", "ძველ გზაზე ურჩხულების კვალი ჩანს. მარტო ვერ გავალ… მოკავშირეები მჭირდება.", "Monster tracks on the old road. I can’t do this alone… I need allies."], ["oracle", "ქარი ჩურჩულებს, ლეონ: ველის გულში ძველი დრაკონი იღვიძებს.", "The wind whispers, Leon: an ancient dragon stirs in the heart of the valley."], ["guardian", "ეს ციხე ჩემმა წინაპრებმა ააშენეს. ჩემი ცული მის ღირსებას დაიცავს!", "My ancestors built this castle. My axe will defend its honor!"], ["knight", "ტიამატი… ხუთთავიანი დრაკონი. დღეს ჩვენი ლეგენდა დაიწერება!", "Tiamat… the five-headed dragon. Today our legend is written!"]], [["hunter", "ეს ტყე ჩემი სახლია, მაგრამ ხეები ავად არიან. ვინც ამას აკეთებს, ჩემს ისარს ვერ გაექცევა.", "This forest is my home, but the trees are sick. Whoever did this won’t escape my arrow."], ["hunter", "სოკოები ღამით ანათებენ… და ჩურჩულებენ. ფრთხილად, ლეონ.", "The mushrooms glow at night… and whisper. Careful, Leon."], ["oracle", "ჩემი კვერთხი გაგვინათებს გზას. ნუ შეგეშინდებათ სიბნელის.", "My staff will light our way. Do not fear the dark."], ["hunter", "ელფებმა ეს ქალაქი მიატოვეს, როცა ენტი გაბოროტდა. მე დავბრუნდი, რომ ბოლო მოვუღო.", "The elves fled when the Ent turned evil. I came back to end it."], ["hunter", "უძველესო ენტ, შენი ფესვები მოწამლულია. ჩემი ისარი გაგათავისუფლებს.", "Ancient Ent, your roots are poisoned. My arrow will set you free."]], [["guardian", "ფერფლი… ჩემი ხალხის სამჭედლოები აქ იდგა. ცეცხლის ტიტანმა ყველაფერი დაწვა.", "Ash… my people’s forges stood here. The Fire Titan burned it all."], ["guardian", "ლავის მდინარეზე ხიდს მე გავდებ. ჯუჯას ქვა არასდროს ღალატობს!", "I’ll build a bridge over the lava. Stone never betrays a dwarf!"], ["assassin", "ჩრდილიდან გიყურებდით. ჩვენი გზები ემთხვევა — ტიტანი ჩემი სამიზნეცაა.", "I’ve been watching from the shadows. Our paths align — the Titan is my target too."], ["guardian", "აქ ლეგენდარულ იარაღს ვჭედავდით. ტიტანის დამარცხების შემდეგ ამ ქურას ისევ ავანთებ.", "Here we forged legendary weapons. After the Titan falls, I’ll light this forge again."], ["guardian", "ტიტანო! ჩემი წინაპრების სახელით — ჩამოდი და ჯუჯას შეებრძოლე!", "Titan! In my ancestors’ name — come down and face a dwarf!"]], [["oracle", "ეს ყინული ჯადოსნურია. დედოფლის გული გაიყინა და მთელი ჩრდილოეთი მასთან ერთად.", "This ice is magic. The Queen’s heart froze, and the whole North with it."], ["oracle", "ტბის ქვეშ ძველი წინასწარმეტყველება ჩანს… ხუთი გმირი, ერთი გზა.", "Beneath the lake lies an old prophecy… five heroes, one road."], ["hunter", "აქ ისრები ჰაერში იყინება! ელარა, შენი იმედი გვაქვს.", "Arrows freeze mid-air here! Elara, we’re counting on you."], ["oracle", "დედოფალი ოდესღაც ჩემი მასწავლებელი იყო. მინდა მისი გადარჩენა და არა მოკვლა.", "The Queen was once my teacher. I want to save her, not destroy her."], ["oracle", "დედოფალო, გაიღვიძე! სინათლე ჯერ კიდევ შენშია!", "Wake up, my Queen! The light is still within you!"]], [["assassin", "მე აქ დავიბადე, ჩრდილებში. ჰადესმა ჩემი ძმა წაიყვანა — დროა დავაბრუნო.", "I was born here, in the shadows. Hades took my brother — it’s time to bring him back."], ["guardian", "ძვლების ხიდი? კორვო, მეგობრები ნამდვილად უცნაურ ადგილებში მოგყავს.", "A bridge of bones? Corvo, you take your friends to strange places."], ["assassin", "მდინარეში ათასობით სული ჩანს… მათ შორის ჩემი ძმაც.", "Thousands of souls in the river… my brother among them."], ["knight", "კორვო, შენ ჩვენთვის აღარ ხარ ჩრდილი. შენ ჩვენი ძმა ხარ.", "Corvo, you’re no longer a shadow to us. You are our brother."], ["assassin", "ჰადეს… ჩემი ხანჯლები ამ დღეს ოცი წელი ელოდნენ.", "Hades… my daggers have waited twenty years for this day."]], [["knight", "ყველა ერთად ვართ. ღრუბლების კიბე ზევსის ტახტამდე მიდის.", "We’re all together. The cloud stairs lead to Zeus’s throne."], ["hunter", "კუნძულები ცაში დაცურავენ… აქედან ჩანს მთელი სამყარო, რომელიც გადავარჩინეთ.", "Islands float in the sky… from here you can see the whole world we saved."], ["oracle", "ეს ქარიშხალი ზევსის რისხვაა. ის გვაკვირდება.", "This storm is Zeus’s wrath. He is watching us."], ["guardian", "ოქროს ტაძრები! კარგი… ბრძოლის შემდეგ ერთ-ორ აგურს წავიღებ.", "Golden temples! Fine… I’ll take a brick or two after the fight."], ["assassin", "ზევსმა ყველა მონსტრი ჩვენზე გამოგზავნა, რომ გამოვეცადეთ. ახლა ჩვენ გამოვცდით მას.", "Zeus sent every monster to test us. Now we test him."]]],LORD_TAUNT=[["ხუთი თავი, ხუთი ცეცხლი… ვინ გაბედა?", "Five heads, five flames… who dares?"], ["ჩემი ფესვები თქვენს ძვლებს შთანთქავს.", "My roots will swallow your bones."], ["მე თავად ცეცხლი ვარ!", "I am fire itself!"], ["აქ ყველაფერი იყინება… თქვენი იმედიც.", "Everything freezes here… even your hope."], ["ყოველი სული ჩემია.", "Every soul belongs to me."], ["მოკვდავებო! ჩემს ცაზე?!", "Mortals! In MY sky?!"]],HLINES={"knight": {"crit": [["სოფლისთვის!", "For the village!"], ["ხმალი არ მღალატობს!", "My blade holds true!"]], "low": [["არ დავნებდებით!", "We will not yield!"]], "win": [["ესეც ასე!", "That’s how it’s done!"]]}, "oracle": {"crit": [["სინათლე, დაარტყი!", "Light, strike!"]], "low": [["გაძელით, მეგობრებო!", "Hold on, friends!"]], "win": [["სინათლემ გაიმარჯვა.", "The light prevails."]]}, "guardian": {"crit": [["ჰა! ჯუჯის ცული!", "Ha! A dwarf’s axe!"], ["წინაპრებისთვის!", "For my ancestors!"]], "low": [["ჯუჯები არ ეცემიან!", "Dwarves don’t fall!"]], "win": [["შემდეგი!", "Next!"]]}, "hunter": {"crit": [["მიზანში!", "Bullseye!"], ["ერთი ისარი — ერთი მტერი.", "One arrow, one foe."]], "low": [["უკან დაიხიეთ!", "Fall back!"]], "win": [["ტყე ახლა სუფთაა.", "The forest is clean now."]]}, "assassin": {"crit": [["ჩრდილიდან…", "From the shadows…"], ["ჩუმად.", "Silently."]], "low": [["ჯერ არა…", "Not yet…"]], "win": [["სამიზნე აღარ არის.", "Target eliminated."]]}},PETL={"pet_eagle": ["კრი-იი!", "Kreee!"], "pet_wolf": ["ღრრრ!", "Grrr!"], "pet_dragon": ["ფშშ!", "Fsshh!"], "pet_panther": ["რრააუ!", "Rawr!"], "pet_raven": ["ყრა!", "Caw!"]},MONL={"claw": [["გაგგლეჯთ!", "I’ll tear you apart!"]], "breath": [["დაიწვით!", "Burn!"]], "slam": [["გაგსრესთ!", "I’ll crush you!"]], "orb": [["ბნელო ძალავ!", "Dark power!"]], "swoop": [["ზემოდან!", "From above!"]], "arrow": [["მიიღეთ!", "Take this!"]]};
/* v60: 🎖️ გმირის წოდება: ყოველი 5 ტალღა (ბოსი) = +1 წოდება, სტატები ×RANK_G. ნულდება ახალ სამყაროში */
let RANK_G=1.2,RP=[1.5,6,6.5,1.3,5,1],RPS={knight:1,hunter:1,guardian:1,oracle:1,assassin:1};const rpMul=()=>{const r=((S.realm%6)+6)%6;return r<5?RP[r]:1};const heroRank=()=>Math.floor(Math.max(1,Math.min(REALM_CAP,S.highestWave||1))/5),rankMul=()=>Math.min(1e100,Math.pow(RANK_G,heroRank()));
const L2=a=>a?(LANG!=='ka'?a[1]:a[0]):'';
const hName=k=>L2(HNAME[k]);
const sagaLead=(r=S.realm)=>SAGA_LEAD[((r%6)+6)%6];
/* v60: ყოველ სამყაროს თავისი გმირი; ბრძოლაში მხოლოდ ის იბრძვის (ცის სამეფოში — თქვენი არჩევანი) */
/* v125: a hero and its pet always unlock together (either way round) */
function syncPets(){let ch=false;for(const p of PETS){const hu=S.unlocked.includes(p.hero),pu=S.pets.includes(p.id);if(hu&&!pu){S.pets.push(p.id);S.petLv[p.id]=Math.max(S.petLv[p.id]||1,petStart());ch=true}else if(pu&&!hu){S.unlocked.push(p.hero);S.levels[p.hero]=S.levels[p.hero]||1;ch=true}}return ch}
const champId=()=>{const l=leadId();if(l>=0&&S.unlocked.includes(l))return champSync(l);const c=S.unlocked.includes(S.hero)?S.hero:(S.unlocked[0]??0);return champSync(c)};
/* v130: heroes (except the knight) are bought with crystals, once and for ever; the hero's pet comes with it */
const HERO_CRY=[0,500,1000,2000,4000],heroCry=id=>HERO_CRY[id]||0;
function buyHero(id){if(S.unlocked.includes(id))return;const c=heroCry(id);if(S.crystals<c)return toast(LANG!=='ka'?'Not enough crystals!':'არ გაქვთ საკმარისი კრისტალები!');
 ask(`${HEROES[id].name} + ${(petOf(id)||{}).name||''}: ${fmt(c)}💎?`,()=>{const o=stats();S.crystals-=c;S.unlocked.push(id);S.levels[id]=S.levels[id]||1;syncPets();save();snd('level');vib([40,30,60]);ui();try{sceneTeam(true)}catch(e){}toast(`🔓 ${HEROES[id].avatar} ${HEROES[id].name}! ⚔️ ${fmt(o.atk)} → ${fmt(stats().atk)}`)})}
let _lc='';function champSync(c){const key=c+'|'+S.realm;if(key!==_lc){_lc=key;try{const m=stats();if(hp>m.maxHp)hp=m.maxHp;if(mp>m.maxMp)mp=m.maxMp}catch(e){}}return c}
const leadId=()=>{const k=sagaLead();const h=HEROES.find(x=>x.key===k);return h?h.id:-1};
const LEAD_BONUS=1;
let sayT=0;
function sceneSay(el,txt,cls,force){return;if(!scVis()||!el||!txt)return;const now=Date.now();if(!force&&now-sayT<3500)return;sayT=now;const p=scenePos(el);
 const e=document.createElement('div');e.className='say '+(cls||'');e.textContent=txt;e.style.left=Math.max(4,p.x-46)+'px';e.style.top=Math.max(4,p.y-74)+'px';$('sc-fx').appendChild(e);setTimeout(()=>e.remove(),2300)}
const heroEl=k=>[...document.querySelectorAll('#sc-team .sc-hero')].find(e=>HEROES[+e.dataset.h].key===k);
function heroLine(k,t,force){const L=HLINES[k]&&HLINES[k][t];if(!L)return;sceneSay(heroEl(k),L2(L[Math.floor(Math.random()*L.length)]),'h',force)}
function randHeroLine(t){const ks=team().map(h=>HEROES[h].key).filter(k=>HLINES[k]);if(ks.length)heroLine(ks[Math.floor(Math.random()*ks.length)],t,t==='low')}
let sagaQ=[],sagaBusy=false;
function sagaCheck(){if(S.realm>=6||S.coach>=0||!mon)return;const r=S.realm%6,c=chapterOf(),key=r*10+c;if(S.sagaSeen.includes(key))return;S.sagaSeen.push(key);save();
 const b=SAGA[r][c];sagaQ.push([b[0],L2([b[1],b[2]])]);
 const lk=sagaLead();if(c===0&&lk){const h=HEROES.find(x=>x.key===lk);if(h&&!S.unlocked.includes(h.id))sagaQ.push([lk,LANG!=='ka'?`🔓 ${hName(lk)} can join your team — buy them on the Heroes tab for ${fmt(heroCry(h.id))}💎.`:`🔓 ${hName(lk)} შეიძლება შემოგიერთდეთ — გმირების ჩანართში, ${fmt(heroCry(h.id))}💎-ად.`]) }
 sagaNext()}
function sagaNext(){if(sagaBusy||!sagaQ.length)return;if([...document.querySelectorAll('.fixed.inset-0')].some(e=>!e.classList.contains('hidden')&&e.getClientRects().length)||!scVis()){setTimeout(sagaNext,1200);return}
 sagaBusy=true;const [k,txt]=sagaQ.shift(),h=HEROES.find(x=>x.key===k),sc=$('scene');sc.querySelectorAll('.saga').forEach(e=>e.remove());
 const d=document.createElement('div');d.className='saga';const sk=h&&heroSprKey(h.id);
 d.innerHTML=`<div class="sg-p">${sk?spi(sk,28,'',28):(h?h.avatar:'📖')}</div><div class="sg-t"><div class="sg-n"></div><div class="sg-x"></div></div><div class="sg-c">▶</div>`;
 d.querySelector('.sg-n').textContent=(h?hName(k)+' · '+h.name:'📖');d.querySelector('.sg-x').textContent=txt;
 const close=()=>{if(!d.isConnected)return;d.classList.add('out');setTimeout(()=>{d.remove();sagaBusy=false;sagaNext()},350)};
 d.addEventListener('click',e=>{e.stopPropagation();close()});sc.appendChild(d);snd('ach');setTimeout(close,Math.max(3600,txt.length*55))}
function chapterRoad(){const LI=leadId(),LK=LI>=0&&S.unlocked.includes(LI)?heroSprKey(LI):null,cur=chapterOf(),best=chapterOf(S.highestWave),C=CHAPTERS[S.realm%CHAPTERS.length];
 return `<div class="ch-road">${C.map((c,i)=>{const k=i===cur?'cur':i<=best?'done':'lock';return `<div class="ch-st ${k}"><span class="d">${k==='cur'?(LK?thumb(LK,22,22):'⚔️'):k==='done'?'✓':i+1}</span><span class="n">${LANG!=='ka'?c[1]:c[0]}</span></div>`}).join('<i class="ch-ln"></i>')}</div>`}
function openMap(){const base=Math.floor(S.realm/6)*6,el=$('map-body');if(!el)return;
 el.innerHTML=Array.from({length:6},(_,i)=>{const r=base+i,th=r%6,R=REALMS[th],L=LORDS[th]||LORDS[0],cur=r===S.realm,done=r<S.realm,cap=realmCap(r),pct=cur?Math.min(100,S.highestWave/cap*100):done?100:0;
 return `${i?'<div class="map-path '+(done||cur?'on':'')+'"></div>':''}<div class="map-r ${cur?'cur':done?'done':'lock'}"><div class="map-bg bg-${REALM_BG[th]}"></div><div class="relative flex items-center gap-2 p-2"><div class="shrink-0" style="width:46px;height:46px;display:flex;align-items:flex-end;justify-content:center">${monSprKey(L[1])?thumb(monSprKey(L[1]),44,48):L[0]}</div>
 <div class="min-w-0 flex-1"><div class="flex justify-between gap-1"><b class="text-[12px] truncate">${R[1]} ${r+1}. ${R[0]} <span class="text-[10px]" title="${EL[realmWeak(r)][1]}">${EL[realmWeak(r)][0]}</span></b><span class="text-[10px] shrink-0 ${done?'text-emerald-300':cur?'text-amber-300':'text-slate-400'}">${done?'✅ დაპყრობილი':cur?'⚔️ აქ ხარ':'🔒'}</span></div>
 <div class="text-[9.5px] text-slate-200 leading-snug">${cur||done?LORE[th]:'👑 '+L[1]+' · '+fmt(cap)+' ტალღა'}</div><div class="text-[9.5px] text-amber-200 font-bold mt-0.5">📖 ${sagaLead(r)?(LANG!=='ka'?hName(sagaLead(r))+'’s saga':hName(sagaLead(r))+'ს საგა'):(LANG!=='ka'?'Finale: all heroes together':'ფინალი: ყველა გმირი ერთად')}</div>${cur?`<div class="h-1.5 rounded-full bg-black/50 mt-1 overflow-hidden"><div class="h-full bg-gradient-to-r from-amber-400 to-rose-500" style="width:${pct}%"></div></div><div class="text-[9px] text-slate-300 font-mono mt-0.5">${fmt(S.highestWave)}/${fmt(cap)} · 👑 ${L[1]}</div>${chapterRoad()}`:''}</div></div></div>`}).join('');
 $('map-modal').classList.remove('hidden')}
function storyCheck(){if(S.coach>=0||!$('info')||!$('info').classList.contains('hidden'))return;if(S.storySeen.includes(S.realm))return;S.storySeen.push(S.realm);const th=S.realm%6,R=REALMS[th];
 $('info-title').textContent=`${R[1]} ${R[0]}`;$('info-text').innerHTML=`<div class="map-r cur" style="height:90px"><div class="map-bg bg-${REALM_BG[th]}"></div></div><div class="text-[11px] text-slate-200 leading-relaxed mt-2">${LORE[th]}</div><div class="text-[10px] text-amber-300 mt-1">👑 მბრძანებელი: ${(LORDS[th]||LORDS[0])[1]} · ${fmt(realmCap(S.realm))} ტალღა</div>`;$('info').classList.remove('hidden');save()}

/* v135: 🧭 starter path for the first minutes. One goal at a time above the hero card, each with a small 💎 reward.
   Goals are read from the save itself (kills, levels, waves…), so nothing can get stuck and old players skip it. */
const STARTER=[
 [()=>[S.kills,10],'მოკალი 10 მონსტრი','Defeat 10 monsters',5,'battle'],
 [()=>[Object.values(S.inv).filter(v=>v>0).length,1],'იყიდე პირველი ნივთი მაღაზიაში','Buy your first item in the shop',5,'shop'],
 [()=>[S.levels[0]||1,5],'აწიე რაინდი მე-5 დონემდე','Raise the Knight to level 5',10,'heroes'],
 [()=>[Math.min(S.highestWave,6)-1,5],'დაამარცხე პირველი ბოსი (მე-5 ტალღა)','Defeat the first boss (wave 5)',10,'battle'],
 [()=>[S.petLv.pet_eagle||1,3],'გააძლიერე ცხოველი მე-3 დონემდე','Raise your pet to level 3',10,'pets'],
 [()=>[Math.max(0,...Object.values(S.inv)),5],'აწიე ერთი ნივთი მე-5 დონემდე','Upgrade one item to level 5',10,'shop'],
 [()=>[S.lastSpin>0?1:0,1],'დაატრიალე საჩუქრების ბორბალი 🎁','Spin the gift wheel 🎁',10,'wheel'],
 [()=>[Math.min(S.highestWave,15),15],'მიაღწიე მე-15 ტალღას','Reach wave 15',15,'battle'],
 [()=>[Math.min(S.highestWave,25),25],'მიაღწიე 25-ე ტალღას','Reach wave 25',20,'battle'],
 [()=>[(S.lastReb>0||S.souls>0||S.realm>0)?1:0,1],'გააკეთე პირველი აღორძინება 🌌','Do your first rebirth 🌌',30,'']];
function starterIdx(){if(S.starter==null)S.starter=(S.realm>0||S.souls>0||S.highestWave>30)?99:0;return S.starter}
let starterKey='';
function renderStarter(){const el=$('starter');if(!el)return;const i=starterIdx();
 if(i>=STARTER.length){if(starterKey!=='x'){el.classList.add('hidden');el.innerHTML='';starterKey='x'}return}
 const st=STARTER[i],[c,t]=st[0](),done=c>=t,en=LANG!=='ka',key=i+'|'+Math.min(c,t)+'|'+LANG;if(key===starterKey)return;starterKey=key;
 el.classList.remove('hidden');
 el.innerHTML=`<div class="st-top"><span>🧭 ${en?'Starter path':'დასაწყისის გზა'} <b>${i+1}/${STARTER.length}</b></span><span class="text-cyan-300 font-mono">+${st[3]}💎</span></div>
 <div class="st-row"><span class="st-txt">${en?st[2]:st[1]}</span>${done?`<button class="btn !py-1 !px-3 st-go" onclick="event.stopPropagation();claimStarter()">🎁 ${en?'Claim':'აიღე'}</button>`:st[4]&&st[4]!=='battle'?`<button class="btn btn2 !py-1 !px-2 st-go" onclick="event.stopPropagation();starterGo()">➜</button>`:''}</div>
 <div class="st-bar"><i style="width:${Math.min(100,c/t*100).toFixed(1)}%"></i></div>`;
 el.classList.toggle('done',done)}
function starterGo(){const g=STARTER[starterIdx()];if(!g)return;if(g[4]==='wheel')openWheel();else if(g[4])tab(g[4])}
function claimStarter(){const i=starterIdx(),st=STARTER[i];if(!st)return;const [c,t]=st[0]();if(c<t)return;
 S.crystals=Math.min(1e300,S.crystals+st[3]);S.starter=i+1;save();snd('level');toast(`🧭 +${st[3]}💎`+(S.starter>=STARTER.length?(LANG!=='ka'?' · Starter path complete!':' · დასაწყისის გზა დასრულდა!'):''));starterKey='';renderStarter();try{ui()}catch(e){}}
