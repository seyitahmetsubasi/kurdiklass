// 2026-12-26: piştî weşanekê CSS-a kevn wek index.html (bi bîra 1 salî) hat dayîn û
// malper bê şêwe xuya bû. Ev test nahêlin ku ew dîsa çêbibe.
import { describe, expect, it } from 'vitest';
import fs from 'node:fs';
import handler from '../../api/asset-missing.js';

const vercel = JSON.parse(fs.readFileSync(new URL('../../vercel.json', import.meta.url), 'utf8'));
const sw = fs.readFileSync(new URL('../../public/sw.js', import.meta.url), 'utf8');

describe('pelên /assets/', () => {
  it('rêya giştî (SPA) /assets/ nagire, pelê tune diçe 404', () => {
    const last = vercel.rewrites[vercel.rewrites.length - 1];
    expect(last.destination).toBe('/index.html');
    const re = new RegExp(`^${last.source}$`);
    expect(re.test('/assets/index-abc.css')).toBe(false);
    expect(re.test('/hin-bibe')).toBe(true);
    expect(vercel.rewrites.some((r) => r.source === '/assets/:path*' && r.destination === '/api/asset-missing')).toBe(true);
  });

  it('404 bê bîr e', () => {
    const headers = {};
    const res = { setHeader: (k, v) => (headers[k] = v), end: () => {}, statusCode: 200 };
    handler({}, res);
    expect(res.statusCode).toBe(404);
    expect(headers['Cache-Control']).toContain('no-store');
  });

  it('service worker rûpela HTML wek pelê /assets/ tomar nake', () => {
    const fn = sw.slice(sw.indexOf('async function cacheFirst'), sw.indexOf('async function networkFirst'));
    expect(fn).toContain('!isHtml(response)');
    expect(sw).not.toContain("const VERSION = 'v1'");
  });
});
