// Piştrastkirina du-gavî ya rêveberiyê: gava kodê, sazkirina yekem û qerta ewlehiyê.
import React, { useEffect, useRef, useState } from 'react';
import { KeyRound, ShieldCheck, Smartphone } from 'lucide-react';
import { supabase } from '../supabaseClient';
import { mfaText } from './mfaText';
import { factorName, isFullCode, normalizeCode, unverifiedTotp, verifiedTotp } from './mfa';

const inputCls =
  'w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-lg tracking-[0.4em] text-center font-bold';
const primaryBtn =
  'w-full py-2.5 rounded-xl bg-brand-700 hover:bg-brand-800 disabled:opacity-60 text-white text-sm font-extrabold';

function CodeInput({ value, onChange, placeholder, autoFocus = true }) {
  return (
    <input
      type="text"
      inputMode="numeric"
      autoComplete="one-time-code"
      pattern="[0-9]*"
      maxLength={6}
      value={value}
      onChange={(e) => onChange(normalizeCode(e.target.value))}
      placeholder={placeholder}
      aria-label={placeholder}
      autoFocus={autoFocus}
      required
      className={inputCls}
      data-testid="mfa-code"
    />
  );
}

// Gava 2: amûr heye, koda 6 reqemî divê.
export function MfaCodeStep({ lang, factors, recovery = false, onVerified, onCancel }) {
  const tx = mfaText(lang);
  const [code, setCode] = useState('');
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState('');
  const totp = verifiedTotp(factors);

  const submit = async (e) => {
    e.preventDefault();
    if (!isFullCode(code) || !totp.length) return;
    setBusy(true);
    setError('');
    // Heke çend telefon hene, kod bi her yekê tê ceribandin.
    let ok = false;
    for (const f of totp) {
      // eslint-disable-next-line no-await-in-loop
      const { error: err } = await supabase.auth.mfa.challengeAndVerify({ factorId: f.id, code });
      if (!err) {
        ok = true;
        break;
      }
    }
    setBusy(false);
    if (ok) {
      setCode('');
      onVerified?.();
    } else {
      setError(tx.wrong_code);
      setCode('');
    }
  };

  return (
    <div className="space-y-4" data-testid="mfa-code-step">
      <div className="flex items-center gap-2 text-lg font-black text-slate-900">
        <KeyRound className="w-5 h-5 text-brand-700" />
        <span>{tx.code_title}</span>
      </div>
      <p className="text-sm text-slate-600">{recovery ? tx.recovery_code_text : tx.code_text}</p>
      {error && (
        <div role="alert" className="p-3 rounded-xl bg-red-50 border border-red-200 text-red-700 text-xs font-bold">
          {error}
        </div>
      )}
      <form onSubmit={submit} className="space-y-3">
        <CodeInput value={code} onChange={setCode} placeholder={tx.code_ph} />
        <button type="submit" disabled={busy || !isFullCode(code)} className={primaryBtn}>
          {busy ? tx.verifying : tx.verify_btn}
        </button>
      </form>
      <button
        type="button"
        onClick={onCancel}
        className="w-full text-center text-sm font-bold text-slate-500 hover:underline"
      >
        {tx.cancel}
      </button>
    </div>
  );
}

