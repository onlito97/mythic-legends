/* Phoenix Oath — wheel of fortune, audio, tutorial and prologue, stats board. Loaded in order by index.html; all files share one global scope. */
/* Wheel */
function initWheel(){
 let s='<svg viewBox="0 0 100 100" class="w-full h-full rounded-full border-4 border-amber-400">';
 PRIZES.forEach((p,i)=>{s+=`<g transform="rotate(${i*45} 50 50)"><path d="M50 50 L50 0 A50 50 0 0 1 85.36 14.64 Z" fill="${i%2?'#0f172a':'#312e81'}" stroke="#334155" stroke-width=".5"/>
 <text x="50" y="14" transform="rotate(22.5 50 50)" fill="#f59e0b" font-size="4.2" font-weight="800" text-anchor="middle">${p[2]}</text>
 <text x="50" y="21" transform="rotate(22.5 50 50)" fill="#e2e8f0" font-size="3.4" text-anchor="middle">${fmt(prizeAmt(p))}</text></g>`});
 $('wheel').innerHTML=s+'<circle cx="50" cy="50" r="8" fill="#0f172a" stroke="#f59e0b" stroke-width="2"/></svg>'}
const freeSpinLeft=()=>Math.max(0,864e5-(Date.now()-S.lastSpin));
function openWheel(){
 wheelUnit=Math.round(15*Math.pow(1.31,S.highestWave-1));initWheel();
 $('wheel-modal').classList.remove('hidden');
 const r=freeSpinLeft();
 $('wheel-status').textContent=r>0?`⏳ უფასო დატრიალება: ${Math.ceil(r/36e5)} სთ-ში`:'დაატრიალეთ და მოიგეთ პრიზი!';renderWheelBtns()}
// NEW: დამატებითი დატრიალება რეკლამით: დღეში ერთხელ, როცა უფასო უკვე გამოყენებულია
function renderWheelBtns(){
 if(!$('adspin-btn'))return;const free=freeSpinLeft()===0,usedAd=S.adSpinDay===todayKey(),busy=adBusy==='spin';
 $('spin-btn').classList.toggle('off',!free&&!spinning);
 $('adspin-btn').classList.toggle('hidden',free||usedAd);
 $('adspin-btn').classList.toggle('off',busy||!adReady()||spinning);
 $('adspin-btn').textContent=busy?'⏳ ...':adReady()?'📺 დამატებითი დატრიალება (დღეში 1)':'⏳ რეკლამა იტვირთება';
 $('adspin-note').classList.toggle('hidden',free||!usedAd);
 $('adspin-note').textContent='📺 დღევანდელი დამატებითი დატრიალება გამოყენებულია. შემდეგი ხვალ.'}
function adSpin(){if(spinning||adBusy)return;if(freeSpinLeft()===0)return spin();if(S.adSpinDay===todayKey())return toast('📺 დამატებითი დატრიალება ხვალ იქნება');showAd('spin')}
function closeWheel(){if(!spinning)$('wheel-modal').classList.add('hidden')}
function spin(bonus){
 if(spinning)return;
 if(!bonus&&freeSpinLeft()>0){openWheel();toast('⏳ უფასო დატრიალება '+Math.ceil(freeSpinLeft()/36e5)+' სთ-ში');return}
 spinning=true;$('spin-btn').disabled=true;renderWheelBtns();resume();
 const i=(()=>{let k=0,r=Math.random()*WHEEL_W.reduce((a,b)=>a+b,0);while(k<WHEEL_W.length-1&&r>=WHEEL_W[k]){r-=WHEEL_W[k];k++}return k})();
 // FIX: პრიზი დატრიალებისთანავე ირიცხება — ადრე 4 წამში გვერდის განახლებით შეიძლებოდა ხელახლა დატრიალება
 {const p=PRIZES[i],amt=prizeAmt(p);if(p[0]==='gold')S.gold+=amt;else if(p[0]==='crystals')S.crystals+=amt;else S.souls+=amt;if(!bonus)S.lastSpin=Date.now();qAdd('spin');save()}
 wheelRot=Math.ceil(wheelRot/360)*360+360*5+(360-(i*45+22.5));
 $('wheel').style.transform=`rotate(${wheelRot}deg)`;
 setTimeout(()=>{
  const p=PRIZES[i],amt=prizeAmt(p);$('wheel-status').textContent=`🎉 მოიგეთ ${p[2]} ${fmt(amt)}!`;
  spinning=false;$('spin-btn').disabled=false;renderWheelBtns();snd('level');save();ui()},4100)}

