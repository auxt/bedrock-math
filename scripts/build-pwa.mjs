// Builds dist-pwa/: an installable, offline web app ready for GitHub Pages (or any static host).
// Run after `vite build`: `npm run pwa` builds into dist-pwa/, `npm run site` into docs/ (what GitHub Pages serves). Everything uses relative paths, so it works at
// https://<user>.github.io/<repo>/ as well as at a domain root.
import { createHash } from 'node:crypto';
import { copyFileSync, existsSync, mkdirSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { ensurePyodide, PYODIDE_FILES, PYODIDE_VERSION } from './fetch-pyodide.mjs';

const root = new URL('..', import.meta.url);
const at = (p) => new URL(p, root);
const OUT = `${(process.argv[2] || 'dist-pwa').replace(/\/+$/, '')}/`;
if (!/^[\w.-]+\/$/.test(OUT)) throw new Error(`Output folder must be a simple folder name, got ${OUT}`);

const html = readFileSync(at('dist/index.html'), 'utf8');
// Look for <style> only outside scripts: the app's own code contains HTML templates with <style> in them.
const styles = [...html.replace(/<script[\s\S]*?<\/script>/g, '').matchAll(/<style[^>]*>([\s\S]*?)<\/style>/g)].map((m) => m[1]).join('\n');
const scripts = [...html.matchAll(/<script type="module"[^>]*>([\s\S]*?)<\/script>/g)].map((m) => m[1]);
if (!scripts.length) throw new Error('No inline module script found in dist/index.html: run vite build first');

rmSync(at(OUT), { recursive: true, force: true });
for (const d of ['', 'icons', 'fonts']) mkdirSync(at(OUT + d), { recursive: true });

// ---------- fonts: bundled, so the app looks right offline and makes no third-party requests ----------
const FONTS = [
  ['space-grotesk', [500, 600, 700]],
  ['atkinson-hyperlegible', [400, 700]]
];
let fontCss = '';
const fontFiles = [];
for (const [pkg, weights] of FONTS) {
  const dir = `node_modules/@fontsource/${pkg}/`;
  for (const w of weights) {
    const css = readFileSync(at(`${dir}${w}.css`), 'utf8');
    for (const block of css.split(/(?=\/\* )/)) {
      if (!/latin/.test(block.split('\n')[0]) || /vietnamese|cyrillic|greek/.test(block.split('\n')[0])) continue; // latin + latin-ext only
      const file = block.match(/url\(\.\/files\/([^)]+\.woff2)\)/)?.[1];
      if (!file) continue;
      copyFileSync(at(`${dir}files/${file}`), at(`${OUT}fonts/${file}`));
      fontFiles.push(`fonts/${file}`);
      fontCss += block.replace(/src:[^;]+;/, `src: url(fonts/${file}) format('woff2');`).trim() + '\n';
    }
  }
  copyFileSync(at(`${dir}LICENSE`), at(`${OUT}fonts/LICENSE-${pkg}.txt`));
}

// ---------- Python: Pyodide + numpy, copied next to the app (cached by the service worker the first time Python runs) ----------
const pyDir = await ensurePyodide({ from: process.env.PYODIDE_FROM });
mkdirSync(at(OUT + 'pyodide'), { recursive: true });
let pyBytes = 0;
for (const f of [...Object.keys(PYODIDE_FILES), 'LICENSES.txt']) { copyFileSync(pyDir + f, at(`${OUT}pyodide/${f}`)); pyBytes += readFileSync(pyDir + f).length; }

// ---------- icons ----------
const ICONS = ['icon.svg', 'icon-192.png', 'icon-512.png', 'icon-maskable-512.png', 'apple-touch-icon.png', 'favicon-32.png'];
for (const f of ICONS) copyFileSync(at(`pwa/icons/${f}`), at(`${OUT}icons/${f}`));

const version = createHash('sha256').update(styles).update(scripts.join('')).update(fontCss).digest('hex').slice(0, 10);

