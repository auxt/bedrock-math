// Checks the Classes (Calculus, Matrix algebra, Economic models, Computer science).
// Usage (from the repository root, needs python3 with numpy): npm run check:classes [-- <part, e.g. calculus-1>] [--quiet]
//   Structure, length, UK spelling, no LaTeX, no money outside the economics class; then runs every code block,
//   exercise starter and solution with python3 (stdlib + numpy + src/py/bedrock.py) and compares the output.
import { spawnSync } from 'node:child_process';
import { mkdtempSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { tmpdir } from 'node:os';
import { CALC_1 } from '../src/data/classes/calculus-1';
import { CALC_2 } from '../src/data/classes/calculus-2';
import { CALC_3 } from '../src/data/classes/calculus-3';
import { CALC_4 } from '../src/data/classes/calculus-4';
import { CALC_5 } from '../src/data/classes/calculus-5';
import { LA_1 } from '../src/data/classes/linalg-1';
import { LA_2 } from '../src/data/classes/linalg-2';
import { LA_3 } from '../src/data/classes/linalg-3';
import { ECON_1 } from '../src/data/classes/econ-1';
import { ECON_2 } from '../src/data/classes/econ-2';
import { ECON_3 } from '../src/data/classes/econ-3';
import { ECON_4 } from '../src/data/classes/econ-4';
import { ECON_5 } from '../src/data/classes/econ-5';
import { ECON_6 } from '../src/data/classes/econ-6';
import { CS_1 } from '../src/data/classes/cs-1';
import { CS_2 } from '../src/data/classes/cs-2';
import { CS_3 } from '../src/data/classes/cs-3';
import { CS_4 } from '../src/data/classes/cs-4';
import { CS_5 } from '../src/data/classes/cs-5';
import { CS_6 } from '../src/data/classes/cs-6';
import { CS_7 } from '../src/data/classes/cs-7';

const PARTS: Record<string, { units: any[]; prefix: string; money: boolean; unitIds: string[] }> = {
  'calculus-1': { units: CALC_1, prefix: 'calc-', money: false, unitIds: ['calc-functions-limits', 'calc-derivative'] },
  'calculus-2': { units: CALC_2, prefix: 'calc-', money: false, unitIds: ['calc-rules', 'calc-applications'] },
  'calculus-3': { units: CALC_3, prefix: 'calc-', money: false, unitIds: ['calc-integration'] },
  'calculus-4': { units: CALC_4, prefix: 'calc-', money: false, unitIds: ['calc-series-odes'] },
  'calculus-5': { units: CALC_5, prefix: 'calc-', money: false, unitIds: ['calc-multivariable'] },
  'linalg-1': { units: LA_1, prefix: 'la-', money: false, unitIds: ['la-vectors', 'la-matrices'] },
  'linalg-2': { units: LA_2, prefix: 'la-', money: false, unitIds: ['la-systems', 'la-determinants'] },
  'linalg-3': { units: LA_3, prefix: 'la-', money: false, unitIds: ['la-spaces', 'la-eigen'] },
  'econ-1': { units: ECON_1, prefix: 'econ-', money: true, unitIds: ['econ-markets', 'econ-optimisation'] },
  'econ-2': { units: ECON_2, prefix: 'econ-', money: true, unitIds: ['econ-keynesian', 'econ-is-lm'] },
  'econ-3': { units: ECON_3, prefix: 'econ-', money: true, unitIds: ['econ-policy', 'econ-ad-as'] },
  'econ-4': { units: ECON_4, prefix: 'econ-', money: true, unitIds: ['econ-open', 'econ-dynamics'] },
  'econ-5': { units: ECON_5, prefix: 'econ-', money: true, unitIds: ['econ-growth', 'econ-modern'] },
  'econ-6': { units: ECON_6, prefix: 'econ-', money: true, unitIds: ['econ-capstone'] },
  'cs-1': { units: CS_1, prefix: 'cs-', money: false, unitIds: ['cs-data'] },
  'cs-2': { units: CS_2, prefix: 'cs-', money: false, unitIds: ['cs-logic'] },
  'cs-3': { units: CS_3, prefix: 'cs-', money: false, unitIds: ['cs-hardware', 'cs-software'] },
  'cs-4': { units: CS_4, prefix: 'cs-', money: false, unitIds: ['cs-algorithms'] },
  'cs-5': { units: CS_5, prefix: 'cs-', money: false, unitIds: ['cs-networks'] },
  'cs-6': { units: CS_6, prefix: 'cs-', money: false, unitIds: ['cs-crypto'] },
  'cs-7': { units: CS_7, prefix: 'cs-', money: false, unitIds: ['cs-theory'] },
};

const PY_DIR = join(process.cwd(), 'src', 'py');
const args = process.argv.slice(2).filter((a) => !a.startsWith('--'));
const quiet = process.argv.includes('--quiet');
const which = args[0];
const problems: string[] = [];
const warn: string[] = [];
const tmp = mkdtempSync(join(tmpdir(), 'classcheck-'));
let ran = 0;

const MONEY = /£|€|\$\d|\bprices?\b|\bpric(ed|ing)\b|\bpay(s|ing|ment|ments)?\b|\bpaid\b|\bcosts?\b|\bshop(s|ping)?\b|\bbuy(s|ing)?\b|\bsell(s|ing)?\b|\bmoney\b|\bwages?\b|\bsalar|\bprofit|\brevenue|\bincome|\bloans?\b|\bdebt|\bbank(s|ing)?\b|\btax(es|ed)?\b|\bbudget|\binvest(s|ed|ing|ment|ments|ors?)?\b|\binterest rate|\bmarket|\bpounds?\b|\beuros?\b|\bdollars?\b|\bGDP\b|\bcurrency/i;
const LATEX = /\\\(|\\\)|\\frac|\\sqrt|\\times|\\cdot|\$\$|\\begin|\^\{|\\int|\\sum|\\alpha|\\beta|\\partial|\\lambda/;
const US = /\bcolor|\bcenter(s|ed)?\b|\bmeters?\b|\bliters?\b|\bfavorite|\bbehavior|\banalyz|\bmodeling\b|\bmodeled\b|\bgray\b|\bneighbor|\bcentimeters?\b|\bkilometers?\b|\bpracticing\b|\bfiber\b|\bdefense\b|\boptimiz|\bminimiz|\bmaximiz|\bnormaliz|\bvisualiz|\brecogniz|\borganiz|\blabor\b|\bmath\b(?!\.)/i;
const VISUALS = new Set(['placevalue', 'numberline', 'bars', 'balance', 'area', 'triangle', 'blocks', 'graph', 'vectors', 'argand', 'matrix']);
const PLOTS = new Set(['line', 'through-origin', 'two-lines', 'parabola', 'exp-vs-linear', 'log', 'tangent', 'area-under', 'decay', 'oscillation', 'normal', 'scatter-line', 'newton', 'taylor', 'shift', 'contour', 'constraint']);
const BOX = new Set(['definition', 'theorem', 'rule', 'method', 'model']);
const IMPORTS = new Set(['math', 'cmath', 'random', 'statistics', 'fractions', 'decimal', 'itertools', 'functools', 'collections', 'numpy', 'bedrock', 'string', 'json', 're', 'dataclasses', 'typing', 'heapq', 'bisect', 'operator', 'copy', 'hashlib', 'hmac', 'base64', 'binascii', 'struct', 'zlib', 'ipaddress', 'unicodedata', 'textwrap', 'enum', 'time']);

const words = (s: string) => s.split(/\s+/).filter(Boolean).length;
function prose(where: string, s: unknown, money: boolean) {
  if (typeof s !== 'string' || !s.trim()) { problems.push(`${where}: empty text`); return; }
  if (!money) { const m = s.match(MONEY); if (m) problems.push(`${where}: money word "${m[0]}" (money is only used in the economics class)`); }
  const l = s.match(LATEX); if (l) problems.push(`${where}: LaTeX "${l[0]}" (write maths in Unicode)`);
  const u = s.replace(/`[^`]*`/g, '').match(US); if (u) problems.push(`${where}: US spelling "${u[0]}" (use UK spelling)`);
  if ((s.replace(/`[^`]*`/g, '').match(/\*\*/g) ?? []).length % 2) problems.push(`${where}: unbalanced **`);
  if ((s.match(/`/g) ?? []).length % 2) problems.push(`${where}: unbalanced backtick`);
}

function codeCheck(where: string, code: string, money: boolean) {
  if (!money) { const m = code.match(MONEY); if (m) problems.push(`${where}: money word "${m[0]}" in code`); }
  if (/\binput\s*\(/.test(code)) problems.push(`${where}: no input() in classes`);
  if (/\bopen\s*\(|urllib|requests|socket|subprocess|os\.system|matplotlib|pandas|scipy|sympy|tkinter|turtle/.test(code)) problems.push(`${where}: uses a module or call that is not available (files, network, matplotlib, pandas, scipy, sympy)`);
  for (const mm of code.matchAll(/^\s*(?:from|import)\s+([A-Za-z_][\w]*)/gm)) if (!IMPORTS.has(mm[1])) problems.push(`${where}: import ${mm[1]} is not allowed (stdlib maths modules, numpy and bedrock only)`);
  if (/(\brandom\.|default_rng|np\.random)/.test(code) && !/random\.seed\(|default_rng\(\s*\d|np\.random\.seed\(/.test(code)) problems.push(`${where}: uses randomness without a fixed seed`);
  if (/np\.linalg\.(solve|inv)\b/.test(code) && /singular|LinAlgError/i.test(code)) problems.push(`${where}: relies on numpy raising for a singular matrix (in-browser numpy returns nan instead): test the determinant or rank first`);
  const lines = code.split('\n');
  if (lines.length > 70) warn.push(`${where}: ${lines.length} lines of code (aim for under 50)`);
  lines.forEach((ln, i) => { if (ln.length > 88) warn.push(`${where}: line ${i + 1} is ${ln.length} characters (keep under 80 so it fits a phone)`); if (/\t/.test(ln)) problems.push(`${where}: tab character on line ${i + 1} (use 4 spaces)`); });
}

const norm = (s: string) => s.replace(/\r/g, '').split('\n').map((l) => l.replace(/\s+$/, '')).join('\n').replace(/\n+$/, '');
function run(where: string, code: string, expected: string | null) {
  const file = join(tmp, `s${ran++}.py`);
  writeFileSync(file, code);
  const driver = `import sys\nsys.path.insert(0, ${JSON.stringify(PY_DIR)})\nexec(compile(open(${JSON.stringify(PY_DIR + '/prelude.py')}).read(), 'prelude', 'exec'), {})\nsrc = open(${JSON.stringify(file)}).read()\nexec(compile(src, 'main.py', 'exec'), {'__name__': '__main__'})\n`;
  const t0 = Date.now();
  const r = spawnSync('python3', ['-X', 'utf8', '-c', driver], { input: '', encoding: 'utf8', timeout: 15000, cwd: tmp, env: { ...process.env, PYTHONDONTWRITEBYTECODE: '1' } });
  const ms = Date.now() - t0;
  if (r.error) { problems.push(`${where}: could not run (${r.error.message})`); return; }
  if (r.status !== 0) { problems.push(`${where}: crashed:\n${(r.stderr || '').split('\n').slice(-6).join('\n')}`); return; }
  if (ms > 2500) warn.push(`${where}: took ${ms} ms locally (browser Python is ~3× slower; keep under 1 s)`);
  if (/np\.float64\(|np\.int64\(|np\.complex128\(|array\(\[/.test(r.stdout)) problems.push(`${where}: output shows numpy reprs like np.float64(...): convert with float() or format with f-strings`);
  if (/-0\.0+\b(?![0-9]*[1-9])/.test(r.stdout)) warn.push(`${where}: output contains -0.0, which can print as 0.0 in the browser: add + 0.0 after rounding`);
  if (expected !== null && norm(r.stdout) !== norm(expected)) {
    const a = norm(r.stdout).split('\n'), b = norm(expected).split('\n');
    let i = 0; while (i < Math.max(a.length, b.length) && a[i] === b[i]) i++;
    problems.push(`${where}: output differs at line ${i + 1}\n    expected: ${JSON.stringify(b[i] ?? '(nothing)')}\n    actual:   ${JSON.stringify(a[i] ?? '(nothing)')}\n    ACTUAL FULL OUTPUT:\n${r.stdout}`);
  }
}

function finiteList(v: unknown) { return Array.isArray(v) && v.every((x) => typeof x === 'number' && Number.isFinite(x)); }

function checkChart(where: string, c: any, money: boolean) {
  if (!c || !Array.isArray(c.series) || !c.series.length) { problems.push(`${where}: chart has no series`); return; }
  if (c.series.length > 6) problems.push(`${where}: at most 6 series`);
  for (const k of ['title', 'xlabel', 'ylabel']) if (c[k] !== undefined) prose(`${where} ${k}`, c[k], money);
  c.series.forEach((s: any, i: number) => {
    if (s.kind !== 'line' && s.kind !== 'scatter') problems.push(`${where} series ${i + 1}: kind must be line or scatter`);
    if (!finiteList(s.x) || !finiteList(s.y) || s.x.length !== s.y.length || s.x.length < 2) problems.push(`${where} series ${i + 1}: x and y must be equal-length lists of finite numbers (2 or more)`);
    if (s.x?.length > 160) problems.push(`${where} series ${i + 1}: ${s.x.length} points (at most 160)`);
    if (s.label !== undefined) prose(`${where} series ${i + 1} label`, s.label, money);
  });
  (c.marks ?? []).forEach((m: any, i: number) => { if (!Number.isFinite(m.x) || !Number.isFinite(m.y) || !m.label) problems.push(`${where} mark ${i + 1}: needs x, y and label`); });
}

function checkPart(name: string) {
  const P = PARTS[name];
  const ids = new Set<string>();
  if (!P.units.length) { problems.push(`${name}: no units yet`); return ids; }
  const got = P.units.map((u: any) => u.id);
  if (got.join(',') !== P.unitIds.join(',')) problems.push(`${name}: unit ids should be ${P.unitIds.join(', ')} (are ${got.join(', ')})`);
  for (const U of P.units) {
    const at = `${name} unit "${U.id}"`;
    prose(at + ' title', U.title, P.money); prose(at + ' summary', U.summary, P.money);
    if (!U.lessons?.length || U.lessons.length < 3) problems.push(`${at}: needs at least 3 lessons`);
    for (const L of U.lessons ?? []) {
      const lw = `${name} lesson "${L.id}"`;
      if (!/^[a-z0-9]+(-[a-z0-9]+)*$/.test(L.id ?? '') || !L.id.startsWith(P.prefix)) problems.push(`${lw}: id must be kebab-case and start with ${P.prefix}`);
      if (ids.has(L.id)) problems.push(`${lw}: duplicate id`); ids.add(L.id);
      prose(lw + ' title', L.title, P.money); prose(lw + ' summary', L.summary, P.money);
      const blocks = L.blocks ?? [];
      const count = (t: string) => blocks.filter((b: any) => b.t === t).length;
      if (count('code') < 3) problems.push(`${lw}: needs at least 3 code blocks (has ${count('code')})`);
      if (count('example') < 2) problems.push(`${lw}: needs at least 2 worked examples (has ${count('example')})`);
      if (count('box') < 1) problems.push(`${lw}: needs at least 1 definition/theorem/rule/method/model box`);
      if (count('check') < 1) problems.push(`${lw}: needs at least 1 check question`);
      let n = 0;
      blocks.forEach((b: any, j: number) => {
        const bw = `${lw} block ${j + 1}`;
        if (b.t === 'p' || b.t === 'note') { prose(bw, b.text, P.money); n += words(b.text ?? ''); if ((b.text ?? '').length > 1000) warn.push(`${bw}: paragraph is ${b.text.length} characters (split it)`); }
        else if (b.t === 'box') { if (!BOX.has(b.kind)) problems.push(`${bw}: box kind must be one of ${[...BOX].join(', ')}`); prose(bw + ' title', b.title, P.money); if (!Array.isArray(b.text) || !b.text.length) problems.push(`${bw}: box text must be a non-empty list`); (b.text ?? []).forEach((t: string, k: number) => { prose(`${bw} line ${k + 1}`, t, P.money); n += words(t); }); }
        else if (b.t === 'example') { prose(bw + ' title', b.title, P.money); prose(bw + ' question', b.question, P.money); prose(bw + ' answer', b.answer, P.money); if (!b.steps?.length) problems.push(`${bw}: example has no steps`); (b.steps ?? []).forEach((s: string, k: number) => prose(`${bw} step ${k + 1}`, s, P.money)); n += words([b.question, ...(b.steps ?? []), b.answer].join(' ')); }
        else if (b.t === 'check') { prose(bw + ' q', b.q, P.money); prose(bw + ' a', b.a, P.money); n += words(b.q + ' ' + b.a); }
        else if (b.t === 'visual') { if (!VISUALS.has(b.v?.kind)) problems.push(`${bw}: unknown visual kind ${b.v?.kind}`); if (b.v?.kind === 'graph' && !PLOTS.has(b.v.plot)) problems.push(`${bw}: unknown graph plot ${b.v.plot}`); }
        else if (b.t === 'chart') checkChart(bw, b.chart, P.money);
        else if (b.t === 'table') { const r = b.rows, h = b.head; if (!Array.isArray(h) || !h.length || h.length > 8 || !Array.isArray(r) || !r.length || r.length > 20 || r.some((row: any) => !Array.isArray(row) || row.length !== h.length || row.some((c: any) => typeof c !== 'string'))) problems.push(`${bw}: table needs 1–8 head cells and 1–20 rows of strings, each as long as the head`); else { [...h, ...r.flat()].forEach((c: string, k: number) => { if (c.trim()) prose(`${bw} cell ${k + 1}`, c, P.money); }); } if (b.caption) prose(bw + ' caption', b.caption, P.money); }
        else if (b.t === 'matrix') { const r = b.rows; if (!Array.isArray(r) || !r.length || r.length > 8 || r.some((row: any) => !Array.isArray(row) || row.length !== r[0].length || row.length > 8 || row.some((c: any) => typeof c !== 'string'))) problems.push(`${bw}: matrix rows must be 1–8 equal-length lists of strings (at most 8 columns)`); if (b.aug !== undefined && !(b.aug > 0 && b.aug < (r?.[0]?.length ?? 0))) problems.push(`${bw}: aug must be a column index inside the matrix`); if (b.label) prose(bw + ' label', b.label, P.money); }
        else if (b.t === 'code') { if (b.title) prose(bw + ' title', b.title, P.money); (b.explain ?? []).forEach((s: string, k: number) => { prose(`${bw} explain ${k + 1}`, s, P.money); n += words(s); }); if (!b.explain?.length) problems.push(`${bw}: code block needs explain items`); if (typeof b.output !== 'string') problems.push(`${bw}: output must be a string`); else if (!b.output && !/show\(/.test(b.code)) problems.push(`${bw}: prints nothing and draws nothing`); codeCheck(bw, b.code ?? '', P.money); run(bw, b.code ?? '', b.output ?? ''); }
        else problems.push(`${bw}: unknown block type ${b.t}`);
      });
      if (n < 800) problems.push(`${lw}: only ${n} words of explanation (aim for 1000–1800: build it up from the basics)`);
      if (n > 2600) warn.push(`${lw}: ${n} words (long; consider splitting the lesson)`);
      if (!Array.isArray(L.practice) || L.practice.length < 2 || L.practice.length > 4) problems.push(`${lw}: needs 2–4 practice problems`);
      (L.practice ?? []).forEach((p: any, k: number) => { prose(`${lw} practice ${k + 1} q`, p.q, P.money); prose(`${lw} practice ${k + 1} a`, p.a, P.money); });
      if (!Array.isArray(L.exercises) || L.exercises.length < 2 || L.exercises.length > 3) problems.push(`${lw}: needs 2–3 Python exercises`);
      (L.exercises ?? []).forEach((E: any, k: number) => {
        const ew = `${lw} exercise ${k + 1}`;
        prose(ew + ' task', E.task, P.money); prose(ew + ' hint', E.hint, P.money);
        codeCheck(ew + ' starter', E.starter ?? '', P.money); codeCheck(ew + ' solution', E.solution ?? '', P.money);
        if (!E.output) problems.push(`${ew}: output must not be empty (the check compares printed output)`);
        if (norm(E.starter ?? '') === norm(E.solution ?? '')) problems.push(`${ew}: the starter is already the solution`);
        run(ew + ' starter (must run without crashing)', E.starter ?? '', null);
        run(ew + ' solution', E.solution ?? '', E.output ?? '');
      });
    }
  }
  return ids;
}

const seen = new Map<string, string>();
for (const name of Object.keys(PARTS)) {
  if (which && which !== name) continue;
  for (const id of checkPart(name)) { if (seen.has(id)) problems.push(`lesson id ${id} is used in ${seen.get(id)} and ${name}`); seen.set(id, name); }
}

if (!quiet) for (const x of warn) console.log('warn: ' + x);
for (const x of problems) console.log('PROBLEM: ' + x);
console.log(`\n${problems.length} problems, ${warn.length} warnings, ${ran} snippets run (${which ?? 'all classes'})`);
process.exit(problems.length ? 1 : 0);