/* Audio */
function initAudio(){try{ac=new(window.AudioContext||window.webkitAudioContext)()}catch(e){}}
let ugOk=false;['pointerdown','keydown','touchstart'].forEach(e=>addEventListener(e,()=>{ugOk=true},{once:true,passive:true,capture:true}));
function resume(){if(ugOk&&ac&&ac.state==='suspended')ac.resume().catch(()=>{})}
/* v133: softer, nicer sounds. Everything goes through one bus: a gentle compressor, a low-pass that takes the harsh edge off,
   and a short room echo. Hits are a soft thump + a metal/magic layer + a small bell note (pentatonic, pitch varies), and every hero
   has its own attack sound: sword, magic, axe, arrow, dagger. */
let bus=null,room=null,_mus=false;const gv=()=>_mus?musVol:sfxVol;
function abus(){if(bus||!ac)return bus;try{const c=ac.createDynamicsCompressor();c.threshold.value=-18;c.knee.value=12;c.ratio.value=4;c.attack.value=.003;c.release.value=.15;
 const lp=ac.createBiquadFilter();lp.type='lowpass';lp.frequency.value=7500;lp.Q.value=.5;c.connect(lp);lp.connect(ac.destination);
 const cv=ac.createConvolver(),L=Math.round(ac.sampleRate*.9),ir=ac.createBuffer(2,L,ac.sampleRate);for(let ch=0;ch<2;ch++){const d=ir.getChannelData(ch);for(let k=0;k<L;k++)d[k]=(Math.random()*2-1)*Math.pow(1-k/L,3.2)}cv.buffer=ir;
 const wg=ac.createGain();wg.gain.value=.16;cv.connect(wg);wg.connect(c);bus=c;room=cv}catch(e){bus=ac.destination}return bus}
const out=(g,wet)=>{const b=abus();g.connect(b);if(wet&&room){const w=ac.createGain();w.gain.value=wet;g.connect(w);w.connect(room)}};
function tone(f,d,t='sine',v=.15,at=0,wet=.35){
 if(!ac||!ugOk)return;const o=ac.createOscillator(),g=ac.createGain(),n=ac.currentTime+at;o.type=t;o.frequency.setValueAtTime(f,n);
 g.gain.setValueAtTime(.0001,n);g.gain.exponentialRampToValueAtTime(Math.max(.0002,vol*v*gv()),n+.006);g.gain.exponentialRampToValueAtTime(.0001,n+d);o.connect(g);out(g,wet);o.start(n);o.stop(n+d+.02)}
function vib(ms){if(muted||!vibOn)return;try{if(navigator.userActivation&&!navigator.userActivation.hasBeenActive)return}catch(e){}try{navigator.vibrate&&navigator.vibrate(ms)}catch(e){}}
let noiseBuf=null;
function noise(d,v=.12,at=0,f0=1800,f1=300,type='bandpass',q=1.2,wet=.2){if(!ac||!ugOk)return;if(!noiseBuf){noiseBuf=ac.createBuffer(1,ac.sampleRate*.6,ac.sampleRate);const c=noiseBuf.getChannelData(0);for(let i=0;i<c.length;i++)c[i]=Math.random()*2-1}
 const n=ac.currentTime+at,src=ac.createBufferSource(),fl=ac.createBiquadFilter(),g=ac.createGain();src.buffer=noiseBuf;fl.type=type;fl.frequency.setValueAtTime(f0,n);fl.frequency.exponentialRampToValueAtTime(f1,n+d);fl.Q.value=q;
 g.gain.setValueAtTime(.0001,n);g.gain.exponentialRampToValueAtTime(Math.max(.0002,vol*v*gv()),n+.005);g.gain.exponentialRampToValueAtTime(.0001,n+d);src.connect(fl);fl.connect(g);out(g,wet);src.start(n);src.stop(n+d+.02)}
