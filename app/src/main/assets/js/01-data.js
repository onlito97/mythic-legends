/* Mythic Legends — game data: heroes, pets, monsters, items, sets, realms, talents, relics, events, icons, achievements. Loaded in order by index.html; all files share one global scope. */
/* v123: base HP/ATK/DEF/regen of every hero cut ×10 (the game was far too easy: 7 realms in 4 days); v126: all heroes but the knight cut ×10 again; v129: all heroes (and so their pets) ÷3 */
const HEROES=[
{id:0,key:'knight',name:'ფენიქსის რაინდი',avatar:'🧙‍♂️',hp:266.67,atk:32,def:21.33,mp:800,regen:0.53,mreg:12,gr:0.125,cm:1,cg:1.1485,spell:2.5,gold:0,cry:0,req:1,desc:'ბალანსირებული მებრძოლი, სწრაფად ვითარდება.'},
{id:1,key:'oracle',name:'ასტრალური ორაკული',avatar:'🧝‍♀️',hp:400,atk:96,def:64,mp:12000,regen:0.8,mreg:180,gr:0.15,cm:30,cg:1.1872,spell:3.5,gold:25000,cry:15,req:12,desc:'მაღალი შეტევა და მანა, ძლიერი დარტყმა.'},
{id:2,key:'guardian',name:'ქვესკნელის მცველი',avatar:'🧛‍♂️',hp:833.33,atk:100,def:66.67,mp:20000,regen:16.67,mreg:3000,gr:0.25,cm:190,cg:1.2728,spell:3,gold:1500000,cry:40,req:25,desc:'უძლიერესი დაცვა და სიცოცხლე.'},
{id:3,key:'hunter',name:'ქარიშხლის მონადირე',avatar:'🦸‍♂️',hp:833.33,atk:200,def:66.67,mp:60000,regen:16.67,mreg:9000,gr:0.275,cm:1500,cg:1.2976,spell:4.5,gold:50000000,cry:200,req:40,realm:1,desc:'ელვისებური შეტევა: გუნდის უძლიერესი დარტყმა.'},
{id:4,key:'assassin',name:'ჩრდილის მკვლელი',avatar:'🎭',hp:5000,atk:2000,def:500,mp:300000,regen:100,mreg:50000,gr:0.3,cm:15000,cg:1.3225,spell:5,gold:5000000000,cry:400,req:60,realm:2,desc:'ჩრდილიდან ამოსული სასიკვდილო დარტყმები.'}];
const PETS=[
{id:'pet_eagle',hero:0,name:'ასტრალური ქორი',icon:'🦅',atk:10,def:5,gr:0.18,cg:1.4,max:30,cm:1,gold:300,cry:10},
{id:'pet_wolf',hero:1,name:'ყინულის მგელი',icon:'🐺',atk:25,def:15,gr:0.16,cg:1.5,max:30,cm:2,gold:1500,cry:30},
{id:'pet_dragon',hero:2,name:'მინი დრაკონი',icon:'🐉',atk:50,def:30,gr:0.16,cg:1.75,max:30,cm:4,gold:5000,cry:100},
{id:'pet_panther',hero:3,name:'ელვის ავაზა',icon:'🐆',atk:80,def:40,gr:0.16,cg:1.8,max:30,cm:8,gold:50000,cry:200},
{id:'pet_raven',hero:4,name:'ჩრდილის ყვავი',icon:'🐦',atk:160,def:60,gr:0.16,cg:1.85,max:30,cm:30,gold:500000000,cry:400}];
const MONSTERS=[
['მიმიკი','📦',1,.9,1,'gold','ხარბი','იძლევა +25% ოქროს'],
['ბასრფრთა','🦅',1,1,1,'fast','სწრაფი','შეტევა ×1.6'],
['ჭაობის არსება','🐸',1.2,1,1,'regen','რეგენერაცია','წამში აღიდგენს 3% HP-ს'],
['ტვინთმწოველი','🧠',1,1,1,'drain','მზერა','წამში წაართმევს 5% მანას'],
['მინოტავრი','🐂',1.3,1.1,1,'armor','ჯავშანი','იღებს 25%-ით ნაკლებ ზიანს'],
['ტყის ყაჩაღი','🎭',1.1,1.1,1,'crit','კრიტი','20% შანსით ორმაგი დარტყმა'],
['კრაზანების დედოფალი','🐝',1,1.2,1,'pierce','გახვრეტა','უგულებელყოფს DEF-ის 50%-ს'],
['აჩრდილი ქიმერა','🦁',1.5,1.2,1.2,'breath','ცეცხლის სუნთქვა','ყოველი მე-5 დარტყმა ×3']];
// NEW: ყოველ 40 ტალღაზე მონსტრების ნაკრები იცვლება (1–40 ძველი, 41–80 ახალი, 81–120 ძველი…)
const MONSTERS_B=[
['ქიმერა','🐇',1,.9,1,'gold','ხარბი','იძლევა +25% ოქროს'],
['ჰიდრა','🦟',1,1,1,'fast','სწრაფი','შეტევა ×1.6'],
['რკინისქერქა ხე','🌳',1.2,1,1,'regen','რეგენერაცია','წამში აღიდგენს 3% HP-ს'],
['ტყის სული','🌿',1,1,1,'drain','მზერა','წამში წაართმევს 5% მანას'],
['სკარაბეების ლორდი','🪲',1.3,1.1,1,'armor','ჯავშანი','იღებს 25%-ით ნაკლებ ზიანს'],
['ჩრდილის ფანტომი','👤',1.1,1.1,1,'crit','კრიტი','20% შანსით ორმაგი დარტყმა'],
['ხვლიკი მეომარი','🦎',1,1.2,1,'pierce','გახვრეტა','უგულებელყოფს DEF-ის 50%-ს'],
['სოკო-მონსტრი','🍄',1.5,1.2,1.2,'breath','ცეცხლის სუნთქვა','ყოველი მე-5 დარტყმა ×3']];
// v20: ყოველ სამყაროს თავისი მონსტრები (უნარების რიგი იგივეა: ხარბი, სწრაფი, რეგენერაცია, მზერა, ჯავშანი, კრიტი, გახვრეტა, სუნთქვა)
const MK=(list)=>list.map(([n,i],k)=>[n,i,...MONSTERS[k].slice(2)]);
const REALM_MON=[null,
 MK([['ფერია-დრაკონი','🧚'],['გორგონა','🏹'],['ბოროტი ენტი','🌳'],['ობობა-დედოფალი','🕷️'],['ბუ-დათვი','🐗'],['ჭაობის ურჩხული','🧙‍♀️'],['უფსკრულის ურჩხული','🐙'],['ტყის მცველი','🌳']]),
 MK([['ცეცხლის იმპი','😈'],['ლავის ძაღლი','🐕‍🦺'],['ქვიშის ვეშაპი','🐍'],['მაგმის ეშმაკი','🔥'],['მაგმის გოლემი','🗿'],['ცეცხლის ფრინველი','🦤'],['ოქროს ხოჭო-რაინდი','🛡️'],['ლავის ხვლიკი','🦎']]),
 MK([['ყინულის პინგვინი','🐧'],['ყინულის კრისტალის მგელი','🐆'],['ვენდიგო','🦌'],['კრისტალის მხოხავი','🦀'],['იეტი','🦍'],['ყინულის ჯადოქარი','🧙'],['ყინულის მშვილდოსანი','🏹'],['ყინულის დრაკონი','🐉']]),
 MK([['ქვესკნელის იმპი','😈'],['ჯოჯოხეთის ძაღლი','🐕'],['ზომბი','🧟'],['სულების მომკელი','💀'],['ხორცის გოლემი','🧟'],['შხამიანი მუტანტი','☣️'],['ობსიდიანის გოლემი','🗿'],['ჯოჯოხეთის ეშმაკი','👹']]),
 MK([['ქარიშხლის გარგოილი','🧚'],['ვარსკვლავური ბუ','🦅'],['ცის ვეშაპი','🐳'],['ჰარპია','🦅'],['მექანიკური ხვლიკი','🤖'],['გრიფონი','🦅'],['მექანიკური ურჩხული','🏹'],['ციური დრაკონი','🐉']])];
