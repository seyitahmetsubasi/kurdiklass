// Yekîne 1: Alfabe (tîpên Kurdî).
// 31 tîp, her yek bi peyv û wêneyekê ji posterê "Alfabeya Kurdî" (public/alfabe/).
// Ji bo I, O, U, Û, V, Y tîp ne di destpêka peyvê de ye
// (Tivir, Roj, Guh, Gûz, Nivîn, Heyv); li ser ekranê bi sor tê nîşandan.
//
// Ev pel bê ziman e. Wate, not û binnavên dersan ji ./alfabe.text.js tên.
// Cureyên rahênanê yên taybet ên vê yekîneyê (bkz. ../README.md):
//   intro    – kartê tîpa nû: tîp, wêne, peyv
//   picture  – li wêneyê binêre, peyva rast hilbijêre (bê sahne → wêne)
//   letter   – tîpa kêm a peyvê bibîne (T_vir → I)
//   build    – navê wêneyê ji tîpan ava bike
//   match    – show: 'image' → peyv ↔ wêne
//   dialogue – "Ev çi ye?" li ser wêneyê

import text from './alfabe.text';
import guide from './alfabe.guide';
import SHORT from './alfabe.more';
import SHORT_I18N from './alfabe.more.i18n';
import { applyShort } from './moreKit';

const W = (id, letter, ku, file, parts) => ({
  id,
  letter,
  ku,
  image: `/alfabe/${file}.webp`,
  parts: parts || Array.from(ku)
});

const WORDS = [
  W('a', 'A', 'Agir', 'agir'),
  W('b', 'B', 'Bilbil', 'bilbil'),
  W('c', 'C', 'Cemed', 'cemed'),
  W('ch', 'Ç', 'Çay', 'cay'),
  W('d', 'D', 'Dar', 'dar'),
  W('e', 'E', 'Endazyar', 'endezyar', ['En', 'daz', 'yar']),
  W('ee', 'Ê', 'Êlek', 'elek'),
  W('f', 'F', 'Ferheng', 'ferheng', ['Fer', 'heng']),
  W('g', 'G', 'Gore', 'gore'),
  W('h', 'H', 'Hesp', 'hesp'),
  W('i', 'I', 'Tivir', 'tivir'),
  W('ii', 'Î', 'Îsot', 'isot'),
  W('j', 'J', 'Jûjî', 'juji'),
  W('k', 'K', 'Ker', 'ker'),
  W('l', 'L', 'Lembe', 'lembe'),
  W('m', 'M', 'Masî', 'masi'),
  W('n', 'N', 'Nan', 'nan'),
  W('o', 'O', 'Roj', 'roj'),
  W('p', 'P', 'Pisîk', 'pisik'),
  W('q', 'Q', 'Qaz', 'qaz'),
  W('r', 'R', 'Rovî', 'rovi'),
  W('s', 'S', 'Stêrk', 'sterk'),
  W('sh', 'Ş', 'Şêr', 'ser'),
  W('t', 'T', 'Telefon', 'telefon', ['Te', 'le', 'fon']),
  W('u', 'U', 'Guh', 'guh'),
  W('uu', 'Û', 'Gûz', 'guz'),
  W('v', 'V', 'Nivîn', 'nivin'),
  W('w', 'W', 'Werdek', 'werdek', ['Wer', 'dek']),
  W('x', 'X', 'Xiyar', 'xiyar', ['Xi', 'yar']),
  W('y', 'Y', 'Heyv', 'heyv'),
  W('z', 'Z', 'Zebeş', 'zebes', ['Ze', 'beş'])
];

// Kurt-rê ji bo rahênanan.
// Ji bo kesan pirs "Ev kî ye?" e (mînak Endazyar), ji bo tiştan "Ev çi ye?".
const intro = (word, ask, answer, say, question = 'Ev çi ye?') => ({
  type: 'intro',
  word,
  lines: [
    { who: ask, text: question },
    { who: answer, text: say }
  ]
});
const pic = (word, options) => ({ type: 'picture', word, options });
const letter = (word, options) => ({ type: 'letter', word, options });
const build = (word, tiles) => ({ type: 'build', word, tiles });
const match = (words) => ({ type: 'match', show: 'image', words });
const talk = (word, options, ask = 'barin', answer = 'ciyager') => ({
  type: 'dialogue',
  ask: 'reply',
  lines: [
    { who: ask, text: 'Ev çi ye?' },
    { who: answer, blank: true }
  ],
  word,
  options
});

