// KurdiKlass service worker: malper wek sepanê li ser telefonê tê danîn.
//
// Qaîde (da ku piştî weşaneke nû koda kevn neyê nîşandan):
// - Rûpel (navigation): her car pêşî ji torê. Tenê heke tor tune be,
//   kopiya dawî ya rûpelê an rûpela "bê înternet" (offline.html) tê nîşandan.
// - /assets/* (navê wan bi hash e, naguhere): ji bîrê, heke tune be ji torê.
// - Pelên din ên vê malperê (wêne, ikon): pêşî ji torê; tenê bê înternet ji bîrê.
// - /api/*, Supabase, R2 û hemû malperên din: dest lê nayê dayîn (rasterast diçin).
// Guhertoya bîrê (VERSION) biguhere heke awayê bîrê biguhere; bîrên kevn têne jêbirin.

const VERSION = 'v2'; // v2 (2026-12-26): bîra pelên /assets/ ya kevn tê paqijkirin
const SHELL = `kk-shell-${VERSION}`;
const ASSETS = `kk-assets-${VERSION}`;
const STATIC = `kk-static-${VERSION}`;
const KEEP = [SHELL, ASSETS, STATIC];
const SHELL_URL = '/';
const OFFLINE_URL = '/offline.html';
const MAX_ASSETS = 160;
const MAX_STATIC = 300;

self.addEventListener('install', (event) => {
  event.waitUntil(
    (async () => {
      const cache = await caches.open(SHELL);
      await cache.add(new Request(OFFLINE_URL, { cache: 'reload' }));
      try {
        await cache.add(new Request(SHELL_URL, { cache: 'reload' }));
      } catch {
        // Rûpela sereke paşê, di serdana pêş de, tê girtin.
      }
      await self.skipWaiting();
    })()
  );
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    (async () => {
      const names = await caches.keys();
      await Promise.all(
        names.filter((n) => n.startsWith('kk-') && !KEEP.includes(n)).map((n) => caches.delete(n))
      );
      if (self.registration.navigationPreload) {
        try {
          await self.registration.navigationPreload.enable();
        } catch {
          // Hin gerok vê piştgirî nakin.
        }
      }
      await self.clients.claim();
    })()
  );
});

async function trim(cacheName, max) {
  const cache = await caches.open(cacheName);
  const keys = await cache.keys();
  for (let i = 0; i < keys.length - max; i += 1) await cache.delete(keys[i]);
}

function isHtml(response) {
  return (response.headers.get('content-type') || '').includes('text/html');
}

async function handleNavigation(event) {
  try {
    const preloaded = await event.preloadResponse;
    const response = preloaded || (await fetch(event.request));
    const path = new URL(event.request.url).pathname;
    // Rûpelên peyvan (/ferheng/<peyv>) ji servera taybet têne; kopiya sereke tenê ji rûpelên din.
    if (response.ok && isHtml(response) && !path.startsWith('/ferheng/') && !path.startsWith('/api/')) {
      const copy = response.clone();
      event.waitUntil(caches.open(SHELL).then((c) => c.put(SHELL_URL, copy)));
    }
    return response;
  } catch {
    const cache = await caches.open(SHELL);
    return (await cache.match(SHELL_URL)) || (await cache.match(OFFLINE_URL)) || Response.error();
  }
}

async function cacheFirst(event, cacheName, max) {
  const cache = await caches.open(cacheName);
  const hit = await cache.match(event.request);
  if (hit) return hit;
  const response = await fetch(event.request);
  // Tenê pelê rast tê tomarkirin: rûpela HTML (an 404) li şûna CSS/JS qet nayê girtin.
  if (response.ok && response.type === 'basic' && !isHtml(response)) {
    const copy = response.clone();
    event.waitUntil(cache.put(event.request, copy).then(() => trim(cacheName, max)));
  }
  return response;
}

async function networkFirst(event, cacheName, max) {
  try {
    const response = await fetch(event.request);
    if (response.ok && response.type === 'basic' && !isHtml(response)) {
      const copy = response.clone();
      event.waitUntil(
        caches.open(cacheName).then((c) => c.put(event.request, copy)).then(() => trim(cacheName, max))
      );
    }
    return response;
  } catch (err) {
    const hit = await caches.match(event.request);
    if (hit) return hit;
    throw err;
  }
}

self.addEventListener('fetch', (event) => {
  const { request } = event;
  if (request.method !== 'GET') return;
  const url = new URL(request.url);
  if (url.origin !== self.location.origin) return;
  if (url.pathname.startsWith('/api/') || url.pathname === '/sw.js') return;
  if (request.headers.has('range')) return;

  if (request.mode === 'navigate') {
    event.respondWith(handleNavigation(event));
    return;
  }
  if (url.pathname.startsWith('/assets/')) {
    event.respondWith(cacheFirst(event, ASSETS, MAX_ASSETS));
    return;
  }
  event.respondWith(networkFirst(event, STATIC, MAX_STATIC));
});
