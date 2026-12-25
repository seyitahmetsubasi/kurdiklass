// UNÎTE: Hevnasîn (tanışma) — piştî Silavdan tê.
// Naverok ji tabloya Seyit Ahmet ("malper seyit ehmed", pelê "UNÎTE 1 – HEVNASÎN"):
//   Mijar: Hevnasîn · Lihevpirsîn · Nasîna kes û tiştan
//   Peyv: nav, heval, bajar · baş, spas, kêfxweş · mamoste, pirtûk, pênûs
//   Hîndarî - Hevoksazî: ji bo her peyvê hevokek bi valahî (words[].sentence)
//   Wêneyên ku bên bikaranîn: ji bo her peyvê wêneyek (words[].icon, sahne)
//   Ji bo anîmasyonê diyalogek (rahênana 'story')
// Navên tabloyê li ser daxwaza Seyit Ahmet bûn Barîn û Çiyager (2026-12-18);
// "Lê navê te?" jî wek guhertina wî ya rêveberiyê bû "Navê te çi ye?".
// Nivîsên Kurmancî wek di tabloyê de ne.
//
// Cureyên nû yên vê unîteyê (bkz. ../README.md):
//   fill   – hevoka tabloyê bi valahî; peyva rast hilbijêre (wêne li jor)
//   story  – diyaloga bi anîmasyon: rêz yek bi yek tên (dil naxwe)
//   dialogue bi `choices` – bersiva tevahî ya diyalogê hilbijêre
//   dialogue bi rêza valahî ya bi `text` ('Ez ___ im, spas.')
// Rêzên axaftinê `t` (wergera ji text.lines) an `s` (ji text.sentences) digirin.

import text from './hevnasin.text';
import guide from './hevnasin.guide';
import MORE, { EXTRA } from './hevnasin.more';
import MORE_I18N, { EXTRA_I18N, GUIDE_I18N } from './hevnasin.more.i18n';
import { addMoreTexts, applyMore, applyExtra } from './moreKit';

// Wêne: public/hevnasin/<id>.svg (bi destan hatine xêzkirin, li gorî stûna
// "Wêneyên ku bên bikaranîn"). Heke wêne bar nebe, îkon (emoji) tê nîşandan.
// Wêneyên ku bikarhêner şandine (2026-12-19): ev peyv wêneyên .webp bikar tînin.
const PHOTO = new Set(['mamoste', 'bajar', 'pirtuk', 'penus', 'nav', 'heval', 'bas', 'kefxwes', 'spas', 'kurs']);
const pic = (id) => `/hevnasin/${id}.${PHOTO.has(id) ? 'webp' : 'svg'}`;
const scene = (word, icon) => ({ icon, picture: pic(word), tone: 'day', caption: word });

// Rêzên diyaloga tabloyê (bi rêz). Ji 2026-12-25: Barîn bi Delalê re hev nas dike
// (li ser daxwaza Seyit Ahmet, Barîn û Çiyager ji berê ve heval in).
const STORY = [
  { who: 'barin', text: 'Silav! Navê te çi ye?', t: 'd1' },
  { who: 'delal', text: 'Navê min Delal e. Navê te çi ye?', t: 'd2d' },
  { who: 'barin', text: 'Navê min Barîn e.', t: 'd3' },
  { who: 'delal', text: 'Tu ji ku derê yî?', t: 'd4' },
  { who: 'barin', text: 'Ez ji Semsûrê me. Tu çawa yî?', t: 'd5' },
  { who: 'delal', text: 'Ez baş im, spas.', t: 'd6' },
  { who: 'barin', text: 'Ev kî ye?', t: 'd7' },
  { who: 'delal', text: 'Ew mamosteya me ye.', t: 'd8' },
  { who: 'barin', text: 'Ev çi ye?', t: 'd9' },
  { who: 'delal', text: 'Ev pirtûka me ye.', t: 'd10' }
];

