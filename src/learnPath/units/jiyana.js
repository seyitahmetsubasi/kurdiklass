// UNÎTE: Jiyana rojane (dema niha, dibistan, dem û saet) — piştî Malbat tê (UNÎTE 4).
// Naverok ji tabloya Seyit Ahmet ("malper seyit ehmed", pelê "UNÎTE 4 – JIYANA ROJANE"):
//   Mijar: Jiyana rojane (dema niha) · Dema niha (neyînî) · Li dibistanê · Tewang ·
//          Dem û demsal · Danên rojê · Demsal û navên mehan · Saet
//   Peyv + Hîndarî - Hevoksazî: ji bo her peyvê hevokek bi valahî (words[].sentence)
//   Ji bo anîmasyonê diyalogek (Barîn û Çiyager li rawestgeha otobûsê)
// Dersa yekem: "Deh Lêker" — 10 lêkerên ku Seyit Ahmet şandin (2026-12-23), bi
// wateya wan û hevoka mînak a axaftina rojane (words[].example), wek xwe.
// Nivîsên Kurmancî yên tabloyê wek xwe ne.
//
// Tabloyê wêne nînin: heta ku wêne bên, îkon (emoji) tê nîşandan. Tenê li cihê ku
// wêneyekî malperê yê heyî baş li hev tê, ew tê bikaranîn (PICTURE).

import text from './jiyana.text';
import guide from './jiyana.guide';
import MORE from './jiyana.more';
import MORE_I18N from './jiyana.more.i18n';
import { addMoreTexts, applyMore } from './moreKit';

// Nav û karên malbata Barînê (pelê "Karê wan" ê Seyit Ahmet, 2026-12-25): Barîn û Çiyager
// xwendekarên zanîngeha Amedê ne, Esmer pîlot, Rojîn karker, Roza nivîskar … Hevokên vê unîteyê li gorî wan in.

// Wêneyên heyî yên malperê ku bi peyvê re li hev tên.
const PICTURE = {
  penus: '/hevnasin/penus.webp',
  pirtuk: '/hevnasin/pirtuk.webp',
  texte: '/hevnasin/kurs.webp',
  mase: '/karupise/heye.webp',
  pol: '/silavdan/pol-sibe.webp',
  xwendekar: '/silavdan/pol-sibe.webp',
  dilizin: '/silavdan/hewse-niro.webp',
  sibeh: '/silavdan/taste.webp',
  sev: '/silavdan/night.webp',
  // Wêneyên nû (2026-12-27): yên Seyit Ahmet û kartên salnameyê/saetê (bi destê Claude).
  cente: '/jiyana/cente.webp',
  dusem: '/jiyana/dusem.webp',
  sesem: '/jiyana/sesem.webp',
  ini: '/jiyana/ini.webp',
  duh: '/jiyana/duh.webp',
  hefte: '/jiyana/hefte.webp',
  meh: '/jiyana/meh.webp',
  sal: '/jiyana/sal.webp',
  pusper: '/jiyana/pusper.webp',
  berfanbar: '/jiyana/berfanbar.webp',
  rebendan: '/jiyana/rebendan.webp',
  sibat: '/jiyana/sibat.webp',
  cend: '/jiyana/cend.webp',
  niv: '/jiyana/niv.webp',
  caryek: '/jiyana/caryek.webp',
  kem: '/jiyana/kem.webp',
  heftan: '/jiyana/heftan.webp',
  dozdehan: '/jiyana/dozdehan.webp',
  deqe: '/jiyana/deqe.webp',
  jebir: '/jiyana/jebir.webp',
  maqes: '/jiyana/maqes.webp',
  lenusk: '/jiyana/lenusk.webp',
  rastkes: '/jiyana/rastkes.webp',
  qelemtiras: '/jiyana/qelemtiras.webp',
  kaxez: '/jiyana/kaxez.webp',
  zeliqok: '/jiyana/zeliqok.webp',
  tebesir: '/jiyana/tebesir.webp',
  nexse: '/jiyana/nexse.webp',
  kursi: '/jiyana/kursi.webp',
  zengil: '/jiyana/zengil.webp',
  bun: '/jiyana/bun.webp',
  hebun: '/jiyana/hebun.webp',
  kirin: '/jiyana/kirin.webp',
  cun: '/jiyana/cun.webp',
  hatin: '/jiyana/hatin.webp',
  gotin: '/jiyana/gotin.webp',
  xwestin: '/jiyana/xwestin.webp',
  zanin: '/jiyana/zanin.webp',
  xwarin: '/jiyana/xwarin.webp',
  vexwarin: '/jiyana/vexwarin.webp',
  radibim: '/jiyana/radibim.webp',
  diso: '/jiyana/diso.webp',
  dixwe: '/jiyana/dixwe.webp',
  vedixwe: '/jiyana/vedixwe.webp',
  dicin: '/jiyana/dicin.webp',
  te: '/jiyana/te.webp',
  dixebite: '/jiyana/dixebite.webp',
  dixwine: '/jiyana/dixwine.webp',
  dinivise: '/jiyana/dinivise.webp',
  dinere: '/jiyana/dinere.webp',
  temase: '/jiyana/temase.webp',
  diaxive: '/jiyana/diaxive.webp',
  dipeje: '/jiyana/dipeje.webp',
  dikire: '/jiyana/dikire.webp',
  dide: '/jiyana/dide.webp',
  vedike: '/jiyana/vedike.webp',
  dimese: '/jiyana/dimese.webp',
  dibeje: '/jiyana/dibeje.webp',
  cedike: '/jiyana/cedike.webp',
  rudine: '/jiyana/rudine.webp',
  radikevim: '/jiyana/radikevim.webp',
  nacim: '/jiyana/nacim.webp',
  venaxwe: '/jiyana/venaxwe.webp',
  naxebitin: '/jiyana/naxebitin.webp',
  naye: '/jiyana/naye.webp',
  naxwine: '/jiyana/naxwine.webp',
  nabine: '/jiyana/nabine.webp',
  ranabe: '/jiyana/ranabe.webp',
  barine: '/jiyana/barine.webp',
  nani: '/jiyana/nani.webp',
  hevalan: '/jiyana/hevalan.webp',
  seve: '/jiyana/seve.webp',
  gosti: '/jiyana/gosti.webp',
  zarokan: '/jiyana/zarokan.webp',
  carsem: '/jiyana/carsem.webp',
  pencsem: '/jiyana/pencsem.webp',
  semi: '/jiyana/semi.webp',
  yeksem: '/jiyana/yeksem.webp',
  iro: '/jiyana/iro.webp',
  sibe: '/jiyana/sibe.webp',
  berbang: '/jiyana/berbang.webp',
  beyani: '/jiyana/beyani.webp',
  nivro: '/jiyana/nivro.webp',
  berevar: '/jiyana/berevar.webp',
  evar: '/jiyana/evar.webp',
  bihar: '/jiyana/bihar.webp',
  havin: '/jiyana/havin.webp',
  payiz: '/jiyana/payiz.webp',
  zivistan: '/jiyana/zivistan.webp',
  adar: '/jiyana/adar.webp',
  nisan: '/jiyana/nisan.webp',
  gulan: '/jiyana/gulan.webp',
  tirmeh: '/jiyana/tirmeh.webp',
  tebax: '/jiyana/tebax.webp',
  ilon: '/jiyana/ilon.webp',
  cotmeh: '/jiyana/cotmeh.webp',
  mijdar: '/jiyana/mijdar.webp',
  dereng: '/jiyana/dereng.webp',
  zu: '/jiyana/zu.webp'
};

