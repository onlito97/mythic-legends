/* Mythic Legends — header, tabs, render functions, daily reward, popups, ads, save code, offline income, toasts. Loaded in order by index.html; all files share one global scope. */
function toggleCompact(){var on=!document.body.classList.contains('cmp');document.body.classList.toggle('cmp',on);try{localStorage.setItem('ml_cmp',on?'1':'0')}catch(e){}}
try{if(localStorage.getItem('ml_cmp')!=='0')document.body.classList.add('cmp')}catch(e){document.body.classList.add('cmp')}
function head(){
 $('h-gold').textContent=fmt(S.gold);$('h-cry').textContent=fmt(S.crystals);$('h-soul').textContent=fmt(S.souls);
 $('h-wave').textContent=S.wave;$('b-wave').textContent=((S.wave-1)%5)+1;$('boss-tag').textContent=S.wave%5==0?(S.wave>S.soulWave?`👑 ბოსი · 🌌+${bossSouls()}`:'👑 ბოსი · 🌌✓'):'';
 $('h-name').textContent=S.username;$('h-av').innerHTML=avHtml(S.avatar,34);
 $('wbadge').classList.toggle('hidden',Date.now()-S.lastSpin<864e5)}
function bars(){const s=stats();$('hp-bar').style.width=Math.max(0,Math.min(100,hp/s.maxHp*100))+'%';$('mp-bar').style.width=Math.max(0,Math.min(100,mp/s.maxMp*100))+'%';$('hp-text').textContent=`❤️ ${fmt(Math.ceil(hp))}/${fmt(s.maxHp)} · 🔷 ${fmt(Math.floor(mp))}/${fmt(s.maxMp)}`;$('reg-text').textContent=`+${fmt(s.regen)}❤️ +${fmt(s.mpRegen)}🔷 /წამში`;
 if(hp>s.maxHp)hp=s.maxHp;if(mp>s.maxMp)mp=s.maxMp;$('spell-btn').classList.toggle('off',mp<spellCost());const th=$('sc-thp');if(th){const f=Math.max(0,Math.min(100,hp/s.maxHp*100));th.style.width=f+'%';th.parentNode.classList.toggle('low',f<30);$('sc-team').classList.toggle('weak',f<25);if(f<25&&!bars.low){bars.low=1;randHeroLine('low')}else if(f>50)bars.low=0}}
function drawMon(){
 if(!mon)return;$('mon-box').textContent=mon.icon;$('mon-name').textContent=mon.name;
 $('mon-hp').textContent=`${fmt(mon.hp)}/${fmt(mon.max)}`;$('mon-bounty').textContent='💰 +'+fmt(monGold());
 $('mon-bar').style.width=Math.max(0,Math.min(100,mon.hp/mon.max*100))+'%';sceneHp();monInfo();
 if(mon.boss&&!mon.ph2&&mon.hp>0&&mon.hp<mon.max*.5){mon.ph2=true;if($('sc-mon'))$('sc-mon').classList.add('ph2');if(scVis()&&Date.now()-(mon.t0||0)>1600&&mon.hp>mon.max*.15){const b=sceneFx('banner','🩸 ნახევარი სიცოცხლე!',0,0,'#f87171',1100);if(b){b.style.left='0';b.style.right='0';b.style.fontSize='17px'}scRe($('scene'),'arenaShake')}}}
function heroUI(){
 const s=stats(),tm=team(),h=HEROES[tm[0]??0],solo=tm.length<2,p=petOf(tm[0]??0),pIcon=i=>{const q=petOf(i);return q&&S.pets.includes(q.id)?q.icon:''};
 $('hero-box').innerHTML=solo?h.avatar:tm.map(i=>`<span class="relative text-2xl leading-none">${HEROES[i].avatar}<span class="absolute -bottom-1 -right-1 text-[10px]">${pIcon(i)}</span></span>`).join('');$('hero-box').style.boxShadow=S.premium.includes('dragon')?'0 0 16px #fbbf24':'';$('hero-name').textContent=(solo?h.name:`⚔️ გუნდი · ${tm.length} გმირი`)+(heroRank()>0?` 🎖️${heroRank()}`:'');$('h-atk').textContent=fmt(s.atk);$('h-def').textContent=fmt(s.def);
 $('pet-badge').textContent=solo&&p&&S.pets.includes(p.id)?p.icon:'🐾';$('pet-badge').classList.toggle('hidden',!solo);$('spell-btn').textContent='🔥 დარტყმა (-'+fmt(spellCost())+' MP)';bars()}
function renderHeroes(){
 $('heroes').innerHTML=HEROES.map(h=>{const u=S.unlocked.includes(h.id),act=h.id===champId(),L=u?(S.levels[h.id]||1):1,ri=SAGA_LEAD.indexOf(h.key),en=LANG==='en',rl=ri>=0?REALMS[ri][1]+' '+realmName(ri):'';
 return `<div class="card flex items-center justify-between ${act?'!border-amber-500':'opacity-80'}"><div class="flex items-center gap-3">${heroThumb(h)}
 <div><h3 class="font-bold text-xs">${h.name} ${u?`<span class="text-amber-400 font-mono">Lv.${L}</span>`:''}</h3>${elChip(h)}<p class="text-[9px] text-slate-400 max-w-[150px]">${h.desc}</p><p class="text-[9px] font-mono text-amber-300">${u?'':`Lv.${L}: `}❤️${fmt(hs(h,L,'hp'))} ⚔️${fmt(hs(h,L,'atk'))} 🛡️${fmt(hs(h,L,'def'))}</p><p class="text-[9px] font-mono text-slate-400">🔷${fmt(hs(h,L,'mp'))} 💚${fmt(hs(h,L,'regen'))}/წმ 🔹${fmt(hs(h,L,'mreg'))}/წმ · +${Math.round(h.gr*100)}%/დონე</p></div></div>
 ${act?`<div class="flex flex-col gap-1"><span class="text-[10px] text-emerald-400 font-bold text-center">⚔️ ${en?'Fights in this realm':'იბრძვის ამ სამყაროში'}</span><span class="text-[9px] text-amber-300 text-center">🎖️ ${en?'Rank':'წოდება'} ${heroRank()} · ×${fmt(rankMul())}</span>${planBtn(heroPlan(h.id),`levelHero(${h.id})`)}</div>`
 :leadId()<0&&u?`<button onclick="selectHero(${h.id})" class="btn">⭐ ${en?'Choose':'არჩევა'}</button>`
 :`<span class="text-[9px] text-slate-400 text-center max-w-[100px]">${rl}<br>${en?'realm hero':'სამყაროს გმირი'}${u?'':' 🔒'}</span>`}</div>`}).join('')}