const hevnasin = {
  id: 'hevnasin',
  title: 'Hevnasîn',
  text,
  // Rêber: notên kurt ên rêzimanê (bkz. ./hevnasin.guide.js).
  guide,
  words: [
    { id: 'nav', picture: pic('nav'), ku: 'nav', parts: ['nav'], icon: '🪪', sentence: 'Ev ___ pir xweş e.' },
    { id: 'heval', picture: pic('heval'), ku: 'heval', parts: ['he', 'val'], icon: '🧑‍🤝‍🧑', sentence: 'Em ___ in.' },
    { id: 'bajar', picture: pic('bajar'), ku: 'bajar', parts: ['ba', 'jar'], icon: '🏙️', sentence: 'Ev ___ mezin e.' },
    { id: 'bas', picture: pic('bas'), ku: 'baş', parts: ['baş'], icon: '🙂', sentence: 'Ez ___ im.' },
    { id: 'spas', picture: pic('spas'), ku: 'spas', parts: ['spas'], icon: '🙏', sentence: 'Zor ___!' },
    { id: 'kefxwes', picture: pic('kefxwes'), ku: 'kêfxweş', parts: ['kêf', 'xweş'], icon: '😄', sentence: 'Ez îro ___ im.' },
    { id: 'mamoste', picture: pic('mamoste'), ku: 'mamoste', parts: ['ma', 'mos', 'te'], icon: '🧑‍🏫', sentence: 'Ew ___ ye.' },
    { id: 'pirtuk', picture: pic('pirtuk'), ku: 'pirtûk', parts: ['pir', 'tûk'], icon: '📖', sentence: 'Ev ___ kevn e.' },
    { id: 'penus', picture: pic('penus'), ku: 'pênûs', parts: ['pê', 'nûs'], icon: '🖊️', sentence: 'Ev ___ sor e.' }
  ],
  lessons: [
    {
      id: 'hevnasin-1',
      title: 'Nav · Heval · Bajar',
      icon: '👋',
      exercises: [
        {
          type: 'intro',
          word: 'nav',
          scene: scene('nav', '🪪'),
          lines: [
            { who: 'ciyager', text: 'Navê min Çiyager e. Navê te çi ye?', t: 'd2' },
            { who: 'barin', text: 'Navê min Barîn e.', t: 'd3' },
            { who: 'ciyager', text: 'Ev nav pir xweş e.', s: 'nav' }
          ]
        },
        { type: 'translate', dir: 'ku-x', word: 'nav', options: ['bajar', 'nav', 'heval'] },
        {
          type: 'intro',
          word: 'heval',
          scene: scene('heval', '🧑‍🤝‍🧑'),
          lines: [{ who: 'barin', text: 'Em heval in.', s: 'heval' }]
        },
        { type: 'picture', word: 'heval', options: ['nav', 'heval', 'bajar'] },
        {
          type: 'intro',
          word: 'bajar',
          scene: scene('bajar', '🏙️'),
          lines: [
            { who: 'ciyager', text: 'Tu ji ku derê yî?', t: 'd4' },
            { who: 'barin', text: 'Ez ji Semsûrê me.', t: 'amed' },
            { who: 'ciyager', text: 'Ev bajar mezin e.', s: 'bajar' }
          ]
        },
        { type: 'fill', word: 'nav', options: ['nav', 'bajar', 'heval'] },
        { type: 'fill', word: 'heval', options: ['bajar', 'heval', 'nav'] },
        { type: 'fill', word: 'bajar', options: ['heval', 'nav', 'bajar'] },
        { type: 'match', words: ['nav', 'heval', 'bajar'] },
        { type: 'build', word: 'bajar', tiles: ['jar', 'ba', 'val'] }
      ]
    },
    {
      id: 'hevnasin-2',
      // Bersiva nivîskî: piştî rahênana bi rêza `after` (bkz. ../typed.js).
      typed: [{ after: 10, mode: 'word', word: 'heval' }],
      title: 'Baş · Spas · Kêfxweş',
      icon: '🙂',
      exercises: [
        {
          type: 'intro',
          word: 'bas',
          scene: scene('bas', '🙂'),
          lines: [
            { who: 'barin', text: 'Tu çawa yî?', t: 'cawa' },
            { who: 'ciyager', text: 'Ez baş im, spas.', t: 'd6' }
          ]
        },
        { type: 'translate', dir: 'ku-x', word: 'bas', options: ['kefxwes', 'bas', 'spas'] },
        {
          type: 'intro',
          word: 'spas',
          scene: scene('spas', '🙏'),
          lines: [{ who: 'barin', text: 'Zor spas!', s: 'spas' }]
        },
        {
          type: 'dialogue',
          ask: 'reply',
          lines: [
            { who: 'barin', text: 'Tu çawa yî?', t: 'cawa' },
            { who: 'ciyager', blank: true, text: 'Ez ___ im, spas.' }
          ],
          word: 'bas',
          options: ['bas', 'nav', 'spas']
        },
        {
          type: 'intro',
          word: 'kefxwes',
          scene: scene('kefxwes', '😄'),
          lines: [{ who: 'ciyager', text: 'Ez îro kêfxweş im.', s: 'kefxwes' }]
        },
        { type: 'picture', ask: 'says', who: 'barin', word: 'spas', options: ['spas', 'kefxwes', 'bas'] },
        { type: 'fill', word: 'bas', options: ['bas', 'bajar', 'spas'] },
        { type: 'fill', word: 'spas', options: ['nav', 'spas', 'bajar'] },
        { type: 'fill', word: 'kefxwes', options: ['heval', 'spas', 'kefxwes'] },
        {
          type: 'dialogue',
          ask: 'reply',
          lines: [
            { who: 'barin', text: 'Tu çawa yî?', t: 'cawa' },
            { who: 'ciyager', blank: true, text: 'Ez baş im, ___.' }
          ],
          word: 'spas',
          options: ['heval', 'spas', 'nav']
        },
        { type: 'build', word: 'kefxwes', tiles: ['xweş', 'spas', 'kêf'] }
      ]
    },
    {
      id: 'hevnasin-3',
      // Bersiva nivîskî: piştî rahênana bi rêza `after` (bkz. ../typed.js).
      typed: [{ after: 11, mode: 'blank', word: 'kefxwes' }],
      title: 'Mamoste · Pirtûk · Pênûs',
      icon: '📖',
      exercises: [
        {
          type: 'intro',
          word: 'mamoste',
          scene: scene('mamoste', '🧑‍🏫'),
          lines: [
            { who: 'barin', text: 'Ev kî ye?', t: 'd7' },
            { who: 'ciyager', text: 'Ew mamoste ye.', s: 'mamoste' }
          ]
        },
        { type: 'translate', dir: 'ku-x', word: 'mamoste', options: ['heval', 'mamoste', 'nav'] },
        {
          type: 'intro',
          word: 'pirtuk',
          scene: scene('pirtuk', '📖'),
          lines: [
            { who: 'barin', text: 'Ev çi ye?', t: 'd9' },
            { who: 'ciyager', text: 'Ev pirtûk kevn e.', s: 'pirtuk' }
          ]
        },
        { type: 'picture', word: 'pirtuk', options: ['pirtuk', 'penus', 'mamoste'] },
        {
          type: 'intro',
          word: 'penus',
          scene: scene('penus', '🖊️'),
          lines: [{ who: 'ciyager', text: 'Ev pênûs sor e.', s: 'penus' }]
        },
        { type: 'fill', word: 'mamoste', options: ['penus', 'mamoste', 'bajar'] },
        { type: 'fill', word: 'pirtuk', options: ['pirtuk', 'penus', 'bajar'] },
        { type: 'fill', word: 'penus', options: ['mamoste', 'pirtuk', 'penus'] },
        {
          type: 'dialogue',
          ask: 'reply',
          scene: { icon: '🧑‍🏫', picture: pic('mamoste'), tone: 'day' },
          lines: [
            { who: 'barin', text: 'Ev kî ye?', t: 'd7' },
            { who: 'ciyager', blank: true, text: 'Ew ___ ye.' }
          ],
          word: 'mamoste',
          options: ['mamoste', 'pirtuk', 'spas']
        },
        {
          type: 'dialogue',
          ask: 'reply',
          scene: { icon: '📖', picture: pic('pirtuk'), tone: 'day' },
          lines: [
            { who: 'barin', text: 'Ev çi ye?', t: 'd9' },
            { who: 'ciyager', blank: true, text: 'Ev ___ kevn e.' }
          ],
          word: 'pirtuk',
          options: ['penus', 'pirtuk', 'heval']
        },
        { type: 'match', words: ['mamoste', 'pirtuk', 'penus'] },
        { type: 'build', word: 'mamoste', tiles: ['te', 'ma', 'pê', 'mos'] }
      ]
    },
    {
      id: 'hevnasin-4',
      title: 'Barîn û Delal',
      icon: '🎬',
      exercises: [
        // Diyaloga ji bo anîmasyonê: rêz yek bi yek tên.
        { type: 'story', scene: { icon: '🏫', picture: pic('kurs'), tone: 'day', caption: 'story' }, lines: STORY },
        {
          type: 'dialogue',
          ask: 'first',
          lines: [
            { who: 'barin', blank: true },
            { who: 'delal', text: 'Navê min Delal e. Navê te çi ye?', t: 'd2d' }
          ],
          answer: 'Silav! Navê te çi ye?',
          choices: ['Ev çi ye?', 'Silav! Navê te çi ye?', 'Ez baş im, spas.']
        },
        {
          type: 'dialogue',
          ask: 'reply',
          lines: [
            { who: 'barin', text: 'Silav! Navê te çi ye?', t: 'd1' },
            { who: 'delal', blank: true }
          ],
          answer: 'Navê min Delal e. Navê te çi ye?',
          choices: ['Navê min Delal e. Navê te çi ye?', 'Ez ji Semsûrê me. Tu çawa yî?', 'Ev pirtûka me ye.']
        },
        {
          type: 'dialogue',
          ask: 'reply',
          lines: [
            { who: 'delal', text: 'Tu ji ku derê yî?', t: 'd4' },
            { who: 'barin', blank: true }
          ],
          answer: 'Ez ji Semsûrê me. Tu çawa yî?',
          choices: ['Navê min Barîn e.', 'Ez ji Semsûrê me. Tu çawa yî?', 'Ew mamosteya me ye.']
        },
        {
          type: 'dialogue',
          ask: 'reply',
          lines: [
            { who: 'barin', text: 'Ez ji Semsûrê me. Tu çawa yî?', t: 'd5' },
            { who: 'delal', blank: true }
          ],
          answer: 'Ez baş im, spas.',
          choices: ['Navê min Delal e. Navê te çi ye?', 'Ev pirtûka me ye.', 'Ez baş im, spas.']
        },
        {
          type: 'dialogue',
          ask: 'reply',
          scene: { icon: '🧑‍🏫', picture: pic('mamoste'), tone: 'day' },
          lines: [
            { who: 'barin', text: 'Ev kî ye?', t: 'd7' },
            { who: 'delal', blank: true }
          ],
          answer: 'Ew mamosteya me ye.',
          choices: ['Ew mamosteya me ye.', 'Ev pirtûka me ye.', 'Ez baş im, spas.']
        },
        {
          type: 'dialogue',
          ask: 'reply',
          scene: { icon: '📖', picture: pic('pirtuk'), tone: 'day' },
          lines: [
            { who: 'barin', text: 'Ev çi ye?', t: 'd9' },
            { who: 'delal', blank: true }
          ],
          answer: 'Ev pirtûka me ye.',
          choices: ['Ew mamosteya me ye.', 'Navê min Barîn e.', 'Ev pirtûka me ye.']
        }
      ]
    },
    {
      id: 'hevnasin-5',
      // Bersiva nivîskî: piştî rahênana bi rêza `after` (bkz. ../typed.js).
      typed: [{ after: 4, mode: 'word', word: 'spas' }, { after: 9, mode: 'blank', word: 'pirtuk' }],
      title: 'Dubarekirin',
      icon: '⭐',
      exercises: [
        { type: 'match', words: ['nav', 'bas', 'mamoste', 'heval'] },
        { type: 'fill', word: 'bajar', options: ['pirtuk', 'bajar', 'spas'] },
        { type: 'translate', dir: 'x-ku', word: 'kefxwes', options: ['bas', 'kefxwes', 'spas', 'heval'] },
        { type: 'picture', word: 'penus', options: ['penus', 'pirtuk', 'nav', 'bajar'] },
        { type: 'fill', word: 'heval', options: ['heval', 'bajar', 'penus'] },
        {
          type: 'dialogue',
          ask: 'reply',
          lines: [
            { who: 'ciyager', text: 'Navê min Çiyager e. Navê te çi ye?', t: 'd2' },
            { who: 'barin', blank: true }
          ],
          answer: 'Navê min Barîn e.',
          choices: ['Ez baş im, spas.', 'Navê min Barîn e.', 'Ev pirtûka me ye.']
        },
        { type: 'match', words: ['spas', 'kefxwes', 'pirtuk', 'bajar', 'penus'] },
        { type: 'build', word: 'pirtuk', tiles: ['tûk', 'nûs', 'pir'] },
        { type: 'translate', dir: 'x-ku', word: 'spas', options: ['nav', 'spas', 'mamoste', 'kefxwes'] },
        { type: 'fill', word: 'penus', options: ['penus', 'heval', 'nav'] }
      ]
    }
  ]
};

// Hevokên zêde û axaftinên kurt ji bo valahiyên unîteyê (2026-12-24; bkz. ./hevnasin.more.js).
addMoreTexts(text, MORE, MORE_I18N);
applyMore(hevnasin, MORE);
applyExtra(hevnasin, text, EXTRA, EXTRA_I18N);
Object.entries(GUIDE_I18N).forEach(([lang, t]) => Object.assign(guide.text[lang], t));

export default hevnasin;
