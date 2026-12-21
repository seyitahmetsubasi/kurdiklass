// Guhertina pirsê di dersekê de tenê wê rahênanê diguherîne (2026-12-21).
// Bikarhêner: "malbat oyununda ... değiştirsem ... sılavdan ünitesinde de ...
// otomatik değişiyor mu? ... öyle olsun istemiyorum".
import { afterEach, describe, expect, it } from 'vitest';
import UNITS from '../../src/learnPath/units/index.js';
import { exercisePromptKey, localizeUnit, typedPromptKey } from '../../src/learnPath/i18n.js';
import { setOverrideStore } from '../../src/textOverrides.js';
import {
  buildTextCatalog,
  baseText,
  effectiveText,
  findTextMatches,
  inlineMatchable,
  isOverridden
} from '../../src/admin/textCatalog.js';

afterEach(() => setOverrideStore({}));

// Hemû rahênanên bi pirs, ji hemû unîteyan, bi zimanekî.
const allPrompts = (lang) =>
  UNITS.flatMap((u) =>
    localizeUnit(u, lang).lessons.flatMap((l) =>
      l.exercises.filter((ex) => ex.promptKey).map((ex) => ({ unit: u.id, lesson: l.id, ...ex }))
    )
  );

const catalog = () =>
  buildTextCatalog({
    langs: ['KU', 'TR'],
    ui: { base: { KU: {} }, extra: { KU: {} }, labels: [] },
    ferheng: { keys: [], get: () => ({}) }
  });

describe('pirsa her rahênanê mifteya xwe heye', () => {
  it('her rahênana bi pirs mifteyeke yekta û şablonek heye', () => {
    const list = allPrompts('KU');
    expect(list.length).toBeGreaterThan(200);
    const keys = list.map((e) => e.promptKey);
    expect(new Set(keys).size).toBe(keys.length);
    list.forEach((e) => {
      expect(e.promptKey).toMatch(new RegExp(`^unit\\.${e.unit}\\.prompt\\.${e.lesson}\\.t?\\d+$`));
      expect(e.promptTpl, e.promptKey).toMatch(/^[qd]_/);
      expect(e.prompt, e.promptKey).toBeTruthy();
    });
  });

  it('mifte bi rêza rahênanê ya di dersê de ye (rahênanên nivîskî bi t)', () => {
    const u = UNITS.find((x) => x.lessons.some((l) => Array.isArray(l.typed) && l.typed.length));
    const l = u.lessons.find((x) => Array.isArray(x.typed) && x.typed.length);
    const loc = localizeUnit(u, 'KU').lessons.find((x) => x.id === l.id);
    const own = loc.exercises.filter((e) => e.type !== 'type' && e.promptKey);
    own.forEach((e) => {
      const i = Number(e.promptKey.split('.').pop());
      expect(e.promptKey).toBe(exercisePromptKey(u.id, l.id, i));
      expect(l.exercises[i].type).toBe(e.type);
    });
    const typed = loc.exercises.filter((e) => e.type === 'type');
    expect(typed.map((e) => e.promptKey)).toEqual(l.typed.map((_, k) => typedPromptKey(u.id, l.id, k)));
  });
});

