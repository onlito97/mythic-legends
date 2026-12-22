// Whole-game pace: a greedy player from a new save through several realms, using the game's own formulas.
// Includes rebirths (souls from first-time boss kills), realm conquest + great rebirth (sparks -> talents),
// heroes bought with crystals (boss crystals only). Leaves out stars, relics, tower, raid, daily and wheel
// rewards, so the real game is a little faster than this. No animation time. Returns minutes per realm.
// Run in the game page: JSON.parse(await page.evaluate(<this file>)). Optional: window.SIM_HOURS, window.SIM_REALMS.
(() => {
  paused = true; const keep = [save, toast, log, ask, snd, ui]; save = toast = log = snd = ui = function () {};
  ask = (m, cb) => { try { cb && cb() } catch (e) { } };
  const H = window.SIM_HOURS || 400, RMAX = window.SIM_REALMS || 6, R0 = window.SIM_PRE ? 1 : 0;
  S = sanitize({}); S.tut = 1; S.rev = {}; S.starter = 99; if (window.SIM_PRE) window.SIM_PRE(); try { applyRealm() } catch (e) { }
  let t = 0, stuck = 0, deaths = 0, weakF = 1, weakN = 0, rebs = 0, rebsRealm = 0, lastRebT = -1e9, realmT0 = 0; const realms = [], miles = {};
  function buyNew() {
    for (const id of team()) for (const it of ITEMS) {
      if (it.cls !== HEROES[id].key && it.cls !== 'all') continue; if (S.inv[it.id]) continue;
      if (it.gold <= S.gold * .5 && (it.cry || 0) <= S.crystals) { S.gold -= it.gold; S.crystals -= (it.cry || 0); S.inv[it.id] = 1; const g = gear(id); if (!g[it.slot]) g[it.slot] = { id: it.id } }
    }
  }
  function heroes() { for (const id of HIDS) if (!S.unlocked.includes(id)) { try { if (S.crystals >= heroCry(id)) buyHero(id) } catch (e) { } } }
  function spend() { heroes(); buyNew(); for (let k = 0; k < 600; k++) { const b = bestUpg(); if (!b || b.cost > S.gold) break; S.gold -= b.cost; b.f() } }
  function talents() { // spend sparks: keep ATK and HP/DEF level, gold and pets when cheap
    for (let k = 0; k < 500; k++) {
      const opts = ['t_atk', 't_hp', 't_gold', 't_pet', 't_spell'].filter(id => { const T = TALENTS.find(x => x[0] === id); return tl(id) < T[4] && talentCost(id) <= S.sparks });
      if (!opts.length) break; opts.sort((a, b) => (tl(a) * 1.0 + talentCost(a)) - (tl(b) * 1.0 + talentCost(b)));
      const id = opts[0]; S.sparks -= talentCost(id); S.talents[id] = tl(id) + 1;
    }
  }
  while (t < H * 3600 && S.realm < RMAX) {
    const w = S.wave, boss = w % 5 == 0 || w >= REALM_CAP, s = stats(), m = monType(w), wk = weakN > 0 ? weakF : 1;
    const dps = s.atk * 1.1 * (m[5] === 'armor' ? .75 : 1), mh = monHpAt(w, boss) * revMul(revKey(w)) * wk, kt = Math.ceil(mh / dps);
    const ma = monAtkAt(w, boss) * revMul(revKey(w)) * (m[5] === 'fast' ? 1.6 : 1) * (wk < 1 ? Math.max(.3, wk) : 1), hit = Math.max(ma * .1, ma - s.def * .5), surv = s.maxHp / Math.max(1, hit - s.regen);
    // the game's rules: dying 3 times in a row on one wave weakens the next 5 monsters (x0.5, then x0.6 each time, down to x0.05)
    if (surv < kt && kt <= 45 && !(weakN > 0 && weakF <= .051)) {
      t += Math.min(surv, 45) + 2; deaths++;
      if (deaths >= 3) { deaths = 0; weakF = weakF >= 1 ? .5 : Math.max(.05, weakF * .6); weakN = 5 }
      spend(); continue;
    }
    if (kt > 45 || surv < kt) { weakN = 0; weakF = 1; deaths = 0;
      stuck++; const pw = Math.max(1, w - 1); let tt = 0;
      while (tt < 60) { const k = Math.ceil(monHpAt(pw, pw % 5 == 0) * revMul(revKey(pw)) / dps); if (k > 45) { if (S.wave > 1) S.wave--; break } tt += k + 1; S.gold += bounty(pw) * goldMult() * revMul(revKey(pw)); revAdd(revKey(pw)) }
      t += 60; spend();
      // rebirth when stuck long enough and it pays off (24 h cool-down after 1000 souls, as in the game)
      const cdOk = S.souls < rebLimit() || t - lastRebT >= rebCd() / 1000;
      if (stuck >= 15 && S.runSouls >= Math.max(3, S.souls * .2) && cdOk) { doRebirth(); rebs++; rebsRealm++; lastRebT = t; stuck = 0; S.rev = {}; spend() }
      continue;
    }
    stuck = 0; deaths = 0; if (weakN > 0 && --weakN === 0) weakF = 1; t += kt + 1; S.gold += bounty(w) * goldMult() * revMul(revKey(w)); revAdd(revKey(w));
    if (boss) { const first = w > S.soulWave; S.crystals += bossCry(w, first); if (first) { S.runSouls += bossSouls(); S.soulWave = w } }
    if (w >= REALM_CAP) {
      S.realmClear = true; const g = sparksGain();
      realms.push({ realm: S.realm, minutes: Math.round((t - realmT0) / 60), hours: +((t - realmT0) / 3600).toFixed(1), rebirths: rebsRealm, sparks: g, heroes: S.unlocked.length, cap: REALM_CAP });
      S.lastAsc = 0; ascend(); talents(); realmT0 = t; rebsRealm = 0; S.rev = {}; spend(); continue;
    }
    S.wave++; if (S.wave > S.highestWave) { S.highestWave = S.wave; if (S.wave % 25 == 0) miles[S.wave] = +(t / 3600).toFixed(1) } spend();
  }
  const res = { realms, miles, totalHours: +(t / 3600).toFixed(1), stoppedAt: { realm: S.realm, wave: S.wave }, rebirths: rebs, talents: S.talents };
  [save, toast, log, ask, snd, ui] = keep;
  return JSON.stringify(res);
})()
