// Offline play. The build writes this worker out as `sw.js` (`vite.config.ts`), with the files of that build in place of
// `__FILES__` and its version in place of `__CACHE__`: a new deploy is a new worker, which takes over and drops the old cache.
// Pages come from the network first (a new deploy shows at once) and from the cache when offline; every other file of the game
// from the cache first. Other sites (reviews, crash reports, counters) are never touched.
const CACHE = '__CACHE__';
const FILES = __FILES__;

self.addEventListener('install', (e) => {
  e.waitUntil(
    caches
      .open(CACHE)
      .then((c) => c.addAll(FILES))
      .then(() => self.skipWaiting()),
  );
});

self.addEventListener('activate', (e) => {
  e.waitUntil(
    caches
      .keys()
      .then((keys) => Promise.all(keys.filter((k) => k !== CACHE).map((k) => caches.delete(k))))
      .then(() => self.clients.claim()),
  );
});

self.addEventListener('fetch', (e) => {
  const req = e.request;
  if (req.method !== 'GET' || new URL(req.url).origin !== location.origin) return;
  if (req.mode === 'navigate') {
    e.respondWith(
      fetch(req)
        .then((res) => {
          if (res.ok) {
            const copy = res.clone();
            caches.open(CACHE).then((c) => c.put(req, copy));
          }
          return res;
        })
        .catch(() => caches.match(req, { ignoreSearch: true, ignoreVary: true }).then((hit) => hit ?? caches.match('./index.html'))),
    );
    return;
  }
  // Static files: a `Vary` header (some hosts vary on Origin, which a `crossorigin` script sends) must not turn a hit into a miss.
  e.respondWith(caches.match(req, { ignoreVary: true }).then((hit) => hit ?? fetch(req)));
});