function renderPets(){
 $('pets').innerHTML=PETS.map(p=>{const u=S.pets.includes(p.id),hu=S.unlocked.includes(p.hero),a=u&&hu,L=u?(S.petLv[p.id]||1):petStart(),H=HEROES[p.hero];
 return `<div class="card flex items-center justify-between ${a?'!border-purple-500':''}"><div class="flex items-center gap-3"><div class="w-12 h-12 bg-slate-950 rounded-xl flex items-center justify-center text-2xl ${isEvo(p.id)?'ring-2 ring-amber-400 shadow-[0_0_12px_#f59e0b]':''}">${petSprKey(p)?spi(petSprKey(p),40):p.icon}</div>
 <div><h3 class="font-bold text-xs">${p.name} ${u?`<span class="text-purple-400 font-mono">Lv.${L}</span>`:''}</h3><p class="text-[9px] text-amber-300">👤 გმირი: ${H.avatar} ${H.name}</p><p class="text-[9px] text-purple-300 font-mono">+${fmt(Math.round(petPct(p,L,'atk')))}% ATK / +${fmt(Math.round(petPct(p,L,'def')))}% DEF · +${Math.round(p.gr*100)}%/დონე · მაქს. Lv.${petMax(p)}</p>${isEvo(p.id)?'<p class="text-[9px] text-amber-300 font-bold">✨ ევოლუცია: ბონუსი ×2</p>':''}</div></div>
 ${u?`<div class="flex flex-col gap-1"><span class="text-[10px] font-bold text-center ${hu?'text-emerald-400':'text-slate-500'}">${hu?'⚔️ იბრძვის':'⏸ გმირი არ არის'}</span>${L>=petMax(p)?(isEvo(p.id)?'<span class="text-[10px] text-emerald-400 font-bold text-center">MAX</span>':`<button onclick="evolvePet('${p.id}')" class="btn ${S.crystals>=petEvoCost(p)?'':'off'}" style="background:linear-gradient(90deg,#f59e0b,#a855f7)">✨ ევოლუცია<br>${fmt(petEvoCost(p))}💎</button>`):planBtn(petPlan(p.id),`levelPet('${p.id}')`)}</div>`
 :hu?`<button onclick="unlockPet('${p.id}')" class="btn">🔓 ${fmt(p.gold)}💰 ${p.cry}💎</button>`:`<span class="text-[9px] text-slate-500 text-center max-w-[90px]">🔒 ჯერ გახსენით ${H.avatar} ${H.name}</span>`}</div>`}).join('')}
function renderShop(){
 const key=HEROES[S.hero].key;
 $('shop').innerHTML='<div class="card !p-2">'+mulBar()+'</div>'+SLOTS.map(sl=>`<div class="text-[10px] font-bold text-slate-400 pt-1">${sl[1]} ${sl[2]}</div>`+ITEMS.filter(i=>i.slot===sl[0]).map(it=>{const L=S.inv[it.id]||0,ok=it.cls==='all'||it.cls===key;
 return `<div class="card flex items-center justify-between ${ok?'!border-amber-500/40':''}"><div class="flex items-center gap-3"><div class="w-12 h-12 bg-slate-950 rounded-xl flex items-center justify-center">${itemIco(it,38)}</div>
 <div><h4 class="font-bold text-xs ${RAR[rarIdx(it)][1]}">${it.name}${starStr(it.id)}</h4><div class="text-[8px] ${RAR[rarIdx(it)][1]}">${RAR[rarIdx(it)][0]} · ${CLS[it.cls]}${ok&&it.cls!=='all'?' · ✨+25%':''}</div><div class="text-[9px] text-slate-300 font-mono">${L>=it.max?`Lv.${L}: ${istat(it,L,true)}`:`${L?`Lv.${L+1}: `:''}${istat(it,L+1,true)}`}</div><div class="text-[8px] text-slate-500">📈 +${Math.round(it.gr*100)}%/დონე · დონის ლიმიტი არ აქვს · ⭐ ${starOf(it.id)>=STAR_MAX?"MAX":`Lv.${starReq(it.id)}-ზე`}</div></div></div>
 ${buyBtn(it)}</div>`}).join('')).join('');
 const keys=Object.keys(S.inv);$('inv-count').textContent=keys.length;
 const st=heroStats(S.hero);$('inv-stats').textContent=`${HEROES[S.hero].avatar} ⚔️ ${fmt(st.atk)}  🛡️ ${fmt(st.def)}  ❤️ ${fmt(st.maxHp)}  🔷 ${fmt(st.maxMp)}`;
 $('gear-heroes').innerHTML=team().map(i=>`<button onclick="selectHero(${i})" class="flex-1 rounded-xl px-1.5 py-1 text-[10px] font-bold border ${S.hero===i?'bg-amber-500 text-slate-950 border-amber-400':'bg-slate-950 border-slate-700 text-slate-300'}">${HEROES[i].avatar} ${HEROES[i].name.split(' ').pop()}</button>`).join('');
 $('doll').innerHTML=SLOTS.map(sl=>{const e=gear()[sl[0]],it=e&&ITEMS.find(i=>i.id===e.id);
 return `<button onclick="openSlot('${sl[0]}')" class="card !p-1.5 flex flex-col items-center active:scale-95 ${it?'!border-emerald-500':'opacity-60'}"><span class="h-8 flex items-center">${it?itemIco(it,30):`<span class="text-2xl">${sl[1]}</span>`}</span><span class="text-[8px] text-slate-400 text-center leading-tight">${sl[2]}</span><span class="text-[8px] font-mono text-amber-400">${it?'Lv.'+(S.inv[it.id]||e.level):'ცარიელი'}</span></button>`}).join('');
 $('filters').innerHTML=[['all','ყველა'],...SLOTS.map(s=>[s[0],s[1]])].map(f=>`<button onclick="invFilter='${f[0]}';renderShop()" class="px-2 py-0.5 rounded ${invFilter===f[0]?'bg-amber-500 text-slate-950':'bg-slate-800'}">${f[1]}</button>`).join('');
 const list=keys.map(id=>ITEMS.find(i=>i.id===id)).filter(it=>it&&(invFilter==='all'||it.slot===invFilter));
 $('inv').innerHTML=list.length?list.map(it=>{const w=wearer(it.id),e=w===S.hero;
 return `<div class="card flex items-center justify-between !p-2.5 ${e?'!border-emerald-500':''}"><div class="flex items-center gap-2.5"><div>${itemIco(it,30)}</div><div><h5 class="font-bold text-xs ${RAR[rarIdx(it)][1]}">${it.name} Lv.${S.inv[it.id]}${starStr(it.id)}</h5><span class="text-[8px] text-slate-400">${istat(it,S.inv[it.id])} · ${e?'✅ ჩაცმულია':w>=0?'👤 ატარებს: '+HEROES[w].name:'🎒'}${!it.soul&&(it.cls==='all'||it.cls===HEROES[S.hero].key)?' · ×1.25 კლასის ბონუსი':''}</span></div></div>
 <div class="flex flex-col gap-1"><button onclick="${e?`unequip('${it.slot}')`:`equip('${it.id}')`}" class="btn btn2">${e?'გახდა':'ჩაცმა'}</button>${buyBtn(it)}</div></div>`}).join(''):'<div class="text-center py-6 text-slate-500 text-xs">ცარიელია.</div>'}
