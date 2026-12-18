// Kontrolên piçûk ên Civatê, bê Supabase, da ku bi hêsanî bên testkirin.

export const CIVAT_TOKEN_KEY = 'kurdiklass_civat_token';

export function isCivatToken(t) {
  return /^[0-9a-f]{64}$/.test(String(t || ''));
}

export function civatErrorText(t, code) {
  const map = {
    rate: t.civat_err_rate,
    dup: t.civat_err_dup,
    no_links: t.civat_err_links,
    personal: t.civat_err_personal,
    bad_name: t.civat_err_name,
    name_taken: t.civat_err_name_taken,
    need_ok: t.civat_err_need_ok,
    too_long: t.civat_err_long,
    wait: t.civat_err_wait,
    busy: t.civat_err_busy,
    paused: t.civat_err_paused,
    blocked: t.civat_err_blocked
  };
  return map[code] || t.civat_err_generic;
}
