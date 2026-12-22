/* Mythic Legends — battle loop: spawn, tick, damage, kills, defeat. Loaded in order by index.html; all files share one global scope. */
function startBattle(){stageBoss=0;atKills=0;clearTimeout(spT);clearTimeout(deathT);revived=false;dying=false;const s=stats();hp=s.maxHp;mp=s.maxMp;spawn();bars()}
/* NEW v12: პირველი აღორძინების შემდეგ ერთი დარტყმით მოსაკლავი ტალღები ავტომატურად გამოიტოვება: ოქრო სრულად, ბოსის 💎 20%, 🌌 სული არა (თორემ სულების უსასრულო „ფერმა“ ჩნდებოდა). „🔒 ადგილზე“ რეჟიმში გამორთულია */
function autoSkip(){if(S.hold||!(S.souls>0||S.lastReb>0||S.realm>0))return 0; // მხოლოდ პირველი აღორძინების შემდეგ (დამწყები ჩვეულებრივ თამაშობს)
 let s=stats(),n=0,g=0,c=0,so=0,rlc='';const gm=goldMult();
 while(n<5000){const w=S.wave,boss=w%5==0,m=monType(w),ab=bossAb(w),rf=revMul(revKey(w)),need=monHpAt(w,boss)*rf,arm=m[5]==='armor'?.75:1;if(w>=REALM_CAP)break;
  if(!(s.atk*arm>=need)){const s2=stats();if(s2.atk>s.atk&&s2.atk*arm>=need)s=s2;else break} // v125: bestiary bonuses earned while skipping count straight away // v125: shield bosses no longer stop the skip: a boss the hero one-shots is skipped like any other
  g+=Math.round(bounty(w)*gm*rf);revAdd(revKey(w));S.kills++;S.wk.kills++;qAdd('kill');bestAdd(m[0],1,true);
  if(boss){qAdd('boss');const first=w>S.soulWave;c+=bossCry(w,first);if(first){so+=bossSouls();S.soulWave=w}rlc+=dropRelic(.04)} // v77: როგორც ბრძოლაში: ბოსი = 💎 + (პირველად) 🌌 სული + რელიქვიის შანსი
  S.wave++;n++;if(S.wave>S.highestWave)S.highestWave=S.wave} // rank (from the best wave) grows while skipping
 if(!n)return 0;S.gold+=g;S.crystals+=c;S.runSouls+=so;if(S.wave>S.highestWave)S.highestWave=S.wave;if(S.wave>S.wk.best)S.wk.best=S.wave;
 const msg=`⚡ გამოტოვდა ${fmt(n)} ტალღა: +${fmt(g)}💰${c?` +${fmt(c)}💎`:''}${so?` +${fmt(so)}🌌`:''}${rlc}`;
 if(n>=3)toast(msg);log(msg);if(so)vib(60);save();head();return n}
