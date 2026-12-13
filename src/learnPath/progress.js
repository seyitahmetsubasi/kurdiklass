// Pêşveçûna Rêya Hînbûnê di localStorage ya gerokê de tê tomarkirin.
// Malper hesabên xwendekaran tune ne, loma her gerok pêşveçûna xwe digire.

export const PATH_STORAGE_KEY = 'kurdiklass_path_v1';
export const MAX_HEARTS = 5;
export const HEART_REGEN_MS = 15 * 60 * 1000; // 1 dil her 15 deqîqe

export const XP_LESSON = 10;
export const XP_PERFECT_BONUS = 5;
export const XP_PRACTICE = 5;

const emptyProgress = () => ({
  done: {},
  hearts: MAX_HEARTS,
  heartsAt: Date.now()
});

export function loadProgress() {
  try {
    const raw = localStorage.getItem(PATH_STORAGE_KEY);
    if (!raw) return emptyProgress();
    const parsed = JSON.parse(raw);
    return {
      ...emptyProgress(),
      ...parsed,
      done: parsed && typeof parsed.done === 'object' && parsed.done ? parsed.done : {}
    };
  } catch {
    return emptyProgress();
  }
}

export function saveProgress(progress) {
  try {
    localStorage.setItem(PATH_STORAGE_KEY, JSON.stringify(progress));
  } catch {}
}

// Dilên ku bi demê re vegeriyane hesab dike.
export function regenHearts(progress, now = Date.now()) {
  const hearts = Number(progress.hearts);
  const base = Number(progress.heartsAt) || now;
  if (!Number.isFinite(hearts) || hearts >= MAX_HEARTS) {
    return hearts === MAX_HEARTS ? progress : { ...progress, hearts: MAX_HEARTS };
  }
  const gained = Math.floor(Math.max(0, now - base) / HEART_REGEN_MS);
  if (gained <= 0) return progress;
  const next = Math.min(MAX_HEARTS, Math.max(0, hearts) + gained);
  return {
    ...progress,
    hearts: next,
    heartsAt: next >= MAX_HEARTS ? now : base + gained * HEART_REGEN_MS
  };
}

export function msUntilNextHeart(progress, now = Date.now()) {
  if (progress.hearts >= MAX_HEARTS) return 0;
  const base = Number(progress.heartsAt) || now;
  return Math.max(0, HEART_REGEN_MS - ((now - base) % HEART_REGEN_MS));
}

export function loseHeart(progress, now = Date.now()) {
  const current = regenHearts(progress, now);
  if (current.hearts <= 0) return current;
  return {
    ...current,
    hearts: current.hearts - 1,
    heartsAt: current.hearts >= MAX_HEARTS ? now : current.heartsAt
  };
}

export function gainHeart(progress, now = Date.now()) {
  const current = regenHearts(progress, now);
  const hearts = Math.min(MAX_HEARTS, current.hearts + 1);
  return { ...current, hearts, heartsAt: hearts >= MAX_HEARTS ? now : current.heartsAt };
}

export function markLessonDone(progress, lessonId, mistakes) {
  const prev = progress.done[lessonId];
  return {
    ...progress,
    done: {
      ...progress.done,
      [lessonId]: {
        times: (prev?.times || 0) + 1,
        best: prev ? Math.min(prev.best, mistakes) : mistakes,
        at: new Date().toISOString()
      }
    }
  };
}

// Rojên herêmî wek YYYY-MM-DD (ji bo rêza rojane).
export function localDay(date = new Date()) {
  const y = date.getFullYear();
  const m = String(date.getMonth() + 1).padStart(2, '0');
  const d = String(date.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

export function previousDay(dayStr) {
  const [y, m, d] = dayStr.split('-').map(Number);
  const date = new Date(y, m - 1, d);
  date.setDate(date.getDate() - 1);
  return localDay(date);
}
