import React, { lazy, Suspense, useContext, useEffect, useLayoutEffect, useMemo, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { ArrowLeft, Check, Heart, Lock, Mic, RotateCcw, Star, Volume2, X } from 'lucide-react';
import {
  audioSource,
  audioUrlFor,
  fillBlank,
  loadLessonAudio,
  optionPart,
  playAudioUrl,
  spotKey,
  stopAudio,
  subscribeAudio
} from './audio';
import LEARN_PATH_UNITS, { unitLabel, unitNumber } from './units/index.js';
import CHARACTERS from './characters';
import {
  canGoBack,
  createLessonNav,
  currentExercise,
  goBack,
  goForward,
  isRevisit,
  markWrong,
  progressPercent
} from './lessonNav';
import { characterName, getLearnTexts, localizeUnit } from './i18n';
import { currentLessonIdsFor, focusAfterLesson } from './pathNav';
import { applyPlacement, isLevelStart, placementText, RESULT_START, unitLevel } from './placement';
import { LevelHead, PlacementCard, PlacementLink, PlacementTest } from './PlacementTest';
import { streakText } from '../plural';
import { trackLesson } from '../stats';
import { wrongFeedback } from './explain';
import { QAD_HEADINGS, qadCount, qadExercises, qadText } from './qad';
import { CORE_WORDS, CORE_UNIT_ID, coreCategoryName, coreSetDone, coreWordExercises, loadCoreI18n, markCoreSetDone } from './coreWords';
import { loadReadI18n, localizeStory, readBest, readCount, readText, readXp, setReadBest } from './read';
import {
  RACE_START_MS,
  RACE_STREAK_FROM,
  applyRaceAnswer,
  createRaceDeck,
  raceBest,
  raceQuestions,
  raceStart,
  raceText,
  raceWordCount,
  raceXp,
  setRaceBest
} from './race';
import { checkTyped, deleteAt, insertAt } from './typed';
import KurdishKeys from '../KurdishKeys';
import {
  MAX_HEARTS,
  XP_LESSON,
  XP_PERFECT_BONUS,
  XP_PRACTICE,
  DAILY_GOALS,
  addDailyXp,
  dailyGoal,
  dailyXp,
  gainHeart,
  lastDays,
  setDailyGoal,
  weekdayIndex,
  loadProgress,
  localDay,
  loseHeart,
  markLessonDone,
  msUntilNextHeart,
  regenHearts,
  saveProgress
} from './progress';
import {
  REVIEW_LESSON_ID,
  applyWordResults,
  buildReviewRefs,
  dueWordKeys,
  formatDay,
  lessonWordResults,
  nextDueDay,
  reviewPool,
  seedFromDone
} from './review';

// ---------- Alîkar ----------
// Paceya rêveber ji bo dengê yek cihî (tenê ji rêveber re tê barkirin).
const AudioSpotDialog = lazy(() => import('../admin/AudioSpotDialog'));

// Cihê dengê: rahênana niha (spot) û amûrên rêveber (admin, moda guherandinê, vekirina paceyê).
const SpotCtx = React.createContext({ spot: null, unitId: null, admin: false, editing: false, open: null });

// Moda "Nivîsan biguherîne" (rêveber): laşê rûpelê çîna kk-edit-mode digire.
function useEditMode(enabled) {
  const read = () => typeof document !== 'undefined' && document.body.classList.contains('kk-edit-mode');
  const [on, setOn] = useState(() => !!enabled && read());
  useEffect(() => {
    if (!enabled || typeof MutationObserver === 'undefined') {
      setOn(false);
      return undefined;
    }
    setOn(read());
    const mo = new MutationObserver(() => setOn(read()));
    mo.observe(document.body, { attributes: true, attributeFilter: ['class'] });
    return () => mo.disconnect();
  }, [enabled]);
  return on;
}

// Mifteya cihê ji bo beşekê (part) di rahênana niha de.
function useSpotKey(part, spotProp) {
  const ctx = useContext(SpotCtx);
  const base = spotProp !== undefined ? spotProp : ctx.spot;
  return { ctx, key: part ? spotKey(base, part) : null };
}

// Bişkoka dengê: tenê gava rêveber ji bo vê nivîsê (an vî cihî) deng tomar kiribe xuya dibe.
// Di moda guherandinê de (rêveber) her cih bişkokekê nîşan dide; tikandin paceya
// dengê TENÊ vî cihî vedike (cihên din ên heman nivîsê naguherin).
function SpeakButton({
  text,
  letter = false,
  part = null,
  spot,
  who = null,
  shown = null,
  label = 'Listen',
  size = 'md',
  className = ''
}) {
  const { ctx, key } = useSpotKey(part, spot);
  const url = audioUrlFor(text, { letter, spot: key });
  const editing = !!(ctx.admin && ctx.editing && ctx.open && key && text);
  if (!url && !editing) return null;
  const big = size === 'lg';
  const own = editing && audioSource(text, { letter, spot: key }) === 'spot';
  return (
    <button
      type="button"
      data-speak={url ? '' : undefined}
      data-kk-audio-spot={editing ? key : undefined}
      onClick={(e) => {
        e.stopPropagation();
        // Ctrl/Cmd + tikandin: wek her car lê dide (wek moda guherandina nivîsan).
        if (editing && !(e.ctrlKey || e.metaKey)) {
          ctx.open({ key, text, letter, who, shown, unitId: ctx.unitId });
          return;
        }
        if (url) playAudioUrl(url);
      }}
      title={editing ? 'Bu yerin sesini değiştir' : label}
      aria-label={editing ? 'Bu yerin sesini değiştir' : label}
      className={`relative inline-flex items-center justify-center shrink-0 rounded-xl text-white border-b-4 align-middle ${
        url ? 'bg-sky-500 hover:bg-sky-600 border-sky-700' : 'bg-slate-400 hover:bg-slate-500 border-slate-600'
      } ${editing ? 'ring-2 ring-amber-400 ring-offset-1' : ''} ${
        big ? 'w-12 h-12' : 'w-8 h-8 rounded-lg border-b-2'
      } ${className}`}
    >
      {url ? (
        <Volume2 className={big ? 'w-6 h-6' : 'w-4 h-4'} aria-hidden />
      ) : (
        <Mic className={big ? 'w-6 h-6' : 'w-4 h-4'} aria-hidden />
      )}
      {own && (
        <span
          aria-hidden
          data-audio-spot-own
          className="absolute -top-1 -right-1 w-3 h-3 rounded-full bg-amber-400 border-2 border-white"
        />
      )}
    </button>
  );
}

// Rêveber, moda guherandinê: dengên vebijêrkan (an peyvên hevberkirinê) yên vê rahênanê,
// her yek ji bo vî cihî. Xwendekar vê rêzê nabînin.
function OptionSpotRow({ items, letters = false }) {
  const ctx = useContext(SpotCtx);
  if (!(ctx.admin && ctx.editing && ctx.open && ctx.spot)) return null;
  return (
    <div
      data-option-spots
      className="flex flex-wrap items-center gap-1.5 p-2 rounded-xl bg-amber-50 border border-dashed border-amber-300"
    >
      <span className="text-[11px] font-extrabold text-amber-800">Seçenek sesleri:</span>
      {items.map((txt) => (
        <span key={txt} className="inline-flex items-center gap-1 text-xs font-bold text-slate-700">
          <SpeakButton text={txt} letter={letters} part={optionPart(txt, { letter: letters })} />
          <bdi>{txt}</bdi>
        </span>
      ))}
    </div>
  );
}

// Dengê nivîsekê carekê lê dide (gava rahênan vedibe), heke tomar hebe.
function useAutoPlay(text, { letter = false, enabled = true, part = null } = {}) {
  const { key } = useSpotKey(part);
  useEffect(() => {
    if (!enabled || !text) return undefined;
    const url = audioUrlFor(text, { letter, spot: key });
    if (!url) return undefined;
    const id = setTimeout(() => playAudioUrl(url), 250);
    return () => clearTimeout(id);
  }, [text, letter, enabled, key]);
}

// Nivîsa Kurmancî ya bersiva rast (ji bo dengê piştî kontrolê).
function answerSpeech(ex) {
  if (!ex) return null;
  switch (ex.type) {
    case 'fill':
      return { text: fillBlank(ex.sentence, ex.answer) };
    case 'order':
      return { text: ex.full };
    case 'build':
      return { text: ex.answer.join('') };
    case 'letter':
      return { text: ex.answer, letter: true };
    case 'dialogue': {
      const blank = (ex.lines || []).find((l) => l.blank);
      return { text: blank && blank.text ? fillBlank(blank.text, ex.answer) : ex.answer };
    }
    case 'picture':
      return { text: ex.answer };
    case 'translate':
      return ex.dir === 'x-ku' ? { text: ex.answer } : null;
    case 'type':
      return { text: ex.mode === 'blank' ? fillBlank(ex.sentence, ex.answer) : ex.answer };
    default:
      return null;
  }
}

// Kesê ku bersivê dibêje (rêza vala ya diyalogê, an "Ew çi dibêje?" a wêneyê).
function answerWho(ex) {
  if (!ex) return null;
  if (ex.type === 'dialogue') return ((ex.lines || []).find((l) => l.blank) || {}).who || null;
  if (ex.type === 'picture' && ex.ask === 'says') return ex.who || null;
  return null;
}

function shuffle(list) {
  const arr = [...list];
  for (let i = arr.length - 1; i > 0; i -= 1) {
    const j = Math.floor(Math.random() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr;
}

const fillText = (tpl, vars) =>
  String(tpl || '').replace(/\{(\w+)\}/g, (_, k) => (vars[k] != null ? vars[k] : ''));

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
    case 'story':
    case 'scene':
      return true;
    case 'match':
      return value === 'done';
    case 'type':
      return checkTyped(exercise, value).ok;
    case 'build': {
      if (!Array.isArray(value)) return false;
      const built = value.map((i) => exercise.tiles[i]).join('');
      return built === exercise.answer.join('');
    }
    case 'order': {
      // Hevok ji peyvan: rêza peyvan girîng e (peyvên wek hev dikarin cih biguherin).
      if (!Array.isArray(value)) return false;
      return value.map((i) => exercise.tiles[i]).join(' ') === exercise.answer.join(' ');
    }
    default:
      return value === exercise.answer;
  }
}

function answerText(exercise) {
  if (exercise.type === 'build') return exercise.answer.join('');
  if (exercise.type === 'order') return exercise.full || exercise.answer.join(' ');
  if (exercise.type === 'match') return '';
  return exercise.answer;
}

// ---------- Avatar (wêne an SVG) ----------
export function Avatar({ who, size = 44 }) {
  const c = CHARACTERS[who];
  const [photoFailed, setPhotoFailed] = useState(false);
  if (!c) return null;
  if (c.photo && !photoFailed) {
    return (
      <span
        className="shrink-0 inline-block rounded-full overflow-hidden align-bottom"
        style={{ width: size, height: size, background: c.bg }}
      >
        <img
          src={c.photo}
          alt={c.name}
          width={size}
          height={size}
          className="w-full h-full object-cover select-none"
          draggable="false"
          loading="lazy"
          onError={() => setPhotoFailed(true)}
        />
      </span>
    );
  }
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
      {scene.picture ? (
        <div
          className={`${
            big ? 'w-28 h-28 text-6xl' : 'w-20 h-20 text-4xl'
          } shrink-0 rounded-2xl overflow-hidden flex items-center justify-center leading-none select-none`}
          aria-hidden
        >
          <Pic src={scene.picture} icon={scene.icon} />
        </div>
      ) : (
        <div className={`${big ? 'text-6xl' : 'text-4xl'} leading-none select-none`} aria-hidden>
          {scene.icon}
        </div>
      )}
      <div className="space-y-1 min-w-0">
        {scene.time && (
          <span className="inline-block px-2 py-0.5 rounded-lg bg-white/70 text-slate-900 text-xs font-black tabular-nums">
            🕒 {scene.time}
          </span>
        )}
        {scene.caption && <p className="text-sm font-bold leading-snug">{scene.caption}</p>}
      </div>
    </div>
  );
}

// Wêneya peyvê (yekîneya Alfabe).
function PictureCard({ src, big = false }) {
  if (!src) return null;
  return (
    <div className="flex justify-center">
      <div
        className={`${
          big ? 'w-40 h-40 sm:w-48 sm:h-48' : 'w-28 h-28 sm:w-32 sm:h-32'
        } rounded-3xl bg-emerald-50 border-2 border-emerald-100 overflow-hidden flex items-center justify-center`}
      >
        <img src={src} alt="" className="w-full h-full object-contain" draggable="false" />
      </div>
    </div>
  );
}

// Wêneya SVG; heke bar nebe, îkon (emoji) tê nîşandan.
function Pic({ src, icon }) {
  const [failed, setFailed] = useState(false);
  if (src && !failed) {
    return (
      <img
        src={src}
        alt=""
        className="w-full h-full object-contain"
        draggable="false"
        onError={() => setFailed(true)}
      />
    );
  }
  return <>{icon}</>;
}

// Wêneya peyvê (unîteya Hevnasîn): SVG an îkon.
function IconCard({ icon, src, big = false }) {
  if (!icon && !src) return null;
  return (
    <div className="flex justify-center">
      <div
        className={`${
          big ? 'w-40 h-40 sm:w-48 sm:h-48 text-7xl sm:text-8xl' : 'w-28 h-28 sm:w-32 sm:h-32 text-5xl sm:text-6xl'
        } rounded-3xl bg-emerald-50 border-2 border-emerald-100 overflow-hidden flex items-center justify-center leading-none select-none`}
        aria-hidden
      >
        <Pic src={src} icon={icon} />
      </div>
    </div>
  );
}

// Hevoka bi valahî: "___" bi bersivê (an xêzekê) tê guhertin.
function BlankText({ text, value }) {
  const parts = String(text || '').split('___');
  if (parts.length < 2) return <>{text}</>;
  return (
    <>
      {parts[0]}
      <span
        className={`inline-block min-w-[3.5em] mx-0.5 px-1.5 rounded-lg border-b-4 text-center ${
          value ? 'text-brand-800 border-brand-300 bg-brand-50' : 'text-slate-400 border-slate-400 bg-slate-100'
        }`}
      >
        {value || '\u00a0'}
      </span>
      {parts.slice(1).join('___')}
    </>
  );
}

// Tîpa ku ne di destpêka peyvê de ye bi sor nîşan dide (Tivir, Roj, Guh...).
function LetterWord({ word, index }) {
  const w = String(word || '');
  if (!(index > 0) || index >= w.length) return <>{w}</>;
  return (
    <>
      {w.slice(0, index)}
      <span className="text-red-600">{w.charAt(index)}</span>
      {w.slice(index + 1)}
    </>
  );
}

function Bubbles({ lines, blankValue, lang, animate = false, talking = -1, listenLabel }) {
  return (
    <div className="space-y-3">
      {lines.map((line, idx) => {
        const right = idx % 2 === 1;
        return (
          <div
            key={idx}
            className={`flex items-end gap-2 ${right ? 'flex-row-reverse text-end' : ''} ${
              animate ? 'kk-bubble-in' : ''
            }`}
          >
            <div className={idx === talking ? 'kk-talk' : ''}>
              <Avatar who={line.who} size={48} />
            </div>
            <div className={`space-y-0.5 ${right ? 'items-end' : ''}`}>
              <div className="text-[11px] font-extrabold text-slate-500">
                {characterName(line.who, lang)}
              </div>
              <div
                className={`inline-block px-4 py-2.5 rounded-2xl text-base font-black border-2 ${
                  line.blank
                    ? blankValue
                      ? 'bg-brand-50 border-brand-300 text-brand-800'
                      : 'bg-white border-dashed border-slate-300 text-slate-400'
                    : 'bg-white border-slate-200 text-slate-900'
                } ${right ? 'rounded-br-md' : 'rounded-bl-md'}`}
              >
                <bdi>
                  {line.blank && line.text ? (
                    <BlankText text={line.text} value={blankValue} />
                  ) : line.blank ? (
                    blankValue || '_____'
                  ) : (
                    line.text
                  )}
                </bdi>
              </div>
              {!line.blank && line.text && (
                <SpeakButton
                  text={line.text}
                  part={`line${idx}`}
                  who={line.who}
                  label={listenLabel}
                  className={right ? 'me-1.5' : 'ms-1.5'}
                />
              )}
              {line.tr && <div className="text-xs font-semibold text-slate-500 max-w-[16rem]">{line.tr}</div>}
            </div>
          </div>
        );
      })}
    </div>
  );
}

// ---------- Cureyên rahênanê ----------
function OptionButtons({ options, value, setValue, locked, answer, letters = false, spotRow = true }) {
  const ctx = useContext(SpotCtx);
  // Wek Duolingo: bijartina vebijêrkeke Kurmancî dengê wê lê dide (heke hebe).
  // Dengê taybet ê vê vebijêrkê di vê rahênanê de pêşî, paşê dengê hevpar.
  const pick = (opt) => {
    setValue(opt);
    const url = audioUrlFor(opt, { letter: letters, spot: spotKey(ctx.spot, optionPart(opt, { letter: letters })) });
    if (url) playAudioUrl(url);
  };
  return (
    <>
    <div
      className={letters ? 'grid grid-cols-3 gap-2.5' : 'grid grid-cols-1 sm:grid-cols-2 gap-2.5'}
    >
      {options.map((opt, i) => {
        const active = value === opt;
        const showRight = locked && opt === answer;
        const showWrong = locked && active && opt !== answer;
        return (
          <button
            key={opt}
            type="button"
            disabled={locked}
            data-kbd={i < 9 ? i + 1 : undefined}
            onClick={() => pick(opt)}
            className={`relative p-3.5 rounded-xl border-2 border-b-4 font-extrabold transition ${
              letters ? 'text-center text-2xl' : 'text-start text-base'
            } ${
              showRight
                ? 'bg-emerald-50 border-emerald-500 text-emerald-800'
                : showWrong
                ? 'bg-rose-50 border-rose-500 text-rose-800'
                : active
                ? 'bg-brand-50 border-brand-600 text-brand-800'
                : 'bg-white border-slate-200 text-slate-800 hover:bg-slate-50'
            } disabled:cursor-default`}
          >
            {i < 9 ? <KbdHint n={i + 1} corner={letters} /> : null}
            <bdi>{opt}</bdi>
          </button>
        );
      })}
    </div>
    {spotRow && <OptionSpotRow items={options} letters={letters} />}
    </>
  );
}

