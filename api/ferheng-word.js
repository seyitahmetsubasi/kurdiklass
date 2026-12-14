// Server page for one dictionary word: /ferheng/<word>
// Sends the normal site (index.html) with the word's own title, description,
// canonical address, link-preview tags and a plain HTML copy of the entry,
// so Google and chat apps (WhatsApp, Telegram...) see the word without running
// JavaScript. In the browser React then draws the full page as usual.

import { readFile } from 'node:fs/promises';
import path from 'node:path';
import { ferhengWordFromSlug, ferhengWordPath } from '../src/ferhengUrl.js';
import { escapeHtml, rpc, siteOrigin } from './_ferheng.js';

let shellCache = null;

async function loadShell(request) {
  if (shellCache) return shellCache;
  const candidates = [
    path.join(process.cwd(), 'dist', 'index.html'),
    path.join(process.cwd(), 'index.html')
  ];
  for (const file of candidates) {
    try {
      const html = await readFile(file, 'utf8');
      // Only the built file has the bundled script; the source index.html points at /src.
      if (html.includes('<div id="root">') && !html.includes('/src/main.jsx')) {
        shellCache = html;
        return html;
      }
    } catch {
      // try the next place
    }
  }
  const url = new URL(request.url);
  const res = await fetch(`${url.protocol}//${url.host}/index.html`);
  if (!res.ok) throw new Error(`index.html: HTTP ${res.status}`);
  shellCache = await res.text();
  return shellCache;
}

// Same clean-up the site uses for Wîkîferheng text.
function cleanText(text) {
  return String(text || '')
    .replace(/<br\s*\/?>/gi, '; ')
    .replace(/<[^>]+>/g, '')
    .replace(/\[\[([^|\]]+\|)?([^\]]+)\]\]/g, '$2')
    .replace(/\{\{[^}]*\}\}/g, '')
    .replace(/&[a-z]+;/gi, ' ')
    .replace(/([,;])\s*[,;]+/g, '$1')
    .replace(/\s{2,}/g, ' ')
    .replace(/^[;,\s]+|[;,\s]+$/g, '')
    .trim();
}

function buildEntry(rows) {
  if (!rows.length) return null;
  const lowerOnly = rows.find((r) => r.word === String(r.word).toLowerCase());
  const word = String((lowerOnly || rows[0]).word || '').trim();
  const senses = [];
  const seen = new Set();
  rows.forEach((r) => {
    const s = {
      pos: String(r.part_of_speech || '').trim().toLowerCase(),
      tr: cleanText(r.meaning_tr),
      en: cleanText(r.meaning_en),
      ku: cleanText(r.meaning_ku),
      ex: cleanText(r.example_sentence)
    };
    if (!s.tr && !s.en && !s.ku) return;
    const key = `${s.pos}|${s.tr}|${s.en}|${s.ku}`.toLowerCase();
    if (seen.has(key)) return;
    seen.add(key);
    senses.push(s);
  });
  return { word, senses };
}

function cut(text, max) {
  const t = String(text || '').replace(/\s+/g, ' ').trim();
  return t.length > max ? `${t.slice(0, max - 1).trimEnd()}…` : t;
}

// Wêneya parvekirinê ji heman navnîşanê tê (bo nimûne WhatsApp).
function ogImage(canonical) {
  try {
    return `${new URL(canonical).origin}/og-image.png`;
  } catch {
    return '/og-image.png';
  }
}

