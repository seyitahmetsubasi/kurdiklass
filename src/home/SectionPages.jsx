import React from 'react';
import { BookOpen, ClipboardList, Lock, Users } from 'lucide-react';
import { BookShelf } from './HomePage';
import { PageHeader } from './SiteChrome';
import { fillText } from './siteText';

// E-Pirtûk: hîn pirtûk nehatine barkirin, loma rûpel rêzên plankirî nîşan dide
// û pirtûkên ku di beşa PIRTÛK a materyalan de ne lê zêde dike.
export function EbookPage({ t, books, onOpenMaterial }) {
  return (
    <div className="space-y-6">
      <PageHeader title={t.ebook_title} sub={t.ebook_sub} />

      <div className="bg-white border border-sand rounded-3xl p-5 sm:p-7 space-y-5">
        <div className="flex items-start gap-3">
          <span className="flex-none w-11 h-11 rounded-xl bg-sun-100 text-sun-700 flex items-center justify-center">
            <BookOpen aria-hidden="true" className="w-6 h-6" />
          </span>
          <div className="space-y-1">
            <h2 className="font-display font-black text-xl">{t.ebook_empty_title}</h2>
            <p className="text-muted leading-relaxed max-w-2xl">{t.ebook_empty_text}</p>
          </div>
        </div>
        <BookShelf t={t} onPick={() => {}} />
      </div>

      {books.length > 0 && (
        <section className="space-y-3">
          <h2 className="font-display font-black text-2xl">{t.ebook_from_library}</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {books.map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => onOpenMaterial(item)}
                className="bg-white border border-sand rounded-2xl p-4 text-start hover:border-brand-400 flex gap-3"
              >
                <span className="flex-none w-14 h-[72px] rounded-lg bg-brand-50 overflow-hidden flex items-center justify-center">
                  {item.thumbnail_url ? (
                    <img src={item.thumbnail_url} alt="" className="w-full h-full object-cover" />
                  ) : (
                    <BookOpen aria-hidden="true" className="w-6 h-6 text-brand-700" />
                  )}
                </span>
                <span className="min-w-0">
                  <span className="block font-display font-extrabold text-base line-clamp-2">{item.title}</span>
                  {item.level && <span className="block text-sm text-muted">{item.level}</span>}
                </span>
              </button>
            ))}
          </div>
        </section>
      )}
    </div>
  );
}

// Gava materyal hîn tên barkirin, "0" nayê nivîsandin (rêzeke gewr a bar dibe tê nîşandan).
// Heke tu materyalê bi rêber tune be, nivîsa "di demek nêzîk de" tê, ne "0 materyal".
// Qutiya têketina rêveberan tenê ji rêveberan re xuya dibe; yên din /reveber rasterast vedikin.
export function TeacherPage({ t, guideCount, loading = false, loadingLabel = '', onShowGuides, onAdmin, isAdmin }) {
  return (
    <div className="space-y-6">
      <PageHeader title={t.nav_teacher} sub={t.teacher_sub} />

      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        <section className="bg-white border border-sand rounded-3xl p-6 flex flex-col gap-3">
          <span className="w-12 h-12 rounded-xl bg-brand-50 text-brand-700 flex items-center justify-center">
            <Users aria-hidden="true" className="w-6 h-6" />
          </span>
          <h2 className="font-display font-black text-xl">{t.teacher_guides_title}</h2>
          {loading ? (
            <div role="status" aria-label={loadingLabel} className="space-y-2 py-1">
              <span className="block h-4 w-3/4 rounded bg-sand/70 animate-pulse" />
              <span className="block h-11 w-40 mt-3 rounded-[14px] bg-sand/70 animate-pulse" />
            </div>
          ) : guideCount > 0 ? (
            <>
              <p className="text-muted leading-relaxed">{fillText(t.teacher_guides_text, { n: guideCount })}</p>
              <button
                type="button"
                onClick={onShowGuides}
                className="self-start mt-1 inline-flex items-center justify-center min-h-[48px] px-5 rounded-[14px] bg-brand-700 hover:bg-brand-800 text-white font-display font-extrabold"
              >
                {t.teacher_guides_btn}
              </button>
            </>
          ) : (
            <>
              <p className="text-muted leading-relaxed">{t.teacher_guides_none}</p>
              <span className="self-start px-2.5 py-1 rounded-full bg-sand/70 text-sm font-bold text-muted">{t.soon}</span>
            </>
          )}
        </section>

        <section className="bg-white border border-sand rounded-3xl p-6 flex flex-col gap-3">
          <span className="w-12 h-12 rounded-xl bg-sun-100 text-sun-700 flex items-center justify-center">
            <ClipboardList aria-hidden="true" className="w-6 h-6" />
          </span>
          <h2 className="font-display font-black text-xl">{t.teacher_soon_title}</h2>
          <p className="text-muted leading-relaxed">{t.teacher_soon_text}</p>
          <span className="self-start px-2.5 py-1 rounded-full bg-sand/70 text-sm font-bold text-muted">{t.soon}</span>
        </section>
      </div>

      {isAdmin && (
      <section className="bg-ink text-white rounded-3xl p-6 flex flex-wrap items-center gap-4">
        <span className="w-12 h-12 rounded-xl bg-white/10 flex items-center justify-center">
          <Lock aria-hidden="true" className="w-6 h-6" />
        </span>
        <div className="flex-[1_1_260px] min-w-0">
          <h2 className="font-display font-black text-xl">{t.teacher_admin_title}</h2>
          <p className="text-[#E5DED4]">{t.teacher_admin_text}</p>
        </div>
        <button
          type="button"
          onClick={onAdmin}
          className="inline-flex items-center justify-center min-h-[48px] px-6 rounded-[14px] bg-sun-400 hover:bg-sun-300 text-ink font-display font-extrabold"
        >
          {t.admin}
        </button>
      </section>
      )}
    </div>
  );
}