// Jimara kurteriya klavyeyê (tenê li ser komputerê bi mişkê xuya dibe).
function KbdHint({ n, corner = false }) {
  return (
    <span
      aria-hidden
      className={`kk-kbd-hint items-center justify-center w-5 h-5 rounded-md border border-slate-300 bg-white text-[11px] font-black text-slate-400 ${
        corner ? 'absolute top-1 start-1' : 'me-2 align-middle'
      }`}
    >
      {n}
    </span>
  );
}

// Li ser komputerê qada nivîsê bixwe tê fokûskirin (li ser telefonê na, da ku klavye ne rabe).
const finePointer = () =>
  typeof window !== 'undefined' &&
  window.matchMedia &&
  window.matchMedia('(hover: hover) and (pointer: fine)').matches;

// Bersiva nivîskî: peyv an hevokê bi Kurmancî binivîse.
function TypeExercise({ ex, value, setValue, locked, onSubmit, t }) {
  const inputRef = useRef(null);
  const text = typeof value === 'string' ? value : '';
  useEffect(() => {
    if (finePointer() && inputRef.current) inputRef.current.focus({ preventScroll: true });
  }, []);
  // Cihê nîşanderê: heke qad ne fokûskirî be (li ser telefonê), tuş li dawiyê an
  // li cihê dawî yê nîşanderê dinivîse û klavyeya telefonê bixwe ranabe.
  const selRange = () => {
    const el = inputRef.current;
    if (el && document.activeElement === el) return [el.selectionStart, el.selectionEnd];
    if (el && finePointer()) return [el.selectionStart, el.selectionEnd];
    return [undefined, undefined];
  };
  const applyEdit = ({ value: next, caret }) => {
    setValue(next);
    const el = inputRef.current;
    if (!el || !finePointer()) return;
    requestAnimationFrame(() => {
      el.focus();
      el.setSelectionRange(caret, caret);
    });
  };
  const addKey = (k) => {
    const [a, b] = selRange();
    applyEdit(insertAt(text, a, b, k));
  };
  const backKey = () => {
    const [a, b] = selRange();
    applyEdit(deleteAt(text, a, b));
  };
  const sentence = ex.mode === 'sentence' || ex.mode === 'transform';
  const Field = sentence ? 'textarea' : 'input';
  return (
    <div className="space-y-4" data-type-exercise={ex.mode}>
      <h3 className="text-lg sm:text-xl font-black text-slate-900" data-kk-text-key={ex.promptKey}>
        {ex.prompt}
      </h3>
      {ex.mode === 'word' &&
        (ex.image ? <PictureCard src={ex.image} big /> : <IconCard icon={ex.icon} src={ex.picture} big />)}
      {ex.mode === 'sentence' && (
        <div className="space-y-3">
          <IconCard icon={ex.icon} src={ex.picture} />
          <div className="flex items-center gap-3">
            <Avatar who="barin" size={52} />
            <div className="px-4 py-2.5 rounded-2xl bg-white border-2 border-slate-200 text-lg font-black text-slate-900">
              <bdi>{ex.text}</bdi>
            </div>
          </div>
        </div>
      )}
      {ex.mode === 'transform' && (
        <div className="space-y-3" data-qad-given>
          <div className="px-4 py-3 rounded-2xl bg-white border-2 border-slate-200 text-xl font-black text-slate-900" dir="ltr" lang="ku">
            <bdi>{ex.text}</bdi>
          </div>
          <p className="text-xs font-bold text-slate-500">{ex.hint}</p>
          {locked && ex.translation && (
            <p className="text-sm font-bold text-slate-500">{ex.translation}</p>
          )}
        </div>
      )}
      {ex.mode === 'blank' && (
        <div className="space-y-3">
          <IconCard icon={ex.icon} src={ex.picture} />
          <div dir="ltr" className="text-center text-2xl sm:text-3xl font-black text-slate-900 leading-relaxed">
            {/* Piştî bersiva rast (bê kumik jî) valahî bi nivîsa rast tê dagirtin. */}
            <BlankText
              text={ex.sentence}
              value={locked && checkTyped(ex, text).ok ? ex.answer : text.trim() || null}
            />
          </div>
          {locked && ex.translation && (
            <p className="text-center text-sm font-bold text-slate-500">{ex.translation}</p>
          )}
        </div>
      )}
      <Field
        ref={inputRef}
        data-type-input
        value={text}
        readOnly={locked}
        onChange={(e) => setValue(e.target.value)}
        onKeyDown={(e) => {
          if (e.key === 'Enter' && !e.shiftKey && !e.nativeEvent.isComposing) {
            e.preventDefault();
            onSubmit();
          }
        }}
        rows={sentence ? 2 : undefined}
        type={sentence ? undefined : 'text'}
        lang="ku"
        dir="ltr"
        autoComplete="off"
        autoCorrect="off"
        autoCapitalize="off"
        spellCheck={false}
        enterKeyHint="done"
        aria-label={t.type_placeholder}
        placeholder={t.type_placeholder}
        className={`w-full px-4 py-3 rounded-2xl border-2 text-lg font-bold text-slate-900 bg-white resize-none focus:outline-none focus:border-brand-600 ${
          locked ? 'border-slate-200 bg-slate-50' : 'border-slate-300'
        }`}
      />
      <KurdishKeys
        full
        onKey={addKey}
        onBackspace={backKey}
        label={t.keys_label}
        capsLabel={t.keys_caps}
        spaceLabel={t.keys_space}
        backLabel={t.keys_back}
        disabled={locked}
      />
    </div>
  );
}

function IntroExercise({ ex, t }) {
  // Peyva nû: deng bixwe lê dide (tîp → dengê tîpê, heke tune be dengê peyvê).
  const { key: letterSpot } = useSpotKey('letter');
  const letterUrl = ex.letter ? audioUrlFor(ex.letter, { letter: true, spot: letterSpot }) : null;
  useAutoPlay(letterUrl ? ex.letter : ex.word, { letter: !!letterUrl, part: letterUrl ? 'letter' : 'word' });
  if (ex.letter) {
    return (
      <div className="space-y-4">
        <div className="text-[11px] font-extrabold uppercase tracking-wider text-brand-700">
          {t.new_letter}
        </div>
        <div className="flex items-center gap-4">
          <div
            dir="ltr"
            className="w-24 h-24 sm:w-28 sm:h-28 shrink-0 rounded-3xl bg-brand-700 text-white flex items-center justify-center gap-1 border-b-[6px] border-brand-900"
          >
            <span className="text-5xl sm:text-6xl font-black leading-none">{ex.letter}</span>
            <span className="text-3xl sm:text-4xl font-black leading-none opacity-80">
              {ex.letter.toLowerCase()}
            </span>
          </div>
          <SpeakButton text={ex.letter} letter part="letter" label={t.listen} size="lg" />
          <PictureCard src={ex.image} />
        </div>
        <div className="flex flex-wrap items-baseline gap-3">
          <div className="text-3xl sm:text-4xl font-black text-slate-900">
            <bdi>
              <LetterWord word={ex.word} index={ex.letterIndex} />
            </bdi>
          </div>
          <SpeakButton text={ex.word} part="word" label={t.listen} className="self-center" />
          {ex.meaning && (
            <div className="text-lg font-bold text-slate-500">
              = <bdi>{ex.meaning}</bdi>
            </div>
          )}
        </div>
        {ex.letterIndex > 0 && ex.note && <p className="text-sm text-slate-600">{ex.note}</p>}
        <Bubbles lines={ex.lines || []} lang={t.lang} listenLabel={t.listen} />
      </div>
    );
  }
  return (
    <div className="space-y-4">
      <div className="text-[11px] font-extrabold uppercase tracking-wider text-brand-700">
        {t.new_word}
      </div>
      <div className="flex flex-wrap items-baseline gap-3">
        <SpeakButton text={ex.word} part="word" label={t.listen} size="lg" className="self-center" />
        <div className="text-3xl sm:text-4xl font-black text-slate-900">
          <bdi>{ex.word}</bdi>
        </div>
        <div className="text-lg font-bold text-slate-500">
          = <bdi>{ex.meaning}</bdi>
        </div>
      </div>
      {ex.note && <p className="text-sm text-slate-600">{ex.note}</p>}
      <SceneCard scene={ex.scene} />
      <Bubbles lines={ex.lines || []} lang={t.lang} listenLabel={t.listen} />
    </div>
  );
}

function ChoiceExercise({ ex, value, setValue, locked, t }) {
  const options = useMemo(() => shuffle(ex.options), [ex]);
  useAutoPlay(ex.text, { enabled: ex.type === 'translate' && ex.dir === 'ku-x', part: 'text' });
  return (
    <div className="space-y-4">
      <h3 className="text-lg sm:text-xl font-black text-slate-900" data-kk-text-key={ex.promptKey}>
        {ex.prompt}
      </h3>
      {ex.type === 'picture' &&
        (ex.image ? (
          <PictureCard src={ex.image} big />
        ) : ex.icon ? (
          <IconCard icon={ex.icon} src={ex.picture} big />
        ) : (
          <SceneCard scene={ex.scene} big />
        ))}
      {ex.type === 'fill' && (
        <div className="space-y-3">
          <IconCard icon={ex.icon} src={ex.picture} />
          <div className="text-center text-2xl sm:text-3xl font-black text-slate-900 leading-relaxed">
            <bdi>
              <BlankText text={ex.sentence} value={value} />
            </bdi>
          </div>
          {locked && (
            <div className="flex justify-center">
              <SpeakButton text={fillBlank(ex.sentence, ex.answer)} part="answer" label={t.listen} />
            </div>
          )}
          {locked && ex.translation && (
            <p className="text-center text-sm font-bold text-slate-500">{ex.translation}</p>
          )}
        </div>
      )}
      {ex.type === 'letter' && (
        <div className="space-y-3">
          <PictureCard src={ex.image} big />
          <div dir="ltr" className="text-center text-3xl sm:text-4xl font-black text-slate-900 tracking-wide">
            {ex.masked[0]}
            <span
              className={`inline-block min-w-[1.4em] mx-0.5 px-1 rounded-lg border-b-4 ${
                value ? 'text-red-600 border-red-300 bg-red-50' : 'text-slate-400 border-slate-400 bg-slate-100'
              }`}
            >
              {value ? (ex.masked[0] ? value.toLowerCase() : value) : '?'}
            </span>
            {ex.masked[1]}
          </div>
        </div>
      )}
      {ex.type === 'translate' && (
        <div className="flex items-center gap-3">
          <Avatar who={ex.dir === 'x-ku' ? 'ciyager' : 'barin'} size={52} />
          <div className="px-4 py-2.5 rounded-2xl bg-white border-2 border-slate-200 text-xl font-black text-slate-900">
            <bdi>{ex.text}</bdi>
          </div>
          {ex.dir === 'ku-x' && <SpeakButton text={ex.text} part="text" shown="barin" label={t.listen} />}
        </div>
      )}
      {ex.type === 'dialogue' && (
        <>
          {ex.image ? <PictureCard src={ex.image} /> : <SceneCard scene={ex.scene} />}
          <Bubbles lines={ex.lines} blankValue={value} lang={t.lang} listenLabel={t.listen} />
        </>
      )}
      <OptionButtons
        options={options}
        value={value}
        setValue={setValue}
        locked={locked}
        answer={ex.answer}
        letters={ex.type === 'letter'}
        spotRow={!(ex.type === 'translate' && ex.dir === 'ku-x')}
      />
    </div>
  );
}

// Diyaloga bi anîmasyon: rêz yek bi yek tên, axêver dilive.
const STORY_STEP_MS = 1500;

function StoryExercise({ ex, t }) {
  const storyCtx = useContext(SpotCtx);
  const total = ex.lines.length;
  const reduce =
    typeof window !== 'undefined' &&
    window.matchMedia &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const [shown, setShown] = useState(reduce ? total : 1);
  const [round, setRound] = useState(0);
  // Rêza nû dengê xwe lê dide (heke tomar hebe); rêza din piştî dawiya dengê tê.
  useEffect(() => {
    const line = ex.lines[shown - 1];
    const url =
      !reduce && line && !line.blank
        ? audioUrlFor(line.text, { spot: spotKey(storyCtx.spot, `line${shown - 1}`) })
        : null;
    let timer = null;
    let audio = null;
    const next = (ms) => {
      if (shown >= total) return;
      clearTimeout(timer);
      timer = setTimeout(() => setShown((n) => Math.min(total, n + 1)), ms);
    };
    if (url) {
      audio = playAudioUrl(url);
      if (audio) audio.onended = () => next(500);
      next(12000);
    } else {
      next(STORY_STEP_MS);
    }
    return () => {
      clearTimeout(timer);
      if (audio) audio.onended = null;
    };
  }, [shown, total, round]); // eslint-disable-line react-hooks/exhaustive-deps
  return (
    <div className="space-y-4" data-kk-scene={ex.type === 'scene' ? '' : undefined}>
      <div className="flex flex-wrap items-center justify-between gap-2">
        <h3 className="text-lg sm:text-xl font-black text-slate-900">{t.story_label}</h3>
        {shown >= total && !reduce && (
          <button
            type="button"
            onClick={() => {
              setShown(1);
              setRound((r) => r + 1);
            }}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-extrabold"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            {t.story_replay}
          </button>
        )}
      </div>
      <SceneCard scene={ex.scene} />
      <div aria-live="polite">
        <Bubbles
          key={round}
          lines={ex.lines.slice(0, shown)}
          lang={t.lang}
          listenLabel={t.listen}
          animate={!reduce}
          talking={reduce ? -1 : shown - 1}
        />
      </div>
    </div>
  );
}

