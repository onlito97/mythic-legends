/* Mythic Legends — save state, load/save, migrations, item stat helpers. Loaded in order by index.html; all files share one global scope. */
let S={wkq:{w:-1,prog:{},claimed:[],bonus:false},storySeen:[0],sagaSeen:[],raid:{w:-1,dmg:0,tries:0,day:'',got:[]},offPend:0,achSeen:[],heroMax:{},heroSkin:{},best:{},auto:false,autoOwned:false,rebAds:{day:'',n:0},coach:-1,cosm:[],lastAsc:0,realm:0,sparks:0,ascends:0,realmClear:false,talents:{},relics:{},petEvo:{},lastReb:0,rebAdDay:'',runSouls:0,stars:{},quest:{day:'',ids:[],prog:{},claimed:[],bonus:false},tower:{floor:1,day:'',tries:3},soulTrap:false,soulRing:false,soulWave:0,atkBoostUntil:0,adsWatched:0,adSpinDay:'',hold:false,achClaimed:[],daily:{n:0,last:''},username:'მებრძოლი',avatar:AVATARS[0],gold:150,crystals:10,souls:0,wave:1,highestWave:1,hero:0,levels:{0:1,1:1,2:1,3:1,4:1},unlocked:[0],pet:'pet_eagle',pets:['pet_eagle'],petLv:{pet_eagle:1},inv:{},equip:{},lastSpin:0,kills:0,boostUntil:0,lastSeen:0,vault:[],premium:[],up:{hp:0,mp:0},wk:{id:0,best:1,kills:0},paid:0,slots:{},adFreeUntil:0};
let spT=null,deathT=null,revived=false,mon=null,hp=100,mp=50,paused=false,dying=false,muted=false,vol=.7,bgmOn=false,ac=null,wheelRot=0,invFilter='all',bgmTimer=null,spinning=false,hiddenAt=0;
const DEF=JSON.parse(JSON.stringify(S));
const SAVE_KEY='mythic_idle_rpg_save',SET_KEY='mythic_idle_rpg_settings';
// FIX: ზედაპირული {...S,...save} შერწყმა ძველ შენახვებში აკარგავდა ჩადგმულ ველებს (up.mp, wk.kills...) და არ ამოწმებდა დაზიანებულ მონაცემებს
function sanitize(o){
 const n=(v,d)=>{v=Number(v);return isFinite(v)&&v>=0?v:d},obj=(v,d)=>v&&typeof v==='object'&&!Array.isArray(v)?{...d,...v}:{...d},arr=(v,d)=>Array.isArray(v)?v:d.slice();
 const s={...DEF,...o};
 for(const k of ['gold','crystals','souls','kills','lastSpin','boostUntil','atkBoostUntil','lastSeen','paid','adFreeUntil','adsWatched'])s[k]=n(s[k],DEF[k]);
 s.wave=Math.max(1,Math.floor(n(s.wave,1)));s.highestWave=Math.max(s.wave,Math.floor(n(s.highestWave,1)));
 s.levels=obj(s.levels,DEF.levels);s.petLv=obj(s.petLv,DEF.petLv);s.inv=obj(s.inv,{});for(const k in s.inv)if(!ITEMS.some(i=>i.id===k))delete s.inv[k];s.equip=obj(s.equip,{});s.up=obj(s.up,DEF.up);s.wk=obj(s.wk,DEF.wk);s.slots=obj(s.slots,{});
 s.unlocked=arr(s.unlocked,DEF.unlocked).filter(i=>HEROES[i]);if(!s.unlocked.includes(0))s.unlocked.unshift(0);
 s.pets=arr(s.pets,DEF.pets).filter(id=>PETS.some(p=>p.id===id));if(!s.pets.length)s.pets=['pet_eagle'];
 s.vault=arr(s.vault,[]);s.achClaimed=arr(s.achClaimed,[]);s.daily=obj(s.daily,{n:0,last:''});s.daily.n=Math.max(0,Math.floor(+s.daily.n||0));s.hold=!!s.hold;s.soulTrap=!!s.soulTrap;s.runSouls=Math.floor(n(s.runSouls,0));s.lastReb=Math.min(Date.now(),n(s.lastReb,0));s.rebAdDay=typeof s.rebAdDay==='string'?s.rebAdDay:'';s.stars=obj(s.stars,{});for(const k in s.stars){const v=Math.floor(+s.stars[k]||0);if(!ITEMS.some(i=>i.id===k)||v<=0)delete s.stars[k];else s.stars[k]=Math.min(STAR_MAX,v)}
 s.realm=Math.min(999,Math.floor(n(s.realm,0)));/* v137: caps so a damaged save can never freeze the game */s.auto=false;if(s.autoOwned&&!s.autoRefund){s.crystals=Math.min(1e300,(+s.crystals||0)+300);s.autoRefund=true}s.autoOwned=false;s.autoRefund=!!s.autoRefund;s.rebAds=obj(s.rebAds,{day:'',n:0});if(s.rebAdDay&&s.rebAdDay===todayKey()&&s.rebAds.day!==todayKey())s.rebAds={day:todayKey(),n:1};s.rebAds.n=Math.max(0,Math.floor(+s.rebAds.n||0));s.cosm=arr(s.cosm,[]).filter(a=>AV_EXTRA.some(x=>x[0]===a));s.coach=Number.isInteger(s.coach)?s.coach:-1;s.lastAsc=Math.min(Date.now(),n(s.lastAsc,0));s.sparks=Math.floor(n(s.sparks,0));s.ascends=Math.floor(n(s.ascends,0));s.realmClear=!!s.realmClear;
 s.talents=obj(s.talents,{});if(s.talents.t_cry){s.sparks+=[...Array(Math.min(20,+s.talents.t_cry|0)).keys()].reduce((a,l)=>a+2+Math.floor(l/4),0);delete s.talents.t_cry}for(const k in s.talents){const t=TALENTS.find(x=>x[0]===k),v=Math.floor(+s.talents[k]||0);if(!t||v<=0)delete s.talents[k];else s.talents[k]=Math.min(t[4],v)}
 s.relics=obj(s.relics,{});if(s.relics.r_cry){s.relics.r_boss=(s.relics.r_boss||0)+s.relics.r_cry;delete s.relics.r_cry}for(const k in s.relics){const v=Math.floor(+s.relics[k]||0);if(!RELICS.some(r=>r[0]===k)||v<=0)delete s.relics[k];else s.relics[k]=Math.min(RELIC_MAX,v)}
 s.petEvo=obj(s.petEvo,{});for(const k in s.petEvo)if(!PETS.some(p=>p.id===k)||!s.petEvo[k])delete s.petEvo[k];
 s.wave=Math.min(s.wave,realmCap(s.realm));s.highestWave=Math.min(s.highestWave,realmCap(s.realm));
 s.quest=obj(s.quest,DEF.quest);s.quest.ids=arr(s.quest.ids,[]).filter(id=>QPOOL.some(q=>q[0]===id));s.quest.prog=obj(s.quest.prog,{});s.quest.claimed=arr(s.quest.claimed,[]);s.quest.bonus=!!s.quest.bonus;
 s.tower=obj(s.tower,DEF.tower);s.tower.floor=Math.max(1,Math.floor(n(s.tower.floor,1)));s.tower.tries=Math.min(TOWER_TRIES+3,Math.floor(n(s.tower.tries,TOWER_TRIES)));delete s.tower.free;s.soulRing=!!s.soulRing||!!(o&&o.inv&&o.inv.soul_ring);s.soulWave=Math.floor(n(s.soulWave,0));s.premium=arr(s.premium,[]);
 if(!s.unlocked.includes(s.hero))s.hero=0;if(!s.pets.includes(s.pet))s.pet=s.pets[0];
 s.pets.forEach(id=>{if(!(s.petLv[id]>=1))s.petLv[id]=1;const P=PETS.find(x=>x.id===id);if(!P)return});
 if(s.equip.relic){if(!s.equip.helmet)s.equip.helmet=s.equip.relic;delete s.equip.relic}
 // MIGRATION: ძველ შენახვაში აღჭურვილობა ერთ გმირზე იყო ({slot:{id}}), ახლა თითო გმირზე ({hero:{slot:{id}}})
 if(Object.keys(s.equip).some(k=>isNaN(+k))){const old=s.equip;s.equip={};s.equip[s.hero]=old}
 const seen=new Set(),ne={};
 for(const h of HIDS){const g=obj(s.equip[h],{});ne[h]={};for(const k in g){const e=g[k],d=e&&ITEMS.find(i=>i.id===e.id);if(d&&d.slot===k&&s.inv[e.id]&&!seen.has(e.id)){seen.add(e.id);ne[h][k]={id:e.id,level:s.inv[e.id]}}}}
 s.equip=ne;
 if(typeof s.username!=='string'||!s.username.trim())s.username=DEF.username;s.username=s.username.slice(0,14);
 if(!AVATARS.includes(s.avatar))s.avatar=AVATARS[0];
 {const r=s.raid&&typeof s.raid==='object'?s.raid:{};s.raid={w:Number.isFinite(+r.w)?Math.floor(+r.w):-1,dmg:Math.max(0,Math.min(100,+r.dmg||0)),tries:Math.max(0,Math.min(9,Math.floor(+r.tries||0))),ads:Math.max(0,Math.min(9,Math.floor(+r.ads||0))),hp:Math.max(0,Math.min(1e300,+r.hp||0)),day:String(r.day||''),got:Array.isArray(r.got)?r.got.filter(x=>[25,50,75,100].includes(x)):[]}}
 {const q=s.wkq&&typeof s.wkq==='object'?s.wkq:{};const pr={};if(q.prog&&typeof q.prog==='object')for(const k in q.prog){const v=Math.floor(+q.prog[k]);if(v>0)pr[k]=Math.min(1e9,v)}s.wkq={w:Number.isFinite(+q.w)?Math.floor(+q.w):-1,prog:pr,claimed:Array.isArray(q.claimed)?q.claimed.filter(x=>typeof x==='string').slice(0,10):[],bonus:!!q.bonus}}
 s.storySeen=Array.isArray(s.storySeen)?s.storySeen.map(Number).filter(Number.isFinite).slice(0,500):[0];
 s.sagaSeen=Array.isArray(s.sagaSeen)?s.sagaSeen.map(Number).filter(Number.isFinite).slice(0,100):[];
 s.offPend=Math.max(0,Math.min(1e300,+s.offPend||0));{const I=(v,lo,hi,d)=>{v=Math.floor(+v);return Number.isFinite(v)?Math.max(lo,Math.min(hi,v)):d};
  for(const k in s.levels){if(!HEROES[k])delete s.levels[k];else s.levels[k]=I(s.levels[k],1,1e6,1)}for(const h of HIDS)if(!(s.levels[h]>=1))s.levels[h]=1;
  for(const k in s.petLv){if(!PETS.some(p=>p.id===k))delete s.petLv[k];else s.petLv[k]=I(s.petLv[k],1,1e6,1)}
  for(const k in s.inv){const it=ITEMS.find(i=>i.id===k);const v=I(s.inv[k],0,it&&it.max||1e6,0);if(v>0)s.inv[k]=v;else delete s.inv[k]}
  for(const k of ['hp','mp'])s.up[k]=I(s.up[k],0,1e6,0);
  s.tower.floor=I(s.tower.floor,1,1e6,1);s.ascends=I(s.ascends,0,999,0);s.soulWave=I(s.soulWave,0,1e6,0);s.sparks=Math.max(0,Math.min(1e300,+s.sparks||0));s.hero=I(s.hero,0,HIDS.length-1,0);
  for(const k of ['tut','lastAsc','lastReb'])if(typeof s[k]!=='number'||!(s[k]>=0))s[k]=k==='tut'?(s[k]?1:0):0;
  for(const k of ['adSpinDay'])if(typeof s[k]!=='string')s[k]='';if(typeof s.daily.last!=='string')s.daily.last='';if(typeof s.rebAds.day!=='string')s.rebAds.day='';s.rebAds.n=I(s.rebAds.n,0,99,0);
  for(const h in s.equip)for(const sl in s.equip[h]){const e=s.equip[h][sl];if(!e||!s.inv[e.id])delete s.equip[h][sl];else e.level=s.inv[e.id]}
  if(!s.unlocked.includes(s.hero))s.hero=0}
 s.starter=s.starter==null?null:Math.max(0,Math.min(99,Math.floor(+s.starter||0)));s.achSeen=Array.isArray(s.achSeen)?s.achSeen.filter(x=>typeof x==='string').slice(0,200):[];
 for(const k of ['heroMax','heroSkin']){const o=s[k]&&typeof s[k]==='object'&&!Array.isArray(s[k])?s[k]:{};s[k]={};for(const i in o){const v=Math.floor(+o[i]);if(v>=0&&v<1e15&&/^[0-9]$/.test(i))s[k][i]=v}}
 {const b=s.best&&typeof s.best==='object'&&!Array.isArray(s.best)?s.best:{};s.best={};const bv=(o&&+o.bestV)||0,mig=bv<2&&typeof BEST_MIG!=='undefined',mig3=bv<3;for(const k in b){const v=Math.floor(+b[k]);let nk=mig&&BEST_MIG[k]?BEST_MIG[k]:k;if(mig3&&BEST_MIG3[nk])nk=BEST_MIG3[nk];if(bv<4&&BEST_MIG4[nk])nk=BEST_MIG4[nk];if(v>0)s.best[nk]=Math.min(1e15,(s.best[nk]||0)+v)}s.bestV=4}
 {const r={};if(s.rev&&typeof s.rev==='object'&&!Array.isArray(s.rev))for(const k in s.rev){const v=Math.floor(+s.rev[k]);if(/^e?\d+$/.test(k)&&v>0)r[k]=Math.min(1e6,v)}s.rev=r} // v119: revive counters
 return s}
