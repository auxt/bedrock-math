import type { Interest } from '../../engine/types';
import type { Misconception } from '../concepts';
import type { LessonContent } from '../lessons/types';
import { byInterest, fmt, int, mk, pick, shuffle, type Gen, type Rng } from '../gen-utils';

// Computing on the map: State machines and computability, neural networks.
// Concepts: automata, neural.

export const MISC_THEORY: Record<string, Misconception> = {
  // automata
  'cs-machine-stop-early': { name: 'Stopping the run too soon',
    student: 'Keep going until every input symbol is read, or, for a Turing machine, until it reaches its halting state. The last step counts too.',
    parent: 'stops tracing a state machine or Turing machine before its run is finished' },
  'cs-fsm-backwards': { name: 'Reading the input from the wrong end',
    student: 'A state machine reads its input from left to right: the first symbol is used first.',
    parent: 'feeds a state machine its input in reverse order' },
  'cs-fsm-visited-accept': { name: 'Accepting on the way through',
    student: 'Only the state after the last symbol decides. Passing through an accepting state earlier does not count.',
    parent: 'thinks a string is accepted if the machine passes through an accepting state at any point' },
  'cs-regex-anywhere': { name: 'Matching only part of the string',
    student: 'A full match must use every symbol, from the first to the last. Finding the pattern somewhere inside is not enough.',
    parent: 'thinks a regular expression matches a string if the pattern appears somewhere inside it' },
  'cs-regex-star-scope': { name: 'Starring the wrong part',
    student: 'The star repeats only the symbol or bracket just before it: ab* is a then any number of b’s, while (ab)* repeats ab.',
    parent: 'applies a regular-expression star to the wrong part of the pattern' },
  'cs-halting-run': { name: 'Waiting or more power will settle halting',
    student: 'A program that has not stopped yet may still stop later. Turing proved that no method, on any computer however fast, decides halting for every program.',
    parent: 'thinks waiting longer or a more powerful computer could decide whether any program halts' },

  // neural
  'cs-nn-no-bias': { name: 'Forgetting the bias',
    student: 'Multiply each input by its weight and add them, then add the bias b as well: z = w·x + b.',
    parent: 'leaves out the bias when working out a neuron’s total' },
  'cs-nn-and-or': { name: 'Mixing up AND and OR thresholds',
    student: 'Test one input on its own: for AND it must not be enough to fire, for OR it must be. Then check both inputs together.',
    parent: 'mixes up the bias that makes a neuron need both inputs (AND) with the one that needs either (OR)' },
  'cs-nn-xor-one-neuron': { name: 'One neuron for XOR',
    student: 'One neuron draws one straight line, and no line splits XOR’s 1s from its 0s. XOR needs a hidden layer.',
    parent: 'thinks a single neuron could compute XOR with the right weights or more training' },
  'cs-nn-uphill': { name: 'Stepping uphill',
    student: 'The gradient points towards more loss. Subtract it: new w = w − η × gradient.',
    parent: 'adds the gradient instead of subtracting it in gradient descent' },
  'cs-nn-no-rate': { name: 'Forgetting the learning rate',
    student: 'Multiply the gradient by the learning rate η before subtracting. It keeps each step small.',
    parent: 'takes a whole gradient step without scaling it by the learning rate' },
  'cs-nn-sigmoid-range': { name: 'Sigmoid outside 0 to 1',
    student: 'A sigmoid output is always between 0 and 1. Flipping the sign of z gives 1 − σ(z), not −σ(z).',
    parent: 'gives sigmoid outputs below 0 or above 1' }
};

type W = [string, string | undefined][];
/** A number in brackets when negative, for working lines */
const p = (n: number) => (n < 0 ? `(${fmt(n)})` : fmt(n));
/** k·v with the 1 hidden: x₁, 2x₁ */
const cv = (k: number, v: string) => (k === 1 ? v : `${fmt(k)}${v}`);

// ───────────────────────── State machines ─────────────────────────

type Table = Record<string, Record<string, string>>;

/** The states visited while reading the input: [start, after 1st symbol, …, after last] */
function runTable(t: Table, start: string, input: string[]): string[] {
  const out = [start];
  for (const s of input) out.push(t[out[out.length - 1]][s]);
  return out;
}
const rulesText = (t: Table) => Object.entries(t).map(([q, m]) => `${q}: 0→${m['0']}, 1→${m['1']}`).join('; ');
const pathText = (path: string[], input: string[]) => path[0] + input.map((c, i) => ` →(${c}) ${path[i + 1]}`).join('');

function allStrings(alpha: string, minLen: number, maxLen: number): string[] {
  let level = [''];
  const out: string[] = [];
  for (let n = 1; n <= maxLen; n++) {
    level = level.flatMap((s) => alpha.split('').map((c) => s + c));
    if (n >= minLen) out.push(...level);
  }
  return out;
}

/** Trace a random four-state machine: which state does it end in? */
function fsmTraceItem(r: Rng) {
  const S = ['A', 'B', 'C', 'D'];
  let t: Table = {}, input: string[] = [], path: string[] = [], early = '', back = '';
  for (let tries = 0; tries < 80; tries++) {
    t = Object.fromEntries(S.map((q) => [q, { '0': pick(r, S), '1': pick(r, S) }]));
    const n = int(r, 4, 5);
    input = Array.from({ length: n }, () => pick(r, ['0', '1']));
    path = runTable(t, 'A', input);
    early = path[n - 1];
    back = runTable(t, 'A', [...input].reverse())[n];
    const fin = path[n];
    if (fin !== early && fin !== back && early !== back && new Set(path).size >= 3) break;
  }
  const n = input.length, fin = path[n];
  const wrongs: W = [[early, 'cs-machine-stop-early'], [back, 'cs-fsm-backwards'],
    ...shuffle(r, S.filter((q) => q !== fin && q !== early && q !== back)).map((q): [string, undefined] => [q, undefined])];
  return mk(r, 'automata',
    `A state machine starts in state A and reads the input ${input.join('')} from left to right. Its rules are ${rulesText(t)}. Which state does it end in?`,
    fin, wrongs,
    ['Start in A.', ...input.map((c, i) => `Read ${c}: ${path[i]} → ${path[i + 1]}.`), `All ${n} symbols are read, so it ends in ${fin}.`],
    'Follow exactly one rule for each symbol, starting with the first one on the left.');
}

interface Machine { start: string; accept: string; t: Table; means: string; firstOne?: boolean }
const MACHINES: Machine[] = [
  { start: 'S', accept: 'B', t: { S: { 0: 'A', 1: 'S' }, A: { 0: 'A', 1: 'B' }, B: { 0: 'A', 1: 'S' } }, means: 'end in 01' },
  { start: 'E', accept: 'E', t: { E: { 0: 'E', 1: 'O' }, O: { 0: 'O', 1: 'E' } }, means: 'contain an even number of 1s' },
  { start: 'R0', accept: 'R0', t: { R0: { 0: 'R0', 1: 'R1' }, R1: { 0: 'R2', 1: 'R0' }, R2: { 0: 'R1', 1: 'R2' } }, means: 'are binary numbers divisible by 3', firstOne: true },
  { start: 'S', accept: 'Z', t: { S: { 0: 'X', 1: 'P' }, P: { 0: 'Z', 1: 'P' }, Z: { 0: 'Z', 1: 'P' }, X: { 0: 'X', 1: 'X' } }, means: 'start with 1 and end with 0' },
  { start: 'N0', accept: 'N2', t: { N0: { 0: 'N0', 1: 'N1' }, N1: { 0: 'N1', 1: 'N2' }, N2: { 0: 'N2', 1: 'N3' }, N3: { 0: 'N3', 1: 'N3' } }, means: 'contain exactly two 1s' }
];

