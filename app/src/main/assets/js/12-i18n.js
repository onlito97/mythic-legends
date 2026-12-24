/* Phoenix Oath — English translation layer. Loaded in order by index.html; all files share one global scope. */
/* ===== i18n: English / Georgian =====
 The game is written in Georgian. In English mode every Georgian text that appears on screen
 is translated on the fly: 1) whole sentence templates (numbers -> {#}), 2) rules, 3) word/phrase dictionary. */
let LANG='ka';
const I18N_T={ // whole text templates (numbers replaced by {#}, same order in English)
'ჩაანაცვლოს მიმდინარე პროგრესი ამ კოდით? (ტალღა {#}) მიმდინარე პროგრესი სარეზერვოდ შეინახება.':'Replace your current progress with this code? (wave {#}) Your current progress is kept as a backup.',
'🔁 ბრძოლა თავიდან! ცდა {#}/{#}':'🔁 The fight restarts! Try {#}/{#}',
'🛡️ ფენიქსის ფარი: {#} წამი ზიანის გარეშე!':'🛡️ Phoenix Shield: {#} seconds without damage!',
'⏳ {#} ტალღის მონსტრი {#} წამში ვერ დამარცხდა: უკან დავიხიეთ და ოქროს ვაგროვებთ. გააძლიერეთ გუნდი და დააჭირეთ „⏩ წინ“':'⏳ Wave {#} monster was not defeated in {#} seconds: we stepped back to farm gold. Upgrade the team and press “⏩ Advance”',
'ერთი დარტყმა {#}× ATK-ით':'One strike for {#}× ATK',
'გააძლიერეთ {#}-ჯერ':'Upgrade {#} times',
'{#}/{#} · 👑 {#}':'{#}/{#} · 👑 {#}',
'🔒 გაიხსნება {#}-ე ტალღაზე':'🔒 Unlocks at wave {#}',
'🔒 გაიხსნება, როცა რეკორდი {#}-ე ტალღას მიაღწევს':'🔒 Unlocks when your record reaches wave {#}',
'🔒 კოშკი · ტ.{#}':'🔒 Tower · W{#}',
'🔒 რეიდი · ტ.{#}':'🔒 Raid · W{#}',
'📅 +{#}💎':'📅 +{#}💎',
'🎁 კვირის ბონუსი: {#}💎':'🎁 Weekly bonus: {#}💎',
'დარჩა {#} დღე':'{#} days left',
'👑 მბრძანებელი: {#} ტალღა':'👑 Lord: {#} waves',
'📺 გააორმაგე: {#} 💰':'📺 Double it: {#} 💰',
'📺 ოფლაინ ოქრო გაორმაგდა: {#} 💰':'📺 Offline gold doubled: {#} 💰',
'📺 ×{#} ოფლაინ: +{#}💰':'📺 ×{#} offline: +{#}💰',
'🐲 რეიდი {#}%':'🐲 Raid {#}%',
'⚔️ შეტევა ({#}/{#})':'⚔️ Attack ({#}/{#})',
'🐲 რეიდის ჯილდო: {#} 💎':'🐲 Raid reward: {#} 💎',
'🐲 დაზიანება: {#} ({#}%)':'🐲 Damage: {#} ({#}%)',
'ერთი კვირის ბოსი: ყოველ დღე {#} შეტევა ({#} წამი). დაზიანება გროვდება მთელი კვირა. დარჩა {#} დღე.':'One boss for the whole week: {#} attacks per day ({#} seconds). Damage adds up all week. {#} days left.',
'ნივთის სახე იცვლება ⭐ ვარსკვლავებით: ⭐{#}, ⭐{#}, ⭐{#}.':'The item’s look changes with ⭐ stars: ⭐{#}, ⭐{#}, ⭐{#}.',
'ნივთის სახე იცვლება ⭐ ვარსკვლავებით: ⭐{#} → გამოღვიძებული, ⭐{#} → მითიური ევოლუცია.':'The item’s look changes with ⭐ stars: ⭐{#} → Awakened, ⭐{#} → Mythic Evolution.',
'გმირის სახე იცვლება მაქსიმალური დონით: Lv.{#} → გამოღვიძებული, Lv.{#} → მითიური ევოლუცია. დონე აღორძინებისას ნულდება, მიღწეული სახე კი რჩება.':'The hero’s look changes with max level: Lv.{#} → Awakened, Lv.{#} → Mythic Evolution. Levels reset on rebirth, but unlocked looks stay.',
'ოფლაინ შემოსავალი {#} საათი (მაქს. {#} სთ)':'Offline income {#} hours (max {#} h)',
'მაქსიმუმი {#} საათია (💤 ტალანტი ზრდის)':'Maximum {#} hours (💤 talent raises it)',
'📈 {#}%/დონე · დონის ლიმიტი არ აქვს · ⭐ Lv.{#}-ზე':'📈 {#}%/level · no level cap · ⭐ at Lv.{#}','📈 ვითარდება გმირივით, დონის ლიმიტი არ აქვს · ⭐ Lv.{#}-ზე':'📈 Levels up like a hero, no level cap · ⭐ at Lv.{#}','📈 ვითარდება გმირივით, დონის ლიმიტი არ აქვს · ⭐ MAX':'📈 Levels up like a hero, no level cap · ⭐ MAX','✨ შენი გმირის':'✨ Your hero','📈 {#}%/დონე · დონის ლიმიტი არ აქვს · ⭐ MAX':'📈 {#}%/level · no level cap · ⭐ MAX',
'×{#} კომბო!':'×{#} combo!',
'⏳ {#}+ სულის შემდეგ აღორძინება {#} საათში ერთხელაა (შემდეგი: {#}:{#}:{#}). 📺 უყურეთ რეკლამას და აღორძინდით ახლავე (დღეში {#}-ჯერ, დარჩა {#}). აღორძინება: მიიღებთ {#} 🌌 სულს (სულ გექნებათ {#} 🌌, ძალა {#}%). ნივთები, დონეები და 💎 უნიკალური ნივთები ნულდება, გმირები, ცხოველები, ⭐ ვარსკვლავები, 🌌 სულები და კრისტალები რჩება.':'⏳ After {#}+ souls you can rebirth once every {#} hours (next: {#}:{#}:{#}). 📺 Watch an ad to rebirth now ({#} times a day, {#} left). Rebirth: you get {#} 🌌 souls (total {#} 🌌, power {#}%). Items, levels and 💎 unique items reset; heroes, pets, ⭐ stars, 🌌 souls and crystals stay.',
'⏳ {#}+ სულის შემდეგ აღორძინება {#} საათში ერთხელაა (შემდეგი: {#}:{#}:{#}). 📺 უყურეთ რეკლამას და აღორძინდით ახლავე (დღეში {#}-ჯერ, დარჩა {#}). ⚠️ ამ ციკლში ბოსებისგან სული ჯერ არ შეგიგროვებიათ. აღორძინება: მიიღებთ {#} 🌌 სულს (სულ გექნებათ {#} 🌌, ძალა {#}%). ნივთები, დონეები და 💎 უნიკალური ნივთები ნულდება, გმირები, ცხოველები, ⭐ ვარსკვლავები, 🌌 სულები და კრისტალები რჩება.':'⏳ After {#}+ souls you can rebirth once every {#} hours (next: {#}:{#}:{#}). 📺 Watch an ad to rebirth now ({#} times a day, {#} left). ⚠️ You haven’t collected any souls from bosses this run yet. Rebirth: you get {#} 🌌 souls (total {#} 🌌, power {#}%). Items, levels and 💎 unique items reset; heroes, pets, ⭐ stars, 🌌 souls and crystals stay.',
'ℹ️ {#} სულის შემდეგ: {#} საათში ერთხელ ({#} 📺)':'ℹ️ After {#} souls: once every {#} hours ({#} 📺)',
'შედით ყოველდღე: {#} დღე, ექსკლუზიური ავატარები მე-{#}, {#}-ე და {#}-ე დღეს, 💍 რელიქვია მე-{#} დღეს!':'Log in every day: {#} days, exclusive avatars on days {#}, {#} and {#}, a 💍 relic on day {#}!',
'🎁 დღე {#}: 💰 {#}':'🎁 Day {#}: 💰 {#}',
'🎁 დღე {#}: 💎 {#}':'🎁 Day {#}: 💎 {#}',
'🎁 დღე {#}: ⚡ 2X ოქრო {#} წთ':'🎁 Day {#}: ⚡ 2X gold {#} min',
'🎁 დღე {#}: 💍 რელიქვია':'🎁 Day {#}: 💍 relic',
'🎁 დღე {#}: 🖼️ ავატარი 🦄':'🎁 Day {#}: 🖼️ avatar 🦄',
'🎁 დღე {#}: 🖼️ ავატარი 🧞‍♂️':'🎁 Day {#}: 🖼️ avatar 🧞‍♂️',
'🎁 დღე {#}: 👑 ავატარი 🐲 {#}💎':'🎁 Day {#}: 👑 avatar 🐲 {#}💎',
'🎁 🖼️ ავატარი 🦄':'🎁 🖼️ avatar 🦄',
'🎁 🖼️ ავატარი 🧞‍♂️':'🎁 🖼️ avatar 🧞‍♂️',
'🎁 👑 ავატარი 🐲 {#}💎':'🎁 👑 avatar 🐲 {#}💎',
'🎁 💍 რელიქვია':'🎁 💍 relic',
'🔒 📅 კალენდარი: დღე {#}':'🔒 📅 Calendar: day {#}',
'🔒 🌟 დიდი აღორძინება: დონე {#}':'🔒 🌟 Great Rebirth: level {#}',
'🔒 🏰 კოშკის {#}-ე სართული':'🔒 🏰 Tower floor {#}',
'🔒 🏅 ყველა მიღწევა':'🔒 🏅 All achievements',
'👑 მბრძანებელი: 🐲 ტიამატი (💚)':'👑 Lord: 🐲 Tiamat (💚)',
'👑 მბრძანებელი: 🌳 უძველესი ენტი (🌿)':'👑 Lord: 🌳 Ancient Ent (🌿)',
'👑 მბრძანებელი: 👿 ცეცხლის ტიტანი (😡)':'👑 Lord: 👿 Fire Titan (😡)',
'👑 მბრძანებელი: 👸 ყინულის დედოფალი (🛡️)':'👑 Lord: 👸 Ice Queen (🛡️)',
'👑 მბრძანებელი: 💀 ჰადესი (🔁)':'👑 Lord: 💀 Hades (🔁)',
'👑 მბრძანებელი: 🧞‍♂️ ზევსი (🌩️)':'👑 Lord: 🧞‍♂️ Zeus (🌩️)',
'💚 ტიამატი: ორჯერ აღიდგენს სიცოცხლეს ({#}%-ზე და {#}%-ზე) ({#})':'💚 Tiamat: heals twice (at {#}% and {#}%) ({#})',
'🌿 უძველესი ენტი: ყოველ წამში {#}% სიცოცხლეს იბრუნებს':'🌿 Ancient Ent: regains {#}% HP every second',
'😡 ცეცხლის ტიტანი: {#} წამის შემდეგ შეტევა ×{#}':'😡 Fire Titan: attack ×{#} after {#} seconds',
'🛡️ ყინულის დედოფალი: პირველ {#} დარტყმას ბლოკავს ({#})':'🛡️ Ice Queen: blocks the first {#} hits ({#})',
'🔁 ჰადესი: ყოველი დარტყმა გუნდს HP-ის {#}%-ს აკლებს':'🔁 Hades: every hit costs your team {#}% HP',
'🌩️ ზევსი: ყოველ {#} წამში ელვა გუნდს HP-ის {#}%-ს აკლებს':'🌩️ Zeus: lightning strikes your team for {#}% HP every {#} seconds',
'🌩️ ზევსის ელვა: გუნდმა {#}% HP დაკარგა!':'🌩️ Zeus’s lightning: your team lost {#}% HP!',
'⏳ {#}+ სულის შემდეგ აღორძინება {#} საათში ერთხელაა (შემდეგი: {#}:{#}:{#}). 📺 უყურეთ რეკლამას და აღორძინდით ახლავე (დღეში {#}-ჯერ, დარჩა {#}).':'⏳ After {#}+ souls you can rebirth once every {#} hours (next: {#}:{#}:{#}). 📺 Watch an ad to rebirth now ({#} times a day, {#} left).',
'×{#} რელიქვიის შანსი და {#}% ზიანი ბოსებზე':'×{#} relic chance and {#}% damage to bosses',
'✅ დონე {#}: 💍 რელიქვიის შანსი ×{#}':'✅ Level {#}: 💍 relic chance ×{#}',
'· მონსტრები ×{#} (ტალღა {#}-ზე)':'· monsters ×{#} (at wave {#})',
'დაამარცხეთ ბოლო ტალღის 👑 სამყაროს მბრძანებელი ({#} → {#} → {#} → {#} → {#} ტალღა) და გადადით ახალ სამყაროში: მიიღებთ 💠 ნაპერწკლებს ტალანტებისთვის და ამაღლდებით დიდი აღორძინების დონეში. ყოველი სამყარო უფრო რთულია, ტალანტები და დონეები კი უფრო ძლიერს გხდით. სამყაროების რაოდენობა შეუზღუდავია.':'Defeat the 👑 Realm Lord of the last wave ({#} → {#} → {#} → {#} → {#} waves) and move to a new realm: you get 💠 sparks for talents and rise a Great Rebirth level. Every realm is harder, while talents and levels make you stronger. There is no limit on realms.',
'🌟 ჯერ დაამარცხეთ 👑 სამყაროს მბრძანებელი (ტალღა {#})!':'🌟 First defeat the 👑 Realm Lord (wave {#})!',
'(👑 ტალღა {#}-ის ბოსის შემდეგ)':'(after the 👑 wave {#} boss)',
'🌟 დონე {#}':'🌟 Level {#}',
'ბონუსი: {#}% ATK/HP/DEF და ოქრო ({#}% ყოველ დონეზე)':'Bonus: {#}% ATK/HP/DEF and gold ({#}% per level)',
'✅ დონე {#}: 🦸‍♂️ ქარიშხლის მონადირე და ⚡ სეტი':'✅ Level {#}: 🦸‍♂️ Storm Hunter and ⚡ set',
'🔒 დონე {#}: 🦸‍♂️ ქარიშხლის მონადირე და ⚡ სეტი':'🔒 Level {#}: 🦸‍♂️ Storm Hunter and ⚡ set',
'✅ დონე {#}: 🏰 {#} ცდა კოშკში ყოველდღე':'✅ Level {#}: 🏰 {#} tower try every day',
'🔒 დონე {#}: 🏰 {#} ცდა კოშკში ყოველდღე':'🔒 Level {#}: 🏰 {#} tower try every day',
'✅ დონე {#}: 💍 რელიქვიის შანსი ×{#}':'✅ Level {#}: 💍 relic chance ×{#}',
'🔒 დონე {#}: 💍 რელიქვიის შანსი ×{#}':'🔒 Level {#}: 💍 relic chance ×{#}',
'✅ დონე {#}: ⏳ აღორძინების ლოდინი {#} საათი':'✅ Level {#}: ⏳ rebirth wait {#} hours',
'🔒 დონე {#}: ⏳ აღორძინების ლოდინი {#} საათი':'🔒 Level {#}: ⏳ rebirth wait {#} hours',
'✅ დონე {#}: 🌌 {#} სული ყოველ ბოსზე':'✅ Level {#}: 🌌 {#} soul per boss',
'🔒 დონე {#}: 🌌 {#} სული ყოველ ბოსზე':'🔒 Level {#}: 🌌 {#} soul per boss',
'✅ დონე {#}: 💎 ბოსის კრისტალები ×{#}':'✅ Level {#}: 💎 boss crystals ×{#}',
'🔒 დონე {#}: 💎 ბოსის კრისტალები ×{#}':'🔒 Level {#}: 💎 boss crystals ×{#}',
'⏳ შემდეგი დიდი აღორძინება: {#}:{#}:{#}':'⏳ Next Great Rebirth: {#}:{#}:{#}','⏳ დიდი აღორძინება: {#} საათში ერთხელ':'⏳ Great Rebirth: once every {#} hours',
'{#}-ე ტალღიდან გადადით ახალ სამყაროში: მიიღებთ 💠 ნაპერწკლებს სამუდამო ტალანტებისთვის. ყოველი სამყარო უფრო რთულია, მაგრამ ტალანტები უფრო ძლიერს გხდით. სამყაროების რაოდენობა შეუზღუდავია.':'From wave {#}, move to a new realm and earn 💠 sparks for permanent talents. Every realm is harder, but talents make you stronger. There is no limit on realms.',
'გუნდის ATK ×{#} ყოველ დონეზე':'Team ATK ×{#} per level',
'HP და DEF ×{#} ყოველ დონეზე':'HP and DEF ×{#} per level',
'ოქრო ×{#} ყოველ დონეზე':'Gold ×{#} per level',
'ცხოველების ბონუსი {#}% ყოველ დონეზე':'Pet bonus {#}% per level',
'🔥 დარტყმის ზიანი {#}% ყოველ დონეზე':'🔥 Strike damage {#}% per level',
'ბოსის 💎 {#}% ყოველ დონეზე':'Boss 💎 {#}% per level',
'{#} 🌌 ყოველ ბრძოლაში დამარცხებულ ბოსზე':'{#} 🌌 per boss defeated in battle',
'აღორძინების ლოდინი {#} საათი':'Rebirth wait {#} hours',
'ცვივა ბრძოლაში დამარცხებული ბოსებიდან ({#}%) და კოშკიდან ({#}%). სამუდამოა.':'Drop from bosses defeated in battle ({#}%) and the tower ({#}%). Permanent.',
'🛡️ ფარი: პირველ {#} დარტყმას ბლოკავს ({#})':'🛡️ Shield: blocks the first {#} hits ({#})',
'😡 გაბრაზება: {#} წამის შემდეგ შეტევა ×{#}':'😡 Enrage: attack ×{#} after {#} seconds',
'🔁 სარკე: ყოველი დარტყმა გუნდს HP-ის {#}%-ს აკლებს':'🔁 Mirror: every hit costs your team {#}% HP',
'💚 აღდგენა: ერთხელ, {#}%-ზე, {#}% HP-ს აღიდგენს':'💚 Heal: once, at {#}%, restores {#}% HP',
'😡 ბოსი გაბრაზდა: შეტევა ×{#}!':'😡 The boss is enraged: attack ×{#}!',
'✨ ევოლუცია: ბონუსი ×{#}':'✨ Evolved: bonus ×{#}','✨ ევოლუცია: სტატები ×{#}':'✨ Evolved: stats ×{#}','ცხოველების სტატები {#}% ყოველ დონეზე':'Pet stats {#}% per level','✨ ევოლუცია Lv.{#}-დან':'✨ Evolution from Lv.{#}','✨ ევოლუცია {#}💎':'✨ Evolve {#}💎',
'×{#} ოქრო მთელი კვირა':'×{#} gold all week',
'×{#} ბოსის 💎 და ×{#} რელიქვიის შანსი':'×{#} boss 💎 and ×{#} relic chance',
'{#} 🌌 ყოველ დამარცხებულ ბოსზე':'{#} 🌌 per defeated boss',
'{#} ცდა კოშკში ყოველდღე':'{#} tower tries every day',
'🌟 გაიხსნება პირველი დიდი აღორძინების შემდეგ!':'🌟 Unlocks after your first Great Rebirth!',
'🌟 საჭიროა ტალღა {#} ამ სამყაროში!':'🌟 Reach wave {#} in this realm!',
'⚡ გამოტოვდა {#} ტალღა: {#}💰':'⚡ Skipped {#} waves: {#}💰',
'⚡ გამოტოვდა {#} ტალღა: {#}💰 {#}💎':'⚡ Skipped {#} waves: {#}💰 {#}💎',
'⚡ გამოტოვდა {#} ტალღა: {#}💰 {#}💎 {#}🌌':'⚡ Skipped {#} waves: {#}💰 {#}💎 {#}🌌',
'⏳ {#}+ სულის შემდეგ აღორძინება {#} საათში ერთხელაა (შემდეგი: {#}:{#}:{#}). 📺 უყურეთ რეკლამას და აღორძინდით ახლავე (დღეში ერთხელ). აღორძინება: მიიღებთ {#} 🌌 სულს (სულ გექნებათ {#} 🌌, ძალა {#}%). ნივთები, დონეები და 💎 უნიკალური ნივთები ნულდება, გმირები, ცხოველები, ⭐ ვარსკვლავები, 🌌 სულები და კრისტალები რჩება.':'⏳ After {#}+ souls you can rebirth once every {#} hours (next: {#}:{#}:{#}). 📺 Watch an ad to rebirth now (once a day). Rebirth: you get {#} 🌌 souls (total {#} 🌌, power {#}%). Items, levels and 💎 unique items reset; heroes, pets, ⭐ stars, 🌌 souls and crystals stay.',
'⏳ შემდეგი აღორძინება: {#}:{#}:{#}':'⏳ Next rebirth: {#}:{#}:{#}',
'⏳ შემდეგი აღორძინება: {#}:{#}:{#} · 📺 ან ახლავე, რეკლამით':'⏳ Next rebirth: {#}:{#}:{#} · 📺 or now with an ad',
'ℹ️ {#} სულის შემდეგ: {#} საათში ერთხელ ({#} 📺)':'ℹ️ After {#} souls: once every {#} hours ({#} 📺)',
'🔮 აღორძინება! {#} 🌌':'🔮 Rebirth! {#} 🌌',
' · 📺 {#}:{#}:{#}':' · 📺 {#}:{#}:{#}',
' · ⏳ {#}:{#}:{#}':' · ⏳ {#}:{#}:{#}',
'⚠️ ამ ციკლში ბოსებისგან სული ჯერ არ შეგიგროვებიათ. აღორძინება: მიიღებთ {#} 🌌 სულს (სულ გექნებათ {#} 🌌, ძალა {#}%). ნივთები, დონეები და 💎 უნიკალური ნივთები ნულდება, გმირები, ცხოველები, ⭐ ვარსკვლავები, 🌌 სულები და კრისტალები რჩება.':'⚠️ You haven’t collected any souls from bosses this run yet. Rebirth: you get {#} 🌌 souls (total {#} 🌌, power {#}%). Items, levels and 💎 unique items reset; heroes, pets, ⭐ stars, 🌌 souls and crystals stay.',
'⚡ ერთი დარტყმით გამარჯვება ცდას არ ხარჯავს: ადით სწრაფად!':'⚡ One-hit wins don’t use a try: climb fast!','⚡ ერთი დარტყმით გამარჯვება ცდას არ ხარჯავს':'⚡ One-hit wins don’t use a try','⏩ გამოტოვება':'⏩ Skip','ძალიან ძლიერი ხართ: ცდა არ დაიხარჯა':'You’re too strong: no try used',
'აღორძინება: მიიღებთ {#} 🌌 სულს (სულ გექნებათ {#} 🌌, ძალა {#}%). ნივთები, დონეები და 💎 უნიკალური ნივთები ნულდება, გმირები, ცხოველები, ⭐ ვარსკვლავები, 🌌 სულები და კრისტალები რჩება.':'Rebirth: you get {#} 🌌 souls (total {#} 🌌, power {#}%). Items, levels and 💎 unique items reset; heroes, pets, ⭐ stars, 🌌 souls and crystals stay.',
'🌌 {#} სული აღორძინებისთვის!':'🌌 {#} souls for rebirth!',
'⚔️ ძალა ახლა: {#}% · აღორძინების შემდეგ:':'⚔️ Power now: {#}% · after rebirth:',
'👑 ყოველი ახალი ბოსი: {#} 🌌 · 🏰 კოშკიც იძლევა სულებს':'👑 Every new boss: {#} 🌌 · 🏰 the tower gives souls too',
'🔮 აღორძინება (':'🔮 Rebirth (',
'გამარჯვება: {#}💎 {#} 🌌 (აღორძინებისას)':'Victory: {#}💎 {#} 🌌 (on rebirth)',
'ბოსი ძალიან ძლიერი აღმოჩნდა. გააძლიერეთ გუნდი და სცადეთ ისევ':'The boss was too strong. Power up your team and try again','დრო ამოიწურა ({#} წმ). გააძლიერეთ გუნდი და სცადეთ ისევ':'Time ran out ({#}s). Power up your team and try again',
'🌌 {#} სული!':'🌌 {#} souls!','👑 ბოსი · 🌌{#}':'👑 Boss · 🌌{#}','👑 ბოსი · 🌌✓':'👑 Boss · 🌌✓',
'📈 {#}%/დონე · მაქს. Lv.{#} · ⭐ მაქს. დონის შემდეგ':'📈 {#}%/level · max Lv.{#} · ⭐ after max level',
'👑 თითო ბოსი: {#} 🌌 · ტალღა {#}-მდე':'👑 Per boss: {#} 🌌 · up to wave {#}',
'ყოველდღე {#} ახალი დავალება. შეასრულეთ და მიიღეთ 💎 კრისტალები!':'{#} new quests every day. Complete them to earn 💎 crystals!',
'აღორძინება: ამ ციკლში შეაგროვეთ {#} 🌌. აღორძინების შემდეგ ბოსები ხელახლა მოგცემენ ~{#} 🌌 ({#}-ე ტალღამდე). ნივთები, დონეები და 💎 უნიკალური ნივთები ნულდება, გმირები, ცხოველები, ⭐ ვარსკვლავები, 🌌 სულები და კრისტალები რჩება.':'Rebirth: you collected {#} 🌌 this run. After rebirth bosses will give you ~{#} 🌌 again (up to wave {#}). Items, levels and 💎 unique items reset; heroes, pets, ⭐ stars, 🌌 souls and crystals stay.',
'მოკალით {#} მონსტრი':'Defeat {#} monsters',
'დაამარცხეთ {#} ბოსი':'Defeat {#} bosses',
'გააძლიერეთ {#}-ჯერ (გმირი, ნივთი, ცხოველი)':'Upgrade {#} times (hero, item, pet)',
'გამოიყენეთ 🔥 დარტყმა {#}-ჯერ':'Use 🔥 Strike {#} times',
'დაატრიალეთ 🎡 ბორბალი':'Spin the 🎡 wheel',
'სცადეთ 🏰 კოშკი':'Try the 🏰 tower',
'✅ დღევანდელი დავალებები დასრულდა. ახალი დავალებები ხვალ!':'✅ Today’s quests are done. New quests tomorrow!',
'🎁 სამივე დავალების ბონუსი: {#}💎':'🎁 All-3 quests bonus: {#}💎',
'გამარჯვება: {#}💎 {#} 🌌':'Victory: {#}💎 {#} 🌌',
'დღეში {#} ცდა. სართულები აღორძინებისას არ ნულდება.':'{#} tries per day. Floors are never reset by rebirth.',
'🏆 გამარჯვება! {#}💎 {#} 🌌':'🏆 Victory! {#}💎 {#} 🌌',
'ცდები ამოიწურა. ახალი ცდები ხვალ.':'No tries left. New tries tomorrow.',
'💀 დამარცხება. გააძლიერეთ გუნდი და სცადეთ ხვალ':'💀 Defeat. Power up your team and try again tomorrow',
'⚔️ ბრძოლა ({#}/{#})':'⚔️ Fight ({#}/{#})',
'ყოველი სული: {#}% ATK/DEF/HP (და მთლიანი ძალა ×{#}) და {#}% ოქრო · გაქვთ {#} 🌌':'Each soul: {#}% ATK/DEF/HP (and total power ×{#}) and {#}% gold · you have {#} 🌌',
'👑 ტალღა {#} ×{#}':'👑 wave {#} ×{#}',
'👑 ბოსები და 🏰 კოშკი 🌌 სულებს აგროვებენ, რომლებიც აღორძინებისას დაგემატებათ (თითოეული: {#}% ATK/DEF/HP და {#}% ოქრო). გაქრება ნივთები და დონეები.':'👑 Bosses and the 🏰 tower collect 🌌 souls, which are added when you rebirth (each: {#}% ATK/DEF/HP and {#}% gold). Items and levels are lost.',
'აღორძინება: ნივთები, დონეები და 💎 უნიკალური ნივთები ნულდება (ხელახლა იყიდება), გმირები, ცხოველები, 🌌 სულები და კრისტალები რჩება. ბოსები ისევ მოგცემენ სულებს.':'Rebirth: items, levels and 💎 unique items reset (you can buy them again); heroes, pets, 🌌 souls and crystals stay. Bosses will give souls again.',
'👑 ბოსები სულებს აგროვებენ და ისინი აღორძინებისას დაგემატებათ. 💎 კრისტალების მაღაზიაში: 🌀 სულების ბეჭედი ({#}) და 🏺 სულების დამჭერი (×{#}), სულ {#}-მდე სული თითო ბოსზე. სულები აღორძინებისას არ ნულდება.':'👑 Bosses collect souls, added when you rebirth. In the 💎 crystal shop: 🌀 Soul Ring ({#}) and 🏺 Soul Catcher (×{#}), up to {#} souls per boss. Souls are never reset.',
'{#} 🌌 სული ყოველ ბოსზე':'{#} 🌌 soul per boss','🌀 სულების ბეჭედი: {#} 🌌 ყოველ ბოსზე':'🌀 Soul Ring: {#} 🌌 per boss','{#}% 🌌 სულები: ბოსი ორმაგ სულს იძლევა':'{#}% 🌌 souls: bosses give double souls','👑 ახლა ერთი ბოსი იძლევა: {#} 🌌 (მაქს. {#})':'👑 Each boss now gives: {#} 🌌 (max {#})',
'ყოველ მე-{#} ტალღაში ბოსია და კრისტალებს იძლევა 💎. ბოსი 🌌 სულსაც აგროვებს. {#}-ე ტალღის მერე აღორძინდით და შეგროვებული სულები მუდმივად დაგემატებათ.':'Every {#}th wave has a boss that drops crystals 💎 and collects a 🌌 soul. After wave {#}, rebirth to add the collected souls permanently.',
'🏺 სულების დამჭერი გააქტიურდა: ×{#} 🌌':'🏺 Soul Catcher activated: ×{#} 🌌',
'✨ რეგენერაცია: წამში აღიდგენს {#}% HP-ს':'✨ Regeneration: restores {#}% HP per second',
'✨ მზერა: წამში წაართმევს {#}% მანას':'✨ Gaze: drains {#}% of your mana per second',
'✨ ჯავშანი: იღებს {#}%-ით ნაკლებ ზიანს':'✨ Armor: takes {#}% less damage',
'✨ გახვრეტა: უგულებელყოფს DEF-ის {#}%-ს':'✨ Pierce: ignores {#}% of your DEF',
'✨ ცეცხლის სუნთქვა: ყოველი მე-{#} დარტყმა ×{#}':'✨ Fire Breath: every {#}th hit ×{#}',
'✨ სწრაფი: შეტევა ×{#}':'✨ Swift: attack ×{#}',
'✨ ხარბი: იძლევა {#}% ოქროს':'✨ Greedy: gives {#}% gold',
'✨ კრიტი: {#}% შანსით ორმაგი დარტყმა':'✨ Crit: {#}% chance of a double hit',
'👑 ბოსი: HP ×{#} შეტევა ×{#} ოქრო ×{#}':'👑 Boss: HP ×{#} · attack ×{#} · gold ×{#}',
'🩸 გმირს: {#}/დარტყმა':'🩸 Hits you: {#}/hit',
'⏱️ მოკვლამდე ≈{#} წმ':'⏱️ Kill time ≈{#} s',
'⚔️ შეტევა {#}':'⚔️ Attack {#}',
'💚 ყოველი დონე სიცოცხლეს ყოველ წამში მაქსიმუმის {#}%-ით, მანას კი {#}%-ით აღადგენინებს. აღორძინებისას ნულდება.':'💚 Each level restores {#}% of max health and {#}% of max mana every second. Resets on rebirth.',
'ახლა: {#} /წამში':'Now: {#} /s',
'{#} რეკლამა = {#} საათი':'{#} ad = {#} hours',
'📺 {#} საათი':'📺 {#} hours',
'💰 2X ოქრო ჩაირთო {#} საათით!':'💰 2X Gold is on for {#} hours!',
'⚔️ 2X დარტყმა ჩაირთო {#} საათით!':'⚔️ 2X Damage is on for {#} hours!',
'📺 2X ოქრო: {#} საათი':'📺 2X Gold: {#} hours',
'📺 2X დარტყმა: {#} საათი':'📺 2X Damage: {#} hours',
'⏳ უფასო დატრიალება {#} სთ-ში':'⏳ Free spin in {#} h',
'⏳ უფასო დატრიალება: {#} სთ-ში':'⏳ Free spin in {#} h',
'📺 დამატებითი დატრიალება (დღეში {#})':'📺 Bonus spin ({#} per day)',
'მაქსიმუმი {#} საათია':'The maximum is {#} hours',
'არ იყავით {#} სთ {#} წთ':'You were away {#} h {#} min',
'არ იყავით {#} წთ':'You were away {#} min',
'💤 არყოფნისას: {#}💰':'💤 While you were away: {#}💰',
'საჭიროა ტალღა {#}!':'Requires wave {#}!',
'საჭიროა მიმდინარე ტალღა {#}!':'Requires current wave {#}!',
'💀 გმირი დაეცა! უკან დახევა: ტალღა {#}. 💡 გააძლიერეთ გმირი ან შეიძინეთ ნივთები':'💀 Your hero fell! Back to wave {#}. 💡 Upgrade your hero or buy items',
'თავიდან დაიწყეთ და მიიღეთ სულები (თითოეული: {#}% ATK/DEF/HP და {#}% ოქრო). გაქრება ნივთები და დონეები.':'Start over and earn souls (each: {#}% ATK/DEF/HP and {#}% gold). Items and levels are lost.',
'აღორძინება: ნივთები, დონეები და 💎 უნიკალური ნივთები ნულდება (ხელახლა იყიდება), გმირები, ცხოველები და კრისტალები რჩება. მიიღებთ {#} 🌌 ({#}% ATK/DEF/HP, {#}% ოქრო)':'Rebirth: items, levels and 💎 unique items reset (you can buy them again); heroes, pets and crystals stay. You get {#} 🌌 ({#}% ATK/DEF/HP, {#}% gold)',
'ყოველი სული: {#}% ATK/DEF/HP და {#}% ოქრო · გაქვთ {#} 🌌':'Each soul: {#}% ATK/DEF/HP and {#}% gold · you have {#} 🌌',
'ახლა აღორძინებით მიიღებთ {#} 🌌: სულ {#}% ATK/DEF/HP და {#}% ოქრო':'Rebirth now gives {#} 🌌: total {#}% ATK/DEF/HP and {#}% gold',
'💰 ოქრო':'💰 Gold',
'⚔️ გუნდი · {#} გმირი':'⚔️ Team · {#} heroes',
'შედით ყოველდღე და აიღეთ ჯილდო. მე-{#} დღე ყველაზე დიდია!':'Log in every day and claim a reward. Day {#} is the biggest!',
'📅 ყოველდღიური ჯილდო · დღე {#}/{#} ხვალ':'📅 Daily reward · day {#}/{#} tomorrow',
'✅ დღევანდელი აღებულია. შემდეგი ხვალ':"✅ Today's reward is claimed. Next one tomorrow",
'🔒 ტალღა {#}-ზე რჩებით და ოქროს აგროვებთ':'🔒 Staying on wave {#} and farming gold',
'💡 ჩართეთ „🔒 ადგილზე“ რეჟიმი (ღილაკი „⏩ წინ“) და ოქრო უსაფრთხოდ მოაგროვეთ':'💡 Turn on “🔒 Hold” mode (the “⏩ Advance” button) to farm gold safely',
'👑 ბოსი: HP ×{#}, შეტევა ×{#}, ოქრო ×{#}, +💎':'👑 Boss: HP ×{#}, attack ×{#}, gold ×{#}, +💎',
'კრისტალებს იძლევა 👑 ბოსი (ყოველი მე-{#} ტალღა) და 🎡 ბორბალი':'Crystals come from 👑 bosses (every {#}th wave) and the 🎡 wheel',
'აღორძინება: ნივთები, დონეები და 💎 უნიკალური ნივთები ნულდება (ხელახლა იყიდება), გმირები, ცხოველები და კრისტალები რჩება. მიიღებთ {#} 🌌 ({#}% ATK/DEF)':'Rebirth: items, levels and 💎 unique items reset (you can buy them again); heroes, pets and crystals stay. You get {#} 🌌 ({#}% ATK/DEF)',
'ყოველ მე-{#} ტალღაში ბოსია და კრისტალებს იძლევა 💎. {#}-ე ტალღის მერე შეგიძლიათ აღორძინდეთ და მუდმივი 🌌 სულები მიიღოთ.':'Every {#}th wave has a boss that drops crystals 💎. After wave {#} you can rebirth and earn permanent 🌌 souls.',
'გმირი ავტომატურად იბრძვის წამში ერთხელ. მონსტრზე დაჭერა ან „ხელით შეტევა“ დამატებით ზიანს აყენებს, 🔥 დარტყმა მანის {#}%-ს ხარჯავს და გმირის მიხედვით {#}–{#}-ჯერ მეტ ზიანს აყენებს.':'Your hero attacks automatically once per second. Tapping the monster or “Attack” deals extra damage; 🔥 Strike costs {#}% mana and deals {#}–{#}× more damage depending on the hero.',
'ბორბალი დღეში ერთხელ ტრიალდება. 📺 ერთი რეკლამა {#} საათით ჩართავს 2X ოქროს ან 2X დარტყმას, ბორბალს კი რეკლამით დღეში ერთხელ დამატებით დაატრიალებთ. ❓ ღილაკი ამ ინსტრუქციას ხელახლა გახსნის.':'The wheel spins once a day. 📺 One ad turns on 2X Gold or 2X Damage for {#} hours, and an ad also gives you one bonus wheel spin per day. ❓ opens this guide again.',
'მონსტრებისგან ოქროს იღებთ. ჯერ მაღაზიაში იყიდეთ ხმალი და აბჯარი, შემდეგ „გმირები“-ში დონე აწიეთ. ახალი გმირი თავისი ცხოველით გუნდს უერთდება და ერთად იბრძვიან. თუ გუნდი დამარცხდა, ერთი ტალღით უკან დაბრუნდებით. მწვანე წერტილი ნავიგაციაში ნიშნავს, რომ რაღაცის აწევა შეგიძლიათ.':'Monsters drop gold. First buy a sword and armor in the Shop, then level up in “Heroes”. New heroes join your team with their pets and fight together. If your team falls, you go back one wave. A green dot in the menu means you can upgrade something.',
'{#} სლოტი: ჩაფხუტი, ხელთათმანი, ჯავშანი, ფეხსაცმელი, იარაღი, სამკაული, ბეჭედი, ქამარი. სლოტზე დაჭერით ნახავთ ამ ტიპის ყველა ნივთს და შეადარებთ. ერთი სეტის {#}, {#}, {#} და {#} ნივთი დამატებით ბონუსს იძლევა (ასტრალური სეტი ×{#}, ტიტანის ×{#}). x1/x10/x100/MAX ღილაკებით ერთბაშად რამდენიმე დონეს აწევთ.':'{#} slots: helmet, gloves, armor, boots, weapon, amulet, ring, belt. Tap a slot to see and compare every item of that type. {#}, {#}, {#} and {#} items of one set give extra bonuses (Astral set ×{#}, Titan ×{#}). Use x1/x10/x100/MAX to buy several levels at once.',
'შეტევა (ATK) და დაცვა (DEF) ყველა გმირზე':'Attack (ATK) and defense (DEF) for all heroes',
'ყოველი სული = {#}% · გაქვთ {#} 🌌':'Each soul = {#}% · you have {#} 🌌',
'ახლა აღორძინებით მიიღებთ {#} 🌌, სულ {#}%':'Rebirth now gives {#} 🌌, total {#}%',
'აღორძინება ხელმისაწვდომია {#}-ე ტალღიდან ({#} 🌌 პირველზე). სულები აღორძინებისას არ ნულდება.':'Rebirth unlocks at wave {#} ({#} 🌌 the first time). Souls are never reset.',
'🛒 {#}':'🛒 {#}',
'👑 ბოსი: HP ×{#}, შეტევა ×{#}, ოქრო ×{#}':'👑 Boss: HP ×{#}, attack ×{#}, gold ×{#}'
};
const I18N_R=[ // rules for "name + phrase" where English word order differs
 [/^დღეში (\S+) ცდა\. სართულები აღორძინებისას არ ნულდება\.$/,'$1 tries a day. Floors don’t reset on rebirth.'],
 [/^⏩ გამოტოვებულია (\S+) სართული \((\S+)\) · (.*)$/,'⏩ Skipped $1 floors ($2) · $3'],
 [/ძალა: (\S+)-ე ტალღის ბოსი ×(\S+)/,'power: wave $1 boss ×$2'],
 [/გამოტოვდა (\S+) ტალღა:/,'Skipped $1 waves:'],
 [/^🌟 დიდი აღორძინება: გადახვალთ სამყაროში „(.*?)“ (\S+) და მიიღებთ \+(\S+) 💠 ნაპერწკალს\. .*მონსტრები თანდათან ძლიერდებიან \((\S+)-ე ტალღაზე ×(\S+)-ჯერ მეტად\), ოქრო ×(\S+)\.$/,'🌟 Great Rebirth: you move to the realm “$1” $2 and get +$3 💠 sparks. Reset: waves, 🌌 souls, items, levels, tower. Kept: heroes, pets and evolutions, ⭐ stars, 💍 relics, 💠 talents, 💎 crystals, Soul Ring and Soul Catcher. In the new realm monsters grow stronger gradually (×$5 at wave $4), gold ×$6.'],
 [/^✨ (\S+) (.*?) ევოლუცია! ბონუსი ×(\S+), მაქს\. Lv\.(\S+)$/,'✨ $1 $2 evolved! Bonus ×$3, max Lv.$4'],
 [/^💍 რელიქვია: (.*)$/,'💍 Relic: $1'],
 [/^⚔️ (.*?) შემოუერთდა გუნდს!$/,'⚔️ $1 joined your team!'],
 [/^💀 (\d+)-ჯერ დამარცხდით: შემდეგი მონსტრები დროებით სუსტდებიან \(ტალღა (\d+)\)\. გააძლიერეთ გმირი!$/,'💀 Defeated $1 times: the next monsters are weakened for a while (wave $2). Power up your hero!'],
 [/^ჯერ გახსენით გმირი: (.*)$/,'Unlock the hero first: $1'],
 [/^(.*?) უკვე აქტიურია, დარჩა (.*)$/,'$1 is already active, $2 left'],
 [/^(.*?) შეძენილია და ჩაცმულია$/,'$1 bought and equipped'],
 [/^(.*?) შეძენილია \(ინვენტარში\)$/,'$1 bought (in inventory)'],
 [/^(.*?) · ყველა ვარიანტი$/,'$1 · all options'],
 [/^🎉 მოიგეთ (.*)$/,'🎉 You won $1']
];
const I18N_W={ // words & phrases (longest match wins)
'⏸ ამ სამყაროში არ მოქმედებს':'⏸ Not active in this realm','⏸ მოქმედებს:':'⏸ Active in:',
'მონსტრები ძალიან გაძლიერდნენ: დროა აღორძინების 🔮 (პროფილი)':'The monsters grew too strong: time to rebirth 🔮 (Profile)',
'მოკლული მონსტრი ცოცხლდება: ყოველ ჯერზე +10% ძალა და +10% ოქრო':'A slain monster comes back: +10% power and +10% gold every time',
'პარამეტრები და შენახვა':'Settings & save','შენახვის კოდით პროგრესს სხვა ტელეფონზე გადაიტანთ ან სარეზერვოდ შეინახავთ.':'Use a save code to move your progress to another phone or keep a backup.',
'კოდის კოპირება':'Copy code','კოდის ჩასმა':'Paste code','შენახვის კოდი':'Save code',
'პროგრესის წაშლა ვერ გაუქმდება. დასადასტურებლად ჩაწერეთ სიტყვა „წაშლა“.':'Deleting progress cannot be undone. Type “DELETE” to confirm.',
'დასადასტურებლად ჩაწერეთ „წაშლა“':'Type “DELETE” to confirm','წაშლა':'Delete',
'შენახვის კოდი დაკოპირდა':'Save code copied','კოდი ველშია: მონიშნეთ და დააკოპირეთ':'The code is in the box: select and copy it',
'ჯერ ჩასვით შენახვის კოდი ველში':'Paste a save code into the box first','კოდი არასწორია':'This code is not valid','კოდი ვერ შეიქმნა':'Could not create the code',
'შენახვა ვერ მოხერხდა':'Could not save','🔒 კონფიდენციალურობის პოლიტიკა':'🔒 Privacy policy',
'ფენიქსის ფიცი':'Phoenix Oath','მითიური ველი':'Mythic Field','ტალღა':'Wave','პაუზა':'Pause','გაგრძელება':'Resume',
'ხელით შეტევა':'Attack','დარტყმა':'Strike','საბრძოლო ჟურნალი':'Battle log','გმირები':'Heroes',
'გახსნა ითხოვს რეკორდულ ტალღას':'Unlocking needs a record wave','ცხოველები':'Pets','ასწავლეთ დონეები და გაზარდეთ ბონუსი':'Level them up to raise the bonus',
'მაღაზია':'Shop','უნიკალური':'Unique','პრემიუმი':'Premium','ინვენტარი':'Inventory','ნივთები':'Items',
'სლოტზე დაჭერა გახსნის ამ ტიპის ყველა ნივთს: შედარება, ყიდვა, გაძლიერება და ჩაცმა ერთ ადგილას':'Tap a slot to see every item of that type: compare, buy, upgrade and equip in one place',
'რეკორდი':'Best','მოკლული':'Kills','რეკლამის კონფიდენციალურობის პარამეტრები':'Ad privacy settings','პროგრესის წაშლა':'Delete progress',
'აღორძინება':'Rebirth','მიღწევები':'Achievements','ყოველდღიური ბორბალი':'Daily Wheel','დატრიალება':'Spin','დამატებითი დატრიალება':'Bonus spin',
'გამოტოვება':'Skip','კარგი':'OK','არა':'No','დიახ':'Yes',
'ფენიქსის რაინდი':'Phoenix Knight','ასტრალური ორაკული':'Astral Oracle','ქვესკნელის მცველი':'Underworld Guardian',
'ბალანსირებული მებრძოლი, სწრაფად ვითარდება':'A balanced fighter who grows fast','მაღალი შეტევა და მანა, ძლიერი დარტყმა':'High attack and mana, a powerful strike','უძლიერესი დაცვა და სიცოცხლე':'The toughest defense and health',
'ასტრალური ქორი':'Astral Hawk','ყინულის მგელი':'Frost Wolf','მინი დრაკონი':'Mini Dragon',
'გობლინი':'Goblin','კერბერი':'Cerberus','ჰიდრა':'Hydra','გორგონა':'Gorgon','მინოტავრი':'Minotaur','ციკლოპი':'Cyclops','ქიმერა':'Chimera','დრაკონი':'Dragon',
'ხარბი':'Greedy','სწრაფი':'Swift','რეგენერაცია':'Regeneration','მზერა':'Gaze','ჯავშანი':'Armor','კრიტი':'Crit','გახვრეტა':'Pierce','ცეცხლის სუნთქვა':'Fire Breath',
'იძლევა':'gives','ოქროს':'gold','შეტევა':'Attack','შანსით ორმაგი დარტყმა':'chance of a double hit',
'ტიტანის ურო':'Titan’s Maul','ფენიქსის აბჯარი':'Phoenix Armor','ასტრალური კვერთხი':'Astral Wand','ვარსკვლავური მანტია':'Starry Mantle','მძიმე ცული':'Heavy Axe',
'ტიტანის აბჯარი':'Titan Armor','ღმერთების გვირგვინი':'Crown of the Gods','ფენიქსის ჩაფხუტი':'Phoenix Helm','ასტრალური ქუდი':'Astral Hat','მცველის მუზარადი':"Guardian's Helm",
'ფენიქსის ხელთათმანი':'Phoenix Gloves','ასტრალური ხელთათმანი':'Astral Gloves','ტიტანის მკლავსაკრავი':'Titan Gauntlets','ფენიქსის ჩექმა':'Phoenix Boots',
'ასტრალური ფეხსაცმელი':'Astral Slippers','ტიტანის კოჭსაცმელი':'Titan Greaves','ნაკვერჩხლის ამულეტი':'Ember Amulet','მითიური ყელსაბამი':'Mythic Necklace',
'ლალის ბეჭედი':'Ruby Ring','საფირონის ბეჭედი':'Sapphire Ring','ტყავის ქამარი':'Leather Belt','მხედართმთავრის ქამარი':"Warlord's Belt",'ფენიქსის ამულეტი':'Phoenix Amulet','ფენიქსის ბეჭედი':'Phoenix Ring','ფენიქსის სარტყელი':'Phoenix Sash','ასტრალური მედალიონი':'Astral Medallion','ვარსკვლავური ბეჭედი':'Starry Ring','ასტრალური სარტყელი':'Astral Sash','ტიტანის გულსაკიდი':'Titan Pendant','ტიტანის ბეჭედი':'Titan Ring','ტიტანის სარტყელი':'Titan Girdle',
'დრაკონის ბეჭედი':'Dragon Ring','ბედისწერის თვალი':'Eye of Fate','ოქროს გრაგნილი':'Golden Scroll','მანას სფერო':'Mana Orb','დროის საათი':'Hourglass','ფენიქსის ბუმბული':'Phoenix Feather',
'სამუდამოდ':'permanently','ოქრო ყველა მონსტრზე':'gold from every monster','მაქს. MP და სწრაფი აღდგენა':'max MP and faster regen','მაქს.':'max','მაქს':'max','ოფლაინ ოქრო':'offline gold',
'ერთხელ აცოცხლებს გმირს ბრძოლაში':'Revives the hero once per battle','და':'and',
'ჩაფხუტი':'Helmet','ხელთათმანი':'Gloves','ფეხსაცმელი':'Boots','იარაღი':'Weapon','სამკაული':'Amulet','ბეჭედი':'Ring','ქამარი':'Belt',
'ჩვეულებრივი':'Common','გაძლიერებული':'Empowered','გამოღვიძებული':'Awakened','მითიური ევოლუცია':'Mythic evolution','🎒 შეცვლა':'🎒 Change','იშვიათი':'Rare','ეპიკური':'Epic','ლეგენდარული':'Legendary',
'ფენიქსის სეტი':'Phoenix Set','ასტრალური სეტი':'Astral Set','ტიტანის სეტი':'Titan Set',
'პირველი სისხლი':'First Blood','მონსტრი':'monsters','პირველი სული':'First Soul','ყველა გმირი':'All heroes',
'ბრძოლა':'Battle','პროფილი':'Profile','მებრძოლი':'Warrior','რაინდი':'Knight','ორაკული':'Oracle','მცველი':'Guardian','ყველა':'All',
'გმირს':'To hero','მოკვლამდე':'Kill time','წმ':'s','ბოსი':'Boss','ოქრო':'gold','არასაკმარისი მანა':'Not enough mana','დამარცხდა':'defeated',
'ფენიქსის ბუმბულმა გაგაცოცხლათ':'The Phoenix Feather revived you',
'საჭიროა ტალღა':'Requires wave','არ გაქვთ საკმარისი რესურსი':'Not enough resources','სიცოცხლის აღდგენა':'Health regen','მანის აღდგენა':'Mana regen',
'რამდენით ავწიოთ':'Upgrade by','არ გაქვთ საკმარისი კრისტალები':'Not enough crystals','არ გაქვთ საკმარისი ოქრო! საჭიროა':'Not enough gold! You need',
'მაქსიმალური დონეა':'Max level reached','ახლა':'Now','წამში':'s','შეძენილია':'bought','და ჩაცმულია':'and equipped','ინვენტარში':'in inventory',
'დონე':'level','არჩეულია':'Selected','არჩევა':'Select','აქტიურია':'Active','ცარიელი':'Empty','ჩაცმულია':'Equipped','კლასის ბონუსი':'class bonus',
'გახდა':'Unequip','ჩაცმა':'Equip','ცარიელია':'Empty','ცვლილება არ არის':'No change','ყველა ვარიანტი':'all options',
'სლოტი ცარიელია: აირჩიეთ ნივთი ქვემოთ':'The slot is empty: pick an item below','არ გაქვთ':'Not owned','სხვა კლასის, ბონუსის გარეშე':'other class, no bonus',
'ყიდვა+ჩაცმისას':'If bought & equipped','ჩაცმისას':'If equipped','ყიდვა':'Buy',
'უნიკალური ნივთები იყიდება მხოლოდ კრისტალებით. ყიდვა ერთჯერადია, მაგრამ აღორძინებისას ეს ნივთები ნულდება და ხელახლა უნდა იყიდოთ. კრისტალები რჩება. კრისტალებს ბოსებისგან და ბორბლიდან მიიღებთ':'Unique items cost crystals only. You buy each one once, but rebirth resets them and you have to buy them again. Crystals are kept. Crystals come from bosses and the wheel',
'გაქვთ':'Owned','ცალი':'pcs',
'დემო რეჟიმი: რეალური გადახდა არ ხდება. გავააქტიუროთ სატესტოდ':'Demo mode: no real payment is made. Activate it for testing',
'პრემიუმ კომპლექტები რეალური თანხით იყიდება. ახლა ეს მხოლოდ დემოა: გადახდის სისტემა დაკავშირებული არ არის':'Premium bundles are sold for real money. For now this is only a demo: no payment system is connected',
'დრაკონის ლორდის კომპლექტი':'Dragon Lord Bundle','ყველა სტატი':'all stats','სიცოცხლისა და მანის აღდგენა':'health and mana regen',
'ოქრო ყველა მონსტრზე და ოფლაინ':'gold from every monster and offline','ოქროს ბზინვა გმირზე':'Golden glow on your hero','შეძენა':'Buy',
'ორმაგი ოქრო მონსტრებისგან':'Double gold from monsters','ორმაგი შეტევა (ავტო, ხელით და':'Double attack (auto, tap and',
'რეკლამა იტვირთება, სცადეთ რამდენიმე წამში':'The ad is loading, try again in a few seconds',
'სატესტო ვერსია: ნამდვილი რეკლამა მხოლოდ':'Test version: real ads only show in the','აპში ჩანს. ჩავთვალოთ, რომ რეკლამა ნახეთ':'app. Count this ad as watched',
'რეკლამა ახლა მიუწვდომელია, სცადეთ მოგვიანებით':'No ad available right now, try again later',
'რეკლამა ბოლომდე არ ნახეთ, ჯილდო არ დაემატა':"You didn't finish the ad, so there's no reward",
'ჩაირთო':'is on for','საათით':'hours','საათი':'hours','ბუსტები რეკლამით':'Boosts with ads','რეკლამა':'ad',
'X ოქრო':'X Gold','X დარტყმა':'X Damage','/დარტყმა':'/hit',
'არააქტიურია':'Inactive','ჩართულია':'On','იტვირთება':'Loading',
'ნამდვილად წაიშალოს მთელი პროგრესი? ეს ვერ გაუქმდება':'Really delete all progress? This cannot be undone',
'არყოფნისას':'While you were away','კეთილი დაბრუნება':'Welcome back','არ იყავით':'You were away','სთ':'h','წთ':'min','მაქსიმუმი':'Maximum','საათია':'hours',
'მითიური სულები':'Mythic Souls','უფასო დატრიალება':'Free spin','დაატრიალეთ და მოიგეთ პრიზი':'Spin and win a prize','რეკლამა იტვირთება':'The ad is loading',
'დღევანდელი დამატებითი დატრიალება გამოყენებულია. შემდეგი ხვალ':"Today's bonus spin is used. The next one is tomorrow",
'დამატებითი დატრიალება ხვალ იქნება':'The bonus spin will be available tomorrow','მოიგეთ':'You won',
'გაძლიერება':'Upgrades','ინვენტარი და სეტები':'Inventory & sets','ბოსები და აღორძინება':'Bosses & rebirth','ყოველდღიური პრიზი':'Daily prize','დაწყება':'Start','შემდეგი':'Next',
'სტატისტიკა':'Statistics','რეკორდული ტალღა':'Highest wave','მიმდინარე ტალღა':'Current wave','მოკლული მონსტრები':'Monsters killed','სულები':'Souls',
'ლიდერბორდი':'Leaderboard','ოფლაინ დემო':'offline demo','კვირის':'Weekly','საერთო':'All-time','ტოპ':'Top','დარჩა':'left','ონლაინ':'online','მოთამაშე':'players',
'ყოველკვირეული პრიზი':'Weekly prize','გუნდის':'team','მაქს. MP და მანის აღდგენა':'max MP and mana regen','ერთხელ აცოცხლებს გუნდს ბრძოლაში':'Revives the team once per battle','ყველა ნაყიდი გმირი ერთად იბრძვის, თავ-თავისი ცხოველით და აღჭურვილობით. რაინდის გარდა გმირები 💎-ით იყიდება და სამუდამოდ რჩება. ბოსის დამარცხება გმირს 🎖️ წოდებას ამატებს':'All heroes you own fight together, each with their pet and gear. Every hero except the knight is bought with 💎 and stays for ever. Defeating a boss gives the hero a 🎖️ rank','თითო გმირს თავისი ცხოველი ჰყავს და მხოლოდ მას აძლიერებს':'Each hero has their own pet, which only boosts that hero','გუნდშია':'In team','ატარებს':'Worn by','იბრძვის':'Fighting','გმირი არ არის':'Hero locked','ჯერ გახსენით':'First unlock','შემოგიერთდებათ ცხოველით':'Joins with its pet','იბრძვის':'Fighting','რჩება: ნაყიდი გმირები, ცხოველები':'kept: bought heroes, pets','გაიხსნება გმირთან ერთად:':'Unlocks with hero:','გმირი':'Hero','ლეპრეკონი':'Leprechaun','ფენრირი':'Fenrir','კრაკენი':'Kraken','ბაზილისკი':'Basilisk','გოლემი':'Golem','გრიფონი':'Griffin','მანტიკორა':'Manticore','ლევიათანი':'Leviathan','წინ':'Advance','ადგილზე':'Hold','ისევ წინ მიიწევთ':'Advancing again','ყოველდღიური ჯილდო მზადაა':'Daily reward is ready','ყოველდღიური ჯილდო':'Daily reward','სული':'souls','ყველა ცხოველი':'All pets','სრული სეტი':'Full set','აღებულია':'Claimed','აიღე':'Claim','ხვალ':'tomorrow','დღე':'Day','თქვენი კრისტალები':'Your crystals','სწრაფი შესყიდვები':'Quick buys','ოქროს ტომარა':'Gold Sack','ოქროს ზარდახშა':'Gold Chest','ოქროს ქისა':'Gold Pouch','ოქროს საგანძური':'Gold Treasury','ოქროს პაკეტები':'Gold packs','-ჯერ დამარცხდით: უკან დავიხიეთ ოქროს მოსაგროვებლად':' defeats in a row: retreated to farm gold','გააძლიერეთ გმირი და დააჭირეთ':'Upgrade the hero and press','წინ':'Advance','წოდება':'Rank','ამალა':'escort','ამალა დამარცხდა':'Escort defeated','ახლა ბოსი მოდის':'the boss is coming','ბოსი მოდის':'the boss is coming','დაეცა':'has fallen','იგივე':'The same','თავიდან იწყება':'starts over','თავიდან':'again','ცდა':'Try','ამ სამყაროს გმირი მარტო იბრძვის':'this realm’s hero fights alone','💪 გააძლიერეთ გმირი და სცადეთ ისევ':'💪 Power up your hero and try again','💪 მონსტრები დროებით სუსტია — გააძლიერეთ გმირი':'💪 Monsters are weakened for a while — power up your hero','💀 {#}-ჯერ დამარცხდით: შემდეგი მონსტრები დროებით სუსტდებიან (ტალღა {#}). გააძლიერეთ გმირი!':'💀 Defeated {#} times: the next monsters are weakened for a while (wave {#}). Power up your hero!','გმირები უნარებს ბრძოლაში თავად იყენებენ: რაინდი ფარს აღმართავს საფრთხისას, ორაკული კურნავს დაჭრილებს, დანარჩენები ძლიერ მონსტრზე მძლავრ დარტყმას აყენებენ. 💡 აჩვენებს ყველაზე სასარგებლო გაძლიერებას.':'Heroes use their skills on their own: the knight raises a shield in danger, the oracle heals the wounded, the others unleash power strikes on strong monsters. 💡 shows the most useful upgrade.','🔥 ბოსი ბოლო ფაზაშია: ყოველ მე-4 დარტყმაზე მძლავრი შეტევა!':'🔥 The boss is in its final phase: every 4th hit is a heavy strike!','კრიტიკული!':'CRITICAL!','👑 სამყაროს მბრძანებელი':'👑 Realm Lord','⏳ მონსტრი ძალიან ძლიერია: 🔒 ადგილზე ვრჩებით და ოქროს ვაგროვებთ':'⏳ Monster too strong: 🔒 holding position and farming gold','მიმიკი':'Mimic','ბასრფრთა':'Razor-Fowl','ტვინთმწოველი':'Mind Leech','კრაზანების დედოფალი':'Wasp Queen','აჩრდილი ქიმერა':'Spectral Chimera','სკარაბეების ლორდი':'Scarab Lord','ჩრდილის ფანტომი':'Shadow Phantom','უფსკრულის ურჩხული':'Abyssal Lurker','ტყის მცველი':'Verdant Guardian','ლავის ხვლიკი':'Lava Lizard','ვენდიგო':'Wendigo','კრისტალის მხოხავი':'Crystal Crawler','ხორცის გოლემი':'Flesh Golem','შხამიანი მუტანტი':'Toxic Mutant','ობსიდიანის გოლემი':'Obsidian Golem','მექანიკური ხვლიკი':'Mecha-Lizard','ჩრდილის ყვავი':'Shadow Raven','ღამის დანა':'Night Blade','იისფერი ალი':'Violet Flame','♻️ შენახვა აღდგა სარეზერვო ასლიდან':'♻️ Save restored from backup','📺 დღევანდელი რეკლამების ლიმიტი ამოიწურა — ხვალ განახლდება':'📺 Daily ad limit reached — resets tomorrow','ჩრდილის მკვლელი':'Shadow Assassin','ჩრდილიდან ამოსული სასიკვდილო დარტყმები.':'Lethal strikes from the shadows.','კორვო':'Corvo','მკვლელი':'Assassin','ჩრდილის სეტი':'Shadow Set','ჩრდილის დარტყმა':'Shadow Strike','🗡️ ჩრდილის დარტყმა!':'🗡️ Shadow Strike!','🌟 გაიხსნება მეორე დიდი აღორძინების შემდეგ!':'🌟 Unlocks after your second Great Rebirth!','🌟 გაიხსნება მეორე დიდი აღორძინების შემდეგ':'🌟 Unlocks after your second Great Rebirth','🎯 სისუსტე:':'🎯 Weakness:','ცეცხლი':'Fire','სინათლე':'Light','მიწა':'Earth','ქარიშხალი':'Storm','ჩრდილი':'Shadow','ჩრდილის ტყუპი ხანჯლები':'Shadow Twin Daggers','ჩრდილის ჟილეტი':'Stealth Vest','ჩრდილის ნიღაბი':'Shadow Mask Hood','მკვლელის სამაჯურები':'Assassin Bracers','უხმო ჩექმები':'Silent Boots','სისხლის ამულეტი':'Blood Amulet','შხამის ბეჭედი':'Venom Ring','შხამის ქამარი':'Poison Vial Belt','✅ დაპყრობილი':'✅ Conquered','⚔️ აქ ხარ':'⚔️ You are here','მონსტრი ძალიან ძლიერია':'The monster is too strong','💡 გაძლიერება':'💡 Upgrade','🔒 ადგილზე დარჩენა':'🔒 Stay in place','შეაგროვეთ ოქრო და გააძლიერეთ გუნდი':'Collect gold and upgrade your team','საუკეთესო გაძლიერება:':'Best upgrade:','რისთვის:':'Used for:','საიდან:':'Sources:','💎 კრისტალი':'💎 Crystals','🌌 სული':'🌌 Souls','გმირების, ნივთებისა და ცხოველების გასაძლიერებლად.':'Upgrading heroes, items and pets.','მონსტრები, ბოსები, offline შემოსავალი, ოქროს პაკეტები.':'Monsters, bosses, offline income, gold packs.','კრისტალების მაღაზია, ვარსკვლავები ⭐, ცხოველები, ბორბალი.':'Crystal shop, ⭐ stars, pets, the wheel.','ბოსები (5💎), დავალებები, კოშკი, რეიდი, მიღწევები, კალენდარი.':'Bosses (5💎), quests, tower, raid, achievements, calendar.','ყოველი სული: +1.5% ATK/DEF/HP და +1% ოქრო სამუდამოდ.':'Each soul: +1.5% ATK/DEF/HP and +1% gold forever.','ახალი ბოსები და კოშკი. ემატება აღორძინებისას.':'New bosses and the tower. Added on rebirth.','📅 კვირის დავალებები':'📅 Weekly quests','📅 კვირის დავალება შესრულდა!':'📅 Weekly quest completed!','🔥 ბოლო ფაზა!':'🔥 Final phase!','⚠️ მძლავრი დარტყმა! 🛡️':'⚠️ Heavy strike! 🛡️','🔥 ბოსი ბოლო ფაზაშია: ყოველ მე-4 დარტყმაზე მძლავრი შეტევა! ჩართე 🛡️':'🔥 The boss is in its final phase: every 4th hit is a heavy strike! Use 🛡️','🛡️ ფარმა მძლავრი დარტყმა შეაჩერა!':'🛡️ The shield blocked the heavy strike!','🗺️ სამყაროს რუკა':'🗺️ World map','გააძლიერეთ {n}-ჯერ':'Upgrade {n} times','მბრძანებელი:':'Lord:','ძველი მაგიური ენერგია დაიმსხვრა და მშვიდ ველებზე მონსტრები გამოჩნდნენ. აქ იწყება შენი ლეგენდა.':'The ancient magic shattered and monsters appeared on the peaceful fields. Your legend begins here.','უძველესი ტყე გაბოროტდა: ხეები იღვიძებენ და ყველა მოგზაურს თავს ესხმიან. ტყის გულში ენტი გელოდება.':'The ancient forest turned evil: trees awaken and attack every traveler. The Ent waits in the heart of the forest.','მთების გულში ცეცხლის ტიტანი იღვიძებს. ლავა მდინარეებად მიედინება და ცა ფერფლით არის სავსე.':'The Fire Titan awakens in the heart of the mountains. Lava flows in rivers and the sky is full of ash.','მარადიული ზამთარი. ყინულის დედოფალმა მთელი სამეფო გაყინა და მისი მცველები არავის ინდობენ.':'Eternal winter. The Ice Queen froze her whole kingdom, and her guards spare no one.','ჩრდილების სამყაროში მკვდრები აღარ ისვენებენ. ჰადესი ტახტზე ზის და ცოცხლების მოსვლას ელოდება.':'In the realm of shadows the dead find no rest. Hades sits on his throne and waits for the living.','ღრუბლებს ზემოთ ზეციური ციხე დგას. აქ ზევსი წყვეტს ყველა ლეგენდის ბედს.':'Above the clouds stands the celestial castle. Here Zeus decides the fate of every legend.','მაგმის გოლემი':'Magma Golem','მექანიკური ურჩხული':'Clockwork Beast','ვარსკვლავური ბუ':'Starlight Owl','ქარიშხლის გარგოილი':'Storm Gargoyle','ყინულის კრისტალის მგელი':'Ice Crystal Wolf','ოქროს ხოჭო-რაინდი':'Gilded Beetle Knight','მაგმის ეშმაკი':'Magma Fiend','ქვიშის ვეშაპი':'Sand Wyrm','ჭაობის ურჩხული':'Shambling Mound','ბუ-დათვი':'Owlbear','ფერია-დრაკონი':'Faerie Dragon','🐲 რეიდი':'🐲 Raid','მიღწევა!':'Achievement!','🐲 კვირის რეიდი':'🐲 Weekly Raid','ცეცხლოვანი ტიამატი':'Fiery Tiamat','მაგმის ტიტანი':'Magma Titan','ლიჩების მეფე':'Lich King','ქარიშხლის გიგანტი':'Storm Giant','⏳ დღევანდელი შეტევები ამოიწურა':'⏳ No attacks left today','🏆 კვირის ბოსი დამარცხებულია!':'🏆 Weekly boss defeated!','🐲 კვირის ბოსი დამარცხებულია!':'🐲 Weekly boss defeated!','📺 +1 შეტევა რეკლამით':'📺 +1 attack with an ad','📺 რეიდის +1 ცდა!':'📺 +1 raid attack!','მწვანე რუნების მბრძანებელი':'Green Rune Lord','ცისფერი კრისტალის ტიტანი':'Blue Crystal Titan','ციური დრაკონი':'Celestial Dragon','ცის მშვილდოსანი':'Sky Archer','ეთერის გოლემი':'Aether Golem','მზის არწივი':'Sun Eagle','ჯოჯოხეთის ეშმაკი':'Pit Fiend','ბნელი ჯადოქარი':'Dark Magician','სულების მომკელი':'Soul Harvester','ქვესკნელის იმპი':'Underworld Imp','ყინულის მშვილდოსანი':'Ice Archer','ყინულის ჯადოქარი':'Ice Mage','თოვლის ჯიქი':'Snow Leopard','ობსიდიანის რაინდი':'Obsidian Knight','ცეცხლის ალი':'Fire Wisp','მაგმის გველი':'Magma Serpent','ჭაობის ჯადოქარი':'Bog Witch','კენტავრი':'Centaur','სოკო-მონსტრი':'Mushroom Monster','ხვლიკი მეომარი':'Lizard Warrior','გობლინების მხედართმთავარი':'Goblin Warlord','ორკების ბელადი':'Orc Chieftain','ტყის სული':'Forest Spirit','რკინისქერქა ხე':'Ironbark Tree','გიგანტური რწყილი':'Giant Flea','გიგანტური კურდღელი':'Giant Rabbit','ლიჩი':'Lich','გიგანტური ობობა':'Giant Spider','ტყის ყაჩაღი':'Forest Bandit','რქიანი ხარი':'Horned Bull','მოჩვენება':'Ghost','ჭაობის არსება':'Swamp Creature','მგელი':'Wolf','ვულკანური ურო':'Volcanic Maul','მზის გული':'Heart of the Sun','ნიავის მშვილდი':'Gale Bow','ჭექა-ქუხილის მშვილდი':'Thunderstorm Bow','ცის რისხვა':'Wrath of the Sky','ნისლის მოსასხამი და კოლბა':'Mist Cloak & Flask','ჩრდილის ქსოვილი და ელექსირი':'Shadow Weave & Elixir','ეთერის ფრთები და ფენიქსის ცრემლი':'Ether Wings & Phoenix Tear','შეგირდი მჭედელი':'Apprentice Blacksmith','ვულკანური რაინდი':'Volcanic Knight','მზის ავატარი':'Sun Avatar','ტყის ქურუმი':'Forest Priestess','ჭაობის აჩრდილი':'Swamp Wraith','მთვარის მისანი':'Moon Seer','ეთერის ქალღმერთი':'Ether Goddess','მთის მზვერავი':'Mountain Scout','ქარიშხლის მაცნე':'Storm Herald','ცის მბრძანებელი':'Sky Sovereign','საათის მექანიზმის მცველი':'Clockwork Sentinel','გამოღვიძებული':'Awakened','მითიური ევოლუცია':'Mythic Evolution','ᲩᲕᲔᲣᲚᲔᲑᲠᲘᲕᲘ':'BASIC','ამ გმირს ერთი სახე აქვს.':'This hero has one look.','✔️ ამ სახის არჩევა':'✔️ Choose this look','✨ გრაფიკა: მსუბუქი (სუსტი ტელეფონებისთვის)':'✨ Graphics: light (for weaker phones)','✨ გრაფიკა: მაღალი ხარისხი':'✨ Graphics: high quality','მონსტრების პარკი':'Monster Park','✨ ელიტური მონსტრი: იისფერი რგოლი, ×2.5 HP, ×3 ოქრო. 💰 საგანძურის გობლინი: არ გიტევს, 10 წამში გარბის, მოკალი და ×10 ოქრო. ბესტიარში (პროფილი) ყოველი მონსტრის ★ (10/100/1000 მოკვლა) = +1% ATK სამუდამოდ.':'✨ Elite monster: purple ring, ×2.5 HP, ×3 gold. 💰 Treasure Goblin: never attacks, flees in 10s, kill it for ×10 gold. In the Bestiary (Profile) each monster ★ (10/100/1000 kills) = +1% ATK forever.','📖 ბესტიარი':'📖 Bestiary','ბესტიარი':'Bestiary','საგანძურის გობლინი':'Treasure Goblin','ელიტური':'Elite','✨ ელიტური მონსტრი!':'✨ Elite monster!','💰 საგანძურის გობლინი!':'💰 Treasure Goblin!','🩸 ნახევარი სიცოცხლე!':'🩸 Half health!','💨 საგანძურის გობლინი გაიქცა!':'💨 The Treasure Goblin escaped!','❓ ჯერ არ შეგხვედრიათ':'❓ Not encountered yet','არ უტევს · 10 წამში გარბის · ×10 ოქრო':'Does not attack · flees in 10s · ×10 gold','ყოველი მონსტრის ★ (10 / 100 / 1000 მოკვლა) = +1% ATK სამუდამოდ. დააჭირეთ მონსტრს ინფორმაციისთვის.':'Each monster ★ (10 / 100 / 1000 kills) = +1% ATK forever. Tap a monster for info.','მოკლული:':'Killed:','შემდეგი ★:':'Next ★:','💰 საგანძურის გობლინი დაიჭირეთ!':'💰 Treasure Goblin caught!','ბოროტი ენტი':'Evil Ent','ბოროტი სული':'Evil Spirit','ბუ-ჯადოქარი':'Owl Witch','ვამპირი':'Vampire','ზომბი':'Zombie','თეთრი მელა':'White Fox','თოვლის აჩრდილი':'Snow Wraith','იეტი':'Yeti','კვამლის აჩრდილი':'Smoke Wraith','კობოლდი':'Kobold','ლავის დრაკონი':'Lava Dragon','ლავის ძაღლი':'Lava Hound','მაგმის ჭია':'Magma Worm','მამონტი':'Mammoth','ობობა-დედოფალი':'Spider Queen','ოქროს დრაკონი':'Golden Dragon','ოქროს ლომი':'Golden Lion','პეგასი':'Pegasus','ტყის დრაკონი':'Forest Dragon','ტყის მგელი':'Forest Wolf','ტყის ფერია':'Forest Fairy','ტყის ღორი':'Wild Boar','ქარიშხლის ცხენი':'Storm Horse','ქვის გოლემი':'Stone Golem','ღამურა-ლორდი':'Bat Lord','ღრუბლის სპრაიტი':'Cloud Sprite','ყინულის ბუ':'Ice Owl','ყინულის დრაკონი':'Ice Dragon','ყინულის ელემენტალი':'Ice Elemental','ყინულის პინგვინი':'Ice Penguin','შხამიანი გველი':'Venom Snake','ჩონჩხი-რაინდი':'Skeleton Knight','ცეცხლის იმპი':'Fire Imp','ცეცხლის მორიელი':'Fire Scorpion','ცეცხლის ფრინველი':'Firebird','ცის ვეშაპი':'Sky Whale','ცის ტიტანი':'Sky Titan','ძვლის დრაკონი':'Bone Dragon','ჯოჯოხეთის ძაღლი':'Hellhound','ჰარპია':'Harpy','ფენიქსის ფარი':'Phoenix Shield','განკურნება':'Heal','მიწისძვრა':'Earthquake','ელვის წვიმა':'Lightning Storm','ძილის ოსტატი':'Sleep Master','ავტო-გაძლიერება':'Auto-upgrade','ოქროს თავისით ხარჯავს ყველაზე სასარგებლო გაძლიერებაზე (💡)':'Spends gold on its own on the most useful upgrade (💡)','👑 ბოსი!':'👑 Boss!','👆 შეტევა':'👆 Attack','👆 დააჭირეთ: ხელით შეტევა დამატებით ზიანს აყენებს':'👆 Tap: a manual attack deals extra damage','👆 გახსენით გმირები':'👆 Open Heroes','👆 გააძლიერეთ რაინდი ოქროთი':'👆 Level up the Knight with gold','👆 გახსენით მაღაზია':'👆 Open the Shop','👆 იყიდეთ პირველი ნივთი: ავტომატურად ჩაიცმება':'👆 Buy your first item: it is equipped automatically','👆 დაბრუნდით ბრძოლაში. წარმატებები! 🎉':'👆 Back to battle. Good luck! 🎉','(ჯერ დააგროვეთ ოქრო)':'(collect some gold first)','გამოტოვება':'Skip','🎉 სწავლება დასრულდა! დანარჩენს ❓ ღილაკში ნახავთ':'🎉 Tutorial complete! Find more under the ❓ button','სამყაროს მბრძანებელი':'Realm Lord','ტიამატი':'Tiamat','უძველესი ენტი':'Ancient Ent','ცეცხლის ტიტანი':'Fire Titan','ყინულის დედოფალი':'Ice Queen','ჰადესი':'Hades','ზევსი':'Zeus','28 დღე ზედიზედ':'28 days in a row','ბოსების მკვლელი':'Boss Slayer','ზიანი ბოსებზე':'damage to bosses','🥉 ბრინჯაო':'🥉 Bronze','🥈 ვერცხლი':'🥈 Silver','🥇 ოქრო':'🥇 Gold','💎 პლატინა':'💎 Platinum','🔷 ალმასი':'🔷 Diamond','🔮 მითიური':'🔮 Mythic','🌟 ლეგენდარული':'🌟 Legendary','👑 ღვთაებრივი':'👑 Divine','ქარიშხლის მონადირე':'Storm Hunter','ელვის ავაზა':'Lightning Panther','ქარიშხლის მშვილდი':'Storm Bow','ქარიშხლის აბჯარი':'Storm Armor','ქარიშხლის კაპიუშონი':'Storm Hood','ქარიშხლის ხელთათმანი':'Storm Gloves','ქარიშხლის ჩექმები':'Storm Boots','ქარიშხლის ამულეტი':'Storm Amulet','ქარიშხლის ბეჭედი':'Storm Ring','ქარიშხლის ქამარი':'Storm Belt','ქარიშხლის სეტი':'Storm Set','მონადირე':'Hunter','ელვისებური შეტევა: გუნდის უძლიერესი დარტყმა.':'Lightning attacks: the strongest strike on the team.','🌟 გაიხსნება პირველი დიდი აღორძინების შემდეგ':'🌟 Unlocks after your first Great Rebirth','დიდი აღორძინება':'Great Rebirth','💠 ტალანტები':'💠 Talents','💍 რელიქვიები':'💍 Relics','· მონსტრები ×':'· monsters ×','🏆 რეკორდი ამ სამყაროში:':'🏆 Best in this realm:','💠 მიიღებთ:':'💠 You get:','➡️ შემდეგი:':'➡️ Next:','🌍 ახლა:':'🌍 Now:','მითიური ველი':'Mythic Field','ჯადოსნური ტყე':'Enchanted Forest','ვულკანის მიწა':'Volcanic Lands','ყინულის სამეფო':'Frost Kingdom','ქვესკნელი':'Underworld','ცის სამეფო':'Sky Kingdom','ომის ღმერთი':'God of War','უკვდავება':'Immortality','მიდასის ხელი':'Midas Touch','მხეცების მეფე':'King of Beasts','ცეცხლოვანი სული':'Fiery Soul','კრისტალების მაღარო':'Crystal Mine','სულების მწყემსი':'Soul Shepherd','დროის ოსტატი':'Time Master','ომის რქა':'War Horn','სიცოცხლის თესლი':'Seed of Life','კლდის ფარი':'Rock Shield','მეფის გვირგვინი':'Royal Crown','ბროლის გული':'Crystal Heart','ვარსკვლავის ცრემლი':'Star Tear','სამკურნალო ბალახი':'Healing Herb','ფენიქსის ბუმბული':'Phoenix Feather','მხეცის კბილი':'Beast Fang','კოშკის გასაღები':'Tower Key','ბოსის 💎':'boss 💎','კოშკის 💎':'tower 💎','რეგენერაცია':'regen','ახალი სამყარო':'New realm','პირველი ევოლუცია':'First evolution','რელიქვია':'relics','სამყარო':'realms','სამყაროს მბრძანებელი':'Realm Lord','💚 ბოსმა სიცოცხლე აღიდგინა!':'💚 The boss healed itself!','🛡️ ბოსის ფარი გატყდა!':'🛡️ The boss shield broke!','🏆 სამყარო დაპყრობილია! 🌟 გადადით შემდეგ სამყაროში':'🏆 Realm conquered! 🌟 Move on to the next realm','ოქროს კვირა':'Gold Week','ბოსების შემოსევა':'Boss Invasion','სულების კვირა':'Soul Week','კოშკის კვირა':'Tower Week','✨ ევოლუცია':'✨ Evolve','ევოლუცია':'evolution','დღე':'days','🦸‍♂️ მონადირე':'🦸‍♂️ Hunter','არ გაქვთ საკმარისი 💠 ნაპერწკალი!':'Not enough 💠 sparks!','💠 ნაპერწკალი':'💠 sparks','⚡ გამოტოვებული ტალღების ბოსები 🌌 სულს არ იძლევიან, მხოლოდ ბრძოლაში დამარცხებული':'⚡ Skipped bosses give no 🌌 souls, only bosses you defeat in battle','✅ აღორძინება ხელმისაწვდომია':'✅ Rebirth available','⚠️ ამ ციკლში ბოსებისგან სული ჯერ არ შეგიგროვებიათ.':'⚠️ You haven’t collected any souls from bosses this run yet.','⚡ ერთი დარტყმით!':'⚡ One hit!','⚡ ერთი დარტყმა':'⚡ One hit','⏳ აღორძინებისას დაგემატებათ:':'⏳ Added on rebirth:','🌌 აღორძინებისას მიიღებთ:':'🌌 You get on rebirth:','(აღორძინებისას)':'(on rebirth)','(🌌 ამ ბოსის სული უკვე აღებულია)':'(🌌 this boss soul is already collected)','შემდეგი:':'Next:','დამარცხებული':'defeated','ბოსი ძალიან ძლიერი აღმოჩნდა.':'The boss was too strong.','დრო ამოიწურა ({#} წმ).':'Time ran out ({#}s).','გააძლიერეთ გუნდი და სცადეთ ისევ':'Power up your team and try again','დამარცხება':'Defeat','➡️ გაგრძელება':'➡️ Continue','გამარჯვება!':'Victory!','🎯 დავალებები':'🎯 Quests','🏰 კოშკი ·':'🏰 Tower ·','🌌 ამ ციკლში შეგროვდა:':'🌌 Collected this run:','🔁 აღორძინების შემდეგ ხელახლა:':'🔁 Again after rebirth:','🎯 ყოველდღიური დავალებები':'🎯 Daily quests','🏰 ბოსების კოშკი':'🏰 Boss Tower','🎯 დავალება შესრულდა!':'🎯 Quest complete!','სართული':'Floor','🟢 მარტივი':'🟢 Easy','🟡 შესაძლებელი':'🟡 Possible','🔴 ძალიან ძლიერია':'🔴 Too strong','ვარსკვლავები':'stars','სულების ბეჭედი':'Soul Ring','სული ყოველ ბოსზე':'soul per boss','სულების დამჭერი':'Soul Catcher','სამუდამო':'permanent','სულების ნივთები':'Soul items','ყოველი ახალი ბოსი:':'Every new boss:','რაოდენობა იზრდება ტალღასთან ერთად':'amount grows with your wave','ბორბლის დატრიალება':'Wheel spin','მომგებიანი':'better value','დამატებითი':'Extra','უნიკალური ნივთები':'Unique items','მოქმედებს აღორძინებამდე':'lasts until rebirth','ბერსერკის ტოტემი':'Berserker Totem','დარტყმის ზიანი':'Strike damage','ბოსის სკივრი':'Boss Chest','კრისტალი ბოსებისგან':'crystals from bosses','კრისტალები':'Crystals','სთ-ში':'h','მხოლოდ ნახვა':'view only','ყველა დროის':'all time','კვირის ბოლოს':'Week ends in','რეიტინგი: ყველაზე მაღალი ტალღა':'Ranking: highest wave','ოფლაინში ჩანს მხოლოდ თქვენი შედეგი':'Offline only your own result is shown'
};
let _wre=null;
const I18N_NUM=/(?<![\wႠ-ჿ])[+\-−]?\d+(?:[.,]\d+)*(?:e\+?\d+)?(?:qad|qid|sxd|spd|ocd|nod|qa|qi|sx|sp|oc|no|dc|ud|dd|td|vg|k|m|b|t)?(?!\w)/g;
const I18N_GEO=/[Ⴀ-ჿ]/;
/* v138: translated texts are remembered, the same text is not translated again on every redraw */
const I18N_C=new Map();
function trText(v){
 if(!I18N_GEO.test(v))return v;const hit=I18N_C.get(v);if(hit!==undefined)return hit;const r=trText0(v);if(I18N_C.size>6000)I18N_C.clear();I18N_C.set(v,r);return r}
