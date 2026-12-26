// Dengên dersan: mifte, lîsteya tomarkirinê û navê pelan.
import { describe, expect, test } from 'vitest';
import units from '../../src/learnPath/units';
import { localizeUnit } from '../../src/learnPath/i18n';
import {
  audioKey,
  audioUrlFor,
  collectUnitAudioItems,
  countAudioItems,
  fillBlank,
  itemVoice,
  letterKey,
  audioSource,
  dropAudioKey,
  isSpotKey,
  optionPart,
  putAudioRow,
  setAudioMap,
  spotKey,
  spotVoice
} from '../../src/learnPath/audio';
import { exerciseSpot } from '../../src/learnPath/i18n';
import CHARACTERS from '../../src/learnPath/characters';
import { audioFileSlug, extForMime } from '../../src/admin/audioFile';
import SILAVDAN_MORE_DATA, { EXTRA as SILAVDAN_EXTRA } from '../../src/learnPath/units/silavdan.more';
import SCENES from '../../src/learnPath/scenes';

// Nivîsên diyalogên destpêka dersan (2026-12-26, bkz. scenes.js).
const SCENE_TEXTS = new Set(Object.values(SCENES).flatMap((ls) => ls.map((l) => l.text)));

// Hevokên zêde yên Silavdan (2026-12-24): pirs, neyînî û axaftinên kurt (Silav, Bi xatirê te, Oxir be).
const SILAVDAN_MORE = new Set([
  ...Object.values(SILAVDAN_MORE_DATA).flatMap((m) => [m[0], m[3]]),
  ...SILAVDAN_EXTRA.flatMap((x) => [x.ask[1], x.answer, ...(x.wrong || [])])
]);

describe('audioKey', () => {
  test('xalbendî û tîpên mezin ferq nakin', () => {
    expect(audioKey('Beyanîbaş!')).toBe(audioKey('beyanîbaş'));
    expect(audioKey('  Ez baş im,  spas. ')).toBe('ez baş im spas');
  });
  test('tîp mifteyeke cuda ne', () => {
    expect(letterKey('A')).not.toBe(audioKey('A'));
  });
  test('valahî tê dagirtin', () => {
    expect(fillBlank('Ez ___ im, spas.', 'baş')).toBe('Ez baş im, spas.');
  });
});

describe('collectUnitAudioItems', () => {
  const byId = Object.fromEntries(units.map((u) => [u.id, collectUnitAudioItems(localizeUnit(u, 'KU'))]));

  test('her yekîne peyv û hevokên xwe hene, bê dubare', () => {
    for (const items of Object.values(byId)) {
      expect(items.length).toBeGreaterThan(0);
      expect(new Set(items.map((i) => i.key)).size).toBe(items.length);
      items.forEach((i) => expect(i.text).not.toMatch(/_{2,}/));
    }
  });

  test('hemû peyvên yekîneyê di lîsteyê de ne', () => {
    for (const u of units) {
      const keys = new Set(byId[u.id].map((i) => i.key));
      u.words.forEach((w) => expect(keys.has(audioKey(w.ku))).toBe(true));
    }
  });

  test('Alfabe: 31 tîp û 31 peyv', () => {
    const c = countAudioItems(byId.alfabe);
    expect(c.letter).toBe(31);
    expect(c.word).toBe(31);
  });

  test('wateyên Kurmancî (KU) nayên tomarkirin', () => {
    expect(byId.silavdan.map((i) => i.text).filter((t) => !SILAVDAN_MORE.has(t) && !SCENE_TEXTS.has(t))).toEqual(['Beyanîbaş', 'Rojbaş', 'Êvarbaş', 'Şevbaş']);
  });

  test('hevoka bi valahî bi bersivê tê tomarkirin', () => {
    const texts = byId.hevnasin.map((i) => i.text);
    expect(texts).toContain('Ez baş im, spas.');
    expect(texts).toContain('Ev pênûs sor e.');
  });
});

