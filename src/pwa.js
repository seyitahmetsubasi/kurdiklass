// Sepana telefonê (PWA): service worker û pêşniyara "Telefona yükle".
// Mantiq li vir e, bê React, da ku testên yekîneyê wê biceribînin.

const DISMISS_KEY = 'kurdiklass_install_dismissed';
const VISITS_KEY = 'kurdiklass_visits';
const SESSION_KEY = 'kurdiklass_visit_counted';
export const SNOOZE_DAYS = 14;
export const MIN_VISITS = 2;

let deferredPrompt = null;
let installed = false;
const listeners = new Set();

function notify() {
  listeners.forEach((fn) => fn());
}

export function subscribeInstall(fn) {
  listeners.add(fn);
  return () => listeners.delete(fn);
}

export function hasInstallPrompt() {
  return Boolean(deferredPrompt);
}

export function wasInstalled() {
  return installed;
}

// Gerok (Android Chrome, Edge, komputer) dibêje "dikare were danîn".
// Bûyer dikare berî React were; loma ev pir zû, di main.jsx de, tê gazîkirin.
export function captureInstallPrompt(win = typeof window !== 'undefined' ? window : null) {
  if (!win) return;
  win.addEventListener('beforeinstallprompt', (event) => {
    event.preventDefault();
    deferredPrompt = event;
    notify();
  });
  win.addEventListener('appinstalled', () => {
    deferredPrompt = null;
    installed = true;
    notify();
  });
}

export async function runInstallPrompt() {
  const event = deferredPrompt;
  if (!event) return 'unavailable';
  deferredPrompt = null;
  notify();
  try {
    await event.prompt();
    const choice = await event.userChoice;
    return choice && choice.outcome === 'accepted' ? 'accepted' : 'dismissed';
  } catch {
    return 'dismissed';
  }
}

export function registerServiceWorker(win = typeof window !== 'undefined' ? window : null) {
  if (!win || !('serviceWorker' in win.navigator)) return;
  const start = () => {
    win.navigator.serviceWorker.register('/sw.js', { scope: '/' }).catch(() => {
      // Heke tomar nebe jî malper wek berê dixebite.
    });
  };
  if (win.document.readyState === 'complete') start();
  else win.addEventListener('load', start, { once: true });
}

export function isStandalone(win = typeof window !== 'undefined' ? window : null) {
  if (!win) return false;
  try {
    if (win.matchMedia && win.matchMedia('(display-mode: standalone)').matches) return true;
  } catch {
    // tiştek nake
  }
  return Boolean(win.navigator && win.navigator.standalone);
}

// iPhone/iPad: Safari "beforeinstallprompt" nade; rêberiya "Parve bike → Li ekrana sereke zêde bike" tê nîşandan.
// Gerokên nav sepanan (Instagram, Facebook…) nikarin zêde bikin, loma li wir tiştek nayê nîşandan.
export function isIos(ua = '', platform = '', maxTouchPoints = 0) {
  if (/iPhone|iPad|iPod/i.test(ua)) return true;
  // iPadOS 13+ xwe wek Mac nîşan dide.
  return platform === 'MacIntel' && maxTouchPoints > 1;
}

export function isInAppBrowser(ua = '') {
  return /FBAN|FBAV|Instagram|Line\/|Twitter|TikTok|Snapchat|GSA\//i.test(ua);
}

export function iosCanAddToHome(ua = '', platform = '', maxTouchPoints = 0) {
  return isIos(ua, platform, maxTouchPoints) && !isInAppBrowser(ua);
}

function readNumber(storage, key) {
  try {
    const n = Number(storage.getItem(key));
    return Number.isFinite(n) ? n : 0;
  } catch {
    return 0;
  }
}

// Her danişîn carekê tê jimartin (sessionStorage).
export function countVisit(local, session) {
  try {
    if (session.getItem(SESSION_KEY)) return readNumber(local, VISITS_KEY);
    session.setItem(SESSION_KEY, '1');
    const next = readNumber(local, VISITS_KEY) + 1;
    local.setItem(VISITS_KEY, String(next));
    return next;
  } catch {
    return 0;
  }
}

export function dismissInstall(local, now = Date.now()) {
  try {
    local.setItem(DISMISS_KEY, String(now));
  } catch {
    // tiştek nake
  }
}

export function isSnoozed(local, now = Date.now()) {
  const at = readNumber(local, DISMISS_KEY);
  return at > 0 && now - at < SNOOZE_DAYS * 24 * 60 * 60 * 1000;
}

// Banner kengê tê nîşandan: ne di sepanê de, ne ji rêveber re, ne di serdana yekem de,
// ne piştî "Paşê" (14 roj), û tenê dema danîn bi rastî gengaz e.
export function shouldShowInstallBanner({
  standalone,
  admin,
  visits,
  snoozed,
  canPrompt,
  iosAddable,
  mobile,
  otherBanner
}) {
  if (standalone || admin || snoozed || otherBanner) return false;
  if (!mobile) return false;
  if (visits < MIN_VISITS) return false;
  return Boolean(canPrompt || iosAddable);
}
