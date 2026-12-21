import React from 'react';
import {
  BookA,
  BookOpen,
  GraduationCap,
  Home,
  Lock,
  Menu,
  MessagesSquare,
  PlayCircle,
  Users,
  X
} from 'lucide-react';
import { KilimBand } from './HomePage';
import { InstallFooterButton } from './InstallPrompt';

// Rêza beşan: di menuya sereke, menuya telefonê û binê rûpelê de wek hev e.
// E-Pirtûk hîn vala ye, loma ne di barika jêrîn a telefonê de ye (tab: null);
// heta pirtûka yekem, li menuya telefonê û binê rûpelê bi nîşana "Di demek nêzîk de" xuya dibe
// (li menuya serî ya komputerê na, da ku rêz nebe du rêz).
export const SITE_SECTIONS = [
  { view: 'home', label: 'nav_home', tab: 'tab_home', icon: Home },
  { view: 'learn', label: 'nav_learn', tab: 'tab_learn', icon: GraduationCap },
  { view: 'ferheng', label: 'nav_ferheng', tab: 'tab_ferheng', icon: BookA },
  { view: 'ders', label: 'nav_ders', tab: 'tab_ders', icon: PlayCircle },
  { view: 'ebook', label: 'nav_ebook', tab: null, icon: BookOpen },
  { view: 'teacher', label: 'nav_teacher', tab: null, icon: Users },
  { view: 'civat', label: 'nav_civat', tab: null, icon: MessagesSquare }
];

function SoonBadge({ t }) {
  return (
    <span className="ms-1.5 align-middle px-1.5 py-0.5 rounded-full bg-sand/80 text-[10px] font-bold text-muted whitespace-nowrap">
      {t.soon}
    </span>
  );
}

function Logo({ onClick }) {
  return (
    <a
      href="/"
      onClick={(e) => {
        e.preventDefault();
        onClick();
      }}
      className="flex items-center gap-2.5 shrink-0 text-ink no-underline"
    >
      <span className="w-10 h-10 rounded-[10px] bg-kilim text-white flex items-center justify-center font-display font-black text-[22px]">
        K
      </span>
      <span dir="ltr" className="font-display font-black text-[19px] sm:text-[22px]">
        Kurdi<span className="text-brand-700">Klass</span>
      </span>
    </a>
  );
}

function LanguageSelect({ t, value, onChange, options, className = '' }) {
  return (
    <select
      aria-label={t.lang_label}
      value={value}
      onChange={(e) => onChange(e.target.value)}
      className={`h-11 px-3 border border-[#D9D0C3] rounded-[10px] bg-white text-ink font-semibold ${className}`}
    >
      {options.map((opt) => (
        <option key={opt.code} value={opt.code}>
          {opt.nativeName}
        </option>
      ))}
    </select>
  );
}

export function sectionHref(view, paths) {
  return paths[view] || '/';
}

export function SiteHeader({
  t,
  activeView,
  onNavigate,
  lang,
  onLang,
  languageOptions,
  isAdmin,
  menuOpen,
  setMenuOpen,
  paths,
  ebookSoon = false
}) {
  const link = (s, cls, badge = false) => {
    const active = activeView === s.view;
    return (
      <a
        href={sectionHref(s.view, paths)}
        aria-current={active ? 'page' : undefined}
        onClick={(e) => {
          e.preventDefault();
          onNavigate(s.view);
        }}
        className={`${cls} ${active ? 'bg-brand-50 text-brand-700' : 'text-ink hover:bg-[#F4F0EA]'}`}
      >
        {t[s.label]}
        {badge && s.view === 'ebook' && ebookSoon && <SoonBadge t={t} />}
      </a>
    );
  };

  return (
    <header data-kk-chrome className="sticky top-0 z-40 bg-white border-b border-sand">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-3 flex items-center gap-3 nav:gap-6">
        <Logo onClick={() => onNavigate('home')} />

        <nav aria-label={t.main_nav} className="hidden nav:block flex-1 min-w-0">
          <ul className="flex flex-wrap gap-1">
            {SITE_SECTIONS.map((s) => (
              <li key={s.view}>{link(s, 'block px-3.5 py-2.5 rounded-full font-bold whitespace-nowrap')}</li>
            ))}
          </ul>
        </nav>

        <div className="flex items-center gap-2 ms-auto">
          {isAdmin && (
            <a
              href={sectionHref('admin', paths)}
              onClick={(e) => {
                e.preventDefault();
                onNavigate('admin');
              }}
              className={`hidden nav:inline-flex items-center gap-1.5 h-11 px-3 rounded-[10px] font-bold ${
                activeView === 'admin' ? 'bg-ink text-white' : 'border border-[#D9D0C3] text-ink hover:bg-[#F4F0EA]'
              }`}
            >
              <Lock aria-hidden="true" className="w-4 h-4" />
              {t.admin}
            </a>
          )}
          <LanguageSelect
            t={t}
            value={lang}
            onChange={onLang}
            options={languageOptions}
            className="hidden nav:block"
          />
          <button
            type="button"
            aria-expanded={menuOpen}
            aria-controls="kk-menu"
            onClick={() => setMenuOpen(!menuOpen)}
            className="nav:hidden inline-flex items-center gap-2 h-11 px-3.5 rounded-[10px] bg-brand-700 text-white font-bold"
          >
            {menuOpen ? <X aria-hidden="true" className="w-5 h-5" /> : <Menu aria-hidden="true" className="w-5 h-5" />}
            {menuOpen ? t.menu_close : t.menu}
          </button>
        </div>
      </div>

      {menuOpen && (
        <div id="kk-menu" className="nav:hidden border-t border-sand bg-white max-h-[calc(100vh-68px)] overflow-y-auto">
          <nav aria-label={t.main_nav} className="max-w-7xl mx-auto px-4 pt-2 pb-5 flex flex-col gap-1">
            {SITE_SECTIONS.map((s) => (
              <React.Fragment key={s.view}>
                {link(s, 'flex items-center gap-3 min-h-[52px] px-3.5 rounded-xl font-bold text-[17px]', true)}
              </React.Fragment>
            ))}
            <label className="mt-3 flex flex-col gap-1.5 text-sm font-semibold text-muted">
              {t.lang_label}
              <LanguageSelect t={t} value={lang} onChange={onLang} options={languageOptions} className="h-12 text-base" />
            </label>
            {isAdmin && (
            <a
              href={sectionHref('admin', paths)}
              onClick={(e) => {
                e.preventDefault();
                onNavigate('admin');
              }}
              className="mt-2 inline-flex items-center gap-2 min-h-[44px] px-3.5 rounded-xl text-sm font-bold text-muted hover:bg-[#F4F0EA]"
            >
              <Lock aria-hidden="true" className="w-4 h-4" />
              {t.admin}
            </a>
            )}
          </nav>
        </div>
      )}
    </header>
  );
}

