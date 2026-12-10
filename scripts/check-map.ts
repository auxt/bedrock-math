// Checks the map: every concept, its question generator (practice and real-world items), its Learn page and the misconceptions.
// Usage (from the repository root): npm run check:map [-- <concept ids, comma-separated>] [--quiet]
//   Concept graph (prerequisites, tiers, columns), short names, Learn page structure and length, UK spelling, no money words,
//   then 400 generated practice items and 300 real-world items per concept: one right answer, distinct options,
//   known misconception ids, no NaN/undefined, enough variety.
import { BY_ID, CONCEPTS, MISCONCEPTIONS } from '../src/data/concepts';
import { GENERATORS } from '../src/data/items';
import { makeRng } from '../src/data/gen-utils';
import { LESSONS, SHORT } from '../src/data/lessons';
import { CLASSES } from '../src/data/classes';
import { CLASS_LINKS } from '../src/data/classes/links';
import type { Interest, Item } from '../src/engine/types';

const args = process.argv.slice(2).filter((a) => !a.startsWith('--'));
const quiet = process.argv.includes('--quiet');
const only = args[0] ? new Set(args[0].split(',')) : null;
const problems: string[] = [];
const warn: string[] = [];
// The full rules apply to the Computing strand; the older maths concepts get the basic checks, with style findings as warnings.
let strict = true;
const issue = (msg: string) => (strict ? problems : warn).push(msg);

const MONEY = /£|€|\$\d|\bprices?\b|\bpric(ed|ing)\b|\bpay(s|ing|ment|ments)?\b|\bpaid\b|\bcosts?\b|\bshop(s|ping)?\b|\bbuy(s|ing)?\b|\bsell(s|ing)?\b|\bmoney\b|\bwages?\b|\bsalar|\bprofit|\brevenue|\bincome|\bloans?\b|\bdebt|\bbank(s|ing)?\b|\btax(es|ed)?\b|\bbudget|\binvest(s|ed|ing|ment|ments|ors?)?\b|\bmarket|\bpounds?\b|\beuros?\b|\bdollars?\b|\bbitcoin|\bcrypto ?currenc/i;
const LATEX = /\\\(|\\\)|\\frac|\\sqrt|\\times|\\cdot|\$\$|\\begin|\^\{/;
const US = /\bcolor|\bcenter(s|ed)?\b|\bmeters?\b|\bliters?\b|\bfavorite|\bbehavior|\banalyz|\bmodeling\b|\bgray\b|\bneighbor|\boptimiz|\bminimiz|\bmaximiz|\bnormaliz|\bvisualiz|\brecogniz|\borganiz|\bmath\b(?!\.)/i;
const BAD = /\bNaN\b|\bundefined\b|\bInfinity\b|\bnull\b|\[object/;
const VISUALS = new Set(['placevalue', 'numberline', 'bars', 'balance', 'area', 'triangle', 'blocks', 'graph', 'vectors', 'argand', 'matrix', 'bits', 'gate']);
const INTERESTS: Interest[] = ['travel', 'sport', 'music', 'gaming', 'nature', 'food'];

function text(where: string, s: unknown) {
  if (typeof s !== 'string' || !s.trim()) { problems.push(`${where}: empty text`); return; }
  const m = s.match(MONEY); if (m) issue(`${where}: money word "${m[0]}"`);
  const l = s.match(LATEX); if (l) problems.push(`${where}: LaTeX "${l[0]}" (write maths in Unicode)`);
  const u = s.replace(/`[^`]*`/g, '').match(US); if (u) issue(`${where}: US spelling "${u[0]}"`);
  const b = s.match(BAD); if (b) problems.push(`${where}: "${b[0]}" in the text`);
  if ((s.match(/\*\*/g) ?? []).length % 2) problems.push(`${where}: unbalanced **`);
  if ((s.match(/`/g) ?? []).length % 2) problems.push(`${where}: unbalanced backtick`);
}

