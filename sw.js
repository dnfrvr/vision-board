// Changer VERSION à chaque mise à jour des fichiers de l'appli
const VERSION = 'vision-board-11';
// Outils de détourage (60 Mo) : gardés d'une version à l'autre, remplis par la page
const TOOLS = 'vb-detourage-1';
const FILES = ['./', 'index.html', 'manifest.webmanifest', 'polices/bricolage.woff2', 'polices/young.woff2', 'polices/caveat.woff2', 'polices/pacifico.woff2', 'polices/anton.woff2', 'polices/shrikhand.woff2', 'polices/instrument.woff2', 'polices/courier.woff2', 'icon-180.png', 'icon-192.png', 'icon-512.png'];

self.addEventListener('install', e => {
  e.waitUntil(caches.open(VERSION)
    .then(c => c.addAll(FILES.map(f => new Request(f, { cache: 'reload' }))))
    .then(() => self.skipWaiting()));
});
self.addEventListener('activate', e => {
  e.waitUntil(caches.keys()
    .then(keys => Promise.all(keys.filter(k => k.startsWith('vision-board-') && k !== VERSION).map(k => caches.delete(k))))
    .then(() => self.clients.claim()));
});
self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET' || !e.request.url.startsWith(self.registration.scope)) return;
  e.respondWith((async () => {
    const name = e.request.url.includes('/detourage/') ? TOOLS : VERSION;
    return await (await caches.open(name)).match(e.request, { ignoreSearch: true, ignoreVary: true }) || fetch(e.request);
  })());
});