describe('guhertina pirsê tenê li wê rahênanê ye', () => {
  it('Malbat: pirsek diguhere, heman pirs li Silavdan û rahênanên din wek xwe dimîne', () => {
    const before = allPrompts('KU');
    // Şablonek ku hem di Malbat hem di Silavdan de heye.
    const target = before.find(
      (e) => e.unit === 'malbat' && before.some((o) => o.unit === 'silavdan' && o.promptTpl === e.promptTpl)
    );
    expect(target).toBeTruthy();
    const twin = before.find((o) => o.unit === 'silavdan' && o.promptTpl === target.promptTpl);

    setOverrideStore({ KU: { [target.promptKey]: 'Ev kesê malbatê kî ye?' } });
    const after = allPrompts('KU');
    expect(after.find((e) => e.promptKey === twin.promptKey).prompt).toBe(twin.prompt);
    after.forEach((e, i) => {
      if (e.promptKey === target.promptKey) expect(e.prompt).toBe('Ev kesê malbatê kî ye?');
      else expect(e.prompt, e.promptKey).toBe(before[i].prompt);
    });
    // Zimanên din jî naguherin.
    const tr = allPrompts('TR').find((e) => e.promptKey === target.promptKey);
    expect(tr.prompt).not.toBe('Ev kesê malbatê kî ye?');
  });

  it('şablona giştî ya kevn hîn dixebite, lê pirsa taybet li ser wê ye', () => {
    const same = allPrompts('KU').filter((e) => e.promptTpl === 'q_who');
    const [first, ...rest] = same;
    setOverrideStore({ KU: { 'learn.prompt.q_who': 'Giştî?', [first.promptKey]: 'Taybet?' } });
    const after = allPrompts('KU');
    expect(after.find((e) => e.promptKey === first.promptKey).prompt).toBe('Taybet?');
    rest.forEach((r) => expect(after.find((e) => e.promptKey === r.promptKey).prompt).toBe('Giştî?'));
  });

  it('nîşanên wek {w} di pirsa taybet de tên dagirtin', () => {
    const target = allPrompts('KU').find((e) => e.promptTpl === 'q_meaning');
    setOverrideStore({ KU: { [target.promptKey]: 'Wateya {w} çi ye?' } });
    const after = allPrompts('KU').find((e) => e.promptKey === target.promptKey);
    expect(after.prompt).toBe(`Wateya ${after.text} çi ye?`);
  });

  it('rahênana nivîskî jî tenê bi mifteya xwe diguhere', () => {
    const typed = allPrompts('KU').filter((e) => e.type === 'type' && e.promptTpl === 'q_type_blank');
    expect(typed.length).toBeGreaterThan(1);
    setOverrideStore({ KU: { [typed[0].promptKey]: 'Peyva kêm binivîse.' } });
    const after = allPrompts('KU');
    expect(after.find((e) => e.promptKey === typed[0].promptKey).prompt).toBe('Peyva kêm binivîse.');
    expect(after.find((e) => e.promptKey === typed[1].promptKey).prompt).toBe(typed[1].prompt);
  });
});

describe('lîsteya nivîsan û moda guherandinê', () => {
  it('her pirsa rahênanê di lîsteyê de ye, bi şablona giştî wek bingeh', () => {
    const cat = catalog();
    const q = cat.filter((e) => e.section === 'lessonq');
    expect(q.length).toBe(allPrompts('KU').length + allPrompts('TR').length);
    q.forEach((e) => expect(e.fallbackKey).toMatch(/^learn\.prompt\.[qd]_/));
    // Şablonên giştî hîn di lîsteyê de ne (Hemû nivîsên malperê).
    expect(cat.some((e) => e.key === 'learn.prompt.q_who' && e.sharedPrompt)).toBe(true);
  });

  it('nivîsa niha: taybet → giştî ya guhertî → kod', () => {
    const cat = catalog();
    const target = allPrompts('KU').find((e) => e.promptTpl === 'q_who');
    const entry = cat.find((e) => e.id === `KU|${target.promptKey}`);
    expect(effectiveText(entry, {})).toBe(entry.def);
    expect(isOverridden(entry, {})).toBe(false);

    const shared = { KU: { 'learn.prompt.q_who': 'Giştî?' } };
    expect(baseText(entry, shared)).toBe('Giştî?');
    expect(effectiveText(entry, shared)).toBe('Giştî?');
    expect(isOverridden(entry, shared)).toBe(false);

    const own = { KU: { 'learn.prompt.q_who': 'Giştî?', [target.promptKey]: 'Taybet?' } };
    expect(effectiveText(entry, own)).toBe('Taybet?');
    expect(isOverridden(entry, own)).toBe(true);
  });

  it('tikandina li ser nivîsê şablonên pirsan nabîne; pirs tenê bi mifteya rahênanê vedibe', () => {
    const cat = catalog();
    const shared = cat.find((e) => e.key === 'learn.prompt.q_who' && e.lang === 'KU');
    const lessonq = cat.find((e) => e.section === 'lessonq');
    const other = cat.find((e) => e.key === 'learn.check' && e.lang === 'KU');
    expect(inlineMatchable(shared)).toBe(false);
    expect(inlineMatchable(lessonq)).toBe(false);
    expect(inlineMatchable(other)).toBe(true);

    const entries = cat.filter((e) => e.lang === 'KU' && inlineMatchable(e));
    expect(findTextMatches(['Ev kî ye?'], entries, {}).some((e) => e.key.includes('prompt'))).toBe(false);
  });
});
