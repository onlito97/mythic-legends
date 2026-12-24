# ფენიქსის ფიცი — Android

Idle RPG თამაში Android-ისთვის. თამაში არის HTML/JS (`app/src/main/assets/`), ხოლო `MainActivity.java` მას WebView-ში აჩვენებს (ინტერნეტის გარეშე).

- **აწყობა:** GitHub → Actions → „Build Android app“ → Run workflow. ჯერ ეშვება ტესტები, შემდეგ აწყობა. მზა `.aab` და `.apk` ჩანს Artifacts-ში.
- **ხელმოწერა:** საჭიროა 4 GitHub Secret: `KEYSTORE_BASE64`, `KEYSTORE_PASSWORD`, `KEY_ALIAS`, `KEY_PASSWORD`.
- **ვერსია:** versionCode = Actions-ის build-ის ნომერი, ავტომატურად იზრდება.
- **მაღაზიის ტექსტები და ბანერი:** `store/`
- **კონფიდენციალურობის პოლიტიკა:** `docs/privacy-policy.html` (GitHub Pages).

Package: `ge.mythiclegends.idlerpg` · minSdk 24 · targetSdk 36

## ფაილების სტრუქტურა

```
app/src/main/assets/
  index.html          გვერდის მარკაპი (ჩანართები, ფანჯრები)
  styles.css          ყველა სტილი ერთ ფაილში (სექციების კომენტარები აჩვენებს, საიდან მოვიდა)
  js/01-data.js       მონაცემები: გმირები, ცხოველები, მონსტრები, ნივთები, სამყაროები, ტალანტები…
  js/02-state.js      შენახვა/ჩატვირთვა, მიგრაციები
  js/03-balance.js    ბალანსის ფორმულები: მონსტრის HP/ATK, ოქრო, სულები, გუნდის სტატები
  js/04-battle.js     ბრძოლის ციკლი
  js/05-economy.js    გაძლიერება, ყიდვა, აღორძინება
  js/06-ui.js         ინტერფეისი, ფანჯრები, რეკლამა, შენახვის კოდი
  js/07…11-*.js       დავალებები, კოშკი, სცენა, ეფექტები, ბორბალი, ხმა, სწავლება
  js/12-i18n.js       ინგლისური თარგმანი
  js/13-init.js       გაშვება
  art/ hero/ mon/ realms/ animations/   სურათები (webp)
docs/                 ვებ-ვერსია (GitHub Pages) — assets-ის ასლი, ხელით ნუ შეცვლით
tools/                ტესტები და დამხმარე სკრიპტები
```

JS ფაილები ერთ გლობალურ სივრცეს იზიარებენ და `index.html`-ში ნომრის მიხედვით იტვირთება. ფაილის დამატებისას ის `index.html`-შიც ჩაამატეთ.

## ცვლილების შემდეგ

```
pip install playwright && python -m playwright install chromium   # ერთხელ
python3 tools/test_game.py      # თამაში შეცდომების გარეშე იტვირთება? ბალანსი უცვლელია? ერთ დროს ერთი ფანჯარა?
python3 tools/sync_web.py       # docs/ და sw.js განახლება (ქეშის ვერსია ავტომატურია)
```

- **ბალანსის შეცვლა განზრახ:** `python3 tools/test_game.py --update-golden` ახალ ციფრებს ეტალონად შეინახავს. ტესტი ასევე ბეჭდავს ახალი მოთამაშის 6-საათიან პროგრესს (რომელ წუთზე აღწევს ტალღა 25/50/100-ს).
- **CSS-ის შეცვლა:** `tools/style_snapshot.py` ყველა ელემენტის გამოთვლილ სტილს ადარებს ცვლილებამდე და შემდეგ; `tools/css_prune.py` შლის დეკლარაციებს, რომლებიც ვერასდროს იმარჯვებენ.
- GitHub Actions იგივე ტესტებს უშვებს ყოველ push-ზე, აწყობამდე.