const monType=w=>{const rm=REALM_MON[S.realm%REALM_MON.length];if(rm)return rm[(w-1)%8];/* v122: სხვა სამყაროს მონსტრები აღარ ერევა */return ((Math.floor((w-1)/40)+S.realm)%2?MONSTERS_B:MONSTERS)[(w-1)%8]};
/* BALANCE v10: თითო სლოტში 3 ნივთი (1 თითო გმირზე), სტატები გმირის კლასის მიხედვით, ×2 (v10) */
const ITEM_MAX=99999; // items have no level cap (v19)
const ITEMS=[
{id:'phoenix_sword',name:'ტიტანის ურო',icon:'🔨',slot:'weapon',cls:'knight',atk:160,hp:200,gold:100,cry:0,max:ITEM_MAX,gr:0.125,cg:1.1485},
{id:'phoenix_armor',name:'ფენიქსის აბჯარი',icon:'🛡️',slot:'armor',cls:'knight',atk:48,def:80,hp:600,gold:120,cry:0,max:ITEM_MAX,gr:0.125,cg:1.1485},
{id:'astral_wand',name:'ასტრალური კვერთხი',icon:'🔮',slot:'weapon',cls:'oracle',atk:4800,hp:3000,mp:4800,gold:1500,cry:5,max:ITEM_MAX,gr:0.15,cg:1.1872},
{id:'astral_mantle',name:'ვარსკვლავური მანტია',icon:'🧥',slot:'armor',cls:'oracle',def:1200,hp:9000,mp:4800,gold:1800,cry:5,max:ITEM_MAX,gr:0.15,cg:1.1872},
{id:'guardian_axe',name:'მძიმე ცული',icon:'🪓',slot:'weapon',cls:'guardian',atk:10000,hp:60000,gold:12000,cry:15,max:ITEM_MAX,gr:0.25,cg:1.2952},
{id:'titan_armor',name:'ტიტანის აბჯარი',icon:'🛡️',slot:'armor',cls:'guardian',def:16000,hp:150000,gold:15000,cry:15,max:ITEM_MAX,gr:0.25,cg:1.2952},
{id:'phoenix_helm',name:'ფენიქსის ჩაფხუტი',icon:'⛑️',slot:'helmet',cls:'knight',atk:48,def:40,hp:480,gold:90,cry:0,max:ITEM_MAX,gr:0.125,cg:1.1485},
{id:'astral_hood',name:'ასტრალური ქუდი',icon:'🧙',slot:'helmet',cls:'oracle',def:600,hp:7200,mp:4800,gold:1300,cry:3,max:ITEM_MAX,gr:0.15,cg:1.1872},
{id:'guardian_helm',name:'მცველის მუზარადი',icon:'⛑️',slot:'helmet',cls:'guardian',def:8000,hp:120000,gold:10000,cry:10,max:ITEM_MAX,gr:0.25,cg:1.2952},
{id:'phoenix_gloves',name:'ფენიქსის ხელთათმანი',icon:'🧤',slot:'gloves',cls:'knight',atk:96,def:32,gold:80,cry:0,max:ITEM_MAX,gr:0.125,cg:1.1485},
{id:'astral_gloves',name:'ასტრალური ხელთათმანი',icon:'🧤',slot:'gloves',cls:'oracle',atk:2880,def:480,mp:4800,gold:1200,cry:3,max:ITEM_MAX,gr:0.15,cg:1.1872},
{id:'titan_gauntlet',name:'ტიტანის მკლავსაკრავი',icon:'🥊',slot:'gloves',cls:'guardian',atk:6000,def:6400,hp:60000,gold:9000,cry:10,max:ITEM_MAX,gr:0.25,cg:1.2952},
{id:'phoenix_boots',name:'ფენიქსის ჩექმა',icon:'🥾',slot:'boots',cls:'knight',atk:48,def:32,hp:400,gold:85,cry:0,max:ITEM_MAX,gr:0.125,cg:1.1485},
{id:'astral_slippers',name:'ასტრალური ფეხსაცმელი',icon:'👟',slot:'boots',cls:'oracle',def:480,hp:6000,mp:4800,gold:1100,cry:3,max:ITEM_MAX,gr:0.15,cg:1.1872},
{id:'titan_greaves',name:'ტიტანის კოჭსაცმელი',icon:'🥾',slot:'boots',cls:'guardian',def:6400,hp:100000,gold:9500,cry:10,max:ITEM_MAX,gr:0.25,cg:1.2952},
{id:'phoenix_amulet',name:'ფენიქსის ამულეტი',icon:'📿',slot:'amulet',cls:'knight',atk:80,hp:400,gold:130,cry:0,max:ITEM_MAX,gr:0.125,cg:1.1485},
{id:'phoenix_ring',name:'ფენიქსის ბეჭედი',icon:'💍',slot:'ring',cls:'knight',atk:104,def:20,gold:115,cry:0,max:ITEM_MAX,gr:0.125,cg:1.1485},
{id:'phoenix_belt',name:'ფენიქსის სარტყელი',icon:'🎗️',slot:'belt',cls:'knight',atk:48,def:40,hp:520,gold:105,cry:0,max:ITEM_MAX,gr:0.125,cg:1.1485},
{id:'astral_amulet',name:'ასტრალური მედალიონი',icon:'📿',slot:'amulet',cls:'oracle',atk:2400,hp:6000,mp:8000,gold:1400,cry:4,max:ITEM_MAX,gr:0.15,cg:1.1872},
{id:'astral_ring',name:'ვარსკვლავური ბეჭედი',icon:'💍',slot:'ring',cls:'oracle',atk:3120,def:300,mp:6400,gold:1300,cry:3,max:ITEM_MAX,gr:0.15,cg:1.1872},
{id:'astral_belt',name:'ასტრალური სარტყელი',icon:'🎗️',slot:'belt',cls:'oracle',def:600,hp:7800,mp:4800,gold:1150,cry:3,max:ITEM_MAX,gr:0.15,cg:1.1872},
{id:'titan_amulet',name:'ტიტანის გულსაკიდი',icon:'📿',slot:'amulet',cls:'guardian',atk:5000,hp:100000,gold:11000,cry:12,max:ITEM_MAX,gr:0.25,cg:1.2952},
{id:'titan_ring',name:'ტიტანის ბეჭედი',icon:'💍',slot:'ring',cls:'guardian',atk:6500,def:4000,hp:60000,gold:10000,cry:10,max:ITEM_MAX,gr:0.25,cg:1.2952},
{id:'titan_belt',name:'ტიტანის სარტყელი',icon:'🎗️',slot:'belt',cls:'guardian',def:8000,hp:130000,gold:10500,cry:10,max:ITEM_MAX,gr:0.25,cg:1.2952},
{id:'storm_bow',name:'ქარიშხლის მშვილდი',icon:'🏹',slot:'weapon',cls:'hunter',atk:140000,hp:150000,gold:200000,cry:45,max:ITEM_MAX,gr:0.275,cg:1.32},
{id:'storm_armor',name:'ქარიშხლის აბჯარი',icon:'🧥',slot:'armor',cls:'hunter',atk:42000,def:50000,hp:450000,gold:180000,cry:40,max:ITEM_MAX,gr:0.275,cg:1.32},
{id:'storm_hood',name:'ქარიშხლის კაპიუშონი',icon:'🎭',slot:'helmet',cls:'hunter',atk:42000,def:25000,hp:360000,gold:150000,cry:35,max:ITEM_MAX,gr:0.275,cg:1.32},
{id:'storm_gloves',name:'ქარიშხლის ხელთათმანი',icon:'🧤',slot:'gloves',cls:'hunter',atk:84000,def:20000,gold:140000,cry:35,max:ITEM_MAX,gr:0.275,cg:1.32},
{id:'storm_boots',name:'ქარიშხლის ჩექმები',icon:'👢',slot:'boots',cls:'hunter',atk:42000,def:20000,hp:300000,gold:140000,cry:35,max:ITEM_MAX,gr:0.275,cg:1.32},
{id:'storm_amulet',name:'ქარიშხლის ამულეტი',icon:'📿',slot:'amulet',cls:'hunter',atk:70000,hp:300000,mp:100000,gold:160000,cry:40,max:ITEM_MAX,gr:0.275,cg:1.32},
{id:'storm_ring',name:'ქარიშხლის ბეჭედი',icon:'💍',slot:'ring',cls:'hunter',atk:91000,def:12500,mp:80000,gold:150000,cry:35,max:ITEM_MAX,gr:0.275,cg:1.32},
{id:'storm_belt',name:'ქარიშხლის ქამარი',icon:'🎗️',slot:'belt',cls:'hunter',atk:42000,def:25000,hp:390000,gold:150000,cry:35,max:ITEM_MAX,gr:0.275,cg:1.32},
{id:'shadow_daggers',name:'ჩრდილის ტყუპი ხანჯლები',icon:'🗡️',slot:'weapon',cls:'assassin',atk:900000,hp:900000,gold:2000000,cry:60,max:ITEM_MAX,gr:0.3,cg:1.3447},
{id:'shadow_vest',name:'ჩრდილის ჟილეტი',icon:'🦺',slot:'armor',cls:'assassin',atk:250000,def:300000,hp:2700000,gold:1800000,cry:55,max:ITEM_MAX,gr:0.3,cg:1.3447},
{id:'shadow_hood',name:'ჩრდილის ნიღაბი',icon:'🎭',slot:'helmet',cls:'assassin',atk:250000,def:150000,hp:2200000,gold:1500000,cry:50,max:ITEM_MAX,gr:0.3,cg:1.3447},
{id:'shadow_bracers',name:'მკვლელის სამაჯურები',icon:'🧤',slot:'gloves',cls:'assassin',atk:500000,def:120000,gold:1400000,cry:50,max:ITEM_MAX,gr:0.3,cg:1.3447},
{id:'shadow_boots',name:'უხმო ჩექმები',icon:'👢',slot:'boots',cls:'assassin',atk:250000,def:120000,hp:1800000,gold:1400000,cry:50,max:ITEM_MAX,gr:0.3,cg:1.3447},
{id:'shadow_amulet',name:'სისხლის ამულეტი',icon:'📿',slot:'amulet',cls:'assassin',atk:420000,hp:1800000,mp:600000,gold:1600000,cry:55,max:ITEM_MAX,gr:0.3,cg:1.3447},
{id:'shadow_ring',name:'შხამის ბეჭედი',icon:'💍',slot:'ring',cls:'assassin',atk:550000,def:75000,mp:480000,gold:1500000,cry:50,max:ITEM_MAX,gr:0.3,cg:1.3447},
{id:'shadow_belt',name:'შხამის ქამარი',icon:'🎗️',slot:'belt',cls:'assassin',atk:250000,def:150000,hp:2300000,gold:1500000,cry:50,max:ITEM_MAX,gr:0.3,cg:1.3447}];
const PRIZES=[['gold',20,'💰'],['crystals',10,'💎'],['gold',60,'💰'],['crystals',20,'💎'],['gold',150,'💰'],['crystals',35,'💎'],['gold',400,'💰'],['crystals',60,'💎']];
const WHEEL_W=[26,14,18,4,12,8,6,2];let wheelUnit=15;
const prizeAmt=p=>p[0]==='gold'?p[1]*wheelUnit:p[1];
// BALANCE: კრისტალების მაღაზია. [id, ხატულა, სახელი, აღწერა, ფასი 💎]; ეფექტის სიძლიერე VV-შია (%)
const VV={ring:100,eye:100,scroll:100,orb:100,glass:100,feather:100,totem:100,chest:100};
const VAULT=[['ring','💍','დრაკონის ბეჭედი','+100% გუნდის ATK',150],['eye','🧿','ბედისწერის თვალი','+100% გუნდის DEF და HP',150],['scroll','📜','ოქროს გრაგნილი','+100% ოქრო ყველა მონსტრზე',200],['orb','🔮','მანას სფერო','+100% მაქს. MP და მანის აღდგენა',100],['glass','⏳','დროის საათი','+100% ოფლაინ ოქრო',120],['feather','🕊️','ფენიქსის ბუმბული','ერთხელ აცოცხლებს გუნდს ბრძოლაში (100% HP)',250],['totem','🗿','ბერსერკის ტოტემი','+100% 🔥 დარტყმის ზიანი',150],['chest','🧰','ბოსის სკივრი','+100% კრისტალი ბოსებისგან',250]];
const vmul=id=>S.vault.includes(id)?1+VV[id]/100:1;
const SLOTS=[['helmet','⛑️','ჩაფხუტი'],['gloves','🧤','ხელთათმანი'],['armor','🦺','ჯავშანი'],['boots','🥾','ფეხსაცმელი'],['weapon','🗡️','იარაღი'],['amulet','📿','სამკაული'],['ring','💍','ბეჭედი'],['belt','🎗️','ქამარი']];
const RAR=[['ჩვეულებრივი','text-slate-300'],['იშვიათი','text-sky-400'],['ეპიკური','text-purple-400'],['ლეგენდარული','text-amber-400']];
// FIX: ძველი ფორმულა it.max-ზე იყო მიბმული (20–30), ამიტომ ყველა ნივთი „ჩვეულებრივი“ გამოდიოდა
const rarIdx=it=>it.gold<500?0:it.gold<5000?1:it.gold<20000?2:3;
const SETS=[
{n:'ფენიქსის სეტი',i:'🔥',p:['phoenix_sword','phoenix_armor','phoenix_helm','phoenix_gloves','phoenix_boots','phoenix_amulet','phoenix_ring','phoenix_belt'],t:[[2,{atk:10}],[4,{def:15,hp:15}],[6,{atk:25,hp:25}],[8,{atk:40,def:30,hp:30}]]},
{n:'ასტრალური სეტი',i:'✨',p:['astral_wand','astral_mantle','astral_hood','astral_gloves','astral_slippers','astral_amulet','astral_ring','astral_belt'],t:[[2,{mp:20}],[4,{atk:30,mp:30}],[6,{atk:50,mp:50}],[8,{atk:80,def:60,mp:60}]]},
{n:'ტიტანის სეტი',i:'🛡️',p:['guardian_axe','titan_armor','guardian_helm','titan_gauntlet','titan_greaves','titan_amulet','titan_ring','titan_belt'],t:[[2,{def:40}],[4,{def:60,hp:60}],[6,{def:100,hp:100}],[8,{atk:160,def:120,hp:120}]]},
{n:'ქარიშხლის სეტი',i:'⚡',p:['storm_bow','storm_armor','storm_hood','storm_gloves','storm_boots','storm_amulet','storm_ring','storm_belt'],t:[[2,{atk:80}],[4,{atk:120,hp:120}],[6,{atk:200,hp:200}],[8,{atk:320,def:240,hp:240}]]},
{n:'ჩრდილის სეტი',i:'🌑',p:['shadow_daggers','shadow_vest','shadow_hood','shadow_bracers','shadow_boots','shadow_amulet','shadow_ring','shadow_belt'],t:[[2,{atk:120}],[4,{atk:180,hp:180}],[6,{atk:300,hp:300}],[8,{atk:480,def:360,hp:360}]]}];
const HIDS=HEROES.map(h=>h.id);
/* v38: ⚔️ სტიქიები — ყოველ სამყაროს აქვს სისუსტე, შესაბამისი გმირი +50% ATK */
const EL={fire:['🔥','ცეცხლი'],light:['✨','სინათლე'],earth:['⛰️','მიწა'],storm:['⚡','ქარიშხალი'],shadow:['🌑','ჩრდილი']};
const HERO_EL={knight:'fire',oracle:'light',guardian:'earth',hunter:'storm',assassin:'shadow'};
const REALM_WEAK=['fire','storm','earth','light','shadow','storm'],EL_BONUS=1.5;
const realmWeak=r=>REALM_WEAK[(((r==null?S.realm:r)%6)+6)%6];
const elMul=id=>HERO_EL[HEROES[id].key]===realmWeak()?EL_BONUS:1;
const elChip=h=>{const e=HERO_EL[h.key];if(!e)return '';const ld=h.key===sagaLead()?`<span class="inline-block px-1 rounded text-[9px] bg-amber-600/40 text-amber-100 mr-1">👑 ${LANG==='en'?'Realm hero':'სამყაროს გმირი'}</span>`:'';const w=e===realmWeak();return ld+`<span class="inline-block px-1 rounded text-[9px] ${w?'bg-emerald-600/40 text-emerald-200':'bg-slate-800 text-slate-300'}">${EL[e][0]} ${EL[e][1]}${w?' · +50%':''}</span>`};
function renderWeak(){const el=$('arena-weak');if(!el)return;const w=realmWeak(),hs=HEROES.filter(h=>HERO_EL[h.key]===w);
 el.innerHTML=`<span>🎯 სისუსტე:</span> <span>${EL[w][0]} ${EL[w][1]}</span> <span class="text-emerald-300">→ ${hs.map(h=>h.name).join(', ')} +50%</span>`}
