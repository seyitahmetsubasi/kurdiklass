import React, {
  useCallback,
  useEffect,
  useMemo,
  useRef,
  useState
} from 'react';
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
import LearnPath from './learnPath/LearnPath';
import { localDay, previousDay, loadProgress } from './learnPath/progress';
import LEARN_PATH_UNITS from './learnPath/units';
import { localizeUnit } from './learnPath/i18n';
import HomePage from './home/HomePage';
import { BottomBar, PageHeader, SiteFooter, SiteHeader } from './home/SiteChrome';
import { EbookPage, TeacherPage } from './home/SectionPages';
import { getSiteText } from './home/siteText';
import { setOverrideStore, withOverrides, getOverrideAll } from './textOverrides';
import { buildTextCatalog } from './admin/textCatalog';
import { InlineTextEditor, TextEditorPanel } from './admin/TextEditing';

// Her beş navnîşana xwe heye, da ku bê parvekirin û vekirin.
const VIEW_PATHS = {
  home: '/',
  learn: '/hin-bibe',
  ferheng: '/ferheng',
  ders: '/ders',
  ebook: '/e-pirtuk',
  teacher: '/mamoste',
  admin: '/reveber'
};

function viewFromPath(pathname) {
  const clean = String(pathname || '/').replace(/\/+$/, '') || '/';
  const found = Object.entries(VIEW_PATHS).find(([, path]) => path === clean);
  return found ? found[0] : 'home';
}

// Peyv û wêne li gorî posterê "Alfabeya Kurdî". Ji bo I, O, U, Û, V, Y
// tîp ne di destpêka peyvê de ye (Tivir, Roj, Guh, Gûz, Nivîn, Heyv).
const ALFABE_STORAGE_VERSION = '2026-12-13-poster-v1';
const ALFABE_DEFAULT_WORDS = [
  { id: 'alf-1', letter: 'A', word: 'Agir', image_url: '/alfabe/agir.webp' },
  { id: 'alf-2', letter: 'B', word: 'Bilbil', image_url: '/alfabe/bilbil.webp' },
  { id: 'alf-3', letter: 'C', word: 'Cemed', image_url: '/alfabe/cemed.webp' },
  { id: 'alf-4', letter: 'Ç', word: 'Çay', image_url: '/alfabe/cay.webp' },
  { id: 'alf-5', letter: 'D', word: 'Dar', image_url: '/alfabe/dar.webp' },
  { id: 'alf-6', letter: 'E', word: 'Endezyar', image_url: '/alfabe/endezyar.webp' },
  { id: 'alf-7', letter: 'Ê', word: 'Êlek', image_url: '/alfabe/elek.webp' },
  { id: 'alf-8', letter: 'F', word: 'Ferheng', image_url: '/alfabe/ferheng.webp' },
  { id: 'alf-9', letter: 'G', word: 'Gore', image_url: '/alfabe/gore.webp' },
  { id: 'alf-10', letter: 'H', word: 'Hesp', image_url: '/alfabe/hesp.webp' },
  { id: 'alf-11', letter: 'I', word: 'Tivir', image_url: '/alfabe/tivir.webp' },
  { id: 'alf-12', letter: 'Î', word: 'Îsot', image_url: '/alfabe/isot.webp' },
  { id: 'alf-13', letter: 'J', word: 'Jûjî', image_url: '/alfabe/juji.webp' },
  { id: 'alf-14', letter: 'K', word: 'Ker', image_url: '/alfabe/ker.webp' },
  { id: 'alf-15', letter: 'L', word: 'Lembe', image_url: '/alfabe/lembe.webp' },
  { id: 'alf-16', letter: 'M', word: 'Masî', image_url: '/alfabe/masi.webp' },
  { id: 'alf-17', letter: 'N', word: 'Nan', image_url: '/alfabe/nan.webp' },
  { id: 'alf-18', letter: 'O', word: 'Roj', image_url: '/alfabe/roj.webp' },
  { id: 'alf-19', letter: 'P', word: 'Pisîk', image_url: '/alfabe/pisik.webp' },
  { id: 'alf-20', letter: 'Q', word: 'Qaz', image_url: '/alfabe/qaz.webp' },
  { id: 'alf-21', letter: 'R', word: 'Rovî', image_url: '/alfabe/rovi.webp' },
  { id: 'alf-22', letter: 'S', word: 'Stêrk', image_url: '/alfabe/sterk.webp' },
  { id: 'alf-23', letter: 'Ş', word: 'Şêr', image_url: '/alfabe/ser.webp' },
  { id: 'alf-24', letter: 'T', word: 'Telefon', image_url: '/alfabe/telefon.webp' },
  { id: 'alf-25', letter: 'U', word: 'Guh', image_url: '/alfabe/guh.webp' },
  { id: 'alf-26', letter: 'Û', word: 'Gûz', image_url: '/alfabe/guz.webp' },
  { id: 'alf-27', letter: 'V', word: 'Nivîn', image_url: '/alfabe/nivin.webp' },
  { id: 'alf-28', letter: 'W', word: 'Werdek', image_url: '/alfabe/werdek.webp' },
  { id: 'alf-29', letter: 'X', word: 'Xiyar', image_url: '/alfabe/xiyar.webp' },
  { id: 'alf-30', letter: 'Y', word: 'Heyv', image_url: '/alfabe/heyv.webp' },
  { id: 'alf-31', letter: 'Z', word: 'Zebeş', image_url: '/alfabe/zebes.webp' }
];

const KURDISH_LETTERS_POOL = [
  'A', 'B', 'C', 'Ç', 'D', 'E', 'Ê', 'F', 'G', 'H', 'I', 'Î', 'J', 'K', 'L',
  'M', 'N', 'O', 'P', 'Q', 'R', 'S', 'Ş', 'T', 'U', 'Û', 'V', 'W', 'X', 'Y', 'Z'
];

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

// Cihê tîpê di nav peyvê de (mînak: I di "Tivir" de => 1). -1 heke tune be.
function findLetterIndex(word, letter) {
  const w = String(word || '');
  const l = String(letter || '').trim().charAt(0);
  if (!w || !l) return -1;
  return w.toLowerCase().indexOf(l.toLowerCase());
}

