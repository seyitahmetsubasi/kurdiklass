import { describe, expect, it } from 'vitest';
import QAD_ITEMS from '../../src/learnPath/qad.data.js';
import { QAD_HEADINGS, qadCount, qadExercises, qadTaskLabel, qadText } from '../../src/learnPath/qad.js';
import LEARN_PATH_UNITS from '../../src/learnPath/units/index.js';
import { isAnswerCorrect } from '../../src/learnPath/LearnPath.jsx';

const LANGS = ['KU', 'TR', 'EN', 'DE', 'FR', 'IT', 'AR', 'FA', 'CKB', 'ZZA'];

describe('Qad', () => {
  it('her unîte ya rêyê naverokê heye (292 rêz ji belgeyê)', () => {
    const ids = LEARN_PATH_UNITS.map((u) => u.id);
    expect(Object.keys(QAD_ITEMS)).toEqual(ids);
    const total = Object.values(QAD_ITEMS).reduce((n, l) => n + l.length, 0);
    expect(total).toBe(292);
    ids.forEach((id) => {
      expect(qadCount(id, 'build')).toBeGreaterThan(0);
      expect(qadCount(id, 'transform')).toBeGreaterThan(0);
    });
  });

  it('pênc sernivîs bi navên Seyit Ahmet', () => {
    expect(QAD_HEADINGS.map((h) => h.ku)).toEqual([
      'Hevokê ava bike',
      'Hevokê veguherîne',
      'Pêşbirk',
      'Xwendin',
      'Peyvên Sereke'
    ]);
  });

  it('bersiva rast di her zimanî de rast tê hesibandin', () => {
    LANGS.forEach((lang) => {
      Object.keys(QAD_ITEMS).forEach((id) => {
        ['build', 'transform'].forEach((kind) => {
          qadExercises(id, kind, lang).forEach((ex) => {
            expect(ex.prompt).toBeTruthy();
            expect(ex.translation).toBeTruthy();
            if (ex.type === 'order') {
              const value = ex.answer.map((w) => ex.tiles.indexOf(w));
              // peyvên dubare: indexOf heman cih dide; ji bo wan rêza tiles bi kar bîne
              const fixed = ex.answer.map((_, i) => i);
              expect(isAnswerCorrect(ex, fixed)).toBe(true);
              expect(value.every((v) => v >= 0)).toBe(true);
            } else {
              expect(isAnswerCorrect(ex, ex.answer)).toBe(true);
              expect(isAnswerCorrect(ex, ex.text)).toBe(false);
            }
          });
        });
      });
    });
  });

  it('erk di KU û EN de ne bi tirkî ne', () => {
    const turkish = /(yap|söyle|birleştir|karşılaştır)/;
    Object.values(QAD_ITEMS).flat().filter((it) => it.k === 'transform').forEach((it) => {
      expect(qadTaskLabel(it.task, 'KU')).not.toMatch(turkish);
      expect(qadTaskLabel(it.task, 'EN')).not.toMatch(turkish);
    });
    LANGS.forEach((lang) => expect(qadText(lang).soon).toBeTruthy());
  });

  it('7 ziman: her hevok û erk wergera xwe heye, ne îngilizî ne', () => {
    ['DE', 'FR', 'IT', 'AR', 'FA', 'CKB', 'ZZA'].forEach((lang) => {
      Object.keys(QAD_ITEMS).forEach((u) => {
        ['build', 'transform'].forEach((kind) => {
          const items = QAD_ITEMS[u].filter((it) => it.k === kind);
          qadExercises(u, kind, lang).forEach((ex, i) => {
            expect(ex.translation).toBeTruthy();
            expect(ex.translation).not.toBe(items[i].en);
            if (kind === 'transform' && !/→/.test(items[i].task)) {
              const en = qadTaskLabel(items[i].task, 'EN');
              expect(ex.prompt).not.toBe(en);
            }
          });
        });
      });
    });
  });

  it('tîpa Ì tune (Î be)', () => {
    expect(JSON.stringify(QAD_ITEMS)).not.toMatch(/Ì/);
  });
});