function trText0(v){
 const lead=v.match(/^\s*/)[0],trail=v.match(/\s*$/)[0],core=v.trim();
 const nums=[],key=core.replace(I18N_NUM,m=>{nums.push(m);return '{#}'});
 let out=I18N_T[key];
 if(out!=null){let i=0;out=out.replace(/\{#\}/g,()=>nums[i++]??'')}
 else{
  out=core;for(const [re,rep] of I18N_R)out=out.replace(re,rep);
  if(!_wre){const ks=Object.keys(I18N_W).sort((a,b)=>b.length-a.length).map(k=>k.replace(/[.*+?^${}()|[\]\\]/g,'\\$&'));
   _wre=new RegExp('(?<![\\u10A0-\\u10FF])(?:'+ks.join('|')+')(?![\\u10A0-\\u10FF])','g')}
  out=out.replace(_wre,m=>I18N_W[m])}
 return lead+out+trail}
/* v144: more languages. ka = Georgian (the source), en = English (tables above), ru / tr / zh = from English via I18N_X */
const LANGS=['ka','en','ru','tr','zh'],LANG_N={ka:'ქართული',en:'English',ru:'Русский',tr:'Türkçe',zh:'中文'};
const isX=()=>LANG!=='ka'&&LANG!=='en'&&typeof I18N_X!=='undefined'&&I18N_X[LANG];
const _xc={};const reEsc=k=>k.replace(/[.*+?^${}()|[\]\\]/g,'\\$&');
function xPrep(l){if(_xc[l])return _xc[l];const D=I18N_X[l];
 const R=D.R.map(([en,x])=>{const parts=en.split(/(\$\d)/);let re='';const order=[];for(const p of parts){const m=p.match(/^\$(\d)$/);if(m){re+='(.+?)';order.push(+m[1])}else re+=reEsc(p)}return [new RegExp('^'+re+'$'),x,order]});
 const ks=Object.keys(D.E).filter(k=>k.length>=3&&/[A-Za-z]/.test(k)).sort((a,b)=>b.length-a.length).map(reEsc);
 const RP=R.filter(([re])=>!/^\^\(|\(\.\+\?\)\$$/.test(re.source)).map(([re,x,o])=>[new RegExp(re.source.slice(1,-1),'g'),x,o]); // the same rules inside a longer text
 return _xc[l]={D,R,RP,W:new RegExp('(?<![A-Za-z])(?:'+ks.join('|')+')(?![A-Za-z])','g'),C:new Map()}}
/* v146: one whole phrase: exact text, text with numbers, a rule, or any of these after a leading emoji ("⚙️ Settings & save") */
function xFull(P,c,deep){let o=P.D.E[c];if(o!=null)return o;
 const nums=[],tpl=c.replace(I18N_NUM,x=>{nums.push(x);return '{#}'}),t=P.D.T[tpl];if(t!=null){let i=0;return t.replace(/\{#\}/g,()=>nums[i++]??'')}
 for(const [re,x,order] of P.R){const mm=c.match(re);if(mm)return x.replace(/\$(\d)/g,(_,d)=>xCap(P,mm[order.indexOf(+d)+1]))}
 if(!deep){const e=c.match(/^([^\p{L}\p{N}{+\-]+)(\p{L}[\s\S]*)$/u);if(e&&(o=xFull(P,e[2],1))!=null)return e[1]+o}
 return null}
function xCap(P,g){if(g==null)return '';if(P.D.E[g]!=null)return P.D.E[g];const e=g.match(/^([^\p{L}\p{N}]+)(\p{L}[\s\S]*)$/u);return e&&P.D.E[e[2]]!=null?e[1]+P.D.E[e[2]]:g}
function trX(v){if(!/[A-Za-z]/.test(v))return v;const P=xPrep(LANG),h=P.C.get(v);if(h!==undefined)return h;
 const m=v.match(/^(\s*)([\s\S]*?)(\s*)$/),core=m[2];let out=xFull(P,core);
 if(out==null){out=core.includes(' · ')?core.split(' · ').map(sg=>xFull(P,sg)??sg).join(' · '):core; // "a · b · c": each part on its own first
  for(const [re,x,order] of P.RP)out=out.replace(re,(...mm)=>x.replace(/\$(\d)/g,(_,d)=>xCap(P,mm[order.indexOf(+d)+1])));
  const nums=[];const tp=out.replace(I18N_NUM,x=>{nums.push(x);return '{#}'});for(const k in P.D.T){if(k.length>6&&tp.includes(k)){let i=0;const before=tp.split(k)[0],nb=(before.match(/\{#\}/g)||[]).length;out=tp.replace(k,P.D.T[k]);out=out.replace(/\{#\}/g,()=>nums[i++]??'');break}}
  out=out.replace(P.W,w=>P.D.E[w])}
 out=m[1]+out+m[3];if(P.C.size>6000)P.C.clear();P.C.set(v,out);return out}
const I18N_LAST=new WeakMap(); // what we wrote into a text node, so our own change is not translated twice
const I18N_ORIG=new WeakMap();
function trNode(n){
 const p=n.parentNode;if(!p||/^(SCRIPT|STYLE)$/.test(p.nodeName))return;
 const v=n.nodeValue;if(I18N_LAST.get(n)===v)return;const geo=I18N_GEO.test(v),x=isX();if(!geo&&!x)return;
 let t=v;const notr=p.closest&&p.closest('[data-notr]');
 if(notr)t=v==='მებრძოლი'?(x?(I18N_X[LANG].E.Warrior||'Warrior'):'Warrior'):v; // player names stay as typed
 else{if(geo)t=trText(v);if(x)t=trX(t)}
 if(t!==v){if(!I18N_ORIG.has(n))I18N_ORIG.set(n,v);I18N_LAST.set(n,t);n.nodeValue=t}}
function trTree(root){
 if(root.nodeType===3)return trNode(root);
 if(root.nodeType!==1||/^(SCRIPT|STYLE)$/.test(root.nodeName))return;
 const w=document.createTreeWalker(root,NodeFilter.SHOW_TEXT);let n;while(n=w.nextNode())trNode(n);
 const els=root.querySelectorAll?[root,...root.querySelectorAll('[placeholder],[title]')]:[];
 for(const e of els)for(const a of ['placeholder','title']){const v=e.getAttribute&&e.getAttribute(a);if(!v||e.dataset['ka'+a]!=null&&e.dataset['tr'+a]===v)continue;const geo=I18N_GEO.test(v),x=isX();if(!geo&&!x)continue;let t=geo?trText(v):v;if(x)t=trX(t);if(t!==v){if(e.dataset['ka'+a]==null)e.dataset['ka'+a]=v;e.dataset['tr'+a]=t;e.setAttribute(a,t)}}}
let i18nObs=null;
function i18nRestore(){const w=document.createTreeWalker(document.body,NodeFilter.SHOW_TEXT);let n;
 while(n=w.nextNode()){const o=I18N_ORIG.get(n);if(o!=null){n.nodeValue=o;I18N_ORIG.delete(n);I18N_LAST.delete(n)}}
 document.querySelectorAll('[data-kaplaceholder],[data-katitle]').forEach(e=>{for(const a of ['placeholder','title']){const v=e.dataset['ka'+a];if(v!=null){e.setAttribute(a,v);delete e.dataset['ka'+a];delete e.dataset['tr'+a]}}})}
function applyLang(){
 document.documentElement.lang=LANG==='zh'?'zh-Hans':LANG;
 document.title=LANG==='ka'?'ფენიქსის ფიცი':'Phoenix Oath';
 const b=$('lang-btn');if(b)b.textContent=LANG.toUpperCase();
 i18nRestore();
 if(LANG!=='ka'){
  trTree(document.body);
  if(!i18nObs){i18nObs=new MutationObserver(ms=>{if(LANG==='ka')return;for(const m of ms){if(m.type==='characterData')trNode(m.target);else m.addedNodes.forEach(trTree)}});
   i18nObs.observe(document.body,{subtree:true,childList:true,characterData:true})}
 }else if(i18nObs){i18nObs.disconnect();i18nObs=null}}
/* first start: the phone's language (Georgian, English, Russian and its neighbours, Turkish, Chinese) */
function langAuto(){const n=(navigator.language||'').toLowerCase();return /^ka/.test(n)?'ka':/^(ru|uk|be|kk|ky|uz|tg|hy|az)/.test(n)?'ru':/^tr/.test(n)?'tr':/^zh/.test(n)?'zh':'en'}
function setLang(l){LANG=LANGS.includes(l)?l:'ka';saveSettings();applyLang();try{chapterTint();lastCh=null}catch(e){}try{ui();renderBoosts();if(!$('wheel-modal').classList.contains('hidden'))openWheel();if(!$('set-modal').classList.contains('hidden'))renderSettings()}catch(e){}}
function toggleLang(){setLang(LANGS[(LANGS.indexOf(LANG)+1)%LANGS.length])}
