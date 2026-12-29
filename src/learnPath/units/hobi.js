// UNÎTE: Hobî (muzîk, werziş, huner, wêje, hez kirin, gihanek) — piştî Jiyana rojane (UNÎTE 5).
// Naverok ji tabloya Seyit Ahmet ("malper seyit ehmed", pelê "UNÎTE 5 – HOBÎ"):
//   Mijar: Muzîk · Werziş · Huner · Wêje · Hez kirin · Gihanek
//   Peyv + Hîndarî - Hevoksazî: ji bo her peyvê hevokek bi valahî (sentence)
//   Ji bo anîmasyonê diyalogek (Barîn, Roza û Çiyager li parkê)
// Nivîsên Kurmancî yên tabloyê wek xwe ne; guhertin li jêr bi şîroveyê hatine nîşandan
// (li gorî nav û karên malbata Barînê yên Seyit Ahmet, 2026-12-23).
//
// Tabloyê wêne nînin: îkon (emoji) tê nîşandan; li cihê ku wêneyekî malperê yê
// heyî baş li hev tê, ew tê bikaranîn (picture).

import text from './hobi.text';
import guide from './hobi.guide';
import MORE from './hobi.more';
import MORE_I18N from './hobi.more.i18n';
import { addMoreTexts, applyMore } from './moreKit';
import { makeKit } from './unitKit';

const MUZ = 'muzik';
const WER = 'werzis';
const HUN = 'huner';
const WEJ = 'weje';
const HEZ = 'hez';
const GIH = 'gihanek';

