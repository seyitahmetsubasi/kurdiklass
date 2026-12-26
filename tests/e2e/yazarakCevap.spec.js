// Bersiva nivîskî, tuşên ê î û ç ş û kurteriyên klavyeyê (wek Duolingo).
import { test, expect } from "./fixtures";

function seed(page, ids) {
  return page.addInitScript((list) => {
    if (sessionStorage.getItem("seeded")) return;
    sessionStorage.setItem("seeded", "1");
    const done = {};
    list.forEach((id) => {
      done[id] = { times: 1, best: 0, at: "2026-01-01T10:00:00.000Z" };
    });
    localStorage.setItem(
      "kurdiklass_path_v1",
      JSON.stringify({ done, hearts: 5, heartsAt: Date.now(), srs: {} }),
    );
  }, ids);
}

const ALFABE = Array.from({ length: 7 }, (_, i) => `alfabe-${i + 1}`);

test("bersiva nivîskî: bê kumik tê qebûlkirin û not tê nîşandan (TR)", async ({
  page,
}) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await seed(page, [...ALFABE, "silavdan-1", "silavdan-2", "silavdan-3"]);
  await page.goto("/hin-bibe?lang=tr");
  await page
    .getByRole("button", { name: /: Rojek bi Barînê û Çiyagerî re$/ })
    .click();
  // 5 diyalog + 1 werger, bi mişkê bijartin û bi Enter kontrol / berdewam.
  for (const answer of [
    "Beyanîbaş",
    "Beyanîbaş",
    "Rojbaş",
    "Êvarbaş",
    "Şevbaş",
    "Beyanîbaş",
  ]) {
    await page
      .locator("[data-lesson-body]")
      .getByRole("button", { name: answer, exact: true })
      .click();
    await page.keyboard.press("Enter");
    await expect(page.locator("[data-lesson-footer]")).toContainText("Harika");
    await page.keyboard.press("Enter");
  }
  const input = page.locator("[data-type-input]");
  await expect(
    page.getByText("“İyi günler” Kurmancî olarak yaz."),
  ).toBeVisible();
  await input.fill("roj");
  // Tuşa ş li ser ekranê
  await page
    .locator("[data-kurdish-keys]")
    .getByRole("button", { name: "ş", exact: true })
    .click();
  await expect(input).toHaveValue("rojş");
  await input.fill("rojbas");
  await input.press("Enter");
  const note = page.locator('[data-typed-note="hats"]');
  await expect(note).toContainText("Şapkalı harflere dikkat");
  await expect(note).toContainText("Rojbaş");
  await expect(note).toContainText("ş");
  await input.press("Enter");
  await expect(page.locator("[data-type-input]")).toHaveCount(0);
});

test("klavyeya ekranê hemû tîpan dide: bersiv bê klavyeya komputerê tê nivîsandin", async ({
  page,
}) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await seed(page, [...ALFABE, "silavdan-1", "silavdan-2", "silavdan-3"]);
  await page.goto("/hin-bibe?lang=tr");
  await page
    .getByRole("button", { name: /: Rojek bi Barînê û Çiyagerî re$/ })
    .click();
  for (const answer of [
    "Beyanîbaş",
    "Beyanîbaş",
    "Rojbaş",
    "Êvarbaş",
    "Şevbaş",
    "Beyanîbaş",
  ]) {
    await page
      .locator("[data-lesson-body]")
      .getByRole("button", { name: answer, exact: true })
      .click();
    await page.keyboard.press("Enter");
    await expect(page.locator("[data-lesson-footer]")).toContainText("Harika");
    await page.keyboard.press("Enter");
  }
  const input = page.locator("[data-type-input]");
  const keys = page.locator('[data-kurdish-keys="full"]');
  await expect(keys).toContainText("Kürtçe harfler:");
  // 31 tîp + Aa + valahî + jêbirin
  await expect(keys.locator("[data-kk-key]")).toHaveCount(33);
  const tap = (name) =>
    keys.getByRole("button", { name, exact: true }).click();
  await tap("Büyük harf");
  await tap("R");
  await tap("Büyük harf");
  for (const c of ["o", "j", "b", "a", "x"]) await tap(c);
  await tap("Sil");
  await tap("ş");
  await expect(input).toHaveValue("Rojbaş");
  await tap("Boşluk");
  await expect(input).toHaveValue("Rojbaş ");
  await page.getByRole("button", { name: "Kontrol Et" }).click();
  await expect(page.locator("[data-lesson-footer]")).toContainText("Harika");
});

