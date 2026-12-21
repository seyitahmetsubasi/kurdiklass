import React, { useEffect, useMemo, useRef, useState } from 'react';
import { Pencil, X, RotateCcw, Save, Search } from 'lucide-react';
import { TEXT_SECTIONS, baseText, effectiveText, findTextMatches, inlineMatchable, isOverridden } from './textCatalog';
import { ALL_LANG } from '../textOverrides';

const RTL = ['CKB', 'AR', 'FA'];
const sectionLabel = (id) => (TEXT_SECTIONS.find((s) => s.id === id) || {}).label || id;

function langName(code, langOptions) {
  if (code === ALL_LANG) return 'Hemû ziman';
  const l = langOptions.find((o) => o.code === code);
  return l ? `${l.nativeName} (${code})` : code;
}

// Pencereya guherandina yek nivîsê. Dikare di navbera zimanan de biguhere.
export function TextEditDialog({
  matches,
  missText,
  catalogIndex,
  overrides,
  langOptions,
  onSave,
  onReset,
  onClose
}) {
  const [picked, setPicked] = useState(matches && matches[0] ? matches[0] : null);
  const [draft, setDraft] = useState(picked ? effectiveText(picked, overrides) : '');
  const [busy, setBusy] = useState(false);
  const [msg, setMsg] = useState('');

  useEffect(() => {
    if (picked) setDraft(effectiveText(picked, overrides));
    setMsg('');
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [picked && picked.id]);

  const switchLang = (code) => {
    const next = catalogIndex.get(`${code}|${picked.key}`);
    if (next) setPicked(next);
  };

  const run = async (fn, okText) => {
    setBusy(true);
    setMsg('');
    try {
      await fn();
      setMsg(okText);
    } catch (err) {
      setMsg('Xeletî: ' + (err?.message || 'nediyar'));
    } finally {
      setBusy(false);
    }
  };

  const changed = picked ? isOverridden(picked, overrides) : false;
  const base = picked ? baseText(picked, overrides) : '';

  return (
    <div
      data-kk-editor="1"
      className="fixed inset-0 z-[200] bg-slate-900/50 flex items-end sm:items-center justify-center p-3"
      onClick={onClose}
    >
      <div
        className="w-full max-w-lg bg-white rounded-2xl shadow-xl p-4 sm:p-5 space-y-3 max-h-[90vh] overflow-y-auto"
        dir="ltr"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between gap-2">
          <h2 className="text-base font-black text-slate-900 flex items-center gap-2">
            <Pencil className="w-4 h-4" /> Nivîsê biguherîne
          </h2>
          <button type="button" onClick={onClose} className="p-1.5 rounded-lg hover:bg-slate-100" aria-label="Bigire">
            <X className="w-4 h-4" />
          </button>
        </div>

        {!picked && (
          <div className="space-y-2 text-sm text-slate-700">
            <p className="font-bold">Ev nivîs ji vir nayê guhertin.</p>
            {missText && (
              <p className="p-2 rounded-lg bg-slate-50 border border-slate-200 text-xs break-words">
                {missText.slice(0, 200)}
              </p>
            )}
            <p className="text-xs text-slate-600">
              Materyal, peyvên Ferhengê û lîstikên ji databasê di rûpela Rêveber de tên guhertin.
              Hin nivîs hîn di kodê de sabît in.
            </p>
          </div>
        )}

        {picked && (
          <>
            {matches.length > 1 && (
              <div className="space-y-1">
                <div className="text-xs font-bold text-slate-600">Ev nivîs li {matches.length} cihan heye. Kîjanê?</div>
                <div className="flex flex-col gap-1 max-h-32 overflow-y-auto">
                  {matches.map((m) => (
                    <button
                      key={m.id}
                      type="button"
                      onClick={() => setPicked(m)}
                      className={`text-left px-2 py-1 rounded-lg border text-xs ${
                        m.id === picked.id ? 'bg-amber-50 border-amber-400' : 'bg-white border-slate-200 hover:bg-slate-50'
                      }`}
                    >
                      <span className="font-bold">{m.label}</span>{' '}
                      <span className="text-slate-500">· {sectionLabel(m.section)}</span>
                    </button>
                  ))}
                </div>
              </div>
            )}

            <div className="text-xs text-slate-600 space-y-0.5">
              <div>
                <span className="font-bold">Cih:</span> {sectionLabel(picked.section)} · {picked.label}
              </div>
              <div className="text-slate-400 break-all">{picked.key}</div>
            </div>

            {picked.lang !== ALL_LANG ? (
              <label className="flex items-center gap-2 text-xs font-bold text-slate-700">
                Ziman:
                <select
                  value={picked.lang}
                  onChange={(e) => switchLang(e.target.value)}
                  className="px-2 py-1 rounded-lg border border-slate-300 text-xs"
                >
                  {langOptions.map((l) => (
                    <option key={l.code} value={l.code}>
                      {l.nativeName} ({l.code})
                    </option>
                  ))}
                </select>
              </label>
            ) : (
              <div className="text-xs font-bold text-slate-700">Ziman: Hemû ziman (nivîsa Kurmancî)</div>
            )}

            <textarea
              value={draft}
              onChange={(e) => setDraft(e.target.value)}
              dir={RTL.includes(picked.lang) ? 'rtl' : 'auto'}
              rows={Math.min(8, Math.max(2, Math.ceil(draft.length / 45)))}
              className="w-full px-3 py-2 rounded-xl border border-slate-300 text-sm"
            />
            {picked.fallbackKey && (
              <p className="text-[11px] font-bold text-emerald-800 bg-emerald-50 border border-emerald-200 rounded-lg px-2 py-1">
                Ev guhertin tenê vê rahênanê diguherîne. Pirsên din ên di unîte û dersên din de wek xwe dimînin.
              </p>
            )}
            {picked.sharedPrompt && (
              <p className="text-[11px] font-bold text-amber-900 bg-amber-50 border border-amber-200 rounded-lg px-2 py-1">
                Ev şablona giştî ye: li hemû unîte û dersan diguhere, ji bilî rahênanên ku pirsa wan bi taybetî
                hatiye guhertin. Ji bo yek rahênanê, di dersê de li ser pirsê bitikîne.
              </p>
            )}
            {/\{\w+\}/.test(base) && (
              <p className="text-[11px] text-slate-500">
                Nîşanên wek {'{n}'} an {'{name}'} bihêle; malper li şûna wan hejmar an nav dide.
              </p>
            )}
            <div className="text-[11px] text-slate-500">
              <span className="font-bold">Nivîsa bingehîn:</span>{' '}
              <span dir="auto">{base || '—'}</span>
            </div>

            {msg && <div className="text-xs font-bold text-emerald-700">{msg}</div>}

            <div className="flex flex-wrap gap-2 justify-end">
              {changed && (
                <button
                  type="button"
                  disabled={busy}
                  onClick={() =>
                    run(async () => {
                      await onReset(picked.lang, picked.key);
                      setDraft(base);
                    }, 'Vegeriya nivîsa bingehîn.')
                  }
                  className="px-3 py-1.5 rounded-xl border border-slate-300 text-xs font-bold flex items-center gap-1 hover:bg-slate-50"
                >
                  <RotateCcw className="w-3.5 h-3.5" /> Vegerîne
                </button>
              )}
              <button
                type="button"
                disabled={busy || draft.trim() === ''}
                onClick={() => run(() => onSave(picked.lang, picked.key, draft, base), 'Hate tomarkirin. Her kes niha vê nivîsê dibîne.')}
                className="px-4 py-1.5 rounded-xl bg-brand-700 hover:bg-brand-800 disabled:opacity-50 text-white text-xs font-extrabold flex items-center gap-1"
              >
                <Save className="w-3.5 h-3.5" /> {busy ? '...' : 'Tomar bike'}
              </button>
            </div>
          </>
        )}
      </div>
    </div>
  );
}

function collectCandidates(target) {
  const out = [];
  const push = (v) => {
    const s = typeof v === 'string' ? v.trim() : '';
    if (s && !out.includes(s)) out.push(s);
  };
  let el = target;
  for (let depth = 0; el && depth < 5 && el !== document.body; depth += 1) {
    if (el.tagName === 'INPUT' || el.tagName === 'TEXTAREA') {
      push(el.getAttribute('placeholder'));
      push(el.value);
    }
    if (el.tagName === 'SELECT' && el.selectedOptions && el.selectedOptions[0]) {
      push(el.selectedOptions[0].textContent);
    }
    const own = Array.from(el.childNodes)
      .filter((n) => n.nodeType === 3)
      .map((n) => n.textContent)
      .join(' ');
    push(own);
    push(el.innerText);
    push(el.getAttribute && el.getAttribute('aria-label'));
    push(el.getAttribute && el.getAttribute('title'));
    push(el.getAttribute && el.getAttribute('alt'));
    el = el.parentElement;
  }
  return out;
}

// Bişkoka "Nivîsan biguherîne" û moda tikandin-û-biguherîne (tenê ji bo rêveber).
export function InlineTextEditor({ active, onToggle, catalog, catalogIndex, overrides, lang, langOptions, onSave, onReset }) {
  const [dialog, setDialog] = useState(null);
  const stateRef = useRef({});
  stateRef.current = { catalog, catalogIndex, overrides, lang };

  useEffect(() => {
    if (!active) return undefined;
    document.body.classList.add('kk-edit-mode');
    const handler = (e) => {
      if (e.ctrlKey || e.metaKey) return; // Ctrl/Cmd + tikandin: wek her car.
      const t = e.target;
      if (!(t instanceof Element) || t.closest('[data-kk-editor]')) return;
      // Bişkoka dengê di dersê de: pencereya dengê wî cihî vedike (LearnPath SpeakButton).
      if (t.closest('[data-kk-audio-spot]')) return;
      e.preventDefault();
      e.stopPropagation();
      const { catalog: cat, catalogIndex: idx, overrides: ov, lang: lg } = stateRef.current;
      // Pirsa rahênanekê: tenê mifteya wê rahênanê (ne şablona giştî).
      const keyed = t.closest('[data-kk-text-key]');
      const own = keyed && idx && idx.get(`${lg}|${keyed.getAttribute('data-kk-text-key')}`);
      if (own) {
        setDialog({ matches: [own], missText: '' });
        return;
      }
      const entries = cat.filter((x) => (x.lang === lg || x.lang === ALL_LANG) && inlineMatchable(x));
      const candidates = collectCandidates(t);
      const matches = findTextMatches(candidates, entries, ov);
      setDialog({ matches, missText: candidates[0] || '' });
    };
    document.addEventListener('click', handler, true);
    return () => {
      document.removeEventListener('click', handler, true);
      document.body.classList.remove('kk-edit-mode');
    };
  }, [active]);

  return (
    <>
      <div data-kk-editor="1" className="fixed z-[150] left-3 bottom-20 sm:bottom-4 flex flex-col items-start gap-2" dir="ltr">
        {active && (
          <div className="max-w-xs px-3 py-2 rounded-xl bg-amber-50 border border-amber-300 text-xs text-slate-800 shadow">
            Li ser nivîsekê bitikîne da ku biguherînî. Ji bo ku bişkokek wek her car bixebite, Ctrl (Mac: Cmd)
            bigire an jî vê modê bigire. Di dersê de li ser bişkoka dengê bitikîne da ku dengê tenê wî cihî
            biguherînî.
          </div>
        )}
        <button
          type="button"
          onClick={onToggle}
          className={`px-3 py-2 rounded-full shadow-lg text-xs font-extrabold flex items-center gap-1.5 border ${
            active ? 'bg-amber-400 border-amber-500 text-slate-900' : 'bg-white border-slate-300 text-slate-800 hover:bg-slate-50'
          }`}
        >
          {active ? <X className="w-4 h-4" /> : <Pencil className="w-4 h-4" />}
          {active ? 'Moda guherandinê bigire' : 'Nivîsan biguherîne'}
        </button>
      </div>
      {dialog && (
        <TextEditDialog
          key={dialog.matches.map((m) => m.id).join(',') || dialog.missText}
          matches={dialog.matches}
          missText={dialog.missText}
          catalogIndex={catalogIndex}
          overrides={overrides}
          langOptions={langOptions}
          onSave={onSave}
          onReset={onReset}
          onClose={() => setDialog(null)}
        />
      )}
    </>
  );
}

const PAGE = 80;

// Rûpela rêveberiyê: hemû nivîs li gorî beş û ziman, bi lêgerînê.
export function TextEditorPanel({ catalog, catalogIndex, overrides, langOptions, onSave, onReset }) {
  const [section, setSection] = useState('site');
  const [lang, setLang] = useState('KU');
  const [query, setQuery] = useState('');
  const [onlyChanged, setOnlyChanged] = useState(false);
  const [shown, setShown] = useState(PAGE);
  const [editing, setEditing] = useState(null);

  useEffect(() => setShown(PAGE), [section, lang, query, onlyChanged]);

  const rows = useMemo(() => {
    const q = query.trim().toLocaleLowerCase();
    return catalog.filter((e) => {
      if (section !== 'any' && e.section !== section) return false;
      if (e.lang !== ALL_LANG && e.lang !== lang) return false;
      if (onlyChanged && !isOverridden(e, overrides)) return false;
      if (!q) return true;
      return (
        e.key.toLocaleLowerCase().includes(q) ||
        e.label.toLocaleLowerCase().includes(q) ||
        effectiveText(e, overrides).toLocaleLowerCase().includes(q) ||
        e.def.toLocaleLowerCase().includes(q)
      );
    });
  }, [catalog, section, lang, query, onlyChanged, overrides]);

  const changedCount = useMemo(() => catalog.filter((e) => isOverridden(e, overrides)).length, [catalog, overrides]);

  return (
    <div className="bg-white border border-slate-200 rounded-2xl p-5 sm:p-6 space-y-4" dir="ltr">
      <div className="space-y-1">
        <h2 className="text-lg font-black text-slate-900 flex items-center gap-2">
          <Pencil className="w-5 h-5 text-brand-700" /> Hemû nivîsên malperê
        </h2>
        <p className="text-xs text-slate-600">
          Nivîsekê hilbijêre, biguherîne û tomar bike; her kes wê dibîne. Ji bo guherandina rasterast li ser rûpelan,
          bişkoka “Nivîsan biguherîne” ya li binê çepê bikar bîne. {changedCount} nivîs hatine guhertin.
        </p>
      </div>

      <div className="flex flex-wrap gap-2 items-center">
        <select value={section} onChange={(e) => setSection(e.target.value)} className="px-3 py-1.5 rounded-xl border border-slate-300 text-xs font-bold max-w-full">
          <option value="any">Hemû beş</option>
          {TEXT_SECTIONS.map((s) => (
            <option key={s.id} value={s.id}>
              {s.label}
            </option>
          ))}
        </select>
        <select value={lang} onChange={(e) => setLang(e.target.value)} className="px-3 py-1.5 rounded-xl border border-slate-300 text-xs font-bold">
          {langOptions.map((l) => (
            <option key={l.code} value={l.code}>
              {l.nativeName} ({l.code})
            </option>
          ))}
        </select>
        <label className="flex items-center gap-1 text-xs font-bold text-slate-700">
          <input type="checkbox" checked={onlyChanged} onChange={(e) => setOnlyChanged(e.target.checked)} />
          Tenê yên guhertî
        </label>
      </div>

      <div className="relative max-w-md">
        <Search className="w-4 h-4 absolute left-3 top-2.5 text-slate-400" />
        <input
          type="text"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Li nivîsê bigere (mînak: Destpêk)"
          className="w-full pl-9 pr-3 py-2 rounded-xl border border-slate-300 text-sm"
        />
      </div>

      <div className="text-xs text-slate-500">{rows.length} nivîs</div>

      <div className="max-h-[32rem] overflow-y-auto space-y-1.5 pr-1">
        {rows.slice(0, shown).map((e) => {
          const changed = isOverridden(e, overrides);
          return (
            <button
              key={e.id}
              type="button"
              onClick={() => setEditing(e)}
              className={`w-full text-left p-2.5 rounded-xl border flex flex-col sm:flex-row sm:items-center gap-1 sm:gap-3 ${
                changed ? 'bg-amber-50 border-amber-300' : 'bg-slate-50 border-slate-200 hover:bg-slate-100'
              }`}
            >
              <span className="text-[11px] font-bold text-slate-500 sm:w-56 shrink-0 break-all">
                {e.label}
                {e.lang === ALL_LANG && ' · hemû ziman'}
              </span>
              <span className="text-sm text-slate-900 flex-1 break-words" dir={RTL.includes(e.lang) ? 'rtl' : 'auto'}>
                {effectiveText(e, overrides) || '—'}
              </span>
              <span className="text-[11px] font-bold text-brand-700 shrink-0">{changed ? 'Guhertî · ' : ''}Biguherîne</span>
            </button>
          );
        })}
      </div>
      {rows.length > shown && (
        <button type="button" onClick={() => setShown((n) => n + PAGE)} className="px-4 py-1.5 rounded-xl border border-slate-300 text-xs font-bold hover:bg-slate-50">
          Zêdetir nîşan bide
        </button>
      )}

      {editing && (
        <TextEditDialog
          key={editing.id}
          matches={[editing]}
          catalogIndex={catalogIndex}
          overrides={overrides}
          langOptions={langOptions}
          onSave={onSave}
          onReset={onReset}
          onClose={() => setEditing(null)}
        />
      )}
      <p className="text-[11px] text-slate-500">Ziman: {langName(lang, langOptions)}</p>
    </div>
  );
}