// FIX: მაქსიმალურ დონეზე ღილაკი მაინც აჩვენებდა ფასს და „Lv.31“-ს
function buyStar(id){const it=ITEMS.find(i=>i.id===id);if(!it||(S.inv[id]||0)<starReq(id)||starOf(id)>=STAR_MAX)return;const c=starCost(id);if(S.crystals<c)return toast('არ გაქვთ საკმარისი კრისტალები!');grow(()=>{S.crystals-=c;S.stars[id]=starOf(id)+1});snd('level');toast(`⭐ ${it.name}: ${starOf(id)}/${STAR_MAX} (+${starOf(id)*STAR_PCT}%)`);save();ui()}
function starBtn(it){const L=S.inv[it.id]||0;if(!L||starOf(it.id)>=STAR_MAX||L<starReq(it.id))return '';return `<button onclick="buyStar('${it.id}')" class="btn ${S.crystals>=starCost(it.id)?'':'off'} leading-tight !px-2" style="background:linear-gradient(90deg,#f59e0b,#a855f7)">⭐ +${STAR_PCT}%<br><span class="font-normal text-[9px]">${fmt(starCost(it.id))}💎</span></button>`}
function buyBtn(it,eqNow){const L=S.inv[it.id]||0;
 return `<span class="flex gap-1 items-center">${starBtn(it)}${planBtn(itemPlan(it),`buy('${it.id}'${eqNow?',1':''})`,L?'⬆️':'🛒')}</span>`}
/* NEW: სლოტის ფანჯარა — ამ სლოტის ყველა ნივთი, შედარება ჩაცმულთან, ყიდვა/გაძლიერება/ჩაცმა ერთ ადგილას */
let slotOpen=null;
function openSlot(sl){slotOpen=sl;renderSlot();$('slot-modal').classList.remove('hidden')}
function closeSlot(){slotOpen=null;$('slot-modal').classList.add('hidden')}
function previewDelta(it){ // რა შეიცვლება, თუ ამ ნივთს ჩავიცვამთ (არშეძენილი — Lv.1-ით)
 const base=stats(),snap=JSON.stringify(S.equip),had=S.inv[it.id];
 try{if(!had)S.inv[it.id]=1;moveItem(it.id,S.hero);const s=stats();
  return {atk:s.atk-base.atk,def:s.def-base.def,hp:s.maxHp-base.maxHp,mp:s.maxMp-base.maxMp}}
 finally{S.equip=JSON.parse(snap);if(!had)delete S.inv[it.id]}}
function deltaStr(d){const p=[['atk','⚔️'],['def','🛡️'],['hp','❤️'],['mp','🔷']].filter(([k])=>d[k]).map(([k,ic])=>`<span class="${d[k]>0?'text-emerald-400':'text-rose-400'}">${ic}${d[k]>0?'+':'−'}${fmt(Math.abs(d[k]))}</span>`);return p.length?p.join(' '):'<span class="text-slate-500">ცვლილება არ არის</span>'}
function renderSlot(){
 if(!slotOpen)return;const sl=SLOTS.find(s=>s[0]===slotOpen),key=HEROES[S.hero].key,e=gear()[slotOpen],cur=e&&ITEMS.find(i=>i.id===e.id);
 const fit=i=>i.cls==='all'||i.cls===key;
 $('slot-title').textContent=`${sl[1]} ${sl[2]} · ყველა ვარიანტი`;$('slot-hero').textContent=`${HEROES[S.hero].avatar} ${HEROES[S.hero].name}`;
 $('slot-cur').innerHTML=cur?`<div class="flex items-center justify-between gap-2 bg-slate-950 rounded-xl p-2 border border-emerald-500/50"><span>ჩაცმულია: <b class="${RAR[rarIdx(cur)][1]}">${cur.icon} ${cur.name} Lv.${S.inv[cur.id]}</b></span><button onclick="unequip('${slotOpen}')" class="btn btn2 shrink-0">გახდა</button></div>`:'<div class="text-slate-500 bg-slate-950 rounded-xl p-2">სლოტი ცარიელია: აირჩიეთ ნივთი ქვემოთ.</div>';
 $('slot-mul').innerHTML=mulBar();
 const list=ITEMS.filter(i=>i.slot===slotOpen).sort((a,b)=>(fit(a)?0:1)-(fit(b)?0:1)||a.gold-b.gold);
 $('slot-list').innerHTML=list.map(it=>{const L=S.inv[it.id]||0,own=L>0,eq=!!(e&&e.id===it.id),ok=fit(it),r=RAR[rarIdx(it)];
  return `<div class="card !p-2.5 ${eq?'!border-emerald-500':ok?'!border-amber-500/40':'opacity-80'}">
  <div class="flex items-center gap-2.5"><div class="w-11 h-11 bg-slate-950 rounded-xl flex items-center justify-center shrink-0">${itemIco(it,34)}</div>
  <div class="flex-1 min-w-0"><div class="flex justify-between gap-2"><h4 class="font-bold text-xs truncate ${r[1]}">${it.name}${starStr(it.id)}</h4><span class="text-[9px] font-mono shrink-0 ${own?'text-amber-400':'text-slate-500'}">${own?`Lv.${L}`:'🔒 არ გაქვთ'}</span></div>
  <div class="text-[8px] ${r[1]}">${r[0]} · ${CLS[it.cls]}${it.soul?'':ok?' · ✨+25% კლასის ბონუსი':' · ⚠️ სხვა კლასის, ბონუსის გარეშე'}</div>
  <div class="text-[9px] text-slate-300 font-mono">${own?'':'Lv.1: '}${istat(it,Math.max(1,L))}</div>
  ${eq?'<div class="text-[9px] text-emerald-400 font-bold">✅ ჩაცმულია</div>':(own&&wearer(it.id)>=0?`<div class="text-[9px] text-sky-300">👤 ატარებს: ${HEROES[wearer(it.id)].name}</div>`:'')+`<div class="text-[9px] font-mono">${own?'ჩაცმისას':'ყიდვა+ჩაცმისას'}: ${it.soul?`<span class="text-emerald-400">🌌 +${it.soul} სული ყოველ ბოსზე</span>`:deltaStr(previewDelta(it))}</div>`}</div></div>
  <div class="flex gap-1.5 mt-2 justify-end items-center">${own&&!eq?`<button onclick="equip('${it.id}')" class="btn btn2">👕 ჩაცმა</button>`:''}${buyBtn(it,true)}</div></div>`}).join('')}