test("bersiva nivîskî ya şaş tê ravekirin", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await seed(page, [...ALFABE, "silavdan-1", "silavdan-2", "silavdan-3"]);
  await page.goto("/hin-bibe?lang=tr");
  await page
    .getByRole("button", { name: /: Rojek bi Barînê û Çiyagerî re$/ })
    .click();
  for (const answer of [
    "Beyanîbaş",
    "Beyanîbaş",
    "Rojbaş",
    "Êvarbaş",
    "Şevbaş",
    "Beyanîbaş",
  ]) {
    await page
      .locator("[data-lesson-body]")
      .getByRole("button", { name: answer, exact: true })
      .click();
    await page.keyboard.press("Enter");
    await page.keyboard.press("Enter");
  }
  await page.locator("[data-type-input]").fill("Şevbaş");
  await page.getByRole("button", { name: "Kontrol Et" }).click();
  const fb = page.locator("[data-wrong-feedback]");
  await expect(fb).toContainText("Rojbaş");
  await expect(fb.locator("[data-your-answer]")).toContainText("Şevbaş");
  await expect(fb.locator("[data-your-answer]")).toContainText("İyi geceler");
});

test("kurteriyên klavyeyê: 1–4 bijartin, Enter kontrol û berdewam", async ({
  page,
}) => {
  await page.goto("/hin-bibe?lang=tr");
  await page
    .getByRole("button", { name: /^Ders 1: / })
    .first()
    .click();
  const body = page.locator("[data-lesson-body]");
  // Rahênanên nasandinê bi Enter derbas dibin, heta pirsa yekem a bi vebijêrkan.
  for (
    let i = 0;
    i < 6 && (await body.locator('[data-kbd="1"]').count()) === 0;
    i += 1
  ) {
    await page.keyboard.press("Enter");
  }
  const first = body.locator('[data-kbd="1"]');
  await expect(first).toBeVisible();
  await page.keyboard.press("Digit1");
  await expect(page.getByRole("button", { name: "Kontrol Et" })).toBeEnabled();
  await page.keyboard.press("Enter");
  await expect(page.getByRole("button", { name: "Devam" })).toBeVisible();
});

test("Ferheng: tuşên ê î û ç ş qada lêgerînê tijî dikin û nivîsa göz atmayê zelal e", async ({
  page,
}) => {
  await page.goto("/ferheng?lang=tr");
  const keys = page.locator("[data-kurdish-keys]");
  await expect(keys).toContainText("Özel harfler:");
  const input = page.locator('input[type="text"][lang="ku"]').first();
  await input.fill("ç");
  await keys.getByRole("button", { name: "î", exact: true }).click();
  await expect(input).toHaveValue("çî");
  await input.fill("");
  await expect(
    page.getByRole("button", { name: "Harf harf göz at" }),
  ).toBeVisible();
});

test("guhertina firehiya pencereyê dersê ji nû ve dest pê nake", async ({
  page,
}) => {
  await page.setViewportSize({ width: 1280, height: 800 });
  await page.goto("/hin-bibe?lang=tr");
  await page
    .getByRole("button", { name: /^Ders 1: / })
    .first()
    .click();
  await page.keyboard.press("Enter");
  const back = page.getByRole("button", { name: "Önceki oyun" });
  await expect(back).toBeEnabled();
  await page.setViewportSize({ width: 800, height: 800 });
  await expect(back).toBeEnabled();
  await page.setViewportSize({ width: 1280, height: 800 });
  await expect(back).toBeEnabled();
});
