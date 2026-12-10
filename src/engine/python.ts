// Real Python in the browser: Pyodide (CPython 3.14 compiled to WebAssembly) in a module worker.
// One worker is shared by every Python window and starts on the first Run. The runtime is looked for:
//   1. next to the app (pyodide/ — the GitHub Pages / installed version ships it, so it works offline),
//   2. on the Pyodide CDN,
//   3. otherwise Python is unavailable here and the windows say so.
// Stop (or a run longer than RUN_LIMIT_MS) terminates the worker; the next Run starts a fresh one.
import bedrockSrc from '../py/bedrock.py?raw';
import preludeSrc from '../py/prelude.py?raw';

export const PYODIDE_VERSION = '314.0.7';
export const PYODIDE_CDN = `https://cdn.jsdelivr.net/pyodide/v${PYODIDE_VERSION}/full/`;
export const APP_PYTHON_URL = 'https://auxt.github.io/bedrock-math/#python';
export const RUN_LIMIT_MS = 15000;
export const MAX_LINES = 2000;

export interface ChartSeries { kind: 'line' | 'scatter' | 'bar'; x?: number[]; y: number[]; labels?: string[]; label: string | null; dashed?: boolean }
export interface ChartSpec { title: string | null; xlabel: string | null; ylabel: string | null; series: ChartSeries[]; marks?: { x: number; y: number; label: string }[] }
export interface PyError { type: string; message: string; line: number | null; trace: string }
export interface RunResult {
  stdout: string;
  stderr: string;
  error: PyError | null;
  charts: ChartSpec[];
  ms: number;
  stopped?: 'user' | 'timeout';
  truncated?: boolean;
}
export type Phase = 'idle' | 'starting' | 'ready' | 'running' | 'unavailable';
export interface PyStatus { phase: Phase; detail: string; source: 'local' | 'cdn' | null }

/** Same comparison as the content checker: trailing spaces on each line and trailing blank lines don't count. */
export const normOutput = (s: string) => s.replace(/\r/g, '').split('\n').map((l) => l.replace(/\s+$/, '')).join('\n').replace(/\n+$/, '');

// ---------- the worker (plain JS, loaded from a blob so it also works in the single-file builds) ----------
const WORKER = `
let py = null, ns = null;
const enc = new TextDecoder();
let out = '', err = '', lines = 0, cut = false, last = 0, MAX = 2000;
function flush(force) {
  const now = Date.now();
  if (!force && now - last < 40 && out.length + err.length < 16384) return;
  last = now;
  if (out || err) { postMessage({ type: 'out', out, err }); out = ''; err = ''; }
}
function sink(kind) {
  const dec = new TextDecoder();
  return { isatty: false, write(buf) {
    const text = dec.decode(buf, { stream: true });
    if (cut) return buf.length;
    let t = text;
    if (kind === 'out') {
      const n = (t.match(/\\n/g) || []).length;
      if (lines + n > MAX) {
        let keep = '', i = 0;
        const room = MAX - lines;
        if (room > 0) for (const ch of t) { keep += ch; if (ch === '\\n' && ++i >= room) break; }
        t = keep; cut = true; lines = MAX;
      } else lines += n;
      out += t;
    } else err += t;
    flush(false);
    return buf.length;
  } };
}
self.bedrockEmit = (json) => { flush(true); postMessage({ type: 'chart', json }); };
self.onmessage = async (e) => {
  const m = e.data;
  if (m.type === 'init') {
    try {
      const mod = await import(m.indexURL + 'pyodide.mjs');
      py = await mod.loadPyodide({ indexURL: m.indexURL, stdout: () => {}, stderr: () => {} });
      py.setStdout(sink('out'));
      py.setStderr(sink('err'));
      py.FS.mkdirTree('/bedrock');
      py.FS.writeFile('/bedrock/bedrock.py', m.bedrock);
      py.runPython(m.prelude, { globals: py.globals.get('dict')() });
      ns = py.globals.get('dict')();
      py.runPython(m.runner, { globals: ns });
      postMessage({ type: 'ready', version: py.version });
    } catch (x) {
      postMessage({ type: 'init-error', message: String(x && x.message || x) });
    }
    return;
  }
  if (m.type === 'run') {
    out = ''; err = ''; lines = 0; cut = false; MAX = m.maxLines || 2000;
    try {
      let imports = [];
      try { const p = ns.get('_bedrock_imports')(m.code); imports = p.toJs(); p.destroy(); } catch (x) { imports = []; }
      if (imports.includes('numpy') && !py.loadedPackages.numpy) {
        postMessage({ type: 'status', detail: 'Loading numpy…' });
        let loadErr = '';
        await py.loadPackage('numpy', { messageCallback: () => {}, errorCallback: (s) => { loadErr += s + '\\n'; } });
        if (!py.loadedPackages.numpy) throw new Error('numpy could not be loaded. ' + loadErr);
      }
      postMessage({ type: 'started' });
      const t0 = performance.now();
      const res = ns.get('_bedrock_run')(m.code, m.stdin || '');
      const ms = performance.now() - t0;
      flush(true);
      postMessage({ type: 'done', error: res ? JSON.parse(res) : null, ms, truncated: cut });
    } catch (x) {
      flush(true);
      postMessage({ type: 'done', error: { type: 'Error', message: String(x && x.message || x), line: null, trace: '' }, ms: 0, truncated: cut });
    }
  }
};
`;