describe('dengê tomarkirinê: -m- / -n- / -nêtar-', () => {
  const byId = Object.fromEntries(units.map((u) => [u.id, collectUnitAudioItems(localizeUnit(u, 'KU'))]));
  const find = (unitId, text) => byId[unitId].find((i) => i.text === text);

  test('her karakter zayendek heye', () => {
    expect(CHARACTERS.barin.gender).toBe('f');
    expect(CHARACTERS.ciyager.gender).toBe('m');
    expect(CHARACTERS.ogretmen.gender).toBe('f');
    expect(CHARACTERS.roza.gender).toBe('f');
    expect(CHARACTERS.nine.gender).toBe('f');
  });

  test('rêza jinê -m-, rêza mêr -n-', () => {
    expect(itemVoice(find('hevnasin', 'Navê min Barîn e.'))).toMatchObject({ voice: 'm', mark: '-m-' });
    expect(itemVoice(find('hevnasin', 'Ez îro kêfxweş im.'))).toMatchObject({ voice: 'n', mark: '-n-' });
    expect(itemVoice(find('alfabe', 'Ev ferheng e.')).voice).toBe('m'); // Mamoste
  });

  test('bê axêver -nêtar-', () => {
    const tip = byId.alfabe.find((i) => i.kind === 'letter');
    expect(itemVoice(tip)).toMatchObject({ voice: 'netar', mark: '-nêtar-', mixed: false });
  });

  test('jin û mêr heman rêzê dibêjin: -nêtar-', () => {
    const v = itemVoice(find('silavdan', 'Beyanîbaş'));
    expect(v.voice).toBe('netar');
    expect(v.mixed).toBe(true);
    // Şevbaş: Barîn û Dapîr, herdu jin.
    expect(itemVoice(find('silavdan', 'Şevbaş')).voice).toBe('m');
  });

  test('axêverê rêzê ji avatara kêlekê girîngtir e', () => {
    expect(itemVoice({ speakers: ['ciyager'], shown: ['barin'] }).voice).toBe('n');
    expect(itemVoice({ speakers: [], shown: ['barin'] }).voice).toBe('m');
    expect(itemVoice({ speakers: ['kesek'], shown: [] }).voice).toBe('netar');
  });

  test('hejmar li hev dikin', () => {
    for (const items of Object.values(byId)) {
      const c = countAudioItems(items);
      expect(c.m + c.n + c.netar).toBe(c.total);
    }
  });
});

describe('audioUrlFor', () => {
  test('tenê nivîsa bi tomar url distîne', () => {
    setAudioMap([{ key: audioKey('Rojbaş'), url: 'https://example.com/a.m4a' }]);
    expect(audioUrlFor('Rojbaş!')).toBe('https://example.com/a.m4a');
    expect(audioUrlFor('Şevbaş')).toBeNull();
    setAudioMap([]);
  });
});

describe('pelên dengê', () => {
  test('nav û dirêjahî', () => {
    expect(audioFileSlug('Ez ji Semsûrê me. Tu çawa yî?')).toBe('ez-ji-semsure-me-tu-cawa-yi');
    expect(audioFileSlug('!!!')).toBe('deng');
    expect(extForMime('audio/mp4;codecs=mp4a.40.2')).toBe('m4a');
    expect(extForMime('audio/webm;codecs=opus')).toBe('webm');
  });
});

