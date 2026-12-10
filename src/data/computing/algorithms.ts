import type { Interest, Item } from '../../engine/types';
import type { Misconception } from '../concepts';
import type { LessonContent } from '../lessons/types';
import { byInterest, int, mk, pick, shuffle, sup, type Gen, type Rng } from '../gen-utils';

// Computing on the map: Algorithms, searching and sorting, efficiency, graphs.
// Concepts: algo (Tier 0), searchsort (Tier 2), bigo (Tier 4), graphs (Tier 6).

export const MISC_ALGO: Record<string, Misconception> = {
  // algo: following and tracing instructions
  'cs-algo-order': { name: 'Not following the steps exactly',
    student: 'Do every step, in exactly the order written. Write down the number after each step and tick it off, so none gets swapped or missed.',
    parent: 'changes the order of the steps, or misses one out, when following a list of instructions' },
  'cs-algo-terms': { name: 'Mixing up selection and repetition',
    student: 'Selection makes one choice (IF … OTHERWISE); repetition does something again and again (REPEAT, WHILE, UNTIL). A WHILE loop has a test, but it is still a loop.',
    parent: 'mixes up selection (a choice made with IF) and repetition (a loop)' },
  'cs-algo-wrong-branch': { name: 'Taking the wrong branch of an IF',
    student: 'Decide first whether the test is true or false: true means do the IF part, false means do the OTHERWISE part. Never do both.',
    parent: 'follows the wrong branch of an IF instruction, or does both branches' },
  'cs-algo-boundary': { name: 'Getting the limit of a test wrong',
    student: '"More than 10" and "less than 10" leave 10 itself out; "at least 10" lets it in. Read the test word by word when the number is right on the limit.',
    parent: 'gets a test wrong when the number is exactly on the limit (for example treats 10 as "more than 10")' },
  'cs-loop-off-by-one': { name: 'Going round a loop once too often or too few times',
    student: 'Keep a tally of each time round, and check the stopping test before every turn, not just when the number looks close.',
    parent: 'repeats a loop one time too many or one time too few' },
  'cs-loop-once': { name: 'Doing a repeated step only once',
    student: '"Repeat 4 times" means do the step, then do it again, until it has been done 4 times in all.',
    parent: 'does the step inside a loop only once instead of repeating it' },

  // searchsort
  'cs-search-count': { name: 'Miscounting the checks',
    student: 'Count every item you look at, including the one that matches. If the target is 5th in the list, linear search makes 5 checks.',
    parent: 'counts the number of checks a search makes one too many, one too few, or as the whole list' },
  'cs-binary-unsorted': { name: 'Binary search on an unsorted list',
    student: 'Binary search throws half the list away because everything on one side of the middle is smaller. That is only true when the list is sorted.',
    parent: 'thinks binary search works on a list that is not in order' },
  'cs-binary-wrong-half': { name: 'Keeping the wrong half',
    student: 'If the middle item is smaller than the target, the target can only be to its right, so keep the right part.',
    parent: 'keeps the wrong half of the list during a binary search' },
  'cs-sort-one-pass': { name: 'One pass sorts everything',
    student: 'One pass of bubble sort only carries the largest item to the end. Sorting the whole list usually takes several passes.',
    parent: 'thinks a single pass or step of a sorting algorithm sorts the whole list' },
  'cs-sort-mixup': { name: 'Mixing up bubble and insertion sort',
    student: 'Bubble sort swaps neighbours all along the list. Insertion sort takes the next item and slides it left into its place in the sorted part.',
    parent: 'mixes up the steps of bubble sort and insertion sort' },
  'cs-merge-join': { name: 'Joining instead of merging',
    student: 'To merge, compare the front items of the two lists and take the smaller one, again and again. Sticking the lists together or taking turns does not keep the order.',
    parent: 'merges two sorted lists by joining them or taking turns, instead of comparing their front items' },

  // bigo
  'cs-bigo-linear': { name: 'Treating every algorithm as linear',
    student: 'Doubling the input doubles the time only for O(n). For O(n²) it is 2² = 4 times as long; for O(1) it takes the same time; for O(log n) just one more step.',
    parent: 'assumes the time always grows in proportion to the size of the input' },
  'cs-bigo-power-times': { name: 'Multiplying by the power',
    student: 'For O(n²), making n three times bigger makes the time 3² = 9 times bigger, not 3 × 2 = 6 times.',
    parent: 'multiplies by the power instead of raising to it when scaling an O(n²) time' },
  'cs-bigo-constants': { name: 'Keeping constants and smaller terms',
    student: 'Big O keeps only the fastest-growing term and drops the number in front: 5n² + 300n is O(n²), whatever the numbers in front are.',
    parent: 'keeps constant factors or smaller terms in big O, or lets the biggest number decide' },
  'cs-log-as-half': { name: 'log₂ n as n ÷ 2',
    student: 'log₂ n counts how many times you can halve n before you reach 1. log₂ 1024 is 10, not 512.',
    parent: 'confuses log₂ n with halving once (n ÷ 2)' },
  'cs-bigo-loops': { name: 'Mixing up nested loops and loops in a row',
    student: 'A loop inside a loop multiplies: n × n = n² steps. Two loops one after the other add: n + n = 2n steps.',
    parent: 'adds the counts of loops inside loops, or multiplies loops that run one after another' },
  'cs-bigo-growth-order': { name: 'Mixing up which grows faster',
    student: 'From slowest to fastest growth: O(1), O(log n), O(n), O(n log n), O(n²), O(2ⁿ).',
    parent: 'ranks growth rates such as log n, n² and 2ⁿ in the wrong order' },

  // graphs
  'cs-handshake': { name: 'Counting each edge once in the degrees',
    student: 'Every edge has two ends and adds 1 to the degree of each end, so the degrees add up to twice the number of edges.',
    parent: 'forgets that each edge counts towards the degree of both of its ends' },
  'cs-adj-row-col': { name: 'Reading a directed matrix the wrong way round',
    student: 'In a directed adjacency matrix the row is "from" and the column is "to". Edges out of C are in row C; edges into C are in column C.',
    parent: 'mixes up the rows (edges out) and the columns (edges in) of a directed adjacency matrix' },
  'cs-bfs-dfs': { name: 'Mixing up breadth-first and depth-first',
    student: 'BFS uses a queue: it visits every neighbour of a vertex before going any further. Going as deep as possible first is depth-first search.',
    parent: 'mixes up breadth-first search (layer by layer) with depth-first search (as deep as possible first)' },
  'cs-fewest-edges': { name: 'Fewest edges means shortest',
    student: 'With lengths on the edges, add them up: a route with more roads can still be shorter in total.',
    parent: 'thinks the route with the fewest edges is always the shortest in a weighted graph' },
  'cs-dijkstra-greedy': { name: 'Always taking the shortest next edge',
    student: 'Dijkstra picks the unfinalised vertex with the smallest total distance from the start, not the shortest single edge from where you are now.',
    parent: 'walks along the shortest edge each time instead of comparing total distances from the start' },
  'cs-dijkstra-relax': { name: 'Updating distances wrongly',
    student: 'To relax an edge, work out distance so far + edge length, then keep whichever is smaller: that or the old distance.',
    parent: 'updates (or fails to update) a distance in Dijkstra’s algorithm without comparing it with the old one' }
};

// ---------- shared helpers ----------
type Wrongs = [string, string | undefined][];
type Cand = [number, string | undefined];

/** Numbers as written elsewhere in the app: 1000, 10 000, 1 000 000 */
const num = (n: number) => (n >= 10000 ? String(n).replace(/\B(?=(\d{3})+(?!\d))/g, ' ') : String(n));
const list = (xs: number[]) => `[${xs.join(', ')}]`;
const plural = (n: number, one: string, many = `${one}s`) => `${num(n)} ${n === 1 ? one : many}`;
const sortUp = (xs: number[]) => xs.slice().sort((a, b) => a - b);
const range = (a: number, b: number) => Array.from({ length: b - a + 1 }, (_, i) => a + i);
const distinct = (r: Rng, n: number, lo: number, hi: number) => shuffle(r, range(lo, hi)).slice(0, n);
const sameList = (a: number[], b: number[]) => a.length === b.length && a.every((v, i) => v === b[i]);
const andList = (xs: string[]) => (xs.length < 2 ? xs.join('') : `${xs.slice(0, -1).join(', ')} and ${xs[xs.length - 1]}`);
/** Wrong numeric answers: keep whole numbers ≥ 0 that differ from the answer, then label them */
const numWrongs = (cands: Cand[], correct: number, label: (n: number) => string): Wrongs =>
  cands.filter(([v]) => Number.isInteger(v) && v >= 0 && v !== correct).map(([v, m]) => [label(v), m]);
/** Number of binary digits of n: the smallest k with 2ᵏ > n, the most checks binary search needs for n items */
const bitLen = (n: number) => n.toString(2).length;

// ---------- algo: sequence, selection, repetition ----------
type Op = { t: '+' | '−' | '×'; k: number };
const doOp = (x: number, o: Op) => (o.t === '+' ? x + o.k : o.t === '−' ? x - o.k : x * o.k);
const runOps = (x: number, ops: Op[]) => ops.reduce(doOp, x);
const opWords = (o: Op) => (o.t === '+' ? `add ${o.k}` : o.t === '−' ? `take away ${o.k}` : o.k === 2 ? 'double it' : `multiply it by ${o.k}`);

/** Three steps, one of each kind, in a random order, never going below 1 */
function seqOps(r: Rng, start: number): Op[] {
  const ops: Op[] = [];
  let x = start;
  for (const t of shuffle(r, ['+', '×', '−'] as Op['t'][])) {
    const k = t === '+' ? int(r, 2, 9) : t === '×' ? int(r, 2, 4) : int(r, 1, Math.max(1, Math.min(9, x - 1)));
    ops.push({ t, k });
    x = doOp(x, { t, k });
  }
  return ops;
}

function seqItem(r: Rng, prompt: string, start: number, ops: Op[], u: (n: number) => string, context?: string): Item {
  const correct = runOps(start, ops);
  const swap = (i: number, j: number) => { const a = ops.slice(); [a[i], a[j]] = [a[j], a[i]]; return a; };
  const skip = (i: number) => ops.filter((_, j) => j !== i);
  const lines: string[] = [];
  let x = start;
  ops.forEach((o, i) => { const y = doOp(x, o); lines.push(`Step ${i + 1}: ${x} ${o.t} ${o.k} = ${y}`); x = y; });
  return mk(r, 'algo', prompt, u(correct), numWrongs([
    [runOps(start, swap(0, 1)), 'cs-algo-order'], [runOps(start, skip(ops.length - 1)), 'cs-algo-order'],
    [runOps(start, ops.slice().reverse()), 'cs-algo-order'], [runOps(start, skip(0)), 'cs-algo-order'],
    [runOps(start, swap(1, 2)), 'cs-algo-order'], [runOps(start, skip(1)), 'cs-algo-order'],
    [correct + 1, undefined], [correct + 2, undefined]
  ], correct, u), [`Start with ${start}`, ...lines, `You end with ${u(correct)}`],
  'Write down the number after each step, and do the steps in exactly the order they are written.', context);
}

const TESTS = [
  { word: 'more than', f: (x: number, T: number) => x > T },
  { word: 'less than', f: (x: number, T: number) => x < T },
  { word: 'at least', f: (x: number, T: number) => x >= T }
];
function testLine(x: number, T: number, word: string, pass: boolean): string {
  const note = x !== T ? '' : word === 'at least' ? ` (${x} is equal to ${T}, and "at least" includes ${T})` : ` (${x} is equal to ${T}, not ${word} it)`;
  return `Test: is ${x} ${word} ${T}? ${pass ? 'Yes' : 'No'}${note}`;
}

