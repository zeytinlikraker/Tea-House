# Çay Evi (Tea House)

Arkada video/dizi izlerken yanda açık tutulan, rahatlatıcı, süre sınırı olmayan pixel art browser oyunu.
Referans: https://github.com/zeytinlikraker/kedi-tamagotchi
Depo: https://github.com/zeytinlikraker/Tea-House
Oyna (GitHub Pages, `main` kökü): https://zeytinlikraker.github.io/Tea-House/

## Durum
- Aşama: Adım 6 tamam (dükkan, yeni malzemeler, fincan çeşitleri, kedi eşyaları ve renkleri, süsler).
- Sıradaki adım: Adım 7 (cozy detaylar, denge, README, GitHub Pages kontrolü).

## Çalışma kuralları
- Plan kesinleşmeden ve kullanıcı onaylamadan dosya değiştirilmez.
- Adım adım ilerlenir; her adım sonunda bu dosyadaki "Durum" ve "Günlük" güncellenir.
- Gereksiz comment yazılmaz.
- Harici görsel/ses asset'i yok. Her şey kodla üretilir.
- Kullanıcıyla iletişim ve bu dosya Türkçe; oyun içi metinler ve kod tanımlayıcıları İngilizce.

## Onaylanan kararlar
- Ekran 360x480 dikey.
- Web font yok, sistem fontu.
- Müşteriler yalnızca insan. Kedi müşteri olmaz; dükkanın kedisi pervazda durur (kullanıcı kedileri çok seviyor).
- Demlik pencere önünde durmaz; tezgahın sağındaki ocağın üstündedir, demlerken fincana gidip geri döner.
- Oyun dili İngilizce, ileride başka diller eklenebilir.
- Fincan çeşitleri yalnızca görsel fark yaratır.
- Kedi eşyalarının hepsi istendi: minder, yumak, mama kabı, kedi renkleri.

## Sahne notları
- Çizim koordinatları sanat pikselidir (180x240); sahnede `PX` ile çarpılır.
- `outside` texture en altta, `room` texture üstte; camın olduğu alan saydamdır, dış dünyadaki hareketli şeyler böylece kendiliğinden kırpılır.
- Derinlik: 0-4 dış dünya, 10-11 oda ve tabela, 20-21 pervazdaki kedi, 29-33 ocak ve fincan, 22 müşteri, 41-46 dökülen su, uçan demlik, malzemeler ve servis fincanı, 50-52 balon, kalp, para.
- Kedi baştan dükkandadır (pervazın solu). Tıklayınca gözünü açar, kalp çıkar; mırlama sesi Adım 4'te.
- Müşteri için pencerenin orta/sağ kısmı, fincan için tezgahtaki yeşil örtü ayrıldı.

## Tezgah düzeni (sanat pikseli)
- 134-146 bilgi barı (her şeyin üstünde, derinlik 60-61); 150-192 tezgah üstü: örtü ve fincan ortada, ocak ve demlik sağda, düğmeler solda (üstte `Serve`/`Ring bell`, altta `Empty`).
- Müşteri pervazın sağında durur (x 125), alt kenarı 134 (bilgi barının üst kenarı); konuşma balonu pencerenin üstünde.
- Raflar `SHELVES = [215, 237]`: üst raf bazlar + ekstralar, alt raf aromalar. Yuva genişliği en fazla 18, kalabalık rafta kendiliğinden daralır (6 baz + 5 ekstrada 15). Raf dolu; yeni malzeme eklenirse düzen yeniden düşünülmeli.
- Pervaz (alt kenar 126): kedi x 20, minder x 18, yumak x 62 (sadece süs), mama kabı x 81, radyo x 146. Saksı (137, 20) camın sağ üstünde, ışık zinciri perde borusunun altında.
- HUD: para solda, defter x 40, dükkan x 56, tabela 65-115, ses x 148, ayar x 168.
- Yeni malzeme: `data/ingredients.js` kaydı + `art/ingredients.js` ikonu + `art/cups.js` süslemesi + `en.js` adı.

