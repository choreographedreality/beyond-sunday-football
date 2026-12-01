// Offline support for the Football Challenge.
// After changing any file, bump VERSION (fc-v1 -> fc-v2 ...) so phones pick up the new version.
const VERSION = 'fc-v1';
const ASSETS = [
  './',
  './index.html',
  './manifest.webmanifest',
  './icons/icon.svg',
  './icons/icon-192.png',
  './icons/icon-512.png',
  './icons/apple-touch-icon.png'
];

self.addEventListener('install', event => {
  event.waitUntil(
    caches.open(VERSION).then(cache => cache.addAll(ASSETS)).then(() => self.skipWaiting())
  );
});

self.addEventListener('activate', event => {
  event.waitUntil(
    caches.keys()
      .then(keys => Promise.all(keys.filter(key => key !== VERSION).map(key => caches.delete(key))))
      .then(() => self.clients.claim())
  );
});

// Serve from the cache straight away (fast, works offline) and refresh the cache in the background.
self.addEventListener('fetch', event => {
  const request = event.request;
  if (request.method !== 'GET' || new URL(request.url).origin !== self.location.origin) return;

  const network = fetch(request).then(response => {
    if (response && response.ok) {
      const copy = response.clone();
      return caches.open(VERSION).then(cache => cache.put(request, copy)).then(() => response);
    }
    return response;
  });
  event.waitUntil(network.catch(() => {}));

  event.respondWith(
    caches.match(request, { ignoreSearch: true }).then(cached =>
      cached || network.catch(() => caches.match('./index.html'))
    )
  );
});
