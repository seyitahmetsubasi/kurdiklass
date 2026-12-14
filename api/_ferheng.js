// Shared helpers for the server pages (word pages, sitemap).
// Files starting with "_" in /api are not turned into their own endpoints by Vercel.

const SUPABASE_URL =
  process.env.VITE_SUPABASE_URL || 'https://mzsxryxuvyllljvbrzul.supabase.co';
const SUPABASE_KEY =
  process.env.VITE_SUPABASE_ANON_KEY || 'sb_publishable_a_Ujek9gxuIV9vESF2xl4A_ibpGwUV_';

export async function rpc(name, body) {
  const res = await fetch(`${SUPABASE_URL}/rest/v1/rpc/${name}`, {
    method: 'POST',
    headers: {
      apikey: SUPABASE_KEY,
      'Content-Type': 'application/json',
      Accept: 'application/json'
    },
    body: JSON.stringify(body || {})
  });
  if (!res.ok) {
    throw new Error(`${name}: HTTP ${res.status}`);
  }
  return res.json();
}

// The address search engines should treat as the real one.
export function siteOrigin(request) {
  if (process.env.SITE_URL) return process.env.SITE_URL.replace(/\/+$/, '');
  if (process.env.VERCEL_ENV === 'production' && process.env.VERCEL_PROJECT_PRODUCTION_URL) {
    return `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`;
  }
  const url = new URL(request.url);
  const host = request.headers.get('x-forwarded-host') || request.headers.get('host') || url.host;
  return `https://${host}`;
}

export function escapeHtml(text) {
  return String(text ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

export function escapeXml(text) {
  return escapeHtml(text);
}