function load(){let r=null;try{r=localStorage.getItem(SAVE_KEY);if(r)S=sanitize(JSON.parse(r))}catch(e){
  try{if(r)localStorage.setItem(SAVE_KEY+'_corrupt',r)}catch(e2){}
  try{const b=localStorage.getItem(SAVE_KEY+'_bak');S=sanitize(b?JSON.parse(b):{});if(b)setTimeout(()=>toast('♻️ შენახვა აღდგა სარეზერვო ასლიდან'),1500)}catch(e3){S=sanitize({})}}
 bestStarsC=-1;
 try{const t=JSON.parse(localStorage.getItem(SET_KEY)||'{}');lowfx=!!t.lowfx;/* v135: first start on a weak phone (≤3 GB RAM or ≤4 cores) uses light graphics */if(t.lowfx==null)try{const dm=navigator.deviceMemory,hc=navigator.hardwareConcurrency;if((dm&&dm<=3)||(hc&&hc<=4))lowfx=true}catch(e){}saverOn=!!t.saver;setTimeout(fxUI,0);if(t.vol!=null)vol=Math.min(1,Math.max(0,+t.vol||0));muted=!!t.muted;if(t.bgm)bgmPending=true;if(t.mus!=null)musVol=Math.min(1,Math.max(0,+t.mus||0));if(t.sfx!=null)sfxVol=Math.min(1,Math.max(0,+t.sfx||0));vibOn=t.vib!==false;dmgOn=t.dmg!==false;setTimeout(()=>{try{dmgUI()}catch(e){}},0);if([1,10,100,'max'].includes(t.mul))buyMul=t.mul;LANG=t.lang==='en'||t.lang==='ka'?t.lang:(/^ka/i.test(navigator.language||'')?'ka':'en')}catch(e){}}
