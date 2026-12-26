// UNÎTE 5 Hobî, UNÎTE 6 Hêvî û daxwaz, UNÎTE 7 Pêdivî: ji pelên tabloya Seyit Ahmet,
// piştî Jiyana rojane. Hevokên tabloyê wek xwe ne, ji bilî guhertinên li gorî
// nav û karên malbata Barînê (lîsteya Seyit Ahmet, 2026-12-23).
import { describe, expect, test } from 'vitest';
import { existsSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import units, { unitLabel, unitNumber } from '../../src/learnPath/units';
import { LEARN_LANGS, localizeUnit } from '../../src/learnPath/i18n';
import { exerciseWordIds } from '../../src/learnPath/review';
import CHARACTERS from '../../src/learnPath/characters';
import { fullSentence as hobiFull } from '../../src/learnPath/units/hobi';
import { fullSentence as heviFull } from '../../src/learnPath/units/hevi';
import { fullSentence as pediviFull } from '../../src/learnPath/units/pedivi';
import { syllables } from '../../src/learnPath/units/unitKit';

const file = (p) => fileURLToPath(new URL(`../../public${p}`, import.meta.url));
const get = (id) => units.find((u) => u.id === id);
const exercisesOf = (u) => u.lessons.flatMap((l) => l.exercises);

const UNITS = [
  { id: 'hobi', n: 5, title: 'Hobî', lessons: 12, words: 51, lines: 10 },
  { id: 'hevi', n: 6, title: 'Hêvî û daxwaz', lessons: 12, words: 59, lines: 12 },
  { id: 'pedivi', n: 7, title: 'Pêdivî', lessons: 17, words: 79, lines: 15 }
];

// Hin peyv û hevokên tabloyê, wek xwe.
const SHEET = {
  hobi: [
    ['stran', 'Ez ji ___ên kurdî hez dikim.'],
    ['tembûr', 'Çiyager li ___ê dide.'],
    ['futbol', 'Em her yekşem ___ê dilîzin.'], // şemîyê Çiyager diçe gund (2026-12-26)
    ['helbestvan', 'Cegerxwîn ___ekî kurd e.'],
    ['hez nake', 'Barîn ji futbolê ___.'],
    ['ji ber vê yekê', 'Baran dibare, ___ em naçin parkê.']
  ],
  hevi: [
    ['rûne', 'Barîn, li vir ___.'],
    ['neavêje', 'Çopê ___ erdê!'],
    ['hîn bibim', 'Ez dixwazim îspanyolî baş ___.'],
    ['ka', '___ em biçin!'],
    ['nikare', 'Dapîr ___ zû bimeşe.'],
    ['nabe', 'Li vir cixare kişandin ___.']
  ],
  pedivi: [
    ['sêv', 'Kîloya ___an bi çiqasî ye?'],
    ['gizêr', 'Kîvroşk ___an dixwe.'],
    ['îsot', 'Ev ___ pir tûj e.'],
    ['panot', 'Bi deh ___an e.'],
    ['firaqşo', 'Firaqên qirêj têxe ___yê.'],
    ['erzantirîn', 'Ev ___ fîstan e.']
  ]
};

describe('UNÎTE 5, 6, 7: rêz û etîket', () => {
  test('piştî Jiyana rojane bi rêz tên, bê `numbered`', () => {
    const ids = units.map((u) => u.id);
    expect(ids.slice(ids.indexOf('jiyana'))).toEqual(['jiyana', 'hobi', 'hevi', 'pedivi', 'levegerin']);
    UNITS.forEach(({ id, n, title }) => {
      expect(get(id).numbered, id).toBeUndefined();
      expect(get(id).title).toBe(title);
      expect(unitNumber(id)).toBe(n);
      expect(unitLabel(id, title, 'UNÎTE')).toBe(`UNÎTE ${n}`);
    });
  });
});

describe.each(UNITS)('UNÎTE $n $title', ({ id, lessons, words, lines }) => {
  const unit = get(id);
  const exercises = () => exercisesOf(unit);

  test('hejmara ders û peyvan', () => {
    expect(unit.lessons).toHaveLength(lessons);
    expect(unit.words).toHaveLength(words);
    expect(unit.words.every((w) => w.sentence && w.sentence.includes('___'))).toBe(true);
    expect(new Set(unit.lessons.map((l) => l.id)).size).toBe(lessons);
    expect(unit.lessons[unit.lessons.length - 1].title).toBe('Dubarekirin');
  });

  test('peyv û hevokên tabloyê wek xwe ne', () => {
    SHEET[id].forEach(([ku, sentence]) => {
      const w = unit.words.find((x) => x.ku === ku);
      expect(w, ku).toBeTruthy();
      expect(w.sentence, ku).toBe(sentence);
    });
  });

  test('her peyv tê nasandin û hevoka wê rahênana valahiyê heye', () => {
    const introduced = new Set(exercises().filter((e) => e.type === 'intro').map((e) => e.word));
    const filled = new Set(exercises().filter((e) => e.type === 'fill').map((e) => e.word));
    unit.words.forEach((w) => {
      expect(introduced.has(w.id), w.ku).toBe(true);
      expect(filled.has(w.id), w.ku).toBe(true);
    });
  });

  test('vebijark: bersiv tê de ye, bê dubare, peyv di yekîneyê de ne', () => {
    const byId = new Map(unit.words.map((w) => [w.id, w]));
    exercises().forEach((e) => {
      [e.word, ...(e.options || []), ...(e.words || [])].filter(Boolean).forEach((x) => expect(byId.has(x), x).toBe(true));
      if (e.options && e.word) {
        expect(e.options).toContain(e.word);
        const kus = e.options.map((x) => byId.get(x).ku);
        expect(new Set(kus).size, `${e.type} ${e.word}`).toBe(kus.length);
      }
      if (e.type === 'match') {
        const kus = e.words.map((x) => byId.get(x).ku);
        expect(new Set(kus).size, kus.join()).toBe(kus.length);
      }
      if (e.choices) {
        expect(e.choices).toContain(e.answer);
        expect(new Set(e.choices).size).toBe(e.choices.length);
      }
    });
  });

  test('diyaloga tabloyê: axaftvan karakter in, rêz bi werger in', () => {
    const stories = exercises().filter((e) => e.type === 'story');
    expect(stories.flatMap((s) => s.lines)).toHaveLength(lines);
    stories.forEach((s) => {
      expect(exerciseWordIds(s)).toEqual([]);
      s.lines.forEach((l) => expect(CHARACTERS[l.who], l.who).toBeTruthy());
    });
    exercises()
      .flatMap((e) => e.lines || [])
      .forEach((l) => l.blank || expect(CHARACTERS[l.who], l.who).toBeTruthy());
  });

  test.each(LEARN_LANGS)('bi %s: wate, armanc û werger hene', (lang) => {
    const lu = localizeUnit(unit, lang);
    expect(lu.lessons).toHaveLength(lessons);
    lu.lessons.forEach((l) => expect(l.subtitle || l.title, l.id).toBeTruthy());
    const T = unit.text[lang];
    expect(T.subtitle && T.description).toBeTruthy();
    unit.words.forEach((w) => expect(T.meanings[w.id], `${lang} ${w.id}`).toBeTruthy());
    if (lang !== 'KU') {
      unit.words.forEach((w) => expect(T.sentences[w.id], `${lang} ${w.id}`).toBeTruthy());
      lu.lessons.flatMap((l) => l.exercises).forEach((e) => {
        if (e.type === 'fill' || e.type === 'order') expect(e.translation, `${lang} ${e.full || e.sentence}`).toBeTruthy();
        (e.lines || []).filter((x) => !x.blank).forEach((x) => expect(x.tr, `${lang} ${x.text}`).toBeTruthy());
      });
    }
  });

  test('wêneyên ku hatine bikaranîn hene; li cem karakteran dil tune ne', () => {
    unit.words.filter((w) => w.picture).forEach((w) => expect(existsSync(file(w.picture)), w.picture).toBe(true));
    exercises()
      .map((e) => e.scene)
      .filter((s) => s && s.picture)
      .forEach((s) => expect(existsSync(file(s.picture)), s.picture).toBe(true));
    unit.words.forEach((w) => expect(w.icon, w.ku).not.toMatch(/[❤♥💕💖💗💓💞💘😍🥰]/u));
  });
});

describe('daxwazên Seyit Ahmet', () => {
  const allKu = () =>
    UNITS.flatMap(({ id }) => {
      const u = get(id);
      return [...u.words.map((w) => w.sentence), ...exercisesOf(u).flatMap((e) => (e.lines || []).map((l) => l.text || ''))];
    }).join('\n');

  test('nav û karên malbatê: Rojîn ne stranbêj e, Bapîr ne dengbêj e, Barîn ne wênesaz e', () => {
    const t = allKu();
    expect(t).not.toMatch(/Rojîn \S* ?bibe stranbêj/);
    expect(t).not.toMatch(/Bapîrê min (___|dengbêj)/);
    expect(t).not.toMatch(/Barîn (___|wênesaz)eke jêhatî/);
    expect(t).not.toMatch(/Çiyager (___|werzişvan) e/);
    expect(heviFull('dixwaze')).toBe('Roza dixwaze bibe nivîskareke navdar.');
    expect(hobiFull('dengbej')).toBe('Kalê gundê me dengbêj e.');
    // Barîn di diyalogê de dibêje ku ji werzişê zêde hez nake: tenîs birayê wê Welat dilîze.
    expect(hobiFull('tenis')).toBe('Welat her yekşem tenîsê dilîze.');
  });

  test('pere tenê Panot e; Kîvroşk, Werziş, Îsot', () => {
    const t = allKu();
    expect(t).toMatch(/panot/);
    expect(t).not.toMatch(/\blîre\b|\blira\b|\bdolar|\bewro\b|₺|\$|€/i);
    UNITS.forEach(({ id }) =>
      ['TR', 'EN', 'DE', 'FR', 'IT', 'AR', 'FA', 'CKB', 'ZZA'].forEach((lang) =>
        expect(JSON.stringify(get(id).text[lang]), `${id} ${lang}`).not.toMatch(/\blira\b|\bTL\b|₺|\$|€|\bdollar|\beuro|\bdinar|تومان|ليرة|لیره|دینار|دولار/i)
      )
    );
    expect(t).toMatch(/Kîvroşk/);
    expect(t).toMatch(/îsot/);
    expect(t).not.toMatch(/keroşk|bîber|filfil|\bspor\b|werzîş/i);
  });
});

describe('hevoka tevahî', () => {
  test('valahî bi peyvê; "î" + "y" → "iy"; destpêk bi tîpa mezin', () => {
    expect(hobiFull('avjeni')).toBe('Roza hefteyê carekê avjenîyê dike.');
    expect(hobiFull('hobi')).toBe('Hobîya te çi ye?');
    expect(hobiFull('piyano')).toBe('Rojîn li piyanoyê dide.');
    expect(heviFull('hevi')).toBe('Hêvî dikim tu zû baş bibî.');
    expect(pediviFull('biha2')).toBe('Bihayê vê sêvê çiqas e?');
    expect(pediviFull('firingi')).toBe('Ez ji firingîyan seleteyê çêdikim.');
    expect(pediviFull('sako')).toBe('Çiyager bi sakoyî diçe zanîngehê.');
  });

  test('kîte', () => {
    expect(syllables('dixwazim')).toEqual(['di', 'xwa', 'zim']);
    expect(syllables('piyano')).toEqual(['pi', 'ya', 'no']);
    expect(syllables('werzişvan')).toEqual(['wer', 'ziş', 'van']);
    expect(syllables('lê belê')).toEqual(['lê', 'belê']);
  });
});
