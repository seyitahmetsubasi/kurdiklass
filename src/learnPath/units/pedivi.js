// UNÎTE: Pêdivî (fêkî, sebze, xwarin, kirîn, têkberên malê, cil û berg, reng,
// payeya rengdêran) — piştî Hêvî û daxwaz (UNÎTE 7).
// Naverok ji tabloya Seyit Ahmet ("malper seyit ehmed", pelê "UNÎTE 7 – PÊDIVÎ"):
//   Peyv + Hîndarî - Hevoksazî: ji bo her peyvê hevokek bi valahî (sentence)
//   Ji bo anîmasyonê diyalogek (Barîn û Rojîn li sûkê, paşê li dikana cilan)
// Nivîsên Kurmancî yên tabloyê wek xwe ne. Pere tenê bi Panot e (daxwaza Seyit Ahmet).
// Rêza vala ya tabloyê (Cil û berg, bê peyv) nehat girtin.
//
// Gelek hevok ji bo her xwarinekê an cilekê rast in ("Ez kîloyek ___ dikirim."),
// lewma vebijarkên şaş ji mijareke din tên (cat), an jî bi destan hatine
// hilbijartin (alt) li cihê ku peyveke din jî dikare rast be.

import text from './pedivi.text';
import guide from './pedivi.guide';
import MORE from './pedivi.more';
import MORE_I18N from './pedivi.more.i18n';
import { addMoreTexts, applyMore } from './moreKit';
import { makeKit } from './unitKit';

const XW = 'xwarin'; // fêkî, sebze û xwarin: di hevokên kirînê de hemû li hev tên
const KIR = 'kirin';
const TEK = 'tekber';
const CIL = 'cil';
const RNG = 'reng';
const PAY = 'paye';