let bgmPending=false;var musVol=.6,sfxVol=1,vibOn=true,dmgOn=true,saverOn=false,saverAuto=false;
function saveSettings(){try{localStorage.setItem(SET_KEY,JSON.stringify({vol,muted,bgm:bgmOn,mul:buyMul,lang:LANG,lowfx,mus:musVol,sfx:sfxVol,vib:vibOn,dmg:dmgOn,saver:saverOn&&!saverAuto}))}catch(e){}}
/* v138: restart a CSS animation class without a forced re-layout */
function reCls(e,...c){if(!e)return;const had=c.some(x=>e.classList.contains(x));e.classList.remove(...c);if(had)requestAnimationFrame(()=>e.classList.add(c[c.length-1]));else e.classList.add(c[c.length-1])}
var lowfx=false;const fxLow=()=>lowfx||saverOn;function fxUI(){document.body.classList.toggle('lowfx',lowfx||saverOn);document.body.classList.toggle('saver',saverOn);const b=$('fxq');if(b)b.textContent=lowfx?'✨ LOW':'✨ HQ'}
function toggleFx(){lowfx=!lowfx;fxUI();saveSettings();toast(lowfx?'✨ გრაფიკა: მსუბუქი (სუსტი ტელეფონებისთვის)':'✨ გრაფიკა: მაღალი ხარისხი')}
function save(){if(wiping)return;S.lastSeen=Date.now();try{artTrack()}catch(e){}for(const k of ['gold','crystals','souls','runSouls','sparks','kills'])if(!(S[k]<=1e300))S[k]=S[k]>0?1e300:0;try{const js=JSON.stringify(S);localStorage.setItem(SAVE_KEY,js);if(Date.now()-(save.bk||0)>300000){save.bk=Date.now();localStorage.setItem(SAVE_KEY+'_bak',js)}}catch(e){}}
const CLS={knight:'რაინდი',oracle:'ორაკული',guardian:'მცველი',hunter:'მონადირე',assassin:'მკვლელი',all:'ყველა'};
const isyn=it=>(it.cls==='all'||it.cls===HEROES[S.hero].key)?1.25:1;
// v19: ნივთების დონე შეუზღუდავია (გმირივით იზრდება ოქროსთან ერთად). ⭐ ვარსკვლავი ყოველ 25 დონეზე იხსნება
const starReq=id=>25*((S.stars[id]||0)+1);
const STAR_MAX=5,STAR_PCT=25,starOf=id=>S.stars[id]||0,starMul=id=>1+starOf(id)*STAR_PCT/100,starCost=id=>100*(starOf(id)+1),starStr=id=>starOf(id)?' '+'⭐'.repeat(starOf(id)):'';
const istat=(it,L,pc)=>[['atk','⚔️'],['def','🛡️'],['hp','❤️'],['mp','🔷']].filter(k=>it[k[0]]).map(k=>{const v=Math.round(it[k[0]]*Math.pow(1+it.gr,Math.max(1,L)-1)*isyn(it)*starMul(it.id));return k[1]+'+'+fmt(v)}/* v137: flat numbers only, no % (same as pets and sets) */).join(' ');
const hs=(h,L,k)=>Math.round(h[k]*Math.pow(1+h.gr,L-1));
const spellCost=()=>Math.max(20,Math.round(stats().maxMp*.1));
function monHit(s){mon.n++;if(Date.now()<shieldUntil)return 0;let a=mon.atk,d=s.def*(mon.trait==='pierce'?.25:.5);
 if(mon.ab==='zap'&&Date.now()-mon.zapT>8000){mon.zapT=Date.now();hp=Math.max(1,hp-Math.round(s.maxHp*.15));log('🌩️ ზევსის ელვა: გუნდმა 15% HP დაკარგა!');anim('hero-box','a-hit')}
 if(mon.ab==='enrage'&&Date.now()-mon.t0>mon.enT){a*=2;if(!mon.raged){mon.raged=true;log('😡 ბოსი გაბრაზდა: შეტევა ×2!')}}
 if(mon.trait==='fast')a*=1.6;
 if(mon.trait==='crit'&&Math.random()<.2)a*=2;
 if(mon.trait==='breath'&&mon.n%5==0)a*=3;
 return Math.max(1,Math.round(a-d))}