function sweep(f0,f1,d,t='sine',v=.12,at=0,wet=.25){if(!ac||!ugOk)return;const o=ac.createOscillator(),g=ac.createGain(),n=ac.currentTime+at;o.type=t;o.frequency.setValueAtTime(f0,n);o.frequency.exponentialRampToValueAtTime(f1,n+d);g.gain.setValueAtTime(.0001,n);g.gain.exponentialRampToValueAtTime(Math.max(.0002,vol*v*gv()),n+.006);g.gain.exponentialRampToValueAtTime(.0001,n+d);o.connect(g);out(g,wet);o.start(n);o.stop(n+d+.02)}
const PENTA=[523,587,659,784,880,1047,1175,1319],pick=a=>a[Math.floor(Math.random()*a.length)],jit=(f,p=.06)=>f*(1+(Math.random()*2-1)*p);
const thump=(f=110,v=.2,at=0)=>sweep(jit(f,.08),f*.45,.12,'sine',v,at,.05);
const bell=(v=.05,at=0,f)=>{f=f||pick(PENTA);tone(f,.35,'sine',v,at,.6);tone(f*2.01,.22,'sine',v*.35,at,.6)};
/* one attack sound per hero */
const HSND={
 knight:at=>{noise(.12,.11,at,5200,1400,'highpass',.7,.1);thump(120,.18,at+.06);noise(.06,.07,at+.06,3200,2200,'bandpass',8,.3)},       // sword: swish + clang
 oracle:at=>{[0,1,2].forEach(i=>tone(jit(pick(PENTA)*1.5,.01),.28,'sine',.05,at+i*.045,.7));thump(150,.1,at+.13)},                          // magic sparkle
 guardian:at=>{noise(.16,.09,at,1400,500,'bandpass',.8,.08);thump(80,.26,at+.08);noise(.1,.08,at+.08,900,200,'lowpass',.7,.15)},           // heavy axe
 hunter:at=>{noise(.09,.08,at,6000,2500,'highpass',.6,.05);sweep(1400,700,.08,'triangle',.04,at);thump(170,.13,at+.1)},                     // arrow: twang + thwack
 assassin:at=>{noise(.07,.09,at,7000,3000,'highpass',.8,.08);noise(.07,.08,at+.06,7000,3000,'highpass',.8,.08);thump(150,.12,at+.08)}};   // two dagger slashes
let hsI=0;const teamKey=()=>{try{const tm=team();return HEROES[tm[(hsI++)%tm.length]].key}catch(e){return 'knight'}};
let sndLast={};
function snd(t,k){
 if(muted||!ac||!ugOk||sfxVol<=0)return;resume();const now=performance.now();if(sndLast[t]&&now-sndLast[t]<55)return;sndLast[t]=now;
 if(t==='hit'){(HSND[k||teamKey()]||HSND.knight)(0);if(Math.random()<.35)bell(.025,.07)}
 else if(t==='crit'){(HSND[k||teamKey()]||HSND.knight)(0);thump(70,.22,.05);bell(.06,.06);bell(.04,.12)}
 else if(t==='spell'){sweep(330,990,.3,'sine',.08,0,.6);[0,1,2,3].forEach(i=>tone(PENTA[i*2],.4,'sine',.045,.06+i*.05,.7));thump(90,.18,.24)}
 else if(t==='coin'){tone(1319,.09,'sine',.06,0,.3);tone(1760,.16,'sine',.06,.06,.4)}
 else if(t==='level'){[523,659,784,1047].forEach((f,i)=>{tone(f,.28,'triangle',.07,i*.08,.5);tone(f*2,.2,'sine',.025,i*.08,.5)})}
 else if(t==='ach'){[523,659,784,1047,1319].forEach((f,i)=>tone(f,.35,'triangle',.07,i*.09,.6));tone(1568,.7,'sine',.05,.46,.8)}
 else if(t==='boss'){sweep(110,52,.9,'sine',.2,0,.4);noise(.7,.07,.05,500,120,'lowpass',.7,.4);tone(98,.8,'triangle',.06,.1,.5)}
 else if(t==='die'){sweep(260,90,.35,'sine',.12,0,.3);noise(.3,.06,.05,700,150,'lowpass',.7,.3);bell(.04,.2,392)}}
// FIX: ხმის პარამეტრები არ ინახებოდა; 0%-ზე დადუმების მოხსნა ჩუმ ხმას ტოვებდა
function audioUI(){const v=Math.round(vol*100);$('vol').textContent=v+'%';$('vol-range').value=v;$('mute').textContent=muted?'🔇':'🔊';$('bgm').textContent=bgmOn?'🎵 ON':'🎵 BGM';setSync()}
function setVol(v){vol=v/100;muted=v==0;audioUI();saveSettings()}
function toggleMute(){muted=!muted;if(!muted&&vol===0)vol=.5;audioUI();saveSettings()}

/* v134: music. Every realm has its own tune: key, mode, tempo, instruments and rhythm.
   The melody is built once per realm from a fixed seed, so each realm keeps a recognisable tune that loops.
   During a boss (or the weekly raid) drums are added and the tempo rises a little.
   Notes are scheduled slightly ahead on the audio clock (lookahead), so timing stays steady even when the page is busy. */
