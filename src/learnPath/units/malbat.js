// UNÎTE: Malbat (malbat û danasîna kesan) — piştî Kar û pîşe tê (UNÎTE 3).
// Naverok ji tabloya Seyit Ahmet ("malper seyit ehmed", pelê "UNÎTE 3 – MALBAT"):
//   Mijar: Danasîna malbatê · Danasîna kesan
//   Peyv: dayik, bav, xwişk · çav, reş, dirêj
//   Hîndarî - Hevoksazî: ji bo her peyvê hevokek bi valahî (words[].sentence)
//   Wêneyên ku bên bikaranîn: ji bo her peyvê wêneyek (words[].picture)
//   Ji bo anîmasyonê diyalogek (Barîn wêneyê malbata xwe nîşanî Çiyager dide)
// Nivîsên Kurmancî yên tabloyê wek xwe ne. Di nota sahneyê de "Berfîn" dinivîse,
// lê rêzên diyalogê "Barîn" in; li gorî daxwaza Seyit Ahmet navê Barîn tê bikaranîn.
//
// Li ser daxwaza Seyit Ahmet (2026-12-19) hatine zêdekirin: dapîr, bapîr, bira,
// xal, xaltî, ap, met, pismam, dotmam ("vb.": malbat, kur, keç, por, şîn, kurt).
// Li gorî Duolingo, Babbel, Busuu: armanca her dersê, dara malbatê (wêneyên
// bi Barînê), pirs û bersivên kurt, rêzkirina hevokan, pirsên têgihiştinê,
// rêber (4 not): "-ê / -a" (diya min, bavê min), ap/met û xal/xaltî,
// pismam/dotmam û "kurê xalê min", danasîna kesan.

import text from './malbat.text';
import guide from './malbat.guide';
import MORE from './malbat.more';
import MORE_I18N from './malbat.more.i18n';
import { addMoreTexts, applyMore } from './moreKit';

// Wêne: public/malbat/<id>.svg. Dara malbatê her car ji çavê Barînê ye
// (wêneyê wê yê rastîn); kesê ku tê nasandin bi zer tê nîşandan.
// Wêneyên ku bikarhêner şandine (2026-12-19): ev peyv wêneyên .webp bikar tînin.
const PHOTO = new Set(['cav', 'por', 'res', 'direj', 'kurt', 'kec', 'kur', 'sin', 'malbat', 'wene', 'kurxal']);
const pic = (id) => `/malbat/${id}.${PHOTO.has(id) ? 'webp' : 'svg'}`;
const scene = (word, icon) => ({ icon, picture: pic(word), tone: 'day', caption: word });

// Rêzên diyaloga tabloyê (bi rêz). Navê diya Barînê Esmer e (di tabloyê de "Xecê"),
// li gorî lîsteya malbatê ya Seyit Ahmet (2026-12-23).
const STORY = [
  { who: 'ciyager', text: 'Barîn, ev kî ye?', t: 's1' },
  { who: 'barin', text: 'Ev diya min e.', t: 's2' },
  { who: 'ciyager', text: 'Navê wê çi ye?', t: 's3' },
  { who: 'barin', text: 'Navê wê Esmer e.', t: 's4' },
  { who: 'ciyager', text: 'Ev zilam kî ye?', t: 's5' },
  { who: 'barin', text: 'Ev bavê min e.', t: 's6' },
  { who: 'ciyager', text: 'Xwişka te heye?', t: 's7' },
  { who: 'barin', text: 'Erê, xwişkeke min heye. Navê wê Rojîn e.', t: 's8' },
  { who: 'ciyager', text: 'Ew keseke çawa ye?', t: 's9' },
  { who: 'barin', text: 'Porê wê reş e û çavên wê şîn in. Ew yeka gelekî xweşik û baş e.', t: 's10' }
];

const say = (who, t, txt) => ({ who, text: txt, t });

