import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import {
  AlertCircle,
  BookA,
  BookOpen,
  Check,
  CheckCircle2,
  ChevronDown,
  ClipboardList,
  Download,
  Edit3,
  ExternalLink,
  Eye,
  FileText,
  Filter,
  FolderEdit,
  Headphones,
  History,
  LayoutDashboard,
  Lock,
  LogOut,
  Plus,
  Search,
  Settings,
  Sparkles,
  Star,
  Trash2,
  Upload,
  Video,
  Volume2,
  X
} from 'lucide-react';
import { supabase } from './supabaseClient';

const ALFABE_STORAGE_VERSION = '2026-11-26-v4';

const ALFABE_DEFAULT_WORDS = [
  { id: 'alf-1', letter: 'A', word: 'Agir', image_url: '' },
  { id: 'alf-2', letter: 'B', word: 'Berf', image_url: '' },
  { id: 'alf-3', letter: 'C', word: 'Cemed', image_url: '' },
  { id: 'alf-4', letter: 'Ç', word: 'Çay', image_url: '' },
  { id: 'alf-5', letter: 'D', word: 'Dar', image_url: '' },
  { id: 'alf-6', letter: 'E', word: 'Ewr', image_url: '' },
  { id: 'alf-7', letter: 'Ê', word: 'Êvar', image_url: '' },
  { id: 'alf-8', letter: 'F', word: 'Fîl', image_url: '' },
  { id: 'alf-9', letter: 'G', word: 'Guh', image_url: '' },
  { id: 'alf-10', letter: 'H', word: 'Hêvî', image_url: '' },
  { id: 'alf-11', letter: 'I', word: 'Irmak', image_url: '' },
  { id: 'alf-12', letter: 'Î', word: 'Îsot', image_url: '' },
  { id: 'alf-13', letter: 'J', word: 'Jîn', image_url: '' },
  { id: 'alf-14', letter: 'K', word: 'Kevir', image_url: '' },
  { id: 'alf-15', letter: 'L', word: 'Lîmon', image_url: '' },
  { id: 'alf-16', letter: 'M', word: 'Masî', image_url: '' },
  { id: 'alf-17', letter: 'N', word: 'Nan', image_url: '' },
  { id: 'alf-18', letter: 'O', word: 'Oda', image_url: '' },
  { id: 'alf-19', letter: 'P', word: 'Pirtûk', image_url: '' },
  { id: 'alf-20', letter: 'Q', word: 'Qelem', image_url: '' },
  { id: 'alf-21', letter: 'R', word: 'Rojname', image_url: '' },
  { id: 'alf-22', letter: 'S', word: 'Stêrk', image_url: '' },
  { id: 'alf-23', letter: 'Ş', word: 'Şev', image_url: '' },
  { id: 'alf-24', letter: 'T', word: 'Tivir', image_url: '' },
  { id: 'alf-25', letter: 'U', word: 'Uçak', image_url: '' },
  { id: 'alf-26', letter: 'Û', word: 'Ûrmiye', image_url: '' },
  { id: 'alf-27', letter: 'V', word: 'Vîyon', image_url: '' },
  { id: 'alf-28', letter: 'W', word: 'Welat', image_url: '' },
  { id: 'alf-29', letter: 'X', word: 'Xwendin', image_url: '' },
  { id: 'alf-30', letter: 'Y', word: 'Yek', image_url: '' },
  { id: 'alf-31', letter: 'Z', word: 'Zarok', image_url: '' }
];

const KURDISH_LETTERS_POOL = [
  'A', 'B', 'C', 'Ç', 'D', 'E', 'Ê', 'F', 'G', 'H', 'I', 'Î', 'J', 'K', 'L',
  'M', 'N', 'O', 'P', 'Q', 'R', 'S', 'Ş', 'T', 'U', 'Û', 'V', 'W', 'X', 'Y', 'Z'
];

const RED_BG_CATEGORY_LABELS = new Set([
  'hemû beş',
  'zarok',
  'pirtûk',
  'ziman',
  'bîrkarî',
  'wêje',
  'wêjeya kurdî',
  'huner',
  'zanist',
  'teknolojî'
]);

function isRedCategoryLabel(label) {
  return RED_BG_CATEGORY_LABELS.has(String(label || '').trim().toLowerCase());
}

function inferFirstLetter(item) {
  if (item?.letter && String(item.letter).trim()) {
    return String(item.letter).trim().charAt(0).toUpperCase();
  }
  const w = String(item?.word || '').trim();
  if (!w) return 'A';
  const first = w.charAt(0).toUpperCase();
  if (first === 'İ') return 'Î';
  return first;
}

function maskWordLetter(word) {
  const clean = String(word || '').trim();
  if (clean.length <= 1) {
    return { masked: '_', missingChar: clean || 'A' };
  }
  const idx = clean.length > 2 ? 1 : 0;
  const missingChar = clean.charAt(idx);
  const masked = clean.slice(0, idx) + '_' + clean.slice(idx + 1);
  return { masked, missingChar };
}

