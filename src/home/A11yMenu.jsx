// Bişkoka gihîştbariyê di serê malperê de û panela wê:
// mezinahiya nivîsê, kontrasta bilind, kêmkirina tevgerê, tîpa dîsleksiyayê, navbera fireh.
import React, { useEffect, useId, useRef, useState } from 'react';
import { Accessibility, RotateCcw, X } from 'lucide-react';
import { A11Y_DEFAULTS, getA11y, setA11y, subscribeA11y } from '../a11y';

function Switch({ label, checked, onChange }) {
  return (
    <button
      type="button"
      role="switch"
      aria-checked={checked}
      onClick={() => onChange(!checked)}
      className="w-full flex items-center justify-between gap-3 min-h-[48px] px-3 rounded-xl text-start font-semibold text-ink hover:bg-[#F4F0EA]"
    >
      <span>{label}</span>
      <span
        aria-hidden="true"
        className={`relative shrink-0 w-11 h-6 rounded-full border-2 transition-colors ${
          checked ? 'bg-brand-700 border-brand-700' : 'bg-white border-slate-500'
        }`}
      >
        <span
          className={`absolute top-1/2 -translate-y-1/2 w-4 h-4 rounded-full transition-all ${
            checked ? 'bg-white start-[22px]' : 'bg-slate-500 start-[2px]'
          }`}
        />
      </span>
    </button>
  );
}

export default function A11yMenu({ t }) {
  const [open, setOpen] = useState(false);
  const [settings, setSettings] = useState(getA11y);
  const wrapRef = useRef(null);
  const btnRef = useRef(null);
  const panelRef = useRef(null);
  const panelId = useId();
  const titleId = useId();

  useEffect(() => subscribeA11y(setSettings), []);

  useEffect(() => {
    if (!open) return undefined;
    const first = panelRef.current?.querySelector('button');
    first?.focus();
    const onKey = (e) => {
      if (e.key === 'Escape') {
        setOpen(false);
        btnRef.current?.focus();
      }
    };
    const onDown = (e) => {
      if (wrapRef.current && !wrapRef.current.contains(e.target)) setOpen(false);
    };
    document.addEventListener('keydown', onKey);
    document.addEventListener('mousedown', onDown);
    document.addEventListener('touchstart', onDown);
    return () => {
      document.removeEventListener('keydown', onKey);
      document.removeEventListener('mousedown', onDown);
      document.removeEventListener('touchstart', onDown);
    };
  }, [open]);

  const sizes = [0, 1, 2];
  const changed = Object.keys(A11Y_DEFAULTS).some((k) => settings[k] !== A11Y_DEFAULTS[k]);

  return (
    <div ref={wrapRef} className="relative">
      <button
        ref={btnRef}
        type="button"
        aria-label={t.a11y_open}
        title={t.a11y_open}
        aria-expanded={open}
        aria-controls={panelId}
        onClick={() => setOpen((v) => !v)}
        className={`relative inline-flex items-center justify-center w-11 h-11 rounded-[10px] border ${
          open || changed ? 'bg-brand-50 border-brand-300 text-brand-800' : 'border-[#D9D0C3] text-ink hover:bg-[#F4F0EA]'
        }`}
      >
        <Accessibility aria-hidden="true" className="w-6 h-6" />
        {changed && (
          <span aria-hidden="true" className="absolute -top-1 -end-1 w-3 h-3 rounded-full bg-sun-400 border-2 border-white" />
        )}
      </button>

      {open && (
        <div
          ref={panelRef}
          id={panelId}
          role="dialog"
          aria-labelledby={titleId}
          className="fixed end-3 top-[72px] z-50 w-[min(22rem,calc(100vw-1.5rem))] max-h-[calc(100vh-90px)] overflow-y-auto bg-white rounded-2xl border border-sand shadow-xl p-4 space-y-3 text-ink"
        >
          <div className="flex items-center justify-between gap-2">
            <h2 id={titleId} className="font-display font-black text-lg">
              {t.a11y_title}
            </h2>
            <button
              type="button"
              aria-label={t.a11y_close}
              onClick={() => {
                setOpen(false);
                btnRef.current?.focus();
              }}
              className="inline-flex items-center justify-center w-10 h-10 rounded-xl hover:bg-[#F4F0EA]"
            >
              <X aria-hidden="true" className="w-5 h-5" />
            </button>
          </div>

          <div role="group" aria-label={t.a11y_size} className="space-y-1.5">
            <p className="px-1 text-sm font-bold text-muted">{t.a11y_size}</p>
            <div className="grid grid-cols-3 gap-1.5">
              {sizes.map((n) => (
                <button
                  key={n}
                  type="button"
                  aria-pressed={settings.size === n}
                  onClick={() => setA11y({ size: n })}
                  className={`min-h-[48px] px-2 rounded-xl border-2 font-bold leading-tight ${
                    settings.size === n
                      ? 'bg-brand-700 border-brand-700 text-white'
                      : 'bg-white border-[#D9D0C3] text-ink hover:bg-[#F4F0EA]'
                  }`}
                >
                  <span aria-hidden="true" className={`block font-display ${['text-sm', 'text-base', 'text-lg'][n]}`}>
                    A
                  </span>
                  <span className="block text-xs">{t[`a11y_size_${n}`]}</span>
                </button>
              ))}
            </div>
          </div>

          <div className="border-t border-sand pt-2 space-y-0.5">
            <Switch label={t.a11y_contrast} checked={settings.contrast} onChange={(v) => setA11y({ contrast: v })} />
            <Switch label={t.a11y_motion} checked={settings.motion} onChange={(v) => setA11y({ motion: v })} />
            <Switch label={t.a11y_font} checked={settings.font} onChange={(v) => setA11y({ font: v })} />
            <Switch label={t.a11y_spacing} checked={settings.spacing} onChange={(v) => setA11y({ spacing: v })} />
          </div>

          <div className="border-t border-sand pt-3 flex flex-wrap items-center justify-between gap-2">
            <p className="text-xs text-muted">{t.a11y_saved}</p>
            <button
              type="button"
              disabled={!changed}
              onClick={() => setA11y({ ...A11Y_DEFAULTS })}
              className="inline-flex items-center gap-1.5 min-h-[40px] px-3 rounded-xl border border-[#D9D0C3] text-sm font-bold text-ink hover:bg-[#F4F0EA] disabled:opacity-50"
            >
              <RotateCcw aria-hidden="true" className="w-4 h-4" />
              {t.a11y_reset}
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