// build: peyv ji perçeyan; order: hevok ji peyvan (bankeya peyvan).
function BuildExercise({ ex, value, setValue, locked, t }) {
  const order = useMemo(() => shuffle(ex.tiles.map((_, i) => i)), [ex]);
  const chosen = Array.isArray(value) ? value : [];
  const sentence = ex.type === 'order';
  return (
    <div className="space-y-4">
      <h3 className="text-lg sm:text-xl font-black text-slate-900" data-kk-text-key={ex.promptKey}>
        {ex.prompt}
      </h3>
      {ex.image && <PictureCard src={ex.image} />}
      {sentence &&
        (ex.translation ? (
          <div className="flex items-center gap-3">
            <Avatar who="barin" size={52} />
            <div className="px-4 py-2.5 rounded-2xl bg-white border-2 border-slate-200 text-lg font-black text-slate-900">
              <bdi>{ex.translation}</bdi>
            </div>
          </div>
        ) : (
          <IconCard icon={ex.icon} src={ex.picture} />
        ))}
      <p className="text-xs font-bold text-slate-500">{sentence ? t.order_hint : t.build_hint}</p>
      <div
        dir="ltr"
        className="min-h-[64px] p-3 rounded-2xl bg-slate-50 border-2 border-dashed border-slate-300 flex flex-wrap items-center gap-1.5"
      >
        {chosen.map((tileIdx, pos) => (
          <button
            key={`${tileIdx}-${pos}`}
            type="button"
            disabled={locked}
            data-kbd-undo
            onClick={() => setValue(chosen.filter((_, p) => p !== pos))}
            className="px-3 py-2 rounded-xl bg-white border-2 border-b-4 border-slate-300 text-base font-black text-slate-900"
          >
            {ex.tiles[tileIdx]}
          </button>
        ))}
        {!sentence && chosen.length > 0 && (
          <span className="ml-auto text-lg font-black text-brand-700">
            = {chosen.map((i) => ex.tiles[i]).join('')}
          </span>
        )}
      </div>
      <div dir="ltr" className="flex flex-wrap gap-2">
        {order.map((tileIdx, pos) => {
          const used = chosen.includes(tileIdx);
          return (
            <button
              key={tileIdx}
              type="button"
              disabled={locked || used}
              data-kbd={pos < 9 ? pos + 1 : undefined}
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
  const matchCtx = useContext(SpotCtx);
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
        ? 'bg-brand-50 border-brand-600 text-brand-800'
        : 'bg-white border-slate-200 text-slate-800 hover:bg-slate-50'
    }`;

  return (
    <div className="space-y-4">
      <h3 className="text-lg sm:text-xl font-black text-slate-900" data-kk-text-key={ex.promptKey}>
        {ex.prompt}
      </h3>
      <div className="grid grid-cols-2 gap-3">
        <div className="space-y-2">
          {left.map((w, i) => (
            <button
              key={w}
              type="button"
              data-kbd={i + 1}
              disabled={locked || matched.includes(w)}
              onClick={() => {
                setSelLeft(w);
                const url = audioUrlFor(w, { spot: spotKey(matchCtx.spot, optionPart(w)) });
                if (url) playAudioUrl(url);
              }}
              className={`relative ${cls(matched.includes(w), selLeft === w, wrongFlash?.[0] === w)}`}
            >
              <KbdHint n={(i + 1) % 10} corner />
              <bdi>{w}</bdi>
            </button>
          ))}
        </div>
        <div className="space-y-2">
          {right.map((w, i) => (
            <button
              key={w}
              type="button"
              data-kbd={left.length + i + 1}
              disabled={locked || matchedRight.includes(w)}
              onClick={() => setSelRight(w)}
              className={`relative ${cls(matchedRight.includes(w), selRight === w, wrongFlash?.[1] === w)} ${
                ex.images ? 'h-[52px] !p-1 flex items-center justify-center' : ''
              }`}
            >
              <KbdHint n={(left.length + i + 1) % 10} corner />
              {ex.images ? (
                <img src={w} alt="" className="h-full w-auto object-contain" draggable="false" />
              ) : (
                <bdi>{w}</bdi>
              )}
            </button>
          ))}
        </div>
      </div>
      <OptionSpotRow items={ex.pairs.map((p) => p[0])} />
      {matched.length === ex.pairs.length && (
        <p className="text-sm font-extrabold text-emerald-700">{t.match_done}</p>
      )}
    </div>
  );
}

function ExerciseView(props) {
  const { ex } = props;
  if (ex.type === 'intro') return <IntroExercise {...props} />;
  // scene: diyaloga kurt a destpêka dersê (bkz. scenes.js), wek çîrokê tê nîşandan.
  if (ex.type === 'story' || ex.type === 'scene') return <StoryExercise {...props} />;
  if (ex.type === 'build' || ex.type === 'order') return <BuildExercise {...props} />;
  if (ex.type === 'match') return <MatchExercise {...props} />;
  if (ex.type === 'type') return <TypeExercise {...props} />;
  return <ChoiceExercise {...props} />;
}

// ---------- Lîstikvanê dersê ----------
// Rahênanên ku bersiv naxwazin (tenê "Bidomîne").
const PASSIVE_TYPES = new Set(['intro', 'story', 'scene']);

// Piştî vegera rêyê, heta ku wêne bar dibin (rê dirêjtir dibe), dersê
// li navenda ekranê bihêle; gava xwendekar bi xwe dikişîne, dev jê berde.
function keepCentered(box, find, ms = 1500) {
  if (typeof ResizeObserver === 'undefined') return undefined;
  let stopped = false;
  const recenter = () => {
    const node = find();
    if (!node || stopped) return;
    const r = node.getBoundingClientRect();
    const mid = r.top + r.height / 2;
    if (Math.abs(mid - window.innerHeight / 2) > 24) {
      node.scrollIntoView({ behavior: 'auto', block: 'center' });
    }
  };
  const ro = new ResizeObserver(recenter);
  ro.observe(box);
  const events = ['wheel', 'touchstart', 'keydown', 'mousedown'];
  const stop = () => {
    if (stopped) return;
    stopped = true;
    ro.disconnect();
    events.forEach((e) => window.removeEventListener(e, stop, true));
    clearTimeout(timer);
  };
  events.forEach((e) => window.addEventListener(e, stop, true));
  const timer = setTimeout(stop, ms);
  return stop;
}

// Balona "Dest pê bike" li ser dersa ku divê niha dest pê bike (wek Duolingo).
function StartBubble({ label, onStart, disabled }) {
  return (
    <div
      data-start-bubble="true"
      onClick={disabled ? undefined : onStart}
      className={`relative mb-3 motion-safe:animate-bob ${disabled ? '' : 'cursor-pointer'}`}
    >
      <div className="px-4 py-2 rounded-2xl bg-white border-2 border-brand-600 text-brand-700 text-sm font-black uppercase tracking-wide shadow-md whitespace-nowrap">
        {label}
      </div>
      <span
        aria-hidden
        className="absolute left-1/2 -bottom-[7px] w-3 h-3 -translate-x-1/2 rotate-45 bg-white border-b-2 border-r-2 border-brand-600"
      />
    </div>
  );
}

function LessonPlayer({ unit, lesson, practice, review = false, hearts, daily = null, t, onLoseHeart, onExit, onFinish, statRef = null }) {
  const [nav, setNav] = useState(() => createLessonNav(lesson.exercises.length));
  const [value, setValue] = useState(null);
  const [status, setStatus] = useState('answering'); // answering | correct | wrong
  const [mistakes, setMistakes] = useState(0);
  // Rahênanên ku bi kêmî carekê şaş hatin bersivandin (ji bo dubarekirina peyvan).
  const [missed, setMissed] = useState([]);
  const addMissed = (idx) => setMissed((list) => (list.includes(idx) ? list : [...list, idx]));
  const [result, setResult] = useState(null); // { failed } | { done, mistakes }

  const exIdx = currentExercise(nav);
  const ex = lesson.exercises[exIdx];
  // Piştî kontrolê dengê bersiva rast (wek Duolingo); dema rahênan diguhere deng radiweste.
  const speech = status !== 'answering' ? answerSpeech(ex) : null;
  // Cihê vê rahênanê: dengê ku rêveber tenê ji bo vir tomar kiriye pêşî tê.
  const outerSpot = useContext(SpotCtx);
  const spotValue = useMemo(
    () => ({ ...outerSpot, spot: ex?.spot || null, unitId: ex?.unitId || unit.id }),
    [outerSpot, ex, unit.id]
  );
  useEffect(() => {
    if (!speech) return;
    const url = audioUrlFor(speech.text, { letter: !!speech.letter, spot: spotKey(ex?.spot, 'answer') });
    if (url) playAudioUrl(url);
  }, [status]); // eslint-disable-line react-hooks/exhaustive-deps
  useEffect(() => () => stopAudio(), []);
  // Vegera li rahênaneke berê: dil, şaşî û XP naguherin.
  const revisit = isRevisit(nav);
  const pos = nav.view;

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
    if (revisit) return;
    setMistakes((m) => m + 1);
    addMissed(exIdx);
    setNav((n) => markWrong(n));
    if (!practice) {
      const left = onLoseHeart();
      if (left <= 0) setResult({ failed: true });
    }
  };

  const handleContinue = () => {
    const { nav: next, finished } = goForward(nav);
    if (finished) {
      setResult({ done: true, mistakes });
      return;
    }
    setNav(next);
    setValue(null);
    setStatus('answering');
  };

  const handleBack = () => {
    if (!canGoBack(nav)) return;
    // Rahênana "pêş" tenê gava bersiv hatibe kontrolkirin wek qedandî tê hesibandin.
    const frontierAnswered = !revisit && status !== 'answering';
    setNav(goBack(nav, frontierAnswered));
    setValue(null);
    setStatus('answering');
  };

  const progressPct = progressPercent(nav);
  // Ji bo hejmarên malperê: xwendekar heta ku derê hat (dema derdikeve).
  if (statRef) statRef.current = { pct: progressPct, failed: Boolean(result?.failed) };
  const canCheck =
    ex &&
    !PASSIVE_TYPES.has(ex.type) &&
    ex.type !== 'match' &&
    (Array.isArray(value)
      ? value.length > 0
      : typeof value === 'string'
      ? value.trim().length > 0
      : Boolean(value));
  // Bersiva nivîskî ya rast lê bê kumik an bi şaşiyeke biçûk: not (wek Duolingo).
  const typedNote =
    ex?.type === 'type' && status === 'correct' ? checkTyped(ex, value) : null;

  // Enter: kontrol bike / bidomîne (ji qada nivîsê an ji her derê).
  const submit = () => {
    if (result) return;
    if (PASSIVE_TYPES.has(ex?.type) || status !== 'answering') handleContinue();
    else if (canCheck) handleCheck();
  };

  // Kurteriyên klavyeyê li ser komputerê (wek Duolingo): 1–9 (0 = 10) vebijêrkekê
  // hildibijêre, Enter kontrol dike an didomîne, Backspace perçeya dawî vedigerîne.
  // Di qadên nivîsê de tenê qada bi xwe Enter digire.
  const keyRef = useRef(null);
  keyRef.current = { submit, result, onExit, onFinish, mistakes, missed, practice };
  useEffect(() => {
    const onKey = (e) => {
      if (e.defaultPrevented || e.isComposing || e.altKey || e.ctrlKey || e.metaKey) return;
      const el = e.target;
      const tag = el && el.tagName;
      if (tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT' || (el && el.isContentEditable)) return;
      // Paceya rêveber (deng an nivîs) vekirî ye: klavye ya wê ye.
      if (document.querySelector('[data-audio-spot-dialog]')) return;
      const cur = keyRef.current;
      if (e.key === 'Enter') {
        if (e.repeat) return;
        // Bişkokeke din a fokûskirî (wek Derkeve) bila karê xwe bike.
        if ((tag === 'BUTTON' || tag === 'A') && !el.closest('[data-lesson-body]')) return;
        e.preventDefault();
        if (cur.result?.failed) cur.onExit();
        else if (cur.result?.done) {
          const btn = document.querySelector('[data-lesson-finish]');
          if (btn) btn.click();
        } else cur.submit();
        return;
      }
      const body = document.querySelector('[data-lesson-body]');
      if (!body || cur.result) return;
      if (e.key === 'Backspace') {
        const undo = body.querySelectorAll('[data-kbd-undo]:not(:disabled)');
        if (undo.length) {
          e.preventDefault();
          undo[undo.length - 1].click();
        }
        return;
      }
      const m = /^(?:Digit|Numpad)(\d)$/.exec(e.code || '');
      if (!m) return;
      const n = m[1] === '0' ? 10 : Number(m[1]);
      const btn = body.querySelector(`[data-kbd="${n}"]`);
      if (btn && !btn.disabled) {
        e.preventDefault();
        btn.click();
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);

  if (result?.failed) {
    return (
      <LessonCentered>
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
      </LessonCentered>
    );
  }

  if (result?.done) {
    const xp = practice ? XP_PRACTICE : XP_LESSON + (mistakes === 0 ? XP_PERFECT_BONUS : 0);
    return (
      <LessonCentered>
      <div className="p-6 rounded-2xl bg-gradient-to-br from-sun-50 via-white to-emerald-50 border border-slate-200 text-center space-y-4">
        <div className="flex items-end justify-center gap-3">
          <Avatar who="barin" size={72} />
          <div className="text-5xl pb-2">🎉</div>
          <Avatar who="ciyager" size={72} />
        </div>
        <div className="text-2xl font-black text-slate-900">{t.done_title}</div>
        {review ? (
          <p className="text-sm text-slate-600">{t.review_done}</p>
        ) : (
          <p className="text-sm text-slate-600">
            {t.done_sub} <span className="font-extrabold">{lesson.title}</span>
          </p>
        )}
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
        {daily && daily.goal ? (
          <DailyGoalLine before={daily.before} gain={xp} goal={daily.goal} t={t} />
        ) : null}
        <button
          type="button"
          data-lesson-finish
          onClick={() => onFinish({ mistakes, xp, missed })}
          className="px-6 py-3 rounded-xl bg-brand-700 hover:bg-brand-800 text-white text-sm font-extrabold border-b-4 border-brand-900"
        >
          {t.continue}
        </button>
      </div>
      </LessonCentered>
    );
  }

  // Ekrana tevahî (wek Duolingo): li jor rêz (derketin, paş, pêşketin, dil),
  // di navê de rahênan (tenê ew dikişe), li jêr barika kontrolê ya sabît.
  return (
    <SpotCtx.Provider value={spotValue}>
    <div className="h-full flex flex-col">
      <div className="shrink-0 bg-white">
      <div className="max-w-2xl mx-auto w-full px-3 sm:px-6 pt-3 sm:pt-5 pb-2 flex items-center gap-3">
        <button
          type="button"
          onClick={onExit}
          title={t.exit}
          aria-label={t.exit}
          className="p-2 rounded-xl hover:bg-slate-100 text-slate-500"
        >
          <X className="w-5 h-5" />
        </button>
        <button
          type="button"
          onClick={handleBack}
          disabled={!canGoBack(nav)}
          title={t.back_btn}
          aria-label={t.back_btn}
          className="p-2 rounded-xl hover:bg-slate-100 text-slate-500 disabled:opacity-30 disabled:hover:bg-transparent"
        >
          <ArrowLeft className="w-5 h-5 rtl:rotate-180" />
        </button>
        <div className="flex-1 h-3 rounded-full bg-slate-100 overflow-hidden">
          <div
            className="h-full bg-emerald-500 rounded-full transition-all duration-500"
            style={{ width: `${Math.max(4, progressPct)}%` }}
          />
        </div>
        {practice ? (
          <span className="text-xs font-extrabold text-slate-500">
            {review ? t.review_title : t.practice}
          </span>
        ) : (
          <span className="flex items-center gap-1 text-sm font-black text-rose-600">
            <Heart className="w-5 h-5 fill-rose-500 text-rose-500" />
            {hearts}
          </span>
        )}
      </div>
      </div>

      <div className="flex-1 min-h-0 overflow-y-auto overscroll-contain" data-lesson-body>
      <div className="max-w-2xl mx-auto w-full px-4 sm:px-6 pt-3 pb-16 sm:pb-8 space-y-5">
      <div className="text-[11px] font-extrabold uppercase tracking-wider text-slate-400">
        <bdi>{review ? t.review_title : `${unit.title} · ${lesson.title}`}</bdi>
      </div>

      {revisit && (
        <div
          role="status"
          className="flex items-center gap-2 rounded-xl bg-sun-50 border border-sun-300 px-3 py-2 text-xs font-bold text-slate-700"
        >
          <RotateCcw className="w-4 h-4 shrink-0 text-brand-700" aria-hidden />
          <span>{t.revisit_note}</span>
        </div>
      )}

      {ex && (
        <ExerciseView
          key={`${pos}-${exIdx}`}
          ex={ex}
          value={value}
          setValue={setValue}
          locked={status !== 'answering'}
          onSubmit={submit}
          onMistake={() => {
            if (revisit) return;
            setMistakes((m) => m + 1);
            addMissed(exIdx);
          }}
          t={t}
        />
      )}

      </div>
      </div>

      <div
        data-lesson-footer
        className={`shrink-0 border-t-2 kk-safe-bottom ${
          status === 'correct'
            ? 'bg-emerald-50 border-emerald-200'
            : status === 'wrong'
            ? 'bg-rose-50 border-rose-200'
            : 'bg-white border-slate-200'
        }`}
      >
        <div className="max-w-2xl mx-auto w-full px-4 sm:px-6 py-3 sm:py-4 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 sm:gap-3">
        <div className="text-sm font-extrabold empty:hidden sm:empty:block">
          {status === 'correct' && !PASSIVE_TYPES.has(ex?.type) &&
            (typedNote && typedNote.kind !== 'exact' ? (
              <span data-typed-note={typedNote.kind} className="text-emerald-800">
                <Check className="inline w-4 h-4 me-1" />
                {typedNote.kind === 'hats' ? t.type_hats : t.type_typo}{' '}
                <bdi dir="ltr" lang="ku" className="font-black text-slate-900">
                  {typedNote.expected}
                </bdi>
                {typedNote.hats.length ? (
                  <span className="font-black text-amber-700"> ({typedNote.hats.join(' ')})</span>
                ) : null}
              </span>
            ) : (
              <span className="text-emerald-800">
                <Check className="inline w-4 h-4 me-1" />
                {t.correct}
              </span>
            ))}
          {status === 'wrong' && (
            <WrongFeedback
              ex={ex}
              value={value}
              t={t}
              speak={
                speech && (
                  <SpeakButton
                    text={speech.text}
                    letter={!!speech.letter}
                    part="answer"
                    who={answerWho(ex)}
                    label={t.listen}
                    className="ms-2"
                  />
                )
              }
            />
          )}
          {speech && status !== 'wrong' && (
            <SpeakButton
              text={speech.text}
              letter={!!speech.letter}
              part="answer"
              who={answerWho(ex)}
              label={t.listen}
              className="ms-2"
            />
          )}
        </div>
        {PASSIVE_TYPES.has(ex?.type) || status !== 'answering' ? (
          <button
            type="button"
            data-kk-continue
            onClick={handleContinue}
            className={`w-full sm:w-auto sm:min-w-[160px] px-6 py-3 rounded-xl text-white text-sm font-extrabold border-b-4 ${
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
            className="w-full sm:w-auto sm:min-w-[160px] px-6 py-3 rounded-xl bg-brand-700 hover:bg-brand-800 disabled:bg-slate-300 disabled:border-slate-400 text-white text-sm font-extrabold border-b-4 border-brand-900"
          >
            {t.check}
          </button>
        )}
        </div>
      </div>
    </div>
    </SpotCtx.Provider>
  );
}

// Tîpek di peyvê de bi rengekî din (ji bo ravekirina tîpa şaş/rast).
function MarkedLetter({ word, index, className }) {
  const w = String(word || '');
  return (
    <>
      {w.slice(0, index)}
      <span className={`rounded px-0.5 ${className}`}>{w.charAt(index)}</span>
      {w.slice(index + 1)}
    </>
  );
}

// Ravekirina bersiva şaş (wek Busuu / Babbel): bersiva rast bi wateya wê,
// bersiva şagirt bi wateya wê, cihê şaş di hevokê de û nota Rêberê.
function WrongFeedback({ ex, value, t, speak = null }) {
  const fb = wrongFeedback(ex, value);
  return (
    <div data-wrong-feedback className="text-rose-800 space-y-1.5">
      <div>
        <span>{t.wrong_prefix}</span>{' '}
        <span className="font-black">
          <bdi>{answerText(ex)}</bdi>
        </span>
        {fb?.answerGloss ? (
          <span className="font-bold text-rose-700">
            {' = '}
            <bdi>{fb.answerGloss}</bdi>
          </span>
        ) : null}
        {fb?.letter ? (
          <span className="font-bold text-rose-700">
            {' · '}
            <bdi dir="ltr" lang="ku" className="font-black">
              <MarkedLetter word={fb.letter.right} index={fb.letter.index} className="bg-emerald-100 text-emerald-800" />
            </bdi>
          </span>
        ) : null}
        {speak}
      </div>
      {fb?.mine ? (
        <div data-your-answer className="font-bold text-slate-700">
          <span>{t.your_answer}</span>{' '}
          <bdi className="font-black text-rose-700">{fb.mine.text}</bdi>
          {fb.mine.gloss ? (
            <>
              {' = '}
              <bdi>{fb.mine.gloss}</bdi>
            </>
          ) : null}
        </div>
      ) : null}
      {fb?.letter ? (
        <div data-your-answer className="font-bold text-slate-700">
          <span>{t.your_answer}</span>{' '}
          <bdi dir="ltr" lang="ku" className="font-black">
            <MarkedLetter word={fb.letter.mine} index={fb.letter.index} className="bg-rose-200 text-rose-800" />
          </bdi>
        </div>
      ) : null}
      {fb?.tokens ? (
        <div data-your-answer className="font-bold text-slate-700">
          <span>{t.your_answer}</span>{' '}
          <bdi dir="ltr" lang="ku" className="font-black">
            {fb.tokens.map((tok, i) => (
              <React.Fragment key={i}>
                {i > 0 ? fb.joiner : null}
                <span
                  data-misplaced={tok.ok ? undefined : 'true'}
                  className={tok.ok ? 'text-slate-800' : 'rounded px-0.5 bg-rose-200 text-rose-800 underline decoration-wavy'}
                >
                  {tok.text}
                </span>
              </React.Fragment>
            ))}
          </bdi>
        </div>
      ) : null}
      {fb?.tip ? (
        <details data-wrong-tip className="rounded-xl bg-white/80 border border-sun-300 px-2.5 py-1.5 text-slate-800">
          <summary className="cursor-pointer font-extrabold text-slate-900">
            <span aria-hidden>💡 </span>
            <span>{t.guide_btn}</span>
            {': '}
            <GuideText text={fb.tip.title} />
          </summary>
          <div className="pt-1 space-y-1 max-h-[30vh] overflow-y-auto text-xs sm:text-sm font-semibold leading-relaxed text-slate-700">
            {String(fb.tip.body)
              .split('\n')
              .map((line, li) => (
                <p key={li}>
                  <GuideText text={line} />
                </p>
              ))}
          </div>
        </details>
      ) : null}
    </div>
  );
}

// Encamên dersê (qedandin / dil neman) di navenda ekrana tevahî de.
function LessonCentered({ children }) {
  return (
    <div className="h-full overflow-y-auto flex">
      <div className="m-auto w-full max-w-lg p-4 sm:p-6">{children}</div>
    </div>
  );
}

// Ders li ser ekrana tevahî vedibe: serî, barika jêrîn û bişkoka peyamê
// li binê wê dimînin, rûpel li pişt wê nakişe. Derketin (X) wek berê ye.
function LessonScreen({ label, children }) {
  useLayoutEffect(() => {
    const { body } = document;
    const prevOverflow = body.style.overflow;
    body.style.overflow = 'hidden';
    body.classList.add('kk-lesson-open');
    return () => {
      body.style.overflow = prevOverflow;
      body.classList.remove('kk-lesson-open');
    };
  }, []);
  return createPortal(
    <div
      role="dialog"
      aria-modal="true"
      aria-label={label}
      data-lesson-screen
      className="fixed inset-0 z-[60] bg-white text-slate-900"
    >
      {children}
    </div>,
    document.body
  );
}

// ---------- Dirêjahiya ekranê ----------
// Li ser komputer û tableta li ber (≥ 1024 px, wek `lg` ya Tailwind) rê
// li navê û panela alî li kêlekê ye (wek Duolingo). Li ser telefonê tiştek naguhere.
export const WIDE_QUERY = '(min-width: 1024px)';
function useWideLayout() {
  const read = () =>
    typeof window !== 'undefined' && typeof window.matchMedia === 'function'
      ? window.matchMedia(WIDE_QUERY).matches
      : false;
  const [wide, setWide] = useState(read);
  useEffect(() => {
    if (typeof window === 'undefined' || typeof window.matchMedia !== 'function') return undefined;
    const mq = window.matchMedia(WIDE_QUERY);
    const on = () => setWide(mq.matches);
    on();
    if (mq.addEventListener) mq.addEventListener('change', on);
    else if (mq.addListener) mq.addListener(on);
    return () => {
      if (mq.removeEventListener) mq.removeEventListener('change', on);
      else if (mq.removeListener) mq.removeListener(on);
    };
  }, []);
  return wide;
}

// ---------- Armanca rojane ----------
// Xeleka pêşveçûnê (wek Duolingo): XP ya îro li hember armancê.
function GoalRing({ value, goal, size = 64 }) {
  const r = (size - 10) / 2;
  const c = 2 * Math.PI * r;
  const pct = goal ? Math.min(1, value / goal) : 0;
  const met = goal && value >= goal;
  return (
    <svg width={size} height={size} viewBox={`0 0 ${size} ${size}`} aria-hidden className="shrink-0">
      <circle cx={size / 2} cy={size / 2} r={r} fill="none" strokeWidth="8" className="stroke-slate-100" />
      <circle
        cx={size / 2}
        cy={size / 2}
        r={r}
        fill="none"
        strokeWidth="8"
        strokeLinecap="round"
        strokeDasharray={c}
        strokeDashoffset={c * (1 - pct)}
        transform={`rotate(-90 ${size / 2} ${size / 2})`}
        className={`transition-all duration-700 ${met ? 'stroke-sun-400' : 'stroke-brand-600'}`}
      />
      <text
        x="50%"
        y="50%"
        dominantBaseline="central"
        textAnchor="middle"
        className="fill-slate-900"
        style={{ fontSize: met ? 22 : 13, fontWeight: 900 }}
      >
        {met ? '✓' : `${Math.round(pct * 100)}%`}
      </text>
    </svg>
  );
}

// Li ser ekrana dawiya dersê: XP ya îro piştî vê dersê.
function DailyGoalLine({ before, gain, goal, t }) {
  const after = before + gain;
  const met = after >= goal;
  const justMet = met && before < goal;
  return (
    <div
      data-daily-line
      className={`mx-auto max-w-xs rounded-xl border px-3 py-2 text-sm font-extrabold ${
        met ? 'bg-sun-50 border-sun-300 text-slate-900' : 'bg-white border-slate-200 text-slate-700'
      }`}
    >
      🎯 {t.goal_title}: <bdi>{after} / {goal} XP</bdi>
      {justMet && <div className="text-brand-700">{t.goal_done}</div>}
    </div>
  );
}

function GoalPicker({ current, t, onPick, compact = false }) {
  return (
    <div
      className={`grid grid-cols-2 gap-2 ${compact ? '' : 'sm:grid-cols-4'}`}
      role="radiogroup"
      aria-label={t.goal_pick}
    >
      {DAILY_GOALS.map((g) => {
        const selected = current === g.xp;
        return (
          <button
            key={g.id}
            type="button"
            role="radio"
            aria-checked={selected}
            data-goal={g.xp}
            onClick={() => onPick(g.xp)}
            className={`rounded-xl border-2 px-3 py-2.5 text-start transition ${
              selected
                ? 'border-brand-600 bg-brand-50'
                : 'border-slate-200 bg-white hover:border-brand-300 hover:bg-brand-50/40'
            }`}
          >
            <div className="text-sm font-black text-slate-900">{t[`goal_${g.id}`]}</div>
            <div className="text-xs font-extrabold text-brand-700">
              <bdi>{g.xp} XP</bdi>
            </div>
            <div className="text-[11px] font-bold text-slate-500">{fillText(t.goal_minutes, { n: g.minutes })}</div>
          </button>
        );
      })}
    </div>
  );
}

function DailyGoalCard({ progress, today, t, onPick, compact = false }) {
  const goal = dailyGoal(progress);
  const [editing, setEditing] = useState(false);
  const todayXp = dailyXp(progress, today);
  const dayNames = String(t.week_days || '').split(',');
  const days = lastDays(today, 7);

  if (!goal || editing) {
    return (
      <div data-daily-goal="pick" className="rounded-2xl border-2 border-brand-200 bg-brand-50/50 p-4 sm:p-5 space-y-3">
        <div className="flex items-start gap-3">
          <div className="text-3xl leading-none" aria-hidden>🎯</div>
          <div className="min-w-0">
            <div className="text-lg font-black text-slate-900">{t.goal_pick}</div>
            <div className="text-xs font-bold text-slate-600">{t.goal_hint}</div>
          </div>
        </div>
        <GoalPicker
          current={goal}
          t={t}
          compact={compact}
          onPick={(xp) => {
            onPick(xp);
            setEditing(false);
          }}
        />
      </div>
    );
  }

  const met = todayXp >= goal;
  return (
    <div
      data-daily-goal="ring"
      className={`rounded-2xl border-2 p-4 flex flex-wrap items-center gap-4 ${
        compact ? 'relative' : 'sm:p-5'
      } ${met ? 'border-sun-300 bg-sun-50' : 'border-slate-200 bg-white'}`}
    >
      <GoalRing value={todayXp} goal={goal} />
      <div className={`flex-1 space-y-0.5 ${compact ? 'min-w-0 pe-16' : 'min-w-[9rem]'}`}>
        <div className="text-xs font-extrabold uppercase tracking-wider text-slate-500">{t.goal_title}</div>
        <div className="text-lg font-black text-slate-900 whitespace-nowrap" data-daily-xp>
          <bdi>{todayXp} / {goal} XP</bdi>
        </div>
        <div className={`text-sm font-extrabold ${met ? 'text-brand-700' : 'text-slate-600'}`}>
          {met ? t.goal_done : fillText(t.goal_left, { n: goal - todayXp })}
        </div>
      </div>
      <div
        className={`order-last w-full flex items-end justify-between gap-1.5 ${
          compact ? '' : 'sm:order-none sm:w-auto sm:justify-start'
        }`}
        data-daily-week
      >
        {days.map((d) => {
          const xp = dailyXp(progress, d);
          const dayMet = xp >= goal;
          const isToday = d === today;
          const name = dayNames[weekdayIndex(d)] || '';
          return (
            <div key={d} className="flex flex-col items-center gap-1" title={`${name}: ${xp} XP`}>
              <span
                className={`w-7 h-7 rounded-full flex items-center justify-center text-[11px] font-black border-2 ${
                  dayMet
                    ? 'bg-sun-400 border-sun-500 text-ink'
                    : xp > 0
                    ? 'bg-brand-100 border-brand-300 text-brand-800'
                    : 'bg-slate-50 border-slate-200 text-slate-300'
                } ${isToday ? 'ring-2 ring-brand-600 ring-offset-1' : ''}`}
                aria-label={`${name}: ${xp} XP`}
              >
                {dayMet ? '✓' : ''}
              </span>
              <span className={`text-[10px] font-extrabold ${isToday ? 'text-brand-700' : 'text-slate-500'}`}>
                {name}
              </span>
            </div>
          );
        })}
      </div>
      <button
        type="button"
        onClick={() => setEditing(true)}
        className={`px-3 py-2 rounded-xl bg-white hover:bg-slate-50 border border-slate-200 text-xs font-extrabold text-slate-700 ${
          compact ? 'absolute top-3 end-3' : ''
        }`}
      >
        {t.goal_change}
      </button>
    </div>
  );
}

// ---------- Rê ----------
const NODE_OFFSETS = [0, 56, 84, 56, 0, -56, -84, -56];

function UnitWords({ unit }) {
  if (unit.words.some((w) => w.letter)) {
    return (
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-2">
        {unit.words.map((w) => (
          <div key={w.id} className="p-2.5 rounded-xl bg-white border border-slate-200 flex gap-2.5 items-center">
            <div
              dir="ltr"
              className="w-10 h-10 shrink-0 rounded-xl bg-brand-700 text-white flex items-center justify-center text-lg font-black"
            >
              {w.letter}
              <span className="text-sm opacity-80">{w.letter.toLowerCase()}</span>
            </div>
            {w.image && (
              <img src={w.image} alt="" className="w-10 h-10 object-contain shrink-0" loading="lazy" />
            )}
            <div className="min-w-0">
              <div className="text-sm font-black text-slate-900 truncate">
                <bdi>
                  <LetterWord word={w.ku} index={w.letterIndex} />
                </bdi>
              </div>
              {w.meaning && (
                <div className="text-xs font-bold text-slate-500 truncate">
                  <bdi>{w.meaning}</bdi>
                </div>
              )}
            </div>
          </div>
        ))}
      </div>
    );
  }
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
      {unit.words.map((w) => (
        <div key={w.id} className="p-3 rounded-xl bg-white border border-slate-200 flex gap-3 items-start">
          <div
            className={`${w.picture ? 'w-10 h-10 shrink-0 rounded-xl overflow-hidden flex items-center justify-center' : ''} text-2xl leading-none`}
            aria-hidden
          >
            <Pic src={w.picture} icon={w.icon} />
          </div>
          <div>
            <div className="text-base font-black text-slate-900">
              <bdi>{w.ku}</bdi>{' '}
              <span className="text-slate-500 font-bold">
                = <bdi>{w.meaning}</bdi>
              </span>
            </div>
            {w.note && <div className="text-xs text-slate-600">{w.note}</div>}
          </div>
        </div>
      ))}
    </div>
  );
}

// Nivîsa rêberê: [ ] = Kurmancî (bi rengê kesk, ji çepê ber bi rastê).
function GuideText({ text }) {
  const parts = String(text || '').split(/\[([^\]]+)\]/);
  return (
    <>
      {parts.map((part, i) =>
        i % 2 === 1 ? (
          <bdi key={i} dir="ltr" lang="ku" className="font-black text-brand-700">
            {part}
          </bdi>
        ) : (
          <span key={i}>{part}</span>
        )
      )}
    </>
  );
}