const RAW = [
  // Muzîk
  { id: 'stran', ku: 'stran', icon: '🎵', picture: '/hobi/stran.webp', cat: MUZ, alt: ['gog', 'ducerxe'], sentence: 'Ez ji ___ên kurdî hez dikim.' },
  { id: 'stranbej', ku: 'stranbêj', icon: '🎤', picture: '/hobi/stranbej.webp', cat: MUZ, alt: ['rupel', 'ducerxe'], sentence: 'Ew ___eke navdar e.' },
  // Tabloyê: "Bapîrê min ___ e." Bapîr Xelîl endazyar e (lîsteya malbatê), lewma kalekî gund.
  { id: 'dengbej', ku: 'dengbêj', icon: '🎙️', picture: '/hobi/dengbej.webp', cat: MUZ, sentence: 'Kalê gundê me ___ e.' },
  { id: 'tembur', ku: 'tembûr', icon: '🪕', picture: '/hobi/tembur.webp', cat: MUZ, sentence: 'Çiyager li ___ê dide.' },
  { id: 'gitar', ku: 'gîtar', icon: '🎸', picture: '/hobi/gitar.webp', cat: MUZ, alt: ['hez', 'rupel'], sentence: 'Roza li ___ê dide.' },
  { id: 'piyano', ku: 'piyano', icon: '🎹', picture: '/hobi/piyano.webp', cat: MUZ, sentence: 'Rojîn li ___yê dide.' },
  { id: 'bilur', ku: 'bilûr', icon: '🪈', picture: '/hobi/bilur.webp', cat: MUZ, sentence: 'Şivan li ___ê dixe.' },
  { id: 'def', ku: 'def', icon: '🥁', picture: '/hobi/def.webp', cat: MUZ, sentence: 'Di dawetê de ___ û zirne hene.' },
  { id: 'konser', ku: 'konser', icon: '🎶', picture: '/hobi/konser.webp', cat: MUZ, sentence: 'Îşev ___a dengbêjan heye.' },
  { id: 'govend', ku: 'govend', icon: '🕺', picture: '/hobi/govend.webp', cat: MUZ, sentence: 'Di dawetê de em ___ê digirin.' },
  { id: 'deng', ku: 'deng', icon: '🔊', picture: '/hobi/deng.webp', cat: MUZ, who: 'roza', sentence: '___ê wê pir xweş e.' },
  // Werziş
  { id: 'futbol', ku: 'futbol', icon: '⚽', picture: '/hobi/futbol.webp', cat: WER, who: 'ciyager', sentence: 'Em her yekşem ___ê dilîzin.' },
  { id: 'basketbol', ku: 'basketbol', icon: '🏀', picture: '/hobi/basketbol.webp', cat: WER, sentence: 'Welat û hevalên wî ___ê dilîzin.' },
  { id: 'voleybol', ku: 'voleybol', icon: '🏐', picture: '/hobi/voleybol.webp', cat: WER, sentence: 'Rojîn bi hevalên xwe re ___ê dilîze.' },
  // Tabloyê: "Barîn her yekşem ___ê dilîze." Di diyalogê de Barîn dibêje ku ji werzişê
  // zêde hez nake; lewma birayê wê Welat.
  { id: 'tenis', ku: 'tenîs', icon: '🎾', picture: '/hobi/tenis.webp', cat: WER, sentence: 'Welat her yekşem ___ê dilîze.' },
  { id: 'avjeni', ku: 'avjenî', icon: '🏊', picture: '/hobi/avjeni.webp', cat: WER, sentence: 'Roza hefteyê carekê ___yê dike.' },
  { id: 'dibeze', ku: 'dibeze', icon: '🏃', picture: '/hobi/dibeze.webp', cat: WER, tone: 'morning', sentence: 'Çiyager her sibeh li parkê ___.' },
  { id: 'ducerxe', ku: 'duçerxe', icon: '🚲', picture: '/hobi/ducerxe.webp', cat: WER, sentence: 'Roza bi ___yê diçe kar.' },
  { id: 'gog', ku: 'gog', icon: '🥎', picture: '/hobi/gog.webp', cat: WER, sentence: '___ê biavêje min.' },
  { id: 'listikvan', ku: 'lîstikvan', icon: '👟', picture: '/hobi/listikvan.webp', cat: WER, sentence: 'Ew ___ê futbolê ye.' },
  { id: 'mac', ku: 'maç', icon: '🏟️', picture: '/hobi/mac.webp', cat: WER, who: 'ciyager', alt: ['hez', 'dibeze'], sentence: 'Îro ___a me heye.' },
  // Tabloyê: "Çiyager ___ e, her roj werzişê dike." Çiyager xwendekarê bijîşkiyê ye (lîsteya 2026-12-25).
  { id: 'werzisvan', ku: 'werzişvan', icon: '🏋️', picture: '/hobi/werzisvan.webp', cat: WER, sentence: 'Ew ___ e, her roj werzişê dike.' },
  // Huner
  { id: 'sano', ku: 'şano', icon: '🎭', picture: '/hobi/sano.webp', cat: HUN, sentence: 'Rojîn diçe ___yê.' },
  { id: 'sinema', ku: 'sînema', icon: '🎬', picture: '/hobi/sinema.webp', cat: HUN, sentence: 'Kêfa min ji ___yê re tê.' },
  { id: 'film', ku: 'fîlm', icon: '🎞️', picture: '/hobi/film.webp', cat: HUN, tone: 'evening', sentence: 'Em îşev ___ekî temaşe dikin.' },
  { id: 'wene', ku: 'wêne', icon: '🖼️', picture: '/hobi/wene.webp', cat: HUN, sentence: 'Barîn ___yekî xweşik xêz dike.' },
  // Tabloyê: "Barîn ___eke jêhatî ye." Barîn bijîşk e (lîsteya malbatê).
  { id: 'wenesaz', ku: 'wênesaz', icon: '🎨', picture: '/hobi/wenesaz.webp', cat: HUN, sentence: 'Ew ___eke jêhatî ye.' },
  { id: 'muze', ku: 'muze', icon: '🏛️', picture: '/hobi/muze.webp', cat: HUN, sentence: 'Em roja şemîyê diçin ___yê.' },
  { id: 'pesangeh', ku: 'pêşangeh', icon: '🧑‍🎨', picture: '/hobi/pesangeh.webp', cat: HUN, sentence: 'Îro ___eke wêneyan heye.' },
  { id: 'dans', ku: 'dans', icon: '🩰', picture: '/hobi/dans.webp', cat: HUN, sentence: 'Roza ji ___ê hez dike.' },
  // Wêje
  { id: 'helbest', ku: 'helbest', icon: '📜', picture: '/hobi/helbest.webp', cat: WEJ, sentence: 'Mamoste ___ekê dixwîne.' },
  { id: 'helbestvan', ku: 'helbestvan', icon: '✒️', picture: '/hobi/helbestvan.webp', cat: WEJ, sentence: 'Cegerxwîn ___ekî kurd e.' },
  { id: 'cirok', ku: 'çîrok', icon: '📖', picture: '/hobi/cirok.webp', cat: WEJ, tone: 'evening', sentence: 'Dapîr ji me re ___an dibêje.' },
  { id: 'roman', ku: 'roman', icon: '📗', picture: '/hobi/roman.webp', cat: WEJ, sentence: 'Roza ___ê dixwîne.' },
  { id: 'kovar', ku: 'kovar', icon: '📰', picture: '/hobi/kovar.webp', cat: WEJ, sentence: 'Bavê min ___ekê dixwîne.' },
  { id: 'pirtukxane', ku: 'pirtûkxane', icon: '📚', picture: '/hobi/pirtukxane.webp', cat: WEJ, sentence: 'Ez diçim ___yê.' },
  { id: 'rupel', ku: 'rûpel', icon: '📄', picture: '/hobi/rupel.webp', cat: WEJ, sentence: 'Ev pirtûk sed ___ e.' },
  // Hez kirin
  { id: 'hez', ku: 'hez', icon: '🎧', picture: '/hobi/hez.webp', cat: HEZ, sentence: 'Ez ji muzîkê ___ dikim.' },
  { id: 'kefa', ku: 'kêfa', icon: '😄', picture: '/hobi/kefa.webp', cat: HEZ, who: 'rojin', sentence: '___ min ji şanoyê re tê.' },
  { id: 'bala', ku: 'bala', icon: '👀', picture: '/hobi/bala.webp', cat: HEZ, who: 'barin', sentence: 'Sînema ___ min dikişîne.' },
  { id: 'xwes', ku: 'xweş', icon: '😊', picture: '/hobi/xwes.webp', cat: HEZ, who: 'barin', sentence: 'Dengê tembûrê bi min ___ tê.' },
  { id: 'hobi', ku: 'hobî', icon: '🧩', picture: '/hobi/hobi.webp', cat: HEZ, sentence: '___ya te çi ye?' },
  { id: 'heznake', ku: 'hez nake', icon: '🙅', picture: '/hobi/heznake.webp', cat: HEZ, sentence: 'Barîn ji futbolê ___.' },
  // Gihanek
  { id: 'u', ku: 'û', icon: '🤝', picture: '/hobi/u.webp', who: 'ciyager', asker: 'delal', cat: GIH, confuse: ['an', 'herwiha'], sentence: 'Barîn ___ Rojîn xwişk in.' },
  { id: 'an', ku: 'an', icon: '❓', picture: '/hobi/an.webp', cat: GIH, confuse: ['u'], sentence: 'Tu çayê ___ qehweyê dixwazî?' },
  { id: 'le', ku: 'lê', icon: '⏳', picture: '/hobi/le.webp', cat: GIH, confuse: ['lebele'], sentence: 'Ez dixwazim biçim, ___ wexta min tune ye.' },
  { id: 'lebele', ku: 'lê belê', icon: '⚖️', picture: '/hobi/lebele.webp', cat: GIH, who: 'ciyager', confuse: ['le'], sentence: 'Ez ji futbolê hez dikim, ___ ez ji basketbolê hez nakim.' },
  { id: 'jiberku', ku: 'ji ber ku', icon: '📝', picture: '/hobi/jiberku.webp', cat: GIH, sentence: 'Çiyager îro naçe sînemayê, ___ ezmûna wî heye.' },
  { id: 'herwiha', ku: 'her wiha', icon: '➕', picture: '/hobi/herwiha.webp', cat: GIH, confuse: ['u'], sentence: 'Avesta stranan dibêje, ___ li gîtarê jî dide.' },
  { id: 'lewmaji', ku: 'lewma jî', icon: '➡️', picture: '/hobi/lewmaji.webp', asker: 'ciyager', cat: GIH, confuse: ['jiberveyeke'], sentence: 'Rojîn ji xwendinê pir hez dike, ___ gelek pirtûkan dixwîne.' },
  { id: 'jiberveyeke', ku: 'ji ber vê yekê', icon: '🌧️', picture: '/hobi/jiberveyeke.webp', cat: GIH, confuse: ['lewmaji'], sentence: 'Baran dibare, ___ em naçin parkê.' }
];

