// Admin-only move of files the site still uses from Supabase Storage to Cloudflare R2.
// GET  -> dry run: what would move, nothing is changed.
// POST -> copies up to `max` files to R2 under legacy/<bucket>/<path> and points the
//         rows that use them at the new R2 address. Old Supabase files are left in place.
import {
  SUPABASE_PUBLIC_PREFIX,
  json,
  r2Config,
  r2ObjectUrl,
  r2PublicUrl,
  requireAdmin,
  supabaseRest
} from './_r2.js';

const SUPABASE_URL =
  process.env.VITE_SUPABASE_URL || 'https://mzsxryxuvyllljvbrzul.supabase.co';
const SUPABASE_KEY =
  process.env.VITE_SUPABASE_ANON_KEY || 'sb_publishable_a_Ujek9gxuIV9vESF2xl4A_ibpGwUV_';

const BUCKETS = ['materials', 'materyal'];
const URL_COLUMNS = {
  materials: ['content_url', 'thumbnail_url', 'guide_pdf_url'],
  lessons: ['media_url', 'thumbnail_url', 'guide_pdf_url'],
  kurmanci_exercises: ['image_url', 'audio_url']
};

function parseSupabaseUrl(url) {
  if (typeof url !== 'string' || !url.startsWith(SUPABASE_PUBLIC_PREFIX)) return null;
  const rest = url.slice(SUPABASE_PUBLIC_PREFIX.length).split(/[?#]/)[0];
  const slash = rest.indexOf('/');
  if (slash < 1) return null;
  const bucket = rest.slice(0, slash);
  if (!BUCKETS.includes(bucket)) return null;
  let path;
  try {
    path = decodeURIComponent(rest.slice(slash + 1));
  } catch {
    return null;
  }
  if (!path || path.includes('..')) return null;
  return { bucket, path };
}

// Every Supabase Storage address the site's rows still point at.
async function collectReferences(token) {
  const files = new Map();
  for (const [table, columns] of Object.entries(URL_COLUMNS)) {
    const rows = await supabaseRest(token, `${table}?select=id,${columns.join(',')}`);
    for (const row of rows || []) {
      for (const column of columns) {
        const url = row[column];
        const parsed = parseSupabaseUrl(url);
        if (!parsed) continue;
        if (!files.has(url)) files.set(url, { url, ...parsed, refs: [] });
        files.get(url).refs.push({ table, id: row.id, column });
      }
    }
  }
  return [...files.values()];
}

// All objects in the old buckets, for the report only.
async function listBucket(token, bucket, prefix = '', depth = 0) {
  const res = await fetch(`${SUPABASE_URL}/storage/v1/object/list/${bucket}`, {
    method: 'POST',
    headers: {
      apikey: SUPABASE_KEY,
      Authorization: `Bearer ${token}`,
      'Content-Type': 'application/json'
    },
    body: JSON.stringify({ prefix, limit: 1000, offset: 0 })
  });
  if (!res.ok) return { count: 0, bytes: 0 };
  const items = await res.json();
  let count = 0;
  let bytes = 0;
  for (const item of items || []) {
    if (item.id) {
      count += 1;
      bytes += Number(item.metadata?.size || 0);
    } else if (depth < 3) {
      const sub = await listBucket(token, bucket, `${prefix}${item.name}/`, depth + 1);
      count += sub.count;
      bytes += sub.bytes;
    }
  }
  return { count, bytes };
}

async function r2Size(cfg, key) {
  const res = await fetch(r2ObjectUrl(cfg, 'HEAD', key, 300), { method: 'HEAD' });
  if (!res.ok) return null;
  return Number(res.headers.get('content-length') || 0);
}

export async function GET(request) {
  const admin = await requireAdmin(request);
  if (admin.error) return admin.error;
  const cfg = r2Config();
  try {
    const files = await collectReferences(admin.token);
    const buckets = {};
    for (const bucket of BUCKETS) buckets[bucket] = await listBucket(admin.token, bucket);
    return json({
      dryRun: true,
      r2: cfg.enabled,
      filesToMove: files.length,
      rowsToUpdate: files.reduce((n, f) => n + f.refs.length, 0),
      buckets,
      files: files.map((f) => ({ bucket: f.bucket, path: f.path, refs: f.refs.length }))
    });
  } catch (err) {
    return json({ error: String(err?.message || err) }, 500);
  }
}

export async function POST(request) {
  const admin = await requireAdmin(request);
  if (admin.error) return admin.error;
  const cfg = r2Config();
  if (!cfg.enabled) return json({ error: 'r2_not_configured', missing: cfg.missing }, 503);

  let body = {};
  try {
    body = await request.json();
  } catch {
    body = {};
  }
  const max = Math.min(Math.max(Number(body?.max) || 3, 1), 10);

  const done = [];
  const failed = [];
  try {
    const files = await collectReferences(admin.token);
    for (const file of files.slice(0, max)) {
      const key = `legacy/${file.bucket}/${file.path}`;
      try {
        const source = await fetch(file.url);
        if (!source.ok) throw new Error(`source HTTP ${source.status}`);
        const data = Buffer.from(await source.arrayBuffer());

        if ((await r2Size(cfg, key)) !== data.length) {
          const put = await fetch(r2ObjectUrl(cfg, 'PUT', key, 900), {
            method: 'PUT',
            headers: {
              'Content-Type':
                source.headers.get('content-type') || 'application/octet-stream'
            },
            body: data
          });
          if (!put.ok) throw new Error(`R2 PUT HTTP ${put.status}`);
          if ((await r2Size(cfg, key)) !== data.length) {
            throw new Error('R2 size check failed');
          }
        }

        const newUrl = r2PublicUrl(cfg, key);
        for (const ref of file.refs) {
          await supabaseRest(
            admin.token,
            `${ref.table}?id=eq.${encodeURIComponent(ref.id)}`,
            {
              method: 'PATCH',
              headers: { Prefer: 'return=minimal' },
              body: JSON.stringify({ [ref.column]: newUrl })
            }
          );
        }
        done.push({ path: `${file.bucket}/${file.path}`, bytes: data.length, rows: file.refs.length });
      } catch (err) {
        failed.push({ path: `${file.bucket}/${file.path}`, error: String(err?.message || err) });
      }
    }
    const left = await collectReferences(admin.token);
    return json({ done, failed, remaining: left.length });
  } catch (err) {
    return json({ done, failed, error: String(err?.message || err) }, 500);
  }
}