function monInfo(){
 if(!mon)return;const s=stats();
 const net=Math.max(1,Math.round(mon.atk*(mon.trait==='fast'?1.6:1)-s.def*(mon.trait==='pierce'?.25:.5)));
 const ttk=Math.ceil(mon.hp/Math.max(1,s.atk*(mon.trait==='armor'?.75:1)));
 $('mon-info').innerHTML=`<div class="flex justify-between font-bold"><span>${mon.icon} ${mon.name}</span><span class="text-amber-400">💰 ${fmt(monGold())}</span></div>
<div class="grid grid-cols-2 gap-x-3 font-mono text-[10px]"><span>❤️ ${fmt(mon.hp)}/${fmt(mon.max)}</span><span>⚔️ შეტევა ${fmt(mon.atk)}</span><span>🩸 გმირს: ${fmt(net)}/დარტყმა</span><span>⏱️ მოკვლამდე ≈${fmt(ttk)} წმ</span></div>
<div class="text-[10px] text-purple-300">✨ ${mon.tl}: ${mon.td}</div>${mon.boss?'<div class="text-[10px] text-rose-400">👑 ბოსი: HP ×3, შეტევა ×1.8, ოქრო ×1.25, +💎</div>':''}${mon.abI?`<div class="text-[10px] text-orange-300">${mon.abI[1]} ${mon.abI[2]}: ${mon.abI[3]}${mon.ab==='shield'?` (${mon.shield})`:''}${mon.ab==='heal'&&mon.healMax>1?` (${mon.healMax-mon.heals})`:''}</div>`:''}`}
const petStart=()=>Math.max(1,Math.round(Math.max(1,...S.pets.map(i=>S.petLv[i]||1))*.8));
