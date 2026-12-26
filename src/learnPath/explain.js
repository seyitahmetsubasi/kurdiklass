// Ravekirina bersiva şaş (wek Busuu / Babbel / Duolingo).
// Tenê ji daneyên dersê tê: wateya bijartina şagirt û ya bersiva rast,
// cihê şaş di hevok/peyvê de, û nota Rêberê ya ku behsa peyvê dike.
// Tu qaîdeya nû ya rêzimanê li vir nayê nivîsîn.

import { foldTyped, normTyped } from './typed';

// Nivîsê ji bo berhevdanê sade dike: tîpên biçûk, bê xalbendî.
export function normKu(text) {
  return String(text || '')
    .toLowerCase()
    .replace(/[^\p{L}\p{N}]+/gu, ' ')
    .trim();
}

// Gelo nivîs peyveke Kurmancî (wek peyveke tevahî) tê de heye?
export function mentionsWord(text, ku) {
  const w = normKu(ku);
  if (!w) return false;
  return ` ${normKu(text)} `.includes(` ${w} `);
}

// Nivîsên Kurmancî yên di nava [ ] de (Rêber wan wisa nîşan dide).
function bracketed(text) {
  const out = [];
  String(text || '').replace(/\[([^\]]+)\]/g, (_, k) => {
    out.push(k);
    return '';
  });
  return out.join(' · ');
}

// Peyvên yekîneyê yên ku nota Rêberê behsa wan dike:
// mînakên bi { word }, mînakên Kurmancî yên { ku }, û [peyv] di sernav/nivîsê de.
export function tipWordIds(tip, localizedTip, words) {
  const ids = new Set();
  (tip.examples || []).forEach((ex) => {
    if (ex.word) ids.add(ex.word);
  });
  const kuText = [
    ...(tip.examples || []).filter((ex) => ex.ku).map((ex) => ex.ku),
    bracketed(localizedTip && localizedTip.title),
    bracketed(localizedTip && localizedTip.body)
  ].join(' · ');
  (words || []).forEach((w) => {
    if (w.ku && mentionsWord(kuText, w.ku)) ids.add(w.id);
  });
  return [...ids];
}

// Rêza herî dirêj a hevpar (LCS): kîjan perçe li cihê xwe ne.
export function markInOrder(mine, right) {
  const n = mine.length;
  const m = right.length;
  const dp = Array.from({ length: n + 1 }, () => new Array(m + 1).fill(0));
  for (let i = n - 1; i >= 0; i -= 1) {
    for (let j = m - 1; j >= 0; j -= 1) {
      dp[i][j] = mine[i] === right[j] ? dp[i + 1][j + 1] + 1 : Math.max(dp[i + 1][j], dp[i][j + 1]);
    }
  }
  const ok = new Array(n).fill(false);
  let i = 0;
  let j = 0;
  while (i < n && j < m) {
    if (mine[i] === right[j]) {
      ok[i] = true;
      i += 1;
      j += 1;
    } else if (dp[i + 1][j] >= dp[i][j + 1]) {
      i += 1;
    } else {
      j += 1;
    }
  }
  return mine.map((text, k) => ({ text, ok: ok[k] }));
}

// Nota Rêberê ya herî nêzîk: pêşî ya ku behsa her du peyvan dike
// (bijartina şagirt û bersiva rast), wekî din ya ku behsa bersivê dike.
// needBoth: ji bo pirsên peyvê (wêne, werger, tîp) tenê nota ku her duyan dide ber hev.
export function pickTip(tips, answerId, chosenId, { needBoth = false } = {}) {
  const list = Array.isArray(tips) ? tips : [];
  if (!answerId) return null;
  const withAnswer = list.filter((tip) => (tip.wordIds || []).includes(answerId));
  if (chosenId && chosenId !== answerId) {
    const both = withAnswer.find((tip) => tip.wordIds.includes(chosenId));
    if (both) return both;
  }
  if (needBoth) return null;
  return withAnswer[0] || null;
}

/**
 * Ravekirina bersiva şaş ji bo rahênanekê.
 * Encam:
 *  - answerGloss: wateya bersiva rast (an peyva Kurmancî ji bo wateyê)
 *  - mine: { text, gloss } bijartina şagirt (ji bo vebijêrkan)
 *  - tokens: [{ text, ok }] perçe/peyvên ku şagirt danîn (build/order)
 *  - joiner: '' (build) an ' ' (order)
 *  - letter: { mine, right, index } peyva bi tîpa şagirt û ya rast
 *  - tip: { title, body } nota Rêberê (heke hebe)
 * null: tiştekî ku were gotin tune.
 */
export function wrongFeedback(ex, value) {
  if (!ex || value == null) return null;
  const info = ex.explain || {};
  const gloss = info.gloss || {};
  const ids = info.ids || {};
  const out = {};

  if (ex.type === 'build' || ex.type === 'order') {
    if (!Array.isArray(value) || !value.length) return null;
    const mine = value.map((i) => ex.tiles[i]);
    out.tokens = markInOrder(mine, ex.answer || []);
    out.joiner = ex.type === 'build' ? '' : ' ';
    out.tip = pickTip(ex.tips, info.answerId, null);
  } else if (ex.type === 'type') {
    // Bersiva nivîskî: nivîsa şagirt; di hevokê de peyvên ne li cihê xwe bi sor.
    const mine = String(value).trim();
    if (!mine) return null;
    const key = normTyped(mine);
    if (ex.mode === 'sentence' || ex.mode === 'transform') {
      const words = normTyped(mine).split(' ').filter(Boolean);
      const marked = markInOrder(
        words.map(foldTyped),
        normTyped(ex.answer).split(' ').filter(Boolean).map(foldTyped)
      );
      out.tokens = marked.map((m, i) => ({ text: words[i], ok: m.ok }));
      out.joiner = ' ';
    } else {
      out.mine = { text: mine, gloss: ids[key] !== info.answerId ? gloss[key] || '' : '' };
      out.answerGloss = gloss[normTyped(ex.answer)] || '';
    }
    out.tip = pickTip(ex.tips, info.answerId, ids[key], { needBoth: ex.mode === 'word' });
  } else if (ex.type === 'letter') {
    const [before, after] = ex.masked || ['', ''];
    const shape = (l) => (before ? String(l).toLowerCase() : String(l));
    out.letter = {
      mine: `${before}${shape(value)}${after}`,
      right: `${before}${shape(ex.answer)}${after}`,
      index: before.length
    };
    out.tip = pickTip(ex.tips, info.answerId, ids[value], { needBoth: true });
  } else if (typeof value === 'string') {
    if (value === ex.answer) return null;
    out.mine = { text: value, gloss: gloss[value] || '' };
    out.answerGloss = gloss[ex.answer] || '';
    // Pirsên peyvê (wêne, werger): not tenê gava her du peyvan dide ber hev.
    const wordQuestion = ex.type === 'picture' || ex.type === 'translate';
    out.tip = pickTip(ex.tips, info.answerId, ids[value], { needBoth: wordQuestion });
  } else {
    return null;
  }
  if (!out.tip) delete out.tip;
  else out.tip = { title: out.tip.title, body: out.tip.body };
  return out;
}
