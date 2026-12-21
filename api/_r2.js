// Cloudflare R2 helpers for the server functions.
// The R2 keys stay on the server; the browser only ever gets a short-lived signed URL.
import { createHash, createHmac } from 'node:crypto';
import { serverAalOk } from '../src/admin/mfa.js';

const SUPABASE_URL =
  process.env.VITE_SUPABASE_URL || 'https://mzsxryxuvyllljvbrzul.supabase.co';
const SUPABASE_KEY =
  process.env.VITE_SUPABASE_ANON_KEY || 'sb_publishable_a_Ujek9gxuIV9vESF2xl4A_ibpGwUV_';

// R2 accepts up to 5 GiB in one PUT; stay a little under it.
export const R2_MAX_UPLOAD_BYTES = 5 * 1000 * 1000 * 1000;
export const SUPABASE_MAX_UPLOAD_BYTES = 50 * 1024 * 1024;

export function r2Config() {
  // Accept the bare ID, or a pasted endpoint/dashboard address that contains it.
  const rawAccountId = (process.env.R2_ACCOUNT_ID || '').trim();
  const accountId = (rawAccountId.match(/[0-9a-f]{32}/i) || [rawAccountId])[0].toLowerCase();
  const accessKeyId = (process.env.R2_ACCESS_KEY_ID || '').trim();
  const secretAccessKey = (process.env.R2_SECRET_ACCESS_KEY || '').trim();
  const bucket = (process.env.R2_BUCKET || '').trim();
  const publicUrl = (process.env.R2_PUBLIC_URL || '').trim().replace(/\/+$/, '');
  const missing = Object.entries({
    R2_ACCOUNT_ID: accountId,
    R2_ACCESS_KEY_ID: accessKeyId,
    R2_SECRET_ACCESS_KEY: secretAccessKey,
    R2_BUCKET: bucket,
    R2_PUBLIC_URL: publicUrl
  })
    .filter(([, v]) => !v)
    .map(([k]) => k);
  return {
    enabled: missing.length === 0,
    accountIdLooksRight: /^[0-9a-f]{32}$/.test(accountId),
    missing,
    accountId,
    accessKeyId,
    secretAccessKey,
    bucket,
    publicUrl,
    host: `${accountId}.r2.cloudflarestorage.com`
  };
}

export function json(body, status = 200) {
  return new Response(JSON.stringify(body), {
    status,
    headers: {
      'Content-Type': 'application/json; charset=utf-8',
      'Cache-Control': 'no-store'
    }
  });
}

// Checks the Supabase sign-in token sent by the browser and that the user is an admin.
export async function requireAdmin(request) {
  const auth = request.headers.get('authorization') || '';
  const token = auth.replace(/^Bearer\s+/i, '').trim();
  if (!token) return { error: json({ error: 'not_signed_in' }, 401) };
  let res;
  try {
    res = await fetch(`${SUPABASE_URL}/auth/v1/user`, {
      headers: { apikey: SUPABASE_KEY, Authorization: `Bearer ${token}` }
    });
  } catch {
    return { error: json({ error: 'auth_check_failed' }, 502) };
  }
  if (!res.ok) return { error: json({ error: 'not_signed_in' }, 401) };
  const user = await res.json();
  if (user?.app_metadata?.role !== 'admin') {
    return { error: json({ error: 'not_admin' }, 403) };
  }
  // Piştrastkirina du-gavî: heke rêveber amûrek saz kiriye, divê kod jî hatibe nivîsîn (aal2).
  if (!serverAalOk(user, token)) {
    return { error: json({ error: 'mfa_required' }, 403) };
  }
  return { user, token };
}

// Calls Supabase's REST API as the signed-in admin, so the database's own rules still apply.
export async function supabaseRest(token, path, init = {}) {
  const res = await fetch(`${SUPABASE_URL}/rest/v1/${path}`, {
    ...init,
    headers: {
      apikey: SUPABASE_KEY,
      Authorization: `Bearer ${token}`,
      'Content-Type': 'application/json',
      Accept: 'application/json',
      ...(init.headers || {})
    }
  });
  if (!res.ok) {
    const text = await res.text().catch(() => '');
    throw new Error(`Supabase ${path.split('?')[0]}: HTTP ${res.status} ${text.slice(0, 200)}`);
  }
  if (res.status === 204) return null;
  const text = await res.text();
  return text ? JSON.parse(text) : null;
}