/* ===== NEW v13: შეუზღუდავი თამაში ===== */
// 🌍 სამყაროები: ყოველ სამყაროში ტალღები 1-დან იწყება (მაქს. 500 + საბოლოო ბოსი). მონსტრები ×3, ოქრო ×1.5 ყოველ სამყაროზე.
const REALMS=[['მითიური ველი','🌄','#0f172a','#1e1b4b'],['ჯადოსნური ტყე','🌲','#052e16','#0f172a'],['ვულკანის მიწა','🌋','#450a0a','#1c1917'],['ყინულის სამეფო','❄️','#082f49','#0f172a'],['ქვესკნელი','🌑','#1e1b4b','#020617'],['ცის სამეფო','☁️','#1e3a8a','#0f172a']];
const REALM_HP=3,REALM_GOLD=1.5;
// v22: სამყაროს სიგრძე იზრდება: 1-ლი 500 ტალღა, შემდეგ ყოველ სამყაროში +250 (750, 1000, 1250), მაქს. 1500
const realmCap=r=>Math.min(1500,500+250*Math.max(0,Math.floor(+r||0)));
Object.defineProperty(window,'REALM_CAP',{get(){try{return realmCap(S.realm)}catch(e){return 500}}});
const ROMAN=n=>{if(!(n>=1&&n<4000))return String(n>=4000?Math.floor(n):'');const v=[[1000,'M'],[900,'CM'],[500,'D'],[400,'CD'],[100,'C'],[90,'XC'],[50,'L'],[40,'XL'],[10,'X'],[9,'IX'],[5,'V'],[4,'IV'],[1,'I']];let o='';for(const [k,r] of v)while(n>=k){o+=r;n-=k}return o};
const realmName=(r=S.realm)=>REALMS[r%REALMS.length][0]+(r>=REALMS.length?' '+ROMAN(Math.floor(r/REALMS.length)+1):'');
const realmIcon=(r=S.realm)=>REALMS[r%REALMS.length][1];
const realmHp=()=>Math.min(1e200,Math.pow(REALM_HP,S.realm)),realmHpW=w=>Math.min(1e200,Math.pow(REALM_HP,S.realm*Math.min(1,w/REALM_CAP))), // სირთულე თანდათან იზრდება: ტალღა 1-ზე ×1, ტალღა 500-ზე ×3^სამყარო (ახალი სამყაროს დასაწყისი ყოველთვის გასავლელია)
 realmGold=()=>Math.pow(REALM_GOLD,S.realm);
