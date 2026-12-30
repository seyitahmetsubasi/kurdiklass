// UNÎTE: Hêvî û daxwaz (ferman, daxwaz, pêşniyar, zanîn û karîn, divê) — piştî Hobî (UNÎTE 6).
// Naverok ji tabloya Seyit Ahmet ("malper seyit ehmed", pelê "UNÎTE 6 – HÊVÎ Û DAXWAZ"):
//   Mijar: Ferman · Ferman (neyînî) · Daxwaz · Pêşniyar · Zanîn · Divêtî
//   Peyv + Hîndarî - Hevoksazî: ji bo her peyvê hevokek bi valahî (sentence)
//   Ji bo anîmasyonê diyalogek (Barîn, Rojîn, Çiyager û Dayik li malê)
// Nivîsên Kurmancî yên tabloyê wek xwe ne; guhertin li jêr bi şîroveyê hatine nîşandan.
//
// Lêkerên vê unîteyê di hevokan de bi hev re li hev tên (rûne / bimîne / bisekine),
// lewma vebijarkên her hevoka valahiyê bi destan hatine hilbijartin (alt): ew bi
// rêzimanê (kes, jimar, dem) an wateyê ne rast in.

import text from './hevi.text';
import guide from './hevi.guide';
import MORE from './hevi.more';
import MORE_I18N from './hevi.more.i18n';
import { addMoreTexts, applyMore } from './moreKit';
import { makeKit } from './unitKit';

const FER = 'ferman';
const NEY = 'neyini';
const DAX = 'daxwaz';
const PES = 'pesniyar';
const ZAN = 'zanin';
const DIV = 'divet';

