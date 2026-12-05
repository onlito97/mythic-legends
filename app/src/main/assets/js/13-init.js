/* Mythic Legends — Android back button, start-up, keyboard, service worker. Loaded in order by index.html; all files share one global scope. */
/* Android back button (called from MainActivity) */
window.appBack=function(){
 for(const id of ['ask','art-modal','map-modal','raid-modal','info','tut','daily-modal','quest-modal','tower-modal','slot-modal','wheel-modal']){const e=$(id);if(e&&!e.classList.contains('hidden')){if(id==='slot-modal')closeSlot();else if(id==='wheel-modal'){if(spinning)return true;closeWheel()}else if(id==='tower-modal'&&typeof towerBusy!=='undefined'&&towerBusy)return true;else e.classList.add('hidden');return true}}
 if($('tab-battle').classList.contains('hidden')){tab('battle');return true}
 save();return false};
/* Init */
window.onload=()=>{
 load();initAudio();initWheel();applyRealm();
 $('nav').innerHTML=NAV.map(n=>`<button data-t="${n[0]}" onclick="tab('${n[0]}')" class="nb relative flex flex-col items-center py-1.5 text-slate-400"><span class="text-lg">${n[1]}</span><span class="text-[9px] font-bold">${n[2]}</span></button>`).join('');
 applyLang();
 ['pointerdown','touchend','click'].forEach(e=>document.addEventListener(e,resume));
 const now0=Date.now();if(S.lastSpin>now0)S.lastSpin=now0;if(S.lastSeen>now0)S.lastSeen=now0;S.boostUntil=Math.min(S.boostUntil||0,now0+AD_BOOST_MS+2*3600e3);S.atkBoostUntil=Math.min(S.atkBoostUntil||0,now0+AD_BOOST_MS);S.adFreeUntil=Math.min(S.adFreeUntil||0,now0+30*864e5);
 const away=(Date.now()-(S.lastSeen||Date.now()))/1000;
 startBattle();tab('battle');subTab('shop');pauseUI();audioUI();
 offlineReward(away);
 if(bgmPending){const once=()=>{if(!bgmOn)toggleBGM();document.removeEventListener('pointerdown',once)};document.addEventListener('pointerdown',once)}
 ui();refreshBoost();if(!S.tut){if(S.kills>20)S.tut=1;else openTut()}setTimeout(maybeDaily,1500);setInterval(tick,1000);setInterval(()=>{if(document.hidden)return;save()},5000);
 document.addEventListener('visibilitychange',()=>{if(document.hidden){hiddenAt=Date.now();save()}else if(hiddenAt){const a=(Date.now()-hiddenAt)/1000;hiddenAt=0;offlineReward(a);ui();setTimeout(maybeDaily,800)}});
 window.addEventListener('pagehide',save);
 // NEW: კლავიატურა — Space/Enter: შეტევა, Q: დარტყმა, P: პაუზა, 1–6: ჩანართები
 document.addEventListener('keydown',e=>{if(e.target.tagName==='INPUT'||e.repeat&&e.code!=='Space')return;
  if(e.code==='Space'){e.preventDefault();manualAttack()}else if(e.key==='q'||e.key==='Q'||e.key==='ქ')castSpell();else if(e.key==='p'||e.key==='P'||e.key==='პ')togglePause();
  else if(e.key>='1'&&e.key<='6')tab(NAV[+e.key-1][0]);else if(e.key==='Escape'){['info','ask','tut','daily-modal'].forEach(i=>$(i).classList.add('hidden'));closeSlot();closeWheel()}else if(e.key==='m'||e.key==='M'||e.key==='მ')cycleMul()});
 setTimeout(()=>{$('splash').style.opacity=0;setTimeout(()=>$('splash').classList.add('hidden'),400)},250)};

// PWA: ოფლაინ ქეში მხოლოდ HTTPS ჰოსტინგზე (Android აპის WebView-ში არ ირთვება)
if('serviceWorker' in navigator&&(location.protocol==='https:'||location.hostname==='localhost')){window.addEventListener('load',()=>navigator.serviceWorker.register('./sw.js').catch(()=>{}))}