const MODES={ion:[0,2,4,5,7,9,11],dor:[0,2,3,5,7,9,10],hm:[0,2,3,5,7,8,11],lyd:[0,2,4,6,7,9,11],aeo:[0,2,3,5,7,8,10]};
const MUS=[
 {name:['Mythic Vale','მითიური ველი'],root:60,mode:'ion',bpm:100,prog:[0,4,5,3],lead:'triangle',lo:0,pad:.022,bass:[0,4],arp:0,kick:[0,4],hat:.012,rest:.25,bell:0},
 {name:['Enchanted Forest','ჯადოსნური ტყე'],root:62,mode:'dor',bpm:86,prog:[0,3,0,6],lead:'sine',lo:0,pad:.02,bass:[0],arp:1,kick:[],hat:0,rest:.45,bell:0,bird:1},
 {name:['Volcano Lands','ვულკანის მიწა'],root:52,mode:'hm',bpm:112,prog:[0,5,4,0],lead:'triangle',lo:0,pad:.02,bass:[0,3,4,6],arp:0,kick:[0,3,4,6],hat:.01,rest:.3,bell:0},
 {name:['Ice Kingdom','ყინულის სამეფო'],root:57,mode:'lyd',bpm:74,prog:[0,1,0,4],lead:'sine',lo:12,pad:.024,bass:[0],arp:1,kick:[],hat:0,rest:.4,bell:1},
 {name:['Underworld','ქვესკნელი'],root:48,mode:'hm',bpm:68,prog:[0,5,3,4],lead:'sine',lo:0,pad:.026,bass:[0,1],arp:0,kick:[0,1],hat:0,rest:.5,bell:0},
 {name:['Sky Realm','ცის სამეფო'],root:65,mode:'ion',bpm:108,prog:[3,4,2,5],lead:'sine',lo:12,pad:.018,bass:[0,4],arp:1,kick:[0],hat:.008,rest:.3,bell:1}];
const mhz=m=>440*Math.pow(2,(m-69)/12);
function musRng(seed){let x=seed*9301+49297;return()=>{x=(x*16807)%2147483647;return(x%10000)/10000}}
const musMel={};
function musTune(ri){if(musMel[ri])return musMel[ri];const T=MUS[ri],md=MODES[T.mode],r=musRng(ri*7+3),out=[];let p=4;
 for(let b=0;b<4;b++){const ch=T.prog[b];for(let st=0;st<8;st++){
  if(st>0&&r()<T.rest){out.push(null);continue}
  if(st===0||st===4){const ct=[0,2,4][Math.floor(r()*3)];p=ch+ct}else p+=[-2,-1,-1,1,1,2][Math.floor(r()*6)];
  p=Math.max(-1,Math.min(9,p));out.push({p,len:r()<.3?2:1})}}
 return musMel[ri]=out}
const deg=(T,d)=>{const md=MODES[T.mode],o=Math.floor(d/7),k=((d%7)+7)%7;return T.root+md[k]+12*o};
let musT=0,musStep=0,musRi=-1;
function musTension(){try{return !!((typeof raidBusy!=='undefined'&&raidBusy)||(mon&&mon.boss))}catch(e){return false}}
function musPlayStep(T,ri,st,at,beat){const bar=Math.floor(st/8)%4,s8=st%8,ch=T.prog[bar],ten=musTension(),pass=Math.floor(st/32)%2;
 _mus=true;try{
 if(s8===0){[0,2,4].forEach((c,i)=>{const f=mhz(deg(T,ch+c));tone(f,beat*8.2,'sine',T.pad,at+i*.01,.7);tone(f*1.003,beat*8.2,'triangle',T.pad*.45,at,.7)})}
 if(T.bass.includes(s8))tone(mhz(deg(T,ch)-12),beat*(s8===0?3.6:1.6),'triangle',.075,at,.15);
 if(T.arp){const f=mhz(deg(T,ch+[0,2,4,7,4,2,0,2][s8])+12);tone(f,beat*1.6,'sine',.03,at,.55);if(T.bell)tone(f*2,beat*.9,'sine',.008,at,.7)}
 const n=musTune(ri)[(st%32)];
 if(n){const m=deg(T,n.p)+12+T.lo+(pass&&!T.lo&&s8%2===0&&Math.random()<.25?12:0),f=mhz(m);
  tone(f,beat*(n.len*1.6+.4),T.lead,T.lead==='sine'?.07:.05,at,.45);
  if(T.bell)tone(f*2.005,beat*1.1,'sine',.016,at,.75);}
 const kick=ten?[0,2,4,6]:T.kick;if(kick.includes(s8))sweep(ten?95:80,42,.22,'sine',ten?.17:.12,at,.05);
 if((T.hat||ten)&&s8%2===1)noise(.045,(T.hat||.01)*(ten?1.6:1),at,9000,6000,'highpass',.7,.05);
 if(ten&&(s8===2||s8===6))noise(.14,.05,at,1800,600,'bandpass',.9,.2);
 if(T.bird&&s8===5&&Math.random()<.18){sweep(2600,3400,.07,'sine',.018,at,.5);sweep(3000,3900,.06,'sine',.014,at+.09,.5)}
 }finally{_mus=false}}