## Ses notları
- Efektler `audio/sfx.js` içinde `(ctx, out, zaman)` fonksiyonlarıdır; `OfflineAudioContext` ile ölçülebilir. Yeni ses: oraya ekle, `audio.play(ad)`.
- Tarayıcı kuralı gereği ses ilk tıklama/tuştan sonra başlar. Sekme gizlenince durur.
- Varsayılanlar: ana 0.7, yağmur 0.55, efekt 0.65. Müzik yok.
- Phaser'ın kendi sesi kapalı (`noAudio`); `input.windowEvents: false` HTML panel tıklamalarının sahneye geçmesini önler.

## Dil desteği
- Oyuncuya görünen her metin `src/i18n/en.js` içinde anahtarla tutulur, `t(key, params)` ile okunur.
- `data/` dosyaları metin içermez, yalnız id; ad ve cümleler i18n anahtarlarından gelir (ör. `ingredient.mint.name`, `request.warm_up.line1`).
- Yeni dil: yeni bir sözlük dosyası + `i18n/index.js` kaydı. Eksik anahtar İngilizceye düşer.
- Dil seçimi `cay_evi_settings` içinde saklanır.

## Fincan çeşitleri
- `data/cups.js`: `{ id, price, shape, colors, narrow? }`; çizim `art/cups.js` içinde (tezgah fincanı, dükkan önizlemesi, müşterinin elindeki küçük hali ve çay rengi).
- Şekiller: `classic`, `mug`, `tulip` (ince belli, sıvı camdan görünür), `cat`. Çeşitler: classic 0, blossom 60, mug 80, tulip 120, cat_mug 150.
- Seçili fincan `cupStyle`. Puanlamaya etkisi yoktur.