/** Which of four inputs does a machine accept? */
function fsmAcceptItem(r: Rng) {
  const M = pick(r, MACHINES);
  const run = (s: string) => runTable(M.t, M.start, s.split(''));
  const ok = (s: string) => { const pth = run(s); return pth[pth.length - 1] === M.accept; };
  const strs = allStrings('01', 3, 5).filter((s) => !M.firstOne || s[0] === '1');
  const acc = strs.filter(ok), rej = strs.filter((s) => !ok(s));
  const correct = pick(r, acc);
  const early = rej.filter((s) => run(s)[s.length - 1] === M.accept);
  const visited = rej.filter((s) => !early.includes(s) && run(s).slice(1, s.length - 1).includes(M.accept));
  const back = rej.filter((s) => ok(s.split('').reverse().join('')));
  const picks: { s: string; kind: 'visited' | 'early' | 'back' }[] = [];
  if (visited.length) picks.push({ s: pick(r, visited), kind: 'visited' });
  if (early.length) picks.push({ s: pick(r, early), kind: 'early' });
  if (back.length) picks.push({ s: pick(r, back), kind: 'back' });
  const tagOf = { visited: 'cs-fsm-visited-accept', early: 'cs-machine-stop-early', back: 'cs-fsm-backwards' };
  const wrongs: W = [...picks.map((x): [string, string] => [x.s, tagOf[x.kind]]), ...shuffle(r, rej).slice(0, 4).map((s): [string, undefined] => [s, undefined])];
  const cp = run(correct);
  const steps = [`Trace ${correct}: ${pathText(cp, correct.split(''))}. It ends in ${M.accept}, the accepting state, so ${correct} is accepted.`];
  const ex = picks[0];
  if (ex) {
    const xp = run(ex.s), f = xp[xp.length - 1], tr = pathText(xp, ex.s.split(''));
    if (ex.kind === 'visited') steps.push(`Trace ${ex.s}: ${tr}. It ends in ${f}, so it is rejected: passing through ${M.accept} on the way does not count.`);
    else if (ex.kind === 'early') steps.push(`Trace ${ex.s}: ${tr}. The last symbol moves it out of ${M.accept}, so it ends in ${f} and is rejected.`);
    else steps.push(`Trace ${ex.s} from the left: ${tr}. It ends in ${f}, so it is rejected (read backwards it would be accepted, but machines read from the left).`);
  }
  steps.push(`This machine accepts exactly the strings that ${M.means}.`);
  return mk(r, 'automata',
    `A state machine starts in ${M.start} and reads its input from left to right. Its rules are ${rulesText(M.t)}. Its only accepting state is ${M.accept}. Which input does it accept?`,
    correct, wrongs, steps,
    'Trace each input to its very last symbol, then check whether that final state is the accepting one.');
}

interface Pat { re: string; alpha: string; means: string; star?: { js: string; why: string } }
const PATS: Pat[] = [
  { re: 'ab*c', alpha: 'abc', means: 'an a, then any number of b’s (none is fine), then a c', star: { js: '(ab)*c', why: 'the star repeats only the b, not ab' } },
  { re: 'ba*', alpha: 'ab', means: 'a b, then any number of a’s (none is fine)', star: { js: '(ba)*', why: 'the star repeats only the a, not ba' } },
  { re: '10*1', alpha: '01', means: 'a 1, then any number of 0s (none is fine), then a 1', star: { js: '(10)*1', why: 'the star repeats only the 0, not 10' } },
  { re: '0(10)*', alpha: '01', means: 'a 0, then 10 repeated any number of times', star: { js: '010*', why: 'the brackets make the star repeat the whole of 10, not just the 0' } },
  { re: 'c(ab)*', alpha: 'abc', means: 'a c, then ab repeated any number of times', star: { js: 'cab*', why: 'the brackets make the star repeat the whole of ab, not just the b' } },
  { re: 'a(b|c)*a', alpha: 'abc', means: 'an a, then any mixture of b’s and c’s (none is fine), then an a' },
  { re: '(0|1)*00', alpha: '01', means: 'anything at all, then 00 at the very end' },
  { re: '1(0|1)*0', alpha: '01', means: 'a 1 first, a 0 last, and anything in between' },
  { re: '(ab)*', alpha: 'ab', means: 'ab repeated any number of times' },
  { re: 'a*b*', alpha: 'ab', means: 'any number of a’s, then any number of b’s' },
  { re: '(a|b)*abb', alpha: 'ab', means: 'anything at all, then abb at the very end' }
];
const fullRe = (src: string) => new RegExp(`^(?:${src})$`);

/** The longest piece of s that matches in full, if it is at least 2 symbols and leaves 1 or 2 symbols over */
function partMatch(R: RegExp, s: string): string | undefined {
  for (let len = s.length - 1; len >= Math.max(2, s.length - 2); len--) {
    for (let i = 0; i + len <= s.length; i++) if (R.test(s.slice(i, i + len))) return s.slice(i, i + len);
  }
  return undefined;
}

function regexItem(r: Rng) {
  const P = pick(r, PATS);
  const R = fullRe(P.re);
  const all = allStrings(P.alpha, 1, 5);
  const matches = all.filter((s) => R.test(s) && s.length >= 2);
  const longer = matches.filter((s) => s.length >= 3);
  const correct = pick(r, longer.length && r() < 0.8 ? longer : matches);
  const non = all.filter((s) => !R.test(s));
  const anywhere = non.filter((s) => s.length >= 3 && partMatch(R, s));
  const starred = P.star ? non.filter((s) => fullRe(P.star!.js).test(s) && s.length >= 2) : [];
  // Near misses: change, drop or add one symbol of the right answer.
  const near = new Set<string>();
  for (let i = 0; i <= correct.length; i++) {
    for (const c of P.alpha) {
      if (i < correct.length) near.add(correct.slice(0, i) + c + correct.slice(i + 1));
      near.add(correct.slice(0, i) + c + correct.slice(i));
    }
    if (i < correct.length) near.add(correct.slice(0, i) + correct.slice(i + 1));
  }
  const nearList = [...near].filter((s) => s.length >= 1 && !R.test(s));
  const any = anywhere.length ? pick(r, anywhere) : undefined;
  const st = starred.length ? pick(r, starred.filter((s) => s !== any).length ? starred.filter((s) => s !== any) : starred) : undefined;
  const wrongs: W = [];
  if (any) wrongs.push([any, 'cs-regex-anywhere']);
  if (st) wrongs.push([st, 'cs-regex-star-scope']);
  wrongs.push(...shuffle(r, nearList).slice(0, 5).map((s): [string, undefined] => [s, undefined]));
  const steps = [`${P.re} means: ${P.means}.`, `${correct} fits that from its first symbol to its last, so it matches in full.`];
  if (any) steps.push(`${any} has ${partMatch(R, any)} inside it, but the extra symbols are not covered by the pattern, so the whole string does not match.`);
  if (st && P.star) steps.push(`${st} does not match: ${P.star.why}.`);
  return mk(r, 'automata', `Which string matches the regular expression ${P.re} in full?`, correct, wrongs, steps,
    'Check the whole string against the pattern, and look at exactly what each * repeats.');
}

