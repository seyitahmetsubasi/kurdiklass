// Yekîne 1: Silavdan (selamlaşma).
// Kurmancî naverok tenê ev çar silav û navên karakteran e:
// Beyanîbaş, Rojbaş, Êvarbaş, Şevbaş — Barîn, Çiyager.
// Talîmat, sahne û wate bi Tirkî ne (ji bo xwendekarên Tirkîaxêv).
//
// Alıştırma türleri (bkz. src/learnPath/README.md):
//   intro     – yeni kelime kartı (kalp harcamaz)
//   picture   – sahne/saat resmine bakıp doğru selamı seç
//   translate – çeviri seçimi (dir: 'ku-tr' veya 'tr-ku')
//   build     – parçalardan kelime/cümle kur
//   match     – Kurmancî ↔ Türkçe eşleştir
//   dialogue  – Barîn ve Çiyager'in konuşmasındaki boşluğu doldur

const GREETINGS = ['Beyanîbaş', 'Rojbaş', 'Êvarbaş', 'Şevbaş'];
const MEANINGS = ['Günaydın', 'İyi günler', 'İyi akşamlar', 'İyi geceler'];

const SCENES = {
  morning: { icon: '🌅', tone: 'morning' },
  day: { icon: '☀️', tone: 'day' },
  evening: { icon: '🌇', tone: 'evening' },
  night: { icon: '🌙', tone: 'night' }
};

const scene = (part, time, caption) => ({ ...SCENES[part], time, caption });

