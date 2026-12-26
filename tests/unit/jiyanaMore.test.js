// UNÎTE 4 Jiyana rojane: hevokên zêde (pirs + neyînî) ji bo her peyvê (pêşdîtin).
import { describe, expect, test } from 'vitest';
import units from '../../src/learnPath/units';
import MORE from '../../src/learnPath/units/jiyana.more';
import { localizeUnit } from '../../src/learnPath/i18n';

const unit = units.find((u) => u.id === 'jiyana');

describe('Jiyana rojane: hevokên zêde', () => {
  test('her peyv pirsek û hevokeke neyînî heye', () => {
    expect(Object.keys(MORE).sort()).toEqual(unit.words.map((w) => w.id).sort());
    Object.entries(MORE).forEach(([id, m]) => {
      expect(m, id).toHaveLength(6);
      expect(m[0], id).toMatch(/\?$/);
      expect(m[3], id).toMatch(/\b(na|ne|nizanim|tune)\b|\bna[a-zêîûçş]+|\bve?na|\bra?na|çêna|nayê|nabêjim/i);
      m.forEach((s, i) => expect(s, `${id} ${i}`).toBeTruthy());
    });
  });

  test('danasîna peyvê bû axaftineke sê rêzî; rêza yekem wek berê ye', () => {
    unit.lessons.flatMap((l) => l.exercises).filter((e) => e.type === 'intro').forEach((e) => {
      expect(e.lines, e.word).toHaveLength(3);
      expect(e.lines[1].text).toBe(MORE[e.word][0]);
      expect(e.lines[2].text).toBe(MORE[e.word][3]);
      expect(e.lines[1].who).not.toBe(e.lines[0].who);
      expect(e.lines[2].who).toBe(e.lines[0].who);
    });
  });

  test('rahênanên nû tenê li dawiya dersan in (cihên heyî naguherin)', () => {
    const first = unit.lessons[0].exercises;
    expect(first[0]).toMatchObject({ type: 'intro', word: 'bun' });
    expect(first[23]).toMatchObject({ type: 'match' });
    expect(first.slice(24).map((e) => e.type)).toEqual(['dialogue', 'order', 'dialogue']);
  });

  test('bi hemû 9 zimanan werger hene (ne wergera Îngilizî ya paşverû)', () => {
    const en = localizeUnit(unit, 'EN').lessons[1].exercises.filter((e) => e.type !== 'scene')[0].lines;
    ['TR', 'EN', 'DE', 'FR', 'IT', 'AR', 'FA', 'CKB', 'ZZA'].forEach((lang) => {
      const lu = localizeUnit(unit, lang);
      lu.lessons.forEach((ls) =>
        ls.exercises.filter((e) => e.type === 'intro').forEach((e) => e.lines.forEach((l) => expect(l.tr, `${lang} ${l.text}`).toBeTruthy()))
      );
      if (lang !== 'EN') expect(lu.lessons[1].exercises.filter((e) => e.type !== 'scene')[0].lines[1].tr, lang).not.toBe(en[1].tr);
    });
    const tr = localizeUnit(unit, 'TR').lessons[0].exercises.filter((e) => e.type !== 'scene')[0];
    expect(tr.lines[1].tr).toBe('Yorgun musun?');
    expect(tr.lines[2].tr).toBe('Hayır, yorgun değilim.');
  });
});