// 💠 ტალანტები (ღვთიური ნაპერწკლები). [id, icon, სახელი, აღწერა, მაქს. დონე, ფასი(დონე)]
const TALENTS=[['t_atk','⚔️','ომის ღმერთი','გუნდის ATK ×1.2 ყოველ დონეზე',999,l=>1+Math.floor(l/4)],['t_hp','❤️','უკვდავება','HP და DEF ×1.2 ყოველ დონეზე',999,l=>1+Math.floor(l/4)],
 ['t_gold','💰','მიდასის ხელი','ოქრო ×1.25 ყოველ დონეზე',30,l=>1+Math.floor(l/5)],['t_pet','🐾','მხეცების მეფე','ცხოველების სტატები +40% ყოველ დონეზე',25,l=>2+Math.floor(l/5)],
 ['t_spell','🔥','ცეცხლოვანი სული','🔥 დარტყმის ზიანი +50% ყოველ დონეზე',25,l=>1+Math.floor(l/5)],
 ['t_soul','🌌','სულების მწყემსი','+1 🌌 ყოველ ბრძოლაში დამარცხებულ ბოსზე',5,l=>10*(l+1)],['t_cd','⏳','დროის ოსტატი','აღორძინების ლოდინი −2 საათი',6,l=>8*(l+1)],['t_off','💤','ძილის ოსტატი','ოფლაინ შემოსავალი +4 საათი (მაქს. 24 სთ)',4,l=>3*(l+1)]];