function repeatAddItem(r: Rng, prompt: string, s: number, n: number, k: number, u: (n: number) => string, context?: string): Item {
  const c = s + n * k;
  const seq = range(0, n).map((i) => s + i * k);
  return mk(r, 'algo', prompt, u(c), numWrongs([
    [s + (n - 1) * k, 'cs-loop-off-by-one'], [s + (n + 1) * k, 'cs-loop-off-by-one'], [s + k, 'cs-loop-once'], [n * k, undefined], [s + n + k, undefined]
  ], c, u), [`Start: ${s}`, `Each time round adds ${k}: ${seq.join(' → ')}`, `That is ${n} times round, so ${s} + ${n} × ${k} = ${c}`],
  'Keep a tally of the times round the loop, and write the number after each one.', context);
}

function repeatDoubleItem(r: Rng, prompt: string, s: number, n: number, u: (n: number) => string, context?: string): Item {
  const c = s * 2 ** n;
  const seq = range(0, n).map((i) => s * 2 ** i);
  return mk(r, 'algo', prompt, u(c), numWrongs([
    [s * 2 ** (n - 1), 'cs-loop-off-by-one'], [s * 2 ** (n + 1), 'cs-loop-off-by-one'], [2 * s, 'cs-loop-once'], [s * 2 * n, undefined], [s + 2 * n, undefined], [c + s, undefined], [s * 2 ** (n + 2), undefined]
  ], c, u), [`Start: ${s}`, `Double it ${n} times: ${seq.join(' → ')}`, `So it ends on ${c}`],
  'Keep a tally of the times round the loop, and write the number after each one.', context);
}

/** WHILE the value is less than L: apply step. Asks for the final value or for how many times the loop ran. */
function whileItem(r: Rng, prompt: string, s: number, L: number, step: Op, ask: 'value' | 'count', u: (n: number) => string, context?: string): Item {
  let x = s, cnt = 0;
  const seq = [s];
  while (x < L) { x = doOp(x, step); cnt++; seq.push(x); }
  const prev = seq[seq.length - 2];
  const steps = [`Before each turn, check the test: is the value still less than ${L}?`, `The values go ${seq.join(' → ')}`,
    `${prev} is less than ${L}, so it goes round once more, to ${x}`, `${x} is not less than ${L}, so the loop stops`];
  const nudge = 'Check the test before every turn, including the last one.';
  if (ask === 'value') {
    return mk(r, 'algo', prompt, u(x), numWrongs([
      [prev, 'cs-loop-off-by-one'], [doOp(x, step), 'cs-loop-off-by-one'], [doOp(s, step), 'cs-loop-once'], [L, undefined], [x + 1, undefined]
    ], x, u), [...steps, `It ends on ${u(x)}`], nudge, context);
  }
  return mk(r, 'algo', prompt, u(cnt), numWrongs([
    [cnt - 1, 'cs-loop-off-by-one'], [cnt + 1, 'cs-loop-off-by-one'], [1, 'cs-loop-once'],
    [step.t === '+' ? Math.ceil(L / step.k) : cnt + 2, undefined], [cnt + 2, undefined]
  ], cnt, u), [...steps, `Count the arrows: it went round ${cnt} times`], nudge, context);
}

const SEQ_STEPS = ['Put on your shoes.', 'Pour the milk into the bowl.', 'Write your name at the top of the page.', 'Turn left at the end of the road.', 'Press the start button.', 'Open the door.'];
const SEL_STEPS = ['IF it is raining, take a coat.', 'IF the light is red, stop. OTHERWISE, go.', 'IF your score is more than 10, you get a badge.', 'IF the bin is full, empty it.', 'IF the soil is dry, water the plant.'];
const REP_STEPS = ['REPEAT 10 times: bounce the ball.', 'WHILE the bath is not full, keep the tap running.', 'Stir the soup until it boils.', 'Keep walking until you reach the gate.', 'REPEAT 4 times: walk 5 steps, then turn right.'];

const ALGO_GEN: Gen = {
  gen(r) {
    const q = r();
    if (q < 0.25) {
      const s = int(r, 2, 9);
      const ops = seqOps(r, s);
      return seqItem(r, `Start with ${s}. Step 1: ${opWords(ops[0])}. Step 2: ${opWords(ops[1])}. Step 3: ${opWords(ops[2])}. What number do you end with?`, s, ops, String);
    }
    if (q < 0.5) {
      const T = int(r, 10, 20);
      const test = pick(r, TESTS);
      const mode = int(r, 0, 2);
      const x = mode === 0 ? T : mode === 1 ? T + int(r, 1, 5) : T - int(r, 1, 5);
      const mkOp = (t: Op['t']): Op => ({ t, k: t === '+' ? int(r, 2, 9) : t === '−' ? int(r, 2, 5) : int(r, 2, 3) });
      const [t1, t2] = shuffle(r, ['+', '−', '×'] as Op['t'][]);
      const thenOp = mkOp(t1), elseOp = mkOp(t2);
      const pass = test.f(x, T);
      const op = pass ? thenOp : elseOp;
      const ok = doOp(x, op);
      return mk(r, 'algo', `A number machine has this rule: IF the number is ${test.word} ${T}, ${opWords(thenOp)}. OTHERWISE, ${opWords(elseOp)}. What comes out when you put in ${x}?`,
        String(ok), numWrongs([
          [doOp(x, pass ? elseOp : thenOp), x === T ? 'cs-algo-boundary' : 'cs-algo-wrong-branch'],
          [doOp(doOp(x, thenOp), elseOp), 'cs-algo-wrong-branch'], [doOp(doOp(x, elseOp), thenOp), 'cs-algo-wrong-branch'],
          [x, undefined], [ok + 1, undefined]
        ], ok, String),
        [testLine(x, T, test.word, pass), `So do only the ${pass ? 'IF' : 'OTHERWISE'} part: ${x} ${op.t} ${op.k} = ${ok}`, `Out comes ${ok}`],
        'Decide first whether the test is true or false. Then do only one of the two parts.');
    }
    if (q < 0.7) {
      if (r() < 0.55) {
        const s = int(r, 1, 20), n = int(r, 3, 8), k = int(r, 2, 9);
        return repeatAddItem(r, `Start with ${s}. REPEAT ${n} times: add ${k}. What number do you end with?`, s, n, k, String);
      }
      const s = int(r, 1, 6), n = int(r, 2, 5);
      return repeatDoubleItem(r, `Start with ${s}. REPEAT ${n} times: double the number. What number do you end with?`, s, n, String);
    }
    if (q < 0.9) {
      const ask = r() < 0.6 ? 'value' : 'count';
      const end = ask === 'value' ? 'What number is it when the loop stops?' : 'How many times does the loop go round?';
      if (r() < 0.6) {
        const s = int(r, 1, 10), k = int(r, 2, 6);
        const L = s + k * int(r, 2, 5) + int(r, 0, k - 1);
        return whileItem(r, `Start with ${s}. WHILE the number is less than ${L}: add ${k}. ${end}`, s, L, { t: '+', k }, ask, String);
      }
      const s = int(r, 1, 5);
      const L = int(r, 3 * s, 60);
      return whileItem(r, `Start with ${s}. WHILE the number is less than ${L}: double it. ${end}`, s, L, { t: '×', k: 2 }, ask, String);
    }
    const wantSel = r() < 0.5;
    const sel = pick(r, SEL_STEPS), rep = pick(r, REP_STEPS);
    const [s1, s2] = shuffle(r, SEQ_STEPS);
    const correct = wantSel ? sel : rep;
    return mk(r, 'algo', wantSel ? 'Which of these instructions uses selection: a choice between two paths?' : 'Which of these instructions uses repetition: a loop that does something again and again?',
      correct, [[wantSel ? rep : sel, 'cs-algo-terms'], [s1, undefined], [s2, undefined]],
      [`Sequence: a plain step, done once, in order, like "${s1}"`, `Selection: a choice made with IF, like "${sel}"`,
        `Repetition: steps done again and again with REPEAT, WHILE or UNTIL, like "${rep}"`, `So the answer is "${correct}"`],
      wantSel ? 'Look for the instruction that makes a choice.' : 'Look for the instruction that happens more than once.');
  },
  real(r, interests) {
    const cups = (n: number) => plural(n, 'cup');
    const t = byInterest(r, [
      { tag: 'food' as Interest, make: () => {
        const s = int(r, 1, 4), a = int(r, 1, 3);
        const b = int(r, 1, (s + a) * 2 - 1);
        return seqItem(r, `A baking robot starts with ${cups(s)} of flour in a bowl. Step 1: add ${cups(a)}. Step 2: double the amount for a bigger batch. Step 3: take out ${cups(b)} to dust the table. How many cups are left in the bowl?`,
          s, [{ t: '+', k: a }, { t: '×', k: 2 }, { t: '−', k: b }], cups, 'Real world');
      } },
      { tag: 'travel' as Interest, make: () => {
        const s = int(r, 3, 15), n = int(r, 3, 7), k = int(r, 2, 6);
        return repeatAddItem(r, `A bus leaves the depot with ${s} passengers. At each of the next ${n} stops, ${k} people get on and nobody gets off. How many passengers are on the bus after the last stop?`,
          s, n, k, (v) => plural(v, 'passenger'), 'Real world');
      } },
      { tag: 'music' as Interest, make: () => {
        const p = pick(r, [{ s: 'kick, clap, kick, clap', c: 2, len: 4 }, { s: 'kick, kick, clap', c: 1, len: 3 }, { s: 'clap, kick, clap, clap', c: 3, len: 4 }, { s: 'kick, clap, clap', c: 2, len: 3 }]);
        const n = int(r, 3, 8), c = p.c * n;
        const u = (v: number) => plural(v, 'clap');
        return mk(r, 'algo', `A drum machine plays the pattern "${p.s}" and repeats it ${n} times. How many claps does it play?`, u(c), numWrongs([
          [p.c * (n - 1), 'cs-loop-off-by-one'], [p.c * (n + 1), 'cs-loop-off-by-one'], [p.c, 'cs-loop-once'], [p.len * n, undefined], [p.c + n, undefined]
        ], c, u), [`Each time round the pattern has ${u(p.c)}`, `It goes round ${n} times`, `${n} × ${p.c} = ${c}`],
        'How many claps are in the pattern once? Then count how many times it repeats.', 'Real world');
      } },
      { tag: 'gaming' as Interest, make: () => {
        const s = int(r, 2, 9), L = int(r, 40, 200);
        return whileItem(r, `In a game, your power starts at ${s} and doubles after every level, WHILE it is less than ${L}. What is your power when the doubling stops?`,
          s, L, { t: '×', k: 2 }, 'value', String, 'Real world');
      } },
      { tag: 'sport' as Interest, make: () => {
        const app = pick(r, ['A climbing-wall app', 'A swimming app', 'A cross-country app', 'A skipping app']);
        const T = pick(r, [40, 45, 50, 55, 60]);
        const mode = int(r, 0, 3);
        const x = mode < 2 ? T : mode === 2 ? T - int(r, 1, 5) : T + int(r, 1, 5);
        const pass = x < T;
        const correct = pass ? '3 stars' : '1 star';
        return mk(r, 'algo', `${app} gives 3 stars IF your time is less than ${T} seconds. OTHERWISE it gives 1 star. Your time is ${x} seconds. How many stars do you get?`,
          correct, [[pass ? '1 star' : '3 stars', x === T ? 'cs-algo-boundary' : 'cs-algo-wrong-branch'], ['4 stars', 'cs-algo-wrong-branch'], ['2 stars', undefined], ['0 stars', undefined]],
          [testLine(x, T, 'less than', pass), `So only the ${pass ? 'IF' : 'OTHERWISE'} part runs: ${correct}`],
          'Is the test true or false for your time? Then only one part runs.', 'Real world');
      } },
      { tag: 'nature' as Interest, make: () => {
        const s = int(r, 2, 8), k = int(r, 2, 4);
        const L = s + k * int(r, 3, 6) + int(r, 0, k - 1);
        return whileItem(r, `A sunflower seedling is ${s} cm tall and grows ${k} cm each week. A gardener’s rule: WHILE it is shorter than ${L} cm, wait another week. How many weeks does the gardener wait?`,
          s, L, { t: '+', k }, 'count', (v) => plural(v, 'week'), 'Real world');
      } }
    ], interests);
    return t.make();
  }
};

