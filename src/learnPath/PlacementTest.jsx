// Ceribandina astê (seviye testi) û kartên wê yên li ser rêyê.
// Mantiq û nivîs: ./placement.js.
import React, { useEffect, useMemo, useState } from 'react';
import { Target, X } from 'lucide-react';
import { placementQuestions, placementResult, shouldStop } from './placement';

function shuffled(list) {
  const a = list.slice();
  for (let i = a.length - 1; i > 0; i -= 1) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

export const LEVEL_KEYS = ['level_pre', 'level_a11', 'level_a12', 'level_done'];

export function PlacementTest({ lang, pt, exitLabel, onExit, onDone }) {
  const questions = useMemo(
    () =>
      placementQuestions(lang).map((q) => {
        const right = q.options[q.answer];
        return { ...q, right, shown: shuffled(q.options) };
      }),
    [lang]
  );
  const [phase, setPhase] = useState('intro'); // intro | ask | result
  const [i, setI] = useState(0);
  const [value, setValue] = useState(null);
  const [answers, setAnswers] = useState([]);
  const [result, setResult] = useState(0);
  const q = questions[i];

  const answer = (picked) => {
    const next = [...answers, { block: q.block, correct: picked != null && picked === q.right }];
    setAnswers(next);
    setValue(null);
    const last = i + 1 >= questions.length;
    if (last || shouldStop(next, q.block)) {
      setResult(placementResult(next));
      setPhase('result');
      return;
    }
    setI(i + 1);
  };

  useEffect(() => {
    if (phase !== 'ask') return undefined;
    const onKey = (e) => {
      if (e.target && /^(INPUT|TEXTAREA)$/.test(e.target.tagName)) return;
      const n = Number(e.key);
      if (n >= 1 && n <= q.shown.length) setValue(q.shown[n - 1]);
      else if (e.key === 'Enter' && value != null) answer(value);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  });

  const head = (
    <div className="flex items-center gap-3 p-4 max-w-2xl w-full mx-auto">
      <button
        type="button"
        onClick={onExit}
        aria-label={exitLabel}
        data-placement-exit
        className="p-2 rounded-full text-slate-500 hover:bg-slate-100"
      >
        <X className="w-6 h-6" aria-hidden />
      </button>
      <div className="flex-1 h-3 rounded-full bg-slate-200 overflow-hidden">
        <div
          className="h-full bg-brand-600 transition-all"
          style={{ width: `${phase === 'result' ? 100 : (i / questions.length) * 100}%` }}
        />
      </div>
    </div>
  );

  if (phase === 'intro') {
    return (
      <div className="h-full flex flex-col" data-placement="intro">
        {head}
        <div className="flex-1 overflow-y-auto flex">
          <div className="m-auto w-full max-w-lg p-6 text-center space-y-4">
            <div className="mx-auto w-16 h-16 rounded-2xl bg-brand-700 text-white flex items-center justify-center">
              <Target className="w-8 h-8" aria-hidden />
            </div>
            <h2 className="text-2xl font-black">{pt.intro_title}</h2>
            <p className="text-base font-bold text-slate-600">{pt.intro_sub}</p>
            <button
              type="button"
              data-placement-start
              onClick={() => setPhase('ask')}
              className="w-full sm:w-auto px-8 py-3.5 rounded-xl bg-brand-700 hover:bg-brand-800 text-white font-extrabold border-b-4 border-brand-900"
            >
              {pt.intro_start}
            </button>
          </div>
        </div>
      </div>
    );
  }

  if (phase === 'result') {
    const level = pt[LEVEL_KEYS[result]];
    return (
      <div className="h-full flex flex-col" data-placement="result" data-placement-result={result}>
        {head}
        <div className="flex-1 overflow-y-auto flex">
          <div className="m-auto w-full max-w-lg p-6 text-center space-y-4">
            <div className="mx-auto inline-flex px-4 py-2 rounded-2xl bg-sun-100 border-2 border-sun-300 text-2xl font-black text-slate-900">
              <bdi>{level}</bdi>
            </div>
            <h2 className="text-2xl font-black">{pt.result_title.replace('{level}', level)}</h2>
            <p className="text-base font-bold text-slate-700">{pt.result_line[result]}</p>
            <p className="text-sm font-bold text-slate-500">{pt.result_kept}</p>
            <button
              type="button"
              data-placement-go
              onClick={() => onDone(result)}
              className="w-full sm:w-auto px-8 py-3.5 rounded-xl bg-brand-700 hover:bg-brand-800 text-white font-extrabold border-b-4 border-brand-900"
            >
              {pt.result_btn}
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="h-full flex flex-col" data-placement="ask" data-placement-q={q.id}>
      {head}
      <div className="flex-1 overflow-y-auto">
        <div className="max-w-lg w-full mx-auto p-4 sm:p-6 space-y-5">
          <div className="text-xs font-extrabold uppercase tracking-wider text-slate-500">
            {pt.question_of.replace('{i}', String(i + 1)).replace('{n}', String(questions.length))}
          </div>
          <h3 className="text-xl font-black text-slate-900">
            <bdi>{q.prompt}</bdi>
          </h3>
          {q.word && (
            <div className="rounded-2xl bg-cream border-2 border-slate-200 p-4 text-xl font-extrabold text-slate-900" dir="ltr" lang="ku">
              {q.word}
            </div>
          )}
          {q.hint && <p className="text-sm font-bold text-slate-500"><bdi>({q.hint})</bdi></p>}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
            {q.shown.map((opt, n) => (
              <button
                key={opt}
                type="button"
                data-placement-option={opt === q.right ? 'right' : 'wrong'}
                onClick={() => setValue(opt)}
                className={`p-3.5 rounded-xl border-2 border-b-4 font-extrabold text-start text-base transition ${
                  value === opt
                    ? 'bg-brand-50 border-brand-600 text-brand-800'
                    : 'bg-white border-slate-200 text-slate-800 hover:bg-slate-50'
                }`}
              >
                <span className="sr-only">{n + 1}. </span>
                <bdi>{opt}</bdi>
              </button>
            ))}
          </div>
        </div>
      </div>
      <div className="border-t border-slate-200 p-4">
        <div className="max-w-lg w-full mx-auto flex flex-wrap items-center justify-between gap-3">
          <button
            type="button"
            data-placement-skip
            onClick={() => answer(null)}
            className="px-5 py-3 rounded-xl border-2 border-b-4 border-slate-200 bg-white text-slate-600 font-extrabold hover:bg-slate-50"
          >
            {pt.dont_know}
          </button>
          <button
            type="button"
            data-placement-next
            disabled={value == null}
            onClick={() => answer(value)}
            className="px-8 py-3 rounded-xl bg-brand-700 hover:bg-brand-800 text-white font-extrabold border-b-4 border-brand-900 disabled:opacity-40 disabled:cursor-not-allowed"
          >
            {pt.next}
          </button>
        </div>
      </div>
    </div>
  );
}

// Karta li serê rêyê (tenê kesê ku hîn tu ders neqedandiye û ceribandin nekiriye).
export function PlacementCard({ pt, onTest, onScratch }) {
  return (
    <div data-placement-card className="rounded-2xl border-2 border-brand-200 bg-brand-50 p-4 sm:p-5 space-y-3">
      <div className="flex items-start gap-3">
        <div className="w-12 h-12 shrink-0 rounded-2xl bg-brand-700 text-white flex items-center justify-center">
          <Target className="w-6 h-6" aria-hidden />
        </div>
        <div className="text-lg font-black text-slate-900 pt-2">{pt.card_title}</div>
      </div>
      <div className="flex flex-wrap gap-2">
        <button
          type="button"
          data-placement-open
          onClick={onTest}
          className="px-5 py-3 rounded-xl bg-brand-700 hover:bg-brand-800 text-white text-sm font-extrabold border-b-4 border-brand-900"
        >
          {pt.card_test}
        </button>
        <button
          type="button"
          data-placement-scratch
          onClick={onScratch}
          className="px-5 py-3 rounded-xl border-2 border-b-4 border-slate-200 bg-white text-slate-700 text-sm font-extrabold hover:bg-slate-50"
        >
          {pt.card_scratch}
        </button>
      </div>
    </div>
  );
}

// Girêdana biçûk ji bo kesên din.
export function PlacementLink({ pt, onTest }) {
  return (
    <div className="flex justify-end">
      <button
        type="button"
        data-placement-open
        onClick={onTest}
        className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full border border-brand-200 bg-white text-brand-800 text-xs font-extrabold hover:bg-brand-50"
      >
        <Target className="w-3.5 h-3.5" aria-hidden />
        {pt.link}
      </button>
    </div>
  );
}

// Sernivîsa navberê li ser rêyê, li ber unîteya yekem a her astê.
export function LevelHead({ levelId, pt }) {
  return (
    <div data-level-head={levelId} className="flex items-center gap-3 pt-2">
      <span className="shrink-0 px-3 py-1 rounded-full bg-sun-100 border border-sun-300 text-sm font-black text-slate-900">
        <bdi>{pt[`head_${levelId}`]}</bdi>
      </span>
      <span className="text-sm font-bold text-slate-600">{pt[`can_${levelId}`]}</span>
    </div>
  );
}
