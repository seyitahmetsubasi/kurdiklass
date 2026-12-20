import { readFileSync } from 'node:fs';
import { afterEach, describe, expect, it, vi } from 'vitest';

// Sernavên ewlehiyê û kontrola sazkirina R2 tenê ji bo rêveberê.
describe('ewlehî', () => {
  it('vercel.json sernavên ewlehiyê ji hemû rûpelan re dişîne', () => {
    const cfg = JSON.parse(readFileSync(new URL('../../vercel.json', import.meta.url), 'utf8'));
    const all = cfg.headers.find((h) => h.source === '/(.*)');
    expect(all).toBeTruthy();
    const get = (k) => all.headers.find((h) => h.key === k)?.value;
    expect(get('X-Frame-Options')).toBe('DENY');
    expect(get('Content-Security-Policy')).toContain("frame-ancestors 'none'");
    expect(get('X-Content-Type-Options')).toBe('nosniff');
    expect(get('Referrer-Policy')).toBeTruthy();
    // Mîkrofon tenê ji bo malperê bi xwe (rêveber dengên dersan tomar dike), ne ji bo çarçoveyên biyanî.
    expect(get('Permissions-Policy')).toContain('microphone=(self)');
    expect(get('Permissions-Policy')).toContain('camera=()');
  });

  describe('/api/r2-upload?check=1', () => {
    const env = {
      R2_ACCOUNT_ID: '0123456789abcdef0123456789abcdef',
      R2_ACCESS_KEY_ID: 'test-id',
      R2_SECRET_ACCESS_KEY: 'test-secret',
      R2_BUCKET: 'test-bucket',
      R2_PUBLIC_URL: 'https://example.invalid'
    };
    afterEach(() => {
      vi.unstubAllEnvs();
      vi.unstubAllGlobals();
    });

    it('bê têketinê 401 vedigerîne û tu bang nake', async () => {
      for (const [k, v] of Object.entries(env)) vi.stubEnv(k, v);
      const fetchMock = vi.fn();
      vi.stubGlobal('fetch', fetchMock);
      const { GET } = await import('../../api/r2-upload.js');
      const res = await GET(new Request('https://kurdiklass.test/api/r2-upload?check=1'));
      expect(res.status).toBe(401);
      expect(fetchMock).not.toHaveBeenCalled();
    });

    it('bê check, agahiya giştî hîn jî tê dayîn', async () => {
      for (const [k, v] of Object.entries(env)) vi.stubEnv(k, v);
      const { GET } = await import('../../api/r2-upload.js');
      const res = await GET(new Request('https://kurdiklass.test/api/r2-upload'));
      expect(res.status).toBe(200);
      const body = await res.json();
      expect(body.r2).toBe(true);
      expect(JSON.stringify(body)).not.toContain('test-secret');
    });
  });
});
