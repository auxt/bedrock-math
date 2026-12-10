// Bedrock Math offline support. Version a2e285d4fd.
const VERSION = 'a2e285d4fd';
const CACHE = 'bedrock-' + VERSION;
// Python (about 16 MB) has its own cache, kept across app updates and filled the first time Python runs.
const PY_CACHE = 'pyodide-314.0.7';
const ASSETS = [
  "./",
  "index.html",
  "manifest.webmanifest",
  "icons/icon.svg",
  "icons/icon-192.png",
  "icons/icon-512.png",
  "icons/icon-maskable-512.png",
  "icons/apple-touch-icon.png",
  "icons/favicon-32.png",
  "fonts/space-grotesk-latin-ext-500-normal.woff2",
  "fonts/space-grotesk-latin-500-normal.woff2",
  "fonts/space-grotesk-latin-ext-600-normal.woff2",
  "fonts/space-grotesk-latin-600-normal.woff2",
  "fonts/space-grotesk-latin-ext-700-normal.woff2",
  "fonts/space-grotesk-latin-700-normal.woff2",
  "fonts/atkinson-hyperlegible-latin-ext-400-normal.woff2",
  "fonts/atkinson-hyperlegible-latin-400-normal.woff2",
  "fonts/atkinson-hyperlegible-latin-ext-700-normal.woff2",
  "fonts/atkinson-hyperlegible-latin-700-normal.woff2"
];

self.addEventListener('install', (event) => {
  event.waitUntil(caches.open(CACHE).then((cache) => cache.addAll(ASSETS.map((u) => new Request(u, { cache: 'reload' })))));
});

self.addEventListener('activate', (event) => {
  event.waitUntil((async () => {
    for (const key of await caches.keys()) if ((key.startsWith('bedrock-') && key !== CACHE) || (key.startsWith('pyodide-') && key !== PY_CACHE)) await caches.delete(key);
    await self.clients.claim();
  })());
});

// The page asks for this when the learner taps "Reload" on the update notice.
self.addEventListener('message', (event) => { if (event.data === 'skip-waiting') self.skipWaiting(); });

self.addEventListener('fetch', (event) => {
  const req = event.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);
  // Only this site's own files. AI tutor calls (Claude API, Ollama) always go straight to the network.
  if (url.origin !== self.location.origin) return;
  if (req.mode === 'navigate') {
    event.respondWith(caches.match('index.html').then((hit) => hit || fetch(req)));
    return;
  }
  if (url.pathname.includes('/pyodide/')) {
    event.respondWith(caches.open(PY_CACHE).then((cache) => cache.match(req, { ignoreSearch: true }).then((hit) => hit || fetch(req).then((res) => {
      if (res.ok && res.status === 200) cache.put(req, res.clone()).catch(() => {});
      return res;
    }))));
    return;
  }
  event.respondWith(caches.match(req, { ignoreSearch: true }).then((hit) => hit || fetch(req)));
});
