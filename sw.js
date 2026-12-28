const CACHE_NAME = 'forma-pwa-v12';

const APP_SHELL = [
  './',
  './index.html',
  './styles.css',
  './data.js',
  './app.js',
  './manifest.webmanifest',
  './assets/hero-upper.jpg',
  './assets/exercises/bench.jpg',
  './assets/exercises/incline_db.jpg',
  './assets/exercises/dips.jpg',
  './assets/exercises/cable_fly.jpg',
  './assets/exercises/lat_pulldown.jpg',
  './assets/exercises/barbell_row.jpg',
  './assets/exercises/db_row.jpg',
  './assets/exercises/pullups.jpg',
  './assets/exercises/squat.jpg',
  './assets/exercises/rdl.jpg',
  './assets/exercises/leg_press.jpg',
  './assets/exercises/leg_ext.jpg',
  './assets/exercises/ohp.jpg',
  './assets/exercises/lat_raise.jpg',
  './assets/exercises/bicep_curl.jpg',
  './assets/exercises/tricep_push.jpg'
];

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME).then(async (cache) => {
      await Promise.allSettled(
        APP_SHELL.map((url) =>
          cache.add(new Request(url, { cache: 'reload' })).catch(() => {})
        )
      );
    }).then(() => self.skipWaiting())
  );
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys()
      .then((keys) =>
        Promise.all(
          keys
            .filter((key) => key !== CACHE_NAME)
            .map((key) => caches.delete(key))
        )
      )
      .then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', (event) => {
  const req = event.request;
  if (req.method !== 'GET') return;

  const url = new URL(req.url);
  const isSameOrigin = url.origin === self.location.origin;
  const isImage =
    req.destination === 'image' ||
    /\.(png|jpe?g|webp|svg|gif|ico)$/i.test(url.pathname);
  const isTailwind = url.hostname.includes('gstatic.com');

  // Cache-first for images and external Tailwind bundle (instant offline load)
  if (isImage || isTailwind) {
    event.respondWith(
      caches.match(req, { ignoreSearch: isSameOrigin }).then((cached) => {
        if (cached) return cached;
        return fetch(req)
          .then((res) => {
            if (res && (res.ok || res.type === 'opaque')) {
              const copy = res.clone();
              caches.open(CACHE_NAME).then((cache) => cache.put(req, copy));
            }
            return res;
          })
          .catch(() => cached || Response.error());
      })
    );
    return;
  }

  // Network-first with offline cache fallback for HTML, JS, CSS, manifest
  if (isSameOrigin) {
    event.respondWith(
      fetch(req)
        .then((res) => {
          if (res && res.ok) {
            const copy = res.clone();
            caches.open(CACHE_NAME).then((cache) => cache.put(req, copy));
          }
          return res;
        })
        .catch(async () => {
          const cached =
            (await caches.match(req, { ignoreSearch: true })) ||
            (req.mode === 'navigate'
              ? await caches.match('./index.html', { ignoreSearch: true })
              : null);
          return cached || Response.error();
        })
    );
  }
});
