import React from 'react';
import { X } from 'lucide-react';
import { fillText } from './siteText.js';

// Di serdana yekem de tê nîşandan: malper bi zimanê gerokê vebûye,
// mêvan dikare bi yek tikandinê zimanekî din hilbijêre.
export default function LangWelcome({ t, lang, languageOptions, onLang, onClose }) {
  const current = languageOptions.find((o) => o.code === lang);
  return (
    <section
      aria-label={t.welcome_title}
      className="bg-sun-100 border-b border-sun-300 text-ink"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-3 flex flex-wrap items-center gap-x-4 gap-y-2">
        <div className="flex-[1_1_260px] min-w-0">
          <p className="font-display font-extrabold">{t.welcome_title}</p>
          <p className="text-[15px]">
            {fillText(t.welcome_text, { lang: current ? current.nativeName : lang })}
          </p>
        </div>
        <ul className="flex flex-wrap gap-1.5">
          {languageOptions.map((opt) => (
            <li key={opt.code}>
              <button
                type="button"
                lang={opt.code === 'CKB' ? 'ckb' : opt.code.toLowerCase()}
                aria-pressed={opt.code === lang}
                onClick={() => onLang(opt.code)}
                className={`min-h-[36px] px-3 rounded-full text-sm font-bold border ${
                  opt.code === lang
                    ? 'bg-brand-700 border-brand-700 text-white'
                    : 'bg-white border-sand hover:border-brand-700'
                }`}
              >
                {opt.nativeName}
              </button>
            </li>
          ))}
        </ul>
        <button
          type="button"
          onClick={onClose}
          className="inline-flex items-center gap-1.5 min-h-[40px] px-4 rounded-[12px] bg-brand-700 hover:bg-brand-800 text-white font-display font-extrabold"
        >
          <X aria-hidden="true" className="w-4 h-4" />
          {t.welcome_ok}
        </button>
      </div>
    </section>
  );
}
