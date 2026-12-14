// GET  /api/r2-upload  -> whether uploads go to Cloudflare R2, and the size limit.
// POST /api/r2-upload  -> (admin only) a short-lived signed URL the browser PUTs the file to.
import {
  R2_MAX_UPLOAD_BYTES,
  SUPABASE_MAX_UPLOAD_BYTES,
  json,
  r2Config,
  r2ObjectUrl,
  r2PublicUrl,
  requireAdmin,
  safeFileName
} from './_r2.js';

export function GET() {
  const cfg = r2Config();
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