function renderProfile(){
 bestBoxUI();
 try{$('ad-privacy').classList.toggle('hidden',!(hasAds()&&AndroidAds.privacyRequired&&AndroidAds.privacyRequired()))}catch(e){}
 $('p-high').textContent=S.highestWave;$('p-kills').textContent=fmt(S.kills);$('p-av').innerHTML=avHtml(S.avatar,52);$('p-name').value=(S.username==='მებრძოლი'&&typeof LANG!=='undefined'&&LANG==='en')?'Warrior':S.username;
  $('avatars').innerHTML=[...AVATARS,...AV_EXTRA.map(x=>x[0])].map(a=>{const own=avOwned(a),ex=AV_EXTRA.find(x=>x[0]===a);return `<button onclick="${own?`setAvatar('${a}')`:`toast('🔒 ${ex?ex[1]:''}')`}" class="relative w-9 h-9 bg-slate-950 border ${S.avatar===a?'border-amber-500':ex&&own?'border-purple-500/60':'border-slate-800'} rounded-xl text-lg shrink-0 overflow-hidden flex items-center justify-center ${own?'':'opacity-40'}">${avHtml(a,34)}${own?'':'<span class="absolute -bottom-1 -right-1 text-[9px]">🔒</span>'}</button>`}).join('');
 const cl=S.achClaimed||[];
 $('achs').innerHTML=ACHS.map(a=>{const done=a[2](S),got=cl.includes(a[0]);
  return `<div class="flex items-center justify-between gap-2 py-0.5 ${done?'text-emerald-400':'text-slate-500'}"><span>${done?'✅':'🔒'} ${a[1]}</span>${got?'<span class="text-[9px] text-slate-500">✔ აღებულია</span>':done?`<button onclick="claimAch('${a[0]}')" class="btn !py-1 !px-2 !text-[10px]" style="background:linear-gradient(90deg,#06b6d4,#2563eb)">🎁 +${a[3]}💎</button>`:`<span class="text-[9px] font-mono">+${a[3]}💎</span>`}</div>`}).join('');
 $('daily-entry').innerHTML=dailyReady()?'<button onclick="openDaily()" class="btn w-full !py-2">🎁 ყოველდღიური ჯილდო მზადაა!</button>':`<button onclick="openDaily()" class="btn btn2 w-full">📅 ყოველდღიური ჯილდო · დღე ${(S.daily.n%7)+1}/7 ხვალ</button>`;
 renderBoard()}
function renderReb(){if(!$('reb-info'))return;$('reb-n').textContent=fmt(S.runSouls);const rl=rebLeft(),lock=S.wave<rebMin();$('reb-cd').textContent=lock?` · 🔒 ტალღა ${rebMin()}`:rl>0?(rebAdOk()?` · 📺 ${hms(rl)}`:` · ⏳ ${hms(rl)}`):'';{const rb=$('reb-btn');if(rb){rb.disabled=lock;rb.classList.toggle('opacity-50',lock)}}$('reb-min').textContent='ტალღა '+rebMin()+'+';
 $('reb-info').innerHTML=`<div>🌌 აღორძინებისას მიიღებთ: <b class="text-emerald-400">+${fmt(S.runSouls)}</b></div><div class="text-slate-400">⚔️ ძალა ახლა: +${fmt(Math.round((soulPow(S.souls)-1)*100))}% · აღორძინების შემდეგ: <b class="text-purple-300">+${fmt(Math.round((soulPow(S.souls+S.runSouls)-1)*100))}%</b></div><div class="text-slate-500">👑 ყოველი ახალი ბოსი: +${bossSouls()} 🌌 · 🏰 კოშკიც იძლევა სულებს</div><div class="text-amber-300">${S.souls>=rebLimit()?(rebLeft()>0?(rebAdOk()?`⏳ შემდეგი აღორძინება: ${hms(rebLeft())} · 📺 ან ახლავე, რეკლამით`:`⏳ შემდეგი აღორძინება: ${hms(rebLeft())}`):"✅ აღორძინება ხელმისაწვდომია"):`ℹ️ ${fmt(rebLimit())} სულის შემდეგ: 24 საათში ერთხელ (+${rebAdMax()} 📺)`}</div>`}
function setAvatar(a){if(!avOwned(a))return;S.avatar=a;save();ui()}
function setName(v){if(v.trim()){S.username=v.trim().slice(0,14);save();ui()}else $('p-name').value=S.username}
const GPACKS=[['gp1','💰','ოქროს ტომარა',1000,5000],['gp2','🏦','ოქროს საგანძური',10000,60000]];
const packGold=k=>Math.max(100,Math.round(bounty(Math.max(1,S.wave))*goldMult(false)*k));
function buyGold(id){const p=GPACKS.find(x=>x[0]===id);if(!p)return;
 if(S.crystals<p[3])return toast('არ გაქვთ საკმარისი კრისტალები!');
 const g=packGold(p[4]);S.crystals-=p[3];S.gold+=g;snd('coin');toast(`${p[1]} +${fmt(g)} 💰`);save();ui()}
function buySoulRing(){if(S.soulRing)return;if(S.crystals<SOUL_RING)return toast('არ გაქვთ საკმარისი კრისტალები!');S.crystals-=SOUL_RING;S.soulRing=true;snd('level');toast('🌀 სულების ბეჭედი: +1 🌌 ყოველ ბოსზე');save();ui()}
function buySoulTrap(){if(S.soulTrap)return;if(S.crystals<SOUL_TRAP)return toast('არ გაქვთ საკმარისი კრისტალები!');S.crystals-=SOUL_TRAP;S.soulTrap=true;snd('level');toast('🏺 სულების დამჭერი გააქტიურდა: ×2 🌌');save();ui()}
function buyVault(id){const it=VAULT.find(x=>x[0]===id);if(!it||S.vault.includes(id))return;
 if(S.crystals<it[4])return toast('არ გაქვთ საკმარისი კრისტალები!');
 S.crystals-=it[4];S.vault.push(id);hp=Math.min(hp,stats().maxHp);snd('level');save();ui()}