const tl=id=>(S.talents&&S.talents[id])||0;
const talentCost=id=>{const t=TALENTS.find(x=>x[0]===id);return t[5](tl(id))};
// 💍 რელიქვიები: ბრძოლაში დამარცხებული ბოსიდან ცვივა (4%), კოშკიდან (15%). [id, icon, სახელი, სტატი, %/დონე]
const RELICS=[['r_atk','📯','ომის რქა','atk',10],['r_hp','🌱','სიცოცხლის თესლი','hp',10],['r_def','⛰️','კლდის ფარი','def',10],['r_gold','👑','მეფის გვირგვინი','gold',10],['r_boss','🗡️','ბოსების მკვლელი','boss',10],
 ['r_mp','💧','ვარსკვლავის ცრემლი','mp',10],['r_regen','🌿','სამკურნალო ბალახი','regen',15],['r_spell','🕊️','ფენიქსის ბუმბული','spell',15],['r_pet','🦷','მხეცის კბილი','pet',10],['r_tower','🗝️','კოშკის გასაღები','tower',20]];
const RELIC_MAX=10,RELIC_STAT={atk:'ATK',hp:'HP',def:'DEF',gold:'ოქრო',boss:'ზიანი ბოსებზე',mp:'MP',regen:'რეგენერაცია',spell:'🔥 დარტყმა',pet:'ცხოველები',tower:'კოშკის 💎'};
const rl=id=>(S.relics&&S.relics[id])||0;
const relicMul=st=>1+RELICS.filter(r=>r[3]===st).reduce((a,r)=>a+rl(r[0])*r[4],0)/100;
const relicCount=()=>RELICS.reduce((a,r)=>a+rl(r[0]),0);
function dropRelic(chance,src){if(Math.random()>=chance*(eventId()==='boss'?2:1)*(asc(10)?2:asc(3)?1.5:1))return '';const r=RELICS[Math.floor(Math.random()*RELICS.length)];
 if(rl(r[0])>=RELIC_MAX){if(src==='tower')return '';S.crystals+=50;return ` 💍→+50💎`}S.relics[r[0]]=rl(r[0])+1;vib([40,30,40]);toast(`💍 რელიქვია: ${r[1]} ${r[2]} Lv.${rl(r[0])}!`);return ` 💍${r[1]}`}
