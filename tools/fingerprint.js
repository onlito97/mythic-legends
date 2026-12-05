// Balance fingerprint: runs inside the game page and returns every number the game logic produces
// for a fixed set of saves. Any refactor must leave this output unchanged.
(() => {
  paused = true; const keepSave = save; save = function () {}; const keepToast = toast; toast = function () {}; const keepLog = log; log = function () {};
  const R = x => (typeof x === 'number' ? (isFinite(x) ? +x.toPrecision(10) : String(x)) : x);
  const SCEN = {
    fresh: {},
    early: { wave: 37, highestWave: 37, gold: 5e6, crystals: 120, levels: { 0: 40, 1: 1, 2: 1, 3: 1, 4: 1 },
      inv: { phoenix_sword: 30, phoenix_armor: 22, phoenix_helm: 18 }, equip: { 0: { weapon: { id: 'phoenix_sword' }, armor: { id: 'phoenix_armor' }, helmet: { id: 'phoenix_helm' } } },
      up: { hp: 5, mp: 3 }, pets: ['pet_eagle'], petLv: { pet_eagle: 12 } },
    mid: { realm: 2, wave: 340, highestWave: 410, gold: 1e40, crystals: 9000, souls: 420, ascends: 2, unlocked: [0, 1, 2, 3],
      levels: { 0: 300, 1: 250, 2: 220, 3: 120, 4: 1 }, inv: { guardian_axe: 140, titan_armor: 120, phoenix_sword: 200, storm_bow: 60 },
      equip: { 2: { weapon: { id: 'guardian_axe' }, armor: { id: 'titan_armor' } }, 0: { weapon: { id: 'phoenix_sword' } }, 3: { weapon: { id: 'storm_bow' } } },
      stars: { guardian_axe: 3, phoenix_sword: 5 }, pets: ['pet_eagle', 'pet_wolf', 'pet_dragon'], petLv: { pet_eagle: 30, pet_wolf: 25, pet_dragon: 20 }, petEvo: { pet_eagle: 1 },
      talents: { t_atk: 12, t_hp: 9, t_gold: 6, t_pet: 3, t_spell: 4 }, relics: { r_atk: 4, r_gold: 2, r_boss: 3, r_pet: 1 }, vault: ['ring', 'eye', 'scroll'], up: { hp: 20, mp: 12 } },
    late: { realm: 7, wave: 900, highestWave: 1200, gold: 1e120, crystals: 1e6, souls: 9000, ascends: 7, unlocked: [0, 1, 2, 3, 4],
      levels: { 0: 900, 1: 900, 2: 900, 3: 800, 4: 700 }, inv: { shadow_daggers: 500, shadow_vest: 480 }, equip: { 4: { weapon: { id: 'shadow_daggers' }, armor: { id: 'shadow_vest' } } },
      talents: { t_atk: 60, t_hp: 50, t_gold: 30, t_soul: 5 }, relics: { r_atk: 10, r_hp: 10, r_boss: 10 }, premium: ['dragon'], vault: ['ring', 'eye', 'scroll', 'chest'], soulRing: true, soulTrap: true }
  };
  const out = {};
  const WAVES = [1, 2, 4, 5, 9, 10, 25, 29, 30, 31, 40, 41, 50, 80, 81, 100, 150, 200, 333, 499, 500, 749, 750, 1000, 1500];
  for (const [name, o] of Object.entries(SCEN)) {
    S = sanitize(JSON.parse(JSON.stringify(o)));
    const r = {};
    r.stats = Object.fromEntries(Object.entries(stats()).map(([k, v]) => [k, R(v)]));
    r.goldMult = R(goldMult()); r.goldMultNoBoost = R(goldMult(false));
    r.heroStats = HEROES.map(h => Object.fromEntries(Object.entries(heroStats(h.id)).map(([k, v]) => [k, R(v)])));
    r.heroCost = HEROES.map(h => R(heroCost(h.id)));
    r.itemCost = ITEMS.map(it => R(typeof itemCost === 'function' ? itemCost(it) : 0));
    r.petCost = PETS.map(p => R(typeof petCost === 'function' ? petCost(p.id) : 0));
    r.champ = champId(); r.lead = leadId(); r.realmCap = REALM_CAP; r.rank = R(rankMul()); r.rp = R(rpMul());
    r.spellCost = R(spellCost()); r.rebMin = rebMin(); r.bossSouls = R(bossSouls()); r.sparks = R(sparksGain());
    r.waves = WAVES.map(w => [w, R(monHpAt(w, w % 5 == 0)), R(monAtkAt(w, w % 5 == 0)), R(bounty(w)), monType(w)[0], monType(w)[5], (bossAb(w) || [''])[0]]);
    r.talentCost = TALENTS.map(t => R(talentCost(t[0])));
    r.relicMul = ['atk', 'hp', 'def', 'gold', 'boss', 'mp', 'regen', 'spell', 'pet', 'tower'].map(k => R(relicMul(k)));
    const b = bestUpg(); r.bestUpg = b ? b.k : null;
    out[name] = r;
  }
  out.tables = { heroes: HEROES.map(h => [h.key, h.hp, h.atk, h.def, h.mp, h.regen, h.mreg, h.gr, h.cm, h.cg, h.gold, h.cry, h.req]), items: ITEMS.length, pets: PETS.length, realms: REALMS.length, lords: LORDS.length };
  save = keepSave; toast = keepToast; log = keepLog;
  return JSON.stringify(out);
})()