function renderVault(){
 const own=id=>S.vault.includes(id),grad='background:linear-gradient(90deg,#06b6d4,#2563eb)';
 $('vault').innerHTML=`<div class="card !p-3 flex items-center justify-between" style="background:linear-gradient(135deg,#083344,#1e1b4b)"><div><div class="text-[10px] text-cyan-200">თქვენი კრისტალები</div><div class="text-2xl font-black text-cyan-300 font-mono">💎 ${fmt(S.crystals)}</div></div><div class="text-[9px] text-slate-300 text-right max-w-[150px]">კრისტალებს იძლევა 👑 ბოსი (ყოველი მე-5 ტალღა) და 🎡 ბორბალი</div></div>
 <h3 class="font-black text-xs text-purple-300 px-1 pt-1">🌌 სულების ნივთები <span class="text-[9px] text-emerald-400 font-normal">(სამუდამო)</span></h3>
 ${[['🌀','სულების ბეჭედი','+1 🌌 სული ყოველ ბოსზე',S.soulRing,SOUL_RING,'buySoulRing()'],['🏺','სულების დამჭერი','+100% 🌌 სულები: ბოსი ორმაგ სულს იძლევა',S.soulTrap,SOUL_TRAP,'buySoulTrap()']].map(([ic,nm,ds,has,pr,fn])=>`<div class="card !p-2.5 flex items-center gap-2 ${has?'!border-emerald-500':'!border-purple-500/50'}" style="background:linear-gradient(135deg,#2e1065,#0f172a)"><div class="w-11 h-11 shrink-0 rounded-xl flex items-center justify-center text-2xl" style="background:radial-gradient(circle,#7c3aed55,#020617);box-shadow:0 0 12px #a855f766">${ic==='🏺'?ico2('v_soultrap',44):ic==='🌀'||ic==='💍'?ico2('v_soulring',44):ic}</div><div class="flex-1 min-w-0"><h4 class="font-bold text-[11px] text-purple-200">${nm}</h4><p class="text-[9px] text-slate-400 leading-snug">${ds}</p></div>${has?'<div class="text-[10px] text-emerald-400 font-bold">✅ გაქვთ</div>':`<button onclick="${fn}" class="btn !px-3 ${S.crystals>=pr?'':'off'}" style="${grad}">${fmt(pr)}💎</button>`}</div>`).join('')}
 <div class="text-[10px] font-bold text-center text-purple-300">👑 ახლა ერთი ბოსი იძლევა: +${bossSouls()} 🌌 (მაქს. 4)</div>
 <h3 class="font-black text-xs text-amber-400 px-1 pt-1">💰 ოქროს პაკეტები <span class="text-[9px] text-slate-500 font-normal">(რაოდენობა იზრდება ტალღასთან ერთად)</span></h3>
 <div class="grid grid-cols-2 gap-2">${GPACKS.map(p=>{const ok=S.crystals>=p[3];return `<div class="card !p-2.5 flex flex-col gap-1.5 !border-amber-500/30"><div class="flex items-center gap-2"><div class="w-10 h-10 shrink-0 bg-slate-950 rounded-xl flex items-center justify-center text-2xl">${p[1]}</div><div><h4 class="font-bold text-[11px] leading-tight">${p[2]}</h4><div class="text-[11px] font-black text-amber-300 font-mono">+${fmt(packGold(p[4]))} 💰</div></div></div><button onclick="buyGold('${p[0]}')" class="btn w-full ${ok?'':'off'}" style="${grad}">${p[3]}💎</button></div>`}).join('')}</div>
 <h3 class="font-black text-xs text-amber-400 px-1 pt-1">💎 უნიკალური ნივთები <span class="text-[9px] text-slate-500 font-normal">(მოქმედებს აღორძინებამდე)</span></h3>
 <div class="grid grid-cols-2 gap-2">${VAULT.map(it=>{const o=own(it[0]),ok=S.crystals>=it[4];
  return `<div class="card !p-2.5 flex flex-col gap-1.5 ${o?'!border-emerald-500':'!border-cyan-500/30'}"><div class="flex items-center gap-2"><div class="w-10 h-10 shrink-0 bg-slate-950 rounded-xl flex items-center justify-center text-2xl">${VAULT_ICO[it[0]]?ico2(VAULT_ICO[it[0]],40):it[1]}</div><h4 class="font-bold text-[11px] leading-tight">${it[2]}</h4></div><p class="text-[9px] text-slate-400 leading-snug flex-1">${it[3]}</p>${o?'<div class="text-[10px] text-emerald-400 font-bold text-center py-1">✅ გაქვთ</div>':`<button onclick="buyVault('${it[0]}')" class="btn w-full ${ok?'':'off'}" style="${grad}">${it[4]}💎</button>`}</div>`}).join('')}</div>`}
function setMult(h=S.hero){const m={atk:1,def:1,hp:1,mp:1},g=Object.values(gear(h));
 SETS.forEach(s=>{const c=s.p.filter(id=>g.some(e=>e&&e.id===id)).length;
  s.t.forEach(([n,b])=>{if(c>=n)for(const k in b)m[k]+=b[k]/100})});

 return m}
function renderSets(){const g=Object.values(gear());$('sets').innerHTML=SETS.map(s=>{const c=s.p.filter(id=>g.some(e=>e&&e.id===id)).length;
 return `<div class="card !p-2.5"><div class="flex justify-between text-xs font-bold"><span>${s.i} ${s.n}</span><span class="font-mono text-amber-400">${c}/${s.p.length}</span></div>`+s.t.map(([n,b])=>`<div class="text-[9px] ${c>=n?'text-emerald-400':'text-slate-500'}">${c>=n?'✅':'🔒'} ${n} ცალი: ${Object.entries(b).map(([k,v])=>`+${v}% ${k.toUpperCase()}`).join(' ')}</div>`).join('')+'</div>'}).join('')}
function buyPremium(id){if(S.premium.includes(id))return;
 ask('⚠️ დემო რეჟიმი: რეალური გადახდა არ ხდება. გავააქტიუროთ სატესტოდ?',()=>{S.premium.push(id);snd('level');save();ui()})}
function renderPremium(){const own=S.premium.includes('dragon');
 $('premium').innerHTML=`<div class="card text-[10px] text-amber-300 !border-amber-500/40">⭐ პრემიუმ კომპლექტები რეალური თანხით იყიდება. ახლა ეს მხოლოდ დემოა: გადახდის სისტემა დაკავშირებული არ არის.</div>
 <div class="card !border-amber-500 space-y-2" style="background:linear-gradient(135deg,#1e1b4b,#451a03)"><div class="flex items-center gap-3"><div class="text-4xl">🐲</div><div><h3 class="font-black text-sm text-amber-300">დრაკონის ლორდის კომპლექტი</h3><div class="text-[9px] text-amber-200">უნიკალური · ლეგენდარული</div></div></div>
 <ul class="text-[10px] text-slate-200 space-y-0.5"><li>⚔️🛡️❤️🔷 +100% ყველა სტატი (ATK, DEF, HP, MP)</li><li>💚🔹 +100% სიცოცხლისა და მანის აღდგენა</li><li>💰 +100% ოქრო ყველა მონსტრზე და ოფლაინ</li><li>✨ ოქროს ბზინვა გმირზე</li></ul>
 ${own?'<div class="text-center text-emerald-400 text-xs font-bold">✅ აქტიურია</div>':`<button onclick="buyPremium('dragon')" class="btn w-full !py-2 !text-xs">შეძენა · $4.99</button>`}</div>`}
function ui(){sceneTeam();try{chapterTint()}catch(e){}renderSkills();setTimeout(markBest,0);if(scPendLvl.length&&scVis()){const q=scPendLvl;scPendLvl=[];q.forEach((h,i)=>setTimeout(()=>sceneLevel(h),300+i*250))}renderReb();renderAscend();renderEvent();renderExtras();if(!$('quest-modal').classList.contains('hidden'))renderQuests();if(!$('tower-modal').classList.contains('hidden')&&!towerBusy&&!document.querySelector('.tw-banner'))renderTower();head();heroUI();renderHeroes();renderRegen();renderPets();renderShop();renderVault();renderSets();renderPremium();holdUI();renderProfile();navDots();if(mon&&$('mon-bounty'))drawMon();document.querySelectorAll('.mulbar').forEach(e=>e.innerHTML=mulBar());renderSlot()}

function tab(id){
 document.querySelectorAll('.tv').forEach(e=>e.classList.add('hidden'));$('tab-'+id).classList.remove('hidden');
 document.querySelectorAll('.nb').forEach(b=>{b.classList.toggle('text-amber-400',b.dataset.t===id);b.classList.toggle('text-slate-400',b.dataset.t!==id)});
 if(id==='profile')renderProfile()}
function subTab(v){
 [['shop','shop'],['vault','vault'],['premium','premium']].forEach(([e,k])=>$(e).classList.toggle('hidden',v!==k));
 [['st-shop','shop'],['st-vault','vault']].forEach(([e,k])=>$(e).className='py-2 rounded-xl '+(v===k?'bg-amber-500 text-slate-950':'text-slate-400'))}
