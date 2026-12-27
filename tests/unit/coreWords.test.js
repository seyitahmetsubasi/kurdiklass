import { describe, it, expect } from 'vitest';
import { CORE_WORDS, coreWordCount, coreWordExercises, coreSetDone, markCoreSetDone, coreMeaning, coreCategoryName } from '../../src/learnPath/coreWords';
import CORE_I18N from '../../src/learnPath/coreWords.i18n.js';
import { isAnswerCorrect } from '../../src/learnPath/LearnPath.jsx';
import { QAD_HEADINGS, qadText } from '../../src/learnPath/qad';
import { LEARN_LANGS } from '../../src/learnPath/i18n';

describe('Peyvên Sereke', () => {
  it('lîsteya kontrolkirî: 40 kategorî, 1.045 peyv', () => {
    expect(CORE_WORDS).toHaveLength(40);
    expect(coreWordCount()).toBe(1045);
    CORE_WORDS.forEach((c) => {
      expect(c.ku && c.tr).toBeTruthy();
      c.sets.forEach((s) => {
        expect(s.length).toBeGreaterThan(0);
        s.forEach(([ku, tr, id]) => expect(ku && tr && Number.isInteger(id)).toBeTruthy());
      });
    });
  });

  it('navên kategoriyan û guherînên bikarhêner', () => {
    const names = CORE_WORDS.map((c) => c.ku);
    ['Cînavk û pirsgotin', 'Sebze', 'Pêjgeh û firax', 'Amûr', 'Ajalên malê û gund', 'Ajalên kovî', 'Daçek û gihanek'].forEach(
      (n) => expect(names).toContain(n)
    );
    const all = CORE_WORDS.flatMap((c) => c.sets.flat().map(([ku]) => ku));
    ['hêstir', 'hechecik', 'qijik', 'eylo', 'biha', 'jar', 'îsot', 'kîvroşk', 'pênûs', 'pênûstiraş', 'pace'].forEach((w) =>
      expect(all).toContain(w)
    );
    ['kelane', 'qedeh', 'pêçker'].forEach((w) => expect(all).not.toContain(w));
  });

  it('beşa Peyvên Sereke amade ye û nivîs di 10 zimanan de hene', () => {
    expect(QAD_HEADINGS.find((h) => h.id === 'words').ready).toBe(true);
    LEARN_LANGS.forEach((lang) => {
      const T = qadText(lang);
      expect(T.words_sub && T.words_n.includes('{n}') && T.sets_n.includes('{n}') && T.set_label.includes('{n}')).toBeTruthy();
    });
  });

  it('wate bi zimanê hilbijartî ne (Seyit Ahmet: siteden hangi dili seçmişse)', () => {
    const LANGS = ['EN', 'DE', 'FR', 'IT', 'AR', 'FA', 'CKB', 'ZZA'];
    const ids = CORE_WORDS.flatMap((c) => c.sets.flat().map((w) => w[2]));
    LANGS.forEach((lang) => {
      ids.forEach((id) => expect(CORE_I18N[lang].w[id]).toBeTruthy());
      CORE_WORDS.forEach((_, ci) => expect(coreCategoryName(ci, lang, CORE_I18N)).toBeTruthy());
    });
    const renk = CORE_WORDS[2].sets[0][0];
    expect(renk[0]).toBe('reng');
    expect(coreMeaning(renk, 'EN', CORE_I18N)).not.toBe(renk[1]);
    const ex = coreWordExercises(2, 0, 'EN', CORE_I18N);
    ex.filter((e) => e.type === 'translate' && e.dir === 'ku-x').forEach((e) =>
      e.options.forEach((o) => expect(o).not.toMatch(/[ıİğĞ]|kırmızı|mavi|renk/))
    );
    expect(coreMeaning(renk, 'TR', CORE_I18N)).toBe('renk');
  });

  it('her set rahênanên derbasdar dide', () => {
    ['TR', 'EN', 'AR', 'ZZA'].forEach((lang) => CORE_WORDS.forEach((c, ci) =>
      c.sets.forEach((s, si) => {
        const ex = coreWordExercises(ci, si, lang, CORE_I18N);
        expect(ex.filter((e) => e.type === 'intro')).toHaveLength(s.length);
        ex.forEach((e) => {
          expect(e.prompt === undefined || e.prompt.length > 0).toBe(true);
          if (e.type === 'translate') {
            expect(e.options).toContain(e.answer);
            expect(new Set(e.options.map((o) => o.toLocaleLowerCase('tr'))).size).toBe(e.options.length);
            expect(e.options.length).toBe(3);
            expect(isAnswerCorrect(e, e.answer)).toBe(true);
          }
          if (e.type === 'match') {
            expect(new Set(e.pairs.map((p) => p[0])).size).toBe(e.pairs.length);
            expect(new Set(e.pairs.map((p) => p[1])).size).toBe(e.pairs.length);
          }
        });
      })
    ));
  });

  it('seta qedandî tê tomarkirin', () => {
    let p = { done: {} };
    expect(coreSetDone(p, 2, 1)).toBe(false);
    p = markCoreSetDone(p, 2, 1);
    expect(coreSetDone(p, 2, 1)).toBe(true);
    expect(markCoreSetDone(p, 2, 1)).toBe(p);
  });
});
