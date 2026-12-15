// Rûpelên servera (api/): rûpela peyvê /ferheng/<peyv> û robots/sitemap.
// Bingeha daneyan nayê pirsîn: bersivên Supabase li vir têne çêkirin,
// loma ev test tenê HTML-a ku server dişîne kontrol dikin.
import { readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { afterEach, beforeEach, describe, expect, test, vi } from 'vitest';

// index.html ya rastîn, wek ku piştî `vite build` xuya dike.
const SHELL = readFileSync(fileURLToPath(new URL('../../index.html', import.meta.url)), 'utf8').replace(
  '/src/main.jsx',
  '/assets/index-test.js'
);

vi.mock('node:fs/promises', () => ({
  readFile: async () => {
    throw new Error('no dist in unit tests');
  }
}));

let rpcAnswers;
let rpcCalls;

beforeEach(() => {
  rpcCalls = [];
  rpcAnswers = {};
  vi.stubEnv('SITE_URL', 'https://kurdiklass.test');
  vi.stubGlobal('fetch', async (input, init = {}) => {
    const url = String(input);
    if (url.endsWith('/index.html')) return new Response(SHELL, { status: 200 });
    const m = /\/rest\/v1\/rpc\/(\w+)$/.exec(url);
    if (!m) throw new Error(`unexpected fetch ${url}`);
    const body = JSON.parse(init.body || '{}');
    rpcCalls.push({ name: m[1], body });
    const answer = rpcAnswers[m[1]];
    if (answer instanceof Error) return new Response('err', { status: 500 });
    return new Response(JSON.stringify(typeof answer === 'function' ? answer(body) : answer ?? []), {
      status: 200,
      headers: { 'Content-Type': 'application/json' }
    });
  });
});

afterEach(() => {
  vi.unstubAllGlobals();
  vi.unstubAllEnvs();
});

const wordPage = async (slug) => {
  const { GET } = await import('../../api/ferheng-word.js');
  const res = await GET(new Request(`https://kurdiklass.test/api/ferheng-word?w=${slug}`));
  return { res, html: await res.text() };
};

describe('rûpela peyvê', () => {
  test('pirtûk: sernav, wate, canonical û JSON-LD', async () => {
    rpcAnswers.ferheng_by_words = [
      { word: 'pirtûk', part_of_speech: 'navdêr', meaning_tr: 'kitap', meaning_en: 'book', meaning_ku: '' }
    ];
    rpcAnswers.ferheng_word_forms = [{ form: 'pirtûkên', label: 'pirjimar' }];
    const { res, html } = await wordPage('pirt%C3%BBk');
    expect(res.status).toBe(200);
    expect(res.headers.get('content-type')).toContain('text/html');
    expect(rpcCalls.find((c) => c.name === 'ferheng_by_words').body).toEqual({ words: ['pirtûk'] });
    expect(html).toContain('<title>pirtûk: kitap · Ferheng | KurdiKlass</title>');
    expect(html).toContain('<link rel="canonical" href="https://kurdiklass.test/ferheng/pirt%C3%BBk" />');
    expect(html).toContain('<meta name="robots" content="index,follow" />');
    expect(html).toContain('<h1>pirtûk</h1>');
    expect(html).toContain('<strong>Tirkî:</strong> kitap');
    expect(html).toContain('pirtûkên (pirjimar)');
    expect(html).toContain('"@type":"DefinedTerm"');
    expect(html).toContain('/assets/index-test.js');
    // Etîketên parvekirinê yên giştî carekê tên guhertin, ne du caran.
    expect(html.match(/property="og:title"/g)).toHaveLength(1);
  });

  test('nivîsa ji bingeha daneyan bi ewlehî tê nivîsîn', async () => {
    rpcAnswers.ferheng_by_words = [{ word: 'test', meaning_tr: '<script>alert(1)</script>' }];
    const { html } = await wordPage('test');
    expect(html).not.toContain('<script>alert(1)</script>');
    expect(html).toContain('alert(1)');
  });

  test('forma peyvê (pirtûkên) ber bi peyva bingehîn ve dibe', async () => {
    rpcAnswers.ferheng_forms = [{ form: 'pirtûkên', base: 'pirtûk', label: 'pirjimar' }];
    const { res, html } = await wordPage('pirt%C3%BBk%C3%AAn');
    expect(res.status).toBe(200);
    expect(html).toContain('<a href="/ferheng/pirt%C3%BBk">pirtûk</a>');
    expect(html).toContain('<meta name="robots" content="noindex,follow" />');
  });

  test('peyva tune: 404, lê malper dîsa vedibe', async () => {
    const { res, html } = await wordPage('tunebe');
    expect(res.status).toBe(404);
    expect(html).toContain('<div id="root">');
    expect(html).toContain('noindex');
  });

  test('bingeha daneyan negihîşt: malpera asayî', async () => {
    rpcAnswers.ferheng_by_words = new Error('down');
    const { res, html } = await wordPage('pirt%C3%BBk');
    expect(res.status).toBe(200);
    expect(html).toContain('<div id="root"></div>');
  });

  test('bê peyv: diçe /ferheng', async () => {
    const { res } = await wordPage('');
    expect(res.status).toBe(308);
    expect(res.headers.get('location')).toBe('https://kurdiklass.test/ferheng');
  });
});

describe('robots û sitemap', () => {
  const sitemap = async (query) => {
    const { GET } = await import('../../api/sitemap.js');
    const res = await GET(new Request(`https://kurdiklass.test/api/sitemap?${query}`));
    return { res, body: await res.text() };
  };

  test('robots.txt rêveberiyê vedişêre û sitemap nîşan dide', async () => {
    const { res, body } = await sitemap('type=robots');
    expect(res.status).toBe(200);
    expect(body).toContain('Disallow: /reveber');
    expect(body).toContain('Sitemap: https://kurdiklass.test/sitemap.xml');
  });

  test('sitemap.xml pelên peyvan dihejmêre', async () => {
    rpcAnswers.ferheng_sitemap_count = 45000;
    const { body } = await sitemap('type=index');
    expect(body).toContain('https://kurdiklass.test/sitemaps/pages.xml');
    expect(body).toContain('https://kurdiklass.test/sitemaps/ferheng-3.xml');
    expect(body).not.toContain('ferheng-4.xml');
  });

  test('pelê peyvan navnîşanên rast didin', async () => {
    rpcAnswers.ferheng_sitemap_words = ['pirtûk', 'av û nan'];
    const { body } = await sitemap('type=words&n=1');
    expect(body).toContain('<loc>https://kurdiklass.test/ferheng/pirt%C3%BBk</loc>');
    expect(body).toContain('<loc>https://kurdiklass.test/ferheng/av_%C3%BB_nan</loc>');
    expect(rpcCalls[0].body).toEqual({ page_offset: 0, page_size: 20000 });
  });
});
