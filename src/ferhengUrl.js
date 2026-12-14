// Ferheng word addresses: /ferheng/<word>
// Spaces become "_" (no dictionary word contains "_"); the rest is percent-encoded,
// except "/" which stays readable (a few proverbs contain it).
// Shared by the site (src/App.jsx) and the server pages (api/ferheng-word.js).

export const FERHENG_BASE_PATH = '/ferheng';

export function ferhengWordSlug(word) {
  return String(word || '')
    .trim()
    .replace(/\s+/g, '_')
    .split('/')
    .map((part) => encodeURIComponent(part))
    .join('/');
}

export function ferhengWordPath(word) {
  const slug = ferhengWordSlug(word);
  return slug ? `${FERHENG_BASE_PATH}/${slug}` : FERHENG_BASE_PATH;
}

function safeDecode(text) {
  let out = String(text || '');
  // Some hosts hand the value over encoded twice; decode while it still changes.
  for (let i = 0; i < 2 && /%[0-9a-f]{2}/i.test(out); i++) {
    try {
      out = decodeURIComponent(out);
    } catch {
      break;
    }
  }
  return out;
}

// "pirt%C3%BBk" or "pirtûk_û_kitêb" -> word. Empty string when there is no word.
export function ferhengWordFromSlug(slug) {
  return safeDecode(slug).replace(/_/g, ' ').replace(/\s+/g, ' ').trim().slice(0, 200);
}

// "/ferheng/pirt%C3%BBk" -> "pirtûk"; "/ferheng" -> ""; other paths -> null.
export function ferhengWordFromPath(pathname) {
  const m = /^\/ferheng(?:\/(.*))?$/.exec(String(pathname || '').replace(/\/+$/, ''));
  if (!m) return null;
  return m[1] ? ferhengWordFromSlug(m[1]) : '';
}
