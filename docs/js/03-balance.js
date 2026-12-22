/* Mythic Legends — balance formulas: monster HP/ATK, gold, souls, team stats. Loaded in order by index.html; all files share one global scope. */
/* FIX: ოქრო ყოველ ტალღაზე იზრდება. ადრე ბოსი ×3.5-ს და ხარბი ×1.5-ს იძლეოდა, ამიტომ შემდეგ ტალღაზე ოქრო კლებულობდა.
   ახლა: ბაზა ×1.31 ყოველ ტალღაზე, ხარბი +25%, ბოსი +25% (ბოსის მთავარი ჯილდო კრისტალებია). ყველა შემთხვევაში შემდეგი ტალღა მეტს იძლევა. */
const GOLD_BASE=20,GOLD_GROW=1.31,SOUL_PCT=1.5,SOUL_GOLD=1,REB_MIN=25,SOUL_EXP=1,HARD_W=30,HARD_HP=1.045,HARD_ATK=1.035;
// BALANCE v6: 30-ე ტალღის შემდეგ მონსტრები უფრო სწრაფად ძლიერდებიან; სულები: +1.5% თითო (v140; ადრე 15%) და მთლიანი ძალა ×1.02 თითო სულზე
const soulPow=n=>Math.min(1e250,(1+n*SOUL_PCT/100)*Math.pow(1+SOUL_EXP/100,n)); // v136: capped so it can never become Infinity
const monHpAt=(w,boss)=>Math.min(1e300,Math.round(100*Math.pow(1.38,w-1)*Math.pow(HARD_HP,Math.max(0,w-HARD_W))*monType(w)[2]*(boss?3:1)*(w>=REALM_CAP?3.3:1)*realmHpW(w)));
const monAtkAt=(w,boss)=>(w>=REALM_CAP?2:1)*realmHpW(w)*Math.min(1e300,Math.round(40*Math.pow(1.34,w-1)*Math.pow(HARD_ATK,Math.max(0,w-HARD_W))*monType(w)[3]*(boss?1.8:1)));
const rebMin=()=>1; // v130: rebirth any time (souls still come only from waves reached)
// v15: ბოსი ყოველთვის 5💎 (💎 მაღაზიის „ზარდახშით“ 10💎). განმეორებით მოკლული ან გამოტოვებული ბოსი: 1💎
const BOSS_CRY=5,bossCry=(w,first)=>first?Math.round(BOSS_CRY*vmul('chest')):1;
const SOUL_RING=500,soulRing=()=>S.soulRing?1:0,bossSouls=()=>(1+soulRing()+tl('t_soul')+(eventId()==='souls'?1:0)+(asc(7)?1:0))*(S.soulTrap?2:1),soulMul=()=>S.soulTrap?2:1,SOUL_TRAP=1000;
function bounty(w){const m=monType(w),k=w%5==0?1.25*m[4]:m[4]*(m[5]==='gold'?1.25:1);return Math.min(1e300,Math.round(GOLD_BASE*Math.pow(GOLD_GROW,w-1)*k*realmGold()))}
// ოქროს ყველა ბონუსი ერთად: 2X ბუსტი, ოქროს გრაგნილი, სულები, პრემიუმი
function goldMult(boost=true){let x=(1+S.souls*SOUL_GOLD/100)*ascMul()*Math.pow(1.25,tl('t_gold'))*relicMul('gold')*(eventId()==='gold'?2:1);if(boost&&Date.now()<S.boostUntil)x*=2;x*=vmul('scroll');if(S.premium.includes('dragon'))x*=2;return x}
/* v119: a monster that dies comes back stronger. Each time it revives it gains +10% of its ORIGINAL HP, attack and gold
   (linear: 1000 → 1100 → 1200 …, never compounding). Counted per monster (its wave; a boss escort separately) until rebirth. */
const REV_STEP=.1,revKey=(w,esc)=>(esc?'e':'')+w,revMul=k=>1+REV_STEP*((S.rev&&S.rev[k])||0),revAdd=k=>{if(!S.rev)S.rev={};S.rev[k]=(S.rev[k]||0)+1},
monGold=()=>mon?Math.round(mon.bounty*goldMult()):0;