function musTick(){if(!bgmOn||muted||!ac||!ugOk||musVol<=0||document.hidden){musT=0;return}
 const ri=((S.realm%MUS.length)+MUS.length)%MUS.length;if(ri!==musRi){musRi=ri;musStep=0;musT=0}
 const T=MUS[ri],beat=60/(T.bpm*(musTension()?1.08:1))/2,now=ac.currentTime;if(!musT||musT<now-.2)musT=now+.08;
 while(musT<now+.3){musPlayStep(T,ri,musStep,musT-now,beat);musT+=beat;musStep=(musStep+1)%64}}
function toggleBGM(){bgmOn=!bgmOn;if(bgmOn&&musVol<=0)musVol=.6;audioUI();resume();clearInterval(bgmTimer);saveSettings();musT=0;if(bgmOn)bgmTimer=setInterval(musTick,60)}

/* v134: settings window: music and effects volume, vibration, damage numbers, graphics */
/* v136: sliders change their value in place (redrawing the window while dragging made them jump and stop).
   Music: 0% turns the music off, anything above turns it on, exactly like the main volume slider and mute. */
function setSync(){const en=LANG!=='ka';[['set-vol',vol],['set-mus',musVol],['set-sfx',sfxVol]].forEach(([id,v])=>{const e=$(id);if(!e)return;const p=Math.round(v*100);if(document.activeElement!==e)e.value=p;const l=e.nextElementSibling;if(l)l.textContent=p+'%'});
 const n=$('set-mname');if(n){const T=MUS[((S.realm%MUS.length)+MUS.length)%MUS.length];n.textContent='🎼 '+T.name[en?0:1]+(bgmOn&&!muted?'':(en?' · off':' · გამორთულია'))}}
function setMus(v){musVol=v/100;if(musVol>0&&!bgmOn)toggleBGM();else if(musVol<=0&&bgmOn)toggleBGM();else{audioUI();saveSettings()}}
function setSfx(v,end){sfxVol=v/100;setSync();saveSettings();if(end)snd('hit')}
function toggleVib(){vibOn=!vibOn;saveSettings();renderSettings();vib(40)}
function toggleDmg(){dmgOn=!dmgOn;dmgUI();saveSettings();renderSettings()}
function dmgUI(){document.body.classList.toggle('nodmg',!dmgOn)}
/* v135: 🔋 battery saver: light graphics, no background animations or blur, fewer monsters on screen, slower autosave.
   It turns on by itself when the battery drops below 20% (and off again when charging), unless the player set it. */
function toggleSaver(){saverOn=!saverOn;saverAuto=false;fxUI();saveSettings();renderSettings();toast(saverOn?(LANG!=='ka'?'🔋 Battery saver on':'🔋 დაზოგვის რეჟიმი ჩაირთო'):(LANG!=='ka'?'🔋 Battery saver off':'🔋 დაზოგვის რეჟიმი გამოირთო'))}
function saverWatch(){try{if(!navigator.getBattery)return;navigator.getBattery().then(b=>{const chk=()=>{const low=!b.charging&&b.level<=.2;
 if(low&&!saverOn){saverOn=true;saverAuto=true;fxUI();toast(LANG!=='ka'?'🔋 Low battery: battery saver turned on':'🔋 ბატარეა დაბალია: ჩაირთო დაზოგვის რეჟიმი')}
 else if(saverAuto&&(b.charging||b.level>.25)){saverOn=false;saverAuto=false;fxUI()}};chk();b.addEventListener('levelchange',chk);b.addEventListener('chargingchange',chk)}).catch(()=>{})}catch(e){}}