/** The binary incrementer Turing machine */
function incrementerItem(r: Rng) {
  const n = 2 * int(r, 2, 15) + 1; // odd, so the carry has work to do: 5 … 31
  const s = n.toString(2);
  const correct = (n + 1).toString(2);
  const ones = s.length - s.replace(/1+$/, '').length;
  const zeroed = s.slice(0, s.length - ones).padEnd(s.length, '0');
  const flipped = s.split('').map((c) => (c === '1' ? '0' : '1')).join('');
  const setLow = ones === s.length ? '1' + s : s.slice(0, s.length - ones - 1) + '1' + s.slice(s.length - ones);
  const wrongs: W = [[s.slice(0, -1) + '0', 'cs-machine-stop-early'], [zeroed, undefined], [setLow, undefined], [flipped, undefined],
    [(n + 2).toString(2), undefined], [(n - 1).toString(2), undefined]];
  // Configurations, with the cell under the head in square brackets.
  const tape = s.split('');
  const steps = [`Start: ${s.slice(0, -1)}[${s.slice(-1)}] in state CARRY.`];
  let pos = s.length - 1;
  while (pos >= 0 && tape[pos] === '1') {
    tape[pos] = '0';
    pos--;
    const shown = pos >= 0 ? `${tape.slice(0, pos).join('')}[${tape[pos]}]${tape.slice(pos + 1).join('')}` : `[_]${tape.join('')}`;
    steps.push(`Read 1: write 0, move left. Tape ${shown}.`);
  }
  steps.push(pos >= 0 ? `Read 0: write 1 and halt. Tape ${correct}.` : `Read a blank: write 1 and halt. Tape ${correct}.`);
  steps.push(`Check: ${s} is ${n} and ${correct} is ${n + 1}.`);
  return mk(r, 'automata',
    `A Turing machine adds 1 to a binary number. Its head starts on the rightmost bit in state CARRY. Rules: reading 1, write 0, move left and stay in CARRY; reading 0 or a blank, write 1 and halt. The tape holds ${s}. What does it hold when the machine halts?`,
    correct, wrongs, steps,
    'Each 1 at the right-hand end becomes 0 and passes the carry left; the first 0 or blank it meets becomes 1.');
}

const HALTING: { q: string; a: string; w: W; steps: string[] }[] = [
  { q: 'Turing proved in 1936 that the halting problem is undecidable. What does that mean?',
    a: 'No program can decide, for every program and input, whether it will stop',
    w: [['A fast enough computer could decide it for every program', 'cs-halting-run'], ['We can never tell whether any particular program stops', undefined], ['Every program stops eventually if you wait long enough', undefined]],
    steps: ['The halting problem asks: given any program and its input, will it eventually stop?', 'Undecidable means no single program answers this correctly for every program and input.', 'For many particular programs we can still tell. What is impossible is one method that always works.'] },
  { q: 'A program has been running for a week without stopping. What can you conclude about whether it halts?',
    a: 'Nothing yet: it may stop later, or run for ever',
    w: [['It will never stop', 'cs-halting-run'], ['It will stop once the computer runs out of memory', undefined], ['It must be repeating exactly the same steps', undefined]],
    steps: ['Running a program shows that it halts only once it has halted.', 'Some programs stop after a very long time, and some never stop; a week of waiting cannot tell these apart.', 'So waiting can never, on its own, prove that a program runs for ever.'] },
  { q: 'Suppose a checker H(P, x) always correctly says whether program P halts on input x. Build Q: given a program P, it asks H(P, P), then loops for ever if H says "halts" and stops if H says "runs for ever". What happens when Q is given its own text?',
    a: 'Q halts exactly when H says it does not, so H is wrong about Q',
    w: [['Q runs for ever, so H just needs more time to answer', 'cs-halting-run'], ['Q halts, so H is right about it', undefined], ['Nothing: a program cannot be given its own text', undefined]],
    steps: ['If H(Q, Q) says "halts", Q loops for ever: H was wrong.', 'If H(Q, Q) says "runs for ever", Q stops at once: H was wrong again.', 'Either way H fails on Q, so no such checker H can exist.'] },
  { q: 'Which of these jobs can a Turing machine do that no finite state machine can?',
    a: 'Check that brackets are balanced, however deeply they nest',
    w: [['Decide, for any program, whether it halts', 'cs-halting-run'], ['Check that a binary string has an even number of 1s', undefined], ['Check that a string ends in 01', undefined]],
    steps: ['Even 1s and "ends in 01" need only a few states, so a finite state machine can do them.', 'Balanced brackets need a count of open brackets that can grow without limit: a finite machine runs out of states, but a Turing machine can count on its tape.', 'Halting is undecidable: no machine at all, Turing machine included, decides it for every program.'] }
];

function haltingItem(r: Rng) {
  const h = pick(r, HALTING);
  return mk(r, 'automata', h.q, h.a, h.w, h.steps, 'Remember the difference between "not stopped yet" and "will never stop".');
}

interface Device { tag: Interest; intro: string; start: string; states: string[]; events: string[]; edges: [string, string, string][]; anyText?: string; q: string }
const DEVICES: Device[] = [
  { tag: 'travel', intro: 'A pedestrian crossing is a state machine. Events: B = button pressed, T = timer runs out.', start: 'CARS GO',
    states: ['CARS GO', 'AMBER', 'WALK', 'FLASHING'], events: ['B', 'T'],
    edges: [['CARS GO', 'B', 'AMBER'], ['AMBER', 'T', 'WALK'], ['WALK', 'T', 'FLASHING'], ['FLASHING', 'T', 'CARS GO']], q: 'Which state is the crossing in now?' },
  { tag: 'sport', intro: 'A sports watch’s screens form a state machine. Buttons: M = mode, B = back.', start: 'TIME',
    states: ['TIME', 'STOPWATCH', 'HEART', 'SETTINGS'], events: ['M', 'M', 'B'],
    edges: [['TIME', 'M', 'STOPWATCH'], ['STOPWATCH', 'M', 'HEART'], ['HEART', 'M', 'SETTINGS'], ['SETTINGS', 'M', 'TIME'], ['*', 'B', 'TIME']], anyText: 'any screen', q: 'Which screen is showing now?' },
  { tag: 'music', intro: 'A music player is a state machine. Buttons: P = play/pause, M = mute, S = stop.', start: 'STOPPED',
    states: ['STOPPED', 'PLAYING', 'PAUSED', 'MUTED'], events: ['P', 'P', 'M', 'S'],
    edges: [['STOPPED', 'P', 'PLAYING'], ['PLAYING', 'P', 'PAUSED'], ['PAUSED', 'P', 'PLAYING'], ['PLAYING', 'M', 'MUTED'], ['MUTED', 'M', 'PLAYING'], ['MUTED', 'P', 'PAUSED'], ['*', 'S', 'STOPPED']],
    anyText: 'any state', q: 'Which state is the player in now?' },
  { tag: 'gaming', intro: 'A game’s screens are a state machine. Buttons: S = start, P = pause, M = map.', start: 'TITLE',
    states: ['TITLE', 'PLAYING', 'PAUSED', 'MAP'], events: ['S', 'P', 'M'],
    edges: [['TITLE', 'S', 'PLAYING'], ['PLAYING', 'P', 'PAUSED'], ['PAUSED', 'P', 'PLAYING'], ['PLAYING', 'M', 'MAP'], ['MAP', 'M', 'PLAYING'], ['PAUSED', 'S', 'TITLE']], q: 'Which screen is showing now?' },
  { tag: 'nature', intro: 'A wildlife camera trap is a state machine. Events: M = movement seen, Q = a quiet minute.', start: 'SLEEP',
    states: ['SLEEP', 'WATCH', 'RECORD', 'SAVE'], events: ['M', 'Q'],
    edges: [['SLEEP', 'M', 'WATCH'], ['WATCH', 'M', 'RECORD'], ['WATCH', 'Q', 'SLEEP'], ['RECORD', 'Q', 'SAVE'], ['SAVE', 'M', 'RECORD'], ['SAVE', 'Q', 'SLEEP']], q: 'Which state is the camera in now?' },
  { tag: 'food', intro: 'A microwave is a state machine. Events: S = start pressed, D = door opened, T = timer ends.', start: 'READY',
    states: ['READY', 'COOKING', 'PAUSED', 'DONE'], events: ['S', 'D', 'T'],
    edges: [['READY', 'S', 'COOKING'], ['COOKING', 'D', 'PAUSED'], ['PAUSED', 'S', 'COOKING'], ['COOKING', 'T', 'DONE'], ['DONE', 'D', 'READY']], q: 'Which state is the microwave in now?' }
];