const alfabe = {
  id: 'alfabe',
  // Ne UNÎTE ye: li ser rêyê bi navê xwe tê nîşandan; jimartina UNÎTE bi Hevnasîn dest pê dike
  // (daxwaza Seyit Ahmet, 2026-12-18).
  numbered: false,
  title: 'Alfabe',
  text,
  // Rêber: notên kurt ên rêzimanê û dengan (bkz. ./alfabe.guide.js).
  guide,
  // Di van zimanan de wate nayên nîşandan (wêne têra xwe dike),
  // û wateya Îngilizî wek cîgir nayê bikaranîn.
  noMeaningLangs: ['KU', 'ZZA'],
  // Posterê "Alfabeya Kurdî": berî dersa yekem tevahî tê nîşandan.
  poster: {
    src: '/alfabe/alfabeya-kurdi.webp',
    full: '/alfabe/alfabeya-kurdi-full.webp',
    width: 900,
    height: 1199
  },
  words: WORDS,
  lessons: [
    {
      id: 'alfabe-1',
      title: 'A · B · C · Ç · D',
      icon: '🔤',
      exercises: [
        intro('a', 'barin', 'ciyager', 'Ev agir e.'),
        intro('b', 'ciyager', 'barin', 'Ev bilbil e.'),
        pic('a', ['b', 'a']),
        letter('b', ['P', 'B', 'D']),
        intro('c', 'barin', 'ciyager', 'Ev cemed e.'),
        intro('ch', 'ciyager', 'barin', 'Ev çay e.'),
        letter('ch', ['C', 'Ç', 'Ş']),
        pic('c', ['ch', 'c', 'a']),
        intro('d', 'ogretmen', 'barin', 'Ev dar e.'),
        match(['a', 'b', 'c', 'ch']),
        build('d', ['r', 'D', 'e', 'a', 'T']),
        talk('ch', ['c', 'ch', 'd'])
      ]
    },
    {
      id: 'alfabe-2',
      title: 'E · Ê · F · G · H',
      icon: '🐎',
      exercises: [
        intro('e', 'barin', 'ciyager', 'Ev endazyar e.', 'Ev kî ye?'),
        intro('ee', 'ciyager', 'barin', 'Ev êlek e.'),
        letter('e', ['Ê', 'A', 'E']),
        letter('ee', ['E', 'Ê', 'Î']),
        intro('f', 'barin', 'ogretmen', 'Ev ferheng e.'),
        intro('g', 'nine', 'barin', 'Ev gore ne.'),
        pic('g', ['f', 'ee', 'g']),
        letter('f', ['V', 'F', 'P']),
        intro('h', 'ciyager', 'barin', 'Ev hesp e.'),
        match(['ee', 'f', 'g', 'h']),
        build('h', ['s', 'H', 'p', 'X', 'e']),
        talk('h', ['h', 'g', 'e'], 'barin', 'ciyager')
      ]
    },
    {
      id: 'alfabe-3',
      // Bersiva nivîskî: piştî rahênana bi rêza `after` (bkz. ../typed.js).
      typed: [{ after: 10, mode: 'word', word: 'ch' }],
      title: 'I · Î · J · K · L',
      icon: '🦔',
      exercises: [
        intro('i', 'nine', 'barin', 'Ev tivir e.'),
        letter('i', ['Î', 'I', 'U']),
        intro('ii', 'ciyager', 'barin', 'Ev îsot e.'),
        letter('ii', ['I', 'Î', 'Ê']),
        intro('j', 'barin', 'ciyager', 'Ev jûjî ye.'),
        pic('j', ['ii', 'j', 'i']),
        intro('k', 'ciyager', 'barin', 'Ev ker e.'),
        letter('k', ['Q', 'G', 'K']),
        intro('l', 'barin', 'nine', 'Ev lembe ye.'),
        match(['i', 'ii', 'j', 'l']),
        build('k', ['e', 'Q', 'r', 'K', 'a']),
        talk('l', ['l', 'k', 'j'], 'ciyager', 'barin')
      ]
    },
    {
      id: 'alfabe-4',
      title: 'M · N · O · P · Q',
      icon: '🐟',
      exercises: [
        intro('m', 'barin', 'ciyager', 'Ev masî ye.'),
        intro('n', 'ciyager', 'nine', 'Ev nan e.'),
        letter('m', ['N', 'M', 'W']),
        pic('n', ['m', 'n']),
        intro('o', 'barin', 'ogretmen', 'Ev roj e.'),
        letter('o', ['U', 'Û', 'O']),
        intro('p', 'ciyager', 'barin', 'Ev pisîk e.'),
        intro('q', 'barin', 'ciyager', 'Ev qaz e.'),
        letter('q', ['K', 'Q', 'G']),
        match(['m', 'o', 'p', 'q']),
        build('n', ['a', 'N', 'm', 'n', 'e']),
        talk('p', ['q', 'p', 'm'])
      ]
    },
    {
      id: 'alfabe-5',
      // Bersiva nivîskî: piştî rahênana bi rêza `after` (bkz. ../typed.js).
      typed: [{ after: 9, mode: 'word', word: 'ee' }],
      title: 'R · S · Ş · T · U',
      icon: '🦁',
      exercises: [
        intro('r', 'ciyager', 'barin', 'Ev rovî ye.'),
        letter('r', ['L', 'R', 'N']),
        intro('s', 'barin', 'ciyager', 'Ev stêrk e.'),
        intro('sh', 'ciyager', 'barin', 'Ev şêr e.'),
        letter('sh', ['S', 'Ç', 'Ş']),
        pic('s', ['sh', 'r', 's']),
        intro('t', 'barin', 'ogretmen', 'Ev telefon e.'),
        intro('u', 'nine', 'ciyager', 'Ev guh e.'),
        letter('u', ['Û', 'U', 'O']),
        match(['r', 's', 'sh', 'u']),
        build('sh', ['ê', 'S', 'r', 'Ş', 'e']),
        talk('t', ['t', 'u', 's'], 'ciyager', 'barin')
      ]
    },
    {
      id: 'alfabe-6',
      // Bersiva nivîskî: piştî rahênana bi rêza `after` (bkz. ../typed.js).
      typed: [{ after: 12, mode: 'word', word: 'sh' }],
      title: 'Û · V · W · X · Y · Z',
      icon: '🍉',
      exercises: [
        intro('uu', 'barin', 'ciyager', 'Ev gûz e.'),
        letter('uu', ['U', 'Û', 'Î']),
        intro('v', 'nine', 'barin', 'Ev nivîn e.'),
        letter('v', ['W', 'F', 'V']),
        intro('w', 'ciyager', 'barin', 'Ev werdek e.'),
        intro('x', 'barin', 'ciyager', 'Ev xiyar e.'),
        letter('x', ['H', 'X', 'K']),
        intro('y', 'ogretmen', 'ciyager', 'Ev heyv e.'),
        letter('y', ['Î', 'I', 'Y']),
        intro('z', 'ciyager', 'barin', 'Ev zebeş e.'),
        pic('z', ['x', 'z', 'uu']),
        match(['uu', 'v', 'w', 'y']),
        build('uu', ['z', 'G', 'u', 'û', 's']),
        talk('w', ['v', 'w', 'x'])
      ]
    },
    {
      id: 'alfabe-7',
      // Bersiva nivîskî: piştî rahênana bi rêza `after` (bkz. ../typed.js).
      typed: [{ after: 4, mode: 'word', word: 'ii' }, { after: 9, mode: 'word', word: 'uu' }],
      title: 'Dubarekirin',
      icon: '⭐',
      exercises: [
        match(['a', 'h', 'o', 'z']),
        letter('i', ['I', 'Î', 'Y']),
        pic('t', ['t', 'f', 'e', 'l']),
        letter('c', ['Ç', 'J', 'C']),
        build('t', ['le', 'Te', 'fon', 'fer']),
        letter('u', ['O', 'U', 'Û']),
        match(['ch', 'k', 'sh', 'x']),
        talk('y', ['o', 'y', 'v'], 'nine', 'barin'),
        letter('ee', ['Ê', 'E', 'Î']),
        build('m', ['î', 'M', 's', 'a', 'N'])
      ]
    }
  ]
};

// Ji bo her peyva tîpê hevokeke pir kurt (2026-12-24; bkz. ./alfabe.more.js).
applyShort(alfabe, text, SHORT, SHORT_I18N);

export default alfabe;