// ---------- searchsort ----------
function binaryPath(xs: number[], t: number, flipAt = -1): number[] {
  let lo = 0, hi = xs.length - 1, turn = 0;
  const path: number[] = [];
  while (lo <= hi) {
    const mid = (lo + hi) >> 1;
    path.push(xs[mid]);
    if (xs[mid] === t) break;
    let right = xs[mid] < t;
    if (turn++ === flipAt) right = !right;
    if (right) lo = mid + 1; else hi = mid - 1;
  }
  return path;
}

/** Binary search on a sorted list of 7 or 15 items, so every part searched has an exact middle */
function binaryItem(r: Rng, prompt: string, xs: number[], t: number, context?: string): Item {
  const path = binaryPath(xs, t);
  const lines: string[] = [];
  let lo = 0, hi = xs.length - 1;
  while (lo <= hi) {
    const mid = (lo + hi) >> 1, v = xs[mid], part = list(xs.slice(lo, hi + 1));
    if (v === t) { lines.push(`The middle of ${part} is ${v}: found it`); break; }
    if (v < t) { lines.push(`The middle of ${part} is ${v}. ${v} < ${t}, so keep the part to its right`); lo = mid + 1; }
    else { lines.push(`The middle of ${part} is ${v}. ${v} > ${t}, so keep the part to its left`); hi = mid - 1; }
  }
  if (!xs.includes(t)) lines.push(`Nothing is left, so ${t} is not in the list`);
  const lab = (p: number[]) => p.join(', ');
  const lin = xs.includes(t) ? xs.slice(0, xs.indexOf(t) + 1) : xs;
  const wrongs: Wrongs = [[lab(binaryPath(xs, t, 0)), 'cs-binary-wrong-half'], [lab(binaryPath(xs, t, 1)), 'cs-binary-wrong-half']];
  if (lin.length <= 8) wrongs.push([lab(lin), undefined]);
  wrongs.push([lab(sortUp(path)), undefined], [lab(binaryPath(xs, t, 2)), 'cs-binary-wrong-half']);
  if (path.length > 1) wrongs.push([lab(path.slice(0, -1)), undefined]);
  return mk(r, 'searchsort', prompt, lab(path), wrongs, [...lines, `Checked in order: ${lab(path)}`],
    'Check the middle item, then throw away the half that cannot hold the target.', context);
}

function linearItem(r: Rng, prompt: string, xs: number[], t: number, context?: string): Item {
  const n = xs.length, i = xs.indexOf(t);
  if (i >= 0) {
    const c = i + 1;
    return mk(r, 'searchsort', prompt, String(c), numWrongs([
      [i, 'cs-search-count'], [c + 1, 'cs-search-count'], [n, 'cs-search-count'], [c + 2, undefined]
    ], c, String), [`Linear search checks from the left: ${xs.slice(0, c).join(', ')}`, `${t} is item number ${c}, so it takes ${c} checks`],
    'Count the items from the left, up to and including the match.', context);
  }
  return mk(r, 'searchsort', prompt, String(n), numWrongs([
    [n - 1, 'cs-search-count'], [n + 1, 'cs-search-count'], [Math.ceil(n / 2), undefined], [1, undefined]
  ], n, String), [`${t} is not in the list, but linear search can only be sure of that after checking every item`, `There are ${n} items, so it makes ${n} checks`],
  'When can linear search be sure the number is missing?', context);
}

function bubblePass(xs: number[]) {
  const a = xs.slice();
  const lines: string[] = [];
  let swaps = 0;
  for (let i = 0; i < a.length - 1; i++) {
    const p = a[i], q = a[i + 1];
    if (p > q) { a[i] = q; a[i + 1] = p; swaps++; lines.push(`Compare ${p} and ${q}: wrong order, swap → ${list(a)}`); }
    else lines.push(`Compare ${p} and ${q}: in order, leave them`);
  }
  return { out: a, lines, swaps };
}
const inversions = (xs: number[]) => xs.reduce((s, v, i) => s + xs.slice(i + 1).filter((w) => w < v).length, 0);

/** A list where one bubble pass makes at least 2 swaps but does not finish the sort */
function bubbleList(r: Rng, n: number, lo: number, hi: number): number[] {
  for (let tries = 0; tries < 40; tries++) {
    const xs = distinct(r, n, lo, hi);
    const p = bubblePass(xs);
    if (p.swaps >= 2 && !sameList(p.out, sortUp(xs))) return xs;
  }
  const base = sortUp(distinct(r, n, lo, hi));
  return [base[n - 2], base[n - 1], base[0], ...base.slice(1, n - 2)];
}

function bubbleItem(r: Rng, prompt: string, xs: number[], context?: string): Item {
  const { out, lines } = bubblePass(xs);
  const firstSwap = xs.slice();
  for (let i = 0; i < xs.length - 1; i++) if (firstSwap[i] > firstSwap[i + 1]) { [firstSwap[i], firstSwap[i + 1]] = [firstSwap[i + 1], firstSwap[i]]; break; }
  const big = Math.max(...xs);
  const short = bubblePass(xs.slice(0, -1)).out.concat(xs[xs.length - 1]);
  const minFront = [Math.min(...xs), ...xs.filter((v) => v !== Math.min(...xs))];
  return mk(r, 'searchsort', prompt, list(out), [
    [list(sortUp(xs)), 'cs-sort-one-pass'], [list(firstSwap), undefined], [list([...xs.filter((v) => v !== big), big]), undefined],
    [list(short), undefined], [list(minFront), undefined]
  ], [...lines, `After one pass the largest item, ${big}, is at the end, but the list is not sorted yet`],
  'Compare each neighbouring pair from left to right, swapping as you go. Keep going to the end of the list.', context);
}

function bubbleSwapsItem(r: Rng, prompt: string, xs: number[], context?: string): Item {
  const { lines, swaps } = bubblePass(xs);
  const inv = inversions(xs);
  return mk(r, 'searchsort', prompt, String(swaps), numWrongs([
    [inv, 'cs-sort-one-pass'], [xs.length - 1, undefined], [swaps + 1, undefined], [swaps - 1, undefined], [swaps + 2, undefined]
  ], swaps, String), [...lines, `That is ${swaps} swaps in the first pass. Sorting the whole list would take ${inv} swaps over several passes`],
  'Go along the list once, comparing neighbours, and count only the swaps.', context);
}

/** arr[0..k−1] is sorted and arr[k] is smaller than arr[k−1] */
function insertionItem(r: Rng, prompt: string, arr: number[], k: number, context?: string): Item {
  const prefix = arr.slice(0, k), key = arr[k], rest = arr.slice(k + 1);
  const pos = prefix.filter((v) => v < key).length;
  const ins = [...prefix.slice(0, pos), key, ...prefix.slice(pos), ...rest];
  const swapOne = [...prefix.slice(0, k - 1), key, prefix[k - 1], ...rest];
  const bigger = prefix.slice(pos);
  const swapFirstBigger = arr.slice();
  [swapFirstBigger[pos], swapFirstBigger[k]] = [key, prefix[pos]];
  const tooFar = pos > 0 ? [...prefix.slice(0, pos - 1), key, ...prefix.slice(pos - 1), ...rest] : arr;
  return mk(r, 'searchsort', prompt, list(ins), [
    [list(swapOne), 'cs-sort-mixup'], [list(sortUp(arr)), 'cs-sort-one-pass'], [list(bubblePass(arr).out), 'cs-sort-mixup'],
    [list(swapFirstBigger), undefined], [list([key, ...prefix, ...rest]), undefined], [list(tooFar), undefined], [list([...prefix, ...rest, key]), undefined]
  ], [`The sorted part is ${list(prefix)}, and the next item is ${key}`, `Slide ${key} to the left past each bigger item: ${bigger.join(', ')}`,
    pos > 0 ? `Stop next to ${prefix[pos - 1]}, which is smaller than ${key}` : `${key} is smaller than all of them, so it goes to the front`,
    `New list: ${list(ins)}. The items after it have not been touched yet`],
  'Only the next item moves: slide it left until the item before it is smaller.', context);
}

function insertionList(r: Rng, lo: number, hi: number): { arr: number[]; k: number } {
  const k = int(r, 2, 4), extra = int(r, 1, 2);
  for (let tries = 0; tries < 40; tries++) {
    const v = distinct(r, k + 1 + extra, lo, hi);
    const prefix = sortUp(v.slice(0, k));
    if (v[k] < prefix[k - 2]) return { arr: [...prefix, ...v.slice(k)], k };
  }
  const v = sortUp(distinct(r, k + 1 + extra, lo, hi));
  return { arr: [...v.slice(1, k + 1), v[0], ...v.slice(k + 1)], k };
}

function mergeItem(r: Rng, prompt: string, a: number[], b: number[], context?: string): Item {
  const merged = sortUp([...a, ...b]);
  const inter = (x: number[], y: number[]) => range(0, Math.max(x.length, y.length) - 1).flatMap((i) => [...(i < x.length ? [x[i]] : []), ...(i < y.length ? [y[i]] : [])]);
  const lines: string[] = [];
  let i = 0, j = 0;
  while (i < a.length && j < b.length) {
    const take = a[i] < b[j] ? a[i] : b[j];
    lines.push(`Compare the fronts ${a[i]} and ${b[j]}: take ${take}`);
    if (a[i] < b[j]) i++; else j++;
  }
  const left = i < a.length ? a.slice(i) : b.slice(j);
  lines.push(`One list is empty, so copy the rest, ${left.join(', ')}, to the end`);
  return mk(r, 'searchsort', prompt, list(merged), [
    [list([...a, ...b]), 'cs-merge-join'], [list(inter(a, b)), 'cs-merge-join'], [list([...b, ...a]), 'cs-merge-join'], [list(inter(b, a)), 'cs-merge-join']
  ], [...lines, `Merged: ${list(merged)}`], 'Compare the two front items and take the smaller one, again and again.', context);
}

function mergeLists(r: Rng, la: number, lb: number, lo: number, hi: number): [number[], number[]] {
  for (let tries = 0; tries < 40; tries++) {
    const v = distinct(r, la + lb, lo, hi);
    const a = sortUp(v.slice(0, la)), b = sortUp(v.slice(la));
    if (a[la - 1] > b[0] && b[lb - 1] > a[0]) return [a, b];
  }
  const v = sortUp(distinct(r, la + lb, lo, hi));
  return [v.filter((_, i) => i % 2 === 0).slice(0, la), v.filter((_, i) => i % 2 === 1).concat(v.filter((_, i) => i % 2 === 0).slice(la))];
}