const RAW = [
  // Fêkî
  { id: 'sev', ku: 'sêv', icon: '🍎', cat: XW, picture: '/pedivi/sev.webp', sentence: 'Kîloya ___an bi çiqasî ye?' },
  { id: 'hirmi', ku: 'hirmî', icon: '🍐', picture: '/pedivi/hirmi.webp', cat: XW, sentence: '___ zer û şîrîn e.' },
  { id: 'tiri', ku: 'tirî', icon: '🍇', picture: '/pedivi/tiri.webp', cat: XW, sentence: 'Ez kîloyek ___ dikirim.' },
  { id: 'muz', ku: 'mûz', icon: '🍌', picture: '/pedivi/muz.webp', cat: XW, alt: ['heri', 'ciqas'], sentence: '___ zer in.' },
  { id: 'porteqal', ku: 'porteqal', icon: '🍊', picture: '/pedivi/porteqal.webp', cat: XW, sentence: 'Ez ava ___ê vedixwim.' },
  { id: 'hinar', ku: 'hinar', icon: '🔴', picture: '/pedivi/hinar.webp', cat: XW, sentence: 'Dendikên ___ê sor in.' },
  { id: 'xox', ku: 'xox', icon: '🍑', picture: '/pedivi/xox.webp', cat: XW, sentence: '___ nerm û şîrîn e.' },
  { id: 'mismis', ku: 'mişmiş', icon: '🟠', picture: '/pedivi/mismis.webp', cat: XW, sentence: '___ havînan digihîjin.' },
  { id: 'hejir', ku: 'hêjîr', icon: '🟣', picture: '/pedivi/hejir.webp', cat: XW, alt: ['zer', 'kintir'], sentence: 'Dapîr ji ___an hez dike.' },
  { id: 'zebes', ku: 'zebeş', icon: '🍉', picture: '/pedivi/zebes.webp', cat: XW, sentence: 'Havînan em ___ dixwin.' },
  // Sebze
  { id: 'kartol', ku: 'kartol', icon: '🥔', picture: '/pedivi/kartol.webp', cat: XW, sentence: 'Divê em du kîlo ___ jî bikirin.' },
  { id: 'firingi', ku: 'firingî', icon: '🍅', picture: '/pedivi/firingi.webp', cat: XW, sentence: 'Ez ji ___yan seleteyê çêdikim.' },
  { id: 'xiyar', ku: 'xiyar', icon: '🥒', picture: '/pedivi/xiyar.webp', cat: XW, alt: ['ciqas', 'heri'], sentence: '___ kesk e.' },
  { id: 'pivaz', ku: 'pîvaz', icon: '🧅', picture: '/pedivi/pivaz.webp', cat: XW, alt: ['pere', 'erzan'], sentence: '___ çavên min diêşîne.' },
  { id: 'sir', ku: 'sîr', icon: '🧄', picture: '/pedivi/sir.webp', cat: XW, alt: ['ciqas', 'germtir'], sentence: '___ spî ye.' },
  { id: 'gizer', ku: 'gizêr', icon: '🥕', picture: '/pedivi/gizer.webp', cat: XW, sentence: 'Kîvroşk ___an dixwe.' },
  { id: 'isot', ku: 'îsot', icon: '🌶️', picture: '/pedivi/isot.webp', cat: XW, sentence: 'Ev ___ pir tûj e.' },
  // Xwarin
  { id: 'nan', ku: 'nan', icon: '🍞', picture: '/pedivi/nan.webp', cat: XW, sentence: 'Em ji firinê ___ dikirin.' },
  { id: 'shir', ku: 'şîr', icon: '🥛', picture: '/pedivi/shir.webp', cat: XW, sentence: 'Pisîk ___ vedixwe.' },
  { id: 'pener', ku: 'penêr', icon: '🧀', picture: '/pedivi/pener.webp', cat: XW, sentence: 'Ez nan û ___ dixwim.' },
  { id: 'hek', ku: 'hêk', icon: '🥚', picture: '/pedivi/hek.webp', cat: XW, sentence: 'Dayik ___an dikelîne.' },
  { id: 'gost', ku: 'goşt', icon: '🥩', picture: '/pedivi/gost.webp', cat: XW, who: 'barin', asker: 'firoskar', sentence: 'Kîloyek ___ bide min.' },
  { id: 'mast', ku: 'mast', icon: '🥣', picture: '/pedivi/mast.webp', cat: XW, sentence: 'Ez ___ û birinc dixwim.' },
  { id: 'birinc', ku: 'birinc', icon: '🍚', picture: '/pedivi/birinc.webp', cat: XW, alt: ['zer', 'ciqas'], sentence: 'Dayik ___ê çêdike.' },
  { id: 'sekir', ku: 'şekir', icon: '🍬', picture: '/pedivi/sekir.webp', cat: XW, sentence: 'Ez çayê bê ___ vedixwim.' },
  { id: 'xwe', ku: 'xwê', icon: '🧂', picture: '/pedivi/xwe.webp', cat: XW, sentence: 'Xwarin bê ___ ye.' },
  { id: 'zeytun', ku: 'zeytûn', icon: '🫒', picture: '/pedivi/zeytun.webp', cat: XW, alt: ['erzan', 'heri'], sentence: '___ên reş û kesk hene.' },
  // Kirîn
  { id: 'biha', ku: 'biha', icon: '💰', picture: '/pedivi/biha.webp', cat: KIR, alt: ['liste', 'sobe'], sentence: 'Ev zebeş mezin e, lê pir ___ ye.' },
  { id: 'erzan', ku: 'erzan', icon: '🏷️', picture: '/pedivi/erzan.webp', cat: KIR, alt: ['pere', 'firin'], sentence: 'Îro xiyar pir ___ in.' },
  // Duyem: "biha" wek nav (buha): "Bihayê vê sêvê çiqas e?"
  { id: 'biha2', ku: 'biha', icon: '🏷️', picture: '/pedivi/biha2.webp', cat: KIR, alt: ['liste', 'sobe'], sentence: '___yê vê sêvê çiqas e?' },
  { id: 'pere', ku: 'pere', icon: '🪙', picture: '/pedivi/pere.webp', cat: KIR, sentence: '___yê min têr nake.' },
  { id: 'firoskar', ku: 'firoşkar', icon: '🧑‍🌾', cat: KIR, picture: '/pedivi/firoskar.webp', sentence: '___ sêvan difiroşe.' },
  { id: 'panot', ku: 'panot', icon: '💵', picture: '/pedivi/panot.webp', cat: KIR, who: 'firoskar', asker: 'barin', alt: ['sor', 'heri'], sentence: 'Bi deh ___an e.' },
  { id: 'kiloyek', ku: 'kîloyek', icon: '⚖️', picture: '/pedivi/kiloyek.webp', cat: KIR, who: 'barin', asker: 'firoskar', alt: ['ciqas', 'erzan'], sentence: '___ sêv bide min.' },
  { id: 'ciqas', ku: 'çiqas', icon: '❓', picture: '/pedivi/ciqas.webp', cat: KIR, alt: ['dikirim', 'difirose'], sentence: 'Ev ___ e?' },
  { id: 'dikirim', ku: 'dikirim', icon: '🛍️', picture: '/pedivi/dikirim.webp', cat: KIR, who: 'barin', alt: ['difirose', 'kiloyek'], sentence: 'Ez ji sûkê nan ___.' },
  { id: 'difirose', ku: 'difiroşe', icon: '🥬', picture: '/pedivi/difirose.webp', cat: KIR, alt: ['dikirim', 'pere'], sentence: 'Ew li sûkê sebzeyan ___.' },
  { id: 'liste', ku: 'lîste', icon: '📝', picture: '/pedivi/liste.webp', cat: KIR, sentence: '___ya kirînê li cem min e.' },
  // Têkberên malê
  { id: 'sarinc', ku: 'sarinc', icon: '🧊', picture: '/pedivi/sarinc.webp', cat: TEK, sentence: 'Şîr û penêr di ___ê de ne.' },
  { id: 'cilso', ku: 'cilşo', icon: '🫧', picture: '/pedivi/cilso.webp', cat: TEK, sentence: 'Dayik cilan di ___yê de dişo.' },
  { id: 'firaqso', ku: 'firaqşo', icon: '🍽️', picture: '/pedivi/firaqso.webp', cat: TEK, sentence: 'Firaqên qirêj têxe ___yê.' },
  { id: 'firin', ku: 'firin', icon: '🔥', picture: '/pedivi/firin.webp', cat: TEK, sentence: 'Dayik nan di ___ê de dipêje.' },
  { id: 'tozmij', ku: 'tozmij', icon: '🧹', picture: '/pedivi/tozmij.webp', cat: TEK, sentence: 'Rojîn bi ___ê malê paqij dike.' },
  { id: 'televizyon', ku: 'televîzyon', icon: '📺', picture: '/pedivi/televizyon.webp', cat: TEK, tone: 'evening', sentence: 'Em êvaran li ___ê temaşe dikin.' },
  { id: 'komputur', ku: 'kompîtur', icon: '💻', picture: '/pedivi/komputur.webp', cat: TEK, sentence: 'Çiyager li ser ___ê dixebite.' },
  { id: 'telefon', ku: 'telefon', icon: '📱', picture: '/pedivi/telefon.webp', cat: TEK, alt: ['erzan', 'mezintir'], sentence: '___a min li ku ye?' },
  { id: 'lembe', ku: 'lembe', icon: '💡', picture: '/pedivi/lembe.webp', cat: TEK, sentence: '___ vêketî ye.' },
  { id: 'sobe', ku: 'sobe', icon: '♨️', picture: '/pedivi/sobe.webp', cat: TEK, sentence: 'Zivistanê em ___yê vêdixin.' },
  { id: 'radyo', ku: 'radyo', icon: '📻', picture: '/pedivi/radyo.webp', cat: TEK, sentence: 'Dapîr li ___yê guhdarî dike.' },
  // Cil û berg
  { id: 'fistan', ku: 'fîstan', icon: '👗', picture: '/pedivi/fistan.webp', cat: CIL, sentence: 'Barîn ___ekî şîn li xwe dike.' },
  { id: 'kurtek', ku: 'kurtek', icon: '👔', picture: '/pedivi/kurtek.webp', cat: CIL, sentence: 'Bavê min ___ekî spî li xwe dike.' },
  { id: 'pantol', ku: 'pantol', icon: '👖', picture: '/pedivi/pantol.webp', cat: CIL, alt: ['kesk', 'germtir'], sentence: 'Ev ___ dirêj e.' },
  { id: 'tisort', ku: 'tîşort', icon: '👕', picture: '/pedivi/tisort.webp', cat: CIL, sentence: 'Havînê ez ___an li xwe dikim.' },
  { id: 'qazax', ku: 'qazax', icon: '🧶', picture: '/pedivi/qazax.webp', cat: CIL, alt: ['zer', 'erzantirin'], sentence: 'Ev ___ germ e.' },
  { id: 'sako', ku: 'sako', icon: '🧥', picture: '/pedivi/sako.webp', cat: CIL, sentence: 'Çiyager bi ___yî diçe zanîngehê.' },
  { id: 'palto', ku: 'palto', icon: '🧥', picture: '/pedivi/palto.webp', cat: CIL, tone: 'evening', sentence: 'Zivistan e, ___yê xwe li xwe bike!' },
  { id: 'sal', ku: 'şal', icon: '🧣', picture: '/pedivi/sal.webp', cat: CIL, sentence: 'Zivistanê ez ___ û lepikan li xwe dikim.' },
  { id: 'lepik', ku: 'lepik', icon: '🧤', picture: '/pedivi/lepik.webp', cat: CIL, alt: ['zer', 'germtir'], sentence: 'Destên min sar in, ___ên min li ku ne?' },
  { id: 'kum', ku: 'kum', icon: '🧢', picture: '/pedivi/kum.webp', cat: CIL, sentence: '___ê xwe li serê xwe bike.' },
  { id: 'gore', ku: 'gore', icon: '🧦', picture: '/pedivi/gore.webp', cat: CIL, alt: ['erzan', 'zer'], sentence: '___yên min şil in.' },
  { id: 'sol', ku: 'sol', icon: '👟', picture: '/pedivi/sol.webp', cat: CIL, alt: ['zer', 'heri'], sentence: 'Ev ___ ji min re biçûk e.' },
  { id: 'simik', ku: 'şimik', icon: '🩴', picture: '/pedivi/simik.webp', cat: CIL, sentence: 'Li malê ez ___an li xwe dikim.' },
  // Reng
  { id: 'sor', ku: 'sor', icon: '🔴', cat: RNG, picture: '/pedivi/sev.webp', alt: ['telefon', 'sol'], sentence: 'Sêv ___ e.' },
  { id: 'sin', ku: 'şîn', icon: '🔵', picture: '/pedivi/sin.webp', cat: RNG, alt: ['firin', 'gore'], sentence: 'Asîman ___ e.' },
  { id: 'kesk', ku: 'kesk', icon: '🟢', picture: '/pedivi/kesk.webp', cat: RNG, alt: ['radyo', 'kum'], sentence: 'Pelên daran ___ in.' },
  { id: 'zer', ku: 'zer', icon: '🟡', picture: '/pedivi/zer.webp', cat: RNG, alt: ['tozmij', 'sako'], sentence: 'Mûz ___ e.' },
  { id: 'res', ku: 'reş', icon: '⚫', picture: '/pedivi/res.webp', cat: RNG, tone: 'night', alt: ['lembe', 'pantol'], sentence: 'Şev ___ e.' },
  { id: 'spi', ku: 'spî', icon: '⚪', picture: '/pedivi/spi.webp', cat: RNG, alt: ['televizyon', 'lepik'], sentence: 'Berf ___ e.' },
  // Payeya rengdêran (-tir, -tirîn, herî)
  { id: 'mezintir', ku: 'mezintir', icon: '🏙️', picture: '/pedivi/mezintir.webp', cat: PAY, sentence: 'Bajar ji gund ___ e.' },
  { id: 'bicuktir', ku: 'biçûktir', icon: '👧', picture: '/pedivi/bicuktir.webp', cat: PAY, who: 'barin', asker: 'ciyager', sentence: 'Ez ji Rojînê ___ im.' },
  { id: 'direjtir', ku: 'dirêjtir', icon: '📏', picture: '/pedivi/direjtir.webp', cat: PAY, sentence: 'Çiyager ji Barînê ___ e.' },
  { id: 'kintir', ku: 'kintir', icon: '👚', picture: '/pedivi/kintir.webp', cat: PAY, sentence: 'Ev kurtek ji yê din ___ e.' },
  { id: 'germtir', ku: 'germtir', icon: '🌡️', picture: '/pedivi/germtir.webp', cat: PAY, sentence: 'Havîn ji biharê ___ e.' },
  { id: 'sartir', ku: 'sartir', icon: '❄️', picture: '/pedivi/sartir.webp', cat: PAY, sentence: 'Zivistan ji payîzê ___ e.' },
  { id: 'bihatir', ku: 'bihatir', icon: '💸', picture: '/pedivi/bihatir.webp', cat: PAY, sentence: 'Palto ji kurtekî ___ e.' },
  { id: 'heri', ku: 'herî', icon: '🥇', picture: '/pedivi/heri.webp', cat: PAY, sentence: 'Welat di nav xwişk û birayan de ___ mezin e.' },
  { id: 'erzantirin', ku: 'erzantirîn', icon: '🏷️', picture: '/pedivi/erzantirin.webp', cat: PAY, sentence: 'Ev ___ fîstan e.' },
  { id: 'xwestirin', ku: 'xweştirîn', icon: '🎶', picture: '/pedivi/xwestirin.webp', cat: PAY, sentence: 'Ev ___ stran e.' },
  { id: 'bastirin', ku: 'baştirîn', icon: '🤗', picture: '/pedivi/bastirin.webp', cat: PAY, sentence: 'Ew ___ hevalê min e.' }
];

