/* Rend l'app utilisable sans réseau. Changer VERSION à chaque mise à jour des fichiers. */
const VERSION = 'courses-20261230-1';
const FILES = ['./', 'index.html', 'app.js', 'recettes.js', 'aliments.js', 'config.js', 'police.woff2', 'manifest.webmanifest', 'icone-192.png'];
self.addEventListener('install', e => e.waitUntil(
  caches.open(VERSION).then(c => c.addAll(FILES.map(f => new Request(f, { cache: 'reload' })))).then(() => self.skipWaiting())));
self.addEventListener('activate', e => e.waitUntil(
  caches.keys().then(ks => Promise.all(ks.filter(k => k.startsWith('courses-') && k !== VERSION).map(k => caches.delete(k)))).then(() => self.clients.claim())));
self.addEventListener('fetch', e => {
  const u = new URL(e.request.url);
  if (e.request.method !== 'GET' || u.origin !== location.origin) return;
  e.respondWith(caches.open(VERSION).then(async c => {
    const hit = await c.match(e.request, { ignoreSearch: true });
    if (hit) {
      if (u.pathname.endsWith('/config.js')) e.waitUntil(fetch(e.request, { cache: 'no-cache' }).then(r => r.ok && c.put(e.request, r)).catch(() => {}));
      return hit;
    }
    return fetch(e.request);
  }));
});