const RAW = [
  // Ferman
  { id: 'rune', ku: 'rûne', icon: '🪑', picture: '/hevi/rune.webp', cat: FER, alt: ['dixwaze', 'dizanin'], sentence: 'Barîn, li vir ___.' },
  { id: 'runin', ku: 'rûnin', icon: '🧑‍🏫', cat: FER, who: 'ogretmen', asker: 'barin', picture: '/silavdan/pol-sibe.webp', alt: ['rune', 'dixwazim'], sentence: 'Zarokno, ___!' },
  { id: 'rabe', ku: 'rabe', icon: '⏰', picture: '/hevi/rabe.webp', cat: FER, tone: 'morning', alt: ['nizanim', 'bixwinin'], sentence: '___, dem dereng e!' },
  { id: 'were', ku: 'were', icon: '👋', picture: '/hevi/were.webp', cat: FER, alt: ['dixwaze', 'nikare'], sentence: 'Rojîn, ___ vir!' },
  { id: 'here', ku: 'here', icon: '🏪', picture: '/hevi/here.webp', cat: FER, alt: ['runin', 'dizanin'], sentence: 'Ji kerema xwe ___ dikanê.' },
  { id: 'bigire', ku: 'bigire', icon: '🚪', picture: '/hevi/bigire.webp', cat: FER, alt: ['dikarim', 'bixwine'], sentence: 'Ji kerema xwe derî ___.' },
  { id: 'veke', ku: 'veke', icon: '📖', picture: '/hevi/veke.webp', cat: FER, who: 'ogretmen', asker: 'barin', alt: ['dixwaze', 'runin'], sentence: 'Pirtûka xwe ___.' },
  { id: 'bixwine', ku: 'bixwîne', icon: '📜', picture: '/hevi/bixwine.webp', cat: FER, who: 'ogretmen', asker: 'barin', alt: ['binere', 'neaveje'], sentence: 'Nivîsê bi dengekî bilind ___.' },
  { id: 'binivise', ku: 'binivîse', icon: '✍️', picture: '/hevi/binivise.webp', cat: FER, alt: ['runin', 'naxwazim'], sentence: 'Hevokê li ser texteyî ___.' },
  { id: 'binere', ku: 'binêre', icon: '👀', cat: FER, picture: '/hevnasin/kurs.webp', alt: ['bigire', 'dizane'], sentence: 'Li texteyî ___.' },
  { id: 'guhdari', ku: 'guhdarî bike', icon: '👂', cat: FER, who: 'ciyager', asker: 'barin', picture: '/hevnasin/mamoste.webp', alt: ['bigire', 'dixwazim'], sentence: 'Li mamosteyê ___!' },
  { id: 'bide', ku: 'bide', icon: '🖊️', picture: '/hevi/bide.webp', cat: FER, alt: ['veke', 'nexwe'], sentence: 'Pênûsa xwe ___ min.' },
  { id: 'bine', ku: 'bîne', icon: '🥛', picture: '/hevi/bine.webp', cat: FER, alt: ['veke', 'rabe'], sentence: 'Avê ji min re ___.' },
  { id: 'biso', ku: 'bişo', icon: '🍽️', picture: '/hevi/biso.webp', cat: FER, alt: ['binivise', 'dikari'], sentence: 'Firaqan ___.' },
  { id: 'bisekine', ku: 'bisekine', icon: '🛑', picture: '/hevi/bisekine.webp', cat: FER, alt: ['naxwazim', 'dizanin'], sentence: 'Li vir ___!' },
  { id: 'bixwinin', ku: 'bixwînin', icon: '📚', picture: '/hevi/bixwinin.webp', cat: FER, who: 'barin', alt: ['bixwine', 'nizanim'], sentence: 'Hevalino, pirtûkên xwe ___.' },
  // Ferman (neyînî)
  { id: 'neke', ku: 'neke', icon: '🤫', picture: '/hevi/neke.webp', cat: NEY, alt: ['nece', 'dixwazim'], sentence: 'Li polê deng ___!' },
  { id: 'nece', ku: 'neçe', icon: '🌃', picture: '/hevi/nece.webp', cat: NEY, tone: 'night', alt: ['neke', 'nexwe'], sentence: 'Bi şev bi tenê ___ derve!' },
  { id: 'nexwe', ku: 'nexwe', icon: '🍬', picture: '/hevi/nexwe.webp', cat: NEY, alt: ['nece', 'negiri'], sentence: 'Şîranîyê zêde ___!' },
  { id: 'neaveje', ku: 'neavêje', icon: '🗑️', picture: '/hevi/neaveje.webp', cat: NEY, alt: ['nexwe', 'negiri'], sentence: 'Çopê ___ erdê!' },
  { id: 'negiri', ku: 'negirî', icon: '🤗', picture: '/hevi/negiri.webp', cat: NEY, alt: ['nexwe', 'neaveje'], sentence: '___, her tişt baş e.' },
  // Daxwaz
  // Barîn û Çiyager xwendekarên bijîşkiyê ne (lîsteya 2026-12-25), lewma ev hevok ji devê Rojînê ye.
  { id: 'dixwazim', ku: 'dixwazim', icon: '🎓', picture: '/hevi/dixwazim.webp', cat: DAX, who: 'rojin', alt: ['dixwaze', 'dizanin'], sentence: 'Ez ___ li zanîngehê bixwînim.' },
  // Tabloyê: "Rojîn ___ bibe stranbêj." Li gorî lîsteya malbatê stranbêj Roza ye (Rojîn karker e):
  // Roza stranbêj e û dixwaze bibe stranbêjeke navdar.
  { id: 'dixwaze', ku: 'dixwaze', icon: '🖋️', picture: '/hevi/dixwaze.webp', cat: DAX, alt: ['dixwazim', 'dizani'], sentence: 'Roza ___ bibe nivîskareke navdar.' },
  { id: 'naxwazim', ku: 'naxwazim', icon: '🛋️', picture: '/hevi/naxwazim.webp', cat: DAX, alt: ['dixwaze', 'nikarin'], sentence: 'Ez ___ îro bixebitim.' },
  { id: 'bice', ku: 'biçe', icon: '🌳', picture: '/hevi/bice.webp', cat: DAX, alt: ['here', 'bixwini'], sentence: 'Rojîn dixwaze ___ parkê.' },
  { id: 'bixwini', ku: 'bixwînî', icon: '📚', picture: '/hevi/bixwini.webp', cat: DAX, alt: ['bixwim', 'bimine'], sentence: 'Tu dixwazî kîjan pirtûkê ___?' },
  { id: 'bibinim', ku: 'bibînim', icon: '👵', picture: '/hevi/bibinim.webp', cat: DAX, who: 'barin', alt: ['bixwini', 'bice'], sentence: 'Ez dixwazim Dapîrê ___.' },
  { id: 'bixwim', ku: 'bixwim', icon: '🍎', picture: '/hevi/bixwim.webp', cat: DAX, alt: ['vexwim', 'bice'], sentence: 'Ez dixwazim sêvekê ___.' },
  { id: 'vexwim', ku: 'vexwim', icon: '🥛', picture: '/hevi/vexwim.webp', cat: DAX, alt: ['bixwim', 'bigerin'], sentence: 'Ez dixwazim avê ___.' },
  { id: 'bikirim', ku: 'bikirim', icon: '🛍️', picture: '/hevi/bikirim.webp', cat: DAX, alt: ['vexwim', 'bimine'], sentence: 'Ez dixwazim pirtûkeke nû ___.' },
  { id: 'hinbibim', ku: 'hîn bibim', icon: '📘', picture: '/hevi/hinbibim.webp', cat: DAX, who: 'ciyager', alt: ['bigerin', 'bixwim'], sentence: 'Ez dixwazim îspanyolî baş ___.' },
  { id: 'bimine', ku: 'bimîne', icon: '🏠', picture: '/hevi/bimine.webp', who: 'barin', asker: 'ciyager', cat: DAX, alt: ['bigerin', 'bibinim'], sentence: 'Dayik dixwaze Rojîn li malê ___.' },
  { id: 'bigerin', ku: 'bigerin', icon: '🚶‍♀️', picture: '/hevi/bigerin.webp', cat: DAX, alt: ['bimine', 'bixwim'], sentence: 'Em dixwazin li bajêr ___.' },
  // Tabloyê "Hêvî" bi tîpa mezin e; peyv bi tîpa biçûk e, destpêka hevokê mezin dimîne.
  { id: 'hevi', ku: 'hêvî', icon: '💐', picture: '/hevi/hevi.webp', cat: DAX, alt: ['ka', 'dive'], sentence: '___ dikim tu zû baş bibî.' },
  // Pêşniyar
  { id: 'bicin', ku: 'biçin', icon: '☀️', picture: '/hevi/bicin.webp', cat: PES, alt: ['bice', 'here'], sentence: 'Îro hewa xweş e. Em ___ parkê?' },
  { id: 'ka', ku: 'ka', icon: '🚪', picture: '/hevi/ka.webp', cat: PES, alt: ['hevi', 'nabe'], sentence: '___ em biçin!' },
  { id: 'bilizin', ku: 'bilîzin', icon: '⚽', picture: '/hevi/bilizin.webp', cat: PES, who: 'rojin', asker: 'ciyager', alt: ['bixwin', 'bice'], sentence: 'Em futbolê ___?' },
  { id: 'temasebikin', ku: 'temaşe bikin', icon: '📺', picture: '/hevi/temasebikin.webp', cat: PES, tone: 'evening', alt: ['bixwin', 'bimine'], sentence: 'Em fîlmekî ___?' },
  { id: 'bixwin', ku: 'bixwin', icon: '🍽️', picture: '/hevi/bixwin.webp', cat: PES, alt: ['vexwim', 'bice'], sentence: 'Ez birçî me. Em tiştekî ___?' },
  { id: 'bila', ku: 'bila', icon: '🙋', picture: '/hevi/bila.webp', cat: PES, alt: ['hevi', 'nizanim'], sentence: '___ Roza jî were.' },
  { id: 'werin', ku: 'werin', icon: '👫', picture: '/hevi/werin.webp', cat: PES, alt: ['were', 'bigire'], sentence: 'Bila hemû heval ___.' },
  { id: 'bine2', ku: 'bîne', icon: '🪕', picture: '/hevi/bine2.webp', cat: PES, alt: ['bixwim', 'here'], sentence: 'Bila Çiyager tembûra xwe ___.' },
  // Zanîn (zanîn, karîn)
  { id: 'dizane', ku: 'dizane', icon: '🪕', picture: '/hobi/tembur.webp', cat: ZAN, alt: ['dizani', 'dizanin'], sentence: 'Çiyager ___ li tembûrê bide.' },
  { id: 'dizani', ku: 'dizanî', icon: '📓', picture: '/hevi/dizani.webp', cat: ZAN, alt: ['dizane', 'dikarim'], sentence: 'Tu ___ bi îspanyolî binivîsî?' },
  { id: 'nizanim', ku: 'nizanim', icon: '🏊', picture: '/hevi/nizanim.webp', asker: 'ciyager', cat: ZAN, alt: ['nikare', 'dizane'], sentence: 'Ez ___ avjenîyê bikim.' },
  { id: 'dizanin', ku: 'dizanin', icon: '🔢', picture: '/hevi/dizanin.webp', cat: ZAN, alt: ['dikarim', 'nizanim'], sentence: 'Zarok ___ heta dehan bijmêrin.' },
  { id: 'biajom', ku: 'biajom', icon: '🚗', picture: '/hevi/biajom.webp', cat: ZAN, alt: ['bixwim', 'bigerin'], sentence: 'Ez dizanim erebeyê ___.' },
  { id: 'dikarim', ku: 'dikarim', icon: '🤝', picture: '/hevi/dikarim.webp', cat: ZAN, who: 'ciyager', alt: ['dikari', 'nikare'], sentence: 'Ez ___ alîkarîya te bikim.' },
  { id: 'dikari', ku: 'dikarî', icon: '📦', picture: '/hevi/dikari.webp', cat: ZAN, alt: ['dikarim', 'nikarin'], sentence: 'Tu ___ alîkarîya min bikî?' },
  { id: 'nikare', ku: 'nikare', icon: '🐢', picture: '/hevi/nikare.webp', cat: ZAN, alt: ['nikarin', 'dikarim'], sentence: 'Dapîr ___ zû bimeşe.' },
  { id: 'nikarin', ku: 'nikarin', icon: '☔', picture: '/hevi/nikarin.webp', cat: ZAN, alt: ['nikare', 'dikari'], sentence: 'Em îro ___ werin.' },
  // Divêtî
  { id: 'dive', ku: 'divê', icon: '📝', picture: '/hevi/dive.webp', cat: DIV, alt: ['pewist', 'dikari'], sentence: 'Sibê ezmûna min heye, ___ ez bixebitim.' },
  { id: 'bixwi', ku: 'bixwî', icon: '💊', picture: '/hevi/bixwi.webp', cat: DIV, who: 'nine', asker: 'welat', alt: ['bixwim', 'bigerin'], sentence: 'Tu nexweş î, divê tu dermanê xwe ___.' },
  { id: 'rakevi', ku: 'rakevî', icon: '🛏️', picture: '/hevi/rakevi.webp', cat: DIV, tone: 'night', alt: ['bixwim', 'biaxivin'], sentence: 'Divê tu zû ___.' },
  { id: 'biaxivin', ku: 'biaxivin', icon: '💬', picture: '/hevi/biaxivin.webp', cat: DIV, alt: ['bixebite', 'rakevi'], sentence: 'Divê em xweşik ___.' },
  { id: 'bixebite', ku: 'bixebite', icon: '📚', picture: '/hevi/bixebite.webp', cat: DIV, alt: ['biaxivin', 'bixwi'], sentence: 'Divê Rojîn zêdetir ___.' },
  { id: 'pewist', ku: 'pêwîst', icon: '🍞', picture: '/hevi/pewist.webp', cat: DIV, alt: ['dive', 'dibe'], sentence: 'Ji me re nan ___ e.' },
  { id: 'nabe', ku: 'nabe', icon: '🚭', picture: '/hevi/nabe.webp', cat: DIV, alt: ['dive', 'hevi'], sentence: 'Li vir cixare kişandin ___.' },
  { id: 'dibe', ku: 'dibe', icon: '🪑', picture: '/hevi/dibe.webp', cat: DIV, alt: ['pewist', 'nizanim'], sentence: '___ ez li vir rûnim?' }
];

