// Rêbera yekîneyan (notên rêzimanê): her not bi 10 zimanan heye, mînakên
// Kurmancî tenê ji peyv û hevokên ku yekîne hîn dike tên, û qaîdeya
// "Ev ... e / ye" li gel naveroka dersan li hev dike.
import { describe, expect, test } from 'vitest';
import units from '../../src/learnPath/units';
import { LEARN_LANGS, localizeUnit } from '../../src/learnPath/i18n';
import { findTextMatches } from '../../src/admin/textCatalog';

const VOWELS = new Set(Array.from('aeêiîouû'));
const tokens = (s) => (String(s).toLocaleLowerCase('ku').match(/\p{L}+/gu) || []);

// Hemû peyvên Kurmancî yên ku yekîne hîn dike: peyv, perçe, rêzên axaftinê û hevokên rêzkirinê.
function vocabulary(unit) {
  const v = new Set();
  unit.words.forEach((w) => {
    tokens(w.ku).forEach((x) => v.add(x));
    (w.parts || []).forEach((p) => tokens(p).forEach((x) => v.add(x)));
  });
  unit.lessons.forEach((l) =>
    l.exercises.forEach((ex) => {
      (ex.lines || []).forEach((line) => line.text && tokens(line.text).forEach((x) => v.add(x)));
      // Hevoka rêzkirinê (order) jî tê hînkirin: xwendekar wê bi xwe ava dike.
      if (ex.type === 'order' && ex.text) tokens(ex.text).forEach((x) => v.add(x));
    })
  );
  return v;
}

const bracketed = (s) => Array.from(String(s).matchAll(/\[([^\]]*)\]/g), (m) => m[1]);