// ---------- manifest ----------
const manifest = {
  id: './',
  name: 'Bedrock Math',
  short_name: 'Bedrock',
  description: 'Foundations-first maths from age 10 to first-year university: placement check, terrain map, interactive lessons and missions.',
  lang: 'en-GB',
  start_url: './',
  scope: './',
  display: 'standalone',
  orientation: 'any',
  background_color: '#F4F6FA',
  theme_color: '#0F1B33',
  categories: ['education'],
  icons: [
    { src: 'icons/icon-192.png', sizes: '192x192', type: 'image/png', purpose: 'any' },
    { src: 'icons/icon-512.png', sizes: '512x512', type: 'image/png', purpose: 'any' },
    { src: 'icons/icon-maskable-512.png', sizes: '512x512', type: 'image/png', purpose: 'maskable' },
    { src: 'icons/icon.svg', sizes: 'any', type: 'image/svg+xml', purpose: 'any' }
  ]
};
writeFileSync(at(`${OUT}manifest.webmanifest`), JSON.stringify(manifest, null, 2));

// ---------- page ----------
const register = `
if ('serviceWorker' in navigator && /^https?:$/.test(location.protocol)) {
  window.addEventListener('load', function () {
    navigator.serviceWorker.register('./sw.js').then(function (reg) {
      window.__bedrockSW = reg;
      var tell = function () { window.__bedrockUpdateReady = true; window.dispatchEvent(new Event('bedrock-update')); };
      if (reg.waiting && navigator.serviceWorker.controller) tell();
      reg.addEventListener('updatefound', function () {
        var w = reg.installing;
        if (w) w.addEventListener('statechange', function () { if (w.state === 'installed' && navigator.serviceWorker.controller) tell(); });
      });
      document.addEventListener('visibilitychange', function () { if (document.visibilityState === 'visible') reg.update().catch(function () {}); });
    }).catch(function () {});
    var reloading = false;
    navigator.serviceWorker.addEventListener('controllerchange', function () {
      if (window.__bedrockReload && !reloading) { reloading = true; location.reload(); }
    });
  });
}`;

const page = `<!doctype html>
<html lang="en-GB">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
<title>Bedrock Math</title>
<meta name="description" content="${manifest.description}">
<meta name="theme-color" content="#0F1B33">
<link rel="manifest" href="manifest.webmanifest">
<link rel="icon" href="icons/icon.svg" type="image/svg+xml">
<link rel="icon" href="icons/favicon-32.png" sizes="32x32" type="image/png">
<link rel="apple-touch-icon" href="icons/apple-touch-icon.png">
<meta name="mobile-web-app-capable" content="yes">
<meta name="apple-mobile-web-app-capable" content="yes">
<meta name="apple-mobile-web-app-title" content="Bedrock">
<meta name="apple-mobile-web-app-status-bar-style" content="default">
<meta name="bedrock-version" content="${version}">
<style id="bedrock-fonts">
${fontCss}</style>
<style id="bedrock-style">
${styles}
</style>
</head>
<body>
<div id="root"></div>
<script type="module" id="bedrock-app">
${scripts.join('\n')}
</script>
<script>${register}
</script>
</body>
</html>
`;
writeFileSync(at(`${OUT}index.html`), page);

// ---------- service worker: everything cached on first visit; updates arrive in the background ----------
const assets = ['./', 'index.html', 'manifest.webmanifest', ...ICONS.map((f) => `icons/${f}`), ...fontFiles];
const sw = `// Bedrock Math offline support. Version ${version}.
const VERSION = '${version}';
const CACHE = 'bedrock-' + VERSION;
// Python (about 16 MB) has its own cache, kept across app updates and filled the first time Python runs.
const PY_CACHE = 'pyodide-${PYODIDE_VERSION}';
const ASSETS = ${JSON.stringify(assets, null, 2)};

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
`;
writeFileSync(at(`${OUT}sw.js`), sw);
writeFileSync(at(`${OUT}.nojekyll`), '');
if (OUT === 'docs/') writeFileSync(at(`${OUT}README.md`), '# Built app\n\nThis folder is the built Bedrock Math web app that GitHub Pages serves. Don\'t edit it by hand: change the source in `src/` and run `npm run site`.\n');
else if (existsSync(at('pwa/README.md'))) copyFileSync(at('pwa/README.md'), at(`${OUT}README.md`));

const kb = (s) => `${(Buffer.byteLength(s) / 1024).toFixed(0)} KB`;
console.log(`${OUT} written · version ${version} · index.html ${kb(page)} · ${fontFiles.length} font files · ${ICONS.length} icons · pyodide/ ${(pyBytes / 1048576).toFixed(1)} MB`);
