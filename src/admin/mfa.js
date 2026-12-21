// Piştrastkirina du-gavî (TOTP) ji bo têketina rêveberiyê.
// Mantiqa paqij: bê React, bê Supabase, loma dikare bi Vitest were ceribandin.

// Kodê bikarhêner dinivîse: tenê reqem, herî zêde 6.
export function normalizeCode(input) {
  return String(input || '').replace(/\D/g, '').slice(0, 6);
}

export function isFullCode(code) {
  return /^\d{6}$/.test(String(code || ''));
}

// Amûrên TOTP yên ku hatine piştrastkirin (verified).
export function verifiedTotp(factors) {
  return (Array.isArray(factors) ? factors : []).filter(
    (f) => f && f.factor_type === 'totp' && f.status === 'verified'
  );
}

export function unverifiedTotp(factors) {
  return (Array.isArray(factors) ? factors : []).filter(
    (f) => f && f.factor_type === 'totp' && f.status !== 'verified'
  );
}

// Encama supabase.auth.mfa.getAuthenticatorAssuranceLevel() → gava pêş:
//   'ok'     → kod hatiye nivîsîn (aal2), panel vedibe
//   'code'   → amûr heye, kod divê
//   'enroll' → hîn amûr tune, divê were sazkirin
export function adminStep(aal) {
  if (aal?.currentLevel === 'aal2') return 'ok';
  if (aal?.nextLevel === 'aal2') return 'code';
  return 'enroll';
}

// Beşa navîn a JWT-ê dixwîne (bê kontrolkirina îmzeyê; îmze li cihekî din tê kontrolkirin).
export function jwtClaims(token) {
  try {
    const part = String(token || '').split('.')[1];
    if (!part) return null;
    const b64 = part.replace(/-/g, '+').replace(/_/g, '/').padEnd(Math.ceil(part.length / 4) * 4, '=');
    const text = typeof atob === 'function'
      ? decodeURIComponent(Array.from(atob(b64), (c) => `%${c.charCodeAt(0).toString(16).padStart(2, '0')}`).join(''))
      : Buffer.from(b64, 'base64').toString('utf8');
    return JSON.parse(text);
  } catch {
    return null;
  }
}

// Qanûna serverê (wek RLS-ê): heke rêveber amûrek piştrastkirî heye, divê token aal2 be.
export function serverAalOk(user, token) {
  if (jwtClaims(token)?.aal === 'aal2') return true;
  return verifiedTotp(user?.factors).length === 0;
}

// Navê ku di sepana piştrastkirinê de xuya dibe.
export function factorName(now = new Date()) {
  const d = now.toISOString().slice(0, 16).replace('T', ' ');
  return `KurdiKlass ${d}`;
}
