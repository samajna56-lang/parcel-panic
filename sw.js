const CACHE_NAME = 'parcel-panic-v2';
const ASSETS = [
  '/parcel-panic/',
  '/parcel-panic/index.html',
  '/parcel-panic/manifest.json',
  '/parcel-panic/icon-192.png',
  '/parcel-panic/icon-512.png'
];

self.addEventListener('install', (e) => {
  e.waitUntil(caches.open(CACHE_NAME).then((cache) => cache.addAll(ASSETS)));
});

self.addEventListener('fetch', (e) => {
  e.respondWith(
    caches.match(e.request).then((res) => res || fetch(e.request))
  );
});
