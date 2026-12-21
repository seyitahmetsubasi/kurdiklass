import { readFileSync } from 'node:fs';
import { afterEach, describe, expect, it, vi } from 'vitest';
import {
  adminStep,
  isFullCode,
  jwtClaims,
  normalizeCode,
  serverAalOk,
  unverifiedTotp,
  verifiedTotp
} from '../../src/admin/mfa.js';
import MFA_TEXT, { MFA_LANGS } from '../../src/admin/mfaText.js';

const b64url = (obj) => Buffer.from(JSON.stringify(obj)).toString('base64url');
const token = (claims) => `${b64url({ alg: 'HS256' })}.${b64url(claims)}.sig`;
const verified = { id: 'f1', factor_type: 'totp', status: 'verified' };
const unverified = { id: 'f2', factor_type: 'totp', status: 'unverified' };

describe('piştrastkirina du-gavî ya rêveberiyê', () => {
  it('kod tenê 6 reqem e', () => {
    expect(normalizeCode('12 34-56 7')).toBe('123456');
    expect(normalizeCode('abc')).toBe('');
    expect(isFullCode('123456')).toBe(true);
    expect(isFullCode('12345')).toBe(false);
  });

  it('gava pêş ji asta piştrastkirinê', () => {
    expect(adminStep({ currentLevel: 'aal2', nextLevel: 'aal2' })).toBe('ok');
    expect(adminStep({ currentLevel: 'aal1', nextLevel: 'aal2' })).toBe('code');
    expect(adminStep({ currentLevel: 'aal1', nextLevel: 'aal1' })).toBe('enroll');
    expect(adminStep(null)).toBe('enroll');
  });

  it('amûrên piştrastkirî û nîvco ji hev cuda dike', () => {
    expect(verifiedTotp([verified, unverified]).map((f) => f.id)).toEqual(['f1']);
    expect(unverifiedTotp([verified, unverified]).map((f) => f.id)).toEqual(['f2']);
    expect(verifiedTotp(undefined)).toEqual([]);
  });

  it('JWT dixwîne (bi tîpên ne-ASCII jî)', () => {
    expect(jwtClaims(token({ aal: 'aal2', n: 'Rêveber' }))).toEqual({ aal: 'aal2', n: 'Rêveber' });
    expect(jwtClaims('xerab')).toBeNull();
  });

  it('server: bê amûr aal1 hîn derbas dibe, bi amûr aal2 divê', () => {
    expect(serverAalOk({ factors: [] }, token({ aal: 'aal1' }))).toBe(true);
    expect(serverAalOk({ factors: [unverified] }, token({ aal: 'aal1' }))).toBe(true);
    expect(serverAalOk({ factors: [verified] }, token({ aal: 'aal1' }))).toBe(false);
    expect(serverAalOk({ factors: [verified] }, token({ aal: 'aal2' }))).toBe(true);
  });

  it('nivîs bi 10 zimanan in û heman mifte hene', () => {
    expect(MFA_LANGS.sort()).toEqual(['AR', 'CKB', 'DE', 'EN', 'FA', 'FR', 'IT', 'KU', 'TR', 'ZZA']);
    const keys = Object.keys(MFA_TEXT.KU).sort();
    for (const lang of MFA_LANGS) {
      expect(Object.keys(MFA_TEXT[lang]).sort()).toEqual(keys);
      for (const k of keys) expect(MFA_TEXT[lang][k].trim().length).toBeGreaterThan(0);
      expect(MFA_TEXT[lang].sec_added).toContain('{date}');
    }
  });

  it('panel tenê piştî aal2 vedibe (App.jsx rola tenê bes nabîne)', () => {
    const app = readFileSync(new URL('../../src/App.jsx', import.meta.url), 'utf8');
    expect(app).not.toMatch(/setIsAdmin\(true\)/);
    expect(app).not.toMatch(/setIsAdmin\(user\?\.app_metadata/);
    expect(app).toContain('adminStep(');
    expect(app).toContain('jwtClaims(session?.access_token)');
  });

  describe('/api/r2-upload?check=1 bi amûra piştrastkirî', () => {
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

    const run = async (claims) => {
      for (const [k, v] of Object.entries(env)) vi.stubEnv(k, v);
      vi.stubGlobal(
        'fetch',
        vi.fn(async () => new Response(JSON.stringify({ app_metadata: { role: 'admin' }, factors: [verified] }), { status: 200 }))
      );
      const { GET } = await import('../../api/r2-upload.js');
      return GET(
        new Request('https://kurdiklass.test/api/r2-upload?check=1', {
          headers: { authorization: `Bearer ${token(claims)}` }
        })
      );
    };

    it('bê kod (aal1) 403 mfa_required', async () => {
      const res = await run({ aal: 'aal1' });
      expect(res.status).toBe(403);
      expect((await res.json()).error).toBe('mfa_required');
    });

    it('bi kod (aal2) derbas dibe', async () => {
      const res = await run({ aal: 'aal2' });
      expect(res.status).toBe(200);
    });
  });
});