function checkItem(where: string, it: Item, id: string) {
  if (!it || typeof it !== 'object') { problems.push(`${where}: no item`); return; }
  if (it.conceptId !== id) problems.push(`${where}: conceptId is ${it.conceptId}`);
  text(`${where} prompt`, it.prompt);
  text(`${where} nudge`, it.nudge);
  if (!Array.isArray(it.steps) || !it.steps.length) problems.push(`${where}: no worked steps`);
  (it.steps ?? []).forEach((s, k) => text(`${where} step ${k + 1}`, s));
  const opts = it.options ?? [];
  if (opts.length < 3) problems.push(`${where}: only ${opts.length} options (need 3–4): ${it.prompt}`);
  if (opts.filter((o) => o.correct).length !== 1) problems.push(`${where}: ${opts.filter((o) => o.correct).length} correct options: ${it.prompt}`);
  const labels = opts.map((o) => o.label);
  if (new Set(labels).size !== labels.length) problems.push(`${where}: repeated option labels`);
  for (const o of opts) {
    text(`${where} option`, o.label);
    if (o.misc && !MISCONCEPTIONS[o.misc]) problems.push(`${where}: unknown misconception id "${o.misc}"`);
    if (o.correct && o.misc) problems.push(`${where}: the correct option has a misconception id`);
  }
  if (!opts.some((o) => o.misc)) warn.push(`${where}: no wrong option is tagged with a misconception`);
}

function checkGenerator(id: string) {
  const G = GENERATORS[id];
  if (!G) { problems.push(`${id}: no question generator`); return; }
  const prompts = new Set<string>(), realPrompts = new Set<string>();
  const before = problems.length;
  let tagged = 0, total = 0;
  for (let seed = 1; seed <= 400 && problems.length - before < 8; seed++) {
    let it: Item;
    try { it = G.gen(makeRng(seed)); } catch (e) { problems.push(`${id} gen seed ${seed}: crashed: ${(e as Error).message}`); continue; }
    checkItem(`${id} gen seed ${seed}`, it, id);
    prompts.add(it.prompt);
    total++; if (it.options.some((o) => o.misc)) tagged++;
  }
  const interestSets: Interest[][] = [[], ...INTERESTS.map((i) => [i]), ['gaming', 'music']];
  for (let seed = 1; seed <= 300 && problems.length - before < 8; seed++) {
    const ints = interestSets[seed % interestSets.length];
    let it: Item;
    try { it = G.real(makeRng(seed), ints); } catch (e) { problems.push(`${id} real seed ${seed}: crashed: ${(e as Error).message}`); continue; }
    checkItem(`${id} real seed ${seed} (${ints.join('+') || 'no interests'})`, it, id);
    if (!it.context) warn.push(`${id} real seed ${seed}: no context label`);
    realPrompts.add(it.prompt);
  }
  if (prompts.size < 12) issue(`${id}: practice items have only ${prompts.size} different prompts over 400 seeds (need variety, at least 12)`);
  if (realPrompts.size < 4) issue(`${id}: real-world items have only ${realPrompts.size} different prompts (need at least 4)`);
  if (tagged / Math.max(1, total) < 0.6) warn.push(`${id}: only ${Math.round((100 * tagged) / Math.max(1, total))}% of practice items have a misconception-tagged distractor`);
}

