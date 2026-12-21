// Lîsteya hemû nivîsên ku rêveber dikare ji malperê biguherîne.
// Her nivîs: mifte (key), ziman (lang), beş (section), nivîsa di kodê de (def).
// Guhertin di tabloya site_translations de tên tomarkirin (bkz. ../textOverrides.js).

import SITE_TEXT, { getSiteText } from '../home/siteText';
import LEARN_PATH_UNITS, { unitNumber } from '../learnPath/units/index.js';
import {
  LEARN_TEXT_SOURCES,
  baseCharacterName,
  baseUnitText,
  localizeUnit
} from '../learnPath/i18n';
import { ALL_LANG } from '../textOverrides';

export const TEXT_SECTIONS = [
  { id: 'site', label: 'Menû, Destpêk û beşên sêwirana nû' },
  { id: 'ui', label: 'Nivîsên giştî yên malperê (bişkok, parzûn, rêveberî)' },
  { id: 'ferheng', label: 'Ferheng' },
  { id: 'learn', label: 'Rêya Hînbûnê: bişkok, rêber û şablonên pirsan (li hemû dersan)' },
  { id: 'lessonq', label: 'Rêya Hînbûnê: pirsa her rahênanê (tenê ew rahênan)' },
  { id: 'unit', label: 'Rêya Hînbûnê: wate, not, sahne, binnavên dersan û rêber' },
  { id: 'game', label: 'Lîstik: nivîsên Kurmancî (ji bo hemû zimanan)' }
];

const CHARACTER_IDS = ['barin', 'ciyager', 'ogretmen', 'nine', 'roza'];

function unitLabel(unit) {
  const n = unitNumber(unit.id);
  return n == null ? String(unit.title).toUpperCase() : `UNÎTE ${n}: ${unit.title}`;
}

// langs: lîsteya kodên zimanan (KU, ZZA...).
// ui: { base: UI_TRANSLATIONS, extra: EXTRA_UI_TEXT, labels: UI_FIELD_LABELS }
// ferheng: { keys: [...], get: (lang) => objekt }
export function buildTextCatalog({ langs, ui, ferheng }) {
  const out = [];
  const add = (section, lang, key, def, label, extra) => {
    if (typeof def !== 'string') def = def == null ? '' : String(def);
    out.push({ id: `${lang}|${key}`, section, lang, key, def, label: label || key, ...(extra || {}) });
  };

  const uiLabels = new Map((ui.labels || []).map((l) => [l.key, l.label]));
  const uiKeys = Array.from(
    new Set([...Object.keys(ui.base.KU || {}), ...Object.keys(ui.extra.KU || {})])
  );
  const siteKeys = Object.keys(SITE_TEXT.KU || {});
  const { UI, PROMPTS } = LEARN_TEXT_SOURCES;
  const learnKeys = Object.keys(UI.KU || UI.EN || {});
  const promptKeys = Object.keys(PROMPTS.KU || PROMPTS.EN || {});

  langs.forEach((lang) => {
    const site = getSiteText(lang);
    siteKeys.forEach((k) => add('site', lang, `site.${k}`, site[k], k));

    const base = ui.base[lang] || ui.base.KU || {};
    const extra = ui.extra[lang] || ui.extra.KU || {};
    uiKeys.forEach((k) => add('ui', lang, k, base[k] ?? extra[k], uiLabels.get(k) || k));

    const ft = ferheng.get(lang) || {};
    ferheng.keys.forEach((k) => add('ferheng', lang, `ferheng.${k}`, ft[k], k));

    const lu = UI[lang] || UI.EN;
    learnKeys.forEach((k) => add('learn', lang, `learn.${k}`, lu[k], k));
    const lp = PROMPTS[lang] || PROMPTS.EN;
    promptKeys.forEach((k) =>
      add('learn', lang, `learn.prompt.${k}`, lp[k], `Şablona pirsê (hemû ders): ${k}`, { sharedPrompt: true })
    );
    CHARACTER_IDS.forEach((who) =>
      add('learn', lang, `learn.name.${who}`, baseCharacterName(who, lang), `Navê karakterê: ${who}`)
    );

    // Pirsa her rahênanê: guhertin tenê li wê rahênanê ye. Heke tune be,
    // şablona giştî (learn.prompt.<tpl>) tê nîşandan (fallbackKey).
    LEARN_PATH_UNITS.forEach((unit) => {
      const ul = unitLabel(unit);
      localizeUnit(unit, lang).lessons.forEach((lesson, li) => {
        lesson.exercises.forEach((ex, pos) => {
          if (!ex.promptKey || !ex.promptTpl) return;
          add('lessonq', lang, ex.promptKey, lp[ex.promptTpl], `${ul} · Ders ${li + 1} · rahênan ${pos + 1} · pirs`, {
            fallbackKey: `learn.prompt.${ex.promptTpl}`
          });
        });
      });
    });

    LEARN_PATH_UNITS.forEach((unit) => {
      const T = baseUnitText(unit, lang);
      const pre = `unit.${unit.id}.`;
      const ul = unitLabel(unit);
      add('unit', lang, `${pre}subtitle`, T.subtitle, `${ul} · binnav`);
      add('unit', lang, `${pre}description`, T.description, `${ul} · şirove`);
      ['meanings', 'notes', 'lessons', 'captions', 'sentences', 'lines', 'guide'].forEach((group) => {
        Object.keys(T[group] || {}).forEach((id) =>
          add('unit', lang, `${pre}${group}.${id}`, T[group][id], `${ul} · ${group} · ${id}`)
        );
      });
    });
  });

  // Nivîsên ku ne girêdayî ziman in.
  LEARN_PATH_UNITS.forEach((unit) => {
    const pre = `unit.${unit.id}.`;
    const ul = unitLabel(unit);
    add('game', ALL_LANG, `${pre}title`, unit.title, `${ul} · navê unîteyê`);
    unit.words
      .filter((w) => w.sentence)
      .forEach((w) =>
        add('game', ALL_LANG, `${pre}sentence.${w.id}`, w.sentence, `${ul} · hevoka bi valahî · ${w.ku}`)
      );
    unit.lessons.forEach((lesson, li) => {
      add('game', ALL_LANG, `${pre}lesson_title.${lesson.id}`, lesson.title, `${ul} · Ders ${li + 1} · sernav`);
      lesson.exercises.forEach((ex, exIdx) => {
        (ex.lines || []).forEach((line, lineIdx) => {
          if (line.blank || !line.text) return;
          add(
            'game',
            ALL_LANG,
            `${pre}line.${lesson.id}.${exIdx}.${lineIdx}`,
            line.text,
            `${ul} · Ders ${li + 1} · rahênan ${exIdx + 1} · axaftin (${line.who})`
          );
        });
      });
    });
  });

  return out;
}