// [id, ku, parts, icon, sentence] — sentence: hevoka tabloyê bi valahî (___).
// Ji bo 10 lêkeran: [id, ku, parts, icon, null, example] (hevoka mînak, bê valahî).
const W = [
  // Deh Lêker (pelê Seyit Ahmet)
  ['bun', 'bûn', ['bûn'], '🙂', null, 'Ez baş im.'],
  ['hebun', 'hebûn', ['he', 'bûn'], '📚', null, 'Pirtûkek min heye. Pirtûkên min hene.'],
  ['kirin', 'kirin', ['ki', 'rin'], '🛠️', null, 'Tu çi dikî?'],
  ['cun', 'çûn', ['çûn'], '🚶', null, 'Ez diçim malê.'],
  ['hatin', 'hatin', ['ha', 'tin'], '🏃', null, 'Tu kengî tê?'],
  ['gotin', 'gotin', ['go', 'tin'], '🗣️', null, 'Tu çi dibêjî?'],
  ['xwestin', 'xwestin', ['xwes', 'tin'], '🙋', null, 'Ez avê dixwazim.'],
  ['zanin', 'zanîn', ['za', 'nîn'], '🧠', null, 'Ez Kurmancî dizanim.'],
  ['xwarin', 'xwarin', ['xwa', 'rin'], '🍽️', null, 'Ez şîvê dixwim.'],
  ['vexwarin', 'vexwarin', ['ve', 'xwa', 'rin'], '🥤', null, 'Ez avê vedixwim.'],
  // Jiyana rojane (dema niha)
  ['radibim', 'radibim', ['ra', 'di', 'bim'], '⏰', 'Ez her sibeh zû ___.'],
  ['diso', 'dişo', ['di', 'şo'], '🚿', 'Barîn serçavên xwe ___.'],
  ['dixwe', 'dixwe', ['di', 'xwe'], '🍳', 'Barîn taştê ___.'],
  ['vedixwe', 'vedixwe', ['ve', 'di', 'xwe'], '🍵', 'Dapîr her sibehê çayê ___.'],
  ['dicin', 'diçin', ['di', 'çin'], '🛍️', 'Barîn û Rojîn bi hev re ___ sûkê.'],
  ['te', 'tê', ['tê'], '🏠', 'Çiyager êvarê ji zanîngehê ___ malê.'],
  // Tabloyê: "Bavê min li nexweşxaneyê ___." Li gorî karên malbatê yên Seyit Ahmet
  // (2026-12-25: Barîn xwendekar e, diya wê Esmer pîlot e) bû "Diya Barînê li balafirgehê".
  ['dixebite', 'dixebite', ['di', 'xe', 'bi', 'te'], '✈️', 'Diya Barînê li balafirgehê ___.'],
  ['dixwine', 'dixwîne', ['di', 'xwî', 'ne'], '📖', 'Rojîn pirtûkê ___.'],
  ['dinivise', 'dinivîse', ['di', 'ni', 'vî', 'se'], '✍️', 'Roza nameyekê ___.'],
  ['dinere', 'dinêre', ['di', 'nê', 're'], '👀', 'Rojîn li wêneyan ___.'],
  ['temase', 'temaşe dikin', ['temaşe', 'dikin'], '📺', 'Em êvarê li televîzyonê ___.'],
  ['diaxive', 'diaxive', ['di', 'a', 'xi', 've'], '💬', 'Mamoste bi kurdî ___.'],
  ['dilizin', 'dilîzin', ['di', 'lî', 'zin'], '⚽', 'Zarok li hewşê ___.'],
  ['dipeje', 'dipêje', ['di', 'pê', 'je'], '🍞', 'Dayik nan ___.'],
  ['dikire', 'dikire', ['di', 'ki', 're'], '🛒', 'Barîn ji dikanê nan ___.'],
  ['dide', 'dide', ['di', 'de'], '🤲', 'Mamoste pirtûkê ___ Barînê.'],
  ['vedike', 'vedike', ['ve', 'di', 'ke'], '🚪', 'Çiyager derî ___.'],
  ['dimese', 'dimeşe', ['di', 'me', 'şe'], '🌳', 'Dapîr li parkê ___.'],
  ['dibeje', 'dibêje', ['di', 'bê', 'je'], '🌙', 'Barîn ji Rojînê re "şevbaş" ___.'],
  ['cedike', 'çêdike', ['çê', 'di', 'ke'], '📝', 'Zerya spartekên xwe ___.'],
  ['rudine', 'rûdine', ['rû', 'di', 'ne'], '🪑', 'Mamoste li ser kursîyê ___.'],
  ['radikevim', 'radikevim', ['ra', 'di', 'ke', 'vim'], '🛏️', 'Ez her şev saet di yazdehan de ___.'],
  // Dema niha (neyînî)
  ['nacim', 'naçim', ['na', 'çim'], '🤒', 'Ez îro ___ zanîngehê, ez nexweş im.'],
  ['venaxwe', 'venaxwe', ['ve', 'na', 'xwe'], '☕', 'Dapîr qehweyê ___, ew tenê çayê vedixwe.'],
  ['naxebitin', 'naxebitin', ['na', 'xe', 'bi', 'tin'], '🛋️', 'Em roja yekşemê ___.'],
  ['naye', 'nayê', ['na', 'yê'], '🤒', 'Zerya îro ___ dersê, ew nexweş e.'],
  ['naxwine', 'naxwîne', ['na', 'xwî', 'ne'], '📰', 'Çiyager rojnameyê ___.'],
  ['nabine', 'nabîne', ['na', 'bî', 'ne'], '👓', 'Dapîr bê berçavkan baş ___.'],
  ['ranabe', 'ranabe', ['ra', 'na', 'be'], '😴', 'Rojîn roja yekşemê zû ___.'],
  // Li zanîngehê (amûrên dersê); "qelem" tune, her tim "pênûs" (Seyit Ahmet, 2026-12-26)
  ['penus', 'pênûs', ['pê', 'nûs'], '🖊️', 'Ez bi ___ê dinivîsim.'],
  ['lenusk', 'lênûsk', ['lê', 'nûsk'], '📓', 'Navê xwe li ser ___ê binivîse.'],
  ['pirtuk', 'pirtûk', ['pir', 'tûk'], '📕', '___a min di çenteyê min de ye.'],
  ['cente', 'çente', ['çen', 'te'], '🎒', '___ê min giran e.'],
  ['jebir', 'jêbir', ['jê', 'bir'], '🧽', 'Li ser maseyê ___ek heye.'],
  ['rastkes', 'rastkêş', ['rast', 'kêş'], '📏', '___a min heye.'],
  ['qelemtiras', 'pênûstiraş', ['pê', 'nûs', 'ti', 'raş'], '🔪', 'Pênûsa min sor e, ___ li ku ye?'],
  ['kaxez', 'kaxiz', ['ka', 'xiz'], '📄', 'Ji kerema xwe pelek ___ bide min.'],
  ['maqes', 'meqes', ['me', 'qes'], '✂️', 'Barîn kaxizê bi ___ê dibire.'],
  ['zeliqok', 'zeliqok', ['ze', 'li', 'qok'], '🧴', '___ li ser maseyê ye.'],
  ['texte', 'texte', ['tex', 'te'], '🟩', 'Mamoste li ser ___yî dinivîse.'],
  ['tebesir', 'tebeşîr', ['te', 'be', 'şîr'], '🖍️', 'Di destê mamoste de ___ heye.'],
  ['nexse', 'nexşe', ['nex', 'şe'], '🗺️', 'Li dîwarê polê ___ya cîhanê heye.'],
  ['mase', 'mase', ['ma', 'se'], '🪵', 'Pirtûk li ser ___yê ye.'],
  ['kursi', 'kursî', ['kur', 'sî'], '🪑', 'Rojîn li ser ___yê rûdine.'],
  ['pol', 'pol', ['pol'], '🏫', 'Em li ___ê ne.'],
  ['xwendekar', 'xwendekar', ['xwen', 'de', 'kar'], '🧑‍🎓', 'Di pola me de bîst ___ hene.'],
  ['zengil', 'zengil', ['zen', 'gil'], '🔔', '___ lê dide, ders dest pê dike.'],
  // Tewang (-ê, -î, -an)
  ['barine', 'Barînê', ['Ba', 'rî', 'nê'], '👋', 'Ez ___ dibînim.'],
  ['nani', 'nanî', ['na', 'nî'], '🍞', 'Çiyager ___ dixwe.'],
  ['hevalan', 'hevalan', ['he', 'va', 'lan'], '👫', 'Rojîn li parkê ___ dibîne.'],
  ['seve', 'sêvê', ['sê', 'vê'], '🍎', 'Ez ___ dixwim.'],
  ['gosti', 'goştî', ['goş', 'tî'], '🥩', 'Rojîn ___ naxwe.'],
  ['zarokan', 'zarokan', ['za', 'ro', 'kan'], '🧒', 'Mamoste ___ dibîne.'],
  // Dem û demsal (roj, hefte, meh, sal)
  ['dusem', 'duşem', ['du', 'şem'], '📅', 'Îro ___ e, sibê sêşem e.'],
  ['sesem', 'sêşem', ['sê', 'şem'], '📅', 'Piştî duşemê ___ tê.'],
  ['carsem', 'çarşem', ['çar', 'şem'], '📅', 'Roja ___ê dersa me ya anatomîyê heye.'],
  ['pencsem', 'pêncşem', ['pênc', 'şem'], '📅', 'Roja ___ê Barîn diçe sûkê.'],
  ['ini', 'înî', ['î', 'nî'], '📅', 'Piştî pêncşemê ___ tê.'],
  ['semi', 'şemî', ['şe', 'mî'], '📅', 'Roja ___yê em diçin gund.'],
  ['yeksem', 'yekşem', ['yek', 'şem'], '🔒', 'Roja ___ê dikan girtî ne.'],
  ['iro', 'îro', ['î', 'ro'], '☀️', '___ hewa xweş e.'],
  ['sibe', 'sibê', ['si', 'bê'], '➡️', '___ ezmûna min heye.'],
  ['duh', 'duh', ['duh'], '⬅️', 'Îro sêşem e, ___ duşem bû.'],
  ['sibeh', 'sibeh', ['si', 'beh'], '🌅', '___ê ez taştê dixwim.'],
  ['hefte', 'hefte', ['hef', 'te'], '🗓️', '___yek heft roj e.'],
  ['meh', 'meh', ['meh'], '📆', 'Salek dozdeh ___ e.'],
  ['sal', 'sal', ['sal'], '🎆', 'Di ___ekê de çar demsal hene.'],
  // Danên rojê
  ['berbang', 'berbang', ['ber', 'bang'], '🌄', 'Di ___ê de roj hiltê.'],
  ['beyani', 'beyanî', ['be', 'ya', 'nî'], '🍵', 'Dapîr her ___ çayê vedixwe.'],
  ['nivro', 'nîvro', ['nîv', 'ro'], '🌞', '___ ez firavînê dixwim.'],
  ['berevar', 'berêvar', ['ber', 'ê', 'var'], '🌇', '___ê Barîn ji zanîngehê tê malê.'],
  ['evar', 'êvar', ['ê', 'var'], '🌆', '___ê em şîvê dixwin.'],
  ['sev', 'şev', ['şev'], '🌙', 'Bi ___ stêrk xuya dikin.'],
  // Demsal û navên mehan
  ['bihar', 'bihar', ['bi', 'har'], '🌸', '___ê kulîlk vedibin.'],
  ['adar', 'Adar', ['A', 'dar'], '🔥', 'Newroz di meha ___ê de ye.'],
  ['nisan', 'Nîsan', ['Nî', 'san'], '🌧️', 'Di meha ___ê de baran zêde dibare.'],
  ['gulan', 'Gulan', ['Gu', 'lan'], '🌹', 'Di meha ___ê de gul vedibin.'],
  ['havin', 'havîn', ['ha', 'vîn'], '🏖️', '___ê hewa pir germ e.'],
  ['pusper', 'Pûşper', ['Pûş', 'per'], '📅', '___ meha şeşem a salê ye.'],
  ['tirmeh', 'Tîrmeh', ['Tîr', 'meh'], '🏫', 'Di meha ___ê de dibistan girtî ne.'],
  ['tebax', 'Tebax', ['Te', 'bax'], '🌊', 'Di meha ___ê de em diçin behrê.'],
  ['payiz', 'payîz', ['pa', 'yîz'], '🍂', '___ê pel zer dibin.'],
  ['ilon', 'Îlon', ['Î', 'lon'], '🎒', 'Di meha ___ê de dibistan vedibin.'],
  ['cotmeh', 'Cotmeh', ['Cot', 'meh'], '🌾', 'Di meha ___ê de cotkar genim diçînin.'],
  ['mijdar', 'Mijdar', ['Mij', 'dar'], '☁️', 'Di meha ___ê de hewa sar dibe.'],
  ['zivistan', 'zivistan', ['zi', 'vis', 'tan'], '❄️', '___ê berf dibare.'],
  ['berfanbar', 'Berfanbar', ['Ber', 'fan', 'bar'], '📅', '___ meha dawî ya salê ye.'],
  ['rebendan', 'Rêbendan', ['Rê', 'ben', 'dan'], '📅', '___ meha yekem a salê ye.'],
  ['sibat', 'Sibat', ['Si', 'bat'], '📅', '___ meha duyem a salê ye.'],
  // Saet
  ['cend', 'çend', ['çend'], '🕰️', 'Saet ___ e?'],
  ['niv', 'nîv', ['nîv'], '🕝', 'Saet du û ___ e.'],
  ['caryek', 'çaryek', ['çar', 'yek'], '🕓', 'Saet çar û ___ e.'],
  ['kem', 'kêm', ['kêm'], '🕟', 'Saet pênc ___ çaryek e.'],
  ['heftan', 'heftan', ['hef', 'tan'], '⏰', 'Ez saet di ___ de radibim.'],
  ['dozdehan', 'dozdehan', ['doz', 'de', 'han'], '🕛', 'Ez saet di ___ de firavînê dixwim.'],
  ['deqe', 'deqe', ['de', 'qe'], '⏱️', 'Saetek şêst ___ ye.'],
  ['dereng', 'dereng', ['de', 'reng'], '🚌', 'Otobûs ___ tê.'],
  ['zu', 'zû', ['zû'], '🌅', 'Dapîr her roj ___ radibe.']
];