/** A sorted list of 7 or 15 and a target that is not the first middle (present 80% of the time) */
function binaryList(r: Rng, n: number, lo: number, hi: number): { xs: number[]; t: number } {
  const xs = sortUp(distinct(r, n, lo, hi));
  // Skip the first middle, and for 15 items also the two second-level middles, so every path has at least 3 checks
  const skip = n === 15 ? [3, 7, 11] : [3];
  if (r() < 0.8) return { xs, t: xs[pick(r, range(0, n - 1).filter((i) => !skip.includes(i)))] };
  const gaps = range(xs[0] + 1, xs[n - 1] - 1).filter((v) => !xs.includes(v));
  return { xs, t: gaps.length ? pick(r, gaps) : xs[0] };
}

const SEARCHSORT_GEN: Gen = {
  gen(r) {
    const q = r();
    if (q < 0.15) {
      const n = int(r, 6, 9);
      const xs = distinct(r, n, 1, 60);
      if (r() < 0.75) {
        const t = xs[int(r, 1, n - 1)];
        return linearItem(r, `Linear search checks the list ${list(xs)} from the left, one item at a time. How many items does it check to find ${t}?`, xs, t);
      }
      const t = pick(r, range(1, 60).filter((v) => !xs.includes(v)));
      return linearItem(r, `Linear search checks the list ${list(xs)} from the left, one item at a time. How many items does it check before it can be sure that ${t} is not there?`, xs, t);
    }
    if (q < 0.35) {
      const { xs, t } = binaryList(r, r() < 0.7 ? 7 : 15, 1, 99);
      return binaryItem(r, `Binary search looks for ${t} in the sorted list ${list(xs)}. Which items does it check, in order?`, xs, t);
    }
    if (q < 0.45) {
      const base = sortUp(distinct(r, 6, 2, 60));
      const t = pick(r, base);
      const sw = (i: number) => { const a = base.slice(); [a[i], a[i + 1]] = [a[i + 1], a[i]]; return a; };
      const [i1, i2] = shuffle(r, [0, 1, 2, 3, 4]);
      return mk(r, 'searchsort', `Which of these lists can binary search be trusted to search for ${t}?`, list(base), [
        [list(sw(i1)), 'cs-binary-unsorted'], [list([base[5], ...base.slice(0, 5)]), 'cs-binary-unsorted'], [list(shuffle(r, base)), 'cs-binary-unsorted'], [list(sw(i2)), 'cs-binary-unsorted']
      ], ['Binary search only works on a list sorted from smallest to largest',
        `It checks the middle and throws away the half that cannot hold ${t}. On an unsorted list, the half it throws away might be the one with ${t} in it`,
        `Only ${list(base)} is in order`],
      'What must be true about a list before you can safely throw half of it away?');
    }
    if (q < 0.6) {
      const xs = bubbleList(r, int(r, 5, 6), 1, 30);
      return bubbleItem(r, `Do one pass of bubble sort on ${list(xs)}, putting it in order from smallest to largest. What is the list after that pass?`, xs);
    }
    if (q < 0.7) {
      const xs = bubbleList(r, int(r, 5, 6), 1, 30);
      return bubbleSwapsItem(r, `Bubble sort puts ${list(xs)} in order from smallest to largest. How many swaps does its first pass make?`, xs);
    }
    if (q < 0.85) {
      const { arr, k } = insertionList(r, 1, 40);
      return insertionItem(r, `Insertion sort is putting ${list(arr)} in order, smallest first. The first ${k} items are already sorted. What is the list after it inserts the next item, ${arr[k]}?`, arr, k);
    }
    const [a, b] = mergeLists(r, 3, int(r, 3, 4), 1, 40);
    return mergeItem(r, `Merge sort’s last step merges the sorted lists ${list(a)} and ${list(b)}. What is the merged list?`, a, b);
  },
  real(r, interests) {
    const t = byInterest(r, [
      { tag: 'music' as Interest, make: () => {
        const { xs, t: x } = binaryList(r, 7, 120, 300);
        return binaryItem(r, `A music app keeps 7 song lengths, in seconds, sorted: ${list(xs)}. It uses binary search to look for a song that lasts ${x} seconds. Which lengths does it check, in order?`, xs, x, 'Real world');
      } },
      { tag: 'nature' as Interest, make: () => {
        const [a, b] = mergeLists(r, 3, 3, 5, 40);
        return mergeItem(r, `Two survey teams each sorted the beetle lengths they measured, in mm: ${list(a)} and ${list(b)}. Merging them is the last step of merge sort. What is the merged list?`, a, b, 'Real world');
      } },
      { tag: 'sport' as Interest, make: () => {
        const xs = bubbleList(r, 5, 50, 80);
        return bubbleItem(r, `Five swimmers’ times, in seconds, are ${list(xs)}. A results program does one pass of bubble sort, fastest (smallest) first. What is the list after that pass?`, xs, 'Real world');
      } },
      { tag: 'gaming' as Interest, make: () => {
        const { arr, k } = insertionList(r, 20, 90);
        return insertionItem(r, `A speed-run table lists level times in seconds, fastest first. Insertion sort is sorting ${list(arr)}, and the first ${k} times are already in order. What is the list after it inserts ${arr[k]}?`, arr, k, 'Real world');
      } },
      { tag: 'travel' as Interest, make: () => {
        const n = int(r, 6, 8);
        const xs = distinct(r, n, 2, 99);
        const x = xs[int(r, 1, n - 1)];
        return linearItem(r, `A bus stop display lists the route numbers of the next buses: ${list(xs)}. You read from the top, looking for the number ${x} bus. How many entries do you read?`, xs, x, 'Real world');
      } },
      { tag: 'food' as Interest, make: () => {
        const xs = bubbleList(r, int(r, 5, 6), 10, 45);
        return bubbleItem(r, `A kitchen timer app sorts baking times in minutes, shortest first, using bubble sort: ${list(xs)}. What is the list after the first pass?`, xs, 'Real world');
      } }
    ], interests);
    return t.make();
  }
};

// ---------- bigo ----------
type Cls = 'O(1)' | 'O(n)' | 'O(n²)';
function scaleItem(r: Rng, prompt: string, cls: Cls, t: number, k: number, u: (n: number) => string, context?: string): Item {
  const mult = cls === 'O(1)' ? 1 : cls === 'O(n)' ? k : k * k;
  const c = t * mult;
  const cands: Cand[] = cls === 'O(n²)'
    ? [[t * k, 'cs-bigo-linear'], [t * 2 * k, 'cs-bigo-power-times'], [t * k ** 3, undefined], [t, undefined], [t * k * k * 2, undefined]]
    : cls === 'O(n)'
      ? [[t * k * k, undefined], [t, undefined], [t * 2 * k, undefined], [t + k, undefined]]
      : [[t * k, 'cs-bigo-linear'], [t * k * k, undefined], [t + k, undefined], [t * k * k * k, undefined]];
  const how = cls === 'O(1)' ? 'O(1) means the work does not depend on n, so the time stays the same'
    : cls === 'O(n)' ? `O(n) means the time grows in proportion to n, so it is multiplied by ${k} too`
      : `O(n²) means the time is multiplied by the square of that: ${k}² = ${k * k}`;
  return mk(r, 'bigo', prompt, u(c), numWrongs(cands, c, u),
    [`The input is ${k} times bigger`, how, `${t} × ${mult} = ${c}, so about ${u(c)}`],
    'How many times bigger is the input? Then ask what that does to n, or to n².', context);
}

function maxChecksItem(r: Rng, prompt: string, n: number, context?: string): Item {
  const c = bitLen(n);
  return mk(r, 'bigo', prompt, String(c), numWrongs([
    [Math.round(n / 2), 'cs-log-as-half'], [n, 'cs-bigo-linear'], [c - 1, undefined], [c + 1, undefined]
  ], c, num), ['Each check at least halves the part of the list still to search', `So count halvings: the smallest power of 2 bigger than ${num(n)} is 2${sup(c)} = ${num(2 ** c)}`, `At most ${c} checks`],
  'How many times can you halve the list before only one item is left?', context);
}

function logScaleItem(r: Rng, prompt: string, n1: number, n2: number, context?: string): Item {
  const c1 = bitLen(n1), c = bitLen(n2);
  return mk(r, 'bigo', prompt, String(c), numWrongs([
    [c1 * Math.round(n2 / n1), 'cs-bigo-linear'], [c1 + 1, undefined], [c1, undefined], [2 * c1, undefined], [c + 1, undefined]
  ], c, num), [`Binary search is O(log n): each extra check doubles the size of list it can handle`, `${num(n2)} is about 2${sup(c)}, so at most ${c} checks`,
    `${num(n2)} is ${num(Math.round(n2 / n1))} times as many items, but that only adds ${c - c1} checks`],
  'Doubling the list adds one check. How many doublings is the new list?', context);
}

const BIGO_ORDER = ['O(1)', 'O(log n)', 'O(n)', 'O(n log n)', 'O(n²)', 'O(2ⁿ)'];