// 📅 კვირის ღონისძიებები (ორშაბათიდან კვირამდე, ყველასთვის ერთნაირი)
const EVENTS=[['gold','💰','ოქროს კვირა','×2 ოქრო მთელი კვირა'],['boss','👑','ბოსების შემოსევა','×2 რელიქვიის შანსი და +50% ზიანი ბოსებზე'],['souls','🌌','სულების კვირა','+1 🌌 ყოველ დამარცხებულ ბოსზე'],['tower','🏰','კოშკის კვირა','+2 ცდა კოშკში ყოველდღე']];
const weekNo=()=>Math.floor((Date.now()/864e5+3)/7);
const eventCur=()=>EVENTS[weekNo()%EVENTS.length],eventId=()=>eventCur()[0];
const eventDaysLeft=()=>7-Math.floor((Date.now()/864e5+3)%7);
// 👹 ბოსების უნარები (50-ე ტალღიდან)
const BOSS_AB=[['shield','🛡️','ფარი','პირველ 3 დარტყმას ბლოკავს'],['enrage','😡','გაბრაზება','10 წამის შემდეგ შეტევა ×2'],['reflect','🔁','სარკე','ყოველი დარტყმა გუნდს HP-ის 3%-ს აკლებს'],['heal','💚','აღდგენა','ერთხელ, 50%-ზე, 30% HP-ს აღიდგენს']];
// v16: ყოველი სამყაროს უნიკალური მბრძანებელი (500-ე ტალღა) საკუთარი მექანიკით
const LORDS=[['🐲','ტიამატი','heal2','💚','ორჯერ აღიდგენს სიცოცხლეს (50%-ზე და 25%-ზე)'],['🌳','უძველესი ენტი','regen','🌿','ყოველ წამში 3% სიცოცხლეს იბრუნებს'],['👿','ცეცხლის ტიტანი','enrage5','😡','5 წამის შემდეგ შეტევა ×2'],
 ['👸','ყინულის დედოფალი','shield6','🛡️','პირველ 6 დარტყმას ბლოკავს'],['💀','ჰადესი','reflect5','🔁','ყოველი დარტყმა გუნდს HP-ის 5%-ს აკლებს'],['🧞‍♂️','ზევსი','zap','🌩️','ყოველ 8 წამში ელვა გუნდს HP-ის 15%-ს აკლებს']];
const lordOf=(r=S.realm)=>LORDS[r%LORDS.length];
const bossAb=w=>w%5==0&&w>=50?BOSS_AB[(Math.floor(w/5)+S.realm)%BOSS_AB.length]:null;
// 🐉 ცხოველების ევოლუცია: 30-ე დონიდან, 💎-ით. სტატები ×2, დონის ლიმიტი არ აქვს
/* v128: pets have their own HP / ATK / DEF and level up like heroes, with no level cap. A pet's stats equal its hero's
   base stats, grow by the hero's growth rate per level, double after evolution (from Lv.30), and are ADDED to the hero's stats. */
const PET_EVO_MAX=1e9,PET_SHARE=1,petEvoCost=p=>500*(p.hero+1),isEvo=id=>!!(S.petEvo&&S.petEvo[id]),petMax=p=>1e9;
const petStats=(p,l)=>{const h=HEROES[p.hero],f=PET_SHARE*Math.pow(1+h.gr,(l||1)-1)*(isEvo(p.id)?2:1)*(1+.4*tl('t_pet'))*relicMul('pet'),c=v=>Math.min(1e300,Math.round(v*f));return {hp:c(h.hp),atk:c(h.atk),def:c(h.def)}};
// 🌟 დიდი აღორძინება
// 🌟 დიდი აღორძინების დონეები: წოდება, ბონუსი და ეტაპები
const ASC_RANKS=['—','🥉 ბრინჯაო','🥈 ვერცხლი','🥇 ოქრო','💎 პლატინა','🔷 ალმასი','🔮 მითიური','🌟 ლეგენდარული','👑 ღვთაებრივი'];
const ascRank=(n=S.ascends)=>n<ASC_RANKS.length?ASC_RANKS[n]:ASC_RANKS[ASC_RANKS.length-1]+' '+ROMAN(n-ASC_RANKS.length+2);
const ascMul=()=>1+.25*S.ascends; // ყოველი დონე: +25% ATK/HP/DEF და ოქრო
const ASC_MS=[[1,'🦸‍♂️ ქარიშხლის მონადირე და ⚡ სეტი'],[2,'🏰 +1 ცდა კოშკში ყოველდღე'],[3,'💍 რელიქვიის შანსი ×1.5'],[5,'⏳ აღორძინების ლოდინი −4 საათი'],[7,'🌌 +1 სული ყოველ ბოსზე'],[10,'💍 რელიქვიის შანსი ×2']];
const asc=n=>S.ascends>=n;
const ascLeft=()=>0; // great rebirth has no cooldown
const sparksGain=()=>!S.realmClear?0:Math.max(1,Math.floor((S.highestWave-150)/5)+Math.floor((S.souls+S.runSouls)/100));

/* v17: ნივთების საკუთარი ხატულები (SVG): ფორმა ნივთის ტიპით, ფერი სეტით. ემოჯი რჩება მხოლოდ ტექსტში */
const ICO_SHAPE={phoenix_sword:'sword',astral_wand:'wand',guardian_axe:'axe',storm_bow:'bow',phoenix_armor:'armor',astral_mantle:'robe',titan_armor:'plate',storm_armor:'vest',
 phoenix_helm:'helm',astral_hood:'hat',guardian_helm:'greathelm',storm_hood:'hood',phoenix_gloves:'glove',astral_gloves:'glove',titan_gauntlet:'gauntlet',storm_gloves:'glove',
 phoenix_boots:'boot',astral_slippers:'slipper',titan_greaves:'boot',storm_boots:'boot',phoenix_amulet:'amulet',astral_amulet:'amulet',titan_amulet:'amulet',storm_amulet:'amulet',
 phoenix_ring:'ring',astral_ring:'ring',titan_ring:'ring',storm_ring:'ring',phoenix_belt:'belt',astral_belt:'belt',titan_belt:'belt',storm_belt:'belt'};