function deviceNext(d: Device, q: string, e: string): string {
  const exact = d.edges.find(([f, ev]) => f === q && ev === e);
  if (exact) return exact[2];
  const any = d.edges.find(([f, ev]) => f === '*' && ev === e);
  return any ? any[2] : q;
}
const deviceRun = (d: Device, evs: string[]) => evs.reduce((path, e) => [...path, deviceNext(d, path[path.length - 1], e)], [d.start]);

function deviceItem(r: Rng, d: Device) {
  let evs: string[] = [], path: string[] = [], early = '', back = '';
  for (let tries = 0; tries < 80; tries++) {
    const n = int(r, 5, 6);
    evs = Array.from({ length: n }, () => pick(r, d.events));
    path = deviceRun(d, evs);
    early = path[n - 1];
    back = deviceRun(d, [...evs].reverse())[n];
    const fin = path[n];
    if (fin !== early && fin !== back && early !== back && new Set(path).size >= 3) break;
  }
  const n = evs.length, fin = path[n];
  const rules = d.edges.map(([f, e, t]) => `${f === '*' ? d.anyText : f} + ${e} → ${t}`).join('; ');
  const wrongs: W = [[early, 'cs-machine-stop-early'], [back, 'cs-fsm-backwards'],
    ...shuffle(r, d.states.filter((q) => q !== fin && q !== early && q !== back)).map((q): [string, undefined] => [q, undefined])];
  return mk(r, 'automata',
    `${d.intro} It starts in ${d.start}. Rules: ${rules}. Any other event leaves it as it is. The events are ${evs.join(', ')}. ${d.q}`,
    fin, wrongs,
    [`Start: ${d.start}.`, ...evs.map((e, i) => (path[i] === path[i + 1] ? `${e}: no rule for ${path[i]}, so it stays ${path[i]}.` : `${e}: ${path[i]} → ${path[i + 1]}.`)),
      `After the last event it is in ${fin}.`],
    'Take the events in order, one rule each, and keep going to the last one.', 'Real world');
}

// ───────────────────────── Neural networks ─────────────────────────

const fires = (z: number) => (z > 0 ? 'fires' : 'does not fire');
const stepf = (z: number) => (z > 0 ? 1 : 0);

/** z = w·x + b and whether a step neuron fires */
function weightedSumItem(r: Rng) {
  const WS = [-3, -2, -1.5, -1, -0.5, 0.5, 1, 1.5, 2, 3];
  const BS = [-3, -2, -1.5, -1, -0.5, 0.5, 1, 2];
  let w: number[] = [], x: number[] = [], b = 0, z = 0;
  for (let tries = 0; tries < 80; tries++) {
    const n = int(r, 2, 3);
    w = Array.from({ length: n }, () => pick(r, WS));
    x = Array.from({ length: n }, () => int(r, 0, 2));
    b = pick(r, BS);
    z = w.reduce((s, wi, i) => s + wi * x[i], 0) + b;
    if (w.some((wi, i) => wi < 0 && x[i] > 0) && Math.abs(z) > 1e-9) break;
  }
  const prods = w.map((wi, i) => wi * x[i]);
  const sum = prods.reduce((s, v) => s + v, 0);
  const lab = (v: number) => `z = ${fmt(v)}, so it ${fires(v)}`;
  const absSum = w.reduce((s, wi, i) => s + Math.abs(wi) * x[i], 0);
  const addSum = w.reduce((s, wi, i) => s + wi + x[i], 0);
  return mk(r, 'neural',
    `A neuron has weights w = (${w.map(fmt).join(', ')}) and bias b = ${fmt(b)}. It fires (outputs 1) when z = w·x + b is above 0. For the input x = (${x.join(', ')}), what is z, and does it fire?`,
    lab(z),
    [[lab(sum), 'cs-nn-no-bias'], [lab(sum - b), 'sign-error'], [lab(absSum + b), 'ignore-sign'], [lab(addSum + b), undefined], [lab(z + 1), undefined], [lab(z - 1), undefined]],
    [`Multiply each input by its weight: ${w.map((wi, i) => `${fmt(wi)} × ${x[i]} = ${fmt(prods[i])}`).join(', ')}.`,
      `Add the products: ${prods.map(p).join(' + ')} = ${fmt(sum)}.`,
      `Add the bias: ${fmt(sum)} + ${p(b)} = ${fmt(z)}.`,
      z > 0 ? `${fmt(z)} is above 0, so it fires (output 1).` : `${fmt(z)} is not above 0, so it does not fire (output 0).`],
    'Multiply in pairs, add, and do not forget the bias.');
}

const GATE_DESC: Record<string, string> = { AND: 'only when both inputs are 1', OR: 'when at least one input is 1', NAND: 'unless both inputs are 1', NOR: 'only when both inputs are 0' };
const PARTNER: Record<string, string> = { AND: 'OR', OR: 'AND', NAND: 'NOR', NOR: 'NAND' };