/* v142: 📦 how much the game keeps on the phone, and a clean button. The save game is never removed.
   In the Android app the numbers come from the app (AndroidApp bridge); in a browser from the browser's storage estimate. */
const mb=b=>b>=1048576?(b/1048576).toFixed(b>=104857600?0:1)+' MB':Math.max(0,Math.round(b/1024))+' KB';
async function storageInfo(){try{if(window.AndroidApp&&AndroidApp.storage){const j=JSON.parse(AndroidApp.storage());return {total:j.total,temp:j.temp}}
 if(navigator.storage&&navigator.storage.estimate){const e=await navigator.storage.estimate();return {total:e.usage||0,temp:Math.max(0,(e.usage||0)-200*1024)}}}catch(e){}return null}
async function storageUI(){const el=$('set-store');if(!el)return;const i=await storageInfo(),en=LANG!=='ka';
 el.innerHTML=i?(en?`<b class="text-amber-300">${mb(i.total)}</b><br>temporary ${mb(i.temp)}`:`<b class="text-amber-300">${mb(i.total)}</b><br>დროებითი ${mb(i.temp)}`):(en?'not available':'ვერ განისაზღვრა')}
async function cleanStorage(){const en=LANG!=='ka';try{save()}catch(e){}
 if(window.AndroidApp&&AndroidApp.clean){AndroidApp.clean();return}
 try{if(window.caches){const ks=await caches.keys();await Promise.all(ks.map(k=>caches.delete(k)))}}catch(e){}
 onStorageCleaned()}
function onStorageCleaned(){toast(LANG!=='ka'?'🧹 Temporary files removed (your progress is safe)':'🧹 დროებითი ფაილები წაიშალა (პროგრესი შენახულია)');setTimeout(storageUI,300)}
function openSettings(){renderSettings();storageUI();$('set-modal').classList.remove('hidden')}
function renderSettings(){const b=$('set-body');if(!b)return;const en=LANG!=='ka',T=MUS[((S.realm%MUS.length)+MUS.length)%MUS.length];
 const row=(ic,lbl,inner)=>`<div class="flex items-center gap-2 bg-slate-950/60 rounded-lg px-2 py-1.5 border border-slate-800"><span class="w-5 text-center">${ic}</span><span class="text-[11px] font-bold text-slate-200 w-24 shrink-0">${lbl}</span>${inner}</div>`;
 const sl=(id,v,fn)=>`<input id="${id}" type="range" min="0" max="100" value="${Math.round(v*100)}" oninput="${fn}(this.value)" onchange="${fn}(this.value,1)" class="flex-1 min-w-0 accent-amber-500 h-1"><span class="font-mono text-amber-400 text-[10px] w-8 text-right">${Math.round(v*100)}%</span>`;
 const tg=(on,fn)=>`<button onclick="${fn}()" class="set-tg${on?' on':''}">${on?(en?'ON':'ჩართ.'):(en?'OFF':'გამორთ.')}</button>`;
 $('set-title').textContent='⚙️ '+(en?'Settings':'პარამეტრები');b.innerHTML=`<div class="flex items-center gap-1 bg-slate-950/60 rounded-lg px-2 py-1.5 border border-slate-800"><span class="w-5 text-center">🌐</span><div class="flex flex-wrap gap-1 flex-1">${LANGS.map(l=>`<button data-notr onclick="setLang('${l}')" class="set-tg${LANG===l?' on':''}" style="min-width:0;padding:3px 8px;margin:0">${LANG_N[l]}</button>`).join('')}</div></div>`+row('🔊',en?'Master':'საერთო ხმა',sl('set-vol',vol,'setVol'))+
  row('🎵',en?'Music':'მუსიკა',sl('set-mus',musVol,'setMus'))+
  `<div id="set-mname" class="text-[10px] text-purple-300 pl-8 -mt-1"></div>`+
  row('⚔️',en?'Effects':'ეფექტები',sl('set-sfx',sfxVol,'setSfx'))+
  row('📳',en?'Vibration':'ვიბრაცია',tg(vibOn,'toggleVib'))+
  row('💥',en?'Damage numbers':'ზიანის ციფრები',tg(dmgOn,'toggleDmg'))+
  row('🔋',en?'Battery saver':'დაზოგვის რეჟიმი',tg(saverOn,'toggleSaver'))+`<div class="text-[9px] text-slate-500 pl-8 -mt-1">${en?'Fewer animations, longer battery. Turns on by itself below 20%.':'ნაკლები ანიმაცია, ბატარეა მეტხანს ძლებს. 20%-ზე ქვემოთ თავად ირთვება.'}</div>`+row('📦',en?'On the phone':'ტელეფონზე',`<span id="set-store" class="flex-1 min-w-0 text-[10px] leading-tight text-slate-300">…</span><button onclick="cleanStorage()" class="set-tg" style="min-width:0;padding:3px 10px">🧹 ${en?'Clean':'გასუფთავება'}</button>`)+row('✨',en?'Graphics':'გრაფიკა',`<button onclick="toggleFx();renderSettings()" class="set-tg${lowfx?'':' on gold'}">${lowfx?(en?'Light':'მსუბუქი'):(en?'High':'მაღალი')}</button>`);setSync()}

