// SW nur für Startseite-Assets (offline)
const CACHE_NAME = 'bowgi-startseite-v8';
const ASSETS = [
  '/startseite/startseite.html',
  '/startseite/styles.css',
  '/startseite/script.js',
  '/startseite/manifest.webmanifest',
  '/icon/Logo.png',
  '/icon/Head-Hintergrund.png',
  '/icon/BrowserIcon-192.png',
  '/icon/BrowserIcon-512.png'
];

self.addEventListener('install', (event) => {
  event.waitUntil(caches.open(CACHE_NAME).then(cache => cache.addAll(ASSETS)));
  self.skipWaiting();
});
self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys().then(keys => Promise.all(keys.map(k => k !== CACHE_NAME ? caches.delete(k) : Promise.resolve())))
  );
  self.clients.claim();
});
self.addEventListener('fetch', (event) => {
  event.respondWith(
    caches.match(event.request).then(hit => hit || fetch(event.request).catch(() => caches.match('/startseite/startseite.html')))
  );
});


