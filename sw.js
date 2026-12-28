// Doping.uz — Service Worker v36 (Instant Mobile App PWA Cache)
const CACHE_NAME = 'doping-app-search2';
const ASSETS_TO_CACHE = [
  './',
  './index.html',
  './css/styles.css?v=20261227_v37',
  './js/app.js?v=20261123_v36',
  './js/data.js?v=20261123_v36',
  './js/drug-lookup.js?v=20261228_search2',
  './js/rxnorm-index.json?v=20261228_search2',
  './js/local-products.json?v=20261228_search2',
  './js/search.js?v=20261228_search2',
  './logo.png',
  './manifest.json'
];

self.addEventListener('install', event => {
  event.waitUntil(
    caches.open(CACHE_NAME).then(cache => {
      return cache.addAll(ASSETS_TO_CACHE);
    }).then(() => self.skipWaiting())
  );
});

self.addEventListener('activate', event => {
  event.waitUntil(
    caches.keys().then(keys => {
      return Promise.all(
        keys.filter(k => k.startsWith('doping-app-') && k !== CACHE_NAME).map(k => caches.delete(k))
      );
    }).then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', event => {
  const req = event.request;
  const url = new URL(req.url);

  // Skip external analytics, workers, or non-GET requests
  if (req.method !== 'GET' || url.origin !== self.location.origin) {
    return;
  }

  // Audio files, large documents: network-first or direct fetch
  if (url.pathname.includes('/audio/') || url.pathname.endsWith('.zip') || url.pathname.endsWith('.docx')) {
    return;
  }

  // Stale-While-Revalidate strategy for lightning fast mobile open
  event.respondWith(
    caches.open(CACHE_NAME).then(cache => {
      return cache.match(req).then(cachedResponse => {
        const fetchPromise = fetch(req).then(networkResponse => {
          if (networkResponse && networkResponse.status === 200) {
            cache.put(req, networkResponse.clone());
          }
          return networkResponse;
        }).catch(() => cachedResponse);

        return cachedResponse || fetchPromise;
      });
    })
  );
});