describe('dengê cihekî (tenê li vî cihî)', () => {
  const byId = Object.fromEntries(units.map((u) => [u.id, collectUnitAudioItems(localizeUnit(u, 'KU'))]));
  const beyani = byId.silavdan.find((i) => i.key === 'beyanîbaş');

  test('mifteya cihê ji yekîne, ders, rahênan û beşê ye', () => {
    expect(exerciseSpot('silavdan', 'silavdan-1', 0)).toBe('silavdan.silavdan-1.0');
    expect(spotKey('silavdan.silavdan-1.0', 'line1')).toBe('yer:silavdan.silavdan-1.0.line1');
    expect(spotKey(null, 'line1')).toBeNull();
    expect(optionPart('Beyanîbaş!')).toBe('opt:beyanîbaş');
    expect(optionPart('A', { letter: true })).toBe(`opt:${letterKey('A')}`);
    expect(isSpotKey('yer:a.b.0.word')).toBe(true);
    expect(isSpotKey('beyanîbaş')).toBe(false);
  });

  test('her rahênana lokalîzekirî cihê xwe heye, bê dubare', () => {
    for (const u of units) {
      const local = localizeUnit(u, 'KU');
      const seen = new Set();
      local.lessons.forEach((l) =>
        l.exercises.forEach((ex) => {
          expect(ex.spot).toMatch(new RegExp(`^${u.id}\\.${l.id}\\.(t|s)?\\d+$`));
          expect(seen.has(ex.spot)).toBe(false);
          seen.add(ex.spot);
        })
      );
    }
  });

  test('Beyanîbaş: rêza Barîn û ya Çiyager du cihên cuda ne', () => {
    const barin = beyani.spots.find((sp) => sp.key === 'yer:silavdan.silavdan-1.0.line0');
    const ciyager = beyani.spots.find((sp) => sp.key === 'yer:silavdan.silavdan-1.0.line1');
    expect(barin.who).toBe('barin');
    expect(ciyager.who).toBe('ciyager');
    expect(spotVoice(barin).voice).toBe('m');
    expect(spotVoice(ciyager).voice).toBe('n');
    expect(new Set(beyani.spots.map((sp) => sp.key)).size).toBe(beyani.spots.length);
  });

  test('lîsteya hevpar naguhere: her nivîs carekê, Silavdan 4 peyv', () => {
    expect(byId.silavdan.map((i) => i.text).filter((t) => !SILAVDAN_MORE.has(t) && !SCENE_TEXTS.has(t))).toEqual(['Beyanîbaş', 'Rojbaş', 'Êvarbaş', 'Şevbaş']);
    const total = Object.values(byId).reduce((n, items) => n + items.length, 0);
    // 301 heta Malbatê; Jiyana rojane (UNÎTE 4) 451 nivîsên nû zêde dike
    // (233 + 218 hevokên zêde: pirs û neyînî ji bo her peyvê);
    // Hobî 116, Hêvî û daxwaz 130, Pêdivî 176 (UNÎTE 5–7).
    // Hevokên zêde yên unîteyên din (2026-12-24, moreKit): 442 nivîsên nû.
    // Hevnasîn (2026-12-25): rêza Çiyager a naskirinê bû ya Delalê, hejmar wek xwe ye.
    // Rastnivîs (2026-12-25): "î" berî "y" dimîne (kursîyê…), 3 nivîs bûn yek.
    // Peyva "qelem" derket, her tim "pênûs" (2026-12-26): 4 nivîs kêm bûn.
    // Diyalogên destpêka dersan (2026-12-26, 80 ders): 460 nivîsên nû.
    // UNÎTE 8 Lêvegerîn (2026-12-26): 128 nivîsên nû.
    expect(total).toBe(2197);
  });

  test('dengê cihê tenê li wî cihî lê dide; cihên din dengê hevpar lê didin', () => {
    const own = 'yer:silavdan.silavdan-1.0.line1';
    const other = 'yer:silavdan.silavdan-1.0.line0';
    setAudioMap([
      { key: 'beyanîbaş', url: 'https://example.com/jin.m4a', text: 'Beyanîbaş' },
      { key: own, url: 'https://example.com/mer.m4a', text: 'Beyanîbaş!' }
    ]);
    expect(audioUrlFor('Beyanîbaş!', { spot: own })).toBe('https://example.com/mer.m4a');
    expect(audioUrlFor('Beyanîbaş!', { spot: other })).toBe('https://example.com/jin.m4a');
    expect(audioUrlFor('Beyanîbaş')).toBe('https://example.com/jin.m4a');
    expect(audioSource('Beyanîbaş!', { spot: own })).toBe('spot');
    expect(audioSource('Beyanîbaş!', { spot: other })).toBe('shared');
    expect(audioSource('Şevbaş', { spot: other })).toBeNull();

    putAudioRow({ key: other, url: 'https://example.com/jin2.m4a', text: 'Beyanîbaş!' });
    expect(audioUrlFor('Beyanîbaş!', { spot: other })).toBe('https://example.com/jin2.m4a');
    expect(audioUrlFor('Beyanîbaş!', { spot: own })).toBe('https://example.com/mer.m4a');
    dropAudioKey(other);
    expect(audioUrlFor('Beyanîbaş!', { spot: other })).toBe('https://example.com/jin.m4a');
    setAudioMap([]);
  });
});