function setHead(html, { title, description, canonical, robots, jsonLd }) {
  // Etîketên parvekirinê yên giştî yên index.html radike, da ku du caran nebin.
  html = html.replace(/[ \t]*<!-- social:start -->[\s\S]*?<!-- social:end -->\n?/, '');
  const tags = [
    `<link rel="canonical" href="${escapeHtml(canonical)}" />`,
    `<meta name="robots" content="${robots}" />`,
    `<meta property="og:type" content="website" />`,
    `<meta property="og:site_name" content="KurdiKlass" />`,
    `<meta property="og:title" content="${escapeHtml(title)}" />`,
    `<meta property="og:description" content="${escapeHtml(description)}" />`,
    `<meta property="og:url" content="${escapeHtml(canonical)}" />`,
    `<meta property="og:image" content="${escapeHtml(ogImage(canonical))}" />`,
    `<meta property="og:image:width" content="1200" />`,
    `<meta property="og:image:height" content="630" />`,
    `<meta name="twitter:card" content="summary_large_image" />`,
    jsonLd
      ? `<script type="application/ld+json">${JSON.stringify(jsonLd).replace(/</g, '\\u003c')}</script>`
      : ''
  ]
    .filter(Boolean)
    .join('\n    ');
  return html
    .replace(/<title>[\s\S]*?<\/title>/i, `<title>${escapeHtml(title)}</title>`)
    .replace(
      /<meta\s+name="description"[^>]*>/i,
      `<meta name="description" content="${escapeHtml(description)}" />`
    )
    .replace(/<\/head>/i, `    ${tags}\n  </head>`);
}

function setBody(html, inner) {
  return html.replace(/<div id="root"><\/div>/, `<div id="root">${inner}</div>`);
}

const BOX = 'max-width:720px;margin:0 auto;padding:24px 16px;font-family:system-ui,sans-serif;line-height:1.5';

function creditHtml() {
  return `<p style="font-size:12px;color:#64748b">Gelek peyv û gotinên pêşiyan ji <a href="https://ku.wiktionary.org">Wîkîferhengê</a> ne, bi lîsansa <a href="https://creativecommons.org/licenses/by-sa/4.0/">CC BY-SA 4.0</a>.</p>`;
}

function entryHtml(entry, forms) {
  const senses = entry.senses
    .map((s) => {
      const lines = [];
      if (s.pos) lines.push(`<p><em>${escapeHtml(s.pos)}</em></p>`);
      if (s.tr) lines.push(`<p><strong>Tirkî:</strong> ${escapeHtml(s.tr)}</p>`);
      if (s.en) lines.push(`<p><strong>Îngilîzî:</strong> ${escapeHtml(s.en)}</p>`);
      if (s.ku) lines.push(`<p><strong>Kurmancî:</strong> ${escapeHtml(s.ku)}</p>`);
      if (s.ex) lines.push(`<p><strong>Mînak:</strong> <i>${escapeHtml(s.ex)}</i></p>`);
      return `<li>${lines.join('')}</li>`;
    })
    .join('');
  const formList = forms.length
    ? `<h2>Formên peyvê</h2><ul>${forms
        .map((f) => `<li>${escapeHtml(f.form)}${f.label ? ` (${escapeHtml(f.label)})` : ''}</li>`)
        .join('')}</ul>`
    : '';
  return `<main style="${BOX}"><p><a href="/ferheng">KurdiKlass · Ferheng</a></p><h1>${escapeHtml(
    entry.word
  )}</h1>${senses ? `<ol>${senses}</ol>` : ''}${formList}${creditHtml()}</main>`;
}

function describe(entry) {
  const first = entry.senses[0] || {};
  const parts = [];
  if (first.tr) parts.push(`Tirkî: ${first.tr}`);
  if (first.en) parts.push(`Îngilîzî: ${first.en}`);
  if (first.ku) parts.push(`Kurmancî: ${first.ku}`);
  const head = first.pos ? `${entry.word} (${first.pos})` : entry.word;
  return cut([head, ...parts, 'KurdiKlass Ferheng'].join(' · '), 300);
}

function titleFor(entry) {
  const first = entry.senses[0] || {};
  const gloss = cut(first.tr || first.en || first.ku || '', 60);
  return gloss
    ? `${entry.word}: ${gloss} · Ferheng | KurdiKlass`
    : `${entry.word} · Ferheng | KurdiKlass`;
}