const ICO_P={
 sword:'<path d="M36 5l7 0 0 7-20 20-7-7z" fill="url(#G)" stroke="#0008" stroke-width="1.5"/><path d="M14 27l7 7-3 3-7-7z" fill="#fbbf24" stroke="#0008"/><path d="M12 35l3 3-7 7-3-3z" fill="#78350f"/><circle cx="5.5" cy="42.5" r="3" fill="#fbbf24"/>',
 wand:'<path d="M9 43l22-22" stroke="#7c2d12" stroke-width="4" stroke-linecap="round"/><path d="M34 4l3 8 8 1-6 6 2 8-7-4-7 4 2-8-6-6 8-1z" fill="url(#G)" stroke="#0008"/><circle cx="34" cy="15" r="2.5" fill="#fff"/>',
 axe:'<path d="M12 44l20-28" stroke="#7c2d12" stroke-width="4" stroke-linecap="round"/><path d="M26 6c10 0 17 7 17 17-6-2-10-1-14 2l-9-9c3-4 4-7 6-10z" fill="url(#G)" stroke="#0008" stroke-width="1.5"/>',
 bow:'<path d="M12 4c18 6 18 34 0 40" fill="none" stroke="url(#G)" stroke-width="4" stroke-linecap="round"/><path d="M12 4v40" stroke="#e2e8f0" stroke-width="1.2"/><path d="M8 24h32" stroke="#a16207" stroke-width="2.5"/><path d="M40 24l-6-4v8z" fill="url(#G)"/><path d="M8 24l-3-3m3 3l-3 3" stroke="#e2e8f0" stroke-width="1.5"/>',
 armor:'<path d="M14 6h20l8 7-5 7v22H11V20l-5-7z" fill="url(#G)" stroke="#0008" stroke-width="1.5"/><path d="M19 6l5 8 5-8" fill="none" stroke="#0006" stroke-width="2"/><path d="M15 26h18M15 33h18" stroke="#0004" stroke-width="2"/>',
 plate:'<path d="M12 6h24l7 6-4 9v21H9V21l-4-9z" fill="url(#G)" stroke="#0008" stroke-width="1.8"/><circle cx="16" cy="13" r="3" fill="#fbbf24"/><circle cx="32" cy="13" r="3" fill="#fbbf24"/><path d="M24 18v22M14 28h20" stroke="#0005" stroke-width="2.5"/>',
 vest:'<path d="M15 6h18l7 8-3 28H11L8 14z" fill="url(#G)" stroke="#0008" stroke-width="1.5"/><path d="M20 6l4 10 4-10M24 16v26" fill="none" stroke="#0006" stroke-width="2"/><path d="M16 26l4 3-4 3" fill="none" stroke="#fef08a" stroke-width="2"/>',
 robe:'<path d="M17 5h14l4 6 7 31H6l7-31z" fill="url(#G)" stroke="#0008" stroke-width="1.5"/><path d="M20 5l4 7 4-7" fill="#fff4"/><path d="M12 27h24" stroke="#fbbf24" stroke-width="2.5"/><circle cx="24" cy="20" r="2" fill="#fff"/>',
 helm:'<path d="M8 30c0-13 7-21 16-21s16 8 16 21v8H8z" fill="url(#G)" stroke="#0008" stroke-width="1.5"/><path d="M14 26h20v6H14z" fill="#0007"/><path d="M24 9c2-5 7-6 11-4-3 1-6 3-7 6" fill="#ef4444"/>',
 greathelm:'<path d="M9 14c0-6 6-10 15-10s15 4 15 10v26H9z" fill="url(#G)" stroke="#0008" stroke-width="1.8"/><path d="M13 20h22v4H13zM22 24h4v12h-4z" fill="#0008"/><circle cx="12" cy="36" r="1.5" fill="#fbbf24"/><circle cx="36" cy="36" r="1.5" fill="#fbbf24"/>',
 hat:'<path d="M24 3l9 27H15z" fill="url(#G)" stroke="#0008" stroke-width="1.5"/><ellipse cx="24" cy="32" rx="19" ry="6" fill="url(#G)" stroke="#0008" stroke-width="1.5"/><path d="M25 13l1.5 3 3 .5-2 2 .5 3-3-1.5-3 1.5.5-3-2-2 3-.5z" fill="#fef08a"/>',
 hood:'<path d="M24 4c11 0 17 9 17 21v17H7V25C7 13 13 4 24 4z" fill="url(#G)" stroke="#0008" stroke-width="1.5"/><path d="M24 14c6 0 9 5 9 11v9H15v-9c0-6 3-11 9-11z" fill="#0009"/><circle cx="20" cy="25" r="1.5" fill="#fef08a"/><circle cx="28" cy="25" r="1.5" fill="#fef08a"/>',
 glove:'<path d="M14 42V20c0-2 4-2 4 0v-9c0-2 4-2 4 0v-3c0-2 4-2 4 0v3c0-2 4-2 4 0v12l3-4c2-2 5 0 4 2l-6 11v10z" fill="url(#G)" stroke="#0008" stroke-width="1.5"/><path d="M14 36h17" stroke="#0005" stroke-width="3"/>',
 gauntlet:'<path d="M12 43V18c0-3 5-3 5 0v-7c0-3 5-3 5 0v-2c0-3 5-3 5 0v2c0-3 5-3 5 0v13l3-3c2-2 5 0 4 3l-7 12v7z" fill="url(#G)" stroke="#0008" stroke-width="1.8"/><path d="M12 34h20M12 38h20" stroke="#0006" stroke-width="2"/><path d="M17 14v6M22 11v8M27 11v8" stroke="#fff5" stroke-width="1.5"/>',
 boot:'<path d="M14 5h13v22l12 6c4 2 4 9 0 9H11z" fill="url(#G)" stroke="#0008" stroke-width="1.5"/><path d="M11 37h30" stroke="#0007" stroke-width="3"/><path d="M14 11h13" stroke="#fff4" stroke-width="2"/>',
 slipper:'<path d="M6 32c3-8 10-10 18-10s16 4 18 10v6H6z" fill="url(#G)" stroke="#0008" stroke-width="1.5"/><path d="M34 22c3-4 7-4 9-2" fill="none" stroke="#fef08a" stroke-width="2"/><path d="M6 36h36" stroke="#0006" stroke-width="2.5"/>',
 amulet:'<path d="M8 4l16 20L40 4" fill="none" stroke="#fbbf24" stroke-width="2"/><path d="M24 20l11 11-11 13-11-13z" fill="url(#G)" stroke="#0008" stroke-width="1.5"/><path d="M24 24l5 7-5 6-5-6z" fill="#fff6"/>',
 ring:'<circle cx="24" cy="29" r="13" fill="none" stroke="#fbbf24" stroke-width="5"/><path d="M24 4l8 9-8 9-8-9z" fill="url(#G)" stroke="#0008" stroke-width="1.5"/><path d="M24 8l3 5-3 4-3-4z" fill="#fff7"/>',
 belt:'<rect x="3" y="18" width="42" height="13" rx="3" fill="url(#G)" stroke="#0008" stroke-width="1.5"/><rect x="18" y="15" width="12" height="19" rx="2" fill="none" stroke="#fbbf24" stroke-width="3"/><path d="M24 20v9" stroke="#fbbf24" stroke-width="2"/><circle cx="8" cy="24.5" r="1.5" fill="#0006"/><circle cx="40" cy="24.5" r="1.5" fill="#0006"/>'};
