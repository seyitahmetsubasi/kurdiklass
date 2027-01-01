// UNÎTE: Lêvegerîn (xwendin, xwe nasandin, Kawa û Dehaq, dubarekirin) — piştî Pêdivî (UNÎTE 8).
// Naverok ji tabloya Seyit Ahmet ("malper seyit ehmed", pelê "UNÎTE 8 – LÊVEGERÎN"):
//   Mijar: Xwendin · Bikaranîna zimên (xwe nasandin) · Kawa û Dehaq · Dubarekirin
//   Peyv + Hîndarî - Hevoksazî: ji bo her peyvê hevokek bi valahî (sentence)
//   Ji bo anîmasyonê diyalogek (roja dawî ya kursa îspanyolî)
// Nivîsên Kurmancî yên tabloyê wek xwe ne. Dersên 1–6 bi diyalogên belgeya
// "KurdiKlass diyalog sahneleri" dest pê dikin (bkz. ../scenes.js).
// Seyit Ahmet got "Ekle" (2026-12-26) ji bo vê unîteyê ji tabloyê.
//
// Tabloyê wêne nînin: îkon (emoji) tê nîşandan.

import text from './levegerin.text';
import guide from './levegerin.guide';
import { makeKit } from './unitKit';

const XWE = 'xwendin';
const NAS = 'nasandin';
const KAW = 'kawa';
const DUB = 'dubare';