function checkLesson(id: string) {
  const L = LESSONS[id];
  if (!L) { problems.push(`${id}: no Learn page`); return; }
  const w = (s: string) => `${id} learn ${s}`;
  text(w('big'), L.big);
  if ((L.big ?? '').length < 40 || (L.big ?? '').length > 340) issue(w(`big idea is ${L.big?.length} characters (40–340)`));
  if (L.visual && !VISUALS.has(L.visual.kind)) problems.push(w(`unknown visual kind ${L.visual.kind}`));
  if (L.visual?.kind === 'bits' && !/^[01 ]{1,9}$/.test(L.visual.bits)) problems.push(w('bits visual must be 1–8 bits (0/1, optional space)'));
  if (!Array.isArray(L.sections) || L.sections.length < 2 || L.sections.length > 4) problems.push(w(`needs 2–4 sections (has ${L.sections?.length})`));
  for (const s of L.sections ?? []) {
    text(w('section title'), s.title);
    if (!s.body?.length) problems.push(w(`section "${s.title}" is empty`));
    for (const b of s.body ?? []) { text(w(`section "${s.title}"`), b); if (b.length > 440) issue(w(`paragraph too long (${b.length} characters, max 440)`)); }
  }
  if (!L.example?.question || !L.example?.steps?.length || !L.example?.answer) problems.push(w('worked example incomplete'));
  else { text(w('example question'), L.example.question); L.example.steps.forEach((s) => text(w('example step'), s)); text(w('example answer'), L.example.answer); }
  if (!L.watch?.length || L.watch.length > 3) problems.push(w(`needs 1–3 common mistakes (has ${L.watch?.length})`));
  for (const m of L.watch ?? []) { text(w('mistake'), m.mistake); text(w('fix'), m.fix); if (m.misc && !MISCONCEPTIONS[m.misc]) problems.push(w(`unknown misconception id ${m.misc}`)); }
  if (!L.words?.length || L.words.length > 5) problems.push(w(`needs 2–5 key words (has ${L.words?.length})`));
  for (const [t, d] of L.words ?? []) { text(w('word'), t); text(w('word meaning'), d); }
  text(w('think'), L.think);
  const n = JSON.stringify(L).split(/\s+/).length;
  if (n > 700) issue(w(`too long (${n} words, max 700)`));
  if (n < 260) warn.push(w(`short (${n} words)`));
}

function checkConcept(id: string) {
  const c = BY_ID[id];
  if (!c) { problems.push(`${id}: not a concept`); return; }
  for (const p of c.prereqs) {
    if (!BY_ID[p]) problems.push(`${id}: unknown prerequisite ${p}`);
    else if (BY_ID[p].tier > c.tier) problems.push(`${id}: prerequisite ${p} is on a higher tier`);
  }
  const clash = CONCEPTS.find((x) => x.id !== id && x.tier === c.tier && x.col === c.col);
  if (clash) problems.push(`${id}: same tier and column as ${clash.id}`);
  const s = SHORT[id];
  if (!s) problems.push(`${id}: no short name for the map`);
  else for (const line of s.split('\n')) if (line.length > 12) issue(`${id}: short-name line "${line}" is over 12 characters`);
  text(`${id} why`, c.why);
}

const ids = CONCEPTS.map((c) => c.id).filter((id) => !only || only.has(id));
if (only) for (const id of only) if (!BY_ID[id]) problems.push(`${id}: not a concept`);
for (const id of ids) { strict = BY_ID[id]?.strand === 'computing'; checkConcept(id); checkLesson(id); checkGenerator(id); }
strict = true;
const usedMisc = new Set<string>();
for (const id of ids) {
  for (const m of LESSONS[id]?.watch ?? []) if (m.misc) usedMisc.add(m.misc);
}
import { CS_MISC } from '../src/data/computing';
for (const [k, m] of Object.entries(MISCONCEPTIONS)) {
  strict = k in CS_MISC;
  if (!/^[a-z0-9]+(-[a-z0-9]+)*$/.test(k)) problems.push(`misconception id "${k}" must be kebab-case`);
  text(`misconception ${k} name`, m.name); text(`misconception ${k} student`, m.student); text(`misconception ${k} parent`, m.parent);
}

// Links between map tiles and class lessons must point at things that exist.
{
  const lessonIds = new Set(CLASSES.flatMap((c) => c.units.flatMap((u) => u.lessons.map((l) => l.id))));
  for (const [cid, lids] of Object.entries(CLASS_LINKS)) {
    if (!BY_ID[cid]) problems.push(`class links: unknown concept "${cid}"`);
    for (const l of lids) if (!lessonIds.has(l)) problems.push(`class links: ${cid} → unknown class lesson "${l}"`);
  }
  for (const c of CONCEPTS) if (c.strand === 'computing' && !CLASS_LINKS[c.id]?.length) problems.push(`${c.id}: no link to the Computer science class (src/data/classes/links.ts)`);
}

if (!quiet) for (const x of [...new Set(warn)].slice(0, 60)) console.log('warn: ' + x);
for (const x of problems) console.log('PROBLEM: ' + x);
console.log(`\n${problems.length} problems, ${new Set(warn).size} warnings, ${ids.length} concepts checked`);
process.exit(problems.length ? 1 : 0);
