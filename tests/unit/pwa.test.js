import { existsSync, readFileSync } from 'node:fs';
import { describe, expect, it } from 'vitest';
import INSTALL_TEXT from '../../src/installText.js';
import SITE_TEXT from '../../src/home/siteText.js';
import {
  countVisit,
  dismissInstall,
  iosCanAddToHome,
  isSnoozed,
  shouldShowInstallBanner,
  SNOOZE_DAYS
} from '../../src/pwa.js';

const root = new URL('../../', import.meta.url);
const read = (p) => readFileSync(new URL(p, root));

function pngSize(buf) {
  // IHDR: firehî û bilindî di byte 16–23 de.
  return [buf.readUInt32BE(16), buf.readUInt32BE(20)];
}

function memoryStorage() {
  const m = new Map();
  return {
    getItem: (k) => (m.has(k) ? m.get(k) : null),
    setItem: (k, v) => m.set(k, String(v))
  };
}

describe('sepana telefonê: manifest', () => {
  const manifest = JSON.parse(read('public/manifest.webmanifest').toString());

  it('agahiyên ku gerok ji bo danînê dixwazin hene', () => {
    expect(manifest.name).toBe('KurdiKlass');
    expect(manifest.short_name.length).toBeLessThanOrEqual(12);
    expect(manifest.start_url).toBe('/');
    expect(manifest.id).toBe('/');
    expect(manifest.display).toBe('standalone');
    expect(manifest.theme_color).toBe('#1F5A45');
    expect(manifest.background_color).toBe('#FAF7F2');
  });

  it('her ikon heye û mezinahiya wê rast e (192, 512, maskable)', () => {
    for (const icon of manifest.icons) {
      const path = `public${icon.src}`;
      expect(existsSync(new URL(path, root)), path).toBe(true);
      const [w, h] = pngSize(read(path));
      expect(`${w}x${h}`).toBe(icon.sizes);
    }
    const any = manifest.icons.filter((i) => (i.purpose || 'any') === 'any').map((i) => i.sizes);
    const maskable = manifest.icons.filter((i) => i.purpose === 'maskable').map((i) => i.sizes);
    expect(any).toEqual(expect.arrayContaining(['192x192', '512x512']));
    expect(maskable).toEqual(expect.arrayContaining(['192x192', '512x512']));
    expect(pngSize(read('public/apple-touch-icon.png'))).toEqual([180, 180]);
  });

  it('kurteriyên (shortcuts) diçin rûpelên heyî', () => {
    const urls = manifest.shortcuts.map((s) => s.url);
    expect(urls).toEqual(['/hin-bibe', '/ferheng']);
    for (const s of manifest.shortcuts) expect(existsSync(new URL(`public${s.icons[0].src}`, root))).toBe(true);
  });

  it('index.html manifest û ikona iPhone girê dide', () => {
    const html = read('index.html').toString();
    expect(html).toContain('rel="manifest" href="/manifest.webmanifest"');
    expect(html).toContain('rel="apple-touch-icon" href="/apple-touch-icon.png"');
    expect(html).toContain('name="theme-color" content="#1F5A45"');
  });
});

describe('sepana telefonê: service worker', () => {
  const sw = read('public/sw.js').toString();

  it('tenê daxwazên GET ên vê malperê digire; /api, Supabase û R2 rasterast diçin', () => {
    expect(sw).toContain("request.method !== 'GET'");
    expect(sw).toContain('url.origin !== self.location.origin');
    expect(sw).toContain("url.pathname.startsWith('/api/')");
  });

  it('rûpel pêşî ji torê tên (koda kevn nayê nîşandan), bê înternet offline.html', () => {
    expect(sw).toMatch(/handleNavigation[\s\S]*fetch\(event\.request\)/);
    expect(sw).toContain("'/offline.html'");
    expect(existsSync(new URL('public/offline.html', root))).toBe(true);
    expect(sw).toContain('skipWaiting');
    expect(sw).toContain('clients.claim');
  });

  it('vercel.json sw.js qet di bîra gerokê de nahêle', () => {
    const cfg = JSON.parse(read('vercel.json').toString());
    const h = cfg.headers.find((x) => x.source === '/sw.js');
    expect(h.headers.find((x) => x.key === 'Cache-Control').value).toContain('no-cache');
  });

  it('rûpela bê înternet bi 10 zimanan e', () => {
    const html = read('public/offline.html').toString();
    for (const lang of ['KU', 'ZZA', 'CKB', 'TR', 'EN', 'DE', 'FR', 'IT', 'AR', 'FA']) {
      expect(html).toContain(`${lang}: [`);
    }
  });
});

