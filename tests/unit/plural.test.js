// Seri û hejmara materyalan: qaîdeya yekjimar/pirjimar a her zimanî.
import { describe, it, expect } from 'vitest';
import { PLURAL_TEXTS, materialsCountText, streakText } from '../../src/plural';
import { localizeUnit } from '../../src/learnPath/i18n';
import LEARN_PATH_UNITS from '../../src/learnPath/units';

const LANGS = ['KU', 'ZZA', 'CKB', 'TR', 'EN', 'DE', 'FR', 'IT', 'AR', 'FA'];

describe('streakText', () => {
  it('her ziman heye û {n} an hejmar tê de ye', () => {
    LANGS.forEach((lang) => {
      expect(PLURAL_TEXTS.streak[lang], lang).toBeTruthy();
      expect(streakText(lang, 5), lang).toMatch(/5/);
    });
  });
  it('yekjimar û pirjimar rast in', () => {
    expect(streakText('TR', 1)).toBe('1 gün seri');
    expect(streakText('DE', 1)).toBe('1 Tag in Folge');
    expect(streakText('DE', 3)).toBe('3 Tage in Folge');
    expect(streakText('FR', 1)).toBe('1 jour de suite');
    expect(streakText('IT', 2)).toBe('2 giorni di fila');
    expect(streakText('AR', 1)).toBe('سلسلة: يوم واحد');
    expect(streakText('AR', 2)).toBe('سلسلة: يومان');
    expect(streakText('AR', 3)).toBe('سلسلة: 3 أيام');
    expect(streakText('AR', 11)).toBe('سلسلة: 11 يومًا');
    expect(streakText('AR', 0)).not.toContain('أيام');
  });
});

describe('materialsCountText', () => {
  it('EN/DE/AR', () => {
    expect(materialsCountText('EN', 1)).toBe('1 material');
    expect(materialsCountText('EN', 4)).toBe('4 materials');
    expect(materialsCountText('DE', 1)).toBe('1 Material');
    expect(materialsCountText('TR', 4)).toBe('4 materyal');
    expect(materialsCountText('AR', 4)).toBe('4 مواد');
  });
});

describe('sernavê dersa dubarekirinê', () => {
  it('bi zimanê malperê ye, bi Kurmancî "Dubarekirin" dimîne', () => {
    const alfabe = LEARN_PATH_UNITS.find((u) => u.id === 'alfabe');
    const last = (lang) => localizeUnit(alfabe, lang).lessons.slice(-1)[0].title;
    expect(last('KU')).toBe('Dubarekirin');
    expect(last('TR')).toBe('Tekrar');
    expect(last('EN')).toBe('Review');
    expect(last('AR')).toBe('مراجعة');
  });
});