function spawn(){
 autoSkip();
 const w=S.wave,m=monType(w),boss=w%5==0,cy=Math.floor((w-1)/8),mh=monHpAt(w,boss);
 const ab=bossAb(w);
 mon={ab:ab&&ab[0],abI:ab,shield:3,t0:Date.now(),healed:false,heals:0,healMax:1,enT:10000,refP:.03,zapT:Date.now(),raged:false,name:(boss?'👑 ':'')+m[0]+(cy?' ★'+cy:''),icon:m[1],max:mh,hp:mh,atk:monAtkAt(w,boss),bounty:bounty(w),boss,trait:m[5],tl:m[6],td:m[7],n:0,base:m[0]};
 if(!boss)mon.hN=hordeN(w,false);
 {const sp=rollSpecial(w,boss);if(sp==='elite'){mon.elite=true;mon.max=mon.hp=Math.min(1e300,mh*2.5);mon.bounty=Math.min(1e300,mon.bounty*3);mon.name='✨ ელიტური '+mon.name}
  else if(sp==='treasure'){mon.treasure=true;mon.hN=0;mon.base=TREASURE[0];mon.icon=TREASURE[1];mon.name='💰 '+TREASURE[0];mon.trait='gold';mon.tl='ხარბი';mon.td='არ უტევს · 10 წამში გარბის · ×10 ოქრო';mon.max=mon.hp=Math.min(1e300,mh*2);mon.atk=0;mon.bounty=Math.min(1e300,mon.bounty*10)}}
 if(w>=REALM_CAP){const L=lordOf();mon.name=`👑 ${L[1]} · სამყაროს მბრძანებელი`;mon.icon=L[0];mon.abI=[L[2],L[3],L[1],L[4]];
  mon.ab={heal2:'heal',regen:null,enrage5:'enrage',shield6:'shield',reflect5:'reflect',zap:'zap'}[L[2]];
  if(L[2]==='heal2')mon.healMax=2;if(L[2]==='regen')mon.trait='regen';if(L[2]==='enrage5')mon.enT=5000;if(L[2]==='shield6')mon.shield=6;if(L[2]==='reflect5')mon.refP=.05;mon.base=L[1]}
 if(mon.boss&&stageBoss!==w){const we=Math.min(w,REALM_CAP-1),me=monType(we),h0=monHpAt(we,false);
  mon={ab:null,abI:null,shield:0,t0:Date.now(),healed:false,heals:0,healMax:1,enT:10000,refP:.03,zapT:Date.now(),raged:false,esc:true,name:'🗡️ '+me[0]+' · '+(LANG==='en'?'escort':'ამალა'),icon:me[1],max:h0,hp:h0,atk:monAtkAt(we,false),bounty:Math.min(1e300,Math.round(bounty(we)*.4)),boss:false,trait:me[5],tl:me[6],td:me[7],n:0,base:me[0],hN:hordeN(w,true)}}
 {mon.rk=revKey(w,mon.esc);const f=revMul(mon.rk);if(f>1){mon.max=mon.hp=Math.min(1e300,mon.max*f);mon.atk=Math.min(1e300,mon.atk*f);mon.bounty=Math.min(1e300,mon.bounty*f);mon.name+=` · ⟳+${Math.round((f-1)*100)}%`}}
 if(weakKills>0){mon.max=mon.hp=Math.max(1,mon.max*weakF);mon.atk*=Math.max(.3,weakF)}
 $('mon-box').style.opacity=1;drawMon();sceneSpawn();log(`⚔️ ${mon.name}!`)}
function tick(){try{renderStarter()}catch(e){}try{achWatch();if(S.realm>0)storyCheck()}catch(e){}
 if(document.hidden)return;
 if(document.getElementById('pro')||!$('tut').classList.contains('hidden'))return; // v117: no fighting behind the prologue / tutorial // ფონში ბრძოლა ჩერდება; დაბრუნებისას ოფლაინ შემოსავალი ითვლება (ორმაგი დათვლის გარეშე)
 refreshBoost();
 if(!paused&&!dying&&(!mon||mon.hp<=0)){spawn();ui()}
 if(paused||dying||!mon)return;
 const s=stats();mp=Math.min(s.maxMp,mp+s.mpRegen);hp=Math.min(s.maxHp,hp+s.regen);
 if(mon.trait==='regen'){mon.hp=Math.min(mon.max,mon.hp+Math.round(mon.max*.03));if(scVis()&&Math.random()<.5){const m=scenePos($('sc-mi'));sceneFx('num','+💚',m.x+16,m.y-8,'#4ade80',700)}}
 if(Math.random()<.08)sceneRoar();
 if(mon.trait==='drain')mp=Math.max(0,mp-Math.round(s.maxMp*.05));
 if(!mon.treasure){mon.tk=(mon.tk||0)+1;if(mon.tk>=STALL_T&&mon.hp>0){stallRetreat();return}}
 sceneAttack();petHit();{const c=Math.random()<CRIT_P;dmg(c?s.atk*2:s.atk,false,c)}
 if(mon&&mon.hp>0&&!dying)autoSkill(s);
 if(mon&&mon.treasure&&Date.now()-mon.t0>TREASURE_T){treasureEscape();bars();return}
 sceneMonName();
 if(mon&&mon.hp>0&&!dying&&!mon.treasure&&Date.now()>=stunUntil){
  let mh=monHit(s);if(mon.boss&&mon.ph2)mh=Math.round(mh*1.2);
  if(mon.boss&&!mon.ph3&&mon.hp<mon.max*.2&&mon.hp>0){mon.ph3=true;mon.p3=0;if(scVis()){const b=sceneFx('banner','🔥 ბოლო ფაზა!',0,0,'#fb923c',1100);if(b){b.style.left='0';b.style.right='0';b.style.fontSize='16px'}}log('🔥 ბოსი ბოლო ფაზაშია: ყოველ მე-4 დარტყმაზე მძლავრი შეტევა!')}
  if(mon.ph3){mon.p3++;if(mon.p3%4===3){if($('sc-mon'))$('sc-mon').classList.add('charge');if(scVis()){const b=sceneFx('banner','⚠️ მძლავრი დარტყმა! 🛡️',0,0,'#fde047',900);if(b){b.style.left='0';b.style.right='0';b.style.fontSize='14px'}}}
   else if(mon.p3%4===0){mh=Math.round(mh*3);if($('sc-mon'))$('sc-mon').classList.remove('charge');if(mh>0)vib(80);else log('🛡️ ფარმა მძლავრი დარტყმა შეაჩერა!')}}
  hp=Math.max(0,hp-mh);anim('hero-box','a-hit');sceneMonAtk(mh);
  if($('sc-mon')&&!mon.ph3)$('sc-mon').classList.toggle('charge',mon.trait==='breath'&&(mon.n+1)%5===0);
  if(hp<=0)heroDown()}
 bars()}
