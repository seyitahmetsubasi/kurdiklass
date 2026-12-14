// robots.txt and sitemaps, so search engines can find every dictionary word page.
//   /robots.txt                 -> ?type=robots
//   /sitemap.xml                -> ?type=index   (lists the files below)
//   /sitemaps/pages.xml         -> ?type=pages   (the main sections)
//   /sitemaps/ferheng-N.xml     -> ?type=words&n=N (20,000 words each, N from 1)
// Only words that have a meaning are listed.

import { ferhengWordPath } from '../src/ferhengUrl.js';
import { escapeXml, rpc, siteOrigin } from './_ferheng.js';

const PER_FILE = 20000;
const SECTION_PATHS = ['/', '/ferheng', '/hin-bibe', '/ders', '/e-pirtuk', '/mamoste'];

function send(body, type, maxAge = 86400) {
  return new Response(body, {
    status: 200,
    headers: {
      'Content-Type': `${type}; charset=utf-8`,
      'Cache-Control': `public, max-age=3600, s-maxage=${maxAge}, stale-while-revalidate=604800`
    }
  });
}

function urlset(urls) {
  return `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls
    .map((u) => `<url><loc>${escapeXml(u)}</loc></url>`)
    .join('\n')}\n</urlset>\n`;
}

export async function GET(request) {
  const url = new URL(request.url);
  const type = url.searchParams.get('type') || 'index';
  const origin = siteOrigin(request);

  try {
    if (type === 'robots') {
      return send(
        `User-agent: *\nAllow: /\nDisallow: /reveber\n\nSitemap: ${origin}/sitemap.xml\n`,
        'text/plain'
      );
    }

    if (type === 'pages') {
      return send(urlset(SECTION_PATHS.map((p) => `${origin}${p}`)), 'application/xml');
    }

    if (type === 'words') {
      const n = Number.parseInt(url.searchParams.get('n') || '', 10);
      if (!Number.isFinite(n) || n < 1 || n > 100) {
        return new Response('Not found', { status: 404 });
      }
      const words = await rpc('ferheng_sitemap_words', {
        page_offset: (n - 1) * PER_FILE,
        page_size: PER_FILE
      });
      if (!Array.isArray(words) || words.length === 0) {
        return new Response('Not found', { status: 404 });
      }
      return send(urlset(words.map((w) => `${origin}${ferhengWordPath(w)}`)), 'application/xml');
    }

    const count = Number(await rpc('ferheng_sitemap_count', {})) || 0;
    const files = Math.max(1, Math.ceil(count / PER_FILE));
    const locs = [`${origin}/sitemaps/pages.xml`];
    for (let i = 1; i <= files; i++) locs.push(`${origin}/sitemaps/ferheng-${i}.xml`);
    const body = `<?xml version="1.0" encoding="UTF-8"?>\n<sitemapindex xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${locs
      .map((l) => `<sitemap><loc>${escapeXml(l)}</loc></sitemap>`)
      .join('\n')}\n</sitemapindex>\n`;
    return send(body, 'application/xml');
  } catch {
    return new Response('Sitemap is not available right now.', {
      status: 503,
      headers: { 'Retry-After': '600' }
    });
  }
}
