import React, { useEffect, useMemo, useRef, useState } from 'react';
import { Check, Heart, Lock, Star, X } from 'lucide-react';
import LEARN_PATH_UNITS from './units/index.js';
import CHARACTERS from './characters';
import {
  MAX_HEARTS,
  XP_LESSON,
  XP_PERFECT_BONUS,
  XP_PRACTICE,
  gainHeart,
  loadProgress,
  loseHeart,
  markLessonDone,
  msUntilNextHeart,
  regenHearts,
  saveProgress
} from './progress';

// ---------- Nivîsên navrûyê ----------
const TXT_TR = {
  path_title: 'Öğrenme Yolu',
  path_sub: 'Ders ders ilerle; Barîn ve Çiyager seninle.',
  unit: 'Ünite',
  lesson: 'Ders',
  start: 'Başla',
  continue: 'Devam',
  practice: 'Tekrar et',
  locked: 'Kilitli',
  new_word: 'Yeni kelime',
  done_title: 'Tebrikler!',
  done_sub: 'Dersi bitirdin.',
  mistakes: 'Hata',
  perfect: 'Hatasız!',
  fail_title: 'Kalplerin bitti',
  fail_sub:
    'Yeni kalp gelince tekrar dene ya da bitirdiğin bir dersi tekrar ederek kalp kazan.',
  hearts: 'Kalp',
  next_heart: 'Sonraki kalp',
  words_btn: 'Kelimeler',
  exit: 'Çık',
  match_done: 'Tüm eşler bulundu!',
  build_hint: 'Parçalara dokunarak kur. Geri almak için üstteki parçaya dokun.',
  no_hearts: 'Kalbin kalmadı. Bitirdiğin bir dersi tekrar edersen +1 kalp kazanırsın.',
  practice_note: 'Tekrar dersleri kalp harcamaz, bitince +1 kalp verir.',
  unit_done: 'Ünite tamamlandı',
  heart_bonus: '+1 kalp',
  check: 'Kontrol Et',
  correct: 'Harika! Cevabın doğru.',
  wrong_prefix: 'Doğru cevap:',
  streak: 'gün seri',
  lesson_count: 'ders'
};

const TXT_KU = {
  ...TXT_TR,
  path_title: 'Rêya Hînbûnê',
  unit: 'Yekîne',
  lesson: 'Ders',
  start: 'Dest pê bike',
  continue: 'Bidomîne',
  practice: 'Dîsa bilîze',
  locked: 'Girtî',
  new_word: 'Peyva nû',
  done_title: 'Pîroz be!',
  mistakes: 'Şaşî',
  perfect: 'Bê şaşî!',
  fail_title: 'Dilên te qediyan',
  hearts: 'Dil',
  next_heart: 'Dilê din',
  words_btn: 'Peyv',
  exit: 'Derkeve',
  unit_done: 'Yekîne qediya',
  heart_bonus: '+1 dil',
  check: 'Kontrol Bike',
  correct: 'Bijî! Bersiva te rast e.',
  wrong_prefix: 'Bersiva rast:',
  streak: 'Roj Rêz',
  lesson_count: 'ders'
};

const TXT_EN = {
  path_title: 'Learning Path',
  path_sub: 'Go lesson by lesson; Barîn and Çiyager are with you.',
  unit: 'Unit',
  lesson: 'Lesson',
  start: 'Start',
  continue: 'Continue',
  practice: 'Practice',
  locked: 'Locked',
  new_word: 'New word',
  done_title: 'Well done!',
  done_sub: 'You finished the lesson.',
  mistakes: 'Mistakes',
  perfect: 'No mistakes!',
  fail_title: 'Out of hearts',
  fail_sub: 'Try again when a heart refills, or practice a finished lesson to earn one.',
  hearts: 'Hearts',
  next_heart: 'Next heart',
  words_btn: 'Words',
  exit: 'Exit',
  match_done: 'All pairs found!',
  build_hint: 'Tap the pieces to build it. Tap a piece above to take it back.',
  no_hearts: 'No hearts left. Practice a finished lesson to earn +1 heart.',
  practice_note: 'Practice lessons cost no hearts and give +1 heart when finished.',
  unit_done: 'Unit complete',
  heart_bonus: '+1 heart',
  check: 'Check',
  correct: 'Great! Your answer is correct.',
  wrong_prefix: 'Correct answer:',
  streak: 'day streak',
  lesson_count: 'lessons'
};

