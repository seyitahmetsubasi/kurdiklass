// Rêya Hînbûnê — yekîneyên rêzkirî.
// Yekîneyek nû: pelê wê di vê peldankê de çêke (wek silavdan.js)
// û li vê lîsteyê zêde bike. Rêz = rêza li ser rêyê.
import alfabe from './alfabe';
import silavdan from './silavdan';
import hevnasin from './hevnasin';
import karupise from './karupise';
import malbat from './malbat';
import jiyana from './jiyana';
import hobi from './hobi';
import hevi from './hevi';
import pedivi from './pedivi';
import levegerin from './levegerin';

const LEARN_PATH_UNITS = [alfabe, silavdan, hevnasin, karupise, malbat, jiyana, hobi, hevi, pedivi, levegerin];

export default LEARN_PATH_UNITS;

// Jimara UNÎTE ya yekîneyekê: tenê yên `numbered: false` tune ne tên jimartin
// (Alfabe û Silavdan bi navê xwe ne, Hevnasîn UNÎTE 1 e). Nirx: jimar an null.
export function unitNumber(unitId, units = LEARN_PATH_UNITS) {
  let n = 0;
  for (const u of units) {
    if (u.numbered !== false) n += 1;
    if (u.id === unitId) return u.numbered === false ? null : n;
  }
  return null;
}

// Etîketa li ser yekîneyê: "UNÎTE 1" an navê wê bi tîpên mezin ("ALFABE").
export function unitLabel(unitId, title, unitWord, units = LEARN_PATH_UNITS) {
  const n = unitNumber(unitId, units);
  return n == null ? String(title || '').toUpperCase() : `${unitWord} ${n}`;
}
