/* Service worker SinaRead — fonctionnement hors-ligne.
 *
 * - À l'installation : tous les fichiers de l'appli sont mis en cache.
 * - Ensuite : on répond toujours depuis le cache (démarrage instantané,
 *   même sans réseau) et, si le réseau est disponible, on vérifie en
 *   arrière-plan s'il y a une version plus récente (requête conditionnelle :
 *   rien n'est retéléchargé si le fichier n'a pas changé).
 * - Une mise à jour du site est donc prise en compte au lancement suivant.
 *
 * Si tu changes la liste des fichiers ci-dessous, augmente CACHE_VERSION.
 */
const CACHE_VERSION = 'sinaread-v1';
const PRECACHE = [
  './',
  'index.html',
  'manifest.webmanifest',
  'icon-32.png',
  'icon-180.png',
  'icon-192.png',
  'icon-512.png',
  'icon-maskable-192.png',
  'icon-maskable-512.png'
];

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE_VERSION)
      .then((cache) => cache.addAll(PRECACHE.map((u) => new Request(u, { cache: 'reload' }))))
      .then(() => self.skipWaiting())
  );
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys()
      .then((keys) => Promise.all(keys.filter((k) => k !== CACHE_VERSION).map((k) => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', (event) => {
  const req = event.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);
  // Seulement les fichiers de l'appli : les API externes (Dropbox, etc.) passent directement.
  if (url.origin !== self.location.origin) return;

  event.respondWith((async () => {
    const cache = await caches.open(CACHE_VERSION);
    const isNav = req.mode === 'navigate';
    const key = isNav ? 'index.html' : req;
    const cached = await cache.match(key, { ignoreSearch: true });

    const refresh = fetch(req, { cache: 'no-cache' })
      .then((res) => {
        if (res && res.ok && res.type === 'basic') cache.put(isNav ? 'index.html' : req, res.clone());
        return res;
      })
      .catch(() => null);

    if (cached) {
      event.waitUntil(refresh);
      return cached;
    }
    const res = await refresh;
    if (res) return res;
    if (isNav) {
      const fallback = await cache.match('index.html');
      if (fallback) return fallback;
    }
    return new Response('Hors-ligne', { status: 503, statusText: 'Hors-ligne', headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
  })());
});
