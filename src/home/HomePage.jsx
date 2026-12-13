import React, { useRef, useState } from 'react';
import { ArrowRight, Search } from 'lucide-react';
import { fillText } from './siteText';

const SPECIAL_KEYS = ['ê', 'î', 'û', 'ç', 'ş'];

// Wêneya Barîn û Çiyager li ber çiyayan (xêzkirina orîjînal a KurdiKlass).
export function HeroArt({ label, className = '' }) {
  return (
    <svg role="img" aria-label={label} viewBox="0 0 400 340" className={className}>
      <circle cx="290" cy="90" r="58" fill="#F2B630" />
      <path d="M0 260 L90 150 L150 210 L230 110 L320 220 L400 160 L400 340 L0 340 Z" fill="#2E7558" />
      <path d="M0 290 L70 230 L140 280 L220 210 L300 270 L400 230 L400 340 L0 340 Z" fill="#3E8E6A" />
      <path d="M230 110 L210 135 L222 132 L230 142 L240 130 L252 134 Z" fill="#FFFFFF" opacity="0.9" />
      <path d="M120 200 q-28 4 -30 40 l-4 70 h68 l-4 -70 q-2 -36 -30 -40z" fill="#C8102E" />
      <rect x="106" y="300" width="12" height="30" rx="5" fill="#5B3A2A" />
      <rect x="130" y="300" width="12" height="30" rx="5" fill="#5B3A2A" />
      <circle cx="124" cy="170" r="30" fill="#E3A97E" />
      <path d="M94 168 q2 -34 32 -34 q30 2 30 32 q-12 -16 -34 -14 q-16 2 -28 16z" fill="#2B1B14" />
      <path d="M150 170 q14 30 4 64 q-6 -2 -8 -8 q8 -28 -2 -52z" fill="#2B1B14" />
      <circle cx="114" cy="174" r="3" fill="#2B1B14" />
      <circle cx="134" cy="174" r="3" fill="#2B1B14" />
      <path d="M116 186 q8 6 16 0" stroke="#7A3B2A" strokeWidth="2.5" fill="none" strokeLinecap="round" />
      <path d="M98 240 l-16 30" stroke="#E3A97E" strokeWidth="10" strokeLinecap="round" />
      <path d="M150 240 l20 -26" stroke="#E3A97E" strokeWidth="10" strokeLinecap="round" />
      <path d="M258 206 q-28 4 -30 38 l-2 46 h68 l-2 -46 q-2 -34 -34 -38z" fill="#F2B630" />
      <rect x="232" y="288" width="56" height="16" fill="#1E3A5F" />
      <rect x="236" y="300" width="14" height="30" rx="5" fill="#1E3A5F" />
      <rect x="270" y="300" width="14" height="30" rx="5" fill="#1E3A5F" />
      <circle cx="260" cy="176" r="30" fill="#C98E64" />
      <path d="M230 172 q0 -34 32 -34 q28 0 30 30 q-10 -10 -24 -10 q-4 10 -18 8 q-10 0 -20 6z" fill="#3A2418" />
      <circle cx="250" cy="180" r="3" fill="#2B1B14" />
      <circle cx="270" cy="180" r="3" fill="#2B1B14" />
      <path d="M251 192 q9 7 18 0" stroke="#6E3424" strokeWidth="2.5" fill="none" strokeLinecap="round" />
      <path d="M232 244 l-22 -24" stroke="#C98E64" strokeWidth="10" strokeLinecap="round" />
      <path d="M290 244 l10 30" stroke="#C98E64" strokeWidth="10" strokeLinecap="round" />
      <rect x="166" y="112" width="70" height="40" rx="12" fill="#FFFFFF" />
      <path d="M190 150 l-8 14 l18 -12z" fill="#FFFFFF" />
      <text x="201" y="138" textAnchor="middle" fontFamily="Nunito, sans-serif" fontWeight="900" fontSize="18" fill="#1F5A45">
        Silav!
      </text>
    </svg>
  );
}

export function KilimBand({ className = 'h-[18px]' }) {
  return <div aria-hidden="true" className={`kk-kilim w-full ${className}`} />;
}

function Arrow() {
  return <ArrowRight aria-hidden="true" className="w-4 h-4 inline-block rtl:-scale-x-100" />;
}