const words = W.map(([id, ku, parts, icon, sentence, example]) => {
  const w = { id, ku, parts, icon };
  if (PICTURE[id]) w.picture = PICTURE[id];
  if (sentence) w.sentence = sentence;
  if (example) w.example = example;
  return w;
});
const byId = new Map(words.map((w) => [w.id, w]));

// Hevoka tevahî ya peyvê: valahî bi peyvê tê dagirtin (an hevoka mînak a lêkerê).
const cap = (s) => s.charAt(0).toUpperCase() + s.slice(1);
export function fullSentence(id) {
  const w = byId.get(id);
  if (w.example) return w.example;
  // Peyva bi dengdêrê diqede + paşgira bi dengdêrê: "y" (çente + ê → çenteyê).
  const join = /[aeêiîouû]$/.test(w.ku) && /^___[aeêiîouû]/.test(w.sentence.slice(w.sentence.indexOf('___'))) ? `${w.ku}y` : w.ku;
  const out = w.sentence.replace('___', join);
  return w.sentence.startsWith('___') ? cap(out) : out;
}

const sc = (id, tone) => {
  const w = byId.get(id);
  return w.picture ? { icon: w.icon, picture: w.picture, tone } : { icon: w.icon, tone };
};
// Danasîna peyvê: wêne/îkon, peyv, wate û hevoka wê (bi wergerê).
const intro = (id, who, tone = 'day') => ({
  type: 'intro',
  word: id,
  scene: sc(id, tone),
  lines: [{ who, text: fullSentence(id), s: id }]
});
// Bersiv di vebijarkan de cihê xwe diguherîne (k: 0, 1, 2…).
const rot = (arr, k) => arr.map((_, i) => arr[(i + k) % arr.length]);
const fill = (id, others, k = 0) => ({ type: 'fill', word: id, options: rot([id, ...others], k) });
const tr = (dir, id, others, k = 0) => ({ type: 'translate', dir, word: id, options: rot([id, ...others], k) });
const pict = (id, others, k = 0) => ({ type: 'picture', word: id, options: rot([id, ...others], k) });
const match = (...ids) => ({ type: 'match', words: ids });
const order = (id, extra) => ({ type: 'order', word: id, text: fullSentence(id), s: id, extra });
const build = (id, extra) => ({ type: 'build', word: id, tiles: [...byId.get(id).parts].reverse().concat(extra) });