// Sazkirina amûrekê: koda QR, mifte, paşê koda yekem.
function EnrollBox({ lang, onDone, onCancel, cancelLabel }) {
  const tx = mfaText(lang);
  const [enrolled, setEnrolled] = useState(null);
  const [failed, setFailed] = useState(false);
  const [code, setCode] = useState('');
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState('');
  const [copied, setCopied] = useState(false);
  const started = useRef(false);

  useEffect(() => {
    if (started.current) return;
    started.current = true;
    (async () => {
      try {
        // Sazkirinên nîvco yên berê paqij dike, da ku nav li hev nekevin.
        const { data: list } = await supabase.auth.mfa.listFactors();
        for (const f of unverifiedTotp(list?.all)) {
          // eslint-disable-next-line no-await-in-loop
          await supabase.auth.mfa.unenroll({ factorId: f.id });
        }
        const { data, error: err } = await supabase.auth.mfa.enroll({
          factorType: 'totp',
          issuer: 'KurdiKlass',
          friendlyName: factorName()
        });
        if (err || !data?.totp) throw err || new Error('no totp');
        setEnrolled(data);
      } catch {
        setFailed(true);
      }
    })();
  }, []);

  const submit = async (e) => {
    e.preventDefault();
    if (!enrolled || !isFullCode(code)) return;
    setBusy(true);
    setError('');
    const { error: err } = await supabase.auth.mfa.challengeAndVerify({ factorId: enrolled.id, code });
    setBusy(false);
    if (err) {
      setError(tx.wrong_code);
      setCode('');
      return;
    }
    onDone?.();
  };

  const copySecret = async () => {
    try {
      await navigator.clipboard.writeText(enrolled?.totp?.secret || '');
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      /* kopîkirin nehat destûrdan */
    }
  };

  if (failed) {
    return (
      <div className="space-y-3">
        <div role="alert" className="p-3 rounded-xl bg-red-50 border border-red-200 text-red-700 text-xs font-bold">
          {tx.enroll_failed}
        </div>
        <button type="button" onClick={onCancel} className="w-full text-center text-sm font-bold text-slate-500 hover:underline">
          {cancelLabel}
        </button>
      </div>
    );
  }

  return (
    <div className="space-y-4" data-testid="mfa-enroll">
      <ol className="space-y-3 text-sm text-slate-700 list-decimal ps-5">
        <li>{tx.step1}</li>
        <li className="space-y-2">
          <span>{tx.step2}</span>
          <div className="flex justify-center py-1">
            {enrolled ? (
              <img
                src={enrolled.totp.qr_code}
                alt="QR"
                width={184}
                height={184}
                className="w-[184px] h-[184px] bg-white rounded-xl border border-slate-200 p-2"
              />
            ) : (
              <div className="w-[184px] h-[184px] rounded-xl bg-slate-100 animate-pulse flex items-center justify-center text-xs text-slate-500">
                {tx.loading}
              </div>
            )}
          </div>
          <p className="text-xs text-slate-500">{tx.step2_phone}</p>
          {enrolled && (
            <div className="space-y-2">
              <a
                href={enrolled.totp.uri}
                className="flex items-center justify-center gap-1.5 w-full py-2 rounded-xl bg-slate-100 hover:bg-slate-200 text-sm font-extrabold text-slate-800"
              >
                <Smartphone className="w-4 h-4" />
                {tx.open_app}
              </a>
              <div className="text-xs text-slate-500">{tx.secret_label}</div>
              <div className="flex items-center gap-2">
                <code dir="ltr" className="flex-1 min-w-0 break-all text-xs font-mono bg-slate-50 border border-slate-200 rounded-lg px-2 py-1.5">
                  {enrolled.totp.secret}
                </code>
                <button type="button" onClick={copySecret} className="shrink-0 px-2.5 py-1.5 rounded-lg bg-slate-100 hover:bg-slate-200 text-xs font-bold">
                  {copied ? tx.copied : tx.copy}
                </button>
              </div>
            </div>
          )}
        </li>
        <li>{tx.step3}</li>
      </ol>
      {error && (
        <div role="alert" className="p-3 rounded-xl bg-red-50 border border-red-200 text-red-700 text-xs font-bold">
          {error}
        </div>
      )}
      <form onSubmit={submit} className="space-y-3">
        <CodeInput value={code} onChange={setCode} placeholder={tx.code_ph} autoFocus={false} />
        <button type="submit" disabled={busy || !enrolled || !isFullCode(code)} className={primaryBtn}>
          {busy ? tx.verifying : tx.enroll_btn}
        </button>
      </form>
      <button type="button" onClick={onCancel} className="w-full text-center text-sm font-bold text-slate-500 hover:underline">
        {cancelLabel}
      </button>
    </div>
  );
}

