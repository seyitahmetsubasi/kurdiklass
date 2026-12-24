// Hevokên zêde ji bo hemû unîteyan (moreKit, 2026-12-24): tenê li dawiyê tên zêdekirin,
// bi hemû zimanan werger hene û rêzikên naverokê yên Seyit Ahmet tên parastin.
import { describe, expect, test } from 'vitest';
import units from '../../src/learnPath/units';
import { localizeUnit } from '../../src/learnPath/i18n';
import ALFABE from '../../src/learnPath/units/alfabe.more';
import SILAVDAN, { EXTRA as SILAVDAN_EXTRA } from '../../src/learnPath/units/silavdan.more';
import HEVNASIN, { EXTRA as HEVNASIN_EXTRA } from '../../src/learnPath/units/hevnasin.more';
import KARUPISE from '../../src/learnPath/units/karupise.more';
import MALBAT from '../../src/learnPath/units/malbat.more';
import HOBI from '../../src/learnPath/units/hobi.more';
import HEVI from '../../src/learnPath/units/hevi.more';
import PEDIVI from '../../src/learnPath/units/pedivi.more';

const MORE = { silavdan: SILAVDAN, hevnasin: HEVNASIN, karupise: KARUPISE, malbat: MALBAT, hobi: HOBI, hevi: HEVI, pedivi: PEDIVI };
const EXTRA = { silavdan: SILAVDAN_EXTRA, hevnasin: HEVNASIN_EXTRA };
const LANGS = ['TR', 'EN', 'DE', 'FR', 'IT', 'AR', 'FA', 'CKB', 'ZZA'];
const isNew = (l) => /^z[aqnx]_/.test(l.t || '');
const isNewEx = (e) => e.type !== 'intro' && ((e.lines || []).some(isNew) || isNew(e));
const unitOf = (id) => units.find((u) => u.id === id);

describe('hevokên zêde (moreKit)', () => {
  test('Alfabe: her peyva tîpê hevokeke kurt a nû heye (bê pirs)', () => {
    const u = unitOf('alfabe');
    expect(Object.keys(ALFABE).sort()).toEqual(u.words.map((w) => w.id).sort());
    u.lessons.flatMap((l) => l.exercises).filter((e) => e.type === 'intro').forEach((e) => {
      expect(e.lines, e.word).toHaveLength(3);
      expect(e.lines[2]).toMatchObject({ text: ALFABE[e.word][0], t: `za_${e.word}` });
      expect(e.lines[2].text).not.toMatch(/\?/);
      expect(e.lines[2].who).toBe(e.lines[0].who);
    });
  });

  test.each(Object.keys(MORE))('%s: pirs û neyînî di danasînê de ne', (id) => {
    const u = unitOf(id);
    const more = MORE[id];
    const wordIds = new Set(u.words.map((w) => w.id));
    Object.entries(more).forEach(([w, m]) => {
      expect(wordIds.has(w), w).toBe(true);
      expect(m, w).toHaveLength(6);
      m.forEach((s, i) => expect(s, `${w} ${i}`).toBeTruthy());
      expect(m[0], w).toMatch(/\?$/);
      if (id !== 'silavdan') expect(m[3], w).toMatch(/\b(na|ne|nikar\p{L}*|nizan\p{L}*|tune)\b|\bn[ae]\p{L}+/iu);
    });
    const intros = u.lessons.flatMap((l) => l.exercises).filter((e) => e.type === 'intro' && more[e.word]);
    expect(new Set(intros.map((e) => e.word)).size).toBe(Object.keys(more).length);
    intros.forEach((e) => {
      const add = e.lines.filter(isNew);
      expect(add[0]).toMatchObject({ text: more[e.word][0], t: `zq_${e.word}` });
      expect(add[1]).toMatchObject({ text: more[e.word][3], t: `zn_${e.word}` });
      expect(add[0].who).not.toBe(add[1].who);
      // Rêzên nû li dawiyê ne: cih û dengên rêzên heyî naguherin.
      const firstNew = e.lines.findIndex(isNew);
      expect(e.lines.slice(firstNew).every(isNew), e.word).toBe(true);
    });
  });

  test('rahênanên nû tenê li dawiya dersan in', () => {
    units.forEach((u) =>
      u.lessons.forEach((l) => {
        const i = l.exercises.findIndex(isNewEx);
        if (i >= 0) expect(l.exercises.slice(i).every(isNewEx), l.id).toBe(true);
      })
    );
  });

  test('axaftinên kurt: Silav, Bi xatirê te, Oxir be û "bûn" bi hemû kesan', () => {
    const lines = (id) => unitOf(id).lessons.flatMap((l) => l.exercises).flatMap((e) => [...(e.lines || []).map((x) => x.text), e.answer]);
    const s = lines('silavdan').join(' ');
    ['Silav', 'Bi xatirê te', 'Oxir be'].forEach((x) => expect(s).toContain(x));
    const h = lines('hevnasin').join(' ').toLocaleLowerCase('ku');
    ['hûn heval in?', 'em ne heval in.', 'ew ne mamoste ne.', 'ez ne ji semsûrê me.'].forEach((x) => expect(h).toContain(x));
    Object.values(EXTRA).flat().filter((x) => !x.intro).forEach((x) => {
      expect(x.wrong, x.id).not.toContain(x.answer);
      expect(new Set(x.wrong).size, x.id).toBe(x.wrong.length);
    });
  });

  test.each(LANGS)('%s: hemû rêzên nû werger hene', (lang) => {
    ['alfabe', ...Object.keys(MORE)].forEach((id) => {
      const lu = localizeUnit(unitOf(id), lang);
      const en = localizeUnit(unitOf(id), 'EN');
      lu.lessons.forEach((l, li) =>
        l.exercises.forEach((e, ei) =>
          (e.lines || []).forEach((x, k) => {
            if (!isNew(x)) return;
            expect(x.tr, `${lang} ${id} ${x.t}`).toBeTruthy();
            if (lang !== 'EN' && lang !== 'TR') expect(x.tr, `${lang} ${x.t}`).not.toBe(en.lessons[li].exercises[ei].lines[k].tr);
          })
        )
      );
    });
  });

  test('rêzikên naverokê: tenê bajarên Kurdistanê, Panot, Kîvroşk, Werziş, Îsot', () => {
    const all = [
      ...Object.values(ALFABE).flat(),
      ...Object.values(MORE).flatMap((m) => Object.values(m).flat()),
      ...Object.values(EXTRA).flat().flatMap((x) => [...x.ask, x.answer || '', ...(x.wrong || [])])
    ].join('\n');
    expect(all).not.toMatch(/(?<!\p{L})(Stenbol|İstanbul|Istanbul|Enqere|Ankara|İzmir|Bexda|Şam|lîre|lira|TL|dolar|euro)(?!\p{L})|₺/iu);
    expect(all).not.toMatch(/keroşk|bîber|filfil|werzîş/i);
  });
});