// Python helpers that live in their own namespace inside the worker.
const RUNNER = `
import sys, io, json, traceback, linecache
import js
sys.path.insert(0, '/bedrock')
import bedrock
bedrock._emit = lambda payload: js.bedrockEmit(payload)

def _bedrock_imports(src):
    try:
        from pyodide.code import find_imports
        return list(find_imports(src))
    except Exception:
        return ['numpy'] if 'numpy' in src else []

def _bedrock_run(src, stdin):
    sys.stdin = io.StringIO(stdin)
    bedrock._series = []
    linecache.cache['main.py'] = (len(src), None, src.splitlines(True), 'main.py')
    g = {'__name__': '__main__'}
    try:
        exec(compile(src, 'main.py', 'exec'), g)
        return None
    except SystemExit as e:
        if e.code in (None, 0):
            return None
        return json.dumps({'type': 'SystemExit', 'message': f'SystemExit: {e.code}', 'line': None, 'trace': ''})
    except BaseException as e:
        frames = [f for f in traceback.extract_tb(e.__traceback__) if f.filename == 'main.py']
        only = ''.join(traceback.format_exception_only(type(e), e)).rstrip()
        trace = ''
        if frames:
            trace = 'Traceback (most recent call last):\\n' + ''.join(traceback.StackSummary.from_list(frames).format())
        line = frames[-1].lineno if frames else None
        if line is None and isinstance(e, SyntaxError) and e.filename == 'main.py':
            line = e.lineno
        return json.dumps({'type': type(e).__name__, 'message': only, 'line': line, 'trace': trace + only})
    finally:
        try:
            sys.stdout.flush()
            sys.stderr.flush()
        except Exception:
            pass
`;

// ---------- status, shared by every window ----------
let status: PyStatus = { phase: 'idle', detail: '', source: null };
const listeners = new Set<(s: PyStatus) => void>();
function setStatus(p: Partial<PyStatus>) { status = { ...status, ...p }; listeners.forEach((l) => l(status)); }
export const pyStatus = () => status;
export function onPyStatus(l: (s: PyStatus) => void): () => void { listeners.add(l); return () => { listeners.delete(l); }; }

// ---------- finding the runtime ----------
async function reachable(url: string): Promise<boolean> {
  try {
    const ctl = new AbortController();
    const t = setTimeout(() => ctl.abort(), 8000);
    const r = await fetch(url + 'pyodide-lock.json', { signal: ctl.signal });
    clearTimeout(t);
    if (!r.ok) return false;
    const j = await r.json();
    return !!j?.packages?.numpy;
  } catch { return false; }
}
let picked: Promise<{ url: string; source: 'local' | 'cdn' } | null> | null = null;
function pickIndexURL() {
  if (!picked) picked = (async () => {
    if (/^https?:$/.test(location.protocol)) {
      const local = new URL('pyodide/', document.baseURI).href;
      if (await reachable(local)) return { url: local, source: 'local' as const };
    }
    if (await reachable(PYODIDE_CDN)) return { url: PYODIDE_CDN, source: 'cdn' as const };
    picked = null; // try again next time (the learner may come back online)
    return null;
  })();
  return picked;
}

// ---------- the worker's life ----------
type Pending = { resolve: (r: RunResult) => void; result: RunResult; onUpdate?: (r: RunResult) => void; timer?: number; t0: number };
let worker: Worker | null = null;
let booting: Promise<Worker> | null = null;
let current: Pending | null = null;
let queue: Promise<unknown> = Promise.resolve();