/** Which bias makes a two-input perceptron AND or OR? */
function biasItem(r: Rng) {
  const k = int(r, 1, 4);
  const gate = pick(r, ['AND', 'OR']);
  const and = gate === 'AND';
  const correct = and ? -1.5 * k : -0.5 * k;
  const wrongs: W = and
    ? [[fmt(-0.5 * k), 'cs-nn-and-or'], [fmt(1.5 * k), 'sign-error'], [fmt(-2.5 * k), undefined], [fmt(0.5 * k), undefined]]
    : [[fmt(-1.5 * k), 'cs-nn-and-or'], [fmt(0.5 * k), 'sign-error'], [fmt(-2.5 * k), undefined], [fmt(1.5 * k), undefined]];
  const steps = and
    ? ['AND must fire for (1, 1) only.', `One input on: z = ${k} + b must not be above 0, so b ≤ −${k}.`, `Both on: z = ${2 * k} + b must be above 0, so b > −${2 * k}.`,
      `b = ${fmt(correct)} sits in between: (1, 1) gives ${fmt(0.5 * k)}, which fires, and one input gives ${fmt(-0.5 * k)}, which does not.`]
    : ['OR must fire when at least one input is 1.', '(0, 0): z = b must not be above 0, so b ≤ 0.', `One input on: z = ${k} + b must be above 0, so b > −${k}.`,
      `b = ${fmt(correct)} fits: one input gives ${fmt(0.5 * k)}, which fires, and (0, 0) gives ${fmt(correct)}, which does not.`];
  return mk(r, 'neural',
    `A perceptron has weights w₁ = w₂ = ${k} and outputs 1 when w₁x₁ + w₂x₂ + b is above 0. Which bias b makes it an ${gate} gate for inputs of 0 and 1?`,
    fmt(correct), wrongs, steps, 'Check the case with one input on by itself: should it fire or not?');
}

/** Which logic gate does a perceptron compute? */
function gateItem(r: Rng) {
  const k = int(r, 1, 4);
  const gate = pick(r, ['AND', 'OR', 'NAND', 'NOR']);
  const w = gate === 'AND' || gate === 'OR' ? k : -k;
  const b = { AND: -1.5 * k, OR: -0.5 * k, NAND: 1.5 * k, NOR: 0.5 * k }[gate]!;
  const z0 = b, z1 = w + b, z2 = 2 * w + b;
  const others = shuffle(r, ['AND', 'OR', 'NAND', 'NOR'].filter((g) => g !== gate && g !== PARTNER[gate]));
  return mk(r, 'neural',
    `A perceptron has weights w₁ = w₂ = ${fmt(w)} and bias b = ${fmt(b)}. It outputs 1 when w₁x₁ + w₂x₂ + b is above 0. Which logic gate does it compute for inputs of 0 and 1?`,
    gate,
    [[PARTNER[gate], 'cs-nn-and-or'], ['XOR', 'cs-nn-xor-one-neuron'], ...others.map((g): [string, undefined] => [g, undefined])],
    [`(0, 0): z = ${fmt(z0)}, output ${stepf(z0)}.`, `(0, 1) or (1, 0): z = ${fmt(w)} + ${p(b)} = ${fmt(z1)}, output ${stepf(z1)}.`,
      `(1, 1): z = ${fmt(2 * w)} + ${p(b)} = ${fmt(z2)}, output ${stepf(z2)}.`, `It fires ${GATE_DESC[gate]}: that is ${gate}.`],
    'Work out z for the four inputs (0, 0), (0, 1), (1, 0) and (1, 1).');
}

const XOR_CONCEPT: { q: string; a: string; w: W; steps: string[] }[] = [
  { q: 'Why can’t a single perceptron compute XOR?',
    a: 'No straight line separates the inputs that give 1 from those that give 0',
    w: [['It can, if it is trained for long enough', 'cs-nn-xor-one-neuron'], ['XOR needs negative inputs', undefined], ['Its bias would have to be exactly 0', undefined]],
    steps: ['A perceptron outputs 1 on one side of a straight line and 0 on the other.', 'XOR gives 1 at (0, 1) and (1, 0) and 0 at (0, 0) and (1, 1): opposite corners of a square.', 'No single straight line puts both 1s on one side and both 0s on the other, so no weights work.'] },
  { q: 'XOR gives 1 for inputs (0, 1) and (1, 0) and 0 for (0, 0) and (1, 1). What lets a network of step neurons compute it?',
    a: 'A hidden layer: two neurons feeding one output neuron',
    w: [['One neuron, trained for longer', 'cs-nn-xor-one-neuron'], ['One neuron with a much bigger bias', 'cs-nn-xor-one-neuron'], ['One neuron with larger weights', 'cs-nn-xor-one-neuron']],
    steps: ['One neuron draws one straight line, and XOR’s 1s and 0s cannot be split by one line.', 'Two hidden neurons draw two lines, for example OR and AND.', 'The output neuron fires when OR is on but AND is off: exactly XOR.'] },
  { q: 'The perceptron learning rule is run on the four XOR examples, epoch after epoch. What happens?',
    a: 'It never gets all four right, because no line separates the 1s from the 0s',
    w: [['It learns XOR after enough epochs', 'cs-nn-xor-one-neuron'], ['It learns XOR in the first epoch, since XOR is simple', undefined], ['It stops at once, because XOR has no examples labelled 1', undefined]],
    steps: ['The perceptron rule only stops when every example is right.', 'That needs a line with XOR’s 1s on one side and its 0s on the other, and no such line exists.', 'So it keeps making mistakes for ever.'] }
];

function xorConceptItem(r: Rng) {
  const nudge = 'Picture the four inputs as corners of a square. Can one straight line split the 1s from the 0s?';
  if (r() < 0.25) {
    const g = pick(r, ['AND', 'OR', 'NAND', 'NOR']);
    return mk(r, 'neural', 'Which of these can a single perceptron compute on two inputs of 0 or 1?', g,
      [['XOR', 'cs-nn-xor-one-neuron'], ['XNOR (1 when the inputs are equal)', 'cs-nn-xor-one-neuron'], ['None of them: every gate needs a hidden layer', undefined]],
      [`${g} fires ${GATE_DESC[g]}. On the square of inputs, one straight line splits its 1s from its 0s, so one neuron can do it.`,
        'XOR and XNOR put equal outputs at opposite corners, and no single straight line can separate them.',
        `So of these, only ${g} needs just one neuron.`],
      nudge);
  }
  const c = pick(r, XOR_CONCEPT);
  return mk(r, 'neural', c.q, c.a, c.w, c.steps, nudge);
}

/** Trace a two-layer XOR network */
function xorNetItem(r: Rng) {
  const k = int(r, 1, 3);
  const x1 = int(r, 0, 1), x2 = int(r, 0, 1), s = x1 + x2;
  const lab = (a: number, b: number, c: number) => `h₁ = ${a}, h₂ = ${b}, y = ${c}`;
  const out = (a: number, b: number) => stepf(k * a - k * b - 0.5 * k);
  const h1 = stepf(k * s - 0.5 * k), h2 = stepf(k * s - 1.5 * k), y = out(h1, h2);
  const nb = stepf(k * s);
  const wrongs: W = [
    [lab(nb, nb, stepf(k * nb - k * nb)), 'cs-nn-no-bias'],
    [lab(1, 1, stepf(0.5 * k)), 'sign-error'],
    [lab(h2, h1, out(h2, h1)), 'cs-nn-and-or'],
    [lab(h1, h2, 1 - y), undefined], [lab(1 - h1, h2, out(1 - h1, h2)), undefined], [lab(h1, 1 - h2, out(h1, 1 - h2)), undefined]
  ];
  const a1 = k * s - 0.5 * k, a2 = k * s - 1.5 * k, a3 = k * h1 - k * h2 - 0.5 * k;
  return mk(r, 'neural',
    `A network for XOR uses step neurons (output 1 when the total is above 0). Hidden: h₁ = step(${cv(k, 'x₁')} + ${cv(k, 'x₂')} − ${fmt(0.5 * k)}) and h₂ = step(${cv(k, 'x₁')} + ${cv(k, 'x₂')} − ${fmt(1.5 * k)}). Output: y = step(${cv(k, 'h₁')} − ${cv(k, 'h₂')} − ${fmt(0.5 * k)}). For the input (x₁, x₂) = (${x1}, ${x2}), what are h₁, h₂ and y?`,
    lab(h1, h2, y), wrongs,
    [`h₁: ${k} × ${x1} + ${k} × ${x2} − ${fmt(0.5 * k)} = ${fmt(a1)}, so h₁ = ${h1} (h₁ is OR).`,
      `h₂: ${k} × ${x1} + ${k} × ${x2} − ${fmt(1.5 * k)} = ${fmt(a2)}, so h₂ = ${h2} (h₂ is AND).`,
      `y: ${k} × ${h1} − ${k} × ${h2} − ${fmt(0.5 * k)} = ${fmt(a3)}, so y = ${y}.`,
      `y fires for OR but not AND, so y = ${x1} XOR ${x2} = ${y}.`],
    'Work out the hidden layer first, then feed h₁ and h₂ into the output neuron. Include every bias.');
}