describe('sepana telefonê: banner', () => {
  const base = {
    standalone: false,
    admin: false,
    visits: 2,
    snoozed: false,
    canPrompt: true,
    iosAddable: false,
    mobile: true,
    otherBanner: false
  };

  it('li telefonê ji serdana duyem û pê ve xuya dibe', () => {
    expect(shouldShowInstallBanner(base)).toBe(true);
    expect(shouldShowInstallBanner({ ...base, canPrompt: false, iosAddable: true })).toBe(true);
  });

  it('nayê nîşandan: serdana yekem, rêveber, sepan jixwe vekirî, piştî "Paşê", komputer, bannera ziman', () => {
    expect(shouldShowInstallBanner({ ...base, visits: 1 })).toBe(false);
    expect(shouldShowInstallBanner({ ...base, admin: true })).toBe(false);
    expect(shouldShowInstallBanner({ ...base, standalone: true })).toBe(false);
    expect(shouldShowInstallBanner({ ...base, snoozed: true })).toBe(false);
    expect(shouldShowInstallBanner({ ...base, mobile: false })).toBe(false);
    expect(shouldShowInstallBanner({ ...base, otherBanner: true })).toBe(false);
    expect(shouldShowInstallBanner({ ...base, canPrompt: false, iosAddable: false })).toBe(false);
  });

  it('serdan her danişînê carekê tê jimartin', () => {
    const local = memoryStorage();
    expect(countVisit(local, memoryStorage())).toBe(1);
    const session = memoryStorage();
    expect(countVisit(local, session)).toBe(2);
    expect(countVisit(local, session)).toBe(2);
  });

  it('"Paşê" 14 rojan bannerê vedişêre', () => {
    const local = memoryStorage();
    const now = Date.UTC(2026, 11, 21);
    expect(isSnoozed(local, now)).toBe(false);
    dismissInstall(local, now);
    expect(isSnoozed(local, now + 1000)).toBe(true);
    expect(isSnoozed(local, now + (SNOOZE_DAYS + 1) * 86400000)).toBe(false);
  });

  it('iPhone û iPad tên naskirin; gerokên nav Instagram/Facebook na', () => {
    const iphone = 'Mozilla/5.0 (iPhone; CPU iPhone OS 18_1 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/18.1 Mobile/15E148 Safari/604.1';
    expect(iosCanAddToHome(iphone, 'iPhone', 5)).toBe(true);
    expect(iosCanAddToHome('Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) Safari/605.1.15', 'MacIntel', 5)).toBe(true);
    expect(iosCanAddToHome(`${iphone} Instagram 300.0`, 'iPhone', 5)).toBe(false);
    expect(iosCanAddToHome('Mozilla/5.0 (Linux; Android 14; Pixel 7) Chrome/131 Mobile Safari/537.36', 'Linux armv8l', 5)).toBe(false);
  });
});

describe('sepana telefonê: nivîs bi 10 zimanan', () => {
  const keys = Object.keys(INSTALL_TEXT.KU);

  it('her ziman hemû nivîsan heye û di SITE_TEXT de ne (rêveber dikare biguherîne)', () => {
    for (const lang of ['KU', 'ZZA', 'CKB', 'TR', 'EN', 'DE', 'FR', 'IT', 'AR', 'FA']) {
      for (const k of keys) {
        expect(INSTALL_TEXT[lang][k], `${lang}.${k}`).toBeTruthy();
        expect(SITE_TEXT[lang][k], `SITE_TEXT ${lang}.${k}`).toBe(INSTALL_TEXT[lang][k]);
      }
    }
  });
});
