// Fetches the Python runtime (Pyodide 314.0.7: Python 3.14 compiled to WebAssembly) and the numpy wheel into
// vendor/pyodide/, checking every file against a pinned SHA-256. build-pwa copies them into <OUT>/pyodide/
// so the web app can run Python offline; the dev server serves them at /pyodide/.
//   node scripts/fetch-pyodide.mjs [--from <folder with already-downloaded files>]
import { createHash } from 'node:crypto';
import { existsSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';

export const PYODIDE_VERSION = '314.0.7';
export const PYODIDE_CDN = `https://cdn.jsdelivr.net/pyodide/v${PYODIDE_VERSION}/full/`;
export const PYODIDE_FILES = {
  'pyodide.mjs': '6f1d60f7bf529beb300f0f47983c921d3982363640ba20af0e38efdddbc66109',
  'pyodide.asm.mjs': 'f7cdc8ece80678ceb712f8e65ebe6d3a83203a180c399865f49612a051693635',
  'pyodide.asm.wasm': 'cc36e3cab04fdfc9a63ff13eb52eae2b911bf46c025cc7b281f394bd3de1d5e6',
  'python_stdlib.zip': 'fa1957e5777068fc4f7437f96d860ae2fbe9c19732ba06c84e004ec16dd7dd7a',
  'pyodide-lock.json': '5dc2fc119108bc148c7457dc86e7675b5c87e1cafd420b9c34c1eaef7b36c010',
  'numpy-2.4.6-cp314-cp314-pyemscripten_2026_0_wasm32.whl': 'a292c1f5d7d8a2208cd5e94fc467604c131cabcd2fc14fed6eefde121e7fabdf'
};
export const VENDOR_DIR = fileURLToPath(new URL('../vendor/pyodide/', import.meta.url));

const sha = (buf) => createHash('sha256').update(buf).digest('hex');
const ok = (path, want) => existsSync(path) && sha(readFileSync(path)) === want;

/** Make sure vendor/pyodide/ holds every file with the right hash. Returns the folder. */
export async function ensurePyodide({ from } = {}) {
  mkdirSync(VENDOR_DIR, { recursive: true });
  for (const [name, want] of Object.entries(PYODIDE_FILES)) {
    const dest = VENDOR_DIR + name;
    if (ok(dest, want)) continue;
    let buf = null;
    // 1. A local folder of earlier downloads (any file with the right hash will do).
    if (from) {
      for (const cand of [`${from}/${name}`, `${from}/pkg/package/${name}`, ...(name.endsWith('.whl') ? [`${from}/numpy.whl`] : [])]) {
        if (ok(cand, want)) { buf = readFileSync(cand); break; }
      }
    }
    // 2. The Pyodide CDN.
    if (!buf) {
      const res = await fetch(PYODIDE_CDN + name);
      if (!res.ok) throw new Error(`Could not download ${name}: HTTP ${res.status}`);
      buf = Buffer.from(await res.arrayBuffer());
    }
    if (sha(buf) !== want) throw new Error(`${name} does not match its pinned SHA-256: refusing to use it`);
    writeFileSync(dest, buf);
    console.log(`vendor/pyodide/${name} (${(buf.length / 1048576).toFixed(1)} MB)`);
  }
  writeFileSync(VENDOR_DIR + 'LICENSES.txt', [
    `Python in Bedrock Math runs on Pyodide ${PYODIDE_VERSION} (https://pyodide.org), Mozilla Public License 2.0.`,
    'It contains CPython 3.14 and its standard library, Python Software Foundation License (https://docs.python.org/3/license.html).',
    'numpy 2.4.6 (https://numpy.org), BSD 3-Clause licence.',
    'These files are unmodified copies of the official builds and are checked against pinned SHA-256 hashes.',
    ''
  ].join('\n'));
  return VENDOR_DIR;
}

if (process.argv[1] && fileURLToPath(import.meta.url) === process.argv[1]) {
  const i = process.argv.indexOf('--from');
  await ensurePyodide({ from: i > 0 ? process.argv[i + 1] : process.env.PYODIDE_FROM });
  console.log('vendor/pyodide is ready');
}
