# Öğrenme Yolu (Rêya Hînbûnê)

Oyun bölümündeki ünite ve ders yolu. Ana karakterler: **Barîn** (kız) ve **Çiyager** (erkek).

- `units/` — her ünite ayrı bir dosya (ör. `silavdan.js`). `units/index.js` sırayı belirler.
- `characters.js` — karakterler (yan karakterler buraya eklenir).
- `progress.js` — ilerleme, kalp, XP; tarayıcıda `localStorage` (`kurdiklass_path_v1`).
- `LearnPath.jsx` — yol ekranı ve ders oynatıcı.

## Yeni ünite ekleme

1. `units/silavdan.js` dosyasını kopyalayıp yeni ad ver (ör. `units/malbat.js`).
2. `id`, `title`, `subtitle`, `words` ve `lessons` alanlarını doldur. Ders `id`'leri tekil olmalı.
3. `units/index.js` içinde içe aktarıp listeye ekle. Bir önceki ünite bitince yeni ünite açılır.

## Alıştırma türleri

| type | Alanlar |
| --- | --- |
| `intro` | `word`, `meaning`, `note`, `scene`, `lines` (kalp harcamaz) |
| `picture` | `prompt`, `scene`, `answer`, `options` |
| `translate` | `dir` (`ku-tr` / `tr-ku`), `prompt` (“…” içindeki kelime balonda gösterilir), `answer`, `options` |
| `build` | `prompt`, `answer` (parçalar dizisi), `tiles` (doğru parçalar + çeldiriciler) |
| `match` | `prompt`, `pairs` (`[kurmancî, türkçe]` çiftleri) |
| `dialogue` | `prompt`, `scene`, `lines` (bir satırda `blank: true`), `answer`, `options` |

`scene`: `{ icon, tone: 'morning' | 'day' | 'evening' | 'night', time: '07:30', caption }`.
`lines`: `{ who: 'barin' | 'ciyager' | 'ogretmen' | 'nine', text }`.