const TUT=[['⚔️','ბრძოლა','გმირი ავტომატურად იბრძვის წამში ერთხელ. მონსტრზე დაჭერა ან „ხელით შეტევა“ დამატებით ზიანს აყენებს, 🔥 დარტყმა მანის 10%-ს ხარჯავს და გმირის მიხედვით 2.5–3.5-ჯერ მეტ ზიანს აყენებს.'],['⚔️','გმირების უნარები','გმირები უნარებს ბრძოლაში თავად იყენებენ: რაინდი ფარს აღმართავს საფრთხისას, ორაკული კურნავს დაჭრილებს, დანარჩენები ძლიერ მონსტრზე მძლავრ დარტყმას აყენებენ. 💡 აჩვენებს ყველაზე სასარგებლო გაძლიერებას.'],['📖','მონსტრების პარკი','✨ ელიტური მონსტრი: იისფერი რგოლი, ×2.5 HP, ×3 ოქრო. 💰 საგანძურის გობლინი: არ გიტევს, 10 წამში გარბის, მოკალი და ×10 ოქრო. ბესტიარში (პროფილი) ყოველი მონსტრის ★ (10/100/1000 მოკვლა) = +1% ATK სამუდამოდ.'],['🏪','გაძლიერება','მონსტრებისგან ოქროს იღებთ. ჯერ მაღაზიაში იყიდეთ ხმალი და აბჯარი, შემდეგ „გმირები“-ში დონე აწიეთ. ახალი გმირი თავისი ცხოველით გუნდს უერთდება და ერთად იბრძვიან. თუ გუნდი დამარცხდა, ერთი ტალღით უკან დაბრუნდებით. მწვანე წერტილი ნავიგაციაში ნიშნავს, რომ რაღაცის აწევა შეგიძლიათ.'],['🎒','ინვენტარი და სეტები','8 სლოტი: ჩაფხუტი, ხელთათმანი, ჯავშანი, ფეხსაცმელი, იარაღი, სამკაული, ბეჭედი, ქამარი. სლოტზე დაჭერით ნახავთ ამ ტიპის ყველა ნივთს და შეადარებთ. ერთი სეტის 2, 4, 6 და 8 ნივთი დამატებით ბონუსს იძლევა (ასტრალური სეტი ×2, ტიტანის ×4). x1/x10/x100/MAX ღილაკებით ერთბაშად რამდენიმე დონეს აწევთ.'],['👑','ბოსები და აღორძინება','ყოველ მე-5 ტალღაში ბოსია და კრისტალებს იძლევა 💎. ბოსი 🌌 სულსაც აგროვებს. 25-ე ტალღის მერე აღორძინდით და შეგროვებული სულები მუდმივად დაგემატებათ.'],['🎁','ყოველდღიური პრიზი','ბორბალი დღეში ერთხელ ტრიალდება. 📺 ერთი რეკლამა 3 საათით ჩართავს 2X ოქროს ან 2X დარტყმას, ბორბალს კი რეკლამით დღეში ერთხელ დამატებით დაატრიალებთ. ❓ ღილაკი ამ ინსტრუქციას ხელახლა გახსნის.']];
let tutI=0,TUT_SUB=false;const tutArr=()=>TUT_SUB?[TUT[0],TUT[3],TUT[6]]:TUT;
function showTut(){const TA=tutArr();if(tutI>=TA.length)tutI=TA.length-1;const t=TA[tutI];$('tut-icon').textContent=t[0];$('tut-title').textContent=t[1];$('tut-text').textContent=t[2];$('tut-dots').innerHTML=TA.map((_,i)=>`<span class="w-1.5 h-1.5 rounded-full ${i===tutI?'bg-amber-400':'bg-slate-700'}"></span>`).join('');$('tut-next').textContent=tutI===TA.length-1?'დაწყება':'შემდეგი'}
// first open for a new player plays the 3-slide prologue, then the tutorial window
function openTut(){let seen='1';try{seen=localStorage.getItem('ml_pro')}catch(e){}if(!S.tut&&seen!=='1'&&!document.getElementById('pro')){playPrologue(openTutWindow);return}openTutWindow()}
function openTutWindow(){tutI=0;TUT_SUB=!S.tut;showTut();$('tut').classList.remove('hidden')}
function nextTut(){if(tutI<tutArr().length-1){tutI++;showTut()}else closeTut()}
function closeTut(){$('tut').classList.add('hidden');if(!S.tut){S.tut=1;if(S.kills<5&&S.coach<0)S.coach=0;save()}if(S.coach>=0){$('daily-modal').classList.add('hidden');coachStart()}else setTimeout(maybeDaily,600)}
/* v84: პროლოგი — ახალი მოთამაშის პირველი 20 წამი (ინახება ცალკე, შენახვის ფორმატს არ ეხება) */
function proSlides(){const sg=(typeof SAGA!=='undefined'&&SAGA[0]&&SAGA[0][0])||null;
 return [
  {t:L2(['ფენიქსის ფიცი','Phoenix Oath']),x:L2(['ძველი მაგიური ენერგია დაიმსხვრა. მშვიდ ველებზე მონსტრები გამოჩნდნენ.','The ancient magic has shattered. Monsters have appeared on the quiet fields.'])},
  {who:true,x:sg?L2([sg[1],sg[2]]):''},
  {x:L2(['ექვსი სამყარო. ასობით მონსტრი. ერთი გმირი, ვინც ყველაფერს შეცვლის — შენ.','Six realms. Hundreds of monsters. One hero who will change everything — you.']),go:true}]}
