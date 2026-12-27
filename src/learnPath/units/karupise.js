// UNÎTE: Kar û pîşe (meslek û cih) — piştî Hevnasîn tê (UNÎTE 2).
// Naverok ji tabloya Seyit Ahmet ("malper seyit ehmed", pelê "UNÎTE 2 – KAR Û PÎŞE"):
//   Mijar: Hejmar · Kar û pîşe · Cih · Heye/Hene
//   Peyv: yek, du, sê · bijîşk, endazyar, karker · dibistan, nexweşxane, dikan · heye, hene, tune
//   Hîndarî - Hevoksazî: ji bo her peyvê hevokek bi valahî (words[].sentence)
//   Wêneyên ku bên bikaranîn: ji bo her peyvê wêneyek (words[].picture)
//   Ji bo anîmasyonê diyalogek (Barîn û Çiyager, rahênana 'story')
// Nivîsên Kurmancî yên tabloyê wek xwe ne.
//
// Li ser tabloyê hatine zêdekirin (li gorî Duolingo, Babbel, Busuu):
//   - her ders armanceke axaftinê heye (text.lessons: "1, 2, 3 bijmêre"…)
//   - peyv di nav diyalogên kurt de tên nasandin (pirs û bersiv: "Çend …?", "… çi karî dike?")
//   - rahênana nû 'order': hevokê ji peyvan rêz bike (bankeya peyvan)
//   - pirsên têgihiştinê yên piştî diyalogê (bersiva rast ji diyalogê)
//   - du dersên hejmaran (4–10 û 11–100), li ser daxwaza Seyit Ahmet
//   - rêber (4 not): hejmar 1–100, "Ez … im" bi karan, "li …ê", heye / hene / tune ye

import text from './karupise.text';
import guide from './karupise.guide';
import MORE from './karupise.more';
import MORE_I18N from './karupise.more.i18n';
import { addMoreTexts, applyMore } from './moreKit';

// Wêne: public/karupise/<id>.svg (bi destan hatine xêzkirin, li gorî stûna
// "Wêneyên ku bên bikaranîn"). Heke wêne bar nebe, îkon (emoji) tê nîşandan.
// Wêneyên ku bikarhêner şandine (2026-12-19): ev peyv wêneyên .webp bikar tînin.
const PHOTO = new Set(['bijisk', 'endazyar', 'karker', 'dibistan', 'nexwesxane', 'dikan', 'yek', 'du', 'se', 'heye', 'hene', 'tune', 'kolan', 'car', 'penc', 'ses', 'heft', 'hest', 'neh', 'deh',
  'yazdeh', 'dozdeh', 'sezdeh', 'cardeh', 'panzdeh', 'sanzdeh', 'hivdeh', 'hejdeh', 'nozdeh',
  'bist', 'si', 'cil', 'penci', 'sest', 'hefte', 'heste', 'nod', 'sed']);
const pic = (id) => `/karupise/${id}.${PHOTO.has(id) ? 'webp' : 'svg'}`;
const scene = (word, icon) => ({ icon, picture: pic(word), tone: 'day', caption: word });

// Rêzên diyaloga tabloyê (bi rêz).
// Lîsteya Seyit Ahmet (2026-12-25): Barîn û Çiyager xwendekarên zanîngeha Amedê ne
// (Barîn û Çiyager her du jî bijîşkiyê dixwînin, 2026-12-25); endazyar bavê Barînê Emîn e.
const STORY = [
  { who: 'ciyager', text: 'Barîn, tu çi karî dikî?', t: 's1' },
  { who: 'barin', text: 'Ez xwendekar im. Ez ê bibim bijîşk.', t: 's2' },
  { who: 'ciyager', text: 'Tu li ku dixwînî?', t: 's3' },
  { who: 'barin', text: 'Ez li zanîngehê dixwînim. Lê tu?', t: 's4' },
  { who: 'ciyager', text: 'Ez jî xwendekar im. Ez jî dê bibim bijîşk.', t: 's5' },
  { who: 'barin', text: 'Li beşa me çend mamoste hene?', t: 's6' },
  { who: 'ciyager', text: 'Deh mamoste hene.', t: 's7' },
  { who: 'barin', text: 'Li vir cihek heye, em rûnin?', t: 's8' },
  { who: 'ciyager', text: 'Belê, heye, dibe.', t: 's9' }
];