const AUDIENCE_STYLES = [
  { key: 'student', icon: 'A', box: 'bg-brand-50 text-brand-700', view: 'learn' },
  { key: 'teacher', icon: 'M', box: 'bg-sun-100 text-sun-700', view: 'teacher' },
  { key: 'family', icon: 'Z', box: 'bg-[#FBE3E6] text-[#A30D25]', view: 'learn', anchor: 'alfabe' }
];

const LEVELS = [
  { code: 'A1–A2', key: 'lv_a', value: 'Destpêk (A1-A2)', cls: 'bg-brand-50 text-brand-800' },
  { code: 'B1–B2', key: 'lv_b', value: 'Navîn (B1-B2)', cls: 'bg-brand-100 text-brand-800' },
  { code: 'C1–C2', key: 'lv_c', value: 'Pêşketî (C1-C2)', cls: 'bg-brand-700 text-white' },
  { code: null, key: 'lv_kids', value: 'Zarok', cls: 'bg-sun-100 text-[#5C3D00]' }
];

const TOPICS = [
  { slug: 'ziman', color: '#1F5A45' },
  { slug: 'weje', color: '#C8102E' },
  { slug: 'zarok', color: '#F2B630' },
  { slug: 'huner', color: '#7A4FA0' },
  { slug: 'zanist', color: '#2F6DB5' },
  { slug: 'teknoloji', color: '#5E554D' },
  { slug: 'werzis', color: '#D9822B' }
];

export const BOOK_SHELVES = [
  { n: 1, bg: 'bg-sun-400', fg: 'text-ink', bar: 'bg-kilim', cover: 'Çîrokên zarokan', lang: 'ku', dir: 'ltr' },
  { n: 2, bg: 'bg-brand-700', fg: 'text-white', bar: 'bg-sun-400', cover: 'Xwendin A1–A2', lang: 'ku', dir: 'ltr' },
  { n: 3, bg: 'bg-brand-50', fg: 'text-brand-800', bar: 'bg-brand-700', cover: 'Pirtûkên dersê', lang: 'ku', dir: 'ltr' },
  { n: 4, bg: 'bg-ink', fg: 'text-sun-400', bar: 'bg-white', cover: 'چیرۆکی کوردی', lang: 'ckb', dir: 'rtl' }
];

export function BookShelf({ t, onPick }) {
  return (
    <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
      {BOOK_SHELVES.map((b) => (
        <button
          key={b.n}
          type="button"
          onClick={onPick}
          className="flex flex-col gap-2 text-start text-ink group"
        >
          <span
            aria-hidden="true"
            className={`aspect-[3/4] w-full rounded-2xl ${b.bg} ${b.fg} p-3.5 flex flex-col justify-between shadow-[0_6px_16px_rgba(43,38,34,0.12)] group-hover:-translate-y-0.5 transition`}
          >
            <span className={`h-2 rounded-full ${b.bar}`} />
            <span lang={b.lang} dir={b.dir} className="font-display font-black text-lg sm:text-xl leading-tight">
              {b.cover}
            </span>
          </span>
          <span className="font-display font-extrabold text-base">{t[`book${b.n}_t`]}</span>
          <span className="text-sm text-muted">{t[`book${b.n}_m`]}</span>
          <span className="self-start px-2 py-0.5 rounded-full bg-sand/70 text-xs font-bold text-muted">{t.soon}</span>
        </button>
      ))}
    </div>
  );
}