const ownValue = (overrides, lang, key) => {
  const v = key && overrides && overrides[lang] && overrides[lang][key];
  return typeof v === 'string' && v !== '' ? v : undefined;
};

// Nivîsa ku bê guhertina vê nivîsê tê nîşandan. Pirsa rahênanekê (fallbackKey)
// şablona giştî nîşan dide, bi guhertina wê ya giştî re heke hebe.
export function baseText(entry, overrides) {
  return (entry.fallbackKey && ownValue(overrides, entry.lang, entry.fallbackKey)) || entry.def;
}

export function effectiveText(entry, overrides) {
  return ownValue(overrides, entry.lang, entry.key) || baseText(entry, overrides);
}

export function isOverridden(entry, overrides) {
  const v = ownValue(overrides, entry.lang, entry.key);
  return v !== undefined && v !== baseText(entry, overrides);
}

// Moda guherandinê ya li ser rûpelê: şablonên giştî yên pirsan û pirsên
// rahênanan bi lihevhatina nivîsê nayên dîtin. Pirsa rahênanekê tenê bi
// data-kk-text-key tê vekirin, da ku guhertin neçe hemû dersan.
export function inlineMatchable(entry) {
  return !entry.sharedPrompt && !entry.fallbackKey;
}

// [ ] di nivîsên rêberê de nîşana Kurmancî ye û li ser malperê nayê nîşandan.
const norm = (s) =>
  String(s || '')
    .replace(/[[\]]/g, '')
    .replace(/\s+/g, ' ')
    .trim()
    .toLocaleLowerCase();

const escapeRe = (s) => s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');

function templateRegex(text) {
  if (!/\{\w+\}/.test(text)) return null;
  const parts = norm(text).split(/\{\w+\}/);
  if (parts.join('').trim().length < 3) return null;
  return new RegExp('^' + parts.map(escapeRe).join('.{0,40}?') + '$');
}

// Ji bo moda guherandinê: nivîsa ku li ser malperê hatiye tikandin dibîne.
// candidates: nivîsên ji elementê (rêza girîngiyê). entries: nivîsên zimanê niha + ALL.
export function findTextMatches(candidates, entries, overrides, limit = 8) {
  const prepared = entries.map((e) => {
    const value = effectiveText(e, overrides);
    return { e, value, n: norm(value), re: templateRegex(value) };
  });
  for (const raw of candidates) {
    const c = norm(raw);
    if (!c || c.length > 600) continue;
    const exact = prepared.filter((p) => p.n && p.n === c);
    if (exact.length) return exact.slice(0, limit).map((p) => p.e);
    const tpl = prepared.filter((p) => p.re && p.re.test(c));
    if (tpl.length) return tpl.slice(0, limit).map((p) => p.e);
  }
  // Wek çareya dawî: nivîsên ku di hundirê nivîsa tikandî de ne.
  for (const raw of candidates) {
    const c = norm(raw);
    if (!c || c.length > 600) continue;
    const inside = prepared
      .filter((p) => p.n.length >= 3 && c.includes(p.n))
      .sort((a, b) => b.n.length - a.n.length);
    if (inside.length) return inside.slice(0, limit).map((p) => p.e);
  }
  return [];
}