function togglePause(){paused=!paused;pauseUI()}
// NEW: „ადგილზე“ რეჟიმი: მოკლული მონსტრის შემდეგ ტალღა არ იზრდება, ოქრო უსაფრთხოდ გროვდება
function toggleHold(){S.hold=!S.hold;holdUI();save();toast(S.hold?`🔒 ტალღა ${S.wave}-ზე რჩებით და ოქროს აგროვებთ`:'⏩ ისევ წინ მიიწევთ')}
function holdUI(){const b=$('hold-btn');if(!b)return;b.textContent=S.hold?'🔒 ადგილზე':'⏩ წინ';b.classList.toggle('!text-amber-300',!!S.hold);b.classList.toggle('!border-amber-500',!!S.hold)}
let lastDeathWave=0,deathCount=0;const RETRY_MAX=3;
const STALL_T=45;
function stallRetreat(){const w=S.wave,farmedOut=S.hold&&S.highestWave>=rebMin();S.wave=Math.max(1,S.wave-1);S.hold=true;if(farmedOut)setTimeout(()=>toast('⟳ მონსტრები ძალიან გაძლიერდნენ: დროა აღორძინების 🔮 (პროფილი)'),1200); /* v119 */holdUI();mon=null;log(`⏳ ${w} ტალღის მონსტრი 45 წამში ვერ დამარცხდა: უკან დავიხიეთ და ოქროს ვაგროვებთ. გააძლიერეთ გუნდი და დააჭირეთ „⏩ წინ“`);toast('⏳ მონსტრი ძალიან ძლიერია: 🔒 ადგილზე ვრჩებით და ოქროს ვაგროვებთ');lastDefeat=0;try{defeatTip()}catch(e){}save();ui()}
/* NEW: ყოველდღიური ჯილდო, 7-დღიანი ციკლი. გამოტოვებული დღე ციკლს არ აბრუნებს */
// v16: 28-დღიანი კალენდარი. მე-7/21/28 დღე: ექსკლუზიური ავატარი, მე-14: 💍 რელიქვია
const DAILY=[['💰',20],['💎',5],['💰',30],['💎',5],['⚡',60],['💰',40],['🖼️','🦄'],
 ['💰',50],['💎',10],['💰',60],['💎',10],['⚡',90],['💰',80],['💍',1],
 ['💰',90],['💎',15],['💰',100],['💎',15],['⚡',120],['💰',120],['🖼️','🧞‍♂️'],
 ['💰',140],['💎',20],['💰',160],['💎',20],['⚡',180],['💰',200],['👑','🐲']];
const DN=DAILY.length;
// ექსკლუზიური ავატარები და მათი წყარო
const AV_EXTRA=[['🦄','📅 კალენდარი: დღე 7',()=>S.cosm.includes('🦄')],['🧞‍♂️','📅 კალენდარი: დღე 21',()=>S.cosm.includes('🧞‍♂️')],['🐲','📅 კალენდარი: დღე 28',()=>S.cosm.includes('🐲')],
 ['🧚','🌟 დიდი აღორძინება: დონე 1',()=>S.ascends>=1],['😈','🌟 დიდი აღორძინება: დონე 5',()=>S.ascends>=5],['🏯','🏰 კოშკის 25-ე სართული',()=>S.tower.floor>25],['🦹','🏅 ყველა მიღწევა',()=>ACHS.every(a=>S.achClaimed.includes(a[0]))]];
const avOwned=a=>AVATARS.includes(a)||(AV_EXTRA.find(x=>x[0]===a)||[0,0,()=>false])[2]();
const dailyReady=()=>S.daily.last!==todayKey();
const dailyGold=k=>Math.round(bounty(S.wave)*k*goldMult(false));
const dailyLabel=([t,v])=>t==='💰'?'💰 '+fmt(dailyGold(v)):t==='💎'?'💎 '+v:t==='⚡'?'⚡ 2X ოქრო '+v+' წთ':t==='💍'?'💍 რელიქვია':t==='🖼️'?'🖼️ ავატარი '+v:'👑 ავატარი '+v+' +100💎';
const DICO={'💰':'cur_gold','💎':'cur_cry','⚡':'b_gold2','💍':'r_star'};
function openDaily(){const i=S.daily.n%DN,ready=dailyReady();
 $('daily-grid').innerHTML=DAILY.map((d,k)=>{const past=k<i,cur=k===i;
  return `<div class="rounded-lg py-1 text-center border ${cur&&ready?'border-amber-400 bg-amber-500/15 animate-pulse':past?'border-emerald-600/50 bg-emerald-900/20':(k%7==6?'border-purple-500/60 bg-purple-900/20':'border-slate-700 bg-slate-950')}"><div class="text-[7px] text-slate-400">${k+1}</div><div class="text-base leading-tight flex justify-center items-center h-6">${past?'✅':['🖼️','👑'].includes(d[0])?avHtml(d[1],22):DICO[d[0]]?ico2(DICO[d[0]],22):d[0]}</div></div>`}).join('');
 $('daily-btn').textContent=ready?`🎁 დღე ${i+1}: ${dailyLabel(DAILY[i])}`:'✅ დღევანდელი აღებულია. შემდეგი ხვალ';
 $('daily-btn').classList.toggle('off',!ready);$('daily-modal').classList.remove('hidden')}
function claimDaily(){if(!dailyReady())return;const d=DAILY[S.daily.n%DN],now=Date.now();
 if(d[0]==='💰')S.gold+=dailyGold(d[1]);else if(d[0]==='💎')S.crystals+=d[1];else if(d[0]==='⚡')S.boostUntil=Math.max(now,S.boostUntil||0)+d[1]*60000;
 else if(d[0]==='💍')dropRelic(1);else{if(S.cosm.includes(d[1]))S.crystals+=50;else S.cosm.push(d[1]);if(d[0]==='👑')S.crystals+=100}
 toast('🎁 '+dailyLabel(d));S.daily.n++;S.daily.last=todayKey();snd('level');save();ui();openDaily()}
/* v117: one window at a time. Any popup that is not asked for by the player waits until nothing else is open. */
const POPUP_IDS=['tut','info','ask','daily-modal','wheel-modal','slot-modal','quest-modal','map-modal','raid-modal','art-modal','tower-modal'];
function uiBusy(){if(document.getElementById('pro'))return true;for(const id of POPUP_IDS){const e=$(id);if(e&&!e.classList.contains('hidden'))return true}return false}
function maybeDaily(){clearTimeout(maybeDaily.t);if(S.coach>=0||!dailyReady())return;if(uiBusy()){maybeDaily.t=setTimeout(maybeDaily,1500);return}openDaily()}
function pauseUI(){
 $('pause-badge').classList.toggle('hidden',!paused);
 $('pause-btn').innerHTML=paused?'<span>▶️</span> <span>გაგრძელება</span>':'<span>⏸️</span> <span>პაუზა</span>'}