export default function HomePage({
  t,
  letters,
  unit,
  unitNumber = 1,
  lessonsDone,
  wordOfDay,
  categoryLabel,
  onNavigate,
  onSearch,
  onLetter,
  onOpenWord,
  onLevel,
  onTopic
}) {
  const [query, setQuery] = useState('');
  const inputRef = useRef(null);

  const insertKey = (k) => {
    const el = inputRef.current;
    if (!el) {
      setQuery((q) => q + k);
      return;
    }
    const start = el.selectionStart ?? query.length;
    const end = el.selectionEnd ?? query.length;
    const next = query.slice(0, start) + k + query.slice(end);
    setQuery(next);
    requestAnimationFrame(() => {
      el.focus();
      el.setSelectionRange(start + k.length, start + k.length);
    });
  };

  const lessons = unit ? unit.lessons : [];
  const doneCount = lessons.filter((l) => lessonsDone[l.id]).length;
  const currentIdx = lessons.findIndex((l) => !lessonsDone[l.id]);
  const allDone = lessons.length > 0 && currentIdx === -1;
  const continueLabel = allDone
    ? t.path_done
    : doneCount === 0
    ? t.start_path
    : fillText(t.continue_lesson, { n: currentIdx + 1 });

  return (
    <div>
      {/* Hero */}
      <section className="bg-brand-700 text-white overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 pt-8 pb-10 sm:pt-14 sm:pb-16 flex flex-wrap items-center gap-6 sm:gap-10">
          <div className="flex-[999_1_520px] min-w-0">
            <p className="mb-3 inline-block px-3 py-1.5 rounded-full bg-white/10 text-xs sm:text-sm font-semibold">
              {t.hero_badge}
            </p>
            <h1 className="mb-3.5 font-display font-black text-[34px] sm:text-5xl lg:text-[58px] leading-[1.08]">
              {t.h1a}
              <br />
              <span className="text-sun-400">{t.h1b}</span>
            </h1>
            <p className="mb-6 text-base sm:text-lg leading-relaxed max-w-xl text-brand-50">{t.sub}</p>
            <form
              role="search"
              onSubmit={(e) => {
                e.preventDefault();
                onSearch(query.trim());
              }}
              className="bg-white rounded-[18px] p-2.5 flex flex-wrap gap-2 max-w-2xl shadow-[0_12px_32px_rgba(0,0,0,0.18)]"
            >
              <label className="sr-only" htmlFor="kk-home-search">
                {t.search_label}
              </label>
              <input
                id="kk-home-search"
                ref={inputRef}
                type="search"
                lang="ku"
                dir="ltr"
                autoComplete="off"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder={t.placeholder}
                className="flex-[1_1_220px] min-w-0 h-[52px] border-0 px-3.5 text-[17px] text-ink bg-transparent placeholder:text-muted/70 focus:outline-none"
              />
              <button
                type="submit"
                className="h-[52px] px-6 rounded-xl bg-sun-400 hover:bg-sun-300 text-ink font-display font-extrabold text-[17px] flex items-center justify-center gap-2 flex-[1_1_100%] sm:flex-none"
              >
                <Search aria-hidden="true" className="w-5 h-5" />
                {t.search_btn}
              </button>
            </form>
            <div className="mt-3.5 flex flex-wrap items-center gap-2">
              <span className="text-sm text-brand-50">{t.keys}</span>
              {SPECIAL_KEYS.map((k) => (
                <button
                  key={k}
                  type="button"
                  onClick={() => insertKey(k)}
                  className="min-w-[44px] h-11 rounded-[10px] border border-white/35 bg-white/10 hover:bg-white/20 text-white text-lg font-bold"
                >
                  {k}
                </button>
              ))}
            </div>
          </div>
          <div className="flex-[1_1_280px] min-w-0 flex justify-center">
            <HeroArt label={t.art_label} className="w-full max-w-[260px] nav:max-w-[420px] h-auto" />
          </div>
        </div>
        <KilimBand />
      </section>

      {/* Tu kî yî? */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 pt-10 sm:pt-12 pb-4">
        <h2 className="mb-5 font-display font-black text-2xl sm:text-[28px]">{t.who}</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {AUDIENCE_STYLES.map((a) => (
            <button
              key={a.key}
              type="button"
              onClick={() => onNavigate(a.view, a.anchor)}
              className="flex flex-col gap-2.5 p-5 sm:p-6 bg-white border border-sand rounded-[20px] text-start hover:border-brand-400 hover:shadow-md transition"
            >
              <span
                aria-hidden="true"
                className={`w-[52px] h-[52px] rounded-[14px] ${a.box} flex items-center justify-center font-display font-black text-[22px]`}
              >
                {a.icon}
              </span>
              <span className="font-display font-extrabold text-xl">{t[`aud_${a.key}_t`]}</span>
              <span className="text-base leading-relaxed text-muted">{t[`aud_${a.key}_x`]}</span>
              <span className="mt-1 font-bold text-brand-700 inline-flex items-center gap-1.5">
                {t[`aud_${a.key}_l`]} <Arrow />
              </span>
            </button>
          ))}
        </div>
      </section>

      {/* Hîn Bibe / Lîstik + Peyva rojê + Alfabe */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 py-8 flex flex-wrap gap-5">
        <div className="flex-[999_1_520px] min-w-0 bg-white border border-sand rounded-3xl p-5 sm:p-7 flex flex-col gap-4">
          <div className="flex flex-wrap justify-between items-baseline gap-2">
            <h2 className="font-display font-black text-2xl sm:text-[26px]">{t.learn_title}</h2>
            {unit && (
              <span className="text-sm font-semibold text-muted">
                {String(t.unit_label || '')
                  .replace('1', String(unitNumber))
                  .replace('۱', String(unitNumber).replace(/\d/g, (d) => '۰۱۲۳۴۵۶۷۸۹'[d]))}{' '}
                · <span lang="ku">{unit.title}</span>
              </span>
            )}
          </div>
          {unit && <p className="text-base leading-relaxed text-muted">{unit.description}</p>}
          {lessons.length > 0 && (
            <div
              role="progressbar"
              aria-label={t.progress_label}
              aria-valuenow={doneCount}
              aria-valuemin={0}
              aria-valuemax={lessons.length}
              className="h-3 rounded-full bg-[#EFE9E0] overflow-hidden"
            >
              <div
                className="h-full bg-brand-700 rounded-full transition-all"
                style={{ width: `${Math.round((doneCount / lessons.length) * 100)}%` }}
              />
            </div>
          )}
          <ol className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
            {lessons.map((l, i) => {
              const done = !!lessonsDone[l.id];
              const current = i === currentIdx;
              return (
                <li
                  key={l.id}
                  className={`flex items-center gap-2.5 px-3.5 py-3 rounded-[14px] border-2 font-semibold ${
                    done
                      ? 'bg-brand-50 border-brand-50 text-ink'
                      : current
                      ? 'bg-sun-50 border-sun-400 text-ink'
                      : 'bg-[#F4F0EA] border-[#F4F0EA] text-muted'
                  }`}
                >
                  <span
                    aria-hidden="true"
                    className={`flex-none w-7 h-7 rounded-full flex items-center justify-center text-sm font-extrabold ${
                      done
                        ? 'bg-brand-700 text-white'
                        : current
                        ? 'bg-sun-400 text-ink'
                        : 'bg-[#E2DACE] text-ink'
                    }`}
                  >
                    {done ? '✓' : i + 1}
                  </span>
                  <span className="min-w-0">
                    <span lang="ku" className="block truncate">
                      {l.title}
                    </span>
                    {l.subtitle && <span className="block text-xs font-medium text-muted truncate">{l.subtitle}</span>}
                  </span>
                </li>
              );
            })}
          </ol>
          <div className="flex flex-wrap gap-3">
            <button
              type="button"
              onClick={() => onNavigate('learn')}
              className="flex-[1_1_auto] inline-flex items-center justify-center min-h-[48px] px-6 rounded-[14px] bg-brand-700 hover:bg-brand-800 text-white font-display font-extrabold text-[17px]"
            >
              {continueLabel}
            </button>
            <button
              type="button"
              onClick={() => onNavigate('learn', 'alfabe')}
              className="flex-[1_1_auto] inline-flex items-center justify-center min-h-[48px] px-5 rounded-[14px] border-2 border-brand-700 text-brand-700 hover:bg-brand-50 font-display font-extrabold text-[17px]"
            >
              {t.abc_game}
            </button>
          </div>
        </div>

        <div className="flex-[1_1_300px] min-w-0 flex flex-col gap-5">
          {wordOfDay && (
            <article className="bg-sun-400 rounded-3xl p-6 flex flex-col gap-2 text-ink">
              <h2 className="text-sm font-bold tracking-wider">{t.wod}</h2>
              <p lang="ku" dir="ltr" className="font-display font-black text-[44px] leading-none text-start">
                {wordOfDay.word}
              </p>
              {(wordOfDay.pos || wordOfDay.meaning) && (
                <p className="text-[15px]">
                  {wordOfDay.pos ? <span className="italic">{wordOfDay.pos}</span> : null}
                  {wordOfDay.pos && wordOfDay.meaning ? ' · ' : ''}
                  {wordOfDay.meaning}
                </p>
              )}
              {wordOfDay.example && (
                <p lang="ku" dir="ltr" className="text-base italic text-start">
                  “{wordOfDay.example}”
                </p>
              )}
              <button
                type="button"
                onClick={() => onOpenWord(wordOfDay.word)}
                className="self-start font-bold underline underline-offset-2 inline-flex items-center gap-1.5"
              >
                {t.wod_open} <Arrow />
              </button>
            </article>
          )}
          <div className="bg-white border border-sand rounded-3xl p-5">
            <h2 className="mb-3 font-display font-extrabold text-lg">{t.abc_title}</h2>
            <div dir="ltr" className="flex flex-wrap gap-1.5">
              {letters.map((l) => (
                <button
                  key={l}
                  type="button"
                  onClick={() => onLetter(l)}
                  className="w-9 h-9 rounded-lg bg-[#F4F0EA] hover:bg-brand-50 hover:text-brand-700 text-ink flex items-center justify-center font-display font-extrabold"
                >
                  {l}
                </button>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Ders / Vîdeo */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 py-8">
        <div className="flex flex-wrap justify-between items-baseline gap-2 mb-4">
          <h2 className="font-display font-black text-2xl sm:text-[28px]">{t.ders_title}</h2>
          <button type="button" onClick={() => onNavigate('ders')} className="font-bold text-brand-700 inline-flex items-center gap-1.5">
            {t.nav_ders} <Arrow />
          </button>
        </div>
        <div className="flex flex-wrap gap-5">
          <div className="flex-[1_1_340px] min-w-0">
            <h3 className="mb-3 text-base font-bold text-muted">{t.by_level}</h3>
            <div className="grid grid-cols-2 gap-3">
              {LEVELS.map((v) => (
                <button
                  key={v.key}
                  type="button"
                  onClick={() => onLevel(v.value)}
                  className={`p-4 rounded-2xl text-start ${v.cls} hover:opacity-90`}
                >
                  <span dir="ltr" className="block font-display font-black text-[22px] text-start">
                    {v.code || t.lv_kids}
                  </span>
                  <span className="font-semibold">{v.code ? t[v.key] : '\u00A0'}</span>
                </button>
              ))}
            </div>
          </div>
          <div className="flex-[2_1_460px] min-w-0">
            <h3 className="mb-3 text-base font-bold text-muted">{t.by_topic}</h3>
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
              {TOPICS.map((tp) => (
                <button
                  key={tp.slug}
                  type="button"
                  onClick={() => onTopic(tp.slug)}
                  className="flex flex-col gap-1.5 p-4 rounded-2xl bg-white border border-sand hover:border-brand-400 text-start text-ink"
                >
                  <span aria-hidden="true" className="w-8 h-1.5 rounded-full" style={{ background: tp.color }} />
                  <span className="font-display font-extrabold text-lg">{categoryLabel(tp.slug)}</span>
                </button>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* E-Pirtûk */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 py-8">
        <div className="flex flex-wrap justify-between items-baseline gap-2 mb-2.5">
          <h2 className="font-display font-black text-2xl sm:text-[28px]">{t.ebook_title}</h2>
          <button type="button" onClick={() => onNavigate('ebook')} className="font-bold text-brand-700 inline-flex items-center gap-1.5">
            {t.all_books} <Arrow />
          </button>
        </div>
        <p className="mb-5 text-base leading-relaxed text-muted max-w-2xl">{t.ebook_sub}</p>
        <BookShelf t={t} onPick={() => onNavigate('ebook')} />
      </section>

      {/* Mamoste */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 pt-8 pb-14">
        <div className="bg-ink text-white rounded-[28px] p-6 sm:p-9 flex flex-wrap items-center gap-6">
          <div className="flex-[999_1_400px] min-w-0">
            <h2 className="mb-2.5 font-display font-black text-2xl sm:text-[28px]">{t.teachers_title}</h2>
            <p className="text-base sm:text-[17px] leading-relaxed text-[#E5DED4] max-w-2xl">{t.teachers_text}</p>
          </div>
          <div className="flex-[1_1_240px] flex flex-wrap gap-3">
            <button
              type="button"
              onClick={() => onNavigate('teacher')}
              className="flex-[1_1_auto] inline-flex items-center justify-center min-h-[48px] px-5 rounded-[14px] bg-sun-400 hover:bg-sun-300 text-ink font-display font-extrabold"
            >
              {t.nav_teacher}
            </button>
            <button
              type="button"
              onClick={() => onNavigate('ders')}
              className="flex-[1_1_auto] inline-flex items-center justify-center min-h-[48px] px-5 rounded-[14px] border-2 border-white text-white hover:bg-white/10 font-display font-extrabold"
            >
              {t.teachers_browse}
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}