const malbat = {
  id: 'malbat',
  title: 'Malbat',
  text,
  // Rêber: notên kurt ên rêzimanê (bkz. ./malbat.guide.js).
  guide,
  words: [
    // Peyvên tabloyê
    { id: 'dayik', picture: pic('dayik'), ku: 'dayik', parts: ['da', 'yik'], icon: '👩', sentence: 'Ew ___ e.' },
    { id: 'bav', picture: pic('bav'), ku: 'bav', parts: ['bav'], icon: '👨', sentence: 'Ez ___ im.' },
    { id: 'xwisk', picture: pic('xwisk'), ku: 'xwişk', parts: ['xwişk'], icon: '👭', sentence: 'Em du ___ in.' },
    { id: 'cav', picture: pic('cav'), ku: 'çav', parts: ['çav'], icon: '👀', sentence: '___ên wê şîn in.' },
    { id: 'res', picture: pic('res'), ku: 'reş', parts: ['reş'], icon: '⚫', sentence: 'Porê wê ___ e.' },
    { id: 'direj', picture: pic('direj'), ku: 'dirêj', parts: ['di', 'rêj'], icon: '📏', sentence: 'Birayê min ___ e.' },
    // Li ser daxwaza Seyit Ahmet
    { id: 'malbat', picture: pic('malbat'), ku: 'malbat', parts: ['mal', 'bat'], icon: '🖼️', sentence: 'Ev ___a min e.' },
    { id: 'bira', picture: pic('bira'), ku: 'bira', parts: ['bi', 'ra'], icon: '👦', sentence: 'Ew ___yê min e.' },
    { id: 'dapir', picture: pic('dapir'), ku: 'dapîr', parts: ['da', 'pîr'], icon: '👵', sentence: 'Ev ___a min e. Ew diya bavê min e.' },
    { id: 'bapir', picture: pic('bapir'), ku: 'bapîr', parts: ['ba', 'pîr'], icon: '👴', sentence: 'Ev ___ê min e. Ew bavê bavê min e.' },
    { id: 'kur', picture: pic('kur'), ku: 'kur', parts: ['kur'], icon: '👦', sentence: 'Ew ___ e, ne keç e.' },
    { id: 'kec', picture: pic('kec'), ku: 'keç', parts: ['keç'], icon: '👧', sentence: 'Ew ___ e, ne kur e.' },
    { id: 'ap', picture: pic('ap'), ku: 'ap', parts: ['ap'], icon: '🧔', sentence: '___ê min birayê bavê min e.' },
    { id: 'met', picture: pic('met'), ku: 'met', parts: ['met'], icon: '👩', sentence: '___a min xwişka bavê min e.' },
    { id: 'xal', picture: pic('xal'), ku: 'xal', parts: ['xal'], icon: '👨', sentence: '___ê min birayê diya min e.' },
    { id: 'xalti', picture: pic('xalti'), ku: 'xaltî', parts: ['xal', 'tî'], icon: '👩', sentence: '___ya min xwişka diya min e.' },
    { id: 'pismam', picture: pic('pismam'), ku: 'pismam', parts: ['pis', 'mam'], icon: '🧒', sentence: '___ê min kurê apê min e.' },
    { id: 'dotmam', picture: pic('dotmam'), ku: 'dotmam', parts: ['dot', 'mam'], icon: '👧', sentence: '___a min keça apê min e.' },
    { id: 'por', picture: pic('por'), ku: 'por', parts: ['por'], icon: '💇', sentence: '___ê wê dirêj e.' },
    { id: 'sin', picture: pic('sin'), ku: 'şîn', parts: ['şîn'], icon: '🔵', sentence: 'Çavên xwişka min ___ in.' },
    { id: 'kurt', picture: pic('kurt'), ku: 'kurt', parts: ['kurt'], icon: '📐', sentence: 'Xwişka min ___ e.' }
  ],
  lessons: [
    {
      id: 'malbat-1',
      title: 'Dayik · Bav · Xwişk · Bira',
      icon: '🏠',
      exercises: [
        { type: 'intro', word: 'malbat', scene: scene('malbat', '🖼️'), lines: [{ who: 'barin', text: 'Ev malbata min e.', s: 'malbat' }] },
        {
          type: 'intro',
          word: 'dayik',
          scene: scene('dayik', '👩'),
          lines: [say('ciyager', 's1', 'Barîn, ev kî ye?'), say('barin', 's2', 'Ev diya min e.')]
        },
        { type: 'translate', dir: 'ku-x', word: 'dayik', options: ['bav', 'dayik', 'malbat'] },
        {
          type: 'intro',
          word: 'bav',
          scene: scene('bav', '👨'),
          lines: [say('ciyager', 's5', 'Ev zilam kî ye?'), say('barin', 's6', 'Ev bavê min e.'), say('barin', 'bav_cav', 'Çavên wî qehweyî ne.')]
        },
        { type: 'picture', ask: 'who', word: 'bav', options: ['dayik', 'bav', 'malbat'] },
        {
          type: 'intro',
          word: 'xwisk',
          scene: scene('xwisk', '👭'),
          lines: [say('ciyager', 's7', 'Xwişka te heye?'), say('barin', 'xwisk_heye', 'Erê, xwişkeke min heye.')]
        },
        {
          type: 'intro',
          word: 'bira',
          scene: scene('bira', '👦'),
          lines: [say('ciyager', 'bira_q', 'Birayê te heye?'), say('barin', 'bira_a', 'Erê, birayekî min heye.')]
        },
        { type: 'picture', ask: 'who', word: 'bira', options: ['xwisk', 'bira', 'bav'] },
        { type: 'fill', word: 'dayik', options: ['dayik', 'bav', 'bira'] },
        { type: 'fill', word: 'bav', options: ['xwisk', 'bav', 'dayik'] },
        { type: 'fill', word: 'xwisk', options: ['bira', 'dayik', 'xwisk'] },
        { type: 'fill', word: 'bira', options: ['bira', 'xwisk', 'bav'] },
        { type: 'fill', word: 'malbat', options: ['dayik', 'malbat', 'bav'] },
        { type: 'order', word: 'bav', text: 'Ev bavê min e.', t: 's6', extra: ['diya', 'im'] },
        { type: 'match', words: ['malbat', 'dayik', 'bav', 'xwisk', 'bira'] }
      ]
    },
    {
      id: 'malbat-2',
      // Bersiva nivîskî: piştî rahênana bi rêza `after` (bkz. ../typed.js).
      typed: [{ after: 14, mode: 'word', word: 'dayik' }],
      title: 'Dapîr · Bapîr · Kur · Keç',
      icon: '👵',
      exercises: [
        {
          type: 'intro',
          word: 'dapir',
          scene: scene('dapir', '👵'),
          lines: [say('barin', 'dapir_ev', 'Ev dapîra min e.'), say('barin', 'dapir_ki', 'Ew diya bavê min e.')]
        },
        {
          type: 'intro',
          word: 'bapir',
          scene: scene('bapir', '👴'),
          lines: [say('barin', 'bapir_ev', 'Ev bapîrê min e.'), say('barin', 'bapir_ki', 'Ew bavê bavê min e.')]
        },
        { type: 'translate', dir: 'ku-x', word: 'bapir', options: ['dapir', 'bapir', 'bav'] },
        { type: 'picture', ask: 'who', word: 'dapir', options: ['dapir', 'bapir', 'dayik'] },
        {
          type: 'intro',
          word: 'kur',
          scene: scene('kur', '👦'),
          lines: [say('ciyager', 'kur_an_kec', 'Ew kur e an keç e?'), say('barin', 'ew_kur', 'Ew kur e.')]
        },
        {
          type: 'intro',
          word: 'kec',
          scene: scene('kec', '👧'),
          lines: [say('ciyager', 'ew_ji_kur', 'Ew jî kur e?'), say('barin', 'ew_kec', 'Na, ew keç e.')]
        },
        { type: 'picture', ask: 'who', word: 'kec', options: ['kur', 'kec', 'dapir'] },
        { type: 'fill', word: 'dapir', options: ['dapir', 'bapir', 'dayik'] },
        { type: 'fill', word: 'bapir', options: ['bav', 'bapir', 'dapir'] },
        { type: 'fill', word: 'kur', options: ['kur', 'kec', 'bira'] },
        { type: 'fill', word: 'kec', options: ['xwisk', 'kur', 'kec'] },
        {
          type: 'dialogue',
          ask: 'reply',
          scene: { icon: '👦', picture: pic('kur'), tone: 'day' },
          lines: [
            { who: 'ciyager', text: 'Ew kur e an keç e?', t: 'kur_an_kec' },
            { who: 'barin', blank: true, text: 'Ew ___ e.' }
          ],
          word: 'kur',
          options: ['kec', 'kur', 'bav']
        },
        { type: 'order', word: 'dapir', text: 'Ev dapîra min e.', t: 'dapir_ev', extra: ['bapîrê', 'in'] },
        { type: 'build', word: 'bapir', tiles: ['pîr', 'ba', 'da'] },
        { type: 'match', words: ['dapir', 'bapir', 'kur', 'kec', 'dayik'] }
      ]
    },
    {
      id: 'malbat-3',
      // Bersiva nivîskî: piştî rahênana bi rêza `after` (bkz. ../typed.js).
      typed: [{ after: 15, mode: 'blank', word: 'bira' }],
      title: 'Ap · Met · Xal · Xaltî',
      icon: '🌳',
      exercises: [
        {
          type: 'intro',
          word: 'ap',
          scene: scene('ap', '🧔'),
          lines: [say('ciyager', 's1', 'Barîn, ev kî ye?'), say('barin', 'ap_ev', 'Ev apê min e. Ew birayê bavê min e.')]
        },
        {
          type: 'intro',
          word: 'met',
          scene: scene('met', '👩'),
          lines: [say('barin', 'met_ev', 'Ev meta min e. Ew xwişka bavê min e.')]
        },
        { type: 'translate', dir: 'ku-x', word: 'ap', options: ['xal', 'ap', 'bav'] },
        { type: 'picture', ask: 'who', word: 'met', options: ['met', 'xalti', 'dayik'] },
        {
          type: 'intro',
          word: 'xal',
          scene: scene('xal', '👨'),
          lines: [say('barin', 'xal_ev', 'Ev xalê min e. Ew birayê diya min e.')]
        },
        {
          type: 'intro',
          word: 'xalti',
          scene: scene('xalti', '👩'),
          lines: [say('barin', 'xalti_ev', 'Ev xaltîya min e. Ew xwişka diya min e.')]
        },
        { type: 'picture', ask: 'who', word: 'xal', options: ['ap', 'xal', 'bapir'] },
        { type: 'fill', word: 'ap', options: ['ap', 'xal', 'met'] },
        { type: 'fill', word: 'met', options: ['xalti', 'met', 'ap'] },
        { type: 'fill', word: 'xal', options: ['xal', 'ap', 'bav'] },
        { type: 'fill', word: 'xalti', options: ['met', 'xalti', 'dayik'] },
        // Pirs: kî kî ye? Bersiva rast hevokeke tevahî ye.
        {
          type: 'dialogue',
          ask: 'reply',
          scene: { icon: '🧔', picture: pic('ap'), tone: 'day' },
          lines: [say('ciyager', 'ap_q', 'Birayê bavê te kî ye?'), { who: 'barin', blank: true }],
          answer: 'Ew apê min e.',
          choices: ['Ew xalê min e.', 'Ew apê min e.', 'Ew bapîrê min e.']
        },
        {
          type: 'dialogue',
          ask: 'reply',
          scene: { icon: '👩', picture: pic('xalti'), tone: 'day' },
          lines: [say('ciyager', 'xalti_q', 'Xwişka diya te kî ye?'), { who: 'barin', blank: true }],
          answer: 'Ew xaltîya min e.',
          choices: ['Ew meta min e.', 'Ew dapîra min e.', 'Ew xaltîya min e.']
        },
        { type: 'order', word: 'met', text: 'Ew xwişka bavê min e.', t: 'met_ki', extra: ['diya', 'apê'] },
        { type: 'build', word: 'xalti', tiles: ['tî', 'xal', 'met'] },
        { type: 'match', words: ['ap', 'met', 'xal', 'xalti'] }
      ]
    },
    {
      id: 'malbat-4',
      // Bersiva nivîskî: piştî rahênana bi rêza `after` (bkz. ../typed.js).
      typed: [{ after: 10, mode: 'word', word: 'ap' }],
      title: 'Pismam · Dotmam',
      icon: '🧒',
      exercises: [
        {
          type: 'intro',
          word: 'pismam',
          scene: scene('pismam', '🧒'),
          lines: [say('ciyager', 'kur_ki', 'Ev kur kî ye?'), say('barin', 'pismam_ev', 'Ew pismamê min e. Ew kurê apê min e.')]
        },
        {
          type: 'intro',
          word: 'dotmam',
          scene: scene('dotmam', '👧'),
          lines: [say('barin', 'dotmam_ev', 'Ev dotmama min e. Ew keça apê min e.'), say('barin', 'dotmam_nav', 'Navê wê Roza ye.')]
        },
        { type: 'translate', dir: 'ku-x', word: 'pismam', options: ['pismam', 'dotmam', 'bira'] },
        { type: 'picture', ask: 'who', word: 'dotmam', options: ['dotmam', 'pismam', 'xwisk'] },
        { type: 'fill', word: 'pismam', options: ['pismam', 'dotmam', 'ap'] },
        { type: 'fill', word: 'dotmam', options: ['met', 'pismam', 'dotmam'] },
        {
          type: 'dialogue',
          ask: 'reply',
          scene: { icon: '🧒', picture: pic('pismam'), tone: 'day' },
          lines: [say('ciyager', 'pismam_q', 'Kurê apê te kî ye?'), { who: 'barin', blank: true }],
          answer: 'Ew pismamê min e.',
          choices: ['Ew birayê min e.', 'Ew pismamê min e.', 'Ew dotmama min e.']
        },
        { type: 'order', word: 'dotmam', text: 'Ew keça apê min e.', t: 'dotmam_ki', extra: ['kurê', 'xalê'] },
        // Ji bo pismamên din: "kurê xalê min", "keça metê min" (bkz. rêber).
        { type: 'order', word: 'xal', picture: pic('kurxal'), text: 'Ew kurê xalê min e.', t: 'kur_xal', extra: ['apê', 'keça'] },
        { type: 'translate', dir: 'x-ku', word: 'dotmam', options: ['dotmam', 'met', 'pismam', 'kec'] },
        { type: 'match', words: ['pismam', 'dotmam', 'kur', 'kec', 'ap'] }
      ]
    },
    {
      id: 'malbat-5',
      // Bersiva nivîskî: piştî rahênana bi rêza `after` (bkz. ../typed.js).
      typed: [{ after: 19, mode: 'sentence', from: 'malbat-1', at: 13 }],
      title: 'Çav · Por · Reş · Şîn · Dirêj · Kurt',
      icon: '👀',
      exercises: [
        {
          type: 'intro',
          word: 'cav',
          scene: scene('cav', '👀'),
          lines: [say('ciyager', 'cav_q', 'Çavên wê çi rengî ne?'), { who: 'barin', text: 'Çavên wê şîn in.', s: 'cav' }]
        },
        {
          type: 'intro',
          word: 'sin',
          scene: scene('sin', '🔵'),
          lines: [{ who: 'barin', text: 'Çavên xwişka min şîn in.', s: 'sin' }]
        },
        { type: 'translate', dir: 'ku-x', word: 'cav', options: ['cav', 'por', 'sin'] },
        {
          type: 'intro',
          word: 'por',
          scene: scene('por', '💇'),
          lines: [say('ciyager', 'por_q', 'Porê wê çawa ye?'), say('barin', 'por_direj', 'Porê wê dirêj e.')]
        },
        {
          type: 'intro',
          word: 'res',
          scene: scene('res', '⚫'),
          lines: [say('ciyager', 'res_q', 'Porê wê reş e?'), say('barin', 'res_a', 'Erê, porê wê reş e.')]
        },
        { type: 'picture', ask: 'hair_color', word: 'res', options: ['res', 'sin', 'kurt'] },
        {
          type: 'intro',
          word: 'direj',
          scene: scene('direj', '📏'),
          lines: [say('ciyager', 'bira_cawa', 'Birayê te kesekî çawa ye?'), { who: 'barin', text: 'Birayê min dirêj e.', s: 'direj' }]
        },
        {
          type: 'intro',
          word: 'kurt',
          scene: scene('kurt', '📐'),
          lines: [say('barin', 'kurt_le', 'Lê xwişka min kurt e.')]
        },
        { type: 'picture', ask: 'tall_short', word: 'kurt', options: ['direj', 'kurt', 'sin'] },
        { type: 'fill', word: 'cav', options: ['cav', 'por', 'sin'] },
        { type: 'fill', word: 'res', options: ['sin', 'res', 'kurt'] },
        { type: 'fill', word: 'direj', options: ['direj', 'kurt', 'res'] },
        { type: 'fill', word: 'por', options: ['cav', 'kurt', 'por'] },
        { type: 'fill', word: 'sin', options: ['sin', 'res', 'direj'] },
        { type: 'fill', word: 'kurt', options: ['direj', 'kurt', 'por'] },
        {
          type: 'dialogue',
          ask: 'reply',
          scene: { icon: '📐', picture: pic('kurt'), tone: 'day' },
          lines: [say('ciyager', 'xwisk_cawa', 'Xwişka te keseke çawa ye?'), { who: 'barin', blank: true, text: 'Xwişka min ___ e.' }],
          word: 'kurt',
          options: ['sin', 'kurt', 'cav']
        },
        { type: 'order', word: 'por', text: 'Porê wê dirêj e.', s: 'por', extra: ['wî', 'kurt'] },
        { type: 'order', word: 'res', text: 'Porê wê reş e û çavên wê şîn in.', t: 'res_sin', extra: ['kurt', 'im'] },
        { type: 'build', word: 'direj', tiles: ['rêj', 'di', 'kurt'] },
        { type: 'match', words: ['cav', 'por', 'res', 'sin', 'direj'] }
      ]
    },
    {
      id: 'malbat-6',
      title: 'Wêneyê malbatê',
      icon: '🎬',
      exercises: [
        // Diyaloga ji bo anîmasyonê: rêz yek bi yek tên.
        { type: 'story', scene: { icon: '🖼️', picture: pic('wene'), tone: 'day', caption: 'story' }, lines: STORY },
        // Pirsên têgihiştinê: bersiva rast rêzeke diyalogê ye.
        {
          type: 'dialogue',
          ask: 'reply',
          scene: { icon: '👩', picture: pic('dayik'), tone: 'day' },
          lines: [say('ciyager', 's1', 'Barîn, ev kî ye?'), { who: 'barin', blank: true }],
          answer: 'Ev diya min e.',
          choices: ['Ev bavê min e.', 'Ev diya min e.', 'Navê wê Esmer e.']
        },
        {
          type: 'dialogue',
          ask: 'reply',
          // Pirs li ser diya Barînê ye: wêneyê wê.
          scene: { icon: '👩', picture: pic('dayik'), tone: 'day' },
          lines: [say('ciyager', 's3', 'Navê wê çi ye?'), { who: 'barin', blank: true }],
          answer: 'Navê wê Esmer e.',
          choices: ['Navê wê Esmer e.', 'Ev diya min e.', 'Ev bavê min e.']
        },
        {
          type: 'dialogue',
          ask: 'reply',
          scene: { icon: '👨', picture: pic('bav'), tone: 'day' },
          lines: [say('ciyager', 's5', 'Ev zilam kî ye?'), { who: 'barin', blank: true }],
          answer: 'Ev bavê min e.',
          choices: ['Navê wê Esmer e.', 'Ev diya min e.', 'Ev bavê min e.']
        },
        { type: 'order', word: 'dayik', text: 'Navê wê Esmer e.', t: 's4', extra: ['Rojîn', 'min'] },
        {
          type: 'dialogue',
          ask: 'reply',
          scene: { icon: '👭', picture: pic('xwisk'), tone: 'day' },
          lines: [say('ciyager', 's7', 'Xwişka te heye?'), { who: 'barin', blank: true }],
          answer: 'Erê, xwişkeke min heye. Navê wê Rojîn e.',
          choices: ['Erê, xwişkeke min heye. Navê wê Rojîn e.', 'Ev bavê min e.', 'Navê wê Esmer e.']
        },
        {
          type: 'dialogue',
          ask: 'reply',
          // Pirs li ser Rojînê (xwişka Barînê) ye: wêneyê wê yê ku Seyit Ahmet şandiye.
          scene: { icon: '👧', picture: pic('res'), tone: 'day' },
          lines: [say('ciyager', 's9', 'Ew keseke çawa ye?'), { who: 'barin', blank: true }],
          answer: 'Porê wê reş e û çavên wê şîn in. Ew yeka gelekî xweşik û baş e.',
          choices: [
            'Ev diya min e.',
            'Porê wê reş e û çavên wê şîn in. Ew yeka gelekî xweşik û baş e.',
            'Erê, xwişkeke min heye. Navê wê Rojîn e.'
          ]
        },
        { type: 'order', word: 'xwisk', text: 'Xwişka te heye?', t: 's7', extra: ['min', 'hene'] }
      ]
    },
    {
      id: 'malbat-7',
      // Bersiva nivîskî: piştî rahênana bi rêza `after` (bkz. ../typed.js).
      typed: [{ after: 4, mode: 'sentence', from: 'malbat-4', at: 7 }, { after: 9, mode: 'word', word: 'xalti' }],
      title: 'Dubarekirin',
      icon: '⭐',
      exercises: [
        { type: 'match', words: ['dayik', 'bav', 'dapir', 'bapir', 'malbat'] },
        { type: 'fill', word: 'xwisk', options: ['xwisk', 'bira', 'met'] },
        { type: 'translate', dir: 'x-ku', word: 'xal', options: ['ap', 'xal', 'bapir', 'pismam'] },
        { type: 'picture', ask: 'who', word: 'met', options: ['met', 'xalti', 'dotmam'] },
        { type: 'fill', word: 'cav', options: ['cav', 'por', 'res'] },
        { type: 'order', word: 'ap', text: 'Ew birayê bavê min e.', t: 'ap_ki', extra: ['diya', 'meta'] },
        { type: 'translate', dir: 'x-ku', word: 'xalti', options: ['met', 'dapir', 'xalti', 'dayik'] },
        { type: 'match', words: ['ap', 'met', 'xal', 'xalti', 'pismam'] },
        { type: 'build', word: 'malbat', tiles: ['bat', 'mal', 'bav'] },
        { type: 'fill', word: 'direj', options: ['kurt', 'direj', 'sin'] },
        { type: 'translate', dir: 'x-ku', word: 'dotmam', options: ['xwisk', 'dotmam', 'met', 'kec'] },
        { type: 'order', word: 'dotmam', text: 'Ev dotmama min e.', t: 'dotmam_ev1', extra: ['pismamê', 'in'] },
        { type: 'match', words: ['kur', 'kec', 'por', 'sin', 'kurt'] }
      ]
    }
  ]
};

// Hevokên zêde (2026-12-24; bkz. ./malbat.more.js û ./moreKit.js): pirs û hevokeke neyînî ji bo
// peyvan, di danasînê de û di rahênanên li dawîya dersan de.
addMoreTexts(text, MORE, MORE_I18N);
applyMore(malbat, MORE);

export default malbat;