// Diyaloga tabloyê: sibeha duşemê, Barîn û Çiyager li rawestgeha otobûsê.
const STORY = [
  { who: 'ciyager', text: 'Beyanîbaş Barîn! Saet çend e?', t: 'd1' },
  { who: 'barin', text: 'Beyanîbaş! Saet heft û nîv e.', t: 'd2' },
  { who: 'ciyager', text: 'Tu her roj saet di çendan de radibî?', t: 'd3' },
  { who: 'barin', text: 'Ez saet di şeşan de radibim. Serçavên xwe dişom û taştê dixwim. Lê tu?', t: 'd4' },
  { who: 'ciyager', text: 'Ez zû ranabim, saet di heftan de radibim. Ez taştê naxwim, tenê çayê vedixwim.', t: 'd5' },
  { who: 'barin', text: 'Rojîn jî taştê naxwe. Ew tenê şîr vedixwe.', t: 'd6' },
  { who: 'ciyager', text: 'Tu îro diçî ku derê?', t: 'd7' },
  { who: 'barin', text: 'Ez diçim zanîngehê. Dersên min heta saet pêncan in. Tu?', t: 'd8' },
  { who: 'ciyager', text: 'Ez jî diçim zanîngehê. Dersên min saet di heştan de dest pê dikin.', t: 'd9' },
  { who: 'barin', text: 'Êvarê tu têyî kursa îspanyolî?', t: 'd10' },
  { who: 'ciyager', text: 'Belê, ez têm. Hewa pir sar e, ne wisa?', t: 'd11' },
  { who: 'barin', text: 'Belê, zivistan e. Va ye, otobûs tê!', t: 'd12' }
];
const line = (i) => STORY[i];
const STORY_SCENE = { icon: '🚌', picture: '/silavdan/morning.webp', tone: 'morning', caption: 'story' };
const ask = (qi, answer, choices) => ({
  type: 'dialogue',
  ask: 'reply',
  scene: { icon: '🚌', picture: '/silavdan/morning.webp', tone: 'morning' },
  lines: [line(qi), { who: STORY[qi].who === 'barin' ? 'ciyager' : 'barin', blank: true }],
  answer,
  choices
});

