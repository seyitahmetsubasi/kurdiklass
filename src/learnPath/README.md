# Öğrenme Yolu (Rêya Hînbûnê)

Oyun bölümündeki ünite ve ders yolu. Ana karakterler: **Barîn** (kız) ve **Çiyager** (erkek).
Sitede hangi dil seçiliyse yönergeler, sorular, düğmeler, sahne yazıları ve yan karakter adları o dilde gösterilir.
Öğretilen kelimeler (selamlar vb.) her zaman Kurmancî kalır.

- `units/` — her ünite iki dosya: dilden bağımsız alıştırmalar (`silavdan.js`) ve her dildeki yazılar (`silavdan.text.js`). `units/index.js` sırayı belirler.
- `i18n.js` — 10 dilin arayüz yazıları (`UI`), soru şablonları (`PROMPTS`), karakter adları (`NAMES`) ve üniteyi seçili dile çeviren `localizeUnit`.
- `characters.js` — karakterlerin görünüşü (yan karakterler buraya eklenir; adları `i18n.js` içinde).
- `progress.js` — ilerleme, kalp, XP; tarayıcıda `localStorage` (`kurdiklass_path_v1`).
- `LearnPath.jsx` — yol ekranı ve ders oynatıcı.

Diller: KU, ZZA, CKB, TR, EN, DE, FR, IT, AR, FA. Eksik bir yazı İngilizceye (EN) düşer.
Kurmancî seçiliyken "anlam" tarafı Kurmancî açıklamadır (ör. Beyanîbaş → "Silava sibehê").

## Yeni ünite ekleme

1. `units/silavdan.js` ve `units/silavdan.text.js` dosyalarını kopyalayıp yeni ad ver (ör. `units/malbat.js`, `units/malbat.text.js`).
2. `.js` dosyasında `id`, `title`, `words` (`id`, `ku`, `parts`, `icon`) ve `lessons` alanlarını doldur. Ders `id`'leri tekil olmalı.
3. `.text.js` dosyasında her dil için `subtitle`, `description`, `meanings`, `notes`, `lessons` (ders alt başlıkları) ve `captions` (sahne yazıları) yaz.
4. `units/index.js` içinde içe aktarıp listeye ekle. Bir önceki ünite bitince yeni ünite açılır.

## Alıştırma türleri

Alıştırmalar kelimelere `id` ile (ör. `'morning'`), sahne yazılarına `caption` kimliğiyle (ör. `'c1'`) bağlanır.
Soru cümleleri `i18n.js` içindeki şablonlardan otomatik oluşur.

