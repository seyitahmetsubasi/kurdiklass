// Moda guherandinê: her rêza karta "Dubarekirina peyvan" divê bê dîtin.
import { describe, expect, test } from 'vitest';
import { buildTextCatalog, findTextMatches } from '../../src/admin/textCatalog';
import { LEARN_TEXT_SOURCES } from '../../src/learnPath/i18n';

const LANGS = Object.keys(LEARN_TEXT_SOURCES.UI);
const fill = (tpl, vars) => tpl.replace(/\{(\w+)\}/g, (m, k) => (k in vars ? String(vars[k]) : m));

const catalog = buildTextCatalog({
  langs: LANGS,
  ui: { base: { KU: {} }, extra: { KU: {} }, labels: [] },
  ferheng: { keys: [], get: () => ({}) }
});

// Wek moda guherandinê: nivîsa elementa tikandî (span) û nivîsa rêza tevahî.
const keysFor = (lang, candidates, overrides = {}) =>
  findTextMatches(candidates, catalog.filter((e) => e.lang === lang || e.lang === 'ALL'), overrides).map((e) => e.key);

describe('karta dubarekirina peyvan: her beş tê guhertin', () => {
  test('10 ziman hene', () => {
    expect(LANGS.length).toBe(10);
  });

  LANGS.forEach((lang) => {
    const T = LEARN_TEXT_SOURCES.UI[lang];
    test(`${lang}: sernav, rêza îro, bişkok, hejmara peyvan û rave`, () => {
      const learned = fill(T.review_learned, { n: 9 });
      const line = `${learned} · ${T.review_hint}`;
      expect(keysFor(lang, [T.review_title])[0]).toBe('learn.review_title');
      expect(keysFor(lang, [fill(T.review_due, { n: 3 })])[0]).toBe('learn.review_due');
      expect(keysFor(lang, [fill(T.review_none, { date: '21.12.2026' })])[0]).toBe('learn.review_none');
      expect(keysFor(lang, [T.review_start])).toContain('learn.review_start');
      // Tikandin li ser "...: 9" (span-a xwe) nivîsa bi {n} vedike.
      expect(keysFor(lang, [learned, line])[0]).toBe('learn.review_learned');
      expect(keysFor(lang, [T.review_hint, line])[0]).toBe('learn.review_hint');
    });
  });

  test('nivîsa guhertî jî tê dîtin, hejmar dimîne', () => {
    const ov = { KU: { 'learn.review_learned': 'Peyvên te yên hînbûyî: {n}' } };
    expect(keysFor('KU', ['Peyvên te yên hînbûyî: 12'], ov)[0]).toBe('learn.review_learned');
  });
});
