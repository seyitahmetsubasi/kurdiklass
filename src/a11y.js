// Mîhengên gihîştbariyê: tenê di vê cîhazê de (localStorage) tên parastin.
// Ti tişt ji malperê dernakeve; tîpa dîsleksiyayê jî ji malperê bixwe tê.

const KEY = 'kurdiklass_a11y';
export const A11Y_DEFAULTS = { size: 0, contrast: false, motion: false, font: false, spacing: false };

const listeners = new Set();
let current = { ...A11Y_DEFAULTS };
let fontLoaded = false;

export function loadA11y() {
  try {
    const raw = JSON.parse(localStorage.getItem(KEY) || '{}');
    const size = [0, 1, 2].includes(raw.size) ? raw.size : 0;
    return {
      size,
      contrast: raw.contrast === true,
      motion: raw.motion === true,
      font: raw.font === true,
      spacing: raw.spacing === true
    };
  } catch {
    return { ...A11Y_DEFAULTS };
  }
}

function loadReadableFont() {
  if (fontLoaded) return;
  fontLoaded = true;
  import('@fontsource/opendyslexic/latin-400.css');
  import('@fontsource/opendyslexic/latin-700.css');
}

export function applyA11y(settings) {
  current = { ...A11Y_DEFAULTS, ...settings };
  if (typeof document === 'undefined') return;
  const root = document.documentElement;
  root.classList.toggle('kk-size-1', current.size === 1);
  root.classList.toggle('kk-size-2', current.size === 2);
  root.classList.toggle('kk-contrast', current.contrast);
  root.classList.toggle('kk-reduce-motion', current.motion);
  root.classList.toggle('kk-font-readable', current.font);
  root.classList.toggle('kk-spacing', current.spacing);
  if (current.font) loadReadableFont();
}

export function getA11y() {
  return current;
}

export function setA11y(patch) {
  const next = { ...current, ...patch };
  applyA11y(next);
  try {
    const isDefault = Object.keys(A11Y_DEFAULTS).every((k) => next[k] === A11Y_DEFAULTS[k]);
    if (isDefault) localStorage.removeItem(KEY);
    else localStorage.setItem(KEY, JSON.stringify(next));
  } catch {
    /* cîhaz destûrê nade; mîheng tenê heta girtina rûpelê dimîne */
  }
  listeners.forEach((fn) => fn(next));
}

export function subscribeA11y(fn) {
  listeners.add(fn);
  return () => listeners.delete(fn);
}

// Berî ku malper xuya bibe, da ku rûpel bi mezinahiya rast vebe.
export function initA11y() {
  applyA11y(loadA11y());
}