function getTexts(lang, ui = {}) {
  const base = lang === 'KU' ? TXT_KU : lang === 'TR' ? TXT_TR : TXT_EN;
  return {
    ...base,
    check: ui.learn_check_btn || base.check,
    correct: ui.learn_correct_msg || base.correct,
    wrong_prefix: ui.learn_wrong_prefix || base.wrong_prefix
  };
}

// ---------- Alîkar ----------
function shuffle(list) {
  const arr = [...list];
  for (let i = arr.length - 1; i > 0; i -= 1) {
    const j = Math.floor(Math.random() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr;
}

function formatMs(ms) {
  const total = Math.ceil(ms / 1000);
  const m = Math.floor(total / 60);
  const s = total % 60;
  return `${m}:${String(s).padStart(2, '0')}`;
}

export function isAnswerCorrect(exercise, value) {
  if (!exercise) return false;
  switch (exercise.type) {
    case 'intro':
      return true;
    case 'match':
      return value === 'done';
    case 'build': {
      if (!Array.isArray(value)) return false;
      const built = value.map((i) => exercise.tiles[i]).join('');
      return built === exercise.answer.join('');
    }
    default:
      return value === exercise.answer;
  }
}

function answerText(exercise) {
  if (exercise.type === 'build') return exercise.answer.join('');
  if (exercise.type === 'match') return '';
  return exercise.answer;
}

// ---------- Avatar (SVG) ----------
export function Avatar({ who, size = 44 }) {
  const c = CHARACTERS[who];
  if (!c) return null;
  const { skin, hair, shirt, longHair, glasses, scarf } = c.look;
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 64 64"
      role="img"
      aria-label={c.name}
      className="shrink-0"
    >
      <circle cx="32" cy="32" r="32" fill={c.bg} />
      <path d="M12 64 Q14 46 32 44 Q50 46 52 64Z" fill={shirt} />
      <rect x="28" y="38" width="8" height="8" rx="3" fill={skin} />
      {longHair && (
        <path d="M17 30 Q17 12 32 12 Q47 12 47 30 L48 46 Q40 41 32 41 Q24 41 16 46Z" fill={hair} />
      )}
      <circle cx="32" cy="29" r="13" fill={skin} />
      {!scarf && (
        <path d="M19 28 Q19 14 32 14 Q45 14 45 28 Q40 20 32 20 Q24 20 19 28Z" fill={hair} />
      )}
      {scarf && (
        <path
          d="M16 34 Q16 11 32 11 Q48 11 48 34 L48 42 Q45 38 45 30 Q45 17 32 17 Q19 17 19 30 Q19 38 16 42Z"
          fill="#a855f7"
        />
      )}
      {scarf && <path d="M21 24 Q32 17 43 24" stroke={hair} strokeWidth="3" fill="none" />}
      <circle cx="27" cy="30" r="1.7" fill="#1f2937" />
      <circle cx="37" cy="30" r="1.7" fill="#1f2937" />
      {glasses && (
        <g stroke="#334155" strokeWidth="1.4" fill="none">
          <circle cx="27" cy="30" r="4" />
          <circle cx="37" cy="30" r="4" />
          <path d="M31 30 L33 30" />
        </g>
      )}
      <path d="M27 35 Q32 39 37 35" stroke="#7c2d12" strokeWidth="1.6" fill="none" strokeLinecap="round" />
    </svg>
  );
}

// ---------- Sahne ----------
const SCENE_TONES = {
  morning: 'bg-gradient-to-br from-amber-100 via-orange-50 to-rose-100 text-slate-800',
  day: 'bg-gradient-to-br from-sky-100 via-sky-50 to-yellow-50 text-slate-800',
  evening: 'bg-gradient-to-br from-orange-200 via-rose-100 to-purple-200 text-slate-800',
  night: 'bg-gradient-to-br from-indigo-950 via-slate-900 to-indigo-800 text-white'
};

function SceneCard({ scene, big = false }) {
  if (!scene) return null;
  return (
    <div
      className={`rounded-2xl p-4 flex items-center gap-4 ${SCENE_TONES[scene.tone] || SCENE_TONES.day}`}
    >
      <div className={`${big ? 'text-6xl' : 'text-4xl'} leading-none select-none`} aria-hidden>
        {scene.icon}
      </div>
      <div className="space-y-1 min-w-0">
        <span className="inline-block px-2 py-0.5 rounded-lg bg-white/70 text-slate-900 text-xs font-black tabular-nums">
          🕒 {scene.time}
        </span>
        {scene.caption && <p className="text-sm font-bold leading-snug">{scene.caption}</p>}
      </div>
    </div>
  );
}

function Bubbles({ lines, blankValue }) {
  return (
    <div className="space-y-3">
      {lines.map((line, idx) => {
        const right = idx % 2 === 1;
        const c = CHARACTERS[line.who];
        return (
          <div
            key={idx}
            className={`flex items-end gap-2 ${right ? 'flex-row-reverse text-right' : ''}`}
          >
            <Avatar who={line.who} size={48} />
            <div className={`space-y-0.5 ${right ? 'items-end' : ''}`}>
              <div className="text-[11px] font-extrabold text-slate-500">{c?.name}</div>
              <div
                className={`inline-block px-4 py-2.5 rounded-2xl text-base font-black border-2 ${
                  line.blank
                    ? blankValue
                      ? 'bg-red-50 border-red-300 text-red-800'
                      : 'bg-white border-dashed border-slate-300 text-slate-400'
                    : 'bg-white border-slate-200 text-slate-900'
                } ${right ? 'rounded-br-md' : 'rounded-bl-md'}`}
              >
                {line.blank ? blankValue || '_____' : line.text}
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}

// ---------- Cureyên rahênanê ----------
function OptionButtons({ options, value, setValue, locked, answer }) {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
      {options.map((opt) => {
        const active = value === opt;
        const showRight = locked && opt === answer;
        const showWrong = locked && active && opt !== answer;
        return (
          <button
            key={opt}
            type="button"
            disabled={locked}
            onClick={() => setValue(opt)}
            className={`p-3.5 rounded-xl border-2 border-b-4 text-left text-base font-extrabold transition ${
              showRight
                ? 'bg-emerald-50 border-emerald-500 text-emerald-800'
                : showWrong
                ? 'bg-rose-50 border-rose-500 text-rose-800'
                : active
                ? 'bg-red-50 border-red-600 text-red-800'
                : 'bg-white border-slate-200 text-slate-800 hover:bg-slate-50'
            } disabled:cursor-default`}
          >
            {opt}
          </button>
        );
      })}
    </div>
  );
}

function IntroExercise({ ex, t }) {
  return (
    <div className="space-y-4">
      <div className="text-[11px] font-extrabold uppercase tracking-wider text-red-700">
        {t.new_word}
      </div>
      <div className="flex flex-wrap items-baseline gap-3">
        <div className="text-3xl sm:text-4xl font-black text-slate-900">{ex.word}</div>
        <div className="text-lg font-bold text-slate-500">= {ex.meaning}</div>
      </div>
      {ex.note && <p className="text-sm text-slate-600">{ex.note}</p>}
      <SceneCard scene={ex.scene} />
      <Bubbles lines={ex.lines || []} />
    </div>
  );
}

function ChoiceExercise({ ex, value, setValue, locked }) {
  const options = useMemo(() => shuffle(ex.options), [ex]);
  return (
    <div className="space-y-4">
      <h3 className="text-lg sm:text-xl font-black text-slate-900">{ex.prompt}</h3>
      {ex.type === 'picture' && <SceneCard scene={ex.scene} big />}
      {ex.type === 'translate' && (
        <div className="flex items-center gap-3">
          <Avatar who={ex.dir === 'tr-ku' ? 'ciyager' : 'barin'} size={52} />
          <div className="px-4 py-2.5 rounded-2xl rounded-bl-md bg-white border-2 border-slate-200 text-xl font-black text-slate-900">
            {ex.text || (ex.prompt.match(/“([^”]+)”/) || [])[1]}
          </div>
        </div>
      )}
      {ex.type === 'dialogue' && (
        <>
          <SceneCard scene={ex.scene} />
          <Bubbles lines={ex.lines} blankValue={value} />
        </>
      )}
      <OptionButtons
        options={options}
        value={value}
        setValue={setValue}
        locked={locked}
        answer={ex.answer}
      />
    </div>
  );
}

function BuildExercise({ ex, value, setValue, locked, t }) {
  const order = useMemo(() => shuffle(ex.tiles.map((_, i) => i)), [ex]);
  const chosen = Array.isArray(value) ? value : [];
  return (
    <div className="space-y-4">
      <h3 className="text-lg sm:text-xl font-black text-slate-900">{ex.prompt}</h3>
      <p className="text-xs font-bold text-slate-500">{t.build_hint}</p>
      <div className="min-h-[64px] p-3 rounded-2xl bg-slate-50 border-2 border-dashed border-slate-300 flex flex-wrap items-center gap-1.5">
        {chosen.map((tileIdx, pos) => (
          <button
            key={`${tileIdx}-${pos}`}
            type="button"
            disabled={locked}
            onClick={() => setValue(chosen.filter((_, p) => p !== pos))}
            className="px-3 py-2 rounded-xl bg-white border-2 border-b-4 border-slate-300 text-base font-black text-slate-900"
          >
            {ex.tiles[tileIdx]}
          </button>
        ))}
        {chosen.length > 0 && (
          <span className="ml-auto text-lg font-black text-red-700">
            = {chosen.map((i) => ex.tiles[i]).join('')}
          </span>
        )}
      </div>
      <div className="flex flex-wrap gap-2">
        {order.map((tileIdx) => {
          const used = chosen.includes(tileIdx);
          return (
            <button
              key={tileIdx}
              type="button"
              disabled={locked || used}
              onClick={() => setValue([...chosen, tileIdx])}
              className={`px-3 py-2 rounded-xl border-2 border-b-4 text-base font-black transition ${
                used
                  ? 'bg-slate-100 border-slate-200 text-transparent'
                  : 'bg-white border-slate-300 text-slate-900 hover:bg-slate-50'
              }`}
            >
              {ex.tiles[tileIdx]}
            </button>
          );
        })}
      </div>
    </div>
  );
}

function MatchExercise({ ex, setValue, locked, onMistake, t }) {
  const left = useMemo(() => shuffle(ex.pairs.map((p) => p[0])), [ex]);
  const right = useMemo(() => shuffle(ex.pairs.map((p) => p[1])), [ex]);
  const pairOf = useMemo(() => new Map(ex.pairs.map(([a, b]) => [a, b])), [ex]);
  const [selLeft, setSelLeft] = useState(null);
  const [selRight, setSelRight] = useState(null);
  const [matched, setMatched] = useState([]);
  const [wrongFlash, setWrongFlash] = useState(null);

  useEffect(() => {
    if (!selLeft || !selRight) return;
    if (pairOf.get(selLeft) === selRight) {
      const next = [...matched, selLeft];
      setMatched(next);
      if (next.length === ex.pairs.length) setValue('done');
    } else {
      setWrongFlash([selLeft, selRight]);
      onMistake();
      setTimeout(() => setWrongFlash(null), 600);
    }
    setSelLeft(null);
    setSelRight(null);
  }, [selLeft, selRight]); // eslint-disable-line react-hooks/exhaustive-deps

  const matchedRight = matched.map((l) => pairOf.get(l));
  const cls = (isMatched, isSel, isWrong) =>
    `w-full p-3 rounded-xl border-2 border-b-4 text-base font-extrabold transition ${
      isMatched
        ? 'bg-emerald-50 border-emerald-300 text-emerald-700 opacity-70'
        : isWrong
        ? 'bg-rose-50 border-rose-400 text-rose-700'
        : isSel
        ? 'bg-red-50 border-red-600 text-red-800'
        : 'bg-white border-slate-200 text-slate-800 hover:bg-slate-50'
    }`;

  return (
    <div className="space-y-4">
      <h3 className="text-lg sm:text-xl font-black text-slate-900">{ex.prompt}</h3>
      <div className="grid grid-cols-2 gap-3">
        <div className="space-y-2">
          {left.map((w) => (
            <button
              key={w}
              type="button"
              disabled={locked || matched.includes(w)}
              onClick={() => setSelLeft(w)}
              className={cls(matched.includes(w), selLeft === w, wrongFlash?.[0] === w)}
            >
              {w}
            </button>
          ))}
        </div>
        <div className="space-y-2">
          {right.map((w) => (
            <button
              key={w}
              type="button"
              disabled={locked || matchedRight.includes(w)}
              onClick={() => setSelRight(w)}
              className={cls(matchedRight.includes(w), selRight === w, wrongFlash?.[1] === w)}
            >
              {w}
            </button>
          ))}
        </div>
      </div>
      {matched.length === ex.pairs.length && (
        <p className="text-sm font-extrabold text-emerald-700">{t.match_done}</p>
      )}
    </div>
  );
}

function ExerciseView(props) {
  const { ex } = props;
  if (ex.type === 'intro') return <IntroExercise {...props} />;
  if (ex.type === 'build') return <BuildExercise {...props} />;
  if (ex.type === 'match') return <MatchExercise {...props} />;
  return <ChoiceExercise {...props} />;
}

// ---------- Lîstikvanê dersê ----------
function LessonPlayer({ unit, lesson, practice, hearts, t, onLoseHeart, onExit, onFinish }) {
  const [queue, setQueue] = useState(() => lesson.exercises.map((_, i) => i));
  const [pos, setPos] = useState(0);
  const [value, setValue] = useState(null);
  const [status, setStatus] = useState('answering'); // answering | correct | wrong
  const [mistakes, setMistakes] = useState(0);
  const [requeued, setRequeued] = useState([]);
  const [result, setResult] = useState(null); // { failed } | { done, mistakes }

  const exIdx = queue[pos];
  const ex = lesson.exercises[exIdx];

  // Rahênana hevberkirinê bixwe temam dibe.
  useEffect(() => {
    if (ex?.type === 'match' && value === 'done' && status === 'answering') {
      setStatus('correct');
    }
  }, [ex, value, status]);

  const handleCheck = () => {
    if (!ex) return;
    if (isAnswerCorrect(ex, value)) {
      setStatus('correct');
      return;
    }
    setStatus('wrong');
    setMistakes((m) => m + 1);
    if (!requeued.includes(exIdx)) {
      setRequeued((r) => [...r, exIdx]);
      setQueue((q) => [...q, exIdx]);
    }
    if (!practice) {
      const left = onLoseHeart();
      if (left <= 0) setResult({ failed: true });
    }
  };

  const handleContinue = () => {
    if (pos + 1 >= queue.length) {
      setResult({ done: true, mistakes });
      return;
    }
    setPos((p) => p + 1);
    setValue(null);
    setStatus('answering');
  };

  const progressPct = Math.round((pos / queue.length) * 100);
  const canCheck =
    ex &&
    ex.type !== 'intro' &&
    ex.type !== 'match' &&
    (Array.isArray(value) ? value.length > 0 : Boolean(value));

  if (result?.failed) {
    return (
      <div className="p-6 rounded-2xl bg-slate-50 border border-slate-200 text-center space-y-4">
        <div className="text-4xl">💔</div>
        <div className="text-xl font-black text-slate-900">{t.fail_title}</div>
        <p className="text-sm text-slate-600">{t.fail_sub}</p>
        <button
          type="button"
          onClick={onExit}
          className="px-5 py-2.5 rounded-xl bg-slate-900 text-white text-sm font-extrabold"
        >
          {t.continue}
        </button>
      </div>
    );
  }

  if (result?.done) {
    const xp = practice ? XP_PRACTICE : XP_LESSON + (mistakes === 0 ? XP_PERFECT_BONUS : 0);
    return (
      <div className="p-6 rounded-2xl bg-gradient-to-br from-red-50 via-white to-emerald-50 border border-slate-200 text-center space-y-4">
        <div className="flex items-end justify-center gap-3">
          <Avatar who="barin" size={72} />
          <div className="text-5xl pb-2">🎉</div>
          <Avatar who="ciyager" size={72} />
        </div>
        <div className="text-2xl font-black text-slate-900">{t.done_title}</div>
        <p className="text-sm text-slate-600">
          {t.done_sub} <span className="font-extrabold">{lesson.title}</span>
        </p>
        <div className="flex flex-wrap justify-center gap-2 text-sm font-extrabold">
          <span className="px-3 py-1.5 rounded-xl bg-amber-50 text-amber-800 border border-amber-200">
            +{xp} XP
          </span>
          <span
            className={`px-3 py-1.5 rounded-xl border ${
              mistakes === 0
                ? 'bg-emerald-50 text-emerald-800 border-emerald-200'
                : 'bg-slate-50 text-slate-700 border-slate-200'
            }`}
          >
            {mistakes === 0 ? t.perfect : `${t.mistakes}: ${mistakes}`}
          </span>
          {practice && (
            <span className="px-3 py-1.5 rounded-xl bg-rose-50 text-rose-700 border border-rose-200">
              {t.heart_bonus}
            </span>
          )}
        </div>
        <button
          type="button"
          onClick={() => onFinish({ mistakes, xp })}
          className="px-6 py-3 rounded-xl bg-red-700 hover:bg-red-800 text-white text-sm font-extrabold border-b-4 border-red-900"
        >
          {t.continue}
        </button>
      </div>
    );
  }

  return (
    <div className="space-y-5">
      <div className="flex items-center gap-3">
        <button
          type="button"
          onClick={onExit}
          title={t.exit}
          aria-label={t.exit}
          className="p-2 rounded-xl hover:bg-slate-100 text-slate-500"
        >
          <X className="w-5 h-5" />
        </button>
        <div className="flex-1 h-3 rounded-full bg-slate-100 overflow-hidden">
          <div
            className="h-full bg-emerald-500 rounded-full transition-all duration-500"
            style={{ width: `${Math.max(4, progressPct)}%` }}
          />
        </div>
        {practice ? (
          <span className="text-xs font-extrabold text-slate-500">{t.practice}</span>
        ) : (
          <span className="flex items-center gap-1 text-sm font-black text-rose-600">
            <Heart className="w-5 h-5 fill-rose-500 text-rose-500" />
            {hearts}
          </span>
        )}
      </div>

      <div className="text-[11px] font-extrabold uppercase tracking-wider text-slate-400">
        {unit.title} · {lesson.title}
      </div>

      {ex && (
        <ExerciseView
          key={`${pos}-${exIdx}`}
          ex={ex}
          value={value}
          setValue={setValue}
          locked={status !== 'answering'}
          onMistake={() => setMistakes((m) => m + 1)}
          t={t}
        />
      )}

      <div
        className={`rounded-2xl p-4 flex flex-wrap items-center justify-between gap-3 ${
          status === 'correct'
            ? 'bg-emerald-50 border border-emerald-200'
            : status === 'wrong'
            ? 'bg-rose-50 border border-rose-200'
            : 'bg-slate-50 border border-slate-200'
        }`}
      >
        <div className="text-sm font-extrabold">
          {status === 'correct' && ex?.type !== 'intro' && (
            <span className="text-emerald-800">
              <Check className="inline w-4 h-4 mr-1" />
              {t.correct}
            </span>
          )}
          {status === 'wrong' && (
            <span className="text-rose-800">
              {t.wrong_prefix} <span className="font-black">{answerText(ex)}</span>
            </span>
          )}
        </div>
        {ex?.type === 'intro' || status !== 'answering' ? (
          <button
            type="button"
            onClick={handleContinue}
            className={`px-6 py-3 rounded-xl text-white text-sm font-extrabold border-b-4 ${
              status === 'wrong'
                ? 'bg-rose-600 hover:bg-rose-700 border-rose-800'
                : 'bg-emerald-600 hover:bg-emerald-700 border-emerald-800'
            }`}
          >
            {t.continue}
          </button>
        ) : (
          <button
            type="button"
            onClick={handleCheck}
            disabled={!canCheck}
            className="px-6 py-3 rounded-xl bg-red-700 hover:bg-red-800 disabled:bg-slate-300 disabled:border-slate-400 text-white text-sm font-extrabold border-b-4 border-red-900"
          >
            {t.check}
          </button>
        )}
      </div>
    </div>
  );
}

// ---------- Rê ----------
const NODE_OFFSETS = [0, 56, 84, 56, 0, -56, -84, -56];

function UnitWords({ unit }) {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
      {unit.words.map((w) => (
        <div key={w.ku} className="p-3 rounded-xl bg-white border border-slate-200 flex gap-3 items-start">
          <div className="text-2xl leading-none" aria-hidden>
            {w.icon}
          </div>
          <div>
            <div className="text-base font-black text-slate-900">
              {w.ku} <span className="text-slate-500 font-bold">= {w.tr}</span>
            </div>
            {w.note && <div className="text-xs text-slate-600">{w.note}</div>}
          </div>
        </div>
      ))}
    </div>
  );
}

export default function LearnPath({
  selectedLang = 'KU',
  ui = {},
  streak = 0,
  onAwardXp,
  onDailyActivity
}) {
  const t = useMemo(() => getTexts(selectedLang, ui), [selectedLang, ui]);
  const [progress, setProgress] = useState(() => regenHearts(loadProgress()));
  const [now, setNow] = useState(Date.now());
  const [active, setActive] = useState(null); // { unitId, lessonId, practice }
  const [openWords, setOpenWords] = useState(null);
  const boxRef = useRef(null);
  const firstRenderRef = useRef(true);

  // Dema ders dest pê dike an diqede, qutîkê bîne ber çavan.
  useEffect(() => {
    if (firstRenderRef.current) {
      firstRenderRef.current = false;
      return;
    }
    if (!boxRef.current) return;
    const top = boxRef.current.getBoundingClientRect().top;
    if (top < 0 || top > window.innerHeight * 0.4) {
      boxRef.current.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }, [active]);

  useEffect(() => {
    saveProgress(progress);
  }, [progress]);

  useEffect(() => {
    const id = setInterval(() => {
      const n = Date.now();
      setNow(n);
      setProgress((p) => regenHearts(p, n));
    }, 1000);
    return () => clearInterval(id);
  }, []);

  // Hemû dersan bi rêz, ji bo vekirin/girtinê.
  const flatLessons = useMemo(
    () => LEARN_PATH_UNITS.flatMap((u) => u.lessons.map((l) => ({ unit: u, lesson: l }))),
    []
  );
  const currentLessonId = useMemo(() => {
    const next = flatLessons.find(({ lesson }) => !progress.done[lesson.id]);
    return next ? next.lesson.id : null;
  }, [flatLessons, progress.done]);

  const lessonState = (lessonId) => {
    if (progress.done[lessonId]) return 'done';
    if (lessonId === currentLessonId) return 'current';
    return 'locked';
  };

  const handleLoseHeart = () => {
    const next = loseHeart(progress);
    setProgress(next);
    return next.hearts;
  };

  const startLesson = (unit, lesson) => {
    const state = lessonState(lesson.id);
    if (state === 'locked') return;
    const practice = state === 'done';
    if (!practice && progress.hearts <= 0) return;
    setActive({ unitId: unit.id, lessonId: lesson.id, practice });
  };

  const handleFinish = ({ mistakes, xp }) => {
    if (!active) return;
    setProgress((p) => {
      let next = markLessonDone(p, active.lessonId, mistakes);
      if (active.practice) next = gainHeart(next);
      return next;
    });
    if (typeof onAwardXp === 'function') onAwardXp(xp);
    if (typeof onDailyActivity === 'function') onDailyActivity();
    setActive(null);
  };

  const activeUnit = active && LEARN_PATH_UNITS.find((u) => u.id === active.unitId);
  const activeLesson = activeUnit && activeUnit.lessons.find((l) => l.id === active.lessonId);

  const nextHeartIn = msUntilNextHeart(progress, now);

  return (
    <div
      ref={boxRef}
      className="bg-white border border-slate-200 rounded-2xl p-5 sm:p-6 space-y-6 shadow-sm scroll-mt-20"
    >
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-slate-100 pb-4">
        <div className="space-y-1">
          <h2 className="text-xl sm:text-2xl font-black text-slate-900">{t.path_title}</h2>
          <p className="text-xs sm:text-sm text-slate-600">{t.path_sub}</p>
        </div>
        <div className="flex flex-wrap items-center gap-2 text-xs font-extrabold">
          <span className="px-3 py-1.5 rounded-xl bg-orange-50 text-orange-800 border border-orange-200">
            🔥 {streak} {t.streak}
          </span>
          <span
            className="px-3 py-1.5 rounded-xl bg-rose-50 text-rose-700 border border-rose-200 flex items-center gap-1"
            title={t.hearts}
          >
            <Heart className="w-4 h-4 fill-rose-500 text-rose-500" />
            {progress.hearts} / {MAX_HEARTS}
            {progress.hearts < MAX_HEARTS && (
              <span className="font-bold text-rose-500 tabular-nums">
                · {t.next_heart} {formatMs(nextHeartIn)}
              </span>
            )}
          </span>
        </div>
      </div>

      {active && activeUnit && activeLesson ? (
        <LessonPlayer
          key={`${active.lessonId}-${active.practice}`}
          unit={activeUnit}
          lesson={activeLesson}
          practice={active.practice}
          hearts={progress.hearts}
          t={t}
          onLoseHeart={handleLoseHeart}
          onExit={() => setActive(null)}
          onFinish={handleFinish}
        />
      ) : (
        <div className="space-y-8">
          {progress.hearts <= 0 && (
            <div className="p-3 rounded-xl bg-rose-50 border border-rose-200 text-rose-800 text-xs font-bold">
              {t.no_hearts}
            </div>
          )}
          {LEARN_PATH_UNITS.map((unit, unitIdx) => {
            const doneCount = unit.lessons.filter((l) => progress.done[l.id]).length;
            const unitDone = doneCount === unit.lessons.length;
            return (
              <div key={unit.id} className="space-y-6">
                <div className="rounded-2xl bg-red-700 text-white p-4 sm:p-5 flex flex-wrap items-center justify-between gap-3">
                  <div>
                    <div className="text-[11px] font-extrabold uppercase tracking-wider text-red-100">
                      {t.unit} {unitIdx + 1} · {doneCount}/{unit.lessons.length} {t.lesson_count}
                      {unitDone && ` · ✓ ${t.unit_done}`}
                    </div>
                    <div className="text-2xl font-black">{unit.title}</div>
                    <div className="text-sm font-bold text-red-100">
                      {unit.subtitle}
                      {unit.description ? ` — ${unit.description}` : ''}
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={() => setOpenWords(openWords === unit.id ? null : unit.id)}
                    className="px-3 py-2 rounded-xl bg-white/15 hover:bg-white/25 border border-white/30 text-xs font-extrabold"
                  >
                    📘 {t.words_btn}
                  </button>
                </div>

                {openWords === unit.id && <UnitWords unit={unit} />}

                <div className="relative flex flex-col items-center gap-5 py-2">
                  <div className="hidden sm:block absolute left-2 top-6">
                    <Avatar who="barin" size={84} />
                    <div className="text-center text-xs font-extrabold text-slate-600 mt-1">
                      {CHARACTERS.barin.name}
                    </div>
                  </div>
                  <div className="hidden sm:block absolute right-2 bottom-6">
                    <Avatar who="ciyager" size={84} />
                    <div className="text-center text-xs font-extrabold text-slate-600 mt-1">
                      {CHARACTERS.ciyager.name}
                    </div>
                  </div>

                  {unit.lessons.map((lesson, i) => {
                    const state = lessonState(lesson.id);
                    const offset = NODE_OFFSETS[i % NODE_OFFSETS.length];
                    const record = progress.done[lesson.id];
                    const blockedByHearts = state === 'current' && progress.hearts <= 0;
                    return (
                      <div
                        key={lesson.id}
                        className="flex flex-col items-center"
                        style={{ transform: `translateX(${offset}px)` }}
                      >
                        {state === 'current' && (
                          <div className="mb-2 px-3 py-1 rounded-xl bg-white border-2 border-red-600 text-red-700 text-xs font-black shadow-sm">
                            {t.start}
                          </div>
                        )}
                        <button
                          type="button"
                          onClick={() => startLesson(unit, lesson)}
                          disabled={state === 'locked' || blockedByHearts}
                          title={`${t.lesson} ${i + 1}: ${lesson.title}`}
                          aria-label={`${t.lesson} ${i + 1}: ${lesson.title}`}
                          className={`relative w-20 h-20 rounded-full flex items-center justify-center text-3xl border-b-[6px] transition ${
                            state === 'done'
                              ? 'bg-emerald-500 border-emerald-700 hover:bg-emerald-600'
                              : state === 'current'
                              ? 'bg-red-600 border-red-800 hover:bg-red-700 ring-4 ring-red-200 disabled:opacity-60'
                              : 'bg-slate-200 border-slate-300 cursor-not-allowed'
                          }`}
                        >
                          {state === 'locked' ? (
                            <Lock className="w-7 h-7 text-slate-400" />
                          ) : (
                            <span aria-hidden>{lesson.icon}</span>
                          )}
                          {state === 'done' && (
                            <span className="absolute -top-1 -right-1 w-7 h-7 rounded-full bg-white border-2 border-emerald-500 flex items-center justify-center">
                              {record?.best === 0 ? (
                                <Star className="w-4 h-4 fill-amber-400 text-amber-500" />
                              ) : (
                                <Check className="w-4 h-4 text-emerald-600" />
                              )}
                            </span>
                          )}
                        </button>
                        <div className="mt-1.5 text-center max-w-[11rem]">
                          <div className="text-xs font-black text-slate-800">
                            {t.lesson} {i + 1}: {lesson.title}
                          </div>
                          <div className="text-[11px] font-bold text-slate-500">
                            {state === 'locked'
                              ? t.locked
                              : state === 'done'
                              ? `↻ ${t.practice}`
                              : lesson.subtitle}
                          </div>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            );
          })}
          <p className="text-[11px] font-bold text-slate-400 text-center">{t.practice_note}</p>
        </div>
      )}
    </div>
  );
}