const K = makeKit(RAW);
export const { fullSentence } = K;

// Diyaloga tabloyê: Barîn û Rojîn li sûkê (fêkî û sebze), paşê li dikana cilan.
const SUK = [
  { who: 'barin', text: 'Rojîn, lîsteya me li cem te ye?', t: 'd1' },
  { who: 'rojin', text: 'Belê. Sêv, firingî, pîvaz û nan.', t: 'd2' },
  { who: 'barin', text: 'Rojbaş! Kîloya sêvan bi çiqasî ye?', t: 'd3' },
  { who: 'firoskar', text: 'Bi şêst panotan e.', t: 'd4' },
  { who: 'barin', text: 'Ji kerema xwe du kîloyan bide.', t: 'd5' },
  { who: 'rojin', text: 'Firingî jî hene?', t: 'd6' },
  { who: 'firoskar', text: 'Belê. Ev firingî ji yên duh tezetir in.', t: 'd7' },
  { who: 'rojin', text: 'Baş e, kîloyekê jî ji wan bide. Hemû bi hev re çiqas dike?', t: 'd8' },
  { who: 'firoskar', text: 'Sed û heftê panot.', t: 'd9' },
  { who: 'barin', text: 'Kerem bike. Spas!', t: 'd10' }
];
const CIL_LINES = [
  { who: 'rojin', text: 'Barîn, binêre! Ev fîstanê şîn çiqas xweşik e!', t: 'd11' },
  { who: 'barin', text: 'Belê, ji yê sor xweşiktir e. Here kabînê, li xwe bike.', t: 'd12' },
  { who: 'rojin', text: 'Çawa ye?', t: 'd13' },
  { who: 'barin', text: 'Pir li te tê! Lê ji yê sor bihatir e.', t: 'd14' },
  { who: 'rojin', text: 'Xem nake. Ji bo min ev fîstanê herî xweşik e.', t: 'd15' }
];

