// Hejmarên malperê: ziyaretvan, rûpel û dersên Rêya Hînbûnê.
// Bê cookie û bê localStorage ji bo ziyaretvanan: servera Supabase ji IP + user-agent
// û xwêyeke rojane hashek çêdike (bkz. supabase/migrations/20270101120000_site_stats.sql).
// Tenê li malpera rastîn û pêşdîtinan dişîne; li localhost, di testan de, ji botan
// û ji rêveber (cîhaza ku rêveber lê ketiye) naşîne.


export const STAT_OFF_KEY = 'kurdiklass_stat_off';
const LIVE_HOSTS = ['kurdiklass1.vercel.app'];
const BOT_RE = /bot|crawl|spider|slurp|headless|lighthouse|preview/i;

// Cîhaza rêveber: carekê ku rêveber lê ket, êdî nayê jimartin (heta piştî derketinê jî).
export function markAdminDevice() {
  try {
    window.localStorage.setItem(STAT_OFF_KEY, '1');
  } catch {
    /* localStorage tune */
  }
}

// Danişîna Supabase ya tomarkirî (sb-…-auth-token) ya rêveber e?
export function storedAdminSession(storage) {
  try {
    for (let i = 0; i < storage.length; i += 1) {
      const key = storage.key(i);
      if (!key || !/^sb-.*-auth-token$/.test(key)) continue;
      const data = JSON.parse(storage.getItem(key) || 'null');
      const user = data?.user || data?.currentSession?.user;
      if (user?.app_metadata?.role === 'admin') return true;
    }
  } catch {
    /* tiştek */
  }
  return false;
}

function adminDevice() {
  try {
    const ls = window.localStorage;
    if (ls.getItem(STAT_OFF_KEY) === '1') return true;
    if (storedAdminSession(ls)) {
      markAdminDevice();
      return true;
    }
    return false;
  } catch {
    return false;
  }
}

// Malpera rastîn (live) an pêşdîtin (preview)? Domaina xwe ya paşê jî "live" e.
export function hostKind(hostname) {
  const h = String(hostname || '').toLowerCase();
  if (!h || h === 'localhost' || h === '127.0.0.1' || h === '[::1]' || h.endsWith('.local')) return null;
  if (LIVE_HOSTS.includes(h)) return 'live';
  if (h.endsWith('.vercel.app')) return 'preview';
  return 'live';
}

export function statsAllowed(env = {}) {
  const {
    prod = import.meta.env.PROD,
    hostname = typeof window !== 'undefined' ? window.location.hostname : '',
    userAgent = typeof navigator !== 'undefined' ? navigator.userAgent : '',
    webdriver = typeof navigator !== 'undefined' ? Boolean(navigator.webdriver) : false,
    admin = typeof window !== 'undefined' ? adminDevice() : false
  } = env;
  if (!prod || webdriver || admin) return false;
  if (BOT_RE.test(userAgent || '')) return false;
  return hostKind(hostname) !== null;
}

// Ji ku hat: tenê navê domaina derve (mînak google.com), ne navnîşana tevahî.
export function referrerHost(referrer, ownHost) {
  try {
    if (!referrer) return null;
    const u = new URL(referrer);
    const h = u.hostname.toLowerCase().replace(/^www\./, '');
    if (!h || h === String(ownHost || '').toLowerCase().replace(/^www\./, '')) return null;
    return h.slice(0, 80);
  } catch {
    return null;
  }
}

function device() {
  try {
    return window.matchMedia('(max-width: 767px)').matches ? 'phone' : 'desktop';
  } catch {
    return null;
  }
}

// Cihê nêzîk (welat, herêm, bajar) carekê ji /api/geo (Vercel ji IP dizane; IP nayê hilanîn).
let geoPromise = null;
function loadGeo() {
  if (!geoPromise) {
    geoPromise = fetch('/api/geo', { credentials: 'same-origin', cache: 'no-store' })
      .then((r) => (r.ok ? r.json() : null))
      .then((g) => (g && typeof g === 'object' ? g : {}))
      .catch(() => ({}));
  }
  return geoPromise;
}

let firstView = true;
let lastView = '';

function send(kind, fields = {}) {
  if (!statsAllowed()) return;
  const live = hostKind(window.location.hostname) === 'live';
  const args = {
    p_kind: kind,
    p_page: fields.page ?? null,
    p_detail: fields.detail ?? null,
    p_unit: fields.unit ?? null,
    p_lesson: fields.lesson ?? null,
    p_pct: Number.isFinite(fields.pct) ? Math.max(0, Math.min(100, Math.round(fields.pct))) : null,
    p_practice: typeof fields.practice === 'boolean' ? fields.practice : null,
    p_failed: typeof fields.failed === 'boolean' ? fields.failed : null,
    p_ref: fields.ref ?? null,
    p_lang: fields.lang ?? null,
    p_device: device(),
    p_live: live
  };
  // Ti carî xeletiyê nîşanî mêvan nade. Supabase tenê dema şandinê tê barkirin
  // (wisa ev pel di testan de bê Supabase tê xwendin).
  const geo = kind === 'view' ? loadGeo() : Promise.resolve({});
  geo
    .then((g) => {
      if (kind === 'view') {
        args.p_country = typeof g.country === 'string' ? g.country : null;
        args.p_region = typeof g.region === 'string' ? g.region : null;
        args.p_city = typeof g.city === 'string' ? g.city : null;
      }
      return import('./supabaseClient');
    })
    .then(({ supabase }) => supabase.rpc('stat_track', args))
    .catch(() => {});
}

// Rûpelek hat dîtin. page: home, learn, ferheng, ferheng-word, ders, ebook, teacher, civat.
export function trackView(page, { detail = null, lang = null } = {}) {
  if (!page || page === 'admin') return;
  const key = `${page}|${detail || ''}`;
  if (key === lastView) return;
  lastView = key;
  const ref = firstView ? referrerHost(document.referrer, window.location.hostname) : null;
  firstView = false;
  send('view', { page, detail, lang, ref });
}

export function trackLesson(kind, { unit, lesson, practice = false, pct = null, failed = null, lang = null } = {}) {
  if (!['lesson_start', 'lesson_done', 'lesson_exit'].includes(kind) || !lesson) return;
  send(kind, { unit, lesson, practice: Boolean(practice), pct, failed, lang });
}