/* რეკლამით ბუსტები: 1 რეკლამა = 3 საათი. სანამ დრო არ ამოიწურება, იმავე ბუსტზე ახალ რეკლამას ვერ ნახავს */
const AD_BOOST_MS=3*60*60*1000;
const BOOSTS={gold:{key:'boostUntil',icon:'💰',name:'2X ოქრო',desc:'ორმაგი ოქრო მონსტრებისგან'},atk:{key:'atkBoostUntil',icon:'⚔️',name:'2X დარტყმა',desc:'ორმაგი შეტევა (ავტო, ხელით და 🔥)'}};
let adBusy=null;
const boostLeft=t=>Math.max(0,(S[BOOSTS[t].key]||0)-Date.now());
const hms=ms=>{const t=Math.ceil(ms/1000),h=Math.floor(t/3600),m=Math.floor(t%3600/60),x=t%60;return (h?h+':'+String(m).padStart(2,'0'):m)+':'+String(x).padStart(2,'0')};
const hasAds=()=>!!(window.AndroidAds&&AndroidAds.show);
const adReady=()=>!hasAds()||!AndroidAds.isReady||AndroidAds.isReady();
const todayKey=()=>new Date().toDateString();
// ერთი ფუნქცია ყველა რეკლამისთვის: t = 'gold' | 'atk' | 'spin' | 'reb'
const AD_DAY_CAP=20;const adCapLeft=()=>Math.max(0,AD_DAY_CAP-(S.adCnt&&S.adCnt.day===todayKey()?S.adCnt.n:0));
function showAd(t){
 if(adBusy)return;
 if(adCapLeft()<=0)return toast('📺 დღევანდელი რეკლამების ლიმიტი ამოიწურა — ხვალ განახლდება');
 if(hasAds()){
  if(!adReady()){toast('📺 რეკლამა იტვირთება, სცადეთ რამდენიმე წამში');return}
  adBusy=t;renderBoosts();renderWheelBtns();AndroidAds.show(t);return}
 ask('🧪 სატესტო ვერსია: ნამდვილი რეკლამა მხოლოდ Android აპში ჩანს. ჩავთვალოთ, რომ რეკლამა ნახეთ?',()=>grantAd(t))}
function watchAd(t){
 if(!BOOSTS[t])return;
 if(boostLeft(t)>0)return toast(`${BOOSTS[t].icon} ${BOOSTS[t].name} უკვე აქტიურია, დარჩა ${hms(boostLeft(t))}`);
 showAd(t)}
// Android-იდან: რეკლამა დაიხურა. earned=true მხოლოდ მაშინ, თუ ბოლომდე ნახა
window.onAdDone=function(t,earned,err){adBusy=null;if(earned)grantAd(t);else toast(err?'📺 რეკლამა ახლა მიუწვდომელია, სცადეთ მოგვიანებით':'რეკლამა ბოლომდე არ ნახეთ, ჯილდო არ დაემატა');renderBoosts();renderWheelBtns()};
window.onAdReady=function(){renderBoosts();renderWheelBtns()};
function grantAd(t){
 S.adsWatched=(S.adsWatched||0)+1;if(!S.adCnt||S.adCnt.day!==todayKey())S.adCnt={day:todayKey(),n:0};S.adCnt.n++;
 if(t==='reb'){if(!rebAdOk()||S.wave<rebMin())return;useRebAd();doRebirth();return}
 if(t==='spin'){if(S.adSpinDay===todayKey())return;S.adSpinDay=todayKey();save();spin(true);return}
 if(t==='off'){const g=S.offPend||0;S.offPend=0;if(g>0){S.gold=Math.min(1e300,S.gold+g);toast(`📺 ოფლაინ ოქრო გაორმაგდა: +${fmt(g)} 💰`);snd('coin');log(`📺 ×2 ოფლაინ: +${fmt(g)}💰`)}$('info').classList.add('hidden');save();ui();return}
 if(t==='raid'){raidDay();if((S.raid.ads||0)>=2)return;S.raid.ads=(S.raid.ads||0)+1;S.raid.tries=Math.max(0,S.raid.tries-1);save();toast('📺 რეიდის +1 ცდა!');renderRaid();renderExtras();return}
 const b=BOOSTS[t];if(!b)return;const now=Date.now();
 S[b.key]=Math.max(S[b.key]||0,now+AD_BOOST_MS);
 toast(`${b.icon} ${b.name} ჩაირთო 3 საათით!`);log(`📺 ${b.name}: 3 საათი`);snd('level');save();ui();renderBoosts()}
function renderBoosts(){
 const ready=adReady();
 $('boosts').innerHTML=`<div class="flex justify-between items-center"><span class="font-bold text-amber-400">📺 ბუსტები რეკლამით</span><span class="text-[9px] text-slate-500">1 რეკლამა = 3 საათი</span></div>`+
 Object.entries(BOOSTS).map(([t,b])=>{const on=boostLeft(t)>0,busy=adBusy===t;
 return `<div class="flex items-center justify-between gap-2 bg-slate-950/60 rounded-xl p-2 border ${on?'border-emerald-500/50':'border-slate-800'}"><div class="min-w-0"><div class="font-bold flex items-center gap-1.5">${ico2(t==='gold'?'b_gold2':'b_atk2',26)} ${b.name}</div><div class="text-[9px] text-slate-400">${b.desc}</div><div id="bt-${t}" class="text-[10px] font-mono ${on?'text-emerald-400':'text-slate-500'}">${on?'✅ აქტიურია: '+hms(boostLeft(t)):'არააქტიურია'}</div></div>
 <button onclick="watchAd('${t}')" class="btn shrink-0 ${on||busy||!ready?'off':''}">${busy?'⏳ ...':on?'✅ ჩართულია':ready?'📺 3 საათი':'⏳ იტვირთება'}</button></div>`}).join('')}
let boostShown='';
function refreshBoost(){
 // ყოველ წამში მხოლოდ ტაიმერები ახლდება; ღილაკები თავიდან მხოლოდ მდგომარეობის შეცვლისას იხატება
 const st=Object.keys(BOOSTS).map(t=>boostLeft(t)>0).join()+adBusy;
 if(st!==boostShown||!$('bt-gold')){boostShown=st;renderBoosts();if($('hero-box'))heroUI();if(mon)drawMon()}
 for(const t in BOOSTS){const e=$('bt-'+t);if(e&&boostLeft(t)>0)e.textContent='✅ აქტიურია: '+hms(boostLeft(t))}}
let toastT,wiping=false;
const wipeOk=()=>{const e=$('wipe-word');const v=e?e.value.trim().toLowerCase():'';return v==='წაშლა'||v==='delete'};
function wipeCheck(){const b=$('wipe-btn');if(!b)return;const ok=wipeOk();b.disabled=!ok;b.classList.toggle('opacity-40',!ok)}
function exportSave(){save();let code='';try{code=btoa(unescape(encodeURIComponent(JSON.stringify(S))))}catch(e){return toast('⚠️ კოდი ვერ შეიქმნა')}
 const t=$('save-code');t.value=code;t.select();let done=false;try{if(navigator.clipboard){navigator.clipboard.writeText(code).then(()=>toast('📋 შენახვის კოდი დაკოპირდა'),()=>toast('📋 კოდი ველშია: მონიშნეთ და დააკოპირეთ'));done=true}}catch(e){}
 if(!done){try{document.execCommand('copy');toast('📋 შენახვის კოდი დაკოპირდა')}catch(e){toast('📋 კოდი ველშია: მონიშნეთ და დააკოპირეთ')}}}
