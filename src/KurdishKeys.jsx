import React, { useState } from "react";
import { KURDISH_KEYS, KURMANJI_KEY_ROWS, kuUpper } from "./learnPath/typed";

const SPECIAL = new Set(KURDISH_KEYS);

// Tuşên Kurmancî li ser ekranê.
// - Bi tenê: ê î û ç ş (wek Duolingo), mînak di lêgerîna Ferhengê de.
// - Bi `full`: hemû 31 tîpên alfabeyê + valahî + jêbirin, da ku her bersiva
//   nivîskî bêyî klavyeya komputerê jî bê nivîsandin.
// Bi "Aa" tîpên mezin (heke capsLabel hebe).
export default function KurdishKeys({
  onKey,
  onBackspace,
  label,
  capsLabel,
  spaceLabel,
  backLabel,
  full = false,
  disabled = false,
}) {
  const [caps, setCaps] = useState(false);
  const keyCls =
    "border-slate-300 bg-white hover:bg-slate-50 text-slate-800 border-b-4";
  const specialCls =
    "border-brand-300 bg-brand-50 hover:bg-brand-100 text-brand-800 border-b-4";
  // Nîşander di qadê de dimîne (klîk fokûsê nagire).
  const keep = (e) => e.preventDefault();

  const letterKey = (k, small) => {
    const ch = caps ? kuUpper(k) : k;
    return (
      <button
        key={k}
        type="button"
        disabled={disabled}
        data-kk-key={k}
        onMouseDown={keep}
        onClick={() => onKey(ch)}
        className={`${
          small
            ? "min-w-[30px] sm:min-w-[40px] h-10 sm:h-11 px-1 sm:px-2 text-base sm:text-lg"
            : "min-w-[44px] h-11 px-2 text-lg"
        } rounded-[10px] border font-bold disabled:opacity-40 ${
          full && SPECIAL.has(k) ? specialCls : keyCls
        }`}
      >
        {ch}
      </button>
    );
  };

  const capsKey = capsLabel ? (
    <button
      type="button"
      disabled={disabled}
      aria-pressed={caps}
      title={capsLabel}
      aria-label={capsLabel}
      onMouseDown={keep}
      onClick={() => setCaps((c) => !c)}
      className={`min-w-[44px] h-10 sm:h-11 px-2 rounded-[10px] border text-sm font-black disabled:opacity-40 ${
        caps ? "bg-brand-700 text-white border-brand-800" : keyCls
      }`}
    >
      Aa
    </button>
  ) : null;

  if (full) {
    return (
      <div data-kurdish-keys="full" className="space-y-1.5" dir="ltr">
        {label ? (
          <div className="text-xs font-bold text-slate-500">{label}</div>
        ) : null}
        {KURMANJI_KEY_ROWS.map((row, ri) => (
          <div key={ri} className="flex justify-center gap-1 sm:gap-1.5">
            {row.map((k) => letterKey(k, true))}
          </div>
        ))}
        <div className="flex justify-center gap-1 sm:gap-1.5">
          {capsKey}
          <button
            type="button"
            disabled={disabled}
            data-kk-key="space"
            title={spaceLabel}
            aria-label={spaceLabel}
            onMouseDown={keep}
            onClick={() => onKey(" ")}
            className={`flex-1 max-w-[260px] h-10 sm:h-11 px-3 rounded-[10px] border text-sm font-bold disabled:opacity-40 ${keyCls}`}
          >
            {spaceLabel}
          </button>
          {onBackspace ? (
            <button
              type="button"
              disabled={disabled}
              data-kk-key="back"
              title={backLabel}
              aria-label={backLabel}
              onMouseDown={keep}
              onClick={onBackspace}
              className={`min-w-[56px] h-10 sm:h-11 px-2 rounded-[10px] border text-lg font-black disabled:opacity-40 ${keyCls}`}
            >
              ⌫
            </button>
          ) : null}
        </div>
      </div>
    );
  }

  return (
    <div
      data-kurdish-keys
      className="flex flex-wrap items-center gap-1.5"
      dir="ltr"
    >
      {label ? (
        <span className="text-xs font-bold text-slate-500 me-1">{label}</span>
      ) : null}
      {KURDISH_KEYS.map((k) => letterKey(k, false))}
      {capsKey}
    </div>
  );
}
