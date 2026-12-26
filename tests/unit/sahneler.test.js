// Diyalogên kurt ên destpêka dersan (belgeya "KurdiKlass diyalog sahneleri", 2026-12-26).
import { describe, expect, test } from 'vitest';
import units from '../../src/learnPath/units';
import { localizeUnit, LEARN_LANGS, characterName } from '../../src/learnPath/i18n';
import SCENES from '../../src/learnPath/scenes';
import SCENE_TEXT from '../../src/learnPath/scenes.i18n';
import CHARACTERS from '../../src/learnPath/characters';

const lessonIds = new Set(units.flatMap((u) => u.lessons.map((l) => l.id)));
const GROUP = new Set(['hemu', 'herdu']);

describe('diyalogên destpêka dersan', () => {
  test('86 ders (UNÎTE 8 jî), her yek di rêyê de heye; dersên bi diyaloga dirêj tune ne', () => {
    const ids = Object.keys(SCENES);
    expect(ids).toHaveLength(86);
    ids.forEach((id) => expect(lessonIds.has(id), id).toBe(true));
    units.forEach((u) =>
      u.lessons.forEach((l) => {
        const hasStory = l.exercises.some((e) => e.type === 'story');
        expect(Boolean(SCENES[l.id]), l.id).toBe(!hasStory);
      })
    );
  });

  test('her axêver karakter e an kom e, navê wî di hemû zimanan de heye', () => {
    Object.entries(SCENES).forEach(([id, lines]) => {
      expect(lines.length, id).toBeGreaterThan(1);
      lines.forEach((l) => {
        expect(Boolean(CHARACTERS[l.who]) || GROUP.has(l.who), `${id} ${l.who}`).toBe(true);
        expect(l.text.trim(), id).not.toBe('');
        LEARN_LANGS.forEach((lang) => expect(characterName(l.who, lang), `${lang} ${l.who}`).not.toBe(l.who));
      });
    });
  });

  test('diyalog rahênana yekem e, bi cihê s0; wergera wê bi zimanê malperê ye', () => {
    LEARN_LANGS.forEach((lang) => {
      units.forEach((u) => {
        localizeUnit(u, lang).lessons.forEach((l) => {
          if (!SCENES[l.id]) return;
          const ex = l.exercises[0];
          expect(ex.type, l.id).toBe('scene');
          expect(ex.spot).toBe(`${u.id}.${l.id}.s0`);
          expect(ex.lines.map((x) => x.text)).toEqual(SCENES[l.id].map((x) => x.text));
          ex.lines.forEach((x, i) => {
            if (lang === 'KU') expect(x.tr).toBeUndefined();
            else expect(x.tr, `${lang} ${l.id}.${i}`).toBe(SCENE_TEXT[lang][`${l.id}.${i}`]);
          });
        });
      });
    });
  });

  test('qaîdeyên malperê: pace, pênûs, tib, îngilizî, Panot', () => {
    const all = Object.values(SCENES).flatMap((ls) => ls.map((l) => l.text)).join('\n');
    expect(all).not.toMatch(/pencere|qelem|\btip[êe]?\b|îngilîzî|\blîra\b|\bTL\b/i);
    expect(all).not.toMatch(/kursa kurdî/i);
  });
});