const jiyana = {
  id: 'jiyana',
  title: 'Jiyana rojane',
  text,
  // Rêber: notên kurt ên rêzimanê (bkz. ./jiyana.guide.js).
  guide,
  words,
  lessons: [
    {
      id: 'jiyana-1',
      title: 'Deh lêker',
      icon: '🔟',
      exercises: [
        intro('bun', 'barin'),
        intro('hebun', 'ciyager'),
        tr('ku-x', 'bun', ['hebun', 'cun'], 1),
        intro('kirin', 'barin'),
        intro('cun', 'ciyager'),
        tr('x-ku', 'cun', ['kirin', 'bun'], 2),
        intro('hatin', 'barin'),
        match('bun', 'hebun', 'kirin', 'cun', 'hatin'),
        order('cun', ['tê', 'dikî']),
        intro('gotin', 'ciyager'),
        intro('xwestin', 'barin'),
        tr('ku-x', 'xwestin', ['gotin', 'hatin'], 2),
        intro('zanin', 'ciyager'),
        intro('xwarin', 'barin'),
        intro('vexwarin', 'ciyager'),
        tr('x-ku', 'vexwarin', ['xwarin', 'xwestin'], 1),
        match('gotin', 'xwestin', 'zanin', 'xwarin', 'vexwarin'),
        order('xwestin', ['dikî', 'im']),
        order('zanin', ['dixwim', 'tê']),
        order('kirin', ['dibêjî', 'im']),
        order('xwarin', ['diçim', 'heye']),
        build('vexwarin', ['ha']),
        tr('ku-x', 'zanin', ['kirin', 'gotin'], 0),
        match('bun', 'zanin', 'xwarin', 'hatin', 'kirin')
      ]
    },
    {
      id: 'jiyana-2',
      title: 'Sibeha min',
      icon: '⏰',
      exercises: [
        intro('radibim', 'barin', 'morning'),
        intro('diso', 'ciyager', 'morning'),
        tr('ku-x', 'radibim', ['diso', 'dixwe'], 1),
        intro('dixwe', 'ciyager', 'morning'),
        intro('vedixwe', 'barin', 'morning'),
        fill('radibim', ['dixwe', 'diso'], 0),
        fill('diso', ['vedixwe', 'radibim'], 2),
        fill('dixwe', ['diso', 'vedixwe'], 1),
        fill('vedixwe', ['dixwe', 'radibim'], 0),
        intro('dicin', 'ciyager'),
        intro('te', 'barin', 'evening'),
        intro('dixebite', 'ciyager'),
        fill('dicin', ['te', 'dixebite'], 1),
        fill('te', ['dicin', 'dixwe'], 2),
        fill('dixebite', ['diso', 'te'], 0),
        match('radibim', 'diso', 'dixwe', 'vedixwe', 'dixebite'),
        order('dixwe', ['vedixwe', 'min']),
        order('dixebite', ['diçin', 'tê']),
        build('dixebite', ['ne']),
        tr('x-ku', 'te', ['dicin', 'dixwe'], 2),
        match('dicin', 'te', 'radibim', 'vedixwe')
      ]
    },
    {
      id: 'jiyana-3',
      title: 'Li malê û li derve',
      icon: '🏡',
      typed: [{ after: 20, mode: 'word', word: 'dixwine' }],
      exercises: [
        intro('dixwine', 'barin'),
        intro('dinivise', 'ciyager'),
        tr('ku-x', 'dinivise', ['dixwine', 'dinere'], 2),
        intro('dinere', 'barin'),
        intro('temase', 'ciyager', 'evening'),
        fill('dixwine', ['dinivise', 'dinere'], 0),
        fill('dinivise', ['dinere', 'dixwine'], 1),
        fill('dinere', ['temase', 'dinivise'], 2),
        fill('temase', ['dinere', 'dixwine'], 1),
        intro('diaxive', 'barin'),
        intro('dilizin', 'ciyager'),
        intro('dipeje', 'barin'),
        tr('ku-x', 'dipeje', ['dilizin', 'diaxive'], 1),
        fill('diaxive', ['dilizin', 'dipeje'], 0),
        fill('dilizin', ['diaxive', 'dinere'], 2),
        fill('dipeje', ['dixwine', 'dilizin'], 1),
        match('dixwine', 'dinivise', 'dinere', 'diaxive', 'dipeje'),
        order('diaxive', ['dinivîse', 'Dayik']),
        order('dilizin', ['dixwîne', 'malê']),
        build('dinivise', ['xwe']),
        tr('x-ku', 'dilizin', ['temase', 'dipeje'], 0),
        match('temase', 'dilizin', 'dixwine', 'dinere')
      ]
    },
    {
      id: 'jiyana-4',
      title: 'Karên rojane',
      icon: '🧺',
      exercises: [
        intro('dikire', 'ciyager'),
        intro('dide', 'ciyager'),
        intro('vedike', 'barin'),
        tr('ku-x', 'vedike', ['dikire', 'dide'], 1),
        fill('dikire', ['dide', 'vedike'], 0),
        fill('dide', ['vedike', 'dikire'], 2),
        fill('vedike', ['dikire', 'dide'], 1),
        intro('dimese', 'barin'),
        intro('dibeje', 'ciyager', 'night'),
        intro('cedike', 'barin'),
        fill('dimese', ['dibeje', 'cedike'], 0),
        fill('dibeje', ['cedike', 'dimese'], 1),
        fill('cedike', ['dimese', 'dibeje'], 2),
        intro('rudine', 'ciyager'),
        intro('radikevim', 'barin', 'night'),
        fill('rudine', ['radikevim', 'dimese'], 1),
        fill('radikevim', ['rudine', 'vedike'], 2),
        match('dikire', 'dide', 'vedike', 'dimese', 'rudine'),
        order('dikire', ['dide', 'malê']),
        order('rudine', ['dimeşe', 'Rojîn']),
        build('radikevim', ['na']),
        tr('x-ku', 'dimese', ['rudine', 'cedike'], 2),
        match('dibeje', 'cedike', 'radikevim', 'dikire')
      ]
    },
    {
      id: 'jiyana-5',
      title: 'Na, ez naçim',
      icon: '🙅',
      typed: [{ after: 19, mode: 'blank', word: 'nacim' }],
      exercises: [
        intro('nacim', 'barin'),
        intro('venaxwe', 'ciyager'),
        tr('ku-x', 'nacim', ['venaxwe', 'naye'], 2),
        fill('nacim', ['venaxwe', 'naye'], 0),
        fill('venaxwe', ['naxwine', 'nacim'], 1),
        intro('naxebitin', 'barin'),
        intro('naye', 'ciyager'),
        fill('naxebitin', ['naye', 'nabine'], 2),
        fill('naye', ['naxebitin', 'ranabe'], 0),
        intro('naxwine', 'barin'),
        intro('nabine', 'ciyager'),
        intro('ranabe', 'barin', 'morning'),
        fill('naxwine', ['nabine', 'venaxwe'], 1),
        fill('nabine', ['ranabe', 'naxwine'], 2),
        fill('ranabe', ['naxwine', 'nacim'], 0),
        // Erênî ↔ neyînî: ji heman lêkerê.
        match('nacim', 'venaxwe', 'naxebitin', 'naye', 'ranabe'),
        tr('x-ku', 'naxwine', ['dixwine', 'nabine'], 1),
        tr('x-ku', 'ranabe', ['radibim', 'naye'], 2),
        order('naxebitin', ['dixebitin', 'şemîyê']),
        order('nacim', ['diçim', 'baş']),
        match('naxwine', 'nabine', 'dixwine', 'vedixwe')
      ]
    },
    {
      id: 'jiyana-6',
      title: 'Amûrên dersê',
      icon: '🎒',
      exercises: [
        intro('penus', 'barin'),
        intro('lenusk', 'barin'),
        intro('pirtuk', 'ciyager'),
        intro('cente', 'barin'),
        pict('cente', ['pirtuk', 'lenusk'], 2),
        fill('penus', ['jebir', 'lenusk'], 0),
        fill('lenusk', ['pirtuk', 'penus'], 1),
        fill('pirtuk', ['cente', 'lenusk'], 2),
        fill('cente', ['jebir', 'pirtuk'], 0),
        intro('jebir', 'ciyager'),
        intro('rastkes', 'barin'),
        intro('qelemtiras', 'ciyager'),
        pict('jebir', ['rastkes', 'qelemtiras'], 0),
        intro('kaxez', 'barin'),
        intro('maqes', 'ciyager'),
        pict('maqes', ['kaxez', 'jebir'], 2),
        fill('jebir', ['rastkes', 'maqes'], 1),
        fill('rastkes', ['jebir', 'kaxez'], 2),
        fill('qelemtiras', ['maqes', 'rastkes'], 0),
        fill('kaxez', ['qelemtiras', 'jebir'], 1),
        fill('maqes', ['kaxez', 'penus'], 2),
        match('penus', 'kaxez', 'lenusk', 'cente', 'jebir'),
        order('penus', ['lênûskê', 'dixwim']),
        build('qelemtiras', ['qe']),
        match('rastkes', 'qelemtiras', 'kaxez', 'maqes', 'pirtuk')
      ]
    },
    {
      id: 'jiyana-7',
      title: 'Li polê',
      icon: '🏫',
      typed: [{ after: 24, mode: 'word', word: 'mase' }],
      exercises: [
        intro('pol', 'barin'),
        intro('xwendekar', 'ciyager'),
        intro('texte', 'barin'),
        pict('texte', ['pol', 'mase'], 1),
        intro('tebesir', 'ciyager'),
        fill('pol', ['texte', 'xwendekar'], 0),
        fill('xwendekar', ['pol', 'tebesir'], 2),
        fill('texte', ['tebesir', 'pol'], 1),
        fill('tebesir', ['xwendekar', 'texte'], 0),
        intro('nexse', 'barin'),
        intro('mase', 'ciyager'),
        intro('kursi', 'barin'),
        pict('mase', ['kursi', 'nexse'], 2),
        intro('zeliqok', 'ciyager'),
        intro('zengil', 'barin'),
        fill('nexse', ['mase', 'kursi'], 1),
        fill('mase', ['kursi', 'zengil'], 0),
        fill('kursi', ['nexse', 'mase'], 2),
        fill('zeliqok', ['zengil', 'tebesir'], 1),
        fill('zengil', ['zeliqok', 'pol'], 0),
        match('pol', 'texte', 'tebesir', 'nexse', 'mase'),
        order('texte', ['kursîyê', 'dixwe']),
        order('kursi', ['maseyê', 'dide']),
        build('xwendekar', ['pol']),
        match('kursi', 'xwendekar', 'zeliqok', 'zengil', 'cente')
      ]
    },
    {
      id: 'jiyana-8',
      title: 'Ez Barînê dibînim',
      icon: '🔤',
      exercises: [
        { ...intro('barine', 'delal'), asker: 'ciyager' },
        intro('nani', 'barin'),
        fill('barine', ['nani', 'hevalan'], 0),
        fill('nani', ['seve', 'barine'], 1),
        intro('hevalan', 'ciyager'),
        intro('seve', 'barin'),
        fill('hevalan', ['zarokan', 'gosti'], 2),
        fill('seve', ['nani', 'gosti'], 0),
        intro('gosti', 'ciyager'),
        intro('zarokan', 'barin'),
        fill('gosti', ['seve', 'zarokan'], 1),
        fill('zarokan', ['hevalan', 'barine'], 2),
        order('barine', ['Barîn', 'dixwim']),
        order('nani', ['nan', 'dibîne']),
        order('hevalan', ['heval', 'naxwe']),
        match('barine', 'nani', 'hevalan', 'seve', 'zarokan'),
        order('gosti', ['goşt', 'dixwe']),
        order('zarokan', ['zarok', 'dixwe'])
      ]
    },
    {
      id: 'jiyana-9',
      title: 'Rojên hefteyê',
      icon: '📅',
      typed: [{ after: 22, mode: 'word', word: 'iro' }],
      exercises: [
        intro('dusem', 'barin'),
        intro('sesem', 'ciyager'),
        intro('carsem', 'barin'),
        tr('ku-x', 'dusem', ['sesem', 'carsem'], 1),
        fill('dusem', ['sesem', 'carsem'], 0),
        fill('sesem', ['carsem', 'dusem'], 2),
        fill('carsem', ['dusem', 'pencsem'], 1),
        intro('pencsem', 'ciyager'),
        intro('ini', 'barin'),
        intro('semi', 'barin'),
        intro('yeksem', 'barin'),
        fill('pencsem', ['ini', 'semi'], 0),
        fill('ini', ['semi', 'pencsem'], 2),
        fill('semi', ['yeksem', 'ini'], 1),
        fill('yeksem', ['semi', 'dusem'], 0),
        match('dusem', 'sesem', 'carsem', 'pencsem', 'ini'),
        intro('iro', 'ciyager'),
        intro('sibe', 'barin'),
        intro('duh', 'ciyager'),
        fill('iro', ['sibe', 'duh'], 2),
        fill('sibe', ['duh', 'iro'], 1),
        fill('duh', ['iro', 'sibe'], 0),
        tr('x-ku', 'ini', ['semi', 'yeksem', 'pencsem'], 3),
        order('dusem', ['çarşem', 'bû']),
        build('pencsem', ['du']),
        match('semi', 'yeksem', 'iro', 'sibe', 'duh')
      ]
    },
    {
      id: 'jiyana-10',
      title: 'Danên rojê',
      icon: '🌗',
      exercises: [
        intro('sibeh', 'barin', 'morning'),
        intro('hefte', 'ciyager'),
        intro('meh', 'barin'),
        intro('sal', 'ciyager'),
        fill('sibeh', ['hefte', 'meh'], 0),
        fill('hefte', ['meh', 'sal'], 2),
        fill('meh', ['sal', 'hefte'], 1),
        fill('sal', ['hefte', 'sibeh'], 0),
        intro('berbang', 'barin', 'morning'),
        intro('beyani', 'ciyager', 'morning'),
        intro('nivro', 'barin'),
        tr('ku-x', 'nivro', ['berbang', 'beyani'], 2),
        intro('berevar', 'ciyager', 'evening'),
        intro('evar', 'barin', 'evening'),
        intro('sev', 'ciyager', 'night'),
        tr('ku-x', 'sev', ['evar', 'berevar'], 1),
        fill('berbang', ['beyani', 'sev'], 1),
        fill('beyani', ['nivro', 'berbang'], 2),
        fill('nivro', ['evar', 'beyani'], 0),
        fill('berevar', ['berbang', 'evar'], 1),
        fill('evar', ['sev', 'nivro'], 2),
        fill('sev', ['evar', 'sal'], 0),
        match('berbang', 'beyani', 'nivro', 'berevar', 'evar', 'sev'),
        order('evar', ['şev', 'dixwim']),
        build('berevar', ['bang']),
        match('sibeh', 'hefte', 'meh', 'sal', 'sev')
      ]
    },
    {
      id: 'jiyana-11',
      title: 'Bihar û havîn',
      icon: '🌸',
      typed: [{ after: 19, mode: 'blank', word: 'havin' }],
      exercises: [
        intro('bihar', 'barin'),
        intro('adar', 'ciyager'),
        intro('nisan', 'barin'),
        intro('gulan', 'ciyager'),
        tr('ku-x', 'adar', ['nisan', 'gulan'], 1),
        fill('bihar', ['havin', 'adar'], 0),
        fill('adar', ['gulan', 'nisan'], 2),
        fill('nisan', ['adar', 'gulan'], 1),
        fill('gulan', ['nisan', 'bihar'], 0),
        intro('havin', 'barin'),
        intro('pusper', 'ciyager'),
        intro('tirmeh', 'barin'),
        intro('tebax', 'ciyager'),
        tr('ku-x', 'tebax', ['pusper', 'tirmeh'], 2),
        fill('havin', ['bihar', 'tebax'], 1),
        fill('pusper', ['tirmeh', 'tebax'], 0),
        fill('tirmeh', ['tebax', 'pusper'], 2),
        fill('tebax', ['pusper', 'havin'], 1),
        match('bihar', 'adar', 'nisan', 'gulan', 'havin'),
        order('adar', ['Gulanê', 'hene']),
        tr('x-ku', 'pusper', ['tirmeh', 'gulan', 'tebax'], 2),
        match('havin', 'pusper', 'tirmeh', 'tebax', 'nisan')
      ]
    },
    {
      id: 'jiyana-12',
      title: 'Payîz û zivistan',
      icon: '❄️',
      exercises: [
        intro('payiz', 'barin'),
        intro('ilon', 'ciyager'),
        intro('cotmeh', 'barin'),
        intro('mijdar', 'ciyager'),
        tr('ku-x', 'ilon', ['cotmeh', 'mijdar'], 2),
        fill('payiz', ['zivistan', 'ilon'], 0),
        fill('ilon', ['mijdar', 'cotmeh'], 1),
        fill('cotmeh', ['ilon', 'mijdar'], 2),
        fill('mijdar', ['cotmeh', 'payiz'], 1),
        intro('zivistan', 'barin'),
        intro('berfanbar', 'ciyager'),
        intro('rebendan', 'barin'),
        intro('sibat', 'ciyager'),
        tr('ku-x', 'rebendan', ['sibat', 'berfanbar'], 0),
        fill('zivistan', ['payiz', 'havin'], 2),
        fill('berfanbar', ['rebendan', 'sibat'], 0),
        fill('rebendan', ['sibat', 'berfanbar'], 1),
        fill('sibat', ['berfanbar', 'rebendan'], 2),
        match('payiz', 'ilon', 'cotmeh', 'mijdar', 'zivistan'),
        order('zivistan', ['havînê', 'baran']),
        tr('x-ku', 'mijdar', ['ilon', 'cotmeh', 'berfanbar'], 1),
        // Çar demsal
        match('bihar', 'havin', 'payiz', 'zivistan'),
        match('berfanbar', 'rebendan', 'sibat', 'adar', 'tebax')
      ]
    },
    {
      id: 'jiyana-13',
      title: 'Saet çend e?',
      icon: '🕰️',
      typed: [{ after: 24, mode: 'word', word: 'niv' }],
      exercises: [
        intro('cend', 'ciyager'),
        intro('niv', 'barin'),
        intro('caryek', 'ciyager'),
        intro('kem', 'barin'),
        fill('cend', ['niv', 'kem'], 1),
        fill('niv', ['caryek', 'cend'], 0),
        fill('caryek', ['kem', 'niv'], 2),
        fill('kem', ['niv', 'caryek'], 1),
        intro('heftan', 'ciyager', 'morning'),
        intro('dozdehan', 'ciyager'),
        intro('deqe', 'barin'),
        fill('heftan', ['dozdehan', 'deqe'], 0),
        fill('dozdehan', ['heftan', 'deqe'], 2),
        fill('deqe', ['caryek', 'heftan'], 1),
        intro('dereng', 'ciyager'),
        intro('zu', 'barin', 'morning'),
        fill('dereng', ['zu', 'kem'], 0),
        fill('zu', ['dereng', 'niv'], 2),
        tr('ku-x', 'dereng', ['zu', 'deqe'], 1),
        match('niv', 'caryek', 'kem', 'deqe', 'cend'),
        order('niv', ['çaryek', 'kêm']),
        order('kem', ['nîv', 'heftan']),
        order('heftan', ['dozdehan', 'dixwim']),
        build('dozdehan', ['hef']),
        match('heftan', 'dozdehan', 'dereng', 'zu', 'deqe')
      ]
    },
    {
      id: 'jiyana-14',
      title: 'Li rawestgehê',
      icon: '🎬',
      exercises: [
        // Diyaloga ji bo anîmasyonê: rêz yek bi yek tên.
        { type: 'story', scene: STORY_SCENE, lines: STORY },
        // Pirsên têgihiştinê: bersiva rast rêzeke diyalogê ye.
        ask(0, 'Beyanîbaş! Saet heft û nîv e.', [
          'Beyanîbaş! Saet heft û nîv e.',
          'Ez jî diçim zanîngehê. Dersên min saet di heştan de dest pê dikin.',
          'Belê, ez têm. Hewa pir sar e, ne wisa?'
        ]),
        ask(2, 'Ez saet di şeşan de radibim. Serçavên xwe dişom û taştê dixwim. Lê tu?', [
          'Belê, zivistan e. Va ye, otobûs tê!',
          'Ez saet di şeşan de radibim. Serçavên xwe dişom û taştê dixwim. Lê tu?',
          'Beyanîbaş! Saet heft û nîv e.'
        ]),
        ask(6, 'Ez diçim zanîngehê. Dersên min heta saet pêncan in. Tu?', [
          'Rojîn jî taştê naxwe. Ew tenê şîr vedixwe.',
          'Beyanîbaş! Saet heft û nîv e.',
          'Ez diçim zanîngehê. Dersên min heta saet pêncan in. Tu?'
        ]),
        { type: 'order', word: 'nacim', text: 'Ez taştê naxwim, tenê çayê vedixwim.', t: 'd5b', extra: ['dixwim', 'şîr'] },
        ask(9, 'Belê, ez têm. Hewa pir sar e, ne wisa?', [
          'Belê, ez têm. Hewa pir sar e, ne wisa?',
          'Ez diçim zanîngehê. Dersên min heta saet pêncan in. Tu?',
          'Rojîn jî taştê naxwe. Ew tenê şîr vedixwe.'
        ]),
        ask(10, 'Belê, zivistan e. Va ye, otobûs tê!', [
          'Ez saet di şeşan de radibim. Serçavên xwe dişom û taştê dixwim. Lê tu?',
          'Belê, zivistan e. Va ye, otobûs tê!',
          'Ez diçim zanîngehê. Dersên min heta saet pêncan in. Tu?'
        ]),
        { type: 'order', word: 'niv', text: 'Saet heft û nîv e.', t: 'd2b', extra: ['çaryek', 'şeşan'] }
      ]
    },
    {
      id: 'jiyana-15',
      title: 'Dubarekirin',
      icon: '⭐',
      typed: [{ after: 6, mode: 'word', word: 'sev' }],
      exercises: [
        match('bun', 'hebun', 'cun', 'xwestin', 'vexwarin'),
        fill('dixwe', ['vedixwe', 'dicin'], 1),
        fill('naye', ['te', 'nacim'], 2),
        pict('cente', ['penus', 'maqes'], 0),
        fill('seve', ['nani', 'barine'], 1),
        tr('x-ku', 'carsem', ['dusem', 'sesem', 'ini'], 2),
        fill('evar', ['berbang', 'nivro'], 0),
        match('bihar', 'havin', 'payiz', 'zivistan', 'adar'),
        fill('caryek', ['niv', 'kem'], 2),
        order('vexwarin', ['dibêjî', 'dizanim']),
        tr('ku-x', 'dinere', ['dixwine', 'dinivise'], 1),
        match('pol', 'texte', 'xwendekar', 'zengil', 'kursi'),
        fill('rebendan', ['sibat', 'berfanbar'], 0),
        order('ranabe', ['radibe', 'duşemê']),
        match('iro', 'sibe', 'duh', 'hefte', 'meh')
      ]
    }
  ]
};

// Hevokên zêde (2026-12-24; bkz. ./jiyana.more.js û ./moreKit.js): ji bo her peyvê pirsek û
// hevokeke neyînî, di danasînê de û di sê rahênanên li dawîya her dersê de.
addMoreTexts(text, MORE, MORE_I18N);
applyMore(jiyana, MORE);

export default jiyana;
