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
  { id: 'alf-2', letter: 'B', word: 'Bilbil', image_url: '' },
  { id: 'alf-3', letter: 'C', word: 'Cemed', image_url: '' },
  { id: 'alf-4', letter: 'Ç', word: 'Çay', image_url: '' },
  { id: 'alf-5', letter: 'D', word: 'Dar', image_url: '' },
  { id: 'alf-6', letter: 'E', word: 'Endezyar', image_url: '' },
  { id: 'alf-7', letter: 'Ê', word: 'Êlek', image_url: '' },
  { id: 'alf-8', letter: 'F', word: 'Ferheng', image_url: '' },
  { id: 'alf-9', letter: 'G', word: 'Gore', image_url: '' },
  { id: 'alf-10', letter: 'H', word: 'Hesp', image_url: '' },
  { id: 'alf-11', letter: 'I', word: 'Tivir', image_url: '' },
  { id: 'alf-12', letter: 'Î', word: 'Îsot', image_url: '' },
  { id: 'alf-13', letter: 'J', word: 'Jûjî', image_url: '' },
  { id: 'alf-14', letter: 'K', word: 'Ker', image_url: '' },
  { id: 'alf-15', letter: 'L', word: 'Lembe', image_url: '' },
  { id: 'alf-16', letter: 'M', word: 'Masî', image_url: '' },
  { id: 'alf-17', letter: 'N', word: 'Nan', image_url: '' },
  { id: 'alf-18', letter: 'O', word: 'Roj', image_url: '' },
  { id: 'alf-19', letter: 'P', word: 'Pisîk', image_url: '' },
  { id: 'alf-20', letter: 'Q', word: 'Qaz', image_url: '' },
  { id: 'alf-21', letter: 'R', word: 'Rovî', image_url: '' },
  { id: 'alf-22', letter: 'S', word: 'Stêrk', image_url: '' },
  { id: 'alf-23', letter: 'Ş', word: 'Şêr', image_url: '' },
  { id: 'alf-24', letter: 'T', word: 'Telefon', image_url: '' },
  { id: 'alf-25', letter: 'U', word: 'Guh', image_url: '' },
  { id: 'alf-26', letter: 'Û', word: 'Gûz', image_url: '' },
  { id: 'alf-27', letter: 'V', word: 'Nivîn', image_url: '' },
  { id: 'alf-28', letter: 'W', word: 'Werdek', image_url: '' },
  { id: 'alf-29', letter: 'X', word: 'Xiyar', image_url: '' },
  { id: 'alf-30', letter: 'Y', word: 'Heyv', image_url: '' },
  { id: 'alf-31', letter: 'Z', word: 'Zebeş', image_url: '' }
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

function sanitizeStorageFileName(fileName = 'dosya') {
  const parts = String(fileName).split('.');
  const rawExt = parts.length > 1 ? parts.pop() : 'bin';
  const base = parts.join('.') || 'dosya';
  const cleanBase = base
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/[^a-zA-Z0-9_-]+/g, '-')
    .replace(/^-+|-+$/g, '')
    .slice(0, 40) || 'dosya';
  const cleanExt =
    String(rawExt)
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, '')
      .slice(0, 10) || 'bin';
  return `${Date.now()}-${Math.random().toString(36).slice(2, 8)}-${cleanBase}.${cleanExt}`;
}

