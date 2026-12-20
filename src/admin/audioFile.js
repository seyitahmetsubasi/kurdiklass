// Alîkarên pelên dengê (ekrana tomarkirinê ya rêveber). Bê React, ji bo testan jî.

// Formata ku hemû cîhaz lê didin (m4a/AAC) pêşî; heke gerok nekare, WebM/Opus.
const MIME_CHOICES = ['audio/mp4;codecs=mp4a.40.2', 'audio/mp4', 'audio/webm;codecs=opus', 'audio/webm', 'audio/ogg;codecs=opus'];

export function pickRecorderMime() {
  if (typeof MediaRecorder === 'undefined' || !MediaRecorder.isTypeSupported) return '';
  return MIME_CHOICES.find((m) => MediaRecorder.isTypeSupported(m)) || '';
}

export function extForMime(mime) {
  const m = String(mime || '');
  if (m.includes('mp4') || m.includes('aac')) return 'm4a';
  if (m.includes('ogg')) return 'ogg';
  return 'webm';
}

// Navê pelê ji nivîsê: tîpên Latînî yên sade, herî zêde 40.
export function audioFileSlug(text) {
  const map = { ç: 'c', ê: 'e', î: 'i', ş: 's', û: 'u', ı: 'i', ğ: 'g', ö: 'o', ü: 'u' };
  const s = String(text || '')
    .toLowerCase()
    .replace(/[çêîşûığöü]/g, (c) => map[c] || c)
    .normalize('NFKD')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')
    .slice(0, 40);
  return s || 'deng';
}
