// Hejmar + peyv bi qaîdeya yekjimar/pirjimar a her zimanî (Intl.PluralRules).
// Mînak: "1 Tag in Folge" / "5 Tage in Folge", erebî "يوم واحد" / "3 أيام" / "11 يومًا".
// Kurmancî, Kirmanckî, Soranî, Tirkî û Farisî piştî hejmarê yekjimar bi kar tînin.

const LOCALES = {
  KU: 'ku',
  ZZA: 'tr',
  CKB: 'ckb',
  TR: 'tr',
  EN: 'en',
  DE: 'de',
  FR: 'fr',
  IT: 'it',
  AR: 'ar',
  FA: 'fa'
};

export const PLURAL_TEXTS = {
  // Rêza rojan (streak): ji bo hemû cihên ku "🔥 N roj" nîşan didin.
  streak: {
    KU: { other: '{n} roj rêz' },
    ZZA: { other: '{n} roje rêze' },
    CKB: { other: '{n} ڕۆژ بەدوای یەک' },
    TR: { other: '{n} gün seri' },
    EN: { other: '{n}-day streak' },
    DE: { one: '{n} Tag in Folge', other: '{n} Tage in Folge' },
    FR: { one: '{n} jour de suite', other: '{n} jours de suite' },
    IT: { one: '{n} giorno di fila', other: '{n} giorni di fila' },
    AR: {
      zero: 'سلسلة: {n} يوم',
      one: 'سلسلة: يوم واحد',
      two: 'سلسلة: يومان',
      few: 'سلسلة: {n} أيام',
      many: 'سلسلة: {n} يومًا',
      other: 'سلسلة: {n} يوم'
    },
    FA: { other: '{n} روز پیاپی' }
  },
  // Hejmara materyalan li Ders / Vîdeo.
  materials: {
    KU: { other: '{n} materyal' },
    ZZA: { other: '{n} materyalî' },
    CKB: { other: '{n} کەرەستە' },
    TR: { other: '{n} materyal' },
    EN: { one: '{n} material', other: '{n} materials' },
    DE: { one: '{n} Material', other: '{n} Materialien' },
    FR: { one: '{n} ressource', other: '{n} ressources' },
    IT: { one: '{n} materiale', other: '{n} materiali' },
    AR: {
      zero: '{n} مادة',
      one: 'مادة واحدة',
      two: 'مادتان',
      few: '{n} مواد',
      many: '{n} مادة',
      other: '{n} مادة'
    },
    FA: { other: '{n} مطلب' }
  }
};

const rulesCache = {};
function pluralCategory(lang, n) {
  const loc = LOCALES[lang] || 'en';
  try {
    if (!rulesCache[loc]) rulesCache[loc] = new Intl.PluralRules(loc);
    return rulesCache[loc].select(n);
  } catch {
    return n === 1 ? 'one' : 'other';
  }
}

export function pluralText(kind, lang, n) {
  const forms = (PLURAL_TEXTS[kind] && (PLURAL_TEXTS[kind][lang] || PLURAL_TEXTS[kind].EN)) || {};
  const cat = pluralCategory(lang, n);
  const tpl = forms[cat] || forms.other || '{n}';
  return tpl.replace('{n}', String(n));
}

export const streakText = (lang, n) => pluralText('streak', lang, n);
export const materialsCountText = (lang, n) => pluralText('materials', lang, n);
