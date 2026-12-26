import { describe, expect, it } from 'vitest';
import fs from 'node:fs';
import UNITS from '../../src/learnPath/units/index.js';
import { localizeUnit, LEARN_LANGS } from '../../src/learnPath/i18n.js';

// Pirs, bersiv û wêne li hev in (2026-12-20).
const unit = (id) => UNITS.find((u) => u.id === id);
const lesson = (u, id) => u.lessons.find((l) => l.id === id);

describe('pirsên taybet ên wêneyan', () => {
  it('her pirsa `ask` di 10 zimanan de heye', () => {
    for (const lang of LEARN_LANGS) {
      for (const u of UNITS) {
        const loc = localizeUnit(u, lang);
        u.lessons.forEach((l, li) =>
          l.exercises.forEach((ex, i) => {
            if (ex.type !== 'picture' || !ex.ask) return;
            const out = loc.lessons[li].exercises.filter((e) => e.type !== 'scene').find((e, j) => j === i);
            expect(out.prompt, `${lang} ${l.id}[${i}]`).toBeTruthy();
            expect(out.prompt).not.toMatch(/\{name\}/);
          })
        );
      }
    }
  });

  it('kes bi "Ev kî ye?", hejmar bi "Çend hene?" tên pirsîn', () => {
    const m = localizeUnit(unit('malbat'), 'KU');
    const bav = lesson(m, 'malbat-1').exercises.find((e) => e.type === 'picture' && e.answer === 'bav');
    expect(bav.prompt).toBe('Ev kî ye?');
    const kurt = lesson(m, 'malbat-5').exercises.find((e) => e.type === 'picture' && e.answer === 'kurt');
    expect(kurt.prompt).toBe('Bejna wê dirêj e yan kurt e?');
    const k = localizeUnit(unit('karupise'), 'TR');
    const du = lesson(k, 'karupise-1').exercises.find((e) => e.type === 'picture' && e.answer === 'du');
    expect(du.prompt).toBe('Kaç tane var?');
  });
});

describe('wêne li gorî nivîsê', () => {
  it('"Çavên xwişka min şîn in" wêneyê çavên Rojînê nîşan dide', () => {
    const w = unit('malbat').words.find((x) => x.id === 'sin');
    expect(w.picture).toBe('/malbat/sin.webp');
    expect(fs.existsSync('public/malbat/sin.webp')).toBe(true);
    expect(localizeUnit(unit('malbat'), 'TR').lessons[4].exercises.filter((e) => e.type !== 'scene')[1].scene.caption).toMatch(/Rojîn/);
  });

  it('"bîst kursî" û "sî mamoste" wêneyên kursî û mamosteyan in', () => {
    const k = lesson(unit('karupise'), 'karupise-sed').exercises;
    const intro = k.find((e) => e.type === 'intro' && e.word === 'bist');
    expect(intro.scene.picture).toBe('/karupise/bist-kursi.webp');
    expect(k.find((e) => e.type === 'order' && e.word === 'bist').picture).toBe('/karupise/bist-kursi.webp');
    expect(k.find((e) => e.type === 'order' && e.word === 'si').picture).toBe('/karupise/si-mamoste.webp');
    expect(fs.existsSync('public/karupise/bist-kursi.webp')).toBe(true);
    expect(fs.existsSync('public/karupise/si-mamoste.webp')).toBe(true);
  });

  it('pirsên li ser dayik û Rojînê wêne hene', () => {
    const ex = lesson(unit('malbat'), 'malbat-6').exercises.filter((e) => e.type === 'dialogue');
    ex.forEach((e) => expect(e.scene && e.scene.picture, e.answer).toBeTruthy());
    expect(ex.find((e) => e.answer.startsWith('Porê wê reş e')).scene.picture).toBe('/malbat/res.webp');
  });
});