const BIGO_GEN: Gen = {
  gen(r) {
    const q = r();
    if (q < 0.2) {
      const cls: Cls = r() < 0.7 ? 'O(n²)' : 'O(1)';
      const t = pick(r, [2, 3, 4, 5, 6]), k = pick(r, [2, 3, 4, 10]), n0 = pick(r, [500, 1000, 2000, 5000]);
      return scaleItem(r, `An ${cls} algorithm takes ${plural(t, 'second')} for ${num(n0)} items. Roughly how long will it take for ${num(n0 * k)} items?`, cls, t, k, (v) => plural(v, 'second'));
    }
    if (q < 0.3) {
      const v = pick(r, [
        { f: 1, a: 'O(1)', w: [['O(n)', 'cs-bigo-linear'], ['O(log n)', undefined], ['O(n²)', undefined]] as Wrongs },
        { f: 2, a: 'O(n)', w: [['O(2n)', 'cs-bigo-constants'], ['O(n²)', undefined], ['O(1)', undefined], ['O(log n)', undefined]] as Wrongs },
        { f: 4, a: 'O(n²)', w: [['O(4n)', 'cs-bigo-constants'], ['O(n)', 'cs-bigo-linear'], ['O(n³)', undefined], ['O(2ⁿ)', undefined]] as Wrongs },
        { f: 8, a: 'O(n³)', w: [['O(8n)', 'cs-bigo-constants'], ['O(n)', 'cs-bigo-linear'], ['O(n²)', undefined], ['O(2ⁿ)', undefined]] as Wrongs }
      ]);
      const t = pick(r, [2, 3, 5, 6]), n0 = pick(r, [1000, 2000, 5000, 10000]);
      const how = v.f === 1 ? 'The time did not change at all' : `The time went up ${v.f} times, and ${v.f} = 2${v.f === 2 ? '' : sup(Math.round(Math.log2(v.f)))}`;
      return mk(r, 'bigo', `A doubling test: a program takes ${plural(t, 'second')} for ${num(n0)} items and ${plural(t * v.f, 'second')} for ${num(2 * n0)} items. Which big O, in its simplest form, fits best?`, v.a, v.w,
        ['The input doubled', how, v.f === 1 ? 'Work that does not grow with n is O(1)' : `Doubling n multiplies n${v.f === 2 ? '' : sup(Math.round(Math.log2(v.f)))} by ${v.f}, so it fits ${v.a}`],
        'Double n: O(n) doubles, O(n²) goes up 4 times, O(n³) 8 times, O(1) stays the same.');
    }
    if (q < 0.5) {
      const kind = int(r, 0, 4);
      const N = pick(r, [10, 20, 30, 50, 100, 1000]);
      if (kind === 0) {
        return mk(r, 'bigo', `A program has a loop that runs n times, and inside it a second loop that also runs n times. How many times does the step inside the inner loop run when n = ${num(N)}?`,
          num(N * N), [[num(2 * N), 'cs-bigo-loops'], [num(N), undefined], [num(N ** 3), undefined], [num(N * N + N), undefined]],
          [`For each of the ${num(N)} turns of the outer loop, the inner loop runs ${num(N)} times`, `${num(N)} × ${num(N)} = ${num(N * N)}`, 'A loop inside a loop multiplies'],
          'For one turn of the outer loop, how many times does the inner step run?');
      }
      if (kind === 1) {
        const c = int(r, 3, 9);
        return mk(r, 'bigo', `A program has a loop that runs n times, and inside it a second loop that runs ${c} times. How many times does the step inside the inner loop run when n = ${num(N)}?`,
          num(c * N), [[num(N + c), 'cs-bigo-loops'], [num(N * N), undefined], [String(c), undefined], [num(N), undefined]],
          [`Each of the ${num(N)} turns of the outer loop runs the inner step ${c} times`, `${num(N)} × ${c} = ${num(c * N)}`, `That is still O(n): the ${c} is a constant`],
          'For one turn of the outer loop, how many times does the inner step run?');
      }
      if (kind === 2) {
        return mk(r, 'bigo', `A program runs a loop n times, and when that has finished, a second loop n times. How many steps run altogether when n = ${num(N)}?`,
          num(2 * N), [[num(N * N), 'cs-bigo-loops'], [num(N), undefined], [num(2 * N * N), undefined], [num(N + 1), undefined]],
          [`The first loop runs ${num(N)} steps, then the second runs ${num(N)} more`, `${num(N)} + ${num(N)} = ${num(2 * N)}`, 'Loops one after the other add, so this is O(n)'],
          'Does the second loop run inside the first, or after it?');
      }
      const v = pick(r, [
        { s: 'a loop over n items that sits inside another loop over n items', a: 'O(n²)', w: [['O(n)', 'cs-bigo-loops'], ['O(2n)', 'cs-bigo-constants'], ['O(n log n)', undefined], ['O(1)', undefined]] as Wrongs,
          why: ['The inner loop runs n times for each of the n turns of the outer loop', 'n × n = n² steps, so O(n²)'] },
        { s: 'a loop over n items followed by a second, separate loop over n items', a: 'O(n)', w: [['O(n²)', 'cs-bigo-loops'], ['O(2n)', 'cs-bigo-constants'], ['O(1)', undefined], ['O(log n)', undefined]] as Wrongs,
          why: ['The loops run one after the other: n + n = 2n steps', 'Big O drops the 2, so O(n)'] },
        { s: 'a loop over n items with a loop of 10 steps inside it', a: 'O(n)', w: [['O(10n)', 'cs-bigo-constants'], ['O(n²)', 'cs-bigo-loops'], ['O(n + 10)', 'cs-bigo-constants'], ['O(1)', undefined]] as Wrongs,
          why: ['The inner loop always runs 10 times, so there are 10 × n = 10n steps', 'Big O drops the constant 10, so O(n)'] },
        { s: 'a loop that halves n each time round until it reaches 1', a: 'O(log n)', w: [['O(n)', 'cs-log-as-half'], ['O(n²)', undefined], ['O(1)', undefined], ['O(n log n)', undefined]] as Wrongs,
          why: ['Halving until you reach 1 takes log₂ n turns', 'So O(log n)'] }
      ]);
      return mk(r, 'bigo', `In its simplest form, what is the big O of ${v.s}?`, v.a, v.w, v.why, 'Inside multiplies, one after another adds, and constants are dropped.');
    }
    if (q < 0.7) {
      const a = int(r, 2, 9), b = int(r, 10, 90), c = int(r, 1, 50);
      const v = pick(r, [
        { e: `${a}n² + ${b}n + ${c}`, ans: 'O(n²)', w: [[`O(${a}n²)`, 'cs-bigo-constants'], ['O(n² + n)', 'cs-bigo-constants'], ['O(n)', 'cs-bigo-constants'], ['O(n³)', undefined]] as Wrongs, top: `${a}n²` },
        { e: `${a}n + ${b} log₂ n`, ans: 'O(n)', w: [['O(log n)', 'cs-bigo-growth-order'], [`O(${a}n)`, 'cs-bigo-constants'], ['O(n + log n)', 'cs-bigo-constants'], ['O(1)', undefined]] as Wrongs, top: `${a}n` },
        { e: `${a}n log₂ n + ${b}n`, ans: 'O(n log n)', w: [['O(n)', 'cs-bigo-growth-order'], [`O(${a}n log n)`, 'cs-bigo-constants'], ['O(n²)', undefined], ['O(log n)', undefined]] as Wrongs, top: `${a}n log₂ n` },
        { e: `2ⁿ + ${a}n³`, ans: 'O(2ⁿ)', w: [['O(n³)', 'cs-bigo-growth-order'], ['O(2ⁿ + n³)', 'cs-bigo-constants'], [`O(${a}n³)`, 'cs-bigo-growth-order'], ['O(n)', undefined]] as Wrongs, top: '2ⁿ' },
        { e: `n³ + ${b}n²`, ans: 'O(n³)', w: [['O(n²)', 'cs-bigo-constants'], ['O(n³ + n²)', 'cs-bigo-constants'], ['O(n⁵)', undefined], ['O(n)', undefined]] as Wrongs, top: 'n³' }
      ]);
      return mk(r, 'bigo', `An algorithm takes ${v.e} steps for an input of size n. What is its big O, in its simplest form?`, v.ans, v.w,
        [`For large n the fastest-growing term, ${v.top}, swamps all the others`, 'Drop the other terms and the number in front', `So it is ${v.ans}`],
        'Which term wins when n is a million? Then drop the number in front of it.');
    }
    if (q < 0.9) {
      const kind = int(r, 0, 2);
      if (kind === 0) {
        const k = int(r, 4, 12), n = 2 ** k;
        const ask = r() < 0.5 ? `How many times must you halve ${num(n)} to get down to 1?` : `What is log₂ ${num(n)}?`;
        return mk(r, 'bigo', ask, String(k), numWrongs([
          [n / 2, 'cs-log-as-half'], [k + 1, undefined], [k - 1, undefined], [2 * k, undefined]
        ], k, num), [`log₂ ${num(n)} asks: 2 to what power gives ${num(n)}?`, `2${sup(k)} = ${num(n)}`, `So it is ${k}: ${num(n)} can be halved ${k} times before reaching 1`],
        'Count the halvings: 16 → 8 → 4 → 2 → 1 is 4 halvings.');
      }
      if (kind === 1) {
        const n = pick(r, [50, 100, 200, 500, 1000, 2000, 5000, 10000, 100000, 1000000]);
        return maxChecksItem(r, `Binary search looks through a sorted list of ${num(n)} items. At most how many items does it check?`, n);
      }
      const [n1, n2] = pick(r, [[1000, 1000000], [1000, 2000], [100, 10000], [1000, 1000000000], [500, 1000], [10000, 20000]]);
      return logScaleItem(r, `Binary search needs at most ${bitLen(n1)} checks for a sorted list of ${num(n1)} items. At most how many checks does it need for ${num(n2)} items?`, n1, n2);
    }
    if (r() < 0.5) {
      const idx = sortUp(shuffle(r, [0, 1, 2, 3, 4, 5]).slice(0, 4));
      const fastest = r() < 0.5;
      const ans = BIGO_ORDER[fastest ? idx[3] : idx[0]];
      return mk(r, 'bigo', `Which of these grows ${fastest ? 'fastest' : 'slowest'} as n gets very large?`, ans,
        idx.map((i) => BIGO_ORDER[i]).filter((s) => s !== ans).map((s) => [s, 'cs-bigo-growth-order'] as [string, string]),
        [`From slowest to fastest growth: ${BIGO_ORDER.join(', ')}`, `Of these four, ${ans} grows ${fastest ? 'fastest' : 'slowest'}`],
        'Try n = 1000 in each: 1, about 10, 1000, about 10 000, a million, and a number with 302 digits.');
    }
    const [i, j] = shuffle(r, [0, 1, 2, 3, 4, 5]);
    const lo = BIGO_ORDER[Math.min(i, j)], hi = BIGO_ORDER[Math.max(i, j)];
    const [a, b] = r() < 0.5 ? [lo, hi] : [hi, lo];
    return mk(r, 'bigo', `For a very large input, which algorithm takes fewer steps: an ${a} one or an ${b} one?`, `The ${lo} one`,
      [[`The ${hi} one`, 'cs-bigo-growth-order'], ['They always take the same number of steps', undefined], ['You can’t tell without timing both', undefined]],
      [`From slowest to fastest growth: ${BIGO_ORDER.join(', ')}`, `${lo} grows more slowly than ${hi}`, `So for a large enough input the ${lo} algorithm takes fewer steps`],
      'Which of the two grows more slowly as n gets bigger?');
  },
  real(r, interests) {
    const t = byInterest(r, [
      { tag: 'music' as Interest, make: () => {
        const n0 = pick(r, [200, 500, 1000]), k = pick(r, [2, 3]), s = int(r, 1, 3);
        return scaleItem(r, `A music app sorts a playlist with an O(n²) method. Sorting ${num(n0)} songs takes ${plural(s, 'second')}. Roughly how long will ${num(n0 * k)} songs take?`, 'O(n²)', s, k, (v) => plural(v, 'second'), 'Real world');
      } },
      { tag: 'gaming' as Interest, make: () => {
        const n0 = pick(r, [50, 100, 200]), k = pick(r, [2, 3, 4]), s = int(r, 1, 3);
        return scaleItem(r, `A game checks every pair of objects for collisions, which is O(n²). With ${n0} objects the checks take ${s} ms each frame. Roughly how long will they take with ${n0 * k} objects?`, 'O(n²)', s, k, (v) => `${v} ms`, 'Real world');
      } },
      { tag: 'sport' as Interest, make: () => {
        const n0 = pick(r, [10, 16, 20, 30]), k = pick(r, [2, 3]), s = int(r, 2, 5);
        return scaleItem(r, `A fixtures program compares every pair of teams, which is O(n²). For ${n0} teams it takes ${plural(s, 'second')}. Roughly how long will it take for ${n0 * k} teams?`, 'O(n²)', s, k, (v) => plural(v, 'second'), 'Real world');
      } },
      { tag: 'travel' as Interest, make: () => {
        const [n1, n2] = pick(r, [[1000, 1000000], [1000, 2000], [100, 10000], [10000, 20000]]);
        return logScaleItem(r, `A journey planner finds a train in a sorted timetable of ${num(n1)} entries by binary search, with at most ${bitLen(n1)} checks. A bigger timetable has ${num(n2)} entries. At most how many checks will it need?`, n1, n2, 'Real world');
      } },
      { tag: 'nature' as Interest, make: () => {
        const n = pick(r, [500, 1000, 2000, 10000]);
        return maxChecksItem(r, `A field guide app finds a bird in a sorted list of ${num(n)} species names using binary search. At most how many names does it check?`, n, 'Real world');
      } },
      { tag: 'food' as Interest, make: () => {
        const n = pick(r, [300, 600, 2000, 5000]);
        return maxChecksItem(r, `A cookbook app keeps ${num(n)} recipes sorted by name and finds one using binary search. At most how many recipe names does it check?`, n, 'Real world');
      } }
    ], interests);
    return t.make();
  }
};

// ---------- graphs ----------
const LET = 'ABCDEFGH';
type Edge = [number, number, number];
type Adj = [number, number][][];

