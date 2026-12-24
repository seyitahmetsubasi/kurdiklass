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

// Nav û karên malbata Barînê (pelê "Karê wan" ê Seyit Ahmet, 2026-12-23): Barîn bijîşk,
// Çiyager mamoste, Rojîn karker, Roza stranbêj … Hevokên vê unîteyê li gorî wan in.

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
  sev: '/silavdan/night.webp'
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
  ['dixwe', 'dixwe', ['di', 'xwe'], '🍳', 'Çiyager taştê ___.'],
  ['vedixwe', 'vedixwe', ['ve', 'di', 'xwe'], '🍵', 'Dapîr her sibeh çayê ___.'],
  ['dicin', 'diçin', ['di', 'çin'], '🛍️', 'Barîn û Rojîn bi hev re ___ sûkê.'],
  ['te', 'tê', ['tê'], '🏠', 'Çiyager êvarê ji kar ___ malê.'],
  // Tabloyê: "Bavê min li nexweşxaneyê ___." Li gorî karên malbatê yên Seyit Ahmet
  // (2026-12-23: bav Emîn ajokar e, Barîn bijîşk e) bû "Barîn".
  ['dixebite', 'dixebite', ['di', 'xe', 'bi', 'te'], '🩺', 'Barîn li nexweşxaneyê ___.'],
  ['dixwine', 'dixwîne', ['di', 'xwî', 'ne'], '📖', 'Rojîn pirtûkê ___.'],
  ['dinivise', 'dinivîse', ['di', 'ni', 'vî', 'se'], '✍️', 'Roza nameyekê ___.'],
  ['dinere', 'dinêre', ['di', 'nê', 're'], '👀', 'Rojîn li wêneyan ___.'],
  ['temase', 'temaşe dikin', ['temaşe', 'dikin'], '📺', 'Em êvarê li televîzyonê ___.'],
  ['diaxive', 'diaxive', ['di', 'a', 'xi', 've'], '💬', 'Mamoste bi kurdî ___.'],
  ['dilizin', 'dilîzin', ['di', 'lî', 'zin'], '⚽', 'Zarok li hewşê ___.'],
  ['dipeje', 'dipêje', ['di', 'pê', 'je'], '🍞', 'Dayik nan ___.'],
  ['dikire', 'dikire', ['di', 'ki', 're'], '🛒', 'Barîn ji dikanê nan ___.'],
  ['dide', 'dide', ['di', 'de'], '🤲', 'Mamoste pirtûkê ___ Rojînê.'],
  ['vedike', 'vedike', ['ve', 'di', 'ke'], '🚪', 'Çiyager derî ___.'],
  ['dimese', 'dimeşe', ['di', 'me', 'şe'], '🌳', 'Dapîr li parkê ___.'],
  ['dibeje', 'dibêje', ['di', 'bê', 'je'], '🌙', 'Barîn ji Rojînê re "şevbaş" ___.'],
  ['cedike', 'çêdike', ['çê', 'di', 'ke'], '📝', 'Rojîn spartekên xwe ___.'],
  ['rudine', 'rûdine', ['rû', 'di', 'ne'], '🪑', 'Mamoste li ser kursiyê ___.'],
  ['radikevim', 'radikevim', ['ra', 'di', 'ke', 'vim'], '🛏️', 'Ez her şev saet di yazdehan de ___.'],
  // Dema niha (neyînî)
  ['nacim', 'naçim', ['na', 'çim'], '🤒', 'Ez îro ___ ser kar, ez nexweş im.'],
  ['venaxwe', 'venaxwe', ['ve', 'na', 'xwe'], '☕', 'Dapîr qehweyê ___, ew tenê çayê vedixwe.'],
  ['naxebitin', 'naxebitin', ['na', 'xe', 'bi', 'tin'], '🛋️', 'Em roja yekşemê ___.'],
  ['naye', 'nayê', ['na', 'yê'], '🪑', 'Roza îro ___ dersê, ew nexweş e.'],
  ['naxwine', 'naxwîne', ['na', 'xwî', 'ne'], '📰', 'Çiyager rojnameyê ___.'],
  ['nabine', 'nabîne', ['na', 'bî', 'ne'], '👓', 'Dapîr bê berçavkan baş ___.'],
  ['ranabe', 'ranabe', ['ra', 'na', 'be'], '😴', 'Rojîn roja yekşemê zû ___.'],
  // Li dibistanê (amûrên dibistanê)
  ['penus', 'pênûs', ['pê', 'nûs'], '🖊️', 'Ez bi ___ê dinivîsim.'],
  ['qelem', 'qelem', ['qe', 'lem'], '✏️', 'Rojîn bi ___ê wêneyekî dikişîne.'],
  ['lenusk', 'lênûsk', ['lê', 'nûsk'], '📓', 'Navê xwe li ser ___ê binivîse.'],
  ['pirtuk', 'pirtûk', ['pir', 'tûk'], '📕', '___a min di çenteyê min de ye.'],
  ['cente', 'çente', ['çen', 'te'], '🎒', '___ê min giran e.'],
  ['jebir', 'jêbir', ['jê', 'bir'], '🧽', 'Li ser maseyê ___ek heye.'],
  ['rastkes', 'rastkêş', ['rast', 'kêş'], '📏', 'Di çenteyê min de ___ek heye.'],
  ['qelemtiras', 'qelemtiraş', ['qe', 'lem', 'ti', 'raş'], '🔪', 'Qelema min kor e, ___ li ku ye?'],
  ['kaxez', 'kaxez', ['ka', 'xez'], '📄', 'Ji kerema xwe pelek ___ bide min.'],
  ['maqes', 'maqes', ['ma', 'qes'], '✂️', 'Barîn kaxezê bi ___ê dibire.'],
  ['zeliqok', 'zeliqok', ['ze', 'li', 'qok'], '🧴', '___ li ser maseyê ye.'],
  ['texte', 'texte', ['tex', 'te'], '🟩', 'Mamoste li ser ___yê dinivîse.'],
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
  ['carsem', 'çarşem', ['çar', 'şem'], '📅', 'Roja ___ê dersa me ya kurdî heye.'],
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
  ['berevar', 'berêvar', ['ber', 'ê', 'var'], '🌇', 'Di ___ê de Barîn ji kar tê malê.'],
  ['evar', 'êvar', ['ê', 'var'], '🌆', '___ê em şîvê dixwin.'],
  ['sev', 'şev', ['şev'], '🌙', 'Bi ___ stêrk xuya dikin.'],
  // Demsal û navên mehan
  ['bihar', 'bihar', ['bi', 'har'], '🌸', 'Di ___ê de kulîlk vedibin.'],
  ['adar', 'Adar', ['A', 'dar'], '🔥', 'Newroz di meha ___ê de ye.'],
  ['nisan', 'Nîsan', ['Nî', 'san'], '🌧️', 'Di meha ___ê de baran zêde dibare.'],
  ['gulan', 'Gulan', ['Gu', 'lan'], '🌹', 'Di meha ___ê de gul vedibin.'],
  ['havin', 'havîn', ['ha', 'vîn'], '🏖️', 'Di ___ê de hewa pir germ e.'],
  ['pusper', 'Pûşper', ['Pûş', 'per'], '📅', '___ meha şeşem a salê ye.'],
  ['tirmeh', 'Tîrmeh', ['Tîr', 'meh'], '🏫', 'Di meha ___ê de dibistan girtî ne.'],
  ['tebax', 'Tebax', ['Te', 'bax'], '🌊', 'Di meha ___ê de em diçin deryayê.'],
  ['payiz', 'payîz', ['pa', 'yîz'], '🍂', 'Di ___ê de pel zer dibin.'],
  ['ilon', 'Îlon', ['Î', 'lon'], '🎒', 'Di meha ___ê de dibistan vedibin.'],
  ['cotmeh', 'Cotmeh', ['Cot', 'meh'], '🌾', 'Di meha ___ê de cotkar genim diçînin.'],
  ['mijdar', 'Mijdar', ['Mij', 'dar'], '☁️', 'Di meha ___ê de hewa sar dibe.'],
  ['zivistan', 'zivistan', ['zi', 'vis', 'tan'], '❄️', 'Di ___ê de berf dibare.'],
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
  ['zu', 'zû', ['zû'], '🌅', 'Rojîn her roj ___ radibe.']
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
  { who: 'barin', text: 'Ez diçim nexweşxaneyê. Ez heta saet pêncan dixebitim. Tu?', t: 'd8' },
  { who: 'ciyager', text: 'Ez diçim dibistanê. Dersên min saet di heştan de dest pê dikin.', t: 'd9' },
  { who: 'barin', text: 'Êvarê tu têyî kursa kurdî?', t: 'd10' },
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
        intro('dixwe', 'barin', 'morning'),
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
        intro('dikire', 'barin'),
        intro('dide', 'ciyager'),
        intro('vedike', 'barin'),
        tr('ku-x', 'vedike', ['dikire', 'dide'], 1),
        fill('dikire', ['dide', 'vedike'], 0),
        fill('dide', ['vedike', 'dikire'], 2),
        fill('vedike', ['dikire', 'dide'], 1),
        intro('dimese', 'ciyager'),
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
        order('naxebitin', ['dixebitin', 'şemiyê']),
        order('nacim', ['diçim', 'baş']),
        match('naxwine', 'nabine', 'dixwine', 'vedixwe')
      ]
    },
    {
      id: 'jiyana-6',
      title: 'Amûrên dibistanê',
      icon: '🎒',
      exercises: [
        intro('penus', 'barin'),
        intro('qelem', 'ciyager'),
        pict('qelem', ['penus', 'lenusk'], 1),
        intro('lenusk', 'barin'),
        intro('pirtuk', 'ciyager'),
        intro('cente', 'barin'),
        pict('cente', ['pirtuk', 'qelem'], 2),
        fill('penus', ['qelem', 'lenusk'], 0),
        fill('lenusk', ['pirtuk', 'penus'], 1),
        fill('pirtuk', ['cente', 'lenusk'], 2),
        fill('cente', ['qelem', 'pirtuk'], 0),
        fill('qelem', ['penus', 'cente'], 1),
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
        match('penus', 'qelem', 'lenusk', 'cente', 'jebir'),
        order('penus', ['qelemê', 'dixwim']),
        build('qelemtiras', ['pê']),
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
        order('texte', ['kursiyê', 'dixwe']),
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
        intro('barine', 'ciyager'),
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
        intro('semi', 'ciyager'),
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
        intro('heftan', 'barin', 'morning'),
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
          'Ez diçim dibistanê. Dersên min saet di heştan de dest pê dikin.',
          'Belê, ez têm. Hewa pir sar e, ne wisa?'
        ]),
        ask(2, 'Ez saet di şeşan de radibim. Serçavên xwe dişom û taştê dixwim. Lê tu?', [
          'Belê, zivistan e. Va ye, otobûs tê!',
          'Ez saet di şeşan de radibim. Serçavên xwe dişom û taştê dixwim. Lê tu?',
          'Beyanîbaş! Saet heft û nîv e.'
        ]),
        ask(6, 'Ez diçim nexweşxaneyê. Ez heta saet pêncan dixebitim. Tu?', [
          'Rojîn jî taştê naxwe. Ew tenê şîr vedixwe.',
          'Beyanîbaş! Saet heft û nîv e.',
          'Ez diçim nexweşxaneyê. Ez heta saet pêncan dixebitim. Tu?'
        ]),
        { type: 'order', word: 'nacim', text: 'Ez taştê naxwim, tenê çayê vedixwim.', t: 'd5b', extra: ['dixwim', 'şîr'] },
        ask(9, 'Belê, ez têm. Hewa pir sar e, ne wisa?', [
          'Belê, ez têm. Hewa pir sar e, ne wisa?',
          'Ez diçim nexweşxaneyê. Ez heta saet pêncan dixebitim. Tu?',
          'Rojîn jî taştê naxwe. Ew tenê şîr vedixwe.'
        ]),
        ask(10, 'Belê, zivistan e. Va ye, otobûs tê!', [
          'Ez saet di şeşan de radibim. Serçavên xwe dişom û taştê dixwim. Lê tu?',
          'Belê, zivistan e. Va ye, otobûs tê!',
          'Ez diçim nexweşxaneyê. Ez heta saet pêncan dixebitim. Tu?'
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

// Hevokên zêde (pêşdîtin, 2026-12-24; bkz. ./jiyana.more.js): ji bo her peyvê pirsek û
// hevokeke neyînî. (1) Di danasîna peyvê de du rêz tên zêdekirin: axaftvanê din dipirse,
// axaftvanê yekem bi neyînî bersiv dide. (2) Di dawiya her dersê de sê rahênan tên
// zêdekirin (tenê li dawiyê, da ku cih û dengên heyî yên rahênanan neguherin):
// du pirsên "bersiva rast hilbijêre" û rêzkirina hevokeke pirsê.
const MORE_Q = (id) => `zq_${id}`;
const MORE_N = (id) => `zn_${id}`;
const otherWho = (who) => (who === 'barin' ? 'ciyager' : 'barin');
const LANG_COL = { TR: [1, 4], EN: [2, 5] };
Object.entries(LANG_COL).forEach(([lang, [qi, ni]]) => {
  const T = text[lang];
  T.lines = { ...(T.lines || {}) };
  Object.entries(MORE).forEach(([id, m]) => {
    T.lines[MORE_Q(id)] = m[qi];
    T.lines[MORE_N(id)] = m[ni];
  });
});
Object.entries(MORE_I18N).forEach(([lang, rows]) => {
  const T = text[lang];
  T.lines = { ...(T.lines || {}) };
  Object.entries(rows).forEach(([id, [q, n]]) => {
    T.lines[MORE_Q(id)] = q;
    T.lines[MORE_N(id)] = n;
  });
});
const moreWords = (s) => s.replace(/[.,!?;:"“”]/g, '').split(/\s+/).filter(Boolean);
jiyana.lessons.forEach((lesson) => {
  const ids = [];
  const speaker = {};
  lesson.exercises.forEach((e) => {
    if (e.type !== 'intro' || !MORE[e.word]) return;
    const a = e.lines[0].who;
    const b = otherWho(a);
    speaker[e.word] = { a, b, scene: e.scene };
    ids.push(e.word);
    e.lines = [
      ...e.lines,
      { who: b, text: MORE[e.word][0], t: MORE_Q(e.word) },
      { who: a, text: MORE[e.word][3], t: MORE_N(e.word) }
    ];
  });
  if (ids.length < 3) return;
  const reply = (id, k) => {
    const { a, b, scene } = speaker[id];
    const answer = MORE[id][3];
    const others = ids.filter((x) => x !== id).map((x) => MORE[x][3]);
    const wrong = [others[k % others.length], others[(k + 2) % others.length]].filter((t, i, arr) => t !== answer && arr.indexOf(t) === i);
    return {
      type: 'dialogue',
      ask: 'reply',
      scene: { icon: scene.icon, tone: scene.tone, ...(scene.picture ? { picture: scene.picture } : {}) },
      lines: [{ who: b, text: MORE[id][0], t: MORE_Q(id) }, { who: a, blank: true }],
      answer,
      choices: rot([answer, ...wrong], k % 3)
    };
  };
  const first = ids[0];
  const last = ids[ids.length - 1];
  // Ji bo rêzkirinê: pirseke yek-hevokî, bê nîşana jêgirtinê, bi kêmî 3 peyvan.
  const orderable = ids.filter((x) => x !== first && x !== last && !/["“”]/.test(MORE[x][0]) && (MORE[x][0].match(/[.!?]/g) || []).length === 1 && moreWords(MORE[x][0]).length >= 3);
  const oid = orderable[Math.floor(orderable.length / 2)];
  lesson.exercises.push(reply(first, 0));
  if (oid) {
    const own = new Set(moreWords(MORE[oid][0]).map((w) => w.toLocaleLowerCase('tr')));
    const pool = ids
      .filter((x) => x !== oid)
      .flatMap((x) => moreWords(MORE[x][0]))
      .filter((w, i, arr) => w.length > 1 && !own.has(w.toLocaleLowerCase('tr')) && arr.indexOf(w) === i);
    lesson.exercises.push({ type: 'order', word: oid, text: MORE[oid][0], t: MORE_Q(oid), extra: [pool[0], pool[3] || pool[1]].filter(Boolean) });
  }
  lesson.exercises.push(reply(last, 1));
});

export default jiyana;
