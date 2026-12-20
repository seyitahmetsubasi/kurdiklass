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
  letterKey,
  setAudioMap
} from '../../src/learnPath/audio';
import { audioFileSlug, extForMime } from '../../src/admin/LessonAudioAdmin';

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
    expect(byId.silavdan.map((i) => i.text)).toEqual(['Beyanîbaş', 'Rojbaş', 'Êvarbaş', 'Şevbaş']);
  });

  test('hevoka bi valahî bi bersivê tê tomarkirin', () => {
    const texts = byId.hevnasin.map((i) => i.text);
    expect(texts).toContain('Ez baş im, spas.');
    expect(texts).toContain('Ev pênûs sor e.');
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