export function BottomBar({ t, activeView, onNavigate, paths }) {
  return (
    <nav
      data-kk-chrome
      aria-label={t.bottom_nav}
      className="nav:hidden fixed bottom-0 inset-x-0 z-40 bg-white border-t border-sand shadow-[0_-4px_16px_rgba(43,38,34,0.08)] kk-safe-bottom"
    >
      <ul className="flex justify-around px-1 py-1.5">
        {SITE_SECTIONS.filter((s) => s.tab).map((s) => {
          const Icon = s.icon;
          const active = activeView === s.view;
          return (
            <li key={s.view} className="flex-1 min-w-0">
              <a
                href={sectionHref(s.view, paths)}
                aria-current={active ? 'page' : undefined}
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate(s.view);
                }}
                className={`min-h-[56px] flex flex-col items-center justify-center gap-1 rounded-xl text-xs font-bold ${
                  active ? 'bg-brand-50 text-brand-700' : 'text-ink'
                }`}
              >
                <Icon aria-hidden="true" className="w-6 h-6" />
                <span className="max-w-full px-0.5 truncate">{t[s.tab]}</span>
              </a>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}

// Rêveberî ji mêvanan re nayê nîşandan; rêveber /reveber rasterast vedike.
export function SiteFooter({ t, onNavigate, paths, languageOptions, onLang, isAdmin = false, ebookSoon = false }) {
  return (
    <>
      <footer className="bg-brand-800 text-brand-50 mt-6">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-10 flex flex-wrap gap-7">
          <div className="flex-[2_1_240px] min-w-0">
            <p dir="ltr" className="mb-2 font-display font-black text-[22px] text-white text-start">
              KurdiKlass
            </p>
            <p className="text-[15px] leading-relaxed">{t.tagline}</p>
            <InstallFooterButton t={t} />
          </div>
          <nav aria-label={t.foot_sections} className="flex-[1_1_180px]">
            <p className="mb-2 font-bold text-white">{t.foot_sections}</p>
            <ul className="flex flex-col gap-0.5 text-[15px]">
              {[...SITE_SECTIONS, ...(isAdmin ? [{ view: 'admin', label: 'admin' }] : [])].map((s) => (
                <li key={s.view}>
                  <a
                    href={sectionHref(s.view, paths)}
                    onClick={(e) => {
                      e.preventDefault();
                      onNavigate(s.view);
                    }}
                    className="inline-flex items-center gap-2 min-h-[36px] text-white hover:underline"
                  >
                    {t[s.label]}
                    {s.view === 'ebook' && ebookSoon && (
                      <span className="px-2 py-0.5 rounded-full bg-white/15 text-[11px] font-bold">{t.soon}</span>
                    )}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
          <div className="flex-[2_1_280px] min-w-0">
            <p className="mb-2 font-bold text-white">{t.lang_label}</p>
            <ul className="flex flex-wrap gap-x-3 gap-y-1 text-[15px]">
              {languageOptions.map((opt) => (
                <li key={opt.code}>
                  <button type="button" onClick={() => onLang(opt.code)} className="min-h-[32px] hover:underline">
                    {opt.nativeName}
                  </button>
                </li>
              ))}
            </ul>
          </div>
        </div>
        <KilimBand className="h-3" />
      </footer>
      <div aria-hidden="true" className="nav:hidden h-[76px] bg-brand-800" />
    </>
  );
}

export function PageHeader({ title, sub, children }) {
  return (
    <section className="rounded-3xl bg-brand-700 text-white overflow-hidden">
      <div className="p-6 sm:p-9 space-y-3">
        <h1 className="font-display font-black text-3xl sm:text-4xl leading-tight">{title}</h1>
        {sub && <p className="text-base sm:text-lg text-brand-50 max-w-3xl leading-relaxed">{sub}</p>}
        {children}
      </div>
      <KilimBand className="h-3" />
    </section>
  );
}