const SIG: [number, number][] = [[0.5, 0.62], [1, 0.73], [1.5, 0.82], [2, 0.88], [3, 0.95]];

function sigmoidItem(r: Rng) {
  if (r() < 0.25) {
    return mk(r, 'neural', 'What does the sigmoid σ(z) = 1 ÷ (1 + e^(−z)) output when the weighted sum is z = 0?', '0.5',
      [['−1', 'cs-nn-sigmoid-range'], ['0', undefined], ['1', undefined], ['2', 'cs-nn-sigmoid-range']],
      ['e^(−0) = e⁰ = 1.', 'σ(0) = 1 ÷ (1 + 1) = 1 ÷ 2 = 0.5.', 'Halfway between 0 and 1: the neuron is undecided.'],
      'Any number to the power 0 is 1.');
  }
  const [z, v] = pick(r, SIG);
  const ans = +(1 - v).toFixed(2);
  return mk(r, 'neural', `The sigmoid σ(z) = 1 ÷ (1 + e^(−z)) gives σ(${fmt(z)}) ≈ ${fmt(v)}. What is σ(−${fmt(z)}), to 2 decimal places?`, fmt(ans),
    [[fmt(-v), 'cs-nn-sigmoid-range'], [fmt(v), undefined], ['0.5', undefined], [fmt(+(1 + v).toFixed(2)), 'cs-nn-sigmoid-range']],
    ['The sigmoid curve is symmetric about the point (0, 0.5): σ(−z) = 1 − σ(z).', `σ(−${fmt(z)}) = 1 − ${fmt(v)} = ${fmt(ans)}.`, 'It must be between 0 and 1, and below 0.5 because z is negative.'],
    'A sigmoid output is always between 0 and 1. Where does a negative z sit compared with 0.5?');
}

const ETAS = [0.05, 0.1, 0.25, 0.5];

function stepWrongs(w: number, g: number, eta: number): W {
  return [[fmt(w + eta * g), 'cs-nn-uphill'], [fmt(w - g), 'cs-nn-no-rate'], [fmt(w + g), undefined], [fmt(-eta * g), undefined], [fmt(w - eta), undefined]];
}
function stepSteps(w: number, g: number, eta: number): string[] {
  return ['w ← w − η × ∂L/∂w.', `= ${fmt(w)} − ${fmt(eta)} × ${p(g)} = ${fmt(w)} − ${p(eta * g)}`, `= ${fmt(w - eta * g)}`,
    g > 0 ? 'The gradient is positive (loss rises as w grows), so w goes down.' : 'The gradient is negative (loss falls as w grows), so w goes up.'];
}

/** One gradient-descent step from a given gradient */
function gradStepItem(r: Rng) {
  const w = pick(r, [-2, -1.5, -1, -0.5, 0.5, 1, 1.5, 2, 2.5, 3]);
  const g = pick(r, [-4, -2, -1.2, -0.8, -0.6, 0.4, 0.6, 0.8, 1.2, 2, 4]);
  const eta = pick(r, ETAS);
  return mk(r, 'neural', `Gradient descent: a weight is w = ${fmt(w)}, the gradient of the loss is ∂L/∂w = ${fmt(g)}, and the learning rate is η = ${fmt(eta)}. What is w after one step?`,
    fmt(w - eta * g), stepWrongs(w, g, eta), stepSteps(w, g, eta), 'Step against the gradient, and scale the step by η.');
}

/** A one-weight neuron ŷ = wx with squared loss: the gradient, or a full step */
function oneWeightItem(r: Rng) {
  const w = int(r, 1, 3), x = int(r, 1, 3);
  let y = int(r, 0, 9);
  if (y === w * x) y += 1;
  const yh = w * x, e = yh - y, g = 2 * e * x;
  const setup = `A neuron predicts ŷ = wx and its loss is L = (ŷ − y)². Now w = ${w}, and a training example has x = ${x} and target y = ${y}.`;
  const base = [`Predict: ŷ = ${w} × ${x} = ${yh}, so ŷ − y = ${fmt(e)}.`, `Chain rule: ∂L/∂w = 2(ŷ − y) × x = 2 × ${p(e)} × ${x} = ${fmt(g)}.`];
  if (r() < 0.45) {
    return mk(r, 'neural', `${setup} What is ∂L/∂w?`, fmt(g),
      [[fmt(e * x), 'diff-forget-n'], [fmt(e * e), 'diff-value'], [fmt(-g), 'sign-error'], [fmt(2 * e), undefined], [fmt(g + 2), undefined], [fmt(g - 2), undefined], [fmt(2 * g), undefined]],
      [...base, 'The 2 comes from the square, and the x from differentiating ŷ = wx with respect to w.'],
      'Use the chain rule: differentiate the square, then multiply by how ŷ changes with w.');
  }
  const eta = pick(r, [0.01, 0.05, 0.1]);
  return mk(r, 'neural', `${setup} Take one gradient-descent step with learning rate η = ${fmt(eta)}. What is the new w?`, fmt(w - eta * g),
    [[fmt(w + eta * g), 'cs-nn-uphill'], [fmt(w - g), 'cs-nn-no-rate'], [fmt(w - eta * e * x), 'diff-forget-n'], [fmt(w - eta * e * e), 'diff-value'], [fmt(w - eta * 2 * e), undefined], [fmt(w - 2 * eta * g), undefined]],
    [...base, `Step: w = ${w} − ${fmt(eta)} × ${p(g)} = ${fmt(w - eta * g)}.`],
    'Find ∂L/∂w = 2(ŷ − y)x first, then step against it.');
}

