import { createReadStream, existsSync, statSync } from 'node:fs';
import { defineConfig, type Plugin } from 'vite';
import react from '@vitejs/plugin-react';
import { viteSingleFile } from 'vite-plugin-singlefile';

// The dev server serves the Python runtime from vendor/pyodide/ at /pyodide/ (run `node scripts/fetch-pyodide.mjs` once).
// Builds never inline it: build-pwa copies the files next to the app instead.
const TYPES: Record<string, string> = { mjs: 'text/javascript', js: 'text/javascript', wasm: 'application/wasm', json: 'application/json', zip: 'application/zip', whl: 'application/zip', txt: 'text/plain' };
function pyodideDev(): Plugin {
  return {
    name: 'bedrock-pyodide-dev',
    configureServer(server) {
      server.middlewares.use('/pyodide', (req, res, next) => {
        const name = decodeURIComponent((req.url || '/').split('?')[0]).replace(/^\/+/, '');
        const file = new URL(`./vendor/pyodide/${name}`, import.meta.url);
        if (!name || name.includes('..') || !existsSync(file) || !statSync(file).isFile()) return next();
        res.setHeader('Content-Type', TYPES[name.split('.').pop() || ''] || 'application/octet-stream');
        res.setHeader('Access-Control-Allow-Origin', '*');
        createReadStream(file).pipe(res);
      });
    }
  };
}

// Single-file build so the whole app can be published as one page.
export default defineConfig({
  plugins: [react(), viteSingleFile(), pyodideDev()],
  build: { target: 'es2019', cssCodeSplit: false, assetsInlineLimit: 100000000 }
});
