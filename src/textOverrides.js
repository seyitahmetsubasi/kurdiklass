// Nivîsên ku rêveber ji malperê guherandine (tabloya Supabase site_translations).
// Her rêz: lang + field_key + field_value. Ger rêzek tune be, nivîsa di kodê de
// tê nîşandan. Mifteyên bê pêşgir nivîsên kevn ên App.jsx in (UI_TRANSLATIONS).
//
// Pêşgir:
//   site.*      nivîsên sêwirana nû (src/home/siteText.js)
//   ferheng.*   nivîsên Ferhengê (FERHENG_TEXT)
//   learn.*     Rêya Hînbûnê: bişkok û rêber (learn.<key>), şablonên pirsan
//               (learn.prompt.<key>), navên karakteran (learn.name.<who>)
//   unit.<id>.* nivîsên yekîneyê (subtitle, description, meanings.<w>, notes.<w>,
//               lessons.<lesson>, captions.<c>, guide.<tip>.title|body|<gloss>)
// Ziman 'ALL': nivîsên ku ne girêdayî ziman in (sernavê yekîneyê û dersan,
// rêzên axaftinê yên Kurmancî).

export const ALL_LANG = 'ALL';

let store = {};
let version = 0;

// App vê bang dike dema rêz ji Supabase tên an tên guhertin.
export function setOverrideStore(map) {
  store = map || {};
  version += 1;
  return version;
}

export function getOverride(lang, key) {
  const v = store[lang] && store[lang][key];
  return typeof v === 'string' && v !== '' ? v : undefined;
}

export function getOverrideAll(key) {
  return getOverride(ALL_LANG, key);
}

// Nivîsên objektekê bi pêşgirekê re li ser hev dike.
export function withOverrides(obj, lang, prefix) {
  const map = store[lang];
  if (!map) return obj;
  let out = obj;
  Object.keys(map).forEach((k) => {
    if (!k.startsWith(prefix)) return;
    const v = map[k];
    if (typeof v !== 'string' || v === '') return;
    if (out === obj) out = { ...obj };
    out[k.slice(prefix.length)] = v;
  });
  return out;
}
