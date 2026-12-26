import { describe, expect, test } from "vitest";
import units from "../../src/learnPath/units";
import {
  LEARN_LANGS,
  LEARN_TEXT_SOURCES,
  localizeUnit,
} from "../../src/learnPath/i18n";
import {
  checkTyped,
  editDistance,
  foldTyped,
  deleteAt,
  insertAt,
  KURMANJI_ALPHABET,
  KURMANJI_KEY_ROWS,
  kuUpper,
  normTyped,
} from "../../src/learnPath/typed";
import { wrongFeedback } from "../../src/learnPath/explain";
import SCENES from "../../src/learnPath/scenes";

describe("kontrola bersiva nivîskî", () => {
  const ex = { answer: "bijîşk", others: ["bijîşk", "karker", "dikan"] };

  test("tîpên mezin, valahî û xalbendiya dawiyê ne girîng in", () => {
    expect(checkTyped(ex, "  Bijîşk. ")).toMatchObject({
      ok: true,
      kind: "exact",
    });
    expect(
      checkTyped({ answer: "Ez bijîşk im." }, "ez   bijîşk im"),
    ).toMatchObject({ ok: true, kind: "exact" });
    expect(normTyped("İSOT!")).toBe("isot");
  });

  test("bê kumik tê qebûlkirin, lê tîpên kêm tên gotin", () => {
    const r = checkTyped(ex, "bijisk");
    expect(r).toMatchObject({ ok: true, kind: "hats", expected: "bijîşk" });
    expect(r.hats).toEqual(["î", "ş"]);
    expect(checkTyped({ answer: "Êlek" }, "elek")).toMatchObject({
      ok: true,
      kind: "hats",
      hats: ["ê"],
    });
    // Klavyeya Tirkî: ı wek i
    expect(checkTyped({ answer: "Tivir" }, "tıvır").ok).toBe(true);
    expect(foldTyped("Çay û şêr")).toBe("cay u ser");
  });

  test("şaşiyeke nivîsandinê tenê di peyvên dirêj de", () => {
    expect(checkTyped({ answer: "nexweşxane" }, "nexweşxne")).toMatchObject({
      ok: true,
      kind: "typo",
    });
    expect(checkTyped({ answer: "dikan" }, "dikn")).toMatchObject({
      ok: false,
      kind: "wrong",
    });
    expect(checkTyped({ answer: "dibistan" }, "dibistanê").kind).toBe("typo");
    // Şaşî ku dibe peyveke din a yekîneyê nayê qebûlkirin.
    expect(
      checkTyped({ answer: "pismam", others: ["pismam", "pismaz"] }, "pismaz")
        .ok,
    ).toBe(false);
    expect(editDistance("karker", "kaker")).toBe(1);
  });

  test("vala an şaş", () => {
    expect(checkTyped(ex, "   ")).toMatchObject({ ok: false, kind: "empty" });
    expect(checkTyped(ex, "karker")).toMatchObject({
      ok: false,
      kind: "wrong",
    });
  });

  test("tuş li cihê nîşanderê tê danîn", () => {
    expect(insertAt("bijsk", 3, 3, "î")).toEqual({ value: "bijîsk", caret: 4 });
    expect(insertAt("ab", undefined, undefined, "ş")).toEqual({
      value: "abş",
      caret: 3,
    });
    expect(insertAt("abc", 1, 2, "ç")).toEqual({ value: "açc", caret: 2 });
  });
});