const karupise = {
  id: 'karupise',
  title: 'Kar û pîşe',
  text,
  // Rêber: notên kurt ên rêzimanê (bkz. ./karupise.guide.js).
  guide,
  words: [
    { id: 'yek', picture: pic('yek'), ku: 'yek', parts: ['yek'], icon: '🍎', sentence: 'Ez tenê ___ dixwazim.' },
    { id: 'du', picture: pic('du'), ku: 'du', parts: ['du'], icon: '📚', sentence: 'Li vir ___ pirtûk hene.' },
    { id: 'se', picture: pic('se'), ku: 'sê', parts: ['sê'], icon: '🪑', sentence: 'Li vir ___ kursî hene.' },
    { id: 'bijisk', picture: pic('bijisk'), ku: 'bijîşk', parts: ['bi', 'jîşk'], icon: '🩺', sentence: 'Ew ___ e.' },
    { id: 'endazyar', picture: pic('endazyar'), ku: 'endazyar', parts: ['en', 'daz', 'yar'], icon: '📐', sentence: 'Bavê min ___ e.' },
    { id: 'karker', picture: pic('karker'), ku: 'karker', parts: ['kar', 'ker'], icon: '👷', sentence: 'Ez ___ im.' },
    { id: 'dibistan', picture: pic('dibistan'), ku: 'dibistan', parts: ['di', 'bis', 'tan'], icon: '🏫', sentence: 'Ev ___ nû ye.' },
    { id: 'nexwesxane', picture: pic('nexwesxane'), ku: 'nexweşxane', parts: ['ne', 'xweş', 'xa', 'ne'], icon: '🏥', sentence: 'Ev ___ mezin e.' },
    { id: 'dikan', picture: pic('dikan'), ku: 'dikan', parts: ['di', 'kan'], icon: '🏪', sentence: 'Ev ___ vekirî ye.' },
    { id: 'heye', picture: pic('heye'), ku: 'heye', parts: ['he', 'ye'], icon: '🪵', sentence: 'Li vir maseyek ___.' },
    { id: 'hene', picture: pic('hene'), ku: 'hene', parts: ['he', 'ne'], icon: '🖊️', sentence: 'Li vir du pênûs ___.' },
    { id: 'tune', picture: pic('tune'), ku: 'tune', parts: ['tu', 'ne'], icon: '🫙', sentence: 'Li vir av ___ ye.' },
    // Hejmarên 4–100 (li ser daxwaza Seyit Ahmet, 2026-12-19: "dozdeh" û "nod")
    { id: 'car', picture: pic('car'), ku: 'çar', parts: ['çar'], icon: '🔢', number: 4 },
    { id: 'penc', picture: pic('penc'), ku: 'pênc', parts: ['pênc'], icon: '🔢', number: 5 },
    { id: 'ses', picture: pic('ses'), ku: 'şeş', parts: ['şeş'], icon: '🔢', number: 6 },
    { id: 'heft', picture: pic('heft'), ku: 'heft', parts: ['heft'], icon: '🔢', number: 7 },
    { id: 'hest', picture: pic('hest'), ku: 'heşt', parts: ['heşt'], icon: '🔢', number: 8 },
    { id: 'neh', picture: pic('neh'), ku: 'neh', parts: ['neh'], icon: '🔢', number: 9 },
    { id: 'deh', picture: pic('deh'), ku: 'deh', parts: ['deh'], icon: '🔢', number: 10 },
    { id: 'yazdeh', picture: pic('yazdeh'), ku: 'yazdeh', parts: ['yaz', 'deh'], icon: '🔢', number: 11 },
    { id: 'dozdeh', picture: pic('dozdeh'), ku: 'dozdeh', parts: ['doz', 'deh'], icon: '🔢', number: 12 },
    { id: 'sezdeh', picture: pic('sezdeh'), ku: 'sêzdeh', parts: ['sêz', 'deh'], icon: '🔢', number: 13 },
    { id: 'cardeh', picture: pic('cardeh'), ku: 'çardeh', parts: ['çar', 'deh'], icon: '🔢', number: 14 },
    { id: 'panzdeh', picture: pic('panzdeh'), ku: 'panzdeh', parts: ['panz', 'deh'], icon: '🔢', number: 15 },
    { id: 'sanzdeh', picture: pic('sanzdeh'), ku: 'şanzdeh', parts: ['şanz', 'deh'], icon: '🔢', number: 16 },
    { id: 'hivdeh', picture: pic('hivdeh'), ku: 'hivdeh', parts: ['hiv', 'deh'], icon: '🔢', number: 17 },
    { id: 'hejdeh', picture: pic('hejdeh'), ku: 'hejdeh', parts: ['hej', 'deh'], icon: '🔢', number: 18 },
    { id: 'nozdeh', picture: pic('nozdeh'), ku: 'nozdeh', parts: ['noz', 'deh'], icon: '🔢', number: 19 },
    { id: 'bist', picture: pic('bist'), ku: 'bîst', parts: ['bîst'], icon: '🔢', number: 20 },
    { id: 'si', picture: pic('si'), ku: 'sî', parts: ['sî'], icon: '🔢', number: 30 },
    { id: 'cil', picture: pic('cil'), ku: 'çil', parts: ['çil'], icon: '🔢', number: 40 },
    { id: 'penci', picture: pic('penci'), ku: 'pêncî', parts: ['pên', 'cî'], icon: '🔢', number: 50 },
    { id: 'sest', picture: pic('sest'), ku: 'şêst', parts: ['şêst'], icon: '🔢', number: 60 },
    { id: 'hefte', picture: pic('hefte'), ku: 'heftê', parts: ['hef', 'tê'], icon: '🔢', number: 70 },
    { id: 'heste', picture: pic('heste'), ku: 'heştê', parts: ['heş', 'tê'], icon: '🔢', number: 80 },
    { id: 'nod', picture: pic('nod'), ku: 'nod', parts: ['nod'], icon: '🔢', number: 90 },
    { id: 'sed', picture: pic('sed'), ku: 'sed', parts: ['sed'], icon: '🔢', number: 100 }
  ],
  lessons: [
    {
      id: 'karupise-1',
      title: 'Yek · Du · Sê',
      icon: '🔢',
      exercises: [
        {
          type: 'intro',
          word: 'yek',
          scene: scene('yek', '🍎'),
          lines: [
            { who: 'barin', text: 'Tu çend dixwazî?', t: 'cend_dixwazi' },
            { who: 'ciyager', text: 'Ez tenê yek dixwazim.', s: 'yek' }
          ]
        },
        { type: 'translate', dir: 'ku-x', word: 'yek', options: ['du', 'yek', 'se'] },
        {
          type: 'intro',
          word: 'du',
          scene: scene('du', '📚'),
          lines: [
            { who: 'barin', text: 'Çend pirtûk hene?', t: 'cend_pirtuk' },
            { who: 'ciyager', text: 'Li vir du pirtûk hene.', s: 'du' }
          ]
        },
        { type: 'picture', ask: 'count', word: 'du', options: ['yek', 'du', 'se'] },
        {
          type: 'intro',
          word: 'se',
          scene: scene('se', '🪑'),
          lines: [
            { who: 'ciyager', text: 'Çend kursî hene?', t: 'cend_kursi' },
            { who: 'barin', text: 'Li vir sê kursî hene.', s: 'se' }
          ]
        },
        { type: 'fill', word: 'yek', options: ['yek', 'du', 'se'] },
        { type: 'fill', word: 'du', options: ['se', 'du', 'yek'] },
        { type: 'fill', word: 'se', options: ['du', 'yek', 'se'] },
        { type: 'order', word: 'se', text: 'Li vir sê kursî hene.', s: 'se', extra: ['du', 'heye'] },
        { type: 'match', words: ['yek', 'du', 'se'] }
      ]
    },
    {
      id: 'karupise-deh',
      title: 'Çar … Deh',
      icon: '🔟',
      exercises: [
        { type: 'intro', word: 'car', scene: scene('car', '🔢'), lines: [{ who: 'barin', text: 'Yek, du, sê, çar.', t: 'jimar4' }] },
        { type: 'intro', word: 'penc', scene: scene('penc', '🔢'), lines: [] },
        { type: 'translate', dir: 'ku-x', word: 'car', options: ['car', 'penc', 'se'] },
        { type: 'picture', ask: 'count', word: 'penc', options: ['car', 'penc', 'ses'] },
        { type: 'intro', word: 'ses', scene: scene('ses', '🔢'), lines: [] },
        { type: 'intro', word: 'heft', scene: scene('heft', '🔢'), lines: [] },
        { type: 'match', words: ['car', 'penc', 'ses', 'heft'] },
        { type: 'intro', word: 'hest', scene: scene('hest', '🔢'), lines: [] },
        { type: 'intro', word: 'neh', scene: scene('neh', '🔢'), lines: [] },
        { type: 'picture', ask: 'count', word: 'neh', options: ['hest', 'neh', 'heft'] },
        { type: 'intro', word: 'deh', scene: scene('deh', '🔢'), lines: [{ who: 'ciyager', text: 'Deh mamoste hene.', t: 's7' }] },
        { type: 'translate', dir: 'x-ku', word: 'hest', options: ['hest', 'ses', 'neh', 'car'] },
        {
          type: 'dialogue',
          ask: 'reply',
          scene: { icon: '🔢', picture: pic('heft'), tone: 'day' },
          lines: [
            { who: 'barin', text: 'Çend pirtûk hene?', t: 'cend_pirtuk' },
            { who: 'ciyager', blank: true, text: 'Li vir ___ pirtûk hene.' }
          ],
          word: 'heft',
          options: ['heft', 'hest', 'neh']
        },
        { type: 'order', word: 'penc', text: 'Li vir pênc kursî hene.', t: 'penc_kursi', extra: ['çar', 'heye'] },
        { type: 'match', words: ['hest', 'neh', 'deh', 'penc', 'du'] }
      ]
    },
    {
      id: 'karupise-sed',
      title: 'Yazdeh … Sed',
      icon: '💯',
      exercises: [
        { type: 'intro', word: 'yazdeh', scene: scene('yazdeh', '🔢'), lines: [] },
        { type: 'intro', word: 'dozdeh', scene: scene('dozdeh', '🔢'), lines: [] },
        { type: 'translate', dir: 'ku-x', word: 'dozdeh', options: ['yazdeh', 'dozdeh', 'deh'] },
        { type: 'intro', word: 'sezdeh', scene: scene('sezdeh', '🔢'), lines: [] },
        { type: 'intro', word: 'cardeh', scene: scene('cardeh', '🔢'), lines: [] },
        { type: 'intro', word: 'panzdeh', scene: scene('panzdeh', '🔢'), lines: [] },
        { type: 'match', words: ['yazdeh', 'dozdeh', 'sezdeh', 'cardeh', 'panzdeh'] },
        { type: 'intro', word: 'sanzdeh', scene: scene('sanzdeh', '🔢'), lines: [] },
        { type: 'intro', word: 'hivdeh', scene: scene('hivdeh', '🔢'), lines: [] },
        { type: 'intro', word: 'hejdeh', scene: scene('hejdeh', '🔢'), lines: [] },
        { type: 'intro', word: 'nozdeh', scene: scene('nozdeh', '🔢'), lines: [] },
        { type: 'match', words: ['sanzdeh', 'hivdeh', 'hejdeh', 'nozdeh'] },
        // Rêza "bîst kursî": wêne 20 kursîyan nîşan dide (ji wêneyê 5 kursîyên Seyit Ahmet).
        { type: 'intro', word: 'bist', scene: { ...scene('bist', '🔢'), picture: '/karupise/bist-kursi.webp' }, lines: [{ who: 'ciyager', text: 'Li vir bîst kursî hene.', t: 'bist_kursi' }] },
        { type: 'intro', word: 'si', scene: scene('si', '🔢'), lines: [] },
        { type: 'intro', word: 'cil', scene: scene('cil', '🔢'), lines: [] },
        { type: 'intro', word: 'penci', scene: scene('penci', '🔢'), lines: [] },
        { type: 'picture', ask: 'count', word: 'cil', options: ['cil', 'car', 'cardeh'] },
        { type: 'intro', word: 'sest', scene: scene('sest', '🔢'), lines: [] },
        { type: 'intro', word: 'hefte', scene: scene('hefte', '🔢'), lines: [] },
        { type: 'intro', word: 'heste', scene: scene('heste', '🔢'), lines: [] },
        { type: 'intro', word: 'nod', scene: scene('nod', '🔢'), lines: [] },
        { type: 'intro', word: 'sed', scene: scene('sed', '🔢'), lines: [] },
        { type: 'match', words: ['bist', 'si', 'cil', 'penci', 'sest'] },
        { type: 'match', words: ['hefte', 'heste', 'nod', 'sed', 'deh'] },
        { type: 'order', word: 'bist', picture: '/karupise/bist-kursi.webp', text: 'Li vir bîst kursî hene.', t: 'bist_kursi', extra: ['sî', 'heye'] },
        // "sî mamoste" (li dibistanê): wêne 30 mamosteyan nîşan dide (ji wêneyê 10 mamosteyên Seyit Ahmet).
        { type: 'order', word: 'si', picture: '/karupise/si-mamoste.webp', text: 'Li dibistanê sî mamoste hene.', t: 'si_mamoste', extra: ['çil', 'heye'] },
        { type: 'translate', dir: 'x-ku', word: 'sed', options: ['sed', 'deh', 'nod', 'hest'] }
      ]
    },
    {
      id: 'karupise-2',
      // Bersiva nivîskî: piştî rahênana bi rêza `after` (bkz. ../typed.js).
      typed: [{ after: 11, mode: 'word', word: 'se' }],
      title: 'Bijîşk · Endazyar · Karker',
      icon: '💼',
      exercises: [
        {
          type: 'intro',
          word: 'bijisk',
          scene: scene('bijisk', '🩺'),
          lines: [
            { who: 'ciyager', text: 'Ew çi karî dike?', t: 'ew_kar' },
            { who: 'barin', text: 'Ew bijîşk e.', t: 'ew_bijisk' }
          ]
        },
        { type: 'translate', dir: 'ku-x', word: 'bijisk', options: ['karker', 'bijisk', 'endazyar'] },
        {
          type: 'intro',
          word: 'endazyar',
          scene: scene('endazyar', '📐'),
          lines: [
            { who: 'ciyager', text: 'Bavê te çi karî dike?', t: 'bav_kar' },
            { who: 'barin', text: 'Bavê min endazyar e.', s: 'endazyar' }
          ]
        },
        { type: 'picture', ask: 'job', word: 'endazyar', options: ['endazyar', 'bijisk', 'karker'] },
        {
          type: 'intro',
          word: 'karker',
          scene: scene('karker', '👷'),
          lines: [
            { who: 'barin', text: 'Ew çi karî dike?', t: 'ew_kar' },
            { who: 'ciyager', text: 'Ew karker e.', t: 'ew_karker' }
          ]
        },
        { type: 'fill', word: 'bijisk', options: ['bijisk', 'karker', 'endazyar'] },
        { type: 'fill', word: 'endazyar', options: ['karker', 'endazyar', 'bijisk'] },
        { type: 'fill', word: 'karker', options: ['endazyar', 'bijisk', 'karker'] },
        {
          type: 'dialogue',
          ask: 'reply',
          scene: { icon: '🩺', picture: pic('bijisk'), tone: 'day' },
          lines: [
            { who: 'ciyager', text: 'Ew çi karî dike?', t: 'ew_kar' },
            { who: 'barin', blank: true, text: 'Ew ___ e.' }
          ],
          word: 'bijisk',
          options: ['bijisk', 'dibistan', 'yek']
        },
        { type: 'order', word: 'endazyar', text: 'Bavê min endazyar e.', s: 'endazyar', extra: ['karker', 'im'] },
        { type: 'build', word: 'endazyar', tiles: ['yar', 'en', 'kar', 'daz'] },
        { type: 'match', words: ['bijisk', 'endazyar', 'karker'] }
      ]
    },
    {
      id: 'karupise-3',
      // Bersiva nivîskî: piştî rahênana bi rêza `after` (bkz. ../typed.js).
      typed: [{ after: 10, mode: 'blank', word: 'bijisk' }],
      title: 'Dibistan · Nexweşxane · Dikan',
      icon: '🏫',
      exercises: [
        {
          type: 'intro',
          word: 'dibistan',
          scene: scene('dibistan', '🏫'),
          lines: [
            { who: 'ciyager', text: 'Hevalê min li dibistanê dixebite.', t: 'dib_kar' },
            { who: 'barin', text: 'Ev dibistan nû ye.', s: 'dibistan' }
          ]
        },
        { type: 'translate', dir: 'ku-x', word: 'dibistan', options: ['dikan', 'dibistan', 'nexwesxane'] },
        {
          type: 'intro',
          word: 'nexwesxane',
          scene: scene('nexwesxane', '🏥'),
          lines: [
            { who: 'barin', text: 'Hevala min li nexweşxaneyê dixebite.', t: 'nex_kar' },
            { who: 'ciyager', text: 'Ev nexweşxane mezin e.', s: 'nexwesxane' }
          ]
        },
        { type: 'picture', word: 'nexwesxane', options: ['dibistan', 'nexwesxane', 'dikan'] },
        {
          type: 'intro',
          word: 'dikan',
          scene: scene('dikan', '🏪'),
          lines: [
            { who: 'barin', text: 'Dikan vekirî ye?', t: 'dikan_q' },
            { who: 'ciyager', text: 'Belê, ev dikan vekirî ye.', t: 'dikan_a' }
          ]
        },
        { type: 'fill', word: 'dibistan', options: ['dibistan', 'dikan', 'nexwesxane'] },
        { type: 'fill', word: 'nexwesxane', options: ['dikan', 'nexwesxane', 'dibistan'] },
        { type: 'fill', word: 'dikan', options: ['nexwesxane', 'dibistan', 'dikan'] },
        { type: 'order', word: 'dibistan', text: 'Hevalê min li dibistanê dixebite.', t: 'dib_kar', extra: ['nexweşxane', 'im'] },
        { type: 'build', word: 'nexwesxane', tiles: ['xweş', 'ne', 'xa', 'ne', 'kan'] },
        { type: 'match', words: ['dibistan', 'nexwesxane', 'dikan'] }
      ]
    },
    {
      id: 'karupise-4',
      // Bersiva nivîskî: piştî rahênana bi rêza `after` (bkz. ../typed.js).
      typed: [{ after: 10, mode: 'word', word: 'dibistan' }],
      title: 'Heye · Hene · Tune',
      icon: '✅',
      exercises: [
        {
          type: 'intro',
          word: 'heye',
          scene: scene('heye', '🪵'),
          lines: [
            { who: 'ciyager', text: 'Li vir çi heye?', t: 'ci_heye' },
            { who: 'barin', text: 'Li vir maseyek heye.', s: 'heye' }
          ]
        },
        { type: 'translate', dir: 'ku-x', word: 'heye', options: ['heye', 'tune', 'hene'] },
        {
          type: 'intro',
          word: 'hene',
          scene: scene('hene', '🖊️'),
          lines: [
            { who: 'ciyager', text: 'Li vir çend pênûs hene?', t: 'cend_penus' },
            { who: 'barin', text: 'Li vir du pênûs hene.', s: 'hene' }
          ]
        },
        {
          type: 'intro',
          word: 'tune',
          scene: scene('tune', '🫙'),
          lines: [
            { who: 'barin', text: 'Li vir av heye?', t: 'av_heye' },
            { who: 'ciyager', text: 'Na, li vir av tune ye.', t: 'av_tune' }
          ]
        },
        { type: 'fill', word: 'heye', options: ['heye', 'hene', 'tune'] },
        { type: 'fill', word: 'hene', options: ['tune', 'hene', 'heye'] },
        { type: 'fill', word: 'tune', options: ['hene', 'tune', 'heye'] },
        {
          type: 'dialogue',
          ask: 'reply',
          scene: { icon: '🖊️', picture: pic('hene'), tone: 'day' },
          lines: [
            { who: 'ciyager', text: 'Li vir çend pênûs hene?', t: 'cend_penus' },
            { who: 'barin', blank: true, text: 'Li vir du pênûs ___.' }
          ],
          word: 'hene',
          options: ['heye', 'hene', 'tune']
        },
        {
          type: 'dialogue',
          ask: 'reply',
          scene: { icon: '🫙', picture: pic('tune'), tone: 'day' },
          lines: [
            { who: 'barin', text: 'Li vir av heye?', t: 'av_heye' },
            { who: 'ciyager', blank: true, text: 'Na, li vir av ___ ye.' }
          ],
          word: 'tune',
          options: ['tune', 'heye', 'hene']
        },
        { type: 'order', word: 'heye', text: 'Li vir maseyek heye.', s: 'heye', extra: ['hene', 'du'] },
        { type: 'match', words: ['heye', 'hene', 'tune'] }
      ]
    },
    {
      id: 'karupise-5',
      // Bersiva nivîskî: piştî rahênana bi rêza `after` (bkz. ../typed.js).
      typed: [{ after: 7, mode: 'sentence', from: 'karupise-2', at: 9 }],
      title: 'Li kolanê',
      icon: '🎬',
      exercises: [
        // Diyaloga ji bo anîmasyonê: rêz yek bi yek tên.
        { type: 'story', scene: { icon: '🚶', picture: pic('kolan'), tone: 'day', caption: 'story' }, lines: STORY },
        // Pirsên têgihiştinê: bersiva rast rêzeke diyalogê ye.
        {
          type: 'dialogue',
          ask: 'reply',
          scene: { icon: '🎓', picture: '/karupise/zaningeh.webp', tone: 'day' },
          lines: [
            { who: 'ciyager', text: 'Barîn, tu çi karî dikî?', t: 's1' },
            { who: 'barin', blank: true }
          ],
          answer: 'Ez xwendekar im. Ez ê bibim bijîşk.',
          choices: ['Deh mamoste hene.', 'Ez xwendekar im. Ez ê bibim bijîşk.', 'Belê, heye, dibe.']
        },
        {
          type: 'dialogue',
          ask: 'reply',
          scene: { icon: '🎓', picture: '/karupise/zaningeh.webp', tone: 'day' },
          lines: [
            { who: 'ciyager', text: 'Tu li ku dixwînî?', t: 's3' },
            { who: 'barin', blank: true }
          ],
          answer: 'Ez li zanîngehê dixwînim. Lê tu?',
          choices: ['Ez li zanîngehê dixwînim. Lê tu?', 'Ez jî xwendekar im. Ez jî dê bibim bijîşk.', 'Deh mamoste hene.']
        },
        {
          type: 'dialogue',
          ask: 'reply',
          scene: { icon: '🎓', picture: '/karupise/zaningeh.webp', tone: 'day' },
          lines: [
            { who: 'barin', text: 'Ez li zanîngehê dixwînim. Lê tu?', t: 's4' },
            { who: 'ciyager', blank: true }
          ],
          answer: 'Ez jî xwendekar im. Ez jî dê bibim bijîşk.',
          choices: ['Deh mamoste hene.', 'Li vir cihek heye, em rûnin?', 'Ez jî xwendekar im. Ez jî dê bibim bijîşk.']
        },
        { type: 'order', word: 'bijisk', text: 'Ez xwendekar im. Ez ê bibim bijîşk.', t: 's2', extra: ['mamoste', 'e'] },
        {
          type: 'dialogue',
          ask: 'reply',
          scene: { icon: '🔢', picture: pic('deh'), tone: 'day' },
          lines: [
            { who: 'barin', text: 'Li beşa me çend mamoste hene?', t: 's6' },
            { who: 'ciyager', blank: true }
          ],
          answer: 'Deh mamoste hene.',
          choices: ['Ez xwendekar im. Ez ê bibim bijîşk.', 'Deh mamoste hene.', 'Belê, heye, dibe.']
        },
        {
          type: 'dialogue',
          ask: 'reply',
          scene: { icon: '🪑', picture: pic('se'), tone: 'day' },
          lines: [
            { who: 'barin', text: 'Li vir cihek heye, em rûnin?', t: 's8' },
            { who: 'ciyager', blank: true }
          ],
          answer: 'Belê, heye, dibe.',
          choices: ['Belê, heye, dibe.', 'Deh mamoste hene.', 'Tu li ku dixwînî?']
        },
        { type: 'order', word: 'hene', text: 'Li vir du pênûs hene.', s: 'hene', extra: ['heye', 'yek'] }
      ]
    },
    {
      id: 'karupise-6',
      // Bersiva nivîskî: piştî rahênana bi rêza `after` (bkz. ../typed.js).
      typed: [{ after: 8, mode: 'sentence', from: 'karupise-3', at: 8 }, { after: 11, mode: 'word', word: 'nexwesxane' }],
      title: 'Dubarekirin',
      icon: '⭐',
      exercises: [
        { type: 'match', words: ['yek', 'bijisk', 'dibistan', 'heye'] },
        { type: 'fill', word: 'karker', options: ['karker', 'dikan', 'du'] },
        { type: 'translate', dir: 'x-ku', word: 'nexwesxane', options: ['dibistan', 'nexwesxane', 'dikan', 'karker'] },
        { type: 'picture', ask: 'count', word: 'se', options: ['yek', 'du', 'se'] },
        { type: 'fill', word: 'tune', options: ['tune', 'heye', 'hene'] },
        { type: 'order', word: 'bijisk', text: 'Ew bijîşk e.', s: 'bijisk', extra: ['im', 'karker'] },
        { type: 'translate', dir: 'x-ku', word: 'endazyar', options: ['endazyar', 'karker', 'bijisk', 'yek'] },
        { type: 'match', words: ['du', 'endazyar', 'nexwesxane', 'hene', 'dikan'] },
        { type: 'build', word: 'dibistan', tiles: ['bis', 'di', 'tan', 'kan'] },
        { type: 'translate', dir: 'x-ku', word: 'bist', options: ['bist', 'si', 'dozdeh', 'deh'] },
        { type: 'fill', word: 'dikan', options: ['dikan', 'dibistan', 'heye'] },
        { type: 'order', word: 'hene', text: 'Li vir du pênûs hene.', s: 'hene', extra: ['heye', 'sê'] }
      ]
    }
  ]
};

// Hevokên zêde (2026-12-24; bkz. ./karupise.more.js û ./moreKit.js): pirs û hevokeke neyînî ji bo
// peyvan, di danasînê de û di rahênanên li dawîya dersan de.
addMoreTexts(text, MORE, MORE_I18N);
applyMore(karupise, MORE);

export default karupise;