const CRIT_P=.1;
let stageBoss=0,atKills=0,tries=0;const isLord=()=>!!(mon&&mon.boss&&S.wave>=REALM_CAP);
function dmg(n,spell,crit){
 if(!mon||dying)return;if(mon.ab==='shield'&&mon.shield>0){mon.shield--;floatDmg(0,spell);anim('mon-box','a-hit');if(!mon.shield)log('🛡️ ბოსის ფარი გატყდა!');return}
 if(mon.trait==='armor')n=Math.round(n*.75);{const N=mon.hN||0;if(N>1&&n>mon.max/N*1.001)n=Math.round(mon.max/N*1.001)}if(mon.boss)n=Math.round(n*relicMul('boss')*(eventId()==='boss'?1.5:1));mon.hp=Math.max(0,mon.hp-n);
 if(mon.ab==='reflect'&&mon.hp>0){hp=Math.max(1,hp-Math.round(stats().maxHp*mon.refP))}
 if(mon.ab==='heal'&&mon.heals<mon.healMax&&mon.hp>0&&mon.hp<mon.max*(mon.heals?.25:.5)){mon.heals++;mon.healed=true;mon.hp=Math.min(mon.max,mon.hp+Math.round(mon.max*.3));log('💚 ბოსმა სიცოცხლე აღიდგინა!')}drawMon();anim('mon-box','a-hit');snd(crit?'crit':spell?'spell':'hit');floatDmg(n,spell,crit);
 if(mon.hp<=0)monDown()}
function floatDmg(n,spell,crit){if(crit&&n>0){sceneCrit(n);return}sceneNum(n,spell,n===0)}
// FIX: ხელით შეტევა შეუზღუდავი იყო (ავტოკლიკერით უსასრულო ზიანი) — დაემატა მცირე cooldown
let lastManual=0;
function manualAttack(){if(paused||dying||!mon)return;const t=Date.now();if(t-lastManual<120)return;lastManual=t;if(document.body.classList.contains('cmp')&&mp>=spellCost()){castSpell();return}resume();sceneAttack(true);{const c=Math.random()<CRIT_P,a=stats().atk;dmg(c?a*2:a,false,c)}anim('hero-box','a-lunge')}
function castSpell(){
 if(paused||dying||!mon)return;resume();const s=stats();
 const sc2=spellCost();if(mp<sc2){log('⚡ არასაკმარისი მანა!');return}
 mp-=sc2;sceneSpell();const parts=team().map(id=>[heroStats(id).atk,HEROES[id].spell||2.5]),raw=parts.reduce((a,x)=>a+x[0],0)||1,mult=parts.reduce((a,x)=>a+x[0]*x[1],0)/raw;
 const d=Math.round(s.atk*mult*vmul('totem')*(1+.5*tl('t_spell'))*relicMul('spell'));qAdd('spell');dmg(d,true);bars();log(`🔥 -${fmt(d)} HP (-${fmt(sc2)} MP)`)}
