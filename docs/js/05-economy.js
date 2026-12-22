/* Mythic Legends — upgrades, buying, rebirth. Loaded in order by index.html; all files share one global scope. */
// გმირის არჩევა ახლა მხოლოდ იმას ნიშნავს, ვისი აღჭურვილობა ჩანს ინვენტარში
function selectHero(id){if(!S.unlocked.includes(id))return;S.hero=id;save();ui()}
const UPK=[['hp','💚','სიცოცხლის აღდგენა'],['mp','🔷','მანის აღდგენა']],UPMAX=30;

/* NEW: მასობრივი გაძლიერება x1 / x10 / x100 / MAX */
let buyMul=1;
const MULS=[[1,'x1'],[10,'x10'],[100,'x100'],['max','MAX']];
function setMul(m){buyMul=m;saveSettings();ui()}
function cycleMul(){const i=MULS.findIndex(x=>x[0]===buyMul);setMul(MULS[(i+1)%MULS.length][0])}
function mulBar(){return `<div class="flex items-center gap-1 text-[10px]"><span class="text-slate-400 font-bold mr-auto">⬆️ რამდენით ავწიოთ:</span>${MULS.map(([m,t])=>`<button onclick="setMul(${m==='max'?"'max'":m})" class="px-2.5 py-1 rounded-lg font-bold ${buyMul===m?'bg-amber-500 text-slate-950':'bg-slate-800 text-slate-300'}">${t}</button>`).join('')}</div>`}
// costAt(L) = ფასი L დონიდან L+1-ზე გადასასვლელად. cry (კრისტალი) იხდება მხოლოდ პირველ ყიდვაზე (0 → 1), შემდეგ დონეები მხოლოდ ოქროთი. x10/x100: ზუსტად ამდენი დონე (ან რაც მაქსიმუმამდე დარჩა). MAX: რამდენიც ხელმისაწვდომია.
function plan(costAt,lv,maxLv,cry){
 cry=cry||0;const isMax=buyMul==='max',want=isMax?Infinity:buyMul;let n=0,g=0,c=0;
 while(n<want&&lv+n<maxLv&&n<1e4){const x=costAt(lv+n),cc=lv+n===0?cry:0;if(!isFinite(x))break;if(isMax&&(g+x>S.gold||c+cc>S.crystals))break;g+=x;c+=cc;n++}
 if(n===0&&lv<maxLv)return{n:1,g:costAt(lv),c:lv===0?cry:0,lv,ok:false};
 return{n,g,c,lv,ok:n>0&&g<=S.gold&&c<=S.crystals}}
const itemPlan=it=>plan(L=>Math.round(it.gold*Math.pow(it.cg,L)),S.inv[it.id]||0,it.max,it.cry);
const heroPlan=id=>{const H=HEROES[id];return plan(L=>Math.round(100*H.cm*Math.pow(H.cg,L-1)),S.levels[id]||1,Infinity)};
const petPlan=id=>{const P=PETS.find(p=>p.id===id),H=HEROES[P.hero];return plan(L=>Math.round(80*H.cm*Math.pow(H.cg,L-1)),S.petLv[id]||1,petMax(P))}; // v128: priced like its hero's levels (80%)
const regenPlan=k=>plan(L=>Math.round(200*Math.pow(1.35,L)*Math.pow(1.31,S.wave-1)*.5),S.up[k]||0,UPMAX);
function planBtn(pl,click,icon){
 return `<button onclick="${click}" class="btn ${pl.ok?'':'off'} leading-tight">${icon||'⬆️'} ${pl.n>1||buyMul!==1?'+'+pl.n+' · ':''}${fmt(pl.g)}💰${pl.c?' '+fmt(pl.c)+'💎':''}${pl.n>1?`<br><span class="font-normal opacity-80 text-[9px]">Lv.${pl.lv}→${pl.lv+pl.n}</span>`:''}</button>`}