const ICO_C={knight:['#fdba74','#dc2626'],oracle:['#c4b5fd','#4f46e5'],guardian:['#e2e8f0','#475569'],hunter:['#67e8f9','#0e7490'],assassin:['#d8b4fe','#6b21a8'],all:['#fde68a','#d97706']};
const itemIco=(it,sz=36)=>{const ic=typeof ITEM_ICO!=='undefined'&&ITEM_ICO[it.id];if(ic&&!(typeof ITEM_ART!=='undefined'&&ITEM_ART[it.id])){const sr=(S.stars&&S.stars[it.id])||0,st=Math.min(ic.length-1,sr>=5?3:sr>=3?2:sr>=1?1:0);return `<span class="iico st${st} ic-${ic[st]}" style="width:${sz}px;height:${sz}px"></span>`}const ia=typeof ITEM_ART!=='undefined'&&ITEM_ART[it.id];if(ia){const st=itemStage(it.id);return `<span class="iart st${st} ai-${ia.img[st]}" style="width:${Math.round(sz*.82)}px;height:${Math.round(sz*1.12)}px" ${sz>=34?`onclick="event.stopPropagation();openItemArt('${it.id}')"`:''}></span>`}const sh=ICO_SHAPE[it.id];if(!sh)return `<span style="font-size:${Math.round(sz*.7)}px">${it.icon}</span>`;const c=ICO_C[it.cls]||ICO_C.all,g='g_'+it.cls;
 return `<svg viewBox="0 0 48 48" width="${sz}" height="${sz}" style="filter:drop-shadow(0 2px 3px #0008)">${ICO_P[sh].replace(/url\(#G\)/g,`url(#${g})`)}</svg>`};
// გრადიენტები ერთხელ, ყოველთვის ხილულ (0×0) SVG-ში: დამალულ ჩანართში განსაზღვრული გრადიენტი Chrome-ში შავად ჩანს
(()=>{const d=document.createElementNS('http://www.w3.org/2000/svg','svg');d.setAttribute('width','0');d.setAttribute('height','0');d.style.position='absolute';d.innerHTML='<defs>'+Object.entries(ICO_C).map(([k,c])=>`<linearGradient id="g_${k}" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="${c[0]}"/><stop offset="1" stop-color="${c[1]}"/></linearGradient>`).join('')+'</defs>';document.body.prepend(d)})();

const AVATARS=['🧙‍♂️','🥷','👑','🧝‍♀️','🧛‍♂️','🤖','🦁','🐉'];
// NEW: მიღწევები კრისტალების ჯილდოთი: [id, სახელი, პირობა, 💎]
const fullSet=()=>HIDS.some(h=>SETS.some(t=>t.p.every(id=>Object.values(gear(h)).some(e=>e&&e.id===id))));
const ACHS=[['k1','პირველი სისხლი',s=>s.kills>=1,2],['k100','100 მონსტრი',s=>s.kills>=100,5],['k1000','1000 მონსტრი',s=>s.kills>=1000,15],['k10000','10000 მონსტრი',s=>s.kills>=10000,40],
['w10','ტალღა 10',s=>s.highestWave>=10,5],['w30','ტალღა 30',s=>s.highestWave>=30,15],['w50','ტალღა 50',s=>s.highestWave>=50,30],['w100','ტალღა 100',s=>s.highestWave>=100,60],
['s1','პირველი სული',s=>s.souls>=1,20],['s10','10 სული',s=>s.souls>=10,50],['h3','ყველა გმირი',s=>s.unlocked.length>=5,30],['p3','ყველა ცხოველი',s=>s.pets.length>=5,30],['set','სრული სეტი',()=>fullSet(),40],['r1','ახალი სამყარო',s=>s.realm>=1,100],['h4','ქარიშხლის მონადირე',s=>s.unlocked.includes(3),60],['h5','ჩრდილის მკვლელი',s=>s.unlocked.includes(4),150],['rel5','5 რელიქვია',()=>relicCount()>=5,50],['evo','პირველი ევოლუცია',s=>Object.keys(s.petEvo||{}).length>=1,50],['r5','5 სამყარო',s=>s.realm>=5,300],['cal','28 დღე ზედიზედ',s=>s.daily.n>=28,150]];
const achReady=()=>ACHS.filter(a=>a[2](S)&&!(S.achClaimed||[]).includes(a[0]));
function claimAch(id){const a=ACHS.find(x=>x[0]===id);if(!a||!a[2](S))return;S.achSeen=S.achSeen||[];if(!S.achSeen.includes(id))S.achSeen.push(id);S.achClaimed=S.achClaimed||[];if(S.achClaimed.includes(id))return;
 S.achClaimed.push(id);S.crystals+=a[3];toast(`🏆 ${a[1]}: +${a[3]} 💎`);snd('level');save();ui()}
const WAVE_CAP_OFFLINE=8*3600,offCap=()=>WAVE_CAP_OFFLINE+4*3600*(typeof tl==='function'?tl('t_off'):0);
const NAV=[['battle','⚔️','ბრძოლა'],['heroes','🦸‍♂️','გმირები'],['pets','🐾','ცხოველები'],['shop','🏪','მაღაზია'],['inv','🎒','ინვენტარი'],['profile','🏆','პროფილი']];

const $=id=>document.getElementById(id);
const SFX=['','k','m','b','t','qa','qi','sx','sp','oc','no','dc','ud','dd','td','qad','qid','sxd','spd','ocd','nod','vg'];
const fmt=n=>{n=Number(n);if(!isFinite(n))return '∞';if(n<0)return '-'+fmt(-n);if(n<1000)return String(Math.round(n));
 let i=Math.floor(Math.log10(n)/3);if(i>=SFX.length){const e=Math.floor(Math.log10(n)),m=n/Math.pow(10,e);return (m>=9.995?'10':m.toFixed(2).replace(/\.?0+$/,''))+'e'+e}
 const f=(v)=>{let t=v>=100?v.toFixed(0):v>=10?v.toFixed(1):v.toFixed(2);return t.includes('.')?t.replace(/\.?0+$/,''):t};
 let t=f(n/Math.pow(1000,i));if(parseFloat(t)>=1000&&i<SFX.length-1){i++;t=f(n/Math.pow(1000,i))}
 return t+SFX[i]};