// Heke tîp ne di destpêka peyvê de be (Tivir, Roj, Guh...), wê tîpê sor nîşan dide,
// wek li ser posterê "Alfabeya Kurdî".
function HighlightedWord({ word, letter }) {
  const w = String(word || '');
  const idx = findLetterIndex(w, letter);
  if (idx <= 0) return <>{w}</>;
  return (
    <>
      {w.slice(0, idx)}
      <span className="text-red-600">{w.charAt(idx)}</span>
      {w.slice(idx + 1)}
    </>
  );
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
  onOpenAdminPanel,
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
          letter: ltr,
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
    const correctLetter = inferFirstLetter(baseItem);
    const letterIdx = findLetterIndex(baseItem.word, correctLetter);
    const inside = letterIdx > 0;
    return {
      id: baseItem.id,
      word: baseItem.word,
      image_url: baseItem.image_url || '',
      correctLetter,
      customOptions: null,
      customQuestion: '',
      sourceExercise: null,
      letterInside: inside,
      maskedWord: inside
        ? baseItem.word.slice(0, letterIdx) + '_' + baseItem.word.slice(letterIdx + 1)
        : ''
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
        text: currentFirstLetterTarget.letterInside
          ? `Rast e! Tîpa "${currentFirstLetterTarget.correctLetter}" di peyva "${currentFirstLetterTarget.word}" de ye.`
          : `Rast e! "${currentFirstLetterTarget.word}" bi tîpa "${currentFirstLetterTarget.correctLetter}" dest pê dike.`
      });
      if (typeof onAwardXp === 'function') onAwardXp(10);
    } else {
      setLocalHearts((h) => Math.max(0, h - 1));
      setFeedback({
        type: 'err',
        text: currentFirstLetterTarget.letterInside
          ? `Şaş e! Tîpa vala ne "${letterChoice}" ye. Careke din biceribîne.`
          : `Şaş e! Tîpa "${letterChoice}" ne tîpa pêşîn a "${currentFirstLetterTarget.word}" ye.`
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

  const activeGameExercise =
    gameMode === 'first_letter'
      ? activeFirstLetterExercise
      : gameMode === 'missing_letter'
      ? activeMissingLetterExercise
      : gameMode === 'memory'
      ? activeMemoryExercise
      : activeCustomRound?.sourceExercise || null;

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
            <span className="px-2.5 py-0.5 rounded-full text-xs font-extrabold bg-brand-50 text-brand-700 border border-brand-200">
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
          {isAdmin && (
            <button
              type="button"
              onClick={() => {
                if (activeGameExercise && typeof onEditGameInAdmin === 'function') {
                  onEditGameInAdmin(activeGameExercise);
                } else if (typeof onOpenAdminPanel === 'function') {
                  onOpenAdminPanel();
                }
              }}
              title="Oyun yazılarını düzenle"
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-amber-50 hover:bg-amber-100 border border-amber-200 text-amber-800 text-xs font-extrabold"
            >
              <Edit3 className="w-3.5 h-3.5" />
              <span>Oyun yazılarını düzenle</span>
            </button>
          )}
          <button
            type="button"
            onClick={handlePrevRound}
            className="px-3 py-1.5 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-800 text-xs font-extrabold transition"
          >
            <span className="inline-block rtl:-scale-x-100">←</span> {ui.alfabe_prev_btn}
          </button>
          <span className="px-3 py-1.5 rounded-xl bg-slate-900 text-white text-xs font-extrabold">
            {ui.alfabe_round_prefix} {roundIndex + 1} / {totalRounds}
          </span>
          <button
            type="button"
            onClick={handleNextRound}
            className="px-3 py-1.5 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-800 text-xs font-extrabold transition"
          >
            {ui.alfabe_next_btn} <span className="inline-block rtl:-scale-x-100">→</span>
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-2">
        <button
          type="button"
          onClick={() => setGameMode('match')}
          className={`px-3 py-2.5 rounded-xl text-xs font-extrabold border text-left transition ${
            gameMode === 'match'
              ? 'bg-brand-700 text-white border-brand-700 shadow-xs'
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
              ? 'bg-brand-700 text-white border-brand-700 shadow-xs'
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
              ? 'bg-brand-700 text-white border-brand-700 shadow-xs'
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
              ? 'bg-brand-700 text-white border-brand-700 shadow-xs'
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
                        ? 'bg-brand-50 border-brand-600 text-brand-900 ring-2 ring-brand-200'
                        : 'bg-slate-50 hover:bg-slate-100 border-slate-200 text-slate-900'
                    }`}
                  >
                    <div className="flex items-center gap-3">
                      <span className="w-8 h-8 rounded-lg bg-white border border-slate-200 flex items-center justify-center text-sm font-black text-brand-700">
                        {inferFirstLetter(item)}
                      </span>
                      <span className="text-base font-extrabold">
                        <HighlightedWord word={item.word} letter={inferFirstLetter(item)} />
                      </span>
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
              <div className="text-xs font-extrabold text-brand-700 uppercase">
                {ui.first_letter_title}
              </div>
              <div
                className={`text-3xl font-black text-slate-900 ${
                  currentFirstLetterTarget.letterInside && !firstLetterSolved
                    ? 'tracking-widest'
                    : ''
                }`}
              >
                {currentFirstLetterTarget.customQuestion ||
                  (currentFirstLetterTarget.letterInside ? (
                    firstLetterSolved ? (
                      <HighlightedWord
                        word={currentFirstLetterTarget.word}
                        letter={currentFirstLetterTarget.correctLetter}
                      />
                    ) : (
                      currentFirstLetterTarget.maskedWord
                    )
                  ) : (
                    currentFirstLetterTarget.word
                  ))}
              </div>
              {currentFirstLetterTarget.letterInside && (
                <div className="text-sm font-bold text-slate-600">
                  Ev peyv bi vê tîpê dest pê nake: tîpa vala kîjan e?
                </div>
              )}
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
                className="py-4 rounded-2xl border-2 border-slate-200 hover:border-brand-600 bg-white hover:bg-brand-50 text-2xl font-black text-slate-900 transition"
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
                      ? 'bg-white border-brand-600 text-slate-900 shadow-xs'
                      : 'bg-slate-900 border-slate-900 text-white hover:bg-slate-800'
                  }`}
                >
                  {isFlipped ? (
                    <>
                      <span className="text-[10px] font-extrabold uppercase tracking-wider text-slate-400 mb-1">
                        {card.kind === 'letter' ? 'TÎP' : 'PEYV'}
                      </span>
                      {card.kind === 'word' && card.image_url && (
                        <img
                          src={card.image_url}
                          alt=""
                          className="w-12 h-12 object-contain mb-1"
                        />
                      )}
                      <span
                        className={
                          card.kind === 'letter'
                            ? 'text-2xl font-black text-brand-700'
                            : 'text-base font-extrabold text-slate-900'
                        }
                      >
                        {card.kind === 'word' && card.letter ? (
                          <HighlightedWord word={card.label} letter={card.letter} />
                        ) : (
                          card.label
                        )}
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
              <div className="text-xs font-extrabold text-brand-700 uppercase">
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
                className="py-4 rounded-2xl border-2 border-slate-200 hover:border-brand-600 bg-white hover:bg-brand-50 text-2xl font-black text-slate-900 transition"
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
              className="px-5 py-2 rounded-xl bg-brand-700 hover:bg-brand-800 text-white text-xs font-bold"
            >
              {saving ? 'Tê tomarkirin...' : 'Guherandinê Tomar Bike'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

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
  { slug: 'teknoloji', name: 'TEKNOLOJÎ' },
  { slug: 'werzis', name: 'WERZIŞ' }
];

// Ders / Vîdeo: ev beş her tim di lîsteyê de ne, heke di databasê de tune bin jî.
const REQUIRED_CATEGORIES = [
  { slug: 'zanist', name: 'ZANIST' },
  { slug: 'werzis', name: 'WERZIŞ' }
];

const CATEGORY_I18N = {
  zarok: { KU: 'ZAROK', ZZA: 'DOMANÎ', CKB: 'منداڵان', TR: 'ÇOCUK', EN: 'KIDS', DE: 'KINDER', FR: 'ENFANTS', IT: 'BAMBINI', AR: 'الأطفال', FA: 'کودکان' },
  pirtuk: { KU: 'PIRTÛK', ZZA: 'KITABÎ', CKB: 'کتێب', TR: 'KİTAP', EN: 'BOOKS', DE: 'BÜCHER', FR: 'LIVRES', IT: 'LIBRI', AR: 'الكتب', FA: 'کتاب' },
  ziman: { KU: 'ZIMAN', ZZA: 'ZIWAN', CKB: 'زمان', TR: 'DİL', EN: 'LANGUAGE', DE: 'SPRACHE', FR: 'LANGUE', IT: 'LINGUA', AR: 'اللغة', FA: 'زبان' },
  birkari: { KU: 'BÎRKARÎ', ZZA: 'HÎSAB', CKB: 'بیرکاری', TR: 'MATEMATİK', EN: 'MATH', DE: 'MATHEMATIK', FR: 'MATHS', IT: 'MATEMATICA', AR: 'الرياضيات', FA: 'ریاضی' },
  weje: { KU: 'WÊJE', ZZA: 'EDEBÎYAT', CKB: 'وێژە', TR: 'EDEBİYAT', EN: 'LITERATURE', DE: 'LITERATUR', FR: 'LITTÉRATURE', IT: 'LETTERATURA', AR: 'الأدب', FA: 'ادبیات' },
  'wejeya-kurdi': {
    KU: 'WÊJEYA KURDÎ',
    ZZA: 'EDEBÎYATÊ KURDKÎ',
    CKB: 'وێژەی کوردی',
    TR: 'KÜRT EDEBİYATI',
    EN: 'KURDISH LITERATURE',
    DE: 'KURDISCHE LITERATUR',
    FR: 'LITTÉRATURE KURDE',
    IT: 'LETTERATURA CURDA', AR: 'الأدب الكردي', FA: 'ادبیات کردی'
  },
  huner: {
    KU: 'HUNER',
    ZZA: 'HUNER',
    CKB: 'هونەر',
    TR: 'SANAT',
    EN: 'ART',
    DE: 'KUNST',
    FR: 'ART',
    IT: 'ARTE', AR: 'الفن', FA: 'هنر'
  },
  zanist: {
    KU: 'ZANIST',
    ZZA: 'ÎLIM',
    CKB: 'زانست',
    TR: 'BİLİM',
    EN: 'SCIENCE',
    DE: 'WISSENSCHAFT',
    FR: 'SCIENCE',
    IT: 'SCIENZA', AR: 'العلوم', FA: 'علم'
  },
  teknoloji: { KU: 'TEKNOLOJÎ', ZZA: 'TEKNOLOJÎ', CKB: 'تەکنۆلۆژیا', TR: 'TEKNOLOJİ', EN: 'TECHNOLOGY', DE: 'TECHNOLOGIE', FR: 'TECHNOLOGIE', IT: 'TECNOLOGIA', AR: 'التكنولوجيا', FA: 'فناوری' },
  werzis: { KU: 'WERZIŞ', ZZA: 'SPOR', CKB: 'وەرزش', TR: 'SPOR', EN: 'SPORTS', DE: 'SPORT', FR: 'SPORT', IT: 'SPORT', AR: 'الرياضة', FA: 'ورزش' }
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
  werziş: 'werzis',
  werzis: 'werzis'
};

// Rêza databasê dibe ku navê wê bi beşek din re li hev neke (mînak slug "zanist", nav "ZIMAN").
// Wê demê slug li gorî navê tê rastkirin, beşên REQUIRED_CATEGORIES lê tên zêdekirin û dubare tên rakirin.
function normalizeCategoryList(list) {
  const seen = new Set();
  const out = [];
  const push = (cat) => {
    const key = String(cat.slug || cat.name || '').toLowerCase().trim();
    if (!key || seen.has(key)) return;
    seen.add(key);
    out.push(cat);
  };
  list.forEach((cat) => {
    const nameKey = CATEGORY_NAME_TO_KEY[String(cat.name || '').toLowerCase().trim()];
    push(nameKey && nameKey !== cat.slug ? { ...cat, slug: nameKey } : cat);
  });
  REQUIRED_CATEGORIES.forEach(push);
  return out;
}

const DEFAULT_MEDIA_TYPES = [
  { id: 'video', label: 'Vîdyo', icon: Video },
  { id: 'audio', label: 'Deng', icon: Headphones },
  { id: 'pdf', label: 'PDF / Belge', icon: FileText },
  { id: 'image', label: 'Wêne / Infografîk', icon: Eye }
];

const MEDIA_LABELS_I18N = {
  video: { KU: 'Vîdyo', ZZA: 'Vîdeo', CKB: 'ڤیدیۆ', TR: 'Video', EN: 'Video', DE: 'Video', FR: 'Vidéo', IT: 'Video', AR: 'فيديو', FA: 'ویدیو' },
  audio: { KU: 'Deng', ZZA: 'Veng', CKB: 'دەنگ', TR: 'Ses', EN: 'Audio', DE: 'Audio', FR: 'Audio', IT: 'Audio', AR: 'صوت', FA: 'صوت' },
  pdf: { KU: 'PDF / Belge', ZZA: 'PDF / Belge', CKB: 'PDF / بەڵگە', TR: 'PDF / Belge', EN: 'PDF / Document', DE: 'PDF / Dokument', FR: 'PDF / Document', IT: 'PDF / Documento', AR: 'PDF / مستند', FA: 'PDF / سند' },
  image: { KU: 'Wêne / Infografîk', ZZA: 'Dîmen / Înfografîk', CKB: 'وێنە / ئینفۆگرافیک', TR: 'Görsel / İnfografik', EN: 'Image / Infographic', DE: 'Bild / Infografik', FR: 'Image / Infographie', IT: 'Immagine / Infografica', AR: 'صورة / إنفوجرافيك', FA: 'تصویر / اینفوگرافیک' }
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

// Fêrbûnê/malperê: çend nivîsên piçûk ku berê tenê bi Kurmancî bûn.
const EXTRA_UI_TEXT = {
  KU: { open_new_window: 'Di Pencereya Nû de Veke / Daxe', practice_units_title: 'Yekîneyên Rahênanê', clear_btn: 'Paqij Bike' },
  ZZA: { open_new_window: 'Pençereya Neweye de Ake / Bar Ke', practice_units_title: 'Yewîyê Hewldayîşî', clear_btn: 'Pak Ke' },
  CKB: { open_new_window: 'لە پەنجەرەی نوێ بیکەرەوە / دایبگرە', practice_units_title: 'یەکەکانی ڕاهێنان', clear_btn: 'پاککردنەوە' },
  TR: { open_new_window: 'Yeni Pencerede Aç / İndir', practice_units_title: 'Alıştırma Üniteleri', clear_btn: 'Temizle' },
  EN: { open_new_window: 'Open in New Window / Download', practice_units_title: 'Practice Units', clear_btn: 'Clear' },
  DE: { open_new_window: 'In neuem Fenster öffnen / Herunterladen', practice_units_title: 'Übungseinheiten', clear_btn: 'Leeren' },
  FR: { open_new_window: 'Ouvrir dans une nouvelle fenêtre / Télécharger', practice_units_title: "Unités d'exercice", clear_btn: 'Effacer' },
  IT: { open_new_window: 'Apri in una nuova finestra / Scarica', practice_units_title: 'Unità di esercizio', clear_btn: 'Cancella' },
  AR: { open_new_window: 'افتح في نافذة جديدة / تنزيل', practice_units_title: 'وحدات التدريب', clear_btn: 'مسح' },
  FA: { open_new_window: 'باز کردن در پنجره جدید / دانلود', practice_units_title: 'واحدهای تمرین', clear_btn: 'پاک کردن' }
};

const RTL_LANGS = ['CKB', 'AR', 'FA'];

const LANGUAGE_OPTIONS = [
  { code: 'KU', nativeName: 'Kurmancî' },
  { code: 'ZZA', nativeName: 'Kirmanckî (Zazakî)' },
  { code: 'CKB', nativeName: 'Soranî' },
  { code: 'TR', nativeName: 'Türkçe' },
  { code: 'EN', nativeName: 'English' },
  { code: 'DE', nativeName: 'Deutsch' },
  { code: 'FR', nativeName: 'Français' },
  { code: 'IT', nativeName: 'Italiano' },
  { code: 'AR', nativeName: 'العربية' },
  { code: 'FA', nativeName: 'فارسی' }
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
  },
  AR: {
    brand_first: 'Kurdi',
    brand_second: 'Klass',
    nav_site: 'الموقع',
    nav_learn: 'تعلّم / ألعاب',
    nav_ferheng: 'القاموس',
    nav_admin: 'الإدارة',
    hero_badge: 'منصة تعليمية كردية (الكرمانجية)',
    hero_title: 'مواد ودروس وألعاب وقاموس كردي في مكان واحد',
    hero_subtitle:
      'فيديوهات وتسجيلات صوتية وكتب وألعاب تفاعلية وقاموس كلمات للمتعلمين والمعلمين.',
    search_placeholder: 'ابحث عن درس أو مادة أو كتاب...',
    all_categories_label: 'كل الأقسام',
    filter_title: 'التصفية',
    filter_level_all: 'كل المستويات',
    filter_media_all: 'كل أنواع الوسائط',
    reset_filters_btn: 'إعادة ضبط التصفية',
    list_all_title: 'كل المواد',
    list_count_suffix: 'مادة',
    loading_text: 'جارٍ تحميل المواد...',
    empty_title: 'لم يتم العثور على مواد',
    empty_subtitle:
      'لا توجد مواد تطابق التصفية المختارة أو لم تُضف أي مادة بعد.',
    empty_button: 'الذهاب إلى لوحة الإدارة',
    card_guide_badge: 'دليل المعلم',
    meta_level_prefix: 'المستوى:',
    meta_grade_prefix: 'الصف:',
    btn_open_material: 'افتح المادة',
    tab_content: 'المحتوى',
    tab_guide: 'دليل المعلم',
    guide_heading: 'دليل المعلم وملاحظات',
    guide_empty_text: 'لم تُكتب ملاحظات دليل لهذه المادة بعد.',
    guide_download_btn: 'تنزيل دليل المعلم PDF',
    learn_title: 'تعلّم اللغة والألعاب',
    learn_subtitle:
      'تعلّم الحروف والكلمات الكردية من خلال ألعاب المطابقة والحرف الأول والذاكرة والحرف الناقص.',
    learn_xp_label: 'XP',
    learn_streak_suffix: 'أيام متتالية',
    learn_done_badge: 'وحدات مكتملة',
    learn_stage_prefix: 'المرحلة',
    learn_win_title: 'أحسنت! أكملت المرحلة.',
    learn_lose_title: 'نفدت القلوب، حاول مرة أخرى!',
    learn_replay_btn: 'العب مرة أخرى',
    learn_back_units_btn: 'العودة إلى المراحل',
    learn_sentence_placeholder: 'اختر الكلمات لتكوين جملة...',
    learn_check_btn: 'تحقّق',
    learn_next_btn: 'السؤال التالي',
    learn_correct_msg: 'رائع! إجابتك صحيحة.',
    learn_wrong_prefix: 'الإجابة الصحيحة:',
    learn_type_choice: 'اختيار من متعدد',
    learn_type_sentence: 'تكوين جملة',
    learn_type_match: 'مطابقة',
    learn_type_fill: 'املأ الفراغ',
    learn_type_image: 'التعرّف على الصورة',
    mode_match_tab: '1. مطابقة (كلمة + صورة)',
    mode_first_letter_tab: '2. اعثر على الحرف الأول',
    mode_memory_tab: '3. لعبة الذاكرة (حرف - كلمة)',
    mode_missing_letter_tab: '4. أكمل الحرف الناقص',
    first_letter_title: 'لعبة الحرف الأول: بأي حرف تبدأ الكلمة؟',
    first_letter_desc: 'انظر إلى الكلمة أو الصورة واختر الحرف الأول الصحيح.',
    memory_title: 'لعبة الذاكرة: طابق الحرف مع كلمته',
    memory_desc: 'اقلب بطاقتين؛ الحرف وكلمته يكوّنان زوجًا.',
    missing_letter_title: 'لعبة الحرف الناقص: اختر الحرف الناقص وأكمل الكلمة',
    missing_letter_desc: 'املأ الفراغ (_) في الكلمة بالحرف الصحيح.',
    alfabe_game_title: 'لعبة مطابقة الكلمة والصورة (ALFABE)',
    alfabe_game_desc: 'اختر كلمة ثم انقر على الصورة المطابقة لها.',
    alfabe_letters_suffix: 'حرف/كلمة',
    alfabe_prev_btn: 'السابق',
    alfabe_round_prefix: 'الجولة',
    alfabe_next_btn: 'التالي',
    alfabe_words_col: 'الكلمات',
    alfabe_images_col: 'الصور',
    alfabe_match_ok: 'صحيح! تطابقت الكلمة والصورة.',
    alfabe_match_err: 'خطأ! حاول مرة أخرى.',
    alfabe_add_photo_title: 'رفع صورة من الحاسوب',
    alfabe_photo_btn: 'صورة',
    ferheng_search_placeholder: 'اكتب كلمة بالكردية أو التركية أو الإنجليزية...',
    ferheng_search_btn: 'بحث',
    ferheng_empty_text: 'لم يتم العثور على كلمة.',
    pronounce_label: 'النطق',
    favorite_label: 'المفضلة',
    add_favorite_label: 'أضف إلى المفضلة',
    in_favorite_label: 'في المفضلة',
    detail_label: 'التفاصيل',
    admin_login_title: 'دخول الإدارة',
    admin_login_desc: 'أدخل رمز الإدارة',
    admin_login_btn: 'دخول',
    admin_logout_btn: 'خروج',
    admin_add_material_title: 'رفع مادة',
    admin_edit_material_title: 'تعديل المادة',
    admin_field_title: 'عنوان المادة',
    admin_field_category: 'القسم',
    admin_field_media_type: 'نوع الوسائط',
    admin_field_level: 'المستوى',
    admin_field_grade: 'الصف',
    admin_field_description: 'الوصف',
    admin_upload_content_btn: 'رفع فيديو / PDF / شرائح / ملف',
    admin_upload_thumb_btn: 'رفع صورة مصغّرة',
    admin_upload_guide_pdf_btn: 'رفع دليل المعلم PDF',
    admin_save_material_btn: 'حفظ المادة',
    admin_update_material_btn: 'حفظ التغييرات',
    footer_text: 'KurdiKlass — منصة تعليمية كردية'
  },
  FA: {
    brand_first: 'Kurdi',
    brand_second: 'Klass',
    nav_site: 'سایت',
    nav_learn: 'یادگیری / بازی‌ها',
    nav_ferheng: 'فرهنگ لغت',
    nav_admin: 'مدیریت',
    hero_badge: 'سکوی آموزشی کردی (کرمانجی)',
    hero_title: 'مطالب، درس‌ها، بازی‌ها و فرهنگ لغت کردی در یک جا',
    hero_subtitle:
      'ویدیو، صوت، کتاب، بازی‌های تعاملی و فرهنگ لغت برای زبان‌آموزان و معلمان.',
    search_placeholder: 'درس، مطلب یا کتاب را جستجو کنید...',
    all_categories_label: 'همه دسته‌ها',
    filter_title: 'فیلترها',
    filter_level_all: 'همه سطح‌ها',
    filter_media_all: 'همه رسانه‌ها',
    reset_filters_btn: 'پاک کردن فیلترها',
    list_all_title: 'همه مطالب',
    list_count_suffix: 'مطلب',
    loading_text: 'در حال بارگذاری مطالب...',
    empty_title: 'مطلبی پیدا نشد',
    empty_subtitle:
      'هیچ مطلبی با فیلترهای انتخاب‌شده مطابقت ندارد یا هنوز مطلبی اضافه نشده است.',
    empty_button: 'رفتن به پنل مدیریت',
    card_guide_badge: 'راهنمای معلم',
    meta_level_prefix: 'سطح:',
    meta_grade_prefix: 'پایه:',
    btn_open_material: 'باز کردن مطلب',
    tab_content: 'محتوا',
    tab_guide: 'راهنمای معلم',
    guide_heading: 'راهنما و یادداشت‌های معلم',
    guide_empty_text: 'هنوز یادداشت راهنمایی برای این مطلب نوشته نشده است.',
    guide_download_btn: 'دانلود راهنمای معلم PDF',
    learn_title: 'یادگیری زبان و بازی‌ها',
    learn_subtitle:
      'حروف و واژه‌های کردی را با بازی‌های جفت‌کردن، حرف اول، حافظه و حرف جاافتاده یاد بگیرید.',
    learn_xp_label: 'XP',
    learn_streak_suffix: 'روز پیاپی',
    learn_done_badge: 'واحدهای تمام‌شده',
    learn_stage_prefix: 'مرحله',
    learn_win_title: 'آفرین! مرحله را تمام کردی.',
    learn_lose_title: 'قلب‌ها تمام شد، دوباره امتحان کن!',
    learn_replay_btn: 'دوباره بازی کن',
    learn_back_units_btn: 'بازگشت به مرحله‌ها',
    learn_sentence_placeholder: 'برای ساختن جمله واژه‌ها را انتخاب کن...',
    learn_check_btn: 'بررسی',
    learn_next_btn: 'سؤال بعدی',
    learn_correct_msg: 'عالی! پاسخت درست است.',
    learn_wrong_prefix: 'پاسخ درست:',
    learn_type_choice: 'چندگزینه‌ای',
    learn_type_sentence: 'ساختن جمله',
    learn_type_match: 'جفت‌کردن',
    learn_type_fill: 'جای خالی را پر کن',
    learn_type_image: 'شناختن تصویر',
    mode_match_tab: '1. جفت‌کردن (واژه + تصویر)',
    mode_first_letter_tab: '2. حرف اول را پیدا کن',
    mode_memory_tab: '3. بازی حافظه (حرف - واژه)',
    mode_missing_letter_tab: '4. حرف جاافتاده را پر کن',
    first_letter_title: 'بازی حرف اول: واژه با کدام حرف شروع می‌شود؟',
    first_letter_desc: 'به واژه یا تصویر نگاه کن و حرف اول درست را انتخاب کن.',
    memory_title: 'بازی حافظه: حرف را با واژه‌اش جفت کن',
    memory_desc: 'دو کارت را برگردان؛ حرف و واژه‌اش یک جفت می‌سازند.',
    missing_letter_title: 'بازی حرف جاافتاده: حرف جاافتاده را انتخاب کن و واژه را کامل کن',
    missing_letter_desc: 'جای خالی (_) را با حرف درست پر کن.',
    alfabe_game_title: 'بازی جفت‌کردن واژه و تصویر (ALFABE)',
    alfabe_game_desc: 'یک واژه را انتخاب کن و سپس روی تصویر مربوط به آن کلیک کن.',
    alfabe_letters_suffix: 'حرف/واژه',
    alfabe_prev_btn: 'قبلی',
    alfabe_round_prefix: 'دور',
    alfabe_next_btn: 'بعدی',
    alfabe_words_col: 'واژه‌ها',
    alfabe_images_col: 'تصویرها',
    alfabe_match_ok: 'درست است! واژه و تصویر جفت شدند.',
    alfabe_match_err: 'اشتباه است! دوباره امتحان کن.',
    alfabe_add_photo_title: 'بارگذاری تصویر از رایانه',
    alfabe_photo_btn: 'تصویر',
    ferheng_search_placeholder: 'یک واژه به کردی، ترکی یا انگلیسی بنویسید...',
    ferheng_search_btn: 'جستجو',
    ferheng_empty_text: 'واژه‌ای پیدا نشد.',
    pronounce_label: 'تلفظ',
    favorite_label: 'علاقه‌مندی',
    add_favorite_label: 'افزودن به علاقه‌مندی‌ها',
    in_favorite_label: 'در علاقه‌مندی‌ها',
    detail_label: 'جزئیات',
    admin_login_title: 'ورود مدیر',
    admin_login_desc: 'رمز مدیریت را وارد کنید',
    admin_login_btn: 'ورود',
    admin_logout_btn: 'خروج',
    admin_add_material_title: 'بارگذاری مطلب',
    admin_edit_material_title: 'ویرایش مطلب',
    admin_field_title: 'عنوان مطلب',
    admin_field_category: 'دسته',
    admin_field_media_type: 'نوع رسانه',
    admin_field_level: 'سطح',
    admin_field_grade: 'پایه',
    admin_field_description: 'توضیحات',
    admin_upload_content_btn: 'بارگذاری ویدیو / PDF / اسلاید / فایل',
    admin_upload_thumb_btn: 'بارگذاری تصویر کوچک',
    admin_upload_guide_pdf_btn: 'بارگذاری راهنمای معلم PDF',
    admin_save_material_btn: 'ذخیره مطلب',
    admin_update_material_btn: 'ذخیره تغییرات',
    footer_text: 'KurdiKlass — سکوی آموزشی کردی'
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
      EN: 'water'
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
      EN: 'doctor, physician'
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
      EN: 'friend'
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
      EN: 'book'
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
      EN: 'fire'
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
      EN: 'snow'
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
      EN: 'child'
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
      EN: 'language'
    },
    examples_i18n: {
      KU: 'Zimanê Kurdî pir dewlemend e.'
    }
  },
  {
    id: 'b-9',
    word: 'stêrk',
    part_of_speech: 'navdêr',
    meaning_ku: 'Cismê geş ê li esmanê şevê',
    meaning_tr: 'yıldız',
    meaning_en: 'star',
    example_sentence: 'Şeva stêrk li ser çiyayên bilind geş bû.',
    meanings_i18n: {
      KU: 'Cismê geş ê li esmanê şevê',
      TR: 'yıldız',
      EN: 'star',
      DE: 'Stern',
      FR: 'étoile',
      IT: 'stella'
    },
    examples_i18n: {
      KU: 'Şeva stêrk li ser çiyayên bilind geş bû.'
    }
  },
  {
    id: 'b-10',
    word: 'çiya',
    part_of_speech: 'navdêr',
    meaning_ku: 'Bilindahiya mezin a erdê',
    meaning_tr: 'dağ',
    meaning_en: 'mountain',
    example_sentence: 'Çiyayên bilind di zivistanê de bi berf in.',
    meanings_i18n: {
      KU: 'Bilindahiya mezin a erdê',
      TR: 'dağ',
      EN: 'mountain',
      DE: 'Berg',
      FR: 'montagne',
      IT: 'montagna'
    },
    examples_i18n: {
      KU: 'Çiyayên bilind di zivistanê de bi berf in.'
    }
  },
  {
    id: 'b-11',
    word: 'dibistan',
    part_of_speech: 'navdêr',
    meaning_ku: 'Cihê perwerde û fêrbûnê',
    meaning_tr: 'okul',
    meaning_en: 'school',
    example_sentence: 'Zarok her sibeh diçin dibistanê.',
    meanings_i18n: {
      KU: 'Cihê perwerde û fêrbûnê',
      TR: 'okul',
      EN: 'school',
      DE: 'Schule',
      FR: 'école',
      IT: 'scuola'
    },
    examples_i18n: {
      KU: 'Zarok her sibeh diçin dibistanê.'
    }
  },
  {
    id: 'b-12',
    word: 'mamoste',
    part_of_speech: 'navdêr',
    meaning_ku: 'Kesê ku dersê dide û fêr dike',
    meaning_tr: 'öğretmen',
    meaning_en: 'teacher',
    example_sentence: 'Mamoste li polê çîrokek xwend.',
    meanings_i18n: {
      KU: 'Kesê ku dersê dide û fêr dike',
      TR: 'öğretmen',
      EN: 'teacher',
      DE: 'Lehrer/in',
      FR: 'enseignant/e',
      IT: 'insegnante'
    },
    examples_i18n: {
      KU: 'Mamoste li polê çîrokek xwend.'
    }
  },
  {
    id: 'b-13',
    word: 'xwendekar',
    part_of_speech: 'navdêr',
    meaning_ku: 'Kesê ku li dibistanê dixwîne',
    meaning_tr: 'öğrenci',
    meaning_en: 'student',
    example_sentence: 'Xwendekar pirtûkên xwe vekirin.',
    meanings_i18n: {
      KU: 'Kesê ku li dibistanê dixwîne',
      TR: 'öğrenci',
      EN: 'student',
      DE: 'Schüler/in',
      FR: 'élève',
      IT: 'studente'
    },
    examples_i18n: {
      KU: 'Xwendekar pirtûkên xwe vekirin.'
    }
  },
  {
    id: 'b-14',
    word: 'roj',
    part_of_speech: 'navdêr',
    meaning_ku: 'Demjimêrên ronahiyê yên di navbera hilatin û avabûna rojê de',
    meaning_tr: 'gün, güneş',
    meaning_en: 'day, sun',
    example_sentence: 'Îro roj pir geş û germ e.',
    meanings_i18n: {
      KU: 'Demjimêrên ronahiyê yên di navbera hilatin û avabûna rojê de',
      TR: 'gün, güneş',
      EN: 'day, sun',
      DE: 'Tag, Sonne',
      FR: 'jour, soleil',
      IT: 'giorno, sole'
    },
    examples_i18n: {
      KU: 'Îro roj pir geş û germ e.'
    }
  },
  {
    id: 'b-15',
    word: 'şev',
    part_of_speech: 'navdêr',
    meaning_ku: 'Dema tarî ya piştî rojavabûnê',
    meaning_tr: 'gece',
    meaning_en: 'night',
    example_sentence: 'Di şevê de stêrk li ezman tên dîtin.',
    meanings_i18n: {
      KU: 'Dema tarî ya piştî rojavabûnê',
      TR: 'gece',
      EN: 'night',
      DE: 'Nacht',
      FR: 'nuit',
      IT: 'notte'
    },
    examples_i18n: {
      KU: 'Di şevê de stêrk li ezman tên dîtin.'
    }
  },
  {
    id: 'b-16',
    word: 'dar',
    part_of_speech: 'navdêr',
    meaning_ku: 'Riweka mezin a bi qurm û şax',
    meaning_tr: 'ağaç',
    meaning_en: 'tree',
    example_sentence: 'Li hewşa dibistanê gelek dar hene.',
    meanings_i18n: {
      KU: 'Riweka mezin a bi qurm û şax',
      TR: 'ağaç',
      EN: 'tree',
      DE: 'Baum',
      FR: 'arbre',
      IT: 'albero'
    },
    examples_i18n: {
      KU: 'Li hewşa dibistanê gelek dar hene.'
    }
  },
  {
    id: 'b-17',
    word: 'gul',
    part_of_speech: 'navdêr',
    meaning_ku: 'Kulîlka xweşik û bîhnxweş',
    meaning_tr: 'gül, çiçek',
    meaning_en: 'flower, rose',
    example_sentence: 'Gulên sor li baxçeyê vebûn.',
    meanings_i18n: {
      KU: 'Kulîlka xweşik û bîhnxweş',
      TR: 'gül, çiçek',
      EN: 'flower, rose',
      DE: 'Blume, Rose',
      FR: 'fleur, rose',
      IT: 'fiore, rosa'
    },
    examples_i18n: {
      KU: 'Gulên sor li baxçeyê vebûn.'
    }
  },
  {
    id: 'b-18',
    word: 'baran',
    part_of_speech: 'navdêr',
    meaning_ku: 'Dilopên avê yên ku ji ewran tên xwarê',
    meaning_tr: 'yağmur',
    meaning_en: 'rain',
    example_sentence: 'Li gund baraneke nerm dibare.',
    meanings_i18n: {
      KU: 'Dilopên avê yên ku ji ewran tên xwarê',
      TR: 'yağmur',
      EN: 'rain',
      DE: 'Regen',
      FR: 'pluie',
      IT: 'pioggia'
    },
    examples_i18n: {
      KU: 'Li gund baraneke nerm dibare.'
    }
  },
  {
    id: 'b-19',
    word: 'bay',
    part_of_speech: 'navdêr',
    meaning_ku: 'Herikîna hewayê',
    meaning_tr: 'rüzgar',
    meaning_en: 'wind',
    example_sentence: 'Îro bayekî hênik tê.',
    meanings_i18n: {
      KU: 'Herikîna hewayê',
      TR: 'rüzgar',
      EN: 'wind',
      DE: 'Wind',
      FR: 'vent',
      IT: 'vento'
    },
    examples_i18n: {
      KU: 'Îro bayekî hênik tê.'
    }
  },
  {
    id: 'b-20',
    word: 'mal',
    part_of_speech: 'navdêr',
    meaning_ku: 'Cihê jiyan û rûniştinê',
    meaning_tr: 'ev',
    meaning_en: 'house, home',
    example_sentence: 'Em êvarê vedigerin malê.',
    meanings_i18n: {
      KU: 'Cihê jiyan û rûniştinê',
      TR: 'ev',
      EN: 'house, home',
      DE: 'Haus, Zuhause',
      FR: 'maison',
      IT: 'casa'
    },
    examples_i18n: {
      KU: 'Em êvarê vedigerin malê.'
    }
  },
  {
    id: 'b-21',
    word: 'bajar',
    part_of_speech: 'navdêr',
    meaning_ku: 'Niştecîha mezin a qelebalix',
    meaning_tr: 'şehir',
    meaning_en: 'city',
    example_sentence: 'Stenbol bajarekî pir mezin e.',
    meanings_i18n: {
      KU: 'Niştecîha mezin a qelebalix',
      TR: 'şehir',
      EN: 'city',
      DE: 'Stadt',
      FR: 'ville',
      IT: 'città'
    },
    examples_i18n: {
      KU: 'Stenbol bajarekî pir mezin e.'
    }
  },
  {
    id: 'b-22',
    word: 'gund',
    part_of_speech: 'navdêr',
    meaning_ku: 'Niştecîha biçûk a li derveyî bajêr',
    meaning_tr: 'köy',
    meaning_en: 'village',
    example_sentence: 'Zarok li gund di nav xwezayê de dilîzin.',
    meanings_i18n: {
      KU: 'Niştecîha biçûk a li derveyî bajêr',
      TR: 'köy',
      EN: 'village',
      DE: 'Dorf',
      FR: 'village',
      IT: 'villaggio'
    },
    examples_i18n: {
      KU: 'Zarok li gund di nav xwezayê de dilîzin.'
    }
  },
  {
    id: 'b-23',
    word: 'çîrok',
    part_of_speech: 'navdêr',
    meaning_ku: 'Vegotina bûyerekê bi awayekî xeyalî an rast',
    meaning_tr: 'hikaye, öykü',
    meaning_en: 'story',
    example_sentence: 'Dayikê ji zarokan re çîrokek got.',
    meanings_i18n: {
      KU: 'Vegotina bûyerekê bi awayekî xeyalî an rast',
      TR: 'hikaye, öykü',
      EN: 'story',
      DE: 'Geschichte',
      FR: 'histoire',
      IT: 'storia'
    },
    examples_i18n: {
      KU: 'Dayikê ji zarokan re çîrokek got.'
    }
  },
  {
    id: 'b-24',
    word: 'nivîs',
    part_of_speech: 'navdêr',
    meaning_ku: 'Tiştê ku hatiye nivîsandin',
    meaning_tr: 'yazı',
    meaning_en: 'writing, text',
    example_sentence: 'Nivîsa li ser tabloyê pir zelal e.',
    meanings_i18n: {
      KU: 'Tiştê ku hatiye nivîsandin',
      TR: 'yazı',
      EN: 'writing, text',
      DE: 'Text, Schrift',
      FR: 'texte, écrit',
      IT: 'testo, scrittura'
    },
    examples_i18n: {
      KU: 'Nivîsa li ser tabloyê pir zelal e.'
    }
  },
  {
    id: 'b-25',
    word: 'xwendin',
    part_of_speech: 'lêker',
    meaning_ku: 'Têgihiştina nivîsê bi çavan an bi deng',
    meaning_tr: 'okumak',
    meaning_en: 'to read',
    example_sentence: 'Barîn pirtûka nû bi kêfxweşî dixwîne.',
    meanings_i18n: {
      KU: 'Têgihiştina nivîsê bi çavan an bi deng',
      TR: 'okumak',
      EN: 'to read',
      DE: 'lesen',
      FR: 'lire',
      IT: 'leggere'
    },
    examples_i18n: {
      KU: 'Barîn pirtûka nû bi kêfxweşî dixwîne.'
    }
  },
  {
    id: 'b-26',
    word: 'nivîsandin',
    part_of_speech: 'lêker',
    meaning_ku: 'Çêkirina tîp û peyvan bi qelem an klavyeyê',
    meaning_tr: 'yazmak',
    meaning_en: 'to write',
    example_sentence: 'Xwendekar dersa xwe di defterê de dinivîse.',
    meanings_i18n: {
      KU: 'Çêkirina tîp û peyvan bi qelem an klavyeyê',
      TR: 'yazmak',
      EN: 'to write',
      DE: 'schreiben',
      FR: 'écrire',
      IT: 'scrivere'
    },
    examples_i18n: {
      KU: 'Xwendekar dersa xwe di defterê de dinivîse.'
    }
  },
  {
    id: 'b-27',
    word: 'bihîstin',
    part_of_speech: 'lêker',
    meaning_ku: 'Girtina dengan bi rêya guh',
    meaning_tr: 'duymak, işitmek',
    meaning_en: 'to hear',
    example_sentence: 'Min dengê çûkan bihîst.',
    meanings_i18n: {
      KU: 'Girtina dengan bi rêya guh',
      TR: 'duymak, işitmek',
      EN: 'to hear',
      DE: 'hören',
      FR: 'entendre',
      IT: 'sentire'
    },
    examples_i18n: {
      KU: 'Min dengê çûkan bihîst.'
    }
  },
  {
    id: 'b-28',
    word: 'dîtin',
    part_of_speech: 'lêker',
    meaning_ku: 'Têgihiştina dîmenan bi rêya çavan',
    meaning_tr: 'görmek',
    meaning_en: 'to see',
    example_sentence: 'Me li ser çiyê şevê stêrk dîtin.',
    meanings_i18n: {
      KU: 'Têgihiştina dîmenan bi rêya çavan',
      TR: 'görmek',
      EN: 'to see',
      DE: 'sehen',
      FR: 'voir',
      IT: 'vedere'
    },
    examples_i18n: {
      KU: 'Me li ser çiyê şevê stêrk dîtin.'
    }
  },
  {
    id: 'b-29',
    word: 'min',
    part_of_speech: 'cînav',
    meaning_ku: 'Cînavê kesê yekem ê yekjimar',
    meaning_tr: 'ben',
    meaning_en: 'I',
    example_sentence: 'Min pirtûk xwend.',
    meanings_i18n: { KU: 'Cînavê kesê yekem ê yekjimar', TR: 'ben', EN: 'I' },
    examples_i18n: { KU: 'Min pirtûk xwend.' }
  },
  {
    id: 'b-30',
    word: 'tu',
    part_of_speech: 'cînav',
    meaning_ku: 'Cînavê kesê duyem ê yekjimar',
    meaning_tr: 'sen',
    meaning_en: 'you',
    example_sentence: 'Tu çawa yî?',
    meanings_i18n: { KU: 'Cînavê kesê duyem ê yekjimar', TR: 'sen', EN: 'you' },
    examples_i18n: { KU: 'Tu çawa yî?' }
  },
  {
    id: 'b-31',
    word: 'ew',
    part_of_speech: 'cînav',
    meaning_ku: 'Cînavê kesê sêyem ê yekjimar',
    meaning_tr: 'o, şu',
    meaning_en: 'he, she, it',
    example_sentence: 'Ew îro hat.',
    meanings_i18n: { KU: 'Cînavê kesê sêyem ê yekjimar', TR: 'o, şu', EN: 'he, she, it' },
    examples_i18n: { KU: 'Ew îro hat.' }
  },
  {
    id: 'b-32',
    word: 'em',
    part_of_speech: 'cînav',
    meaning_ku: 'Cînavê kesê yekem ê pirjimar',
    meaning_tr: 'biz',
    meaning_en: 'we',
    example_sentence: 'Em bi hev re diçin.',
    meanings_i18n: { KU: 'Cînavê kesê yekem ê pirjimar', TR: 'biz', EN: 'we' },
    examples_i18n: { KU: 'Em bi hev re diçin.' }
  },
  {
    id: 'b-33',
    word: 'hûn',
    part_of_speech: 'cînav',
    meaning_ku: 'Cînavê kesê duyem ê pirjimar',
    meaning_tr: 'siz',
    meaning_en: 'you (plural)',
    example_sentence: 'Hûn bixêr hatin.',
    meanings_i18n: { KU: 'Cînavê kesê duyem ê pirjimar', TR: 'siz', EN: 'you (plural)' },
    examples_i18n: { KU: 'Hûn bixêr hatin.' }
  },
  {
    id: 'b-34',
    word: 'ewan',
    part_of_speech: 'cînav',
    meaning_ku: 'Cînavê kesê sêyem ê pirjimar',
    meaning_tr: 'onlar',
    meaning_en: 'they',
    example_sentence: 'Ewan ders xwend.',
    meanings_i18n: { KU: 'Cînavê kesê sêyem ê pirjimar', TR: 'onlar', EN: 'they' },
    examples_i18n: { KU: 'Ewan ders xwend.' }
  },
  {
    id: 'b-35',
    word: 'malbat',
    part_of_speech: 'navdêr',
    meaning_ku: 'Koma endamên ku bi hev re dijîn',
    meaning_tr: 'aile',
    meaning_en: 'family',
    example_sentence: 'Malbata me li gund dijî.',
    meanings_i18n: { KU: 'Koma endamên ku bi hev re dijîn', TR: 'aile', EN: 'family' },
    examples_i18n: { KU: 'Malbata me li gund dijî.' }
  },
  {
    id: 'b-36',
    word: 'sal',
    part_of_speech: 'navdêr',
    meaning_ku: 'Demjimêra 365 rojan',
    meaning_tr: 'yıl',
    meaning_en: 'year',
    example_sentence: 'Îsal baran gelek barî.',
    meanings_i18n: { KU: 'Demjimêra 365 rojan', TR: 'yıl', EN: 'year' },
    examples_i18n: { KU: 'Îsal baran gelek barî.' }
  },
  {
    id: 'b-37',
    word: 'jin',
    part_of_speech: 'navdêr',
    meaning_ku: 'Mirova mezin a mê',
    meaning_tr: 'kadın',
    meaning_en: 'woman',
    example_sentence: 'Jin li baxçe kar dike.',
    meanings_i18n: { KU: 'Mirova mezin a mê', TR: 'kadın', EN: 'woman' },
    examples_i18n: { KU: 'Jin li baxçe kar dike.' }
  },
  {
    id: 'b-38',
    word: 'mêr',
    part_of_speech: 'navdêr',
    meaning_ku: 'Mirova mezin a nêr',
    meaning_tr: 'erkek, koca',
    meaning_en: 'man, husband',
    example_sentence: 'Mêr li zeviyê xebitî.',
    meanings_i18n: { KU: 'Mirova mezin a nêr', TR: 'erkek, koca', EN: 'man, husband' },
    examples_i18n: { KU: 'Mêr li zeviyê xebitî.' }
  },
  {
    id: 'b-39',
    word: 'kar',
    part_of_speech: 'navdêr',
    meaning_ku: 'Xebat û çalakiya ku tê kirin',
    meaning_tr: 'iş',
    meaning_en: 'work, job',
    example_sentence: 'Karê wî îro zû qediya.',
    meanings_i18n: { KU: 'Xebat û çalakiya ku tê kirin', TR: 'iş', EN: 'work, job' },
    examples_i18n: { KU: 'Karê wî îro zû qediya.' }
  },
  {
    id: 'b-40',
    word: 'welat',
    part_of_speech: 'navdêr',
    meaning_ku: 'Axa ku miletek lê dijî',
    meaning_tr: 'ülke',
    meaning_en: 'country',
    example_sentence: 'Welatê me xweş e.',
    meanings_i18n: { KU: 'Axa ku miletek lê dijî', TR: 'ülke', EN: 'country' },
    examples_i18n: { KU: 'Welatê me xweş e.' }
  },
  {
    id: 'b-41',
    word: 'navçe',
    part_of_speech: 'navdêr',
    meaning_ku: 'Yekîneya îdarî ya biçûktir ji bajêr',
    meaning_tr: 'ilçe',
    meaning_en: 'district',
    example_sentence: 'Ev navçeya me pir aram e.',
    meanings_i18n: { KU: 'Yekîneya îdarî ya biçûktir ji bajêr', TR: 'ilçe', EN: 'district' },
    examples_i18n: { KU: 'Ev navçeya me pir aram e.' }
  },
  {
    id: 'b-42',
    word: 'rê',
    part_of_speech: 'navdêr',
    meaning_ku: 'Riça çûn û hatinê',
    meaning_tr: 'yol',
    meaning_en: 'road, way',
    example_sentence: 'Rêya gund fireh e.',
    meanings_i18n: { KU: 'Riça çûn û hatinê', TR: 'yol', EN: 'road, way' },
    examples_i18n: { KU: 'Rêya gund fireh e.' }
  },
  {
    id: 'b-43',
    word: 'zarokî',
    part_of_speech: 'navdêr',
    meaning_ku: 'Dema zaroktiyê',
    meaning_tr: 'çocukluk',
    meaning_en: 'childhood',
    example_sentence: 'Zarokî xweş e.',
    meanings_i18n: { KU: 'Dema zaroktiyê', TR: 'çocukluk', EN: 'childhood' },
    examples_i18n: { KU: 'Zarokî xweş e.' }
  },
  {
    id: 'b-44',
    word: 'ciwanî',
    part_of_speech: 'navdêr',
    meaning_ku: 'Dema ciwaniyê',
    meaning_tr: 'gençlik',
    meaning_en: 'youth',
    example_sentence: 'Ciwanî hêz û hewes e.',
    meanings_i18n: { KU: 'Dema ciwaniyê', TR: 'gençlik', EN: 'youth' },
    examples_i18n: { KU: 'Ciwanî hêz û hewes e.' }
  },
  {
    id: 'b-45',
    word: 'zanîn',
    part_of_speech: 'lêker',
    meaning_ku: 'Agahî û têgihiştina tiştekî',
    meaning_tr: 'bilmek',
    meaning_en: 'to know',
    example_sentence: 'Ez zimanê Kurdî dizanim.',
    meanings_i18n: { KU: 'Agahî û têgihiştina tiştekî', TR: 'bilmek', EN: 'to know' },
    examples_i18n: { KU: 'Ez zimanê Kurdî dizanim.' }
  },
  {
    id: 'b-46',
    word: 'fikir',
    part_of_speech: 'navdêr',
    meaning_ku: 'Raman û hizra di hiş de',
    meaning_tr: 'fikir',
    meaning_en: 'idea, thought',
    example_sentence: 'Fikra te pir baş e.',
    meanings_i18n: { KU: 'Raman û hizra di hiş de', TR: 'fikir', EN: 'idea, thought' },
    examples_i18n: { KU: 'Fikra te pir baş e.' }
  },
  {
    id: 'b-47',
    word: 'hewce',
    part_of_speech: 'navdêr',
    meaning_ku: 'Pêdivî û hewcedarî',
    meaning_tr: 'ihtiyaç',
    meaning_en: 'need',
    example_sentence: 'Hewceya me bi alîkariyê heye.',
    meanings_i18n: { KU: 'Pêdivî û hewcedarî', TR: 'ihtiyaç', EN: 'need' },
    examples_i18n: { KU: 'Hewceya me bi alîkariyê heye.' }
  },
  {
    id: 'b-48',
    word: 'dil',
    part_of_speech: 'navdêr',
    meaning_ku: 'Endamê lêdana xwînê; cihê hestan',
    meaning_tr: 'kalp',
    meaning_en: 'heart',
    example_sentence: 'Dilê wî pir paqij e.',
    meanings_i18n: { KU: 'Endamê lêdana xwînê; cihê hestan', TR: 'kalp', EN: 'heart' },
    examples_i18n: { KU: 'Dilê wî pir paqij e.' }
  },
  {
    id: 'b-49',
    word: 'dilovan',
    part_of_speech: 'rengdêr',
    meaning_ku: 'Xwedî dilê nerm û hezkirinê',
    meaning_tr: 'sevgi dolu, merhametli',
    meaning_en: 'compassionate, loving',
    example_sentence: 'Dayika dilovan li zarokan dinêre.',
    meanings_i18n: { KU: 'Xwedî dilê nerm û hezkirinê', TR: 'sevgi dolu, merhametli', EN: 'compassionate, loving' },
    examples_i18n: { KU: 'Dayika dilovan li zarokan dinêre.' }
  },
  {
    id: 'b-50',
    word: 'xemgîn',
    part_of_speech: 'rengdêr',
    meaning_ku: 'Bixem û dilşikestî',
    meaning_tr: 'üzgün, mutsuz',
    meaning_en: 'sad, unhappy',
    example_sentence: 'Îro hinekî xemgîn e.',
    meanings_i18n: { KU: 'Bixem û dilşikestî', TR: 'üzgün, mutsuz', EN: 'sad, unhappy' },
    examples_i18n: { KU: 'Îro hinekî xemgîn e.' }
  },
  {
    id: 'b-51',
    word: 'rast',
    part_of_speech: 'rengdêr',
    meaning_ku: 'Li gorî rastiyê; ne çewt',
    meaning_tr: 'doğru',
    meaning_en: 'right, true',
    example_sentence: 'Bersiva te rast e.',
    meanings_i18n: { KU: 'Li gorî rastiyê; ne çewt', TR: 'doğru', EN: 'right, true' },
    examples_i18n: { KU: 'Bersiva te rast e.' }
  },
  {
    id: 'b-52',
    word: 'bûn',
    part_of_speech: 'lêker',
    meaning_ku: 'Pêk hatin an heyî bûn',
    meaning_tr: 'olmak',
    meaning_en: 'to be',
    example_sentence: 'Ew mamoste bû.',
    meanings_i18n: { KU: 'Pêk hatin an heyî bûn', TR: 'olmak', EN: 'to be' },
    examples_i18n: { KU: 'Ew mamoste bû.' }
  },
  {
    id: 'b-53',
    word: 'gotin',
    part_of_speech: 'lêker',
    meaning_ku: 'Bi deng an bi peyvan îfade kirin',
    meaning_tr: 'söylemek',
    meaning_en: 'to say, to tell',
    example_sentence: 'Wî gotinek xweş got.',
    meanings_i18n: { KU: 'Bi deng an bi peyvan îfade kirin', TR: 'söylemek', EN: 'to say, to tell' },
    examples_i18n: { KU: 'Wî gotinek xweş got.' }
  },
  {
    id: 'b-54',
    word: 'kirin',
    part_of_speech: 'lêker',
    meaning_ku: 'Pêk anîn an çêkirin',
    meaning_tr: 'yapmak',
    meaning_en: 'to do, to make',
    example_sentence: 'Me karê xwe kir.',
    meanings_i18n: { KU: 'Pêk anîn an çêkirin', TR: 'yapmak', EN: 'to do, to make' },
    examples_i18n: { KU: 'Me karê xwe kir.' }
  },
  {
    id: 'b-55',
    word: 'derketin',
    part_of_speech: 'lêker',
    meaning_ku: 'Ji hundir ber bi derve çûn',
    meaning_tr: 'çıkmak',
    meaning_en: 'to go out, to exit',
    example_sentence: 'Zarok derketin derve.',
    meanings_i18n: { KU: 'Ji hundir ber bi derve çûn', TR: 'çıkmak', EN: 'to go out, to exit' },
    examples_i18n: { KU: 'Zarok derketin derve.' }
  },
  {
    id: 'b-56',
    word: 'çûn',
    part_of_speech: 'lêker',
    meaning_ku: 'Ji cihê xwe ber bi cihekî din ve rê ketin',
    meaning_tr: 'gitmek',
    meaning_en: 'to go',
    example_sentence: 'Ez diçim dibistanê.',
    meanings_i18n: { KU: 'Ji cihê xwe ber bi cihekî din ve rê ketin', TR: 'gitmek', EN: 'to go' },
    examples_i18n: { KU: 'Ez diçim dibistanê.' }
  },
  {
    id: 'b-57',
    word: 'hatin',
    part_of_speech: 'lêker',
    meaning_ku: 'Ber bi vir ve nêzîk bûn û gihîştin',
    meaning_tr: 'gelmek',
    meaning_en: 'to come',
    example_sentence: 'Mêvan îro hatin.',
    meanings_i18n: { KU: 'Ber bi vir ve nêzîk bûn û gihîştin', TR: 'gelmek', EN: 'to come' },
    examples_i18n: { KU: 'Mêvan îro hatin.' }
  },
  {
    id: 'b-58',
    word: 'xwestin',
    part_of_speech: 'lêker',
    meaning_ku: 'Daxwaz kirin an hez kirin',
    meaning_tr: 'istemek',
    meaning_en: 'to want, to wish',
    example_sentence: 'Min pirtûkek xwest.',
    meanings_i18n: { KU: 'Daxwaz kirin an hez kirin', TR: 'istemek', EN: 'to want, to wish' },
    examples_i18n: { KU: 'Min pirtûkek xwest.' }
  },
  {
    id: 'b-59',
    word: 'hewes',
    part_of_speech: 'navdêr',
    meaning_ku: 'Arzû û meraqa ji bo tiştekî',
    meaning_tr: 'istek, heves',
    meaning_en: 'desire, enthusiasm',
    example_sentence: 'Bi hewes dersê dixwîne.',
    meanings_i18n: { KU: 'Arzû û meraqa ji bo tiştekî', TR: 'istek, heves', EN: 'desire, enthusiasm' },
    examples_i18n: { KU: 'Bi hewes dersê dixwîne.' }
  },
  {
    id: 'b-60',
    word: 'sibê',
    part_of_speech: 'navdêr',
    meaning_ku: 'Dema destpêka rojê piştî şevê',
    meaning_tr: 'sabah',
    meaning_en: 'morning',
    example_sentence: 'Sibê zû şiyar bû.',
    meanings_i18n: { KU: 'Dema destpêka rojê piştî şevê', TR: 'sabah', EN: 'morning' },
    examples_i18n: { KU: 'Sibê zû şiyar bû.' }
  },
  {
    id: 'b-61',
    word: 'havîn',
    part_of_speech: 'navdêr',
    meaning_ku: 'Demsala herî germ a salê',
    meaning_tr: 'yaz',
    meaning_en: 'summer',
    example_sentence: 'Di havînê de hewa germ e.',
    meanings_i18n: { KU: 'Demsala herî germ a salê', TR: 'yaz', EN: 'summer' },
    examples_i18n: { KU: 'Di havînê de hewa germ e.' }
  },
  {
    id: 'b-62',
    word: 'payîz',
    part_of_speech: 'navdêr',
    meaning_ku: 'Demsala weşandina pelan piştî havînê',
    meaning_tr: 'sonbahar',
    meaning_en: 'autumn',
    example_sentence: 'Di payîzê de pel diweşin.',
    meanings_i18n: { KU: 'Demsala weşandina pelan piştî havînê', TR: 'sonbahar', EN: 'autumn' },
    examples_i18n: { KU: 'Di payîzê de pel diweşin.' }
  },
  {
    id: 'b-63',
    word: 'zivistan',
    part_of_speech: 'navdêr',
    meaning_ku: 'Demsala sar û berfîn a salê',
    meaning_tr: 'kış',
    meaning_en: 'winter',
    example_sentence: 'Di zivistanê de berf dibare.',
    meanings_i18n: { KU: 'Demsala sar û berfîn a salê', TR: 'kış', EN: 'winter' },
    examples_i18n: { KU: 'Di zivistanê de berf dibare.' }
  },
  {
    id: 'b-64',
    word: 'çav',
    part_of_speech: 'navdêr',
    meaning_ku: 'Endamê dîtinê',
    meaning_tr: 'göz',
    meaning_en: 'eye',
    example_sentence: 'Çavên wî reş in.',
    meanings_i18n: { KU: 'Endamê dîtinê', TR: 'göz', EN: 'eye' },
    examples_i18n: { KU: 'Çavên wî reş in.' }
  },
  {
    id: 'b-65',
    word: 'stran',
    part_of_speech: 'navdêr',
    meaning_ku: 'Peyvên awazdar ên ku tên gotin an strîn',
    meaning_tr: 'şarkı',
    meaning_en: 'song',
    example_sentence: 'Straneke Kurdî ya xweş got.',
    meanings_i18n: { KU: 'Peyvên awazdar ên ku tên gotin an strîn', TR: 'şarkı', EN: 'song' },
    examples_i18n: { KU: 'Straneke Kurdî ya xweş got.' }
  },
  {
    id: 'b-66',
    word: 'nav',
    part_of_speech: 'navdêr',
    meaning_ku: 'Peyva ku kesek, tiştek an cihek pê tê naskirin',
    meaning_tr: 'isim, ad',
    meaning_en: 'name',
    example_sentence: 'Navê te çi ye?',
    meanings_i18n: { KU: 'Peyva ku kesek, tiştek an cihek pê tê naskirin', TR: 'isim, ad', EN: 'name' },
    examples_i18n: { KU: 'Navê te çi ye?' }
  },
  {
    id: 'b-67',
    word: 'paşî',
    part_of_speech: 'hoker',
    meaning_ku: 'Piştî demekê an tiştekî',
    meaning_tr: 'sonra',
    meaning_en: 'after, later',
    example_sentence: 'Em ê paşî biaxivin.',
    meanings_i18n: { KU: 'Piştî demekê an tiştekî', TR: 'sonra', EN: 'after, later' },
    examples_i18n: { KU: 'Em ê paşî biaxivin.' }
  },
  {
    id: 'b-68',
    word: 'peyv',
    part_of_speech: 'navdêr',
    meaning_ku: 'Yekîneya watedar a zimanî',
    meaning_tr: 'kelime, sözcük',
    meaning_en: 'word',
    example_sentence: 'Peyvên nû fêr bû.',
    meanings_i18n: { KU: 'Yekîneya watedar a zimanî', TR: 'kelime, sözcük', EN: 'word' },
    examples_i18n: { KU: 'Peyvên nû fêr bû.' }
  },
  {
    id: 'b-69',
    word: 'wate',
    part_of_speech: 'navdêr',
    meaning_ku: 'Mena û armanca peyv an hevokekê',
    meaning_tr: 'anlam',
    meaning_en: 'meaning',
    example_sentence: 'Wateya vê peyvê çi ye?',
    meanings_i18n: { KU: 'Mena û armanca peyv an hevokekê', TR: 'anlam', EN: 'meaning' },
    examples_i18n: { KU: 'Wateya vê peyvê çi ye?' }
  },
  {
    id: 'b-70',
    word: 'hêvî',
    part_of_speech: 'navdêr',
    meaning_ku: 'Bendewariya başiyê û paşerojê',
    meaning_tr: 'umut',
    meaning_en: 'hope',
    example_sentence: 'Hêviya me her tim zindî ye.',
    meanings_i18n: { KU: 'Bendewariya başiyê û paşerojê', TR: 'umut', EN: 'hope' },
    examples_i18n: { KU: 'Hêviya me her tim zindî ye.' }
  },
  {
    id: 'b-71',
    word: 'pir',
    part_of_speech: 'hoker',
    meaning_ku: 'Bi rêjeyeke zêde; gelek',
    meaning_tr: 'çok',
    meaning_en: 'very, much, many',
    example_sentence: 'Pir spas dikim.',
    meanings_i18n: { KU: 'Bi rêjeyeke zêde; gelek', TR: 'çok', EN: 'very, much, many' },
    examples_i18n: { KU: 'Pir spas dikim.' }
  },
  {
    id: 'b-72',
    word: 'bişopîn',
    part_of_speech: 'lêker',
    meaning_ku: 'Li pey tiştekî çûn an jî bîr kirin/ji bîr kirin (li gorî bikaranînê)',
    meaning_tr: 'izlemek, takip etmek',
    meaning_en: 'to follow',
    example_sentence: 'Dersê bi baldarî dişopîne.',
    meanings_i18n: { KU: 'Li pey tiştekî çûn an jî bîr kirin/ji bîr kirin (li gorî bikaranînê)', TR: 'izlemek, takip etmek', EN: 'to follow' },
    examples_i18n: { KU: 'Dersê bi baldarî dişopîne.' }
  },
  {
    id: 'b-73',
    word: 'peyda kirin',
    part_of_speech: 'lêker',
    meaning_ku: 'Tiştê winda an hewce dîtin',
    meaning_tr: 'bulmak',
    meaning_en: 'to find',
    example_sentence: 'Pirtûka xwe peyda kir.',
    meanings_i18n: { KU: 'Tiştê winda an hewce dîtin', TR: 'bulmak', EN: 'to find' },
    examples_i18n: { KU: 'Pirtûka xwe peyda kir.' }
  },
  {
    id: 'b-74',
    word: 'hîn',
    part_of_speech: 'hoker',
    meaning_ku: 'Ta vê gavê; hêj',
    meaning_tr: 'henüz, henüz daha',
    meaning_en: 'still, yet',
    example_sentence: 'Hîn nehatiye.',
    meanings_i18n: { KU: 'Ta vê gavê; hêj', TR: 'henüz, henüz daha', EN: 'still, yet' },
    examples_i18n: { KU: 'Hîn nehatiye.' }
  },
  {
    id: 'b-75',
    word: 'heta',
    part_of_speech: 'daçek',
    meaning_ku: 'Ta astek an demekê',
    meaning_tr: 'kadar',
    meaning_en: 'until, up to',
    example_sentence: 'Heta êvarê xebitî.',
    meanings_i18n: { KU: 'Ta astek an demekê', TR: 'kadar', EN: 'until, up to' },
    examples_i18n: { KU: 'Heta êvarê xebitî.' }
  },
  {
    id: 'b-76',
    word: 'her',
    part_of_speech: 'rengdêr',
    meaning_ku: 'Hemû endamên komê bê cudahî',
    meaning_tr: 'her',
    meaning_en: 'every, each',
    example_sentence: 'Her roj dixwîne.',
    meanings_i18n: { KU: 'Hemû endamên komê bê cudahî', TR: 'her', EN: 'every, each' },
    examples_i18n: { KU: 'Her roj dixwîne.' }
  },
  {
    id: 'b-77',
    word: 'wek',
    part_of_speech: 'daçek',
    meaning_ku: 'Bi şêweyê mînak an wekhevî',
    meaning_tr: 'gibi',
    meaning_en: 'like, as',
    example_sentence: 'Wek bira ne.',
    meanings_i18n: { KU: 'Bi şêweyê mînak an wekhevî', TR: 'gibi', EN: 'like, as' },
    examples_i18n: { KU: 'Wek bira ne.' }
  },
  {
    id: 'b-78',
    word: 'bi hev re',
    part_of_speech: 'bêje',
    meaning_ku: 'Bi hevkarî û di heman demê de',
    meaning_tr: 'birlikte',
    meaning_en: 'together',
    example_sentence: 'Em bi hev re lîstin.',
    meanings_i18n: { KU: 'Bi hevkarî û di heman demê de', TR: 'birlikte', EN: 'together' },
    examples_i18n: { KU: 'Em bi hev re lîstin.' }
  },
  {
    id: 'b-79',
    word: 'ji bo',
    part_of_speech: 'daçek',
    meaning_ku: 'Bi armanca an sedema tiştekî',
    meaning_tr: 'için',
    meaning_en: 'for',
    example_sentence: 'Ev pirtûk ji bo te ye.',
    meanings_i18n: { KU: 'Bi armanca an sedema tiştekî', TR: 'için', EN: 'for' },
    examples_i18n: { KU: 'Ev pirtûk ji bo te ye.' }
  },
  {
    id: 'b-80',
    word: 'helbet',
    part_of_speech: 'hoker',
    meaning_ku: 'Bêguman; teqez',
    meaning_tr: 'elbette',
    meaning_en: 'of course, certainly',
    example_sentence: 'Helbet em ê werin.',
    meanings_i18n: { KU: 'Bêguman; teqez', TR: 'elbette', EN: 'of course, certainly' },
    examples_i18n: { KU: 'Helbet em ê werin.' }
  },
  {
    id: 'b-81',
    word: 'hinek',
    part_of_speech: 'rengdêr',
    meaning_ku: 'Bi hejmareke kêm an ne diyar',
    meaning_tr: 'bazı, biraz',
    meaning_en: 'some',
    example_sentence: 'Hinek av vexwar.',
    meanings_i18n: { KU: 'Bi hejmareke kêm an ne diyar', TR: 'bazı, biraz', EN: 'some' },
    examples_i18n: { KU: 'Hinek av vexwar.' }
  },
  {
    id: 'b-82',
    word: 'çi',
    part_of_speech: 'cînav',
    meaning_ku: 'Cînavê pirsê ji bo tiştan',
    meaning_tr: 'ne',
    meaning_en: 'what',
    example_sentence: 'Ev çi ye?',
    meanings_i18n: { KU: 'Cînavê pirsê ji bo tiştan', TR: 'ne', EN: 'what' },
    examples_i18n: { KU: 'Ev çi ye?' }
  },
  {
    id: 'b-83',
    word: 'çawa',
    part_of_speech: 'hoker',
    meaning_ku: 'Bi çi awayî an rewşê',
    meaning_tr: 'nasıl',
    meaning_en: 'how',
    example_sentence: 'Tu çawa yî?',
    meanings_i18n: { KU: 'Bi çi awayî an rewşê', TR: 'nasıl', EN: 'how' },
    examples_i18n: { KU: 'Tu çawa yî?' }
  },
  {
    id: 'b-84',
    word: 'kîjan',
    part_of_speech: 'cînav',
    meaning_ku: 'Cînavê pirsê ji bo hilbijartinê',
    meaning_tr: 'hangi',
    meaning_en: 'which',
    example_sentence: 'Kîjan pirtûk ya te ye?',
    meanings_i18n: { KU: 'Cînavê pirsê ji bo hilbijartinê', TR: 'hangi', EN: 'which' },
    examples_i18n: { KU: 'Kîjan pirtûk ya te ye?' }
  },
  {
    id: 'b-85',
    word: 'çima',
    part_of_speech: 'hoker',
    meaning_ku: 'Bi çi sedemê',
    meaning_tr: 'neden, niçin',
    meaning_en: 'why',
    example_sentence: 'Tu çima nehatî?',
    meanings_i18n: { KU: 'Bi çi sedemê', TR: 'neden, niçin', EN: 'why' },
    examples_i18n: { KU: 'Tu çima nehatî?' }
  },
  {
    id: 'b-86',
    word: 'keç',
    part_of_speech: 'navdêr',
    meaning_ku: 'Zaroka mê an keça ciwan',
    meaning_tr: 'kız',
    meaning_en: 'girl, daughter',
    example_sentence: 'Keça wî li dibistanê ye.',
    meanings_i18n: { KU: 'Zaroka mê an keça ciwan', TR: 'kız', EN: 'girl, daughter' },
    examples_i18n: { KU: 'Keça wî li dibistanê ye.' }
  },
  {
    id: 'b-87',
    word: 'kur',
    part_of_speech: 'navdêr',
    meaning_ku: 'Zarokê nêr an kurê ciwan',
    meaning_tr: 'oğlan, oğul',
    meaning_en: 'boy, son',
    example_sentence: 'Kurê wî pir zîrek e.',
    meanings_i18n: { KU: 'Zarokê nêr an kurê ciwan', TR: 'oğlan, oğul', EN: 'boy, son' },
    examples_i18n: { KU: 'Kurê wî pir zîrek e.' }
  },
  {
    id: 'b-88',
    word: 'jiyan',
    part_of_speech: 'navdêr',
    meaning_ku: 'Hebûn û rewşa jîndarbûnê',
    meaning_tr: 'yaşam, hayat',
    meaning_en: 'life',
    example_sentence: 'Jiyan xweş e.',
    meanings_i18n: { KU: 'Hebûn û rewşa jîndarbûnê', TR: 'yaşam, hayat', EN: 'life' },
    examples_i18n: { KU: 'Jiyan xweş e.' }
  },
  {
    id: 'b-89',
    word: 'aram',
    part_of_speech: 'rengdêr',
    meaning_ku: 'Bêdeng, rehet û aştiyane',
    meaning_tr: 'rahat, sakin',
    meaning_en: 'calm, peaceful',
    example_sentence: 'Şevek aram bû.',
    meanings_i18n: { KU: 'Bêdeng, rehet û aştiyane', TR: 'rahat, sakin', EN: 'calm, peaceful' },
    examples_i18n: { KU: 'Şevek aram bû.' }
  },
  {
    id: 'b-90',
    word: 'baş',
    part_of_speech: 'rengdêr',
    meaning_ku: 'Qenc, baş û li gorî daxwazê',
    meaning_tr: 'iyi',
    meaning_en: 'good',
    example_sentence: 'Ez pir baş im.',
    meanings_i18n: { KU: 'Qenc, baş û li gorî daxwazê', TR: 'iyi', EN: 'good' },
    examples_i18n: { KU: 'Ez pir baş im.' }
  },
  {
    id: 'b-91',
    word: 'evîn',
    part_of_speech: 'navdêr',
    meaning_ku: 'Hezkirina kûr û dilsoz',
    meaning_tr: 'aşk, sevgi',
    meaning_en: 'love',
    example_sentence: 'Evîna zimanê dayikê mezin e.',
    meanings_i18n: { KU: 'Hezkirina kûr û dilsoz', TR: 'aşk, sevgi', EN: 'love' },
    examples_i18n: { KU: 'Evîna zimanê dayikê mezin e.' }
  },
  {
    id: 'b-92',
    word: 'xweş',
    part_of_speech: 'rengdêr',
    meaning_ku: 'Şad, kêfxweş û xweşik',
    meaning_tr: 'mutlu, güzel',
    meaning_en: 'pleasant, happy',
    example_sentence: 'Roja te xweş be.',
    meanings_i18n: { KU: 'Şad, kêfxweş û xweşik', TR: 'mutlu, güzel', EN: 'pleasant, happy' },
    examples_i18n: { KU: 'Roja te xweş be.' }
  },
  {
    id: 'b-93',
    word: 'bav',
    part_of_speech: 'navdêr',
    meaning_ku: 'Mêrê ku zarokek jê re çêbûye',
    meaning_tr: 'baba',
    meaning_en: 'father',
    example_sentence: 'Bavê min li malê ye.',
    meanings_i18n: { KU: 'Mêrê ku zarokek jê re çêbûye', TR: 'baba', EN: 'father' },
    examples_i18n: { KU: 'Bavê min li malê ye.' }
  },
  {
    id: 'b-94',
    word: 'dayik',
    part_of_speech: 'navdêr',
    meaning_ku: 'Jina ku zarokek jê re çêbûye',
    meaning_tr: 'anne',
    meaning_en: 'mother',
    example_sentence: 'Dayika min çîrokê dibêje.',
    meanings_i18n: { KU: 'Jina ku zarokek jê re çêbûye', TR: 'anne', EN: 'mother' },
    examples_i18n: { KU: 'Dayika min çîrokê dibêje.' }
  },
  {
    id: 'b-95',
    word: 'çem',
    part_of_speech: 'navdêr',
    meaning_ku: 'Ava herikbar a mezin',
    meaning_tr: 'nehir, ırmak',
    meaning_en: 'river',
    example_sentence: 'Çem bi xurtî diherike.',
    meanings_i18n: { KU: 'Ava herikbar a mezin', TR: 'nehir, ırmak', EN: 'river' },
    examples_i18n: { KU: 'Çem bi xurtî diherike.' }
  },
  {
    id: 'b-96',
    word: 'saet',
    part_of_speech: 'navdêr',
    meaning_ku: 'Yekîneya demê ya 60 deqîqeyan',
    meaning_tr: 'saat',
    meaning_en: 'hour, clock',
    example_sentence: 'Saet çend e?',
    meanings_i18n: { KU: 'Yekîneya demê ya 60 deqîqeyan', TR: 'saat', EN: 'hour, clock' },
    examples_i18n: { KU: 'Saet çend e?' }
  },
  {
    id: 'b-97',
    word: 'yek',
    part_of_speech: 'hejmar',
    meaning_ku: 'Hejmara 1',
    meaning_tr: 'bir',
    meaning_en: 'one',
    example_sentence: 'Yek pirtûk stand.',
    meanings_i18n: { KU: 'Hejmara 1', TR: 'bir', EN: 'one' },
    examples_i18n: { KU: 'Yek pirtûk stand.' }
  },
  {
    id: 'b-98',
    word: 'du',
    part_of_speech: 'hejmar',
    meaning_ku: 'Hejmara 2',
    meaning_tr: 'iki',
    meaning_en: 'two',
    example_sentence: 'Du bira hene.',
    meanings_i18n: { KU: 'Hejmara 2', TR: 'iki', EN: 'two' },
    examples_i18n: { KU: 'Du bira hene.' }
  },
  {
    id: 'b-99',
    word: 'sê',
    part_of_speech: 'hejmar',
    meaning_ku: 'Hejmara 3',
    meaning_tr: 'üç',
    meaning_en: 'three',
    example_sentence: 'Sê sêv kirîn.',
    meanings_i18n: { KU: 'Hejmara 3', TR: 'üç', EN: 'three' },
    examples_i18n: { KU: 'Sê sêv kirîn.' }
  },
  {
    id: 'b-100',
    word: 'çar',
    part_of_speech: 'hejmar',
    meaning_ku: 'Hejmara 4',
    meaning_tr: 'dört',
    meaning_en: 'four',
    example_sentence: 'Çar demsal hene.',
    meanings_i18n: { KU: 'Hejmara 4', TR: 'dört', EN: 'four' },
    examples_i18n: { KU: 'Çar demsal hene.' }
  },
  {
    id: 'b-101',
    word: 'pênc',
    part_of_speech: 'hejmar',
    meaning_ku: 'Hejmara 5',
    meaning_tr: 'beş',
    meaning_en: 'five',
    example_sentence: 'Pênc tiliyên destî hene.',
    meanings_i18n: { KU: 'Hejmara 5', TR: 'beş', EN: 'five' },
    examples_i18n: { KU: 'Pênc tiliyên destî hene.' }
  },
  {
    id: 'b-102',
    word: 'şeş',
    part_of_speech: 'hejmar',
    meaning_ku: 'Hejmara 6',
    meaning_tr: 'altı',
    meaning_en: 'six',
    example_sentence: 'Şeş roj derbas bûn.',
    meanings_i18n: { KU: 'Hejmara 6', TR: 'altı', EN: 'six' },
    examples_i18n: { KU: 'Şeş roj derbas bûn.' }
  },
  {
    id: 'b-103',
    word: 'heft',
    part_of_speech: 'hejmar',
    meaning_ku: 'Hejmara 7',
    meaning_tr: 'yedi',
    meaning_en: 'seven',
    example_sentence: 'Heft rojên hefteyê hene.',
    meanings_i18n: { KU: 'Hejmara 7', TR: 'yedi', EN: 'seven' },
    examples_i18n: { KU: 'Heft rojên hefteyê hene.' }
  },
  {
    id: 'b-104',
    word: 'heşt',
    part_of_speech: 'hejmar',
    meaning_ku: 'Hejmara 8',
    meaning_tr: 'sekiz',
    meaning_en: 'eight',
    example_sentence: 'Heşt pirtûk li ser maseyê ne.',
    meanings_i18n: { KU: 'Hejmara 8', TR: 'sekiz', EN: 'eight' },
    examples_i18n: { KU: 'Heşt pirtûk li ser maseyê ne.' }
  },
  {
    id: 'b-105',
    word: 'neh',
    part_of_speech: 'hejmar',
    meaning_ku: 'Hejmara 9',
    meaning_tr: 'dokuz',
    meaning_en: 'nine',
    example_sentence: 'Neh xwendekar hatin.',
    meanings_i18n: { KU: 'Hejmara 9', TR: 'dokuz', EN: 'nine' },
    examples_i18n: { KU: 'Neh xwendekar hatin.' }
  },
  {
    id: 'b-106',
    word: 'deh',
    part_of_speech: 'hejmar',
    meaning_ku: 'Hejmara 10',
    meaning_tr: 'on',
    meaning_en: 'ten',
    example_sentence: 'Deh tilî hene.',
    meanings_i18n: { KU: 'Hejmara 10', TR: 'on', EN: 'ten' },
    examples_i18n: { KU: 'Deh tilî hene.' }
  },
  {
    id: 'b-107',
    word: 'bîst',
    part_of_speech: 'hejmar',
    meaning_ku: 'Hejmara 20',
    meaning_tr: 'yirmi',
    meaning_en: 'twenty',
    example_sentence: 'Bîst xwendekar di polê de ne.',
    meanings_i18n: { KU: 'Hejmara 20', TR: 'yirmi', EN: 'twenty' },
    examples_i18n: { KU: 'Bîst xwendekar di polê de ne.' }
  },
  {
    id: 'b-108',
    word: 'sed',
    part_of_speech: 'hejmar',
    meaning_ku: 'Hejmara 100',
    meaning_tr: 'yüz',
    meaning_en: 'hundred',
    example_sentence: 'Sed rûpel xwend.',
    meanings_i18n: { KU: 'Hejmara 100', TR: 'yüz', EN: 'hundred' },
    examples_i18n: { KU: 'Sed rûpel xwend.' }
  },
  {
    id: 'b-109',
    word: 'hezar',
    part_of_speech: 'hejmar',
    meaning_ku: 'Hejmara 1000',
    meaning_tr: 'bin',
    meaning_en: 'thousand',
    example_sentence: 'Hezar sal derbas bûn.',
    meanings_i18n: { KU: 'Hejmara 1000', TR: 'bin', EN: 'thousand' },
    examples_i18n: { KU: 'Hezar sal derbas bûn.' }
  },
  {
    id: 'b-110',
    word: 'spî',
    part_of_speech: 'rengdêr',
    meaning_ku: 'Rengê berf û şîr',
    meaning_tr: 'beyaz',
    meaning_en: 'white',
    example_sentence: 'Berfa spî bariye.',
    meanings_i18n: { KU: 'Rengê berf û şîr', TR: 'beyaz', EN: 'white' },
    examples_i18n: { KU: 'Berfa spî bariye.' }
  },
  {
    id: 'b-111',
    word: 'reş',
    part_of_speech: 'rengdêr',
    meaning_ku: 'Rengê tarîtiyê û komirê',
    meaning_tr: 'kara, siyah',
    meaning_en: 'black',
    example_sentence: 'Porê wî reş e.',
    meanings_i18n: { KU: 'Rengê tarîtiyê û komirê', TR: 'kara, siyah', EN: 'black' },
    examples_i18n: { KU: 'Porê wî reş e.' }
  },
  {
    id: 'b-112',
    word: 'sor',
    part_of_speech: 'rengdêr',
    meaning_ku: 'Rengê xwîn û gulê',
    meaning_tr: 'kırmızı',
    meaning_en: 'red',
    example_sentence: 'Gula sor xweşik e.',
    meanings_i18n: { KU: 'Rengê xwîn û gulê', TR: 'kırmızı', EN: 'red' },
    examples_i18n: { KU: 'Gula sor xweşik e.' }
  },
  {
    id: 'b-113',
    word: 'zer',
    part_of_speech: 'rengdêr',
    meaning_ku: 'Rengê zêr û ronahiya rojê',
    meaning_tr: 'sarı',
    meaning_en: 'yellow',
    example_sentence: 'Kulîlka zer vebû.',
    meanings_i18n: { KU: 'Rengê zêr û ronahiya rojê', TR: 'sarı', EN: 'yellow' },
    examples_i18n: { KU: 'Kulîlka zer vebû.' }
  },
  {
    id: 'b-114',
    word: 'kesk',
    part_of_speech: 'rengdêr',
    meaning_ku: 'Rengê giya û pelên daran',
    meaning_tr: 'yeşil',
    meaning_en: 'green',
    example_sentence: 'Darên kesk li çiyê ne.',
    meanings_i18n: { KU: 'Rengê giya û pelên daran', TR: 'yeşil', EN: 'green' },
    examples_i18n: { KU: 'Darên kesk li çiyê ne.' }
  },
  {
    id: 'b-115',
    word: 'şîn',
    part_of_speech: 'rengdêr',
    meaning_ku: 'Rengê esmanê zelal',
    meaning_tr: 'mavi',
    meaning_en: 'blue',
    example_sentence: 'Ezman îro şîn e.',
    meanings_i18n: { KU: 'Rengê esmanê zelal', TR: 'mavi', EN: 'blue' },
    examples_i18n: { KU: 'Ezman îro şîn e.' }
  },
  {
    id: 'b-116',
    word: 'sêv',
    part_of_speech: 'navdêr',
    meaning_ku: 'Fêkiyekî xwarinê yê şîrîn an tirş',
    meaning_tr: 'elma',
    meaning_en: 'apple',
    example_sentence: 'Sêveke sor xwar.',
    meanings_i18n: { KU: 'Fêkiyekî xwarinê yê şîrîn an tirş', TR: 'elma', EN: 'apple' },
    examples_i18n: { KU: 'Sêveke sor xwar.' }
  },
  {
    id: 'b-117',
    word: 'hirmê',
    part_of_speech: 'navdêr',
    meaning_ku: 'Fêkiyekî şîrîn',
    meaning_tr: 'armut',
    meaning_en: 'pear',
    example_sentence: 'Hirmê tamxweş e.',
    meanings_i18n: { KU: 'Fêkiyekî şîrîn', TR: 'armut', EN: 'pear' },
    examples_i18n: { KU: 'Hirmê tamxweş e.' }
  },
  {
    id: 'b-118',
    word: 'hêjîr',
    part_of_speech: 'navdêr',
    meaning_ku: 'Fêkiyekî havînê',
    meaning_tr: 'incir',
    meaning_en: 'fig',
    example_sentence: 'Hêjîrên gund şîrîn in.',
    meanings_i18n: { KU: 'Fêkiyekî havînê', TR: 'incir', EN: 'fig' },
    examples_i18n: { KU: 'Hêjîrên gund şîrîn in.' }
  },
  {
    id: 'b-119',
    word: 'hinar',
    part_of_speech: 'navdêr',
    meaning_ku: 'Fêkiyekî bi dendikên sor',
    meaning_tr: 'nar',
    meaning_en: 'pomegranate',
    example_sentence: 'Hinarên sor hatin çinîn.',
    meanings_i18n: { KU: 'Fêkiyekî bi dendikên sor', TR: 'nar', EN: 'pomegranate' },
    examples_i18n: { KU: 'Hinarên sor hatin çinîn.' }
  },
  {
    id: 'b-120',
    word: 'tirî',
    part_of_speech: 'navdêr',
    meaning_ku: 'Fêkiyekî bi gûşî',
    meaning_tr: 'üzüm',
    meaning_en: 'grape',
    example_sentence: 'Tirî di rezan de çêbû.',
    meanings_i18n: { KU: 'Fêkiyekî bi gûşî', TR: 'üzüm', EN: 'grape' },
    examples_i18n: { KU: 'Tirî di rezan de çêbû.' }
  },
  {
    id: 'b-121',
    word: 'gûz',
    part_of_speech: 'navdêr',
    meaning_ku: 'Çerezê hişk ê bi qalik',
    meaning_tr: 'ceviz',
    meaning_en: 'walnut',
    example_sentence: 'Dara gûzê li ber avê ye.',
    meanings_i18n: { KU: 'Çerezê hişk ê bi qalik', TR: 'ceviz', EN: 'walnut' },
    examples_i18n: { KU: 'Dara gûzê li ber avê ye.' }
  },
  {
    id: 'b-122',
    word: 'lîmon',
    part_of_speech: 'navdêr',
    meaning_ku: 'Fêkiyekî tirş û zer',
    meaning_tr: 'limon',
    meaning_en: 'lemon',
    example_sentence: 'Lîmon xiste çayê.',
    meanings_i18n: { KU: 'Fêkiyekî tirş û zer', TR: 'limon', EN: 'lemon' },
    examples_i18n: { KU: 'Lîmon xiste çayê.' }
  },
  {
    id: 'b-123',
    word: 'mûz',
    part_of_speech: 'navdêr',
    meaning_ku: 'Fêkiyekî dirêj û zer',
    meaning_tr: 'muz',
    meaning_en: 'banana',
    example_sentence: 'Mûz fêkiyekî bi feyde ye.',
    meanings_i18n: { KU: 'Fêkiyekî dirêj û zer', TR: 'muz', EN: 'banana' },
    examples_i18n: { KU: 'Mûz fêkiyekî bi feyde ye.' }
  },
  {
    id: 'b-124',
    word: 'çivîk',
    part_of_speech: 'navdêr',
    meaning_ku: 'Balindeyê biçûk',
    meaning_tr: 'kuş',
    meaning_en: 'bird',
    example_sentence: 'Çivîk li ser şaxê darê ye.',
    meanings_i18n: { KU: 'Balindeyê biçûk', TR: 'kuş', EN: 'bird' },
    examples_i18n: { KU: 'Çivîk li ser şaxê darê ye.' }
  },
  {
    id: 'b-125',
    word: 'hesp',
    part_of_speech: 'navdêr',
    meaning_ku: 'Heywanê siwarbûnê û barkêşiyê',
    meaning_tr: 'at',
    meaning_en: 'horse',
    example_sentence: 'Hesp li deştê bazda.',
    meanings_i18n: { KU: 'Heywanê siwarbûnê û barkêşiyê', TR: 'at', EN: 'horse' },
    examples_i18n: { KU: 'Hesp li deştê bazda.' }
  },
  {
    id: 'b-126',
    word: 'bizin',
    part_of_speech: 'navdêr',
    meaning_ku: 'Heywanê şîrdêr ê şaxdar',
    meaning_tr: 'keçi',
    meaning_en: 'goat',
    example_sentence: 'Bizin li çiyê diçêre.',
    meanings_i18n: { KU: 'Heywanê şîrdêr ê şaxdar', TR: 'keçi', EN: 'goat' },
    examples_i18n: { KU: 'Bizin li çiyê diçêre.' }
  },
  {
    id: 'b-127',
    word: 'çêlek',
    part_of_speech: 'navdêr',
    meaning_ku: 'Heywanê şîrdêr ê malê',
    meaning_tr: 'inek',
    meaning_en: 'cow',
    example_sentence: 'Çêlek şîr dide.',
    meanings_i18n: { KU: 'Heywanê şîrdêr ê malê', TR: 'inek', EN: 'cow' },
    examples_i18n: { KU: 'Çêlek şîr dide.' }
  },
  {
    id: 'b-128',
    word: 'mirîşk',
    part_of_speech: 'navdêr',
    meaning_ku: 'Balindeyê hêkdar ê malê',
    meaning_tr: 'tavuk',
    meaning_en: 'chicken',
    example_sentence: 'Mirîşk li hewşê ye.',
    meanings_i18n: { KU: 'Balindeyê hêkdar ê malê', TR: 'tavuk', EN: 'chicken' },
    examples_i18n: { KU: 'Mirîşk li hewşê ye.' }
  },
  {
    id: 'b-129',
    word: 'werdek',
    part_of_speech: 'navdêr',
    meaning_ku: 'Balindeyê avê',
    meaning_tr: 'ördek',
    meaning_en: 'duck',
    example_sentence: 'Werdek di avê de avjenî dike.',
    meanings_i18n: { KU: 'Balindeyê avê', TR: 'ördek', EN: 'duck' },
    examples_i18n: { KU: 'Werdek di avê de avjenî dike.' }
  },
  {
    id: 'b-130',
    word: 'qaz',
    part_of_speech: 'navdêr',
    meaning_ku: 'Balindeyê mezin ê avê',
    meaning_tr: 'kaz',
    meaning_en: 'goose',
    example_sentence: 'Qaz ref bi ref difirin.',
    meanings_i18n: { KU: 'Balindeyê mezin ê avê', TR: 'kaz', EN: 'goose' },
    examples_i18n: { KU: 'Qaz ref bi ref difirin.' }
  },
  {
    id: 'b-131',
    word: 'pisîk',
    part_of_speech: 'navdêr',
    meaning_ku: 'Heywanê biçûk ê malê',
    meaning_tr: 'kedi',
    meaning_en: 'cat',
    example_sentence: 'Pisîk li ber sobeyê razaye.',
    meanings_i18n: { KU: 'Heywanê biçûk ê malê', TR: 'kedi', EN: 'cat' },
    examples_i18n: { KU: 'Pisîk li ber sobeyê razaye.' }
  },
  {
    id: 'b-132',
    word: 'kûçik',
    part_of_speech: 'navdêr',
    meaning_ku: 'Heywanê hevalê mirov',
    meaning_tr: 'köpek',
    meaning_en: 'dog',
    example_sentence: 'Kûçik malê diparêze.',
    meanings_i18n: { KU: 'Heywanê hevalê mirov', TR: 'köpek', EN: 'dog' },
    examples_i18n: { KU: 'Kûçik malê diparêze.' }
  },
  {
    id: 'b-133',
    word: 'şêr',
    part_of_speech: 'navdêr',
    meaning_ku: 'Heywanê goştxwer ê bihêz',
    meaning_tr: 'aslan',
    meaning_en: 'lion',
    example_sentence: 'Şêr wek sembola hêzê tê nasîn.',
    meanings_i18n: { KU: 'Heywanê goştxwer ê bihêz', TR: 'aslan', EN: 'lion' },
    examples_i18n: { KU: 'Şêr wek sembola hêzê tê nasîn.' }
  },
  {
    id: 'b-134',
    word: 'rovî',
    part_of_speech: 'navdêr',
    meaning_ku: 'Heywanê kovî yê bi dûvikê stûr',
    meaning_tr: 'tilki',
    meaning_en: 'fox',
    example_sentence: 'Rovî di daristanê de geriya.',
    meanings_i18n: { KU: 'Heywanê kovî yê bi dûvikê stûr', TR: 'tilki', EN: 'fox' },
    examples_i18n: { KU: 'Rovî di daristanê de geriya.' }
  },
  {
    id: 'b-135',
    word: 'hirç',
    part_of_speech: 'navdêr',
    meaning_ku: 'Heywanê mezin ê daristanê',
    meaning_tr: 'ayı',
    meaning_en: 'bear',
    example_sentence: 'Hirç di zivistanê de radize.',
    meanings_i18n: { KU: 'Heywanê mezin ê daristanê', TR: 'ayı', EN: 'bear' },
    examples_i18n: { KU: 'Hirç di zivistanê de radize.' }
  },
  {
    id: 'b-136',
    word: 'masî',
    part_of_speech: 'navdêr',
    meaning_ku: 'Heywanê ku di avê de dijî',
    meaning_tr: 'balık',
    meaning_en: 'fish',
    example_sentence: 'Masî di çem de avjenî dikin.',
    meanings_i18n: { KU: 'Heywanê ku di avê de dijî', TR: 'balık', EN: 'fish' },
    examples_i18n: { KU: 'Masî di çem de avjenî dikin.' }
  },
  {
    id: 'b-137',
    word: 'nan',
    part_of_speech: 'navdêr',
    meaning_ku: 'Xwarina bingehîn a ji ard û avê',
    meaning_tr: 'ekmek',
    meaning_en: 'bread',
    example_sentence: 'Nanê germ li ser sifreyê ye.',
    meanings_i18n: { KU: 'Xwarina bingehîn a ji ard û avê', TR: 'ekmek', EN: 'bread' },
    examples_i18n: { KU: 'Nanê germ li ser sifreyê ye.' }
  },
  {
    id: 'b-138',
    word: 'şîr',
    part_of_speech: 'navdêr',
    meaning_ku: 'Şileya spî û xurekdar',
    meaning_tr: 'süt',
    meaning_en: 'milk',
    example_sentence: 'Zarok her sibeh şîr vedixwe.',
    meanings_i18n: { KU: 'Şileya spî û xurekdar', TR: 'süt', EN: 'milk' },
    examples_i18n: { KU: 'Zarok her sibeh şîr vedixwe.' }
  },
  {
    id: 'b-139',
    word: 'penîr',
    part_of_speech: 'navdêr',
    meaning_ku: 'Berhemê şîrî',
    meaning_tr: 'peynir',
    meaning_en: 'cheese',
    example_sentence: 'Penîrê spî bi nan re tê xwarin.',
    meanings_i18n: { KU: 'Berhemê şîrî', TR: 'peynir', EN: 'cheese' },
    examples_i18n: { KU: 'Penîrê spî bi nan re tê xwarin.' }
  },
  {
    id: 'b-140',
    word: 'hêk',
    part_of_speech: 'navdêr',
    meaning_ku: 'Hêka mirîşkê',
    meaning_tr: 'yumurta',
    meaning_en: 'egg',
    example_sentence: 'Hêk xwarineke bi quwet e.',
    meanings_i18n: { KU: 'Hêka mirîşkê', TR: 'yumurta', EN: 'egg' },
    examples_i18n: { KU: 'Hêk xwarineke bi quwet e.' }
  },
  {
    id: 'b-141',
    word: 'çay',
    part_of_speech: 'navdêr',
    meaning_ku: 'Vexwarina germ a ji pelên çayê',
    meaning_tr: 'çay',
    meaning_en: 'tea',
    example_sentence: 'Çayek germ çêkir.',
    meanings_i18n: { KU: 'Vexwarina germ a ji pelên çayê', TR: 'çay', EN: 'tea' },
    examples_i18n: { KU: 'Çayek germ çêkir.' }
  },
  {
    id: 'b-142',
    word: 'meşîn',
    part_of_speech: 'lêker',
    meaning_ku: 'Bi piyan rê çûn',
    meaning_tr: 'yürümek',
    meaning_en: 'to walk',
    example_sentence: 'Li parkê dimeşin.',
    meanings_i18n: { KU: 'Bi piyan rê çûn', TR: 'yürümek', EN: 'to walk' },
    examples_i18n: { KU: 'Li parkê dimeşin.' }
  },
  {
    id: 'b-143',
    word: 'revîn',
    part_of_speech: 'lêker',
    meaning_ku: 'Bi lez baz dan',
    meaning_tr: 'koşmak',
    meaning_en: 'to run',
    example_sentence: 'Zarok li hewşê direvin.',
    meanings_i18n: { KU: 'Bi lez baz dan', TR: 'koşmak', EN: 'to run' },
    examples_i18n: { KU: 'Zarok li hewşê direvin.' }
  },
  {
    id: 'b-144',
    word: 'kenîn',
    part_of_speech: 'lêker',
    meaning_ku: 'Bi deng an bi rûyê geş kêfxweşiya xwe nîşan dan',
    meaning_tr: 'gülmek',
    meaning_en: 'to laugh',
    example_sentence: 'Bi hev re kenîn.',
    meanings_i18n: { KU: 'Bi deng an bi rûyê geş kêfxweşiya xwe nîşan dan', TR: 'gülmek', EN: 'to laugh' },
    examples_i18n: { KU: 'Bi hev re kenîn.' }
  },
  {
    id: 'b-145',
    word: 'pirsîn',
    part_of_speech: 'lêker',
    meaning_ku: 'Ji bo zanînê pirs kirin',
    meaning_tr: 'sormak',
    meaning_en: 'to ask',
    example_sentence: 'Mamoste pirsek pirsî.',
    meanings_i18n: { KU: 'Ji bo zanînê pirs kirin', TR: 'sormak', EN: 'to ask' },
    examples_i18n: { KU: 'Mamoste pirsek pirsî.' }
  },
  {
    id: 'b-146',
    word: 'gerîn',
    part_of_speech: 'lêker',
    meaning_ku: 'Li vir û wir çûn û lê gerîn',
    meaning_tr: 'gezmek, aramak',
    meaning_en: 'to walk around, to search',
    example_sentence: 'Li bajêr geriyan.',
    meanings_i18n: { KU: 'Li vir û wir çûn û lê gerîn', TR: 'gezmek, aramak', EN: 'to walk around, to search' },
    examples_i18n: { KU: 'Li bajêr geriyan.' }
  },
  {
    id: 'b-147',
    word: 'vekirin',
    part_of_speech: 'lêker',
    meaning_ku: 'Derî, pirtûk an tiştek girtî vekirî kirin',
    meaning_tr: 'açmak',
    meaning_en: 'to open',
    example_sentence: 'Pirtûk vekir.',
    meanings_i18n: { KU: 'Derî, pirtûk an tiştek girtî vekirî kirin', TR: 'açmak', EN: 'to open' },
    examples_i18n: { KU: 'Pirtûk vekir.' }
  },
  {
    id: 'b-148',
    word: 'girîn',
    part_of_speech: 'lêker',
    meaning_ku: 'Ji ber xem an êşê hêsir rijandin',
    meaning_tr: 'ağlamak',
    meaning_en: 'to cry',
    example_sentence: 'Pitik giriya.',
    meanings_i18n: { KU: 'Ji ber xem an êşê hêsir rijandin', TR: 'ağlamak', EN: 'to cry' },
    examples_i18n: { KU: 'Pitik giriya.' }
  },
  {
    id: 'b-149',
    word: 'standin',
    part_of_speech: 'lêker',
    meaning_ku: 'Tiştek girtin an kirîn',
    meaning_tr: 'almak',
    meaning_en: 'to take, to buy',
    example_sentence: 'Pirtûkek stand.',
    meanings_i18n: { KU: 'Tiştek girtin an kirîn', TR: 'almak', EN: 'to take, to buy' },
    examples_i18n: { KU: 'Pirtûkek stand.' }
  },
  {
    id: 'b-150',
    word: 'fehm kirin',
    part_of_speech: 'lêker',
    meaning_ku: 'Têgihiştin',
    meaning_tr: 'anlamak',
    meaning_en: 'to understand',
    example_sentence: 'Ders baş fehm kir.',
    meanings_i18n: { KU: 'Têgihiştin', TR: 'anlamak', EN: 'to understand' },
    examples_i18n: { KU: 'Ders baş fehm kir.' }
  },
  {
    id: 'b-151',
    word: 'vegirtin',
    part_of_speech: 'lêker',
    meaning_ku: 'Çîrok an bûyerek şirove kirin',
    meaning_tr: 'anlatmak',
    meaning_en: 'to tell, to narrate',
    example_sentence: 'Bûyerê vegot.',
    meanings_i18n: { KU: 'Çîrok an bûyerek şirove kirin', TR: 'anlatmak', EN: 'to tell, to narrate' },
    examples_i18n: { KU: 'Bûyerê vegot.' }
  },
  {
    id: 'b-152',
    word: 'qedandin',
    part_of_speech: 'lêker',
    meaning_ku: 'Kar an xwendinekê temam kirin',
    meaning_tr: 'bitirmek',
    meaning_en: 'to finish',
    example_sentence: 'Wî karê xwe qedand.',
    meanings_i18n: { KU: 'Kar an xwendinekê temam kirin', TR: 'bitirmek', EN: 'to finish' },
    examples_i18n: { KU: 'Wî karê xwe qedand.' }
  },
  {
    id: 'b-153',
    word: 'dest pê kirin',
    part_of_speech: 'lêker',
    meaning_ku: 'Bi karekî an pêvajoyekê ve dest kirin',
    meaning_tr: 'başlamak',
    meaning_en: 'to start, to begin',
    example_sentence: 'Ders dest pê kir.',
    meanings_i18n: { KU: 'Bi karekî an pêvajoyekê ve dest kirin', TR: 'başlamak', EN: 'to start, to begin' },
    examples_i18n: { KU: 'Ders dest pê kir.' }
  },
  {
    id: 'b-154',
    word: 'rawestîn',
    part_of_speech: 'lêker',
    meaning_ku: 'Sekinîn û nesekinî/rawestayî man',
    meaning_tr: 'durmak, beklemek',
    meaning_en: 'to stop, to wait',
    example_sentence: 'Li ber derî rawestiyan.',
    meanings_i18n: { KU: 'Sekinîn û nesekinî/rawestayî man', TR: 'durmak, beklemek', EN: 'to stop, to wait' },
    examples_i18n: { KU: 'Li ber derî rawestiyan.' }
  },
  {
    id: 'b-155',
    word: 'xebitîn',
    part_of_speech: 'lêker',
    meaning_ku: 'Kar kirin û hewl dan',
    meaning_tr: 'çalışmak',
    meaning_en: 'to work',
    example_sentence: 'Bi şev û roj xebitî.',
    meanings_i18n: { KU: 'Kar kirin û hewl dan', TR: 'çalışmak', EN: 'to work' },
    examples_i18n: { KU: 'Bi şev û roj xebitî.' }
  },
  {
    id: 'b-156',
    word: 'guherandin',
    part_of_speech: 'lêker',
    meaning_ku: 'Şikl an rewşa tiştekî kirin tiştekî din',
    meaning_tr: 'değiştirmek',
    meaning_en: 'to change',
    example_sentence: 'Cihê xwe guhert.',
    meanings_i18n: { KU: 'Şikl an rewşa tiştekî kirin tiştekî din', TR: 'değiştirmek', EN: 'to change' },
    examples_i18n: { KU: 'Cihê xwe guhert.' }
  },
  {
    id: 'b-157',
    word: 'ceribandin',
    part_of_speech: 'lêker',
    meaning_ku: 'Ji bo ceribandina encamê pêk anîn',
    meaning_tr: 'denemek',
    meaning_en: 'to try, to test',
    example_sentence: 'Rêyeke nû ceriband.',
    meanings_i18n: { KU: 'Ji bo ceribandina encamê pêk anîn', TR: 'denemek', EN: 'to try, to test' },
    examples_i18n: { KU: 'Rêyeke nû ceriband.' }
  },
  {
    id: 'b-158',
    word: 'vêketin',
    part_of_speech: 'lêker',
    meaning_ku: 'Agir, çira an amûrek xistin xebatê',
    meaning_tr: 'yanmak (ışık/ateş)',
    meaning_en: 'to light, to turn on',
    example_sentence: 'Çira vêket.',
    meanings_i18n: { KU: 'Agir, çira an amûrek xistin xebatê', TR: 'yanmak (ışık/ateş)', EN: 'to light, to turn on' },
    examples_i18n: { KU: 'Çira vêket.' }
  },
  {
    id: 'b-159',
    word: 'vagerîn',
    part_of_speech: 'lêker',
    meaning_ku: 'Dîsa hatin cihê berê',
    meaning_tr: 'dönmek',
    meaning_en: 'to return',
    example_sentence: 'Zû vegeriya malê.',
    meanings_i18n: { KU: 'Dîsa hatin cihê berê', TR: 'dönmek', EN: 'to return' },
    examples_i18n: { KU: 'Zû vegeriya malê.' }
  },
  {
    id: 'b-160',
    word: 'fikirîn',
    part_of_speech: 'lêker',
    meaning_ku: 'Li ser tiştekî kûr hizirîn',
    meaning_tr: 'düşünmek',
    meaning_en: 'to think',
    example_sentence: 'Li ser pirsê fikirî.',
    meanings_i18n: { KU: 'Li ser tiştekî kûr hizirîn', TR: 'düşünmek', EN: 'to think' },
    examples_i18n: { KU: 'Li ser pirsê fikirî.' }
  },
  {
    id: 'b-161',
    word: 'şandin',
    part_of_speech: 'lêker',
    meaning_ku: 'Name, peyam an kesek rê kirin',
    meaning_tr: 'göndermek',
    meaning_en: 'to send',
    example_sentence: 'Nameyek şand.',
    meanings_i18n: { KU: 'Name, peyam an kesek rê kirin', TR: 'göndermek', EN: 'to send' },
    examples_i18n: { KU: 'Nameyek şand.' }
  },
  {
    id: 'b-162',
    word: 'nîşan dan',
    part_of_speech: 'lêker',
    meaning_ku: 'Bi tiliyan an bi rêyekê dîtinê hêsan kirin',
    meaning_tr: 'göstermek',
    meaning_en: 'to show',
    example_sentence: 'Rê nîşan da.',
    meanings_i18n: { KU: 'Bi tiliyan an bi rêyekê dîtinê hêsan kirin', TR: 'göstermek', EN: 'to show' },
    examples_i18n: { KU: 'Rê nîşan da.' }
  },
  {
    id: 'b-163',
    word: 'vexwarin',
    part_of_speech: 'lêker',
    meaning_ku: 'Av, çay an şilekê bi dev daqurtandin',
    meaning_tr: 'içmek',
    meaning_en: 'to drink',
    example_sentence: 'Ava sar vexwar.',
    meanings_i18n: { KU: 'Av, çay an şilekê bi dev daqurtandin', TR: 'içmek', EN: 'to drink' },
    examples_i18n: { KU: 'Ava sar vexwar.' }
  },
  {
    id: 'b-164',
    word: 'bawer kirin',
    part_of_speech: 'lêker',
    meaning_ku: 'Rastî û baweriya tiştekî pejirandin',
    meaning_tr: 'inanmak',
    meaning_en: 'to believe',
    example_sentence: 'Ji gotinên wî bawer kir.',
    meanings_i18n: { KU: 'Rastî û baweriya tiştekî pejirandin', TR: 'inanmak', EN: 'to believe' },
    examples_i18n: { KU: 'Ji gotinên wî bawer kir.' }
  }
];

/* ------------------------------------------------------------------ */
/* FERHENG (SÖZLÜK) YARDIMCILARI                                       */
/* ------------------------------------------------------------------ */
const FERHENG_ALPHABET = [
  'A', 'B', 'C', 'Ç', 'D', 'E', 'Ê', 'F', 'G', 'H', 'I', 'Î', 'J', 'K', 'L',
  'M', 'N', 'O', 'P', 'Q', 'R', 'S', 'Ş', 'T', 'U', 'Û', 'V', 'W', 'X', 'Y', 'Z'
];

const FERHENG_POS_LABELS = {
  navdêr: { TR: 'isim', EN: 'noun' },
  lêker: { TR: 'fiil', EN: 'verb' },
  rengdêr: { TR: 'sıfat', EN: 'adjective' },
  hoker: { TR: 'zarf', EN: 'adverb' },
  cînav: { TR: 'zamir', EN: 'pronoun' },
  hejmar: { TR: 'sayı', EN: 'numeral' },
  daçek: { TR: 'edat', EN: 'preposition' },
  girêdek: { TR: 'bağlaç', EN: 'conjunction' },
  baneşan: { TR: 'ünlem', EN: 'interjection' },
  bêje: { TR: 'söz öbeği', EN: 'phrase' }
};

const FERHENG_TEXT = {
  KU: {
    subtitle: 'Li peyvê bigere. Hewce nake tîpên şapkadar binivîsî.',
    all: 'Hemû',
    words: 'peyv',
    allWords: 'Hemû peyv',
    more: 'Zêdetir nîşan bide',
    clear: 'Parzûnan paqij bike',
    loading: 'Ferheng tê barkirin...',
    example: 'Mînak',
    close: 'Bigire',
    loadError: 'Hin peyv nehatin barkirin. Rûpelê nû bike.',
    sectionWords: 'Peyvên Kurmancî',
    sectionMeanings: 'Di wateyê de derbas dibin',
    browse: 'A–Z bigere',
    back: 'Vegere',
    wordOfDay: 'Peyva rojê',
    tryThese: 'Van biceribîne',
    results: 'encam',
    hintLine: 'Bi Kurmancî, Tirkî an Îngilîzî bigere'
  },
  TR: {
    subtitle: 'Kelimeyi ara. Şapkalı harfleri yazmasan da bulunur.',
    all: 'Hepsi',
    words: 'kelime',
    allWords: 'Bütün kelimeler',
    more: 'Daha fazla göster',
    clear: 'Filtreleri temizle',
    loading: 'Sözlük yükleniyor...',
    example: 'Örnek',
    close: 'Kapat',
    loadError: 'Bazı kelimeler yüklenemedi. Sayfayı yenile.',
    sectionWords: 'Kurmancî kelimeler',
    sectionMeanings: 'Anlamında geçenler',
    browse: 'A–Z göz at',
    back: 'Geri dön',
    wordOfDay: 'Günün kelimesi',
    tryThese: 'Şunları dene',
    results: 'sonuç',
    hintLine: 'Kurmancî, Türkçe veya İngilizce ara'
  },
  EN: {
    subtitle: 'Search for a word. You can type without special characters.',
    all: 'All',
    words: 'words',
    allWords: 'All words',
    more: 'Show more',
    clear: 'Clear filters',
    loading: 'Loading dictionary...',
    example: 'Example',
    close: 'Close',
    loadError: 'Some words could not be loaded. Please refresh.',
    sectionWords: 'Kurmanji words',
    sectionMeanings: 'Found in meanings',
    browse: 'Browse A–Z',
    back: 'Back',
    wordOfDay: 'Word of the day',
    tryThese: 'Try these',
    results: 'results',
    hintLine: 'Search in Kurmanji, Turkish or English'
  },
  AR: {
    subtitle: 'ابحث عن كلمة. يمكنك الكتابة بدون الأحرف الخاصة.',
    all: 'الكل',
    words: 'كلمة',
    allWords: 'كل الكلمات',
    more: 'عرض المزيد',
    clear: 'مسح التصفية',
    loading: 'جارٍ تحميل القاموس...',
    example: 'مثال',
    close: 'إغلاق',
    loadError: 'تعذّر تحميل بعض الكلمات. حدّث الصفحة.',
    sectionWords: 'كلمات كرمانجية',
    sectionMeanings: 'وردت في المعاني',
    browse: 'تصفّح A–Z',
    back: 'رجوع',
    wordOfDay: 'كلمة اليوم',
    tryThese: 'جرّب هذه',
    results: 'نتيجة',
    hintLine: 'ابحث بالكرمانجية أو التركية أو الإنجليزية'
  },
  FA: {
    subtitle: 'یک واژه را جستجو کنید. می‌توانید بدون حروف ویژه بنویسید.',
    all: 'همه',
    words: 'واژه',
    allWords: 'همه واژه‌ها',
    more: 'نمایش بیشتر',
    clear: 'پاک کردن فیلترها',
    loading: 'در حال بارگذاری فرهنگ لغت...',
    example: 'نمونه',
    close: 'بستن',
    loadError: 'برخی واژه‌ها بارگذاری نشدند. صفحه را تازه کنید.',
    sectionWords: 'واژه‌های کرمانجی',
    sectionMeanings: 'در معناها آمده',
    browse: 'مرور A–Z',
    back: 'بازگشت',
    wordOfDay: 'واژه روز',
    tryThese: 'این‌ها را امتحان کنید',
    results: 'نتیجه',
    hintLine: 'به کرمانجی، ترکی یا انگلیسی جستجو کنید'
  }
};

function getFerhengText(lang) {
  if (FERHENG_TEXT[lang]) return FERHENG_TEXT[lang];
  if (lang === 'ZZA' || lang === 'CKB') return FERHENG_TEXT.KU;
  return FERHENG_TEXT.EN;
}

function getFerhengPosLabel(pos, lang) {
  const key = String(pos || '').trim().toLowerCase();
  const found = FERHENG_POS_LABELS[key];
  if (found && found[lang]) return found[lang];
  if (found && lang !== 'KU' && lang !== 'ZZA' && lang !== 'CKB') return found.EN;
  return pos || '';
}

// Şapkalı harfleri (ç, ş, ê, î, û, ı...) sadeleştirir: "çiya" ile "ciya" aynı sayılır.
function foldKurdish(text) {
  return String(text || '')
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/ı/g, 'i');
}

function getFerhengLetter(word) {
  const c = String(word || '').trim().charAt(0);
  if (!c) return '#';
  const up = c.toUpperCase();
  return FERHENG_ALPHABET.includes(up) ? up : '#';
}

function normalizeForSearch(text) {
  return foldKurdish(text).replace(/[^a-z0-9]+/g, ' ').trim();
}

// Wikisözlük'ten gelen bozuk işaretlemeyi (<br>, [[ ]], {{ }}) görüntüde temizler.
function cleanFerhengText(text) {
  return String(text || '')
    .replace(/<br\s*\/?>/gi, '; ')
    .replace(/<[^>]+>/g, '')
    .replace(/\[\[([^|\]]+\|)?([^\]]+)\]\]/g, '$2')
    .replace(/\{\{[^}]*\}\}/g, '')
    .replace(/&[a-z]+;/gi, ' ')
    .replace(/([,;])\s*[,;]+/g, '$1')
    .replace(/\s{2,}/g, ' ')
    .replace(/^[;,\s]+|[;,\s]+$/g, '')
    .trim();
}

function makeFerhengSense(entry) {
  return {
    pos: String(entry.part_of_speech || '').trim().toLowerCase(),
    meaning_tr: cleanFerhengText(entry.meaning_tr),
    meaning_en: cleanFerhengText(entry.meaning_en),
    meaning_ku: cleanFerhengText(entry.meaning_ku),
    example_sentence: cleanFerhengText(
      entry.example_sentence || entry.examples_i18n?.KU
    )
  };
}

// Aynı yazılışlı kayıtları tek kelimede birleştirir; farklı anlam/türler "senses" listesine girer.
function mergeFerhengEntries(builtinRows, customRows) {
  const map = new Map();
  const add = (entry, isCustom) => {
    const word = String(entry.word || '').trim();
    if (!word) return;
    const key = word.toLowerCase();
    const sense = makeFerhengSense(entry);
    const hasContent = sense.meaning_tr || sense.meaning_en || sense.meaning_ku;
    let target = map.get(key);
    if (!target) {
      target = { ...entry, word, senses: [], _custom: isCustom };
      map.set(key, target);
    } else if (isCustom && !target._custom) {
      const keepSenses = target.senses;
      target = { ...entry, word, senses: keepSenses, _custom: true };
      map.set(key, target);
    }
    if (!hasContent) return;
    const senseKey = `${sense.pos}|${normalizeForSearch(sense.meaning_tr || sense.meaning_ku)}`;
    const existing = target.senses.find(
      (s) => `${s.pos}|${normalizeForSearch(s.meaning_tr || s.meaning_ku)}` === senseKey
    );
    if (existing) {
      ['meaning_tr', 'meaning_en', 'meaning_ku', 'example_sentence'].forEach((f) => {
        if (!existing[f] && sense[f]) existing[f] = sense[f];
      });
    } else {
      target.senses.push(sense);
    }
  };
  builtinRows.forEach((e) => add(e, false));
  customRows.forEach((e) => add(e, true));
  return Array.from(map.values());
}

function getFerhengSenseMeaning(sense, lang) {
  if (lang === 'TR') return sense.meaning_tr || sense.meaning_ku || sense.meaning_en || '';
  if (lang === 'EN') return sense.meaning_en || sense.meaning_tr || sense.meaning_ku || '';
  if (lang === 'KU' || lang === 'ZZA' || lang === 'CKB') {
    return sense.meaning_tr || sense.meaning_en || sense.meaning_ku || '';
  }
  return sense.meaning_en || sense.meaning_tr || sense.meaning_ku || '';
}

function getFerhengMeaning(item, lang) {
  if (!item) return '';
  const senses = item.senses && item.senses.length ? item.senses : [makeFerhengSense(item)];
  const seen = new Set();
  const parts = [];
  senses.forEach((s) => {
    const m = getFerhengSenseMeaning(s, lang);
    const k = normalizeForSearch(m);
    if (m && !seen.has(k)) {
      seen.add(k);
      parts.push(m);
    }
  });
  return parts.join('; ');
}

function getFerhengPosList(item, lang) {
  const senses = item.senses && item.senses.length ? item.senses : [makeFerhengSense(item)];
  const labels = [];
  senses.forEach((s) => {
    const l = getFerhengPosLabel(s.pos, lang);
    if (l && !labels.includes(l)) labels.push(l);
  });
  return labels.join(' · ');
}

function buildFerhengIndex(entries) {
  return entries.map((item) => {
    const senses = item.senses || [];
    const trs = senses.map((s) => s.meaning_tr).filter(Boolean);
    const ens = senses.map((s) => s.meaning_en).filter(Boolean);
    const glosses = new Set();
    [...trs, ...ens].forEach((t) => {
      String(t)
        .split(/[,;]/)
        .forEach((g) => {
          const n = normalizeForSearch(g);
          if (n) glosses.add(n);
        });
    });
    const glossesRaw = [];
    [...trs, ...ens].forEach((t) => {
      String(t)
        .split(/[,;]/)
        .forEach((g) => {
          const n = g.trim().toLowerCase();
          if (n) glossesRaw.push(n);
        });
    });
    return {
      item,
      wordRaw: String(item.word).toLowerCase(),
      glossesRaw,
      letter: getFerhengLetter(item.word),
      poss: Array.from(new Set(senses.map((s) => s.pos).filter(Boolean))),
      wordNorm: normalizeForSearch(item.word),
      glosses: Array.from(glosses),
      meaningFold: ` ${normalizeForSearch(`${trs.join(' ')} ${ens.join(' ')}`)} `
    };
  });
}

// Sıralama: 0 tam kelime · 1 kelime bu harflerle başlıyor · 2 çok kelimeli ifadede bir parça
// · 3 anlamı tam bu kelime · 4 anlamında tam kelime olarak geçiyor · 5 anlamında bu harflerle başlayan.
// x.5: şapkasız eşleşme (ör. "su" yazınca "şu"), aynı sıranın hemen altında yer alır.
// Kelimenin ya da anlamın ortasında rastgele geçen harfler sonuçlara girmez.
function runFerhengSearch(index, { qn, qraw = '', favSet, pos, letter }) {
  const posCounts = new Map();
  const letterCounts = new Map();
  const bumpPos = (r) => r.poss.forEach((p) => posCounts.set(p, (posCounts.get(p) || 0) + 1));
  const posOk = (r) => pos === 'all' || r.poss.includes(pos);

  if (!qn) {
    const list = [];
    index.forEach((r) => {
      if (favSet && !favSet.has(r.item.word)) return;
      if (letter === 'all' || r.letter === letter) bumpPos(r);
      if (posOk(r)) {
        letterCounts.set(r.letter, (letterCounts.get(r.letter) || 0) + 1);
        if (letter === 'all' || r.letter === letter) list.push(r.item);
      }
    });
    return { qn, heads: [], meanings: [], list, posCounts, letterCounts, total: list.length };
  }

  const heads = [];
  const meanings = [];
  index.forEach((r) => {
    if (favSet && !favSet.has(r.item.word)) return;
    const tier = ferhengTier(r, qn, qraw);
    if (tier < 0) return;
    bumpPos(r);
    if (!posOk(r)) return;
    (tier <= 2 ? heads : meanings).push({ r, tier });
  });
  const byRank = (a, b) => a.tier - b.tier || a.r.wordNorm.length - b.r.wordNorm.length;
  heads.sort(byRank);
  meanings.sort(byRank);
  return {
    qn,
    heads: heads.map((x) => x.r.item),
    meanings: meanings.map((x) => x.r.item),
    list: [],
    posCounts,
    letterCounts,
    total: heads.length + meanings.length
  };
}

function ferhengTier(r, qn, qraw) {
  const needle = ` ${qn}`;
  if (r.wordNorm === qn) return r.wordRaw === qraw ? 0 : 0.5;
  if (r.wordNorm.startsWith(qn)) return r.wordRaw.startsWith(qraw) ? 1 : 1.5;
  if (` ${r.wordNorm}`.includes(needle)) return 2;
  if (r.glosses.includes(qn)) return r.glossesRaw.includes(qraw) ? 3 : 3.5;
  if (r.meaningFold.includes(`${needle} `)) return 4;
  if (qn.length >= 3 && r.meaningFold.includes(needle)) return 5;
  return -1;
}

// ---- Sunucu (Supabase) araması ----
// Sözlüğün tamamı artık tarayıcıya indirilmiyor; arama ve A–Z listesi Supabase
// fonksiyonlarından (ferheng_search, ferheng_browse, ferheng_by_words) geliyor.
// Yerleşik küçük sözlük (BUILTIN_DICTIONARY) sonuçlara eklenmeye devam ediyor.
const FERHENG_SERVER_POS = ['navdêr', 'lêker', 'rengdêr', 'hoker'];

const BUILTIN_ROWS = BUILTIN_DICTIONARY.map(normalizeDictionaryEntry);
const BUILTIN_ROWS_BY_KEY = new Map();
BUILTIN_ROWS.forEach((row) => {
  const k = row.word.toLowerCase();
  if (!k) return;
  if (!BUILTIN_ROWS_BY_KEY.has(k)) BUILTIN_ROWS_BY_KEY.set(k, []);
  BUILTIN_ROWS_BY_KEY.get(k).push(row);
});

function builtinRowsFor(letter, pos) {
  return BUILTIN_ROWS.filter(
    (r) =>
      getFerhengLetter(r.word) === letter &&
      (!pos || String(r.part_of_speech || '').trim().toLowerCase() === pos)
  );
}

// Yerel sıralamayı sunucunun ölçeğine çevirir (0.6 / 0.8 = anlamı tam bu kelime).
const LOCAL_TO_SERVER_TIER = { 0: 0, 0.5: 0.7, 1: 1, 1.5: 1.5, 2: 2, 3: 0.6, 3.5: 0.8, 4: 4, 5: 5 };

function builtinSearchHits(index, qn, qraw, pos) {
  if (!qn) return [];
  const out = [];
  index.forEach((r) => {
    if (pos && pos !== 'all' && !r.poss.includes(pos)) return;
    const t = ferhengTier(r, qn, qraw);
    if (t < 0) return;
    out.push({ key: r.item.word.toLowerCase(), grp: t <= 2 ? 'head' : 'meaning', tier: LOCAL_TO_SERVER_TIER[t] });
  });
  return out;
}

function compareFold(a, b) {
  const fa = foldKurdish(a);
  const fb = foldKurdish(b);
  if (fa !== fb) return fa < fb ? -1 : 1;
  const la = String(a).toLowerCase();
  const lb = String(b).toLowerCase();
  return la < lb ? -1 : la > lb ? 1 : 0;
}

// ferheng_search satırlarını (her anlam ayrı satır) kelime başına birleştirir,
// "kelimeler" ve "anlamında geçenler" diye iki gruba ayırıp sıralar.
function groupServerSearch(rows, hits) {
  const meta = new Map();
  const note = (key, word, grp, tier) => {
    let m = meta.get(key);
    if (!m) {
      m = { head: null, mean: null, len: foldKurdish(word).length, word };
      meta.set(key, m);
    }
    if (grp === 'head') m.head = m.head == null ? tier : Math.min(m.head, tier);
    else m.mean = m.mean == null ? tier : Math.min(m.mean, tier);
  };
  const serverRows = [];
  rows.forEach((row) => {
    const w = String(row.word || '').trim();
    if (!w) return;
    note(w.toLowerCase(), w, row.grp === 'meaning' ? 'meaning' : 'head', Number(row.tier) || 0);
    serverRows.push(normalizeDictionaryEntry(row));
  });
  const builtinRows = [];
  hits.forEach((h) => {
    const bRows = BUILTIN_ROWS_BY_KEY.get(h.key) || [];
    if (!bRows.length) return;
    bRows.forEach((r) => builtinRows.push(r));
    note(h.key, bRows[0].word, h.grp, h.tier);
  });
  const merged = mergeFerhengEntries(builtinRows, serverRows);
  const heads = [];
  const meanings = [];
  merged.forEach((item) => {
    const m = meta.get(item.word.toLowerCase());
    if (!m) return;
    if (m.head != null) heads.push({ item, tier: m.head, len: m.len });
    else meanings.push({ item, tier: m.mean, len: m.len });
  });
  const byRank = (a, b) => a.tier - b.tier || a.len - b.len || compareFold(a.item.word, b.item.word);
  heads.sort(byRank);
  meanings.sort(byRank);
  return { heads: heads.map((x) => x.item), meanings: meanings.map((x) => x.item) };
}

// ferheng_browse sayfalarını birleştirir; yerleşik sözlükteki aynı harfli kelimeleri
// yüklenen aralığa denk geliyorsa araya ekler.
function mergeBrowseRows(serverRows, builtinRows, complete) {
  let lastWord = null;
  serverRows.forEach((r) => {
    if (r.word && (lastWord === null || compareFold(r.word, lastWord) > 0)) lastWord = r.word;
  });
  const extra = builtinRows.filter(
    (r) => complete || (lastWord !== null && compareFold(r.word, lastWord) <= 0)
  );
  const merged = mergeFerhengEntries(extra, serverRows.map(normalizeDictionaryEntry));
  merged.sort((a, b) => compareFold(a.word, b.word));
  return merged;
}

// Aranan harfleri (şapkasız eşleşmeyle) kalın gösterir.
function renderFerhengHighlight(text, qn) {
  const str = String(text || '');
  if (!qn || !str) return str;
  let folded = '';
  const map = [];
  for (let i = 0; i < str.length; i++) {
    const f = foldKurdish(str[i]);
    for (let k = 0; k < f.length; k++) {
      folded += f[k];
      map.push(i);
    }
  }
  const re = new RegExp(`(^|[^a-z0-9])(${qn.replace(/[^a-z0-9 ]/g, '')})`);
  const m = re.exec(folded);
  if (!m) return str;
  const startFolded = m.index + m[1].length;
  const start = map[startFolded];
  const end = map[startFolded + m[2].length - 1] + 1;
  return (
    <>
      {str.slice(0, start)}
      <mark className="bg-sun-200 text-ink rounded px-0.5">{str.slice(start, end)}</mark>
      {str.slice(end)}
    </>
  );
}

let ferhengCollator;
try {
  ferhengCollator = new Intl.Collator('ku', { sensitivity: 'base' });
} catch {
  ferhengCollator = new Intl.Collator('tr', { sensitivity: 'base' });
}

export default function App() {
  const [selectedLang, setSelectedLang] = useState(() => {
    try {
      return localStorage.getItem('kurdiklass_lang') || 'KU';
    } catch {
      return 'KU';
    }
  });

  const [activeView, setActiveView] = useState(() =>
    typeof window === 'undefined' ? 'home' : viewFromPath(window.location.pathname)
  );
  const [menuOpen, setMenuOpen] = useState(false);
  const [pendingAnchor, setPendingAnchor] = useState(null);
  const [materials, setMaterials] = useState([]);
  const [loading, setLoading] = useState(true);
  const [dbError, setDbError] = useState('');

  const [categories, setCategories] = useState(() => normalizeCategoryList(DEFAULT_CATEGORIES));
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
  const [adminEmail, setAdminEmail] = useState('');
  const [adminPassword, setAdminPassword] = useState('');
  const [authLoading, setAuthLoading] = useState(false);
  const [passcodeError, setPasscodeError] = useState('');
  const [isPasswordRecovery, setIsPasswordRecovery] = useState(false);
  const passwordRecoveryRef = useRef(false);
  const [recoveryEmailSent, setRecoveryEmailSent] = useState(false);
  const [newAdminPassword, setNewAdminPassword] = useState('');
  const [confirmAdminPassword, setConfirmAdminPassword] = useState('');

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
      // Guhertoya kevn: bankeya nû ya posterê bi kar bîne, lê wêneyên ku
      // rêveber bi xwe bar kirine ji bo heman peyvan biparêze.
      if (saved) {
        const old = JSON.parse(saved);
        if (Array.isArray(old)) {
          const uploaded = new Map();
          old.forEach((w) => {
            const url = String(w?.image_url || '').trim();
            if (w?.word && /^https?:\/\//i.test(url)) {
              uploaded.set(String(w.word).trim().toLowerCase(), url);
            }
          });
          return ALFABE_DEFAULT_WORDS.map((w) => {
            const url = uploaded.get(w.word.toLowerCase());
            return url ? { ...w, image_url: url } : w;
          });
        }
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
  const [dictPages, setDictPages] = useState(1);
  const [dictBrowse, setDictBrowse] = useState(false);
  const [dictSuggestOpen, setDictSuggestOpen] = useState(false);
  const [dictSuggestIdx, setDictSuggestIdx] = useState(-1);
  const [dictPos, setDictPos] = useState('all');
  const [dictLetter, setDictLetter] = useState('all');
  const [dictLoading, setDictLoading] = useState(false);
  const [dictLoadError, setDictLoadError] = useState(false);
  const [adminDictQuery, setAdminDictQuery] = useState('');
  const dictLoadedRef = useRef(false);
  const [dictOnlyFavorites, setDictOnlyFavorites] = useState(false);
  const [dictTotalWords, setDictTotalWords] = useState(0);
  const [dictLetterCounts, setDictLetterCounts] = useState(() => new Map());
  const [dictRefreshKey, setDictRefreshKey] = useState(0);
  const [dictServer, setDictServer] = useState({ mode: 'idle', heads: [], meanings: [], list: [], total: 0, hasMore: false, moreCount: null });
  const [favDictRows, setFavDictRows] = useState([]);
  const [adminDictRows, setAdminDictRows] = useState([]);
  const dictReqRef = useRef(0);
  const adminReqRef = useRef(0);
  const browseAccRef = useRef(null);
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
  const [editingDictId, setEditingDictId] = useState(null);
  const [editingDictWord, setEditingDictWord] = useState('');
  const [editingDictPos, setEditingDictPos] = useState('navdêr');
  const [editingDictKu, setEditingDictKu] = useState('');
  const [editingDictTr, setEditingDictTr] = useState('');
  const [editingDictEn, setEditingDictEn] = useState('');
  const [editingDictExample, setEditingDictExample] = useState('');

  const ui = useMemo(() => {
    const base = UI_TRANSLATIONS[selectedLang] || UI_TRANSLATIONS.KU;
    const extra = EXTRA_UI_TEXT[selectedLang] || EXTRA_UI_TEXT.KU;
    const overrides = customTranslations[selectedLang] || {};
    return { ...extra, ...base, ...overrides };
  }, [selectedLang, customTranslations]);

  // Nivîsên ku rêveber guherandine ji bo beşên din (sêwirana nû, Ferheng, Rêya Hînbûnê).
  const textVersion = useMemo(() => setOverrideStore(customTranslations), [customTranslations]);

  useEffect(() => {
    let active = true;
    const syncAdminSession = (user) => {
      if (!active || passwordRecoveryRef.current) return;
      setIsAdmin(user?.app_metadata?.role === 'admin');
    };
    supabase.auth.getUser().then(({ data: { user } }) => syncAdminSession(user));
    const { data: { subscription } } = supabase.auth.onAuthStateChange((event, session) => {
      if (event === 'PASSWORD_RECOVERY') {
        // Lock the UI into recovery mode so a late getUser() result cannot
        // switch to the admin dashboard before the new password is saved.
        passwordRecoveryRef.current = true;
        setIsAdmin(false);
        setIsPasswordRecovery(true);
        setActiveView('admin');
        setPasscodeError('');
        return;
      }
      syncAdminSession(session?.user || null);
    });
    return () => {
      active = false;
      subscription.unsubscribe();
    };
  }, []);

  useEffect(() => {
    try {
      localStorage.setItem('kurdiklass_lang', selectedLang);
    } catch {}
    document.documentElement.dir = RTL_LANGS.includes(selectedLang) ? 'rtl' : 'ltr';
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
        .order('sort_order', { ascending: true });

      if (!catErr && Array.isArray(catData) && catData.length > 0) {
        const hiddenSlugs = new Set(['ders', 'ferheng', 'listik']);
        const filteredCats = catData.filter(
          (c) => !hiddenSlugs.has(String(c.slug || '').toLowerCase().trim())
        );
        setCategories(normalizeCategoryList(filteredCats.length > 0 ? filteredCats : DEFAULT_CATEGORIES));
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

  // Sözlük istatistikleri (toplam kelime, harf sayıları) sunucudan gelir.
  const loadDictionaryStats = useCallback(async () => {
    try {
      const [statsRes, lettersRes] = await Promise.all([
        supabase.rpc('ferheng_stats'),
        supabase.rpc('ferheng_letter_counts')
      ]);
      if (!statsRes.error && statsRes.data != null) {
        setDictTotalWords(Number(statsRes.data) || 0);
      }
      if (!lettersRes.error && Array.isArray(lettersRes.data)) {
        const counts = new Map();
        lettersRes.data.forEach((r) => {
          const l = FERHENG_ALPHABET.includes(r.letter) ? r.letter : '#';
          counts.set(l, (counts.get(l) || 0) + (Number(r.words) || 0));
        });
        setDictLetterCounts(counts);
      }
      if (statsRes.error || lettersRes.error) setDictLoadError(true);
    } catch {
      setDictLoadError(true);
    }
  }, []);

  useEffect(() => {
    fetchMaterials();
    fetchSiteConfig();
    fetchExercises();
  }, [fetchMaterials, fetchSiteConfig, fetchExercises]);

  // Sözlük istatistikleri yalnızca Ferheng ya da Admin sayfası açılınca yüklenir.
  useEffect(() => {
    if (activeView !== 'ferheng' && activeView !== 'admin') return;
    const loadKey = dictRefreshKey + 1;
    if (dictLoadedRef.current === loadKey) return;
    dictLoadedRef.current = loadKey;
    loadDictionaryStats();
  }, [activeView, dictRefreshKey, loadDictionaryStats]);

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

  // Yerleşik sözlük: günün kelimesi, oyunlar ve aramada ek sonuç için.
  const allDictionaryWords = useMemo(() => {
    const merged = mergeFerhengEntries(BUILTIN_ROWS, []);
    const rows = merged.map((item) => {
      const idx = FERHENG_ALPHABET.indexOf(getFerhengLetter(item.word));
      return { item, letterIdx: idx === -1 ? 999 : idx };
    });
    rows.sort(
      (a, b) =>
        a.letterIdx - b.letterIdx ||
        ferhengCollator.compare(a.item.word, b.item.word)
    );
    return rows.map((r) => r.item);
  }, []);

  const builtinIndex = useMemo(
    () => buildFerhengIndex(allDictionaryWords),
    [allDictionaryWords]
  );

  const dictQn = normalizeForSearch(dictQuery);
  const dictQraw = String(dictQuery).trim().toLowerCase();
  const dictMode = dictOnlyFavorites
    ? 'fav'
    : dictQn
    ? 'search'
    : dictBrowse || dictPos !== 'all' || dictLetter !== 'all'
    ? 'browse'
    : 'idle';
  // Sunucu "hepsi" listesini harf harf verir; harf seçilmemişse A ile başlar.
  const dictBrowseLetter = dictLetter !== 'all' ? dictLetter : 'A';

  // Arama/göz atma yokken bekleyen istekleri geçersiz say.
  useEffect(() => {
    if (activeView !== 'ferheng' || dictMode === 'idle') {
      dictReqRef.current += 1;
      setDictLoading(false);
    }
  }, [activeView, dictMode]);

  // Arama: yazmayı bırakınca (250 ms) sunucuya sorulur; eski cevaplar request-id ile atılır.
  useEffect(() => {
    if (activeView !== 'ferheng' || dictMode !== 'search') return undefined;
    const reqId = ++dictReqRef.current;
    const headShow = 30 * dictPages;
    const meanShow = 15 * dictPages;
    const pos = dictPos === 'all' ? null : dictPos;
    const q = dictQuery.trim();
    setDictLoading(true);
    const timer = setTimeout(async () => {
      try {
        const { data, error } = await supabase.rpc('ferheng_search', {
          q,
          pos_filter: pos,
          head_limit: Math.min(headShow + 1, 300),
          meaning_limit: Math.min(meanShow + 1, 300)
        });
        if (reqId !== dictReqRef.current) return;
        if (error) throw error;
        const rows = Array.isArray(data) ? data : [];
        const g = groupServerSearch(
          rows,
          builtinSearchHits(builtinIndex, dictQn, dictQraw, dictPos)
        );
        const countWords = (grp) =>
          new Set(
            rows
              .filter((r) => (r.grp === 'meaning') === (grp === 'meaning'))
              .map((r) => String(r.word || '').toLowerCase())
          ).size;
        const hasMore =
          (countWords('head') > headShow && headShow < 300) ||
          (countWords('meaning') > meanShow && meanShow < 300);
        const heads = g.heads.slice(0, headShow);
        const meanings = g.meanings.slice(0, meanShow);
        setDictServer({
          mode: 'search',
          heads,
          meanings,
          list: [],
          total: heads.length + meanings.length,
          hasMore,
          moreCount: null
        });
        setDictLoadError(false);
      } catch {
        if (reqId === dictReqRef.current) setDictLoadError(true);
      } finally {
        if (reqId === dictReqRef.current) setDictLoading(false);
      }
    }, 250);
    return () => clearTimeout(timer);
  }, [activeView, dictMode, dictQuery, dictQn, dictQraw, dictPos, dictPages, dictRefreshKey, builtinIndex]);

  // A–Z göz atma: seçili harfin kelimeleri 100'erli sayfalarla sunucudan gelir.
  useEffect(() => {
    if (activeView !== 'ferheng' || dictMode !== 'browse') return;
    const pos = dictPos === 'all' ? null : dictPos;
    const letter = dictBrowseLetter;
    const key = `${letter}|${pos || ''}|${dictRefreshKey}`;
    const reqId = ++dictReqRef.current;
    const target = 100 * dictPages;
    const prev = browseAccRef.current;
    const acc = prev && prev.key === key ? prev : { key, rows: [], loaded: 0, total: null };

    const show = (a) => {
      const complete = a.total != null && a.loaded >= a.total;
      const list = mergeBrowseRows(a.rows, builtinRowsFor(letter, pos), complete);
      const total = Math.max(a.total || 0, list.length);
      setDictServer({
        mode: 'browse',
        key,
        heads: [],
        meanings: [],
        list,
        total,
        hasMore: !complete,
        moreCount: complete ? 0 : Math.max((a.total || 0) - a.loaded, 0)
      });
    };

    if (acc.loaded >= target || (acc.total != null && acc.loaded >= acc.total)) {
      browseAccRef.current = acc;
      show(acc);
      setDictLoading(false);
      return;
    }

    setDictLoading(true);
    (async () => {
      try {
        let { rows, loaded, total } = acc;
        rows = rows.slice();
        while (loaded < target && (total == null || loaded < total)) {
          const size = Math.min(target - loaded, 300);
          const { data, error } = await supabase.rpc('ferheng_browse', {
            letter_filter: letter,
            pos_filter: pos,
            page_offset: loaded,
            page_size: size
          });
          if (reqId !== dictReqRef.current) return;
          if (error) throw error;
          const page = Array.isArray(data) ? data : [];
          const words = new Set(page.map((r) => String(r.word || '').toLowerCase())).size;
          rows = rows.concat(page);
          loaded += words;
          total = page.length ? Number(page[0].total_words) || loaded : loaded;
          if (words < size) {
            total = loaded;
            break;
          }
        }
        const next = { key, rows, loaded, total };
        browseAccRef.current = next;
        show(next);
        setDictLoadError(false);
      } catch {
        if (reqId === dictReqRef.current) setDictLoadError(true);
      } finally {
        if (reqId === dictReqRef.current) setDictLoading(false);
      }
    })();
  }, [activeView, dictMode, dictBrowseLetter, dictPos, dictPages, dictRefreshKey]);

  // Favoriler: yalnızca favori kelimeler sunucudan istenir, filtreleme tarayıcıda yapılır.
  useEffect(() => {
    if (activeView !== 'ferheng' || dictMode !== 'fav') return;
    const words = favoriteWords.slice(0, 1000);
    if (words.length === 0) {
      setFavDictRows([]);
      return;
    }
    const reqId = ++dictReqRef.current;
    setDictLoading(true);
    supabase
      .rpc('ferheng_by_words', { words })
      .then(({ data, error }) => {
        if (reqId !== dictReqRef.current) return;
        if (error) {
          setDictLoadError(true);
          return;
        }
        setDictLoadError(false);
        setFavDictRows(Array.isArray(data) ? data : []);
      })
      .catch(() => {
        if (reqId === dictReqRef.current) setDictLoadError(true);
      })
      .finally(() => {
        if (reqId === dictReqRef.current) setDictLoading(false);
      });
  }, [activeView, dictMode, favoriteWords, dictRefreshKey]);

  const dictSearch = useMemo(() => {
    const empty = {
      qn: dictQn,
      heads: [],
      meanings: [],
      list: [],
      posCounts: new Map(),
      letterCounts: dictLetterCounts,
      total: 0,
      totalPlus: false,
      hasMore: false,
      moreCount: 0
    };
    const serverPos = new Map(FERHENG_SERVER_POS.map((p) => [p, null]));

    if (dictMode === 'fav') {
      const favSet = new Set(favoriteWords);
      const favKeys = new Set(favoriteWords.map((w) => String(w).toLowerCase()));
      const builtinFav = BUILTIN_ROWS.filter((r) => favKeys.has(r.word.toLowerCase()));
      const merged = mergeFerhengEntries(
        builtinFav,
        favDictRows.map(normalizeDictionaryEntry)
      ).filter((item) => favSet.has(item.word) || favKeys.has(item.word.toLowerCase()));
      merged.sort(
        (a, b) =>
          FERHENG_ALPHABET.indexOf(getFerhengLetter(a.word)) -
            FERHENG_ALPHABET.indexOf(getFerhengLetter(b.word)) ||
          ferhengCollator.compare(a.word, b.word)
      );
      const r = runFerhengSearch(buildFerhengIndex(merged), {
        qn: dictQn,
        qraw: dictQraw,
        favSet: null,
        pos: dictPos,
        letter: dictLetter
      });
      const heads = r.heads.slice(0, 30 * dictPages);
      const meanings = r.meanings.slice(0, 15 * dictPages);
      const list = r.list.slice(0, 100 * dictPages);
      const moreCount = dictQn
        ? r.heads.length - heads.length + (r.meanings.length - meanings.length)
        : r.list.length - list.length;
      return {
        ...empty,
        heads,
        meanings,
        list,
        posCounts: r.posCounts,
        letterCounts: r.letterCounts,
        total: r.total,
        hasMore: moreCount > 0,
        moreCount
      };
    }

    if (dictMode === 'search' || dictMode === 'browse') {
      const base = { ...empty, posCounts: serverPos };
      if (dictServer.mode !== dictMode) return base;
      return {
        ...base,
        heads: dictServer.heads,
        meanings: dictServer.meanings,
        list: dictServer.list,
        total: dictServer.total,
        totalPlus: dictMode === 'search' && dictServer.hasMore,
        hasMore: dictServer.hasMore,
        moreCount: dictServer.moreCount
      };
    }

    return empty;
  }, [dictMode, dictQn, dictQraw, dictServer, dictLetterCounts, favoriteWords, favDictRows, dictPos, dictLetter, dictPages]);

  const dictSuggestions = useMemo(
    () =>
      dictSearch.qn
        ? [...dictSearch.heads.slice(0, 6), ...dictSearch.meanings.slice(0, 6)].slice(0, 8)
        : [],
    [dictSearch]
  );

  const wordOfTheDay = useMemo(() => {
    const pool = allDictionaryWords.filter(
      (w) =>
        w.word.length <= 12 &&
        w.senses &&
        w.senses.some((s) => s.example_sentence && s.meaning_tr)
    );
    if (pool.length === 0) return null;
    const day = Math.floor(Date.now() / 86400000);
    return pool[(day * 7919) % pool.length];
  }, [allDictionaryWords]);

  // ---- Sêwirana nû: beş, navnîşan û Destpêk ----
  const siteText = useMemo(
    () => withOverrides(getSiteText(selectedLang), selectedLang, 'site.'),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [selectedLang, textVersion]
  );

  // ---- Rêveber: guherandina hemû nivîsan ----
  const alfabeWordsShown = useMemo(
    () =>
      alfabeWords.map((w) => {
        const v = w && w.id ? getOverrideAll(`alfabe.${w.id}.word`) : undefined;
        return v ? { ...w, word: v } : w;
      }),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [alfabeWords, textVersion]
  );
  const textCatalog = useMemo(
    () =>
      buildTextCatalog({
        langs: LANGUAGE_OPTIONS.map((l) => l.code),
        ui: { base: UI_TRANSLATIONS, extra: EXTRA_UI_TEXT, labels: UI_FIELD_LABELS },
        ferheng: { keys: Object.keys(FERHENG_TEXT.KU || {}), get: getFerhengText },
        alfabeWords: ALFABE_DEFAULT_WORDS
      }),
    []
  );
  const textCatalogIndex = useMemo(() => new Map(textCatalog.map((e) => [e.id, e])), [textCatalog]);
  const [textEditMode, setTextEditMode] = useState(false);
  useEffect(() => {
    if (!isAdmin) setTextEditMode(false);
  }, [isAdmin]);

  const removeLocalText = (lang, key) =>
    setCustomTranslations((prev) => {
      const next = { ...prev, [lang]: { ...(prev[lang] || {}) } };
      delete next[lang][key];
      return next;
    });

  const handleResetSiteText = async (lang, key) => {
    const { error } = await supabase.from('site_translations').delete().eq('lang', lang).eq('field_key', key);
    if (error) throw error;
    removeLocalText(lang, key);
  };

  const handleSaveSiteText = async (lang, key, value, def) => {
    const next = String(value ?? '');
    if (next === String(def ?? '')) {
      await handleResetSiteText(lang, key);
      return;
    }
    const { data, error } = await supabase
      .from('site_translations')
      .upsert([{ lang, field_key: key, field_value: next, updated_at: new Date().toISOString() }], {
        onConflict: 'lang,field_key'
      })
      .select('field_key');
    if (error) throw error;
    if (!data || data.length === 0) throw new Error('Destûra tomarkirinê tune. Dîsa wek rêveber têkeve.');
    setCustomTranslations((prev) => ({ ...prev, [lang]: { ...(prev[lang] || {}), [key]: next } }));
  };

  const navigateTo = useCallback((view, anchor = null) => {
    setActiveView(view);
    setActiveMaterial(null);
    setMenuOpen(false);
    setPendingAnchor(anchor);
    if (!anchor && typeof window !== 'undefined') window.scrollTo(0, 0);
  }, []);

  // Navnîşana rûpelê bi beşê re li hev tîne.
  useEffect(() => {
    const path = VIEW_PATHS[activeView] || '/';
    if (window.location.pathname !== path) {
      window.history.pushState({ view: activeView }, '', path);
    }
    const label = siteText[`nav_${activeView}`] || (activeView === 'admin' ? siteText.admin : '');
    document.title = activeView === 'home' || !label ? 'KurdiKlass | Kurdî hîn bibe' : `${label} · KurdiKlass`;
  }, [activeView, siteText]);

  useEffect(() => {
    const onPop = () => {
      setActiveView(viewFromPath(window.location.pathname));
      setActiveMaterial(null);
      setMenuOpen(false);
    };
    window.addEventListener('popstate', onPop);
    return () => window.removeEventListener('popstate', onPop);
  }, []);

  // Piştî guhertina beşê, here cihê xwestî (mînak: lîstika Alfabeyê).
  useEffect(() => {
    if (!pendingAnchor) return undefined;
    const timer = setTimeout(() => {
      const el = document.getElementById(pendingAnchor);
      if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
      setPendingAnchor(null);
    }, 80);
    return () => clearTimeout(timer);
  }, [pendingAnchor, activeView]);

  const homeLessonsDone = useMemo(
    () => (activeView === 'home' ? loadProgress().done || {} : {}),
    [activeView]
  );
  // Li Destpêkê yekîneya ku xwendekar niha tê de ye (ya yekem a neqedandî).
  const homeUnitIndex = useMemo(() => {
    const idx = LEARN_PATH_UNITS.findIndex((u) =>
      u.lessons.some((l) => !homeLessonsDone[l.id])
    );
    return idx === -1 ? 0 : idx;
  }, [homeLessonsDone]);
  const homeUnit = useMemo(
    () =>
      LEARN_PATH_UNITS[homeUnitIndex]
        ? localizeUnit(LEARN_PATH_UNITS[homeUnitIndex], selectedLang)
        : null,
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [selectedLang, textVersion, homeUnitIndex]
  );

  const homeWordOfDay = useMemo(() => {
    if (!wordOfTheDay) return null;
    const sense = (wordOfTheDay.senses || []).find((x) => x.example_sentence) || {};
    const meaning = getFerhengMeaning(wordOfTheDay, selectedLang).split(';')[0].trim();
    return {
      word: wordOfTheDay.word,
      pos: getFerhengPosLabel(wordOfTheDay.part_of_speech, selectedLang),
      meaning,
      example: sense.example_sentence || ''
    };
  }, [wordOfTheDay, selectedLang]);

  const guideMaterialsCount = useMemo(
    () => materials.filter((m) => m.teacher_guide || m.guide_pdf_url).length,
    [materials]
  );
  const ebookMaterials = useMemo(
    () =>
      materials.filter((m) => {
        const c = String(m.category || '').toLowerCase();
        return c === 'pirtuk' || c === 'pirtûk';
      }),
    [materials]
  );
  const categoryLabelBySlug = useCallback(
    (slug) => getCategoryDisplayName({ slug, name: slug }),
    [getCategoryDisplayName]
  );

  useEffect(() => {
    setDictPages(1);
  }, [dictQuery, dictOnlyFavorites, dictPos, dictLetter]);

  useEffect(() => {
    setDictSuggestIdx(-1);
  }, [dictQuery]);

  // Admin listesi de sunucu aramasını kullanır (ilk 200 sonuç).
  useEffect(() => {
    if (activeView !== 'admin') return undefined;
    const reqId = ++adminReqRef.current;
    const q = adminDictQuery.trim();
    const qn = normalizeForSearch(q);
    const timer = setTimeout(async () => {
      try {
        let items;
        if (!qn) {
          const { data, error } = await supabase.rpc('ferheng_browse', {
            letter_filter: 'A',
            pos_filter: null,
            page_offset: 0,
            page_size: 200
          });
          if (error) throw error;
          items = mergeBrowseRows(Array.isArray(data) ? data : [], builtinRowsFor('A', null), false);
        } else {
          const { data, error } = await supabase.rpc('ferheng_search', {
            q,
            pos_filter: null,
            head_limit: 150,
            meaning_limit: 60
          });
          if (error) throw error;
          const g = groupServerSearch(
            Array.isArray(data) ? data : [],
            builtinSearchHits(builtinIndex, qn, q.toLowerCase(), 'all')
          );
          items = [...g.heads, ...g.meanings];
        }
        if (reqId !== adminReqRef.current) return;
        setAdminDictRows(items.slice(0, 200));
      } catch (err) {
        if (reqId !== adminReqRef.current) return;
        setDictMsg('Lîsteya ferhengê nehat barkirin: ' + (err?.message || 'Xeletiya nediyar'));
      }
    }, qn ? 300 : 0);
    return () => clearTimeout(timer);
  }, [activeView, adminDictQuery, dictRefreshKey, builtinIndex]);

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

  const handleSaveAllTextBatch = async () => {
    setAllTextSaving(true);
    setAllTextMsg('');
    try {
      const rows = allUiKeys.map((key) => ({
        lang: allTextLang,
        field_key: key,
        field_value: String(allTextDrafts[key] ?? '')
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
      setAllTextMsg(
        `Hemû nivîsên ${allTextLang} (${rows.length} qad) bi serkeftî hatin tomarkirin.`
      );
    } catch (err) {
      setAllTextMsg(
        'Xeletiya tomarkirina komî: ' + (err?.message || 'Xeletiya nediyar')
      );
    } finally {
      setAllTextSaving(false);
    }
  };

  const handleStartEditUnitTitle = (unitName) => {
    setEditingUnitTitleKey(unitName);
    setEditingUnitTitleVal(unitName);
  };

  const handleSaveUnitTitle = async (oldUnitName) => {
    const nextTitle = editingUnitTitleVal.trim();
    if (!nextTitle) return;
    try {
      const { error } = await supabase
        .from('kurmanci_exercises')
        .update({ unit_title: nextTitle })
        .eq('unit_title', oldUnitName);
      if (error) throw error;
      setEditingUnitTitleKey('');
      setEditingUnitTitleVal('');
      if (selectedUnit === oldUnitName) setSelectedUnit(nextTitle);
      await fetchExercises();
      setExMsg(`Navê yekîneyê bû "${nextTitle}".`);
    } catch (err) {
      setExMsg(
        'Navê yekîneyê nehat guherandin: ' + (err?.message || 'Xeletiya nediyar')
      );
    }
  };

  const handleStartEditDictEntry = (item) => {
    setEditingDictKey(item.word);
    setEditingDictId(
      item.id && !String(item.id).startsWith('b-') ? item.id : null
    );
    setEditingDictWord(item.word);
    setEditingDictPos(item.part_of_speech || 'navdêr');
    setEditingDictKu(item.meaning_ku || item.meanings_i18n?.KU || '');
    setEditingDictTr(item.meaning_tr || item.meanings_i18n?.TR || '');
    setEditingDictEn(item.meaning_en || item.meanings_i18n?.EN || '');
    setEditingDictExample(
      item.example_sentence || item.examples_i18n?.KU || ''
    );
  };

  const handleSaveEditedDictEntry = async (e) => {
    e.preventDefault();
    const cleanWord = editingDictWord.trim();
    if (!cleanWord) return;

    const payload = {
      word: cleanWord,
      part_of_speech: editingDictPos.trim() || 'navdêr',
      meaning_ku: editingDictKu.trim(),
      meaning_tr: editingDictTr.trim(),
      meaning_en: editingDictEn.trim(),
      example_sentence: editingDictExample.trim(),
      meanings_i18n: {
        KU: editingDictKu.trim(),
        TR: editingDictTr.trim(),
        EN: editingDictEn.trim()
      },
      examples_i18n: {
        KU: editingDictExample.trim()
      }
    };

    try {
      if (editingDictId) {
        const { error } = await supabase
          .from('dictionary')
          .update(payload)
          .eq('id', editingDictId);
        if (error) throw error;
      } else {
        const { error } = await supabase
          .from('dictionary')
          .insert([payload]);
        if (error) throw error;
      }
      setDictRefreshKey((k) => k + 1);
      setEditingDictKey('');
      setEditingDictId(null);
      setDictMsg(`Peyva "${cleanWord}" hate nûkirin.`);
    } catch (err) {
      setDictMsg(
        'Peyv nehat nûkirin: ' + (err?.message || 'Xeletiya nediyar')
      );
    }
  };

  const handleCreateExercise = async (e) => {
    e.preventDefault();
    if (!exQuestion.trim() || !exCorrectAnswer.trim()) {
      setExMsg('Ji kerema xwe pirs û bersiva rast binivîse.');
      return;
    }
    setExSaving(true);
    setExMsg('');

    const parsedOpts = exOptionsRaw
      .split('\n')
      .map((s) => s.trim())
      .filter(Boolean);

    const payload = {
      unit_title: exUnitTitle.trim() || 'Yekîne 1',
      exercise_type: exType,
      question_text: exQuestion.trim(),
      options: parsedOpts,
      correct_answer: exCorrectAnswer.trim(),
      explanation: exExplanation.trim(),
      image_url: exImageUrl.trim(),
      audio_url: exAudioUrl.trim()
    };

    try {
      const { error } = await supabase
        .from('kurmanci_exercises')
        .insert([payload]);
      if (error) throw error;
      setExQuestion('');
      setExOptionsRaw('');
      setExCorrectAnswer('');
      setExExplanation('');
      setExImageUrl('');
      setExAudioUrl('');
      setGamesReset(false);
      setExMsg('Rahênan / lîstik bi serkeftî hate zêdekirin.');
      await fetchExercises();
    } catch (err) {
      setExMsg(
        'Xeletiya zêdekirinê: ' + (err?.message || 'Xeletiya nediyar')
      );
    } finally {
      setExSaving(false);
    }
  };

  const handleDeleteExercise = async (id) => {
    try {
      const { error } = await supabase
        .from('kurmanci_exercises')
        .delete()
        .eq('id', id);
      if (error) throw error;
      await fetchExercises();
    } catch {}
  };

  const handleResetAllGamesInAdmin = async () => {
    try {
      const { error } = await supabase
        .from('kurmanci_exercises')
        .delete()
        .neq('id', 0);
      if (error) throw error;
      setExercises([]);
      setSelectedUnit(null);
      setGamesReset(true);
      setExMsg('Hemû lîstik û rahênan hatin paqijkirin.');
    } catch (err) {
      setExMsg(
        'Paqijkirin bi ser neket: ' + (err?.message || 'Xeletiya nediyar')
      );
    }
  };

  const handleAddDictionaryEntry = async (e) => {
    e.preventDefault();
    if (!newDictWord.trim()) return;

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
      const { error } = await supabase
        .from('dictionary')
        .insert([payload]);
      if (error) throw error;
      setNewDictWord('');
      setNewDictMeaningKu('');
      setNewDictMeaningTr('');
      setNewDictMeaningEn('');
      setNewDictExample('');
      setDictMsg(`Peyva "${payload.word}" li ferhengê hate zêdekirin.`);
      setDictRefreshKey((k) => k + 1);
    } catch (err) {
      setDictMsg(
        'Peyv nehat zêdekirin: ' + (err?.message || 'Xeletiya nediyar')
      );
    }
  };

  const handleTriggerInlinePhotoUpload = (e, context) => {
    e.stopPropagation();
    setPendingPhotoContext(context);
    if (inlinePhotoInputRef.current) {
      inlinePhotoInputRef.current.click();
    }
  };

  const handleInlinePhotoFileSelected = async (e) => {
    const file = e.target.files?.[0];
    e.target.value = '';
    if (!file || !pendingPhotoContext) return;

    setInlinePhotoSaving(true);
    try {
      const uploadedUrl = await uploadFileToStorage(file, 'alfabe-inline');
      if (uploadedUrl) {
        if (pendingPhotoContext.exerciseId) {
          await supabase
            .from('kurmanci_exercises')
            .update({ image_url: uploadedUrl })
            .eq('id', pendingPhotoContext.exerciseId);
          await fetchExercises();
        } else if (pendingPhotoContext.wordItem?.word) {
          const targetWordLower = pendingPhotoContext.wordItem.word
            .trim()
            .toLowerCase();
          setAlfabeWords((prev) =>
            prev.map((w) =>
              w.word.trim().toLowerCase() === targetWordLower
                ? { ...w, image_url: uploadedUrl }
                : w
            )
          );
        }
        setExMsg('Wêneyê lîstikê hate nûkirin.');
      }
    } catch (err) {
      setExMsg(
        formatStorageErrorMessage(err, 'Wêne nehat barkirin')
      );
    } finally {
      setInlinePhotoSaving(false);
      setPendingPhotoContext(null);
    }
  };

  const unitsList = useMemo(() => {
    if (gamesReset || !Array.isArray(exercises)) return [];
    const set = new Set();
    exercises.forEach((ex) => {
      if (ex?.unit_title) set.add(ex.unit_title.trim());
    });
    return Array.from(set);
  }, [exercises, gamesReset]);

  const unitQuestions = useMemo(() => {
    if (!selectedUnit || gamesReset) return [];
    return exercises.filter(
      (ex) => (ex.unit_title || '').trim() === selectedUnit
    );
  }, [exercises, selectedUnit, gamesReset]);

  const currentQuestion = unitQuestions[questionIdx] || null;

  const startUnit = (unitName) => {
    setSelectedUnit(unitName);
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

  const handleAwardXp = useCallback((amount = 10) => {
    setXp((prev) => prev + amount);
  }, []);

  const handleDeductHeart = useCallback(() => {
    setHearts((prev) => {
      const next = Math.max(0, prev - 1);
      if (next === 0) {
        setUnitFinished(true);
      }
      return next;
    });
  }, []);

  // Rêza rojane: her roja ku dersek tê qedandin tê hejmartin.
  useEffect(() => {
    try {
      const last = localStorage.getItem('kurdiklass_streak_day');
      const today = localDay();
      if (last && last !== today && last !== previousDay(today)) {
        setStreak(0);
      }
    } catch {}
  }, []);

  const handleDailyActivity = useCallback(() => {
    try {
      const today = localDay();
      const last = localStorage.getItem('kurdiklass_streak_day');
      if (last === today) return;
      setStreak((prev) => (last === previousDay(today) ? Math.max(1, prev + 1) : 1));
      localStorage.setItem('kurdiklass_streak_day', today);
    } catch {}
  }, []);

  const handleCompleteUnit = useCallback((unitKey) => {
    if (!unitKey) return;
    setCompletedUnits((prev) => (prev.includes(unitKey) ? prev : [...prev, unitKey]));
  }, []);

  const handleCheckQuestion = () => {
    if (!currentQuestion) return;
    const type = currentQuestion.exercise_type || 'choice';
    const expected = String(currentQuestion.correct_answer || '').trim();

    let isCorrect = false;
    if (type === 'sentence') {
      const built = sentenceWords.join(' ').trim();
      isCorrect = built.toLowerCase() === expected.toLowerCase();
    } else if (type === 'fill') {
      isCorrect = fillInput.trim().toLowerCase() === expected.toLowerCase();
    } else {
      isCorrect =
        String(selectedOption || '').trim().toLowerCase() ===
        expected.toLowerCase();
    }

    if (isCorrect) {
      setAnswerStatus({ ok: true, text: ui.learn_correct_msg });
      handleAwardXp(15);
    } else {
      setAnswerStatus({
        ok: false,
        text: `${ui.learn_wrong_prefix} ${expected}`
      });
      handleDeductHeart();
    }
  };

  const handleNextQuestion = () => {
    setAnswerStatus(null);
    setSelectedOption('');
    setSentenceWords([]);
    setFillInput('');
    setMatchPairs({});
    setActiveMatchLeft('');

    if (questionIdx + 1 < unitQuestions.length) {
      setQuestionIdx((i) => i + 1);
    } else {
      setUnitFinished(true);
      handleCompleteUnit(selectedUnit);
      setStreak((s) => s + 1);
    }
  };

  const handleAdminLogin = async (e) => {
    e.preventDefault();
    setAuthLoading(true);
    setPasscodeError('');
    try {
      const { data, error } = await supabase.auth.signInWithPassword({ email: adminEmail.trim(), password: adminPassword });
      if (error) throw error;
      if (data.user?.app_metadata?.role !== 'admin') {
        await supabase.auth.signOut();
        throw new Error('Bu hesapta yönetici yetkisi bulunmuyor.');
      }
      setIsAdmin(true);
      setAdminPassword('');
    } catch (error) {
      setPasscodeError(error?.message || 'Giriş yapılamadı.');
    } finally {
      setAuthLoading(false);
    }
  };

  const handleAdminLogout = async () => {
    await supabase.auth.signOut();
    passwordRecoveryRef.current = false;
    setIsPasswordRecovery(false);
    setIsAdmin(false);
    setAdminEmail('');
    setAdminPassword('');
  };

  const handleForgotPassword = async () => {
    const email = adminEmail.trim();
    if (!email) {
      setPasscodeError('Önce e-posta adresinizi yazın.');
      return;
    }
    setAuthLoading(true);
    setPasscodeError('');
    setRecoveryEmailSent(false);
    try {
      const { error } = await supabase.auth.resetPasswordForEmail(email, {
        redirectTo: 'https://kurdiklass1.vercel.app'
      });
      if (error) throw error;
      setRecoveryEmailSent(true);
    } catch (error) {
      setPasscodeError(error?.message || 'Şifre sıfırlama e-postası gönderilemedi.');
    } finally {
      setAuthLoading(false);
    }
  };

  const handleAdminPasswordUpdate = async (e) => {
    e.preventDefault();
    setPasscodeError('');
    if (newAdminPassword.length < 8) {
      setPasscodeError('Yeni şifreniz en az 8 karakter olmalı.');
      return;
    }
    if (newAdminPassword !== confirmAdminPassword) {
      setPasscodeError('Şifreler birbiriyle eşleşmiyor.');
      return;
    }
    setAuthLoading(true);
    try {
      const { data, error } = await supabase.auth.updateUser({ password: newAdminPassword });
      if (error) throw error;
      passwordRecoveryRef.current = false;
      setIsAdmin(data.user?.app_metadata?.role === 'admin');
      setIsPasswordRecovery(false);
      setNewAdminPassword('');
      setConfirmAdminPassword('');
      setAdminPassword('');
      setPasscodeError('');
      window.history.replaceState({}, document.title, window.location.pathname);
    } catch (error) {
      setPasscodeError(error?.message || 'Şifre güncellenemedi. E-postadaki bağlantı süresi dolmuş olabilir.');
    } finally {
      setAuthLoading(false);
    }
  };

  const renderMaterialMediaPreview = (item) => {
    if (!item) return null;
    const url = (item.content_url || '').trim();
    const type = (item.media_type || '').toLowerCase();

    if (!url) {
      return (
        <div className="p-6 rounded-2xl bg-slate-100 border border-slate-200 text-center text-sm text-slate-600">
          Ji bo vê materyalê hîn URL-ya naverokê nehatiye zêdekirin.
        </div>
      );
    }

    const ytMatch = url.match(
      /(?:youtube\.com\/(?:watch\?v=|embed\/|shorts\/)|youtu\.be\/)([A-Za-z0-9_-]{6,})/
    );
    if (ytMatch && ytMatch[1]) {
      return (
        <div className="aspect-video w-full rounded-2xl overflow-hidden bg-black border border-slate-200">
          <iframe
            src={`https://www.youtube.com/embed/${ytMatch[1]}`}
            title={item.title}
            className="w-full h-full"
            allowFullScreen
          />
        </div>
      );
    }

    if (
      type === 'video' ||
      /\.(mp4|webm|ogg|mov)(\?|$)/i.test(url)
    ) {
      return (
        <div className="w-full rounded-2xl overflow-hidden bg-black border border-slate-200">
          <video
            src={url}
            controls
            className="w-full max-h-[520px] mx-auto"
          />
        </div>
      );
    }

    if (
      type === 'audio' ||
      /\.(mp3|wav|ogg|m4a|aac)(\?|$)/i.test(url)
    ) {
      return (
        <div className="p-6 rounded-2xl bg-slate-50 border border-slate-200 space-y-3">
          <div className="text-sm font-extrabold text-slate-800">
            {item.title}
          </div>
          <audio src={url} controls className="w-full" />
        </div>
      );
    }

    if (
      type === 'image' ||
      /\.(png|jpg|jpeg|webp|gif|svg)(\?|$)/i.test(url)
    ) {
      return (
        <div className="w-full rounded-2xl overflow-hidden bg-slate-50 border border-slate-200 flex items-center justify-center p-3">
          <img
            src={url}
            alt={item.title}
            className="max-h-[560px] w-auto object-contain rounded-xl"
          />
        </div>
      );
    }

    return (
      <div className="space-y-3">
        <div className="w-full h-[540px] rounded-2xl overflow-hidden border border-slate-200 bg-slate-50">
          <iframe
            src={url}
            title={item.title}
            className="w-full h-full"
          />
        </div>
        <div className="flex justify-end">
          <a
            href={url}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-slate-900 hover:bg-slate-800 text-white text-xs font-bold"
          >
            <ExternalLink className="w-3.5 h-3.5" />
            <span>{ui.open_new_window}</span>
          </a>
        </div>
      </div>
    );
  };

  return (
    <div className="min-h-screen bg-cream text-ink flex flex-col">
      <input
        ref={inlinePhotoInputRef}
        type="file"
        accept="image/*"
        onChange={handleInlinePhotoFileSelected}
        className="hidden"
      />

      <a
        href="#naverok"
        className="sr-only focus:not-sr-only focus:fixed focus:top-2 focus:start-2 focus:z-50 focus:px-4 focus:py-2 focus:rounded-xl focus:bg-white focus:text-ink focus:shadow"
      >
        {siteText.skip}
      </a>

      <SiteHeader
        t={siteText}
        activeView={activeView}
        onNavigate={navigateTo}
        lang={selectedLang}
        onLang={setSelectedLang}
        languageOptions={LANGUAGE_OPTIONS}
        isAdmin={isAdmin}
        menuOpen={menuOpen}
        setMenuOpen={setMenuOpen}
        paths={VIEW_PATHS}
      />

      <main
        id="naverok"
        className={
          activeView === 'home'
            ? 'flex-1 w-full'
            : 'flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 py-6 space-y-6'
        }
      >
        {activeView === 'home' && (
          <HomePage
            t={siteText}
            letters={FERHENG_ALPHABET}
            unit={homeUnit}
            unitNumber={homeUnitIndex + 1}
            lessonsDone={homeLessonsDone}
            wordOfDay={homeWordOfDay}
            categoryLabel={categoryLabelBySlug}
            onNavigate={navigateTo}
            onSearch={(q) => {
              setDictOnlyFavorites(false);
              setDictQuery(q);
              if (!q) setDictBrowse(true);
              navigateTo('ferheng');
            }}
            onLetter={(letter) => {
              setDictOnlyFavorites(false);
              setDictQuery('');
              setDictPos('all');
              setDictLetter(letter);
              navigateTo('ferheng');
            }}
            onOpenWord={(word) => {
              setDictOnlyFavorites(false);
              setDictQuery(word);
              navigateTo('ferheng');
            }}
            onLevel={(lvl) => {
              setSelectedCategory('all');
              setSelectedMedia('all');
              setSearchQuery('');
              setSelectedLevel(lvl);
              navigateTo('ders');
            }}
            onTopic={(slug) => {
              setSelectedLevel('all');
              setSelectedMedia('all');
              setSearchQuery('');
              setSelectedCategory(slug);
              navigateTo('ders');
            }}
          />
        )}

        {activeView === 'ebook' && (
          <EbookPage
            t={siteText}
            books={ebookMaterials}
            onOpenMaterial={(item) => {
              navigateTo('ders');
              setActiveMaterial(item);
              setActiveMaterialTab('content');
            }}
          />
        )}

        {activeView === 'teacher' && (
          <TeacherPage
            t={siteText}
            guideCount={guideMaterialsCount}
            isAdmin={isAdmin}
            onShowGuides={() => {
              setSelectedCategory('all');
              setSelectedLevel('all');
              setSelectedMedia('all');
              setSearchQuery('');
              navigateTo('ders');
            }}
            onAdmin={() => navigateTo('admin')}
          />
        )}

        {activeView === 'ders' && (
          <>
            {activeMaterial ? (
              <div className="bg-white border border-slate-200 rounded-2xl p-5 sm:p-7 space-y-5 shadow-xs">
                <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-100 pb-4">
                  <div className="space-y-1">
                    <div className="flex flex-wrap items-center gap-2 text-xs font-extrabold">
                      <span className="px-2.5 py-0.5 rounded-full bg-brand-50 text-brand-700 border border-brand-200">
                        {activeMaterial.category}
                      </span>
                      <span className="px-2.5 py-0.5 rounded-full bg-slate-100 text-slate-700">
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
                    <h1 className="text-2xl font-black text-slate-900">
                      {activeMaterial.title}
                    </h1>
                  </div>

                  <div className="flex items-center gap-2">
                    {isAdmin && (
                      <button
                        type="button"
                        onClick={() => handleEditMaterial(activeMaterial)}
                        className="px-3 py-1.5 rounded-xl bg-amber-100 hover:bg-amber-200 text-amber-900 text-xs font-extrabold"
                      >
                        Biguherîne
                      </button>
                    )}
                    <button
                      type="button"
                      onClick={() => setActiveMaterial(null)}
                      className="px-3.5 py-1.5 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-800 text-xs font-extrabold"
                    >
                      ← Vegere Lîsteyê
                    </button>
                  </div>
                </div>

                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => setActiveMaterialTab('content')}
                    className={`px-4 py-2 rounded-xl text-xs font-extrabold transition ${
                      activeMaterialTab === 'content'
                        ? 'bg-brand-700 text-white'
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
                        ? 'bg-brand-700 text-white'
                        : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                    }`}
                  >
                    {ui.tab_guide}
                  </button>
                </div>

                {activeMaterialTab === 'content' ? (
                  <div className="space-y-4">
                    {renderMaterialMediaPreview(activeMaterial)}
                    {activeMaterial.description && (
                      <p className="text-sm leading-relaxed text-slate-700 bg-slate-50 p-4 rounded-2xl border border-slate-200">
                        {activeMaterial.description}
                      </p>
                    )}
                  </div>
                ) : (
                  <div className="space-y-4 bg-slate-50 p-5 rounded-2xl border border-slate-200">
                    <h3 className="text-base font-extrabold text-slate-900">
                      {ui.guide_heading}
                    </h3>
                    <p className="text-sm text-slate-700 whitespace-pre-line">
                      {activeMaterial.teacher_guide || ui.guide_empty_text}
                    </p>
                    {activeMaterial.guide_pdf_url && (
                      <a
                        href={activeMaterial.guide_pdf_url}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-brand-700 hover:bg-brand-800 text-white text-xs font-extrabold"
                      >
                        <Download className="w-4 h-4" />
                        <span>{ui.guide_download_btn}</span>
                      </a>
                    )}
                  </div>
                )}
              </div>
            ) : (
              <>
                <PageHeader title={siteText.ders_title} sub={siteText.ders_sub}>
                  <div className="max-w-xl relative pt-2">
                    <Search className="w-5 h-5 text-muted absolute start-4 top-1/2 -translate-y-1/2 mt-1" />
                    <input
                      type="search"
                      aria-label={ui.search_placeholder}
                      value={searchQuery}
                      onChange={(e) => setSearchQuery(e.target.value)}
                      placeholder={ui.search_placeholder}
                      className="w-full ps-12 pe-4 h-[52px] rounded-2xl bg-white text-ink placeholder:text-muted/70 text-base font-medium focus:outline-none focus:ring-4 focus:ring-sun-400"
                    />
                  </div>

                  <div className="flex flex-wrap gap-2 pt-2">
                    <button
                      type="button"
                      onClick={() => setSelectedCategory('all')}
                      className={`min-h-[40px] px-3.5 rounded-full text-sm font-bold transition ${
                        selectedCategory === 'all'
                          ? 'bg-sun-400 text-ink'
                          : 'bg-white/10 text-white hover:bg-white/20'
                      }`}
                    >
                      {ui.all_categories_label}
                    </button>

                    {categories.map((cat) => {
                      const slugVal = cat.slug || cat.name;
                      const isActive =
                        selectedCategory.toLowerCase() ===
                        String(slugVal).toLowerCase();
                      return (
                        <button
                          key={cat.slug || cat.name}
                          type="button"
                          onClick={() => setSelectedCategory(slugVal)}
                          className={`min-h-[40px] px-3.5 rounded-full text-sm font-bold transition ${
                            isActive
                              ? 'bg-sun-400 text-ink'
                              : 'bg-white/10 text-white hover:bg-white/20'
                          }`}
                        >
                          {getCategoryDisplayName(cat)}
                        </button>
                      );
                    })}
                  </div>
                </PageHeader>

                <section className="bg-white border border-slate-200 rounded-2xl p-4 flex flex-wrap items-center justify-between gap-3">
                  <div className="flex items-center gap-2 text-xs font-extrabold text-slate-700">
                    <Filter className="w-4 h-4 text-brand-700" />
                    <span>{ui.filter_title}</span>
                  </div>

                  <div className="flex flex-wrap items-center gap-2">
                    <select
                      value={selectedLevel}
                      onChange={(e) => setSelectedLevel(e.target.value)}
                      className="px-3 py-1.5 rounded-xl border border-slate-200 bg-slate-50 text-xs font-bold text-slate-800"
                    >
                      <option value="all">{ui.filter_level_all}</option>
                      {DEFAULT_LEVELS.map((lvl) => (
                        <option key={lvl} value={lvl}>
                          {lvl}
                        </option>
                      ))}
                    </select>

                    <select
                      value={selectedMedia}
                      onChange={(e) => setSelectedMedia(e.target.value)}
                      className="px-3 py-1.5 rounded-xl border border-slate-200 bg-slate-50 text-xs font-bold text-slate-800"
                    >
                      <option value="all">{ui.filter_media_all}</option>
                      {DEFAULT_MEDIA_TYPES.map((m) => (
                        <option key={m.id} value={m.id}>
                          {getMediaTypeLabel(m.id)}
                        </option>
                      ))}
                    </select>

                    {(selectedCategory !== 'all' ||
                      selectedLevel !== 'all' ||
                      selectedMedia !== 'all' ||
                      searchQuery.trim() !== '') && (
                      <button
                        type="button"
                        onClick={() => {
                          setSelectedCategory('all');
                          setSelectedLevel('all');
                          setSelectedMedia('all');
                          setSearchQuery('');
                        }}
                        className="px-3 py-1.5 rounded-xl bg-slate-100 hover:bg-slate-200 text-xs font-extrabold text-slate-700"
                      >
                        {ui.reset_filters_btn}
                      </button>
                    )}
                  </div>
                </section>

                <section className="space-y-4">
                  <div className="flex items-center justify-between">
                    <h2 className="text-lg sm:text-xl font-black text-slate-900">
                      {ui.list_all_title}
                    </h2>
                    <span className="text-xs font-extrabold text-slate-500">
                      {filteredMaterials.length} {ui.list_count_suffix}
                    </span>
                  </div>

                  {dbError && (
                    <div className="p-4 rounded-2xl bg-red-50 border border-red-200 text-red-800 text-xs font-bold flex items-center gap-2">
                      <AlertCircle className="w-4 h-4 shrink-0" />
                      <span>{dbError}</span>
                    </div>
                  )}

                  {loading ? (
                    <div className="p-10 text-center text-sm font-bold text-slate-500 bg-white rounded-2xl border border-slate-200">
                      {ui.loading_text}
                    </div>
                  ) : filteredMaterials.length === 0 ? (
                    <div className="p-10 text-center space-y-3 bg-white rounded-2xl border border-slate-200">
                      <div className="text-base font-extrabold text-slate-800">
                        {ui.empty_title}
                      </div>
                      <p className="text-xs text-slate-500 max-w-md mx-auto">
                        {ui.empty_subtitle}
                      </p>
                      <button
                        type="button"
                        onClick={() => navigateTo('admin')}
                        className="px-4 py-2 rounded-xl bg-brand-700 hover:bg-brand-800 text-white text-xs font-extrabold"
                      >
                        {ui.empty_button}
                      </button>
                    </div>
                  ) : (
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
                      {filteredMaterials.map((item) => (
                        <article
                          key={item.id}
                          className="bg-white border border-slate-200 rounded-2xl overflow-hidden flex flex-col justify-between hover:shadow-md transition"
                        >
                          <div>
                            <div className="h-44 bg-slate-100 relative overflow-hidden flex items-center justify-center">
                              {item.thumbnail_url ? (
                                <img
                                  src={item.thumbnail_url}
                                  alt={item.title}
                                  className="w-full h-full object-cover"
                                />
                              ) : (
                                <BookOpen className="w-10 h-10 text-slate-400" />
                              )}
                              <span className="absolute top-3 left-3 px-2.5 py-1 rounded-lg bg-slate-900/80 text-white text-[11px] font-extrabold">
                                {getMediaTypeLabel(item.media_type)}
                              </span>
                              {(item.teacher_guide || item.guide_pdf_url) && (
                                <span className="absolute top-3 right-3 px-2.5 py-1 rounded-lg bg-brand-700 text-white text-[11px] font-extrabold">
                                  {ui.card_guide_badge}
                                </span>
                              )}
                            </div>

                            <div className="p-4 space-y-2">
                              <div className="text-[11px] font-extrabold uppercase text-brand-700">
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
                            <div className="text-[11px] font-bold text-slate-500">
                              {item.level || ''}
                            </div>
                            <button
                              type="button"
                              onClick={() => {
                                setActiveMaterial(item);
                                setActiveMaterialTab('content');
                              }}
                              className="px-3.5 py-1.5 rounded-xl bg-brand-700 hover:bg-brand-800 text-white text-xs font-extrabold"
                            >
                              {ui.btn_open_material}
                            </button>
                          </div>
                        </article>
                      ))}
                    </div>
                  )}
                </section>
              </>
            )}
          </>
        )}

        {activeView === 'learn' && (
          <section className="space-y-6">
            <div className="bg-white border border-sand rounded-3xl p-5 sm:p-6 flex flex-wrap items-center justify-between gap-4">
              <div className="space-y-1">
                <h1 className="font-display text-2xl sm:text-3xl font-black text-ink">
                  {siteText.nav_learn}
                </h1>
                <p className="text-sm sm:text-base text-muted">
                  {ui.learn_subtitle}
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-2 text-xs font-extrabold">
                <span className="px-3 py-1.5 rounded-xl bg-amber-50 text-amber-800 border border-amber-200">
                  {xp} {ui.learn_xp_label}
                </span>
                <span className="px-3 py-1.5 rounded-xl bg-sun-50 text-sun-700 border border-sun-200">
                  {streak} {ui.learn_streak_suffix}
                </span>
                <span className="px-3 py-1.5 rounded-xl bg-emerald-50 text-emerald-800 border border-emerald-200">
                  {completedUnits.length} {ui.learn_done_badge}
                </span>
              </div>
            </div>

            <LearnPath
              selectedLang={selectedLang}
              textVersion={textVersion}
              ui={ui}
              streak={streak}
              onAwardXp={handleAwardXp}
              onDailyActivity={handleDailyActivity}
            />

            <div id="alfabe" className="scroll-mt-24">
            <ALFABE
              exercises={exercises}
              gamesReset={gamesReset}
              isAdmin={isAdmin}
              xpPoints={xp}
              streakDays={streak}
              completedUnits={completedUnits}
              wordBank={alfabeWordsShown}
              dictionaryItems={allDictionaryWords}
              selectedLang={selectedLang}
              onAwardXp={handleAwardXp}
              onDeductHeartOrReset={handleDeductHeart}
              onCompleteUnit={handleCompleteUnit}
              onEditGameInAdmin={(exObj) => setEditingGameExercise(exObj)}
              onOpenAdminPanel={() => navigateTo('admin')}
              onTriggerPhotoUpload={handleTriggerInlinePhotoUpload}
              inlinePhotoSaving={inlinePhotoSaving}
              exMsg={exMsg}
              ui={ui}
            />
            </div>

            {unitsList.length > 0 && (
              <div className="bg-white border border-slate-200 rounded-2xl p-5 sm:p-6 space-y-4">
                <div className="flex items-center justify-between">
                  <h2 className="text-lg font-black text-slate-900">
                    {ui.practice_units_title}
                  </h2>
                  {selectedUnit && (
                    <button
                      type="button"
                      onClick={() => setSelectedUnit(null)}
                      className="px-3 py-1.5 rounded-xl bg-slate-100 hover:bg-slate-200 text-xs font-extrabold text-slate-700"
                    >
                      {ui.learn_back_units_btn}
                    </button>
                  )}
                </div>

                {!selectedUnit ? (
                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
                    {unitsList.map((uName, idx) => {
                      const isDone = completedUnits.includes(uName);
                      return (
                        <button
                          key={uName}
                          type="button"
                          onClick={() => startUnit(uName)}
                          className="p-4 rounded-2xl border border-slate-200 hover:border-brand-600 bg-slate-50 hover:bg-brand-50/60 text-left flex items-center justify-between gap-3 transition"
                        >
                          <div>
                            <div className="text-[11px] font-extrabold text-brand-700 uppercase">
                              {ui.learn_stage_prefix} {idx + 1}
                            </div>
                            <div className="text-sm font-extrabold text-slate-900">
                              {uName}
                            </div>
                          </div>
                          {isDone && (
                            <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0" />
                          )}
                        </button>
                      );
                    })}
                  </div>
                ) : unitFinished ? (
                  <div className="p-6 rounded-2xl bg-slate-50 border border-slate-200 text-center space-y-4">
                    <div className="text-lg font-black text-slate-900">
                      {hearts > 0 ? ui.learn_win_title : ui.learn_lose_title}
                    </div>
                    <div className="flex items-center justify-center gap-3">
                      <button
                        type="button"
                        onClick={() => startUnit(selectedUnit)}
                        className="px-4 py-2 rounded-xl bg-brand-700 hover:bg-brand-800 text-white text-xs font-extrabold"
                      >
                        {ui.learn_replay_btn}
                      </button>
                      <button
                        type="button"
                        onClick={() => setSelectedUnit(null)}
                        className="px-4 py-2 rounded-xl bg-slate-200 hover:bg-slate-300 text-slate-800 text-xs font-extrabold"
                      >
                        {ui.learn_back_units_btn}
                      </button>
                    </div>
                  </div>
                ) : currentQuestion ? (
                  <div className="space-y-4">
                    <div className="flex items-center justify-between text-xs font-extrabold text-slate-500">
                      <span>
                        Pirs {questionIdx + 1} / {unitQuestions.length}
                      </span>
                      <span>Dil: {'❤️'.repeat(Math.max(0, hearts))}</span>
                    </div>

                    <div className="text-base sm:text-lg font-extrabold text-slate-900">
                      {currentQuestion.question_text}
                    </div>

                    {currentQuestion.exercise_type === 'fill' ? (
                      <input
                        type="text"
                        value={fillInput}
                        onChange={(e) => setFillInput(e.target.value)}
                        placeholder="Bersiva xwe binivîse..."
                        className="w-full max-w-md px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm"
                      />
                    ) : currentQuestion.exercise_type === 'sentence' ? (
                      <div className="space-y-3">
                        <div className="min-h-[48px] p-3 rounded-xl bg-slate-50 border border-slate-200 text-sm font-bold text-slate-900">
                          {sentenceWords.length > 0
                            ? sentenceWords.join(' ')
                            : ui.learn_sentence_placeholder}
                        </div>
                        <div className="flex flex-wrap gap-2">
                          {(currentQuestion.options || []).map((w, i) => (
                            <button
                              key={`${w}-${i}`}
                              type="button"
                              onClick={() =>
                                setSentenceWords((prev) => [...prev, w])
                              }
                              className="px-3 py-1.5 rounded-xl bg-slate-100 hover:bg-slate-200 text-xs font-extrabold text-slate-800"
                            >
                              {w}
                            </button>
                          ))}
                          {sentenceWords.length > 0 && (
                            <button
                              type="button"
                              onClick={() => setSentenceWords([])}
                              className="px-3 py-1.5 rounded-xl bg-red-50 text-red-700 text-xs font-extrabold"
                            >
                              {ui.clear_btn}
                            </button>
                          )}
                        </div>
                      </div>
                    ) : (
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                        {(currentQuestion.options || []).map((opt, idx) => {
                          const active = selectedOption === opt;
                          return (
                            <button
                              key={`${opt}-${idx}`}
                              type="button"
                              onClick={() => setSelectedOption(opt)}
                              className={`p-3.5 rounded-xl border text-left text-sm font-bold transition ${
                                active
                                  ? 'bg-brand-50 border-brand-600 text-brand-900'
                                  : 'bg-slate-50 hover:bg-slate-100 border-slate-200 text-slate-800'
                              }`}
                            >
                              {opt}
                            </button>
                          );
                        })}
                      </div>
                    )}

                    {answerStatus && (
                      <div
                        className={`p-3 rounded-xl text-xs font-extrabold border ${
                          answerStatus.ok
                            ? 'bg-emerald-50 border-emerald-200 text-emerald-800'
                            : 'bg-rose-50 border-rose-200 text-rose-800'
                        }`}
                      >
                        {answerStatus.text}
                      </div>
                    )}

                    <div className="flex items-center gap-3 pt-1">
                      <button
                        type="button"
                        onClick={handleCheckQuestion}
                        className="px-4 py-2 rounded-xl bg-slate-900 hover:bg-slate-800 text-white text-xs font-extrabold"
                      >
                        {ui.learn_check_btn}
                      </button>
                      <button
                        type="button"
                        onClick={handleNextQuestion}
                        className="px-4 py-2 rounded-xl bg-brand-700 hover:bg-brand-800 text-white text-xs font-extrabold"
                      >
                        {ui.learn_next_btn} <span className="inline-block rtl:-scale-x-100">→</span>
                      </button>
                    </div>
                  </div>
                ) : null}
              </div>
            )}
          </section>
        )}

        {activeView === 'ferheng' &&
          (() => {
            const ft = withOverrides(getFerhengText(selectedLang), selectedLang, 'ferheng.');
            const qn = dictSearch.qn;
            const isSearching = qn.length > 0;
            const showList =
              isSearching ||
              dictBrowse ||
              dictOnlyFavorites ||
              dictPos !== 'all' ||
              dictLetter !== 'all';
            const hasFilters =
              isSearching ||
              dictBrowse ||
              dictOnlyFavorites ||
              dictPos !== 'all' ||
              dictLetter !== 'all';

            const headsShown = dictSearch.heads;
            const meaningsShown = dictSearch.meanings;
            const listShown = dictSearch.list;
            const remainingCount = dictSearch.moreCount;
            const serverBrowse = dictMode === 'browse';

            const posChips = Array.from(dictSearch.posCounts.entries())
              .filter(([pos]) => pos)
              .sort((a, b) => (b[1] ?? 0) - (a[1] ?? 0));

            const clearAllFilters = () => {
              setDictQuery('');
              setDictPos('all');
              setDictLetter('all');
              setDictOnlyFavorites(false);
              setDictBrowse(false);
            };

            const openEntry = (item) => {
              setSelectedDictWord(item);
              setDictSuggestOpen(false);
            };

            const renderRow = (item, highlight) => {
              const isFav = favoriteWords.includes(item.word);
              const meaning = getFerhengMeaning(item, selectedLang);
              const short =
                meaning.length > 120 ? `${meaning.slice(0, 117).trimEnd()}…` : meaning;
              return (
                <div
                  key={`${item.id ?? ''}-${item.word}`}
                  className="flex items-center gap-2 px-4 py-3 hover:bg-brand-50/60 transition"
                >
                  <button
                    type="button"
                    onClick={() => openEntry(item)}
                    className="flex-1 min-w-0 text-left"
                  >
                    <span className="text-base font-black text-slate-900">
                      {highlight ? renderFerhengHighlight(item.word, qn) : item.word}
                    </span>
                    {short && (
                      <span className="ml-2 text-sm font-medium text-slate-600">
                        {highlight ? renderFerhengHighlight(short, qn) : short}
                      </span>
                    )}
                  </button>
                  <span className="hidden sm:inline shrink-0 px-2 py-0.5 rounded-md bg-slate-100 text-[11px] font-extrabold text-slate-600">
                    {getFerhengPosList(item, selectedLang)}
                  </span>
                  <button
                    type="button"
                    aria-label={ui.favorite_label}
                    onClick={() => toggleFavoriteWord(item.word)}
                    className={`p-1.5 rounded-lg shrink-0 transition ${
                      isFav
                        ? 'text-amber-500 bg-amber-50'
                        : 'text-slate-300 hover:text-slate-500 hover:bg-slate-100'
                    }`}
                  >
                    <Star className="w-4 h-4" />
                  </button>
                </div>
              );
            };

            const groups = [];
            if (!isSearching) {
              listShown.forEach((item) => {
                const l = getFerhengLetter(item.word);
                const last = groups[groups.length - 1];
                if (last && last.letter === l) last.items.push(item);
                else groups.push({ letter: l, items: [item] });
              });
            }

            const handleSearchKeyDown = (e) => {
              if (e.key === 'ArrowDown') {
                e.preventDefault();
                setDictSuggestOpen(true);
                setDictSuggestIdx((i) => Math.min(i + 1, dictSuggestions.length - 1));
              } else if (e.key === 'ArrowUp') {
                e.preventDefault();
                setDictSuggestIdx((i) => Math.max(i - 1, -1));
              } else if (e.key === 'Enter') {
                if (dictSuggestIdx >= 0 && dictSuggestions[dictSuggestIdx]) {
                  e.preventDefault();
                  openEntry(dictSuggestions[dictSuggestIdx]);
                } else {
                  setDictSuggestOpen(false);
                }
              } else if (e.key === 'Escape') {
                setDictSuggestOpen(false);
              }
            };

            const quickWords = [
              'av', 'roj', 'heval', 'mal', 'pirtûk', 'xwendin', 'çiya', 'dar',
              'nan', 'şîr', 'baş', 'xweş', 'jiyan', 'stêrk', 'mamoste', 'zarok'
            ];

            return (
              <section className="space-y-5">
                <div className="bg-white border border-slate-200 rounded-2xl p-5 sm:p-6 space-y-4">
                  <div className="flex flex-wrap items-start justify-between gap-3">
                    <div className="space-y-1">
                      <div className="flex items-center gap-2">
                        <BookA className="w-6 h-6 text-brand-700" />
                        <h1 className="text-xl sm:text-2xl font-black text-slate-900">
                          {ui.nav_ferheng}
                        </h1>
                      </div>
                      <p className="text-xs sm:text-sm text-slate-600">{ft.subtitle}</p>
                    </div>

                    <button
                      type="button"
                      onClick={() => setDictOnlyFavorites((f) => !f)}
                      className={`inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl text-xs font-extrabold border transition ${
                        dictOnlyFavorites
                          ? 'bg-amber-100 border-amber-300 text-amber-900'
                          : 'bg-slate-50 border-slate-200 text-slate-700 hover:bg-slate-100'
                      }`}
                    >
                      <Star className="w-3.5 h-3.5" />
                      <span>
                        {ui.favorite_label} ({favoriteWords.length})
                      </span>
                    </button>
                  </div>

                  <div className="relative">
                    <Search className="w-5 h-5 text-slate-400 absolute left-4 top-1/2 -translate-y-1/2" />
                    <input
                      type="text"
                      value={dictQuery}
                      autoComplete="off"
                      onChange={(e) => {
                        setDictQuery(e.target.value);
                        setDictSuggestOpen(true);
                      }}
                      onFocus={() => setDictSuggestOpen(true)}
                      onBlur={() => setDictSuggestOpen(false)}
                      onKeyDown={handleSearchKeyDown}
                      placeholder={ui.ferheng_search_placeholder}
                      className="w-full pl-12 pr-11 py-4 rounded-2xl border-2 border-slate-200 text-base font-semibold focus:outline-none focus:border-brand-500"
                    />
                    {dictQuery && (
                      <button
                        type="button"
                        aria-label={ft.clear}
                        onMouseDown={(e) => e.preventDefault()}
                        onClick={() => setDictQuery('')}
                        className="absolute right-3 top-1/2 -translate-y-1/2 p-1 rounded-lg text-slate-400 hover:bg-slate-100 hover:text-slate-700"
                      >
                        <X className="w-4 h-4" />
                      </button>
                    )}

                    {dictSuggestOpen && isSearching && dictSuggestions.length > 0 && (
                      <div className="absolute z-30 left-0 right-0 mt-1.5 bg-white border border-slate-200 rounded-2xl shadow-lg overflow-hidden">
                        {dictSuggestions.map((item, i) => {
                          const m = getFerhengMeaning(item, selectedLang);
                          return (
                            <button
                              key={`sg-${item.word}-${i}`}
                              type="button"
                              onMouseDown={(e) => {
                                e.preventDefault();
                                openEntry(item);
                              }}
                              className={`w-full text-left px-4 py-2.5 flex items-baseline gap-2 ${
                                i === dictSuggestIdx ? 'bg-brand-50' : 'hover:bg-slate-50'
                              }`}
                            >
                              <span className="text-sm font-black text-slate-900">
                                {renderFerhengHighlight(item.word, qn)}
                              </span>
                              <span className="text-xs font-medium text-slate-500 truncate">
                                {m.length > 60 ? `${m.slice(0, 57)}…` : m}
                              </span>
                            </button>
                          );
                        })}
                      </div>
                    )}
                  </div>

                  {!showList && (
                    <p className="text-xs font-semibold text-slate-500">{ft.hintLine}</p>
                  )}
                </div>

                {dictLoadError && (
                  <div className="p-3 rounded-xl bg-amber-50 border border-amber-200 text-amber-900 text-xs font-bold">
                    {ft.loadError}
                  </div>
                )}

                {dictLoading && showList && dictSearch.total === 0 && (
                  <div className="p-4 rounded-xl bg-slate-100 text-slate-600 text-xs font-bold text-center">
                    {ft.loading}
                  </div>
                )}

                {!showList && (
                  <div className="space-y-5">
                    {wordOfTheDay && (
                      <div className="bg-gradient-to-br from-brand-800 via-brand-700 to-brand-600 text-white rounded-2xl p-5 sm:p-6 space-y-2">
                        <div className="text-[11px] font-extrabold uppercase tracking-wider text-amber-300">
                          {ft.wordOfDay}
                        </div>
                        <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
                          <button
                            type="button"
                            onClick={() => openEntry(wordOfTheDay)}
                            className="text-3xl font-black hover:underline"
                          >
                            {wordOfTheDay.word}
                          </button>
                          <span className="text-sm font-bold text-slate-200">
                            {getFerhengMeaning(wordOfTheDay, selectedLang)}
                          </span>
                          <span className="px-2 py-0.5 rounded-md bg-white/10 text-[11px] font-extrabold">
                            {getFerhengPosList(wordOfTheDay, selectedLang)}
                          </span>
                        </div>
                        {wordOfTheDay.senses?.[0]?.example_sentence && (
                          <p className="text-sm italic text-slate-300">
                            {wordOfTheDay.senses[0].example_sentence}
                          </p>
                        )}
                      </div>
                    )}

                    <div className="bg-white border border-slate-200 rounded-2xl p-5 sm:p-6 space-y-3">
                      <div className="text-xs font-extrabold uppercase tracking-wider text-slate-500">
                        {ft.tryThese}
                      </div>
                      <div className="flex flex-wrap gap-2">
                        {quickWords.map((w) => (
                          <button
                            key={w}
                            type="button"
                            onClick={() => setDictQuery(w)}
                            className="px-3.5 py-1.5 rounded-full bg-slate-50 hover:bg-brand-50 border border-slate-200 hover:border-brand-300 text-sm font-bold text-slate-800 transition"
                          >
                            {w}
                          </button>
                        ))}
                      </div>
                      <div className="pt-2 flex flex-wrap items-center gap-3">
                        <button
                          type="button"
                          onClick={() => setDictBrowse(true)}
                          className="px-4 py-2 rounded-xl bg-slate-900 hover:bg-slate-800 text-white text-xs font-extrabold"
                        >
                          {ft.browse}
                        </button>
                        <span className="text-xs font-bold text-slate-500">
                          {(dictTotalWords || allDictionaryWords.length).toLocaleString('tr-TR')} {ft.words}
                        </span>
                      </div>
                    </div>
                  </div>
                )}

                {showList && (
                  <div className="space-y-4">
                    <div className="flex flex-wrap items-center justify-between gap-2 px-1">
                      <h2 className="text-sm font-black text-slate-800">
                        {isSearching ? ft.results : ft.allWords}
                        <span className="ml-2 text-xs font-extrabold text-slate-500">
                          {dictSearch.total}
                          {dictSearch.totalPlus ? '+' : ''} {isSearching ? '' : ft.words}
                        </span>
                      </h2>
                      {hasFilters && (
                        <button
                          type="button"
                          onClick={clearAllFilters}
                          className="text-xs font-extrabold text-brand-700 hover:underline"
                        >
                          {isSearching ? ft.clear : ft.back}
                        </button>
                      )}
                    </div>

                    {posChips.length > 1 && (
                      <div className="flex flex-wrap items-center gap-2">
                        <button
                          type="button"
                          onClick={() => setDictPos('all')}
                          className={`px-3 py-1.5 rounded-xl text-xs font-extrabold border transition ${
                            dictPos === 'all'
                              ? 'bg-brand-700 text-white border-brand-700'
                              : 'bg-slate-50 text-slate-700 border-slate-200 hover:bg-slate-100'
                          }`}
                        >
                          {ft.all}
                        </button>
                        {posChips.map(([pos, count]) => (
                          <button
                            key={pos}
                            type="button"
                            onClick={() => setDictPos(dictPos === pos ? 'all' : pos)}
                            className={`px-3 py-1.5 rounded-xl text-xs font-extrabold border transition ${
                              dictPos === pos
                                ? 'bg-brand-700 text-white border-brand-700'
                                : 'bg-slate-50 text-slate-700 border-slate-200 hover:bg-slate-100'
                            }`}
                          >
                            {getFerhengPosLabel(pos, selectedLang)}
                            {count != null ? ` · ${count}` : ''}
                          </button>
                        ))}
                      </div>
                    )}

                    {!isSearching && (
                      <div className="flex flex-wrap gap-1.5">
                        {FERHENG_ALPHABET.map((letter) => {
                          const count = dictSearch.letterCounts.get(letter) || 0;
                          const active = serverBrowse
                            ? dictBrowseLetter === letter
                            : dictLetter === letter;
                          return (
                            <button
                              key={letter}
                              type="button"
                              disabled={count === 0 && !active}
                              title={`${letter}: ${count}`}
                              onClick={() =>
                                setDictLetter(active && !serverBrowse ? 'all' : letter)
                              }
                              className={`min-w-[2.25rem] h-9 px-2 rounded-lg text-sm font-black border transition ${
                                active
                                  ? 'bg-slate-900 text-white border-slate-900'
                                  : count === 0
                                  ? 'bg-white text-slate-300 border-slate-100 cursor-not-allowed'
                                  : 'bg-white text-slate-800 border-slate-200 hover:border-brand-500 hover:text-brand-700'
                              }`}
                            >
                              {letter}
                            </button>
                          );
                        })}
                      </div>
                    )}

                    {dictSearch.total === 0 ? (
                      dictLoading ? null : (
                      <div className="bg-white border border-slate-200 rounded-2xl p-8 text-center text-sm font-bold text-slate-500">
                        {ui.ferheng_empty_text}
                      </div>
                      )
                    ) : isSearching ? (
                      <div className="space-y-5">
                        {headsShown.length > 0 && (
                          <div className="space-y-2">
                            <h3 className="px-1 text-xs font-extrabold uppercase tracking-wider text-brand-700">
                              {ft.sectionWords}
                            </h3>
                            <div className="bg-white border border-slate-200 rounded-2xl divide-y divide-slate-100 overflow-hidden">
                              {headsShown.map((item) => renderRow(item, true))}
                            </div>
                          </div>
                        )}
                        {meaningsShown.length > 0 && (
                          <div className="space-y-2">
                            <h3 className="px-1 text-xs font-extrabold uppercase tracking-wider text-slate-500">
                              {ft.sectionMeanings}
                            </h3>
                            <div className="bg-white border border-slate-200 rounded-2xl divide-y divide-slate-100 overflow-hidden">
                              {meaningsShown.map((item) => renderRow(item, true))}
                            </div>
                          </div>
                        )}
                      </div>
                    ) : (
                      <div className="space-y-5">
                        {groups.map((group, gIdx) => (
                          <div key={`${group.letter}-${gIdx}`} className="space-y-2">
                            <h3 className="px-1 text-2xl font-black text-brand-700">
                              {group.letter}
                            </h3>
                            <div className="bg-white border border-slate-200 rounded-2xl divide-y divide-slate-100 overflow-hidden">
                              {group.items.map((item) => renderRow(item, false))}
                            </div>
                          </div>
                        ))}
                      </div>
                    )}

                    {dictSearch.hasMore && (
                      <div className="flex justify-center pt-1">
                        <button
                          type="button"
                          onClick={() => setDictPages((p) => p + 1)}
                          className="px-6 py-2.5 rounded-xl bg-slate-900 hover:bg-slate-800 text-white text-xs font-extrabold"
                        >
                          {ft.more}
                          {remainingCount ? ` (${remainingCount})` : ''}
                        </button>
                      </div>
                    )}
                  </div>
                )}

                {selectedDictWord && (
                  <div
                    className="fixed inset-0 z-50 bg-slate-950/60 backdrop-blur-xs flex items-end sm:items-center justify-center p-0 sm:p-4"
                    onClick={() => setSelectedDictWord(null)}
                  >
                    <div
                      className="bg-white w-full sm:max-w-2xl max-h-[90vh] overflow-y-auto rounded-t-3xl sm:rounded-2xl border border-slate-200 p-5 sm:p-6 space-y-4 shadow-xl"
                      onClick={(e) => e.stopPropagation()}
                    >
                      <div className="flex items-start justify-between gap-3">
                        <h2 className="text-2xl sm:text-3xl font-black text-slate-900">
                          {selectedDictWord.word}
                        </h2>
                        <button
                          type="button"
                          aria-label={ft.close}
                          onClick={() => setSelectedDictWord(null)}
                          className="p-1.5 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700"
                        >
                          <X className="w-4 h-4" />
                        </button>
                      </div>

                      <div className="flex flex-wrap items-center gap-2">
                        <button
                          type="button"
                          onClick={() => speakWord(selectedDictWord.word)}
                          className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-slate-100 hover:bg-slate-200 text-xs font-extrabold text-slate-800"
                        >
                          <Volume2 className="w-4 h-4" />
                          <span>{ui.pronounce_label}</span>
                        </button>
                        <button
                          type="button"
                          onClick={() => toggleFavoriteWord(selectedDictWord.word)}
                          className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-extrabold border ${
                            favoriteWords.includes(selectedDictWord.word)
                              ? 'bg-amber-100 border-amber-300 text-amber-900'
                              : 'bg-white border-slate-200 text-slate-700'
                          }`}
                        >
                          <Star className="w-4 h-4" />
                          <span>
                            {favoriteWords.includes(selectedDictWord.word)
                              ? ui.in_favorite_label
                              : ui.add_favorite_label}
                          </span>
                        </button>
                      </div>

                      <div className="space-y-3">
                        {(selectedDictWord.senses && selectedDictWord.senses.length > 0
                          ? selectedDictWord.senses
                          : [makeFerhengSense(selectedDictWord)]
                        ).map((sense, sIdx, all) => (
                          <div
                            key={`sense-${sIdx}`}
                            className="p-4 rounded-xl bg-slate-50 border border-slate-200 space-y-2 text-sm"
                          >
                            <div className="flex items-center gap-2">
                              {all.length > 1 && (
                                <span className="w-6 h-6 rounded-full bg-slate-900 text-white text-xs font-black flex items-center justify-center">
                                  {sIdx + 1}
                                </span>
                              )}
                              {sense.pos && (
                                <span className="px-2.5 py-0.5 rounded-full text-xs font-extrabold bg-brand-50 text-brand-700">
                                  {getFerhengPosLabel(sense.pos, selectedLang)}
                                </span>
                              )}
                            </div>
                            {sense.meaning_tr && (
                              <div>
                                <span className="text-[11px] font-extrabold text-slate-400 uppercase mr-2">
                                  Türkçe
                                </span>
                                <span className="font-bold text-slate-900">
                                  {sense.meaning_tr}
                                </span>
                              </div>
                            )}
                            {sense.meaning_en && (
                              <div>
                                <span className="text-[11px] font-extrabold text-slate-400 uppercase mr-2">
                                  English
                                </span>
                                <span className="font-bold text-slate-900">
                                  {sense.meaning_en}
                                </span>
                              </div>
                            )}
                            {sense.meaning_ku && (
                              <div>
                                <span className="text-[11px] font-extrabold text-slate-400 uppercase mr-2">
                                  Kurmancî
                                </span>
                                <span className="font-semibold text-slate-800">
                                  {sense.meaning_ku}
                                </span>
                              </div>
                            )}
                            {sense.example_sentence && (
                              <div className="pt-1 text-sm">
                                <span className="text-xs font-extrabold text-brand-700 mr-2">
                                  {ft.example}:
                                </span>
                                <span className="font-semibold text-slate-800 italic">
                                  {sense.example_sentence}
                                </span>
                              </div>
                            )}
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                )}
              </section>
            );
          })()}

        {activeView === 'admin' && (
          <section className="space-y-6">
            {!isAdmin ? (
              <div className="max-w-md mx-auto bg-white border border-slate-200 rounded-2xl p-6 space-y-4 shadow-xs">
                <div className="flex items-center gap-2 text-lg font-black text-slate-900">
                  <Lock className="w-5 h-5 text-brand-700" />
                  <span>{isPasswordRecovery ? 'Yeni yönetici şifresi belirle' : ui.admin_login_title}</span>
                </div>
                <p className="text-xs text-slate-500">
                  {isPasswordRecovery
                    ? 'E-postanıza gelen güvenli bağlantıyı doğruladınız. Yeni şifrenizi belirleyin.'
                    : 'Yönetici hesabınızın e-posta adresi ve şifresiyle giriş yapın.'}
                </p>

                {passcodeError && (
                  <div className="p-3 rounded-xl bg-red-50 border border-red-200 text-red-700 text-xs font-bold">
                    {passcodeError}
                  </div>
                )}
                {recoveryEmailSent && !isPasswordRecovery && (
                  <div className="p-3 rounded-xl bg-emerald-50 border border-emerald-200 text-emerald-800 text-xs font-bold">
                    Şifre yenileme bağlantısı e-posta adresinize gönderildi. Gelen kutunuzu ve spam klasörünü kontrol edin.
                  </div>
                )}

                {isPasswordRecovery ? (
                  <form onSubmit={handleAdminPasswordUpdate} className="space-y-3">
                    <input
                      type="password"
                      autoComplete="new-password"
                      value={newAdminPassword}
                      onChange={(e) => setNewAdminPassword(e.target.value)}
                      placeholder="Yeni şifre (en az 8 karakter)"
                      minLength={8}
                      required
                      className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm"
                    />
                    <input
                      type="password"
                      autoComplete="new-password"
                      value={confirmAdminPassword}
                      onChange={(e) => setConfirmAdminPassword(e.target.value)}
                      placeholder="Yeni şifreyi tekrar yazın"
                      minLength={8}
                      required
                      className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm"
                    />
                    <button
                      type="submit"
                      disabled={authLoading}
                      className="w-full py-2.5 rounded-xl bg-brand-700 hover:bg-brand-800 disabled:opacity-60 text-white text-sm font-extrabold"
                    >
                      {authLoading ? 'Şifre güncelleniyor…' : 'Yeni şifreyi kaydet'}
                    </button>
                  </form>
                ) : (
                  <>
                    <form onSubmit={handleAdminLogin} className="space-y-3">
                      <input
                        type="email"
                        autoComplete="username"
                        value={adminEmail}
                        onChange={(e) => setAdminEmail(e.target.value)}
                        placeholder="E-posta adresi"
                        required
                        className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm"
                      />
                      <input
                        type="password"
                        autoComplete="current-password"
                        value={adminPassword}
                        onChange={(e) => setAdminPassword(e.target.value)}
                        placeholder="Şifre"
                        required
                        className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm"
                      />
                      <button
                        type="submit"
                        disabled={authLoading}
                        className="w-full py-2.5 rounded-xl bg-brand-700 hover:bg-brand-800 disabled:opacity-60 text-white text-sm font-extrabold"
                      >
                        {authLoading ? 'Giriş yapılıyor…' : ui.admin_login_btn}
                      </button>
                    </form>
                    <button
                      type="button"
                      onClick={handleForgotPassword}
                      disabled={authLoading}
                      className="w-full text-center text-sm font-bold text-brand-700 hover:underline disabled:opacity-60"
                    >
                      {authLoading ? 'E-posta gönderiliyor…' : 'Şifremi unuttum'}
                    </button>
                  </>
                )}
              </div>
            ) : (
              <>
                <div className="bg-white border border-slate-200 rounded-2xl p-4 sm:p-5 flex flex-wrap items-center justify-between gap-3">
                  <div className="flex items-center gap-2">
                    <LayoutDashboard className="w-5 h-5 text-brand-700" />
                    <h1 className="text-lg sm:text-xl font-black text-slate-900">
                      Panela Rêveberiyê (KurdiKlass)
                    </h1>
                  </div>

                  <button
                    type="button"
                    onClick={handleAdminLogout}
                    className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl bg-slate-100 hover:bg-slate-200 text-xs font-extrabold text-slate-800"
                  >
                    <LogOut className="w-3.5 h-3.5" />
                    <span>{ui.admin_logout_btn}</span>
                  </button>
                </div>

                {formMessage && (
                  <div className="p-3.5 rounded-2xl bg-emerald-50 border border-emerald-200 text-emerald-800 text-xs font-bold">
                    {formMessage}
                  </div>
                )}

                {uploadPercent > 0 && (
                  <div className="bg-white border border-slate-200 rounded-2xl p-3 space-y-1">
                    <div className="flex justify-between text-xs font-bold text-slate-700">
                      <span>Dosya tê barkirin...</span>
                      <span>{uploadPercent}%</span>
                    </div>
                    <div className="w-full h-2 bg-slate-100 rounded-full overflow-hidden">
                      <div
                        className="h-full bg-brand-700 transition-all"
                        style={{ width: `${uploadPercent}%` }}
                      />
                    </div>
                  </div>
                )}

                <div className="bg-white border border-slate-200 rounded-2xl p-5 sm:p-6 space-y-4">
                  <div className="flex items-center justify-between">
                    <h2 className="text-lg font-black text-slate-900">
                      {editingMaterialId
                        ? ui.admin_edit_material_title
                        : ui.admin_add_material_title}
                    </h2>
                    {editingMaterialId && (
                      <button
                        type="button"
                        onClick={resetMaterialForm}
                        className="px-3 py-1 rounded-lg bg-slate-100 text-xs font-bold text-slate-700"
                      >
                        Betal Bike
                      </button>
                    )}
                  </div>

                  <form
                    onSubmit={handleSaveMaterial}
                    className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4"
                  >
                    <div className="sm:col-span-2">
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
                            {c.name}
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
                        {DEFAULT_MEDIA_TYPES.map((m) => (
                          <option key={m.id} value={m.id}>
                            {m.label}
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

                    <div className="sm:col-span-2 lg:col-span-3">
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

                    <div className="sm:col-span-2 flex gap-2">
                      <input
                        type="text"
                        value={contentUrl}
                        onChange={(e) => setContentUrl(e.target.value)}
                        placeholder="URL-ya naverokê (Vîdyo, PDF, Slayt...)"
                        className="flex-1 px-3 py-2 rounded-xl border border-slate-300 text-sm"
                      />
                      <label className="px-3.5 py-2 rounded-xl bg-slate-100 hover:bg-slate-200 text-xs font-extrabold cursor-pointer flex items-center gap-1.5 shrink-0">
                        <Upload className="w-3.5 h-3.5" />
                        <span>
                          {uploadingContent
                            ? '...'
                            : ui.admin_upload_content_btn}
                        </span>
                        <input
                          type="file"
                          accept={ACCEPTED_CONTENT_TYPES}
                          onChange={handleContentFileUpload}
                          className="hidden"
                        />
                      </label>
                    </div>

                    <div className="flex gap-2">
                      <input
                        type="text"
                        value={thumbnailUrl}
                        onChange={(e) => setThumbnailUrl(e.target.value)}
                        placeholder="URL-ya wêneyê bergê"
                        className="flex-1 px-3 py-2 rounded-xl border border-slate-300 text-sm"
                      />
                      <label className="px-3 py-2 rounded-xl bg-slate-100 hover:bg-slate-200 text-xs font-extrabold cursor-pointer flex items-center gap-1 shrink-0">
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

                    <div className="sm:col-span-2">
                      <label className="block text-xs font-bold text-slate-700 mb-1">
                        {ui.guide_heading}
                      </label>
                      <textarea
                        rows={2}
                        value={teacherGuide}
                        onChange={(e) => setTeacherGuide(e.target.value)}
                        className="w-full px-3 py-2 rounded-xl border border-slate-300 text-sm"
                      />
                    </div>

                    <div className="flex flex-col justify-end gap-2">
                      <label className="px-3 py-2 rounded-xl bg-slate-100 hover:bg-slate-200 text-xs font-extrabold cursor-pointer flex items-center justify-center gap-1.5">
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

                    <div className="sm:col-span-2 lg:col-span-3 flex justify-end">
                      <button
                        type="submit"
                        disabled={saving}
                        className="px-6 py-2.5 rounded-xl bg-brand-700 hover:bg-brand-800 text-white text-xs font-extrabold"
                      >
                        {saving
                          ? 'Tê tomarkirin...'
                          : editingMaterialId
                          ? ui.admin_update_material_btn
                          : ui.admin_save_material_btn}
                      </button>
                    </div>
                  </form>
                </div>

                <div className="bg-white border border-slate-200 rounded-2xl p-5 sm:p-6 space-y-3">
                  <h2 className="text-base font-black text-slate-900">
                    Materyalên Tomarkirî ({materials.length})
                  </h2>
                  <div className="divide-y divide-slate-100">
                    {materials.map((m) => (
                      <div
                        key={m.id}
                        className="py-3 flex flex-wrap items-center justify-between gap-2"
                      >
                        <div>
                          <div className="text-sm font-extrabold text-slate-900">
                            {m.title}
                          </div>
                          <div className="text-xs text-slate-500">
                            {m.category} • {m.media_type} • {m.level}
                          </div>
                        </div>
                        <div className="flex items-center gap-2">
                          <button
                            type="button"
                            onClick={() => handleEditMaterial(m)}
                            className="p-2 rounded-lg bg-slate-100 hover:bg-slate-200 text-slate-700"
                          >
                            <Edit3 className="w-4 h-4" />
                          </button>
                          <button
                            type="button"
                            onClick={() => handleDeleteMaterial(m.id)}
                            className="p-2 rounded-lg bg-red-50 hover:bg-red-100 text-red-700"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="bg-white border border-slate-200 rounded-2xl p-5 sm:p-6 space-y-5">
                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <h2 className="text-lg font-black text-slate-900">
                      Rêveberiya Lîstik û Rahênanan
                    </h2>
                    <button
                      type="button"
                      onClick={handleResetAllGamesInAdmin}
                      className="px-3.5 py-1.5 rounded-xl bg-red-50 hover:bg-red-100 text-red-700 text-xs font-extrabold"
                    >
                      Hemû Lîstikan Paqij Bike
                    </button>
                  </div>

                  {exMsg && (
                    <div className="p-3 rounded-xl bg-emerald-50 border border-emerald-200 text-emerald-800 text-xs font-bold">
                      {exMsg}
                    </div>
                  )}

                  <form
                    onSubmit={handleCreateExercise}
                    className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4"
                  >
                    <div>
                      <label className="block text-xs font-bold text-slate-700 mb-1">
                        Navê Yekîneyê / Lîstikê
                      </label>
                      <input
                        type="text"
                        value={exUnitTitle}
                        onChange={(e) => setExUnitTitle(e.target.value)}
                        className="w-full px-3 py-2 rounded-xl border border-slate-300 text-sm"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-bold text-slate-700 mb-1">
                        Cureyê Rahênan / Lîstikê
                      </label>
                      <select
                        value={exType}
                        onChange={(e) => setExType(e.target.value)}
                        className="w-full px-3 py-2 rounded-xl border border-slate-300 text-sm"
                      >
                        <option value="choice">Hilbijartin (Choice)</option>
                        <option value="sentence">Hevok (Sentence)</option>
                        <option value="match">Hevberkirin (Match: Peyv=Wêne)</option>
                        <option value="first_letter">Tîpa Pêşîn (First Letter)</option>
                        <option value="memory">Lîstika Bîrê (Memory: Tîp=Peyv)</option>
                        <option value="missing_letter">Tîpa Kêm (Missing Letter)</option>
                        <option value="fill">Valahî Dagirtin (Fill)</option>
                      </select>
                    </div>

                    <div>
                      <label className="block text-xs font-bold text-slate-700 mb-1">
                        Bersiva Rast
                      </label>
                      <input
                        type="text"
                        required
                        value={exCorrectAnswer}
                        onChange={(e) => setExCorrectAnswer(e.target.value)}
                        className="w-full px-3 py-2 rounded-xl border border-slate-300 text-sm"
                      />
                    </div>

                    <div className="sm:col-span-2 lg:col-span-3">
                      <label className="block text-xs font-bold text-slate-700 mb-1">
                        Pirs / Sernav
                      </label>
                      <input
                        type="text"
                        required
                        value={exQuestion}
                        onChange={(e) => setExQuestion(e.target.value)}
                        className="w-full px-3 py-2 rounded-xl border border-slate-300 text-sm"
                      />
                    </div>

                    <div className="sm:col-span-2">
                      <label className="block text-xs font-bold text-slate-700 mb-1">
                        Vebijêrk (Her rêzek yek)
                      </label>
                      <textarea
                        rows={3}
                        value={exOptionsRaw}
                        onChange={(e) => setExOptionsRaw(e.target.value)}
                        className="w-full px-3 py-2 rounded-xl border border-slate-300 text-sm"
                      />
                    </div>

                    <div className="space-y-3">
                      <div>
                        <label className="block text-xs font-bold text-slate-700 mb-1">
                          Peyva Armanc / Ravekirin
                        </label>
                        <input
                          type="text"
                          value={exExplanation}
                          onChange={(e) => setExExplanation(e.target.value)}
                          className="w-full px-3 py-2 rounded-xl border border-slate-300 text-sm"
                        />
                      </div>
                      <div>
                        <label className="block text-xs font-bold text-slate-700 mb-1">
                          URL-ya Wêneyî
                        </label>
                        <input
                          type="text"
                          value={exImageUrl}
                          onChange={(e) => setExImageUrl(e.target.value)}
                          className="w-full px-3 py-2 rounded-xl border border-slate-300 text-sm"
                        />
                      </div>
                    </div>

                    <div className="sm:col-span-2 lg:col-span-3 flex justify-end">
                      <button
                        type="submit"
                        disabled={exSaving}
                        className="px-5 py-2.5 rounded-xl bg-brand-700 hover:bg-brand-800 text-white text-xs font-extrabold"
                      >
                        {exSaving ? '...' : '+ Lîstik / Rahênan Zêde Bike'}
                      </button>
                    </div>
                  </form>

                  <div className="divide-y divide-slate-100 pt-2">
                    {exercises.map((ex) => (
                      <div
                        key={ex.id}
                        className="py-2.5 flex flex-wrap items-center justify-between gap-2"
                      >
                        <div>
                          <span className="text-xs font-extrabold text-brand-700 mr-2">
                            [{ex.exercise_type}]
                          </span>
                          <span className="text-sm font-bold text-slate-900">
                            {ex.question_text}
                          </span>
                          <span className="text-xs text-slate-500 ml-2">
                            ({ex.unit_title})
                          </span>
                        </div>
                        <div className="flex items-center gap-2">
                          <button
                            type="button"
                            onClick={() => setEditingGameExercise(ex)}
                            className="px-2.5 py-1 rounded-lg bg-slate-100 hover:bg-slate-200 text-xs font-bold text-slate-700"
                          >
                            Biguherîne
                          </button>
                          <button
                            type="button"
                            onClick={() => handleDeleteExercise(ex.id)}
                            className="p-1.5 rounded-lg bg-red-50 hover:bg-red-100 text-red-700"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="bg-white border border-slate-200 rounded-2xl p-5 sm:p-6 space-y-4">
                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <h2 className="text-lg font-black text-slate-900">
                      Bankeya Peyvên ALFABE ({alfabeWords.length})
                    </h2>
                    <button
                      type="button"
                      onClick={handleResetAlfabeWords}
                      className="px-3 py-1.5 rounded-xl bg-slate-100 hover:bg-slate-200 text-xs font-extrabold text-slate-700"
                    >
                      Vegerîne Destpêkê
                    </button>
                  </div>

                  {alfabeMsg && (
                    <div className="p-3 rounded-xl bg-emerald-50 border border-emerald-200 text-emerald-800 text-xs font-bold">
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
                      {KURDISH_LETTERS_POOL.map((l) => (
                        <option key={l} value={l}>
                          Tîp: {l}
                        </option>
                      ))}
                    </select>
                    <input
                      type="text"
                      required
                      value={newWordText}
                      onChange={(e) => setNewWordText(e.target.value)}
                      placeholder="Peyva nû..."
                      className="px-3 py-2 rounded-xl border border-slate-300 text-sm"
                    />
                    <input
                      type="text"
                      value={newWordImageUrl}
                      onChange={(e) => setNewWordImageUrl(e.target.value)}
                      placeholder="URL-ya wêneyî (opsiyonel)"
                      className="px-3 py-2 rounded-xl border border-slate-300 text-sm"
                    />
                    <button
                      type="submit"
                      className="px-4 py-2 rounded-xl bg-brand-700 hover:bg-brand-800 text-white text-xs font-extrabold"
                    >
                      + Peyv Zêde Bike
                    </button>
                  </form>

                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 pt-1">
                    {alfabeWords.map((w) => (
                      <div
                        key={w.id}
                        className="flex items-center gap-3 p-3 rounded-xl bg-slate-50 border border-slate-200"
                      >
                        <div className="w-14 h-14 shrink-0 rounded-lg bg-white border border-slate-200 overflow-hidden flex items-center justify-center">
                          {w.image_url ? (
                            <img src={w.image_url} alt={w.word} className="w-full h-full object-cover" />
                          ) : (
                            <span className="text-xl font-black text-slate-300">{inferFirstLetter(w)}</span>
                          )}
                        </div>
                        <div className="min-w-0 flex-1">
                          <div className="text-xs font-black text-brand-700">{inferFirstLetter(w)}</div>
                          <div className="text-sm font-bold text-slate-800 truncate">{w.word}</div>
                          <button
                            type="button"
                            onClick={(e) => handleTriggerInlinePhotoUpload(e, { wordItem: w })}
                            disabled={inlinePhotoSaving}
                            className="mt-1 text-[11px] font-extrabold text-blue-700 hover:text-blue-900 disabled:opacity-50"
                          >
                            {w.image_url ? 'Görseli değiştir' : '＋ Görsel yükle'}
                          </button>
                        </div>
                        <button
                          type="button"
                          onClick={() => handleDeleteAlfabeWord(w.id)}
                          aria-label={w.word + ' kelimesini sil'}
                          className="shrink-0 p-2 rounded-lg text-slate-400 hover:text-red-600 hover:bg-red-50"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="bg-white border border-slate-200 rounded-2xl p-5 sm:p-6 space-y-4">
                  <h2 className="text-lg font-black text-slate-900">
                    Rêveberiya Ferhengê (Peyva Nû Zêde Bike)
                  </h2>

                  {dictMsg && (
                    <div className="p-3 rounded-xl bg-emerald-50 border border-emerald-200 text-emerald-800 text-xs font-bold">
                      {dictMsg}
                    </div>
                  )}

                  <form
                    onSubmit={handleAddDictionaryEntry}
                    className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3"
                  >
                    <input
                      type="text"
                      required
                      value={newDictWord}
                      onChange={(e) => setNewDictWord(e.target.value)}
                      placeholder="Peyv (Kurmancî)"
                      className="px-3 py-2 rounded-xl border border-slate-300 text-sm"
                    />
                    <input
                      type="text"
                      value={newDictPos}
                      onChange={(e) => setNewDictPos(e.target.value)}
                      placeholder="Cure (navdêr, lêker...)"
                      className="px-3 py-2 rounded-xl border border-slate-300 text-sm"
                    />
                    <input
                      type="text"
                      value={newDictMeaningKu}
                      onChange={(e) => setNewDictMeaningKu(e.target.value)}
                      placeholder="Wate (Kurmancî)"
                      className="px-3 py-2 rounded-xl border border-slate-300 text-sm"
                    />
                    <input
                      type="text"
                      value={newDictMeaningTr}
                      onChange={(e) => setNewDictMeaningTr(e.target.value)}
                      placeholder="Karşılığı (Türkçe)"
                      className="px-3 py-2 rounded-xl border border-slate-300 text-sm"
                    />
                    <input
                      type="text"
                      value={newDictMeaningEn}
                      onChange={(e) => setNewDictMeaningEn(e.target.value)}
                      placeholder="Meaning (English)"
                      className="px-3 py-2 rounded-xl border border-slate-300 text-sm"
                    />
                    <input
                      type="text"
                      value={newDictExample}
                      onChange={(e) => setNewDictExample(e.target.value)}
                      placeholder="Hevoka mînak"
                      className="px-3 py-2 rounded-xl border border-slate-300 text-sm"
                    />
                    <div className="sm:col-span-2 lg:col-span-3 flex justify-end">
                      <button
                        type="submit"
                        className="px-5 py-2 rounded-xl bg-brand-700 hover:bg-brand-800 text-white text-xs font-extrabold"
                      >
                        + Li Ferhengê Tomar Bike
                      </button>
                    </div>
                  </form>

                  <div className="border-t border-slate-100 pt-4 space-y-3">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <h3 className="text-sm font-black text-slate-800">
                        Hemû Peyvên Ferhengê ({dictTotalWords || allDictionaryWords.length}) — Biguherîne
                      </h3>
                    </div>

                    {editingDictKey && (
                      <form
                        onSubmit={handleSaveEditedDictEntry}
                        className="p-4 rounded-2xl bg-slate-50 border border-slate-200 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3"
                      >
                        <input
                          type="text"
                          required
                          value={editingDictWord}
                          onChange={(e) => setEditingDictWord(e.target.value)}
                          placeholder="Peyv"
                          className="px-3 py-2 rounded-xl border border-slate-300 bg-white text-sm"
                        />
                        <input
                          type="text"
                          value={editingDictPos}
                          onChange={(e) => setEditingDictPos(e.target.value)}
                          placeholder="Cure"
                          className="px-3 py-2 rounded-xl border border-slate-300 bg-white text-sm"
                        />
                        <input
                          type="text"
                          value={editingDictKu}
                          onChange={(e) => setEditingDictKu(e.target.value)}
                          placeholder="Wate (KU)"
                          className="px-3 py-2 rounded-xl border border-slate-300 bg-white text-sm"
                        />
                        <input
                          type="text"
                          value={editingDictTr}
                          onChange={(e) => setEditingDictTr(e.target.value)}
                          placeholder="Wate (TR)"
                          className="px-3 py-2 rounded-xl border border-slate-300 bg-white text-sm"
                        />
                        <input
                          type="text"
                          value={editingDictEn}
                          onChange={(e) => setEditingDictEn(e.target.value)}
                          placeholder="Wate (EN)"
                          className="px-3 py-2 rounded-xl border border-slate-300 bg-white text-sm"
                        />
                        <input
                          type="text"
                          value={editingDictExample}
                          onChange={(e) =>
                            setEditingDictExample(e.target.value)
                          }
                          placeholder="Hevoka mînak"
                          className="px-3 py-2 rounded-xl border border-slate-300 bg-white text-sm"
                        />
                        <div className="sm:col-span-2 lg:col-span-3 flex justify-end gap-2">
                          <button
                            type="button"
                            onClick={() => {
                              setEditingDictKey('');
                              setEditingDictId(null);
                            }}
                            className="px-4 py-2 rounded-xl bg-slate-200 text-xs font-extrabold text-slate-800"
                          >
                            Betal
                          </button>
                          <button
                            type="submit"
                            className="px-5 py-2 rounded-xl bg-brand-700 hover:bg-brand-800 text-white text-xs font-extrabold"
                          >
                            Peyvê Tomar Bike
                          </button>
                        </div>
                      </form>
                    )}

                    <input
                      type="text"
                      value={adminDictQuery}
                      onChange={(e) => setAdminDictQuery(e.target.value)}
                      placeholder="Peyvê bigere (şapkasız jî dibe)..."
                      className="w-full max-w-md px-3 py-2 rounded-xl border border-slate-300 text-sm"
                    />
                    <p className="text-[11px] font-semibold text-slate-500">
                      {adminDictRows.length >= 200
                        ? 'Yekem 200 encam tên nîşandan. Ji bo peyvên din lêgerînê bikar bîne.'
                        : `${adminDictRows.length} encam`}
                    </p>

                    <div className="max-h-72 overflow-y-auto divide-y divide-slate-100 border border-slate-100 rounded-xl px-3">
                      {adminDictRows.map((dItem, idx) => (
                        <div
                          key={`${dItem.word}-${idx}`}
                          className="py-2 flex items-center justify-between gap-2 text-xs"
                        >
                          <div>
                            <span className="font-extrabold text-slate-900 mr-2">
                              {dItem.word}
                            </span>
                            <span className="text-slate-500">
                              {dItem.meaning_tr || dItem.meaning_ku}
                            </span>
                          </div>
                          <button
                            type="button"
                            onClick={() => handleStartEditDictEntry(dItem)}
                            className="px-2.5 py-1 rounded-lg bg-slate-100 hover:bg-slate-200 font-bold text-slate-700"
                          >
                            Biguherîne
                          </button>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>

                <TextEditorPanel
                  catalog={textCatalog}
                  catalogIndex={textCatalogIndex}
                  overrides={customTranslations}
                  langOptions={LANGUAGE_OPTIONS}
                  onSave={handleSaveSiteText}
                  onReset={handleResetSiteText}
                />
              </>
            )}
          </section>
        )}
      </main>

      <SiteFooter
        t={siteText}
        onNavigate={navigateTo}
        paths={VIEW_PATHS}
        languageOptions={LANGUAGE_OPTIONS}
        onLang={setSelectedLang}
      />

      <BottomBar t={siteText} activeView={activeView} onNavigate={navigateTo} paths={VIEW_PATHS} />

      {isAdmin && !isPasswordRecovery && (
        <InlineTextEditor
          active={textEditMode}
          onToggle={() => setTextEditMode((v) => !v)}
          catalog={textCatalog}
          catalogIndex={textCatalogIndex}
          overrides={customTranslations}
          lang={selectedLang}
          langOptions={LANGUAGE_OPTIONS}
          onSave={handleSaveSiteText}
          onReset={handleResetSiteText}
        />
      )}

      {editingGameExercise && (
        <AdminGameEditorModal
          exercise={editingGameExercise}
          onClose={() => setEditingGameExercise(null)}
          onSaved={async () => {
            await fetchExercises();
            setExMsg('Lîstik hate nûkirin.');
          }}
          onUploadImage={(file, folder) => uploadFileToStorage(file, folder)}
        />
      )}
    </div>
  );
}