/** A random connected graph: a random tree on n vertices plus some extra edges, weights wlo..whi */
function randGraph(r: Rng, n: number, extra: number, wlo: number, whi: number): Edge[] {
  const edges: Edge[] = [];
  const has = new Set<string>();
  const add = (u: number, v: number) => {
    const a = Math.min(u, v), b = Math.max(u, v);
    if (a === b || has.has(`${a}-${b}`)) return;
    has.add(`${a}-${b}`);
    edges.push([a, b, int(r, wlo, whi)]);
  };
  for (let i = 1; i < n; i++) add(i, int(r, 0, i - 1));
  for (let tries = 0; edges.length < n - 1 + extra && tries < 60; tries++) add(int(r, 0, n - 1), int(r, 0, n - 1));
  return edges.sort((p, q) => p[0] - q[0] || p[1] - q[1]);
}
function adjOf(n: number, edges: Edge[]): Adj {
  const a: Adj = Array.from({ length: n }, () => []);
  for (const [u, v, w] of edges) { a[u].push([v, w]); a[v].push([u, w]); }
  for (const l of a) l.sort((p, q) => p[0] - q[0]);
  return a;
}
const edgeText = (edges: Edge[], weighted: boolean) => edges.map(([u, v, w]) => `${LET[u]}–${LET[v]}${weighted ? ` ${w}` : ''}`).join(', ');
const names = (vs: number[]) => vs.map((v) => LET[v]);

function bfsLayers(adj: Adj, s: number): number[] {
  const e = adj.map(() => -1);
  e[s] = 0;
  const q = [s];
  while (q.length) { const u = q.shift() as number; for (const [v] of adj[u]) if (e[v] < 0) { e[v] = e[u] + 1; q.push(v); } }
  return e;
}

function dijkstra(adj: Adj, s: number, t: number) {
  const n = adj.length;
  const dist = adj.map(() => Infinity), fin = adj.map(() => false), par = adj.map(() => -1);
  dist[s] = 0;
  let firstT = -1;
  const lines = [`Start: ${LET[s]} = 0, every other place ∞`];
  for (;;) {
    let u = -1;
    for (let v = 0; v < n; v++) if (!fin[v] && dist[v] < Infinity && (u < 0 || dist[v] < dist[u])) u = v;
    if (u < 0) break;
    fin[u] = true;
    if (u === t) { lines.push(`Finalise ${LET[u]} (${dist[u]}): nothing left can beat it`); break; }
    const ups: string[] = [];
    for (const [v, w] of adj[u]) {
      if (fin[v]) continue;
      const nd = dist[u] + w;
      if (dist[v] === Infinity) { ups.push(`${LET[v]} = ${dist[u]} + ${w} = ${nd}`); if (v === t) firstT = nd; dist[v] = nd; par[v] = u; }
      else if (nd < dist[v]) { ups.push(`${LET[v]} = min(${dist[v]}, ${dist[u]} + ${w}) = ${nd}`); dist[v] = nd; par[v] = u; }
      else ups.push(`${LET[v]} stays ${dist[v]} (${dist[u]} + ${w} = ${nd} is not shorter)`);
    }
    lines.push(`Finalise ${LET[u]} (${dist[u]})${ups.length ? `. Neighbours: ${ups.join('; ')}` : '. No neighbours left to update'}`);
  }
  const route: number[] = [];
  for (let v = t; v >= 0; v = par[v]) route.unshift(v);
  return { d: dist[t], lines, route, firstT };
}

/** Fewest edges from s to t, and the smallest total weight among routes with that few edges */
function fewestRoads(adj: Adj, s: number, t: number) {
  const e = bfsLayers(adj, s);
  const best = adj.map(() => Infinity);
  best[s] = 0;
  const order = range(0, adj.length - 1).filter((v) => e[v] >= 0).sort((a, b) => e[a] - e[b]);
  for (const v of order) for (const [u, w] of adj[v]) if (e[u] === e[v] - 1) best[v] = Math.min(best[v], best[u] + w);
  return { edges: e[t], weight: best[t], e };
}

/** Walk along the shortest edge to a new place each time: the greedy mistake */
function greedyWalk(adj: Adj, s: number, t: number): number {
  const seen = new Set([s]);
  let cur = s, tot = 0;
  while (cur !== t) {
    let best: [number, number] | undefined;
    for (const [v, w] of adj[cur]) if (!seen.has(v) && (!best || w < best[1])) best = [v, w];
    if (!best) return -1;
    seen.add(best[0]); tot += best[1]; cur = best[0];
  }
  return tot;
}

/** A weighted road map where the shortest route uses more roads than the route with the fewest roads */
function roadGraph(r: Rng) {
  for (let tries = 0; tries < 60; tries++) {
    const n = int(r, 5, 6);
    const edges = randGraph(r, n, int(r, 2, 3), 1, 9);
    const adj = adjOf(n, edges);
    const e = bfsLayers(adj, 0);
    const far = range(1, n - 1).filter((v) => e[v] >= 2);
    if (!far.length) continue;
    const t = pick(r, far);
    const dj = dijkstra(adj, 0, t);
    const few = fewestRoads(adj, 0, t);
    if (few.weight <= dj.d) continue;
    return { n, edges, adj, t, dj, few, greedy: greedyWalk(adj, 0, t) };
  }
  const edges: Edge[] = [[0, 1, 4], [0, 2, 2], [1, 2, 1], [1, 3, 5], [2, 4, 10], [3, 4, 2], [3, 5, 6], [4, 5, 3]];
  const adj = adjOf(6, edges);
  return { n: 6, edges, adj, t: 5, dj: dijkstra(adj, 0, 5), few: fewestRoads(adj, 0, 5), greedy: greedyWalk(adj, 0, 5) };
}

function dijkstraItem(r: Rng, prompt: (roads: string, to: string) => string, u: (n: number) => string, context?: string): Item {
  const g = roadGraph(r);
  const { d, lines, route, firstT } = g.dj;
  return mk(r, 'graphs', prompt(edgeText(g.edges, true), LET[g.t]), u(d), numWrongs([
    [g.few.weight, 'cs-fewest-edges'], [g.greedy, 'cs-dijkstra-greedy'], [firstT, 'cs-dijkstra-relax'], [d + 1, undefined], [d + 2, undefined], [d - 1, undefined]
  ], d, u), [...lines, `Route: ${names(route).join(' → ')}, ${u(d)}`],
  'Always finalise the unfinalised place with the smallest distance so far, then update its neighbours.', context);
}

function bfsOrder(adj: Adj, s: number, rev = false): number[] {
  const seen = new Set([s]), order: number[] = [], q = [s];
  while (q.length) {
    const u = q.shift() as number;
    order.push(u);
    const nb = adj[u].map(([v]) => v);
    for (const v of rev ? nb.reverse() : nb) if (!seen.has(v)) { seen.add(v); q.push(v); }
  }
  return order;
}
function dfsOrder(adj: Adj, s: number): number[] {
  const seen = new Set<number>(), order: number[] = [];
  const go = (u: number) => { seen.add(u); order.push(u); for (const [v] of adj[u]) if (!seen.has(v)) go(v); };
  go(s);
  return order;
}
function dfsStack(adj: Adj, s: number): number[] {
  const seen = new Set<number>(), order: number[] = [], st = [s];
  while (st.length) {
    const u = st.pop() as number;
    if (seen.has(u)) continue;
    seen.add(u); order.push(u);
    for (const [v] of adj[u]) if (!seen.has(v)) st.push(v);
  }
  return order;
}
function bfsTrace(adj: Adj, s: number): string[] {
  const seen = new Set([s]), q = [s];
  const lines = [`Start: queue [${LET[s]}]`];
  while (q.length) {
    const u = q.shift() as number;
    const fresh = adj[u].map(([v]) => v).filter((v) => !seen.has(v));
    for (const v of fresh) { seen.add(v); q.push(v); }
    lines.push(`Visit ${LET[u]}: ${fresh.length ? `add ${andList(names(fresh))} to the back` : 'nothing new'}; queue [${names(q).join(', ')}]`);
  }
  return lines;
}

function handshakeItem(r: Rng): Item {
  const kind = int(r, 0, 2);
  if (kind === 0) {
    const n = int(r, 5, 7);
    const edges = randGraph(r, n, int(r, 1, 3), 1, 1);
    const degs = adjOf(n, edges).map((l) => l.length);
    const m = edges.length, sum = 2 * m;
    return mk(r, 'graphs', `An undirected graph has ${n} vertices, with degrees ${degs.join(', ')}. How many edges does it have?`, String(m), numWrongs([
      [sum, 'cs-handshake'], [n, undefined], [m + 1, undefined], [m - 1, undefined]
    ], m, String), [`Add the degrees: ${degs.join(' + ')} = ${sum}`, 'Each edge has two ends, so it has been counted twice', `${sum} ÷ 2 = ${m} edges`],
    'Every edge adds to the degree of two vertices.');
  }
  if (kind === 1) {
    const m = int(r, 6, 40);
    return mk(r, 'graphs', `An undirected graph has ${m} edges. What do the degrees of all its vertices add up to?`, String(2 * m), numWrongs([
      [m, 'cs-handshake'], [m + 2, undefined], [4 * m, undefined], [2 * m - 1, undefined]
    ], 2 * m, String), ['Each edge has two ends, and each end adds 1 to a degree', `So each edge adds 2 to the total: 2 × ${m} = ${2 * m}`],
    'How much does one edge add to the total of the degrees?');
  }
  const n = pick(r, [100, 500, 1000, 2000]), m = n * int(r, 2, 4) + pick(r, [0, 50, 100]);
  return mk(r, 'graphs', `An undirected graph with ${num(n)} vertices and ${num(m)} edges is stored as adjacency lists. How many neighbour entries do the lists hold altogether?`,
    num(2 * m), [[num(m), 'cs-handshake'], [num(n * n), undefined], [num(n + m), undefined], [num(n * m), undefined]],
    ['An edge between u and v appears twice: v in u’s list and u in v’s list', `2 × ${num(m)} = ${num(2 * m)}`, `An adjacency matrix would need ${num(n)}² = ${num(n * n)} cells instead`],
    'Which lists does one edge appear in?');
}