const silavdan = {
  id: 'silavdan',
  title: 'Silavdan',
  subtitle: 'Selamlaşma',
  description:
    'Barîn ve Çiyager ile günün her saatinde nasıl selam verildiğini öğren.',
  words: [
    {
      ku: 'Beyanîbaş',
      tr: 'Günaydın',
      note: 'Sabah erken saatlerde söylenir.',
      icon: '🌅'
    },
    {
      ku: 'Rojbaş',
      tr: 'İyi günler',
      note: 'Gün içinde, “merhaba” der gibi söylenir.',
      icon: '☀️'
    },
    {
      ku: 'Êvarbaş',
      tr: 'İyi akşamlar',
      note: 'Akşamüstü ve akşam söylenir.',
      icon: '🌇'
    },
    {
      ku: 'Şevbaş',
      tr: 'İyi geceler',
      note: 'Gece, ayrılırken ya da yatarken söylenir.',
      icon: '🌙'
    }
  ],
  lessons: [
    {
      id: 'silavdan-1',
      title: 'Beyanîbaş · Rojbaş',
      subtitle: 'Sabah ve gün içinde selam',
      icon: '🌅',
      exercises: [
        {
          type: 'intro',
          word: 'Beyanîbaş',
          meaning: 'Günaydın',
          note: 'Sabah erken saatlerde söylenir.',
          scene: scene(
            'morning',
            '07:30',
            'Sabah. Barîn okula giderken Çiyager’i görüyor.'
          ),
          lines: [
            { who: 'barin', text: 'Beyanîbaş!' },
            { who: 'ciyager', text: 'Beyanîbaş!' }
          ]
        },
        {
          type: 'translate',
          dir: 'ku-tr',
          prompt: '“Beyanîbaş” ne demek?',
          answer: 'Günaydın',
          options: ['İyi geceler', 'Günaydın', 'İyi akşamlar']
        },
        {
          type: 'intro',
          word: 'Rojbaş',
          meaning: 'İyi günler',
          note: 'Gün içinde, “merhaba” der gibi söylenir.',
          scene: scene(
            'day',
            '12:30',
            'Öğle arası. Çiyager parkta Barîn’e rastlıyor.'
          ),
          lines: [
            { who: 'ciyager', text: 'Rojbaş!' },
            { who: 'barin', text: 'Rojbaş!' }
          ]
        },
        {
          type: 'picture',
          prompt: 'Bu saatte ne dersin?',
          scene: scene('morning', '07:00', 'Sabah, güneş yeni doğuyor.'),
          answer: 'Beyanîbaş',
          options: ['Rojbaş', 'Beyanîbaş']
        },
        {
          type: 'picture',
          prompt: 'Bu saatte ne dersin?',
          scene: scene('day', '13:00', 'Öğleden sonra, güneş tepede.'),
          answer: 'Rojbaş',
          options: ['Beyanîbaş', 'Rojbaş']
        },
        {
          type: 'translate',
          dir: 'tr-ku',
          prompt: '“İyi günler” Kurmancî nasıl söylenir?',
          answer: 'Rojbaş',
          options: ['Beyanîbaş', 'Rojbaş']
        },
        {
          type: 'build',
          prompt: '“Günaydın” kelimesini parçalardan kur.',
          answer: ['Beyanî', 'baş'],
          tiles: ['baş', 'Roj', 'Beyanî']
        },
        {
          type: 'dialogue',
          prompt: 'Barîn ne cevap verir?',
          scene: scene(
            'morning',
            '08:00',
            'Okul. Öğretmen sınıfa giriyor.'
          ),
          lines: [
            { who: 'ogretmen', text: 'Beyanîbaş!' },
            { who: 'barin', blank: true }
          ],
          answer: 'Beyanîbaş',
          options: ['Rojbaş', 'Beyanîbaş']
        }
      ]
    },
    {
      id: 'silavdan-2',
      title: 'Êvarbaş · Şevbaş',
      subtitle: 'Akşam ve gece selamı',
      icon: '🌙',
      exercises: [
        {
          type: 'intro',
          word: 'Êvarbaş',
          meaning: 'İyi akşamlar',
          note: 'Akşamüstü ve akşam söylenir.',
          scene: scene(
            'evening',
            '19:00',
            'Akşam. Barîn eve dönüyor, kapıda Çiyager’i görüyor.'
          ),
          lines: [
            { who: 'barin', text: 'Êvarbaş!' },
            { who: 'ciyager', text: 'Êvarbaş!' }
          ]
        },
        {
          type: 'translate',
          dir: 'ku-tr',
          prompt: '“Êvarbaş” ne demek?',
          answer: 'İyi akşamlar',
          options: ['İyi akşamlar', 'Günaydın', 'İyi günler']
        },
        {
          type: 'intro',
          word: 'Şevbaş',
          meaning: 'İyi geceler',
          note: 'Gece, ayrılırken ya da yatarken söylenir.',
          scene: scene(
            'night',
            '22:00',
            'Gece. Barîn yatmadan önce ninesine iyi geceler diyor.'
          ),
          lines: [
            { who: 'barin', text: 'Şevbaş!' },
            { who: 'nine', text: 'Şevbaş!' }
          ]
        },
        {
          type: 'picture',
          prompt: 'Bu saatte ne dersin?',
          scene: scene('night', '22:30', 'Gece, herkes uyumaya gidiyor.'),
          answer: 'Şevbaş',
          options: ['Êvarbaş', 'Şevbaş', 'Beyanîbaş']
        },
        {
          type: 'picture',
          prompt: 'Bu saatte ne dersin?',
          scene: scene('evening', '19:00', 'Akşam, güneş batıyor.'),
          answer: 'Êvarbaş',
          options: ['Şevbaş', 'Rojbaş', 'Êvarbaş']
        },
        {
          type: 'translate',
          dir: 'tr-ku',
          prompt: '“İyi geceler” Kurmancî nasıl söylenir?',
          answer: 'Şevbaş',
          options: ['Şevbaş', 'Êvarbaş', 'Rojbaş']
        },
        {
          type: 'build',
          prompt: '“İyi akşamlar” kelimesini parçalardan kur.',
          answer: ['Êvar', 'baş'],
          tiles: ['Şev', 'baş', 'Êvar', 'Roj']
        },
        {
          type: 'dialogue',
          prompt: 'Barîn ne cevap verir?',
          scene: scene(
            'night',
            '21:45',
            'Gece. Çiyager telefonu kapatmadan önce iyi geceler diyor.'
          ),
          lines: [
            { who: 'ciyager', text: 'Şevbaş!' },
            { who: 'barin', blank: true }
          ],
          answer: 'Şevbaş',
          options: ['Êvarbaş', 'Şevbaş']
        }
      ]
    },
    {
      id: 'silavdan-3',
      title: 'Kîjan saet?',
      subtitle: 'Hangi saatte hangi selam?',
      icon: '🕖',
      exercises: [
        {
          type: 'match',
          prompt: 'Eşleri bul.',
          pairs: GREETINGS.map((ku, i) => [ku, MEANINGS[i]])
        },
        {
          type: 'picture',
          prompt: 'Bu saatte ne dersin?',
          scene: scene('morning', '06:45', 'Sabah erkenden kahvaltı.'),
          answer: 'Beyanîbaş',
          options: [...GREETINGS]
        },
        {
          type: 'picture',
          prompt: 'Bu saatte ne dersin?',
          scene: scene('day', '14:00', 'Öğleden sonra, çarşıda.'),
          answer: 'Rojbaş',
          options: ['Şevbaş', 'Rojbaş', 'Êvarbaş', 'Beyanîbaş']
        },
        {
          type: 'picture',
          prompt: 'Bu saatte ne dersin?',
          scene: scene('evening', '18:30', 'Akşamüstü, iş çıkışı.'),
          answer: 'Êvarbaş',
          options: ['Beyanîbaş', 'Êvarbaş', 'Rojbaş', 'Şevbaş']
        },
        {
          type: 'picture',
          prompt: 'Bu saatte ne dersin?',
          scene: scene('night', '23:00', 'Gece yarısına doğru.'),
          answer: 'Şevbaş',
          options: ['Rojbaş', 'Beyanîbaş', 'Şevbaş', 'Êvarbaş']
        },
        {
          type: 'translate',
          dir: 'ku-tr',
          prompt: '“Rojbaş” ne demek?',
          answer: 'İyi günler',
          options: ['İyi geceler', 'İyi günler', 'Günaydın', 'İyi akşamlar']
        },
        {
          type: 'build',
          prompt: '“İyi geceler” kelimesini parçalardan kur.',
          answer: ['Şev', 'baş'],
          tiles: ['Êvar', 'baş', 'Beyanî', 'Şev']
        }
      ]
    },
    {
      id: 'silavdan-4',
      title: 'Rojek bi Barîn û Çiyager re',
      subtitle: 'Barîn ve Çiyager’in bir günü',
      icon: '📖',
      exercises: [
        {
          type: 'dialogue',
          prompt: 'Barîn ne cevap verir?',
          scene: scene('morning', '07:15', 'Evde. Barîn uyanıyor, ninesi mutfakta.'),
          lines: [
            { who: 'nine', text: 'Beyanîbaş!' },
            { who: 'barin', blank: true }
          ],
          answer: 'Beyanîbaş',
          options: ['Şevbaş', 'Beyanîbaş', 'Êvarbaş']
        },
        {
          type: 'dialogue',
          prompt: 'Barîn ilk ne der?',
          scene: scene('morning', '08:00', 'Okul kapısı. Barîn, Çiyager’i görüyor.'),
          lines: [
            { who: 'barin', blank: true },
            { who: 'ciyager', text: 'Beyanîbaş!' }
          ],
          answer: 'Beyanîbaş',
          options: ['Beyanîbaş', 'Şevbaş', 'Êvarbaş']
        },
        {
          type: 'dialogue',
          prompt: 'Çiyager ne cevap verir?',
          scene: scene('day', '12:30', 'Öğle arası. Öğretmen bahçede.'),
          lines: [
            { who: 'ogretmen', text: 'Rojbaş!' },
            { who: 'ciyager', blank: true }
          ],
          answer: 'Rojbaş',
          options: ['Êvarbaş', 'Rojbaş', 'Şevbaş']
        },
        {
          type: 'dialogue',
          prompt: 'Barîn ne cevap verir?',
          scene: scene('evening', '18:45', 'Akşam. Barîn ve Çiyager parkta buluşuyor.'),
          lines: [
            { who: 'ciyager', text: 'Êvarbaş!' },
            { who: 'barin', blank: true }
          ],
          answer: 'Êvarbaş',
          options: ['Beyanîbaş', 'Êvarbaş', 'Rojbaş']
        },
        {
          type: 'dialogue',
          prompt: 'Barîn yatmadan önce ne der?',
          scene: scene('night', '22:00', 'Gece. Barîn odasına gidiyor.'),
          lines: [
            { who: 'barin', blank: true },
            { who: 'nine', text: 'Şevbaş!' }
          ],
          answer: 'Şevbaş',
          options: ['Rojbaş', 'Êvarbaş', 'Şevbaş']
        },
        {
          type: 'translate',
          dir: 'tr-ku',
          prompt: '“Günaydın” Kurmancî nasıl söylenir?',
          answer: 'Beyanîbaş',
          options: ['Rojbaş', 'Beyanîbaş', 'Êvarbaş', 'Şevbaş']
        }
      ]
    },
    {
      id: 'silavdan-5',
      title: 'Dubarekirin',
      subtitle: 'Ünite tekrarı',
      icon: '⭐',
      exercises: [
        {
          type: 'match',
          prompt: 'Eşleri bul.',
          pairs: [...GREETINGS]
            .reverse()
            .map((ku) => [ku, MEANINGS[GREETINGS.indexOf(ku)]])
        },
        {
          type: 'translate',
          dir: 'tr-ku',
          prompt: '“İyi akşamlar” Kurmancî nasıl söylenir?',
          answer: 'Êvarbaş',
          options: [...GREETINGS]
        },
        {
          type: 'translate',
          dir: 'ku-tr',
          prompt: '“Şevbaş” ne demek?',
          answer: 'İyi geceler',
          options: ['Günaydın', 'İyi akşamlar', 'İyi geceler', 'İyi günler']
        },
        {
          type: 'build',
          prompt: '“İyi günler” kelimesini parçalardan kur.',
          answer: ['Roj', 'baş'],
          tiles: ['baş', 'Şev', 'Roj', 'Beyanî']
        },
        {
          type: 'picture',
          prompt: 'Saat 21:30. Ne dersin?',
          scene: scene('night', '21:30', 'Barîn, Çiyager’den ayrılıp eve gidiyor.'),
          answer: 'Şevbaş',
          options: ['Êvarbaş', 'Şevbaş', 'Rojbaş', 'Beyanîbaş']
        },
        {
          type: 'dialogue',
          prompt: 'Çiyager ne cevap verir?',
          scene: scene('evening', '19:30', 'Akşam. Öğretmen kursa geliyor.'),
          lines: [
            { who: 'ogretmen', text: 'Êvarbaş!' },
            { who: 'ciyager', blank: true }
          ],
          answer: 'Êvarbaş',
          options: ['Rojbaş', 'Şevbaş', 'Êvarbaş', 'Beyanîbaş']
        },
        {
          type: 'build',
          prompt: '“Günaydın” kelimesini parçalardan kur.',
          answer: ['Beyanî', 'baş'],
          tiles: ['Roj', 'Beyanî', 'baş', 'Êvar']
        }
      ]
    }
  ]
};

export default silavdan;