## Dükkan
- `data/upgrades.js`: kedi renkleri (ginger 0, grey 70, cream 70, black 90, calico 120) ve süsler (yarn 35, bowl 50, cushion 65, plant 55, lights 100, radio 130).
- `systems/shop.js`: katalog, sahiplik, satın alma. Malzemeler `unlocked`, diğerleri `owned` listesinde; süsler `hidden` ile kaldırılıp geri konur.
- Satın alınan fincan/renk hemen kullanılır. `shop` olayı `{ action: 'bought' | 'changed', item }`.
- Etkileşimler: mama kabı ve kedi tıklanınca sevilir; radyo kısa bir ezgi çalar. Buzlu içecekte buhar yok.
- Her şeyin toplamı yaklaşık 2240 para (denge Adım 7'de).

## Teknoloji
- Phaser 3.60 (CDN), vanilla HTML/CSS/JS, ES modules, build adımı yok
- Web Audio API, LocalStorage
- Yerelde çalıştırma: proje klasöründe `python -m http.server 8000` (veya `npx serve`)

## Dosya yapısı
```
Tea House/
├─ index.html
├─ style.css
├─ CLAUDE.md
├─ README.md
├─ .gitignore
├─ package.json              sadece "type": "module" ve test komutu
├─ src/
│  ├─ main.js                Phaser config
│  ├─ i18n/
│  │  ├─ index.js            t()
│  │  └─ en.js
│  ├─ data/                  saf veri, mantık yok
│  │  ├─ ingredients.js
│  │  ├─ requests.js
│  │  ├─ customers.js
│  │  ├─ cups.js
│  │  └─ upgrades.js
│  ├─ core/
│  │  ├─ GameState.js        tek doğruluk kaynağı + olaylar
│  │  ├─ Settings.js         `cay_evi_settings`
│  │  └─ SaveManager.js      `cay_evi_save`, doğrulama, yedek
│  ├─ systems/               Phaser ve DOM bilmez, test edilebilir
│  │  ├─ brew.js             fincan işlemleri, profil, renk, tarif anahtarı
│  │  ├─ scoring.js          eşleşme, bahşiş, istek yapılabilir mi
│  │  ├─ customerFlow.js     müşteri/istek seçimi, aşama sırası
│  │  ├─ notebook.js         defter kayıtları, ad, favori, sıralama
│  │  └─ shop.js
│  ├─ scenes/
│  │  ├─ BootScene.js        texture üretimini çağırır
│  │  └─ TeaShopScene.js     sahneyi kurar, nesneleri bağlar
│  ├─ art/                   piksel çizim kodu
│  │  ├─ palette.js
│  │  ├─ pixel.js            ortak yardımcılar
│  │  ├─ room.js            dış manzara, duvar, pencere, tezgah
│  │  ├─ cat.js             dükkan kedisi
│  │  ├─ stove.js           demlik, ocak ve alev
│  │  ├─ decor.js           pervaz eşyaları, saksı, ışıklar, radyo
│  │  ├─ icons.js           ses ve ayar simgeleri
│  │  ├─ ingredients.js
│  │  ├─ cups.js
│  │  └─ customers.js
│  ├─ objects/               canlı sahne nesneleri
│  │  ├─ WindowView.js      yağmur, camdaki damlalar, ışıklar, yoldan geçen
│  │  ├─ Cat.js
│  │  ├─ Decor.js           süsler ve kedi eşyaları
│  │  ├─ Stove.js           ocak, demlik hareketi, buhar
│  │  ├─ Cup.js             demleme, damlatma, boşaltma, buhar
│  │  ├─ Shelf.js           kavanozlar
│  │  ├─ Button.js          tezgah üstü düğmeler
│  │  ├─ InfoLine.js        pervaz altındaki bilgi satırı
│  │  ├─ Customer.js        geliş, yudumlama, tepki, ayrılış zamanlaması
│  │  ├─ Arms.js            fincanı tutan kollar ve eller
│  │  ├─ SpeechBubble.js
│  │  ├─ CoinCounter.js
│  │  ├─ HudControls.js     ses ve ayar düğmeleri, M tuşu, loşluk
│  │  └─ Customer.js
│  ├─ audio/
│  │  ├─ AudioManager.js     kanallar, ses seviyeleri, ilk dokunuşta açılış
│  │  ├─ synth.js            ortak ses yardımcıları
│  │  ├─ wireSounds.js       oyun olayları -> ses
│  │  ├─ sfx.js
│  │  └─ ambience.js
│  └─ ui/                    HTML panelleri
│     ├─ dom.js
│     ├─ Overlay.js         ortak panel (aynı anda tek panel)
│     ├─ Notebook.js
│     ├─ Shop.js
│     └─ SettingsPanel.js
└─ tests/
   ├─ brew.test.js           node --test
   ├─ visit.test.js
   ├─ settings.test.js
   ├─ save.test.js
   └─ shop.test.js
```

Referanstan farkı: dev tek dosyalar (BootScene ~1700, GameScene ~1300 satır) ve `scenes/` altındaki kopya dosyalar tekrarlanmaz.

## Ekran düzeni (360x480, dikey)
```
┌──────────────────────────┐
│ para        defter dükkan ses │  HUD
│ ┌──────────────────────┐ │
│ │ pencere: yağmur,     │ │
│ │ akşam ışığı          │ │
│ └──────────────────────┘ │
│    müşteri (pencere kenarında) │
│══════════ tezgah ════════│
│ [baz çay kavanozları]    │
│       [ fincan ]         │
│ [aroma / ekstra kutuları]│
│  [Boşalt]      [Servis]  │
└──────────────────────────┘
```

## Görsel yaklaşım
- Sanat pikseli = 2x2 canvas pikseli; `pixelArt: true`, `Scale.FIT`.
- Küçük sprite'lar (kavanoz, yaprak, yüz): string dizisi piksel haritası + palet anahtarları.
- Büyük yüzeyler (ahşap, duvar, gökyüzü): prosedürel dikdörtgen/dither.
- Texture'lar Boot'ta bir kez üretilir; animasyon için az sayıda kare.
- Müşteriler (insan) katmanlı: gövde + baş + saç + aksesuar + palet.
- Fincan: sıvı rengi malzeme ağırlıklarından karışır; süt açar; limon dilimi, nane yaprağı, buz vb. üstte görünür; buhar parçacıkları.
- Dikkat dağıtmama: düşük doygunluk ve kontrast, yanıp sönme yok, yavaş hareket, 30 FPS sınırı, "loşluk" ayarı.
- Dış dünya detayları: yağmur, camda süzülen damla, sokak lambası, ara sıra şemsiyeli yolcu, kuş, kedi.
- Web font kullanılmaz (sistem fontu).
- Dosyalar ihtiyaç duyulan adımda oluşturulur; boş taslak dosya tutulmaz.

## Ses
- Kanallar: ana, ortam (yağmur), efekt. Her biri kaydırıcılı; HUD'da tek tık sessiz, `M` kısayolu.
- İlk açılışta düşük seviye; AudioContext ilk tıklamada başlar. Müzik yok (ileride, varsayılan kapalı).
- Yağmur: döngülü gürültü + lowpass + rastgele damla tıkları.
- Kapı zili: iki sine tını. Su: bandpass gürültü, frekansı yükselir. Fincan: kısa yüksek sine. Para: yumuşak iki nota.

## Malzemeler
```js
{ id: 'mint', type: 'aroma', color: 0x8fbf7f, tint: 0.2,
  tags: { fresh: 3, energizing: 1 }, garnish: 'leaf', price: 0 }
```
Etiketler: warm, fresh, sweet, calm, energizing, creamy, fruity, spicy, floral

| Başlangıç | Tür | Etiketler |
|---|---|---|
| Siyah çay | baz | warm 2, energizing 2 |
| Yeşil çay | baz | warm 1, fresh 1, calm 1 |
| Nane | aroma | fresh 3, energizing 1 |
| Limon | aroma | fresh 2, energizing 1, fruity 1 |
| Tarçın | aroma | warm 2, spicy 3 |
| Papatya | aroma | calm 3, floral 2 |
| Bal | ekstra | sweet 3, creamy 1 |
| Süt | ekstra | creamy 3, sweet 1 |

| Dükkandan | Tür | Etiketler | Fiyat |
|---|---|---|---|
| Rooibos | baz | warm 2, sweet 1, calm 1 | 60 |
| Beyaz çay | baz | calm 2, floral 1, fresh 1 | 90 |
| Oolong | baz | warm 1, floral 1, energizing 1, creamy 1 | 120 |
| Matcha | baz | energizing 3, creamy 1, fresh 1 | 160 |
| Lavanta | aroma | calm 2, floral 3 | 30 |
| Zencefil | aroma | spicy 2, warm 2, energizing 1 | 50 |
| Elma | aroma | fruity 3, sweet 1, fresh 1 | 60 |
| Gül | aroma | floral 3, sweet 1 | 80 |
| Yasemin | aroma | floral 3, calm 1, fresh 1 | 90 |
| Buz | ekstra | fresh 3 | 40 |
| Vanilya | ekstra | sweet 2, creamy 2, warm 1 | 100 |
| Krema | ekstra | creamy 3, warm 1 | 120 |

Uyum bonusları: tarçın+bal warm+1, nane+limon fresh+1, papatya+bal calm+1, elma+tarçın warm+1, gül+vanilya sweet+1, lavanta+süt calm+1.

## Fincan / demleme
```js
cup = { base: null, additions: [] }
```
- 1 baz (başka baz seçilirse değişir) + en fazla 3 ek, her biri bir kez.
- Durumlar: bos → demleniyor (kısa animasyon) → hazir → servis → bos.
- Ek malzemeler her sırayla eklenebilir; seçili eke tekrar tıklamak çıkarır. Baz olmadan servis yok.
- Boşaltma her an, bedelsiz. Stok sınırsız.

## Müşteri ve istek
```js
{ id: 'warm_up', wants: { warm: 3, sweet: 2 }, avoid: [], lines: 2 }
// en.js: 'request.warm_up.line1': 'Something to warm me up, with a sweet touch...'
```
| İstek | wants | avoid |
|---|---|---|
| warm_up | warm 3, sweet 2 | |
| refresh | fresh 4 | spicy |
| unwind | calm 3, creamy 2 | |
| wake_up | energizing 3 | |
| sweet_treat | sweet 3, creamy 2 | |
| garden | floral 2, calm 2 | |
| spice | spicy 2, warm 3 | fresh |
| orchard (dükkan sonrası) | fruity 4, sweet 2 | |
| bouquet (dükkan sonrası) | floral 5 | spicy |

- Yalnızca açık malzemelerle "tam" yapılabilen istekler sorulur (otomatik kontrol).
- "Bir ipucu daha" ile ikinci, daha açık cümle istenebilir; bedelsiz.
- Akış (`visit.phase`): yok → arriving → waiting (süresiz) → drinking → reacting → leaving → yok. Geçişler `GameState.advance(from)`; para `drinking` bitince eklenir.
- İlk müşteri 2.5 sn sonra gelir. Tepki balonu 7 sn kalır, tıklanırsa müşteri hemen gider.
- Ana düğme müşteri yokken `Ring bell`, varken `Serve`. `GameState.autoInvite` ayar panelindeki "Guests come on their own" seçeneğine bağlı.
- Yeni müşteri: gidişten 10-25 sn sonra veya "Zili çal" ile. Ayardan yalnızca elle çağırma seçilebilir. Sıra yok.

## Puanlama / bahşiş
- profil = baz + ek etiketleri + uyum bonusları
- uyum = Σ min(profil[t], wants[t]) / Σ wants[t]
- tam: uyum >= 0.9 ve avoid yok (avoid etiketi profilde >= 2 ise tetiklenir)
- güzel: uyum >= 0.5
- farklı: diğerleri
- bahşiş: taban 8; farklı x1, güzel x1.4 (11), tam x2 (16); ilk kez denenen karışım +3
- Ceza yok, bahşiş asla taban altına inmez.

Örnek (warm_up): siyah+tarçın+bal → warm 5, sweet 3 → uyum 1.0, tam. yeşil+nane → warm 1 → uyum 0.2, farklı.

## Tarif defteri
- Anahtar: `baz|ek1+ek2` (ekler sıralı).
- Kayıt: ad (değiştirilebilir), renk, profil, kaç kez yapıldı, en iyi sonuç, hangi isteklere uyduğu, favori.
- Kayda tıklamak fincanı o tarifle hazırlar.

## İlerleme
- Para ile dükkandan yeni malzeme, fincan, kedi eşyası ve süs alınır. Yeni istekler ancak malzemesi açılınca sorulur.

## Kayıt
- `cay_evi_save` (version 2: para, açılanlar, defter, owned, hidden, cupStyle, catCoat; eski kayıt eksik alanlar varsayılanla açılır), `cay_evi_settings` (ses, loşluk, müşteri çağırma, dil).
- `coins`, `visit`, `recipes`, `shop` olaylarında kaydedilir. İçecek içilirken sayfa kapanırsa bahşiş kayba uğramaz (`GameState.snapshot`).
- Bozuk kayıt `cay_evi_save_backup` anahtarına kopyalanır, oyun sıfırdan açılır. Aktif müşteri ve fincan kaydedilmez.
- Kayıt biçimi değişirse `VERSION` artırılıp `parseSave` içinde dönüştürülür.
- Defter yalnızca servis edilen karışımları yazar; "suits" listesi tam isabet olan istekleri gösterir. Defter düğmesi sol üstte.

## Yol haritası
0. İskelet dosyalar, boş sahne, bu dosya
1. Oda, pencere, tezgah çizimi + yağmur
2. Malzemeler, fincan, demleme, boşaltma
3. Müşteri, istek, servis, bahşiş + testler
4. Sesler ve ses ayarları
5. Tarif defteri ve kayıt
6. Dükkan ve açılımlar
7. Cozy detaylar, denge, README, GitHub Pages

## Günlük
- 2026-12-05: Referans proje incelendi, plan taslağı hazırlandı. `C:\dev\Tea House` içinde yalnızca .git, .gitattributes, LICENSE var.
- 2026-12-05: Plan onaylandı (360x480, sistem fontu, kedili karışık müşteriler, İngilizce oyun, görsel fincan çeşitleri). Adım 0 yapıldı.
- 2026-12-05: Adım 1 yapıldı, headless tarayıcıda kontrol edildi.
- 2026-12-05: Adım 2 yapıldı; `node --test` 7/7, headless tarayıcıda kontrol edildi. Kedinin kuyruk karesi düzeltildi.
- 2026-12-05: Kullanıcı isteğiyle demlik ocağa taşındı; müşteriler yalnızca insan olacak.
- 2026-12-05: Demlik fincanla orantılı olacak şekilde büyütüldü (41x28), çizimi `art/stove.js`'e taşındı.
- 2026-12-05: Adım 3 yapıldı; `node --test` 14/14, tam müşteri döngüsü headless tarayıcıda denendi.
- 2026-12-05: Bilgi barı ayrı katman yapıldı ve en üste alındı; müşteri barın üstünde bitiyor.
- 2026-12-05: Müşteriler fincanı iki eliyle tutuyor (`objects/Arms.js`).
- 2026-12-05: Depo public yapıldı; README'ye Play bölümü eklendi, Run locally kaldırıldı. Commit ve push kullanıcıda.
- 2026-12-05: Adım 4 yapıldı; `node --test` 18/18, sesler OfflineAudioContext ile ölçüldü, panel headless tarayıcıda denendi. Kulakla dinleme kullanıcıda.
- 2026-12-05: Kediye tıklayınca önce miyav, ardından mırlama.
- 2026-12-05: Adım 5 yapıldı; `node --test` 27/27, defter, ad verme, favori, yeniden hazırlama ve sayfa yenileme headless tarayıcıda denendi.
- 2026-12-05: Adım 6 yapıldı; `node --test` 34/34, her şey headless tarayıcıda satın alınıp fincanlar, kedi eşyaları ve servis denendi.
- 2026-12-05: Dükkan paneli kullanıcı isteğiyle iki sütuna alındı; kartın kendisi satın alma/kullanma düğmesi. Güncelleme sonrası boş ekran tarayıcı önbelleğinden çıktı (Shift+F5 çözdü); no-cache `serve.py` önerildi, onay bekliyor.
- 2026-12-05: Geçici test düğmesi eklendi: dükkanda `+150 coins (test)`, yalnızca localhost'ta görünür (`ui/Shop.js` `testButton`, `GameState.addCoins`). Yayın öncesi (Adım 7) kaldırılacak.
- 2026-12-06: Test düğmesi artık yayın linkinde de `?test` ekiyle görünüyor (`ui/Shop.js` `testMode`). Adım 7'de düğmeyle birlikte kaldırılacak.
- 2026-12-06: Tasma ve zil kullanıcı isteğiyle kaldırıldı (görsel oturmadı). Eski kayıttaki `collar` kaydı açılışta temizlenir. Sıradaki: gerçek saate göre manzara (plan onayı bekliyor).
- 2026-12-06: Kedi canlandı: rastgele boşta hareketleri (kuyruk, kulak, gerinme, esneme, dışarı bakma); müşteri gelince başını kaldırıp bakar; yumak varsa 25-50 sn'de bir kuyruğuyla yumağa vurup yuvarlar (`Cat.idle/glance/batYarn`, yeni kareler `stretch`, `yawn`, `alert`). Yer değiştirme yapılmadı.
- 2026-12-06: Yumak kuyruğa değecek kadar yaklaştırıldı (pervaz x 62); kedi kuyruğunu vurunca yumak sağa fırlayıp geri yuvarlanır (`Decor.roll(bump)`). (Sonra bu yumak vurma kaldırıldı, aşağıya bak.)
- 2026-12-06: Kullanıcı isteğiyle yumak yuvarlama/kuyruk vurma kaldırıldı (yumak artık sabit süs). Müşteri solarak değil, sağ kenardan ekran dışından yürüyerek girip çıkıyor (`Customer.DOOR_X` 204, alpha yok).
- 2026-12-06: Kullanıcı fikrini değiştirdi: müşteri girişte/çıkışta tekrar solarak yürüyor (alpha geri geldi, `DOOR_X` 168, süre 1500). Yumak yuvarlama kaldırılmış halde kalıyor.
- 2026-12-06: Gerçek saate göre manzara: `systems/daytime.js` (sabah 6-10, gündüz 10-17, akşam 17-20, gece 20-6), `data/scenery.js` (her dilim için renkler, şehir ışıkları, lamba parlaklığı, güneş/ay/yıldız), `art/room.js` 4 adet `outside_<dilim>` dokusu üretir. `WindowView` 20 sn'de bir saati kontrol eder ve 1,5 sn çapraz geçişle değiştirir. Ayarlara `scenery` (auto/morning/day/evening/night) seçimi eklendi. Testler 38/38.
