// UNÎTE 1 Hevnasîn: hevokên zêde (2026-12-24; bkz. ./moreKit.js).
// Valahiya unîteyê: "bûn" bi hemû kesan (ez, tu, ew, em, hûn, ew) û neyînî bi "ne".
// [pirs, pirs TR, pirs EN, neyînî, neyînî TR, neyînî EN]
const MORE = {
  nav: ['Navê te Zerya ye?', 'Senin adın Zerya mı?', 'Is your name Zerya?', 'Na, navê min ne Zerya ye. Navê min Delal e.', 'Hayır, benim adım Zerya değil. Benim adım Delal.', "No, my name isn't Zerya. My name is Delal."],
  heval: ['Tu û Rojîn heval in?', 'Sen ve Rojîn arkadaş mısınız?', 'Are you and Rojîn friends?', 'Na, em ne heval in. Em xwişk in.', 'Hayır, arkadaş değiliz. Kız kardeşiz.', "No, we aren't friends. We're sisters."],
  bajar: ['Tu jî ji Semsûrê yî?', "Sen de Semsûr'lu musun?", 'Are you from Semsûr too?', 'Na, ez ne ji Semsûrê me. Ez ji Amedê me.', "Hayır, Semsûr'lu değilim. Amed'liyim.", "No, I'm not from Semsûr. I'm from Amed."],
  bas: ['Hevalên te jî baş in?', 'Arkadaşların da iyi mi?', 'Are your friends well too?', 'Na, ew ne baş in, ew westiyayî ne.', 'Hayır, iyi değiller, yorgunlar.', "No, they aren't well, they're tired."],
  spas: ['Tu tî yî?', 'Susadın mı?', 'Are you thirsty?', 'Na, ez ne tî me, spas.', 'Hayır, susamadım, teşekkürler.', "No, I'm not thirsty, thanks."],
  kefxwes: ['Tu her roj kêfxweş î?', 'Her gün mutlu musun?', 'Are you happy every day?', 'Na, ez ne her roj kêfxweş im.', 'Hayır, her gün mutlu değilim.', "No, I'm not happy every day."],
  mamoste: ['Ew bijîşk e?', 'O doktor mu?', 'Is she a doctor?', 'Na, ew ne bijîşk e. Ew mamoste ye.', 'Hayır, o doktor değil. O öğretmen.', "No, she isn't a doctor. She's a teacher."],
  pirtuk: ['Ev pirtûkên te ne?', 'Bunlar senin kitapların mı?', 'Are these your books?', 'Na, ew ne pirtûkên min in.', 'Hayır, onlar benim kitaplarım değil.', "No, they aren't my books."],
  penus: ['Ev pênûsa te ye?', 'Bu senin kalemin mi?', 'Is this your pen?', 'Na, ew ne pênûsa min e. Ew pênûsa Rojînê ye.', "Hayır, o benim kalemim değil. O Rojîn'in kalemi.", "No, it isn't my pen. It's Rojîn's pen."]
};

// "bûn" bi hemû kesan: bersiva rast hilbijêre (em … in, ez … me, ew … ne).
export const EXTRA = [
  {
    id: 'hun_heval',
    lesson: 'hevnasin-4',
    scene: { icon: '🧑‍🤝‍🧑', tone: 'day', picture: '/hevnasin/heval.webp' },
    ask: ['ciyager', 'Hûn heval in?', 'Siz arkadaş mısınız?', 'Are you friends?'],
    who: 'barin',
    answer: 'Erê, em heval in.',
    wrong: ['Erê, em heval im.', 'Erê, em heval e.']
  },
  {
    id: 'tu_amed',
    lesson: 'hevnasin-4',
    scene: { icon: '🏙️', tone: 'day', picture: '/hevnasin/bajar.webp' },
    ask: ['barin', 'Tu ji Amedê yî?', "Amed'li misin?", 'Are you from Amed?'],
    who: 'delal',
    answer: 'Erê, ez ji Amedê me.',
    wrong: ['Erê, ez ji Amedê ye.', 'Erê, ez ji Amedê in.']
  },
  {
    id: 'ew_mamoste',
    lesson: 'hevnasin-5',
    scene: { icon: '👩‍👩‍👧', tone: 'day', picture: '/hevnasin/rojin-roza.webp' },
    ask: ['ciyager', 'Rojîn û Roza mamoste ne?', 'Rojîn ve Roza öğretmen mi?', 'Are Rojîn and Roza teachers?'],
    who: 'barin',
    answer: 'Na, ew ne mamoste ne.',
    wrong: ['Na, ew ne mamoste me.', 'Na, ew ne mamoste yî.']
  },
  {
    id: 'tu_kefxwes',
    lesson: 'hevnasin-5',
    scene: { icon: '🙂', tone: 'day', picture: '/hevnasin/kefxwes.webp' },
    ask: ['barin', 'Tu kêfxweş î?', 'Mutlu musun?', 'Are you happy?'],
    who: 'ciyager',
    answer: 'Erê, ez kêfxweş im.',
    wrong: ['Erê, ez kêfxweş e.', 'Erê, ez kêfxweş in.']
  }
];

export default MORE;