function playPrologue(done){let i=0;const sl=proSlides();let el=document.getElementById('pro');if(el)el.remove();
 el=document.createElement('div');el.id='pro';el.style.backgroundImage="url('realms/field.webp')";document.body.appendChild(el);
 const fin=()=>{try{localStorage.setItem('ml_pro','1')}catch(e){}el.classList.remove('on');setTimeout(()=>{el.remove();done&&done()},500)};
 const draw=()=>{const c=sl[i];let hero='';if(c.who){try{const k=heroSprKey(0);hero=k?`<div class="pr-hero">${spi(k,150,'',150)}</div>`:''}catch(e){}}
  el.innerHTML=`<button class="pr-skip">${L2(['გამოტოვება','Skip'])}</button>${hero}${c.t?`<div class="pr-ttl">${c.t}</div>`:''}${c.who?`<div class="pr-who">${L2(['⚔️ რაინდი','⚔️ The Knight'])}</div>`:''}<div class="pr-txt">${c.x}</div><div class="pr-dots">${sl.map((_,j)=>`<i class="${j===i?'a':''}"></i>`).join('')}</div>${c.go?`<button class="btn pr-go">${L2(['დაიწყე ლეგენდა ⚔️','Begin the legend ⚔️'])}</button>`:`<div class="text-[11px] text-slate-400">${L2(['შეეხე გასაგრძელებლად','Tap to continue'])}</div>`}`;
  el.querySelector('.pr-skip').onclick=e=>{e.stopPropagation();fin()};const go=el.querySelector('.pr-go');if(go)go.onclick=e=>{e.stopPropagation();fin()}};
 el.onclick=()=>{if(sl[i].go)return;i++;draw()};
 draw();requestAnimationFrame(()=>el.classList.add('on'))}

function renderBoard(){
 if(!$('board'))return;$('board-tabs').innerHTML='';$('board-info').textContent='';
 const rows=[['🌊 რეკორდული ტალღა',S.highestWave],['🌊 მიმდინარე ტალღა',S.wave],['💀 მოკლული მონსტრები',S.kills],['🌌 სულები',S.souls],['🦸 გმირები',S.unlocked.length+'/'+HEROES.length],['🐾 ცხოველები',S.pets.length+'/'+PETS.length],['🎒 ნივთები',Object.keys(S.inv).length+'/'+ITEMS.length],['💎 უნიკალური',S.vault.length+'/'+VAULT.length]];
 $('board').innerHTML=rows.map(r=>`<div class="flex justify-between text-slate-300"><span>${r[0]}</span><b class="text-amber-400">${typeof r[1]==='number'?fmt(r[1]):r[1]}</b></div>`).join('')}