function monDown(){
 dying=true;const g=monGold();$('mon-box').style.opacity=.3;sceneMonDie(g);bestAdd(mon.base);if(mon.treasure){treasureCd=Date.now()+60000;toast(`💰 საგანძურის გობლინი დაიჭირეთ! +${fmt(g)}💰`)}
 if(weakKills>0){weakKills--;if(weakKills===0)weakF=1}S.gold+=g;S.kills++;S.wk.kills++;qAdd('kill');if(mon.boss)qAdd('boss');let extra='';
 if(mon.rk){revAdd(mon.rk);if(S.rev[mon.rk]===1&&!S.revTip&&S.wave<S.highestWave){S.revTip=1;toast('⟳ მოკლული მონსტრი ცოცხლდება: ყოველ ჯერზე +10% ძალა და +10% ოქრო')}}
 if(mon.boss){const first=S.wave>S.soulWave,c=bossCry(S.wave,first);S.crystals+=c;extra=` +${c}💎`+dropRelic(.04);
  if(first){const so=bossSouls();S.runSouls+=so;S.soulWave=S.wave;vib(60);extra+=` +${so}🌌 (აღორძინებისას)`;toast(`🌌 +${so} სული აღორძინებისთვის!`)}else extra+=' (🌌 ამ ბოსის სული უკვე აღებულია)'}
 log(`💥 ${mon.name} დამარცხდა! +${fmt(g)}💰${extra}`);
 atKills++;
 if(mon.esc){stageBoss=S.wave;hp=Math.min(stats().maxHp,hp+Math.round(stats().maxHp*.3));log(`🗡️ ამალა დამარცხდა! ახლა ბოსი მოდის… (+30% ❤️)`);toast('👑 ბოსი მოდის!')}
 else{stageBoss=0;tries=0;if(!S.hold&&S.wave<REALM_CAP)S.wave++;else if(S.wave>=REALM_CAP&&!S.realmClear){S.realmClear=true;toast('🏆 სამყარო დაპყრობილია! 🌟 გადადით შემდეგ სამყაროში');vib([80,50,80])}}
 if(S.wave>S.highestWave)S.highestWave=S.wave;if(S.wave>S.wk.best)S.wk.best=S.wave;
 snd('coin');save();head();
 clearTimeout(spT);spT=setTimeout(()=>{dying=false;spawn();ui()},scVis()&&!fxLow()?(dieStrip?1250:1050):600)}
var weakKills=0,weakF=1;
function heroDown(){
 if(S.vault.includes('feather')&&!revived){revived=true;hp=Math.min(stats().maxHp,Math.round(stats().maxHp*VV.feather/100));log('🕊️ ფენიქსის ბუმბულმა გაგაცოცხლათ!');return}
 dying=true;vib(150);sceneDown();
 tries++;if(atKills>0){lastDeathWave=S.wave;deathCount=0}else if(lastDeathWave===S.wave)deathCount++;else{lastDeathWave=S.wave;deathCount=1}
 if(deathCount<RETRY_MAX){log(`🔁 ${hName(HEROES[champId()].key)||'გმირი'} დაეცა… იგივე ბრძოლა თავიდან იწყება (ცდა ${tries+1}). ტალღა ${S.wave}`);toast(`🔁 იგივე ბრძოლა თავიდან! ცდა ${tries+1}`);save()}
 else if(weakKills>0&&weakF<=.051){/* v143: even the weakest monsters win: step back one wave and keep earning there (it looped forever with no gold) */deathCount=0;lastDeathWave=0;tries=0;weakF=1;weakKills=0;clearTimeout(deathT);deathT=setTimeout(()=>{try{stallRetreat()}catch(e){}startBattle();ui()},1000);return}
 else{deathCount=0;lastDeathWave=0;tries=0;weakF=weakF>=1?.5:Math.max(.05,weakF*.6);weakKills=5;setTimeout(()=>{try{defeatTip()}catch(e){}},700);log(`💀 ${RETRY_MAX}-ჯერ დამარცხდით: შემდეგი მონსტრები დროებით სუსტდებიან (ტალღა ${S.wave}). გააძლიერეთ გმირი!`);toast('💪 მონსტრები დროებით სუსტია — გააძლიერეთ გმირი');save()}
 clearTimeout(deathT);deathT=setTimeout(()=>{startBattle();ui()},1000)}