| type | Alanlar |
| --- | --- |
| `intro` | `word`, `scene`, `lines` (kalp harcamaz; anlam ve not `.text.js`'ten gelir) |
| `picture` | `word` (doğru cevap), `scene`, `options` (kelime id'leri), isteğe bağlı `ask` (`who` "Ev kî ye?", `count` "Çend hene?", `job`, `hair_color`, `tall_short`, `says` + `who`) — soru resme uysun diye |
| `translate` | `dir` (`ku-x`: Kurmancî → anlam, `x-ku`: anlam → Kurmancî), `word`, `options` |
| `build` | `word` (parçaları `words[].parts`), `tiles` (doğru parçalar + çeldiriciler) |
| `match` | `words` (eşleşecek kelime id'leri) |
| `dialogue` | `ask` (`reply` / `first` / `bedtime`), `scene`, `lines` (bir satırda `blank: true`), `word`, `options` |

`scene`: `{ icon, tone: 'morning' | 'day' | 'evening' | 'night', time: '07:30', caption: 'c1' }`.
`lines`: `{ who: 'barin' | 'ciyager' | 'ogretmen' | 'nine', text }` (`text` Kurmancî).

## Yekîneya Alfabe (`units/alfabe.js`)

Yekîneya yekem a rêyê: 31 tîp, her yek bi peyv û wêneyekê ji posterê "Alfabeya Kurdî" (`public/alfabe/`).
Peyv `letter` û `image` jî hene. Ji bo I, O, U, Û, V, Y tîp di nava peyvê de ye (Tivir, Roj, Guh, Gûz, Nivîn, Heyv) û bi sor tê nîşandan.
`noMeaningLangs: ['KU', 'ZZA']` — di van zimanan de wate nayê nîşandan (wêne têra xwe dike) û EN wek cîgir nayê bikaranîn.

| type | Alanlar |
| --- | --- |
| `intro` | `word`, `lines` — kartê tîpa nû (tîp, wêne, peyv) |
| `picture` | `word`, `options` — bê `scene`: wêne tê nîşandan, "Ev çi ye?" |
| `letter` | `word`, `options` (tîp) — tîpa kêm a peyvê (T_vir → I) |
| `build` | `word`, `tiles` — navê wêneyê ji tîpan/kîteyan |
| `match` | `show: 'image'`, `words` — peyv ↔ wêne |
| `dialogue` | bê `scene`: wêneya peyvê tê nîşandan |

Lîstika ALFABE ya kevn (4 moda, bankeya peyvan a rêveber) hate rakirin; ev yekîne cihê wê digire.

## UNÎTE Hevnasîn (`units/hevnasin.js`)

Silavdan'dan sonra gelen ünite. İçerik Seyit Ahmet'in tablosundan ("malper seyit ehmed", "UNÎTE 1 – HEVNASÎN"): 9 kelime (nav, heval, bajar, baş, spas, kêfxweş, mamoste, pirtûk, pênûs), her kelime için boşluklu cümle (`words[].sentence`), resim (`words[].icon`, sahne yazısı `captions`) ve diyalog. Diyalogdaki isimler (tabloda Berfin ve Aram) Seyit Ahmet'in isteğiyle Barîn ve Çiyager oldu.

| type | Alanlar |
| --- | --- |
| `fill` | `word`, `options` — tablodaki cümle (`words[].sentence`, `___` boşluk); cevaptan sonra çeviri (`text.sentences`) |
| `story` | `scene`, `lines` — canlandırmalı diyalog: satırlar tek tek gelir, konuşan karakter kıpırdar; kalp harcamaz |
| `dialogue` + `choices` | `lines`, `answer`, `choices` — cevap bir kelime değil, diyalogdan tam bir satır |
| `dialogue` (boşluklu satır) | boş satırda `text: 'Ez ___ im, spas.'` olursa yalnız `___` doldurulur |
| `picture` (ikon) | `scene` yoksa ve kelimede `icon` varsa: "Ev çi ye?" |

Satırlarda `t` (çeviri `text.lines`) ya da `s` (çeviri `text.sentences`) varsa satırın altında seçili dilde çeviri görünür (Kurmancîde görünmez).

Resimler `public/hevnasin/*.svg` (elle çizilmiş SVG, tablodaki "Wêneyên ku bên bikaranîn" tariflerine göre; kelimede `picture`). Resim yüklenmezse `icon` (emoji) görünür.

## Yönetici

Yönetici (`app_metadata.role = 'admin'`) olarak girilince `LearnPath`'e `isAdmin` gelir: kilitli dersler sarı ve açık görünür, kalp harcamadan (tekrar gibi) açılır. Ziyaretçiler normal sırayı görür.

## UNÎTE Kar û pîşe (`units/karupise.js`)

Hevnasîn'den sonra gelen ünite (UNÎTE 2), 8 ders. İçerik Seyit Ahmet'in tablosundan ("malper seyit ehmed", "UNÎTE 2 – KAR Û PÎŞE"): 12 kelime (yek, du, sê · bijîşk, endazyar, karker · dibistan, nexweşxane, dikan · heye, hene, tune), her kelime için boşluklu cümle, resim ve Barîn–Çiyager diyaloğu. Resimler `public/karupise/*.svg` ve Seyit Ahmet'in gönderdiği `.webp` resimler; diyalog sahnesi (`kolan.webp`) onun gönderdiği Barîn ve Çiyager sokak resmi.

Tablonun üstüne, dünyadaki büyük dil uygulamalarının (Duolingo, Babbel, Busuu) ünite yapısına göre eklenenler: her dersin bir konuşma hedefi (ders alt başlığı), kelimelerin kısa soru-cevap diyaloglarıyla tanıtılması, cümle kurma alıştırması (`order`), diyalogdan sonra anlama soruları ve 4 dilbilgisi notu (Rêber). Seyit Ahmet'in isteğiyle 1–100 arası sayılar için iki ders eklendi (`karupise-deh`: 4–10, `karupise-sed`: 11–19 ve onluklar; yazılış "dozdeh", "nod"). Sayı kelimelerinde `number` alanı var, resimleri `public/karupise/<id>.svg`.

| type | Alanlar |
| --- | --- |
| `order` | `word`, `text` (Kurmancî cümle), `t` / `s` (çeviri anahtarı), `extra` (çeldirici kelimeler) — kelimelere dokunarak cümleyi sırayla kur; noktalama parça değildir. Kurmancîde çeviri yerine kelimenin resmi görünür. |

## UNÎTE Malbat (`units/malbat.js`)

Kar û pîşe'den sonra gelen ünite (UNÎTE 3), 7 ders. Tablodaki "UNÎTE 3 – MALBAT" sayfası: 6 kelime (dayik, bav, xwişk · çav, reş, dirêj), boşluklu cümleleri, resim notları ve Barîn'in aile fotoğrafını Çiyager'e gösterdiği diyalog (sahne notunda "Berfîn" yazıyor, satırlarda Barîn; Barîn kullanıldı). Seyit Ahmet'in isteğiyle eklenenler: dapîr, bapîr, bira, xal, xaltî, ap, met, pismam, dotmam; ayrıca malbat, kur, keç, por, şîn, kurt. Her kelimenin kendi boşluklu cümlesi var.

Resimler `public/malbat/*.svg`: akrabalık kelimeleri Barîn'in gerçek resmiyle küçük bir aile ağacı olarak çizildi, öğretilen kişi sarı çerçevede. Diyalog sahnesi (`wene.svg`) Barîn ve Çiyager'in kendi resimlerini kullanır. Hiçbir resimde kalp yok. Dilbilgisi notları: "-ê / -a" (bavê min, diya min), ap/met ve xal/xaltî, pismam/dotmam ve "kurê xalê min", kişi tarif etme (wê / wî, çavên … in).

Seyit Ahmet'in gönderdiği resimler (2026-12-19): aile ağaçlarındaki 12 akraba (dayik, bav, xwişk, bira, dapîr, bapîr, ap, met, xal, xaltî, pismam, dotmam) artık onun portrelerinden kırpılmış yuvarlak resimlerle; aile fotoğrafı `malbat.webp` onun gönderdiği beş kişilik aile resmi (bav, dayik, Barîn, bira, Rojîn); 6. dersin diyalog sahnesi `wene.webp` onun gönderdiği resim (Barîn duvardaki aile fotoğrafını Çiyager'e gösteriyor). çav, por, reş, şîn, dirêj, kurt (dirêj ile aynı resim, erkek kardeş soluk, Rojîn öne çıkıyor), keç, kur için `public/malbat/<id>.webp`; Kar û pîşe'de bijîşk, karker, dibistan, nexweşxane, dikan, yek, du ve sê ("1", "2", "3" rozetleri kodla eklendi), heye (masa), hene (iki kalem, "2" rozeti kodla eklendi), tune (boş şişe) ve D7 sokak sahnesi kolan ve Hevnasîn'de mamoste, bajar, pirtûk, pênûs, nav (isim kartına "Çiyager" kodla yazıldı), heval, baş, kêfxweş, spas ve kurs (tahtaya "Kurdî" kodla yazıldı) için de `.webp` kullanılır (`pic()` içindeki `PHOTO` listesi). Kar û pîşe'deki endazyar resmi (`endazyar.svg`) Malbat'taki bapîr: "Bapîrê min endazyar e" (Seyit Ahmet'in aile listesi 2026-12-23: bapîr Xelîl endazyar, bav Emîn ajokar, diya Esmer). Rojîn (xwişk) Seyit Ahmet'in isteğiyle (2026-12-20) her resimde aynı görünüşte: uzun dalgalı siyah saç, mavi göz, kot ceket, krem tişört (`yeni-resimler/rojin-cavsin-yeni.png`); xwişk ağacı, reş ve çav (yüzün yakın planı) bu resimden. Kaynak dosyalar proje klasöründe `kurdiklass/yeni-resimler/`.

## Bersiva şaş: ravekirin (`explain.js`)

Wek Busuu / Babbel: gava şagirt şaş bersiv dide, li jêr "Bersiva rast" ev jî xuya dibin (bixweber, bê naveroka nû):

- **Wate:** bersiva rast û bijartina şagirt bi wateya wan (`Av = su`). Di wergera `ku-x` de peyva Kurmancî ya bijartinê.
- **Tîp (Alfabe):** peyv bi tîpa şagirt û bi tîpa rast (`Tîvir` / `Tivir`).
- **build / order:** perçe/peyvên şagirt; yên ku ne li cihê xwe ne bi sor in (rêza herî dirêj a hevpar, LCS).
- **Nota Rêberê:** heke not behsa peyvê dike (mînakên `{ word }`, mînakên `{ ku }` an `[peyv]` di nivîsê de). Ji bo wêne/werger/tîp tenê gava not her du peyvan (bijartin û bersiv) dide ber hev.

`localizeUnit` ji her rahênanê re `explain: { gloss, ids, answerId }` û `tips` zêde dike. Nivîs: `learn.your_answer` (10 ziman, di moda guherandinê de tê guhertin).

## Bersiva nivîskî û klavye (`typed.js`, `../KurdishKeys.jsx`)

Wek Duolingo / Busuu: hin rahênan şagirt bi Kurmancî dinivîse. Naveroka nû tune; her tişt ji peyv û hevokên dersan tê. Di pelê yekîneyê de, li ser dersê `typed` (rahênanên din rêza xwe diparêzin, ji ber vê guhertinên rêveber û deng naguherin):

| mode | Alan | Çi tê nîşandan |
| --- | --- | --- |
| `word` | `after`, `word` | wate (an wêne, heke wate tune be) → peyv |
| `blank` | `after`, `word` | hevoka peyvê (`words[].sentence`) bi valahî → peyv |
| `sentence` | `after`, `from` (ders), `at` (rêza rahênana `order`) | wergera hevokê → hevok; di Kurmancî de (bê werger) dibe `blank` |

Kontrol (`checkTyped`): tîpên mezin/biçûk, valahî û xalbendî ne girîng in. Bê kumik (`e` ji bo `ê`, `ı` ji bo `i`) tê qebûlkirin bi nota "Bala xwe bide tîpên bi kumik"; di peyvên 6+ tîpî de şaşiyeke yek tîpî jî ("şaşiyeke biçûk") — heke nebe peyveke din a yekîneyê. Bersiva şaş bi `explain.js` tê ravekirin.

Di bin qada nivîsê de klavyeya tevahî ya Kurmancî (`full`): hemû 31 tîpên alfabeyê (`KURMANJI_ALPHABET`, ê î û ç ş bi rengê kesk), "Aa" (tîpên mezin, i → I), valahî û ⌫, da ku her bersiv bêyî klavyeya komputerê jî bê nivîsandin (test: her bersiva nivîskî di 10 zimanan de tenê bi van tuşan tê nivîsandin). Li ser telefonê tuş qadê fokûs nakin, da ku klavyeya telefonê ranabe. Li Ferhengê tenê ê î û ç ş. Li ser komputerê: 1–9 (0 = 10) vebijêrk / perçe / cot hildibijêre, Enter kontrol dike û didomîne, Backspace perçeya dawî vedigerîne. Jimar tenê li ser cîhazên bi mişkê xuya dibin (`.kk-kbd-hint`).

Hejmar: Alfabe 5, Silavdan 4, Hevnasîn 4, Kar û pîşe 6, Malbat 6.