const SPEAK = ['barin', 'rojin', 'ciyager'];
const L = (o) => K.lesson({ speakers: SPEAK, ...o });

const sukStory = K.storyLessons({
  lines: SUK,
  scene: { icon: '🧺', picture: '/pedivi/firoskar.webp', tone: 'day' },
  at: [2, 4, 7],
  orders: [
    { type: 'order', word: 'ciqas', text: 'Hemû bi hev re çiqas dike?', t: 'd8b', extra: ['bide', 'panot'] },
    { type: 'order', word: 'panot', text: 'Bi şêst panotan e.', t: 'd4', extra: ['kîloyek', 'heftê'] }
  ]
});
const cilStory = K.storyLessons({
  lines: CIL_LINES,
  scene: { icon: '👗', picture: '/pedivi/cil.webp', tone: 'day' },
  at: [0, 3],
  orders: [
    { type: 'order', word: 'heri', text: 'Ji bo min ev fîstanê herî xweşik e.', t: 'd15b', extra: ['bihatir', 'sor'] },
    { type: 'order', word: 'bihatir', text: 'Lê ji yê sor bihatir e.', t: 'd14b', extra: ['xweşiktir', 'şîn'] }
  ]
});
// Sahneya duyem: navê wê "story2" e (wergera sahneyê di text.captions de).
cilStory[0].scene.caption = 'story2';

