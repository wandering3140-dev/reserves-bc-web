/* Mise en cache pour fonctionner sans réseau. Changer VERSION à chaque mise à jour. */
const VERSION = 'reserves-bc-v1';
const FILES = [
  './', 'index.html', 'web.js', 'manifest.webmanifest',
  'pdf.min.js', 'pdf.worker.min.js', 'pdf-lib.min.js',
  'barlow-latin-400-normal.woff2', 'barlow-latin-500-normal.woff2',
  'barlow-latin-600-normal.woff2', 'barlow-latin-700-normal.woff2',
  'barlow-condensed-latin-600-normal.woff2', 'barlow-condensed-latin-700-normal.woff2',
  'icon-180.png', 'icon-192.png', 'icon-512.png'
];

self.addEventListener('install', e => {
  e.waitUntil(caches.open(VERSION).then(c => c.addAll(FILES)).then(() => self.skipWaiting()));
});

self.addEventListener('activate', e => {
  e.waitUntil(caches.keys().then(keys => Promise.all(keys.filter(k => k !== VERSION).map(k => caches.delete(k)))).then(() => self.clients.claim()));
});

/* Réseau d'abord (pour recevoir les mises à jour), cache si pas de réseau. */
self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET' || !e.request.url.startsWith(self.location.origin)) return;
  e.respondWith(
    fetch(e.request).then(r => {
      if (r.ok) { const copy = r.clone(); caches.open(VERSION).then(c => c.put(e.request, copy)); }
      return r;
    }).catch(() => caches.match(e.request, { ignoreSearch: true }).then(r => r || caches.match('index.html')))
  );
});