function boot(): Promise<Worker> {
  if (worker) return Promise.resolve(worker);
  if (booting) return booting;
  booting = (async () => {
    if (location.protocol === 'file:') {
      // Browsers don't allow the kind of background worker Python needs in a page opened from a file.
      setStatus({ phase: 'unavailable', detail: 'Python can’t run in a page opened from a file. Use the Bedrock web app instead: it installs on any device and runs Python offline.', source: null });
      throw new Error('unavailable');
    }
    setStatus({ phase: 'starting', detail: 'Finding Python…' });
    const where = await pickIndexURL();
    if (!where) {
      setStatus({ phase: 'unavailable', detail: 'Python needs to download once, and this device is offline or blocks the download.', source: null });
      throw new Error('unavailable');
    }
    setStatus({ phase: 'starting', detail: where.source === 'local' ? 'Starting Python…' : 'Downloading Python (about 16 MB, once)…', source: where.source });
    let w: Worker;
    try {
      const url = URL.createObjectURL(new Blob([WORKER], { type: 'text/javascript' }));
      w = new Worker(url, { type: 'module', name: 'bedrock-python' });
    } catch {
      setStatus({ phase: 'unavailable', detail: 'This page is not allowed to start Python.', source: null });
      throw new Error('unavailable');
    }
    await new Promise<void>((resolve, reject) => {
      const t = window.setTimeout(() => { w.terminate(); reject(new Error('Python took too long to start. Check the connection and try again.')); }, 180000);
      w.onmessage = (e) => {
        if (e.data.type === 'ready') { window.clearTimeout(t); resolve(); }
        if (e.data.type === 'init-error') { window.clearTimeout(t); w.terminate(); reject(new Error(e.data.message)); }
      };
      w.onerror = (e) => { window.clearTimeout(t); w.terminate(); reject(new Error(e.message || 'this page is not allowed to run it.')); };
      w.postMessage({ type: 'init', indexURL: where.url, bedrock: bedrockSrc, prelude: preludeSrc, runner: RUNNER });
    }).catch((e) => {
      setStatus({ phase: 'unavailable', detail: `Python could not start: ${e.message}`, source: null });
      picked = null;
      throw e;
    });
    w.onmessage = onMessage;
    w.onerror = () => kill('user', 'Python stopped unexpectedly.');
    worker = w;
    setStatus({ phase: 'ready', detail: '' });
    return w;
  })().finally(() => { booting = null; });
  return booting;
}

function onMessage(e: MessageEvent) {
  const m = e.data;
  const p = current;
  if (!p) return;
  if (m.type === 'status') { setStatus({ phase: 'running', detail: m.detail }); return; }
  if (m.type === 'started') {
    setStatus({ phase: 'running', detail: '' });
    p.t0 = performance.now();
    p.timer = window.setTimeout(() => kill('timeout'), RUN_LIMIT_MS);
    return;
  }
  if (m.type === 'out') {
    p.result = { ...p.result, stdout: p.result.stdout + (m.out || ''), stderr: p.result.stderr + (m.err || '') };
    p.onUpdate?.(p.result);
    return;
  }
  if (m.type === 'chart') {
    try { p.result = { ...p.result, charts: [...p.result.charts, JSON.parse(m.json) as ChartSpec] }; p.onUpdate?.(p.result); } catch { /* ignore a malformed chart */ }
    return;
  }
  if (m.type === 'done') finish({ ...p.result, error: m.error, ms: m.ms, truncated: !!m.truncated });
}

function finish(r: RunResult) {
  const p = current;
  if (!p) return;
  if (p.timer) window.clearTimeout(p.timer);
  current = null;
  if (worker) setStatus({ phase: 'ready', detail: '' });
  p.resolve(r);
}

function kill(why: 'user' | 'timeout', msg?: string) {
  if (worker) { worker.terminate(); worker = null; }
  setStatus({ phase: 'idle', detail: '' });
  const p = current;
  if (!p) return;
  const message = msg ?? (why === 'timeout'
    ? `Stopped after ${RUN_LIMIT_MS / 1000} seconds. The program was probably stuck in an endless loop: check that every while loop can finish.`
    : 'Stopped.');
  finish({ ...p.result, stopped: why, ms: performance.now() - p.t0, error: { type: why === 'timeout' ? 'Timeout' : 'Stopped', message, line: null, trace: '' } });
}

/** Stop whatever is running (the worker is restarted on the next run). */
export function stopPython() { kill('user'); }

/** Run a program. Runs queue up, one at a time. Never rejects: problems come back as result.error. */
export function runPython(code: string, opts: { stdin?: string; onUpdate?: (r: RunResult) => void } = {}): Promise<RunResult> {
  const job = queue.then(async () => {
    const empty: RunResult = { stdout: '', stderr: '', error: null, charts: [], ms: 0 };
    let w: Worker;
    try { w = await boot(); } catch (e) {
      return { ...empty, error: { type: 'Unavailable', message: status.phase === 'unavailable' ? status.detail : String((e as Error).message), line: null, trace: '' } };
    }
    return new Promise<RunResult>((resolve) => {
      current = { resolve, result: empty, onUpdate: opts.onUpdate, t0: performance.now() };
      setStatus({ phase: 'running', detail: '' });
      w.postMessage({ type: 'run', code, stdin: opts.stdin ?? '', maxLines: MAX_LINES });
    });
  });
  queue = job.catch(() => undefined);
  return job;
}

/** Start Python in the background (e.g. when a Python page opens) so the first Run is quick. */
export function warmPython() { if (status.phase === 'idle') void boot().catch(() => undefined); }

// A hook for automated tests: window.__bedrockPy.run(code, stdin) → { stdout, stderr, error, charts }.
if (typeof window !== 'undefined') {
  (window as unknown as { __bedrockPy: unknown }).__bedrockPy = {
    run: (code: string, stdin = '') => runPython(code, { stdin }),
    stop: stopPython,
    status: () => status,
    norm: normOutput
  };
}
