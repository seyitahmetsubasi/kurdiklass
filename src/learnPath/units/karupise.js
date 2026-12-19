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
//   - rêber (4 not): hejmar 1–10, "Ez … im" bi karan, "li …ê", heye / hene / tune ye

import text from './karupise.text';
import guide from './karupise.guide';

// Wêne: public/karupise/<id>.svg (bi destan hatine xêzkirin, li gorî stûna
// "Wêneyên ku bên bikaranîn"). Heke wêne bar nebe, îkon (emoji) tê nîşandan.
const pic = (id) => `/karupise/${id}.svg`;
const scene = (word, icon) => ({ icon, picture: pic(word), tone: 'day', caption: word });

// Rêzên diyaloga tabloyê (bi rêz).
const STORY = [
  { who: 'ciyager', text: 'Barîn, tu çi karî dikî?', t: 's1' },
  { who: 'barin', text: 'Ez bijîşk im.', t: 's2' },
  { who: 'ciyager', text: 'Tu li ku dixebitî?', t: 's3' },
  { who: 'barin', text: 'Ez li nexweşxaneyê dixebitim. Lê tu?', t: 's4' },
  { who: 'ciyager', text: 'Ez mamoste me. Ez li dibistanê dixebitim.', t: 's5' },
  { who: 'barin', text: 'Li dibistana we çend mamoste hene?', t: 's6' },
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
    { id: 'tune', picture: pic('tune'), ku: 'tune', parts: ['tu', 'ne'], icon: '🫙', sentence: 'Li vir av ___ ye.' }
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
        { type: 'picture', word: 'du', options: ['yek', 'du', 'se'] },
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
      id: 'karupise-2',
      title: 'Bijîşk · Endazyar · Karker',
      icon: '💼',
      exercises: [
        {
          type: 'intro',
          word: 'bijisk',
          scene: scene('bijisk', '🩺'),
          lines: [
            { who: 'ciyager', text: 'Barîn, tu çi karî dikî?', t: 's1' },
            { who: 'barin', text: 'Ez bijîşk im.', t: 's2' }
          ]
        },
        { type: 'translate', dir: 'ku-x', word: 'bijisk', options: ['karker', 'bijisk', 'endazyar'] },
        {
          type: 'intro',
          word: 'endazyar',
          scene: scene('endazyar', '📐'),
          lines: [
            { who: 'barin', text: 'Bavê te çi karî dike?', t: 'bav_kar' },
            { who: 'ciyager', text: 'Bavê min endazyar e.', s: 'endazyar' }
          ]
        },
        { type: 'picture', word: 'endazyar', options: ['endazyar', 'bijisk', 'karker'] },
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
            { who: 'ciyager', text: 'Barîn, tu çi karî dikî?', t: 's1' },
            { who: 'barin', blank: true, text: 'Ez ___ im.' }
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
      title: 'Dibistan · Nexweşxane · Dikan',
      icon: '🏫',
      exercises: [
        {
          type: 'intro',
          word: 'dibistan',
          scene: scene('dibistan', '🏫'),
          lines: [
            { who: 'ciyager', text: 'Ez li dibistanê dixebitim.', t: 'dib_kar' },
            { who: 'barin', text: 'Ev dibistan nû ye.', s: 'dibistan' }
          ]
        },
        { type: 'translate', dir: 'ku-x', word: 'dibistan', options: ['dikan', 'dibistan', 'nexwesxane'] },
        {
          type: 'intro',
          word: 'nexwesxane',
          scene: scene('nexwesxane', '🏥'),
          lines: [
            { who: 'barin', text: 'Ez li nexweşxaneyê dixebitim.', t: 'nex_kar' },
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
        { type: 'order', word: 'dibistan', text: 'Ez li dibistanê dixebitim.', t: 'dib_kar', extra: ['nexweşxane', 'im'] },
        { type: 'build', word: 'nexwesxane', tiles: ['xweş', 'ne', 'xa', 'ne', 'kan'] },
        { type: 'match', words: ['dibistan', 'nexwesxane', 'dikan'] }
      ]
    },
    {
      id: 'karupise-4',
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
      title: 'Li kolanê',
      icon: '🎬',
      exercises: [
        // Diyaloga ji bo anîmasyonê: rêz yek bi yek tên.
        { type: 'story', scene: { icon: '🚶', picture: pic('kolan'), tone: 'day', caption: 'story' }, lines: STORY },
        // Pirsên têgihiştinê: bersiva rast rêzeke diyalogê ye.
        {
          type: 'dialogue',
          ask: 'reply',
          lines: [
            { who: 'ciyager', text: 'Barîn, tu çi karî dikî?', t: 's1' },
            { who: 'barin', blank: true }
          ],
          answer: 'Ez bijîşk im.',
          choices: ['Deh mamoste hene.', 'Ez bijîşk im.', 'Belê, heye, dibe.']
        },
        {
          type: 'dialogue',
          ask: 'reply',
          scene: { icon: '🏥', picture: pic('nexwesxane'), tone: 'day' },
          lines: [
            { who: 'ciyager', text: 'Tu li ku dixebitî?', t: 's3' },
            { who: 'barin', blank: true }
          ],
          answer: 'Ez li nexweşxaneyê dixebitim. Lê tu?',
          choices: ['Ez li nexweşxaneyê dixebitim. Lê tu?', 'Ez mamoste me. Ez li dibistanê dixebitim.', 'Ez bijîşk im.']
        },
        {
          type: 'dialogue',
          ask: 'reply',
          scene: { icon: '🏫', picture: pic('dibistan'), tone: 'day' },
          lines: [
            { who: 'barin', text: 'Ez li nexweşxaneyê dixebitim. Lê tu?', t: 's4' },
            { who: 'ciyager', blank: true }
          ],
          answer: 'Ez mamoste me. Ez li dibistanê dixebitim.',
          choices: ['Deh mamoste hene.', 'Li vir cihek heye, em rûnin?', 'Ez mamoste me. Ez li dibistanê dixebitim.']
        },
        { type: 'order', word: 'bijisk', text: 'Ez bijîşk im.', t: 's2', extra: ['mamoste', 'e'] },
        {
          type: 'dialogue',
          ask: 'reply',
          lines: [
            { who: 'barin', text: 'Li dibistana we çend mamoste hene?', t: 's6' },
            { who: 'ciyager', blank: true }
          ],
          answer: 'Deh mamoste hene.',
          choices: ['Ez bijîşk im.', 'Deh mamoste hene.', 'Belê, heye, dibe.']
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
          choices: ['Belê, heye, dibe.', 'Deh mamoste hene.', 'Tu li ku dixebitî?']
        },
        { type: 'order', word: 'hene', text: 'Deh mamoste hene.', t: 's7', extra: ['heye', 'yek'] }
      ]
    },
    {
      id: 'karupise-6',
      title: 'Dubarekirin',
      icon: '⭐',
      exercises: [
        { type: 'match', words: ['yek', 'bijisk', 'dibistan', 'heye'] },
        { type: 'fill', word: 'karker', options: ['karker', 'dikan', 'du'] },
        { type: 'translate', dir: 'x-ku', word: 'nexwesxane', options: ['dibistan', 'nexwesxane', 'dikan', 'karker'] },
        { type: 'picture', word: 'se', options: ['yek', 'du', 'se'] },
        { type: 'fill', word: 'tune', options: ['tune', 'heye', 'hene'] },
        { type: 'order', word: 'bijisk', text: 'Ew bijîşk e.', s: 'bijisk', extra: ['im', 'karker'] },
        { type: 'translate', dir: 'x-ku', word: 'endazyar', options: ['endazyar', 'karker', 'bijisk', 'yek'] },
        { type: 'match', words: ['du', 'endazyar', 'nexwesxane', 'hene', 'dikan'] },
        { type: 'build', word: 'dibistan', tiles: ['bis', 'di', 'tan', 'kan'] },
        { type: 'fill', word: 'dikan', options: ['dikan', 'dibistan', 'heye'] },
        { type: 'order', word: 'hene', text: 'Li vir du pênûs hene.', s: 'hene', extra: ['heye', 'sê'] }
      ]
    }
  ]
};

export default karupise;
