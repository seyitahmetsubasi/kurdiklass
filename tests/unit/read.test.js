import { describe, expect, it } from 'vitest';
import READ_STORIES from '../../src/learnPath/read.data.js';
import READ_I18N from '../../src/learnPath/read.i18n.js';
import { localizeStory, normWord, readBest, readCount, readText, readXp, setReadBest, tokenize } from '../../src/learnPath/read.js';
import { QAD_HEADINGS } from '../../src/learnPath/qad.js';
import LEARN_PATH_UNITS from '../../src/learnPath/units/index.js';

const LANGS = ['KU', 'TR', 'EN', 'DE', 'FR', 'IT', 'AR', 'FA', 'CKB', 'ZZA'];

describe('Qad · Xwendin', () => {
  it('ji bo her unîteyê nivîsek, bi rêza rêyê', () => {
    expect(READ_STORIES.map((s) => s.unit)).toEqual(LEARN_PATH_UNITS.map((u) => u.id));
    expect(QAD_HEADINGS.find((h) => h.id === 'read').ready).toBe(true);
    READ_STORIES.forEach((s) => expect(readCount(s.unit)).toBeGreaterThanOrEqual(4));
  });

  it('her peyva nivîsê wateyekê heye, di her zimanî de', () => {
    LANGS.forEach((lang) => {
      READ_STORIES.forEach((s) => {
        const st = localizeStory(s.unit, lang, READ_I18N);
        tokenize(s.ku)
          .filter((p) => p.w)
          .forEach((p) => {
            expect(s.gloss[normWord(p.w)], `${s.unit} ${p.w}`).not.toBeUndefined();
            expect(st.meaning(p.w), `${lang} ${s.unit} ${p.w}`).toBeTruthy();
          });
        expect(st.translation).toBeTruthy();
        st.questions.forEach((q) => {
          expect(q.prompt).toBeTruthy();
          expect(q.explain).toBeTruthy();
          expect(q.options[q.answer]).toBeTruthy();
          expect(new Set(q.options).size).toBe(q.options.length);
        });
      });
    });
  });

  it('wergerên zimanan cuda ne (ne kopiyên îngilîzî ne)', () => {
    ['DE', 'FR', 'IT', 'AR', 'FA', 'CKB', 'ZZA', 'TR'].forEach((lang) => {
      READ_STORIES.forEach((s) => {
        expect(READ_I18N[lang].p[s.unit]).not.toBe(READ_I18N.EN.p[s.unit]);
      });
      expect(READ_I18N[lang].g.length).toBe(READ_I18N.TR.g.length);
    });
    // KU: pirs bi kurmancî, werger bi tirkî
    const ku = localizeStory('hevi', 'KU', READ_I18N);
    expect(ku.questions[0].prompt).toBe('Îro çi xelas dibe?');
    expect(ku.translation).toBe(READ_I18N.TR.p.hevi);
  });

  it('qaîdeyên naverokê: Panot, pênûs, texteyî, tib; ne qelem, ne kursa kurdî', () => {
    const all = READ_STORIES.map((s) => s.ku).join(' ');
    expect(all).not.toMatch(/qelem|texteyê|\btip\b|lîre|pencere|îngilîzî/i);
    expect(all).not.toMatch(/kursa kurdî/i);
    expect(all).toMatch(/panot/);
    expect(all).toMatch(/texteyî/);
    // UNÎTE 6: Rojîn li Semsûrê ye û bi wan re diçe gund (Seyit Ahmet 2026-12-27)
    expect(READ_STORIES.find((s) => s.unit === 'hevi').ku).toContain('Sibê ew diçin Semsûrê. Rojîn li wir e û bi wan re diçe gund.');
  });

  it('XP û ya herî baş', () => {
    expect(readXp(0)).toBe(0);
    expect(readXp(3)).toBe(6);
    expect(readXp(9)).toBe(10);
    let p = { done: {} };
    expect(readBest(p, 'hevi')).toBe(0);
    p = setReadBest(p, 'hevi', 3);
    expect(readBest(p, 'hevi')).toBe(3);
    expect(setReadBest(p, 'hevi', 2)).toBe(p);
    LANGS.forEach((lang) => expect(readText(lang).check).toBeTruthy());
  });
});