interface Scene { tag: Interest; app: string; intro: string; feats: { name: string; w: number; vals: number[] }[]; b: number; yes: string; no: string }
const SCENES: Scene[] = [
  { tag: 'travel', app: 'sat-nav', intro: 'A sat-nav decides whether to warn of a delay with one neuron', b: -1.5, yes: 'it warns', no: 'it does not warn',
    feats: [{ name: 'rain', w: 1.5, vals: [0, 1] }, { name: 'roadworks', w: 1, vals: [0, 1, 2] }, { name: 'clear traffic report', w: -2, vals: [0, 1] }] },
  { tag: 'sport', app: 'training app', intro: 'A training app decides whether to suggest a rest day with one neuron', b: -2, yes: 'it suggests rest', no: 'it does not suggest rest',
    feats: [{ name: 'hard sessions this week', w: 1, vals: [0, 1, 2, 3] }, { name: 'hours of sleep missed', w: 1.5, vals: [0, 1, 2] }, { name: 'rest days already taken', w: -2, vals: [0, 1, 2] }] },
  { tag: 'music', app: 'playlist app', intro: 'A playlist app guesses whether you will like a song with one neuron', b: -2, yes: 'it adds the song', no: 'it skips the song',
    feats: [{ name: 'tempo match', w: 2, vals: [0, 1, 2] }, { name: 'favourite artist', w: 1.5, vals: [0, 1] }, { name: 'over six minutes long', w: -1, vals: [0, 1] }] },
  { tag: 'gaming', app: 'game', intro: 'A racing game’s computer driver decides whether to overtake with one neuron', b: -1, yes: 'it overtakes', no: 'it stays behind',
    feats: [{ name: 'gap ahead', w: 1.5, vals: [0, 1, 2] }, { name: 'speed advantage', w: 1, vals: [0, 1, 2] }, { name: 'bend coming', w: -2.5, vals: [0, 1] }] },
  { tag: 'nature', app: 'camera', intro: 'A bird-feeder camera decides whether a visitor is a robin with one neuron', b: -1.5, yes: 'it labels a robin', no: 'it does not label a robin',
    feats: [{ name: 'red breast', w: 2, vals: [0, 1] }, { name: 'small size', w: 1, vals: [0, 1] }, { name: 'long tail', w: -1.5, vals: [0, 1] }] },
  { tag: 'food', app: 'oven', intro: 'A smart oven decides whether bread is ready with one neuron', b: -2, yes: 'it says ready', no: 'it keeps baking',
    feats: [{ name: 'crust brownness', w: 1.5, vals: [0, 1, 2, 3] }, { name: 'minutes past the recipe time', w: 0.5, vals: [0, 1, 2, 3, 4] }, { name: 'dough still soft', w: -3, vals: [0, 1] }] }
];

function sceneItem(r: Rng, s: Scene) {
  if (r() < 0.6) {
    let x: number[] = [], z = 0;
    for (let tries = 0; tries < 40; tries++) {
      x = s.feats.map((f) => pick(r, f.vals));
      z = s.feats.reduce((acc, f, i) => acc + f.w * x[i], 0) + s.b;
      // Prefer an input on the negative weight (the third feature), so that ignoring its sign is a visible slip.
      if (Math.abs(z) > 1e-9 && (x[2] > 0 || tries >= 20)) break;
    }
    const prods = s.feats.map((f, i) => f.w * x[i]);
    const sum = prods.reduce((a, v) => a + v, 0);
    const absSum = s.feats.reduce((acc, f, i) => acc + Math.abs(f.w) * x[i], 0);
    const lab = (v: number) => `z = ${fmt(v)}, so ${v > 0 ? s.yes : s.no}`;
    return mk(r, 'neural',
      `${s.intro}: weights ${s.feats.map((f) => `${f.name} ${fmt(f.w)}`).join(', ')}, and bias ${fmt(s.b)}. It acts when z = w·x + b is above 0. Today: ${s.feats.map((f, i) => `${f.name} = ${x[i]}`).join(', ')}. What is z, and what happens?`,
      lab(sum + s.b),
      [[lab(sum), 'cs-nn-no-bias'], [lab(sum - s.b), 'sign-error'], [lab(absSum + s.b), 'ignore-sign'], [lab(sum + s.b + 1), undefined], [lab(sum + s.b - 1), undefined]],
      [`Multiply each input by its weight: ${s.feats.map((f, i) => `${fmt(f.w)} × ${x[i]} = ${fmt(prods[i])}`).join(', ')}.`,
        `Add them and the bias: ${prods.map(p).join(' + ')} + ${p(s.b)} = ${fmt(z)}.`,
        z > 0 ? `${fmt(z)} is above 0, so ${s.yes}.` : `${fmt(z)} is not above 0, so ${s.no}.`],
      'Multiply in pairs, add, then add the bias.', 'Real world');
  }
  const f = pick(r, s.feats);
  const g = pick(r, [-2, -1.2, -0.8, -0.4, 0.4, 0.6, 0.8, 1.2, 2]);
  const eta = pick(r, [0.1, 0.25, 0.5]);
  return mk(r, 'neural',
    `The ${s.app}’s neuron learns from feedback. Its weight for ${f.name} is w = ${fmt(f.w)}, and after one example the gradient of its loss is ∂L/∂w = ${fmt(g)}. With learning rate η = ${fmt(eta)}, what is the weight after one step of gradient descent?`,
    fmt(f.w - eta * g), stepWrongs(f.w, g, eta), stepSteps(f.w, g, eta), 'Step against the gradient, and scale the step by η.', 'Real world');
}

export const GEN_THEORY: Record<string, Gen> = {
  automata: {
    gen(r) {
      const k = r();
      if (k < 0.3) return fsmTraceItem(r);
      if (k < 0.55) return fsmAcceptItem(r);
      if (k < 0.78) return regexItem(r);
      return r() < 0.5 ? incrementerItem(r) : haltingItem(r);
    },
    real(r, interests) {
      return deviceItem(r, byInterest(r, DEVICES, interests));
    }
  },
  neural: {
    gen(r) {
      const k = r();
      if (k < 0.22) return weightedSumItem(r);
      if (k < 0.37) return r() < 0.5 ? biasItem(r) : gateItem(r);
      if (k < 0.52) return r() < 0.4 ? xorConceptItem(r) : xorNetItem(r);
      if (k < 0.62) return sigmoidItem(r);
      return r() < 0.35 ? gradStepItem(r) : oneWeightItem(r);
    },
    real(r, interests) {
      return sceneItem(r, byInterest(r, SCENES, interests));
    }
  }
};