describe('rêbera yekîneyan', () => {
  test('her yekîne rêberek heye', () => {
    units.forEach((u) => expect(u.guide?.tips?.length, u.id).toBeGreaterThan(0));
  });

  units.forEach((unit) => {
    describe(unit.id, () => {
      const { tips, text } = unit.guide;
      const vocab = vocabulary(unit);
      const byId = new Map(unit.words.map((w) => [w.id, w]));

      test('nasnameyên notan tekane ne', () => {
        const ids = tips.map((t) => t.id);
        expect(new Set(ids).size).toBe(ids.length);
      });

      test.each(LEARN_LANGS)('%s: her not sernav, nivîs û ravekirinên xwe hene', (lang) => {
        const T = text[lang];
        expect(T, lang).toBeTruthy();
        tips.forEach((tip) => {
          const keys = [`${tip.id}.title`, `${tip.id}.body`];
          tip.examples.forEach((ex) => ex.gloss && keys.push(`${tip.id}.${ex.gloss}`));
          keys.forEach((k) => {
            expect(typeof T[k], `${lang} ${k}`).toBe('string');
            expect(T[k].trim(), `${lang} ${k}`).not.toBe('');
          });
        });
        // Mifteyên zêde (şaşiya nivîsînê) tune ne.
        const allowed = new Set(Object.keys(text.EN));
        Object.keys(T).forEach((k) => expect(allowed.has(k), `${lang} ${k}`).toBe(true));
      });

      test.each(LEARN_LANGS)('%s: [ ] tenê Kurmanciya yekîneyê digire', (lang) => {
        Object.entries(text[lang]).forEach(([k, v]) => {
          expect(v.split('[').length, `${lang} ${k}: [ ]`).toBe(v.split(']').length);
          bracketed(v).forEach((ku) => {
            const toks = tokens(ku);
            expect(toks.length, `${lang} ${k}: [${ku}]`).toBeGreaterThan(0);
            toks.forEach((x) =>
              expect(x.length === 1 || vocab.has(x), `${lang} ${k}: "${x}" ne di yekîneyê de ye`).toBe(true)
            );
          });
        });
      });

      test('mînak peyv û hevokên yekîneyê bi kar tînin', () => {
        tips.forEach((tip) =>
          tip.examples.forEach((ex) => {
            if (ex.word) {
              expect(byId.has(ex.word), `${tip.id}: ${ex.word}`).toBe(true);
              return;
            }
            tokens(ex.ku).forEach((x) => expect(vocab.has(x), `${tip.id}: ${x}`).toBe(true));
          })
        );
      });

      test.each(LEARN_LANGS)('bi %s tê amadekirin', (lang) => {
        const lu = localizeUnit(unit, lang);
        expect(lu.guide).toHaveLength(tips.length);
        lu.guide.forEach((tip) => {
          expect(tip.title.trim()).not.toBe('');
          expect(tip.body).not.toMatch(/undefined|\{\w+\}/);
          tip.examples.forEach((ex) => expect(ex.ku, `${lang} ${tip.id}`).toBeTruthy());
        });
      });
    });
  });

  test('Kurmancî: ravekirin ji Îngilîzî nayên', () => {
    const alfabe = units.find((u) => u.id === 'alfabe');
    const lu = localizeUnit(alfabe, 'KU');
    const tip = lu.guide.find((t) => t.id === 'this');
    tip.examples.forEach((ex) => expect(ex.gloss).not.toMatch(/This|What/));
    // Di Kurmancî de wateya peyvên alfabeyê nayê nîşandan (wêne têra xwe dike).
    lu.guide.find((t) => t.id === 'vowels').examples.forEach((ex) => expect(ex.gloss).toBe(''));
  });

  test('Tirkî: mînakên dengdêran tîp û wateyê nîşan didin', () => {
    const alfabe = units.find((u) => u.id === 'alfabe');
    const vowels = localizeUnit(alfabe, 'TR').guide.find((t) => t.id === 'vowels');
    expect(vowels.examples[1]).toMatchObject({ letter: 'Ê', ku: 'Êlek', gloss: 'yelek' });
  });

  test('qaîdeya "Ev ... e / ye" bi hemû hevokên dersan re li hev dike', () => {
    const sentences = [];
    units.forEach((u) =>
      u.lessons.forEach((l) =>
        l.exercises.forEach((ex) =>
          (ex.lines || []).forEach((line) => {
            const m = /^Ev (.+) (e|ye)[.?]$/.exec(line.text || '');
            if (m) sentences.push(m);
          })
        )
      )
    );
    units.forEach((u) =>
      u.guide.tips.forEach((tip) =>
        tip.examples.forEach((ex) => {
          const m = ex.ku && /^Ev (.+) (e|ye)[.?]$/.exec(ex.ku);
          if (m) sentences.push(m);
        })
      )
    );
    expect(sentences.length).toBeGreaterThan(20);
    sentences.forEach(([line, word, cop]) => {
      const last = word.toLocaleLowerCase('ku').slice(-1);
      expect(cop, line).toBe(VOWELS.has(last) ? 'ye' : 'e');
    });
  });

  test('moda guherandinê: nivîsa bê [ ] nota rêberê dibîne', () => {
    const entry = {
      id: 'TR|unit.alfabe.guide.this.body',
      section: 'unit',
      lang: 'TR',
      key: 'unit.alfabe.guide.this.body',
      def: '[Ev] “bu”, [çi] “ne” demek.\nCevap: [Ev] + kelime + [e].'
    };
    const found = findTextMatches(['Ev “bu”, çi “ne” demek. Cevap: Ev + kelime + e.'], [entry], {});
    expect(found).toEqual([entry]);
  });
});

test('mînakên tîpên di nava peyvê de: tîp sor e, nota "bi sor" nayê dubarekirin', () => {
  const alfabe = units.find((u) => u.id === 'alfabe');
  const ex = localizeUnit(alfabe, 'TR').guide.find((t) => t.id === 'vowels').examples[2];
  expect(ex).toMatchObject({ ku: 'Tivir', letter: 'I', letterIndex: 1, note: '' });
});