const RAW = [
  // Xwendin
  { id: 'rojname', ku: 'rojname', icon: '🗞️', picture: '/levegerin/rojname.webp', cat: XWE, who: 'barin', sentence: 'Bavê min her sibeh ___yê dixwîne.' },
  { id: 'niviskar', ku: 'nivîskar', icon: '✍️', picture: '/levegerin/niviskar.webp', cat: XWE, who: 'barin', sentence: 'Ew ___eke kurd e.' },
  { id: 'name', ku: 'name', icon: '✉️', picture: '/levegerin/name.webp', cat: XWE, who: 'roza', sentence: 'Barîn ji Dapîrê re ___yekê dinivîse.' },
  { id: 'nivis', ku: 'nivîs', icon: '📝', picture: '/levegerin/nivis.webp', cat: XWE, who: 'bav', sentence: 'Ev ___ kurt e.' },
  { id: 'tip', ku: 'tîp', icon: '🔤', picture: '/levegerin/tip.webp', cat: XWE, who: 'barin', sentence: 'Alfabeya kurdî sî û yek ___ e.' },
  { id: 'peyv', ku: 'peyv', icon: '🆕', picture: '/levegerin/peyv.webp', cat: XWE, who: 'zerya', sentence: 'Ev ___ nû ye.' },
  { id: 'hevok', ku: 'hevok', icon: '📖', picture: '/levegerin/hevok.webp', cat: XWE, who: 'zerya', sentence: 'Vê ___ê bixwîne.' },
  // Bikaranîna zimên (xwe nasandin)
  { id: 'xwe', ku: 'xwe', icon: '🙋', picture: '/levegerin/xwe.webp', cat: NAS, who: 'xal', sentence: 'Ji kerema xwe, ___ bide nasîn.' },
  { id: 'nav', ku: 'nav', icon: '🪪', picture: '/levegerin/nav.webp', cat: NAS, who: 'roza', sentence: '___ê min Roza ye.' },
  { id: 'ji', ku: 'ji', icon: '🏙️', picture: '/levegerin/ji.webp', cat: NAS, who: 'roza', sentence: 'Ez ___ Semsûrê me.' },
  { id: 'dijim', ku: 'dijîm', icon: '🏠', picture: '/levegerin/dijim.webp', cat: NAS, who: 'roza', sentence: 'Ez li Dîlokê ___.' },
  { id: 'sali', ku: 'salî', icon: '🎂', picture: '/levegerin/sali.webp', cat: NAS, who: 'roza', sentence: 'Ez bîst û pênc ___ me.' },
  { id: 'kar', ku: 'kar', icon: '💼', picture: '/levegerin/kar.webp', cat: NAS, who: 'roza', sentence: 'Ez ___ê nivîskarîyê dikim.' },
  { id: 'ispanyoli', ku: 'îspanyolî', icon: '💬', picture: '/levegerin/ispanyoli.webp', cat: NAS, who: 'xalti', sentence: 'Ez dikarim bi ___ biaxivim.' },
  { id: 'zimanan', ku: 'zimanan', icon: '🌍', picture: '/levegerin/zimanan.webp', cat: NAS, who: 'xalti', sentence: 'Ez bi sê ___ dizanim.' },
  { id: 'zewici', ku: 'zewicî', icon: '💍', picture: '/levegerin/zewici.webp', cat: NAS, who: 'xalti', sentence: 'Ez ___ me.' },
  { id: 'zarok', ku: 'zarok', icon: '👧', picture: '/levegerin/zarok.webp', cat: NAS, who: 'xalti', sentence: 'Du ___ên min hene.' },
  { id: 'hobi', ku: 'hobî', icon: '📚', picture: '/levegerin/hobi.webp', cat: NAS, who: 'xalti', sentence: '___ya min xwendin e.' },
  { id: 'telefon', ku: 'telefon', icon: '📞', picture: '/levegerin/telefon.webp', cat: NAS, who: 'xal', sentence: 'Hejmara ___a min ev e.' },
  // Kawa û Dehaq – Destana Newrozê
  { id: 'destan', ku: 'destan', icon: '📜', picture: '/levegerin/destan.webp', cat: KAW, who: 'rojin', tone: 'night', sentence: 'Dapîr ji me re ___a Kawayî û Dehaqî dibêje.' },
  { id: 'dehaq', ku: 'Dehaq', icon: '👑', picture: '/levegerin/dehaq.webp', cat: KAW, who: 'nine', tone: 'night', sentence: '___ padîşahekî zalim e.' },
  { id: 'mar', ku: 'mar', icon: '🐍', picture: '/levegerin/mar.webp', cat: KAW, who: 'nine', tone: 'night', sentence: 'Li ser milên Dehaqî du ___ hene.' },
  { id: 'hesinkar', ku: 'hesinkar', icon: '🔨', picture: '/levegerin/hesinkar.webp', cat: KAW, who: 'nine', tone: 'night', sentence: 'Kawa ___ e.' },
  { id: 'gel', ku: 'gel', icon: '👥', picture: '/levegerin/gel.webp', cat: KAW, who: 'nine', tone: 'night', sentence: 'Kawa û ___ li dijî Dehaqî radibin.' },
  { id: 'agir', ku: 'agir', icon: '🔥', picture: '/levegerin/agir.webp', cat: KAW, who: 'welat', tone: 'night', sentence: 'Li ser çiyayan ___ vêdikeve.' },
  { id: 'newroz', ku: 'Newroz', icon: '🌸', picture: '/levegerin/newroz.webp', cat: KAW, who: 'rojin', sentence: '___ di 21ê Adarê de ye.' },
  // Dubarekirin (dema niha, tewang, gihanek, ferman, daxwaz, divê, paye)
  { id: 'radibe', ku: 'radibe', icon: '⏰', picture: '/levegerin/radibe.webp', cat: DUB, who: 'zerya', tone: 'morning', sentence: 'Barîn saet di şeşan de ___.' },
  { id: 'nace', ku: 'naçe', icon: '🏡', picture: '/levegerin/nace.webp', cat: DUB, who: 'barin', sentence: 'Rojîn îro ___ kargehê.' },
  { id: 'dinivise', ku: 'dinivîse', icon: '🖊️', picture: '/levegerin/dinivise.webp', cat: DUB, who: 'barin', tone: 'evening', sentence: 'Roza her êvar çîrokekê ___.' },
  { id: 'barine', ku: 'Barînê', icon: '🤝', picture: '/levegerin/barine.webp', cat: DUB, who: 'ciyager', sentence: 'Ez ___ nas dikim.' },
  { id: 'lebele', ku: 'lê belê', icon: '⚖️', picture: '/levegerin/lebele.webp', cat: DUB, who: 'barin', sentence: 'Ez ji şanoyê hez dikim, ___ ez naçim sînemayê.' },
  { id: 'bibersivine', ku: 'bibersivîne', icon: '❓', picture: '/levegerin/bibersivine.webp', cat: DUB, who: 'zerya', sentence: 'Pirsan ___.' },
  { id: 'bila', ku: 'bila', icon: '👋', picture: '/levegerin/bila.webp', cat: DUB, who: 'barin', sentence: '___ ew jî bên.' },
  { id: 'dixwazim', ku: 'dixwazim', icon: '🗣️', picture: '/levegerin/dixwazim.webp', cat: DUB, who: 'ciyager', sentence: 'Ez ___ bi îspanyolî baş biaxivim.' },
  { id: 'dikarim', ku: 'dikarim', icon: '🎤', picture: '/levegerin/dikarim.webp', cat: DUB, who: 'roza', sentence: 'Ez ___ helbestekê bixwînim.' },
  { id: 'dive', ku: 'divê', icon: '📅', picture: '/levegerin/dive.webp', cat: DUB, who: 'zerya', sentence: '___ em her roj bixwînin.' },
  { id: 'bastir', ku: 'baştir', icon: '📈', picture: '/levegerin/bastir.webp', cat: DUB, who: 'barin', sentence: 'Îspanyolîya min îro ji duh ___ e.' },
  { id: 'heri', ku: 'herî', icon: '⭐', picture: '/levegerin/heri.webp', cat: DUB, who: 'ciyager', sentence: 'Kurdî ji bo min zimanê ___ xweş e.' }
];