export const LESSONS_THEORY: Record<string, LessonContent> = {
  automata: {
    big: 'A **finite state machine** is always in one of a few **states**. It reads its input one symbol at a time, from the left, and each symbol moves it along one rule. If it finishes in an **accepting state**, the input is accepted. Some questions, such as whether a program will ever stop, no machine can answer.',
    sections: [
      { title: 'States and transitions', body: [
        'A pedestrian crossing is either letting cars go, changing, or letting people walk. Pressing the button or a timer running out moves it on. Each situation is a **state**, each move a **transition**, and the whole device is a **finite state machine** (FSM), also called a finite automaton (plural: automata). Lifts, traffic lights and game menus all work this way.',
        'A machine is given as rules: for each state and each input symbol, the next state. To **trace** it, start in the start state, read the first symbol, follow its rule, and repeat until the input is used up. It has no other memory: its current state is all it knows.'
      ] },
      { title: 'Accepting strings and regular expressions', body: [
        'Some states are marked **accepting**. The machine accepts a string if the state it is in after the last symbol is accepting. Passing through an accepting state earlier does not count. The set of strings a machine accepts is its **language**.',
        'A **regular expression** describes a language in one line: `ab` means a then b, `a|b` means a or b, and `a*` means any number of a’s, including none. The star repeats only what is just before it, so `ab*` matches a, ab, abb, … while `(ab)*` matches ab, abab, …. A full match must use up the whole string.',
        'Kleene showed in 1956 that regular expressions and FSMs describe exactly the same languages. But no FSM can check that brackets such as `(()(()))` balance: it would have to count the open brackets, and a fixed number of states can only count so far.'
      ] },
      { title: 'Turing machines and the halting problem', body: [
        'In 1936 Alan Turing gave a state machine an endless **tape** to read and write, with a head that moves one cell left or right at each step. A **Turing machine** can carry out any calculation that any computer can (the Church–Turing thesis).',
        'Turing also proved that no program can decide, for every program and input, whether it eventually **halts**. Suppose a checker H existed. Build a program Q that asks H about itself and does the opposite: loop for ever if H says "halts", stop if H says "runs for ever". H is wrong about Q either way. The Computer science class in the Classes tab has the details.'
      ] }
    ],
    example: {
      question: 'A machine starts in S, and B is its only accepting state. Rules: S: 0→A, 1→S; A: 0→A, 1→B; B: 0→A, 1→S. Does it accept 1001? Does it accept 0110?',
      steps: [
        '1001: S →(1) S →(0) A →(0) A →(1) B. It ends in B, which is accepting, so 1001 is accepted.',
        '0110: S →(0) A →(1) B →(1) S →(0) A. It ends in A, so 0110 is rejected, even though it passed through B on the way.',
        'Each state remembers something: A means "the last symbol was 0" and B means "it ends in 01". So the machine accepts exactly the strings ending in 01.'
      ],
      answer: '1001 is accepted; 0110 is rejected.'
    },
    watch: [
      { mistake: 'Accepting a string because the run passed through an accepting state.', fix: 'Only the final state counts. Trace to the very last symbol, then look at where you are.', misc: 'cs-fsm-visited-accept' },
      { mistake: 'Saying that ab* matches abab.', fix: 'The star repeats only the b: ab* is a, then any number of b’s. For repeated ab, write (ab)*.', misc: 'cs-regex-star-scope' },
      { mistake: 'Thinking that waiting longer, or a faster computer, could settle whether any program halts.', fix: 'A program that has not stopped yet may still stop later. Turing proved that no method works for every program.', misc: 'cs-halting-run' }
    ],
    words: [
      ['State', 'One of a fixed set of situations a machine can be in.'],
      ['Transition', 'A rule: in this state, reading this symbol, move to that state.'],
      ['Accepting state', 'A state that means "yes" if the machine finishes there.'],
      ['Regular expression', 'A one-line pattern for strings, built from joining, | (or) and * (repeat).'],
      ['Halting problem', 'Deciding, for any program and input, whether it eventually stops: proved impossible.']
    ],
    think: 'Could a finite state machine accept exactly the strings with the same number of a’s as b’s, such as ab, aabb and abba? What would its states need to remember?'
  },

  neural: {
    big: 'An artificial **neuron** multiplies each input by a **weight**, adds the results and a **bias**, then passes the total through an activation such as a step or the sigmoid. A network learns by nudging every weight a little downhill on its error: **gradient descent**.',
    visual: { kind: 'gate', gate: 'AND' },
    sections: [
      { title: 'One neuron', body: [
        'A neuron takes inputs x₁, x₂, …, multiplies each by its own **weight** and adds them, then adds a **bias** b: `z = w₁x₁ + w₂x₂ + … + b`. A positive weight pushes towards "yes", a negative weight towards "no", and the bias sets how easily the neuron fires.',
        'The **activation** turns z into the output. A step fires (outputs 1) when z is above 0 and gives 0 otherwise. The **sigmoid** `σ(z) = 1 ÷ (1 + e^(−z))` is a smooth version: always between 0 and 1, with σ(0) = 0.5 and `σ(−z) = 1 − σ(z)`, so it reads like a confidence.'
      ] },
      { title: 'Perceptrons: AND, OR and XOR', body: [
        'A neuron with a step is a **perceptron**. With weights 1 and 1 and bias −1.5 it needs both inputs: `1 + 1 − 1.5 = 0.5` fires, but `1 − 1.5 = −0.5` does not. That is the AND gate in the picture. With bias −0.5, one input is enough: OR. One neuron is one logic gate.',
        'A perceptron draws one straight line and says 1 on one side. XOR wants 1 at (0, 1) and (1, 0) but 0 at (0, 0) and (1, 1): opposite corners of a square, which no single line can split. A **hidden layer** fixes it: one neuron computes OR, another AND, and the output fires for OR but not AND.'
      ] },
      { title: 'Learning by gradient descent', body: [
        'A **loss** measures how wrong the output is, for example `L = (ŷ − y)²` for prediction ŷ and target y. The gradient ∂L/∂w says how the loss changes as w grows, so step the other way: `w ← w − η × ∂L/∂w`. The **learning rate** η keeps each step small.',
        'For one weight with ŷ = wx, the chain rule gives `∂L/∂w = 2(ŷ − y) × x`. In a big network, **backpropagation** uses the chain rule layer by layer to find every weight’s gradient at once. The Computer science class in the Classes tab trains a small network to learn XOR.'
      ] }
    ],
    example: {
      question: 'A neuron predicts ŷ = wx with w = 2. A training example has x = 3 and target y = 4. Using L = (ŷ − y)² and learning rate η = 0.05, take one gradient-descent step.',
      steps: [
        'Predict: `ŷ = 2 × 3 = 6`, so `L = (6 − 4)² = 4`.',
        'Gradient: `∂L/∂w = 2(ŷ − y) × x = 2 × 2 × 3 = 12`. It is positive, so making w bigger would make the loss worse.',
        'Step downhill: `w = 2 − 0.05 × 12 = 2 − 0.6 = 1.4`.',
        'Check: now `ŷ = 1.4 × 3 = 4.2` and `L = 0.2² = 0.04`, down from 4. ✓'
      ],
      answer: 'w = 1.4'
    },
    watch: [
      { mistake: 'Adding the gradient: w + η × ∂L/∂w.', fix: 'The gradient points uphill, towards more loss. Subtract it to go downhill.', misc: 'cs-nn-uphill' },
      { mistake: 'Leaving out the bias when working out z.', fix: 'Multiply each input by its weight and add, then add b as well.', misc: 'cs-nn-no-bias' },
      { mistake: 'Thinking one neuron can learn XOR if it trains for long enough.', fix: 'One neuron draws one straight line, and no line splits XOR’s 1s from its 0s. Add a hidden layer.', misc: 'cs-nn-xor-one-neuron' }
    ],
    words: [
      ['Weight', 'A number that says how much one input counts, and in which direction.'],
      ['Bias', 'A number added to the total that sets how easily the neuron fires.'],
      ['Activation', 'The function, such as a step or the sigmoid, that turns the total into the output.'],
      ['Learning rate', 'The small number η that scales each gradient-descent step.'],
      ['Hidden layer', 'Neurons between the inputs and the output, letting a network draw more than one line.']
    ],
    think: 'In the example, what happens with a learning rate of η = 1 instead of 0.05? Work out the new w and the new loss. Is a bigger step always better?'
  }
};