// Gava 2 (cara yekem): hîn amûr tune, divê were sazkirin berî ku panel veke.
export function MfaEnrollStep({ lang, onDone, onCancel }) {
  const tx = mfaText(lang);
  return (
    <div className="space-y-4">
      <div className="flex items-center gap-2 text-lg font-black text-slate-900">
        <ShieldCheck className="w-5 h-5 text-brand-700" />
        <span>{tx.enroll_title}</span>
      </div>
      <p className="text-sm text-slate-600">{tx.enroll_text}</p>
      <EnrollBox lang={lang} onDone={onDone} onCancel={onCancel} cancelLabel={tx.cancel} />
    </div>
  );
}

const formatDate = (iso, lang) => {
  try {
    const loc = { KU: 'ku', ZZA: 'tr', CKB: 'ckb', TR: 'tr', EN: 'en', DE: 'de', FR: 'fr', IT: 'it', AR: 'ar', FA: 'fa' }[lang] || 'en';
    return new Date(iso).toLocaleDateString(loc, { year: 'numeric', month: 'short', day: 'numeric' });
  } catch {
    return String(iso || '').slice(0, 10);
  }
};

// Qerta di panelê de: amûr, telefoneke din zêde bike, rake.
export function MfaSecurityCard({ lang }) {
  const tx = mfaText(lang);
  const [factors, setFactors] = useState([]);
  const [adding, setAdding] = useState(false);

  const load = async () => {
    const { data } = await supabase.auth.mfa.listFactors();
    setFactors(verifiedTotp(data?.all));
  };

  useEffect(() => {
    load();
  }, []);

  const remove = async (id) => {
    if (factors.length < 2) return;
    if (!window.confirm(tx.sec_remove_confirm)) return;
    await supabase.auth.mfa.unenroll({ factorId: id });
    load();
  };

  return (
    <div className="bg-white border border-slate-200 rounded-2xl p-4 sm:p-5 space-y-3" data-testid="mfa-security">
      <div className="flex items-center gap-2">
        <ShieldCheck className="w-5 h-5 text-emerald-700" />
        <h2 className="text-base font-black text-slate-900">{tx.sec_title}</h2>
      </div>
      <p className="text-sm text-slate-600">{tx.sec_text}</p>
      {factors.length > 0 && (
        <div className="space-y-1.5">
          <div className="text-xs font-bold text-slate-500">{tx.sec_devices}</div>
          <ul className="space-y-1.5">
            {factors.map((f) => (
              <li key={f.id} className="flex items-center justify-between gap-2 rounded-xl bg-slate-50 border border-slate-200 px-3 py-2">
                <span className="flex items-center gap-2 text-sm text-slate-800">
                  <Smartphone className="w-4 h-4 text-slate-500" />
                  {tx.sec_added.replace('{date}', formatDate(f.created_at, lang))}
                </span>
                {factors.length > 1 && (
                  <button type="button" onClick={() => remove(f.id)} className="text-xs font-bold text-red-700 hover:underline">
                    {tx.sec_remove}
                  </button>
                )}
              </li>
            ))}
          </ul>
        </div>
      )}
      {adding ? (
        <div className="border-t border-slate-200 pt-3">
          <EnrollBox
            lang={lang}
            cancelLabel={tx.close}
            onDone={() => {
              setAdding(false);
              load();
            }}
            onCancel={async () => {
              setAdding(false);
              const { data } = await supabase.auth.mfa.listFactors();
              for (const f of unverifiedTotp(data?.all)) {
                // eslint-disable-next-line no-await-in-loop
                await supabase.auth.mfa.unenroll({ factorId: f.id });
              }
            }}
          />
        </div>
      ) : (
        <div className="space-y-1">
          <button
            type="button"
            onClick={() => setAdding(true)}
            className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl bg-slate-100 hover:bg-slate-200 text-xs font-extrabold text-slate-800"
          >
            <Smartphone className="w-3.5 h-3.5" />
            {tx.sec_add}
          </button>
          <p className="text-xs text-slate-500">{tx.sec_add_text}</p>
        </div>
      )}
      <p className="text-xs text-slate-500">{tx.sec_lost}</p>
    </div>
  );
}
