// SILAVDAN: hevokên zêde (2026-12-24; bkz. ./moreKit.js).
// Valahiyên unîteyê: Silav, Bi xatirê te, Oxir be (di danasînan û axaftinên li dawiya dersan de).
// [pirs, pirs TR, pirs EN, neyînî, neyînî TR, neyînî EN]
const MORE = {
  morning: ['Silav, Çiyager! Tu diçî zanîngehê?', 'Merhaba Çiyager! Üniversiteye mi gidiyorsun?', 'Hi Çiyager! Are you going to university?', 'Silav, Barîn! Na, ez îro naçim zanîngehê.', 'Merhaba Barîn! Hayır, bugün üniversiteye gitmiyorum.', "Hi Barîn! No, I'm not going to university today."],
  day: ['Tu birçî yî?', 'Aç mısın?', 'Are you hungry?', 'Na, ez ne birçî me, spas.', 'Hayır, aç değilim, teşekkürler.', "No, I'm not hungry, thanks."],
  evening: ['Tu niha diçî malê?', 'Şimdi eve mi gidiyorsun?', 'Are you going home now?', 'Na, ez naçim malê, ez diçim kursê. Bi xatirê te!', 'Hayır, eve gitmiyorum, kursa gidiyorum. Hoşça kal!', "No, I'm not going home, I'm going to the course. Goodbye!"],
  night: ['Dapîr, tu westiyayî yî?', 'Nine, yorgun musun?', 'Grandma, are you tired?', 'Na, ez ne westiyayî me, lê dereng e.', 'Hayır, yorgun değilim ama geç oldu.', "No, I'm not tired, but it's late."]
};

// Axaftinên kurt li dawiya dersan: Silav → Silav, Bi xatirê te → Oxir be.
export const EXTRA = [
  {
    id: 'silav_silav',
    lesson: 'silavdan-1',
    scene: { icon: '👋', tone: 'morning', picture: '/silavdan/morning.webp' },
    ask: ['ciyager', 'Silav, Barîn!', 'Merhaba Barîn!', 'Hi Barîn!'],
    who: 'barin',
    answer: 'Silav, Çiyager!',
    wrong: ['Şevbaş, Çiyager!', 'Oxir be, Çiyager!']
  },
  {
    id: 'bixatire_oxir',
    lesson: 'silavdan-2',
    scene: { icon: '👋', tone: 'evening', picture: '/silavdan/evening.webp' },
    ask: ['ciyager', 'Ez diçim. Bi xatirê te!', 'Ben gidiyorum. Hoşça kal!', "I'm leaving. Goodbye!"],
    who: 'barin',
    answer: 'Oxir be!',
    wrong: ['Beyanîbaş!', 'Silav!']
  },
  {
    id: 'oxir',
    intro: 'evening',
    ask: ['barin', 'Oxir be, Çiyager!', 'Güle güle, Çiyager!', 'Have a good journey, Çiyager!']
  },
  {
    id: 'sev_oxir',
    lesson: 'silavdan-5',
    scene: { icon: '👋', tone: 'night', picture: '/silavdan/xatir-sev.webp' },
    ask: ['ciyager', 'Şevbaş, Barîn! Bi xatirê te!', 'İyi geceler Barîn! Hoşça kal!', 'Good night, Barîn! Goodbye!'],
    who: 'barin',
    answer: 'Oxir be, Çiyager!',
    wrong: ['Beyanîbaş, Çiyager!', 'Silav, Çiyager!']
  }
];

export default MORE;