const K = makeKit(RAW);
export const { fullSentence } = K;

// Diyaloga tabloyê: êvara înê, li mala Barînê; plana dawîya hefteyê.
const STORY = [
  { who: 'rojin', text: 'Barîn, sibê şemî ye. Em çi bikin?', t: 'd1' },
  { who: 'barin', text: 'Ez dixwazim biçim gund, cem Dapîrê.', t: 'd2' },
  { who: 'ciyager', text: 'Fikreke baş e! Em bi hev re biçin?', t: 'd3' },
  { who: 'rojin', text: 'Belê. Bila Roza jî were.', t: 'd4' },
  { who: 'barin', text: 'Çiyager, tu dizanî erebeyê biajoyî?', t: 'd5' },
  { who: 'ciyager', text: 'Belê, ez dizanim, lê erebeya min tune ye. Bavê te dikare me bibe gund.', t: 'd6' },
  { who: 'dayik', text: 'Baş e, lê divê hûn sibê zû rabin.', t: 'd7' },
  { who: 'rojin', text: 'Baş e dayê, em zû radibin.', t: 'd8' },
  { who: 'dayik', text: 'Rojîn, cilên germ li xwe bike û şalê xwe ji bîr neke! Li gund hewa sar e.', t: 'd9' },
  { who: 'barin', text: 'Dayê, tu tiştekî ji Dapîrê re dişînî?', t: 'd10' },
  { who: 'dayik', text: 'Belê, vê qutîya şîranîyê bibin. Bila Dapîr bi kêf bixwe.', t: 'd11' },
  { who: 'ciyager', text: 'Li ser çavan! Ez êdî herim, şevbaş!', t: 'd12' }
];