const lessons = [
  L({ id: 'pedivi-1', title: 'Fêkî', icon: '🍎', ids: ['sev', 'hirmi', 'tiri', 'muz', 'porteqal'], prev: ['fistan', 'sobe'] }),
  L({ id: 'pedivi-2', title: 'Fêkîyên havînê', icon: '🍉', ids: ['hinar', 'xox', 'mismis', 'hejir', 'zebes'], prev: ['sev', 'tiri', 'porteqal'], typed: 'zebes' }),
  L({ id: 'pedivi-3', title: 'Sebze', icon: '🥕', ids: ['kartol', 'firingi', 'xiyar', 'pivaz', 'sir', 'gizer', 'isot'], prev: ['hinar', 'sev', 'muz'] }),
  L({ id: 'pedivi-4', title: 'Nan û şîr', icon: '🍞', ids: ['nan', 'shir', 'pener', 'hek', 'gost'], prev: ['kartol', 'firingi', 'sev'], typed: 'pener' }),
  L({ id: 'pedivi-5', title: 'Mast û birinc', icon: '🍚', ids: ['mast', 'birinc', 'sekir', 'xwe', 'zeytun'], prev: ['nan', 'shir', 'hek'] }),
  L({ id: 'pedivi-6', title: 'Biha an erzan?', icon: '🏷️', ids: ['biha', 'erzan', 'biha2', 'pere', 'firoskar', 'panot'], prev: ['sev', 'xiyar', 'nan'] }),
  L({ id: 'pedivi-7', title: 'Çiqas e?', icon: '⚖️', ids: ['kiloyek', 'ciqas', 'dikirim', 'difirose', 'liste'], prev: ['biha', 'pere', 'panot'], typed: 'ciqas', typedMode: 'blank' }),
  L({ id: 'pedivi-8', title: 'Amûrên malê', icon: '🧊', ids: ['sarinc', 'cilso', 'firaqso', 'firin', 'tozmij', 'sobe'], prev: ['liste', 'nan', 'shir'] }),
  L({ id: 'pedivi-9', title: 'Têkberên malê', icon: '📺', ids: ['televizyon', 'komputur', 'telefon', 'lembe', 'radyo'], prev: ['sarinc', 'firin', 'sobe'], typed: 'telefon' }),
  L({ id: 'pedivi-10', title: 'Cil û berg', icon: '👗', ids: ['fistan', 'kurtek', 'pantol', 'tisort', 'qazax', 'sako', 'palto'], prev: ['televizyon', 'lembe', 'radyo'] }),
  L({ id: 'pedivi-11', title: 'Cilên zivistanê', icon: '🧣', ids: ['sal', 'lepik', 'kum', 'gore', 'sol', 'simik'], prev: ['fistan', 'palto', 'qazax'], typed: 'sol' }),
  L({ id: 'pedivi-12', title: 'Reng', icon: '🎨', ids: ['sor', 'sin', 'kesk', 'zer', 'res', 'spi'], prev: ['sal', 'kum', 'fistan'] }),
  L({ id: 'pedivi-13', title: 'Mezintir, biçûktir', icon: '📏', ids: ['mezintir', 'bicuktir', 'direjtir', 'kintir', 'germtir', 'sartir', 'bihatir'], prev: ['sor', 'kesk', 'biha'], typed: 'germtir' }),
  L({ id: 'pedivi-14', title: 'Ya herî baş', icon: '🥇', ids: ['heri', 'erzantirin', 'xwestirin', 'bastirin'], prev: ['mezintir', 'bihatir', 'sartir'] }),
  { id: 'pedivi-15', title: 'Li sûkê', icon: '🎬', exercises: sukStory },
  { id: 'pedivi-16', title: 'Li dikana cilan', icon: '🎬', exercises: cilStory },
  {
    id: 'pedivi-17',
    title: 'Dubarekirin',
    icon: '⭐',
    typed: [{ after: 6, mode: 'word', word: 'nan' }],
    exercises: [
      K.match('sev', 'muz', 'kartol', 'pener', 'zebes'),
      K.fill('tiri', ['sol', 'firin'], 1),
      K.fill('gost', ['lembe', 'fistan'], 2),
      K.tr('x-ku', 'erzan', ['biha', 'pere', 'panot'], 1),
      K.fill('televizyon', ['nan', 'erzan'], 0),
      K.match('fistan', 'pantol', 'kum', 'sol', 'sal'),
      K.fill('direjtir', ['sor', 'liste'], 2),
      K.order('kiloyek', ['kîloya', 'çiqas']),
      K.tr('ku-x', 'sarinc', ['firin', 'sobe'], 1),
      K.match('sor', 'sin', 'kesk', 'zer', 'spi'),
      K.fill('bastirin', ['erzan', 'gore'], 0),
      K.order('germtir', ['sartir', 'payîzê'])
    ]
  }
];

const pedivi = {
  id: 'pedivi',
  title: 'Pêdivî',
  text,
  guide,
  words: K.words,
  lessons
};

// Hevokên zêde (2026-12-24; bkz. ./pedivi.more.js û ./moreKit.js): pirs û hevokeke neyînî ji bo
// peyvan, di danasînê de û di rahênanên li dawîya dersan de.
addMoreTexts(text, MORE, MORE_I18N);
applyMore(pedivi, MORE);

export default pedivi;