const K = makeKit(RAW);
export const { fullSentence } = K;

// Diyaloga tabloyê: roja şemîyê, Barîn û Roza li parkê; paşê Çiyager tê.
const STORY = [
  { who: 'roza', text: 'Barîn, kêfa te ji çi re tê?', t: 'd1' },
  { who: 'barin', text: 'Wêje bala min dikişîne. Ez helbestan dixwînim û çîrokan dinivîsim. Lê tu?', t: 'd2' },
  { who: 'roza', text: 'Ez ji werzişê pir hez dikim. Ez her sibeh dibezim, her wiha hefteyê carekê diçim avjenîyê.', t: 'd3' },
  { who: 'barin', text: 'Çi xweş e! Ez ji werzişê zêde hez nakim, lewma jî ez naçim salona werzişê.', t: 'd4' },
  { who: 'ciyager', text: 'Silav keçino! Hûn behsa çi dikin?', t: 'd5' },
  { who: 'roza', text: 'Em behsa hobîyên xwe dikin. Kêfa te ji çi re tê, Çiyager?', t: 'd6' },
  { who: 'ciyager', text: 'Ez ji futbolê hez dikim. Ez alîgirê Amedsporê me. Her wiha dengê tembûrê jî bi min xweş tê.', t: 'd7' },
  { who: 'barin', text: 'Îşev konsera dengbêjan heye. Hûn jî tên?', t: 'd8' },
  { who: 'ciyager', text: 'Mixabin ez nayêm, ji ber ku sibê maça me heye.', t: 'd9' },
  { who: 'roza', text: 'Ez têm! Ez ji stranên dengbêjan pir hez dikim.', t: 'd10' }
];