function ALFABE({
  exercises = [],
  gamesReset = false,
  isAdmin = false,
  xpPoints = 0,
  streakDays = 0,
  completedUnits = [],
  wordBank = ALFABE_DEFAULT_WORDS,
  dictionaryItems = [],
  selectedLang = 'KU',
  onAwardXp,
  onDeductHeartOrReset,
  onCompleteUnit,
  onEditGameInAdmin,
  onTriggerPhotoUpload,
  inlinePhotoSaving = false,
  exMsg = '',
  ui
}) {
  const effectiveBank = useMemo(
    () =>
      Array.isArray(wordBank) && wordBank.length > 0
        ? wordBank
        : ALFABE_DEFAULT_WORDS,
    [wordBank]
  );

  const [gameMode, setGameMode] = useState('match');

  const customMatchRounds = useMemo(() => {
    if (gamesReset || !Array.isArray(exercises)) return [];
    const grouped = new Map();
    exercises.forEach((ex) => {
      if (!ex || ex.exercise_type !== 'match') return;
      const uTitle = (ex.unit_title || '').trim() || 'Lîstika Hevberkirinê';
      if (!grouped.has(uTitle)) {
        grouped.set(uTitle, {
          roundTitle: uTitle,
          sourceExercise: ex,
          items: []
        });
      }
      const roundObj = grouped.get(uTitle);
      const opts = Array.isArray(ex.options) ? ex.options : [];
      if (opts.length > 0) {
        opts.forEach((optStr, idx) => {
          const parts = String(optStr).split('=');
          const wPart = (parts[0] || ex.question_text || '').trim();
          const imgPart = (parts[1] || ex.image_url || '').trim();
          if (wPart && roundObj.items.length < 4) {
            roundObj.items.push({
              id: `${ex.id}-${idx}`,
              exerciseId: ex.id,
              unitTitle: uTitle,
              word: wPart,
              image_url: imgPart
            });
          }
        });
      } else if (ex.question_text && roundObj.items.length < 4) {
        roundObj.items.push({
          id: `${ex.id}-main`,
          exerciseId: ex.id,
          unitTitle: uTitle,
          word: ex.question_text.trim(),
          image_url: (ex.image_url || '').trim()
        });
      }
    });

    return Array.from(grouped.values()).filter((r) => r.items.length > 0);
  }, [exercises, gamesReset]);

  const [roundIndex, setRoundIndex] = useState(0);
  const [selectedWordId, setSelectedWordId] = useState(null);
  const [matchedIds, setMatchedIds] = useState([]);
  const [feedback, setFeedback] = useState(null);
  const [localHearts, setLocalHearts] = useState(5);

  const [firstLetterIdx, setFirstLetterIdx] = useState(0);
  const [firstLetterSolved, setFirstLetterSolved] = useState(false);

  const [memoryCards, setMemoryCards] = useState([]);
  const [flippedCardIds, setFlippedCardIds] = useState([]);
  const [matchedPairKeys, setMatchedPairKeys] = useState([]);

  const [missingIdx, setMissingIdx] = useState(0);
  const [missingSolved, setMissingSolved] = useState(false);

  const activeFirstLetterExercise = useMemo(() => {
    if (gamesReset || !Array.isArray(exercises)) return null;
    const list = exercises.filter((e) => e.exercise_type === 'first_letter');
    if (list.length === 0) return null;
    return list[firstLetterIdx % list.length];
  }, [exercises, gamesReset, firstLetterIdx]);

  const activeMissingLetterExercise = useMemo(() => {
    if (gamesReset || !Array.isArray(exercises)) return null;
    const list = exercises.filter((e) => e.exercise_type === 'missing_letter');
    if (list.length === 0) return null;
    return list[missingIdx % list.length];
  }, [exercises, gamesReset, missingIdx]);

  const activeMemoryExercise = useMemo(() => {
    if (gamesReset || !Array.isArray(exercises)) return null;
    return exercises.find((e) => e.exercise_type === 'memory') || null;
  }, [exercises, gamesReset]);

  const totalRounds =
    customMatchRounds.length + Math.max(1, Math.ceil(effectiveBank.length / 4));

  useEffect(() => {
    setRoundIndex(0);
    setFirstLetterIdx(0);
    setMissingIdx(0);
    setFeedback(null);
  }, [gameMode]);

  const currentRoundItems = useMemo(() => {
    if (roundIndex < customMatchRounds.length) {
      return customMatchRounds[roundIndex].items;
    }
    const bankOffset = (roundIndex - customMatchRounds.length) * 4;
    return effectiveBank.slice(bankOffset, bankOffset + 4);
  }, [roundIndex, customMatchRounds, effectiveBank]);

  const activeCustomRound =
    roundIndex < customMatchRounds.length ? customMatchRounds[roundIndex] : null;

  const [shuffledImages, setShuffledImages] = useState([]);
  const roundSignature = useMemo(
    () =>
      `${roundIndex}|${customMatchRounds.length}|${currentRoundItems
        .map((i) => `${i.id}:${i.word}:${i.image_url}`)
        .join(',')}`,
    [roundIndex, customMatchRounds.length, currentRoundItems]
  );

  useEffect(() => {
    setSelectedWordId(null);
    setMatchedIds([]);
    setFeedback(null);
    const copy = [...currentRoundItems];
    for (let i = copy.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [copy[i], copy[j]] = [copy[j], copy[i]];
    }
    setShuffledImages(copy);
  }, [roundSignature, currentRoundItems]);

  useEffect(() => {
    setFirstLetterSolved(false);
    setFeedback(null);
  }, [firstLetterIdx, roundIndex, gameMode]);

  useEffect(() => {
    setMissingSolved(false);
    setFeedback(null);
  }, [missingIdx, roundIndex, gameMode]);

  const memorySourceSignature = useMemo(() => {
    if (
      activeMemoryExercise &&
      Array.isArray(activeMemoryExercise.options) &&
      activeMemoryExercise.options.length > 0
    ) {
      return `custom-${activeMemoryExercise.id}-${activeMemoryExercise.options.join('|')}`;
    }
    return `bank-${currentRoundItems.map((i) => `${i.id}:${i.word}`).join(',')}`;
  }, [activeMemoryExercise, currentRoundItems]);

  useEffect(() => {
    if (gameMode !== 'memory') return;
    const deck = [];

    if (
      activeMemoryExercise &&
      Array.isArray(activeMemoryExercise.options) &&
      activeMemoryExercise.options.length > 0
    ) {
      activeMemoryExercise.options.slice(0, 4).forEach((line, idx) => {
        const [rawLetter, rawWord] = String(line).split('=');
        const ltr =
          (rawLetter || '').trim().charAt(0).toUpperCase() ||
          inferFirstLetter({ word: rawWord });
        const wordLabel =
          (rawWord || rawLetter || '').trim() || `Peyv ${idx + 1}`;
        const pairKey = `custom-mem-${activeMemoryExercise.id}-${idx}`;
        deck.push({
          uid: `${pairKey}-L`,
          pairKey,
          kind: 'letter',
          label: ltr,
          subLabel: 'Tîp'
        });
        deck.push({
          uid: `${pairKey}-W`,
          pairKey,
          kind: 'word',
          label: wordLabel,
          subLabel: ltr,
          image_url: activeMemoryExercise.image_url || ''
        });
      });
    } else {
      const pairItems = currentRoundItems.slice(0, 4);
      pairItems.forEach((item, idx) => {
        const ltr = inferFirstLetter(item);
        const pairKey = item.id || `pair-${idx}`;
        deck.push({
          uid: `${pairKey}-L`,
          pairKey,
          kind: 'letter',
          label: ltr,
          subLabel: 'Tîp'
        });
        deck.push({
          uid: `${pairKey}-W`,
          pairKey,
          kind: 'word',
          label: item.word,
          subLabel: ltr,
          image_url: item.image_url || ''
        });
      });
    }

    for (let i = deck.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [deck[i], deck[j]] = [deck[j], deck[i]];
    }
    setMemoryCards(deck);
    setFlippedCardIds([]);
    setMatchedPairKeys([]);
    setFeedback(null);
  }, [gameMode, roundIndex, memorySourceSignature, activeMemoryExercise, currentRoundItems]);
  const registerWrongAttempt = useCallback(
    (errText) => {
      const nextH = localHearts <= 1 ? 5 : localHearts - 1;
      setLocalHearts(nextH);
      setFeedback({
        type: 'err',
        text:
          localHearts <= 1
            ? `${errText} (${ui.learn_replay_btn})`
            : errText
      });
      if (typeof onDeductHeartOrReset === 'function') {
        onDeductHeartOrReset(nextH);
      }
    },
    [localHearts, onDeductHeartOrReset, ui.learn_replay_btn]
  );

  const handleSelectWord = (item) => {
    if (matchedIds.includes(item.id)) return;
    setSelectedWordId(item.id);
    setFeedback(null);
  };

  const handleSelectImage = (imgItem) => {
    if (!selectedWordId || matchedIds.includes(imgItem.id)) return;
    if (selectedWordId === imgItem.id) {
      const nextMatched = [...matchedIds, imgItem.id];
      setMatchedIds(nextMatched);
      setSelectedWordId(null);
      setFeedback({ type: 'ok', text: ui.alfabe_match_ok });
      if (typeof onAwardXp === 'function') onAwardXp(10);

      if (nextMatched.length === currentRoundItems.length) {
        const roundKey = activeCustomRound
          ? activeCustomRound.roundTitle
          : `ALFABE-${roundIndex + 1}`;
        if (typeof onCompleteUnit === 'function') onCompleteUnit(roundKey);
      }
    } else {
      registerWrongAttempt(ui.alfabe_match_err);
    }
  };

  const currentFirstLetterTarget = activeFirstLetterExercise
    ? {
        id: `ex-fl-${activeFirstLetterExercise.id}`,
        exerciseId: activeFirstLetterExercise.id,
        word:
          activeFirstLetterExercise.explanation ||
          activeFirstLetterExercise.question_text ||
          '',
        letter:
          activeFirstLetterExercise.correct_answer ||
          inferFirstLetter({
            word:
              activeFirstLetterExercise.explanation ||
              activeFirstLetterExercise.question_text
          }),
        image_url: activeFirstLetterExercise.image_url || ''
      }
    : currentRoundItems[firstLetterIdx % Math.max(1, currentRoundItems.length)] ||
      effectiveBank[0];

  const firstLetterChoices = useMemo(() => {
    const correctLetter = inferFirstLetter(currentFirstLetterTarget);
    const distractors = KURDISH_LETTERS_POOL.filter(
      (l) => l !== correctLetter
    ).slice(
      (firstLetterIdx * 3 + roundIndex) % 24,
      ((firstLetterIdx * 3 + roundIndex) % 24) + 5
    );
    const combined = [correctLetter, ...distractors].slice(0, 6);
    return combined.sort((a, b) => a.localeCompare(b, 'ku'));
  }, [currentFirstLetterTarget, firstLetterIdx, roundIndex]);

  const handlePickFirstLetter = (chosenLetter) => {
    const correctLetter = inferFirstLetter(currentFirstLetterTarget);
    if (chosenLetter === correctLetter) {
      setFirstLetterSolved(true);
      setFeedback({
        type: 'ok',
        text: `${ui.learn_correct_msg} (${currentFirstLetterTarget.word} → ${correctLetter})`
      });
      if (typeof onAwardXp === 'function') onAwardXp(10);
      if (typeof onCompleteUnit === 'function') {
        onCompleteUnit(`TIPA-PESIN-${currentFirstLetterTarget.word}`);
      }
    } else {
      registerWrongAttempt(`${ui.alfabe_match_err} (${chosenLetter})`);
    }
  };

  const handleFlipMemoryCard = (card) => {
    if (matchedPairKeys.includes(card.pairKey)) return;
    if (flippedCardIds.includes(card.uid)) return;
    if (flippedCardIds.length >= 2) return;

    const nextFlipped = [...flippedCardIds, card.uid];
    setFlippedCardIds(nextFlipped);

    if (nextFlipped.length === 2) {
      const [firstId, secondId] = nextFlipped;
      const c1 = memoryCards.find((c) => c.uid === firstId);
      const c2 = memoryCards.find((c) => c.uid === secondId);
      if (c1 && c2 && c1.pairKey === c2.pairKey && c1.kind !== c2.kind) {
        const nextMatchedPairs = [...matchedPairKeys, c1.pairKey];
        setMatchedPairKeys(nextMatchedPairs);
        setFlippedCardIds([]);
        setFeedback({
          type: 'ok',
          text: `${ui.alfabe_match_ok} (${c2.label})`
        });
        if (typeof onAwardXp === 'function') onAwardXp(10);
        if (nextMatchedPairs.length * 2 === memoryCards.length) {
          if (typeof onCompleteUnit === 'function') {
            onCompleteUnit(`BIRE-${roundIndex + 1}`);
          }
        }
      } else {
        registerWrongAttempt(ui.alfabe_match_err);
        setTimeout(() => {
          setFlippedCardIds([]);
        }, 700);
      }
    }
  };

  const currentMissingTarget = activeMissingLetterExercise
    ? {
        id: `ex-ml-${activeMissingLetterExercise.id}`,
        exerciseId: activeMissingLetterExercise.id,
        word:
          activeMissingLetterExercise.explanation ||
          activeMissingLetterExercise.question_text ||
          '',
        customMaskIndex: (() => {
          const firstOpt = Array.isArray(activeMissingLetterExercise.options)
            ? activeMissingLetterExercise.options[0]
            : '';
          const parsed = Number(firstOpt);
          return Number.isFinite(parsed) && parsed >= 0 ? parsed : null;
        })(),
        customMissingChar: activeMissingLetterExercise.correct_answer || '',
        image_url: activeMissingLetterExercise.image_url || ''
      }
    : currentRoundItems[missingIdx % Math.max(1, currentRoundItems.length)] ||
      effectiveBank[0];

  const { masked: maskedWordDisplay, missingChar: expectedMissingChar } = useMemo(() => {
    const clean = String(currentMissingTarget?.word || '').trim();
    if (!clean) return { masked: '_', missingChar: 'a' };
    if (
      typeof currentMissingTarget?.customMaskIndex === 'number' &&
      currentMissingTarget.customMaskIndex < clean.length
    ) {
      const idx = currentMissingTarget.customMaskIndex;
      const detectedChar = clean.charAt(idx);
      const forcedChar =
        String(currentMissingTarget.customMissingChar || '').trim() ||
        detectedChar;
      return {
        masked: clean.slice(0, idx) + '_' + clean.slice(idx + 1),
        missingChar: forcedChar
      };
    }
    return maskWordLetter(clean);
  }, [currentMissingTarget]);

  const missingLetterChoices = useMemo(() => {
    const targetChar = String(expectedMissingChar || 'a').toLowerCase();
    const pool = KURDISH_LETTERS_POOL.map((l) => l.toLowerCase()).filter(
      (c) => c !== targetChar
    );
    const picks = pool.slice(
      (missingIdx * 2 + roundIndex) % 24,
      ((missingIdx * 2 + roundIndex) % 24) + 5
    );
    return [targetChar, ...picks].slice(0, 6).sort();
  }, [expectedMissingChar, missingIdx, roundIndex]);

  const handlePickMissingChar = (charOption) => {
    const targetChar = String(expectedMissingChar || '').toLowerCase();
    if (charOption.toLowerCase() === targetChar) {
      setMissingSolved(true);
      setFeedback({
        type: 'ok',
        text: `${ui.learn_correct_msg} (${currentMissingTarget.word})`
      });
      if (typeof onAwardXp === 'function') onAwardXp(10);
      if (typeof onCompleteUnit === 'function') {
        onCompleteUnit(`TIPA-KEM-${currentMissingTarget.word}`);
      }
    } else {
      registerWrongAttempt(`${ui.alfabe_match_err} (${charOption})`);
    }
  };

  const resolveWordPreview = (wordText) => {
    if (!Array.isArray(dictionaryItems)) return '';
    const clean = String(wordText || '').trim().toLowerCase();
    const found = dictionaryItems.find(
      (d) => String(d.word || '').trim().toLowerCase() === clean
    );
    if (!found) return '';
    return (
      found.meanings_i18n?.[selectedLang] ||
      found.meaning_ku ||
      found.meaning_tr ||
      found.meaning_en ||
      ''
    );
  };

  const editableExerciseForCurrentMode =
    activeCustomRound?.sourceExercise ||
    (gameMode === 'first_letter' ? activeFirstLetterExercise : null) ||
    (gameMode === 'memory' ? activeMemoryExercise : null) ||
    (gameMode === 'missing_letter' ? activeMissingLetterExercise : null) ||
    exercises[0] ||
    null;

  return (
    <section className="bg-white border border-slate-200 rounded-2xl p-5 sm:p-6 space-y-6 shadow-sm">
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-slate-100 pb-4">
        <div className="space-y-1">
          <h1 className="text-xl sm:text-2xl font-extrabold text-slate-900 flex items-center gap-2">
            <Sparkles className="w-6 h-6 text-red-700" />
            <span>{ui.learn_title}</span>
          </h1>
          <p className="text-sm text-slate-600">{ui.learn_subtitle}</p>
        </div>

        <div className="flex items-center gap-2.5 flex-wrap">
          <div className="px-3 py-1.5 rounded-xl bg-amber-50 border border-amber-200 text-amber-900 text-xs font-extrabold">
            {xpPoints} {ui.learn_xp_label}
          </div>
          <div className="px-3 py-1.5 rounded-xl bg-orange-50 border border-orange-200 text-orange-900 text-xs font-extrabold">
            {streakDays} {ui.learn_streak_suffix}
          </div>
          <div className="px-3 py-1.5 rounded-xl bg-emerald-50 border border-emerald-200 text-emerald-900 text-xs font-extrabold">
            {completedUnits.length} {ui.learn_done_badge}
          </div>
          <div className="px-3 py-1.5 rounded-xl bg-rose-50 border border-rose-200 text-rose-900 text-xs font-extrabold">
            ♥ {localHearts}
          </div>
        </div>
      </div>

      {exMsg && (
        <div className="p-3 rounded-xl bg-emerald-50 border border-emerald-200 text-emerald-800 text-xs font-bold">
          {exMsg}
        </div>
      )}

      <div className="flex items-center gap-2 overflow-x-auto pb-1">
        <button
          type="button"
          onClick={() => setGameMode('match')}
          className={`px-3.5 py-2 rounded-xl text-xs font-extrabold whitespace-nowrap transition ${
            gameMode === 'match'
              ? 'bg-red-700 text-white'
              : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
          }`}
        >
          {ui.mode_match_tab}
        </button>
        <button
          type="button"
          onClick={() => setGameMode('first_letter')}
          className={`px-3.5 py-2 rounded-xl text-xs font-extrabold whitespace-nowrap transition ${
            gameMode === 'first_letter'
              ? 'bg-red-700 text-white'
              : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
          }`}
        >
          {ui.mode_first_letter_tab}
        </button>
        <button
          type="button"
          onClick={() => setGameMode('memory')}
          className={`px-3.5 py-2 rounded-xl text-xs font-extrabold whitespace-nowrap transition ${
            gameMode === 'memory'
              ? 'bg-red-700 text-white'
              : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
          }`}
        >
          {ui.mode_memory_tab}
        </button>
        <button
          type="button"
          onClick={() => setGameMode('missing_letter')}
          className={`px-3.5 py-2 rounded-xl text-xs font-extrabold whitespace-nowrap transition ${
            gameMode === 'missing_letter'
              ? 'bg-red-700 text-white'
              : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
          }`}
        >
          {ui.mode_missing_letter_tab}
        </button>
      </div>

      <div className="bg-slate-50/80 border border-slate-200 rounded-2xl p-4 sm:p-5 space-y-5">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h2 className="text-lg font-extrabold text-slate-900">
              {gameMode === 'match' &&
                (activeCustomRound
                  ? activeCustomRound.roundTitle
                  : ui.alfabe_game_title)}
              {gameMode === 'first_letter' &&
                (activeFirstLetterExercise?.question_text ||
                  ui.first_letter_title)}
              {gameMode === 'memory' &&
                (activeMemoryExercise?.question_text || ui.memory_title)}
              {gameMode === 'missing_letter' &&
                (activeMissingLetterExercise?.question_text ||
                  ui.missing_letter_title)}
            </h2>
            <p className="text-xs text-slate-600 mt-0.5">
              {gameMode === 'match' && ui.alfabe_game_desc}
              {gameMode === 'first_letter' && ui.first_letter_desc}
              {gameMode === 'memory' && ui.memory_desc}
              {gameMode === 'missing_letter' && ui.missing_letter_desc}
            </p>
          </div>

          <div className="flex items-center gap-2 flex-wrap">
            {isAdmin && editableExerciseForCurrentMode && (
              <button
                type="button"
                onClick={() =>
                  typeof onEditGameInAdmin === 'function' &&
                  onEditGameInAdmin(editableExerciseForCurrentMode)
                }
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-amber-100 hover:bg-amber-200 text-amber-950 text-xs font-extrabold border border-amber-300"
              >
                <Edit3 className="w-3.5 h-3.5" />
                <span>{ui.nav_admin}</span>
              </button>
            )}
            <span className="text-xs font-bold text-slate-500 px-2.5 py-1 rounded-lg bg-white border border-slate-200">
              {effectiveBank.length} {ui.alfabe_letters_suffix}
            </span>
            <button
              type="button"
              onClick={() => setRoundIndex((prev) => Math.max(0, prev - 1))}
              disabled={roundIndex === 0}
              className="px-3 py-1.5 rounded-xl bg-white border border-slate-200 hover:bg-slate-100 disabled:opacity-40 text-xs font-bold text-slate-700"
            >
              {ui.alfabe_prev_btn}
            </button>
            <span className="text-xs font-extrabold text-slate-800 px-2">
              {ui.alfabe_round_prefix} {roundIndex + 1} / {totalRounds}
            </span>
            <button
              type="button"
              onClick={() =>
                setRoundIndex((prev) => Math.min(totalRounds - 1, prev + 1))
              }
              disabled={roundIndex >= totalRounds - 1}
              className="px-3 py-1.5 rounded-xl bg-white border border-slate-200 hover:bg-slate-100 disabled:opacity-40 text-xs font-bold text-slate-700"
            >
              {ui.alfabe_next_btn}
            </button>
          </div>
        </div>

        {gameMode === 'match' && (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            <div className="space-y-2.5">
              <div className="text-xs font-extrabold uppercase tracking-wider text-slate-500">
                {ui.alfabe_words_col}
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                {currentRoundItems.map((item) => {
                  const isMatched = matchedIds.includes(item.id);
                  const isSelected = selectedWordId === item.id;
                  const meaningHint = resolveWordPreview(item.word);
                  return (
                    <button
                      key={item.id}
                      type="button"
                      disabled={isMatched}
                      onClick={() => handleSelectWord(item)}
                      className={`p-3.5 rounded-xl border text-left transition flex flex-col justify-between gap-1 ${
                        isMatched
                          ? 'bg-emerald-50 border-emerald-300 text-emerald-900 opacity-75'
                          : isSelected
                          ? 'bg-red-700 border-red-700 text-white shadow-sm'
                          : 'bg-white border-slate-200 hover:border-red-300 text-slate-900'
                      }`}
                    >
                      <div className="flex items-center justify-between gap-2">
                        <span className="font-extrabold text-base">
                          {item.word}
                        </span>
                        {item.letter && (
                          <span
                            className={`text-xs font-extrabold px-2 py-0.5 rounded-md ${
                              isSelected
                                ? 'bg-white/20 text-white'
                                : 'bg-slate-100 text-slate-700'
                            }`}
                          >
                            {item.letter}
                          </span>
                        )}
                      </div>
                      {meaningHint && (
                        <span
                          className={`text-[11px] line-clamp-1 ${
                            isSelected ? 'text-red-100' : 'text-slate-500'
                          }`}
                        >
                          {meaningHint}
                        </span>
                      )}
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="space-y-2.5">
              <div className="text-xs font-extrabold uppercase tracking-wider text-slate-500">
                {ui.alfabe_images_col}
              </div>
              <div className="grid grid-cols-2 gap-2.5">
                {shuffledImages.map((imgItem) => {
                  const isMatched = matchedIds.includes(imgItem.id);
                  return (
                    <div
                      key={imgItem.id}
                      onClick={() => !isMatched && handleSelectImage(imgItem)}
                      className={`relative min-h-[118px] rounded-xl border p-2.5 flex flex-col items-center justify-center text-center transition ${
                        isMatched
                          ? 'bg-emerald-50 border-emerald-300 text-emerald-900'
                          : selectedWordId
                          ? 'bg-white border-slate-300 hover:border-red-500 cursor-pointer'
                          : 'bg-white border-slate-200'
                      }`}
                    >
                      {imgItem.image_url ? (
                        <img
                          src={imgItem.image_url}
                          alt={imgItem.word}
                          className="w-full h-20 object-contain rounded-lg"
                        />
                      ) : (
                        <div className="text-xs font-bold text-slate-400 px-2">
                          {imgItem.letter ? `${imgItem.letter} — ` : ''}
                          {imgItem.word}
                        </div>
                      )}

                      {isMatched && (
                        <span className="mt-1 inline-flex items-center gap-1 text-[11px] font-extrabold text-emerald-700">
                          <Check className="w-3.5 h-3.5" />
                          <span>{imgItem.word}</span>
                        </span>
                      )}

                      {isAdmin && typeof onTriggerPhotoUpload === 'function' && (
                        <button
                          type="button"
                          disabled={inlinePhotoSaving}
                          onClick={(e) =>
                            onTriggerPhotoUpload(e, {
                              wordItem: imgItem,
                              mode: imgItem.exerciseId ? 'question' : 'alfabe_word',
                              exerciseId: imgItem.exerciseId
                            })
                          }
                          title={ui.alfabe_add_photo_title}
                          className="mt-1.5 inline-flex items-center gap-1 px-2 py-1 rounded-lg bg-slate-100 hover:bg-red-50 text-[10px] font-bold text-slate-700 hover:text-red-700"
                        >
                          <Upload className="w-3 h-3 text-red-700" />
                          <span>
                            {inlinePhotoSaving ? '...' : ui.alfabe_photo_btn}
                          </span>
                        </button>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        )}

        {gameMode === 'first_letter' && currentFirstLetterTarget && (
          <div className="space-y-4">
            <div className="p-5 rounded-2xl bg-white border border-slate-200 flex flex-col sm:flex-row items-center justify-between gap-4">
              <div className="space-y-1 text-center sm:text-left">
                <div className="text-xs font-extrabold text-red-700 uppercase">
                  {ui.alfabe_round_prefix} {firstLetterIdx + 1} /{' '}
                  {currentRoundItems.length}
                </div>
                <div className="text-2xl font-extrabold text-slate-900">
                  {currentFirstLetterTarget.word}
                </div>
                {resolveWordPreview(currentFirstLetterTarget.word) && (
                  <div className="text-xs text-slate-500">
                    {resolveWordPreview(currentFirstLetterTarget.word)}
                  </div>
                )}
              </div>

              {currentFirstLetterTarget.image_url && (
                <img
                  src={currentFirstLetterTarget.image_url}
                  alt={currentFirstLetterTarget.word}
                  className="w-24 h-24 object-contain rounded-xl border border-slate-100"
                />
              )}
            </div>

            <div className="grid grid-cols-3 sm:grid-cols-6 gap-2.5">
              {firstLetterChoices.map((ltr) => (
                <button
                  key={ltr}
                  type="button"
                  onClick={() => handlePickFirstLetter(ltr)}
                  className="py-3.5 rounded-xl bg-white hover:bg-red-700 hover:text-white border border-slate-200 text-lg font-extrabold text-slate-900 transition"
                >
                  {ltr}
                </button>
              ))}
            </div>

            <div className="flex items-center justify-between pt-1">
              <button
                type="button"
                onClick={() =>
                  setFirstLetterIdx((prev) =>
                    prev > 0 ? prev - 1 : Math.max(0, currentRoundItems.length - 1)
                  )
                }
                className="px-3.5 py-1.5 rounded-xl bg-white border border-slate-200 text-xs font-bold text-slate-700"
              >
                {ui.alfabe_prev_btn}
              </button>
              <button
                type="button"
                onClick={() =>
                  setFirstLetterIdx(
                    (prev) => (prev + 1) % Math.max(1, currentRoundItems.length)
                  )
                }
                className="px-4 py-1.5 rounded-xl bg-slate-900 text-white text-xs font-bold"
              >
                {firstLetterSolved ? ui.alfabe_next_btn : ui.learn_next_btn}
              </button>
            </div>
          </div>
        )}

        {gameMode === 'memory' && (
          <div className="space-y-3">
            <div className="flex items-center justify-between text-xs font-bold text-slate-500">
              <span>
                {matchedPairKeys.length} /{' '}
                {Math.max(1, Math.floor(memoryCards.length / 2))}
              </span>
              <button
                type="button"
                onClick={() => {
                  const copy = [...memoryCards];
                  for (let i = copy.length - 1; i > 0; i--) {
                    const j = Math.floor(Math.random() * (i + 1));
                    [copy[i], copy[j]] = [copy[j], copy[i]];
                  }
                  setMemoryCards(copy);
                  setFlippedCardIds([]);
                  setMatchedPairKeys([]);
                  setFeedback(null);
                }}
                className="px-3 py-1 rounded-lg bg-white border border-slate-200 text-slate-700 hover:bg-slate-100"
              >
                {ui.learn_replay_btn}
              </button>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
              {memoryCards.map((card) => {
                const isMatched = matchedPairKeys.includes(card.pairKey);
                const isFlipped = flippedCardIds.includes(card.uid) || isMatched;
                return (
                  <button
                    key={card.uid}
                    type="button"
                    disabled={isMatched}
                    onClick={() => handleFlipMemoryCard(card)}
                    className={`min-h-[104px] p-3 rounded-xl border text-center transition flex flex-col items-center justify-center gap-1 ${
                      isMatched
                        ? 'bg-emerald-50 border-emerald-300 text-emerald-900'
                        : isFlipped
                        ? 'bg-white border-red-400 text-slate-900 shadow-xs'
                        : 'bg-slate-800 hover:bg-slate-700 border-slate-800 text-white'
                    }`}
                  >
                    {isFlipped ? (
                      <>
                        <span className="text-[10px] font-bold uppercase tracking-wider text-red-700">
                          {card.kind === 'letter'
                            ? ui.alfabe_letters_suffix
                            : ui.alfabe_words_col}
                        </span>
                        <span
                          className={`font-extrabold ${
                            card.kind === 'letter' ? 'text-2xl' : 'text-base'
                          }`}
                        >
                          {card.label}
                        </span>
                      </>
                    ) : (
                      <span className="text-xl font-extrabold tracking-widest">?</span>
                    )}
                  </button>
                );
              })}
            </div>
          </div>
        )}

        {gameMode === 'missing_letter' && currentMissingTarget && (
          <div className="space-y-4">
            <div className="p-5 rounded-2xl bg-white border border-slate-200 flex flex-col sm:flex-row items-center justify-between gap-4">
              <div className="space-y-1 text-center sm:text-left">
                <div className="text-xs font-extrabold text-red-700 uppercase">
                  {ui.alfabe_round_prefix} {missingIdx + 1} /{' '}
                  {currentRoundItems.length}
                </div>
                <div className="text-2xl font-extrabold tracking-widest text-slate-900">
                  {missingSolved ? currentMissingTarget.word : maskedWordDisplay}
                </div>
                {resolveWordPreview(currentMissingTarget.word) && (
                  <div className="text-xs text-slate-500">
                    {resolveWordPreview(currentMissingTarget.word)}
                  </div>
                )}
              </div>

              {currentMissingTarget.image_url && (
                <img
                  src={currentMissingTarget.image_url}
                  alt={currentMissingTarget.word}
                  className="w-24 h-24 object-contain rounded-xl border border-slate-100"
                />
              )}
            </div>

            <div className="grid grid-cols-3 sm:grid-cols-6 gap-2.5">
              {missingLetterChoices.map((ch) => (
                <button
                  key={ch}
                  type="button"
                  onClick={() => handlePickMissingChar(ch)}
                  className="py-3.5 rounded-xl bg-white hover:bg-red-700 hover:text-white border border-slate-200 text-lg font-extrabold text-slate-900 uppercase transition"
                >
                  {ch}
                </button>
              ))}
            </div>

            <div className="flex items-center justify-between pt-1">
              <button
                type="button"
                onClick={() =>
                  setMissingIdx((prev) =>
                    prev > 0 ? prev - 1 : Math.max(0, currentRoundItems.length - 1)
                  )
                }
                className="px-3.5 py-1.5 rounded-xl bg-white border border-slate-200 text-xs font-bold text-slate-700"
              >
                {ui.alfabe_prev_btn}
              </button>
              <button
                type="button"
                onClick={() =>
                  setMissingIdx(
                    (prev) => (prev + 1) % Math.max(1, currentRoundItems.length)
                  )
                }
                className="px-4 py-1.5 rounded-xl bg-slate-900 text-white text-xs font-bold"
              >
                {missingSolved ? ui.alfabe_next_btn : ui.learn_next_btn}
              </button>
            </div>
          </div>
        )}

        {feedback && (
          <div
            className={`p-3 rounded-xl text-xs sm:text-sm font-bold ${
              feedback.type === 'ok'
                ? 'bg-emerald-50 text-emerald-800 border border-emerald-200'
                : 'bg-rose-50 text-rose-800 border border-rose-200'
            }`}
          >
            {feedback.text}
          </div>
        )}
      </div>
    </section>
  );
}
function AdminGameEditorModal({ exercise, onClose, onSaved, onUploadImage }) {
  const [unitTitle, setUnitTitle] = useState(exercise?.unit_title || '');
  const [exerciseType, setExerciseType] = useState(
    exercise?.exercise_type || 'match'
  );
  const [questionText, setQuestionText] = useState(
    exercise?.question_text || ''
  );
  const [optionsRaw, setOptionsRaw] = useState(
    Array.isArray(exercise?.options) ? exercise.options.join('\n') : ''
  );
  const [correctAnswer, setCorrectAnswer] = useState(
    exercise?.correct_answer || ''
  );
  const [explanation, setExplanation] = useState(exercise?.explanation || '');
  const [imageUrl, setImageUrl] = useState(exercise?.image_url || '');
  const [audioUrl, setAudioUrl] = useState(exercise?.audio_url || '');
  const [saving, setSaving] = useState(false);
  const [uploading, setUploading] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');

  useEffect(() => {
    setUnitTitle(exercise?.unit_title || '');
    setExerciseType(exercise?.exercise_type || 'match');
    setQuestionText(exercise?.question_text || '');
    setOptionsRaw(
      Array.isArray(exercise?.options) ? exercise.options.join('\n') : ''
    );
    setCorrectAnswer(exercise?.correct_answer || '');
    setExplanation(exercise?.explanation || '');
    setImageUrl(exercise?.image_url || '');
    setAudioUrl(exercise?.audio_url || '');
    setErrorMsg('');
  }, [exercise]);

  if (!exercise) return null;

  const handleImagePick = async (e) => {
    const file = e.target.files?.[0];
    if (!file || typeof onUploadImage !== 'function') return;
    setUploading(true);
    setErrorMsg('');
    try {
      const url = await onUploadImage(file, 'exercises');
      if (url) setImageUrl(url);
    } catch (err) {
      setErrorMsg('Wêne nehat barkirin: ' + err.message);
    } finally {
      setUploading(false);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSaving(true);
    setErrorMsg('');
    try {
      const parsedOptions = optionsRaw
        .split('\n')
        .map((line) => line.trim())
        .filter(Boolean);

      const payload = {
        unit_title: unitTitle.trim(),
        exercise_type: exerciseType,
        question_text: questionText.trim(),
        options: parsedOptions,
        correct_answer: correctAnswer.trim(),
        explanation: explanation.trim(),
        image_url: imageUrl.trim(),
        audio_url: audioUrl.trim()
      };

      const { error } = await supabase
        .from('kurmanci_exercises')
        .update(payload)
        .eq('id', exercise.id);

      if (error) throw error;
      if (typeof onSaved === 'function') await onSaved();
      onClose();
    } catch (err) {
      setErrorMsg('Tomarkirin bi ser neket: ' + err.message);
    } finally {
      setSaving(false);
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 bg-slate-950/70 backdrop-blur-xs flex items-center justify-center p-4"
      onClick={onClose}
    >
      <div
        className="bg-white border border-slate-200 rounded-2xl max-w-2xl w-full max-h-[90vh] overflow-y-auto p-6 space-y-4 shadow-xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between border-b border-slate-100 pb-3">
          <h3 className="text-lg font-extrabold text-slate-900">
            Lîstikê Biguherîne (Admin Formu — #{exercise.id})
          </h3>
          <button
            type="button"
            onClick={onClose}
            className="p-1.5 rounded-lg bg-slate-100 hover:bg-slate-200 text-slate-700"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {errorMsg && (
          <div className="p-3 rounded-xl bg-red-50 text-red-700 border border-red-200 text-xs font-bold">
            {errorMsg}
          </div>
        )}

        <form
          onSubmit={handleSubmit}
          className="grid grid-cols-1 sm:grid-cols-2 gap-4"
        >
          <div>
            <label className="block text-xs font-bold text-slate-700 mb-1">
              Navê Lîstikê / Qonaxê
            </label>
            <input
              type="text"
              required
              value={unitTitle}
              onChange={(e) => setUnitTitle(e.target.value)}
              className="w-full px-3 py-2 rounded-xl border border-slate-300 text-sm"
            />
          </div>

          <div>
            <label className="block text-xs font-bold text-slate-700 mb-1">
              Cureyê Lîstikê
            </label>
            <select
              value={exerciseType}
              onChange={(e) => setExerciseType(e.target.value)}
              className="w-full px-3 py-2 rounded-xl border border-slate-300 text-sm"
            >
              <option value="match">Hevberkirin (Match)</option>
              <option value="first_letter">Tîpa Pêşîn Bibîne (First Letter)</option>
              <option value="memory">Lîstika Bîrê (Memory Cards)</option>
              <option value="missing_letter">Tîpa Kêm Dagire (Missing Letter)</option>
              <option value="choice">Hilbijartin (Choice)</option>
              <option value="sentence">Hevok (Sentence)</option>
              <option value="fill">Valahî Dagirtin (Fill)</option>
              <option value="image">Wêne (Image)</option>
            </select>
          </div>

          <div className="sm:col-span-2">
            <label className="block text-xs font-bold text-slate-700 mb-1">
              Sernav / Pirs
            </label>
            <input
              type="text"
              required
              value={questionText}
              onChange={(e) => setQuestionText(e.target.value)}
              className="w-full px-3 py-2 rounded-xl border border-slate-300 text-sm"
            />
          </div>

          <div className="sm:col-span-2">
            <label className="block text-xs font-bold text-slate-700 mb-1">
              Vebijêrk / Peyv=Wêne / Tîp=Peyv / Îndeks (Her rêzek yek)
            </label>
            <textarea
              rows={4}
              value={optionsRaw}
              onChange={(e) => setOptionsRaw(e.target.value)}
              className="w-full px-3 py-2 rounded-xl border border-slate-300 text-sm"
            />
          </div>

          <div>
            <label className="block text-xs font-bold text-slate-700 mb-1">
              Bersiva Rast
            </label>
            <input
              type="text"
              required
              value={correctAnswer}
              onChange={(e) => setCorrectAnswer(e.target.value)}
              className="w-full px-3 py-2 rounded-xl border border-slate-300 text-sm"
            />
          </div>

          <div>
            <label className="block text-xs font-bold text-slate-700 mb-1">
              Wêne (Ji Komputerê)
            </label>
            <div className="flex gap-2">
              <input
                type="text"
                value={imageUrl}
                onChange={(e) => setImageUrl(e.target.value)}
                className="flex-1 px-3 py-2 rounded-xl border border-slate-300 text-sm"
              />
              <label className="px-3 py-2 rounded-xl bg-slate-100 hover:bg-slate-200 text-xs font-bold cursor-pointer flex items-center gap-1">
                <Upload className="w-3.5 h-3.5" />
                <span>{uploading ? '...' : 'Wêne'}</span>
                <input
                  type="file"
                  accept="image/*"
                  onChange={handleImagePick}
                  className="hidden"
                />
              </label>
            </div>
          </div>

          <div>
            <label className="block text-xs font-bold text-slate-700 mb-1">
              Deng (Audio URL)
            </label>
            <input
              type="text"
              value={audioUrl}
              onChange={(e) => setAudioUrl(e.target.value)}
              className="w-full px-3 py-2 rounded-xl border border-slate-300 text-sm"
            />
          </div>

          <div>
            <label className="block text-xs font-bold text-slate-700 mb-1">
              Peyva Armanc / Ravekirin
            </label>
            <input
              type="text"
              value={explanation}
              onChange={(e) => setExplanation(e.target.value)}
              className="w-full px-3 py-2 rounded-xl border border-slate-300 text-sm"
            />
          </div>

          <div className="sm:col-span-2 flex justify-end gap-2 pt-2">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-bold"
            >
              Betal Bike
            </button>
            <button
              type="submit"
              disabled={saving}
              className="px-5 py-2 rounded-xl bg-red-700 hover:bg-red-800 text-white text-xs font-bold"
            >
              {saving ? 'Tê tomarkirin...' : 'Guherandinê Tomar Bike'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

const ADMIN_PASSCODE = 'kurdiklass2026';

const ACCEPTED_CONTENT_TYPES =
  'video/*,audio/*,application/pdf,.ppt,.pptx,.odp,application/vnd.ms-powerpoint,application/vnd.openxmlformats-officedocument.presentationml.presentation,application/vnd.oasis.opendocument.presentation,image/*';

const MAX_UPLOAD_BYTES = 100 * 1024 * 1024;

const DEFAULT_CATEGORIES = [
  { slug: 'zarok', name: 'ZAROK' },
  { slug: 'pirtuk', name: 'PIRTÛK' },
  { slug: 'ziman', name: 'ZIMAN' },
  { slug: 'birkari', name: 'BÎRKARÎ' },
  { slug: 'weje', name: 'WÊJE' },
  { slug: 'wejeya-kurdi', name: 'WÊJEYA KURDÎ' },
  { slug: 'huner', name: 'HUNER' },
  { slug: 'zanist', name: 'ZANIST' },
  { slug: 'teknoloji', name: 'TEKNOLOJÎ' },
  { slug: 'ders', name: 'Ders' },
  { slug: 'ferheng', name: 'Ferheng' },
  { slug: 'listik', name: 'Lîstik' }
];

const CATEGORY_I18N = {
  zarok: { KU: 'ZAROK', ZZA: 'DOMANÎ', CKB: 'منداڵان', TR: 'ÇOCUK', EN: 'KIDS', DE: 'KINDER', FR: 'ENFANTS', IT: 'BAMBINI' },
  pirtuk: { KU: 'PIRTÛK', ZZA: 'KITABÎ', CKB: 'کتێب', TR: 'KİTAP', EN: 'BOOKS', DE: 'BÜCHER', FR: 'LIVRES', IT: 'LIBRI' },
  ziman: { KU: 'ZIMAN', ZZA: 'ZIWAN', CKB: 'زمان', TR: 'DİL', EN: 'LANGUAGE', DE: 'SPRACHE', FR: 'LANGUE', IT: 'LINGUA' },
  birkari: { KU: 'BÎRKARÎ', ZZA: 'HÎSAB', CKB: 'بیرکاری', TR: 'MATEMATİK', EN: 'MATH', DE: 'MATHEMATIK', FR: 'MATHS', IT: 'MATEMATICA' },
  weje: { KU: 'WÊJE', ZZA: 'EDEBÎYAT', CKB: 'وێژە', TR: 'EDEBİYAT', EN: 'LITERATURE', DE: 'LITERATUR', FR: 'LITTÉRATURE', IT: 'LETTERATURA' },
  'wejeya-kurdi': {
    KU: 'WÊJEYA KURDÎ',
    ZZA: 'EDEBÎYATÊ KURDKÎ',
    CKB: 'وێژەی کوردی',
    TR: 'KÜRT EDEBİYATI',
    EN: 'KURDISH LITERATURE',
    DE: 'KURDISCHE LITERATUR',
    FR: 'LITTÉRATURE KURDE',
    IT: 'LETTERATURA CURDA'
  },
  huner: {
    KU: 'HUNER',
    ZZA: 'HUNER',
    CKB: 'هونەر',
    TR: 'SANAT',
    EN: 'ART',
    DE: 'KUNST',
    FR: 'ART',
    IT: 'ARTE'
  },
  zanist: {
    KU: 'ZANIST',
    ZZA: 'ÎLIM',
    CKB: 'زانست',
    TR: 'BİLİM',
    EN: 'SCIENCE',
    DE: 'WISSENSCHAFT',
    FR: 'SCIENCE',
    IT: 'SCIENZA'
  },
  teknoloji: { KU: 'TEKNOLOJÎ', ZZA: 'TEKNOLOJÎ', CKB: 'تەکنۆلۆژیا', TR: 'TEKNOLOJİ', EN: 'TECHNOLOGY', DE: 'TECHNOLOGIE', FR: 'TECHNOLOGIE', IT: 'TECNOLOGIA' },
  ders: { KU: 'Ders', ZZA: 'Ders', CKB: 'وانە', TR: 'Ders', EN: 'Lesson', DE: 'Lektion', FR: 'Cours', IT: 'Lezione' },
  ferheng: { KU: 'Ferheng', ZZA: 'Ferheng', CKB: 'فەرهەنگ', TR: 'Sözlük', EN: 'Dictionary', DE: 'Wörterbuch', FR: 'Dictionnaire', IT: 'Dizionario' },
  listik: { KU: 'Lîstik', ZZA: 'Kayî', CKB: 'یاری', TR: 'Oyun', EN: 'Game', DE: 'Spiel', FR: 'Jeu', IT: 'Gioco' }
};

const CATEGORY_NAME_TO_KEY = {
  huner: 'huner',
  'wêjeya kurdî': 'wejeya-kurdi',
  'wejeya kurdi': 'wejeya-kurdi',
  wêje: 'weje',
  zanist: 'zanist',
  zarok: 'zarok',
  pirtûk: 'pirtuk',
  ziman: 'ziman',
  bîrkarî: 'birkari',
  teknolojî: 'teknoloji',
  ders: 'ders',
  ferheng: 'ferheng',
  lîstik: 'listik'
};

const DEFAULT_MEDIA_TYPES = [
  { id: 'video', label: 'Vîdyo', icon: Video },
  { id: 'audio', label: 'Deng', icon: Headphones },
  { id: 'pdf', label: 'PDF / Belge', icon: FileText },
  { id: 'image', label: 'Wêne / Infografîk', icon: Eye }
];

const MEDIA_LABELS_I18N = {
  video: { KU: 'Vîdyo', ZZA: 'Vîdeo', CKB: 'ڤیدیۆ', TR: 'Video', EN: 'Video', DE: 'Video', FR: 'Vidéo', IT: 'Video' },
  audio: { KU: 'Deng', ZZA: 'Veng', CKB: 'دەنگ', TR: 'Ses', EN: 'Audio', DE: 'Audio', FR: 'Audio', IT: 'Audio' },
  pdf: { KU: 'PDF / Belge', ZZA: 'PDF / Belge', CKB: 'PDF / بەڵگە', TR: 'PDF / Belge', EN: 'PDF / Document', DE: 'PDF / Dokument', FR: 'PDF / Document', IT: 'PDF / Documento' },
  image: { KU: 'Wêne / Infografîk', ZZA: 'Dîmen / Înfografîk', CKB: 'وێنە / ئینفۆگرافیک', TR: 'Görsel / İnfografik', EN: 'Image / Infographic', DE: 'Bild / Infografik', FR: 'Image / Infographie', IT: 'Immagine / Infografica' }
};

const DEFAULT_LEVELS = [
  'Destpêk (A1-A2)',
  'Navîn (B1-B2)',
  'Pêşketî (C1-C2)',
  'Zarok'
];

const DEFAULT_GRADES = [
  'Pola 1-4',
  'Pola 5-8',
  'Lîse / Zanîngeh',
  'Hemû Ast'
];

const LANGUAGE_OPTIONS = [
  { code: 'KU', nativeName: 'Kurmancî' },
  { code: 'ZZA', nativeName: 'Kirmanckî (Zazakî)' },
  { code: 'CKB', nativeName: 'Soranî' },
  { code: 'TR', nativeName: 'Türkçe' },
  { code: 'EN', nativeName: 'English' },
  { code: 'DE', nativeName: 'Deutsch' },
  { code: 'FR', nativeName: 'Français' },
  { code: 'IT', nativeName: 'Italiano' }
];

const UI_FIELD_LABELS = [
  { key: 'brand_first', label: 'Navê Markayê (Beşa 1)' },
  { key: 'brand_second', label: 'Navê Markayê (Beşa 2)' },
  { key: 'nav_site', label: 'Menû: Malper' },
  { key: 'nav_learn', label: 'Menû: Hînbûn / Lîstik' },
  { key: 'nav_ferheng', label: 'Menû: Ferheng' },
  { key: 'nav_admin', label: 'Menû: Rêveber' },
  { key: 'hero_badge', label: 'Etîketa Hero' },
  { key: 'hero_title', label: 'Sernavê Hero' },
  { key: 'hero_subtitle', label: 'Binsernavê Hero' },
  { key: 'search_placeholder', label: 'Cihê Lêgerînê (Malper)' },
  { key: 'all_categories_label', label: 'Etîketa Hemû Beşan' },
  { key: 'filter_title', label: 'Sernavê Parzûnan' },
  { key: 'filter_level_all', label: 'Parzûna Astê (Hemû)' },
  { key: 'filter_media_all', label: 'Parzûna Medyayê (Hemû)' },
  { key: 'reset_filters_btn', label: 'Bişkojka Paqijkirina Parzûnan' },
  { key: 'list_all_title', label: 'Sernavê Lîsteya Materyalan' },
  { key: 'list_count_suffix', label: 'Paşgira Hejmara Materyalan' },
  { key: 'loading_text', label: 'Nivîsa Barkirinê' },
  { key: 'empty_title', label: 'Sernavê Vala' },
  { key: 'empty_subtitle', label: 'Binsernavê Vala' },
  { key: 'empty_button', label: 'Bişkojka Vala' },
  { key: 'card_guide_badge', label: 'Etîketa Rêbera Mamosteyan' },
  { key: 'meta_level_prefix', label: 'Pêşgira Astê' },
  { key: 'meta_grade_prefix', label: 'Pêşgira Polê' },
  { key: 'btn_open_material', label: 'Bişkojka Vekirina Materyalê' },
  { key: 'tab_content', label: 'Tab: Naverok' },
  { key: 'tab_guide', label: 'Tab: Rêbera Mamosteyan' },
  { key: 'guide_heading', label: 'Sernavê Rêberê' },
  { key: 'guide_empty_text', label: 'Nivîsa Rêbera Vala' },
  { key: 'guide_download_btn', label: 'Bişkojka Daxistina PDF' },
  { key: 'learn_title', label: 'Sernavê Hînbûn / Lîstik' },
  { key: 'learn_subtitle', label: 'Binsernavê Hînbûn / Lîstik' },
  { key: 'learn_xp_label', label: 'Etîketa XP' },
  { key: 'learn_streak_suffix', label: 'Paşgira Rêza Rojan' },
  { key: 'learn_done_badge', label: 'Etîketa Qonaxên Qediyayî' },
  { key: 'learn_stage_prefix', label: 'Pêşgira Qonaxê' },
  { key: 'learn_win_title', label: 'Sernavê Serkeftinê' },
  { key: 'learn_lose_title', label: 'Sernavê Têkçûnê' },
  { key: 'learn_replay_btn', label: 'Bişkojka Dubarekirinê' },
  { key: 'learn_back_units_btn', label: 'Bişkojka Vegerê' },
  { key: 'learn_sentence_placeholder', label: 'Cihê Avakirina Hevokê' },
  { key: 'learn_check_btn', label: 'Bişkojka Kontrolkirinê' },
  { key: 'learn_next_btn', label: 'Bişkojka Pirsê Din' },
  { key: 'learn_correct_msg', label: 'Peyama Bersiva Rast' },
  { key: 'learn_wrong_prefix', label: 'Pêşgira Bersiva Şaş' },
  { key: 'learn_type_choice', label: 'Cureyê Pirsê: Hilbijartin' },
  { key: 'learn_type_sentence', label: 'Cureyê Pirsê: Hevok' },
  { key: 'learn_type_match', label: 'Cureyê Pirsê: Hevberkirin' },
  { key: 'learn_type_fill', label: 'Cureyê Pirsê: Valahî Dagirtin' },
  { key: 'learn_type_image', label: 'Cureyê Pirsê: Wêne' },
  { key: 'alfabe_game_title', label: 'Sernavê Lîstika ALFABE' },
  { key: 'alfabe_game_desc', label: 'Şiroveya Lîstika ALFABE' },
  { key: 'alfabe_letters_suffix', label: 'Paşgira Hejmara Tîpan' },
  { key: 'alfabe_prev_btn', label: 'Bişkojka Paş' },
  { key: 'alfabe_round_prefix', label: 'Pêşgira Gerê' },
  { key: 'alfabe_next_btn', label: 'Bişkojka Pêş' },
  { key: 'alfabe_words_col', label: 'Stûna Peyvan' },
  { key: 'alfabe_images_col', label: 'Stûna Wêneyan' },
  { key: 'alfabe_match_ok', label: 'Peyama Hevberkirina Rast' },
  { key: 'alfabe_match_err', label: 'Peyama Hevberkirina Şaş' },
  { key: 'alfabe_add_photo_title', label: 'Sernavê Barkirina Wêneyî' },
  { key: 'alfabe_photo_btn', label: 'Bişkojka Wêneyî' },
  { key: 'ferheng_search_placeholder', label: 'Cihê Lêgerîna Ferhengê' },
  { key: 'ferheng_search_btn', label: 'Bişkojka Lêgerînê (Ferheng)' },
  { key: 'ferheng_empty_text', label: 'Nivîsa Vala ya Ferhengê' },
  { key: 'admin_add_material_title', label: 'Sernavê Materyal Yükle' },
  { key: 'admin_edit_material_title', label: 'Sernavê Guherandina Materyalê' },
  { key: 'admin_field_title', label: 'Etîketa Sernavê Materyalê' },
  { key: 'admin_field_category', label: 'Etîketa Beşê' },
  { key: 'admin_field_media_type', label: 'Etîketa Cureyê Medyayê' },
  { key: 'admin_field_level', label: 'Etîketa Astê' },
  { key: 'admin_field_grade', label: 'Etîketa Polê' },
  { key: 'admin_field_description', label: 'Etîketa Şiroveyê' },
  { key: 'admin_upload_content_btn', label: 'Bişkojka Barkirina Vîdyo/PDF/Slayt' },
  { key: 'admin_upload_thumb_btn', label: 'Bişkojka Barkirina Bergê' },
  { key: 'admin_upload_guide_pdf_btn', label: 'Bişkojka Barkirina PDF Rêberê' },
  { key: 'admin_save_material_btn', label: 'Bişkojka Tomarkirina Materyalê' },
  { key: 'admin_update_material_btn', label: 'Bişkojka Nûkirina Materyalê' },
  { key: 'footer_text', label: 'Nivîsa Binê Rûpelê (Footer)' }
];

const UI_TRANSLATIONS = {
  KU: {
    brand_first: 'Kurdi',
    brand_second: 'Klass',
    nav_site: 'Malper',
    nav_learn: 'Hînbûn / Lîstik',
    nav_ferheng: 'Ferheng',
    nav_admin: 'Rêveber',
    hero_badge: 'Platforma Perwerdehiya Kurdî (Kurmancî)',
    hero_title: 'Materyal, Ders, Lîstik û Ferhenga Kurdî li Cihekî',
    hero_subtitle:
      'Ji bo xwendekar, mamoste û fêrkerên zimanê Kurdî, vîdeo, deng, pirtûk, lîstikên înteraktîf û ferhenga peyvan.',
    search_placeholder: 'Li ders, materyal an pirtûkan bigere...',
    all_categories_label: 'Hemû Beş',
    filter_title: 'Parzûn',
    filter_level_all: 'Hemû Ast',
    filter_media_all: 'Hemû Medya',
    reset_filters_btn: 'Parzûnan Paqij Bike',
    list_all_title: 'Hemû Materyal',
    list_count_suffix: 'materyal',
    loading_text: 'Materyal tên barkirin...',
    empty_title: 'Hîn materyal nehatiye dîtin',
    empty_subtitle:
      'Li gorî parzûnên hilbijartî materyal tune ye an hîn materyal nehatiye zêdekirin.',
    empty_button: 'Biçe Panela Rêveber',
    card_guide_badge: 'Rêbera Mamosteyan',
    meta_level_prefix: 'Ast:',
    meta_grade_prefix: 'Pol:',
    btn_open_material: 'Materyalê Veke',
    tab_content: 'Naverok',
    tab_guide: 'Rêbera Mamosteyan',
    guide_heading: 'Not û Rêbera Mamosteyan',
    guide_empty_text:
      'Ji bo vê materyalê hîn notên rêberê nehatine nivîsandin.',
    guide_download_btn: 'PDF-ya Rêberê Daxe',
    learn_title: 'Hînbûn û Lîstikên Ziman',
    learn_subtitle:
      'Bi lîstikên hevberkirin, tîpa pêşîn, bîr û tîpa kêm peyv û tîpên Kurdî fêr bibe.',
    learn_xp_label: 'XP',
    learn_streak_suffix: 'Roj Rêz',
    learn_done_badge: 'Qonax Qediya',
    learn_stage_prefix: 'Qonax',
    learn_win_title: 'Pîroz be! Te qonax bi serkeftî qedand.',
    learn_lose_title: 'Dilên te qediyan — dîsa biceribîne!',
    learn_replay_btn: 'Dîsa Bilîze',
    learn_back_units_btn: 'Vegere Qonaxan',
    learn_sentence_placeholder: 'Peyvan hilbijêre da ku hevokê ava bikî...',
    learn_check_btn: 'Kontrol Bike',
    learn_next_btn: 'Pirsê Din',
    learn_correct_msg: 'Bijî! Bersiva te rast e.',
    learn_wrong_prefix: 'Bersiva rast:',
    learn_type_choice: 'Hilbijartina Pir-Vebijêrk',
    learn_type_sentence: 'Avakirina Hevokê',
    learn_type_match: 'Hevberkirin',
    learn_type_fill: 'Dagirtina Valahiyê',
    learn_type_image: 'Naskirina Wêneyî',
    mode_match_tab: '1. Hevberkirin (Peyv + Wêne)',
    mode_first_letter_tab: '2. Tîpa Pêşîn Bibîne',
    mode_memory_tab: '3. Lîstika Bîrê (Tîp - Peyv)',
    mode_missing_letter_tab: '4. Tîpa Kêm Dagire',
    first_letter_title: 'Lîstika Tîpa Pêşîn: Peyv bi kîjan tîpê dest pê dike?',
    first_letter_desc:
      'Li peyvê an wêneyê binêre û tîpa destpêkê ya rast hilbijêre.',
    memory_title: 'Lîstika Bîrê: Tîpê û peyva wê li hev bîne',
    memory_desc:
      'Du kartan veke; heke tîp û peyva li gorî wê tîpê li hev hatin, cot tê dîtin.',
    missing_letter_title:
      'Lîstika Tîpa Kêm: Tîpa winda hilbijêre û peyvê temam bike',
    missing_letter_desc: 'Tîpa vala (_) di peyvê de bi tîpa rast dagire.',
    alfabe_game_title: 'Lîstika Hevberkirina Peyv û Wêneyan (ALFABE)',
    alfabe_game_desc:
      'Peyvekê hilbijêre û piştre wêneyê li gorî wê yekê bitikîne.',
    alfabe_letters_suffix: 'tîp/peyv',
    alfabe_prev_btn: 'Paş',
    alfabe_round_prefix: 'Ger',
    alfabe_next_btn: 'Pêş',
    alfabe_words_col: 'Peyv',
    alfabe_images_col: 'Wêne',
    alfabe_match_ok: 'Rast e! Peyv û wêne li hev hatin.',
    alfabe_match_err: 'Şaş e! Careke din biceribîne.',
    alfabe_add_photo_title: 'Wêneyekî ji komputerê bar bike',
    alfabe_photo_btn: 'Wêne',
    ferheng_search_placeholder:
      'Peyvekê bi Kurdî, Tirkî an Îngilîzî binivîse...',
    ferheng_search_btn: 'Bigere',
    ferheng_empty_text: 'Peyvek nehat dîtin.',
    pronounce_label: 'Telaffuz',
    favorite_label: 'Bijare',
    add_favorite_label: 'Lê Zêde Bike Bijareyan',
    in_favorite_label: 'Di Bijareyan de Ye',
    detail_label: 'Hûrgilî',
    admin_login_title: 'Têketina Rêveber',
    admin_login_desc: 'Şîfreya rêveberiyê binivîse',
    admin_login_btn: 'Têkeve',
    admin_logout_btn: 'Derkeve',
    admin_add_material_title: 'Materyal Yükle',
    admin_edit_material_title: 'Materyalê Biguherîne',
    admin_field_title: 'Sernavê Materyalê',
    admin_field_category: 'Beş',
    admin_field_media_type: 'Cureyê Medyayê',
    admin_field_level: 'Ast',
    admin_field_grade: 'Pol',
    admin_field_description: 'Şirove',
    admin_upload_content_btn: 'Vîdyo / PDF / Slayt / Dosya Bar Bike',
    admin_upload_thumb_btn: 'Wêneyê Bergê Bar Bike',
    admin_upload_guide_pdf_btn: 'PDF-ya Rêbera Mamosteyî Bar Bike',
    admin_save_material_btn: 'Materyalê Tomar Bike',
    admin_update_material_btn: 'Guherandinê Tomar Bike',
    footer_text: 'KurdiKlass — Platforma Perwerdehiya Kurdî'
  },
  ZZA: {
    brand_first: 'Kurdi',
    brand_second: 'Klass',
    nav_site: 'Site',
    nav_learn: 'Musayîş / Kayî',
    nav_ferheng: 'Ferheng',
    nav_admin: 'Îdarekar',
    hero_badge: 'Platformê Perwerdeyê Kurdkî (Kirmanckî)',
    hero_title: 'Materyalî, Dersî, Kayî û Ferhengê Kurdkî Pîya',
    hero_subtitle:
      'Qey wendoxan, mamostayan û musayoxanê Kurdkî; vîdeo, veng, kitabî, kayê înteraktîfî û ferhengê vatan.',
    search_placeholder: 'Ders, materyal ya zi kitaban bigêre...',
    all_categories_label: 'Pêro Beşî',
    filter_title: 'Fîltreyî',
    filter_level_all: 'Pêro Sewîyeyî',
    filter_media_all: 'Pêro Medyayî',
    reset_filters_btn: 'Fîltreyan Pak Bike',
    list_all_title: 'Pêro Materyalî',
    list_count_suffix: 'materyalî',
    loading_text: 'Materyalî bar benê...',
    empty_title: 'Derheqê nê materyalî de çîyêk nêameyê dîyene',
    empty_subtitle:
      'Goreyê fîltreyan materyal çîno ya zi hîna nêameyê îlawekerdene.',
    empty_button: 'Şo Panelê Îdarekarî',
    card_guide_badge: 'Rehberê Mamostayî',
    meta_level_prefix: 'Sewîye:',
    meta_grade_prefix: 'Sinif:',
    btn_open_material: 'Materyalî Rake',
    tab_content: 'Tede Estê',
    tab_guide: 'Rehberê Mamostayî',
    guide_heading: 'Notî û Rehberê Mamostayî',
    guide_empty_text: 'Qey nê materyalî hîna notê rehberî nêameyo nuştene.',
    guide_download_btn: 'PDF-yê Rehberî Ronê War',
    learn_title: 'Musayîş û Kayê Ziwanî',
    learn_subtitle:
      'Bi kayanê pêardişî, herfa verêne, vîr û herfa kemîye vatan û herfanê Kurdkî bimus.',
    learn_xp_label: 'XP',
    learn_streak_suffix: 'Roje Rêze',
    learn_done_badge: 'Merhale Temam Bi',
    learn_stage_prefix: 'Merhale',
    learn_win_title: 'Bimbarek bo! To merhale bi serkewtiş temam kerd.',
    learn_lose_title: 'Canê to qedîyay — reyna biceribne!',
    learn_replay_btn: 'Reyna Kay Bike',
    learn_back_units_btn: 'Ageyre Merhaleyan',
    learn_sentence_placeholder: 'Qey viraştişê cumleyî vatan weçîne...',
    learn_check_btn: 'Kontrol Bike',
    learn_next_btn: 'Perso Bîn',
    learn_correct_msg: 'Zaf weş! Cewabê to raşt o.',
    learn_wrong_prefix: 'Cewabê raştî:',
    learn_type_choice: 'Weçînayîşê Zaf-Alternatîfî',
    learn_type_sentence: 'Viraştişê Cumleyî',
    learn_type_match: 'Pêardiş',
    learn_type_fill: 'Pirkerdişê Vengî',
    learn_type_image: 'Şinasnayîşê Dîmenî',
    mode_match_tab: '1. Pêardiş (Vate + Dîmen)',
    mode_first_letter_tab: '2. Herfa Verêne Bivîne',
    mode_memory_tab: '3. Kayê Vîrî (Herfe - Vate)',
    mode_missing_letter_tab: '4. Herfa Kemîye Pir Bike',
    first_letter_title: 'Kayê Herfa Verêne: Vate bi kam herfe dest pêkeno?',
    first_letter_desc: 'Vate ya dîmenî bivîne û herfa verêne ya raşte weçîne.',
    memory_title: 'Kayê Vîrî: Herfe û vateya ci pê bîyar',
    memory_desc: 'Dî qertan rake; herfe û vate pê kewtî, cût beno.',
    missing_letter_title: 'Kayê Herfa Kemîye: Herfa kemîye weçîne û vateyî temam bike',
    missing_letter_desc: 'Caê vengî (_) vateyî de bi herfa raşte pir bike.',
    alfabe_game_title: 'Kayê Pêardişê Vate û Dîmenan (ALFABE)',
    alfabe_game_desc: 'Vateyêk weçîne û dima dîmenê ci bitikne.',
    alfabe_letters_suffix: 'herfe/vate',
    alfabe_prev_btn: 'Pey',
    alfabe_round_prefix: 'Dor',
    alfabe_next_btn: 'Ver',
    alfabe_words_col: 'Vateyî',
    alfabe_images_col: 'Dîmenî',
    alfabe_match_ok: 'Raşt o! Vate û dîmen pê kewtî.',
    alfabe_match_err: 'Şaş o! Reyêna biceribne.',
    alfabe_add_photo_title: 'Komputerî ra dîmen bar bike',
    alfabe_photo_btn: 'Dîmen',
    ferheng_search_placeholder: 'Bi Kurdkî, Tirkî ya zi Îngîlîzkî vateyêk binuse...',
    ferheng_search_btn: 'Bigêre',
    ferheng_empty_text: 'Vate nêame dîyene.',
    pronounce_label: 'Telafuz',
    favorite_label: 'Hezkirî',
    add_favorite_label: 'Bixe Hezkirîyan',
    in_favorite_label: 'Hezkirîyan de Yo',
    detail_label: 'Kîtekîte',
    admin_login_title: 'Cikewtişê Îdarekarî',
    admin_login_desc: 'Şîfreya îdarekarî binuse',
    admin_login_btn: 'Cikewe',
    admin_logout_btn: 'Vecîye',
    admin_add_material_title: 'Materyal Bar Bike',
    admin_edit_material_title: 'Materyalî Bivurne',
    admin_field_title: 'Sernusxeyê Materyalî',
    admin_field_category: 'Beş',
    admin_field_media_type: 'Tîpê Medyayî',
    admin_field_level: 'Sewîye',
    admin_field_grade: 'Sinif',
    admin_field_description: 'Şîrove',
    admin_upload_content_btn: 'Vîdeo / PDF / Slayt / Dosya Bar Bike',
    admin_upload_thumb_btn: 'Dîmenê Bergî Bar Bike',
    admin_upload_guide_pdf_btn: 'PDF-yê Rehberî Bar Bike',
    admin_save_material_btn: 'Materyalî Qeyd Bike',
    admin_update_material_btn: 'Vurnayîşî Qeyd Bike',
    footer_text: 'KurdiKlass — Platformê Perwerdeyê Kurdkî'
  },
  CKB: {
    brand_first: 'Kurdi',
    brand_second: 'Klass',
    nav_site: 'ماڵپەڕ',
    nav_learn: 'فێربوون / یاری',
    nav_ferheng: 'فەرهەنگ',
    nav_admin: 'بەڕێوەبەر',
    hero_badge: 'پلاتفۆرمی پەروەردەی کوردی',
    hero_title: 'کەرەستە، وانە، یاری و فەرهەنگی کوردی لە یەک شوێن',
    hero_subtitle:
      'بۆ قوتابیان، مامۆستایان و فێرخوازانی زمانی کوردی؛ ڤیدیۆ، دەنگ، کتێب، یاری کارلێکەر و فەرهەنگ.',
    search_placeholder: 'گەڕان بەدوای وانە، کەرەستە یان کتێب...',
    all_categories_label: 'هەموو بەشەکان',
    filter_title: 'پاڵاوتنەکان',
    filter_level_all: 'هەموو ئاستەکان',
    filter_media_all: 'هەموو میدیاکان',
    reset_filters_btn: 'پاککردنەوەی پاڵاوتنەکان',
    list_all_title: 'هەموو کەرەستەکان',
    list_count_suffix: 'کەرەستە',
    loading_text: 'کەرەستەکان بار دەکرێن...',
    empty_title: 'هێشتا هیچ کەرەستەیەک نەدۆزراوەتەوە',
    empty_subtitle:
      'هیچ کەرەستەیەک لەگەڵ پاڵاوتنەکان ناگونجێت یان هێشتا زیاد نەکراوە.',
    empty_button: 'بڕۆ بۆ پانێڵی بەڕێوەبەر',
    card_guide_badge: 'ڕێبەری مامۆستا',
    meta_level_prefix: 'ئاست:',
    meta_grade_prefix: 'پۆل:',
    btn_open_material: 'کردنەوەی کەرەستە',
    tab_content: 'ناوەڕۆک',
    tab_guide: 'ڕێبەری مامۆستا',
    guide_heading: 'تێبینی و ڕێبەری مامۆستا',
    guide_empty_text: 'بۆ ئەم کەرەستەیە هێشتا تێبینی ڕێبەر نەنووسراوە.',
    guide_download_btn: 'داگرتنی PDF ڕێبەر',
    learn_title: 'فێربوون و یارییەکانی زمان',
    learn_subtitle:
      'بە یارییەکانی گونجاندن، پیتی یەکەم، یادەوەری و پیتی ونبوو وشە و پیتەکان فێربە.',
    learn_xp_label: 'XP',
    learn_streak_suffix: 'ڕۆژ بەدوای یەک',
    learn_done_badge: 'قۆناغ تەواو بوو',
    learn_stage_prefix: 'قۆناغ',
    learn_win_title: 'پیرۆزە! قۆناغەکەت بە سەرکەوتوویی تەواو کرد.',
    learn_lose_title: 'دڵەکانت تەواو بوون — دووبارە هەوڵ بدە!',
    learn_replay_btn: 'دووبارە یاری بکە',
    learn_back_units_btn: 'گەڕانەوە بۆ قۆناغەکان',
    learn_sentence_placeholder: 'وشەکان هەڵبژێرە بۆ دروستکردنی ڕستە...',
    learn_check_btn: 'پشکنین',
    learn_next_btn: 'پرسیاری دواتر',
    learn_correct_msg: 'نائازا! وەڵامەکەت ڕاستە.',
    learn_wrong_prefix: 'وەڵامی ڕاست:',
    learn_type_choice: 'هەڵبژاردنی فرەبژاردە',
    learn_type_sentence: 'دروستکردنی ڕستە',
    learn_type_match: 'گونجاندن',
    learn_type_fill: 'پڕکردنەوەی بۆشایی',
    learn_type_image: 'ناسینەوەی وێنە',
    mode_match_tab: '1. گونجاندن (وشە + وێنە)',
    mode_first_letter_tab: '2. پیتی یەکەم بدۆزەرەوە',
    mode_memory_tab: '3. یاری یادەوەری (پیت - وشە)',
    mode_missing_letter_tab: '4. پیتی ونبوو پڕ بکەرەوە',
    first_letter_title: 'یاری پیتی یەکەم: وشەکە بە چ پیتێک دەست پێدەکات؟',
    first_letter_desc: 'سەیری وشە یان وێنەکە بکە و پیتی یەکەمی ڕاست هەڵبژێرە.',
    memory_title: 'یاری یادەوەری: پیت و وشەکەی بگونجێنە',
    memory_desc: 'دوو کارت هەڵبدەرەوە؛ ئەگەر پیت و وشەکە گونجان دەبێتە جووت.',
    missing_letter_title: 'یاری پیتی ونبوو: پیتی ونبوو هەڵبژێرە و وشەکە تەواو بکە',
    missing_letter_desc: 'بۆشایی (_) لە وشەکەدا بە پیتی ڕاست پڕ بکەرەوە.',
    alfabe_game_title: 'یاری گونجاندنی وشە و وێنە (ALFABE)',
    alfabe_game_desc: 'وشەیەک هەڵبژێرە و پاشان کلیک لە وێنە گونجاوەکەی بکە.',
    alfabe_letters_suffix: 'پیت/وشە',
    alfabe_prev_btn: 'پێشوو',
    alfabe_round_prefix: 'گەڕ',
    alfabe_next_btn: 'دواتر',
    alfabe_words_col: 'وشەکان',
    alfabe_images_col: 'وێنەکان',
    alfabe_match_ok: 'ڕاستە! وشە و وێنە گونجان.',
    alfabe_match_err: 'هەڵەیە! دووبارە هەوڵ بدە.',
    alfabe_add_photo_title: 'بارکردنی وێنە لە کۆمپیوتەر',
    alfabe_photo_btn: 'وێنە',
    ferheng_search_placeholder: 'وشەیەک بە کوردی، تورکی یان ئینگلیزی بنووسە...',
    ferheng_search_btn: 'گەڕان',
    ferheng_empty_text: 'هیچ وشەیەک نەدۆزرایەوە.',
    pronounce_label: 'دەربڕین',
    favorite_label: 'دڵخواز',
    add_favorite_label: 'زیادکردن بۆ دڵخوازەکان',
    in_favorite_label: 'لە دڵخوازەکاندایە',
    detail_label: 'وردەکاری',
    admin_login_title: 'چوونەژوورەوەی بەڕێوەبەر',
    admin_login_desc: 'تێپەڕەوشەی بەڕێوەبەر بنووسە',
    admin_login_btn: 'چوونەژوورەوە',
    admin_logout_btn: 'چوونەدەرەوە',
    admin_add_material_title: 'بارکردنی کەرەستە',
    admin_edit_material_title: 'دەستکاریکردنی کەرەستە',
    admin_field_title: 'ناونیشانی کەرەستە',
    admin_field_category: 'بەش',
    admin_field_media_type: 'جۆری میدیا',
    admin_field_level: 'ئاست',
    admin_field_grade: 'پۆل',
    admin_field_description: 'ڕوونکردنەوە',
    admin_upload_content_btn: 'بارکردنی ڤیدیۆ / PDF / سلاید / فایل',
    admin_upload_thumb_btn: 'بارکردنی وێنەی بەرگ',
    admin_upload_guide_pdf_btn: 'بارکردنی PDF ڕێبەری مامۆستا',
    admin_save_material_btn: 'پاشەکەوتکردنی کەرەستە',
    admin_update_material_btn: 'پاشەکەوتکردنی گۆڕانکاری',
    footer_text: 'KurdiKlass — پلاتفۆرمی پەروەردەی کوردی'
  },
  TR: {
    brand_first: 'Kurdi',
    brand_second: 'Klass',
    nav_site: 'Site',
    nav_learn: 'Öğrenme / Oyun',
    nav_ferheng: 'Sözlük',
    nav_admin: 'Yönetici',
    hero_badge: 'Kürtçe Eğitim Platformu (Kurmancî)',
    hero_title: 'Kürtçe Materyal, Ders, Oyun ve Sözlük Tek Yerde',
    hero_subtitle:
      'Öğrenciler, öğretmenler ve Kürtçe öğrenenler için video, ses, kitap, etkileşimli oyunlar ve kelime sözlüğü.',
    search_placeholder: 'Ders, materyal veya kitap ara...',
    all_categories_label: 'Tüm Bölümler',
    filter_title: 'Filtreler',
    filter_level_all: 'Tüm Seviyeler',
    filter_media_all: 'Tüm Medyalar',
    reset_filters_btn: 'Filtreleri Temizle',
    list_all_title: 'Tüm Materyaller',
    list_count_suffix: 'materyal',
    loading_text: 'Materyaller yükleniyor...',
    empty_title: 'Henüz materyal bulunamadı',
    empty_subtitle:
      'Seçili filtrelere uygun materyal yok veya henüz materyal eklenmemiş.',
    empty_button: 'Yönetici Paneline Git',
    card_guide_badge: 'Öğretmen Rehberi',
    meta_level_prefix: 'Seviye:',
    meta_grade_prefix: 'Sınıf:',
    btn_open_material: 'Materyali Aç',
    tab_content: 'İçerik',
    tab_guide: 'Öğretmen Rehberi',
    guide_heading: 'Öğretmen Rehberi ve Notları',
    guide_empty_text: 'Bu materyal için henüz rehber notu yazılmamış.',
    guide_download_btn: 'Rehber PDF İndir',
    learn_title: 'Dil Öğrenme ve Oyunlar',
    learn_subtitle:
      'Eşleştirme, ilk harf, hafıza ve eksik harf oyunlarıyla Kürtçe harf ve kelimeleri öğren.',
    learn_xp_label: 'XP',
    learn_streak_suffix: 'Gün Seri',
    learn_done_badge: 'Aşama Tamamlandı',
    learn_stage_prefix: 'Aşama',
    learn_win_title: 'Tebrikler! Aşamayı başarıyla tamamladın.',
    learn_lose_title: 'Canların bitti — tekrar dene!',
    learn_replay_btn: 'Tekrar Oyna',
    learn_back_units_btn: 'Aşamalara Dön',
    learn_sentence_placeholder: 'Cümle kurmak için kelimeleri seç...',
    learn_check_btn: 'Kontrol Et',
    learn_next_btn: 'Sonraki Soru',
    learn_correct_msg: 'Harika! Cevabın doğru.',
    learn_wrong_prefix: 'Doğru cevap:',
    learn_type_choice: 'Çoktan Seçmeli',
    learn_type_sentence: 'Cümle Kurma',
    learn_type_match: 'Eşleştirme',
    learn_type_fill: 'Boşluk Doldurma',
    learn_type_image: 'Görsel Tanıma',
    mode_match_tab: '1. Eşleştirme (Kelime + Görsel)',
    mode_first_letter_tab: '2. İlk Harfi Bul',
    mode_memory_tab: '3. Hafıza Oyunu (Harf - Kelime)',
    mode_missing_letter_tab: '4. Eksik Harfi Doldur',
    first_letter_title: 'İlk Harf Oyunu: Kelime hangi harfle başlıyor?',
    first_letter_desc: 'Kelimeye veya görsele bak ve doğru başlangıç harfini seç.',
    memory_title: 'Hafıza Oyunu: Harf ve kelimesini eşleştir',
    memory_desc: 'İki kart aç; harf ve ilgili kelime eşleşirse çift bulunur.',
    missing_letter_title: 'Eksik Harf Oyunu: Eksik harfi seç ve kelimeyi tamamla',
    missing_letter_desc: 'Kelimedeki boşluğu (_) doğru harfle doldur.',
    alfabe_game_title: 'Kelime ve Görsel Eşleştirme Oyunu (ALFABE)',
    alfabe_game_desc: 'Bir kelime seç ve ardından ona uygun görsele tıkla.',
    alfabe_letters_suffix: 'harf/kelime',
    alfabe_prev_btn: 'Geri',
    alfabe_round_prefix: 'Tur',
    alfabe_next_btn: 'İleri',
    alfabe_words_col: 'Kelimeler',
    alfabe_images_col: 'Görseller',
    alfabe_match_ok: 'Doğru! Kelime ve görsel eşleşti.',
    alfabe_match_err: 'Yanlış! Bir daha dene.',
    alfabe_add_photo_title: 'Bilgisayardan görsel yükle',
    alfabe_photo_btn: 'Görsel',
    ferheng_search_placeholder: 'Kürtçe, Türkçe veya İngilizce kelime yaz...',
    ferheng_search_btn: 'Ara',
    ferheng_empty_text: 'Kelime bulunamadı.',
    pronounce_label: 'Telaffuz',
    favorite_label: 'Favori',
    add_favorite_label: 'Favorilere Ekle',
    in_favorite_label: 'Favorilerde',
    detail_label: 'Detay',
    admin_login_title: 'Yönetici Girişi',
    admin_login_desc: 'Yönetici şifresini gir',
    admin_login_btn: 'Giriş Yap',
    admin_logout_btn: 'Çıkış Yap',
    admin_add_material_title: 'Materyal Yükle',
    admin_edit_material_title: 'Materyali Düzenle',
    admin_field_title: 'Materyal Başlığı',
    admin_field_category: 'Kategori',
    admin_field_media_type: 'Medya Türü',
    admin_field_level: 'Seviye',
    admin_field_grade: 'Sınıf',
    admin_field_description: 'Açıklama',
    admin_upload_content_btn: 'Video / PDF / Slayt / Dosya Yükle',
    admin_upload_thumb_btn: 'Kapak Görseli Yükle',
    admin_upload_guide_pdf_btn: 'Öğretmen Rehberi PDF Yükle',
    admin_save_material_btn: 'Materyali Kaydet',
    admin_update_material_btn: 'Değişikliği Kaydet',
    footer_text: 'KurdiKlass — Kürtçe Eğitim Platformu'
  },
  EN: {
    brand_first: 'Kurdi',
    brand_second: 'Klass',
    nav_site: 'Site',
    nav_learn: 'Learn / Games',
    nav_ferheng: 'Dictionary',
    nav_admin: 'Admin',
    hero_badge: 'Kurdish Educational Platform (Kurmancî)',
    hero_title: 'Kurdish Materials, Lessons, Games & Dictionary in One Place',
    hero_subtitle:
      'Videos, audio, books, interactive games, and a word dictionary for learners and teachers.',
    search_placeholder: 'Search lessons, materials, or books...',
    all_categories_label: 'All Categories',
    filter_title: 'Filters',
    filter_level_all: 'All Levels',
    filter_media_all: 'All Media',
    reset_filters_btn: 'Reset Filters',
    list_all_title: 'All Materials',
    list_count_suffix: 'materials',
    loading_text: 'Loading materials...',
    empty_title: 'No materials found',
    empty_subtitle:
      'No materials match the selected filters or none have been added yet.',
    empty_button: 'Go to Admin Panel',
    card_guide_badge: 'Teacher Guide',
    meta_level_prefix: 'Level:',
    meta_grade_prefix: 'Grade:',
    btn_open_material: 'Open Material',
    tab_content: 'Content',
    tab_guide: 'Teacher Guide',
    guide_heading: 'Teacher Guide & Notes',
    guide_empty_text: 'No guide notes have been written for this material yet.',
    guide_download_btn: 'Download Guide PDF',
    learn_title: 'Language Learning & Games',
    learn_subtitle:
      'Learn Kurdish letters and words through matching, first letter, memory, and missing letter games.',
    learn_xp_label: 'XP',
    learn_streak_suffix: 'Day Streak',
    learn_done_badge: 'Units Done',
    learn_stage_prefix: 'Stage',
    learn_win_title: 'Well done! You completed the stage.',
    learn_lose_title: 'Out of hearts — try again!',
    learn_replay_btn: 'Play Again',
    learn_back_units_btn: 'Back to Stages',
    learn_sentence_placeholder: 'Pick words to build a sentence...',
    learn_check_btn: 'Check',
    learn_next_btn: 'Next Question',
    learn_correct_msg: 'Great! Your answer is correct.',
    learn_wrong_prefix: 'Correct answer:',
    learn_type_choice: 'Multiple Choice',
    learn_type_sentence: 'Sentence Building',
    learn_type_match: 'Matching',
    learn_type_fill: 'Fill in the Blank',
    learn_type_image: 'Image Recognition',
    mode_match_tab: '1. Matching (Word + Image)',
    mode_first_letter_tab: '2. Find First Letter',
    mode_memory_tab: '3. Memory Game (Letter - Word)',
    mode_missing_letter_tab: '4. Fill Missing Letter',
    first_letter_title: 'First Letter Game: Which letter does the word start with?',
    first_letter_desc: 'Look at the word or image and pick the right starting letter.',
    memory_title: 'Memory Game: Match the letter and its word',
    memory_desc: 'Flip two cards; matching a letter and its word makes a pair.',
    missing_letter_title: 'Missing Letter Game: Pick the missing letter and complete the word',
    missing_letter_desc: 'Fill the blank (_) in the word with the right letter.',
    alfabe_game_title: 'Word & Image Matching Game (ALFABE)',
    alfabe_game_desc: 'Select a word and then click its matching image.',
    alfabe_letters_suffix: 'letters/words',
    alfabe_prev_btn: 'Prev',
    alfabe_round_prefix: 'Round',
    alfabe_next_btn: 'Next',
    alfabe_words_col: 'Words',
    alfabe_images_col: 'Images',
    alfabe_match_ok: 'Correct! Word and image matched.',
    alfabe_match_err: 'Wrong! Try again.',
    alfabe_add_photo_title: 'Upload image from computer',
    alfabe_photo_btn: 'Image',
    ferheng_search_placeholder: 'Type a word in Kurdish, Turkish, or English...',
    ferheng_search_btn: 'Search',
    ferheng_empty_text: 'No word found.',
    pronounce_label: 'Pronunciation',
    favorite_label: 'Favorite',
    add_favorite_label: 'Add to Favorites',
    in_favorite_label: 'In Favorites',
    detail_label: 'Details',
    admin_login_title: 'Admin Sign In',
    admin_login_desc: 'Enter the admin passcode',
    admin_login_btn: 'Sign In',
    admin_logout_btn: 'Sign Out',
    admin_add_material_title: 'Upload Material',
    admin_edit_material_title: 'Edit Material',
    admin_field_title: 'Material Title',
    admin_field_category: 'Category',
    admin_field_media_type: 'Media Type',
    admin_field_level: 'Level',
    admin_field_grade: 'Grade',
    admin_field_description: 'Description',
    admin_upload_content_btn: 'Upload Video / PDF / Slide / File',
    admin_upload_thumb_btn: 'Upload Thumbnail',
    admin_upload_guide_pdf_btn: 'Upload Teacher Guide PDF',
    admin_save_material_btn: 'Save Material',
    admin_update_material_btn: 'Save Changes',
    footer_text: 'KurdiKlass — Kurdish Educational Platform'
  },
  DE: {
    brand_first: 'Kurdi',
    brand_second: 'Klass',
    nav_site: 'Startseite',
    nav_learn: 'Lernen / Spiele',
    nav_ferheng: 'Wörterbuch',
    nav_admin: 'Admin',
    hero_badge: 'Kurdische Bildungsplattform (Kurmancî)',
    hero_title: 'Kurdische Materialien, Lektionen, Spiele & Wörterbuch an einem Ort',
    hero_subtitle:
      'Videos, Audio, Bücher, interaktive Spiele und ein Wörterbuch für Lernende und Lehrkräfte.',
    search_placeholder: 'Nach Lektionen, Materialien oder Büchern suchen...',
    all_categories_label: 'Alle Kategorien',
    filter_title: 'Filter',
    filter_level_all: 'Alle Niveaus',
    filter_media_all: 'Alle Medien',
    reset_filters_btn: 'Filter zurücksetzen',
    list_all_title: 'Alle Materialien',
    list_count_suffix: 'Materialien',
    loading_text: 'Materialien werden geladen...',
    empty_title: 'Noch keine Materialien gefunden',
    empty_subtitle:
      'Keine Materialien passen zu den gewählten Filtern oder es wurden noch keine hinzugefügt.',
    empty_button: 'Zum Admin-Bereich',
    card_guide_badge: 'Lehrerhandreichung',
    meta_level_prefix: 'Niveau:',
    meta_grade_prefix: 'Klasse:',
    btn_open_material: 'Material öffnen',
    tab_content: 'Inhalt',
    tab_guide: 'Lehrerhandreichung',
    guide_heading: 'Lehrerhandreichung & Notizen',
    guide_empty_text: 'Für dieses Material wurden noch keine Hinweise hinterlegt.',
    guide_download_btn: 'Handreichung als PDF laden',
    learn_title: 'Sprachenlernen & Spiele',
    learn_subtitle:
      'Lerne kurdische Buchstaben und Wörter durch Zuordnen, Anfangsbuchstaben, Memory und Lückentext.',
    learn_xp_label: 'XP',
    learn_streak_suffix: 'Tage Serie',
    learn_done_badge: 'Einheiten fertig',
    learn_stage_prefix: 'Stufe',
    learn_win_title: 'Geschafft! Du hast die Stufe erfolgreich abgeschlossen.',
    learn_lose_title: 'Keine Herzen mehr — versuche es erneut!',
    learn_replay_btn: 'Nochmal spielen',
    learn_back_units_btn: 'Zurück zu den Stufen',
    learn_sentence_placeholder: 'Wähle Wörter, um einen Satz zu bilden...',
    learn_check_btn: 'Prüfen',
    learn_next_btn: 'Nächste Frage',
    learn_correct_msg: 'Super! Deine Antwort ist richtig.',
    learn_wrong_prefix: 'Richtige Antwort:',
    learn_type_choice: 'Multiple Choice',
    learn_type_sentence: 'Satzbau',
    learn_type_match: 'Zuordnung',
    learn_type_fill: 'Lückentext',
    learn_type_image: 'Bilderkennung',
    mode_match_tab: '1. Zuordnung (Wort + Bild)',
    mode_first_letter_tab: '2. Anfangsbuchstabe finden',
    mode_memory_tab: '3. Memory-Spiel (Buchstabe - Wort)',
    mode_missing_letter_tab: '4. Fehlenden Buchstaben ergänzen',
    first_letter_title: 'Anfangsbuchstaben-Spiel: Mit welchem Buchstaben beginnt das Wort?',
    first_letter_desc: 'Sieh dir das Wort oder Bild an und wähle den richtigen Anfangsbuchstaben.',
    memory_title: 'Memory-Spiel: Buchstabe und passendes Wort finden',
    memory_desc: 'Decke zwei Karten auf; Buchstabe und passendes Wort bilden ein Paar.',
    missing_letter_title: 'Lückenspiel: Fehlenden Buchstaben wählen und Wort vervollständigen',
    missing_letter_desc: 'Fülle die Lücke (_) im Wort mit dem richtigen Buchstaben.',
    alfabe_game_title: 'Wort- & Bild-Zuordnungsspiel (ALFABE)',
    alfabe_game_desc: 'Wähle ein Wort und klicke dann auf das passende Bild.',
    alfabe_letters_suffix: 'Buchstaben/Wörter',
    alfabe_prev_btn: 'Zurück',
    alfabe_round_prefix: 'Runde',
    alfabe_next_btn: 'Weiter',
    alfabe_words_col: 'Wörter',
    alfabe_images_col: 'Bilder',
    alfabe_match_ok: 'Richtig! Wort und Bild passen zusammen.',
    alfabe_match_err: 'Falsch! Versuche es noch einmal.',
    alfabe_add_photo_title: 'Bild vom Computer hochladen',
    alfabe_photo_btn: 'Bild',
    ferheng_search_placeholder: 'Wort auf Kurdisch, Türkisch oder Englisch eingeben...',
    ferheng_search_btn: 'Suchen',
    ferheng_empty_text: 'Kein Wort gefunden.',
    pronounce_label: 'Aussprache',
    favorite_label: 'Favorit',
    add_favorite_label: 'Zu Favoriten hinzufügen',
    in_favorite_label: 'In Favoriten',
    detail_label: 'Details',
    admin_login_title: 'Admin-Login',
    admin_login_desc: 'Admin-Passwort eingeben',
    admin_login_btn: 'Anmelden',
    admin_logout_btn: 'Abmelden',
    admin_add_material_title: 'Material hochladen',
    admin_edit_material_title: 'Material bearbeiten',
    admin_field_title: 'Materialtitel',
    admin_field_category: 'Kategorie',
    admin_field_media_type: 'Medientyp',
    admin_field_level: 'Niveau',
    admin_field_grade: 'Klasse',
    admin_field_description: 'Beschreibung',
    admin_upload_content_btn: 'Video / PDF / Folie / Datei hochladen',
    admin_upload_thumb_btn: 'Vorschaubild hochladen',
    admin_upload_guide_pdf_btn: 'Lehrerhandreichung PDF laden',
    admin_save_material_btn: 'Material speichern',
    admin_update_material_btn: 'Änderungen speichern',
    footer_text: 'KurdiKlass — Kurdische Bildungsplattform'
  },
  FR: {
    brand_first: 'Kurdi',
    brand_second: 'Klass',
    nav_site: 'Accueil',
    nav_learn: 'Apprendre / Jeux',
    nav_ferheng: 'Dictionnaire',
    nav_admin: 'Admin',
    hero_badge: 'Plateforme éducative kurde (Kurmancî)',
    hero_title: 'Ressources, cours, jeux et dictionnaire kurdes au même endroit',
    hero_subtitle:
      'Vidéos, audio, livres, jeux interactifs et dictionnaire pour apprenants et enseignants.',
    search_placeholder: 'Rechercher des cours, ressources ou livres...',
    all_categories_label: 'Toutes les catégories',
    filter_title: 'Filtres',
    filter_level_all: 'Tous les niveaux',
    filter_media_all: 'Tous les médias',
    reset_filters_btn: 'Réinitialiser les filtres',
    list_all_title: 'Toutes les ressources',
    list_count_suffix: 'ressources',
    loading_text: 'Chargement des ressources...',
    empty_title: 'Aucune ressource trouvée',
    empty_subtitle:
      'Aucune ressource ne correspond aux filtres ou aucune n’a encore été ajoutée.',
    empty_button: 'Aller au panneau Admin',
    card_guide_badge: 'Guide enseignant',
    meta_level_prefix: 'Niveau :',
    meta_grade_prefix: 'Classe :',
    btn_open_material: 'Ouvrir la ressource',
    tab_content: 'Contenu',
    tab_guide: 'Guide enseignant',
    guide_heading: 'Guide et notes de l’enseignant',
    guide_empty_text: 'Aucune note de guide n’a encore été rédigée.',
    guide_download_btn: 'Télécharger le guide PDF',
    learn_title: 'Apprentissage des langues et jeux',
    learn_subtitle:
      'Apprenez les lettres et mots kurdes avec l’association, la première lettre, la mémoire et la lettre manquante.',
    learn_xp_label: 'XP',
    learn_streak_suffix: 'Jours de suite',
    learn_done_badge: 'Unités terminées',
    learn_stage_prefix: 'Étape',
    learn_win_title: 'Bravo ! Vous avez terminé l’étape.',
    learn_lose_title: 'Plus de vies — réessayez !',
    learn_replay_btn: 'Rejouer',
    learn_back_units_btn: 'Retour aux étapes',
    learn_sentence_placeholder: 'Choisissez des mots pour construire une phrase...',
    learn_check_btn: 'Vérifier',
    learn_next_btn: 'Question suivante',
    learn_correct_msg: 'Bien joué ! Votre réponse est correcte.',
    learn_wrong_prefix: 'Bonne réponse :',
    learn_type_choice: 'Choix multiple',
    learn_type_sentence: 'Construction de phrase',
    learn_type_match: 'Association',
    learn_type_fill: 'Texte à trous',
    learn_type_image: 'Reconnaissance d’image',
    mode_match_tab: '1. Association (Mot + Image)',
    mode_first_letter_tab: '2. Trouver la première lettre',
    mode_memory_tab: '3. Jeu de mémoire (Lettre - Mot)',
    mode_missing_letter_tab: '4. Compléter la lettre manquante',
    first_letter_title: 'Jeu de la première lettre : par quelle lettre commence le mot ?',
    first_letter_desc: 'Regardez le mot ou l’image et choisissez la bonne lettre initiale.',
    memory_title: 'Jeu de mémoire : associez la lettre et son mot',
    memory_desc: 'Retournez deux cartes ; la lettre et le mot correspondant forment une paire.',
    missing_letter_title: 'Jeu de la lettre manquante : choisissez la lettre et complétez le mot',
    missing_letter_desc: 'Remplissez le blanc (_) dans le mot avec la bonne lettre.',
    alfabe_game_title: 'Jeu d’association mot et image (ALFABE)',
    alfabe_game_desc: 'Sélectionnez un mot puis cliquez sur l’image correspondante.',
    alfabe_letters_suffix: 'lettres/mots',
    alfabe_prev_btn: 'Préc.',
    alfabe_round_prefix: 'Manche',
    alfabe_next_btn: 'Suiv.',
    alfabe_words_col: 'Mots',
    alfabe_images_col: 'Images',
    alfabe_match_ok: 'Correct ! Le mot et l’image correspondent.',
    alfabe_match_err: 'Incorrect ! Réessayez.',
    alfabe_add_photo_title: 'Téléverser une image depuis l’ordinateur',
    alfabe_photo_btn: 'Image',
    ferheng_search_placeholder: 'Écrire un mot en kurde, turc ou anglais...',
    ferheng_search_btn: 'Rechercher',
    ferheng_empty_text: 'Aucun mot trouvé.',
    pronounce_label: 'Prononciation',
    favorite_label: 'Favori',
    add_favorite_label: 'Ajouter aux favoris',
    in_favorite_label: 'Dans les favoris',
    detail_label: 'Détails',
    admin_login_title: 'Connexion Admin',
    admin_login_desc: 'Entrez le code d’accès admin',
    admin_login_btn: 'Se connecter',
    admin_logout_btn: 'Se déconnecter',
    admin_add_material_title: 'Importer une ressource',
    admin_edit_material_title: 'Modifier la ressource',
    admin_field_title: 'Titre de la ressource',
    admin_field_category: 'Catégorie',
    admin_field_media_type: 'Type de média',
    admin_field_level: 'Niveau',
    admin_field_grade: 'Classe',
    admin_field_description: 'Description',
    admin_upload_content_btn: 'Importer vidéo / PDF / diapo / fichier',
    admin_upload_thumb_btn: 'Importer miniature',
    admin_upload_guide_pdf_btn: 'Importer guide PDF enseignant',
    admin_save_material_btn: 'Enregistrer la ressource',
    admin_update_material_btn: 'Enregistrer les modifications',
    footer_text: 'KurdiKlass — Plateforme éducative kurde'
  },
  IT: {
    brand_first: 'Kurdi',
    brand_second: 'Klass',
    nav_site: 'Sito',
    nav_learn: 'Impara / Giochi',
    nav_ferheng: 'Dizionario',
    nav_admin: 'Admin',
    hero_badge: 'Piattaforma educativa curda (Kurmancî)',
    hero_title: 'Materiali, lezioni, giochi e dizionario curdi in un solo posto',
    hero_subtitle:
      'Video, audio, libri, giochi interattivi e dizionario per studenti e insegnanti.',
    search_placeholder: 'Cerca lezioni, materiali o libri...',
    all_categories_label: 'Tutte le categorie',
    filter_title: 'Filtri',
    filter_level_all: 'Tutti i livelli',
    filter_media_all: 'Tutti i media',
    reset_filters_btn: 'Reimposta filtri',
    list_all_title: 'Tutti i materiali',
    list_count_suffix: 'materiali',
    loading_text: 'Caricamento materiali...',
    empty_title: 'Nessun materiale trovato',
    empty_subtitle:
      'Nessun materiale corrisponde ai filtri o non è stato ancora aggiunto.',
    empty_button: 'Vai al pannello Admin',
    card_guide_badge: 'Guida docente',
    meta_level_prefix: 'Livello:',
    meta_grade_prefix: 'Classe:',
    btn_open_material: 'Apri materiale',
    tab_content: 'Contenuto',
    tab_guide: 'Guida docente',
    guide_heading: 'Guida e note per il docente',
    guide_empty_text: 'Non sono ancora state inserite note guida per questo materiale.',
    guide_download_btn: 'Scarica guida PDF',
    learn_title: 'Apprendimento lingue e giochi',
    learn_subtitle:
      'Impara lettere e parole curde con abbinamento, prima lettera, memoria e lettera mancante.',
    learn_xp_label: 'XP',
    learn_streak_suffix: 'Giorni di fila',
    learn_done_badge: 'Unità completate',
    learn_stage_prefix: 'Fase',
    learn_win_title: 'Ottimo! Hai completato la fase.',
    learn_lose_title: 'Cuori esauriti — riprova!',
    learn_replay_btn: 'Gioca ancora',
    learn_back_units_btn: 'Torna alle fasi',
    learn_sentence_placeholder: 'Scegli le parole per formare una frase...',
    learn_check_btn: 'Controlla',
    learn_next_btn: 'Prossima domanda',
    learn_correct_msg: 'Bravo! La risposta è corretta.',
    learn_wrong_prefix: 'Risposta corretta:',
    learn_type_choice: 'Scelta multipla',
    learn_type_sentence: 'Costruzione frase',
    learn_type_match: 'Abbinamento',
    learn_type_fill: 'Completa lo spazio',
    learn_type_image: 'Riconoscimento immagine',
    mode_match_tab: '1. Abbinamento (Parola + Immagine)',
    mode_first_letter_tab: '2. Trova la prima lettera',
    mode_memory_tab: '3. Gioco di memoria (Lettera - Parola)',
    mode_missing_letter_tab: '4. Completa la lettera mancante',
    first_letter_title: 'Gioco della prima lettera: con quale lettera inizia la parola?',
    first_letter_desc: 'Guarda la parola o l’immagine e scegli la lettera iniziale giusta.',
    memory_title: 'Gioco di memoria: abbina lettera e parola',
    memory_desc: 'Gira due carte; lettera e parola corrispondente formano una coppia.',
    missing_letter_title: 'Gioco lettera mancante: scegli la lettera e completa la parola',
    missing_letter_desc: 'Riempi lo spazio (_) nella parola con la lettera giusta.',
    alfabe_game_title: 'Gioco di abbinamento parola e immagine (ALFABE)',
    alfabe_game_desc: 'Seleziona una parola e poi clicca sull’immagine corrispondente.',
    alfabe_letters_suffix: 'lettere/parole',
    alfabe_prev_btn: 'Indietro',
    alfabe_round_prefix: 'Turno',
    alfabe_next_btn: 'Avanti',
    alfabe_words_col: 'Parole',
    alfabe_images_col: 'Immagini',
    alfabe_match_ok: 'Corretto! Parola e immagine abbinate.',
    alfabe_match_err: 'Sbagliato! Riprova.',
    alfabe_add_photo_title: 'Carica immagine dal computer',
    alfabe_photo_btn: 'Immagine',
    ferheng_search_placeholder: 'Scrivi una parola in curdo, turco o inglese...',
    ferheng_search_btn: 'Cerca',
    ferheng_empty_text: 'Nessuna parola trovata.',
    pronounce_label: 'Pronuncia',
    favorite_label: 'Preferito',
    add_favorite_label: 'Aggiungi ai preferiti',
    in_favorite_label: 'Nei preferiti',
    detail_label: 'Dettagli',
    admin_login_title: 'Accesso Admin',
    admin_login_desc: 'Inserisci il codice admin',
    admin_login_btn: 'Accedi',
    admin_logout_btn: 'Esci',
    admin_add_material_title: 'Carica materiale',
    admin_edit_material_title: 'Modifica materiale',
    admin_field_title: 'Titolo materiale',
    admin_field_category: 'Categoria',
    admin_field_media_type: 'Tipo di media',
    admin_field_level: 'Livello',
    admin_field_grade: 'Classe',
    admin_field_description: 'Descrizione',
    admin_upload_content_btn: 'Carica video / PDF / slide / file',
    admin_upload_thumb_btn: 'Carica copertina',
    admin_upload_guide_pdf_btn: 'Carica PDF guida docente',
    admin_save_material_btn: 'Salva materiale',
    admin_update_material_btn: 'Salva modifiche',
    footer_text: 'KurdiKlass — Piattaforma educativa curda'
  }
};

const BUILTIN_DICTIONARY = [
  {
    id: 'b-1',
    word: 'av',
    part_of_speech: 'navdêr',
    meaning_ku: 'Şileya bêreng û bêbêhn a jiyanê',
    meaning_tr: 'su',
    meaning_en: 'water',
    example_sentence: 'Zarok ava sar vexwar.',
    meanings_i18n: {
      KU: 'Şileya bêreng û bêbêhn a jiyanê',
      TR: 'su',
      EN: 'water',
      DE: 'Wasser',
      FR: 'eau',
      IT: 'acqua'
    },
    examples_i18n: {
      KU: 'Zarok ava sar vexwar.'
    }
  },
  {
    id: 'b-2',
    word: 'bijîşk',
    part_of_speech: 'navdêr',
    meaning_ku: 'Kesê ku nexweşiyan derman dike',
    meaning_tr: 'doktor, hekim',
    meaning_en: 'doctor, physician',
    example_sentence: 'Bijîşk li nexweşxaneyê kar dike.',
    meanings_i18n: {
      KU: 'Kesê ku nexweşiyan derman dike',
      TR: 'doktor, hekim',
      EN: 'doctor, physician',
      DE: 'Arzt',
      FR: 'médecin',
      IT: 'medico'
    },
    examples_i18n: {
      KU: 'Bijîşk li nexweşxaneyê kar dike.'
    }
  },
  {
    id: 'b-3',
    word: 'heval',
    part_of_speech: 'navdêr',
    meaning_ku: 'Dost, hevrê, kesê nêzîk',
    meaning_tr: 'arkadaş, dost',
    meaning_en: 'friend',
    example_sentence: 'Hevalên min îro hatin serdana min.',
    meanings_i18n: {
      KU: 'Dost, hevrê, kesê nêzîk',
      TR: 'arkadaş, dost',
      EN: 'friend',
      DE: 'Freund',
      FR: 'ami',
      IT: 'amico'
    },
    examples_i18n: {
      KU: 'Hevalên min îro hatin serdana min.'
    }
  },
  {
    id: 'b-4',
    word: 'pirtûk',
    part_of_speech: 'navdêr',
    meaning_ku: 'Berhema nivîskî ya çapkirî',
    meaning_tr: 'kitap',
    meaning_en: 'book',
    example_sentence: 'Ez her şev pirtûkekê dixwînim.',
    meanings_i18n: {
      KU: 'Berhema nivîskî ya çapkirî',
      TR: 'kitap',
      EN: 'book',
      DE: 'Buch',
      FR: 'livre',
      IT: 'libro'
    },
    examples_i18n: {
      KU: 'Ez her şev pirtûkekê dixwînim.'
    }
  },
  {
    id: 'b-5',
    word: 'agir',
    part_of_speech: 'navdêr',
    meaning_ku: 'Germahî û ronahiya şewatê',
    meaning_tr: 'ateş',
    meaning_en: 'fire',
    example_sentence: 'Li çiyê agir vêket.',
    meanings_i18n: {
      KU: 'Germahî û ronahiya şewatê',
      TR: 'ateş',
      EN: 'fire',
      DE: 'Feuer',
      FR: 'feu',
      IT: 'fuoco'
    },
    examples_i18n: {
      KU: 'Li çiyê agir vêket.'
    }
  },
  {
    id: 'b-6',
    word: 'berf',
    part_of_speech: 'navdêr',
    meaning_ku: 'Dilopên cemidî yên spî yên ku di zivistanê de dibarin',
    meaning_tr: 'kar',
    meaning_en: 'snow',
    example_sentence: 'Îro li gund berf bariye.',
    meanings_i18n: {
      KU: 'Dilopên cemidî yên spî yên ku di zivistanê de dibarin',
      TR: 'kar',
      EN: 'snow',
      DE: 'Schnee',
      FR: 'neige',
      IT: 'neve'
    },
    examples_i18n: {
      KU: 'Îro li gund berf bariye.'
    }
  },
  {
    id: 'b-7',
    word: 'zarok',
    part_of_speech: 'navdêr',
    meaning_ku: 'Mirovê biçûk, kur an keç',
    meaning_tr: 'çocuk',
    meaning_en: 'child',
    example_sentence: 'Zarok li hewşê dilîzin.',
    meanings_i18n: {
      KU: 'Mirovê biçûk, kur an keç',
      TR: 'çocuk',
      EN: 'child',
      DE: 'Kind',
      FR: 'enfant',
      IT: 'bambino'
    },
    examples_i18n: {
      KU: 'Zarok li hewşê dilîzin.'
    }
  },
  {
    id: 'b-8',
    word: 'ziman',
    part_of_speech: 'navdêr',
    meaning_ku: 'Sîstema axaftin û nivîsandinê ya mirovan',
    meaning_tr: 'dil',
    meaning_en: 'language',
    example_sentence: 'Zimanê Kurdî pir dewlemend e.',
    meanings_i18n: {
      KU: 'Sîstema axaftin û nivîsandinê ya mirovan',
      TR: 'dil',
      EN: 'language',
      DE: 'Sprache',
      FR: 'langue',
      IT: 'lingua'
    },
    examples_i18n: {
      KU: 'Zimanê Kurdî pir dewlemend e.'
    }
  }
];
export default function App() {
  const [selectedLang, setSelectedLang] = useState(() => {
    try {
      const saved = localStorage.getItem('kk_lang');
      return saved && UI_TRANSLATIONS[saved] ? saved : 'KU';
    } catch {
      return 'KU';
    }
  });

  const [customUiTranslations, setCustomUiTranslations] = useState({});
  const [adminUiEditLang, setAdminUiEditLang] = useState('KU');
  const [adminUiMsg, setAdminUiMsg] = useState('');

  const ui = useMemo(() => {
    const base = UI_TRANSLATIONS[selectedLang] || UI_TRANSLATIONS.KU;
    const custom = customUiTranslations[selectedLang] || {};
    return { ...base, ...custom };
  }, [selectedLang, customUiTranslations]);

  const handleSelectLanguage = (code) => {
    const normalized = String(code || 'KU').toUpperCase();
    const target = UI_TRANSLATIONS[normalized] ? normalized : 'KU';
    setSelectedLang(target);
    try {
      localStorage.setItem('kk_lang', target);
    } catch {
      // ignore storage errors
    }
  };

  useEffect(() => {
    document.documentElement.lang = selectedLang.toLowerCase();
    document.documentElement.dir = selectedLang === 'CKB' ? 'rtl' : 'ltr';
  }, [selectedLang]);

  const [activeView, setActiveView] = useState('site');
  const [materials, setMaterials] = useState([]);
  const [categories, setCategories] = useState(DEFAULT_CATEGORIES);
  const [loading, setLoading] = useState(true);
  const [errorMsg, setErrorMsg] = useState('');

  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [selectedLevel, setSelectedLevel] = useState('all');
  const [selectedMedia, setSelectedMedia] = useState('all');

  const [activeMaterial, setActiveMaterial] = useState(null);
  const [modalTab, setModalTab] = useState('content');

  const [isAdmin, setIsAdmin] = useState(false);
  const [passcodeInput, setPasscodeInput] = useState('');
  const [authError, setAuthError] = useState('');
  const [adminTab, setAdminTab] = useState('materials');
  const [editingId, setEditingId] = useState(null);
  const [adminMsg, setAdminMsg] = useState('');
  const [submitting, setSubmitting] = useState(false);

  const [title, setTitle] = useState('');
  const [category, setCategory] = useState('zarok');
  const [level, setLevel] = useState(DEFAULT_LEVELS[0]);
  const [grade, setGrade] = useState(DEFAULT_GRADES[0]);
  const [mediaType, setMediaType] = useState('video');
  const [description, setDescription] = useState('');
  const [contentUrl, setContentUrl] = useState('');
  const [thumbnailUrl, setThumbnailUrl] = useState('');
  const [teacherGuide, setTeacherGuide] = useState('');
  const [guidePdfUrl, setGuidePdfUrl] = useState('');
  const [uploadingField, setUploadingField] = useState('');

  const [newCatName, setNewCatName] = useState('');
  const [newCatSlug, setNewCatSlug] = useState('');
  const [catMsg, setCatMsg] = useState('');
  const [editingCatSlug, setEditingCatSlug] = useState('');
  const [editingCatName, setEditingCatName] = useState('');

  const [exercises, setExercises] = useState([]);
  const [gamesReset, setGamesReset] = useState(false);
  const [exMsg, setExMsg] = useState('');
  const [editingExercise, setEditingExercise] = useState(null);

  const [alfabeWordBank, setAlfabeWordBank] = useState(() => {
    try {
      const ver = localStorage.getItem('kk_alfabe_bank_ver_v1');
      if (ver !== ALFABE_STORAGE_VERSION) {
        localStorage.setItem('kk_alfabe_bank_ver_v1', ALFABE_STORAGE_VERSION);
        localStorage.setItem(
          'kk_alfabe_bank_v1',
          JSON.stringify(ALFABE_DEFAULT_WORDS)
        );
        return ALFABE_DEFAULT_WORDS;
      }
      const raw = localStorage.getItem('kk_alfabe_bank_v1');
      const parsed = raw ? JSON.parse(raw) : null;
      return Array.isArray(parsed) && parsed.length > 0
        ? parsed
        : ALFABE_DEFAULT_WORDS;
    } catch {
      return ALFABE_DEFAULT_WORDS;
    }
  });

  useEffect(() => {
    try {
      localStorage.setItem(
        'kk_alfabe_bank_ver_v1',
        ALFABE_STORAGE_VERSION
      );
      localStorage.setItem(
        'kk_alfabe_bank_v1',
        JSON.stringify(alfabeWordBank)
      );
    } catch {
      // ignore storage errors
    }
  }, [alfabeWordBank]);

  const inlinePhotoInputRef = useRef(null);
  const inlinePhotoContextRef = useRef(null);
  const [inlinePhotoSaving, setInlinePhotoSaving] = useState(false);

  const [xpPoints, setXpPoints] = useState(120);
  const [streakDays, setStreakDays] = useState(4);
  const [completedUnits, setCompletedUnits] = useState([]);

  const [dictQuery, setDictQuery] = useState('');
  const [dictResults, setDictResults] = useState([]);
  const [dictLoading, setDictLoading] = useState(false);
  const [dictError, setDictError] = useState('');
  const [selectedDictWord, setSelectedDictWord] = useState(null);
  const [favoriteWords, setFavoriteWords] = useState(() => {
    try {
      const raw = localStorage.getItem('kk_fav_words_v1');
      return raw ? JSON.parse(raw) : ['av', 'pirtûk', 'heval'];
    } catch {
      return ['av', 'pirtûk', 'heval'];
    }
  });
  const [customDictionary, setCustomDictionary] = useState([]);
  const [newDictWord, setNewDictWord] = useState('');
  const [newDictPos, setNewDictPos] = useState('navdêr');
  const [newDictKu, setNewDictKu] = useState('');
  const [newDictTr, setNewDictTr] = useState('');
  const [newDictEn, setNewDictEn] = useState('');
  const [newDictExample, setNewDictExample] = useState('');
  const [dictAdminMsg, setDictAdminMsg] = useState('');
  const [audioStatusMsg, setAudioStatusMsg] = useState('');

  const getCategoryName = (slug) => {
    const rawSlug = String(slug || '').trim();
    const lowerSlug = rawSlug.toLowerCase();
    const found = categories.find(
      (c) =>
        String(c.slug || '').toLowerCase() === lowerSlug ||
        String(c.name || '').toLowerCase() === lowerSlug
    );
    const candidateName = found?.name || rawSlug;
    const normalizedKey = CATEGORY_I18N[lowerSlug]
      ? lowerSlug
      : CATEGORY_NAME_TO_KEY[lowerSlug] ||
        CATEGORY_NAME_TO_KEY[String(candidateName).toLowerCase()];

    if (normalizedKey && CATEGORY_I18N[normalizedKey]?.[selectedLang]) {
      return CATEGORY_I18N[normalizedKey][selectedLang];
    }
    return candidateName;
  };

  const dynamicMediaTypes = useMemo(
    () =>
      DEFAULT_MEDIA_TYPES.map((m) => ({
        ...m,
        label: MEDIA_LABELS_I18N[m.id]?.[selectedLang] || m.label
      })),
    [selectedLang]
  );

  const dynamicLevels = useMemo(() => {
    if (selectedLang === 'TR') {
      return ['Başlangıç (A1-A2)', 'Orta (B1-B2)', 'İleri (C1-C2)', 'Çocuk'];
    }
    if (selectedLang === 'EN') {
      return ['Beginner (A1-A2)', 'Intermediate (B1-B2)', 'Advanced (C1-C2)', 'Kids'];
    }
    if (selectedLang === 'DE') {
      return ['Anfänger (A1-A2)', 'Mittelstufe (B1-B2)', 'Fortgeschritten (C1-C2)', 'Kinder'];
    }
    if (selectedLang === 'FR') {
      return ['Débutant (A1-A2)', 'Intermédiaire (B1-B2)', 'Avancé (C1-C2)', 'Enfants'];
    }
    if (selectedLang === 'IT') {
      return ['Principiante (A1-A2)', 'Intermedio (B1-B2)', 'Avanzato (C1-C2)', 'Bambini'];
    }
    return DEFAULT_LEVELS;
  }, [selectedLang]);

  const dynamicGrades = useMemo(() => {
    if (selectedLang === 'TR') {
      return ['1-4. Sınıf', '5-8. Sınıf', 'Lise / Üniversite', 'Tüm Seviyeler'];
    }
    if (selectedLang === 'EN') {
      return ['Grades 1-4', 'Grades 5-8', 'High School / University', 'All Levels'];
    }
    if (selectedLang === 'DE') {
      return ['Klassen 1-4', 'Klassen 5-8', 'Gymnasium / Universität', 'Alle Stufen'];
    }
    if (selectedLang === 'FR') {
      return ['Classes 1-4', 'Classes 5-8', 'Lycée / Université', 'Tous niveaux'];
    }
    if (selectedLang === 'IT') {
      return ['Classi 1-4', 'Classi 5-8', 'Scuola sup. / Università', 'Tutti i livelli'];
    }
    return DEFAULT_GRADES;
  }, [selectedLang]);

  const fetchExercises = async () => {
    try {
      const { data, error } = await supabase
        .from('kurmanci_exercises')
        .select('*')
        .order('id', { ascending: true });
      if (error) {
        console.warn('Exercises fetch:', error.message);
        return;
      }
      if (Array.isArray(data)) {
        setExercises(data);
        if (data.length > 0) setGamesReset(false);
      }
    } catch (e) {
      console.warn('Exercises error:', e);
    }
  };

  const fetchMaterials = async () => {
    setLoading(true);
    setErrorMsg('');
    try {
      const { data, error } = await supabase
        .from('materials')
        .select('*')
        .order('created_at', { ascending: false });
      if (error) throw error;
      setMaterials(data || []);
    } catch (err) {
      console.error('Supabase fetch error:', err);
      setErrorMsg(err.message || 'Materyal nehatin barkirin.');
    } finally {
      setLoading(false);
    }
  };

  const fetchCategories = async () => {
    try {
      const { data, error } = await supabase
        .from('categories')
        .select('*')
        .order('name', { ascending: true });
      if (!error && Array.isArray(data) && data.length > 0) {
        const merged = [...DEFAULT_CATEGORIES];
        data.forEach((row) => {
          if (!merged.some((m) => m.slug === row.slug)) {
            merged.push({ slug: row.slug, name: row.name });
          }
        });
        setCategories(merged);
      }
    } catch {
      // keep default categories
    }
  };

  useEffect(() => {
    fetchMaterials();
    fetchCategories();
    fetchExercises();
  }, []);

  const uploadFileToStorage = async (file, folder = 'general') => {
    const ext = file.name.split('.').pop() || 'bin';
    const fileName = `${folder}/${Date.now()}-${Math.random()
      .toString(36)
      .slice(2, 8)}.${ext}`;
    const { error: uploadError } = await supabase.storage
      .from('kurdiklass-media')
      .upload(fileName, file, { cacheControl: '3600', upsert: false });
    if (uploadError) throw uploadError;
    const { data } = supabase.storage
      .from('kurdiklass-media')
      .getPublicUrl(fileName);
    return data?.publicUrl || '';
  };

  const handleInlinePhotoPicked = async (e) => {
    const file = e.target.files?.[0];
    const ctx = inlinePhotoContextRef.current;
    e.target.value = '';
    if (!file || !ctx) return;

    setInlinePhotoSaving(true);
    setExMsg('');
    try {
      const publicUrl = await uploadFileToStorage(file, 'alfabe-inline');
      if (!publicUrl) throw new Error('URL nehat çêkirin.');

      if (ctx.mode === 'alfabe_word' && ctx.wordItem?.id) {
        setAlfabeWordBank((prev) =>
          prev.map((w) =>
            w.id === ctx.wordItem.id ? { ...w, image_url: publicUrl } : w
          )
        );
        setExMsg(`Wêneya "${ctx.wordItem.word}" hat barkirin.`);
      } else if (ctx.exerciseId) {
        const { error } = await supabase
          .from('kurmanci_exercises')
          .update({ image_url: publicUrl })
          .eq('id', ctx.exerciseId);
        if (error) throw error;
        await fetchExercises();
        setExMsg('Wêneya pirsê hat nûkirin.');
      }
    } catch (err) {
      setExMsg('Çewtî di barkirina wêneyî de: ' + err.message);
    } finally {
      setInlinePhotoSaving(false);
      inlinePhotoContextRef.current = null;
    }
  };

  const handleTriggerPhotoUpload = (e, ctx) => {
    e.stopPropagation();
    inlinePhotoContextRef.current = ctx;
    inlinePhotoInputRef.current?.click();
  };

  const filteredMaterials = useMemo(() => {
    return materials.filter((item) => {
      if (selectedCategory !== 'all' && item.category !== selectedCategory) {
        return false;
      }
      if (selectedLevel !== 'all' && item.level !== selectedLevel) {
        return false;
      }
      if (selectedMedia !== 'all' && item.media_type !== selectedMedia) {
        return false;
      }
      if (searchQuery.trim()) {
        const q = searchQuery.toLowerCase().trim();
        const hay = `${item.title || ''} ${item.description || ''} ${
          item.category || ''
        } ${item.level || ''} ${item.grade || ''}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });
  }, [
    materials,
    selectedCategory,
    selectedLevel,
    selectedMedia,
    searchQuery
  ]);

  const resetForm = () => {
    setEditingId(null);
    setTitle('');
    setCategory('zarok');
    setLevel(dynamicLevels[0] || DEFAULT_LEVELS[0]);
    setGrade(dynamicGrades[0] || DEFAULT_GRADES[0]);
    setMediaType('video');
    setDescription('');
    setContentUrl('');
    setThumbnailUrl('');
    setTeacherGuide('');
    setGuidePdfUrl('');
  };

  const handleEditClick = (item) => {
    setEditingId(item.id);
    setTitle(item.title || '');
    setCategory(item.category || 'zarok');
    setLevel(item.level || DEFAULT_LEVELS[0]);
    setGrade(item.grade || DEFAULT_GRADES[0]);
    setMediaType(item.media_type || 'video');
    setDescription(item.description || '');
    setContentUrl(item.content_url || '');
    setThumbnailUrl(item.thumbnail_url || '');
    setTeacherGuide(item.teacher_guide || '');
    setGuidePdfUrl(item.guide_pdf_url || '');
    setAdminMsg('');
    setActiveView('admin');
    setAdminTab('materials');
  };

  const handleDeleteClick = async (id) => {
    setAdminMsg('');
    try {
      const { error } = await supabase.from('materials').delete().eq('id', id);
      if (error) throw error;
      setMaterials((prev) => prev.filter((m) => m.id !== id));
      setAdminMsg('Materyal hat jêbirin.');
    } catch (err) {
      setAdminMsg('Jêbirin bi ser neket: ' + err.message);
    }
  };

  const handleSaveMaterial = async (e) => {
    e.preventDefault();
    setSubmitting(true);
    setAdminMsg('');
    try {
      const payload = {
        title: title.trim(),
        category,
        level,
        grade,
        media_type: mediaType,
        description: description.trim(),
        content_url: contentUrl.trim(),
        thumbnail_url: thumbnailUrl.trim(),
        teacher_guide: teacherGuide.trim(),
        guide_pdf_url: guidePdfUrl.trim()
      };

      if (editingId) {
        const { error } = await supabase
          .from('materials')
          .update(payload)
          .eq('id', editingId);
        if (error) throw error;
        setAdminMsg('Materyal hat nûkirin.');
      } else {
        const { error } = await supabase.from('materials').insert([payload]);
        if (error) throw error;
        setAdminMsg('Materyala nû hat zêdekirin.');
      }

      resetForm();
      await fetchMaterials();
    } catch (err) {
      setAdminMsg('Tomarkirin bi ser neket: ' + err.message);
    } finally {
      setSubmitting(false);
    }
  };

  const handleFileUploadForField = async (e, fieldName, folder) => {
    const file = e.target.files?.[0];
    e.target.value = '';
    if (!file) return;

    if (file.size > MAX_UPLOAD_BYTES) {
      setAdminMsg(
        `Dosya boyutu çok büyük (${(file.size / (1024 * 1024)).toFixed(
          1
        )} MB). Maksimum sınır 100 MB.`
      );
      return;
    }

    setUploadingField(fieldName);
    setAdminMsg('');
    try {
      const url = await uploadFileToStorage(file, folder);
      if (!url) {
        throw new Error('Public URL nehat çêkirin.');
      }

      const lowerName = file.name.toLowerCase();
      if (fieldName === 'content') {
        setContentUrl(url);
        if (lowerName.endsWith('.pdf')) {
          setMediaType('pdf');
        } else if (
          lowerName.endsWith('.mp4') ||
          lowerName.endsWith('.webm') ||
          lowerName.endsWith('.mov') ||
          file.type.startsWith('video/')
        ) {
          setMediaType('video');
        } else if (
          lowerName.endsWith('.ppt') ||
          lowerName.endsWith('.pptx') ||
          lowerName.endsWith('.odp')
        ) {
          setMediaType('pdf');
        }
      }
      if (fieldName === 'thumb') setThumbnailUrl(url);
      if (fieldName === 'guidePdf') setGuidePdfUrl(url);

      setAdminMsg(`"${file.name}" başarıyla yüklendi.`);
    } catch (err) {
      const msg = err?.message || 'Bilinmeyen yükleme hatası';
      setAdminMsg(
        `Yükleme başarısız (${file.name}): ${msg}. Supabase Storage "kurdiklass-media" bucket ayarlarını ve MIME/boyut izinlerini kontrol edin.`
      );
    } finally {
      setUploadingField('');
    }
  };

  const handleAddCategory = async (e) => {
    e.preventDefault();
    setCatMsg('');
    const cleanName = newCatName.trim();
    const cleanSlug = (
      newCatSlug.trim() ||
      cleanName
        .toLowerCase()
        .replace(/[^a-z0-9]+/g, '-')
        .replace(/(^-|-$)/g, '')
    ).trim();
    if (!cleanName || !cleanSlug) return;

    try {
      const { error } = await supabase
        .from('categories')
        .upsert([{ name: cleanName, slug: cleanSlug }], { onConflict: 'slug' });
      if (error) throw error;
      setCategories((prev) => {
        const exists = prev.some((c) => c.slug === cleanSlug);
        if (exists) {
          return prev.map((c) =>
            c.slug === cleanSlug ? { ...c, name: cleanName } : c
          );
        }
        return [...prev, { slug: cleanSlug, name: cleanName }];
      });
      setNewCatName('');
      setNewCatSlug('');
      setCatMsg('Beş hat tomarkirin.');
    } catch (err) {
      setCatMsg('Çewtî: ' + err.message);
    }
  };

  const handleSaveEditedCategory = async (slug) => {
    if (!editingCatName.trim()) return;
    setCatMsg('');
    try {
      const { error } = await supabase
        .from('categories')
        .update({ name: editingCatName.trim() })
        .eq('slug', slug);
      if (error) throw error;
      setCategories((prev) =>
        prev.map((c) =>
          c.slug === slug ? { ...c, name: editingCatName.trim() } : c
        )
      );
      setEditingCatSlug('');
      setEditingCatName('');
      setCatMsg('Navê beşê hat guhertin.');
    } catch (err) {
      setCatMsg('Çewtî: ' + err.message);
    }
  };

  const handleDeleteCategory = async (slug) => {
    setCatMsg('');
    try {
      await supabase.from('categories').delete().eq('slug', slug);
      setCategories((prev) => prev.filter((c) => c.slug !== slug));
      if (selectedCategory === slug) setSelectedCategory('all');
      setCatMsg('Beş hat jêbirin.');
    } catch (err) {
      setCatMsg('Çewtî: ' + err.message);
    }
  };

  const combinedDictionary = useMemo(() => {
    const map = new Map();
    BUILTIN_DICTIONARY.forEach((item) => {
      map.set(item.word.toLowerCase(), item);
    });
    customDictionary.forEach((item) => {
      map.set(item.word.toLowerCase(), item);
    });
    return Array.from(map.values());
  }, [customDictionary]);

  const runDictionarySearch = useCallback(
    async (rawQuery) => {
      const q = String(rawQuery || '').trim().toLowerCase();
      setDictError('');
      setDictLoading(true);
      try {
        let wikiMatches = [];
        if (q) {
          try {
            const url = `https://ku.wiktionary.org/w/api.php?action=opensearch&search=${encodeURIComponent(
              q
            )}&limit=6&namespace=0&format=json&origin=*`;
            const res = await fetch(url);
            if (res.ok) {
              const json = await res.json();
              const titles = Array.isArray(json?.[1]) ? json[1] : [];
              const descs = Array.isArray(json?.[2]) ? json[2] : [];
              const links = Array.isArray(json?.[3]) ? json[3] : [];
              wikiMatches = titles.map((t, idx) => ({
                id: `wiki-${t}-${idx}`,
                word: t,
                part_of_speech: 'Wîkîferheng',
                meaning_ku: descs[idx] || 'Pênase li ser Wîkîferhengê heye.',
                meaning_tr: '',
                meaning_en: '',
                example_sentence: '',
                wiki_url: links[idx] || ''
              }));
            }
          } catch {
            // ignore network errors from wiktionary
          }
        }

        const localMatches = combinedDictionary.filter((entry) => {
          if (!q) return true;
          const allMeanings = Object.values(entry.meanings_i18n || {}).join(' ');
          const blob = `${entry.word} ${entry.part_of_speech || ''} ${
            entry.meaning_ku || ''
          } ${entry.meaning_tr || ''} ${entry.meaning_en || ''} ${allMeanings}`.toLowerCase();
          return blob.includes(q);
        });

        const merged = [...localMatches];
        wikiMatches.forEach((wItem) => {
          if (
            !merged.some(
              (m) => m.word.toLowerCase() === wItem.word.toLowerCase()
            )
          ) {
            merged.push(wItem);
          }
        });

        setDictResults(merged);
        if (merged.length > 0 && !selectedDictWord) {
          setSelectedDictWord(merged[0]);
        }
      } catch (err) {
        setDictError(err.message || 'Lêgerîn bi ser neket.');
      } finally {
        setDictLoading(false);
      }
    },
    [combinedDictionary, selectedDictWord]
  );

  useEffect(() => {
    runDictionarySearch('');
  }, [runDictionarySearch]);

  const speakKurdishWord = (word) => {
    if (!word) return;
    setAudioStatusMsg('');
    try {
      if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
        window.speechSynthesis.cancel();
        const utter = new SpeechSynthesisUtterance(word);
        utter.lang =
          selectedLang === 'TR'
            ? 'tr-TR'
            : selectedLang === 'EN'
            ? 'en-US'
            : 'ku';
        utter.rate = 0.92;
        window.speechSynthesis.speak(utter);
        setAudioStatusMsg(`${ui.pronounce_label}: "${word}"`);
      } else {
        setAudioStatusMsg(`${ui.pronounce_label}: "${word}"`);
      }
    } catch {
      setAudioStatusMsg(`${ui.pronounce_label}: "${word}"`);
    }
  };

  const toggleFavoriteWord = (word) => {
    const clean = String(word || '').trim();
    if (!clean) return;
    setFavoriteWords((prev) => {
      const exists = prev.some((w) => w.toLowerCase() === clean.toLowerCase());
      const next = exists
        ? prev.filter((w) => w.toLowerCase() !== clean.toLowerCase())
        : [clean, ...prev];
      try {
        localStorage.setItem('kk_fav_words_v1', JSON.stringify(next));
      } catch {
        // ignore
      }
      return next;
    });
  };

  const handleAddCustomDictEntry = (e) => {
    e.preventDefault();
    if (!newDictWord.trim()) return;
    const entry = {
      id: `custom-${Date.now()}`,
      word: newDictWord.trim(),
      part_of_speech: newDictPos.trim() || 'navdêr',
      meaning_ku: newDictKu.trim(),
      meaning_tr: newDictTr.trim(),
      meaning_en: newDictEn.trim(),
      example_sentence: newDictExample.trim(),
      meanings_i18n: {
        KU: newDictKu.trim(),
        TR: newDictTr.trim(),
        EN: newDictEn.trim()
      }
    };
    setCustomDictionary((prev) => [entry, ...prev]);
    setSelectedDictWord(entry);
    setDictResults((prev) => [entry, ...prev]);
    setNewDictWord('');
    setNewDictKu('');
    setNewDictTr('');
    setNewDictEn('');
    setNewDictExample('');
    setDictAdminMsg(`"${entry.word}" li ferhengê hat zêdekirin.`);
  };

  const handleAdminLogin = (e) => {
    e.preventDefault();
    if (passcodeInput.trim() === ADMIN_PASSCODE) {
      setIsAdmin(true);
      setAuthError('');
      setPasscodeInput('');
    } else {
      setAuthError('Şîfre şaş e.');
    }
  };

  const handleAdminLogout = () => {
    setIsAdmin(false);
    setAdminMsg('');
  };

  const renderMaterialPreview = (item) => {
    if (!item) return null;
    const url = item.content_url || '';
    if (item.media_type === 'video' && url) {
      const ytMatch = url.match(
        /(?:youtube\.com\/watch\?v=|youtu\.be\/|youtube\.com\/embed\/)([A-Za-z0-9_-]{6,})/
      );
      if (ytMatch?.[1]) {
        return (
          <div className="aspect-video w-full rounded-xl overflow-hidden bg-black">
            <iframe
              src={`https://www.youtube.com/embed/${ytMatch[1]}`}
              title={item.title}
              className="w-full h-full"
              allowFullScreen
            />
          </div>
        );
      }
      return (
        <video
          src={url}
          controls
          className="w-full max-h-[420px] rounded-xl bg-black"
        />
      );
    }

    if (item.media_type === 'audio' && url) {
      return (
        <div className="p-5 rounded-xl bg-slate-100 border border-slate-200 space-y-3">
          {item.thumbnail_url && (
            <img
              src={item.thumbnail_url}
              alt={item.title}
              className="w-full max-h-56 object-cover rounded-lg"
            />
          )}
          <audio src={url} controls className="w-full" />
        </div>
      );
    }

    if (item.media_type === 'pdf' && url) {
      return (
        <div className="space-y-3">
          <iframe
            src={url}
            title={item.title}
            className="w-full h-[460px] rounded-xl border border-slate-200"
          />
          <a
            href={url}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-red-700 text-white text-xs font-bold"
          >
            <ExternalLink className="w-4 h-4" />
            <span>{ui.btn_open_material}</span>
          </a>
        </div>
      );
    }

    if (item.media_type === 'image' && (url || item.thumbnail_url)) {
      return (
        <img
          src={url || item.thumbnail_url}
          alt={item.title}
          className="w-full max-h-[480px] object-contain rounded-xl bg-slate-50 border border-slate-200"
        />
      );
    }

    return (
      <div className="p-4 rounded-xl bg-slate-50 border border-slate-200 space-y-3">
        {item.thumbnail_url && (
          <img
            src={item.thumbnail_url}
            alt={item.title}
            className="w-full max-h-64 object-cover rounded-lg"
          />
        )}
        <p className="text-sm text-slate-700 leading-relaxed">
          {item.description}
        </p>
        {url && (
          <a
            href={url}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-1.5 text-xs font-bold text-red-700 hover:underline"
          >
            <ExternalLink className="w-4 h-4" />
            <span>{url}</span>
          </a>
        )}
      </div>
    );
  };

  return (
    <div className="min-h-screen flex flex-col bg-slate-50 text-slate-900">
      <input
        ref={inlinePhotoInputRef}
        type="file"
        accept="image/*"
        onChange={handleInlinePhotoPicked}
        className="hidden"
      />

      <header className="sticky top-0 z-40 bg-white border-b border-slate-200 shadow-2xs">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-3">
          <button
            type="button"
            onClick={() => setActiveView('site')}
            className="flex items-center gap-2 text-left shrink-0"
          >
            <div className="w-9 h-9 rounded-xl bg-red-700 text-white font-black flex items-center justify-center text-sm shadow-xs">
              KK
            </div>
            <span className="text-xl font-black tracking-tight text-slate-900">
              {ui.brand_first}
              <span className="text-red-700">{ui.brand_second}</span>
            </span>
          </button>

          <nav className="hidden md:flex items-center gap-1.5">
            <button
              type="button"
              onClick={() => setActiveView('site')}
              className={`px-3.5 py-2 rounded-xl text-xs font-extrabold transition ${
                activeView === 'site'
                  ? 'bg-red-700 text-white'
                  : 'text-slate-700 hover:bg-slate-100'
              }`}
            >
              {ui.nav_site}
            </button>
            <button
              type="button"
              onClick={() => setActiveView('learn')}
              className={`px-3.5 py-2 rounded-xl text-xs font-extrabold transition ${
                activeView === 'learn'
                  ? 'bg-red-700 text-white'
                  : 'text-slate-700 hover:bg-slate-100'
              }`}
            >
              {ui.nav_learn}
            </button>
            <button
              type="button"
              onClick={() => setActiveView('ferheng')}
              className={`px-3.5 py-2 rounded-xl text-xs font-extrabold transition ${
                activeView === 'ferheng'
                  ? 'bg-red-700 text-white'
                  : 'text-slate-700 hover:bg-slate-100'
              }`}
            >
              {ui.nav_ferheng}
            </button>
            <button
              type="button"
              onClick={() => setActiveView('admin')}
              className={`px-3.5 py-2 rounded-xl text-xs font-extrabold transition ${
                activeView === 'admin'
                  ? 'bg-red-700 text-white'
                  : 'text-slate-700 hover:bg-slate-100'
              }`}
            >
              {ui.nav_admin}
            </button>
          </nav>

          <div className="flex items-center gap-2 shrink-0">
            <div className="relative">
              <select
                aria-label="Language"
                value={selectedLang}
                onChange={(e) => handleSelectLanguage(e.target.value)}
                className="appearance-none bg-slate-100 hover:bg-slate-200 text-slate-900 text-xs font-extrabold pl-3 pr-8 py-2 rounded-xl border border-slate-200 cursor-pointer focus:outline-none focus:ring-2 focus:ring-red-600"
              >
                {LANGUAGE_OPTIONS.map((opt) => (
                  <option key={opt.code} value={opt.code}>
                    {opt.code} — {opt.nativeName}
                  </option>
                ))}
              </select>
              <ChevronDown className="w-3.5 h-3.5 text-slate-600 pointer-events-none absolute right-2.5 top-1/2 -translate-y-1/2" />
            </div>
          </div>
        </div>

        <div className="flex md:hidden items-center gap-1.5 px-4 py-2 border-t border-slate-100 bg-slate-50 overflow-x-auto">
          <button
            type="button"
            onClick={() => setActiveView('site')}
            className={`px-3 py-1.5 rounded-lg text-xs font-extrabold whitespace-nowrap ${
              activeView === 'site'
                ? 'bg-red-700 text-white'
                : 'bg-white text-slate-700 border border-slate-200'
            }`}
          >
            {ui.nav_site}
          </button>
          <button
            type="button"
            onClick={() => setActiveView('learn')}
            className={`px-3 py-1.5 rounded-lg text-xs font-extrabold whitespace-nowrap ${
              activeView === 'learn'
                ? 'bg-red-700 text-white'
                : 'bg-white text-slate-700 border border-slate-200'
            }`}
          >
            {ui.nav_learn}
          </button>
          <button
            type="button"
            onClick={() => setActiveView('ferheng')}
            className={`px-3 py-1.5 rounded-lg text-xs font-extrabold whitespace-nowrap ${
              activeView === 'ferheng'
                ? 'bg-red-700 text-white'
                : 'bg-white text-slate-700 border border-slate-200'
            }`}
          >
            {ui.nav_ferheng}
          </button>
          <button
            type="button"
            onClick={() => setActiveView('admin')}
            className={`px-3 py-1.5 rounded-lg text-xs font-extrabold whitespace-nowrap ${
              activeView === 'admin'
                ? 'bg-red-700 text-white'
                : 'bg-white text-slate-700 border border-slate-200'
            }`}
          >
            {ui.nav_admin}
          </button>
        </div>

        <div className="bg-red-700 text-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 py-2 flex items-center gap-2 overflow-x-auto">
            <button
              type="button"
              onClick={() => setSelectedCategory('all')}
              className={`px-3 py-1 rounded-lg text-xs font-extrabold uppercase tracking-wide whitespace-nowrap transition ${
                selectedCategory === 'all'
                  ? 'bg-white text-red-700 shadow-2xs'
                  : 'text-white/95 hover:bg-red-800'
              }`}
            >
              {ui.all_categories_label}
            </button>
            {categories.map((cat) => {
              const labelText = getCategoryName(cat.slug);
              const isActive = selectedCategory === cat.slug;
              return (
                <button
                  key={cat.slug}
                  type="button"
                  onClick={() => setSelectedCategory(cat.slug)}
                  className={`px-3 py-1 rounded-lg text-xs font-extrabold tracking-wide whitespace-nowrap transition ${
                    isActive
                      ? 'bg-white text-red-700 shadow-2xs'
                      : isRedCategoryLabel(labelText)
                      ? 'text-white/95 hover:bg-red-800'
                      : 'text-white/95 hover:bg-red-800'
                  }`}
                >
                  {labelText}
                </button>
              );
            })}
          </div>
        </div>
      </header>

      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 py-6 space-y-6">
        {activeView === 'site' && (
          <>
            <section className="bg-gradient-to-br from-red-500 via-red-600 to-red-700 text-white rounded-3xl p-6 sm:p-10 shadow-sm space-y-5">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/15 backdrop-blur-xs text-xs font-extrabold">
                <Sparkles className="w-3.5 h-3.5" />
                <span>{ui.hero_badge}</span>
              </div>

              <div className="max-w-3xl space-y-2.5">
                <h1 className="text-2xl sm:text-4xl font-black tracking-tight leading-tight">
                  {ui.hero_title}
                </h1>
                <p className="text-sm sm:text-base text-red-50/95 leading-relaxed">
                  {ui.hero_subtitle}
                </p>
              </div>

              <div className="max-w-2xl relative">
                <Search className="w-4 h-4 text-slate-400 absolute left-4 top-1/2 -translate-y-1/2" />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder={ui.search_placeholder}
                  className="w-full pl-11 pr-4 py-3 rounded-2xl bg-white text-slate-900 placeholder:text-slate-400 text-sm font-medium shadow-xs focus:outline-none focus:ring-2 focus:ring-white"
                />
              </div>
            </section>

            <section className="bg-white border border-slate-200 rounded-2xl p-4 flex flex-wrap items-center justify-between gap-3">
              <div className="flex items-center gap-2 text-xs font-extrabold text-slate-700">
                <Filter className="w-4 h-4 text-red-700" />
                <span>{ui.filter_title}</span>
              </div>

              <div className="flex flex-wrap items-center gap-2.5">
                <select
                  value={selectedLevel}
                  onChange={(e) => setSelectedLevel(e.target.value)}
                  className="px-3 py-2 rounded-xl bg-slate-50 border border-slate-200 text-xs font-bold text-slate-700"
                >
                  <option value="all">{ui.filter_level_all}</option>
                  {dynamicLevels.map((lvl, idx) => (
                    <option key={lvl} value={DEFAULT_LEVELS[idx] || lvl}>
                      {lvl}
                    </option>
                  ))}
                </select>

                <select
                  value={selectedMedia}
                  onChange={(e) => setSelectedMedia(e.target.value)}
                  className="px-3 py-2 rounded-xl bg-slate-50 border border-slate-200 text-xs font-bold text-slate-700"
                >
                  <option value="all">{ui.filter_media_all}</option>
                  {dynamicMediaTypes.map((m) => (
                    <option key={m.id} value={m.id}>
                      {m.label}
                    </option>
                  ))}
                </select>

                {(selectedCategory !== 'all' ||
                  selectedLevel !== 'all' ||
                  selectedMedia !== 'all' ||
                  searchQuery.trim()) && (
                  <button
                    type="button"
                    onClick={() => {
                      setSelectedCategory('all');
                      setSelectedLevel('all');
                      setSelectedMedia('all');
                      setSearchQuery('');
                    }}
                    className="px-3 py-2 rounded-xl bg-red-50 hover:bg-red-100 text-red-700 text-xs font-extrabold"
                  >
                    {ui.reset_filters_btn}
                  </button>
                )}
              </div>
            </section>

            <section className="space-y-4">
              <div className="flex items-center justify-between">
                <h2 className="text-lg sm:text-xl font-extrabold text-slate-900">
                  {selectedCategory === 'all'
                    ? ui.list_all_title
                    : getCategoryName(selectedCategory)}
                </h2>
                <span className="text-xs font-bold text-slate-500">
                  {filteredMaterials.length} {ui.list_count_suffix}
                </span>
              </div>

              {errorMsg && (
                <div className="p-4 rounded-2xl bg-red-50 border border-red-200 text-red-700 text-xs font-bold flex items-center gap-2">
                  <AlertCircle className="w-4 h-4 shrink-0" />
                  <span>{errorMsg}</span>
                </div>
              )}

              {loading ? (
                <div className="p-10 rounded-2xl bg-white border border-slate-200 text-center text-sm font-bold text-slate-500">
                  {ui.loading_text}
                </div>
              ) : filteredMaterials.length === 0 ? (
                <div className="p-10 rounded-2xl bg-white border border-slate-200 text-center space-y-3">
                  <div className="text-base font-extrabold text-slate-800">
                    {ui.empty_title}
                  </div>
                  <p className="text-xs sm:text-sm text-slate-500 max-w-md mx-auto">
                    {ui.empty_subtitle}
                  </p>
                  <button
                    type="button"
                    onClick={() => setActiveView('admin')}
                    className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-red-700 hover:bg-red-800 text-white text-xs font-extrabold"
                  >
                    <span>{ui.empty_button}</span>
                  </button>
                </div>
              ) : (
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
                  {filteredMaterials.map((item) => {
                    const mediaObj = dynamicMediaTypes.find(
                      (m) => m.id === item.media_type
                    );
                    const MediaIcon = mediaObj?.icon || BookOpen;
                    return (
                      <article
                        key={item.id}
                        className="bg-white border border-slate-200 rounded-2xl overflow-hidden shadow-2xs hover:shadow-md transition flex flex-col justify-between"
                      >
                        <div>
                          <div className="aspect-video bg-slate-100 relative overflow-hidden">
                            {item.thumbnail_url ? (
                              <img
                                src={item.thumbnail_url}
                                alt={item.title}
                                className="w-full h-full object-cover"
                              />
                            ) : (
                              <div className="w-full h-full flex items-center justify-center text-slate-400">
                                <MediaIcon className="w-10 h-10" />
                              </div>
                            )}

                            <span className="absolute top-3 left-3 px-2.5 py-1 rounded-lg bg-slate-900/80 text-white text-[11px] font-extrabold">
                              {getCategoryName(item.category)}
                            </span>

                            {(item.teacher_guide || item.guide_pdf_url) && (
                              <span className="absolute top-3 right-3 px-2.5 py-1 rounded-lg bg-amber-400 text-slate-950 text-[10px] font-black">
                                {ui.card_guide_badge}
                              </span>
                            )}
                          </div>

                          <div className="p-4 space-y-2">
                            <h3 className="font-extrabold text-base text-slate-900 line-clamp-1">
                              {item.title}
                            </h3>
                            <p className="text-xs text-slate-600 line-clamp-2 leading-relaxed">
                              {item.description}
                            </p>
                          </div>
                        </div>

                        <div className="px-4 pb-4 pt-2 border-t border-slate-100 flex items-center justify-between gap-2">
                          <div className="text-[11px] font-bold text-slate-500 space-x-2">
                            {item.level && (
                              <span>
                                {ui.meta_level_prefix} {item.level}
                              </span>
                            )}
                            {item.grade && (
                              <span>
                                {ui.meta_grade_prefix} {item.grade}
                              </span>
                            )}
                          </div>

                          <button
                            type="button"
                            onClick={() => {
                              setActiveMaterial(item);
                              setModalTab('content');
                            }}
                            className="px-3.5 py-1.5 rounded-xl bg-red-700 hover:bg-red-800 text-white text-xs font-extrabold shrink-0"
                          >
                            {ui.btn_open_material}
                          </button>
                        </div>
                      </article>
                    );
                  })}
                </div>
              )}
            </section>
          </>
        )}

        {activeView === 'learn' && (
          <ALFABE
            exercises={exercises}
            gamesReset={gamesReset}
            isAdmin={isAdmin}
            xpPoints={xpPoints}
            streakDays={streakDays}
            completedUnits={completedUnits}
            wordBank={alfabeWordBank}
            dictionaryItems={combinedDictionary}
            selectedLang={selectedLang}
            onAwardXp={(pts) => setXpPoints((prev) => prev + pts)}
            onDeductHeartOrReset={() => {}}
            onCompleteUnit={(unitKey) =>
              setCompletedUnits((prev) =>
                prev.includes(unitKey) ? prev : [...prev, unitKey]
              )
            }
            onEditGameInAdmin={(ex) => setEditingExercise(ex)}
            onTriggerPhotoUpload={handleTriggerPhotoUpload}
            inlinePhotoSaving={inlinePhotoSaving}
            exMsg={exMsg}
            ui={ui}
          />
        )}

        {activeView === 'ferheng' && (
          <section className="bg-white border border-slate-200 rounded-2xl p-5 sm:p-6 space-y-6 shadow-sm">
            <div className="space-y-1 border-b border-slate-100 pb-4">
              <h1 className="text-xl sm:text-2xl font-extrabold text-slate-900 flex items-center gap-2">
                <BookA className="w-6 h-6 text-red-700" />
                <span>{ui.nav_ferheng}</span>
              </h1>
            </div>

            <form
              onSubmit={(e) => {
                e.preventDefault();
                runDictionarySearch(dictQuery);
              }}
              className="flex flex-col sm:flex-row gap-2.5"
            >
              <input
                type="text"
                value={dictQuery}
                onChange={(e) => setDictQuery(e.target.value)}
                placeholder={ui.ferheng_search_placeholder}
                className="flex-1 px-4 py-2.5 rounded-xl border border-slate-300 text-sm focus:outline-none focus:ring-2 focus:ring-red-600"
              />
              <button
                type="submit"
                className="px-5 py-2.5 rounded-xl bg-red-700 hover:bg-red-800 text-white text-xs font-extrabold"
              >
                {ui.ferheng_search_btn}
              </button>
            </form>

            {audioStatusMsg && (
              <div className="text-xs font-bold text-red-700 bg-red-50 border border-red-200 px-3.5 py-2 rounded-xl">
                {audioStatusMsg}
              </div>
            )}

            {dictError && (
              <div className="text-xs font-bold text-rose-700 bg-rose-50 border border-rose-200 px-3.5 py-2 rounded-xl">
                {dictError}
              </div>
            )}

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              <div className="lg:col-span-2 space-y-3">
                {dictLoading ? (
                  <div className="p-6 rounded-xl bg-slate-50 text-xs font-bold text-slate-500">
                    {ui.loading_text}
                  </div>
                ) : dictResults.length === 0 ? (
                  <div className="p-6 rounded-xl bg-slate-50 text-xs font-bold text-slate-500">
                    {ui.ferheng_empty_text}
                  </div>
                ) : (
                  dictResults.map((entry) => {
                    const isFav = favoriteWords.some(
                      (w) => w.toLowerCase() === entry.word.toLowerCase()
                    );
                    const localizedMeaning =
                      entry.meanings_i18n?.[selectedLang] ||
                      entry.meaning_ku ||
                      entry.meaning_tr ||
                      entry.meaning_en ||
                      '';

                    return (
                      <div
                        key={entry.id}
                        className="p-4 rounded-2xl border border-slate-200 bg-slate-50/50 space-y-2.5"
                      >
                        <div className="flex flex-wrap items-center justify-between gap-2">
                          <div className="flex items-center gap-2">
                            <span className="text-lg font-black text-slate-900">
                              {entry.word}
                            </span>
                            {entry.part_of_speech && (
                              <span className="text-[11px] font-bold px-2 py-0.5 rounded-md bg-slate-200 text-slate-700">
                                {entry.part_of_speech}
                              </span>
                            )}
                          </div>

                          <div className="flex items-center gap-1.5">
                            <button
                              type="button"
                              onClick={() => speakKurdishWord(entry.word)}
                              className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg bg-white hover:bg-slate-100 border border-slate-200 text-xs font-bold text-slate-700"
                            >
                              <Volume2 className="w-3.5 h-3.5 text-red-700" />
                              <span>{ui.pronounce_label}</span>
                            </button>

                            <button
                              type="button"
                              onClick={() => toggleFavoriteWord(entry.word)}
                              className={`inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg border text-xs font-bold ${
                                isFav
                                  ? 'bg-amber-100 border-amber-300 text-amber-900'
                                  : 'bg-white border-slate-200 text-slate-700'
                              }`}
                            >
                              <Star className="w-3.5 h-3.5" />
                              <span>
                                {isFav
                                  ? ui.in_favorite_label
                                  : ui.add_favorite_label}
                              </span>
                            </button>

                            <button
                              type="button"
                              onClick={() => setSelectedDictWord(entry)}
                              className="px-2.5 py-1.5 rounded-lg bg-red-700 text-white text-xs font-bold"
                            >
                              {ui.detail_label}
                            </button>
                          </div>
                        </div>

                        {localizedMeaning && (
                          <p className="text-sm text-slate-800 font-medium">
                            {localizedMeaning}
                          </p>
                        )}
                      </div>
                    );
                  })
                )}
              </div>

              <div className="space-y-4">
                <div className="p-4 rounded-2xl border border-slate-200 bg-slate-50 space-y-2">
                  <div className="text-xs font-extrabold uppercase tracking-wider text-slate-500">
                    {ui.favorite_label} ({favoriteWords.length})
                  </div>
                  <div className="flex flex-wrap gap-1.5">
                    {favoriteWords.map((fw) => (
                      <button
                        key={fw}
                        type="button"
                        onClick={() => {
                          setDictQuery(fw);
                          runDictionarySearch(fw);
                        }}
                        className="px-2.5 py-1 rounded-lg bg-white border border-slate-200 hover:border-red-400 text-xs font-bold text-slate-800"
                      >
                        {fw}
                      </button>
                    ))}
                  </div>
                </div>

                {selectedDictWord && (
                  <div className="p-4 rounded-2xl border border-slate-200 bg-white space-y-2.5">
                    <div className="flex items-center justify-between">
                      <h3 className="text-lg font-black text-slate-900">
                        {selectedDictWord.word}
                      </h3>
                      <span className="text-xs font-bold text-red-700">
                        {selectedDictWord.part_of_speech}
                      </span>
                    </div>
                    {selectedDictWord.meaning_ku && (
                      <p className="text-xs text-slate-700">
                        <strong className="font-extrabold">KU:</strong>{' '}
                        {selectedDictWord.meaning_ku}
                      </p>
                    )}
                    {selectedDictWord.meaning_tr && (
                      <p className="text-xs text-slate-700">
                        <strong className="font-extrabold">TR:</strong>{' '}
                        {selectedDictWord.meaning_tr}
                      </p>
                    )}
                    {selectedDictWord.meaning_en && (
                      <p className="text-xs text-slate-700">
                        <strong className="font-extrabold">EN:</strong>{' '}
                        {selectedDictWord.meaning_en}
                      </p>
                    )}
                    {selectedDictWord.example_sentence && (
                      <p className="text-xs italic text-slate-600 bg-slate-50 p-2.5 rounded-xl border border-slate-100">
                        "{selectedDictWord.example_sentence}"
                      </p>
                    )}
                  </div>
                )}

                {isAdmin && (
                  <form
                    onSubmit={handleAddCustomDictEntry}
                    className="p-4 rounded-2xl border border-slate-200 bg-slate-50 space-y-2.5"
                  >
                    <div className="text-xs font-extrabold text-slate-800">
                      + {ui.nav_ferheng}
                    </div>
                    {dictAdminMsg && (
                      <div className="text-xs font-bold text-emerald-700">
                        {dictAdminMsg}
                      </div>
                    )}
                    <input
                      type="text"
                      required
                      value={newDictWord}
                      onChange={(e) => setNewDictWord(e.target.value)}
                      placeholder="Peyv"
                      className="w-full px-3 py-1.5 rounded-lg border border-slate-300 text-xs bg-white"
                    />
                    <input
                      type="text"
                      value={newDictPos}
                      onChange={(e) => setNewDictPos(e.target.value)}
                      placeholder="Cure (navdêr...)"
                      className="w-full px-3 py-1.5 rounded-lg border border-slate-300 text-xs bg-white"
                    />
                    <input
                      type="text"
                      value={newDictKu}
                      onChange={(e) => setNewDictKu(e.target.value)}
                      placeholder="Wate (Kurmancî)"
                      className="w-full px-3 py-1.5 rounded-lg border border-slate-300 text-xs bg-white"
                    />
                    <input
                      type="text"
                      value={newDictTr}
                      onChange={(e) => setNewDictTr(e.target.value)}
                      placeholder="Wate (Türkçe)"
                      className="w-full px-3 py-1.5 rounded-lg border border-slate-300 text-xs bg-white"
                    />
                    <input
                      type="text"
                      value={newDictEn}
                      onChange={(e) => setNewDictEn(e.target.value)}
                      placeholder="Wate (English)"
                      className="w-full px-3 py-1.5 rounded-lg border border-slate-300 text-xs bg-white"
                    />
                    <input
                      type="text"
                      value={newDictExample}
                      onChange={(e) => setNewDictExample(e.target.value)}
                      placeholder="Hevoka mînak"
                      className="w-full px-3 py-1.5 rounded-lg border border-slate-300 text-xs bg-white"
                    />
                    <button
                      type="submit"
                      className="w-full py-2 rounded-xl bg-red-700 text-white text-xs font-extrabold"
                    >
                      +
                    </button>
                  </form>
                )}
              </div>
            </div>
          </section>
        )}

        {activeView === 'admin' && (
          <section className="bg-white border border-slate-200 rounded-2xl p-5 sm:p-6 space-y-6 shadow-sm">
            {!isAdmin ? (
              <form
                onSubmit={handleAdminLogin}
                className="max-w-md mx-auto py-6 space-y-4"
              >
                <div className="flex items-center gap-2 text-lg font-extrabold text-slate-900">
                  <Lock className="w-5 h-5 text-red-700" />
                  <span>{ui.admin_login_title}</span>
                </div>
                <p className="text-xs text-slate-500">{ui.admin_login_desc}</p>
                {authError && (
                  <div className="p-3 rounded-xl bg-red-50 text-red-700 text-xs font-bold border border-red-200">
                    {authError}
                  </div>
                )}
                <input
                  type="password"
                  value={passcodeInput}
                  onChange={(e) => setPasscodeInput(e.target.value)}
                  placeholder="••••••••"
                  className="w-full px-4 py-2.5 rounded-xl border border-slate-300 text-sm"
                />
                <button
                  type="submit"
                  className="w-full py-2.5 rounded-xl bg-red-700 hover:bg-red-800 text-white text-xs font-extrabold"
                >
                  {ui.admin_login_btn}
                </button>
              </form>
            ) : (
              <div className="space-y-6">
                <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-100 pb-4">
                  <div className="flex items-center gap-2">
                    <LayoutDashboard className="w-5 h-5 text-red-700" />
                    <h1 className="text-xl font-extrabold text-slate-900">
                      {ui.nav_admin}
                    </h1>
                  </div>

                  <div className="flex flex-wrap items-center gap-2">
                    <button
                      type="button"
                      onClick={() => setAdminTab('materials')}
                      className={`px-3.5 py-2 rounded-xl text-xs font-extrabold ${
                        adminTab === 'materials'
                          ? 'bg-red-700 text-white'
                          : 'bg-slate-100 text-slate-700'
                      }`}
                    >
                      {ui.list_all_title}
                    </button>
                    <button
                      type="button"
                      onClick={() => setAdminTab('categories')}
                      className={`px-3.5 py-2 rounded-xl text-xs font-extrabold ${
                        adminTab === 'categories'
                          ? 'bg-red-700 text-white'
                          : 'bg-slate-100 text-slate-700'
                      }`}
                    >
                      {ui.all_categories_label}
                    </button>
                    <button
                      type="button"
                      onClick={() => setAdminTab('translations')}
                      className={`px-3.5 py-2 rounded-xl text-xs font-extrabold ${
                        adminTab === 'translations'
                          ? 'bg-red-700 text-white'
                          : 'bg-slate-100 text-slate-700'
                      }`}
                    >
                      <Settings className="w-3.5 h-3.5 inline mr-1" />
                      <span>I18N</span>
                    </button>
                    <button
                      type="button"
                      onClick={handleAdminLogout}
                      className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-slate-900 text-white text-xs font-extrabold"
                    >
                      <LogOut className="w-3.5 h-3.5" />
                      <span>{ui.admin_logout_btn}</span>
                    </button>
                  </div>
                </div>

                {adminMsg && (
                  <div className="p-3 rounded-xl bg-emerald-50 border border-emerald-200 text-emerald-800 text-xs font-bold">
                    {adminMsg}
                  </div>
                )}

                {adminTab === 'materials' && (
                  <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                    <form
                      onSubmit={handleSaveMaterial}
                      className="lg:col-span-1 bg-slate-50 border border-slate-200 rounded-2xl p-4 space-y-3"
                    >
                      <div className="text-sm font-black text-slate-900 flex items-center gap-1.5 border-b border-slate-200 pb-2">
                        <Plus className="w-4 h-4 text-red-700" />
                        <span>
                          {editingId
                            ? ui.admin_edit_material_title
                            : ui.admin_add_material_title}
                        </span>
                      </div>

                      <div>
                        <label className="block text-[11px] font-extrabold text-slate-700 mb-1">
                          {ui.admin_field_title}
                        </label>
                        <input
                          type="text"
                          required
                          value={title}
                          onChange={(e) => setTitle(e.target.value)}
                          placeholder={ui.admin_field_title}
                          className="w-full px-3 py-2 rounded-xl border border-slate-300 text-xs bg-white"
                        />
                      </div>

                      <div className="grid grid-cols-2 gap-2">
                        <div>
                          <label className="block text-[11px] font-extrabold text-slate-700 mb-1">
                            {ui.admin_field_category}
                          </label>
                          <select
                            value={category}
                            onChange={(e) => setCategory(e.target.value)}
                            className="w-full px-3 py-2 rounded-xl border border-slate-300 text-xs bg-white"
                          >
                            {categories.map((c) => (
                              <option key={c.slug} value={c.slug}>
                                {getCategoryName(c.slug)}
                              </option>
                            ))}
                          </select>
                        </div>

                        <div>
                          <label className="block text-[11px] font-extrabold text-slate-700 mb-1">
                            {ui.admin_field_media_type}
                          </label>
                          <select
                            value={mediaType}
                            onChange={(e) => setMediaType(e.target.value)}
                            className="w-full px-3 py-2 rounded-xl border border-slate-300 text-xs bg-white"
                          >
                            {dynamicMediaTypes.map((m) => (
                              <option key={m.id} value={m.id}>
                                {m.label}
                              </option>
                            ))}
                          </select>
                        </div>
                      </div>

                      <div className="grid grid-cols-2 gap-2">
                        <div>
                          <label className="block text-[11px] font-extrabold text-slate-700 mb-1">
                            {ui.admin_field_level}
                          </label>
                          <select
                            value={level}
                            onChange={(e) => setLevel(e.target.value)}
                            className="w-full px-3 py-2 rounded-xl border border-slate-300 text-xs bg-white"
                          >
                            {dynamicLevels.map((lvl, idx) => (
                              <option
                                key={lvl}
                                value={DEFAULT_LEVELS[idx] || lvl}
                              >
                                {lvl}
                              </option>
                            ))}
                          </select>
                        </div>

                        <div>
                          <label className="block text-[11px] font-extrabold text-slate-700 mb-1">
                            {ui.admin_field_grade}
                          </label>
                          <select
                            value={grade}
                            onChange={(e) => setGrade(e.target.value)}
                            className="w-full px-3 py-2 rounded-xl border border-slate-300 text-xs bg-white"
                          >
                            {dynamicGrades.map((gr, idx) => (
                              <option
                                key={gr}
                                value={DEFAULT_GRADES[idx] || gr}
                              >
                                {gr}
                              </option>
                            ))}
                          </select>
                        </div>
                      </div>

                      <div>
                        <label className="block text-[11px] font-extrabold text-slate-700 mb-1">
                          {ui.admin_field_description}
                        </label>
                        <textarea
                          rows={3}
                          value={description}
                          onChange={(e) => setDescription(e.target.value)}
                          placeholder={ui.admin_field_description}
                          className="w-full px-3 py-2 rounded-xl border border-slate-300 text-xs bg-white"
                        />
                      </div>

                      <div className="space-y-1.5">
                        <label className="block text-[11px] font-extrabold text-slate-700">
                          {ui.admin_upload_content_btn}
                        </label>
                        <input
                          type="text"
                          value={contentUrl}
                          onChange={(e) => setContentUrl(e.target.value)}
                          placeholder="https://... (video, PDF, slayt veya dosya URL)"
                          className="w-full px-3 py-2 rounded-xl border border-slate-300 text-xs bg-white"
                        />
                        <label className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white hover:bg-red-50 border border-slate-200 text-[11px] font-bold text-slate-800 cursor-pointer">
                          <Upload className="w-3.5 h-3.5 text-red-700" />
                          <span>
                            {uploadingField === 'content'
                              ? '...'
                              : ui.admin_upload_content_btn}
                          </span>
                          <input
                            type="file"
                            accept={ACCEPTED_CONTENT_TYPES}
                            onChange={(e) =>
                              handleFileUploadForField(e, 'content', 'materials')
                            }
                            className="hidden"
                          />
                        </label>
                      </div>

                      <div className="space-y-1.5">
                        <label className="block text-[11px] font-extrabold text-slate-700">
                          {ui.admin_upload_thumb_btn}
                        </label>
                        <input
                          type="text"
                          value={thumbnailUrl}
                          onChange={(e) => setThumbnailUrl(e.target.value)}
                          placeholder="Thumbnail URL"
                          className="w-full px-3 py-2 rounded-xl border border-slate-300 text-xs bg-white"
                        />
                        <label className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white hover:bg-red-50 border border-slate-200 text-[11px] font-bold text-slate-800 cursor-pointer">
                          <Upload className="w-3.5 h-3.5 text-red-700" />
                          <span>
                            {uploadingField === 'thumb'
                              ? '...'
                              : ui.admin_upload_thumb_btn}
                          </span>
                          <input
                            type="file"
                            accept="image/*"
                            onChange={(e) =>
                              handleFileUploadForField(e, 'thumb', 'thumbnails')
                            }
                            className="hidden"
                          />
                        </label>
                      </div>

                      <div>
                        <label className="block text-[11px] font-extrabold text-slate-700 mb-1">
                          {ui.guide_heading}
                        </label>
                        <textarea
                          rows={2}
                          value={teacherGuide}
                          onChange={(e) => setTeacherGuide(e.target.value)}
                          placeholder={ui.guide_heading}
                          className="w-full px-3 py-2 rounded-xl border border-slate-300 text-xs bg-white"
                        />
                      </div>

                      <div className="space-y-1.5">
                        <label className="block text-[11px] font-extrabold text-slate-700">
                          {ui.admin_upload_guide_pdf_btn}
                        </label>
                        <input
                          type="text"
                          value={guidePdfUrl}
                          onChange={(e) => setGuidePdfUrl(e.target.value)}
                          placeholder="Guide PDF URL"
                          className="w-full px-3 py-2 rounded-xl border border-slate-300 text-xs bg-white"
                        />
                        <label className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white hover:bg-red-50 border border-slate-200 text-[11px] font-bold text-slate-800 cursor-pointer">
                          <Upload className="w-3.5 h-3.5 text-red-700" />
                          <span>
                            {uploadingField === 'guidePdf'
                              ? '...'
                              : ui.admin_upload_guide_pdf_btn}
                          </span>
                          <input
                            type="file"
                            accept="application/pdf"
                            onChange={(e) =>
                              handleFileUploadForField(e, 'guidePdf', 'guides')
                            }
                            className="hidden"
                          />
                        </label>
                      </div>

                      <div className="flex items-center gap-2 pt-1">
                        <button
                          type="submit"
                          disabled={submitting}
                          className="flex-1 py-2.5 rounded-xl bg-red-700 hover:bg-red-800 text-white text-xs font-extrabold"
                        >
                          {submitting
                            ? '...'
                            : editingId
                            ? ui.admin_update_material_btn
                            : ui.admin_save_material_btn}
                        </button>
                        {editingId && (
                          <button
                            type="button"
                            onClick={resetForm}
                            className="px-3 py-2.5 rounded-xl bg-slate-200 text-slate-800 text-xs font-bold"
                          >
                            {ui.reset_filters_btn}
                          </button>
                        )}
                      </div>
                    </form>

                    <div className="lg:col-span-2 space-y-2.5">
                      {materials.map((m) => (
                        <div
                          key={m.id}
                          className="p-3.5 rounded-xl border border-slate-200 bg-slate-50/60 flex items-center justify-between gap-3"
                        >
                          <div className="min-w-0">
                            <div className="font-extrabold text-sm text-slate-900 truncate">
                              {m.title}
                            </div>
                            <div className="text-[11px] font-bold text-slate-500">
                              {getCategoryName(m.category)} • {m.media_type}
                            </div>
                          </div>
                          <div className="flex items-center gap-1.5 shrink-0">
                            <button
                              type="button"
                              onClick={() => handleEditClick(m)}
                              className="p-2 rounded-lg bg-white border border-slate-200 hover:bg-slate-100 text-slate-700"
                            >
                              <FolderEdit className="w-4 h-4" />
                            </button>
                            <button
                              type="button"
                              onClick={() => handleDeleteClick(m.id)}
                              className="p-2 rounded-lg bg-white border border-slate-200 hover:bg-red-50 text-red-700"
                            >
                              <Trash2 className="w-4 h-4" />
                            </button>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {adminTab === 'categories' && (
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <form
                      onSubmit={handleAddCategory}
                      className="p-4 rounded-2xl bg-slate-50 border border-slate-200 space-y-3"
                    >
                      <div className="text-sm font-extrabold text-slate-900">
                        {ui.all_categories_label}
                      </div>
                      {catMsg && (
                        <div className="text-xs font-bold text-emerald-700">
                          {catMsg}
                        </div>
                      )}
                      <input
                        type="text"
                        required
                        value={newCatName}
                        onChange={(e) => setNewCatName(e.target.value)}
                        placeholder="Category Name"
                        className="w-full px-3 py-2 rounded-xl border border-slate-300 text-xs bg-white"
                      />
                      <input
                        type="text"
                        value={newCatSlug}
                        onChange={(e) => setNewCatSlug(e.target.value)}
                        placeholder="slug (optional)"
                        className="w-full px-3 py-2 rounded-xl border border-slate-300 text-xs bg-white"
                      />
                      <button
                        type="submit"
                        className="px-4 py-2 rounded-xl bg-red-700 text-white text-xs font-extrabold"
                      >
                        {ui.learn_check_btn}
                      </button>
                    </form>

                    <div className="space-y-2">
                      {categories.map((cat) => (
                        <div
                          key={cat.slug}
                          className="p-3 rounded-xl border border-slate-200 flex items-center justify-between gap-2"
                        >
                          {editingCatSlug === cat.slug ? (
                            <div className="flex items-center gap-2 flex-1">
                              <input
                                type="text"
                                value={editingCatName}
                                onChange={(e) =>
                                  setEditingCatName(e.target.value)
                                }
                                className="flex-1 px-2.5 py-1 rounded-lg border border-slate-300 text-xs"
                              />
                              <button
                                type="button"
                                onClick={() =>
                                  handleSaveEditedCategory(cat.slug)
                                }
                                className="px-2.5 py-1 rounded-lg bg-red-700 text-white text-xs font-bold"
                              >
                                {ui.learn_check_btn}
                              </button>
                            </div>
                          ) : (
                            <div>
                              <span className="text-xs font-extrabold text-slate-900">
                                {getCategoryName(cat.slug)}
                              </span>
                              <span className="ml-2 text-[11px] text-slate-400">
                                ({cat.slug})
                              </span>
                            </div>
                          )}

                          <div className="flex items-center gap-1.5">
                            <button
                              type="button"
                              onClick={() => {
                                setEditingCatSlug(cat.slug);
                                setEditingCatName(cat.name);
                              }}
                              className="p-1.5 rounded-lg bg-slate-100 hover:bg-slate-200 text-slate-700"
                            >
                              <Edit3 className="w-3.5 h-3.5" />
                            </button>
                            <button
                              type="button"
                              onClick={() => handleDeleteCategory(cat.slug)}
                              className="p-1.5 rounded-lg bg-slate-100 hover:bg-red-50 text-red-700"
                            >
                              <Trash2 className="w-3.5 h-3.5" />
                            </button>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {adminTab === 'translations' && (
                  <div className="space-y-4">
                    <div className="flex flex-wrap items-center justify-between gap-3">
                      <div className="flex items-center gap-2">
                        <ClipboardList className="w-4 h-4 text-red-700" />
                        <span className="text-sm font-extrabold text-slate-900">
                          UI Translations
                        </span>
                      </div>
                      <select
                        value={adminUiEditLang}
                        onChange={(e) => setAdminUiEditLang(e.target.value)}
                        className="px-3 py-1.5 rounded-xl border border-slate-300 text-xs font-bold"
                      >
                        {LANGUAGE_OPTIONS.map((opt) => (
                          <option key={opt.code} value={opt.code}>
                            {opt.code} — {opt.nativeName}
                          </option>
                        ))}
                      </select>
                    </div>

                    {adminUiMsg && (
                      <div className="p-2.5 rounded-xl bg-emerald-50 text-emerald-800 text-xs font-bold">
                        {adminUiMsg}
                      </div>
                    )}

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-3 max-h-[420px] overflow-y-auto pr-1">
                      {UI_FIELD_LABELS.map((field) => {
                        const currentVal =
                          customUiTranslations[adminUiEditLang]?.[field.key] ??
                          UI_TRANSLATIONS[adminUiEditLang]?.[field.key] ??
                          '';
                        return (
                          <div
                            key={field.key}
                            className="p-3 rounded-xl border border-slate-200 bg-slate-50 space-y-1"
                          >
                            <label className="block text-[11px] font-bold text-slate-600">
                              {field.label} ({field.key})
                            </label>
                            <input
                              type="text"
                              value={currentVal}
                              onChange={(e) => {
                                const val = e.target.value;
                                setCustomUiTranslations((prev) => ({
                                  ...prev,
                                  [adminUiEditLang]: {
                                    ...(prev[adminUiEditLang] || {}),
                                    [field.key]: val
                                  }
                                }));
                                setAdminUiMsg(
                                  `${adminUiEditLang}: ${field.key}`
                                );
                              }}
                              className="w-full px-2.5 py-1.5 rounded-lg border border-slate-300 text-xs bg-white"
                            />
                          </div>
                        );
                      })}
                    </div>
                  </div>
                )}
              </div>
            )}
          </section>
        )}
      </main>

      {activeMaterial && (
        <div
          className="fixed inset-0 z-50 bg-slate-950/70 backdrop-blur-xs flex items-center justify-center p-4"
          onClick={() => setActiveMaterial(null)}
        >
          <div
            className="bg-white border border-slate-200 rounded-2xl max-w-3xl w-full max-h-[90vh] overflow-y-auto p-6 space-y-5 shadow-xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4 border-b border-slate-100 pb-3">
              <div>
                <div className="text-xs font-extrabold text-red-700 uppercase">
                  {getCategoryName(activeMaterial.category)}
                </div>
                <h2 className="text-xl font-black text-slate-900">
                  {activeMaterial.title}
                </h2>
              </div>
              <button
                type="button"
                onClick={() => setActiveMaterial(null)}
                className="p-1.5 rounded-lg bg-slate-100 hover:bg-slate-200 text-slate-700"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="flex items-center gap-2 border-b border-slate-100 pb-3">
              <button
                type="button"
                onClick={() => setModalTab('content')}
                className={`px-4 py-1.5 rounded-xl text-xs font-extrabold ${
                  modalTab === 'content'
                    ? 'bg-red-700 text-white'
                    : 'bg-slate-100 text-slate-700'
                }`}
              >
                {ui.tab_content}
              </button>
              <button
                type="button"
                onClick={() => setModalTab('guide')}
                className={`px-4 py-1.5 rounded-xl text-xs font-extrabold ${
                  modalTab === 'guide'
                    ? 'bg-red-700 text-white'
                    : 'bg-slate-100 text-slate-700'
                }`}
              >
                {ui.tab_guide}
              </button>
            </div>

            {modalTab === 'content' ? (
              <div className="space-y-4">
                {renderMaterialPreview(activeMaterial)}
                {activeMaterial.description && (
                  <p className="text-sm text-slate-700 leading-relaxed">
                    {activeMaterial.description}
                  </p>
                )}
              </div>
            ) : (
              <div className="space-y-4">
                <h3 className="text-base font-extrabold text-slate-900">
                  {ui.guide_heading}
                </h3>
                <p className="text-sm text-slate-700 whitespace-pre-line leading-relaxed">
                  {activeMaterial.teacher_guide || ui.guide_empty_text}
                </p>
                {activeMaterial.guide_pdf_url && (
                  <a
                    href={activeMaterial.guide_pdf_url}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-red-700 text-white text-xs font-extrabold"
                  >
                    <Download className="w-4 h-4" />
                    <span>{ui.guide_download_btn}</span>
                  </a>
                )}
              </div>
            )}
          </div>
        </div>
      )}

      {editingExercise && (
        <AdminGameEditorModal
          exercise={editingExercise}
          onClose={() => setEditingExercise(null)}
          onSaved={fetchExercises}
          onUploadImage={uploadFileToStorage}
        />
      )}

      <footer className="bg-white border-t border-slate-200 mt-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-5 flex flex-wrap items-center justify-between gap-3 text-xs font-bold text-slate-500">
          <span>{ui.footer_text}</span>
          <span>{selectedLang}</span>
        </div>
      </footer>
    </div>
  );
}
