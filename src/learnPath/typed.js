// Bersiva nivîskî (wek Duolingo / Busuu): şagirt peyv an hevokê bi Kurmancî dinivîse.
// Tîpên mezin/biçûk, valahiyên zêde û xalbendiya dawiyê ne girîng in.
// Tîpên bê kumik (e ji bo ê, s ji bo ş …) tên qebûlkirin, lê not tê nîşandan.

// Tîpên taybet ên Kurmancî (ji bo tuşên li ser ekranê).
export const KURDISH_KEYS = ["ê", "î", "û", "ç", "ş"];

// Hemû 31 tîpên alfabeya Kurmancî, bi rêza alfabeyê (ji bo klavyeya tevahî ya
// bersiva nivîskî: şagirt dikare her bersivê tenê bi tuşên li ser ekranê binivîse).
export const KURMANJI_ALPHABET = [
  "a", "b", "c", "ç", "d", "e", "ê", "f", "g", "h", "i",
  "î", "j", "k", "l", "m", "n", "o", "p", "q", "r",
  "s", "ş", "t", "u", "û", "v", "w", "x", "y", "z",
];

// Rêzên klavyeya tevahî (11 · 10 · 10).
export const KURMANJI_KEY_ROWS = [
  KURMANJI_ALPHABET.slice(0, 11),
  KURMANJI_ALPHABET.slice(11, 21),
  KURMANJI_ALPHABET.slice(21),
];

// Tîpa mezin a Kurmancî (i → I, ne İ ya Tirkî).
export const kuUpper = (ch) => String(ch).toUpperCase();

// Tîpa bê kumik a her tîpeke taybet (ı ji klavyeya Tirkî jî tê).
const FOLD = {
  ê: "e",
  î: "i",
  û: "u",
  ç: "c",
  ş: "s",
  ı: "i",
  â: "a",
  ô: "o",
  ö: "o",
  ü: "u",
  ğ: "g",
  é: "e",
  í: "i",
  ú: "u",
};

// Nivîsê sade dike: tîpên biçûk, bê xalbendî, yek valahî di navbera peyvan de.
export function normTyped(text) {
  return String(text || "")
    .normalize("NFC")
    .replace(/İ/g, "i")
    .replace(/I/g, "i")
    .toLowerCase()
    .replace(/[’'`´]/g, "")
    .replace(/[^\p{L}\p{N}]+/gu, " ")
    .trim();
}

// Tîpên bi kumik dike tîpên sade (ji bo berhevdana "bê kumik").
export function foldTyped(text) {
  return normTyped(text).replace(/[êîûçşıâôöüğéíú]/g, (c) => FOLD[c] || c);
}

// Dûrahiya Levenshtein (çend tîp divê werin guhertin).
export function editDistance(a, b) {
  const s = String(a);
  const t = String(b);
  if (s === t) return 0;
  const prev = Array.from({ length: t.length + 1 }, (_, j) => j);
  for (let i = 1; i <= s.length; i += 1) {
    let diag = prev[0];
    prev[0] = i;
    for (let j = 1; j <= t.length; j += 1) {
      const tmp = prev[j];
      prev[j] = Math.min(
        prev[j] + 1,
        prev[j - 1] + 1,
        diag + (s[i - 1] === t[j - 1] ? 0 : 1),
      );
      diag = tmp;
    }
  }
  return prev[t.length];
}

// Tîpên taybet ên ku di bersiva rast de hene lê şagirt bê kumik nivîsandine.
function missedHats(input, answer) {
  const a = normTyped(answer);
  const b = normTyped(input);
  if (a.length !== b.length) return [];
  const out = [];
  for (let i = 0; i < a.length; i += 1) {
    if (a[i] !== b[i] && FOLD[a[i]] && !out.includes(a[i])) out.push(a[i]);
  }
  return out;
}

// Hejmara tîpan bê valahî (ji bo şaşiya nivîsandinê: tenê peyvên dirêj).
const letterCount = (text) => normTyped(text).replace(/\s/g, "").length;
export const TYPO_MIN_LETTERS = 6;

/**
 * Bersiva nivîskî kontrol dike.
 * ex: { answer, accept?: [], others?: [] } — others: peyvên din ên yekîneyê
 *     (şaşiyeke nivîsandinê ku dibe peyveke din nayê qebûlkirin).
 * Encam: { ok, kind: 'exact' | 'hats' | 'typo' | 'wrong' | 'empty', expected, hats }
 */
export function checkTyped(ex, input) {
  const answers = [ex.answer, ...(ex.accept || [])].filter(Boolean);
  const expected = answers[0] || "";
  const mine = normTyped(input);
  if (!mine) return { ok: false, kind: "empty", expected, hats: [] };
  for (const a of answers) {
    if (normTyped(a) === mine)
      return { ok: true, kind: "exact", expected: a, hats: [] };
  }
  const folded = foldTyped(input);
  for (const a of answers) {
    if (foldTyped(a) === folded) {
      return {
        ok: true,
        kind: "hats",
        expected: a,
        hats: missedHats(input, a),
      };
    }
  }
  const others = new Set((ex.others || []).map(foldTyped));
  if (!others.has(folded)) {
    for (const a of answers) {
      if (
        letterCount(a) >= TYPO_MIN_LETTERS &&
        editDistance(foldTyped(a), folded) === 1
      ) {
        return { ok: true, kind: "typo", expected: a, hats: [] };
      }
    }
  }
  return { ok: false, kind: "wrong", expected, hats: [] };
}

// Tîpekê li cihê nîşanderê di qada nivîsê de bi cih dike.
// Nirx: { value, caret } — nivîsa nû û cihê nîşanderê.
export function insertAt(value, start, end, text) {
  const v = String(value || "");
  const s = Math.max(0, Math.min(start ?? v.length, v.length));
  const e = Math.max(s, Math.min(end ?? s, v.length));
  return { value: v.slice(0, s) + text + v.slice(e), caret: s + text.length };
}

// Tîpa berî nîşanderê (an nivîsa bijartî) jê dibe.
// Nirx: { value, caret } — nivîsa nû û cihê nîşanderê.
export function deleteAt(value, start, end) {
  const v = String(value || "");
  const s = Math.max(0, Math.min(start ?? v.length, v.length));
  const e = Math.max(s, Math.min(end ?? s, v.length));
  if (e > s) return { value: v.slice(0, s) + v.slice(e), caret: s };
  if (s === 0) return { value: v, caret: 0 };
  const chars = Array.from(v.slice(0, s));
  chars.pop();
  const head = chars.join("");
  return { value: head + v.slice(s), caret: head.length };
}