const K = makeKit(RAW);
export const { fullSentence } = K;

// Diyaloga tabloyê: roja dawî ya kursa îspanyolî (Seyit Ahmet, 2026-12-25/26).
const STORY = [
  { who: 'mamostekurs', text: 'Hevalino, îro roja me ya dawî ye. Ji kerema xwe bila her kes xwe bide nasîn.', t: 'd1' },
  { who: 'barin', text: 'Navê min Barîn e. Ez ji Semsûrê me. Ez xwendekar im, ez tibê dixwînim. Kêfa min ji wêjeyê re tê.', t: 'd2' },
  { who: 'ciyager', text: 'Navê min Çiyager e. Ez jî xwendekar im, ez jî tibê dixwînim. Ez her sibeh dibezim û li tembûrê didim.', t: 'd3' },
  { who: 'zerya', text: 'Navê min Zerya ye, ez hevala Barînê me. Ez jî xwendekar im, ez dixwazim bibim mamoste.', t: 'd4' },
  { who: 'delal', text: 'Ez Delal im. Ez helbestan dinivîsim û ji şanoyê hez dikim.', t: 'd5' },
  { who: 'mamostekurs', text: 'Pir baş e! Niha hûn dikarin bi îspanyolî biaxivin. Lê divê hûn her roj bixwînin û binivîsin.', t: 'd6' },
  { who: 'zerya', text: 'Mamoste, ji me re gotineke pêşîyan bibêje.', t: 'd7' },
  { who: 'mamostekurs', text: '“Kurdistan yek welat e, nabe çar.”', t: 'd8' },
  { who: 'ciyager', text: 'Spas mamoste! Ji bo me ev kurs kursa herî xweş e.', t: 'd9' },
  { who: 'mamostekurs', text: 'Ez jî spas dikim. Bi xatirê we!', t: 'd10' },
  { who: 'hemu', text: 'Bi xêr û silamet!', t: 'd11' }
];

const L = (o) => K.lesson(o);

const lessons = [
  L({ id: 'levegerin-1', title: 'Xwendin: rojname û name', icon: '🗞️', ids: ['rojname', 'niviskar', 'name', 'nivis'] }),
  L({ id: 'levegerin-2', title: 'Xwendin: tîp, peyv, hevok', icon: '🔤', ids: ['tip', 'peyv', 'hevok'], prev: ['rojname', 'name', 'nivis'], typed: 'peyv' }),
  L({ id: 'levegerin-3', title: 'Xwe nasandin: nav, bajar, temen, kar', icon: '🙋', ids: ['xwe', 'nav', 'ji', 'dijim', 'sali', 'kar'], prev: ['niviskar', 'hevok', 'tip'] }),
  L({ id: 'levegerin-4', title: 'Xwe nasandin: ziman, malbat, hobî', icon: '💬', ids: ['ispanyoli', 'zimanan', 'zewici', 'zarok', 'hobi', 'telefon'], prev: ['nav', 'sali', 'kar'], typed: 'telefon' }),
  L({ id: 'levegerin-5', title: 'Kawa û Dehaq', icon: '🔥', tone: 'night', ids: ['destan', 'dehaq', 'mar', 'hesinkar', 'gel', 'agir', 'newroz'], prev: ['ispanyoli', 'zarok', 'hobi'], typed: 'agir' }),
  L({
    id: 'levegerin-6',
    title: 'Dubarekirin',
    icon: '⭐',
    ids: ['radibe', 'nace', 'dinivise', 'barine', 'lebele', 'bibersivine', 'bila', 'dixwazim', 'dikarim', 'dive', 'bastir', 'heri'],
    prev: ['destan', 'agir', 'newroz', 'nav'],
    typed: 'dinivise'
  }),
  {
    id: 'levegerin-7',
    title: 'Roja dawî ya kursa îspanyolî',
    icon: '🎓',
    exercises: K.storyLessons({
      lines: STORY,
      scene: { icon: '🏫', picture: '/levegerin/kurs.webp', tone: 'day' },
      at: [0, 2, 6, 8],
      orders: [
        { type: 'order', word: 'nav', text: 'Navê min Barîn e.', t: 'd2b', extra: ['Roza', 'ji'] },
        { type: 'order', word: 'dive', text: 'Divê hûn her roj bixwînin.', t: 'd6b', extra: ['dikarim', 'êvar'] }
      ]
    })
  }
];

const levegerin = {
  id: 'levegerin',
  title: 'Dubarekirin',
  text,
  guide,
  words: K.words,
  lessons
};

export default levegerin;