export const SUPABASE_PUBLIC_PREFIX = `${SUPABASE_URL}/storage/v1/object/public/`;

const sha256Hex = (data) => createHash('sha256').update(data).digest('hex');
const hmac = (key, data) => createHmac('sha256', key).update(data).digest();

// RFC 3986 encoding, as AWS signature version 4 expects.
const uriEncode = (str) =>
  encodeURIComponent(str).replace(
    /[!'()*]/g,
    (c) => `%${c.charCodeAt(0).toString(16).toUpperCase()}`
  );

export const encodeKeyPath = (key) => key.split('/').map(uriEncode).join('/');

// Builds a presigned URL (AWS signature version 4, query string form).
export function presignUrl({
  method,
  host,
  path,
  accessKeyId,
  secretAccessKey,
  region = 'auto',
  service = 's3',
  expiresSeconds = 3600,
  now = new Date(),
  extraQuery = {}
}) {
  const amzDate = now.toISOString().replace(/[-:]/g, '').replace(/\.\d{3}/, '');
  const dateStamp = amzDate.slice(0, 8);
  const scope = `${dateStamp}/${region}/${service}/aws4_request`;
  const params = {
    'X-Amz-Algorithm': 'AWS4-HMAC-SHA256',
    'X-Amz-Credential': `${accessKeyId}/${scope}`,
    'X-Amz-Date': amzDate,
    'X-Amz-Expires': String(expiresSeconds),
    'X-Amz-SignedHeaders': 'host',
    ...extraQuery
  };
  const query = Object.keys(params)
    .sort()
    .map((k) => `${uriEncode(k)}=${uriEncode(params[k])}`)
    .join('&');
  const canonicalRequest = [
    method,
    path,
    query,
    `host:${host}\n`,
    'host',
    'UNSIGNED-PAYLOAD'
  ].join('\n');
  const stringToSign = [
    'AWS4-HMAC-SHA256',
    amzDate,
    scope,
    sha256Hex(canonicalRequest)
  ].join('\n');
  const kDate = hmac(`AWS4${secretAccessKey}`, dateStamp);
  const kRegion = hmac(kDate, region);
  const kService = hmac(kRegion, service);
  const kSigning = hmac(kService, 'aws4_request');
  const signature = createHmac('sha256', kSigning).update(stringToSign).digest('hex');
  return `https://${host}${path}?${query}&X-Amz-Signature=${signature}`;
}

export function r2ObjectUrl(cfg, method, key, expiresSeconds = 3600) {
  return presignUrl({
    method,
    host: cfg.host,
    path: `/${uriEncode(cfg.bucket)}/${encodeKeyPath(key)}`,
    accessKeyId: cfg.accessKeyId,
    secretAccessKey: cfg.secretAccessKey,
    expiresSeconds
  });
}

// Lists at most one object: proves the keys, the bucket name and read access in one call.
export function r2ListUrl(cfg) {
  return presignUrl({
    method: 'GET',
    host: cfg.host,
    path: `/${uriEncode(cfg.bucket)}`,
    accessKeyId: cfg.accessKeyId,
    secretAccessKey: cfg.secretAccessKey,
    expiresSeconds: 60,
    extraQuery: { 'list-type': '2', 'max-keys': '1' }
  });
}

export const r2PublicUrl = (cfg, key) => `${cfg.publicUrl}/${encodeKeyPath(key)}`;

export function safeFileName(name) {
  const base = String(name || 'dosya')
    .normalize('NFKD')
    .replace(/[̀-ͯ]/g, '')
    .replace(/ı/g, 'i')
    .replace(/[^A-Za-z0-9._-]+/g, '-')
    .replace(/-+/g, '-')
    .replace(/^[-.]+|[-.]+$/g, '');
  return (base || 'dosya').slice(-120);
}
