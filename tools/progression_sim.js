// Greedy 6-hour progression of a new player using the game's own formulas (no rebirth, no animation time).
// Used to see how balance changes move the pace. Returns milestones in minutes.
(() => {
  paused = true; const keep = [save, toast, log]; save = function () {}; toast = function () {}; log = function () {};
  S = sanitize({}); S.tut = 1; S.rev = {};
  const out = []; let t = 0, stuck = 0; const marks = [10, 25, 50, 75, 100, 125, 150, 200]; const seen = {};
  function buyNew() { for (const it of ITEMS) { if (it.cls !== HEROES[champId()].key || S.inv[it.id]) continue; if (it.gold <= S.gold && (it.cry || 0) <= S.crystals) { S.gold -= it.gold; S.crystals -= (it.cry || 0); S.inv[it.id] = 1; gear(champId())[it.slot] = { id: it.id } } } }
  function spend() { buyNew(); for (let k = 0; k < 400; k++) { const b = bestUpg(); if (!b || b.cost > S.gold) break; S.gold -= b.cost; b.f() } }
  while (t < 6 * 3600) {
    const w = S.wave, boss = w % 5 == 0, s = stats(), m = monType(w);
    const dps = s.atk * 1.1 * (m[5] === 'armor' ? .75 : 1), mh = monHpAt(w, boss) * revMul(revKey(w)), kt = Math.ceil(mh / dps);
    const ma = monAtkAt(w, boss) * revMul(revKey(w)) * (m[5] === 'fast' ? 1.6 : 1), hit = Math.max(ma * .1, ma - s.def * .5), surv = s.maxHp / Math.max(1, hit - s.regen);
    if (kt > 45 || surv < kt) { stuck++; const pw = Math.max(1, w - 1); let tt = 0; // farm the previous wave for a minute; every kill revives it +10%
      while (tt < 60) { const k = Math.ceil(monHpAt(pw, pw % 5 == 0) * revMul(revKey(pw)) / dps); if (k > 45) { if (S.wave > 1) S.wave--; break } tt += k + 1; S.gold += bounty(pw) * goldMult() * revMul(revKey(pw)); revAdd(revKey(pw)) }
      t += 60; spend(); continue }
    t += kt + 1; S.gold += bounty(w) * goldMult() * revMul(revKey(w)); revAdd(revKey(w)); if (boss) { S.crystals += w > S.soulWave ? 5 : 1; S.soulWave = Math.max(S.soulWave, w) }
    S.wave++; if (S.wave > S.highestWave) S.highestWave = S.wave;
    for (const mk of marks) if (S.wave >= mk && !(mk in seen)) { seen[mk] = 1; out.push([mk, +(t / 60).toFixed(1)]) }
    spend();
  }
  [save, toast, log] = keep;
  return JSON.stringify({ waveAfter6h: S.wave, minutesToWave: Object.fromEntries(out), stuckMinutes: stuck });
})()