function respond(html, status, maxAge) {
  return new Response(html, {
    status,
    headers: {
      'Content-Type': 'text/html; charset=utf-8',
      // Browsers always ask again; Vercel's cache keeps the page for a day.
      'Cache-Control': `public, max-age=0, s-maxage=${maxAge}, stale-while-revalidate=604800`
    }
  });
}

export async function GET(request) {
  const url = new URL(request.url);
  const word = ferhengWordFromSlug(url.searchParams.get('w') || '');
  const origin = siteOrigin(request);

  let shell;
  try {
    shell = await loadShell(request);
  } catch {
    return new Response('Rûpel nehat barkirin.', { status: 503 });
  }

  if (!word) {
    return Response.redirect(`${origin}/ferheng`, 308);
  }

  let rows = [];
  let forms = [];
  let baseOf = [];
  try {
    [rows, forms] = await Promise.all([
      rpc('ferheng_by_words', { words: [word] }),
      rpc('ferheng_word_forms', { w: word })
    ]);
    if (!Array.isArray(rows)) rows = [];
    if (!Array.isArray(forms)) forms = [];
    if (!rows.length) {
      baseOf = await rpc('ferheng_forms', { q: word });
      if (!Array.isArray(baseOf)) baseOf = [];
    }
  } catch {
    // Database not reachable: send the plain site, the browser will try again.
    return respond(shell, 200, 60);
  }

  const entry = buildEntry(rows);

  if (entry) {
    const canonical = `${origin}${ferhengWordPath(entry.word)}`;
    const hasMeaning = entry.senses.length > 0;
    const description = describe(entry);
    const first = entry.senses[0] || {};
    const jsonLd = hasMeaning
      ? {
          '@context': 'https://schema.org',
          '@type': 'DefinedTerm',
          name: entry.word,
          description: cut(first.tr || first.en || first.ku, 300),
          inLanguage: 'kmr',
          url: canonical,
          inDefinedTermSet: {
            '@type': 'DefinedTermSet',
            name: 'KurdiKlass Ferheng',
            url: `${origin}/ferheng`
          }
        }
      : null;
    let html = setHead(shell, {
      title: titleFor(entry),
      description,
      canonical,
      robots: hasMeaning ? 'index,follow' : 'noindex,follow',
      jsonLd
    });
    html = setBody(html, entryHtml(entry, forms));
    return respond(html, 200, 86400);
  }

  if (baseOf.length) {
    // An inflected form, e.g. "pirtûkên": point to the base word.
    const links = baseOf
      .map((f) => {
        const href = ferhengWordPath(f.base);
        return `<li>«${escapeHtml(f.form)}» formeke peyva <a href="${escapeHtml(href)}">${escapeHtml(
          f.base
        )}</a> e.${f.label ? ` (${escapeHtml(f.label)})` : ''}</li>`;
      })
      .join('');
    let html = setHead(shell, {
      title: `${word} · Ferheng | KurdiKlass`,
      description: cut(`«${word}» formeke peyva ${baseOf[0].base} e. KurdiKlass Ferheng`, 300),
      canonical: `${origin}${ferhengWordPath(baseOf[0].base)}`,
      robots: 'noindex,follow'
    });
    html = setBody(
      html,
      `<main style="${BOX}"><p><a href="/ferheng">KurdiKlass · Ferheng</a></p><h1>${escapeHtml(
        word
      )}</h1><ul>${links}</ul>${creditHtml()}</main>`
    );
    return respond(html, 200, 86400);
  }

  // Not in the dictionary. The site still opens (a few built-in words live only in the app).
  const html = setHead(shell, {
    title: `${word} · Ferheng | KurdiKlass`,
    description: 'KurdiKlass Ferheng: ferhenga Kurmancî bi wateyên Tirkî, Îngilîzî û Kurmancî.',
    canonical: `${origin}/ferheng`,
    robots: 'noindex,follow'
  });
  return respond(html, 404, 3600);
}

export function HEAD(request) {
  return GET(request).then(
    (res) => new Response(null, { status: res.status, headers: res.headers })
  );
}