/* გუნდი: ბრძოლაში მხოლოდ სამყაროს გმირი იბრძვის (team() = [champId()]), თავისი ცხოველით და აღჭურვილობით.
   გუნდის ATK/DEF/HP/MP-ზე შემდეგ მოქმედებს სულები, უნიკალური ნივთები, ტალანტები, რელიქვიები და ბუსტები. */
let _noSet=false;const gear=(h=S.hero)=>(S.equip[h]=S.equip[h]||{});
const wearer=id=>{for(const h of HIDS){const g=S.equip[h];if(g&&Object.values(g).some(e=>e&&e.id===id))return h}return -1};
const skyRealm=()=>((S.realm%6)+6)%6===5,team=()=>{champId();return [...S.unlocked].sort((a,b)=>a-b)}; // v130: every unlocked hero fights together, each with its pet and gear // v126: in the Sky Kingdom every unlocked hero fights, each with their pet
const petOf=h=>PETS.find(p=>p.hero===h);
function heroStats(id){const o=heroStats0(id);for(const k in o){const v=o[k];if(typeof v==='number')o[k]=v!==v?0:Math.min(1e300,v)}return o}
function heroStats0(id){
 const h=HEROES[id],L=S.levels[id]||1,g=Math.pow(1+h.gr,L-1);
 const o={maxHp:Math.round(h.hp*g),atk:Math.round(h.atk*g),def:Math.round(h.def*g),regen:Math.round(h.regen*g),maxMp:Math.round(h.mp*g),mreg:Math.round(h.mreg*g)};
 Object.values(gear(id)).forEach(e=>{const d=e&&ITEMS.find(i=>i.id===e.id);if(!d)return;const m=(d.cls==='all'||d.cls===h.key)?1.25:1,l=S.inv[e.id]||e.level||1,f=Math.pow(1+d.gr,l-1)*m*starMul(d.id);
  o.atk+=Math.round((d.atk||0)*f);o.def+=Math.round((d.def||0)*f);o.maxHp+=Math.round((d.hp||0)*f);o.maxMp+=Math.round((d.mp||0)*f)});
 const p=petOf(id);
 if(p&&S.pets.includes(p.id)){const ps=petStats(p,S.petLv[p.id]||1);o.maxHp+=ps.hp;o.atk+=ps.atk;o.def+=ps.def} // hero + pet
 const sm=_noSet?{atk:1,def:1,hp:1,mp:1}:setMult(id);o.atk=Math.round(o.atk*sm.atk);o.def=Math.round(o.def*sm.def);o.maxHp=Math.round(o.maxHp*sm.hp);o.maxMp=Math.round(o.maxMp*sm.mp);
 return o}
function stats(){
 const o={maxHp:0,atk:0,def:0,regen:0,maxMp:0,mreg:0};
 team().forEach(id=>{const x=heroStats(id);x.atk*=elMul(id);if(id===leadId())x.atk*=LEAD_BONUS;for(const k in o)o[k]+=x[k]});
 const sb=soulPow(S.souls),v=id=>S.vault.includes(id);
 const ta=Math.pow(1.1,tl('t_atk'))*ascMul(),th=Math.pow(1.1,tl('t_hp'))*ascMul(); // v143: was ×1.2 per level
 o.atk=Math.round(o.atk*sb*vmul('ring')*ta*relicMul('atk')*bestMul());o.def=Math.round(o.def*sb*vmul('eye')*th*relicMul('def'));
 o.maxHp=Math.round(o.maxHp*sb*vmul('eye')*th*relicMul('hp'));
 o.maxMp=Math.round(o.maxMp*vmul('orb')*relicMul('mp'));o.regen=Math.round(o.regen*relicMul('regen'));
 o.regen+=Math.round(o.maxHp*.003*S.up.hp);o.mpRegen=Math.round(o.mreg*vmul('orb'))+S.up.mp*Math.max(1,Math.round(o.maxMp*.005));
 {const rk=rankMul()*rpMul();if(rk!==1)for(const k of ['atk','def','maxHp','maxMp','regen','mpRegen'])o[k]*=rk}
 if(S.premium.includes('dragon')){for(const k of ['atk','def','maxHp','maxMp','regen','mpRegen'])o[k]*=2}
 if(Date.now()<(S.atkBoostUntil||0))o.atk*=2;
 for(const k in o)if(!(o[k]<=1e300))o[k]=1e300;
 return o}
