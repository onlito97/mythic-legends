/* Mythic Legends — wheel of fortune, audio, tutorial and prologue, stats board. Loaded in order by index.html; all files share one global scope. */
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
function tone(f,d,t='square',v=.15,at=0){
 if(!ac||!ugOk)return;const o=ac.createOscillator(),g=ac.createGain(),n=ac.currentTime+at;o.type=t;o.frequency.setValueAtTime(f,n);
 g.gain.setValueAtTime(vol*v,n);g.gain.exponentialRampToValueAtTime(.0001,n+d);o.connect(g);g.connect(ac.destination);o.start(n);o.stop(n+d)}
function vib(ms){if(muted)return;try{navigator.vibrate&&navigator.vibrate(ms)}catch(e){}}
let noiseBuf=null;
function noise(d,v=.12,at=0,f0=1800,f1=300){if(!ac||!ugOk)return;if(!noiseBuf){noiseBuf=ac.createBuffer(1,ac.sampleRate*.6,ac.sampleRate);const c=noiseBuf.getChannelData(0);for(let i=0;i<c.length;i++)c[i]=Math.random()*2-1}
 const n=ac.currentTime+at,src=ac.createBufferSource(),fl=ac.createBiquadFilter(),g=ac.createGain();src.buffer=noiseBuf;fl.type='bandpass';fl.frequency.setValueAtTime(f0,n);fl.frequency.exponentialRampToValueAtTime(f1,n+d);fl.Q.value=1.2;
 g.gain.setValueAtTime(vol*v,n);g.gain.exponentialRampToValueAtTime(.0001,n+d);src.connect(fl);fl.connect(g);g.connect(ac.destination);src.start(n);src.stop(n+d)}
function sweep(f0,f1,d,t='sawtooth',v=.12,at=0){if(!ac||!ugOk)return;const o=ac.createOscillator(),g=ac.createGain(),n=ac.currentTime+at;o.type=t;o.frequency.setValueAtTime(f0,n);o.frequency.exponentialRampToValueAtTime(f1,n+d);g.gain.setValueAtTime(vol*v,n);g.gain.exponentialRampToValueAtTime(.0001,n+d);o.connect(g);g.connect(ac.destination);o.start(n);o.stop(n+d)}
let sndLast={};
function snd(t){
 if(muted||!ac||!ugOk)return;resume();const now=performance.now();if(sndLast[t]&&now-sndLast[t]<55)return;sndLast[t]=now;
 if(t==='hit'){noise(.09,.13,0,2400,500);sweep(220,90,.09,'triangle',.09)}
 else if(t==='crit'){noise(.12,.16,0,3200,600);sweep(520,140,.14,'sawtooth',.08)}
 else if(t==='spell'){sweep(300,1200,.25,'sine',.12);tone(1600,.18,'triangle',.05,.08)}
 else if(t==='coin'){tone(988,.07,'square',.08);tone(1319,.12,'square',.08,.06)}
 else if(t==='level'){[523,659,784,1047].forEach((f,i)=>tone(f,.14,'triangle',.11,i*.07))}
 else if(t==='ach'){[523,659,784,1047,1319].forEach((f,i)=>tone(f,.2,'triangle',.1,i*.08));tone(1568,.4,'sine',.06,.42)}
 else if(t==='boss'){sweep(110,55,.7,'sawtooth',.14);noise(.6,.1,.05,400,120);tone(82,.6,'square',.05,.1)}
 else if(t==='die'){sweep(300,70,.3,'sawtooth',.11);noise(.25,.08,.05,900,150)}}
// FIX: ხმის პარამეტრები არ ინახებოდა; 0%-ზე დადუმების მოხსნა ჩუმ ხმას ტოვებდა
function audioUI(){const v=Math.round(vol*100);$('vol').textContent=v+'%';$('vol-range').value=v;$('mute').textContent=muted?'🔇':'🔊';$('bgm').textContent=bgmOn?'🎵 ON':'🎵 BGM'}
function setVol(v){vol=v/100;muted=v==0;audioUI();saveSettings()}
function toggleMute(){muted=!muted;if(!muted&&vol===0)vol=.5;audioUI();saveSettings()}
function toggleBGM(){
 bgmOn=!bgmOn;audioUI();resume();clearInterval(bgmTimer);saveSettings();
 if(bgmOn){let k=0;bgmTimer=setInterval(()=>{if(muted||document.hidden)return;const R=BGM_SC[S.realm%BGM_SC.length],ch=R[Math.floor(k/8)%R.length],st=k%8;
  if(st===0){tone(ch[0]/2,1.9,'triangle',.05);tone(ch[0]/4,1.9,'sine',.05)}
  tone(ch[[0,1,2,1,0,2,1,2][st]],.32,'triangle',.045);if(st%4===2)tone(ch[2]*2,.2,'sine',.02,.12);k++},300)}}
const BGM_SC=[[[262,330,392],[220,262,330],[175,220,262],[196,247,294]],[[220,262,330],[196,247,294],[175,220,262],[165,196,247]],[[147,175,220],[139,165,208],[131,156,196],[147,175,220]],[[294,370,440],[247,294,370],[220,277,330],[262,330,392]],[[131,156,196],[123,147,185],[117,139,175],[110,131,165]],[[349,440,523],[294,370,440],[262,330,392],[330,415,494]]];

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
  {t:L2(['მითიური ლეგენდები','Mythic Legends']),x:L2(['ძველი მაგიური ენერგია დაიმსხვრა. მშვიდ ველებზე მონსტრები გამოჩნდნენ.','The ancient magic has shattered. Monsters have appeared on the quiet fields.'])},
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