// Rêbera yekîneyê (wek "Guidebook"): notên kurt ên rêzimanê bi mînakan.
function UnitGuide({ unit, t }) {
  return (
    <section
      aria-label={t.guide_title}
      className="rounded-2xl border-2 border-sun-300 bg-sun-50 p-3 sm:p-4 space-y-3"
    >
      <h3 className="text-base font-black text-slate-900 flex items-center gap-2">
        <span aria-hidden>💡</span> {t.guide_title}
      </h3>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
        {unit.guide.map((tip, i) => (
          <article key={tip.id} className="rounded-xl bg-white border border-sand p-3 sm:p-4 space-y-2">
            <h4 className="text-sm sm:text-base font-black text-slate-900 flex gap-2 items-start">
              <span
                className="shrink-0 w-6 h-6 rounded-full bg-brand-700 text-white text-xs font-black flex items-center justify-center"
                aria-hidden
              >
                {i + 1}
              </span>
              <span>
                <GuideText text={tip.title} />
              </span>
            </h4>
            <div className="space-y-1.5 text-sm leading-relaxed text-slate-700">
              {tip.body.split('\n').map((line, li) => (
                <p key={li}>
                  <GuideText text={line} />
                </p>
              ))}
            </div>
            {tip.examples.length > 0 && (
              <ul className="space-y-1.5 pt-1">
                {tip.examples.map((ex, ei) => (
                  <li key={ei} className="flex gap-2.5 items-start rounded-lg bg-cream px-2.5 py-1.5">
                    {ex.letter && (
                      <span
                        dir="ltr"
                        className="w-8 h-8 shrink-0 rounded-lg bg-brand-700 text-white flex items-center justify-center text-sm font-black"
                        aria-hidden
                      >
                        {ex.letter}
                        {ex.letter.toLowerCase()}
                      </span>
                    )}
                    <div className="min-w-0 self-center">
                      <div className="text-sm font-black text-slate-900">
                        <bdi dir="ltr" lang="ku">
                          <LetterWord word={ex.ku} index={ex.letterIndex} />
                        </bdi>
                        {ex.gloss && (
                          <span className="font-bold text-slate-600">
                            {' '}
                            · <bdi>{ex.gloss}</bdi>
                          </span>
                        )}
                      </div>
                      {ex.note && <div className="text-xs text-slate-600">{ex.note}</div>}
                    </div>
                  </li>
                ))}
              </ul>
            )}
          </article>
        ))}
      </div>
    </section>
  );
}

// Posterê alfabeyê: berî dersa yekem a yekîneyê tevahî tê nîşandan.
// Bi tikandinê mezin dibe (li ser telefonê dikare were kişandin û mezinkirin).
function UnitPoster({ poster, t, canStart, onStart }) {
  const [open, setOpen] = useState(false);
  useEffect(() => {
    if (!open) return undefined;
    const onKey = (e) => {
      if (e.key === 'Escape') setOpen(false);
    };
    window.addEventListener('keydown', onKey);
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      window.removeEventListener('keydown', onKey);
      document.body.style.overflow = prev;
    };
  }, [open]);
  // Posterê bi awayekî biçûk di nav rê de: wêneyekî piçûk, nivîs û bişkok li kêlekê
  // (Seyit Ahmet 2026-12-26: "gömülü bir hale getirebilir miyiz? böyle estetik durmuyor").
  return (
    <div
      data-unit-poster
      className="flex items-center gap-3 sm:gap-4 rounded-2xl border border-brand-100 bg-brand-50/60 p-3"
    >
      <button
        type="button"
        onClick={() => setOpen(true)}
        className="shrink-0 w-16 sm:w-20 rounded-xl overflow-hidden border border-white shadow-sm hover:shadow-md transition focus:outline-none focus-visible:ring-4 focus-visible:ring-brand-200"
        aria-label={t.poster_zoom}
      >
        <img
          src={poster.src}
          width={poster.width}
          height={poster.height}
          alt="Alfabeya Kurdî"
          lang="ku"
          className="block w-full h-auto"
          loading="lazy"
          decoding="async"
        />
      </button>
      <div className="min-w-0 flex-1 space-y-1.5">
        {t.poster_intro && (
          <p className="text-xs sm:text-sm font-bold text-slate-700 leading-snug">{t.poster_intro}</p>
        )}
        <div className="flex flex-wrap items-center gap-x-3 gap-y-2">
          <button
            type="button"
            onClick={() => setOpen(true)}
            className="text-xs font-extrabold text-brand-700 hover:underline"
          >
            🔍 {t.poster_zoom}
          </button>
          {canStart && (
            <button
              type="button"
              onClick={onStart}
              className="px-3 py-1.5 rounded-xl bg-brand-600 hover:bg-brand-700 border-b-2 border-brand-800 text-white text-xs font-black"
            >
              {t.poster_start}
            </button>
          )}
        </div>
      </div>
      {open && (
        <div
          className="fixed inset-0 z-[100] bg-slate-900/90 overflow-auto"
          role="dialog"
          aria-modal="true"
          aria-label="Alfabeya Kurdî"
          onClick={() => setOpen(false)}
        >
          <button
            type="button"
            onClick={() => setOpen(false)}
            className="fixed top-3 right-3 rtl:right-auto rtl:left-3 z-10 flex items-center gap-1 px-3 py-2 rounded-xl bg-white text-slate-900 text-sm font-black shadow"
          >
            <X className="w-4 h-4" /> {t.poster_close}
          </button>
          <div className="min-h-full p-3 pt-16">
            <img
              src={poster.full}
              alt="Alfabeya Kurdî"
              lang="ku"
              onClick={(e) => e.stopPropagation()}
              className="block mx-auto w-[180vw] max-w-[1792px] sm:w-auto sm:max-w-full h-auto rounded-xl"
            />
          </div>
        </div>
      )}
    </div>
  );
}