function normalizeDictionaryEntry(entry = {}) {
  const meanings = {
    ...(entry.meanings_i18n || {}),
    ...(entry.meaning_ku ? { KU: entry.meaning_ku } : {}),
    ...(entry.meaning_tr ? { TR: entry.meaning_tr } : {}),
    ...(entry.meaning_en ? { EN: entry.meaning_en } : {})
  };
  const examples = {
    ...(entry.examples_i18n || {}),
    ...(entry.example_sentence ? { KU: entry.example_sentence } : {})
  };
  return {
    ...entry,
    word: String(entry.word || '').trim(),
    part_of_speech: String(entry.part_of_speech || 'navdêr').trim(),
    meaning_ku: meanings.KU || entry.meaning_ku || '',
    meaning_tr: meanings.TR || entry.meaning_tr || '',
    meaning_en: meanings.EN || entry.meaning_en || '',
    example_sentence: examples.KU || entry.example_sentence || '',
    meanings_i18n: meanings,
    examples_i18n: examples
  };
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
  const flipTimerRef = useRef(null);

  useEffect(() => {
    return () => {
      if (flipTimerRef.current) clearTimeout(flipTimerRef.current);
    };
  }, []);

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

  const currentFirstLetterTarget = useMemo(() => {
    if (activeFirstLetterExercise) {
      const targetWord =
        (activeFirstLetterExercise.explanation || '').trim() ||
        (activeFirstLetterExercise.question_text || '').trim() ||
        'Agir';
      const correctLetter = (
        activeFirstLetterExercise.correct_answer ||
        inferFirstLetter({ word: targetWord })
      )
        .trim()
        .charAt(0)
        .toUpperCase();
      const opts =
        Array.isArray(activeFirstLetterExercise.options) &&
        activeFirstLetterExercise.options.length > 0
          ? activeFirstLetterExercise.options.map((o) =>
              String(o).trim().charAt(0).toUpperCase()
            )
          : null;
      return {
        id: activeFirstLetterExercise.id,
        word: targetWord,
        image_url: activeFirstLetterExercise.image_url || '',
        correctLetter,
        customOptions: opts,
        customQuestion: activeFirstLetterExercise.question_text || '',
        sourceExercise: activeFirstLetterExercise
      };
    }

    const baseItem =
      currentRoundItems[firstLetterIdx % Math.max(1, currentRoundItems.length)] ||
      effectiveBank[0];
    return {
      id: baseItem.id,
      word: baseItem.word,
      image_url: baseItem.image_url || '',
      correctLetter: inferFirstLetter(baseItem),
      customOptions: null,
      customQuestion: '',
      sourceExercise: null
    };
  }, [
    activeFirstLetterExercise,
    currentRoundItems,
    firstLetterIdx,
    effectiveBank
  ]);

  const firstLetterChoices = useMemo(() => {
    if (
      Array.isArray(currentFirstLetterTarget.customOptions) &&
      currentFirstLetterTarget.customOptions.length > 0
    ) {
      return Array.from(new Set(currentFirstLetterTarget.customOptions)).slice(
        0,
        6
      );
    }
    const target = currentFirstLetterTarget.correctLetter;
    const pool = KURDISH_LETTERS_POOL.filter((l) => l !== target);
    const distractors = [];
    const seed =
      (roundIndex * 7 + firstLetterIdx * 3 + target.charCodeAt(0)) %
      Math.max(1, pool.length);
    for (let i = 0; i < 5 && distractors.length < 3; i++) {
      const cand = pool[(seed + i * 5) % pool.length];
      if (cand && !distractors.includes(cand)) distractors.push(cand);
    }
    const combined = [target, ...distractors];
    combined.sort(
      (a, b) =>
        ((a.charCodeAt(0) * 13 + roundIndex) % 17) -
        ((b.charCodeAt(0) * 13 + roundIndex) % 17)
    );
    return combined;
  }, [currentFirstLetterTarget, roundIndex, firstLetterIdx]);

  const currentMissingTarget = useMemo(() => {
    if (activeMissingLetterExercise) {
      const rawWord =
        (activeMissingLetterExercise.explanation || '').trim() ||
        (activeMissingLetterExercise.question_text || '').trim() ||
        'Pirtûk';
      const hasBlank = rawWord.includes('_');
      const maskedWord = hasBlank ? rawWord : maskWordLetter(rawWord).masked;
      const missingChar = (
        activeMissingLetterExercise.correct_answer ||
        maskWordLetter(rawWord).missingChar
      )
        .trim()
        .charAt(0);
      const opts =
        Array.isArray(activeMissingLetterExercise.options) &&
        activeMissingLetterExercise.options.length > 0
          ? activeMissingLetterExercise.options.map((o) => String(o).trim())
          : null;
      return {
        id: activeMissingLetterExercise.id,
        fullWord: rawWord.replace(/_/g, missingChar),
        maskedWord,
        missingChar,
        image_url: activeMissingLetterExercise.image_url || '',
        customOptions: opts,
        customQuestion: activeMissingLetterExercise.question_text || '',
        sourceExercise: activeMissingLetterExercise
      };
    }

    const baseItem =
      currentRoundItems[missingIdx % Math.max(1, currentRoundItems.length)] ||
      effectiveBank[0];
    const { masked, missingChar } = maskWordLetter(baseItem.word);
    return {
      id: baseItem.id,
      fullWord: baseItem.word,
      maskedWord: masked,
      missingChar,
      image_url: baseItem.image_url || '',
      customOptions: null,
      customQuestion: '',
      sourceExercise: null
    };
  }, [
    activeMissingLetterExercise,
    currentRoundItems,
    missingIdx,
    effectiveBank
  ]);

  const missingLetterChoices = useMemo(() => {
    if (
      Array.isArray(currentMissingTarget.customOptions) &&
      currentMissingTarget.customOptions.length > 0
    ) {
      return Array.from(new Set(currentMissingTarget.customOptions)).slice(0, 6);
    }
    const target = currentMissingTarget.missingChar;
    const upperTarget = target.toUpperCase();
    const pool = KURDISH_LETTERS_POOL.filter((l) => l !== upperTarget);
    const distractors = [];
    const seed =
      (roundIndex * 11 + missingIdx * 5 + upperTarget.charCodeAt(0)) %
      Math.max(1, pool.length);
    for (let i = 0; i < 6 && distractors.length < 3; i++) {
      const candRaw = pool[(seed + i * 4) % pool.length];
      const cand =
        target === target.toLowerCase() ? candRaw.toLowerCase() : candRaw;
      if (cand && cand !== target && !distractors.includes(cand)) {
        distractors.push(cand);
      }
    }
    const combined = [target, ...distractors];
    combined.sort(
      (a, b) =>
        ((a.charCodeAt(0) * 7 + missingIdx) % 13) -
        ((b.charCodeAt(0) * 7 + missingIdx) % 13)
    );
    return combined;
  }, [currentMissingTarget, roundIndex, missingIdx]);

  const handlePickFirstLetter = (letterChoice) => {
    if (firstLetterSolved) return;
    if (
      letterChoice.toUpperCase() ===
      currentFirstLetterTarget.correctLetter.toUpperCase()
    ) {
      setFirstLetterSolved(true);
      setFeedback({
        type: 'ok',
        text: `Rast e! "${currentFirstLetterTarget.word}" bi tîpa "${currentFirstLetterTarget.correctLetter}" dest pê dike.`
      });
      if (typeof onAwardXp === 'function') onAwardXp(10);
    } else {
      setLocalHearts((h) => Math.max(0, h - 1));
      setFeedback({
        type: 'err',
        text: `Şaş e! Tîpa "${letterChoice}" ne tîpa pêşîn a "${currentFirstLetterTarget.word}" ye.`
      });
      if (typeof onDeductHeartOrReset === 'function') onDeductHeartOrReset();
    }
  };

  const handleFlipMemoryCard = (card) => {
    if (
      matchedPairKeys.includes(card.pairKey) ||
      flippedCardIds.includes(card.uid) ||
      flippedCardIds.length >= 2
    ) {
      return;
    }

    const nextFlipped = [...flippedCardIds, card.uid];
    setFlippedCardIds(nextFlipped);

    if (nextFlipped.length === 2) {
      const firstCard = memoryCards.find((c) => c.uid === nextFlipped[0]);
      const secondCard = memoryCards.find((c) => c.uid === nextFlipped[1]);
      if (
        firstCard &&
        secondCard &&
        firstCard.pairKey === secondCard.pairKey &&
        firstCard.kind !== secondCard.kind
      ) {
        const nextMatched = [...matchedPairKeys, firstCard.pairKey];
        setMatchedPairKeys(nextMatched);
        setFlippedCardIds([]);
        setFeedback({
          type: 'ok',
          text: `Cot hate dîtin: ${firstCard.label} ↔ ${secondCard.label}`
        });
        if (typeof onAwardXp === 'function') onAwardXp(10);

        const totalPairs = Math.floor(memoryCards.length / 2);
        if (totalPairs > 0 && nextMatched.length === totalPairs) {
          const unitKey =
            activeMemoryExercise?.unit_title ||
            `ALFABE-Memory-Ger-${roundIndex + 1}`;
          if (typeof onCompleteUnit === 'function') onCompleteUnit(unitKey);
        }
      } else {
        setLocalHearts((h) => Math.max(0, h - 1));
        setFeedback({
          type: 'err',
          text: 'Li hev nehatin! Dîsa biceribîne.'
        });
        if (typeof onDeductHeartOrReset === 'function') onDeductHeartOrReset();
        if (flipTimerRef.current) clearTimeout(flipTimerRef.current);
        flipTimerRef.current = setTimeout(() => {
          setFlippedCardIds([]);
        }, 750);
      }
    }
  };

  const handlePickMissingLetter = (letterChoice) => {
    if (missingSolved) return;
    if (
      letterChoice.toLowerCase() ===
      currentMissingTarget.missingChar.toLowerCase()
    ) {
      setMissingSolved(true);
      setFeedback({
        type: 'ok',
        text: `Bijî! Peyva rast: "${currentMissingTarget.fullWord}"`
      });
      if (typeof onAwardXp === 'function') onAwardXp(10);
    } else {
      setLocalHearts((h) => Math.max(0, h - 1));
      setFeedback({
        type: 'err',
        text: `Şaş e! Tîpa "${letterChoice}" li cihê vala nayê.`
      });
      if (typeof onDeductHeartOrReset === 'function') onDeductHeartOrReset();
    }
  };

  const handleSelectWord = (id) => {
    if (matchedIds.includes(id)) return;
    setSelectedWordId(id);
    setFeedback(null);
  };

  const handleSelectImage = (imgItem) => {
    if (!selectedWordId) return;
    if (matchedIds.includes(imgItem.id)) return;

    if (selectedWordId === imgItem.id) {
      const nextMatched = [...matchedIds, imgItem.id];
      setMatchedIds(nextMatched);
      setSelectedWordId(null);
      setFeedback({ type: 'ok', text: ui.alfabe_match_ok });
      if (typeof onAwardXp === 'function') onAwardXp(10);

      if (nextMatched.length === currentRoundItems.length) {
        const completedKey =
          activeCustomRound?.roundTitle || `ALFABE-Ger-${roundIndex + 1}`;
        if (typeof onCompleteUnit === 'function') {
          onCompleteUnit(completedKey);
        }
      }
    } else {
      setLocalHearts((h) => Math.max(0, h - 1));
      setFeedback({ type: 'err', text: ui.alfabe_match_err });
      if (typeof onDeductHeartOrReset === 'function') onDeductHeartOrReset();
    }
  };

  const handlePrevRound = () => {
    setRoundIndex((prev) => (prev - 1 + totalRounds) % totalRounds);
  };

  const handleNextRound = () => {
    setRoundIndex((prev) => (prev + 1) % totalRounds);
  };

  const renderWordImageVisual = (item, sizeClass = 'w-20 h-20') => {
    const hasCustomImage =
      item?.image_url && String(item.image_url).trim().length > 0;

    return (
      <div className="relative inline-flex flex-col items-center gap-1">
        <div
          className={`${sizeClass} rounded-xl overflow-hidden border border-slate-200 bg-white flex items-center justify-center shrink-0 shadow-2xs`}
        >
          {hasCustomImage ? (
            <img
              src={item.image_url}
              alt={item.word || 'Wêne'}
              className="w-full h-full object-cover"
            />
          ) : (
            <span className="text-2xl font-black text-slate-700 select-none">
              {(item?.word || '?').charAt(0).toUpperCase()}
            </span>
          )}
        </div>

        {isAdmin && typeof onTriggerPhotoUpload === 'function' && (
          <button
            type="button"
            onClick={(e) =>
              onTriggerPhotoUpload(e, {
                exerciseId: item?.exerciseId || null,
                wordItem: item
              })
            }
            disabled={inlinePhotoSaving}
            title={ui.alfabe_add_photo_title}
            className="inline-flex items-center gap-1 px-2 py-0.5 rounded-md bg-slate-100 hover:bg-slate-200 text-[10px] font-bold text-slate-700 border border-slate-200 transition"
          >
            <Upload className="w-2.5 h-2.5" />
            <span>{inlinePhotoSaving ? '...' : ui.alfabe_photo_btn}</span>
          </button>
        )}
      </div>
    );
  };

  return (
    <div className="bg-white border border-slate-200 rounded-2xl p-5 sm:p-6 space-y-6 shadow-sm">
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-slate-100 pb-4">
        <div className="space-y-1">
          <div className="flex flex-wrap items-center gap-2">
            <h2 className="text-xl sm:text-2xl font-black text-slate-900">
              {ui.alfabe_game_title}
            </h2>
            <span className="px-2.5 py-0.5 rounded-full text-xs font-extrabold bg-red-50 text-red-700 border border-red-200">
              {effectiveBank.length} {ui.alfabe_letters_suffix}
            </span>
            {activeCustomRound && (
              <span className="px-2.5 py-0.5 rounded-full text-xs font-extrabold bg-emerald-50 text-emerald-700 border border-emerald-200">
                {activeCustomRound.roundTitle}
              </span>
            )}
          </div>
          <p className="text-xs sm:text-sm text-slate-600">
            {gameMode === 'first_letter'
              ? ui.first_letter_desc
              : gameMode === 'memory'
              ? ui.memory_desc
              : gameMode === 'missing_letter'
              ? ui.missing_letter_desc
              : ui.alfabe_game_desc}
          </p>
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={handlePrevRound}
            className="px-3 py-1.5 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-800 text-xs font-extrabold transition"
          >
            ← {ui.alfabe_prev_btn}
          </button>
          <span className="px-3 py-1.5 rounded-xl bg-slate-900 text-white text-xs font-extrabold">
            {ui.alfabe_round_prefix} {roundIndex + 1} / {totalRounds}
          </span>
          <button
            type="button"
            onClick={handleNextRound}
            className="px-3 py-1.5 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-800 text-xs font-extrabold transition"
          >
            {ui.alfabe_next_btn} →
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-2">
        <button
          type="button"
          onClick={() => setGameMode('match')}
          className={`px-3 py-2.5 rounded-xl text-xs font-extrabold border text-left transition ${
            gameMode === 'match'
              ? 'bg-red-700 text-white border-red-700 shadow-xs'
              : 'bg-slate-50 text-slate-700 border-slate-200 hover:bg-slate-100'
          }`}
        >
          {ui.mode_match_tab}
        </button>

        <button
          type="button"
          onClick={() => setGameMode('first_letter')}
          className={`px-3 py-2.5 rounded-xl text-xs font-extrabold border text-left transition ${
            gameMode === 'first_letter'
              ? 'bg-red-700 text-white border-red-700 shadow-xs'
              : 'bg-slate-50 text-slate-700 border-slate-200 hover:bg-slate-100'
          }`}
        >
          {ui.mode_first_letter_tab}
        </button>

        <button
          type="button"
          onClick={() => setGameMode('memory')}
          className={`px-3 py-2.5 rounded-xl text-xs font-extrabold border text-left transition ${
            gameMode === 'memory'
              ? 'bg-red-700 text-white border-red-700 shadow-xs'
              : 'bg-slate-50 text-slate-700 border-slate-200 hover:bg-slate-100'
          }`}
        >
          {ui.mode_memory_tab}
        </button>

        <button
          type="button"
          onClick={() => setGameMode('missing_letter')}
          className={`px-3 py-2.5 rounded-xl text-xs font-extrabold border text-left transition ${
            gameMode === 'missing_letter'
              ? 'bg-red-700 text-white border-red-700 shadow-xs'
              : 'bg-slate-50 text-slate-700 border-slate-200 hover:bg-slate-100'
          }`}
        >
          {ui.mode_missing_letter_tab}
        </button>
      </div>

      {exMsg && (
        <div className="p-3 rounded-xl bg-emerald-50 border border-emerald-200 text-emerald-800 text-xs font-bold">
          {exMsg}
        </div>
      )}

      {feedback && (
        <div
          className={`p-3 rounded-xl text-xs font-extrabold border ${
            feedback.type === 'ok'
              ? 'bg-emerald-50 border-emerald-200 text-emerald-800'
              : 'bg-rose-50 border-rose-200 text-rose-800'
          }`}
        >
          {feedback.text}
        </div>
      )}

      {gameMode === 'match' && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <h3 className="text-xs font-extrabold uppercase tracking-wider text-slate-500">
                {ui.alfabe_words_col}
              </h3>
              {isAdmin && activeCustomRound?.sourceExercise && (
                <button
                  type="button"
                  onClick={() =>
                    onEditGameInAdmin &&
                    onEditGameInAdmin(activeCustomRound.sourceExercise)
                  }
                  className="text-[11px] font-bold text-amber-700 hover:underline"
                >
                  Admin: Biguherîne
                </button>
              )}
            </div>

            <div className="space-y-2.5">
              {currentRoundItems.map((item) => {
                const isMatched = matchedIds.includes(item.id);
                const isSelected = selectedWordId === item.id;
                return (
                  <button
                    key={item.id}
                    type="button"
                    disabled={isMatched}
                    onClick={() => handleSelectWord(item.id)}
                    className={`w-full p-3.5 rounded-xl border text-left flex items-center justify-between transition ${
                      isMatched
                        ? 'bg-emerald-50 border-emerald-300 text-emerald-900 opacity-75'
                        : isSelected
                        ? 'bg-red-50 border-red-600 text-red-900 ring-2 ring-red-200'
                        : 'bg-slate-50 hover:bg-slate-100 border-slate-200 text-slate-900'
                    }`}
                  >
                    <div className="flex items-center gap-3">
                      <span className="w-8 h-8 rounded-lg bg-white border border-slate-200 flex items-center justify-center text-sm font-black text-red-700">
                        {inferFirstLetter(item)}
                      </span>
                      <span className="text-base font-extrabold">{item.word}</span>
                    </div>
                    {isMatched && (
                      <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0" />
                    )}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="space-y-3">
            <h3 className="text-xs font-extrabold uppercase tracking-wider text-slate-500">
              {ui.alfabe_images_col}
            </h3>

            <div className="grid grid-cols-2 gap-3">
              {shuffledImages.map((imgItem) => {
                const isMatched = matchedIds.includes(imgItem.id);
                return (
                  <div
                    key={`img-${imgItem.id}`}
                    onClick={() => !isMatched && handleSelectImage(imgItem)}
                    role="button"
                    tabIndex={0}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter' && !isMatched) {
                        handleSelectImage(imgItem);
                      }
                    }}
                    className={`p-3 rounded-xl border flex flex-col items-center justify-center gap-2 cursor-pointer transition ${
                      isMatched
                        ? 'bg-emerald-50 border-emerald-300'
                        : 'bg-slate-50 hover:bg-slate-100 border-slate-200'
                    }`}
                  >
                    {renderWordImageVisual(imgItem, 'w-20 h-20')}
                    {isMatched && (
                      <span className="text-xs font-extrabold text-emerald-700">
                        {imgItem.word}
                      </span>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      )}

      {gameMode === 'first_letter' && (
        <div className="space-y-5">
          <div className="p-5 rounded-2xl bg-slate-50 border border-slate-200 flex flex-col sm:flex-row items-center justify-between gap-4">
            <div className="space-y-1 text-center sm:text-left">
              <div className="text-xs font-extrabold text-red-700 uppercase">
                {ui.first_letter_title}
              </div>
              <div className="text-3xl font-black text-slate-900">
                {currentFirstLetterTarget.customQuestion ||
                  currentFirstLetterTarget.word}
              </div>
              {currentFirstLetterTarget.customQuestion && (
                <div className="text-sm font-bold text-slate-600">
                  Peyv: {currentFirstLetterTarget.word}
                </div>
              )}
            </div>

            <div className="flex items-center gap-3">
              {renderWordImageVisual(currentFirstLetterTarget, 'w-24 h-24')}
              {isAdmin && currentFirstLetterTarget.sourceExercise && (
                <button
                  type="button"
                  onClick={() =>
                    onEditGameInAdmin &&
                    onEditGameInAdmin(currentFirstLetterTarget.sourceExercise)
                  }
                  className="px-2.5 py-1.5 rounded-lg bg-amber-100 text-amber-900 text-xs font-bold"
                >
                  Biguherîne
                </button>
              )}
            </div>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
            {firstLetterChoices.map((ltr) => (
              <button
                key={ltr}
                type="button"
                onClick={() => handlePickFirstLetter(ltr)}
                className="py-4 rounded-2xl border-2 border-slate-200 hover:border-red-600 bg-white hover:bg-red-50 text-2xl font-black text-slate-900 transition"
              >
                {ltr}
              </button>
            ))}
          </div>

          <div className="flex justify-end">
            <button
              type="button"
              onClick={() => setFirstLetterIdx((i) => i + 1)}
              className="px-4 py-2 rounded-xl bg-slate-900 hover:bg-slate-800 text-white text-xs font-extrabold"
            >
              Peyva Din →
            </button>
          </div>
        </div>
      )}

      {gameMode === 'memory' && (
        <div className="space-y-4">
          <div className="flex items-center justify-between text-xs font-bold text-slate-600">
            <span>{ui.memory_title}</span>
            <span>
              Cot: {matchedPairKeys.length} / {Math.floor(memoryCards.length / 2)}
            </span>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
            {memoryCards.map((card) => {
              const isFlipped =
                flippedCardIds.includes(card.uid) ||
                matchedPairKeys.includes(card.pairKey);
              const isMatched = matchedPairKeys.includes(card.pairKey);

              return (
                <button
                  key={card.uid}
                  type="button"
                  onClick={() => handleFlipMemoryCard(card)}
                  className={`min-h-[104px] p-3 rounded-2xl border-2 flex flex-col items-center justify-center text-center transition ${
                    isMatched
                      ? 'bg-emerald-50 border-emerald-400 text-emerald-900'
                      : isFlipped
                      ? 'bg-white border-red-600 text-slate-900 shadow-xs'
                      : 'bg-slate-900 border-slate-900 text-white hover:bg-slate-800'
                  }`}
                >
                  {isFlipped ? (
                    <>
                      <span className="text-[10px] font-extrabold uppercase tracking-wider text-slate-400 mb-1">
                        {card.kind === 'letter' ? 'TÎP' : 'PEYV'}
                      </span>
                      <span
                        className={
                          card.kind === 'letter'
                            ? 'text-2xl font-black text-red-700'
                            : 'text-base font-extrabold text-slate-900'
                        }
                      >
                        {card.label}
                      </span>
                    </>
                  ) : (
                    <span className="text-xl font-black">?</span>
                  )}
                </button>
              );
            })}
          </div>
        </div>
      )}

      {gameMode === 'missing_letter' && (
        <div className="space-y-5">
          <div className="p-5 rounded-2xl bg-slate-50 border border-slate-200 flex flex-col sm:flex-row items-center justify-between gap-4">
            <div className="space-y-1 text-center sm:text-left">
              <div className="text-xs font-extrabold text-red-700 uppercase">
                {ui.missing_letter_title}
              </div>
              <div className="text-3xl font-black tracking-widest text-slate-900">
                {missingSolved
                  ? currentMissingTarget.fullWord
                  : currentMissingTarget.maskedWord}
              </div>
              {currentMissingTarget.customQuestion && (
                <div className="text-xs font-bold text-slate-500">
                  {currentMissingTarget.customQuestion}
                </div>
              )}
            </div>

            <div className="flex items-center gap-3">
              {renderWordImageVisual(currentMissingTarget, 'w-24 h-24')}
              {isAdmin && currentMissingTarget.sourceExercise && (
                <button
                  type="button"
                  onClick={() =>
                    onEditGameInAdmin &&
                    onEditGameInAdmin(currentMissingTarget.sourceExercise)
                  }
                  className="px-2.5 py-1.5 rounded-lg bg-amber-100 text-amber-900 text-xs font-bold"
                >
                  Biguherîne
                </button>
              )}
            </div>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
            {missingLetterChoices.map((ltr) => (
              <button
                key={ltr}
                type="button"
                onClick={() => handlePickMissingLetter(ltr)}
                className="py-4 rounded-2xl border-2 border-slate-200 hover:border-red-600 bg-white hover:bg-red-50 text-2xl font-black text-slate-900 transition"
              >
                {ltr}
              </button>
            ))}
          </div>

          <div className="flex justify-end">
            <button
              type="button"
              onClick={() => setMissingIdx((i) => i + 1)}
              className="px-4 py-2 rounded-xl bg-slate-900 hover:bg-slate-800 text-white text-xs font-extrabold"
            >
              Peyva Din →
            </button>
          </div>
        </div>
      )}
    </div>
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
      setErrorMsg('Wêne nehat barkirin: ' + (err?.message || 'Xeletiya nediyar'));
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
      setErrorMsg('Tomarkirin bi ser neket: ' + (err?.message || 'Xeletiya nediyar'));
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

const MAX_UPLOAD_BYTES = 500 * 1024 * 1024;

const DEFAULT_CATEGORIES = [
  { slug: 'zarok', name: 'ZAROK' },
  { slug: 'pirtuk', name: 'PIRTÛK' },
  { slug: 'ziman', name: 'ZIMAN' },
  { slug: 'birkari', name: 'BÎRKARÎ' },
  { slug: 'weje', name: 'WÊJE' },
  { slug: 'wejeya-kurdi', name: 'WÊJEYA KURDÎ' },
  { slug: 'huner', name: 'HUNER' },
  { slug: 'zanist', name: 'ZANIST' },
  { slug: 'teknoloji', name: 'TEKNOLOJÎ' }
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
  teknoloji: { KU: 'TEKNOLOJÎ', ZZA: 'TEKNOLOJÎ', CKB: 'تەکنۆلۆژیا', TR: 'TEKNOLOJİ', EN: 'TECHNOLOGY', DE: 'TECHNOLOGIE', FR: 'TECHNOLOGIE', IT: 'TECNOLOGIA' }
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
  teknolojî: 'teknoloji'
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
      return localStorage.getItem('kurdiklass_lang') || 'KU';
    } catch {
      return 'KU';
    }
  });

  const [activeView, setActiveView] = useState('site');
  const [materials, setMaterials] = useState([]);
  const [loading, setLoading] = useState(true);
  const [dbError, setDbError] = useState('');

  const [categories, setCategories] = useState(DEFAULT_CATEGORIES);
  const [customTranslations, setCustomTranslations] = useState({});
  const [allTextSearch, setAllTextSearch] = useState('');
  const [allTextLang, setAllTextLang] = useState('KU');
  const [allTextDrafts, setAllTextDrafts] = useState({});
  const [allTextMsg, setAllTextMsg] = useState('');
  const [allTextSaving, setAllTextSaving] = useState(false);

  const [selectedCategory, setSelectedCategory] = useState('all');
  const [selectedLevel, setSelectedLevel] = useState('all');
  const [selectedMedia, setSelectedMedia] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');

  const [activeMaterial, setActiveMaterial] = useState(null);
  const [activeMaterialTab, setActiveMaterialTab] = useState('content');

  const [isAdmin, setIsAdmin] = useState(false);
  const [passcodeInput, setPasscodeInput] = useState('');
  const [passcodeError, setPasscodeError] = useState('');

  const [editingMaterialId, setEditingMaterialId] = useState(null);
  const [title, setTitle] = useState('');
  const [category, setCategory] = useState('zarok');
  const [level, setLevel] = useState('Destpêk (A1-A2)');
  const [grade, setGrade] = useState('Pola 1-4');
  const [mediaType, setMediaType] = useState('video');
  const [description, setDescription] = useState('');
  const [contentUrl, setContentUrl] = useState('');
  const [thumbnailUrl, setThumbnailUrl] = useState('');
  const [teacherGuide, setTeacherGuide] = useState('');
  const [guidePdfUrl, setGuidePdfUrl] = useState('');

  const [uploadingContent, setUploadingContent] = useState(false);
  const [uploadingThumb, setUploadingThumb] = useState(false);
  const [uploadingGuidePdf, setUploadingGuidePdf] = useState(false);
  const [uploadPercent, setUploadPercent] = useState(0);
  const [saving, setSaving] = useState(false);
  const [formMessage, setFormMessage] = useState('');

  const [exercises, setExercises] = useState([]);
  const [exercisesLoading, setExercisesLoading] = useState(false);
  const [gamesReset, setGamesReset] = useState(false);
  const [editingGameExercise, setEditingGameExercise] = useState(null);

  const [exUnitTitle, setExUnitTitle] = useState('Yekîne 1: Silav û Nasandin');
  const [exType, setExType] = useState('choice');
  const [exQuestion, setExQuestion] = useState('');
  const [exOptionsRaw, setExOptionsRaw] = useState('');
  const [exCorrectAnswer, setExCorrectAnswer] = useState('');
  const [exExplanation, setExExplanation] = useState('');
  const [exImageUrl, setExImageUrl] = useState('');
  const [exAudioUrl, setExAudioUrl] = useState('');
  const [exSaving, setExSaving] = useState(false);
  const [exMsg, setExMsg] = useState('');

  const [alfabeWords, setAlfabeWords] = useState(() => {
    try {
      const savedVer = localStorage.getItem('kurdiklass_alfabe_ver');
      const saved = localStorage.getItem('kurdiklass_alfabe_words');
      if (savedVer === ALFABE_STORAGE_VERSION && saved) {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed) && parsed.length > 0) return parsed;
      }
    } catch {}
    return ALFABE_DEFAULT_WORDS;
  });

  const [newWordLetter, setNewWordLetter] = useState('A');
  const [newWordText, setNewWordText] = useState('');
  const [newWordImageUrl, setNewWordImageUrl] = useState('');
  const [alfabeMsg, setAlfabeMsg] = useState('');

  const inlinePhotoInputRef = useRef(null);
  const [pendingPhotoContext, setPendingPhotoContext] = useState(null);
  const [inlinePhotoSaving, setInlinePhotoSaving] = useState(false);

  const [selectedUnit, setSelectedUnit] = useState(null);
  const [questionIdx, setQuestionIdx] = useState(0);
  const [selectedOption, setSelectedOption] = useState('');
  const [sentenceWords, setSentenceWords] = useState([]);
  const [fillInput, setFillInput] = useState('');
  const [matchPairs, setMatchPairs] = useState({});
  const [activeMatchLeft, setActiveMatchLeft] = useState('');
  const [hearts, setHearts] = useState(5);
  const [xp, setXp] = useState(() => Number(localStorage.getItem('kurdiklass_xp') || 0));
  const [streak, setStreak] = useState(() => Number(localStorage.getItem('kurdiklass_streak') || 1));
  const [completedUnits, setCompletedUnits] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem('kurdiklass_completed_units') || '[]');
    } catch {
      return [];
    }
  });
  const [answerStatus, setAnswerStatus] = useState(null);
  const [unitFinished, setUnitFinished] = useState(false);

  const [dictQuery, setDictQuery] = useState('');
  const [dictOnlyFavorites, setDictOnlyFavorites] = useState(false);
  const [customDictEntries, setCustomDictEntries] = useState([]);
  const [favoriteWords, setFavoriteWords] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem('kurdiklass_fav_words') || '[]');
    } catch {
      return [];
    }
  });
  const [selectedDictWord, setSelectedDictWord] = useState(null);
  const [newDictWord, setNewDictWord] = useState('');
  const [newDictPos, setNewDictPos] = useState('navdêr');
  const [newDictMeaningKu, setNewDictMeaningKu] = useState('');
  const [newDictMeaningTr, setNewDictMeaningTr] = useState('');
  const [newDictMeaningEn, setNewDictMeaningEn] = useState('');
  const [newDictExample, setNewDictExample] = useState('');
  const [dictMsg, setDictMsg] = useState('');

  const [adminTextScope, setAdminTextScope] = useState('ui');

  const [editingUnitTitleKey, setEditingUnitTitleKey] = useState('');
  const [editingUnitTitleVal, setEditingUnitTitleVal] = useState('');

  const [editingDictKey, setEditingDictKey] = useState('');
  const [editingDictWord, setEditingDictWord] = useState('');
  const [editingDictPos, setEditingDictPos] = useState('navdêr');
  const [editingDictKu, setEditingDictKu] = useState('');
  const [editingDictTr, setEditingDictTr] = useState('');
  const [editingDictEn, setEditingDictEn] = useState('');
  const [editingDictExample, setEditingDictExample] = useState('');

  const ui = useMemo(() => {
    const base = UI_TRANSLATIONS[selectedLang] || UI_TRANSLATIONS.KU;
    const overrides = customTranslations[selectedLang] || {};
    return { ...base, ...overrides };
  }, [selectedLang, customTranslations]);

  useEffect(() => {
    try {
      localStorage.setItem('kurdiklass_lang', selectedLang);
    } catch {}
    document.documentElement.dir = selectedLang === 'CKB' ? 'rtl' : 'ltr';
    document.documentElement.lang = selectedLang.toLowerCase();
  }, [selectedLang]);

  useEffect(() => {
    const baseMap = UI_TRANSLATIONS[allTextLang] || UI_TRANSLATIONS.KU;
    const overrides = customTranslations[allTextLang] || {};
    setAllTextDrafts({ ...baseMap, ...overrides });
  }, [allTextLang, customTranslations]);

  useEffect(() => {
    try {
      localStorage.setItem('kurdiklass_xp', String(xp));
      localStorage.setItem('kurdiklass_streak', String(streak));
      localStorage.setItem(
        'kurdiklass_completed_units',
        JSON.stringify(completedUnits)
      );
    } catch {}
  }, [xp, streak, completedUnits]);

  useEffect(() => {
    try {
      localStorage.setItem('kurdiklass_fav_words', JSON.stringify(favoriteWords));
    } catch {}
  }, [favoriteWords]);

  useEffect(() => {
    try {
      localStorage.setItem('kurdiklass_alfabe_ver', ALFABE_STORAGE_VERSION);
      localStorage.setItem(
        'kurdiklass_alfabe_words',
        JSON.stringify(alfabeWords)
      );
    } catch {}
  }, [alfabeWords]);

  const getCategoryDisplayName = useCallback(
    (catObj) => {
      if (!catObj) return '';
      const rawSlug = (catObj.slug || '').toLowerCase().trim();
      const rawNameLower = (catObj.name || '').toLowerCase().trim();
      const mappedKey =
        CATEGORY_NAME_TO_KEY[rawNameLower] ||
        CATEGORY_NAME_TO_KEY[rawSlug] ||
        rawSlug;
      if (CATEGORY_I18N[mappedKey] && CATEGORY_I18N[mappedKey][selectedLang]) {
        return CATEGORY_I18N[mappedKey][selectedLang];
      }
      return catObj.name;
    },
    [selectedLang]
  );

  const getMediaTypeLabel = useCallback(
    (typeId) => {
      const found = MEDIA_LABELS_I18N[typeId];
      if (found && found[selectedLang]) return found[selectedLang];
      const fallback = DEFAULT_MEDIA_TYPES.find((m) => m.id === typeId);
      return fallback ? fallback.label : typeId;
    },
    [selectedLang]
  );

  const fetchMaterials = useCallback(async () => {
    setLoading(true);
    setDbError('');
    try {
      const { data, error } = await supabase
        .from('materials')
        .select('*')
        .order('created_at', { ascending: false });

      if (error) {
        setDbError(error.message);
        setMaterials([]);
      } else {
        setMaterials(data || []);
      }
    } catch (err) {
      setDbError(err?.message || 'Xeletiya girêdana databasê');
    } finally {
      setLoading(false);
    }
  }, []);

  const fetchSiteConfig = useCallback(async () => {
    try {
      const { data: catData, error: catErr } = await supabase
        .from('categories')
        .select('*')
        .order('id', { ascending: true });

      if (!catErr && Array.isArray(catData) && catData.length > 0) {
        const hiddenSlugs = new Set(['ders', 'ferheng', 'listik']);
        const filteredCats = catData.filter(
          (c) => !hiddenSlugs.has(String(c.slug || '').toLowerCase().trim())
        );
        setCategories(filteredCats.length > 0 ? filteredCats : DEFAULT_CATEGORIES);
      }

      const { data: trData, error: trErr } = await supabase
        .from('site_translations')
        .select('*');

      if (!trErr && Array.isArray(trData)) {
        const grouped = {};
        trData.forEach((row) => {
          if (!row.lang || !row.field_key) return;
          if (!grouped[row.lang]) grouped[row.lang] = {};
          grouped[row.lang][row.field_key] = row.field_value;
        });
        setCustomTranslations(grouped);
      }
    } catch {}
  }, []);

  const fetchExercises = useCallback(async () => {
    setExercisesLoading(true);
    try {
      const { data, error } = await supabase
        .from('kurmanci_exercises')
        .select('*')
        .order('id', { ascending: true });
      if (!error && data) {
        setExercises(data);
        if (data.length > 0) setGamesReset(false);
      }
    } catch {}
    setExercisesLoading(false);
  }, []);

  const fetchDictionaryEntries = useCallback(async () => {
    try {
      const { data, error } = await supabase
        .from('dictionary_entries')
        .select('*')
        .order('word', { ascending: true });
      if (!error && Array.isArray(data)) {
        setCustomDictEntries(data.map(normalizeDictionaryEntry));
      }
    } catch {}
  }, []);

  useEffect(() => {
    fetchMaterials();
    fetchSiteConfig();
    fetchExercises();
    fetchDictionaryEntries();
  }, [fetchMaterials, fetchSiteConfig, fetchExercises, fetchDictionaryEntries]);

  const formatStorageErrorMessage = (
    err,
    fallbackPrefix = 'Xeletiya barkirina dosyayê'
  ) => {
    const rawMsg = String(err?.message || 'Xeletiya nediyar');
    if (rawMsg.toLowerCase().includes('row-level security')) {
      return `${fallbackPrefix}: Supabase Storage RLS polîtîkaya "materials" kovayê rê nade (INSERT/SELECT polîtîkayê di Supabase SQL Editor de zêde bike).`;
    }
    if (rawMsg.toLowerCase().includes('bucket not found')) {
      return `${fallbackPrefix}: Kovaya "materials" di Supabase Storage de nehatiye dîtin.`;
    }
    return `${fallbackPrefix}: ${rawMsg}`;
  };

  const uploadFileToStorage = async (file, folder = 'general') => {
    if (!file) return '';
    if (file.size > MAX_UPLOAD_BYTES) {
      throw new Error('Mezinahiya dosyayê ji 500 MB zêdetir e.');
    }
    const safeName = sanitizeStorageFileName(file.name);
    const filePath = `${folder}/${safeName}`;

    setUploadPercent(25);
    const { error: upErr } = await supabase.storage
      .from('materials')
      .upload(filePath, file, {
        cacheControl: '3600',
        upsert: false,
        contentType: file.type || undefined
      });

    if (upErr) {
      setUploadPercent(0);
      throw upErr;
    }

    setUploadPercent(85);
    const { data: pubData } = supabase.storage
      .from('materials')
      .getPublicUrl(filePath);

    setUploadPercent(100);
    setTimeout(() => setUploadPercent(0), 600);
    if (!pubData?.publicUrl) {
      throw new Error('URL-ya giştî ya dosyayê nehat afirandin.');
    }
    return pubData.publicUrl;
  };

  const handleContentFileUpload = async (e) => {
    const file = e.target.files?.[0];
    e.target.value = '';
    if (!file) return;
    setUploadingContent(true);
    setFormMessage('');
    try {
      const url = await uploadFileToStorage(file, 'contents');
      setContentUrl(url);
      if (file.type.startsWith('video/')) setMediaType('video');
      else if (file.type.startsWith('audio/')) setMediaType('audio');
      else if (file.type === 'application/pdf') setMediaType('pdf');
      else if (file.type.startsWith('image/')) setMediaType('image');
      setFormMessage('Dosya bi serkeftî hate barkirin.');
    } catch (err) {
      setFormMessage(
        formatStorageErrorMessage(err, 'Xeletiya barkirina dosyayê')
      );
    } finally {
      setUploadingContent(false);
    }
  };

  const handleThumbFileUpload = async (e) => {
    const file = e.target.files?.[0];
    e.target.value = '';
    if (!file) return;
    setUploadingThumb(true);
    setFormMessage('');
    try {
      const url = await uploadFileToStorage(file, 'thumbnails');
      setThumbnailUrl(url);
      setFormMessage('Wêneyê bergê hate barkirin.');
    } catch (err) {
      setFormMessage(formatStorageErrorMessage(err, 'Xeletiya barkirina bergê'));
    } finally {
      setUploadingThumb(false);
    }
  };

  const handleGuidePdfUpload = async (e) => {
    const file = e.target.files?.[0];
    e.target.value = '';
    if (!file) return;
    setUploadingGuidePdf(true);
    setFormMessage('');
    try {
      const url = await uploadFileToStorage(file, 'guides');
      setGuidePdfUrl(url);
      setFormMessage('PDF-ya rêbera mamosteyî hate barkirin.');
    } catch (err) {
      setFormMessage(
        formatStorageErrorMessage(err, 'Xeletiya barkirina PDF-yê')
      );
    } finally {
      setUploadingGuidePdf(false);
    }
  };

  const resetMaterialForm = () => {
    setEditingMaterialId(null);
    setTitle('');
    setCategory(categories[0]?.slug || categories[0]?.name || 'zarok');
    setLevel('Destpêk (A1-A2)');
    setGrade('Pola 1-4');
    setMediaType('video');
    setDescription('');
    setContentUrl('');
    setThumbnailUrl('');
    setTeacherGuide('');
    setGuidePdfUrl('');
  };

  const handleSaveMaterial = async (e) => {
    e.preventDefault();
    if (!title.trim()) {
      setFormMessage('Ji kerema xwe sernavê materyalê binivîse.');
      return;
    }
    setSaving(true);
    setFormMessage('');

    const payload = {
      title: title.trim(),
      category: category || 'zarok',
      level: level || 'Destpêk (A1-A2)',
      grade: grade || 'Pola 1-4',
      media_type: mediaType || 'video',
      description: description.trim(),
      content_url: contentUrl.trim(),
      thumbnail_url: thumbnailUrl.trim(),
      teacher_guide: teacherGuide.trim(),
      guide_pdf_url: guidePdfUrl.trim()
    };

    try {
      if (editingMaterialId) {
        const { error } = await supabase
          .from('materials')
          .update(payload)
          .eq('id', editingMaterialId);
        if (error) throw error;
        setFormMessage('Materyal bi serkeftî hate nûkirin.');
      } else {
        const { error } = await supabase.from('materials').insert([payload]);
        if (error) throw error;
        setFormMessage('Materyal bi serkeftî hate tomarkirin.');
      }
      resetMaterialForm();
      await fetchMaterials();
    } catch (err) {
      setFormMessage(
        'Xeletiya tomarkirinê: ' + (err?.message || 'Xeletiya nediyar')
      );
    } finally {
      setSaving(false);
    }
  };

  const handleEditMaterial = (item) => {
    setEditingMaterialId(item.id);
    setTitle(item.title || '');
    setCategory(item.category || 'zarok');
    setLevel(item.level || 'Destpêk (A1-A2)');
    setGrade(item.grade || 'Pola 1-4');
    setMediaType(item.media_type || 'video');
    setDescription(item.description || '');
    setContentUrl(item.content_url || '');
    setThumbnailUrl(item.thumbnail_url || '');
    setTeacherGuide(item.teacher_guide || '');
    setGuidePdfUrl(item.guide_pdf_url || '');
    setActiveView('admin');
    setFormMessage('');
  };

  const handleDeleteMaterial = async (id) => {
    try {
      const { error } = await supabase.from('materials').delete().eq('id', id);
      if (error) throw error;
      if (activeMaterial?.id === id) setActiveMaterial(null);
      await fetchMaterials();
    } catch (err) {
      setFormMessage(
        'Jêbirin bi ser neket: ' + (err?.message || 'Xeletiya nediyar')
      );
    }
  };

  const handleAddAlfabeWord = (e) => {
    e.preventDefault();
    const cleanWord = newWordText.trim();
    if (!cleanWord) return;
    const cleanLetter =
      String(newWordLetter || '').trim().charAt(0).toUpperCase() ||
      inferFirstLetter({ word: cleanWord });
    const entry = {
      id: `alf-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
      letter: cleanLetter,
      word: cleanWord,
      image_url: newWordImageUrl.trim()
    };
    setAlfabeWords((prev) => [...prev, entry]);
    setNewWordText('');
    setNewWordImageUrl('');
    setAlfabeMsg(`Peyva "${cleanWord}" (${cleanLetter}) li bankeya ALFABE hate zêdekirin.`);
  };

  const handleDeleteAlfabeWord = (id) => {
    setAlfabeWords((prev) => {
      const next = prev.filter((w) => w.id !== id);
      return next.length > 0 ? next : ALFABE_DEFAULT_WORDS;
    });
    setAlfabeMsg('Peyv hate jêbirin.');
  };

  const handleResetAlfabeWords = () => {
    setAlfabeWords(ALFABE_DEFAULT_WORDS);
    setAlfabeMsg('Bankeya peyvên ALFABE vegeriya rewşa destpêkê.');
  };

  const filteredMaterials = useMemo(() => {
    return materials.filter((m) => {
      const matchesCat =
        selectedCategory === 'all' ||
        (m.category || '').toLowerCase() === selectedCategory.toLowerCase();
      const matchesLevel =
        selectedLevel === 'all' || (m.level || '') === selectedLevel;
      const matchesMedia =
        selectedMedia === 'all' || (m.media_type || '') === selectedMedia;
      const q = searchQuery.trim().toLowerCase();
      const matchesSearch =
        !q ||
        (m.title || '').toLowerCase().includes(q) ||
        (m.description || '').toLowerCase().includes(q) ||
        (m.category || '').toLowerCase().includes(q);
      return matchesCat && matchesLevel && matchesMedia && matchesSearch;
    });
  }, [materials, selectedCategory, selectedLevel, selectedMedia, searchQuery]);

  const allDictionaryWords = useMemo(() => {
    const map = new Map();
    BUILTIN_DICTIONARY.forEach((entry) => {
      const normalized = normalizeDictionaryEntry(entry);
      if (normalized.word) {
        map.set(normalized.word.toLowerCase(), normalized);
      }
    });
    customDictEntries.forEach((entry) => {
      const normalized = normalizeDictionaryEntry(entry);
      if (normalized.word) {
        map.set(normalized.word.toLowerCase(), normalized);
      }
    });
    return Array.from(map.values()).sort((a, b) =>
      a.word.localeCompare(b.word, 'ku', { sensitivity: 'base' })
    );
  }, [customDictEntries]);

  const filteredDictionaryWords = useMemo(() => {
    const q = dictQuery.trim().toLowerCase();
    return allDictionaryWords.filter((item) => {
      if (dictOnlyFavorites && !favoriteWords.includes(item.word)) {
        return false;
      }
      if (!q) return true;
      const meaningsText = Object.values(item.meanings_i18n || {}).join(' ');
      const examplesText = Object.values(item.examples_i18n || {}).join(' ');
      return (
        (item.word || '').toLowerCase().includes(q) ||
        (item.part_of_speech || '').toLowerCase().includes(q) ||
        (item.meaning_ku || '').toLowerCase().includes(q) ||
        (item.meaning_tr || '').toLowerCase().includes(q) ||
        (item.meaning_en || '').toLowerCase().includes(q) ||
        meaningsText.toLowerCase().includes(q) ||
        examplesText.toLowerCase().includes(q)
      );
    });
  }, [allDictionaryWords, dictQuery, dictOnlyFavorites, favoriteWords]);

  useEffect(() => {
    if (!selectedDictWord) return;
    const fresh = allDictionaryWords.find(
      (item) => item.word.toLowerCase() === selectedDictWord.word.toLowerCase()
    );
    if (fresh) {
      setSelectedDictWord(fresh);
    }
  }, [allDictionaryWords, selectedDictWord]);

  const speakWord = (wordText) => {
    if (!wordText || typeof window === 'undefined' || !('speechSynthesis' in window)) {
      return;
    }
    try {
      window.speechSynthesis.cancel();
      const utter = new SpeechSynthesisUtterance(wordText);
      utter.lang = selectedLang === 'TR' ? 'tr-TR' : 'ku';
      window.speechSynthesis.speak(utter);
    } catch {}
  };

  const toggleFavoriteWord = (wordStr) => {
    setFavoriteWords((prev) =>
      prev.includes(wordStr)
        ? prev.filter((w) => w !== wordStr)
        : [...prev, wordStr]
    );
  };

  const allUiKeys = useMemo(() => {
    const baseKeys = Object.keys(UI_TRANSLATIONS.KU || {});
    const overrideKeys = Object.keys(customTranslations[allTextLang] || {});
    return Array.from(new Set([...baseKeys, ...overrideKeys]));
  }, [customTranslations, allTextLang]);

  const filteredUiKeys = useMemo(() => {
    const q = allTextSearch.trim().toLowerCase();
    if (!q) return allUiKeys;
    return allUiKeys.filter((k) => {
      const val = String(allTextDrafts[k] ?? '');
      return k.toLowerCase().includes(q) || val.toLowerCase().includes(q);
    });
  }, [allUiKeys, allTextSearch, allTextDrafts]);

  const handleSaveSingleAllTextKey = async (fieldKey) => {
    setAllTextSaving(true);
    setAllTextMsg('');
    const nextVal = String(allTextDrafts[fieldKey] ?? '');
    try {
      const { error } = await supabase.from('site_translations').upsert(
        [
          {
            lang: allTextLang,
            field_key: fieldKey,
            field_value: nextVal
          }
        ],
        { onConflict: 'lang,field_key' }
      );
      if (error) throw error;
      setCustomTranslations((prev) => ({
        ...prev,
        [allTextLang]: {
          ...(prev[allTextLang] || {}),
          [fieldKey]: nextVal
        }
      }));
      setAllTextMsg(`"${fieldKey}" (${allTextLang}) hate tomarkirin.`);
    } catch (err) {
      setAllTextMsg(
        'Xeletiya tomarkirinê: ' + (err?.message || 'Xeletiya nediyar')
      );
    } finally {
      setAllTextSaving(false);
    }
  };

  const handleSaveAllUiTextsForLang = async () => {
    setAllTextSaving(true);
    setAllTextMsg('');
    try {
      const rows = allUiKeys.map((k) => ({
        lang: allTextLang,
        field_key: k,
        field_value: String(allTextDrafts[k] ?? '')
      }));
      const { error } = await supabase
        .from('site_translations')
        .upsert(rows, { onConflict: 'lang,field_key' });
      if (error) throw error;
      setCustomTranslations((prev) => ({
        ...prev,
        [allTextLang]: {
          ...(prev[allTextLang] || {}),
          ...allTextDrafts
        }
      }));
      setAllTextMsg(`Hemû nivîsên ${allTextLang} hatin tomarkirin.`);
    } catch (err) {
      setAllTextMsg(
        'Xeletiya tomarkirinê: ' + (err?.message || 'Xeletiya nediyar')
      );
    } finally {
      setAllTextSaving(false);
    }
  };

  const handleRenameUnitTitleAcrossExercises = async (oldTitle, newTitle) => {
    const cleanNew = String(newTitle || '').trim();
    if (!cleanNew || cleanNew === oldTitle) {
      setEditingUnitTitleKey('');
      return;
    }
    setAllTextSaving(true);
    setAllTextMsg('');
    try {
      const { error } = await supabase
        .from('kurmanci_exercises')
        .update({ unit_title: cleanNew })
        .eq('unit_title', oldTitle);
      if (error) throw error;
      setEditingUnitTitleKey('');
      await fetchExercises();
      setAllTextMsg(`Navê qonaxê bû "${cleanNew}".`);
    } catch (err) {
      setAllTextMsg(
        'Xeletiya guherandina navê qonaxê: ' + (err?.message || 'Xeletiya nediyar')
      );
    } finally {
      setAllTextSaving(false);
    }
  };

  const startEditingDictionaryEntry = (entry) => {
    const normalized = normalizeDictionaryEntry(entry);
    setEditingDictKey(normalized.id || normalized.word);
    setEditingDictWord(normalized.word);
    setEditingDictPos(normalized.part_of_speech || 'navdêr');
    setEditingDictKu(normalized.meanings_i18n?.KU || normalized.meaning_ku || '');
    setEditingDictTr(normalized.meanings_i18n?.TR || normalized.meaning_tr || '');
    setEditingDictEn(normalized.meanings_i18n?.EN || normalized.meaning_en || '');
    setEditingDictExample(
      normalized.examples_i18n?.KU || normalized.example_sentence || ''
    );
  };

  const persistDictionaryEntry = async (payload, existingId) => {
    const isCustomRow = existingId && !String(existingId).startsWith('b-');
    if (isCustomRow) {
      const { error } = await supabase
        .from('dictionary_entries')
        .update(payload)
        .eq('id', existingId);
      if (error) throw error;
      return;
    }

    const { data: existingRows } = await supabase
      .from('dictionary_entries')
      .select('id')
      .ilike('word', payload.word)
      .limit(1);

    if (Array.isArray(existingRows) && existingRows.length > 0) {
      const { error } = await supabase
        .from('dictionary_entries')
        .update(payload)
        .eq('id', existingRows[0].id);
      if (error) throw error;
    } else {
      const { error } = await supabase
        .from('dictionary_entries')
        .insert([payload]);
      if (error) throw error;
    }
  };

  const handleSaveEditedDictionaryEntry = async (entry) => {
    if (!editingDictWord.trim()) return;
    setAllTextSaving(true);
    setAllTextMsg('');
    setDictMsg('');
    const payload = {
      word: editingDictWord.trim(),
      part_of_speech: editingDictPos.trim() || 'navdêr',
      meaning_ku: editingDictKu.trim(),
      meaning_tr: editingDictTr.trim(),
      meaning_en: editingDictEn.trim(),
      example_sentence: editingDictExample.trim(),
      meanings_i18n: {
        ...(entry.meanings_i18n || {}),
        KU: editingDictKu.trim(),
        TR: editingDictTr.trim(),
        EN: editingDictEn.trim()
      },
      examples_i18n: {
        ...(entry.examples_i18n || {}),
        KU: editingDictExample.trim()
      }
    };

    try {
      await persistDictionaryEntry(payload, entry.id);
      setEditingDictKey('');
      await fetchDictionaryEntries();
      const msg = `Peyva "${payload.word}" hate tomarkirin.`;
      setAllTextMsg(msg);
      setDictMsg(msg);
    } catch (err) {
      const errText =
        'Xeletiya tomarkirina peyvê: ' + (err?.message || 'Xeletiya nediyar');
      setAllTextMsg(errText);
      setDictMsg(errText);
    } finally {
      setAllTextSaving(false);
    }
  };

  const handleAddNewDictionaryEntry = async (e) => {
    e.preventDefault();
    if (!newDictWord.trim()) return;
    setAllTextSaving(true);
    setAllTextMsg('');
    setDictMsg('');
    const payload = {
      word: newDictWord.trim(),
      part_of_speech: newDictPos.trim() || 'navdêr',
      meaning_ku: newDictMeaningKu.trim(),
      meaning_tr: newDictMeaningTr.trim(),
      meaning_en: newDictMeaningEn.trim(),
      example_sentence: newDictExample.trim(),
      meanings_i18n: {
        KU: newDictMeaningKu.trim(),
        TR: newDictMeaningTr.trim(),
        EN: newDictMeaningEn.trim()
      },
      examples_i18n: {
        KU: newDictExample.trim()
      }
    };
    try {
      await persistDictionaryEntry(payload, null);
      setNewDictWord('');
      setNewDictPos('navdêr');
      setNewDictMeaningKu('');
      setNewDictMeaningTr('');
      setNewDictMeaningEn('');
      setNewDictExample('');
      await fetchDictionaryEntries();
      const msg = `Peyva nû "${payload.word}" hate zêdekirin.`;
      setAllTextMsg(msg);
      setDictMsg(msg);
    } catch (err) {
      const errText =
        'Xeletiya zêdekirina peyvê: ' + (err?.message || 'Xeletiya nediyar');
      setAllTextMsg(errText);
      setDictMsg(errText);
    } finally {
      setAllTextSaving(false);
    }
  };

  const handleDeleteDictionaryEntry = async (entry) => {
    if (!entry?.id || String(entry.id).startsWith('b-')) return;
    setAllTextSaving(true);
    setAllTextMsg('');
    setDictMsg('');
    try {
      const { error } = await supabase
        .from('dictionary_entries')
        .delete()
        .eq('id', entry.id);
      if (error) throw error;
      if (selectedDictWord?.word?.toLowerCase() === entry.word?.toLowerCase()) {
        setSelectedDictWord(null);
      }
      await fetchDictionaryEntries();
      const msg = `Peyva "${entry.word}" hate jêbirin.`;
      setAllTextMsg(msg);
      setDictMsg(msg);
    } catch (err) {
      const errText =
        'Xeletiya jêbirina peyvê: ' + (err?.message || 'Xeletiya nediyar');
      setAllTextMsg(errText);
      setDictMsg(errText);
    } finally {
      setAllTextSaving(false);
    }
  };

  const handleCreateExercise = async (e) => {
    e.preventDefault();
    if (!exQuestion.trim()) return;
    setExSaving(true);
    setExMsg('');
    try {
      const optionsArray = exOptionsRaw
        .split('\n')
        .map((l) => l.trim())
        .filter(Boolean);
      const { error } = await supabase.from('kurmanci_exercises').insert([
        {
          unit_title: exUnitTitle.trim() || 'Yekîne 1',
          exercise_type: exType,
          question_text: exQuestion.trim(),
          options: optionsArray,
          correct_answer: exCorrectAnswer.trim(),
          explanation: exExplanation.trim(),
          image_url: exImageUrl.trim(),
          audio_url: exAudioUrl.trim()
        }
      ]);
      if (error) throw error;
      setExQuestion('');
      setExOptionsRaw('');
      setExCorrectAnswer('');
      setExExplanation('');
      setExImageUrl('');
      setExAudioUrl('');
      setExMsg('Pirs / lîstik bi serkeftî hate zêdekirin.');
      await fetchExercises();
    } catch (err) {
      setExMsg(
        'Xeletiya zêdekirina lîstikê: ' + (err?.message || 'Xeletiya nediyar')
      );
    } finally {
      setExSaving(false);
    }
  };

  const handleDeleteExercise = async (exId) => {
    try {
      const { error } = await supabase
        .from('kurmanci_exercises')
        .delete()
        .eq('id', exId);
      if (error) throw error;
      await fetchExercises();
    } catch {}
  };

  const handleTriggerPhotoUpload = (e, ctx) => {
    e.stopPropagation();
    setPendingPhotoContext(ctx);
    if (inlinePhotoInputRef.current) {
      inlinePhotoInputRef.current.value = '';
      inlinePhotoInputRef.current.click();
    }
  };

  const handleInlinePhotoFileSelected = async (e) => {
    const file = e.target.files?.[0];
    if (!file || !pendingPhotoContext) return;
    setInlinePhotoSaving(true);
    try {
      const url = await uploadFileToStorage(file, 'alfabe-inline');
      if (url) {
        if (pendingPhotoContext.exerciseId) {
          await supabase
            .from('kurmanci_exercises')
            .update({ image_url: url })
            .eq('id', pendingPhotoContext.exerciseId);
          await fetchExercises();
        } else if (pendingPhotoContext.wordItem?.id) {
          setAlfabeWords((prev) =>
            prev.map((w) =>
              w.id === pendingPhotoContext.wordItem.id
                ? { ...w, image_url: url }
                : w
            )
          );
        }
      }
    } catch {}
    setInlinePhotoSaving(false);
    setPendingPhotoContext(null);
  };

  const unitsList = useMemo(() => {
    if (!Array.isArray(exercises) || exercises.length === 0) return [];
    const map = new Map();
    exercises.forEach((ex) => {
      const key = (ex.unit_title || 'Yekîne').trim();
      if (!map.has(key)) map.set(key, []);
      map.get(key).push(ex);
    });
    return Array.from(map.entries()).map(([unitName, items], idx) => ({
      id: `unit-${idx + 1}`,
      title: unitName,
      questions: items
    }));
  }, [exercises]);

  const activeQuestion = selectedUnit?.questions?.[questionIdx] || null;

  const handleStartUnit = (unit) => {
    setSelectedUnit(unit);
    setQuestionIdx(0);
    setSelectedOption('');
    setSentenceWords([]);
    setFillInput('');
    setMatchPairs({});
    setActiveMatchLeft('');
    setHearts(5);
    setAnswerStatus(null);
    setUnitFinished(false);
  };

  const handleCheckUnitAnswer = () => {
    if (!activeQuestion) return;
    let isCorrect = false;
    const expected = String(activeQuestion.correct_answer || '')
      .trim()
      .toLowerCase();

    if (activeQuestion.exercise_type === 'sentence') {
      const built = sentenceWords.join(' ').trim().toLowerCase();
      isCorrect = built === expected;
    } else if (activeQuestion.exercise_type === 'fill') {
      isCorrect = fillInput.trim().toLowerCase() === expected;
    } else {
      isCorrect = selectedOption.trim().toLowerCase() === expected;
    }

    if (isCorrect) {
      setAnswerStatus({ type: 'ok', text: ui.learn_correct_msg });
      setXp((prev) => prev + 15);
    } else {
      setAnswerStatus({
        type: 'err',
        text: `${ui.learn_wrong_prefix} ${activeQuestion.correct_answer || ''}`
      });
      setHearts((prev) => Math.max(0, prev - 1));
    }
  };

  const handleNextUnitQuestion = () => {
    if (!selectedUnit) return;
    if (hearts <= 0) {
      setUnitFinished(true);
      return;
    }
    if (questionIdx + 1 < selectedUnit.questions.length) {
      setQuestionIdx((prev) => prev + 1);
      setSelectedOption('');
      setSentenceWords([]);
      setFillInput('');
      setAnswerStatus(null);
    } else {
      setUnitFinished(true);
      setStreak((prev) => prev + 1);
      setCompletedUnits((prev) =>
        prev.includes(selectedUnit.title) ? prev : [...prev, selectedUnit.title]
      );
    }
  };

  const handlePasscodeLogin = (e) => {
    e.preventDefault();
    if (passcodeInput.trim() === ADMIN_PASSCODE) {
      setIsAdmin(true);
      setPasscodeError('');
      setPasscodeInput('');
    } else {
      setPasscodeError('Şîfre şaş e.');
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 flex flex-col">
      <input
        ref={inlinePhotoInputRef}
        type="file"
        accept="image/*"
        onChange={handleInlinePhotoFileSelected}
        className="hidden"
      />

      <header className="bg-white border-b border-slate-200 sticky top-0 z-40">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-3">
          <button
            type="button"
            onClick={() => {
              setActiveView('site');
              setActiveMaterial(null);
            }}
            className="flex items-center gap-2 text-left shrink-0"
          >
            <span className="inline-flex items-center justify-center w-9 h-9 rounded-xl bg-red-700 text-white font-black text-lg">
              K
            </span>
            <span className="text-xl font-black tracking-tight text-slate-900">
              {ui.brand_first}
              <span className="text-red-700">{ui.brand_second}</span>
            </span>
          </button>

          <nav className="flex items-center gap-1 sm:gap-2 overflow-x-auto">
            <button
              type="button"
              onClick={() => {
                setActiveView('site');
                setActiveMaterial(null);
              }}
              className={`px-3 py-1.5 rounded-lg text-xs sm:text-sm font-bold whitespace-nowrap transition ${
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
              className={`px-3 py-1.5 rounded-lg text-xs sm:text-sm font-bold whitespace-nowrap transition ${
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
              className={`px-3 py-1.5 rounded-lg text-xs sm:text-sm font-bold whitespace-nowrap transition ${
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
              className={`px-3 py-1.5 rounded-lg text-xs sm:text-sm font-bold whitespace-nowrap transition ${
                activeView === 'admin'
                  ? 'bg-red-700 text-white'
                  : 'text-slate-700 hover:bg-slate-100'
              }`}
            >
              {ui.nav_admin}
            </button>
          </nav>

          <div className="flex items-center gap-1 shrink-0">
            {LANGUAGE_OPTIONS.map((lang) => (
              <button
                key={lang.code}
                type="button"
                onClick={() => setSelectedLang(lang.code)}
                title={lang.nativeName}
                className={`px-2 py-1 rounded-md text-[11px] font-extrabold transition ${
                  selectedLang === lang.code
                    ? 'bg-slate-900 text-white'
                    : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                }`}
              >
                {lang.code}
              </button>
            ))}
          </div>
        </div>

        <div className="bg-red-700 text-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 py-2 flex items-center gap-2 overflow-x-auto">
            <button
              type="button"
              onClick={() => {
                setActiveView('site');
                setActiveMaterial(null);
                setSelectedCategory('all');
              }}
              className={`px-3 py-1 rounded-md text-xs font-extrabold whitespace-nowrap transition ${
                activeView === 'site' && selectedCategory === 'all'
                  ? 'bg-white text-red-700'
                  : 'text-white/95 hover:bg-red-800'
              }`}
            >
              {ui.all_categories_label}
            </button>

            {categories.map((cat) => {
              const label = getCategoryDisplayName(cat);
              const isActive =
                activeView === 'site' &&
                selectedCategory.toLowerCase() ===
                  String(cat.slug || cat.name || '').toLowerCase();
              return (
                <button
                  key={cat.id || cat.slug || cat.name}
                  type="button"
                  onClick={() => {
                    setActiveView('site');
                    setActiveMaterial(null);
                    setSelectedCategory(cat.slug || cat.name);
                  }}
                  className={`px-3 py-1 rounded-md text-xs font-extrabold whitespace-nowrap transition ${
                    isActive
                      ? 'bg-white text-red-700'
                      : isRedCategoryLabel(label)
                      ? 'text-white hover:bg-red-800'
                      : 'text-white/95 hover:bg-red-800'
                  }`}
                >
                  {label}
                </button>
              );
            })}
          </div>
        </div>
      </header>

      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 py-6 space-y-8">
        {activeView === 'site' && (
          <>
            <section className="bg-gradient-to-br from-red-500 via-red-600 to-red-700 text-white rounded-3xl p-6 sm:p-10 shadow-md space-y-6">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/15 text-xs font-extrabold tracking-wide">
                <Sparkles className="w-3.5 h-3.5" />
                <span>{ui.hero_badge}</span>
              </div>

              <div className="max-w-3xl space-y-3">
                <h1 className="text-2xl sm:text-4xl font-black leading-tight">
                  {ui.hero_title}
                </h1>
                <p className="text-sm sm:text-base text-white/90 leading-relaxed">
                  {ui.hero_subtitle}
                </p>
              </div>

              <div className="max-w-xl relative">
                <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder={ui.search_placeholder}
                  className="w-full pl-10 pr-4 py-3 rounded-xl bg-white text-slate-900 placeholder:text-slate-400 text-sm font-medium shadow-sm focus:outline-none focus:ring-2 focus:ring-white"
                />
              </div>
            </section>

            {activeMaterial && (
              <section className="bg-white border border-slate-200 rounded-2xl p-5 sm:p-6 space-y-5 shadow-sm">
                <div className="flex flex-wrap items-start justify-between gap-4 border-b border-slate-100 pb-4">
                  <div className="space-y-1">
                    <div className="flex flex-wrap items-center gap-2 text-xs font-extrabold">
                      <span className="px-2.5 py-0.5 rounded-md bg-red-50 text-red-700">
                        {activeMaterial.category}
                      </span>
                      <span className="px-2.5 py-0.5 rounded-md bg-slate-100 text-slate-700">
                        {getMediaTypeLabel(activeMaterial.media_type)}
                      </span>
                      {activeMaterial.level && (
                        <span className="text-slate-500">
                          {ui.meta_level_prefix} {activeMaterial.level}
                        </span>
                      )}
                      {activeMaterial.grade && (
                        <span className="text-slate-500">
                          {ui.meta_grade_prefix} {activeMaterial.grade}
                        </span>
                      )}
                    </div>
                    <h2 className="text-2xl font-black text-slate-900">
                      {activeMaterial.title}
                    </h2>
                  </div>

                  <button
                    type="button"
                    onClick={() => setActiveMaterial(null)}
                    className="p-2 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700"
                  >
                    <X className="w-4 h-4" />
                  </button>
                </div>

                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => setActiveMaterialTab('content')}
                    className={`px-4 py-2 rounded-xl text-xs font-extrabold transition ${
                      activeMaterialTab === 'content'
                        ? 'bg-red-700 text-white'
                        : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                    }`}
                  >
                    {ui.tab_content}
                  </button>
                  <button
                    type="button"
                    onClick={() => setActiveMaterialTab('guide')}
                    className={`px-4 py-2 rounded-xl text-xs font-extrabold transition ${
                      activeMaterialTab === 'guide'
                        ? 'bg-red-700 text-white'
                        : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                    }`}
                  >
                    {ui.tab_guide}
                  </button>
                </div>

                {activeMaterialTab === 'content' ? (
                  <div className="space-y-4">
                    {activeMaterial.description && (
                      <p className="text-sm text-slate-700 leading-relaxed">
                        {activeMaterial.description}
                      </p>
                    )}

                    {activeMaterial.media_type === 'video' &&
                      activeMaterial.content_url && (
                        <video
                          src={activeMaterial.content_url}
                          controls
                          className="w-full max-h-[480px] rounded-2xl bg-black"
                        />
                      )}

                    {activeMaterial.media_type === 'audio' &&
                      activeMaterial.content_url && (
                        <audio
                          src={activeMaterial.content_url}
                          controls
                          className="w-full"
                        />
                      )}

                    {activeMaterial.media_type === 'image' &&
                      activeMaterial.content_url && (
                        <img
                          src={activeMaterial.content_url}
                          alt={activeMaterial.title}
                          className="w-full max-h-[520px] object-contain rounded-2xl border border-slate-200"
                        />
                      )}

                    {activeMaterial.content_url && (
                      <a
                        href={activeMaterial.content_url}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-slate-900 hover:bg-slate-800 text-white text-xs font-extrabold"
                      >
                        <ExternalLink className="w-4 h-4" />
                        <span>{ui.btn_open_material}</span>
                      </a>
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
                        className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-red-700 hover:bg-red-800 text-white text-xs font-extrabold"
                      >
                        <Download className="w-4 h-4" />
                        <span>{ui.guide_download_btn}</span>
                      </a>
                    )}
                  </div>
                )}
              </section>
            )}

            <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
              <aside className="bg-white border border-slate-200 rounded-2xl p-4 space-y-4 h-fit">
                <div className="flex items-center justify-between">
                  <h2 className="text-sm font-extrabold text-slate-900 flex items-center gap-1.5">
                    <Filter className="w-4 h-4 text-red-700" />
                    <span>{ui.filter_title}</span>
                  </h2>
                  <button
                    type="button"
                    onClick={() => {
                      setSelectedCategory('all');
                      setSelectedLevel('all');
                      setSelectedMedia('all');
                      setSearchQuery('');
                    }}
                    className="text-xs font-bold text-red-700 hover:underline"
                  >
                    {ui.reset_filters_btn}
                  </button>
                </div>

                <div className="space-y-1.5">
                  <label className="block text-xs font-bold text-slate-600">
                    {ui.admin_field_level}
                  </label>
                  <select
                    value={selectedLevel}
                    onChange={(e) => setSelectedLevel(e.target.value)}
                    className="w-full px-3 py-2 rounded-xl border border-slate-200 text-xs font-bold bg-slate-50"
                  >
                    <option value="all">{ui.filter_level_all}</option>
                    {DEFAULT_LEVELS.map((lvl) => (
                      <option key={lvl} value={lvl}>
                        {lvl}
                      </option>
                    ))}
                  </select>
                </div>

                <div className="space-y-1.5">
                  <label className="block text-xs font-bold text-slate-600">
                    {ui.admin_field_media_type}
                  </label>
                  <select
                    value={selectedMedia}
                    onChange={(e) => setSelectedMedia(e.target.value)}
                    className="w-full px-3 py-2 rounded-xl border border-slate-200 text-xs font-bold bg-slate-50"
                  >
                    <option value="all">{ui.filter_media_all}</option>
                    {DEFAULT_MEDIA_TYPES.map((mt) => (
                      <option key={mt.id} value={mt.id}>
                        {getMediaTypeLabel(mt.id)}
                      </option>
                    ))}
                  </select>
                </div>
              </aside>

              <div className="lg:col-span-3 space-y-4">
                <div className="flex items-center justify-between">
                  <h2 className="text-lg font-black text-slate-900">
                    {ui.list_all_title}
                  </h2>
                  <span className="text-xs font-bold text-slate-500">
                    {filteredMaterials.length} {ui.list_count_suffix}
                  </span>
                </div>

                {dbError && (
                  <div className="p-4 rounded-2xl bg-amber-50 border border-amber-200 text-xs font-bold text-amber-900">
                    {dbError}
                  </div>
                )}

                {loading ? (
                  <div className="p-10 text-center text-sm font-bold text-slate-500 bg-white border border-slate-200 rounded-2xl">
                    {ui.loading_text}
                  </div>
                ) : filteredMaterials.length === 0 ? (
                  <div className="p-10 text-center bg-white border border-slate-200 rounded-2xl space-y-3">
                    <h3 className="text-base font-extrabold text-slate-900">
                      {ui.empty_title}
                    </h3>
                    <p className="text-xs text-slate-500 max-w-md mx-auto">
                      {ui.empty_subtitle}
                    </p>
                    <button
                      type="button"
                      onClick={() => setActiveView('admin')}
                      className="px-4 py-2 rounded-xl bg-red-700 hover:bg-red-800 text-white text-xs font-extrabold"
                    >
                      {ui.empty_button}
                    </button>
                  </div>
                ) : (
                  <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-4">
                    {filteredMaterials.map((item) => (
                      <article
                        key={item.id}
                        className="bg-white border border-slate-200 rounded-2xl overflow-hidden flex flex-col justify-between shadow-2xs hover:shadow-sm transition"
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
                                <BookOpen className="w-8 h-8" />
                              </div>
                            )}
                            <span className="absolute top-2 left-2 px-2 py-0.5 rounded-md bg-slate-900/80 text-white text-[10px] font-extrabold">
                              {getMediaTypeLabel(item.media_type)}
                            </span>
                            {(item.teacher_guide || item.guide_pdf_url) && (
                              <span className="absolute top-2 right-2 px-2 py-0.5 rounded-md bg-emerald-600 text-white text-[10px] font-extrabold">
                                {ui.card_guide_badge}
                              </span>
                            )}
                          </div>

                          <div className="p-4 space-y-2">
                            <div className="text-[11px] font-extrabold text-red-700 uppercase">
                              {item.category}
                            </div>
                            <h3 className="text-base font-extrabold text-slate-900 line-clamp-2">
                              {item.title}
                            </h3>
                            {item.description && (
                              <p className="text-xs text-slate-600 line-clamp-2">
                                {item.description}
                              </p>
                            )}
                          </div>
                        </div>

                        <div className="px-4 pb-4 pt-2 border-t border-slate-100 flex items-center justify-between gap-2">
                          <button
                            type="button"
                            onClick={() => {
                              setActiveMaterial(item);
                              setActiveMaterialTab('content');
                            }}
                            className="px-3 py-1.5 rounded-lg bg-red-700 hover:bg-red-800 text-white text-xs font-extrabold"
                          >
                            {ui.btn_open_material}
                          </button>

                          {isAdmin && (
                            <div className="flex items-center gap-1">
                              <button
                                type="button"
                                onClick={() => handleEditMaterial(item)}
                                className="p-1.5 rounded-lg bg-slate-100 hover:bg-slate-200 text-slate-700"
                              >
                                <Edit3 className="w-3.5 h-3.5" />
                              </button>
                              <button
                                type="button"
                                onClick={() => handleDeleteMaterial(item.id)}
                                className="p-1.5 rounded-lg bg-rose-50 hover:bg-rose-100 text-rose-700"
                              >
                                <Trash2 className="w-3.5 h-3.5" />
                              </button>
                            </div>
                          )}
                        </div>
                      </article>
                    ))}
                  </div>
                )}
              </div>
            </div>
          </>
        )}

        {activeView === 'learn' && (
          <div className="space-y-6">
            <div className="bg-white border border-slate-200 rounded-2xl p-5 sm:p-6 flex flex-wrap items-center justify-between gap-4">
              <div className="space-y-1">
                <h1 className="text-2xl font-black text-slate-900">
                  {ui.learn_title}
                </h1>
                <p className="text-sm text-slate-600">{ui.learn_subtitle}</p>
              </div>
              <div className="flex items-center gap-2 text-xs font-extrabold">
                <span className="px-3 py-1.5 rounded-xl bg-amber-50 text-amber-800 border border-amber-200">
                  {xp} {ui.learn_xp_label}
                </span>
                <span className="px-3 py-1.5 rounded-xl bg-orange-50 text-orange-800 border border-orange-200">
                  {streak} {ui.learn_streak_suffix}
                </span>
              </div>
            </div>

            <ALFABE
              exercises={exercises}
              gamesReset={gamesReset}
              isAdmin={isAdmin}
              xpPoints={xp}
              streakDays={streak}
              completedUnits={completedUnits}
              wordBank={alfabeWords}
              dictionaryItems={allDictionaryWords}
              selectedLang={selectedLang}
              onAwardXp={(pts) => setXp((prev) => prev + pts)}
              onDeductHeartOrReset={() => {}}
              onCompleteUnit={(uKey) =>
                setCompletedUnits((prev) =>
                  prev.includes(uKey) ? prev : [...prev, uKey]
                )
              }
              onEditGameInAdmin={(exObj) => setEditingGameExercise(exObj)}
              onTriggerPhotoUpload={handleTriggerPhotoUpload}
              inlinePhotoSaving={inlinePhotoSaving}
              exMsg={exMsg}
              ui={ui}
            />

            {unitsList.length > 0 && (
              <div className="bg-white border border-slate-200 rounded-2xl p-5 sm:p-6 space-y-4">
                <h2 className="text-lg font-black text-slate-900">
                  {ui.learn_stage_prefix}
                </h2>
                {!selectedUnit ? (
                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
                    {unitsList.map((u) => (
                      <button
                        key={u.id}
                        type="button"
                        onClick={() => handleStartUnit(u)}
                        className="p-4 rounded-xl border border-slate-200 hover:border-red-600 bg-slate-50 text-left space-y-1 transition"
                      >
                        <div className="text-sm font-extrabold text-slate-900">
                          {u.title}
                        </div>
                        <div className="text-xs text-slate-500">
                          {u.questions.length} pirs
                        </div>
                      </button>
                    ))}
                  </div>
                ) : unitFinished ? (
                  <div className="p-6 rounded-2xl bg-slate-50 border border-slate-200 text-center space-y-3">
                    <h3 className="text-lg font-black text-slate-900">
                      {hearts > 0 ? ui.learn_win_title : ui.learn_lose_title}
                    </h3>
                    <div className="flex justify-center gap-2">
                      <button
                        type="button"
                        onClick={() => handleStartUnit(selectedUnit)}
                        className="px-4 py-2 rounded-xl bg-red-700 text-white text-xs font-extrabold"
                      >
                        {ui.learn_replay_btn}
                      </button>
                      <button
                        type="button"
                        onClick={() => setSelectedUnit(null)}
                        className="px-4 py-2 rounded-xl bg-slate-200 text-slate-800 text-xs font-extrabold"
                      >
                        {ui.learn_back_units_btn}
                      </button>
                    </div>
                  </div>
                ) : (
                  activeQuestion && (
                    <div className="space-y-4">
                      <div className="flex items-center justify-between text-xs font-bold text-slate-500">
                        <span>
                          {selectedUnit.title} ({questionIdx + 1}/
                          {selectedUnit.questions.length})
                        </span>
                        <span>♥ {hearts}</span>
                      </div>

                      <div className="text-base font-extrabold text-slate-900">
                        {activeQuestion.question_text}
                      </div>

                      {activeQuestion.exercise_type === 'fill' ? (
                        <input
                          type="text"
                          value={fillInput}
                          onChange={(e) => setFillInput(e.target.value)}
                          className="w-full px-3 py-2 rounded-xl border border-slate-300 text-sm"
                        />
                      ) : (
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                          {(activeQuestion.options || []).map((opt) => (
                            <button
                              key={opt}
                              type="button"
                              onClick={() => setSelectedOption(opt)}
                              className={`p-3 rounded-xl border text-left text-xs font-extrabold ${
                                selectedOption === opt
                                  ? 'bg-red-50 border-red-600 text-red-900'
                                  : 'bg-white border-slate-200 text-slate-800'
                              }`}
                            >
                              {opt}
                            </button>
                          ))}
                        </div>
                      )}

                      {answerStatus && (
                        <div
                          className={`p-3 rounded-xl text-xs font-extrabold ${
                            answerStatus.type === 'ok'
                              ? 'bg-emerald-50 text-emerald-800'
                              : 'bg-rose-50 text-rose-800'
                          }`}
                        >
                          {answerStatus.text}
                        </div>
                      )}

                      <div className="flex gap-2">
                        <button
                          type="button"
                          onClick={handleCheckUnitAnswer}
                          className="px-4 py-2 rounded-xl bg-slate-900 text-white text-xs font-extrabold"
                        >
                          {ui.learn_check_btn}
                        </button>
                        <button
                          type="button"
                          onClick={handleNextUnitQuestion}
                          className="px-4 py-2 rounded-xl bg-red-700 text-white text-xs font-extrabold"
                        >
                          {ui.learn_next_btn}
                        </button>
                      </div>
                    </div>
                  )
                )}
              </div>
            )}
          </div>
        )}

        {activeView === 'ferheng' && (
          <section className="bg-white border border-slate-200 rounded-2xl p-5 sm:p-6 space-y-6">
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-100 pb-4">
              <div className="flex items-center gap-3">
                <h1 className="text-2xl font-black text-slate-900 flex items-center gap-2">
                  <BookA className="w-6 h-6 text-red-700" />
                  <span>{ui.nav_ferheng}</span>
                </h1>
                <span className="px-2.5 py-0.5 rounded-full text-xs font-extrabold bg-slate-100 text-slate-700">
                  {filteredDictionaryWords.length} / {allDictionaryWords.length}
                </span>
              </div>

              <div className="flex flex-wrap items-center gap-2 w-full sm:w-auto">
                <button
                  type="button"
                  onClick={() => setDictOnlyFavorites((v) => !v)}
                  className={`px-3 py-2 rounded-xl border text-xs font-extrabold inline-flex items-center gap-1.5 transition ${
                    dictOnlyFavorites
                      ? 'bg-amber-50 border-amber-300 text-amber-800'
                      : 'bg-slate-50 border-slate-200 text-slate-700 hover:bg-slate-100'
                  }`}
                >
                  <Star className="w-3.5 h-3.5" />
                  <span>
                    {ui.favorite_label} ({favoriteWords.length})
                  </span>
                </button>

                <input
                  type="text"
                  value={dictQuery}
                  onChange={(e) => setDictQuery(e.target.value)}
                  placeholder={ui.ferheng_search_placeholder}
                  className="flex-1 sm:w-72 px-3.5 py-2 rounded-xl border border-slate-300 text-sm"
                />

                {dictQuery && (
                  <button
                    type="button"
                    onClick={() => setDictQuery('')}
                    className="p-2 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700"
                    title="Paqij bike"
                  >
                    <X className="w-4 h-4" />
                  </button>
                )}

                <button
                  type="button"
                  onClick={() => {}}
                  className="px-4 py-2 rounded-xl bg-red-700 hover:bg-red-800 text-white text-xs font-extrabold"
                >
                  {ui.ferheng_search_btn}
                </button>
              </div>
            </div>

            {selectedDictWord && (
              <div className="p-5 rounded-2xl border border-red-200 bg-red-50/40 space-y-3">
                <div className="flex flex-wrap items-start justify-between gap-2">
                  <div className="space-y-1">
                    <div className="text-[11px] font-extrabold uppercase tracking-wider text-red-700">
                      {ui.detail_label}
                    </div>
                    <div className="flex items-baseline gap-2">
                      <h2 className="text-2xl font-black text-slate-900">
                        {selectedDictWord.word}
                      </h2>
                      {selectedDictWord.part_of_speech && (
                        <span className="text-xs italic text-slate-600">
                          ({selectedDictWord.part_of_speech})
                        </span>
                      )}
                    </div>
                  </div>

                  <div className="flex items-center gap-1.5">
                    <button
                      type="button"
                      onClick={() => speakWord(selectedDictWord.word)}
                      className="px-3 py-1.5 rounded-lg bg-white border border-slate-200 hover:bg-slate-100 text-xs font-bold text-slate-800 inline-flex items-center gap-1"
                    >
                      <Volume2 className="w-3.5 h-3.5 text-red-700" />
                      <span>{ui.pronounce_label}</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => toggleFavoriteWord(selectedDictWord.word)}
                      className={`px-3 py-1.5 rounded-lg border text-xs font-bold inline-flex items-center gap-1 ${
                        favoriteWords.includes(selectedDictWord.word)
                          ? 'bg-amber-50 border-amber-300 text-amber-800'
                          : 'bg-white border-slate-200 text-slate-700'
                      }`}
                    >
                      <Star className="w-3.5 h-3.5" />
                      <span>
                        {favoriteWords.includes(selectedDictWord.word)
                          ? ui.in_favorite_label
                          : ui.add_favorite_label}
                      </span>
                    </button>
                    <button
                      type="button"
                      onClick={() => setSelectedDictWord(null)}
                      className="p-1.5 rounded-lg bg-white border border-slate-200 hover:bg-slate-100 text-slate-700"
                    >
                      <X className="w-4 h-4" />
                    </button>
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5 text-xs">
                  {(selectedDictWord.meanings_i18n?.KU || selectedDictWord.meaning_ku) && (
                    <div className="p-3 rounded-xl bg-white border border-slate-200">
                      <div className="font-extrabold text-slate-500 mb-0.5">KU</div>
                      <div className="text-slate-900 font-medium">
                        {selectedDictWord.meanings_i18n?.KU || selectedDictWord.meaning_ku}
                      </div>
                    </div>
                  )}
                  {(selectedDictWord.meanings_i18n?.TR || selectedDictWord.meaning_tr) && (
                    <div className="p-3 rounded-xl bg-white border border-slate-200">
                      <div className="font-extrabold text-slate-500 mb-0.5">TR</div>
                      <div className="text-slate-900 font-medium">
                        {selectedDictWord.meanings_i18n?.TR || selectedDictWord.meaning_tr}
                      </div>
                    </div>
                  )}
                  {(selectedDictWord.meanings_i18n?.EN || selectedDictWord.meaning_en) && (
                    <div className="p-3 rounded-xl bg-white border border-slate-200">
                      <div className="font-extrabold text-slate-500 mb-0.5">EN</div>
                      <div className="text-slate-900 font-medium">
                        {selectedDictWord.meanings_i18n?.EN || selectedDictWord.meaning_en}
                      </div>
                    </div>
                  )}
                </div>

                {(selectedDictWord.examples_i18n?.[selectedLang] ||
                  selectedDictWord.examples_i18n?.KU ||
                  selectedDictWord.example_sentence) && (
                  <p className="text-xs italic text-slate-700 bg-white/80 p-3 rounded-xl border border-slate-200">
                    “
                    {selectedDictWord.examples_i18n?.[selectedLang] ||
                      selectedDictWord.examples_i18n?.KU ||
                      selectedDictWord.example_sentence}
                    ”
                  </p>
                )}
              </div>
            )}

            {filteredDictionaryWords.length === 0 ? (
              <p className="text-sm text-slate-500 py-6 text-center">
                {ui.ferheng_empty_text}
              </p>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {filteredDictionaryWords.map((entry) => {
                  const isFav = favoriteWords.includes(entry.word);
                  const meaningText =
                    entry.meanings_i18n?.[selectedLang] ||
                    entry.meaning_ku ||
                    entry.meaning_tr ||
                    entry.meaning_en ||
                    '';
                  const exampleText =
                    entry.examples_i18n?.[selectedLang] ||
                    entry.examples_i18n?.KU ||
                    entry.example_sentence ||
                    '';

                  return (
                    <div
                      key={entry.id || entry.word}
                      className="p-4 rounded-2xl border border-slate-200 bg-slate-50/50 space-y-2"
                    >
                      <div className="flex items-center justify-between gap-2">
                        <button
                          type="button"
                          onClick={() => setSelectedDictWord(entry)}
                          className="flex items-baseline gap-2 text-left hover:text-red-700 transition"
                        >
                          <span className="text-lg font-black text-slate-900">
                            {entry.word}
                          </span>
                          {entry.part_of_speech && (
                            <span className="text-xs italic text-slate-500">
                              ({entry.part_of_speech})
                            </span>
                          )}
                        </button>

                        <div className="flex items-center gap-1.5">
                          <button
                            type="button"
                            onClick={() => speakWord(entry.word)}
                            className="px-2.5 py-1 rounded-lg bg-white border border-slate-200 hover:bg-slate-100 text-xs font-bold text-slate-700 inline-flex items-center gap-1"
                          >
                            <Volume2 className="w-3.5 h-3.5 text-red-700" />
                            <span>{ui.pronounce_label}</span>
                          </button>

                          <button
                            type="button"
                            onClick={() => toggleFavoriteWord(entry.word)}
                            className={`px-2.5 py-1 rounded-lg border text-xs font-bold inline-flex items-center gap-1 ${
                              isFav
                                ? 'bg-amber-50 border-amber-300 text-amber-800'
                                : 'bg-white border-slate-200 text-slate-600'
                            }`}
                          >
                            <Star className="w-3.5 h-3.5" />
                            <span>{ui.favorite_label}</span>
                          </button>
                        </div>
                      </div>

                      {meaningText && (
                        <p className="text-sm text-slate-800 font-medium">
                          {meaningText}
                        </p>
                      )}

                      {exampleText && (
                        <p className="text-xs text-slate-500 italic">
                          “{exampleText}”
                        </p>
                      )}
                    </div>
                  );
                })}
              </div>
            )}
          </section>
        )}

        {activeView === 'admin' && (
          <div className="space-y-6">
            {!isAdmin ? (
              <form
                onSubmit={handlePasscodeLogin}
                className="max-w-md mx-auto bg-white border border-slate-200 rounded-2xl p-6 space-y-4 shadow-sm"
              >
                <div className="flex items-center gap-2 text-lg font-black text-slate-900">
                  <Lock className="w-5 h-5 text-red-700" />
                  <span>{ui.admin_login_title}</span>
                </div>
                <p className="text-xs text-slate-500">{ui.admin_login_desc}</p>
                <input
                  type="password"
                  value={passcodeInput}
                  onChange={(e) => setPasscodeInput(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm"
                />
                {passcodeError && (
                  <p className="text-xs font-bold text-red-600">{passcodeError}</p>
                )}
                <button
                  type="submit"
                  className="w-full py-2.5 rounded-xl bg-red-700 hover:bg-red-800 text-white text-sm font-extrabold"
                >
                  {ui.admin_login_btn}
                </button>
              </form>
            ) : (
              <>
                <div className="flex items-center justify-between bg-white border border-slate-200 rounded-2xl p-4">
                  <div className="flex items-center gap-2 font-black text-slate-900">
                    <LayoutDashboard className="w-5 h-5 text-red-700" />
                    <span>{ui.nav_admin}</span>
                  </div>
                  <button
                    type="button"
                    onClick={() => setIsAdmin(false)}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-slate-100 hover:bg-slate-200 text-xs font-extrabold text-slate-700"
                  >
                    <LogOut className="w-3.5 h-3.5" />
                    <span>{ui.admin_logout_btn}</span>
                  </button>
                </div>

                {/* Tüm Site Yazılarını Düzenleme Paneli (Arayüz + Oyunlar + Ferheng) */}
                <section className="bg-white border border-slate-200 rounded-2xl p-5 sm:p-6 space-y-5">
                  <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-100 pb-4">
                    <div className="space-y-1">
                      <h2 className="text-lg font-black text-slate-900 flex items-center gap-2">
                        <Edit3 className="w-5 h-5 text-red-700" />
                        <span>Hemû Nivîsên Malperê Biguherîne (Arayüz, Lîstik û Ferheng)</span>
                      </h2>
                      <p className="text-xs text-slate-600">
                        Li ser malperê hemû nivîsên naverokê, qonax/pirsên lîstikan û peyvên ferhengê biguherîne.
                      </p>
                    </div>

                    <div className="flex flex-wrap items-center gap-2">
                      <button
                        type="button"
                        onClick={() => setAdminTextScope('ui')}
                        className={`px-3 py-1.5 rounded-xl text-xs font-extrabold ${
                          adminTextScope === 'ui'
                            ? 'bg-red-700 text-white'
                            : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                        }`}
                      >
                        Hemû Nivîsên Rûpelê ({allUiKeys.length})
                      </button>
                      <button
                        type="button"
                        onClick={() => setAdminTextScope('games')}
                        className={`px-3 py-1.5 rounded-xl text-xs font-extrabold ${
                          adminTextScope === 'games'
                            ? 'bg-red-700 text-white'
                            : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                        }`}
                      >
                        Nivîsên Lîstik û Qonaxan ({exercises.length})
                      </button>
                      <button
                        type="button"
                        onClick={() => setAdminTextScope('ferheng')}
                        className={`px-3 py-1.5 rounded-xl text-xs font-extrabold ${
                          adminTextScope === 'ferheng'
                            ? 'bg-red-700 text-white'
                            : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                        }`}
                      >
                        Nivîsên Ferhengê ({allDictionaryWords.length})
                      </button>
                    </div>
                  </div>

                  {allTextMsg && (
                    <div className="p-3 rounded-xl bg-emerald-50 border border-emerald-200 text-xs font-bold text-emerald-900">
                      {allTextMsg}
                    </div>
                  )}

                  {adminTextScope === 'ui' && (
                    <div className="space-y-4">
                      <div className="flex flex-wrap items-center justify-between gap-3">
                        <div className="flex flex-wrap items-center gap-2">
                          <select
                            value={allTextLang}
                            onChange={(e) => setAllTextLang(e.target.value)}
                            className="px-3 py-2 rounded-xl border border-slate-300 text-xs font-extrabold bg-slate-50"
                          >
                            {LANGUAGE_OPTIONS.map((l) => (
                              <option key={l.code} value={l.code}>
                                {l.code} — {l.nativeName}
                              </option>
                            ))}
                          </select>
                          <input
                            type="text"
                            value={allTextSearch}
                            onChange={(e) => setAllTextSearch(e.target.value)}
                            placeholder="Nivîs an mifte bigere..."
                            className="px-3 py-2 rounded-xl border border-slate-300 text-xs w-64"
                          />
                        </div>

                        <button
                          type="button"
                          disabled={allTextSaving}
                          onClick={handleSaveAllUiTextsForLang}
                          className="px-4 py-2 rounded-xl bg-red-700 hover:bg-red-800 text-white text-xs font-extrabold"
                        >
                          {allTextSaving
                            ? 'Tê tomarkirin...'
                            : `Hemû Nivîsên ${allTextLang} Tomar Bike`}
                        </button>
                      </div>

                      <div className="grid grid-cols-1 md:grid-cols-2 gap-3 max-h-[480px] overflow-y-auto pr-1">
                        {filteredUiKeys.map((fieldKey) => {
                          const labelObj = UI_FIELD_LABELS.find(
                            (f) => f.key === fieldKey
                          );
                          return (
                            <div
                              key={fieldKey}
                              className="p-3 rounded-xl border border-slate-200 bg-slate-50/60 space-y-1.5"
                            >
                              <div className="flex items-center justify-between gap-2">
                                <span className="text-[11px] font-extrabold text-slate-800">
                                  {labelObj ? labelObj.label : fieldKey}
                                </span>
                                <span className="text-[10px] font-mono text-slate-400">
                                  {fieldKey}
                                </span>
                              </div>
                              <div className="flex items-center gap-2">
                                <input
                                  type="text"
                                  value={allTextDrafts[fieldKey] ?? ''}
                                  onChange={(e) =>
                                    setAllTextDrafts((prev) => ({
                                      ...prev,
                                      [fieldKey]: e.target.value
                                    }))
                                  }
                                  className="flex-1 px-2.5 py-1.5 rounded-lg border border-slate-300 bg-white text-xs"
                                />
                                <button
                                  type="button"
                                  disabled={allTextSaving}
                                  onClick={() => handleSaveSingleAllTextKey(fieldKey)}
                                  className="px-2.5 py-1.5 rounded-lg bg-slate-900 hover:bg-slate-800 text-white text-[11px] font-bold shrink-0"
                                >
                                  Tomar Bike
                                </button>
                              </div>
                            </div>
                          );
                        })}
                      </div>
                    </div>
                  )}

                  {adminTextScope === 'games' && (
                    <div className="space-y-5">
                      {unitsList.length > 0 && (
                        <div className="space-y-2">
                          <h3 className="text-xs font-extrabold uppercase tracking-wider text-slate-500">
                            Navê Qonax / Yekîneyên Lîstikan
                          </h3>
                          <div className="grid grid-cols-1 md:grid-cols-2 gap-2.5">
                            {unitsList.map((u) => {
                              const isEditingThisUnit =
                                editingUnitTitleKey === u.title;
                              return (
                                <div
                                  key={u.id}
                                  className="p-3 rounded-xl border border-slate-200 bg-slate-50 flex items-center justify-between gap-2"
                                >
                                  {isEditingThisUnit ? (
                                    <>
                                      <input
                                        type="text"
                                        value={editingUnitTitleVal}
                                        onChange={(e) =>
                                          setEditingUnitTitleVal(e.target.value)
                                        }
                                        className="flex-1 px-2.5 py-1.5 rounded-lg border border-slate-300 bg-white text-xs font-bold"
                                      />
                                      <button
                                        type="button"
                                        onClick={() =>
                                          handleRenameUnitTitleAcrossExercises(
                                            u.title,
                                            editingUnitTitleVal
                                          )
                                        }
                                        className="px-2.5 py-1.5 rounded-lg bg-red-700 text-white text-[11px] font-bold"
                                      >
                                        Tomar Bike
                                      </button>
                                      <button
                                        type="button"
                                        onClick={() => setEditingUnitTitleKey('')}
                                        className="px-2.5 py-1.5 rounded-lg bg-slate-200 text-slate-700 text-[11px] font-bold"
                                      >
                                        Betal
                                      </button>
                                    </>
                                  ) : (
                                    <>
                                      <span className="text-xs font-extrabold text-slate-800">
                                        {u.title} ({u.questions.length} pirs)
                                      </span>
                                      <button
                                        type="button"
                                        onClick={() => {
                                          setEditingUnitTitleKey(u.title);
                                          setEditingUnitTitleVal(u.title);
                                        }}
                                        className="px-2.5 py-1 rounded-lg bg-white border border-slate-200 hover:bg-slate-100 text-[11px] font-bold text-slate-800"
                                      >
                                        Navî Biguherîne
                                      </button>
                                    </>
                                  )}
                                </div>
                              );
                            })}
                          </div>
                        </div>
                      )}

                      <div className="space-y-2">
                        <h3 className="text-xs font-extrabold uppercase tracking-wider text-slate-500">
                          Hemû Pirs, Vebijêrk û Bersivên Lîstikan
                        </h3>
                        {exercises.length === 0 ? (
                          <p className="text-xs text-slate-500">
                            Hîn lîstik / pirs nehatine tomarkirin.
                          </p>
                        ) : (
                          <div className="space-y-2 max-h-[360px] overflow-y-auto pr-1">
                            {exercises.map((ex) => (
                              <div
                                key={ex.id}
                                className="p-3 rounded-xl border border-slate-200 bg-slate-50/60 flex flex-wrap items-center justify-between gap-2 text-xs"
                              >
                                <div className="space-y-0.5">
                                  <div className="font-extrabold text-slate-900">
                                    [{ex.exercise_type}] {ex.question_text}
                                  </div>
                                  <div className="text-[11px] text-slate-500">
                                    Qonax: {ex.unit_title} | Bersiv: {ex.correct_answer}
                                  </div>
                                </div>
                                <div className="flex items-center gap-1.5">
                                  <button
                                    type="button"
                                    onClick={() => setEditingGameExercise(ex)}
                                    className="px-3 py-1.5 rounded-lg bg-amber-100 hover:bg-amber-200 text-amber-900 font-extrabold"
                                  >
                                    Nivîsan Biguherîne
                                  </button>
                                  <button
                                    type="button"
                                    onClick={() => handleDeleteExercise(ex.id)}
                                    className="px-2.5 py-1.5 rounded-lg bg-rose-100 hover:bg-rose-200 text-rose-800 font-bold"
                                  >
                                    Jê bibe
                                  </button>
                                </div>
                              </div>
                            ))}
                          </div>
                        )}
                      </div>
                    </div>
                  )}

                  {adminTextScope === 'ferheng' && (
                    <div className="space-y-4">
                      <form
                        onSubmit={handleAddNewDictionaryEntry}
                        className="p-3.5 rounded-xl border border-slate-200 bg-slate-50 space-y-2.5"
                      >
                        <div className="text-xs font-extrabold text-slate-800">
                          Peyva Nû Li Ferhengê Zêde Bike
                        </div>
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                          <input
                            type="text"
                            required
                            value={newDictWord}
                            onChange={(e) => setNewDictWord(e.target.value)}
                            placeholder="Peyv (mînak: dibistan)"
                            className="px-2.5 py-1.5 rounded-lg border border-slate-300 bg-white text-xs font-bold"
                          />
                          <input
                            type="text"
                            value={newDictPos}
                            onChange={(e) => setNewDictPos(e.target.value)}
                            placeholder="Cureyê peyvê (navdêr)"
                            className="px-2.5 py-1.5 rounded-lg border border-slate-300 bg-white text-xs"
                          />
                        </div>
                        <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
                          <input
                            type="text"
                            value={newDictMeaningKu}
                            onChange={(e) => setNewDictMeaningKu(e.target.value)}
                            placeholder="Wate (KU)"
                            className="px-2.5 py-1.5 rounded-lg border border-slate-300 bg-white text-xs"
                          />
                          <input
                            type="text"
                            value={newDictMeaningTr}
                            onChange={(e) => setNewDictMeaningTr(e.target.value)}
                            placeholder="Wate (TR)"
                            className="px-2.5 py-1.5 rounded-lg border border-slate-300 bg-white text-xs"
                          />
                          <input
                            type="text"
                            value={newDictMeaningEn}
                            onChange={(e) => setNewDictMeaningEn(e.target.value)}
                            placeholder="Wate (EN)"
                            className="px-2.5 py-1.5 rounded-lg border border-slate-300 bg-white text-xs"
                          />
                        </div>
                        <div className="flex flex-wrap items-center justify-between gap-2">
                          <input
                            type="text"
                            value={newDictExample}
                            onChange={(e) => setNewDictExample(e.target.value)}
                            placeholder="Hevoka mînak"
                            className="flex-1 min-w-[200px] px-2.5 py-1.5 rounded-lg border border-slate-300 bg-white text-xs"
                          />
                          <button
                            type="submit"
                            disabled={allTextSaving}
                            className="px-3.5 py-1.5 rounded-lg bg-red-700 hover:bg-red-800 text-white text-xs font-extrabold"
                          >
                            {allTextSaving ? '...' : 'Peyva Nû Tomar Bike'}
                          </button>
                        </div>
                      </form>

                      <div className="space-y-2 max-h-[460px] overflow-y-auto pr-1">
                        {allDictionaryWords.map((entry) => {
                          const rowKey = entry.id || entry.word;
                          const isEditingRow = editingDictKey === rowKey;
                          const isCustomRow =
                            entry.id && !String(entry.id).startsWith('b-');
                          return (
                            <div
                              key={rowKey}
                              className="p-3.5 rounded-xl border border-slate-200 bg-slate-50/60 space-y-2.5"
                            >
                              {isEditingRow ? (
                                <div className="space-y-2.5">
                                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                                    <input
                                      type="text"
                                      value={editingDictWord}
                                      onChange={(e) =>
                                        setEditingDictWord(e.target.value)
                                      }
                                      placeholder="Peyv"
                                      className="px-2.5 py-1.5 rounded-lg border border-slate-300 bg-white text-xs font-bold"
                                    />
                                    <input
                                      type="text"
                                      value={editingDictPos}
                                      onChange={(e) =>
                                        setEditingDictPos(e.target.value)
                                      }
                                      placeholder="Cureyê peyvê (mînak navdêr)"
                                      className="px-2.5 py-1.5 rounded-lg border border-slate-300 bg-white text-xs"
                                    />
                                  </div>
                                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
                                    <input
                                      type="text"
                                      value={editingDictKu}
                                      onChange={(e) =>
                                        setEditingDictKu(e.target.value)
                                      }
                                      placeholder="Wate (KU)"
                                      className="px-2.5 py-1.5 rounded-lg border border-slate-300 bg-white text-xs"
                                    />
                                    <input
                                      type="text"
                                      value={editingDictTr}
                                      onChange={(e) =>
                                        setEditingDictTr(e.target.value)
                                      }
                                      placeholder="Wate (TR)"
                                      className="px-2.5 py-1.5 rounded-lg border border-slate-300 bg-white text-xs"
                                    />
                                    <input
                                      type="text"
                                      value={editingDictEn}
                                      onChange={(e) =>
                                        setEditingDictEn(e.target.value)
                                      }
                                      placeholder="Wate (EN)"
                                      className="px-2.5 py-1.5 rounded-lg border border-slate-300 bg-white text-xs"
                                    />
                                  </div>
                                  <input
                                    type="text"
                                    value={editingDictExample}
                                    onChange={(e) =>
                                      setEditingDictExample(e.target.value)
                                    }
                                    placeholder="Hevoka mînak"
                                    className="w-full px-2.5 py-1.5 rounded-lg border border-slate-300 bg-white text-xs"
                                  />
                                  <div className="flex justify-end gap-2">
                                    <button
                                      type="button"
                                      onClick={() => setEditingDictKey('')}
                                      className="px-3 py-1.5 rounded-lg bg-slate-200 text-slate-700 text-xs font-bold"
                                    >
                                      Betal
                                    </button>
                                    <button
                                      type="button"
                                      disabled={allTextSaving}
                                      onClick={() =>
                                        handleSaveEditedDictionaryEntry(entry)
                                      }
                                      className="px-3 py-1.5 rounded-lg bg-red-700 text-white text-xs font-extrabold"
                                    >
                                      Peyvê Tomar Bike
                                    </button>
                                  </div>
                                </div>
                              ) : (
                                <div className="flex flex-wrap items-center justify-between gap-2">
                                  <div className="space-y-0.5">
                                    <div className="text-sm font-black text-slate-900">
                                      {entry.word}{' '}
                                      <span className="text-xs font-normal italic text-slate-500">
                                        ({entry.part_of_speech || 'navdêr'})
                                      </span>
                                    </div>
                                    <div className="text-xs text-slate-700">
                                      KU: {entry.meanings_i18n?.KU || entry.meaning_ku} | TR:{' '}
                                      {entry.meanings_i18n?.TR || entry.meaning_tr} | EN:{' '}
                                      {entry.meanings_i18n?.EN || entry.meaning_en}
                                    </div>
                                  </div>
                                  <div className="flex items-center gap-1.5">
                                    <button
                                      type="button"
                                      onClick={() => startEditingDictionaryEntry(entry)}
                                      className="px-3 py-1.5 rounded-lg bg-white border border-slate-200 hover:bg-slate-100 text-xs font-extrabold text-slate-800"
                                    >
                                      Biguherîne
                                    </button>
                                    {isCustomRow && (
                                      <button
                                        type="button"
                                        onClick={() => handleDeleteDictionaryEntry(entry)}
                                        className="px-2.5 py-1.5 rounded-lg bg-rose-100 hover:bg-rose-200 text-rose-800 text-xs font-bold"
                                      >
                                        Jê bibe
                                      </button>
                                    )}
                                  </div>
                                </div>
                              )}
                            </div>
                          );
                        })}
                      </div>
                    </div>
                  )}
                </section>

                <form
                  onSubmit={handleSaveMaterial}
                  className="bg-white border border-slate-200 rounded-2xl p-5 sm:p-6 space-y-4"
                >
                  <h2 className="text-lg font-black text-slate-900">
                    {editingMaterialId
                      ? ui.admin_edit_material_title
                      : ui.admin_add_material_title}
                  </h2>

                  {formMessage && (
                    <div className="p-3 rounded-xl bg-sky-50 border border-sky-200 text-xs font-bold text-sky-900">
                      {formMessage}
                    </div>
                  )}

                  {uploadPercent > 0 && (
                    <div className="w-full bg-slate-100 rounded-full h-2 overflow-hidden">
                      <div
                        className="bg-red-700 h-full transition-all"
                        style={{ width: `${uploadPercent}%` }}
                      />
                    </div>
                  )}

                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                    <div>
                      <label className="block text-xs font-bold text-slate-700 mb-1">
                        {ui.admin_field_title}
                      </label>
                      <input
                        type="text"
                        required
                        value={title}
                        onChange={(e) => setTitle(e.target.value)}
                        className="w-full px-3 py-2 rounded-xl border border-slate-300 text-sm"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-bold text-slate-700 mb-1">
                        {ui.admin_field_category}
                      </label>
                      <select
                        value={category}
                        onChange={(e) => setCategory(e.target.value)}
                        className="w-full px-3 py-2 rounded-xl border border-slate-300 text-sm"
                      >
                        {categories.map((c) => (
                          <option key={c.slug || c.name} value={c.slug || c.name}>
                            {getCategoryDisplayName(c)}
                          </option>
                        ))}
                      </select>
                    </div>

                    <div>
                      <label className="block text-xs font-bold text-slate-700 mb-1">
                        {ui.admin_field_media_type}
                      </label>
                      <select
                        value={mediaType}
                        onChange={(e) => setMediaType(e.target.value)}
                        className="w-full px-3 py-2 rounded-xl border border-slate-300 text-sm"
                      >
                        {DEFAULT_MEDIA_TYPES.map((mt) => (
                          <option key={mt.id} value={mt.id}>
                            {getMediaTypeLabel(mt.id)}
                          </option>
                        ))}
                      </select>
                    </div>

                    <div>
                      <label className="block text-xs font-bold text-slate-700 mb-1">
                        {ui.admin_field_level}
                      </label>
                      <select
                        value={level}
                        onChange={(e) => setLevel(e.target.value)}
                        className="w-full px-3 py-2 rounded-xl border border-slate-300 text-sm"
                      >
                        {DEFAULT_LEVELS.map((l) => (
                          <option key={l} value={l}>
                            {l}
                          </option>
                        ))}
                      </select>
                    </div>

                    <div>
                      <label className="block text-xs font-bold text-slate-700 mb-1">
                        {ui.admin_field_grade}
                      </label>
                      <select
                        value={grade}
                        onChange={(e) => setGrade(e.target.value)}
                        className="w-full px-3 py-2 rounded-xl border border-slate-300 text-sm"
                      >
                        {DEFAULT_GRADES.map((g) => (
                          <option key={g} value={g}>
                            {g}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-slate-700 mb-1">
                      {ui.admin_field_description}
                    </label>
                    <textarea
                      rows={2}
                      value={description}
                      onChange={(e) => setDescription(e.target.value)}
                      className="w-full px-3 py-2 rounded-xl border border-slate-300 text-sm"
                    />
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    <div className="space-y-1.5">
                      <label className="block text-xs font-bold text-slate-700">
                        {ui.admin_upload_content_btn}
                      </label>
                      <input
                        type="text"
                        value={contentUrl}
                        onChange={(e) => setContentUrl(e.target.value)}
                        placeholder="https://..."
                        className="w-full px-3 py-2 rounded-xl border border-slate-300 text-xs"
                      />
                      <label className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-slate-100 hover:bg-slate-200 text-xs font-bold cursor-pointer">
                        <Upload className="w-3.5 h-3.5" />
                        <span>
                          {uploadingContent ? '...' : ui.admin_upload_content_btn}
                        </span>
                        <input
                          type="file"
                          accept={ACCEPTED_CONTENT_TYPES}
                          onChange={handleContentFileUpload}
                          className="hidden"
                        />
                      </label>
                    </div>

                    <div className="space-y-1.5">
                      <label className="block text-xs font-bold text-slate-700">
                        {ui.admin_upload_thumb_btn}
                      </label>
                      <input
                        type="text"
                        value={thumbnailUrl}
                        onChange={(e) => setThumbnailUrl(e.target.value)}
                        placeholder="https://..."
                        className="w-full px-3 py-2 rounded-xl border border-slate-300 text-xs"
                      />
                      <label className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-slate-100 hover:bg-slate-200 text-xs font-bold cursor-pointer">
                        <Upload className="w-3.5 h-3.5" />
                        <span>
                          {uploadingThumb ? '...' : ui.admin_upload_thumb_btn}
                        </span>
                        <input
                          type="file"
                          accept="image/*"
                          onChange={handleThumbFileUpload}
                          className="hidden"
                        />
                      </label>
                    </div>

                    <div className="space-y-1.5">
                      <label className="block text-xs font-bold text-slate-700">
                        {ui.admin_upload_guide_pdf_btn}
                      </label>
                      <input
                        type="text"
                        value={guidePdfUrl}
                        onChange={(e) => setGuidePdfUrl(e.target.value)}
                        placeholder="https://..."
                        className="w-full px-3 py-2 rounded-xl border border-slate-300 text-xs"
                      />
                      <label className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-slate-100 hover:bg-slate-200 text-xs font-bold cursor-pointer">
                        <Upload className="w-3.5 h-3.5" />
                        <span>
                          {uploadingGuidePdf
                            ? '...'
                            : ui.admin_upload_guide_pdf_btn}
                        </span>
                        <input
                          type="file"
                          accept="application/pdf"
                          onChange={handleGuidePdfUpload}
                          className="hidden"
                        />
                      </label>
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-slate-700 mb-1">
                      {ui.guide_heading}
                    </label>
                    <textarea
                      rows={3}
                      value={teacherGuide}
                      onChange={(e) => setTeacherGuide(e.target.value)}
                      className="w-full px-3 py-2 rounded-xl border border-slate-300 text-sm"
                    />
                  </div>

                  <div className="flex items-center gap-2">
                    <button
                      type="submit"
                      disabled={saving}
                      className="px-5 py-2.5 rounded-xl bg-red-700 hover:bg-red-800 text-white text-xs font-extrabold"
                    >
                      {saving
                        ? '...'
                        : editingMaterialId
                        ? ui.admin_update_material_btn
                        : ui.admin_save_material_btn}
                    </button>
                    {editingMaterialId && (
                      <button
                        type="button"
                        onClick={resetMaterialForm}
                        className="px-4 py-2.5 rounded-xl bg-slate-100 text-slate-700 text-xs font-bold"
                      >
                        Betal
                      </button>
                    )}
                  </div>
                </form>

                {/* ALFABE Kelime Bankası Yönetimi */}
                <section className="bg-white border border-slate-200 rounded-2xl p-5 sm:p-6 space-y-4">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <h2 className="text-lg font-black text-slate-900">
                      Bankeya Peyvên ALFABE ({alfabeWords.length})
                    </h2>
                    <button
                      type="button"
                      onClick={handleResetAlfabeWords}
                      className="px-3 py-1.5 rounded-lg bg-slate-100 hover:bg-slate-200 text-xs font-bold text-slate-700"
                    >
                      Vegerîne Destpêkê
                    </button>
                  </div>

                  {alfabeMsg && (
                    <div className="p-3 rounded-xl bg-emerald-50 text-emerald-800 text-xs font-bold">
                      {alfabeMsg}
                    </div>
                  )}

                  <form
                    onSubmit={handleAddAlfabeWord}
                    className="grid grid-cols-1 sm:grid-cols-4 gap-3"
                  >
                    <select
                      value={newWordLetter}
                      onChange={(e) => setNewWordLetter(e.target.value)}
                      className="px-3 py-2 rounded-xl border border-slate-300 text-sm font-bold"
                    >
                      {KURDISH_LETTERS_POOL.map((ltr) => (
                        <option key={ltr} value={ltr}>
                          {ltr}
                        </option>
                      ))}
                    </select>
                    <input
                      type="text"
                      required
                      value={newWordText}
                      onChange={(e) => setNewWordText(e.target.value)}
                      placeholder="Peyv (mînak: Stêrk)"
                      className="px-3 py-2 rounded-xl border border-slate-300 text-sm"
                    />
                    <input
                      type="text"
                      value={newWordImageUrl}
                      onChange={(e) => setNewWordImageUrl(e.target.value)}
                      placeholder="URL-ya Wêneyî (opsiyonel)"
                      className="px-3 py-2 rounded-xl border border-slate-300 text-sm"
                    />
                    <button
                      type="submit"
                      className="px-4 py-2 rounded-xl bg-red-700 hover:bg-red-800 text-white text-xs font-extrabold inline-flex items-center justify-center gap-1"
                    >
                      <Plus className="w-4 h-4" />
                      <span>Peyvê Zêde Bike</span>
                    </button>
                  </form>

                  <div className="grid grid-cols-2 sm:grid-cols-4 md:grid-cols-6 gap-2 max-h-56 overflow-y-auto pt-1">
                    {alfabeWords.map((w) => (
                      <div
                        key={w.id}
                        className="p-2 rounded-xl border border-slate-200 bg-slate-50 flex items-center justify-between gap-1 text-xs"
                      >
                        <span className="truncate font-bold text-slate-800">
                          <strong className="text-red-700">{w.letter}</strong>: {w.word}
                        </span>
                        <button
                          type="button"
                          onClick={() => handleDeleteAlfabeWord(w.id)}
                          className="p-1 text-rose-600 hover:bg-rose-50 rounded"
                          title="Jê bibe"
                        >
                          <Trash2 className="w-3 h-3" />
                        </button>
                      </div>
                    ))}
                  </div>
                </section>

                <form
                  onSubmit={handleCreateExercise}
                  className="bg-white border border-slate-200 rounded-2xl p-5 sm:p-6 space-y-4"
                >
                  <h2 className="text-lg font-black text-slate-900">
                    Lîstik / Pirs Zêde Bike (ALFABE & Hînbûn)
                  </h2>
                  {exMsg && (
                    <div className="p-3 rounded-xl bg-emerald-50 text-emerald-800 text-xs font-bold">
                      {exMsg}
                    </div>
                  )}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <input
                      type="text"
                      value={exUnitTitle}
                      onChange={(e) => setExUnitTitle(e.target.value)}
                      placeholder="Navê Qonaxê / Lîstikê"
                      className="px-3 py-2 rounded-xl border border-slate-300 text-sm"
                    />
                    <select
                      value={exType}
                      onChange={(e) => setExType(e.target.value)}
                      className="px-3 py-2 rounded-xl border border-slate-300 text-sm"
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
                  <input
                    type="text"
                    required
                    value={exQuestion}
                    onChange={(e) => setExQuestion(e.target.value)}
                    placeholder="Pirs an Sernav"
                    className="w-full px-3 py-2 rounded-xl border border-slate-300 text-sm"
                  />
                  <textarea
                    rows={3}
                    value={exOptionsRaw}
                    onChange={(e) => setExOptionsRaw(e.target.value)}
                    placeholder="Vebijêrk (her rêzek yek: mînak Peyv=https://...)"
                    className="w-full px-3 py-2 rounded-xl border border-slate-300 text-sm"
                  />
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <input
                      type="text"
                      value={exCorrectAnswer}
                      onChange={(e) => setExCorrectAnswer(e.target.value)}
                      placeholder="Bersiva Rast (mînak A an pirtûk)"
                      className="px-3 py-2 rounded-xl border border-slate-300 text-sm"
                    />
                    <input
                      type="text"
                      value={exExplanation}
                      onChange={(e) => setExExplanation(e.target.value)}
                      placeholder="Peyva Armanc / Ravekirin"
                      className="px-3 py-2 rounded-xl border border-slate-300 text-sm"
                    />
                  </div>
                  <button
                    type="submit"
                    disabled={exSaving}
                    className="px-5 py-2.5 rounded-xl bg-red-700 hover:bg-red-800 text-white text-xs font-extrabold"
                  >
                    {exSaving ? '...' : 'Pirsê Tomar Bike'}
                  </button>

                  {exercises.length > 0 && (
                    <div className="space-y-2 pt-3 border-t border-slate-100">
                      {exercises.map((ex) => (
                        <div
                          key={ex.id}
                          className="flex items-center justify-between gap-2 p-2.5 rounded-xl bg-slate-50 text-xs"
                        >
                          <span className="font-bold text-slate-800">
                            [{ex.exercise_type}] {ex.question_text}
                          </span>
                          <div className="flex items-center gap-1.5">
                            <button
                              type="button"
                              onClick={() => setEditingGameExercise(ex)}
                              className="px-2.5 py-1 rounded-lg bg-amber-100 text-amber-900 font-bold"
                            >
                              Biguherîne
                            </button>
                            <button
                              type="button"
                              onClick={() => handleDeleteExercise(ex.id)}
                              className="px-2.5 py-1 rounded-lg bg-rose-100 text-rose-800 font-bold"
                            >
                              Jê bibe
                            </button>
                          </div>
                        </div>
                      ))}
                    </div>
                  )}
                </form>
              </>
            )}
          </div>
        )}
      </main>

      <footer className="bg-white border-t border-slate-200 py-5 mt-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 text-center text-xs font-bold text-slate-500">
          {ui.footer_text}
        </div>
      </footer>

      {editingGameExercise && (
        <AdminGameEditorModal
          exercise={editingGameExercise}
          onClose={() => setEditingGameExercise(null)}
          onSaved={fetchExercises}
          onUploadImage={uploadFileToStorage}
        />
      )}
    </div>
  );
}
