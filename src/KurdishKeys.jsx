import React, { useState } from "react";
import { KURDISH_KEYS } from "./learnPath/typed";

// Tuşên ê î û ç ş li ser ekranê (wek Duolingo); bi "Aa" tîpên mezin (heke capsLabel hebe).
export default function KurdishKeys({
  onKey,
  label,
  capsLabel,
  disabled = false,
}) {
  const [caps, setCaps] = useState(false);
  const keyCls =
    "border-slate-300 bg-white hover:bg-slate-50 text-slate-800 border-b-4";
  return (
    <div
      data-kurdish-keys
      className="flex flex-wrap items-center gap-1.5"
      dir="ltr"
    >
      {label ? (
        <span className="text-xs font-bold text-slate-500 me-1">{label}</span>
      ) : null}
      {KURDISH_KEYS.map((k) => {
        const ch = caps ? k.toLocaleUpperCase("tr") : k;
        return (
          <button
            key={k}
            type="button"
            disabled={disabled}
            // Nîşander di qadê de dimîne (klîk fokûsê nagire).
            onMouseDown={(e) => e.preventDefault()}
            onClick={() => onKey(ch)}
            className={`min-w-[44px] h-11 px-2 rounded-[10px] border text-lg font-bold disabled:opacity-40 ${keyCls}`}
          >
            {ch}
          </button>
        );
      })}
      {capsLabel ? (
        <button
          type="button"
          disabled={disabled}
          aria-pressed={caps}
          title={capsLabel}
          aria-label={capsLabel}
          onMouseDown={(e) => e.preventDefault()}
          onClick={() => setCaps((c) => !c)}
          className={`min-w-[44px] h-11 px-2 rounded-[10px] border text-sm font-black disabled:opacity-40 ${
            caps ? "bg-brand-700 text-white border-brand-800" : keyCls
          }`}
        >
          Aa
        </button>
      ) : null}
    </div>
  );
}