function matrixItem(r: Rng): Item {
  let n = 4, M: number[][] = [], c = 0;
  for (let tries = 0; tries < 60; tries++) {
    n = int(r, 4, 5);
    M = range(0, n - 1).map((i) => range(0, n - 1).map((j) => (i !== j && r() < 0.4 ? 1 : 0)));
    const ok = range(0, n - 1).filter((v) => {
      const out = M[v].reduce((s, x) => s + x, 0), inn = M.reduce((s, row) => s + row[v], 0);
      return out >= 1 && inn >= 1 && out !== inn;
    });
    if (ok.length) { c = pick(r, ok); break; }
    M = [];
  }
  if (!M.length) { n = 4; M = [[0, 1, 1, 0], [0, 0, 1, 0], [1, 0, 0, 1], [0, 1, 1, 0]]; c = 2; }
  const outV = range(0, n - 1).filter((j) => M[c][j]), inV = range(0, n - 1).filter((i) => M[i][c]);
  const C = LET[c], letters = andList(names(range(0, n - 1)));
  const total = M.reduce((s, row) => s + row.reduce((t, x) => t + x, 0), 0);
  const rows = range(0, n - 1).map((i) => `${LET[i]}: ${M[i].join(' ')}`).join('; ');
  const head = `A directed graph on ${letters} has this adjacency matrix, with row = from and column = to (columns in the order ${names(range(0, n - 1)).join(', ')}): ${rows}.`;
  const kind = int(r, 0, 2);
  if (kind === 0) {
    const a = inV.length;
    return mk(r, 'graphs', `${head} How many edges go into ${C}?`, String(a), numWrongs([
      [outV.length, 'cs-adj-row-col'], [a + outV.length, undefined], [total, undefined], [a + 1, undefined], [a + 2, undefined], [a - 1, undefined]
    ], a, String), [`Edges into ${C} are in column ${C}, the "to" column`, `Column ${C} has a 1 in the rows for ${andList(names(inV))}`, `So ${plural(a, 'edge goes', 'edges go')} into ${C} (row ${C} would give the ${plural(outV.length, 'edge')} out of it)`],
    'Which is "to": the row or the column?');
  }
  if (kind === 1) {
    const a = outV.length;
    return mk(r, 'graphs', `${head} How many edges leave ${C}?`, String(a), numWrongs([
      [inV.length, 'cs-adj-row-col'], [a + inV.length, undefined], [total, undefined], [a + 1, undefined], [a + 2, undefined], [a - 1, undefined]
    ], a, String), [`Edges out of ${C} are in row ${C}, the "from" row`, `Row ${C} has a 1 in the columns for ${andList(names(outV))}`, `So ${plural(a, 'edge leaves', 'edges leave')} ${C} (column ${C} would give the ${plural(inV.length, 'edge')} into it)`],
    'Which is "from": the row or the column?');
  }
  const set = (vs: number[]) => andList(names(vs));
  const others = range(0, n - 1).filter((v) => v !== c);
  return mk(r, 'graphs', `${head} Which vertices can you reach from ${C} by following one edge?`, set(outV), [
    [set(inV), 'cs-adj-row-col'], [set(sortUp([...new Set([...outV, ...inV])])), undefined], [set(others), undefined], [set(sortUp([...outV, c])), undefined],
    [set(others.filter((v) => !outV.includes(v))), undefined], [set(range(0, n - 1)), undefined], [set(outV.slice(0, -1)), undefined],
    [set(sortUp([...inV, c])), undefined], [set(outV.slice(1)), undefined]
  ].filter(([l]) => l) as Wrongs, [`Following an edge from ${C} means an edge out of ${C}: look along row ${C}`, `Row ${C} reads ${M[c].join(' ')}`, `The 1s are in the columns for ${set(outV)}`],
  'Edges out of a vertex are in its row.');
}

function relaxItem(r: Rng): Item {
  const [p, qv] = shuffle(r, range(1, 6));
  const P = LET[p], Q = LET[qv];
  const d = int(r, 3, 20), w = int(r, 2, 9);
  const mode = int(r, 0, 2);
  const t = mode === 0 ? d + w + int(r, 1, 6) : mode === 1 ? int(r, Math.max(d + 1, d + w - 5), d + w - 1) : Infinity;
  const nd = d + w, c = Math.min(t, nd);
  const tl = t === Infinity ? '∞' : String(t);
  const cands: Wrongs = mode === 0 ? [[String(t), 'cs-dijkstra-relax'], [String(w), 'cs-dijkstra-greedy'], [String(t + w), undefined], [String(d), undefined]]
    : mode === 1 ? [[String(nd), 'cs-dijkstra-relax'], [String(w), 'cs-dijkstra-greedy'], [String(t + w), undefined], [String(d), undefined]]
      : [['∞', 'cs-dijkstra-relax'], [String(w), 'cs-dijkstra-greedy'], [String(d), undefined], [String(nd + 1), undefined]];
  return mk(r, 'graphs', `In Dijkstra’s algorithm, ${P} has just been finalised with distance ${d}. An edge of length ${w} goes from ${P} to ${Q}, and ${Q}’s distance so far is ${tl}. What is ${Q}’s distance after relaxing this edge?`,
    String(c), cands.filter(([l]) => l !== String(c)),
    [`Going through ${P}: ${d} + ${w} = ${nd}`, `Compare with ${Q}’s distance so far, ${tl}, and keep the smaller`, `${Q}’s distance is now ${c}`],
    `Distance to ${P} plus the edge, then compare with what ${Q} already has.`);
}

const GRAPHS_GEN: Gen = {
  gen(r) {
    const q = r();
    if (q < 0.3) {
      return dijkstraItem(r, (roads, to) => `Two-way roads, with lengths in km: ${roads}. What is the shortest distance from A to ${to}?`, (v) => `${v} km`);
    }
    if (q < 0.4) {
      const g = roadGraph(r);
      const k = g.few.edges, T = LET[g.t], roads = g.dj.route.length - 1;
      const layers = range(1, k).map((i) => `${plural(i, 'road')} from A: ${andList(names(range(0, g.n - 1).filter((v) => g.few.e[v] === i)))}`);
      return mk(r, 'graphs', `Two-way roads, with lengths in km: ${edgeText(g.edges, true)}. What is the smallest number of roads on a route from A to ${T}?`, String(k), numWrongs([
        [roads, 'cs-fewest-edges'], [k + 1, undefined], [k - 1, undefined], [g.n - 1, undefined]
      ], k, String), ['Ignore the lengths and spread out from A in layers (breadth-first search)', ...layers, `${T} is first reached in layer ${k}, so ${plural(k, 'road')}`,
        `The shortest route in km, ${names(g.dj.route).join(' → ')}, uses ${roads} roads: fewest roads and shortest distance are different questions`],
      'Ignore the lengths: which places are one road from A, then two roads?');
    }
    if (q < 0.6) {
      let edges: Edge[] = [], adj: Adj = [], bfs: number[] = [], dfs: number[] = [];
      for (let tries = 0; tries < 60; tries++) {
        const n = int(r, 6, 7);
        edges = randGraph(r, n, int(r, 1, 2), 1, 1);
        adj = adjOf(n, edges);
        bfs = bfsOrder(adj, 0); dfs = dfsOrder(adj, 0);
        if (!sameList(bfs, dfs) && !sameList(bfs, range(0, n - 1))) break;
      }
      if (sameList(bfs, dfs) || sameList(bfs, range(0, adj.length - 1))) {
        edges = [[0, 1, 1], [0, 4, 1], [1, 2, 1], [1, 4, 1], [2, 3, 1], [4, 5, 1]];
        adj = adjOf(6, edges); bfs = bfsOrder(adj, 0); dfs = dfsOrder(adj, 0);
      }
      const lab = (vs: number[]) => names(vs).join(', ');
      const swapAt = (i: number) => { const a = bfs.slice(); [a[i], a[i + 1]] = [a[i + 1], a[i]]; return a; };
      return mk(r, 'graphs', `An undirected graph has edges ${edgeText(edges, false)}. Breadth-first search starts at A and takes neighbours in alphabetical order. In what order does it visit the vertices?`,
        lab(bfs), [[lab(dfs), 'cs-bfs-dfs'], [lab(dfsStack(adj, 0)), 'cs-bfs-dfs'], [lab(range(0, adj.length - 1)), undefined], [lab(bfsOrder(adj, 0, true)), undefined],
          [lab(swapAt(bfs.length - 2)), undefined], [lab(swapAt(1)), undefined], [lab(swapAt(2)), undefined]],
        [...bfsTrace(adj, 0), `Visit order: ${lab(bfs)}`],
        'Use a queue: visit every neighbour of A before any vertex two edges away.');
    }
    if (q < 0.72) return handshakeItem(r);
    if (q < 0.87) return matrixItem(r);
    return relaxItem(r);
  },
  real(r, interests) {
    const km = (v: number) => `${v} km`, mins = (v: number) => plural(v, 'minute'), secs = (v: number) => plural(v, 'second');
    const t = byInterest(r, [
      { tag: 'travel' as Interest, make: () => dijkstraItem(r, (roads, to) => `A sat-nav map has villages joined by two-way roads, with lengths in km: ${roads}. What is the shortest distance by road from A to ${to}?`, km, 'Real world') },
      { tag: 'sport' as Interest, make: () => dijkstraItem(r, (roads, to) => `An orienteering course has checkpoints joined by paths, with running times in minutes: ${roads}. What is the quickest time from checkpoint A to checkpoint ${to}?`, mins, 'Real world') },
      { tag: 'sport' as Interest, make: () => {
        const n = pick(r, [6, 8, 10, 12]), d = int(r, 2, n - 1), m = (n * d) / 2;
        return mk(r, 'graphs', `In a league, each of ${n} teams has played ${d} matches so far. Each match is an edge between two teams. How many matches have been played?`, String(m), numWrongs([
          [n * d, 'cs-handshake'], [n + d, undefined], [m + n, undefined], [n, undefined], [m + 2, undefined], [d, undefined]
        ], m, String), [`Add up the matches team by team: ${n} × ${d} = ${n * d}`, 'Every match involves two teams, so it has been counted twice', `${n * d} ÷ 2 = ${m}`],
        'Each match shows up in the records of two teams.', 'Real world');
      } },
      { tag: 'music' as Interest, make: () => dijkstraItem(r, (roads, to) => `A festival site has stages joined by paths, with walking times in minutes: ${roads}. What is the quickest walk from stage A to stage ${to}?`, mins, 'Real world') },
      { tag: 'gaming' as Interest, make: () => dijkstraItem(r, (roads, to) => `In a game map, rooms are joined by corridors, with travel times in seconds: ${roads}. What is the quickest time from room A to room ${to}?`, secs, 'Real world') },
      { tag: 'nature' as Interest, make: () => dijkstraItem(r, (roads, to) => `Mountain huts are joined by trails, with lengths in km: ${roads}. What is the shortest hike from hut A to hut ${to}?`, km, 'Real world') },
      { tag: 'food' as Interest, make: () => dijkstraItem(r, (roads, to) => `On a fruit farm, a robot carries crates between sheds along tracks, with driving times in minutes: ${roads}. What is the quickest trip from shed A to shed ${to}?`, mins, 'Real world') }
    ], interests);
    return t.make();
  }
};

export const GEN_ALGO: Record<string, Gen> = { algo: ALGO_GEN, searchsort: SEARCHSORT_GEN, bigo: BIGO_GEN, graphs: GRAPHS_GEN };

