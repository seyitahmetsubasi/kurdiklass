// Civat: nivîsên odeya xwendekaran û kontrolên piçûk.
import { describe, expect, test } from 'vitest';
import CIVAT_TEXT from '../../src/civat/civatText';
import { getSiteText } from '../../src/home/siteText';
import { civatErrorText, isCivatToken } from '../../src/civat/civatUtil';

const LANGS = ['KU', 'TR', 'EN', 'DE', 'FR', 'IT', 'AR', 'FA', 'CKB', 'ZZA'];

describe('Civat', () => {
  test.each(LANGS)('%s hemû nivîsên Civatê hene', (lang) => {
    expect(Object.keys(CIVAT_TEXT[lang]).sort()).toEqual(Object.keys(CIVAT_TEXT.KU).sort());
    Object.entries(CIVAT_TEXT[lang]).forEach(([k, v]) => expect(String(v).trim(), `${lang}.${k}`).not.toBe(''));
  });

  test('nivîs gihiştine menuya malperê', () => {
    expect(getSiteText('KU').nav_civat).toBe('Civat');
    expect(getSiteText('TR').nav_civat).toBe('Topluluk');
    expect(getSiteText('TR').civat_join_btn).toBeTruthy();
  });

  test('koda endamtiyê tenê 64 tîpên hex e', () => {
    expect(isCivatToken('a'.repeat(64))).toBe(true);
    expect(isCivatToken('A'.repeat(64))).toBe(false);
    expect(isCivatToken('a'.repeat(63))).toBe(false);
    expect(isCivatToken('')).toBe(false);
    expect(isCivatToken(null)).toBe(false);
  });

  test('her xeletiya serverê nivîsekê dide', () => {
    const t = getSiteText('TR');
    ['rate', 'dup', 'no_links', 'personal', 'bad_name', 'name_taken', 'need_ok', 'too_long', 'wait', 'busy', 'paused', 'blocked', 'xyz'].forEach(
      (code) => expect(civatErrorText(t, code), code).toBeTruthy()
    );
    expect(civatErrorText(t, 'no_links')).toBe(t.civat_err_links);
  });
});
