// Naveroka Rêya Hînbûnê: her ders bi her zimanî dikare were lîstin.
// Dema yekîneyek an dersek nû tê nivîsîn, ev test şaşiyên wek bersiva ku
// ne di nav vebijarkan de ye, an peyva ku tune ye, digirin.
import { existsSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { describe, expect, test } from 'vitest';
import units from '../../src/learnPath/units';
import { LEARN_LANGS, LEARN_TEXT_SOURCES, getLearnTexts, localizeUnit } from '../../src/learnPath/i18n';
import SITE_TEXT, { getSiteText } from '../../src/home/siteText';

const publicFile = (p) => fileURLToPath(new URL(`../../public${p}`, import.meta.url));

describe('yekîne û ders', () => {
  test('rêz: Alfabe, Silavdan, Hevnasîn, Kar û pîşe, paşê Malbat', () => {
    expect(units.map((u) => u.id).slice(0, 5)).toEqual(['alfabe', 'silavdan', 'hevnasin', 'karupise', 'malbat']);
  });

  test('nasnameyên dersan tekane ne', () => {
    const ids = units.flatMap((u) => u.lessons.map((l) => l.id));
    expect(new Set(ids).size).toBe(ids.length);
  });

  units.forEach((unit) => {
    describe(unit.id, () => {
      const byId = new Map(unit.words.map((w) => [w.id, w]));

      test('nasnameyên peyvan tekane ne', () => {
        expect(byId.size).toBe(unit.words.length);
      });

      test('her rahênan peyvên heyî bi kar tîne û bersiva rast di nav vebijarkan de ye', () => {
        unit.lessons.forEach((lesson) => {
          expect(lesson.exercises.length, lesson.id).toBeGreaterThan(0);
          lesson.exercises.forEach((ex, i) => {
            const where = `${lesson.id} #${i} (${ex.type})`;
            if (ex.type === 'match') {
              ex.words.forEach((w) => expect(byId.has(w), `${where}: ${w}`).toBe(true));
              return;
            }
            if (ex.type === 'story' || ex.type === 'scene') {
              expect(ex.lines.length, where).toBeGreaterThan(1);
              ex.lines.forEach((l) => expect(l.text, where).toBeTruthy());
              return;
            }
            if (ex.type === 'dialogue' && ex.choices) {
              expect(ex.choices, where).toContain(ex.answer);
              expect(new Set(ex.choices).size, where).toBe(ex.choices.length);
              expect(ex.lines.filter((l) => l.blank), where).toHaveLength(1);
              return;
            }
            if (ex.type === 'fill') {
              expect(byId.get(ex.word)?.sentence, where).toMatch(/___/);
            }
            expect(byId.has(ex.word), `${where}: ${ex.word}`).toBe(true);
            if (ex.type === 'letter') {
              expect(ex.options, where).toContain(byId.get(ex.word).letter);
            } else if (ex.type === 'build') {
              const tiles = [...ex.tiles];
              byId.get(ex.word).parts.forEach((part) => {
                const at = tiles.indexOf(part);
                expect(at, `${where}: perçe ${part}`).toBeGreaterThanOrEqual(0);
                tiles.splice(at, 1);
              });
            } else if (ex.options) {
              ex.options.forEach((o) => expect(byId.has(o), `${where}: ${o}`).toBe(true));
              expect(ex.options, where).toContain(ex.word);
            }
            if (ex.type === 'dialogue') {
              expect(ex.lines.filter((l) => l.blank), where).toHaveLength(1);
            }
          });
        });
      });

      test('wêne di peldanka public de hene', () => {
        unit.words
          .filter((w) => w.image)
          .forEach((w) => expect(existsSync(publicFile(w.image)), w.image).toBe(true));
        if (unit.poster) {
          expect(existsSync(publicFile(unit.poster.src))).toBe(true);
          expect(existsSync(publicFile(unit.poster.full))).toBe(true);
        }
      });

      test.each(LEARN_LANGS)('bi %s tê amadekirin', (lang) => {
        const lu = localizeUnit(unit, lang);
        expect(lu.lessons).toHaveLength(unit.lessons.length);
        lu.lessons.forEach((lesson) => {
          lesson.exercises.forEach((ex, i) => {
            const where = `${lang} ${lesson.id} #${i} (${ex.type})`;
            if (ex.type === 'intro') {
              expect(ex.word, where).toBeTruthy();
              return;
            }
            if (ex.type === 'story' || ex.type === 'scene') {
              expect(ex.lines.length, where).toBeGreaterThan(1);
              return;
            }
            expect(typeof ex.prompt, where).toBe('string');
            expect(ex.prompt.trim(), where).not.toBe('');
            expect(ex.prompt, where).not.toMatch(/undefined|\{\w+\}/);
            if (ex.type === 'match') {
              ex.pairs.forEach(([a, b]) => {
                expect(a, where).toBeTruthy();
                expect(b, where).toBeTruthy();
              });
            } else if (ex.type === 'order') {
              // Hevok ji peyvan: hemû peyvên bersivê di nav perçeyan de ne.
              const tiles = [...ex.tiles];
              ex.answer.forEach((word) => {
                const at = tiles.indexOf(word);
                expect(at, `${where}: peyv ${word}`).toBeGreaterThanOrEqual(0);
                tiles.splice(at, 1);
              });
              expect(ex.full, where).toMatch(/[.?!]$/);
              if (lang === 'KU') expect(ex.translation, where).toBe('');
              else expect(ex.translation.trim(), where).not.toBe('');
            } else if (ex.type === 'type') {
              // Bersiva nivîskî: bersiv ji peyv/hevokên dersê, û tiştekî ku tê nîşandan.
              expect(String(ex.answer || '').trim(), where).not.toBe('');
              expect(ex.wordIds, where).toHaveLength(1);
              expect(unit.words.map((w) => w.id), where).toContain(ex.wordIds[0]);
              if (ex.mode === 'blank') expect(ex.sentence, where).toContain('___');
              else if (ex.mode === 'sentence') {
                expect(lang, where).not.toBe('KU');
                expect(ex.text.trim(), where).not.toBe('');
                expect(ex.answer, where).toMatch(/[.?!]$/);
              } else {
                expect(ex.mode, where).toBe('word');
                expect(Boolean(ex.text || ex.image || ex.icon || ex.picture), where).toBe(true);
              }
            } else if (ex.type !== 'build') {
              expect(ex.options, where).toContain(ex.answer);
              expect(new Set(ex.options).size, `${where}: vebijarkên dubare`).toBe(ex.options.length);
            }
          });
        });
      });
    });
  });
});

describe('nivîsên malperê', () => {
  const { UI, PROMPTS, NAMES } = LEARN_TEXT_SOURCES;

  test.each(LEARN_LANGS)('Rêya Hînbûnê: %s hemû nivîsan heye', (lang) => {
    expect(Object.keys(UI[lang]).sort()).toEqual(Object.keys(UI.EN).sort());
    expect(Object.keys(PROMPTS[lang]).sort()).toEqual(Object.keys(PROMPTS.EN).sort());
    expect(NAMES[lang]).toBeTruthy();
    const t = getLearnTexts(lang);
    Object.entries(t).forEach(([k, v]) => expect(String(v || '').trim(), `${lang}.${k}`).not.toBe(''));
  });

  test('menuya malperê bi 10 zimanan', () => {
    expect(Object.keys(SITE_TEXT).sort()).toEqual([...LEARN_LANGS].sort());
  });

  test.each(LEARN_LANGS)('menuya malperê: %s hemû nivîsan heye', (lang) => {
    expect(Object.keys(SITE_TEXT[lang]).sort()).toEqual(Object.keys(SITE_TEXT.KU).sort());
    const t = getSiteText(lang);
    ['nav_home', 'nav_learn', 'nav_ferheng', 'lang_label', 'h1a'].forEach((k) =>
      expect(String(t[k] || '').trim(), `${lang}.${k}`).not.toBe('')
    );
  });

  test('Tirkî bi rastî Tirkî ye', () => {
    expect(getSiteText('TR').nav_ferheng).toBe('Sözlük');
    expect(getSiteText('KU').nav_ferheng).toBe('Ferheng');
  });
});