const noMoney=pl=>toast(pl.c&&S.crystals<pl.c?'არ გაქვთ საკმარისი კრისტალები!':`არ გაქვთ საკმარისი ოქრო! საჭიროა ${fmt(pl.g)}💰`);
function upgradeRegen(k){if((S.up[k]||0)>=UPMAX)return toast('მაქსიმალური დონეა!');const pl=regenPlan(k);if(!pl.ok)return noMoney(pl);S.gold-=pl.g;S.up[k]=(S.up[k]||0)+pl.n;qAdd('up',pl.n);snd('level');save();ui()}
function renderRegen(){const s=stats();$('regen').innerHTML='<div class="card !p-2.5 text-[10px] text-slate-400">💚 ყოველი დონე სიცოცხლეს ყოველ წამში მაქსიმუმის 0.3%-ით, მანას კი 0.5%-ით აღადგენინებს. აღორძინებისას ნულდება.</div>'+UPK.map(([k,ic,nm])=>{const L=S.up[k],now=k==='hp'?s.regen:s.mpRegen;
 return `<div class="card flex items-center justify-between"><div><h3 class="font-bold text-xs">${ic} ${nm} <span class="text-emerald-400 font-mono">Lv.${L}/${UPMAX}</span></h3><p class="text-[9px] text-slate-400 font-mono">ახლა: +${fmt(now)} /წამში</p></div>${L>=UPMAX?'<span class="text-[10px] text-emerald-400 font-bold">MAX</span>':planBtn(regenPlan(k),`upgradeRegen('${k}')`)}</div>`}).join('')}
function heroCost(id){const H=HEROES[id];return Math.round(100*H.cm*Math.pow(H.cg,(S.levels[id]||1)-1))}
// FIX: დონის აწევა მიმდინარე HP/MP-ს არ ზრდიდა (ნივთის ყიდვა კი ზრდიდა) — გაერთიანდა ლოგიკა
function grow(fn){const o=stats();fn();const s=stats();hp=Math.min(s.maxHp,hp+Math.max(0,s.maxHp-o.maxHp));mp=Math.min(s.maxMp,mp+Math.max(0,s.maxMp-o.maxMp))}
function levelHero(id){if(!S.unlocked.includes(id))return;const pl=heroPlan(id);if(!pl.ok)return noMoney(pl);grow(()=>{S.gold-=pl.g;S.levels[id]=(S.levels[id]||1)+pl.n});qAdd('up',pl.n);snd('level');save();ui();sceneLevel(id)}
function unlockPet(id){const p=PETS.find(x=>x.id===id);if(S.pets.includes(id))return;
 if(!S.unlocked.includes(p.hero))return toast(`ჯერ გახსენით გმირი: ${HEROES[p.hero].name}`);
 if(S.gold<p.gold||S.crystals<p.cry)return toast('არ გაქვთ საკმარისი რესურსი!');
 const o=stats();grow(()=>{S.gold-=p.gold;S.crystals-=p.cry;S.petLv[id]=Math.min(p.max,petStart());S.pets.push(id)});snd('level');save();ui();petGain(p,o)}
function petCost(id){const P=PETS.find(p=>p.id===id),H=HEROES[P.hero];return Math.round(80*H.cm*Math.pow(H.cg,(S.petLv[id]||1)-1))}
function levelPet(id){const P=PETS.find(p=>p.id===id);if((S.petLv[id]||1)>=petMax(P))return toast('მაქსიმალური დონეა!');const pl=petPlan(id);if(!pl.ok)return noMoney(pl);const o=stats();grow(()=>{S.gold-=pl.g;S.petLv[id]=(S.petLv[id]||1)+pl.n});qAdd('up',pl.n);snd('level');save();ui();petGain(P,o)}

function itemCost(it){return Math.round(it.gold*Math.pow(it.cg,S.inv[it.id]||0))}
function buy(id,eqNow){
 const it=ITEMS.find(i=>i.id===id),lv=S.inv[id]||0;
 if(lv>=it.max)return toast('მაქსიმალური დონეა!');
 const pl=itemPlan(it);if(!pl.ok)return noMoney(pl);
 qAdd('up',pl.n);grow(()=>{S.gold-=pl.g;S.crystals-=pl.c;S.inv[id]=lv+pl.n;
  if(!lv&&wearer(id)<0){ // ახალი ნივთი ჩაიცვას თავისი კლასის გმირმა (ან არჩეულმა, თუ ნივთი ყველასთვისაა)
   const ci=HEROES.findIndex(h=>h.key===it.cls),tg=(it.cls!=='all'&&S.unlocked.includes(ci)&&!eqNow)?ci:S.hero;
   if(!gear(tg)[it.slot]||eqNow)moveItem(id,tg)}});
 if(!lv)toast(`🛒 ${it.name} შეძენილია`+(wearer(id)>=0?' და ჩაცმულია':' (ინვენტარში)'));
 snd('coin');save();ui()}
