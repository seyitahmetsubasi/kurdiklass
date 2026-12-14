// Uploads to Cloudflare R2 through a signed URL from /api/r2-upload.
// When R2 isn't set up (or /api isn't there, as in `vite dev`), the site falls back to Supabase Storage.

export const SUPABASE_MAX_UPLOAD_BYTES = 50 * 1024 * 1024;

export async function fetchUploadConfig() {
  try {
    const res = await fetch('/api/r2-upload', { headers: { Accept: 'application/json' } });
    if (!res.ok) throw new Error(String(res.status));
    const data = await res.json();
    if (data?.r2 && Number(data.maxBytes) > 0) {
      return { r2: true, maxBytes: Number(data.maxBytes) };
    }
  } catch {
    // fall through
  }
  return { r2: false, maxBytes: SUPABASE_MAX_UPLOAD_BYTES };
}

export function formatBytesLimit(bytes) {
  if (bytes >= 1000 * 1000 * 1000) return `${Math.round(bytes / 1e9)} GB`;
  return `${Math.round(bytes / (1024 * 1024))} MB`;
}

const putWithProgress = (url, file, onProgress) =>
  new Promise((resolve, reject) => {
    const xhr = new XMLHttpRequest();
    xhr.open('PUT', url);
    if (file.type) xhr.setRequestHeader('Content-Type', file.type);
    xhr.upload.onprogress = (e) => {
      if (e.lengthComputable && onProgress) onProgress(e.loaded / e.total);
    };
    xhr.onload = () =>
      xhr.status >= 200 && xhr.status < 300
        ? resolve()
        : reject(new Error(`R2: HTTP ${xhr.status}`));
    xhr.onerror = () =>
      reject(new Error('R2 dosya qebûl nekir (destûra nivîsandinê ya token-ê an CORS polîtîkaya kovayê kontrol bike)'));
    xhr.send(file);
  });

export async function uploadToR2(file, folder, accessToken, onProgress) {
  const res = await fetch('/api/r2-upload', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      Authorization: `Bearer ${accessToken}`
    },
    body: JSON.stringify({
      fileName: file.name,
      size: file.size,
      contentType: file.type || '',
      folder
    })
  });
  const data = await res.json().catch(() => ({}));
  if (!res.ok || !data?.uploadUrl) {
    throw new Error(`R2: ${data?.error || `HTTP ${res.status}`}`);
  }
  await putWithProgress(data.uploadUrl, file, onProgress);
  return data.publicUrl;
}

export async function callMigration(accessToken, method, body) {
  const res = await fetch('/api/r2-migrate', {
    method,
    headers: {
      'Content-Type': 'application/json',
      Authorization: `Bearer ${accessToken}`
    },
    body: method === 'POST' ? JSON.stringify(body || {}) : undefined
  });
  const data = await res.json().catch(() => ({}));
  if (!res.ok && !data?.done) throw new Error(data?.error || `HTTP ${res.status}`);
  return data;
}
