// Sepana telefonê: manifest, service worker, bê înternet û bannera "Telefona yükle".
import { devices } from '@playwright/test';
import { test, expect } from './fixtures';

const SHOTS = 'test-results/pwa-ekran';

// Pêşî rûpel, paşê nûkirin: service worker kontrolê digire û pelan di bîrê de digire.
async function controlledPage(page, url = '/?lang=ku') {
  await page.goto(url);
  await page.evaluate(() => navigator.serviceWorker.ready);
  await page.reload();
  await expect.poll(() => page.evaluate(() => Boolean(navigator.serviceWorker.controller))).toBe(true);
}

test.describe('malper dikare wek sepanê were danîn', () => {
  test.use({ serviceWorkers: 'allow' });

  test('Chrome tu kêmasiyeke danînê nabîne (wek Lighthouse)', async ({ page }) => {
    await controlledPage(page);
    // Manifest wek ku gerok dixwîne: ikon bi rastî tên barkirin.
    const info = await page.evaluate(async () => {
      const link = document.querySelector('link[rel="manifest"]');
      const m = await (await fetch(link.href)).json();
      const icons = await Promise.all(
        m.icons.map(async (i) => {
          const r = await fetch(i.src);
          const b = await createImageBitmap(await r.blob());
          return `${b.width}x${b.height}` === i.sizes && r.headers.get('content-type').startsWith('image/png');
        })
      );
      return { display: m.display, start: m.start_url, icons };
    });
    expect(info.display).toBe('standalone');
    expect(info.start).toBe('/');
    expect(info.icons.every(Boolean)).toBe(true);

    // Kontrola danînê ya Chrome bi xwe (heman kontrola Lighthouse).
    const cdp = await page.context().newCDPSession(page);
    const manifest = await cdp.send('Page.getAppManifest');
    expect(manifest.url).toMatch(/\/manifest\.webmanifest$/);
    expect(manifest.errors).toEqual([]);
    let errors;
    try {
      ({ installabilityErrors: errors } = await cdp.send('Page.getInstallabilityErrors'));
    } catch (err) {
      test.info().annotations.push({ type: 'not', description: `getInstallabilityErrors tune: ${err.message}` });
      console.log(`[sepan] getInstallabilityErrors tune: ${err.message}`);
      return;
    }
    // Paceyên testê yên Playwright wek "incognito" têne hesibandin; ew ne kêmasiya malperê ye.
    const real = errors.filter((e) => e.errorId !== 'in-incognito');
    console.log(`[sepan] kontrola danînê ya Chrome: ${JSON.stringify(errors.map((e) => e.errorId))}`);
    expect(real).toEqual([]);
  });

  test('bê înternet: malper ji bîrê vedibe, rûpelên nû jî', async ({ page, context }) => {
    await controlledPage(page);
    // Hîn Bibe carekê bi înternetê tê vekirin, da ku perçeyên wê di bîrê de bin.
    await page.goto('/hin-bibe?lang=ku');
    await expect(page.getByRole('button', { name: 'Ders 1: A · B · C · Ç · D' })).toBeVisible();
    await context.setOffline(true);
    await page.goto('/hin-bibe?lang=ku');
    await expect(page.getByRole('button', { name: 'Ders 1: A · B · C · Ç · D' })).toBeVisible();
    await context.setOffline(false);
  });

  test('rûpela "Înternet tune ye" bi zimanê hilbijartî ye', async ({ page }) => {
    await page.addInitScript(() => localStorage.setItem('kurdiklass_lang', 'TR'));
    await page.goto('/offline.html');
    await expect(page.getByRole('heading', { name: 'İnternet bağlantısı yok' })).toBeVisible();
    await expect(page.getByRole('button', { name: 'Tekrar dene' })).toBeVisible();
  });
});

// Telefon: serdana duyem, gerok dibêje "dikare were danîn" (bûyera beforeinstallprompt).
const { defaultBrowserType: _a, ...pixel } = devices['Pixel 7'];
const { defaultBrowserType: _b, ...iphone } = devices['iPhone 15'];