export const LESSONS_ALGO: Record<string, LessonContent> = {
  algo: {
    big: 'An **algorithm** is a list of exact steps that gets a job done every time. Every algorithm is built from three things: **sequence** (steps in order), **selection** (IF this, do that) and **repetition** (do it again).',
    visual: { kind: 'numberline', from: 0, to: 25, step: 5, points: [{ at: 3, label: 'start' }, { at: 23, label: 'end' }],
      jumps: [{ from: 3, to: 8, label: '+ 5' }, { from: 8, to: 13, label: '+ 5' }, { from: 13, to: 18, label: '+ 5' }, { from: 18, to: 23, label: '+ 5' }] },
    sections: [
      { title: 'Sequence: one step after another', body: [
        'An algorithm is precise enough that anyone, or any computer, following it gets the same result. A recipe, the directions from a sat-nav and the rules of a board game are all algorithms.',
        'In a **sequence** the steps happen in the order they are written, and order matters. Start with 5: "add 3, then double" gives 16, but "double, then add 3" gives 13.'
      ] },
      { title: 'Selection: making a choice', body: [
        '**Selection** lets an algorithm choose: `IF the number is more than 10, take away 4. OTHERWISE, double it.` First decide whether the test is true or false, then do only the matching part. Never both.',
        'Read the test word by word. "More than 10" leaves 10 out, but "at least 10" lets it in. Numbers sitting exactly on the limit are where most mistakes happen.'
      ] },
      { title: 'Repetition: doing it again', body: [
        '**Repetition**, also called a **loop**, does the same steps again and again. `REPEAT 4 times: add 5` turns 3 into 23, as in the picture. A `WHILE` loop keeps going while its test is true, and stops as soon as the test is false.',
        'To **trace** a loop, write down the value after every turn and check the test before each new turn. Most loop mistakes are going round once too often or once too few. The Computer science class in the Classes tab turns these building blocks into real code.'
      ] }
    ],
    example: {
      question: 'Start with 2. WHILE the number is less than 20, double it. What number do you end with, and how many times did you double?',
      steps: ['2 is less than 20, so double: 4 (1 time).', '4 is less than 20, so double: 8 (2 times).', '8 is less than 20, so double: 16 (3 times).',
        '16 is still less than 20, so double: 32 (4 times).', '32 is not less than 20, so the loop stops.'],
      answer: '32, after doubling 4 times. It goes past 20 because the test is only checked before each turn.'
    },
    watch: [
      { mistake: 'Stopping at 16 because 32 is "too big".', fix: 'The loop checks its test before each turn. 16 is less than 20, so it doubles once more, then stops.', misc: 'cs-loop-off-by-one' },
      { mistake: 'Doing both parts of an IF.', fix: 'The test is either true or false, so exactly one part runs.', misc: 'cs-algo-wrong-branch' },
      { mistake: 'Treating 10 as "more than 10".', fix: '10 is equal to 10, not more, so the OTHERWISE part runs.', misc: 'cs-algo-boundary' }
    ],
    words: [['Algorithm', 'A list of exact steps that solves a problem.'], ['Sequence', 'Steps done one after another, in order.'],
      ['Selection', 'A choice: IF a test is true do one thing, OTHERWISE do another.'], ['Repetition (loop)', 'Doing the same steps again, a set number of times or while a test is true.'],
      ['Trace', 'Following an algorithm by hand, writing down the values as you go.']],
    think: 'Write an algorithm for brushing your teeth. Where do you need a sequence, where a choice, and where a loop?'
  },

  searchsort: {
    big: 'To find something, **linear search** checks items one by one, while **binary search** keeps halving a sorted list. To put a list in order, **bubble**, **insertion** and **merge sort** compare items and move them.',
    visual: { kind: 'blocks', groups: [{ count: 8, label: 'ruled out by check 1', tone: 'fog' }, { count: 4, label: 'by check 2', tone: 'amber' },
      { count: 2, label: 'by check 3', tone: 'fog' }, { count: 1, label: 'found on check 4', tone: 'brand' }] },
    sections: [
      { title: 'Linear and binary search', body: [
        '**Linear search** starts at the first item and checks each one in turn until it finds the target or runs out. It works on any list, but 1000 items can take 1000 checks.',
        '**Binary search** needs a **sorted** list. Check the middle item. If it is the target, stop. If the target is bigger, it can only be to the right, so throw away the middle and everything left of it; if smaller, keep the left part. Repeat on what is left.',
        'Each check halves what is left: the picture shows 15 items searched in 4 checks, and 1000 sorted items need at most 10. On an unsorted list, though, binary search may throw away the half that holds the target.'
      ] },
      { title: 'Bubble sort and insertion sort', body: [
        '**Bubble sort** walks along the list comparing neighbours and swaps any pair in the wrong order. One **pass** carries the largest item to the end, like a bubble rising. Keep making passes until one makes no swaps.',
        '**Insertion sort** keeps a sorted part at the front. It takes the next item and slides it left past every bigger item, into its place, the way many people sort a hand of cards.'
      ] },
      { title: 'Merge sort', body: [
        '**Merge sort** splits the list in half, sorts each half, then **merges** them. To merge two sorted lists, compare their front items and move the smaller one to the result, again and again. When one list runs out, copy the rest of the other.',
        'For big lists merge sort is far faster than bubble or insertion sort. The Computer science class in the Classes tab counts exactly how much faster.'
      ] }
    ],
    example: {
      question: 'Do one pass of bubble sort on [6, 2, 9, 4, 1], smallest first.',
      steps: ['Compare 6 and 2: wrong order, swap → [2, 6, 9, 4, 1].', 'Compare 6 and 9: in order, leave them.', 'Compare 9 and 4: swap → [2, 6, 4, 9, 1].', 'Compare 9 and 1: swap → [2, 6, 4, 1, 9]. The pass is over.'],
      answer: '[2, 6, 4, 1, 9]. The largest item, 9, has bubbled to the end, but the rest still needs more passes.'
    },
    watch: [
      { mistake: 'Using binary search on a list that is not sorted.', fix: 'Sort it first, or use linear search. Binary search only works because everything left of the middle is smaller.', misc: 'cs-binary-unsorted' },
      { mistake: 'Thinking one pass of bubble sort sorts the list.', fix: 'One pass only puts the largest item in place. Keep making passes until one makes no swaps.', misc: 'cs-sort-one-pass' },
      { mistake: 'Merging [1, 4] and [2, 3] into [1, 4, 2, 3].', fix: 'Compare the fronts each time: 1, then 2, then 3, then 4.', misc: 'cs-merge-join' }
    ],
    words: [['Linear search', 'Checking items one at a time from the start.'], ['Binary search', 'Checking the middle of a sorted list and throwing away the half that cannot hold the target.'],
      ['Pass', 'One trip along the list in a sorting algorithm.'], ['Merge', 'Combining two sorted lists into one by comparing their front items.']],
    think: 'A dictionary is sorted. How do you find a word in it: is that more like linear search or binary search?'
  },

  bigo: {
    big: 'Efficiency is about how the work grows as the input grows. Count the steps for n items, keep the fastest-growing part and write it in **big O**: double n and O(n) doubles, O(n²) quadruples and O(log n) needs just one more step.',
    visual: { kind: 'graph', plot: 'log' },
    sections: [
      { title: 'Counting steps', body: [
        'A stopwatch depends on the computer, so instead we **count steps** (comparisons, additions and so on) as a formula in n, the size of the input. Finding the largest of n marks takes n − 1 comparisons.',
        'Loops tell you the count. A loop over n items inside another loop over n items runs its inner step `n × n = n²` times. Two loops one after the other run `n + n = 2n` steps.'
      ] },
      { title: 'Big O', body: [
        '**Big O** keeps only the part that grows fastest and drops the number in front. `3n² + 50n + 7` is O(n²): for large n the n² part swamps everything else.',
        'From slowest to fastest growth: O(1), O(log n), O(n), O(n log n), O(n²), O(2ⁿ). Linear search is O(n), bubble sort is O(n²) and merge sort is O(n log n).'
      ] },
      { title: 'The doubling test and log₂ n', body: [
        'If n doubles, an O(n) algorithm takes about 2 times as long, an O(n²) one `2² = 4` times as long and an O(1) one the same time. If n is multiplied by 10, O(n²) takes `10² = 100` times as long.',
        '**log₂ n** counts how many halvings take n down to 1: log₂ 1024 = 10, because `2¹⁰ = 1024`. Binary search halves the list with every check, so it is O(log n): a million items need only 20 checks. The graph shows how slowly log₂ grows.'
      ] }
    ],
    example: {
      question: 'Sorting 1000 songs with an O(n²) method takes 2 seconds. Roughly how long will 3000 songs take?',
      steps: ['The input is 3 times bigger.', 'For O(n²) the time is multiplied by `3² = 9`.', '`2 × 9 = 18` seconds.'],
      answer: 'About 18 seconds, not 6: tripling the input makes an O(n²) algorithm about 9 times slower.'
    },
    watch: [
      { mistake: 'Assuming double the input always means double the time.', fix: 'That is only true for O(n). For O(n²), square the factor.', misc: 'cs-bigo-linear' },
      { mistake: 'Writing O(3n² + 50n).', fix: 'Keep only the fastest-growing term and drop its constant: O(n²).', misc: 'cs-bigo-constants' },
      { mistake: 'Reading log₂ 1024 as 512.', fix: 'log₂ counts halvings: 1024 → 512 → … → 1 takes 10 halvings.', misc: 'cs-log-as-half' }
    ],
    words: [['Input size (n)', 'How big the input is, usually the number of items.'], ['Step count', 'How many basic operations an algorithm does, as a formula in n.'],
      ['Big O', 'The growth rate of the step count, keeping only the fastest-growing term.'], ['log₂ n', 'The power of 2 that gives n: how many halvings take n down to 1.']],
    think: 'An O(n) program and an O(n²) program both take 1 second for 1000 items. Which would you rather run on a million items, and roughly how long would each take?'
  },

  graphs: {
    big: 'A **graph** is a set of **vertices** (points) joined by **edges** (links). Breadth-first search finds routes with the fewest edges; Dijkstra’s algorithm finds the shortest route when every edge has a length.',
    sections: [
      { title: 'Vertices, edges and degrees', body: [
        'Towns and roads, people and friendships, web pages and links: each is a graph. In an **undirected** graph edges go both ways; in a **directed** graph each edge has an arrow. In a **weighted** graph each edge carries a number, such as a length in km.',
        'The **degree** of a vertex is the number of edges touching it. Each edge has two ends, so the degrees always add up to twice the number of edges: the **handshake lemma**.'
      ] },
      { title: 'Storing a graph', body: [
        'An **adjacency matrix** is an n × n table with a 1 in row i, column j when there is an edge from i to j. In a directed graph, row = from and column = to: edges out of C are in row C, edges into C are in column C.',
        'An **adjacency list** stores just the neighbours of each vertex. It needs far less space when edges are few: an undirected graph with m edges has 2m entries, one for each end.'
      ] },
      { title: 'Breadth-first search', body: [
        '**Breadth-first search (BFS)** explores in layers using a **queue**: first the start, then all its neighbours, then all their new neighbours, and so on. The layer a vertex is found in is its fewest number of edges from the start.',
        '**Depth-first search** goes as deep as it can before backing up. It also visits every vertex, but in a different order, and its paths need not be the shortest.'
      ] },
      { title: 'Dijkstra’s algorithm', body: [
        'Give the start distance 0 and every other vertex ∞. Repeatedly **finalise** the unfinalised vertex with the smallest distance, then **relax** its edges: if its distance + the edge length beats a neighbour’s distance, replace it. No edge length may be negative.',
        'The Computer science class in the Classes tab traces BFS and Dijkstra on a full map, with code.'
      ] }
    ],
    example: {
      question: 'Two-way roads (km): A–B 4, A–C 2, B–C 1, B–D 5, C–D 8. Find the shortest distance from A to D.',
      steps: ['Start: A = 0, the rest ∞. Finalise A; update B = 4 and C = 2.', 'The smallest unfinalised is C (2). Finalise it; update B = min(4, 2 + 1) = 3 and D = 2 + 8 = 10.',
        'The smallest is now B (3). Finalise it; update D = min(10, 3 + 5) = 8.', 'Finalise D (8).'],
      answer: '8 km, by A → C → B → D. It uses three roads, yet beats both two-road routes: A → B → D is 9 km and A → C → D is 10 km.'
    },
    watch: [
      { mistake: 'Taking the route with the fewest roads as the shortest.', fix: 'Add up the lengths: A → C → B → D has more roads but is shorter.', misc: 'cs-fewest-edges' },
      { mistake: 'Always walking along the shortest edge from where you are.', fix: 'Dijkstra compares total distances from the start, not single edges.', misc: 'cs-dijkstra-greedy' },
      { mistake: 'Counting each edge once when adding up degrees.', fix: 'Each edge has two ends, so the degrees add up to 2 × the number of edges.', misc: 'cs-handshake' }
    ],
    words: [['Vertex', 'A point in a graph, also called a node.'], ['Edge', 'A link between two vertices, sometimes with a direction or a length.'],
      ['Degree', 'The number of edges touching a vertex.'], ['Queue', 'A first-in, first-out line: BFS takes vertices from the front and adds new ones at the back.'],
      ['Relax', 'In Dijkstra: check whether going through a vertex gives a neighbour a shorter distance.']],
    think: 'A sat-nav finds the quickest route rather than the shortest. What would its edge weights be, and why might the best route change at rush hour?'
  }
};