// ნივთი ერთ გმირს შეუძლია ეცვას. სხვაზე ჩაცმისას წინა გმირს ეხსნება
function moveItem(id,h){const it=ITEMS.find(i=>i.id===id);for(const k of HIDS){const g=S.equip[k];if(g)for(const sl in g)if(g[sl]&&g[sl].id===id)delete g[sl]}gear(h)[it.slot]={id,level:S.inv[id]}}
function equip(id){if(!S.inv[id])return;moveItem(id,S.hero);const s=stats();hp=Math.min(hp,s.maxHp);mp=Math.min(mp,s.maxMp);save();ui()}
function unequip(slot){delete gear()[slot];const s=stats();hp=Math.min(hp,s.maxHp);mp=Math.min(mp,s.maxMp);save();ui()}
/* NEW v11: 1000+ სულის შემდეგ აღორძინება 24 საათში ერთხელ; +1 დამატებითი რეკლამით (დღეში ერთხელ) */
// v16: ლიმიტი 1000 სულიდან (1-ლი სამყარო) ან 100 სულიდან (დიდი აღორძინების შემდეგ). რეკლამით დამატებითი: 2 ან 3 დღეში
const rebLimit=()=>1000,rebAdMax=()=>S.realm>0?3:2,rebCd=()=>Math.max(4,24-2*tl('t_cd')-(asc(5)?4:0))*3600e3;
const rebLeft=()=>S.souls>=rebLimit()?Math.max(0,(S.lastReb||0)+rebCd()-Date.now()):0;
const rebAdsLeft=()=>Math.max(0,rebAdMax()-(S.rebAds&&S.rebAds.day===todayKey()?S.rebAds.n:0));
const rebAdOk=()=>rebLeft()>0&&rebAdsLeft()>0;
const useRebAd=()=>{if(!S.rebAds||S.rebAds.day!==todayKey())S.rebAds={day:todayKey(),n:0};S.rebAds.n++};
function rebText(n){return (n?'':'⚠️ ამ ციკლში ბოსებისგან სული ჯერ არ შეგიგროვებიათ. ')+`აღორძინება: მიიღებთ +${fmt(n)} 🌌 სულს (სულ გექნებათ ${fmt(S.souls+n)} 🌌, ძალა +${fmt(Math.round((soulPow(S.souls+n)-1)*100))}%). ნივთები, დონეები და 💎 უნიკალური ნივთები ნულდება, გმირები, ცხოველები, ⭐ ვარსკვლავები, 🌌 სულები და კრისტალები რჩება.`}
function doRebirth(){const n=S.runSouls;S.souls+=n;S.lastReb=Date.now();S.wave=1;S.soulWave=0;S.runSouls=0;S.hold=false;S.rev={};S.gold=150;S.levels=Object.fromEntries(HIDS.map(i=>[i,1]));S.inv={};S.equip={};S.vault=[];S.up={hp:0,mp:0};Object.keys(S.petLv).forEach(k=>S.petLv[k]=1);save();startBattle();ui();toast(`🔮 აღორძინება! +${fmt(n)} 🌌`)}
function rebirth(){
 if(S.wave<rebMin())return toast('საჭიროა მიმდინარე ტალღა '+rebMin()+'!');
 const n=S.runSouls;
 if(rebLeft()>0){
  if(!rebAdOk())return toast(`⏳ შემდეგი აღორძინება: ${hms(rebLeft())}`);
  return ask(`⏳ ${fmt(rebLimit())}+ სულის შემდეგ აღორძინება ${Math.round(rebCd()/3600e3)} საათში ერთხელაა (შემდეგი: ${hms(rebLeft())}). 📺 უყურეთ რეკლამას და აღორძინდით ახლავე (დღეში ${rebAdMax()}-ჯერ, დარჩა ${rebAdsLeft()}). `+rebText(n),()=>showAd('reb'))}
 ask(rebText(n),doRebirth)}