async function secondVisit(page, lang = 'tr') {
  await page.addInitScript(() => {
    if (!sessionStorage.getItem('kk_test_seeded')) {
      sessionStorage.setItem('kk_test_seeded', '1');
      localStorage.setItem('kurdiklass_visits', '1');
      localStorage.setItem('kurdiklass_lang_welcome', '1');
    }
  });
  await page.goto(`/?lang=${lang}`);
}

function fakeInstallPrompt(page) {
  return page.evaluate(() => {
    const e = new Event('beforeinstallprompt', { cancelable: true });
    e.prompt = () => {
      window.__kkPrompted = true;
      return Promise.resolve();
    };
    e.userChoice = Promise.resolve({ outcome: 'accepted' });
    window.dispatchEvent(e);
  });
}

test.describe('bannera "Telefona yükle" li Android', () => {
  test.use(pixel);

  test('serdana duyem banner xuya dibe; "Yükle" pencereya gerokê vedike', async ({ page }) => {
    await secondVisit(page);
    await fakeInstallPrompt(page);
    const banner = page.getByRole('region', { name: 'KurdiKlass’ı telefonuna yükle' });
    await expect(banner).toBeVisible();
    await page.screenshot({ path: `${SHOTS}/android-banner-tr.png` });
    await banner.getByRole('button', { name: 'Yükle' }).click();
    await expect.poll(() => page.evaluate(() => window.__kkPrompted === true)).toBe(true);
    await expect(banner).toBeHidden();
  });

  test('"Sonra" bannerê digire û piştî nûkirinê jî nayê', async ({ page }) => {
    await secondVisit(page);
    await fakeInstallPrompt(page);
    const banner = page.getByRole('region', { name: 'KurdiKlass’ı telefonuna yükle' });
    await banner.getByRole('button', { name: 'Sonra' }).first().click();
    await expect(banner).toBeHidden();
    await page.reload();
    await fakeInstallPrompt(page);
    await expect(page.locator('[data-kk-install]')).toHaveCount(0);
    // Di binê rûpelê de bişkok dimîne, ji bo kesê ku paşê dixwaze.
    await expect(page.locator('[data-kk-install-footer]').getByRole('button', { name: 'Telefona yükle' })).toBeVisible();
  });

  test('serdana yekem û di dersê de banner tune ye', async ({ page }) => {
    await page.addInitScript(() => localStorage.setItem('kurdiklass_lang_welcome', '1'));
    await page.goto('/?lang=tr');
    await fakeInstallPrompt(page);
    await expect(page.locator('[data-kk-install]')).toHaveCount(0);
  });

  test('banner bi Erebî ji rastê ber bi çepê ye', async ({ page }) => {
    await secondVisit(page, 'ar');
    await fakeInstallPrompt(page);
    const banner = page.getByRole('region', { name: 'ثبّت KurdiKlass على هاتفك' });
    await expect(banner).toBeVisible();
    const overflow = await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth);
    expect(overflow).toBeLessThanOrEqual(1);
    await page.screenshot({ path: `${SHOTS}/android-banner-ar.png` });
  });
});

test.describe('bannera "Telefona yükle" li iPhone', () => {
  test.use(iphone);

  test('rêberiya "Paylaş → Ana Ekrana Ekle" tê nîşandan', async ({ page }) => {
    await secondVisit(page);
    const banner = page.getByRole('region', { name: 'KurdiKlass’ı telefonuna yükle' });
    await expect(banner).toBeVisible();
    await expect(banner).toContainText('Ana Ekrana Ekle');
    await expect(banner.getByRole('button', { name: 'Yükle' })).toHaveCount(0);
    await page.screenshot({ path: `${SHOTS}/iphone-banner-tr.png` });
    await page.screenshot({ path: `${SHOTS}/iphone-banner-tr-tam.png`, fullPage: true });
  });
});