function importSave(){const raw=($('save-code').value||'').trim();if(!raw)return toast('📥 ჯერ ჩასვით შენახვის კოდი ველში');let o=null;
 try{o=JSON.parse(decodeURIComponent(escape(atob(raw.replace(/\s+/g,'')))))}catch(e){}
 if(!o||typeof o!=='object'||Array.isArray(o)||!(+o.wave>=1))return toast('⚠️ კოდი არასწორია');
 ask(`ჩაანაცვლოს მიმდინარე პროგრესი ამ კოდით? (ტალღა ${fmt(+o.highestWave||+o.wave)}) მიმდინარე პროგრესი სარეზერვოდ შეინახება.`,()=>{save();wiping=true;
  try{localStorage.setItem(SAVE_KEY+'_preimport',localStorage.getItem(SAVE_KEY)||'');localStorage.setItem(SAVE_KEY,JSON.stringify(sanitize(o)));localStorage.removeItem(SAVE_KEY+'_bak')}catch(e){wiping=false;return toast('⚠️ შენახვა ვერ მოხერხდა')}location.reload()})}
function resetAll(){if(!wipeOk())return toast('დასადასტურებლად ჩაწერეთ „წაშლა“');ask('ნამდვილად წაიშალოს მთელი პროგრესი? ეს ვერ გაუქმდება.',()=>{wiping=true;try{localStorage.removeItem(SAVE_KEY);localStorage.removeItem(SAVE_KEY+'_bak')}catch(e){}location.reload()})}
// NEW: ოფლაინ შემოსავალი ფანჯრით + გამოიცემა ჩანართის დაბრუნებისასაც (არა მხოლოდ გადატვირთვისას)
function offlineReward(sec){
 sec=Math.min(+sec||0,offCap());if(!(sec>60))return;/* v78: NaN guard */const quiet=sec<600;
 const g=Math.floor(sec/10*bounty(S.wave)*.5*goldMult(false)*vmul('glass'));if(g<=0)return;
 S.gold+=g;S.offPend=sec>=1800?g:0;log(`💤 არყოფნისას: +${fmt(g)}💰`);save();if(quiet){toast(`💤 +${fmt(g)}💰`);return}
 const h=Math.floor(sec/3600),m=Math.floor(sec%3600/60);
 $('info-title').textContent='💤 კეთილი დაბრუნება!';
 $('info-text').innerHTML=`<div class="text-slate-400">არ იყავით ${h?h+' სთ ':''}${m} წთ</div><div class="text-3xl font-black text-amber-300">+${fmt(g)} 💰</div>`+(sec>=offCap()?`<div class="text-[10px] text-slate-500">მაქსიმუმი ${Math.round(offCap()/3600)} საათია (💤 ტალანტი ზრდის)</div>`:'')+(S.offPend&&adCapLeft()>0?`<button onclick="event.stopPropagation();showAd('off')" class="btn w-full !py-2 mt-1" style="background:linear-gradient(90deg,#16a34a,#0d9488)">📺 გააორმაგე: +${fmt(g)} 💰</button>`:'');
 snd('coin');$('info').classList.remove('hidden')}
// NEW: მწვანე წერტილი ნავიგაციაში, როცა რამის აწევა შეგიძლიათ
function navDots(){
 const heroes=team().some(i=>S.gold>=heroCost(i));
 const pets=PETS.some(p=>S.unlocked.includes(p.hero)&&(S.pets.includes(p.id)?(S.petLv[p.id]||1)<petMax(p)&&S.gold>=petCost(p.id):S.gold>=p.gold&&S.crystals>=p.cry));
 const shop=ITEMS.some(it=>(S.inv[it.id]||0)<it.max&&S.gold>=itemCost(it)&&(S.inv[it.id]||S.crystals>=it.cry)&&(it.cls==='all'||team().some(i=>HEROES[i].key===it.cls)));
 const m={battle:questReady(),heroes,pets,shop,profile:achReady().length>0||dailyReady()};
 document.querySelectorAll('.nb').forEach(b=>{let d=b.querySelector('.ndot');const on=!!m[b.dataset.t];if(on&&!d){d=document.createElement('span');d.className='ndot';b.appendChild(d)}else if(!on&&d)d.remove()})}
function showSouls(){
 const n=S.souls;
 $('info-title').textContent='🌌 მითიური სულები';
 $('info-text').innerHTML=`<div class="grid grid-cols-2 gap-2"><div class="bg-slate-950 rounded-xl p-2"><div class="text-2xl font-black text-purple-300">+${fmt(Math.round((soulPow(n)-1)*100))}%</div><div class="text-[10px]">ATK · DEF · HP</div></div><div class="bg-slate-950 rounded-xl p-2"><div class="text-2xl font-black text-amber-300">+${fmt(n*SOUL_GOLD)}%</div><div class="text-[10px]">💰 ოქრო</div></div></div><div class="text-emerald-400 font-bold">⏳ აღორძინებისას დაგემატებათ: +${fmt(S.runSouls)} 🌌</div><div class="text-cyan-300">👑 ყოველი ახალი ბოსი: +${bossSouls()} 🌌${soulRing()?' · 🌀 ბეჭედი +1':''}${S.soulTrap?' · 🏺 ×2':''}</div><div class="text-slate-400">ყოველი სული: +${SOUL_PCT}% ATK/DEF/HP (და მთლიანი ძალა ×1.0${SOUL_EXP}) და +${SOUL_GOLD}% ოქრო · გაქვთ ${fmt(n)} 🌌</div>`+'<div class="text-slate-500 pt-1">👑 ბოსები სულებს აგროვებენ და ისინი აღორძინებისას დაგემატებათ. 💎 კრისტალების მაღაზიაში: 🌀 სულების ბეჭედი (+1) და 🏺 სულების დამჭერი (×2), სულ 4-მდე სული თითო ბოსზე. სულები აღორძინებისას არ ნულდება.</div>';
 $('info').classList.remove('hidden')}
function toast(m){const t=$('toast');t.textContent=m;t.classList.remove('hidden');clearTimeout(toastT);toastT=setTimeout(()=>t.classList.add('hidden'),2200)}
function ask(m,cb){$('ask-text').textContent=m;$('ask').classList.remove('hidden');$('ask-yes').onclick=()=>{$('ask').classList.add('hidden');cb()};$('ask-no').onclick=()=>$('ask').classList.add('hidden')}
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
function log(m){const d=document.createElement('div');d.textContent=m;const l=$('log');l.prepend(d);while(l.children.length>40)l.lastChild.remove()}
function anim(id,c){const e=$(id);e.classList.remove(c);void e.offsetWidth;e.classList.add(c);setTimeout(()=>e.classList.remove(c),260)}