// ---------- Pêşbirk (lîstika lezê ya Qadê) ----------
// Wek "Match Madness" ya Duolingo û dubarekirina lez a Memrise: dem diherike,
// bersiva rast xal û çirke zêde dike, ya şaş çirke dibe; dawiyê rekor û peyvên şaş.
function RaceGame({ unit, title, lang, best, t, onExit, onFinish }) {
  const R = useMemo(() => raceText(lang), [lang]);
  const questions = useMemo(() => raceQuestions(unit, lang), [unit, lang]);
  const deckRef = useRef(null);
  const [phase, setPhase] = useState('intro'); // intro | count | play | done
  const [count, setCount] = useState(3);
  const [game, setGame] = useState(raceStart);
  const [q, setQ] = useState(null);
  const [picked, setPicked] = useState(null);
  const [missed, setMissed] = useState([]);
  const [flash, setFlash] = useState(0);
  const [result, setResult] = useState(null);
  const [asked, setAsked] = useState(0);
  const bestAtStart = useRef(best);
  const pausedRef = useRef(false);
  const doneRef = useRef(false);
  const gameRef = useRef(game);
  gameRef.current = game;

  const begin = () => {
    deckRef.current = createRaceDeck(questions);
    bestAtStart.current = best;
    doneRef.current = false;
    pausedRef.current = false;
    setGame(raceStart());
    setMissed([]);
    setPicked(null);
    setResult(null);
    setQ(deckRef.current());
    setAsked(1);
    setCount(3);
    setPhase('count');
  };

  // 3-2-1
  useEffect(() => {
    if (phase !== 'count') return undefined;
    if (count <= 0) {
      setPhase('play');
      return undefined;
    }
    const id = setTimeout(() => setCount((c) => c - 1), 650);
    return () => clearTimeout(id);
  }, [phase, count]);

  // reason: 'time' (dem qediya) an 'words' (hemû peyv hatin pirsîn).
  const finish = (reason = 'time') => {
    if (doneRef.current) return;
    doneRef.current = true;
    const g = gameRef.current;
    const xp = raceXp(g.right);
    const res = { reason, score: g.score, right: g.right, wrong: g.wrong, xp, record: g.score > bestAtStart.current && g.score > 0 };
    setResult(res);
    setPhase('done');
    onFinish({ score: g.score, right: g.right, xp });
  };

  // Dem: her 100 ms; dema bersiv tê nîşandan an rûpel veşartî ye radiweste.
  useEffect(() => {
    if (phase !== 'play') return undefined;
    let last = performance.now();
    const id = setInterval(() => {
      const nowTs = performance.now();
      const dt = nowTs - last;
      last = nowTs;
      if (pausedRef.current || (typeof document !== 'undefined' && document.hidden)) return;
      const left = gameRef.current.remaining - dt;
      if (left <= 0) {
        gameRef.current = { ...gameRef.current, remaining: 0 };
        setGame(gameRef.current);
        clearInterval(id);
        finish('time');
        return;
      }
      setGame((g) => ({ ...g, remaining: left }));
    }, 100);
    return () => clearInterval(id);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [phase]);

  const pick = (opt) => {
    if (phase !== 'play' || picked != null || !q) return;
    const ok = opt === q.answer;
    pausedRef.current = true;
    setPicked(opt);
    const next = applyRaceAnswer(gameRef.current, ok);
    gameRef.current = next;
    setGame(next);
    if (ok) setFlash((f) => f + 1);
    else
      setMissed((list) =>
        list.some((m) => m.key === q.key && m.kind === q.kind)
          ? list
          : [...list, { key: q.key, kind: q.kind, text: q.text, picture: q.picture, masked: q.masked, answer: q.answer }]
      );
    setTimeout(() => {
      pausedRef.current = false;
      setPicked(null);
      if (gameRef.current.remaining <= 0) {
        finish('time');
        return;
      }
      const nextQ = deckRef.current();
      if (!nextQ) {
        finish('words');
        return;
      }
      setQ(nextQ);
      setAsked((n) => n + 1);
    }, ok ? 260 : 950);
  };

  // Klavye: 1–4 bersiv, Enter dest pê dike / dîsa dilîze.
  const keyRef = useRef(null);
  keyRef.current = { phase, q, pick, begin };
  useEffect(() => {
    const onKey = (e) => {
      const cur = keyRef.current;
      if (e.target && /INPUT|TEXTAREA/.test(e.target.tagName)) return;
      if (cur.phase === 'play' && cur.q) {
        const n = Number(e.key);
        if (n >= 1 && n <= cur.q.options.length) {
          e.preventDefault();
          cur.pick(cur.q.options[n - 1]);
        }
      } else if ((cur.phase === 'intro' || cur.phase === 'done') && e.key === 'Enter') {
        e.preventDefault();
        cur.begin();
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);

  const secs = Math.ceil(game.remaining / 1000);
  const pct = Math.max(0, Math.min(100, (game.remaining / RACE_START_MS) * 100));
  const barColor = game.remaining > 15000 ? 'bg-emerald-500' : game.remaining > 7000 ? 'bg-sun-400' : 'bg-rose-500';
  const letters = q && q.kind === 'letter';

  return (
    <div className="h-full flex flex-col" data-race-game>
      <div className="shrink-0 bg-white">
        <div className="max-w-2xl mx-auto w-full px-3 sm:px-6 pt-3 sm:pt-5 pb-2 flex items-center gap-3">
          <button
            type="button"
            onClick={onExit}
            title={t.exit}
            aria-label={t.exit}
            className="p-2 rounded-xl hover:bg-slate-100 text-slate-500"
          >
            <X className="w-5 h-5" />
          </button>
          <div
            className="flex-1 h-3 rounded-full bg-slate-100 overflow-hidden"
            role="timer"
            aria-label={`${R.time}: ${secs}`}
          >
            <div className={`h-full ${barColor} rounded-full transition-[width] duration-100 ease-linear`} style={{ width: `${pct}%` }} />
          </div>
          <span data-race-time className={`w-9 text-end text-sm font-black tabular-nums ${game.remaining <= 7000 && phase === 'play' ? 'text-rose-600' : 'text-slate-600'}`}>
            {secs}
          </span>
          {phase !== 'intro' && deckRef.current && deckRef.current.total > 0 && (
            <span data-race-progress dir="ltr" className="text-xs font-black text-slate-500 tabular-nums">
              {Math.min(asked, deckRef.current.total)}/{deckRef.current.total}
            </span>
          )}
          <span data-race-score className="min-w-[3rem] text-end text-sm font-black text-brand-700 tabular-nums">
            ⭐ {game.score}
          </span>
        </div>
      </div>

      <div className="flex-1 overflow-y-auto">
        <div className="max-w-2xl mx-auto w-full px-4 sm:px-6 py-4 sm:py-8 space-y-6">
          {phase === 'intro' && (
            <div className="text-center space-y-5 pt-4" data-race-intro>
              <div className="mx-auto w-20 h-20 rounded-3xl bg-sun-400 text-4xl grid place-items-center shadow-sm" aria-hidden>
                ⏱️
              </div>
              <div className="space-y-1">
                <h2 className="text-2xl sm:text-3xl font-black text-brand-800" lang="ku">Pêşbirk</h2>
                <p className="text-sm font-bold text-slate-500"><bdi>{title}</bdi></p>
              </div>
              <p className="text-base font-bold text-slate-700 max-w-md mx-auto">{R.rules}</p>
              <p className="text-sm font-extrabold text-slate-500">
                {best > 0 ? R.best_n.replace('{n}', String(best)) : R.no_best}
              </p>
              <button
                type="button"
                data-race-start
                onClick={begin}
                disabled={!questions.length}
                className="px-8 py-3.5 rounded-2xl bg-brand-700 hover:bg-brand-800 text-white text-base font-black border-b-4 border-brand-900 disabled:opacity-40"
              >
                {R.start}
              </button>
            </div>
          )}

          {phase === 'count' && (
            <div className="text-center pt-16 space-y-3" data-race-count>
              <p className="text-sm font-extrabold text-slate-500">{R.ready}</p>
              <div key={count} className="text-7xl font-black text-brand-700 animate-pulse">{count > 0 ? count : '🚀'}</div>
            </div>
          )}

          {phase === 'play' && q && (
            <div className="space-y-5" data-race-question={q.kind}>
              <div className="flex items-center justify-between gap-2 min-h-[1.75rem]">
                <h3 className="text-lg sm:text-xl font-black text-slate-900">{q.prompt}</h3>
                {game.streak >= RACE_STREAK_FROM && (
                  <span data-race-streak className="shrink-0 rounded-full bg-sun-100 text-sun-800 px-2.5 py-0.5 text-sm font-black">
                    🔥 ×{game.streak}
                  </span>
                )}
              </div>
              {q.picture ? <PictureCard src={q.picture} big /> : null}
              {letters && (
                <div dir="ltr" className="text-center text-3xl sm:text-4xl font-black text-slate-900 tracking-wide">
                  {q.masked[0]}
                  <span className="inline-block min-w-[1.4em] mx-0.5 px-1 rounded-lg border-b-4 text-slate-400 border-slate-400 bg-slate-100">
                    {picked ? (q.masked[0] ? q.answer.toLowerCase() : q.answer) : '?'}
                  </span>
                  {q.masked[1]}
                </div>
              )}
              {!q.picture && q.text && (
                <div className="flex justify-center">
                  <div className="relative px-6 py-5 rounded-3xl bg-white border-2 border-slate-200 border-b-4 text-2xl sm:text-3xl font-black text-slate-900 text-center">
                    <bdi>{q.text}</bdi>
                    {flash > 0 && picked === q.answer && (
                      <span key={flash} className="absolute -top-3 -end-3 rounded-full bg-emerald-500 text-white text-xs font-black px-2 py-0.5">
                        +{game.last}
                      </span>
                    )}
                  </div>
                </div>
              )}
              <div className={letters ? 'grid grid-cols-3 gap-2.5' : 'grid grid-cols-1 sm:grid-cols-2 gap-2.5'}>
                {q.options.map((opt, i) => {
                  const isAnswer = opt === q.answer;
                  const look =
                    picked == null
                      ? 'bg-white border-slate-200 hover:border-brand-300 hover:bg-brand-50 text-slate-900'
                      : isAnswer
                        ? 'bg-emerald-50 border-emerald-400 text-emerald-800'
                        : opt === picked
                          ? 'bg-rose-50 border-rose-400 text-rose-700'
                          : 'bg-white border-slate-200 text-slate-400';
                  return (
                    <button
                      key={`${q.key}-${opt}`}
                      type="button"
                      data-kbd
                      data-race-option
                      data-correct={isAnswer ? 'true' : undefined}
                      onClick={() => pick(opt)}
                      className={`relative px-4 py-3.5 rounded-2xl border-2 border-b-4 font-extrabold transition ${look} ${
                        letters ? 'text-center text-2xl' : 'text-start text-base'
                      }`}
                    >
                      {i < 9 ? <KbdHint n={i + 1} corner={letters} /> : null}
                      <bdi>{opt}</bdi>
                    </button>
                  );
                })}
              </div>
            </div>
          )}

          {phase === 'done' && result && (
            <div className="space-y-6 text-center pt-2" data-race-result>
              <div className="space-y-1">
                <h2 data-race-over className="text-2xl sm:text-3xl font-black text-brand-800">{R.game_over}</h2>
                <p data-race-end={result.reason} className="text-base font-extrabold text-slate-600">
                  {result.reason === 'words' ? R.all_done : R.time_up}
                </p>
                <div className="text-6xl font-black text-brand-700 tabular-nums" data-race-final>{result.score}</div>
                <p className="text-sm font-bold text-slate-500">{R.score}</p>
              </div>
              {result.record ? (
                <p data-race-record className="inline-block rounded-full bg-sun-100 text-sun-800 px-4 py-1.5 text-sm font-black">
                  🏆 {R.new_best}
                </p>
              ) : (
                <p className="text-sm font-extrabold text-slate-500">
                  {bestAtStart.current > 0 ? R.best_n.replace('{n}', String(bestAtStart.current)) : R.no_best}
                </p>
              )}
              <div className="flex justify-center gap-2 flex-wrap text-sm font-black">
                <span className="rounded-xl bg-emerald-50 text-emerald-700 px-3 py-1.5">✓ {R.correct_n.replace('{n}', String(result.right))}</span>
                <span className="rounded-xl bg-rose-50 text-rose-700 px-3 py-1.5">✗ {R.wrong_n.replace('{n}', String(result.wrong))}</span>
                {result.xp > 0 && <span className="rounded-xl bg-sun-50 text-sun-800 px-3 py-1.5">+{result.xp} XP</span>}
              </div>
              {missed.length > 0 && (
                <div className="text-start rtl:text-right rounded-2xl border border-slate-200 bg-slate-50 p-4 space-y-2" data-race-missed>
                  <p className="text-xs font-black uppercase tracking-wide text-slate-500">{R.missed}</p>
                  <ul className="space-y-1.5">
                    {missed.slice(0, 8).map((m) => (
                      <li key={`${m.kind}-${m.key}`} className="flex items-center gap-2 text-sm font-bold text-slate-800">
                        {m.picture ? (
                          <img src={m.picture} alt="" className="w-8 h-8 rounded-lg object-contain bg-white border border-slate-200" />
                        ) : null}
                        {m.text ? <bdi className="text-slate-500">{m.text}</bdi> : null}
                        {m.masked ? <bdi className="text-slate-500">{m.masked[0]}_{m.masked[1]}</bdi> : null}
                        <span aria-hidden className="text-slate-400">→</span>
                        <bdi className="font-black text-emerald-700">{m.answer}</bdi>
                      </li>
                    ))}
                  </ul>
                </div>
              )}
              <div className="flex flex-col sm:flex-row gap-2 justify-center">
                <button
                  type="button"
                  data-race-again
                  onClick={begin}
                  className="px-8 py-3.5 rounded-2xl bg-brand-700 hover:bg-brand-800 text-white text-base font-black border-b-4 border-brand-900"
                >
                  {R.again}
                </button>
                <button
                  type="button"
                  data-race-back
                  onClick={onExit}
                  className="px-8 py-3.5 rounded-2xl bg-white hover:bg-slate-50 text-brand-800 text-base font-black border-2 border-b-4 border-slate-200"
                >
                  {R.back}
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

// ---------- Xwendin (nivîsa dawiya unîteyê) ----------
// Wek rûpelên "xwendin û fêmkirin": li milê çepê nivîs (li ser telefonê li jor), li ser
// her peyvê wate; li milê rastê pirs yek bi yek, piştî her bersivê ravekirin; dawiyê encam û XP.
function ReadGame({ unit, title, lang, best, t, onExit, onFinish, onGuide }) {
  const R = useMemo(() => readText(lang), [lang]);
  const [i18n, setI18n] = useState(null);
  useEffect(() => {
    let alive = true;
    loadReadI18n().then((m) => {
      if (alive) setI18n(m);
    });
    return () => {
      alive = false;
    };
  }, []);
  const story = useMemo(() => localizeStory(unit.id, lang, i18n), [unit.id, lang, i18n]);
  const [sel, setSel] = useState(null); // { i, ku, meaning }
  const [showTr, setShowTr] = useState(false);
  const [showWords, setShowWords] = useState(false);
  const [qi, setQi] = useState(0);
  const [picked, setPicked] = useState(null);
  const [checked, setChecked] = useState(false);
  const [right, setRight] = useState(0);
  const [done, setDone] = useState(null);
  const bestAtStart = useRef(best);
  if (!story) {
    return (
      <div className="max-w-6xl mx-auto px-3 sm:px-6 py-16 text-center text-slate-400 font-black" data-read-loading>
        <span className="text-4xl" aria-hidden>📖</span>
      </div>
    );
  }
  const qs = story.questions;
  const q = qs[qi];
  const isRight = checked && picked === q.answer;

  const check = () => {
    if (picked == null || checked) return;
    setChecked(true);
    if (picked === q.answer) setRight((r) => r + 1);
  };
  const next = () => {
    if (qi + 1 < qs.length) {
      setQi(qi + 1);
      setPicked(null);
      setChecked(false);
      return;
    }
    const xp = readXp(right);
    const res = { right, n: qs.length, xp, record: right > bestAtStart.current && right > 0 };
    setDone(res);
    onFinish({ right, n: qs.length, xp });
  };
  const again = () => {
    bestAtStart.current = Math.max(bestAtStart.current, done ? done.right : 0);
    setQi(0);
    setPicked(null);
    setChecked(false);
    setRight(0);
    setDone(null);
    setSel(null);
    if (typeof window !== 'undefined') window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="max-w-6xl mx-auto px-3 sm:px-6 py-4 space-y-4" data-read-game={unit.id}>
      <div className="flex items-center gap-3">
        <button
          type="button"
          onClick={onExit}
          aria-label={R.back}
          title={R.back}
          className="shrink-0 w-10 h-10 rounded-xl bg-white border-2 border-slate-200 text-slate-600 hover:bg-slate-50 grid place-items-center"
        >
          <X className="w-5 h-5" />
        </button>
        <div className="min-w-0">
          <p className="text-xs font-extrabold uppercase tracking-wide text-slate-500">
            <span lang="ku">Qad · Xwendin</span> · <bdi>{title}</bdi>
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 items-start">
        <section
          data-read-text
          className="rounded-3xl bg-white border-2 border-sun-200 p-4 sm:p-6 space-y-4 lg:sticky lg:top-4"
        >
          <div className="flex items-start justify-between gap-3">
            <div className="min-w-0">
              <p className="text-xs font-black uppercase tracking-wide text-sun-700">{R.read_first}</p>
              <h2 className="text-xl sm:text-2xl font-black text-brand-800 leading-tight" lang="ku" dir="ltr">
                {story.title}
              </h2>
              {story.subtitle && lang !== 'KU' ? (
                <p className="text-sm font-bold text-slate-500">
                  <bdi>{story.subtitle}</bdi>
                </p>
              ) : null}
            </div>
            <SpeakButton text={story.ku} spot={`qad.read.${unit.id}`} part="text" label={R.read_first} />
          </div>
          <p className="text-xs font-bold text-slate-500">{R.tap_hint}</p>
          <p
            data-read-body
            lang="ku"
            dir="ltr"
            className="text-lg sm:text-xl leading-[2.1rem] sm:leading-[2.4rem] text-slate-900 text-left"
          >
            {story.parts.map((p, i) =>
              p.w ? (
                <button
                  key={i}
                  type="button"
                  data-read-word={p.w}
                  onClick={() => setSel(sel && sel.i === i ? null : { i, ku: p.w, meaning: story.meaning(p.w) })}
                  className={`rounded-md px-0.5 -mx-0.5 transition underline decoration-dotted decoration-sun-300 underline-offset-[6px] ${
                    sel && sel.i === i ? 'bg-sun-200 text-brand-900 decoration-transparent' : 'hover:bg-sun-50'
                  }`}
                >
                  {p.w}
                </button>
              ) : (
                <span key={i}>{p.s}</span>
              )
            )}
          </p>
          <div
            data-read-meaning
            aria-live="polite"
            className={`rounded-2xl px-4 py-3 text-sm font-bold min-h-[3rem] flex items-center gap-2 ${
              sel ? 'bg-brand-700 text-white' : 'bg-slate-50 text-slate-400 border border-dashed border-slate-200'
            }`}
          >
            {sel ? (
              <>
                <bdi lang="ku" dir="ltr" className="font-black">{sel.ku}</bdi>
                <span aria-hidden>·</span>
                <bdi>{sel.meaning || '—'}</bdi>
              </>
            ) : (
              <span>{R.tap_hint}</span>
            )}
          </div>
          <div className="flex flex-wrap gap-2">
            <button
              type="button"
              data-read-toggle="tr"
              aria-expanded={showTr}
              onClick={() => setShowTr((v) => !v)}
              className="px-3 py-2 rounded-xl border-2 border-b-4 border-slate-200 bg-white text-sm font-black text-brand-800 hover:bg-slate-50"
            >
              {showTr ? R.hide_tr : R.show_tr}
            </button>
            <button
              type="button"
              data-read-toggle="words"
              aria-expanded={showWords}
              onClick={() => setShowWords((v) => !v)}
              className="px-3 py-2 rounded-xl border-2 border-b-4 border-slate-200 bg-white text-sm font-black text-brand-800 hover:bg-slate-50"
            >
              {R.words}
            </button>
            {onGuide ? (
              <button
                type="button"
                data-read-guide
                onClick={onGuide}
                className="px-3 py-2 rounded-xl border-2 border-b-4 border-sun-200 bg-sun-50 text-sm font-black text-sun-800 hover:bg-sun-100"
              >
                💡 {R.guide}
              </button>
            ) : null}
          </div>
          {showTr && (
            <p data-read-translation className="rounded-2xl bg-cream border border-sand p-4 text-sm sm:text-base leading-relaxed text-slate-700">
              <bdi>{story.translation}</bdi>
            </p>
          )}
          {showWords && (
            <ul data-read-words className="rounded-2xl bg-cream border border-sand p-3 grid grid-cols-1 sm:grid-cols-2 gap-x-4 gap-y-1 text-sm">
              {story.words.map((w) => (
                <li key={w.ku} className="flex gap-2 min-w-0">
                  <bdi lang="ku" dir="ltr" className="font-black text-brand-800 shrink-0">{w.ku}</bdi>
                  <span className="text-slate-600 min-w-0">
                    <bdi>{w.meaning}</bdi>
                  </span>
                </li>
              ))}
            </ul>
          )}
        </section>

        <section data-read-questions className="rounded-3xl bg-white border-2 border-slate-200 p-4 sm:p-6 space-y-4">
          {!done ? (
            <>
              <div className="space-y-2">
                <div className="flex items-center justify-between gap-2">
                  <p className="text-xs font-black uppercase tracking-wide text-slate-500">{R.questions}</p>
                  <p className="text-xs font-black text-slate-500" data-read-step>
                    {R.q_of.replace('{i}', String(qi + 1)).replace('{n}', String(qs.length))}
                  </p>
                </div>
                <div className="h-2.5 rounded-full bg-slate-100 overflow-hidden">
                  <div
                    className="h-full bg-brand-600 rounded-full transition-all"
                    style={{ width: `${((qi + (checked ? 1 : 0)) / qs.length) * 100}%` }}
                  />
                </div>
              </div>
              <h3 className="text-lg font-black text-slate-900 leading-snug" data-read-prompt>
                <GuideText text={q.prompt} />
              </h3>
              <div className="grid gap-2" role="radiogroup">
                {q.options.map((opt, oi) => {
                  const chosen = picked === oi;
                  const look = checked
                    ? oi === q.answer
                      ? 'bg-emerald-50 border-emerald-400 text-emerald-800'
                      : chosen
                        ? 'bg-rose-50 border-rose-400 text-rose-800'
                        : 'bg-white border-slate-200 text-slate-400'
                    : chosen
                      ? 'bg-sky-50 border-sky-400 text-sky-900'
                      : 'bg-white border-slate-200 text-slate-800 hover:bg-slate-50';
                  return (
                    <button
                      key={oi}
                      type="button"
                      role="radio"
                      aria-checked={chosen}
                      disabled={checked}
                      data-read-option={oi}
                      onClick={() => setPicked(oi)}
                      className={`text-left rtl:text-right px-4 py-3 rounded-2xl border-2 border-b-4 text-base font-bold ${look}`}
                    >
                      <bdi lang={q.kuOptions ? 'ku' : undefined} dir={q.kuOptions ? 'ltr' : undefined}>{opt}</bdi>
                    </button>
                  );
                })}
              </div>
              {checked && (
                <div
                  data-read-feedback={isRight ? 'right' : 'wrong'}
                  className={`rounded-2xl p-4 space-y-1 ${isRight ? 'bg-emerald-50 text-emerald-900' : 'bg-rose-50 text-rose-900'}`}
                >
                  <p className="font-black">{isRight ? `✓ ${R.right}` : `✗ ${R.wrong}`}</p>
                  {!isRight && (
                    <p className="text-sm font-bold">
                      {R.answer_is.split('{a}')[0]}
                      <bdi lang={q.kuOptions ? 'ku' : undefined}>{q.options[q.answer]}</bdi>
                      {R.answer_is.split('{a}')[1] || ''}
                    </p>
                  )}
                  {q.explain && (
                    <p className="text-sm leading-relaxed">
                      <bdi>{q.explain}</bdi>
                    </p>
                  )}
                </div>
              )}
              <div>
                {!checked ? (
                  <button
                    type="button"
                    data-read-check
                    disabled={picked == null}
                    onClick={check}
                    className="w-full sm:w-auto px-8 py-3.5 rounded-2xl bg-brand-700 hover:bg-brand-800 disabled:bg-slate-300 disabled:border-slate-400 text-white text-base font-black border-b-4 border-brand-900"
                  >
                    {R.check}
                  </button>
                ) : (
                  <button
                    type="button"
                    data-read-next
                    onClick={next}
                    className="w-full sm:w-auto px-8 py-3.5 rounded-2xl bg-brand-700 hover:bg-brand-800 text-white text-base font-black border-b-4 border-brand-900"
                  >
                    {qi + 1 < qs.length ? R.next : R.see_result}
                  </button>
                )}
              </div>
            </>
          ) : (
            <div className="space-y-5 text-center py-2" data-read-result>
              <div className="text-5xl" aria-hidden>📖</div>
              <div className="text-4xl font-black text-brand-700 tabular-nums" data-read-score>
                {R.result.replace('{r}', String(done.right)).replace('{n}', String(done.n))}
              </div>
              <div className="flex justify-center gap-2 flex-wrap text-sm font-black">
                {done.xp > 0 && <span className="rounded-xl bg-sun-50 text-sun-800 px-3 py-1.5">+{done.xp} XP</span>}
                {done.record ? (
                  <span className="rounded-xl bg-emerald-50 text-emerald-700 px-3 py-1.5">🏆</span>
                ) : bestAtStart.current > 0 ? (
                  <span className="rounded-xl bg-slate-50 text-slate-600 px-3 py-1.5">
                    {R.best.replace('{r}', String(bestAtStart.current)).replace('{n}', String(done.n))}
                  </span>
                ) : null}
              </div>
              <div className="flex flex-col sm:flex-row gap-2 justify-center">
                <button
                  type="button"
                  data-read-again
                  onClick={again}
                  className="px-8 py-3.5 rounded-2xl bg-brand-700 hover:bg-brand-800 text-white text-base font-black border-b-4 border-brand-900"
                >
                  {R.again}
                </button>
                <button
                  type="button"
                  data-read-back
                  onClick={onExit}
                  className="px-8 py-3.5 rounded-2xl bg-white hover:bg-slate-50 text-brand-800 text-base font-black border-2 border-b-4 border-slate-200"
                >
                  {R.back}
                </button>
              </div>
            </div>
          )}
        </section>
      </div>
    </div>
  );
}

// ---------- Qad (meydana rahênanan, Kurdizan) ----------
// Pênc sernivîs (navên Seyit Ahmet); yên amade unîteyan nîşan didin.
// Unîteyek piştî ku hemû dersên wê qediyan vedibe; rêveber hemûyan vedike.
const QAD_ICONS = { build: '🧩', transform: '🔄', race: '⏱️', read: '📖', words: '🔑' };

// open/setOpen ji LearnPath tên, da ku piştî lîstikê heman beş vekirî bimîne.
// Peyvên Sereke: kategorî (navê KU, wateya TR tenê bi tirkî), paşê set.
function CoreWordsPanel({ qad, lang, progress, openCat, setOpenCat, onStart, i18n }) {
  return (
    <div data-qad-core className="rounded-2xl bg-white/80 border border-sun-200 p-3 space-y-3">
      <p className="text-xs font-bold text-slate-500">{qad.words_sub}</p>
      {qad.words_tr_note ? <p className="text-[11px] font-bold text-sun-700">{qad.words_tr_note}</p> : null}
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-2">
        {CORE_WORDS.map((c, ci) => {
          const n = c.sets.reduce((m, st) => m + st.length, 0);
          const doneSets = c.sets.filter((_, si) => coreSetDone(progress, ci, si)).length;
          const isOpen = openCat === ci;
          const gloss = coreCategoryName(ci, lang, i18n);
          return (
            <button
              key={c.ku}
              type="button"
              data-core-cat={ci}
              aria-expanded={isOpen}
              onClick={() => setOpenCat(isOpen ? null : ci)}
              className={`px-3 py-2 rounded-xl border-2 border-b-4 text-sm font-black text-left rtl:text-right ${
                isOpen
                  ? 'bg-brand-700 border-brand-800 text-white'
                  : doneSets === c.sets.length
                    ? 'bg-emerald-50 border-emerald-300 text-emerald-800 hover:bg-emerald-100'
                    : 'bg-brand-50 border-brand-300 text-brand-800 hover:bg-brand-100'
              }`}
            >
              <span lang="ku" className="block leading-tight">{c.ku}</span>
              {gloss ? <span className="block text-[11px] font-bold opacity-80 leading-tight"><bdi>{gloss}</bdi></span> : null}
              <span className="block text-[11px] font-bold opacity-80">
                {qad.words_n.replace('{n}', String(n))} · {qad.sets_n.replace('{n}', String(c.sets.length))}
                {doneSets > 0 && doneSets < c.sets.length ? ` · ${doneSets}/${c.sets.length}` : ''}
                {doneSets === c.sets.length ? ' ✓' : ''}
              </span>
            </button>
          );
        })}
      </div>
      {openCat != null && CORE_WORDS[openCat] && (
        <div data-core-sets className="rounded-xl bg-sun-50 border border-sun-200 p-3 space-y-2">
          <p className="text-sm font-black text-brand-800" lang="ku">{CORE_WORDS[openCat].ku}</p>
          <div className="flex flex-wrap gap-2">
            {CORE_WORDS[openCat].sets.map((st, si) => {
              const ok = coreSetDone(progress, openCat, si);
              return (
                <button
                  key={si}
                  type="button"
                  data-core-set={si}
                  onClick={() => onStart(openCat, si)}
                  className={`px-3 py-2 rounded-xl border-2 border-b-4 text-sm font-black text-left rtl:text-right ${
                    ok
                      ? 'bg-emerald-50 border-emerald-300 text-emerald-800 hover:bg-emerald-100'
                      : 'bg-white border-brand-300 text-brand-800 hover:bg-brand-50'
                  }`}
                >
                  {qad.set_label.replace('{n}', String(si + 1))}
                  {ok ? ' ✓' : ''}
                  <span className="block text-[11px] font-bold opacity-80">{qad.words_n.replace('{n}', String(st.length))}</span>
                  <span lang="ku" className="block text-[11px] font-bold opacity-70 max-w-[11rem] truncate">
                    {st.slice(0, 3).map((w) => w[0]).join(', ')}…
                  </span>
                </button>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
}

function QadCard({ units, done, isAdmin, t, qad, race, raceInfo, read, readInfo, open, setOpen, onStart, progress, coreCat, setCoreCat, onStartCore, coreI18n }) {
  const unitDone = (u) => u.lessons.every((l) => done[l.id]);
  const active = QAD_HEADINGS.find((h) => h.id === open);
  // Sêwirana nû (Seyit Ahmet 2026-12-26: "Qad en üstte güzel durmadı ... daha estetik"):
  // kartek bi rengê tav û krêmê, pênc kartên biçûk wek "meydan", unîte li binê yê hilbijartî.
  return (
    <section
      data-qad-card
      className="rounded-3xl border border-sun-200 bg-gradient-to-br from-sun-50 via-cream to-brand-50 p-4 sm:p-5 space-y-4 shadow-sm"
    >
      <div className="flex items-center gap-3">
        <div
          aria-hidden="true"
          className="shrink-0 w-11 h-11 rounded-2xl bg-sun-400 text-brand-900 grid place-items-center text-xl font-black shadow-sm"
        >
          Q
        </div>
        <div className="min-w-0">
          <h3 className="text-lg sm:text-xl font-black text-brand-800 leading-tight" lang="ku">Qad</h3>
          <p className="text-xs sm:text-sm font-bold text-muted leading-snug">{qad.sub}</p>
        </div>
      </div>
      <div className="grid grid-cols-2 sm:grid-cols-5 gap-2">
        {QAD_HEADINGS.map((h) => {
          const isOpen = open === h.id;
          const gloss = qad.gloss[h.id];
          const base =
            'relative flex flex-col items-start gap-1 rounded-2xl p-3 text-left rtl:text-right transition min-h-[5.5rem] last:col-span-2 sm:last:col-span-1';
          const look = !h.ready
            ? 'bg-white/50 border border-dashed border-sand text-slate-400 cursor-default'
            : isOpen
              ? 'bg-brand-700 border border-brand-800 border-b-4 text-white shadow-md'
              : 'bg-white border border-sun-200 border-b-4 border-b-sun-300 text-brand-800 hover:-translate-y-0.5 hover:shadow-md';
          return (
            <button
              key={h.id}
              type="button"
              data-qad-heading={h.id}
              disabled={!h.ready}
              aria-expanded={h.ready ? isOpen : undefined}
              onClick={() => setOpen(isOpen ? null : h.id)}
              className={`${base} ${look}`}
            >
              <span aria-hidden="true" className={`text-2xl ${h.ready ? '' : 'grayscale opacity-60'}`}>
                {QAD_ICONS[h.id]}
              </span>
              <span className="text-sm font-black leading-tight" lang="ku">{h.ku}</span>
              {gloss ? (
                <span className={`text-[11px] font-bold leading-tight ${isOpen ? 'text-brand-100' : 'text-slate-500'}`}>
                  {gloss}
                </span>
              ) : null}
              {!h.ready && (
                <span className="mt-auto text-[10px] font-black uppercase tracking-wide text-sun-700 bg-sun-100 rounded-full px-2 py-0.5">
                  {qad.soon}
                </span>
              )}
            </button>
          );
        })}
      </div>
      {active && active.id === 'words' && (
        <CoreWordsPanel
          qad={qad}
          lang={t.lang}
          progress={progress}
          openCat={coreCat}
          setOpenCat={setCoreCat}
          onStart={onStartCore}
          i18n={coreI18n}
        />
      )}
      {active && active.id !== 'words' && (
        <div data-qad-units className="rounded-2xl bg-white/80 border border-sun-200 p-3 space-y-2">
          <p className="text-xs font-bold text-slate-500">{qad.locked}</p>
          <div className="flex flex-wrap gap-2">
            {units.map((u) => {
              const isRace = active.id === 'race';
              const isRead = active.id === 'read';
              const n = isRace ? raceInfo[u.id]?.words || 0 : isRead ? readCount(u.id) : qadCount(u.id, active.id);
              if (!n) return null;
              const best = isRace ? raceInfo[u.id]?.best || 0 : isRead ? readInfo[u.id] || 0 : 0;
              const openUnit = isAdmin || unitDone(u);
              return (
                <button
                  key={u.id}
                  type="button"
                  data-qad-unit={u.id}
                  disabled={!openUnit}
                  onClick={() => onStart(active.id, u.id)}
                  className={`px-3 py-2 rounded-xl border-2 border-b-4 text-sm font-black text-left rtl:text-right ${
                    openUnit
                      ? 'bg-brand-50 border-brand-300 text-brand-800 hover:bg-brand-100'
                      : 'bg-slate-50 border-slate-200 text-slate-400'
                  }`}
                >
                  {!openUnit && <Lock className="inline w-3.5 h-3.5 mr-1 -mt-0.5" />}
                  <bdi>{unitLabel(u.id, u.title, t.unit)}</bdi>
                  <span className="block text-[11px] font-bold opacity-80">
                    {isRace
                      ? best > 0
                        ? `${race.words_n.replace('{n}', String(n))} · ${race.best_n.replace('{n}', String(best))}`
                        : race.words_n.replace('{n}', String(n))
                      : isRead
                        ? best > 0
                          ? `${read.count.replace('{n}', String(n))} · ${read.best.replace('{r}', String(best)).replace('{n}', String(n))}`
                          : read.count.replace('{n}', String(n))
                        : qad.count.replace('{n}', String(n))}
                  </span>
                </button>
              );
            })}
          </div>
        </div>
      )}
    </section>
  );
}

export default function LearnPath({
  selectedLang = 'KU',
  ui = {},
  streak = 0,
  onAwardXp,
  onDailyActivity,
  textVersion = 0,
  // Rêveber dikare her unîte û dersê rasterast veke (mêvan rêza asayî dibînin).
  isAdmin = false,
  // XP ya giştî (ji App): tenê li panela alî ya komputerê tê nîşandan.
  xp = null
}) {
  const wide = useWideLayout();
  const t = useMemo(
    () => ({ ...getLearnTexts(selectedLang, ui), lang: selectedLang }),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [selectedLang, ui, textVersion]
  );
  const units = useMemo(
    () => LEARN_PATH_UNITS.map((u) => localizeUnit(u, selectedLang)),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [selectedLang, textVersion]
  );
  const [progress, setProgress] = useState(() => {
    const p = regenHearts(loadProgress());
    // Kesên ku berî dubarekirinê ders qedandine: peyvên wan jî tên zêdekirin.
    return { ...p, srs: seedFromDone(p.srs, LEARN_PATH_UNITS, p.done) };
  });
  const [now, setNow] = useState(Date.now());
  // Dengên dersan (tomarên rêveber): gava bar dibin, bişkokên dengê xuya dibin.
  const [, setAudioVersion] = useState(0);
  // Rêveber: di moda "Nivîsan biguherîne" de tikandina bişkoka dengê paceya
  // dengê TENÊ wî cihî vedike (bkz. SpeakButton, AudioSpotDialog).
  const [spotDialog, setSpotDialog] = useState(null);
  const editingAudio = useEditMode(isAdmin);
  const adminSpot = useMemo(
    () => ({ spot: null, unitId: null, admin: !!isAdmin, editing: editingAudio, open: isAdmin ? setSpotDialog : null }),
    [isAdmin, editingAudio]
  );
  useEffect(() => {
    if (!isAdmin) setSpotDialog(null);
  }, [isAdmin]);
  useEffect(() => {
    const off = subscribeAudio(() => setAudioVersion((v) => v + 1));
    // Supabase bi dereng tê barkirin (rê bê wê jî dixebite).
    import('../supabaseClient')
      .then((m) => loadLessonAudio(m.supabase))
      .catch(() => {});
    return off;
  }, []);
  const [active, setActive] = useState(null); // { unitId, lessonId, practice }
  const [openWords, setOpenWords] = useState(null);
  const [openGuide, setOpenGuide] = useState(null);
  const boxRef = useRef(null);
  const firstRenderRef = useRef(true);
  // Dema vegera rêyê: dersa ku divê li ber çavan be (ne serê rêyê).
  const focusLessonRef = useRef(null);
  // Dersa din piştî "Bidomîne": çend çirkeyan tê ronîkirin.
  const [highlightId, setHighlightId] = useState(null);
  useEffect(() => {
    if (!highlightId) return undefined;
    const id = setTimeout(() => setHighlightId(null), 4000);
    return () => clearTimeout(id);
  }, [highlightId]);

  // Dema ders dest pê dike an diqede, qutîkê bîne ber çavan.
  // Vegera rêyê: berî ku rûpel were xêzkirin (useLayoutEffect) û bê kişandin
  // (auto, bê anîmasyon), rê rasterast li ber dersa din vedibe, ne ji serî ber bi jêr.
  useLayoutEffect(() => {
    if (firstRenderRef.current) {
      firstRenderRef.current = false;
      return undefined;
    }
    if (!boxRef.current) return undefined;
    const focusId = focusLessonRef.current;
    focusLessonRef.current = null;
    // Ders li ser ekrana tevahî vedibe: rûpela li pişt wê nayê kişandin.
    if (active) return undefined;
    if (focusId) {
      const box = boxRef.current;
      const find = () => box.querySelector(`[data-lesson-id="${focusId}"]`);
      const node = find();
      if (node) {
        node.scrollIntoView({ behavior: 'auto', block: 'center' });
        return keepCentered(box, find);
      }
    }
    const top = boxRef.current.getBoundingClientRect().top;
    if (top < 0 || top > window.innerHeight * 0.4) {
      boxRef.current.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
    return undefined;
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
    () => units.flatMap((u) => u.lessons.map((l) => ({ unit: u, lesson: l }))),
    [units]
  );
  // Dersa vekirî: dersa yekem a neqedandî li ser hemû rêyê, û her wiha
  // di yekîneyeke ku berê dest pê kiribû de dersa wê ya din (wek Silavdan,
  // dema yekîneyek nû berî wê hat zêdekirin).
  const currentLessonIds = useMemo(
    () => currentLessonIdsFor(units, progress.done),
    [units, progress.done]
  );

  // ---------- Dubarekirina peyvan ----------
  const today = localDay(new Date(now));
  const pool = useMemo(() => reviewPool(units), [units]);
  const lessonById = useMemo(
    () => new Map(flatLessons.map(({ lesson }) => [lesson.id, lesson])),
    [flatLessons]
  );
  const dueKeys = useMemo(
    () => dueWordKeys(progress.srs, pool, today),
    [progress.srs, pool, today]
  );
  const nextDue = useMemo(
    () => (dueKeys.length ? null : nextDueDay(progress.srs, pool, today)),
    [dueKeys, progress.srs, pool, today]
  );
  const learnedCount = Object.keys(progress.srs || {}).filter((k) => pool.has(k)).length;

  const startReview = () => {
    const refs = buildReviewRefs(dueKeys, pool);
    if (!refs.length) return;
    setActive({ lessonId: REVIEW_LESSON_ID, practice: true, review: true, refs });
  };

  const lessonState = (lessonId) => {
    if (progress.done[lessonId]) return 'done';
    if (currentLessonIds.has(lessonId)) return 'current';
    return 'locked';
  };

  const handleLoseHeart = () => {
    const next = loseHeart(progress);
    setProgress(next);
    return next.hearts;
  };

  // Hejmarên malperê: pêşveçûna dersa vekirî (LessonPlayer tijî dike).
  const lessonStatRef = useRef(null);
  const startLesson = (unit, lesson) => {
    const state = lessonState(lesson.id);
    if (state === 'locked' && !isAdmin) return;
    // Rêveber: dersa girtî wek dubarekirinê vedibe (dil naxwe).
    const practice = state === 'done' || state === 'locked' || (isAdmin && progress.hearts <= 0);
    if (!practice && progress.hearts <= 0) return;
    setHighlightId(null);
    lessonStatRef.current = { pct: 0, failed: false };
    trackLesson('lesson_start', { unit: unit.id, lesson: lesson.id, practice, lang: selectedLang });
    setActive({ unitId: unit.id, lessonId: lesson.id, practice });
  };

  const handleFinish = ({ mistakes, xp, missed = [] }) => {
    if (!active) return;
    if (!active.review && !active.qad) {
      trackLesson('lesson_done', {
        unit: active.unitId,
        lesson: active.lessonId,
        practice: active.practice,
        lang: selectedLang
      });
    }
    const exercises = (active.review ? reviewLesson : activeLesson)?.exercises || [];
    const results = lessonWordResults(exercises, new Set(missed));
    const day = localDay();
    const update = (p) => {
      let next = active.review || active.qad ? p : markLessonDone(p, active.lessonId, mistakes);
      if (active.qad === 'words') next = markCoreSetDone(next, active.cat, active.set);
      if (active.practice) next = gainHeart(next);
      next = addDailyXp(next, xp, day);
      return {
        ...next,
        srs: applyWordResults(next.srs, results, day, { review: Boolean(active.review) })
      };
    };
    setProgress(update);
    if (typeof onAwardXp === 'function') onAwardXp(xp);
    if (typeof onDailyActivity === 'function') onDailyActivity();
    // Dersek: vegere rêyê li ber dersa din (xwendekar bi xwe dest pê dike).
    if (!active.review && !active.qad) {
      const focusId = focusAfterLesson({
        units,
        progress: update(progress),
        lessonId: active.lessonId,
        isAdmin
      });
      focusLessonRef.current = focusId;
      setHighlightId(focusId);
    }
    setActive(null);
  };

  // Derketina ji dersê: vegere rêyê li ber heman dersê.
  const exitLesson = () => {
    if (active && !active.review && !active.qad) {
      focusLessonRef.current = active.lessonId;
      const st = lessonStatRef.current || {};
      trackLesson('lesson_exit', {
        unit: active.unitId,
        lesson: active.lessonId,
        practice: active.practice,
        pct: st.pct ?? 0,
        failed: Boolean(st.failed),
        lang: selectedLang
      });
    }
    setActive(null);
  };

  const activeUnit = active && !active.review && !active.qad && units.find((u) => u.id === active.unitId);
  const activeLesson = activeUnit && activeUnit.lessons.find((l) => l.id === active.lessonId);
  // Dersa dubarekirinê bi zimanê niha ji referansan tê avakirin.
  const reviewLesson = useMemo(() => {
    if (!active?.review) return null;
    const exercises = active.refs
      .map(({ lessonId, idx }) => lessonById.get(lessonId)?.exercises[idx])
      .filter(Boolean);
    return { id: REVIEW_LESSON_ID, title: t.review_title, icon: '🔁', exercises };
  }, [active, lessonById, t.review_title]);
  // Qad: rahênanên unîteyekê (Hevokê ava bike / Hevokê veguherîne).
  const qad = useMemo(() => qadText(selectedLang), [selectedLang]);
  const [coreI18n, setCoreI18n] = useState(null);
  const qadLesson = useMemo(() => {
    if (!active?.qad) return null;
    if (active.qad === 'words') {
      const c = CORE_WORDS[active.cat];
      return {
        id: `qad-words-${active.cat}-${active.set}`,
        title: `Peyvên Sereke · ${c ? c.ku : ''} · ${qad.set_label.replace('{n}', String(active.set + 1))}`,
        icon: '🔑',
        exercises: coreWordExercises(active.cat, active.set, selectedLang, coreI18n)
      };
    }
    const u = units.find((x) => x.id === active.unitId);
    const head = QAD_HEADINGS.find((h) => h.id === active.qad);
    return {
      id: `qad-${active.qad}-${active.unitId}`,
      title: `${head ? head.ku : ''} · ${u ? unitLabel(u.id, u.title, t.unit) : ''}`,
      icon: '🧩',
      exercises: qadExercises(active.unitId, active.qad, selectedLang)
    };
  }, [active, units, selectedLang, t.unit, qad, coreI18n]);
  const [qadOpen, setQadOpen] = useState(null);
  const [coreCat, setCoreCat] = useState(null);
  // Wergerên Peyvên Sereke (8 ziman) tenê dema beş vedibe tên barkirin.
  const coreNeedsI18n = selectedLang !== 'TR' && selectedLang !== 'KU';
  useEffect(() => {
    if (!coreNeedsI18n || coreI18n) return;
    if (qadOpen !== 'words' && active?.qad !== 'words') return;
    let alive = true;
    loadCoreI18n()
      .then((m) => alive && setCoreI18n(m))
      .catch(() => {});
    return () => {
      alive = false;
    };
  }, [coreNeedsI18n, coreI18n, qadOpen, active]);
  const startCore = (cat, set) => {
    setHighlightId(null);
    const go = () => setActive({ qad: 'words', cat, set, unitId: CORE_UNIT_ID, practice: true });
    if (coreNeedsI18n && !coreI18n) {
      loadCoreI18n()
        .then((m) => {
          setCoreI18n(m);
          go();
        })
        .catch(go);
      return;
    }
    go();
  };
  const startQad = (kind, unitId) => {
    setHighlightId(null);
    if (kind === 'race') {
      setActive({ race: true, unitId });
      return;
    }
    if (kind === 'read') {
      setActive({ read: true, unitId });
      return;
    }
    setActive({ qad: kind, unitId, practice: true });
  };
  // Pêşbirk: hejmara peyvan û rekor ji bo her unîteyê.
  const race = useMemo(() => raceText(selectedLang), [selectedLang]);
  const raceWords = useMemo(() => {
    const out = {};
    units.forEach((u) => {
      out[u.id] = raceWordCount(u, selectedLang);
    });
    return out;
  }, [units, selectedLang]);
  const raceInfo = {};
  units.forEach((u) => {
    raceInfo[u.id] = { words: raceWords[u.id], best: raceBest(progress, u.id) };
  });
  const raceUnit = active?.race ? units.find((u) => u.id === active.unitId) : null;
  const finishRace = ({ score, xp }) => {
    if (!raceUnit) return;
    const day = localDay();
    setProgress((p) => addDailyXp(setRaceBest(p, raceUnit.id, score), xp, day));
    if (xp > 0 && typeof onAwardXp === 'function') onAwardXp(xp);
    if (typeof onDailyActivity === 'function') onDailyActivity();
  };

  // Xwendin: nivîsa dawiya unîteyê û pirsên wê.
  const read = useMemo(() => readText(selectedLang), [selectedLang]);
  const readInfo = {};
  units.forEach((u) => {
    readInfo[u.id] = readBest(progress, u.id);
  });
  const readUnit = active?.read ? units.find((u) => u.id === active.unitId) : null;
  const finishRead = ({ right, xp }) => {
    if (!readUnit) return;
    const day = localDay();
    setProgress((p) => addDailyXp(setReadBest(p, readUnit.id, right), xp, day));
    if (xp > 0 && typeof onAwardXp === 'function') onAwardXp(xp);
    if (typeof onDailyActivity === 'function') onDailyActivity();
  };

  const nextHeartIn = msUntilNextHeart(progress, now);

  // Kartên ku li ser telefonê di nav rêyê de ne, li ser komputerê di panela alî de.
  const goalCard = (compact = false) => (
    <DailyGoalCard
      progress={progress}
      today={today}
      t={t}
      compact={compact}
      onPick={(goalXp) => setProgress((p) => setDailyGoal(p, goalXp))}
    />
  );
  const reviewCard = (compact = false) =>
    learnedCount > 0 ? (
        <div
          data-review-card
          className={`rounded-2xl border-2 border-sun-300 bg-sun-50 p-4 flex flex-wrap items-center justify-between gap-3 ${
            compact ? '' : 'sm:p-5'
          }`}
        >
          <div className="flex items-start gap-3 min-w-0 flex-1">
            <div className="w-12 h-12 shrink-0 rounded-2xl bg-brand-700 text-white flex items-center justify-center">
              <RotateCcw className="w-6 h-6" aria-hidden />
            </div>
            <div className="space-y-1 min-w-0">
              <div className="text-lg font-black text-slate-900">{t.review_title}</div>
              <div className="text-sm font-extrabold text-slate-800">
                {dueKeys.length > 0
                  ? fillText(t.review_due, { n: dueKeys.length })
                  : nextDue
                  ? fillText(t.review_none, { date: formatDay(nextDue, selectedLang) })
                  : ''}
              </div>
              {/* Her beş di span-a xwe de ye, da ku moda guherandinê her yekê cuda bibîne. */}
              <div className="text-xs font-bold text-slate-600">
                <span data-review-part="learned">{fillText(t.review_learned, { n: learnedCount })}</span>
                <span aria-hidden> · </span>
                <span data-review-part="hint">{t.review_hint}</span>
              </div>
            </div>
          </div>
          {dueKeys.length > 0 && (
            <button
              type="button"
              onClick={startReview}
              className={`px-6 py-3 rounded-xl bg-brand-700 hover:bg-brand-800 text-white text-sm font-extrabold border-b-4 border-brand-900 ${
              compact ? 'w-full' : ''
            }`}
            >
              {t.review_start}
            </button>
          )}
        </div>
    ) : null;

  // UNÎTE-ya niha: ya ku dersa xwendekar a vekirî tê de ye.
  const sideUnit = units.find((u) =>
    u.lessons.some((l) => currentLessonIds.has(l.id) && !progress.done[l.id])
  );
  const openGuideFor = (unitId) => {
    setOpenGuide(unitId);
    requestAnimationFrame(() => {
      const el = boxRef.current?.querySelector(`[data-unit-id="${unitId}"]`);
      if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    });
  };

  // ---------- Ceribandina astê ----------
  const pt = useMemo(() => placementText(selectedLang), [selectedLang]);
  const showPlacementCard = !progress.placement && Object.keys(progress.done || {}).length === 0;
  const openPlacement = () => {
    setHighlightId(null);
    setActive({ placement: true });
  };
  const skipPlacement = () =>
    setProgress((p) => ({ ...p, placement: { result: 0, at: new Date().toISOString(), skipped: true } }));
  const finishPlacement = (result) => {
    const next = applyPlacement(progress, LEARN_PATH_UNITS, result);
    const startUnit = units.find((u) => u.id === RESULT_START[result]);
    const open = currentLessonIdsFor(units, next.done);
    const target =
      (startUnit && startUnit.lessons.find((l) => open.has(l.id))) ||
      units.flatMap((u) => u.lessons).find((l) => open.has(l.id));
    setProgress(next);
    if (target) {
      focusLessonRef.current = target.id;
      setHighlightId(target.id);
    }
    setActive(null);
  };

  const lessonPlayerView =
    active?.placement ? (
      <LessonScreen label={pt.intro_title}>
        <PlacementTest
          key={`placement-${selectedLang}`}
          lang={selectedLang}
          pt={pt}
          exitLabel={t.exit}
          onExit={() => setActive(null)}
          onDone={finishPlacement}
        />
      </LessonScreen>
    ) : raceUnit ? (
      <LessonScreen label={`Qad · Pêşbirk · ${unitLabel(raceUnit.id, raceUnit.title, t.unit)}`}>
        <RaceGame
          key={`race-${raceUnit.id}-${selectedLang}`}
          unit={raceUnit}
          title={unitNumber(raceUnit.id) == null ? raceUnit.title : `${unitLabel(raceUnit.id, raceUnit.title, t.unit)} · ${raceUnit.title}`}
          lang={selectedLang}
          best={raceBest(progress, raceUnit.id)}
          t={t}
          onExit={() => setActive(null)}
          onFinish={finishRace}
        />
      </LessonScreen>
    ) : readUnit ? (
      <LessonScreen label={`Qad · Xwendin · ${unitLabel(readUnit.id, readUnit.title, t.unit)}`}>
        <ReadGame
          key={`read-${readUnit.id}-${selectedLang}`}
          unit={readUnit}
          title={unitNumber(readUnit.id) == null ? readUnit.title : `${unitLabel(readUnit.id, readUnit.title, t.unit)} · ${readUnit.title}`}
          lang={selectedLang}
          best={readBest(progress, readUnit.id)}
          t={t}
          onExit={() => setActive(null)}
          onFinish={finishRead}
          onGuide={
            readUnit.guide && readUnit.guide.length
              ? () => {
                  const id = readUnit.id;
                  setActive(null);
                  setTimeout(() => openGuideFor(id), 0);
                }
              : null
          }
        />
      </LessonScreen>
    ) : active?.qad && qadLesson && qadLesson.exercises.length ? (
      <LessonScreen label={`Qad · ${qadLesson.title}`}>
      <LessonPlayer
        key={`${qadLesson.id}-${selectedLang}`}
        unit={{ id: active.unitId, title: 'Qad' }}
        lesson={qadLesson}
        practice
        hearts={progress.hearts}
        daily={{ before: dailyXp(progress, today), goal: dailyGoal(progress) }}
        t={t}
        onLoseHeart={handleLoseHeart}
        onExit={() => setActive(null)}
        onFinish={handleFinish}
      />
      </LessonScreen>
    ) : active?.review && reviewLesson && reviewLesson.exercises.length ? (
      <LessonScreen label={t.review_title}>
      <LessonPlayer
        key={`${REVIEW_LESSON_ID}-${selectedLang}`}
        unit={{ id: REVIEW_LESSON_ID, title: t.review_title }}
        lesson={reviewLesson}
        practice
        review
        hearts={progress.hearts}
        daily={{ before: dailyXp(progress, today), goal: dailyGoal(progress) }}
        t={t}
        onLoseHeart={handleLoseHeart}
        onExit={() => setActive(null)}
        onFinish={handleFinish}
      />
      </LessonScreen>
    ) : active && activeUnit && activeLesson ? (
      <LessonScreen label={`${activeUnit.title} · ${activeLesson.title}`}>
      <LessonPlayer
        key={`${active.lessonId}-${active.practice}-${selectedLang}`}
        unit={activeUnit}
        lesson={activeLesson}
        practice={active.practice}
        hearts={progress.hearts}
        daily={{ before: dailyXp(progress, today), goal: dailyGoal(progress) }}
        t={t}
        onLoseHeart={handleLoseHeart}
        onExit={exitLesson}
        onFinish={handleFinish}
        statRef={lessonStatRef}
      />
      </LessonScreen>
    ) : null;

  const lessonView = lessonPlayerView ? (
    <SpotCtx.Provider value={adminSpot}>
      {lessonPlayerView}
      {isAdmin &&
        spotDialog &&
        typeof document !== 'undefined' &&
        createPortal(
          <Suspense fallback={null}>
            <AudioSpotDialog spot={spotDialog} onClose={() => setSpotDialog(null)} />
          </Suspense>,
          document.body
        )}
    </SpotCtx.Provider>
  ) : null;

  const pathBody = (
    <div className="space-y-8">
      {progress.hearts <= 0 && (
        <div className="p-3 rounded-xl bg-rose-50 border border-rose-200 text-rose-800 text-xs font-bold">
          {t.no_hearts}
        </div>
      )}
      {showPlacementCard ? (
        <PlacementCard pt={pt} onTest={openPlacement} onScratch={skipPlacement} />
      ) : (
        <PlacementLink pt={pt} onTest={openPlacement} />
      )}
      {!wide && goalCard()}
      {!wide && reviewCard()}
      {isAdmin && (
        <p className="rounded-xl bg-amber-50 border border-amber-200 px-4 py-2.5 text-xs font-bold text-amber-900">
          🔓 {t.admin_note}
        </p>
      )}
      <QadCard
        units={units}
        done={progress.done}
        isAdmin={isAdmin}
        t={t}
        qad={qad}
        race={race}
        raceInfo={raceInfo}
        read={read}
        readInfo={readInfo}
        open={qadOpen}
        setOpen={setQadOpen}
        onStart={startQad}
        progress={progress}
        coreCat={coreCat}
        setCoreCat={setCoreCat}
        onStartCore={startCore}
        coreI18n={coreI18n}
      />
      {units.map((unit, unitIdx) => {
        const doneCount = unit.lessons.filter((l) => progress.done[l.id]).length;
        const unitDone = doneCount === unit.lessons.length;
        const levelId = unitLevel(unit.id);
        return (
          <React.Fragment key={unit.id}>
          {levelId && isLevelStart(unit.id) && <LevelHead levelId={levelId} pt={pt} />}
          <div data-unit-id={unit.id} data-unit-level={levelId || undefined} className="space-y-6 scroll-mt-24">
            <div className="rounded-2xl bg-brand-700 text-white p-4 sm:p-5 flex flex-wrap items-center justify-between gap-3">
              <div>
                <div className="text-[11px] font-extrabold uppercase tracking-wider text-brand-100">
                  {unitLabel(unit.id, unit.title, t.unit)} · {doneCount}/{unit.lessons.length} {t.lesson_count}
                  {unitDone && (unitNumber(unit.id) == null ? ' · ✓' : ` · ✓ ${t.unit_done}`)}
                  {levelId && (
                    <span data-level-chip className="ms-2 px-1.5 py-0.5 rounded-md bg-sun-400 text-slate-900 normal-case tracking-normal">
                      <bdi>{pt[`level_${levelId}`]}</bdi>
                    </span>
                  )}
                </div>
                <div className="text-2xl font-black">{unit.title}</div>
                <div className="text-sm font-bold text-brand-100">
                  {unit.subtitle}
                  {unit.description ? ` — ${unit.description}` : ''}
                </div>
              </div>
              <div className="flex flex-wrap gap-2">
                {unit.guide.length > 0 && (
                  <button
                    type="button"
                    onClick={() => setOpenGuide(openGuide === unit.id ? null : unit.id)}
                    aria-expanded={openGuide === unit.id}
                    className="px-3 py-2 rounded-xl bg-sun-400 hover:bg-sun-300 text-ink border border-sun-500 text-xs font-extrabold"
                  >
                    💡 {t.guide_btn}
                  </button>
                )}
                <button
                  type="button"
                  onClick={() => setOpenWords(openWords === unit.id ? null : unit.id)}
                  aria-expanded={openWords === unit.id}
                  className="px-3 py-2 rounded-xl bg-white/15 hover:bg-white/25 border border-white/30 text-xs font-extrabold"
                >
                  📘 {t.words_btn}
                </button>
              </div>
            </div>

            {openGuide === unit.id && <UnitGuide unit={unit} t={t} />}
            {openWords === unit.id && <UnitWords unit={unit} />}

            {unit.poster && (
              <UnitPoster
                poster={unit.poster}
                t={t}
                canStart={
                  unit.lessons.length > 0 &&
                  lessonState(unit.lessons[0].id) === 'current' &&
                  progress.hearts > 0
                }
                onStart={() => startLesson(unit, unit.lessons[0])}
              />
            )}

            <div className="relative flex flex-col items-center gap-5 py-2">
              <div className="hidden sm:block absolute left-2 top-6">
                <Avatar who={unit.cast[0]} size={84} />
                <div className="text-center text-xs font-extrabold text-slate-600 mt-1">
                  {characterName(unit.cast[0], selectedLang)}
                </div>
              </div>
              <div className="hidden sm:block absolute right-2 bottom-6">
                <Avatar who={unit.cast[1]} size={84} />
                <div className="text-center text-xs font-extrabold text-slate-600 mt-1">
                  {characterName(unit.cast[1], selectedLang)}
                </div>
              </div>

              {unit.lessons.map((lesson, i) => {
                const state = lessonState(lesson.id);
                const offset = NODE_OFFSETS[i % NODE_OFFSETS.length];
                const record = progress.done[lesson.id];
                const blockedByHearts = state === 'current' && progress.hearts <= 0 && !isAdmin;
                const adminOpen = isAdmin && state === 'locked';
                const highlighted = highlightId === lesson.id;
                return (
                  <div
                    key={lesson.id}
                    data-lesson-id={lesson.id}
                    data-highlight={highlighted ? 'true' : undefined}
                    className={`flex flex-col items-center rounded-3xl transition ${
                      highlighted ? 'ring-4 ring-sun-300 bg-sun-50 px-4 py-2' : ''
                    }`}
                    style={{ transform: `translateX(${offset}px)` }}
                  >
                    {(state === 'current' || (highlighted && (state === 'done' || adminOpen))) && (
                      <StartBubble
                        label={t.start}
                        disabled={blockedByHearts}
                        onStart={() => startLesson(unit, lesson)}
                      />
                    )}
                    <button
                      type="button"
                      onClick={() => startLesson(unit, lesson)}
                      disabled={(state === 'locked' && !isAdmin) || blockedByHearts}
                      title={`${t.lesson} ${i + 1}: ${lesson.title}`}
                      aria-label={`${t.lesson} ${i + 1}: ${lesson.title}`}
                      className={`relative w-20 h-20 rounded-full flex items-center justify-center text-3xl border-b-[6px] transition ${
                        state === 'done'
                          ? 'bg-emerald-500 border-emerald-700 hover:bg-emerald-600'
                          : state === 'current'
                          ? 'bg-brand-600 border-brand-800 hover:bg-brand-700 ring-4 ring-brand-200 disabled:opacity-60'
                          : adminOpen
                          ? 'bg-amber-100 border-amber-300 hover:bg-amber-200'
                          : 'bg-slate-200 border-slate-300 cursor-not-allowed'
                      }`}
                    >
                      {state === 'locked' && !adminOpen ? (
                        <Lock className="w-7 h-7 text-slate-400" />
                      ) : (
                        <span aria-hidden>{lesson.icon}</span>
                      )}
                      {state === 'done' && (
                        <span className="absolute -top-1 -right-1 w-7 h-7 rounded-full bg-white border-2 border-emerald-500 flex items-center justify-center">
                          {record?.best === 0 && !record?.placed ? (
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
                        {adminOpen
                          ? `🔓 ${t.admin_open}`
                          : state === 'locked'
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
          </React.Fragment>
        );
      })}
      <p className="text-[11px] font-bold text-slate-400 text-center">{t.practice_note}</p>
    </div>
  );

  // Sernav û binnavê "Rêya Hînbûnê" li ser daxwaza bikarhêner hatin rakirin (2026-12-26).
  const header = !wide && (
    <div className="flex flex-wrap items-center justify-end gap-4 border-b border-slate-100 pb-4">
      {(
        <div className="flex flex-wrap items-center gap-2 text-xs font-extrabold">
          <span className="px-3 py-1.5 rounded-xl bg-orange-50 text-orange-800 border border-orange-200">
            🔥 {streakText(selectedLang, streak)}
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
      )}
    </div>
  );

  // ---------- Telefon û ekrana teng: wek berê ----------
  // Ders vekirî ye: heman avahî di her du firehiyan de, da ku zivirandina tabletê
  // an guhertina paceyê (li ser 1024 px) dersê ji nû ve dest pê neke.
  if (!wide || lessonView) {
    return (
      <div
        ref={boxRef}
        className="bg-white border border-slate-200 rounded-2xl p-5 sm:p-6 space-y-6 shadow-sm scroll-mt-20"
      >
        {header}
        {lessonView || pathBody}
      </div>
    );
  }

  // ---------- Komputer: rê li navê, panela alî li kêlekê (wek Duolingo) ----------
  const sideLesson =
    sideUnit && sideUnit.lessons.find((l) => currentLessonIds.has(l.id) && !progress.done[l.id]);
  const sideDone = sideUnit ? sideUnit.lessons.filter((l) => progress.done[l.id]).length : 0;
  const sideBlocked = progress.hearts <= 0 && !isAdmin;
  return (
    <div
      ref={boxRef}
      data-learn-layout="wide"
      className="grid grid-cols-[minmax(0,1fr)_20rem] xl:grid-cols-[minmax(0,1fr)_22rem] gap-6 items-start scroll-mt-20"
    >
      <div className="min-w-0 bg-white border border-slate-200 rounded-2xl p-6 space-y-6 shadow-sm">
        {header}
        {lessonView || pathBody}
      </div>
      <aside
        data-learn-side
        aria-label={t.path_title}
        className="sticky top-20 max-h-[calc(100vh-6rem)] overflow-y-auto space-y-4 pb-2"
      >
        <div
          data-learn-side="stats"
          className="grid grid-cols-3 gap-2 rounded-2xl border border-slate-200 bg-white p-3 text-center shadow-sm"
        >
          <div className="rounded-xl bg-orange-50 border border-orange-200 px-2 py-2 text-orange-800">
            <div className="text-xl leading-none" aria-hidden>🔥</div>
            <div className="mt-1 text-xs font-black leading-tight">{streakText(selectedLang, streak)}</div>
          </div>
          <div className="rounded-xl bg-amber-50 border border-amber-200 px-2 py-2 text-amber-800">
            <div className="text-xl leading-none" aria-hidden>⚡</div>
            <div className="mt-1 text-xs font-black leading-tight">
              <bdi>{xp ?? 0} {ui.learn_xp_label || 'XP'}</bdi>
            </div>
          </div>
          <div
            className="rounded-xl bg-rose-50 border border-rose-200 px-2 py-2 text-rose-700"
            title={t.hearts}
          >
            <Heart className="mx-auto w-5 h-5 fill-rose-500 text-rose-500" aria-hidden />
            <div className="mt-1 text-xs font-black leading-tight">
              <bdi>{progress.hearts} / {MAX_HEARTS}</bdi>
            </div>
            {progress.hearts < MAX_HEARTS && (
              <div className="text-[10px] font-bold text-rose-500 tabular-nums">
                {t.next_heart} {formatMs(nextHeartIn)}
              </div>
            )}
          </div>
        </div>

        {sideUnit && (
          <div data-learn-side="unit" className="rounded-2xl bg-brand-700 text-white p-4 space-y-3 shadow-sm">
            <div>
              <div className="text-[11px] font-extrabold uppercase tracking-wider text-brand-100">
                {unitLabel(sideUnit.id, sideUnit.title, t.unit)} · {sideDone}/{sideUnit.lessons.length} {t.lesson_count}
              </div>
              <div className="text-xl font-black leading-tight">{sideUnit.title}</div>
              {sideLesson && (
                <div className="mt-0.5 text-xs font-bold text-brand-100">
                  {t.lesson} {sideUnit.lessons.indexOf(sideLesson) + 1}: {sideLesson.title}
                </div>
              )}
            </div>
            <div className="h-2.5 rounded-full bg-white/20 overflow-hidden" aria-hidden>
              <div
                className="h-full rounded-full bg-sun-400 transition-all"
                style={{ width: `${Math.round((sideDone / Math.max(1, sideUnit.lessons.length)) * 100)}%` }}
              />
            </div>
            <div className="flex flex-wrap gap-2">
              {sideLesson && (
                <button
                  type="button"
                  onClick={() => startLesson(sideUnit, sideLesson)}
                  disabled={sideBlocked}
                  className="flex-1 px-4 py-2.5 rounded-xl bg-sun-400 hover:bg-sun-300 text-ink border-b-4 border-sun-500 text-sm font-extrabold disabled:opacity-60"
                >
                  {t.start}
                </button>
              )}
              {sideUnit.guide.length > 0 && (
                <button
                  type="button"
                  onClick={() => openGuideFor(sideUnit.id)}
                  className="px-3 py-2.5 rounded-xl bg-white/15 hover:bg-white/25 border border-white/30 text-xs font-extrabold"
                >
                  💡 {t.guide_btn}
                </button>
              )}
            </div>
          </div>
        )}

        {goalCard(true)}
        {reviewCard(true)}
      </aside>
    </div>
  );
}