describe("rahênanên nivîskî di dersan de", () => {
  const COUNTS = {
    alfabe: 5,
    silavdan: 4,
    hevnasin: 4,
    karupise: 6,
    malbat: 6,
    jiyana: 7,
    hobi: 5,
    hevi: 5,
    pedivi: 7,
    levegerin: 4,
  };

  test("hejmara her yekîneyê", () => {
    units.forEach((u) => {
      const n = u.lessons.reduce((a, l) => a + (l.typed || []).length, 0);
      expect(n, u.id).toBe(COUNTS[u.id]);
    });
  });

  test("tenê piştî ku peyv hatiye nasandin, ne di dersa yekem de", () => {
    units.forEach((u) => {
      const introduced = new Set();
      u.lessons.forEach((l, li) => {
        const typed = l.typed || [];
        if (typed.length) expect(li, l.id).toBeGreaterThan(0);
        l.exercises.forEach((ex, i) => {
          if (ex.type === "intro") introduced.add(ex.word);
          typed
            .filter((t) => t.after === i)
            .forEach((t) => {
              const word =
                t.mode === "sentence"
                  ? u.lessons.find((x) => x.id === t.from).exercises[t.at].word
                  : t.word;
              expect(introduced.has(word), `${l.id}: ${word}`).toBe(true);
            });
        });
        typed.forEach((t) =>
          expect(t.after, l.id).toBeLessThan(l.exercises.length),
        );
      });
    });
  });

  test("rahênanên din cihê xwe naguherin (guhertinên rêveber bi rêzê ne)", () => {
    units.forEach((u) => {
      LEARN_LANGS.forEach((lang) => {
        const lu = localizeUnit(u, lang);
        lu.lessons.forEach((l, li) => {
          const raw = u.lessons[li];
          const rest = l.exercises.filter((ex) => ex.type !== "type" && ex.type !== "scene");
          expect(
            rest.map((ex) => ex.type),
            `${lang} ${l.id}`,
          ).toEqual(raw.exercises.map((ex) => ex.type));
          expect(l.exercises.length - rest.length).toBe(
            (raw.typed || []).length + (SCENES[raw.id] ? 1 : 0),
          );
        });
      });
    });
  });

  test("hevok: bi werger; di Kurmancî de dibe valahiya hevoka peyvê", () => {
    const karupise = units.find((u) => u.id === "karupise");
    const tr = localizeUnit(karupise, "TR").lessons.find(
      (l) => l.id === "karupise-5",
    );
    const ku = localizeUnit(karupise, "KU").lessons.find(
      (l) => l.id === "karupise-5",
    );
    const trEx = tr.exercises.find((ex) => ex.type === "type");
    const kuEx = ku.exercises.find((ex) => ex.type === "type");
    expect(trEx).toMatchObject({
      mode: "sentence",
      answer: "Bavê min endazyar e.",
    });
    expect(trEx.text).toBeTruthy();
    expect(kuEx).toMatchObject({ mode: "blank", answer: "endazyar" });
    expect(checkTyped(trEx, "bave min endazyar e").ok).toBe(true);
  });

  test("bersiva şaş tê ravekirin", () => {
    const malbat = units.find((u) => u.id === "malbat");
    const l = localizeUnit(malbat, "TR").lessons.find(
      (x) => x.id === "malbat-4",
    );
    const ex = l.exercises.find((x) => x.type === "type");
    expect(ex.answer).toBe("ap");
    const fb = wrongFeedback(ex, "met");
    expect(fb.mine.text).toBe("met");
    expect(fb.mine.gloss).toBeTruthy();
    expect(fb.answerGloss).toBeTruthy();
    const s = localizeUnit(malbat, "TR")
      .lessons.find((x) => x.id === "malbat-7")
      .exercises.find((x) => x.type === "type" && x.mode === "sentence");
    const fb2 = wrongFeedback(s, "Ew keça min apê e");
    expect(fb2.tokens.filter((t) => !t.ok).length).toBeGreaterThan(0);
  });

  test("nivîsên nû di 10 zimanan de", () => {
    const { UI, PROMPTS } = LEARN_TEXT_SOURCES;
    LEARN_LANGS.forEach((lang) => {
      [
        "type_placeholder",
        "type_hats",
        "type_typo",
        "keys_label",
        "keys_caps",
        "keys_space",
        "keys_back",
      ].forEach((k) => expect(UI[lang][k], `${lang} ${k}`).toBeTruthy());
      [
        "q_type_word",
        "q_type_image",
        "q_type_blank",
        "q_type_sentence",
      ].forEach((k) => expect(PROMPTS[lang][k], `${lang} ${k}`).toBeTruthy());
      expect(PROMPTS[lang].q_type_word).toContain("{m}");
    });
  });
});

describe("klavyeya tevahî ya Kurmancî li ser ekranê", () => {
  test("hemû 31 tîpên alfabeyê, her yek carekê", () => {
    expect(KURMANJI_ALPHABET).toHaveLength(31);
    expect(new Set(KURMANJI_ALPHABET).size).toBe(31);
    expect(KURMANJI_KEY_ROWS.flat()).toEqual(KURMANJI_ALPHABET);
    ["ê", "î", "û", "ç", "ş", "q", "w", "x"].forEach((c) =>
      expect(KURMANJI_ALPHABET).toContain(c),
    );
  });

  test("tîpa mezin a Kurmancî: i → I (ne İ)", () => {
    expect(kuUpper("i")).toBe("I");
    expect(kuUpper("î")).toBe("Î");
    expect(kuUpper("ş")).toBe("Ş");
  });

  test("jêbirin: tîpa berî nîşanderê an nivîsa bijartî", () => {
    expect(deleteAt("Beyanîbaşx", undefined, undefined)).toEqual({
      value: "Beyanîbaş",
      caret: 9,
    });
    expect(deleteAt("abc", 2, 2)).toEqual({ value: "ac", caret: 1 });
    expect(deleteAt("abc", 0, 2)).toEqual({ value: "c", caret: 0 });
    expect(deleteAt("abc", 0, 0)).toEqual({ value: "abc", caret: 0 });
    expect(deleteAt("", undefined, undefined)).toEqual({ value: "", caret: 0 });
  });

  test("Beyanîbaş tenê bi tuşên li ser ekranê tê nivîsandin", () => {
    let v = "";
    for (const c of "Beyanîbaş") {
      const k = c.toLowerCase();
      expect(KURMANJI_ALPHABET).toContain(k);
      v = insertAt(v, undefined, undefined, c === k ? k : kuUpper(k)).value;
    }
    expect(checkTyped({ answer: "Beyanîbaş" }, v)).toMatchObject({
      ok: true,
      kind: "exact",
    });
  });

  test("her bersiva nivîskî di her 10 zimanan de bi tuşên ekranê tê nivîsandin", () => {
    const keys = new Set([...KURMANJI_ALPHABET, " "]);
    let count = 0;
    units.forEach((unit) => {
      LEARN_LANGS.forEach((lang) => {
        localizeUnit(unit, lang).lessons.forEach((lesson) => {
          lesson.exercises
            .filter((e) => e.type === "type")
            .forEach((e) => {
              [e.answer, ...(e.accept || [])].filter(Boolean).forEach((a) => {
                count += 1;
                const missing = Array.from(normTyped(a)).filter(
                  (c) => !keys.has(c),
                );
                expect(missing, `${unit.id} ${lesson.id} ${lang}: ${a}`).toEqual([]);
              });
            });
        });
      });
    });
    expect(count).toBeGreaterThan(200);
  });
});
