// Checks the lectures, real-life scenarios, Python examples and the Python course.
// Usage (from the repository root, needs python3 with numpy): npm run check:content [-- deep <1-11> | course <A|B|C|D>] [--quiet]
//   Structure, length, UK spelling, no commercial words, no LaTeX; then runs every snippet with python3
//   (stdlib + numpy + src/py/bedrock.py, with src/py/prelude.py first) and compares what it prints with the stored output.
import { spawnSync } from 'node:child_process';
import { mkdtempSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { tmpdir } from 'node:os';
import { CONCEPTS } from '../src/data/concepts';
import { DEEP_1 } from '../src/data/deep/batch1';
import { DEEP_2 } from '../src/data/deep/batch2';
import { DEEP_3 } from '../src/data/deep/batch3';
import { DEEP_4 } from '../src/data/deep/batch4';
import { DEEP_5 } from '../src/data/deep/batch5';
import { DEEP_6 } from '../src/data/deep/batch6';
import { DEEP_7 } from '../src/data/deep/batch7';
import { DEEP_8 } from '../src/data/deep/batch8';
import { DEEP_9 } from '../src/data/deep/batch9';
import { DEEP_10 } from '../src/data/deep/batch10';
import { DEEP_11 } from '../src/data/deep/batch11';
import { UNITS_A } from '../src/data/course/basics';
import { UNITS_B } from '../src/data/course/intermediate';
import { UNITS_C } from '../src/data/course/methods';
import { UNITS_D } from '../src/data/course/applications';

const PY_DIR = join(process.cwd(), 'src', 'py');
export const BATCH_IDS: Record<string, string[]> = {
  1: ['pv', 'dec', 'mult', 'eq0'],
  2: ['neg', 'multdec', 'frac', 'equiv'],
  3: ['expr', 'pct', 'fadd', 'ratio'],
  4: ['lineq', 'lingraph', 'area', 'mean'],
  5: ['prob', 'sform', 'pctchange', 'proportion'],
  6: ['pythag', 'indices', 'expgrowth', 'quad'],
  7: ['simeq', 'trig', 'logs', 'diff'],
  8: ['funcs', 'vectors', 'condprob', 'complex'],
  9: ['integ', 'odes', 'matrices', 'newton'],
  10: ['series', 'partial', 'shm', 'eigen'],
  11: ['lagrange', 'dotcross', 'normal', 'regression'],
};
const BATCHES: Record<string, Record<string, any>> = { 1: DEEP_1, 2: DEEP_2, 3: DEEP_3, 4: DEEP_4, 5: DEEP_5, 6: DEEP_6, 7: DEEP_7, 8: DEEP_8, 9: DEEP_9, 10: DEEP_10, 11: DEEP_11 };

const args = process.argv.slice(2).filter((a) => !a.startsWith('--'));
const quiet = process.argv.includes('--quiet');
const mode = args[0] ?? 'all';
const which = args[1];
const problems: string[] = [];
const warn: string[] = [];
const tmp = mkdtempSync(join(tmpdir(), 'deepcheck-'));
let ran = 0;

// Commercial words (the app has no money or shopping anywhere), LaTeX, and US spellings.
const MONEY = /£|€|\$\d|\bprices?\b|\bpric(ed|ing)\b|\bpay(s|ing|ment|ments)?\b|\bpaid\b|\bcosts?\b|\bcosting\b|\bshop(s|ping|per|pers)?\b|\bbuy(s|ing|er|ers)?\b|\bbought\b|\bsell(s|ing|er|ers)?\b|\bsold\b|\bmoney\b|\bdiscount|\bwages?\b|\bsalar|\bprofit|\brevenue|\bincome|\bcheap|\bexpensive|\bafford|\bpurchas|\bcustomer|\bretail|\breceipt|\bloans?\b|\bdebt|\bbank(s|ing)?\b|\bcash\b|\btax(es|ed)?\b|\bVAT\b|\bbudget|\binvest(s|ed|ing|ment|ments|ors?)?\b|\bsavings\b|\binterest rate|\bmarket|\bearn(s|ed|ing|ings)?\b|\bpence\b|\bpenny\b|\bpounds?\b|\beuros?\b|\bdollars?\b|\bGDP\b|\bfees?\b|\bsale(s)?\b|\bcurrency|\bstock market|\bbill(s)?\b|\bfare(s)?\b|\bticket(s)?\b|\brent\b|\bmortgage/i;
const LATEX = /\\\(|\\\)|\\frac|\\sqrt|\\times|\\cdot|\$\$|\\begin|\^\{/;
const US = /\bcolor|\bcenter(s|ed)?\b|\bmeters?\b|\bliters?\b|\bfavorite|\bbehavior|\banalyz|\bmodeling\b|\bmodeled\b|\bgray\b|\bneighbor|\bcentimeters?\b|\bkilometers?\b|\bmillimeters?\b|\bpracticing\b|\bjewelry|\bfiber\b|\btheater|\baluminum|\bdefense\b|\boptimiz|\bminimiz|\bmaximiz|\bnormaliz|\bvisualiz|\brecogniz|\borganiz|\bmath\b(?!\.)/i;
const FIELDS = new Set(['everyday', 'sport', 'nature', 'travel', 'music', 'games', 'cooking', 'science', 'health', 'environment', 'physics', 'engineering', 'economics', 'technology', 'art']);
const VISUALS = new Set(['placevalue', 'numberline', 'bars', 'balance', 'area', 'triangle', 'blocks', 'graph', 'vectors', 'argand', 'matrix']);
const PLOTS = new Set(['line', 'through-origin', 'two-lines', 'parabola', 'exp-vs-linear', 'log', 'tangent', 'area-under', 'decay', 'oscillation', 'normal', 'scatter-line', 'newton', 'taylor', 'shift', 'contour', 'constraint']);
const IMPORTS = new Set(['math', 'cmath', 'random', 'statistics', 'fractions', 'decimal', 'itertools', 'functools', 'collections', 'numpy', 'bedrock', 'string', 'datetime', 'json', 're', 'textwrap', 'dataclasses', 'typing', 'heapq', 'bisect', 'operator', 'copy', 'time', 'sys', 'calendar', 'enum']);

const words = (s: string) => s.split(/\s+/).filter(Boolean).length;
function prose(where: string, s: unknown) {
  if (typeof s !== 'string' || !s.trim()) { problems.push(`${where}: empty text`); return; }
  const m = s.match(MONEY); if (m) problems.push(`${where}: commercial word "${m[0]}" (no money, shopping or prices anywhere)`);
  const l = s.match(LATEX); if (l) problems.push(`${where}: LaTeX "${l[0]}" (write maths in Unicode)`);
  const u = s.replace(/`[^`]*`/g, '').match(US); if (u) problems.push(`${where}: US spelling "${u[0]}" (use UK spelling)`);
  if ((s.replace(/`[^`]*`/g, '').match(/\*\*/g) ?? []).length % 2) problems.push(`${where}: unbalanced **`);
  if ((s.match(/`/g) ?? []).length % 2) problems.push(`${where}: unbalanced backtick`);
}

function codeCheck(where: string, code: string, stdin?: string) {
  const m = code.match(MONEY); if (m) problems.push(`${where}: commercial word "${m[0]}" in code`);
  if (!stdin && /\binput\s*\(/.test(code)) problems.push(`${where}: uses input() without stdin`);
  if (/\bopen\s*\(|urllib|requests|socket|subprocess|os\.system|matplotlib|pandas|scipy|sympy|tkinter|turtle/.test(code)) problems.push(`${where}: uses a module or call that is not available (files, network, matplotlib, pandas, scipy, sympy, turtle)`);
  for (const mm of code.matchAll(/^\s*(?:from|import)\s+([A-Za-z_][\w]*)/gm)) if (!IMPORTS.has(mm[1])) problems.push(`${where}: import ${mm[1]} is not allowed (stdlib maths modules, numpy and bedrock only)`);
  if (/\btime\.sleep/.test(code)) problems.push(`${where}: no time.sleep`);
  if (/(\brandom\.|default_rng|np\.random)/.test(code) && !/random\.seed\(|default_rng\(\s*\d|np\.random\.seed\(/.test(code)) problems.push(`${where}: uses randomness without a fixed seed (output would change)`);
  const lines = code.split('\n');
  if (lines.length > 70) warn.push(`${where}: ${lines.length} lines of code (aim for under 50)`);
  lines.forEach((ln, i) => { if (ln.length > 88) warn.push(`${where}: line ${i + 1} is ${ln.length} characters (keep under 80 so it fits a phone)`); if (/\t/.test(ln)) problems.push(`${where}: tab character on line ${i + 1} (use 4 spaces)`); });
}

const norm = (s: string) => s.replace(/\r/g, '').split('\n').map((l) => l.replace(/\s+$/, '')).join('\n').replace(/\n+$/, '');
function run(where: string, code: string, expected: string | null, stdin = '') {
  const file = join(tmp, `s${ran++}.py`);
  writeFileSync(file, code);
  const driver = `import sys\nsys.path.insert(0, ${JSON.stringify(PY_DIR)})\nexec(compile(open(${JSON.stringify(PY_DIR + '/prelude.py')}).read(), 'prelude', 'exec'), {})\nsrc = open(${JSON.stringify(file)}).read()\nexec(compile(src, 'main.py', 'exec'), {'__name__': '__main__'})\n`;
  const t0 = Date.now();
  const r = spawnSync('python3', ['-X', 'utf8', '-c', driver], { input: stdin, encoding: 'utf8', timeout: 15000, cwd: tmp, env: { ...process.env, PYTHONDONTWRITEBYTECODE: '1' } });
  const ms = Date.now() - t0;
  if (r.error) { problems.push(`${where}: could not run (${r.error.message})`); return; }
  if (r.status !== 0) { problems.push(`${where}: crashed:\n${(r.stderr || '').split('\n').slice(-6).join('\n')}`); return; }
  if (ms > 2500) warn.push(`${where}: took ${ms} ms locally (browser Python is ~3× slower; keep under 1 s)`);
  if (/np\.float64\(|np\.int64\(|array\(\[/.test(r.stdout)) problems.push(`${where}: output shows numpy reprs like np.float64(...): convert with float() or format with f-strings`);
  if (expected !== null && norm(r.stdout) !== norm(expected)) {
    const a = norm(r.stdout).split('\n'), b = norm(expected).split('\n');
    let i = 0; while (i < Math.max(a.length, b.length) && a[i] === b[i]) i++;
    problems.push(`${where}: output differs at line ${i + 1}\n    expected: ${JSON.stringify(b[i] ?? '(nothing)')}\n    actual:   ${JSON.stringify(a[i] ?? '(nothing)')}\n    ACTUAL FULL OUTPUT:\n${r.stdout}`);
  }
}

function checkTopic(id: string, T: any) {
  const w = (s: string) => `${id} ${s}`;
  if (!T) { problems.push(`${id}: missing`); return; }
  // Lectures
  if (!Array.isArray(T.lectures) || T.lectures.length < 3 || T.lectures.length > 4) problems.push(w(`needs 3–4 lectures (has ${T.lectures?.length})`));
  (T.lectures ?? []).forEach((L: any, i: number) => {
    const at = w(`lecture ${i + 1}`);
    prose(at + ' title', L.title); prose(at + ' summary', L.summary);
    if (!/^Lecture \d+: /.test(L.title ?? '')) problems.push(`${at}: title should start "Lecture ${i + 1}: "`);
    const blocks = L.blocks ?? [];
    if (blocks.length < 4) problems.push(`${at}: only ${blocks.length} blocks`);
    if (!blocks.some((b: any) => b.t === 'example')) problems.push(`${at}: needs at least one worked example block`);
    if (!blocks.some((b: any) => b.t === 'check')) problems.push(`${at}: needs at least one check question`);
    let n = 0;
    blocks.forEach((b: any, j: number) => {
      const bw = `${at} block ${j + 1}`;
      if (b.t === 'p' || b.t === 'note') { prose(bw, b.text); n += words(b.text ?? ''); if ((b.text ?? '').length > 900) warn.push(`${bw}: paragraph is ${b.text.length} chars (split it)`); }
      else if (b.t === 'example') { prose(bw + ' title', b.title); prose(bw + ' question', b.question); prose(bw + ' answer', b.answer); if (!b.steps?.length) problems.push(`${bw}: example has no steps`); (b.steps ?? []).forEach((s: string, k: number) => prose(`${bw} step ${k + 1}`, s)); n += words([b.question, ...(b.steps ?? []), b.answer].join(' ')); }
      else if (b.t === 'check') { prose(bw + ' q', b.q); prose(bw + ' a', b.a); n += words(b.q + ' ' + b.a); }
      else if (b.t === 'visual') { if (!VISUALS.has(b.v?.kind)) problems.push(`${bw}: unknown visual kind ${b.v?.kind}`); if (b.v?.kind === 'graph' && !PLOTS.has(b.v.plot)) problems.push(`${bw}: unknown graph plot ${b.v.plot}`); }
      else problems.push(`${bw}: unknown block type ${b.t}`);
    });
    if (n < 220) problems.push(`${at}: only ${n} words (aim for 280–550)`);
    if (n > 800) warn.push(`${at}: ${n} words (long; aim for 280–550)`);
  });
  // Scenarios
  if (!Array.isArray(T.scenarios) || T.scenarios.length < 3 || T.scenarios.length > 4) problems.push(w(`needs 3–4 scenarios (has ${T.scenarios?.length})`));
  (T.scenarios ?? []).forEach((S: any, i: number) => {
    const at = w(`scenario ${i + 1}`);
    if (!FIELDS.has(S.field)) problems.push(`${at}: unknown field ${S.field}`);
    prose(at + ' title', S.title); prose(at + ' setup', S.setup); prose(at + ' result', S.result); prose(at + ' insight', S.insight);
    if (!S.steps || S.steps.length < 3) problems.push(`${at}: needs at least 3 steps`);
    (S.steps ?? []).forEach((s: string, k: number) => prose(`${at} step ${k + 1}`, s));
    const n = words([S.setup, ...(S.steps ?? []), S.result, S.insight].join(' '));
    if (n < 130) problems.push(`${at}: only ${n} words (scenarios should be worked in detail: aim for 170–350)`);
  });
  const fields = new Set((T.scenarios ?? []).map((s: any) => s.field));
  if (fields.size < Math.min(3, T.scenarios?.length ?? 0)) warn.push(w(`scenarios use only ${fields.size} different fields (vary them)`));
  // Python
  const P = T.python;
  if (!P) { problems.push(w('no python section')); return; }
  prose(w('python intro'), P.intro);
  if (!Array.isArray(P.examples) || P.examples.length < 2 || P.examples.length > 3) problems.push(w(`needs 2–3 python examples (has ${P.examples?.length})`));
  (P.examples ?? []).forEach((E: any, i: number) => {
    const at = w(`python ${i + 1} "${E.title}"`);
    prose(at + ' title', E.title);
    if (!E.explain || E.explain.length < 2) problems.push(`${at}: needs at least 2 explain items`);
    (E.explain ?? []).forEach((s: string, k: number) => prose(`${at} explain ${k + 1}`, s));
    if (!E.tryThis || E.tryThis.length < 2 || E.tryThis.length > 3) problems.push(`${at}: needs 2–3 tryThis items`);
    (E.tryThis ?? []).forEach((s: string, k: number) => prose(`${at} tryThis ${k + 1}`, s));
    if (typeof E.code !== 'string' || !E.code.trim()) { problems.push(`${at}: no code`); return; }
    if (typeof E.output !== 'string') problems.push(`${at}: output must be a string`);
    if (!E.output && !/show\(/.test(E.code)) problems.push(`${at}: prints nothing and draws nothing`);
    codeCheck(at, E.code);
    run(at, E.code, E.output ?? '');
  });
}

function checkUnits(units: any[], label: string, levels: string[]) {
  const ids = new Set<string>();
  if (!units.length) problems.push(`course ${label}: no units yet`);
  units.forEach((U: any, ui: number) => {
    const at = `course ${label} unit "${U.id}"`;
    if (!levels.includes(U.level)) problems.push(`${at}: level ${U.level} not one of ${levels.join('/')}`);
    prose(at + ' title', U.title); prose(at + ' summary', U.summary);
    if (!U.lessons?.length) problems.push(`${at}: no lessons`);
    (U.lessons ?? []).forEach((L: any) => {
      const lw = `${at} lesson "${L.id}"`;
      if (!/^[a-z0-9]+(-[a-z0-9]+)*$/.test(L.id ?? '')) problems.push(`${lw}: id must be kebab-case`);
      if (ids.has(L.id)) problems.push(`${lw}: duplicate id`); ids.add(L.id);
      prose(lw + ' title', L.title); prose(lw + ' summary', L.summary);
      const blocks = L.blocks ?? [];
      if (blocks.length < 3) problems.push(`${lw}: only ${blocks.length} blocks`);
      if (!blocks.some((b: any) => b.t === 'code')) problems.push(`${lw}: needs at least one code block`);
      let n = 0;
      blocks.forEach((b: any, j: number) => {
        const bw = `${lw} block ${j + 1}`;
        if (b.t === 'p' || b.t === 'note') { prose(bw, b.text); n += words(b.text ?? ''); }
        else if (b.t === 'code') { (b.explain ?? []).forEach((s: string, k: number) => prose(`${bw} explain ${k + 1}`, s)); if (b.title) prose(bw + ' title', b.title); codeCheck(bw, b.code, b.stdin); run(bw, b.code, b.output ?? '', b.stdin ?? ''); n += words((b.explain ?? []).join(' ')); }
        else problems.push(`${bw}: unknown block type ${b.t}`);
      });
      if (n < 150) problems.push(`${lw}: only ${n} words of explanation (aim for 250–600)`);
      if (!L.exercises?.length || L.exercises.length > 3) problems.push(`${lw}: needs 1–3 exercises`);
      (L.exercises ?? []).forEach((E: any, k: number) => {
        const ew = `${lw} exercise ${k + 1}`;
        prose(ew + ' task', E.task); prose(ew + ' hint', E.hint);
        codeCheck(ew + ' starter', E.starter ?? '', E.stdin); codeCheck(ew + ' solution', E.solution ?? '', E.stdin);
        run(ew + ' starter (must run without crashing)', E.starter ?? '', null, E.stdin ?? '');
        run(ew + ' solution', E.solution ?? '', E.output ?? '', E.stdin ?? '');
      });
    });
  });
  return ids;
}

const allIds = new Set(CONCEPTS.map((c) => c.id));
if (mode === 'deep' || mode === 'all') {
  for (const [b, list] of Object.entries(BATCH_IDS)) {
    if (which && which !== b) continue;
    const set = BATCHES[b];
    for (const k of Object.keys(set)) if (!list.includes(k)) problems.push(`batch${b}: ${k} does not belong in this batch${allIds.has(k) ? '' : ' (not a concept id)'}`);
    for (const id of list) checkTopic(id, set[id]);
  }
}
if (mode === 'course' || mode === 'all') {
  const seen = new Set<string>();
  const parts: [string, any[], string[]][] = [['A', UNITS_A, ['basics']], ['B', UNITS_B, ['basics', 'intermediate']], ['C', UNITS_C, ['intermediate', 'modelling']], ['D', UNITS_D, ['modelling']]];
  for (const [k, units, levels] of parts) {
    if (which && which !== k) continue;
    for (const id of checkUnits(units, k, levels)) { if (seen.has(id)) problems.push(`course: lesson id ${id} used in two parts`); seen.add(id); }
  }
}

if (!quiet) for (const x of warn) console.log('warn: ' + x);
for (const x of problems) console.log('PROBLEM: ' + x);
console.log(`\n${problems.length} problems, ${warn.length} warnings, ${ran} snippets run (${mode}${which ? ' ' + which : ''})`);
process.exit(problems.length ? 1 : 0);
