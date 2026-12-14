// Dema ku beşek an tevahiya malperê diteqe, li şûna rûpela spî ekraneke
// "Dîsa biceribîne" nîşan dide. Tu agahî ji malperê dernakeve (ti şopandina
// çewtiyan a derveyî tune ye); çewtî tenê di konsola gerokê de tê nivîsîn.
//
// Herwiha: piştî weşaneke nû, perçeyên kevn ên JS (mînak panela rêveber) êdî
// tune ne. Wê demê rûpel carekê bixwe nû dibe, da ku guhertoya nû were barkirin.

import React from 'react';
import { getSiteText } from './home/siteText';
import { withOverrides } from './textOverrides';

const RELOAD_KEY = 'kurdiklass_chunk_reload';
const RELOAD_WINDOW_MS = 60 * 1000;

// Çewtiyên ku dema perçeyeke JS nayê barkirin derdikevin (Chrome, Firefox, Safari).
export function isChunkLoadError(error) {
  const msg = String((error && (error.message || error)) || '');
  return /Failed to fetch dynamically imported module|error loading dynamically imported module|Importing a module script failed|Unable to preload CSS|ChunkLoadError|Loading chunk [\w-]+ failed/i.test(
    msg
  );
}

// Rûpelê tenê carekê di nav deqeyekê de nû dike, da ku neçe nav xelekeke bêdawî.
export function reloadOnceForNewVersion() {
  if (typeof window === 'undefined') return false;
  try {
    const last = Number(sessionStorage.getItem(RELOAD_KEY) || 0);
    if (last && Date.now() - last < RELOAD_WINDOW_MS) return false;
    sessionStorage.setItem(RELOAD_KEY, String(Date.now()));
  } catch {
    return false;
  }
  window.location.reload();
  return true;
}

// Vite vê bûyerê dişîne dema perçeyek nayê barkirin.
export function installChunkReloadHandler() {
  if (typeof window === 'undefined') return;
  window.addEventListener('vite:preloadError', (event) => {
    if (reloadOnceForNewVersion()) event.preventDefault();
  });
}

function currentLang() {
  try {
    const fromUrl = new URLSearchParams(window.location.search).get('lang');
    if (fromUrl) return fromUrl.toUpperCase();
    return localStorage.getItem('kurdiklass_lang') || 'KU';
  } catch {
    return 'KU';
  }
}

const RTL = ['AR', 'FA', 'CKB'];

export function ErrorCard({ t, variant = 'section', onRetry, onHome }) {
  const isPage = variant === 'page';
  return (
    <div
      role="alert"
      className={
        isPage
          ? 'min-h-screen bg-cream text-ink flex items-center justify-center px-4 py-10'
          : 'w-full flex justify-center px-4 py-10'
      }
    >
      <div className="w-full max-w-md bg-white rounded-3xl border border-sand shadow-sm p-6 sm:p-8 text-center">
        <div
          aria-hidden="true"
          className="mx-auto mb-4 h-14 w-14 rounded-2xl bg-sun-100 text-sun-700 flex items-center justify-center text-2xl font-black"
        >
          !
        </div>
        <h2 className="text-xl sm:text-2xl font-black text-ink">{t.err_title}</h2>
        <p className="mt-2 text-muted leading-relaxed">
          {isPage ? t.err_page_text : t.err_section_text}
        </p>
        <div className="mt-6 flex flex-col sm:flex-row gap-3 justify-center">
          <button
            type="button"
            onClick={onRetry}
            className="px-5 py-3 rounded-xl bg-brand-700 text-white font-bold hover:bg-brand-800 focus:outline-none focus-visible:ring-4 focus-visible:ring-brand-300"
          >
            {t.err_retry}
          </button>
          <button
            type="button"
            onClick={onHome}
            className="px-5 py-3 rounded-xl border border-brand-200 text-brand-700 font-bold hover:bg-brand-50 focus:outline-none focus-visible:ring-4 focus-visible:ring-brand-300"
          >
            {t.err_home}
          </button>
        </div>
      </div>
    </div>
  );
}

// variant 'page': tevahiya malperê (li derveyî App). 'section': tenê beşa navîn.
// 'silent': tiştekî nîşan nade (mînak baloncuka peyaman).
// resetKey: dema ku diguhere (mînak beşa vekirî), ekran ji nû ve tê ceribandin.
export class ErrorBoundary extends React.Component {
  constructor(props) {
    super(props);
    this.state = { error: null };
    this.retry = this.retry.bind(this);
    this.goHome = this.goHome.bind(this);
  }

  static getDerivedStateFromError(error) {
    return { error };
  }

  componentDidCatch(error, info) {
    if (isChunkLoadError(error) && reloadOnceForNewVersion()) return;
    // Tenê ji bo pêşdebiran, di konsola gerokê de.
    console.error('[KurdiKlass] Beş teqiya:', error, info && info.componentStack);
  }

  componentDidUpdate(prevProps) {
    if (this.state.error && prevProps.resetKey !== this.props.resetKey) {
      this.setState({ error: null });
    }
  }

  retry() {
    if (this.props.variant === 'page' || isChunkLoadError(this.state.error)) {
      window.location.reload();
      return;
    }
    this.setState({ error: null });
  }

  goHome() {
    if (this.props.onHome && this.props.variant !== 'page') {
      this.setState({ error: null });
      this.props.onHome();
      return;
    }
    window.location.assign('/');
  }

  render() {
    if (!this.state.error) return this.props.children;
    if (this.props.variant === 'silent') return null;
    let t = this.props.t;
    if (!t) {
      const lang = currentLang();
      t = withOverrides(getSiteText(lang), lang, 'site.');
      if (this.props.variant === 'page' && typeof document !== 'undefined') {
        document.documentElement.dir = RTL.includes(lang) ? 'rtl' : 'ltr';
      }
    }
    return <ErrorCard t={t} variant={this.props.variant} onRetry={this.retry} onHome={this.goHome} />;
  }
}
