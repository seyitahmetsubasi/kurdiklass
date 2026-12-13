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
| `picture` | `word` (doğru cevap), `scene`, `options` (kelime id'leri) |
| `translate` | `dir` (`ku-x`: Kurmancî → anlam, `x-ku`: anlam → Kurmancî), `word`, `options` |
| `build` | `word` (parçaları `words[].parts`), `tiles` (doğru parçalar + çeldiriciler) |
| `match` | `words` (eşleşecek kelime id'leri) |
| `dialogue` | `ask` (`reply` / `first` / `bedtime`), `scene`, `lines` (bir satırda `blank: true`), `word`, `options` |

`scene`: `{ icon, tone: 'morning' | 'day' | 'evening' | 'night', time: '07:30', caption: 'c1' }`.
`lines`: `{ who: 'barin' | 'ciyager' | 'ogretmen' | 'nine', text }` (`text` Kurmancî).