const SPEAK = ['barin', 'ciyager', 'rojin'];
const L = (o) => K.lesson({ speakers: SPEAK, ...o });

const lessons = [
  L({ id: 'hevi-1', title: 'Rûne, rabe!', icon: '🪑', ids: ['rune', 'runin', 'rabe', 'were', 'here'] }),
  L({ id: 'hevi-2', title: 'Li polê', icon: '📖', ids: ['bigire', 'veke', 'bixwine', 'binivise', 'binere', 'guhdari'], prev: ['rune', 'were', 'here'] }),
  L({ id: 'hevi-3', title: 'Bide, bîne', icon: '🤲', ids: ['bide', 'bine', 'biso', 'bisekine', 'bixwinin'], prev: ['veke', 'bigire', 'rabe'], typed: 'biso' }),
  L({ id: 'hevi-4', title: 'Neke!', icon: '🤫', ids: ['neke', 'nece', 'nexwe', 'neaveje', 'negiri'], prev: ['bide', 'rune', 'veke'], typed: 'nexwe', typedMode: 'blank' }),
  L({ id: 'hevi-5', title: 'Ez dixwazim', icon: '🙋', ids: ['dixwazim', 'dixwaze', 'naxwazim', 'bice', 'bixwini', 'bibinim'], prev: ['neke', 'here', 'were'] }),
  L({ id: 'hevi-6', title: 'Hêvîyên min', icon: '💐', ids: ['bixwim', 'vexwim', 'bikirim', 'hinbibim', 'bimine', 'bigerin', 'hevi'], prev: ['dixwazim', 'bice', 'naxwazim'], typed: 'vexwim' }),
  L({ id: 'hevi-7', title: 'Em biçin?', icon: '☀️', ids: ['bicin', 'ka', 'bilizin', 'temasebikin', 'bixwin', 'bila', 'werin', 'bine2'], prev: ['bixwim', 'bigerin', 'hevi'] }),
  L({ id: 'hevi-8', title: 'Ez dizanim', icon: '🧠', ids: ['dizane', 'dizani', 'nizanim', 'dizanin', 'biajom'], prev: ['bicin', 'bila', 'werin'], typed: 'nizanim' }),
  L({ id: 'hevi-9', title: 'Ez dikarim', icon: '🤝', ids: ['dikarim', 'dikari', 'nikare', 'nikarin'], prev: ['dizane', 'nizanim', 'dizanin'] }),
  L({ id: 'hevi-10', title: 'Divê', icon: '📝', ids: ['dive', 'bixwi', 'rakevi', 'biaxivin', 'bixebite', 'pewist', 'nabe', 'dibe'], prev: ['dikarim', 'nikare', 'dizani'] }),
  {
    id: 'hevi-11',
    title: 'Plana dawîya hefteyê',
    icon: '🎬',
    exercises: K.storyLessons({
      lines: STORY,
      scene: { icon: '🏠', picture: '/hevi/mal.webp', tone: 'evening' },
      at: [0, 4, 6, 9],
      orders: [
        { type: 'order', word: 'dive', text: 'Divê hûn sibê zû rabin.', t: 'd7b', extra: ['dikarim', 'şev'] },
        { type: 'order', word: 'bila', text: 'Bila Roza jî were.', t: 'd4b', extra: ['ka', 'biçin'] }
      ]
    })
  },
  {
    id: 'hevi-12',
    title: 'Dubarekirin',
    icon: '⭐',
    typed: [{ after: 6, mode: 'word', word: 'were' }],
    exercises: [
      K.match('rune', 'rabe', 'were', 'here', 'veke'),
      K.fill('bigire', ['dikarim', 'bixwine'], 2),
      K.fill('neaveje', ['nexwe', 'negiri'], 1),
      K.tr('x-ku', 'bisekine', ['bigire', 'bide', 'binere'], 1),
      K.fill('bikirim', ['vexwim', 'bimine'], 0),
      K.match('dixwazim', 'naxwazim', 'dizane', 'dikarim', 'nikare'),
      K.fill('bilizin', ['bixwin', 'bice'], 2),
      K.order('dikari', ['dikarim', 'ez']),
      K.tr('ku-x', 'nabe', ['dibe', 'dive'], 1),
      K.match('neke', 'nece', 'bila', 'ka', 'dive'),
      K.fill('pewist', ['dive', 'dibe'], 0),
      K.order('bimine', ['biçe', 'bajêr'])
    ]
  }
];

const hevi = {
  id: 'hevi',
  title: 'Hêvî û daxwaz',
  text,
  guide,
  words: K.words,
  lessons
};

// Hevokên zêde (2026-12-24; bkz. ./hevi.more.js û ./moreKit.js): pirs û hevokeke neyînî ji bo
// peyvan, di danasînê de û di rahênanên li dawîya dersan de.
addMoreTexts(text, MORE, MORE_I18N);
applyMore(hevi, MORE);

export default hevi;
