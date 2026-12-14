// GET  /api/r2-upload  -> whether uploads go to Cloudflare R2, and the size limit.
// POST /api/r2-upload  -> (admin only) a short-lived signed URL the browser PUTs the file to.
import {
  R2_MAX_UPLOAD_BYTES,
  SUPABASE_MAX_UPLOAD_BYTES,
  json,
  r2Config,
  r2ListUrl,
  r2ObjectUrl,
  r2PublicUrl,
  requireAdmin,
  safeFileName
} from './_r2.js';

// ?check=1 also tests the setup without changing anything: whether the keys are
// accepted, whether the bucket allows uploads from a browser (CORS), and whether
// the public address answers. Only yes/no and status numbers come back.
async function checkSetup(cfg, origin) {
  const out = { accountIdLooksRight: cfg.accountIdLooksRight };
  try {
    const res = await fetch(r2ObjectUrl(cfg, 'HEAD', '__kurdiklass_check__', 60), {
      method: 'HEAD'
    });
    out.keys = res.status === 404 || res.ok ? 'ok' : `HTTP ${res.status}`;
  } catch (err) {
    out.keys = `unreachable ${err?.cause?.code || ''}`.trim();
  }
  try {
    const res = await fetch(r2ListUrl(cfg));
    const text = await res.text();
    const code = (text.match(/<Code>([^<]{1,60})<\/Code>/) || [])[1];
    out.list = res.ok ? 'ok' : `HTTP ${res.status}${code ? ` ${code}` : ''}`;
  } catch (err) {
    out.list = `unreachable ${err?.cause?.code || ''}`.trim();
  }
  try {
    const res = await fetch(r2ObjectUrl(cfg, 'PUT', '__kurdiklass_check__', 60), {
      method: 'OPTIONS',
      headers: {
        Origin: origin,
        'Access-Control-Request-Method': 'PUT',
        'Access-Control-Request-Headers': 'content-type'
      }
    });
    out.cors = res.ok && res.headers.get('access-control-allow-origin') ? 'ok' : `HTTP ${res.status}`;
    out.corsDetail = {
      origin: res.headers.get('access-control-allow-origin'),
      methods: res.headers.get('access-control-allow-methods'),
      headers: res.headers.get('access-control-allow-headers')
    };
  } catch (err) {
    out.cors = `unreachable ${err?.cause?.code || ''}`.trim();
  }
  // Temporary: write and remove one tiny test object, to see what a real upload gets back.
  try {
    const key = '__kurdiklass_check__.txt';
    const put = await fetch(r2ObjectUrl(cfg, 'PUT', key, 60), {
      method: 'PUT',
      headers: { 'Content-Type': 'text/plain', Origin: origin },
      body: 'ok'
    });
    const text = put.ok ? '' : await put.text();
    const code = (text.match(/<Code>([^<]{1,60})<\/Code>/) || [])[1];
    out.put = put.ok ? 'ok' : `HTTP ${put.status}${code ? ` ${code}` : ''}`;
    out.putCorsOrigin = put.headers.get('access-control-allow-origin');
    out.putMessage = (text.match(/<Message>([^<]{1,200})<\/Message>/) || [])[1] || null;
    // Same write without any extra headers, to rule out a header problem.
    const bare = await fetch(r2ObjectUrl(cfg, 'PUT', key, 60), { method: 'PUT', body: 'ok' });
    out.putBare = bare.ok ? 'ok' : `HTTP ${bare.status}`;
    if (bare.ok && !put.ok) {
      await fetch(r2ObjectUrl(cfg, 'DELETE', key, 60), { method: 'DELETE' });
    }
    if (put.ok) {
      const del = await fetch(r2ObjectUrl(cfg, 'DELETE', key, 60), { method: 'DELETE' });
      out.cleanup = del.ok ? 'ok' : `HTTP ${del.status}`;
    }
  } catch (err) {
    out.put = `unreachable ${err?.cause?.code || ''}`.trim();
  }
  try {
    const res = await fetch(`${cfg.publicUrl}/__kurdiklass_check__`, { method: 'HEAD' });
    out.publicUrl = res.status === 404 || res.ok ? 'ok' : `HTTP ${res.status}`;
  } catch {
    out.publicUrl = 'unreachable';
  }
  return out;
}

export async function GET(request) {
  const cfg = r2Config();
  const url = new URL(request.url);
  if (cfg.enabled && url.searchParams.get('check') === '1') {
    const origin = `https://${request.headers.get('x-forwarded-host') || url.host}`;
    return json({ r2: true, check: await checkSetup(cfg, origin) });
  }
  return json({
    r2: cfg.enabled,
    // Only the names of settings that are missing, never their values.
    missing: cfg.missing,
    maxBytes: cfg.enabled ? R2_MAX_UPLOAD_BYTES : SUPABASE_MAX_UPLOAD_BYTES
  });
}

export async function POST(request) {
  const cfg = r2Config();
  if (!cfg.enabled) return json({ error: 'r2_not_configured' }, 503);

  const admin = await requireAdmin(request);
  if (admin.error) return admin.error;

  let body;
  try {
    body = await request.json();
  } catch {
    return json({ error: 'bad_request' }, 400);
  }
  const size = Number(body?.size || 0);
  if (!Number.isFinite(size) || size <= 0) return json({ error: 'bad_size' }, 400);
  if (size > R2_MAX_UPLOAD_BYTES) {
    return json({ error: 'too_big', maxBytes: R2_MAX_UPLOAD_BYTES }, 413);
  }

  const folder =
    String(body?.folder || 'general')
      .toLowerCase()
      .replace(/[^a-z0-9_-]+/g, '')
      .slice(0, 40) || 'general';
  const rand = Math.random().toString(36).slice(2, 8);
  const key = `${folder}/${Date.now()}-${rand}-${safeFileName(body?.fileName)}`;

  return json({
    key,
    uploadUrl: r2ObjectUrl(cfg, 'PUT', key, 3600),
    publicUrl: r2PublicUrl(cfg, key)
  });
}