const SPEAK = ['barin', 'ciyager', 'roza'];
const L = (o) => K.lesson({ speakers: SPEAK, ...o });

const lessons = [
  L({ id: 'hobi-1', title: 'Stran û dengbêj', icon: '🎵', ids: ['stran', 'stranbej', 'dengbej', 'deng', 'konser', 'govend'] }),
  L({ id: 'hobi-2', title: 'Amûrên muzîkê', icon: '🪕', ids: ['tembur', 'gitar', 'piyano', 'bilur', 'def'], prev: ['stran', 'deng', 'konser'], typed: 'tembur' }),
  L({ id: 'hobi-3', title: 'Lîstikên bi gogê', icon: '⚽', ids: ['futbol', 'basketbol', 'voleybol', 'tenis', 'gog', 'mac'], prev: ['tembur', 'gitar', 'konser'] }),
  L({ id: 'hobi-4', title: 'Werziş', icon: '🏃', ids: ['avjeni', 'dibeze', 'ducerxe', 'listikvan', 'werzisvan'], prev: ['futbol', 'gog', 'mac'], typed: 'ducerxe' }),
  L({ id: 'hobi-5', title: 'Şano û sînema', icon: '🎭', ids: ['sano', 'sinema', 'film', 'muze', 'pesangeh', 'dans'], prev: ['futbol', 'avjeni', 'stran'] }),
  L({ id: 'hobi-6', title: 'Wêne û helbest', icon: '🎨', ids: ['wene', 'wenesaz', 'helbest', 'helbestvan', 'cirok'], prev: ['sano', 'film', 'muze'], typed: 'helbest' }),
  L({ id: 'hobi-7', title: 'Pirtûk û kovar', icon: '📚', ids: ['roman', 'kovar', 'pirtukxane', 'rupel'], prev: ['cirok', 'helbest', 'wene'] }),
  L({ id: 'hobi-8', title: 'Ez jê hez dikim', icon: '😄', ids: ['hez', 'kefa', 'bala', 'xwes', 'hobi', 'heznake'], prev: ['roman', 'stran', 'futbol'], typed: 'hobi', typedMode: 'blank' }),
  L({ id: 'hobi-9', title: 'Û, an, lê', icon: '🤝', ids: ['u', 'an', 'le', 'lebele'], prev: ['hez', 'kefa', 'hobi', 'xwes'] }),
  L({ id: 'hobi-10', title: 'Ji ber ku', icon: '➡️', ids: ['jiberku', 'herwiha', 'lewmaji', 'jiberveyeke'], prev: ['u', 'an', 'le', 'hez'] }),
  {
    id: 'hobi-11',
    title: 'Li parkê',
    icon: '🎬',
    exercises: K.storyLessons({
      lines: STORY,
      scene: { icon: '🌳', picture: '/silavdan/park-niro.webp', tone: 'day' },
      at: [0, 2, 5, 7],
      orders: [
        { type: 'order', word: 'hez', text: 'Ez ji werzişê pir hez dikim.', t: 'd3b', extra: ['nakim', 'stranan'] },
        { type: 'order', word: 'jiberku', text: 'Ez nayêm, ji ber ku sibê maça me heye.', t: 'd9b', extra: ['îro', 'lê'] }
      ]
    })
  },
  {
    id: 'hobi-12',
    title: 'Dubarekirin',
    icon: '⭐',
    typed: [{ after: 6, mode: 'word', word: 'stran' }],
    exercises: [
      K.match('stran', 'tembur', 'futbol', 'sano', 'helbest'),
      K.fill('gitar', ['roman', 'mac'], 1),
      K.fill('avjeni', ['kovar', 'deng'], 2),
      K.tr('x-ku', 'sinema', ['muze', 'sano', 'film'], 2),
      K.fill('helbestvan', ['konser', 'rupel'], 0),
      K.match('hez', 'kefa', 'bala', 'hobi', 'heznake'),
      K.fill('jiberku', ['film', 'rupel'], 1),
      K.order('herwiha', ['lê', 'stran']),
      K.tr('ku-x', 'pirtukxane', ['pesangeh', 'muze'], 0),
      K.match('u', 'an', 'le', 'jiberku', 'lewmaji'),
      K.fill('govend', ['tenis', 'roman'], 2),
      K.order('dibeze', ['malê', 'nabeze'])
    ]
  }
];

const hobi = {
  id: 'hobi',
  title: 'Hobî',
  text,
  guide,
  words: K.words,
  lessons
};

// Hevokên zêde (2026-12-24; bkz. ./hobi.more.js û ./moreKit.js): pirs û hevokeke neyînî ji bo
// peyvan, di danasînê de û di rahênanên li dawîya dersan de.
addMoreTexts(text, MORE, MORE_I18N);
applyMore(hobi, MORE);

export default hobi;
