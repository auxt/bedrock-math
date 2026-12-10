import type { Interest, Item } from '../../engine/types';
import type { Misconception } from '../concepts';
import type { LessonContent } from '../lessons/types';
import { byInterest, int, mk, pick, shuffle, type Gen, type Rng } from '../gen-utils';

// Computing on the map: Logic, logic gates, how a CPU works, error detection.
// Concepts: logic, gates, cpu, errors.

/* ------------------------------------------------------------------ */
/* Misconceptions                                                      */
/* ------------------------------------------------------------------ */

export const MISC_LOGIC: Record<string, Misconception> = {
  // logic
  'cs-and-or-swap': { name: 'Mixing up AND and OR',
    student: 'AND needs every input to be 1; OR needs just one. Say it in words: "both" for AND, "at least one" for OR.',
    parent: 'mixes up AND (both must be true) with OR (at least one must be true)' },
  'cs-or-exclusive': { name: 'Reading OR as "but not both"',
    student: 'In logic, OR is 1 when either input is 1 or both are, so 1 OR 1 = 1. "One but not both" is a different operation, XOR.',
    parent: 'thinks OR is false when both inputs are true (reads OR as "one or the other but not both")' },
  'cs-not-ignored': { name: 'Forgetting the NOT',
    student: 'A NOT flips the value it applies to. Do the flip before you carry on, and tick it off so you do not lose it.',
    parent: 'skips a NOT and uses the value without flipping it' },
  'cs-not-scope': { name: 'NOT applied to too much',
    student: 'NOT flips only what comes straight after it: NOT A AND B means (NOT A) AND B. Only brackets make it flip a whole expression.',
    parent: 'applies a NOT to a whole expression instead of just the next input (reads NOT A AND B as NOT (A AND B))' },
  'cs-truth-table-rows': { name: 'Too few rows in a truth table',
    student: 'Each input can be 0 or 1, so every extra input doubles the rows: 2 inputs give 4 rows, 3 give 8, and n give 2ⁿ.',
    parent: 'thinks a truth table with n inputs has 2 × n rows instead of 2ⁿ' },
  // gates
  'cs-xor-as-or': { name: 'Treating XOR like OR',
    student: 'XOR is 1 only when the inputs are different. Two 1s are the same, so 1 XOR 1 = 0.',
    parent: 'thinks XOR gives 1 when both inputs are 1, as OR does' },
  'cs-bubble-ignored': { name: 'Ignoring the NOT in NAND and NOR',
    student: 'NAND is AND then NOT; NOR is OR then NOT. Work out AND or OR first, then flip the answer: the small circle on the symbol is the flip.',
    parent: 'treats NAND as AND and NOR as OR, forgetting the inverting bubble' },
  'cs-de-morgan-keep': { name: 'De Morgan without the swap',
    student: 'When a NOT moves inside brackets, flip each part and swap the operation: NOT (A AND B) = NOT A OR NOT B.',
    parent: 'thinks NOT (A AND B) equals NOT A AND NOT B, flipping the parts but keeping the AND' },
  // cpu
  'cs-adder-sum-carry-swap': { name: 'Swapping sum and carry',
    student: 'For two bits the carry is 1 only for 1 + 1, so carry = A AND B. The sum bit is A XOR B.',
    parent: 'mixes up the sum bit (XOR) and the carry bit (AND) of an adder' },
  'cs-adder-no-carry-in': { name: 'Forgetting the carry in',
    student: 'A full adder adds three bits: A, B and the carry from the column to its right. Add all three, then write the total in binary.',
    parent: 'leaves out the carry coming in from the previous column' },
  'cs-address-vs-data': { name: 'Mixing up an address and its data',
    student: 'An address says where; the data is what is stored there. LOAD 5 fetches whatever cell 5 holds, not the number 5.',
    parent: 'confuses a memory address with the value stored at that address' },
  'cs-register-roles': { name: 'Mixing up the registers',
    student: 'PC: address of the next instruction. MAR: address to read or write. MDR: data to or from memory. CIR: the current instruction. Accumulator: the latest result.',
    parent: 'mixes up what the PC, MAR, MDR, CIR and accumulator each hold' },
  'cs-fde-order': { name: 'Mixing up fetch, decode and execute',
    student: 'Fetch brings the instruction in from memory (PC → MAR → MDR → CIR), decode works out what it means, execute does it. Nothing is calculated during fetch.',
    parent: 'puts the steps of the fetch–decode–execute cycle in the wrong order or the wrong stage' },
  'cs-clock-prefix': { name: 'Mixing up mega, giga and nano',
    student: 'Mega (M) means a million and giga (G) means a billion, so 3 GHz is 3 000 000 000 ticks a second. Nano (n) means one billionth.',
    parent: 'mixes up the prefixes mega, giga and nano when working with clock speeds' },
  // errors
  'cs-parity-odd-even': { name: 'Mixing up even and odd parity',
    student: 'Count the 1s first. Even parity makes the total, parity bit included, even; odd parity makes it odd.',
    parent: 'picks the wrong parity bit, or reads a passing check as a failure, by mixing up even and odd parity' },
  'cs-check-catches-all': { name: 'Thinking a check catches every error',
    student: 'Every check has blind spots: two flipped bits fool a parity bit, and swapped bytes fool a sum checksum. A passed check means "probably fine".',
    parent: 'thinks a passed parity check or checksum proves the data is correct' },
  'cs-parity-locates': { name: 'Reading a failed check as the faulty bit',
    student: 'A failed parity check only says that some bit it covers flipped. Finding which one needs several overlapping checks, as in a Hamming code.',
    parent: 'thinks a failed parity check shows exactly which bit is wrong' },
  'cs-hamming-count': { name: 'Counting the wrong thing for Hamming distance',
    student: 'Line the two words up and count the positions where they differ. Do not count the matches, and do not just compare how many 1s each word has.',
    parent: 'counts matching bits, or compares the number of 1s, instead of counting the positions where two words differ' },
  'cs-distance-limits': { name: 'Mixing up detecting and correcting',
    student: 'With minimum distance d a code detects up to d − 1 flips but corrects only (d − 1) ÷ 2, rounded down. Correcting needs twice the room.',
    parent: 'thinks a code can correct as many errors as it detects, or gets the limits off by one' },
  'cs-checksum-no-wrap': { name: 'Forgetting to wrap a checksum',
    student: 'A one-byte checksum keeps only the remainder after dividing by 256. Take away 256 until the total is below 256.',
    parent: 'gives the whole total as a checksum instead of the remainder after dividing by 256' }
};

/* ------------------------------------------------------------------ */
/* Logic expressions: build, show, evaluate (correctly or with a slip) */
/* ------------------------------------------------------------------ */

type Bit = 0 | 1;
type Op = 'AND' | 'OR' | 'XOR' | 'NAND' | 'NOR';
type Ex = { v: string } | { c: Bit } | { not: Ex } | { op: Op; a: Ex; b: Ex };
type Env = Record<string, Bit>;
/** A typical slip, each tied to a misconception */
type Slip = 'swap' | 'excl' | 'nonot' | 'scope' | 'xoror' | 'bubble';
const SLIP_MISC: Record<Slip, string> = {
  swap: 'cs-and-or-swap', excl: 'cs-or-exclusive', nonot: 'cs-not-ignored', scope: 'cs-not-scope', xoror: 'cs-xor-as-or', bubble: 'cs-bubble-ignored'
};

const V = (v: string): Ex => ({ v });
const K = (c: Bit): Ex => ({ c });
const N = (x: Ex): Ex => ({ not: x });
const G = (a: Ex, op: Op, b: Ex): Ex => ({ op, a, b });
const A = V('A'), Bv = V('B'), C = V('C');

function apply(op: Op, a: Bit, b: Bit): Bit {
  switch (op) {
    case 'AND': return (a & b) as Bit;
    case 'OR': return (a | b) as Bit;
    case 'XOR': return (a ^ b) as Bit;
    case 'NAND': return (1 - (a & b)) as Bit;
    default: return (1 - (a | b)) as Bit;
  }
}
const SWAP: Record<Op, Op> = { AND: 'OR', OR: 'AND', XOR: 'XOR', NAND: 'NOR', NOR: 'NAND' };

function ev(e: Ex, env: Env, s?: Slip): Bit {
  if ('v' in e) return env[e.v];
  if ('c' in e) return e.c;
  if ('not' in e) return s === 'nonot' ? ev(e.not, env, s) : ((1 - ev(e.not, env, s)) as Bit);
  let op = e.op;
  if (s === 'swap') op = SWAP[op];
  else if (s === 'excl' && op === 'OR') op = 'XOR';
  else if (s === 'xoror' && op === 'XOR') op = 'OR';
  else if (s === 'bubble') op = op === 'NAND' ? 'AND' : op === 'NOR' ? 'OR' : op;
  return apply(op, ev(e.a, env, s), ev(e.b, env, s));
}
/** Evaluate with a slip; 'scope' reads "NOT X op Y" as "NOT (X op Y)" */
function evS(e: Ex, env: Env, s?: Slip): Bit {
  if (s === 'scope') return 'op' in e && 'not' in e.a ? ((1 - ev(G(e.a.not, e.op, e.b), env)) as Bit) : ev(e, env);
  return ev(e, env, s);
}

function show(e: Ex): string {
  if ('v' in e) return e.v;
  if ('c' in e) return String(e.c);
  if ('not' in e) return 'NOT ' + ('op' in e.not ? `(${show(e.not)})` : show(e.not));
  const side = (x: Ex) => ('op' in x ? `(${show(x)})` : show(x));
  return `${side(e.a)} ${e.op} ${side(e.b)}`;
}

function subst(e: Ex, env: Env): Ex {
  if ('v' in e) return e.v in env ? K(env[e.v]) : e;
  if ('c' in e) return e;
  if ('not' in e) return N(subst(e.not, env));
  return G(subst(e.a, env), e.op, subst(e.b, env));
}
/** One round of working: every gate whose inputs are known gives its output */
function reduce(e: Ex): Ex {
  if ('v' in e || 'c' in e) return e;
  if ('not' in e) return 'c' in e.not ? K((1 - e.not.c) as Bit) : N(reduce(e.not));
  if ('c' in e.a && 'c' in e.b) return K(apply(e.op, e.a.c, e.b.c));
  return G(reduce(e.a), e.op, reduce(e.b));
}
/** "1 AND NOT 0 = 1 AND 1 = 1" */
function trace(e: Ex, env: Env): string {
  let x = subst(e, env);
  const parts = [show(x)];
  for (let i = 0; i < 6 && !('c' in x); i++) { x = reduce(x); parts.push(show(x)); }
  return parts.join(' = ');
}

const ROWS: [Bit, Bit][] = [[0, 0], [0, 1], [1, 0], [1, 1]];
const ROWS_TXT = '(A, B) = (0, 0), (0, 1), (1, 0), (1, 1)';
const col = (e: Ex, s?: Slip) => ROWS.map(([a, b]) => evS(e, { A: a, B: b }, s)).join(', ');
const flipCol = (c: string) => c.split(', ').map((x) => (x === '1' ? '0' : '1')).join(', ');
const rowLab = ([a, b]: [Bit, Bit]) => `A = ${a}, B = ${b}`;
const cap = (s: string) => s.charAt(0).toUpperCase() + s.slice(1);

/** Truth-table column question: distractors come from the slips, then from nearby columns */
function columnItem(r: Rng, id: string, e: Ex, prompt: string, slips: Slip[], lead: string[], nudge: string, context?: string): Item {
  const right = col(e);
  const wrongs: [string, string | undefined][] = [];
  for (const s of slips) { const c = col(e, s); if (c !== right) wrongs.push([c, SLIP_MISC[s]]); }
  for (const c of [flipCol(right), '0, 0, 0, 1', '0, 1, 1, 1', '0, 0, 1, 1', '0, 1, 0, 1', '1, 1, 1, 0']) wrongs.push([c, undefined]);
  const steps = [...lead, ...ROWS.map((row) => `${rowLab(row)}: ${trace(e, { A: row[0], B: row[1] })}`), `Reading down the rows: ${right}`];
  return mk(r, id, prompt, right, wrongs, steps, nudge, context);
}

/** Two outputs P and Q at once: the four combinations are the options. Q may use P. */
function pairItem(r: Rng, id: string, env: Env, P: Ex, Q: Ex, slips: Slip[], prompt: string, nudge: string, context?: string): Item {
  const lab = (p: Bit, q: Bit) => `P = ${p}, Q = ${q}`;
  const p = ev(P, env), q = ev(Q, { ...env, P: p });
  const wrongs: [string, string | undefined][] = [];
  for (const s of slips) {
    const ps = evS(P, env, s), qs = evS(Q, { ...env, P: ps }, s);
    if (ps !== p || qs !== q) wrongs.push([lab(ps, qs), SLIP_MISC[s]]);
  }
  for (const [x, y] of ROWS) wrongs.push([lab(x, y), undefined]);
  const steps = [`P = ${show(P)} = ${trace(P, env)}`, `Q = ${show(Q)} = ${trace(Q, { ...env, P: p })}`, `So ${lab(p, q)}`];
  return mk(r, id, prompt, lab(p, q), wrongs, steps, nudge, context);
}

/** How many slips give a different answer (to prefer questions that reveal something) */
const pairSlips = (env: Env, P: Ex, Q: Ex, slips: Slip[]) => slips.filter((s) => {
  const p = ev(P, env), ps = evS(P, env, s);
  return ps !== p || evS(Q, { ...env, P: ps }, s) !== ev(Q, { ...env, P: p });
}).length;

/* ------------------------------------------------------------------ */
/* logic (Tier 1)                                                      */
/* ------------------------------------------------------------------ */

// Most specific slip first: when two slips lead to the same wrong answer, the first one tags it.
const LOGIC_SLIPS: Slip[] = ['nonot', 'scope', 'excl', 'swap'];
const LOGIC_COLS: Ex[] = [
  G(A, 'AND', Bv), G(A, 'OR', Bv), G(N(A), 'AND', Bv), G(A, 'AND', N(Bv)), G(N(A), 'OR', Bv), G(A, 'OR', N(Bv)),
  N(G(A, 'AND', Bv)), N(G(A, 'OR', Bv)), G(N(A), 'AND', N(Bv)), G(N(A), 'OR', N(Bv)), G(N(Bv), 'OR', A), G(N(Bv), 'AND', A)
];
const LOGIC_PQ: Ex[] = [
  G(A, 'AND', Bv), G(A, 'OR', C), N(Bv), G(Bv, 'OR', C), N(G(A, 'AND', C)), G(G(A, 'OR', Bv), 'AND', C), G(A, 'AND', N(C)),
  N(G(Bv, 'OR', C)), G(G(A, 'AND', Bv), 'OR', C), G(N(A), 'OR', Bv), G(N(A), 'AND', C), G(A, 'OR', Bv)
];

function logicNudge(e: Ex): string {
  const s = show(e);
  if (s.startsWith('NOT (')) return 'Work out the bracket first, then flip it with the NOT.';
  if (s.includes('NOT')) return 'Do each NOT first: it flips only the letter straight after it. Then do the AND or OR.';
  return s.includes('OR') ? 'OR is 1 when at least one input is 1, and that includes both.' : 'AND is 1 only when both inputs are 1.';
}

function onlyRowItem(r: Rng, id: string, e: Ex, slips: Slip[], nudge: string): Item {
  const vals = ROWS.map(([a, b]) => ev(e, { A: a, B: b }));
  const target: Bit = vals.filter((v) => v === 1).length === 1 ? 1 : 0;
  const k = vals.indexOf(target);
  const wrongs: [string, string | undefined][] = ROWS.filter((_, i) => i !== k).map((row) => {
    const s = slips.find((sl) => evS(e, { A: row[0], B: row[1] }, sl) === target);
    return [rowLab(row), s ? SLIP_MISC[s] : undefined];
  });
  return mk(r, id, `Only one row of the truth table for ${show(e)} has the output ${target}. Which inputs give it?`, rowLab(ROWS[k]), wrongs,
    [...ROWS.map((row) => `${rowLab(row)}: ${trace(e, { A: row[0], B: row[1] })}`), `Only ${rowLab(ROWS[k])} gives ${target}`],
    nudge);
}

interface Cond { is: string; isnt: string; on: string; off: string }
/** forms: which RULE_FORMS make sense for this scene (0 P AND Q, 1 P AND NOT Q, 2 NOT P AND Q, 3 P OR Q, 4 P OR NOT Q, 5 NOT P OR Q) */
interface RuleScene { tag: Interest; when: string; ask1: string; ask0: string; P: Cond; Q: Cond; forms: number[] }
const RULE_SCENES: RuleScene[] = [
  { tag: 'nature', when: 'The greenhouse fan switches on when', forms: [0, 1, 3], ask1: 'Which situation switches the fan on?', ask0: 'Which is the only situation that leaves the fan off?',
    P: { is: 'it is hot', isnt: 'it is NOT hot', on: 'hot', off: 'cool' }, Q: { is: 'the window is shut', isnt: 'the window is NOT shut', on: 'window shut', off: 'window open' } },
  { tag: 'nature', when: 'The garden sprinkler turns on when', forms: [1, 4], ask1: 'Which situation turns the sprinkler on?', ask0: 'Which is the only situation that leaves the sprinkler off?',
    P: { is: 'the soil is dry', isnt: 'the soil is NOT dry', on: 'dry soil', off: 'damp soil' }, Q: { is: 'it is raining', isnt: 'it is NOT raining', on: 'raining', off: 'not raining' } },
  { tag: 'sport', when: 'The finish light at a swimming pool turns green when', forms: [0, 1], ask1: 'Which situation turns the light green?', ask0: 'Which is the only situation where the light does not turn green?',
    P: { is: 'the swimmer touches the wall', isnt: 'the swimmer does NOT touch the wall', on: 'wall touched', off: 'wall not touched' }, Q: { is: 'the timer is running', isnt: 'the timer is NOT running', on: 'timer running', off: 'timer stopped' } },
  { tag: 'sport', when: 'A running app gives you a badge when', forms: [0, 1, 3], ask1: 'Which run earns the badge?', ask0: 'Which is the only run that earns no badge?',
    P: { is: 'you run at least 5 km', isnt: 'you do NOT run at least 5 km', on: '5 km or more', off: 'under 5 km' }, Q: { is: 'you run before 8 am', isnt: 'you do NOT run before 8 am', on: 'before 8 am', off: 'after 8 am' } },
  { tag: 'music', when: 'Sound comes out of a speaker when', forms: [1], ask1: 'In which situation do you hear sound?', ask0: 'Which is the only situation with no sound?',
    P: { is: 'it is connected', isnt: 'it is NOT connected', on: 'connected', off: 'not connected' }, Q: { is: 'it is muted', isnt: 'it is NOT muted', on: 'muted', off: 'not muted' } },
  { tag: 'music', when: 'A playlist filter shows a song when', forms: [0, 1, 2, 3, 4, 5], ask1: 'Which song does the filter show?', ask0: 'Which is the only song the filter hides?',
    P: { is: 'it is pop', isnt: 'it is NOT pop', on: 'pop', off: 'not pop' }, Q: { is: 'it is a live recording', isnt: 'it is NOT a live recording', on: 'live', off: 'studio' } },
  { tag: 'gaming', when: 'The castle door in a game opens when', forms: [0, 1, 2, 3, 4, 5], ask1: 'Which situation opens the door?', ask0: 'Which is the only situation where the door stays shut?',
    P: { is: 'you have the key', isnt: 'you do NOT have the key', on: 'key', off: 'no key' }, Q: { is: 'the lever is pulled', isnt: 'the lever is NOT pulled', on: 'lever pulled', off: 'lever up' } },
  { tag: 'gaming', when: 'A bonus level unlocks when', forms: [0, 3], ask1: 'Which player unlocks the bonus level?', ask0: 'Which is the only player who does not unlock it?',
    P: { is: 'you have three stars', isnt: 'you do NOT have three stars', on: 'three stars', off: 'fewer stars' }, Q: { is: 'you finished the tutorial', isnt: 'you did NOT finish the tutorial', on: 'tutorial done', off: 'tutorial skipped' } },
  { tag: 'travel', when: 'The train doors open when', forms: [0], ask1: 'Which situation opens the doors?', ask0: 'Which is the only situation where the doors stay shut?',
    P: { is: 'the train has stopped', isnt: 'the train has NOT stopped', on: 'stopped', off: 'moving' }, Q: { is: 'the platform is on this side', isnt: 'the platform is NOT on this side', on: 'platform this side', off: 'platform other side' } },
  { tag: 'travel', when: 'A sat-nav suggests a new route when', forms: [0, 1], ask1: 'Which situation gives a new route?', ask0: 'Which is the only situation with no new route?',
    P: { is: 'the road ahead is busy', isnt: 'the road ahead is NOT busy', on: 'busy road', off: 'clear road' }, Q: { is: 'the motorway is open', isnt: 'the motorway is NOT open', on: 'motorway open', off: 'motorway closed' } },
  { tag: 'food', when: 'The kettle switches itself off when', forms: [3], ask1: 'Which situation switches the kettle off?', ask0: 'Which is the only situation where the kettle stays on?',
    P: { is: 'the water boils', isnt: 'the water does NOT boil', on: 'boiling', off: 'not boiling' }, Q: { is: 'the kettle is lifted', isnt: 'the kettle is NOT lifted', on: 'lifted', off: 'on its base' } },
  { tag: 'food', when: 'The oven light comes on when', forms: [3], ask1: 'Which situation turns the light on?', ask0: 'Which is the only situation that leaves the light off?',
    P: { is: 'the door is open', isnt: 'the door is NOT open', on: 'door open', off: 'door shut' }, Q: { is: 'the light button is pressed', isnt: 'the light button is NOT pressed', on: 'button pressed', off: 'button not pressed' } }
];
const RULE_FORMS: [boolean, 'AND' | 'OR', boolean][] = [[false, 'AND', false], [false, 'AND', true], [true, 'AND', false], [false, 'OR', false], [false, 'OR', true], [true, 'OR', false]];

function logicReal(r: Rng, interests: Interest[]): Item {
  const sc = byInterest(r, RULE_SCENES, interests);
  const [nP, op, nQ] = RULE_FORMS[pick(r, sc.forms)];
  const P = V('P'), Q = V('Q');
  const e = G(nP ? N(P) : P, op, nQ ? N(Q) : Q);
  const rule = `${nP ? sc.P.isnt : sc.P.is} ${op} ${nQ ? sc.Q.isnt : sc.Q.is}`;
  const target: Bit = op === 'AND' ? 1 : 0;
  const sit = ([p, q]: [Bit, Bit]) => `${cap(p ? sc.P.on : sc.P.off)}, ${q ? sc.Q.on : sc.Q.off}`;
  const k = ROWS.findIndex(([p, q]) => ev(e, { P: p, Q: q }) === target);
  const wrongs: [string, string | undefined][] = ROWS.filter((_, i) => i !== k).map((row) => {
    const s = (['nonot', 'excl', 'swap'] as Slip[]).find((sl) => ev(e, { P: row[0], Q: row[1] }, sl) === target);
    return [sit(row), s ? SLIP_MISC[s] : undefined];
  });
  return mk(r, 'logic', `Rule: ${sc.when} ${rule}. ${target ? sc.ask1 : sc.ask0}`, sit(ROWS[k]), wrongs,
    [`Use letters: P = "${sc.P.is}", Q = "${sc.Q.is}". The rule is ${show(e)}`,
      ...ROWS.map((row) => `${sit(row)}: ${trace(e, { P: row[0], Q: row[1] })}`),
      `Only "${sit(ROWS[k])}" gives ${target}`],
    op === 'AND' ? 'AND needs both parts of the rule to be true. Check each situation against both parts.' : 'OR is true when at least one part is true, so look for the situation where both parts are false.',
    'Real world');
}

/* ------------------------------------------------------------------ */
/* gates (Tier 2)                                                      */
/* ------------------------------------------------------------------ */

const GATE_SLIPS: Slip[] = ['xoror', 'bubble', 'nonot', 'swap'];
/** a NAND gate, an AND gate, an XOR gate */
const aGate = (g: string) => `${/^(AND|OR|XOR)$/.test(g) ? 'an' : 'a'} ${g} gate`;
const GATE_DESC: Record<Op, string> = {
  AND: '1 only when both inputs are 1', OR: '1 when at least one input is 1', XOR: '1 when the inputs are different',
  NAND: '0 only when both inputs are 1 (AND, then flipped)', NOR: '1 only when both inputs are 0 (OR, then flipped)'
};
const GATES: Op[] = ['AND', 'OR', 'XOR', 'NAND', 'NOR'];

const CIRCUITS: Ex[] = [
  G(G(A, 'XOR', Bv), 'AND', A), G(G(A, 'NAND', Bv), 'AND', G(A, 'OR', Bv)), N(G(A, 'XOR', Bv)), G(G(A, 'NOR', Bv), 'OR', G(A, 'AND', Bv)),
  G(G(A, 'XOR', Bv), 'OR', Bv), G(G(A, 'NAND', Bv), 'NAND', G(A, 'NAND', Bv)), G(G(A, 'NOR', A), 'AND', Bv), G(A, 'XOR', G(A, 'AND', Bv)),
  G(G(A, 'XOR', Bv), 'NOR', A), G(G(A, 'OR', Bv), 'AND', N(G(A, 'AND', Bv))), G(G(A, 'NAND', Bv), 'XOR', A), G(N(A), 'NOR', Bv)
];
const P_ = V('P');
const CIRCUIT_PQ: [Ex, Ex][] = [
  [G(A, 'XOR', Bv), G(P_, 'AND', C)], [G(A, 'NAND', Bv), G(P_, 'OR', C)], [G(A, 'NOR', Bv), G(P_, 'XOR', C)], [G(A, 'XOR', Bv), G(P_, 'NOR', C)],
  [G(A, 'AND', Bv), G(P_, 'XOR', C)], [G(A, 'OR', Bv), G(P_, 'NAND', C)], [G(A, 'XOR', C), G(P_, 'NAND', Bv)], [G(Bv, 'NOR', C), G(A, 'XOR', P_)],
  [G(A, 'NAND', C), G(P_, 'XOR', Bv)], [G(A, 'XOR', Bv), G(P_, 'XOR', C)]
];
const DEMORGAN: { q: Ex; a: Ex; w: [Ex, string | undefined][] }[] = [
  { q: N(G(A, 'AND', Bv)), a: G(N(A), 'OR', N(Bv)), w: [[G(N(A), 'AND', N(Bv)), 'cs-de-morgan-keep'], [G(A, 'AND', Bv), 'cs-not-ignored'], [G(N(A), 'AND', Bv), undefined], [G(A, 'OR', Bv), undefined]] },
  { q: N(G(A, 'OR', Bv)), a: G(N(A), 'AND', N(Bv)), w: [[G(N(A), 'OR', N(Bv)), 'cs-de-morgan-keep'], [G(A, 'OR', Bv), 'cs-not-ignored'], [G(A, 'AND', N(Bv)), undefined], [G(A, 'AND', Bv), undefined]] },
  { q: G(N(A), 'OR', N(Bv)), a: G(A, 'NAND', Bv), w: [[G(A, 'NOR', Bv), 'cs-de-morgan-keep'], [G(A, 'OR', Bv), 'cs-not-ignored'], [G(A, 'XOR', Bv), undefined], [G(A, 'AND', Bv), undefined]] },
  { q: G(N(A), 'AND', N(Bv)), a: G(A, 'NOR', Bv), w: [[G(A, 'NAND', Bv), 'cs-de-morgan-keep'], [G(A, 'AND', Bv), 'cs-not-ignored'], [G(A, 'XOR', Bv), undefined], [G(A, 'OR', Bv), undefined]] },
  { q: N(G(N(A), 'OR', Bv)), a: G(A, 'AND', N(Bv)), w: [[G(A, 'OR', N(Bv)), 'cs-de-morgan-keep'], [G(N(A), 'OR', Bv), 'cs-not-ignored'], [G(N(A), 'AND', Bv), undefined], [G(A, 'AND', Bv), undefined]] },
  { q: N(G(A, 'AND', N(Bv))), a: G(N(A), 'OR', Bv), w: [[G(N(A), 'AND', Bv), 'cs-de-morgan-keep'], [G(A, 'AND', N(Bv)), 'cs-not-ignored'], [G(A, 'OR', N(Bv)), undefined], [G(A, 'OR', Bv), undefined]] },
  { q: N(G(N(A), 'AND', N(Bv))), a: G(A, 'OR', Bv), w: [[G(A, 'AND', Bv), 'cs-de-morgan-keep'], [G(N(A), 'AND', N(Bv)), 'cs-not-ignored'], [G(N(A), 'OR', N(Bv)), undefined], [G(A, 'XOR', Bv), undefined]] },
  { q: N(G(A, 'OR', N(Bv))), a: G(N(A), 'AND', Bv), w: [[G(N(A), 'OR', Bv), 'cs-de-morgan-keep'], [G(A, 'OR', N(Bv)), 'cs-not-ignored'], [G(A, 'AND', N(Bv)), undefined], [G(A, 'NOR', Bv), undefined]] }
];
/** One gate with A and a fixed or joined second input */
const IDENT: Ex[] = [
  G(A, 'XOR', K(1)), G(A, 'XOR', K(0)), G(A, 'XOR', A), G(A, 'NAND', A), G(A, 'NOR', A), G(A, 'AND', K(1)), G(A, 'AND', K(0)),
  G(A, 'OR', K(1)), G(A, 'OR', K(0)), G(A, 'NAND', K(1)), G(A, 'NAND', K(0)), G(A, 'NOR', K(0)), G(A, 'NOR', K(1)), G(A, 'XOR', N(A)), G(A, 'AND', N(A)), G(A, 'OR', N(A))
];
const FN_LABEL: Record<string, string> = { '01': 'A', '10': 'NOT A', '00': 'Always 0', '11': 'Always 1' };
const fnOf = (e: Ex, s?: Slip) => FN_LABEL[`${ev(e, { A: 0 }, s)}${ev(e, { A: 1 }, s)}`];

function identItem(r: Rng): Item {
  const e = pick(r, IDENT);
  if (!('op' in e)) throw new Error('identity item needs a gate');
  const second = 'c' in e.b ? 'c' : 'v' in e.b ? 'same' : 'not';
  const intro = second === 'c' ? `One input of ${aGate(e.op)} is A and the other is fixed at ${show(e.b)}, so the output is ${show(e)}.`
    : second === 'same' ? `Both inputs of ${aGate(e.op)} are joined to the same wire A, so the output is ${show(e)}.`
      : `${cap(aGate(e.op))} gets A on one input and NOT A on the other, so the output is ${show(e)}.`;
  const right = fnOf(e);
  const wrongs: [string, string | undefined][] = [];
  for (const s of GATE_SLIPS) { const f = fnOf(e, s); if (f !== right) wrongs.push([f, SLIP_MISC[s]]); }
  for (const f of Object.values(FN_LABEL)) wrongs.push([f, undefined]);
  return mk(r, 'gates', `${intro} Which of these is it the same as, whatever A is?`, right, wrongs,
    [`Try A = 0: ${trace(e, { A: 0 })}`, `Try A = 1: ${trace(e, { A: 1 })}`, `Outputs ${ev(e, { A: 0 })} then ${ev(e, { A: 1 })}: that is ${right.startsWith('Always') ? right.toLowerCase() : right}`],
    'Try both values, A = 0 and A = 1, and compare the outputs with A.');
}

interface GateScene { tag: Interest; s: string; gate: Op; logic: string; w: [Op, string | undefined][] }
const GATE_SCENES: GateScene[] = [
  { tag: 'travel', gate: 'XOR', logic: 'light = 1 when A and B are different',
    s: 'A staircase light has a switch at the bottom (A) and one at the top (B). The light is on when the two switches are in different positions. Which gate gives the light’s output?',
    w: [['OR', 'cs-xor-as-or'], ['AND', undefined], ['NOR', undefined]] },
  { tag: 'travel', gate: 'NOR', logic: 'leave = NOT (A OR B)',
    s: 'A train may leave only when neither door sensor reports an open door. Let A = sensor 1 reports an open door and B = sensor 2 reports an open door. Which single gate gives "may leave"?',
    w: [['OR', 'cs-bubble-ignored'], ['NAND', 'cs-and-or-swap'], ['AND', 'cs-not-ignored']] },
  { tag: 'sport', gate: 'NAND', logic: 'review = NOT (A AND B)',
    s: 'A tennis scoreboard shows "Review" unless both line judges agree the ball was in. Let A = judge 1 says in and B = judge 2 says in. Which single gate gives "Review"?',
    w: [['AND', 'cs-bubble-ignored'], ['NOR', 'cs-and-or-swap'], ['OR', undefined]] },
  { tag: 'sport', gate: 'NOR', logic: 'green = NOT A AND NOT B = NOT (A OR B)',
    s: 'A sprint start light shows green only when neither runner has moved early. Let A = runner 1 moved early and B = runner 2 moved early. Which single gate gives "green"?',
    w: [['OR', 'cs-bubble-ignored'], ['NAND', 'cs-de-morgan-keep'], ['AND', 'cs-not-ignored']] },
  { tag: 'music', gate: 'NAND', logic: 'live = NOT (A AND B)',
    s: 'A studio’s "live" light is on unless both microphones are muted. Let A = microphone 1 is muted and B = microphone 2 is muted. Which single gate drives the light?',
    w: [['AND', 'cs-bubble-ignored'], ['NOR', 'cs-and-or-swap'], ['XOR', undefined]] },
  { tag: 'music', gate: 'XOR', logic: 'solo = 1 when exactly one of A and B is 1',
    s: 'A two-player rhythm game plays a "solo!" sound when exactly one player presses their button. Let A and B be the two buttons. Which gate decides when the sound plays?',
    w: [['OR', 'cs-xor-as-or'], ['AND', undefined], ['NAND', undefined]] },
  { tag: 'gaming', gate: 'XOR', logic: 'open = 1 when A and B are different',
    s: 'A puzzle door in a game opens when its two levers, A and B, are in different positions. Which gate controls the door?',
    w: [['OR', 'cs-xor-as-or'], ['NOR', undefined], ['AND', undefined]] },
  { tag: 'gaming', gate: 'NOR', logic: 'hidden = NOT (A OR B)',
    s: 'In a stealth game the "hidden" icon shows only when neither camera can see your character. Let A = camera 1 sees you and B = camera 2 sees you. Which single gate drives the icon?',
    w: [['OR', 'cs-bubble-ignored'], ['NAND', 'cs-and-or-swap'], ['AND', 'cs-not-ignored']] },
  { tag: 'nature', gate: 'NOR', logic: 'frost light = NOT A AND NOT B',
    s: 'A frost warning light is on when it is NOT windy AND NOT cloudy. Let A = it is windy and B = it is cloudy. Which single gate drives the light?',
    w: [['NAND', 'cs-de-morgan-keep'], ['AND', 'cs-not-ignored'], ['OR', undefined]] },
  { tag: 'nature', gate: 'NAND', logic: 'vent-shut light = NOT A OR NOT B',
    s: 'A "vent shut" light in a greenhouse is on when it is NOT hot OR NOT sunny. Let A = it is hot and B = it is sunny. Which single gate drives the light?',
    w: [['NOR', 'cs-de-morgan-keep'], ['OR', 'cs-not-ignored'], ['AND', undefined]] },
  { tag: 'food', gate: 'NAND', logic: 'warning = NOT (A AND B)',
    s: 'A food mixer’s warning light is on unless the bowl is locked AND the lid is closed. Let A = bowl locked and B = lid closed. Which single gate drives the light?',
    w: [['AND', 'cs-bubble-ignored'], ['NOR', 'cs-and-or-swap'], ['OR', undefined]] },
  { tag: 'food', gate: 'OR', logic: 'alarm = A OR B',
    s: 'A fridge alarm beeps when the door is open, when the inside is too warm, or both. Let A = door open and B = too warm. Which gate drives the alarm?',
    w: [['XOR', 'cs-or-exclusive'], ['AND', 'cs-and-or-swap'], ['NOR', 'cs-bubble-ignored']] }
];

function gatesReal(r: Rng, interests: Interest[]): Item {
  const sc = byInterest(r, GATE_SCENES, interests);
  const c = col(G(A, sc.gate, Bv));
  return mk(r, 'gates', sc.s, sc.gate, sc.w,
    [`Write the rule as logic: ${sc.logic}`, `List all four cases ${ROWS_TXT}: the output column is ${c}`, `${sc.gate} is ${GATE_DESC[sc.gate]}, which matches`],
    'Write out the four cases (both off, one on, the other on, both on) and the output for each. Which gate has that column?', 'Real world');
}

/* ------------------------------------------------------------------ */
/* cpu (Tier 4)                                                        */
/* ------------------------------------------------------------------ */

const bin2 = (n: number) => n.toString(2).padStart(2, '0');
const spaced = (n: number) => String(n).replace(/\B(?=(\d{3})+(?!\d))/g, ' ');
/** 50 million, 1.5 billion, 640 000 */
function big(n: number): string {
  const num = (x: number) => { const v = +x.toFixed(3); return Number.isInteger(v) ? spaced(v) : String(v); };
  if (n >= 1e9) return `${num(n / 1e9)} billion`;
  if (n >= 1e6) return `${num(n / 1e6)} million`;
  return num(n);
}

function adderItem(r: Rng): Item {
  const full = r() < 0.65;
  // Leave out the all-zero inputs: nothing to add, so they reveal nothing.
  const [a, b, cin] = full ? pick(r, [[0, 0, 1], [0, 1, 0], [1, 0, 0], [0, 1, 1], [1, 0, 1], [1, 1, 0], [1, 1, 1]] as [Bit, Bit, Bit][])
    : pick(r, [[0, 1, 0], [1, 0, 0], [1, 1, 0]] as [Bit, Bit, Bit][]);
  const t = a + b + cin, s = t % 2, c = t >> 1;
  const lab = (x: number, y: number) => `S = ${x}, C = ${y}`;
  const wrongs: [string, string | undefined][] = [[lab(c, s), 'cs-adder-sum-carry-swap']];
  if (full) wrongs.push([lab(a ^ b, a & b), 'cs-adder-no-carry-in']);
  else wrongs.push([lab(a | b, a & b), 'cs-xor-as-or']);
  for (const [x, y] of ROWS) wrongs.push([lab(x, y), undefined]);
  if (!full) {
    return mk(r, 'cpu', `A half adder adds the bits A = ${a} and B = ${b}. What are its sum bit S and carry bit C?`, lab(s, c), wrongs,
      [`${a} + ${b} = ${t}, which is ${bin2(t)} in binary`, `The sum bit is the right-hand bit: S = A XOR B = ${a} XOR ${b} = ${s}`, `The carry is the left-hand bit: C = A AND B = ${a} AND ${b} = ${c}`],
      'Add the two bits as numbers, then write the answer as a 2-bit binary number.');
  }
  return mk(r, 'cpu', `A full adder has inputs A = ${a}, B = ${b} and carry in = ${cin}. What are its sum bit S and carry out C?`, lab(s, c), wrongs,
    [`Add all three bits: ${a} + ${b} + ${cin} = ${t}`, `${t} in binary is ${bin2(t)}: the right bit is the sum, the left bit is the carry`, `So S = ${s} and C = ${c}`,
      'Check with gates: S = A XOR B XOR carry in, and C is 1 when at least two of the three inputs are 1'],
    'A full adder adds three bits, not two. Add them up and write the total in binary.');
}

type Reg = 'PC' | 'MAR' | 'MDR' | 'CIR' | 'ACC';
const REGS: Record<Reg, { name: string; holds: string; why: string }> = {
  PC: { name: 'Program counter (PC)', holds: 'The address of the next instruction to fetch', why: 'The PC holds an address, not an instruction. At each fetch it is copied to the MAR and then goes up by 1' },
  MAR: { name: 'Memory address register (MAR)', holds: 'The address of the memory cell being read or written', why: 'The MAR holds the address (where); memory then reads or writes that cell' },
  MDR: { name: 'Memory data register (MDR)', holds: 'The value just read from memory, or about to be written to it', why: 'The MDR holds the data (what) travelling between memory and the CPU' },
  CIR: { name: 'Current instruction register (CIR)', holds: 'The instruction being decoded and carried out', why: 'At the end of fetch the instruction is copied from the MDR into the CIR, where it is decoded' },
  ACC: { name: 'Accumulator (ACC)', holds: 'The result of the latest calculation by the ALU', why: 'The ALU puts its answers in the accumulator, ready for the next instruction' }
};
const REG_WRONG: Record<Reg, [Reg, string][]> = {
  PC: [['CIR', 'cs-address-vs-data'], ['MAR', 'cs-register-roles'], ['ACC', 'cs-register-roles'], ['MDR', 'cs-register-roles']],
  MAR: [['MDR', 'cs-address-vs-data'], ['PC', 'cs-register-roles'], ['CIR', 'cs-register-roles']],
  MDR: [['MAR', 'cs-address-vs-data'], ['ACC', 'cs-register-roles'], ['CIR', 'cs-register-roles']],
  CIR: [['PC', 'cs-address-vs-data'], ['MDR', 'cs-register-roles'], ['ACC', 'cs-register-roles']],
  ACC: [['MDR', 'cs-register-roles'], ['CIR', 'cs-register-roles'], ['PC', 'cs-register-roles']]
};

function registerItem(r: Rng): Item {
  const g = pick(r, Object.keys(REGS) as Reg[]);
  const R = REGS[g];
  if (r() < 0.5) {
    return mk(r, 'cpu', `Which register holds ${R.holds.charAt(0).toLowerCase() + R.holds.slice(1)}?`, R.name,
      REG_WRONG[g].map(([x, m]) => [REGS[x].name, m] as [string, string]), [R.why, `So it is the ${R.name.charAt(0).toLowerCase() + R.name.slice(1)}`],
      'Ask: does it hold an address (where), data (what), an instruction, or a result?');
  }
  return mk(r, 'cpu', `What does the ${R.name.charAt(0).toLowerCase() + R.name.slice(1)} hold?`, R.holds,
    REG_WRONG[g].map(([x, m]) => [REGS[x].holds, m] as [string, string]), [R.why, `So it holds ${R.holds.charAt(0).toLowerCase() + R.holds.slice(1)}`],
    'Think about its full name: is it about an address, data, the instruction or a result?');
}

function cycleItem(r: Rng): Item {
  const k = int(r, 0, 5);
  if (k === 0) {
    return mk(r, 'cpu', 'During the fetch stage, which of these happens first?', 'The address in the PC is copied into the MAR',
      [['The instruction in the MDR is copied into the CIR', 'cs-fde-order'], ['The control unit decodes the instruction', 'cs-fde-order'], ['The ALU carries out the instruction', 'cs-fde-order']],
      ['Fetch: the PC’s address is copied into the MAR', 'Memory sends the instruction at that address into the MDR', 'The instruction is copied from the MDR into the CIR, and the PC goes up by 1', 'Decoding and carrying out come later, in the decode and execute stages'],
      'Before memory can be read, the CPU has to say which address it wants.');
  }
  if (k === 1) {
    const a = int(r, 3, 15);
    return mk(r, 'cpu', `During a fetch the MAR holds the address ${a} and memory is read. What arrives in the MDR?`, `The instruction or data stored in cell ${a}`,
      [[`The number ${a} itself`, 'cs-address-vs-data'], [`The address ${a + 1}, of the next instruction`, 'cs-register-roles'], ['The result of the last calculation', 'cs-register-roles']],
      [`The MAR says where: cell ${a}`, `Memory sends back what is stored in cell ${a}`, 'That value lands in the MDR'],
      'The MAR holds the where; the MDR holds the what.');
  }
  if (k === 2) {
    return mk(r, 'cpu', 'Which of these happens in the decode stage?', 'The control unit works out what the instruction means',
      [['The address in the PC is copied into the MAR', 'cs-fde-order'], ['The ALU adds a number to the accumulator', 'cs-fde-order'], ['The instruction is read from memory into the MDR', 'cs-fde-order']],
      ['Fetch brings the instruction into the CIR', 'Decode: the control unit reads the opcode (what to do) and the operand (often an address)', 'Execute: the ALU or memory does the work'],
      'Decoding means working out what the instruction means, not doing it yet.');
  }
  if (k === 3) {
    const a = int(r, 5, 15);
    return mk(r, 'cpu', `The instruction ADD ${a} is in the CIR. What happens in its execute stage?`, `The ALU adds the value stored in cell ${a} to the accumulator`,
      [[`The ALU adds ${a} to the accumulator`, 'cs-address-vs-data'], ['The address in the PC is copied into the MAR', 'cs-fde-order'], ['The instruction is copied from the MDR into the CIR', 'cs-fde-order']],
      [`${a} is the operand: an address, so it says where the number is`, `Execute: cell ${a} is read and the ALU adds its value to the accumulator`, 'Copying into the MAR and the CIR happened earlier, during fetch'],
      'Is the number in ADD an amount or a place in memory?');
  }
  if (k === 4) {
    const p = int(r, 3, 14);
    return mk(r, 'cpu', `At the start of a fetch the PC holds ${p}. The instruction at address ${p} is not a jump. What does the PC hold when the next fetch starts?`, String(p + 1),
      [[`The instruction stored at address ${p}`, 'cs-address-vs-data'], [String(p), 'cs-register-roles'], [String(p + 2), undefined], [String(p - 1), undefined]],
      [`The PC holds the address of the next instruction: ${p}`, `During the fetch it is copied to the MAR and then goes up by 1, to ${p + 1}`, `Without a jump it still holds ${p + 1} when the next fetch starts`],
      'The PC counts through the program one address at a time.');
  }
  return mk(r, 'cpu', 'What are the three stages of the CPU’s cycle, in order?', 'Fetch, decode, execute',
    [['Decode, fetch, execute', 'cs-fde-order'], ['Fetch, execute, decode', 'cs-fde-order'], ['Execute, fetch, decode', 'cs-fde-order']],
    ['First the instruction must be brought in from memory: fetch', 'Then the control unit works out what it means: decode', 'Then it is carried out: execute', 'Then the cycle repeats with the next instruction'],
    'You cannot work out what an instruction means before you have it.');
}

function traceItem(r: Rng): Item {
  const cells = shuffle(r, [4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15]).slice(0, 3).sort((p, q) => q - p);
  const [x, y, z] = cells; // x > y > z
  // No value equal to one of the addresses, so an address and its data are never confused by accident.
  let a = 0, b = 0, c = 0;
  do { a = int(r, 20, 60); b = int(r, 5, 19); c = int(r, 2, 15); } while ([b, c].some((v) => cells.includes(v)));
  const k = int(r, 0, 4);
  const ld = `LOAD n copies the value in cell n into the accumulator`;
  let prog: string, ask: string, ans: number, wr: [number, string | undefined][], steps: string[], help: string;
  if (k === 0) {
    prog = `LOAD ${x}, ADD ${y}`; ask = 'the accumulator'; ans = a + b; help = `${ld}; ADD n adds the value in cell n.`;
    wr = [[x + y, 'cs-address-vs-data'], [a + y, 'cs-address-vs-data'], [a, undefined], [b, undefined]];
    steps = [`LOAD ${x}: ACC = ${a}`, `ADD ${y}: ACC = ${a} + ${b} = ${ans}`];
  } else if (k === 1) {
    prog = `LOAD ${x}, ADD ${y}, SUB ${z}`; ask = 'the accumulator'; ans = a + b - c; help = `${ld}; ADD n and SUB n add or subtract the value in cell n.`;
    wr = [[x + y - z, 'cs-address-vs-data'], [a + b - z, 'cs-address-vs-data'], [a + b + c, undefined], [a + b, undefined]];
    steps = [`LOAD ${x}: ACC = ${a}`, `ADD ${y}: ACC = ${a} + ${b} = ${a + b}`, `SUB ${z}: ACC = ${a + b} − ${c} = ${ans}`];
  } else if (k === 2) {
    prog = `LOAD ${x}, ADD ${x}`; ask = 'the accumulator'; ans = 2 * a; help = `${ld}; ADD n adds the value in cell n.`;
    wr = [[2 * x, 'cs-address-vs-data'], [a + x, 'cs-address-vs-data'], [a, undefined], [a + b, undefined]];
    steps = [`LOAD ${x}: ACC = ${a}`, `ADD ${x}: add the value in cell ${x} again, ACC = ${a} + ${a} = ${ans}`];
  } else if (k === 3) {
    prog = `LOAD ${x}, STORE ${y}, ADD ${y}`; ask = 'the accumulator'; ans = 2 * a; help = `${ld}; STORE n copies the accumulator into cell n; ADD n adds the value in cell n.`;
    wr = [[a + b, undefined], [x + y, 'cs-address-vs-data'], [a + y, 'cs-address-vs-data'], [a, undefined]];
    steps = [`LOAD ${x}: ACC = ${a}`, `STORE ${y}: cell ${y} now holds ${a} (its old value ${b} is overwritten)`, `ADD ${y}: ACC = ${a} + ${a} = ${ans}`];
  } else {
    prog = `LOAD ${x}, SUB ${y}, STORE ${z}`; ask = `cell ${z}`; ans = a - b; help = `${ld}; SUB n subtracts the value in cell n; STORE n copies the accumulator into cell n.`;
    wr = [[c, undefined], [x - y, 'cs-address-vs-data'], [a + b, undefined], [a - b - c, undefined]];
    steps = [`LOAD ${x}: ACC = ${a}`, `SUB ${y}: ACC = ${a} − ${b} = ${ans}`, `STORE ${z}: cell ${z} now holds ${ans} (its old value ${c} is overwritten)`];
  }
  wr.push([ans + 10, undefined]);
  return mk(r, 'cpu', `Cell ${x} holds ${a}, cell ${y} holds ${b} and cell ${z} holds ${c}. The CPU runs ${prog}. (${help}) What does ${ask} hold at the end?`,
    String(ans), wr.map(([n, m]) => [String(n), m] as [string, string | undefined]), [...steps, `So ${ask} holds ${ans}`],
    'Each number after an instruction is an address. Look up what that cell holds.');
}

function clockItem(r: Rng): Item {
  if (r() < 0.6) {
    const [f, k] = pick(r, [[1, 2], [1, 4], [1, 5], [2, 4], [2, 5], [3, 2], [3, 4], [3, 5], [4, 5], [4, 2]] as [number, number][]);
    const hz = f * 1e9, ans = hz / k;
    return mk(r, 'cpu', `A CPU runs at ${f} GHz, and each instruction takes ${k} clock ticks. How many instructions can it carry out in one second?`, big(ans),
      [[big(ans / 1000), 'cs-clock-prefix'], [big(hz * k), undefined], [big(hz), undefined], [big(ans * 1000), 'cs-clock-prefix']],
      [`${f} GHz means ${big(hz)} ticks every second`, `Each instruction uses ${k} ticks, so divide: ${big(hz)} ÷ ${k}`, `= ${big(ans)} instructions a second`],
      'Giga means a billion. Should you multiply or divide by the ticks per instruction?');
  }
  const f = pick(r, [1, 2, 4, 5, 2.5]);
  const t = +(1 / f).toFixed(3);
  return mk(r, 'cpu', `A CPU’s clock runs at ${f} GHz. How long does one clock tick last?`, `${t} ns`,
    [[`${t} µs`, 'cs-clock-prefix'], [`${t} ms`, 'cs-clock-prefix'], [`${f} ns`, undefined], [`${spaced(Math.round(t * 1000))} ns`, undefined]],
    [`${f} GHz means ${big(f * 1e9)} ticks every second`, `One tick lasts 1 ÷ ${big(f * 1e9)} of a second`, `A billionth of a second is a nanosecond (ns), so one tick is ${t} ns`],
    'Giga means a billion each second, so each tick lasts a fraction of a billionth of a second.');
}

const TICK_SCENES: { tag: Interest; make: (r: Rng) => { s: string; hz: number; per: number; unit: string } }[] = [
  { tag: 'gaming', make: (r) => { const [f, n] = pick(r, [[3000, 60], [3000, 30], [2400, 60], [3600, 120], [2400, 30]]); return { s: `A games console’s CPU runs at ${f / 1000} GHz and the game draws ${n} frames every second. How many clock ticks does the CPU get for each frame?`, hz: f * 1e6, per: n, unit: 'frame' }; } },
  { tag: 'music', make: (r) => { const f = pick(r, [2400, 1200, 3600, 4800]); return { s: `A music app on a ${f / 1000} GHz processor handles 48 000 sound samples every second. How many clock ticks are there for each sample?`, hz: f * 1e6, per: 48000, unit: 'sample' }; } },
  { tag: 'sport', make: (r) => { const [f, n] = pick(r, [[64, 100], [32, 50], [80, 200], [48, 100]]); return { s: `A fitness watch’s chip runs at ${f} MHz and reads the heart-rate sensor ${n} times a second. How many clock ticks are there between readings?`, hz: f * 1e6, per: n, unit: 'reading' }; } },
  { tag: 'travel', make: (r) => { const [f, n] = pick(r, [[1200, 10], [1000, 5], [1500, 10], [2000, 4]]); return { s: `A sat-nav’s processor runs at ${f / 1000} GHz and updates your position ${n} times a second. How many clock ticks are there between updates?`, hz: f * 1e6, per: n, unit: 'update' }; } },
  { tag: 'nature', make: (r) => { const [f, n] = pick(r, [[200, 20], [400, 50], [120, 10], [600, 30]]); return { s: `A wildlife camera’s chip runs at ${f} MHz and takes ${n} photos a second in burst mode. How many clock ticks does it have for each photo?`, hz: f * 1e6, per: n, unit: 'photo' }; } },
  { tag: 'food', make: (r) => { const [f, n] = pick(r, [[16, 50], [8, 20], [48, 60], [24, 40]]); return { s: `A smart oven’s chip runs at ${f} MHz and checks the temperature ${n} times a second. How many clock ticks are there between checks?`, hz: f * 1e6, per: n, unit: 'check' }; } }
];
const TRACE_SCENES: { tag: Interest; s: string; lo: number; hi: number; lo2: number; hi2: number }[] = [
  { tag: 'sport', s: 'A step counter keeps today’s steps so far in cell X (it holds AA) and the steps from your latest walk in cell Y (it holds BB).', lo: 2000, hi: 6000, lo2: 300, hi2: 2500 },
  { tag: 'gaming', s: 'A game keeps your score in cell X (it holds AA) and the bonus you just won in cell Y (it holds BB).', lo: 120, hi: 900, lo2: 15, hi2: 95 },
  { tag: 'music', s: 'A music player keeps a song’s play count in cell X (it holds AA) and the plays since it last synced in cell Y (it holds BB).', lo: 20, hi: 200, lo2: 2, hi2: 9 },
  { tag: 'travel', s: 'A car’s trip computer keeps the distance so far, in km, in cell X (it holds AA) and the latest stretch in cell Y (it holds BB).', lo: 100, hi: 400, lo2: 12, hi2: 90 },
  { tag: 'nature', s: 'A bird survey app keeps the number of robins seen so far in cell X (it holds AA) and the robins from the latest walk in cell Y (it holds BB).', lo: 10, hi: 60, lo2: 2, hi2: 19 },
  { tag: 'food', s: 'A kitchen scale keeps the grams of flour weighed so far in cell X (it holds AA) and the latest scoop in cell Y (it holds BB).', lo: 100, hi: 400, lo2: 21, hi2: 90 }
];

function cpuReal(r: Rng, interests: Interest[]): Item {
  if (r() < 0.5) {
    const t = byInterest(r, TICK_SCENES, interests).make(r);
    const ans = t.hz / t.per;
    return mk(r, 'cpu', t.s, big(ans),
      [[big(ans / 1000), 'cs-clock-prefix'], [big(ans * 1000), 'cs-clock-prefix'], [big(t.hz * t.per), undefined], [big(ans / 10), undefined]],
      [`The clock ticks ${big(t.hz)} times a second`, `Divide by the ${t.unit}s each second: ${big(t.hz)} ÷ ${spaced(t.per)}`, `= ${big(ans)} ticks for each ${t.unit}`],
      'Mega means a million and giga means a billion. Then share the ticks out: multiply or divide?', 'Real world');
  }
  const sc = byInterest(r, TRACE_SCENES, interests);
  const x = int(r, 8, 15), y = int(r, 4, 7);
  let a = 0, b = 0;
  do { a = int(r, sc.lo, sc.hi); b = int(r, sc.lo2, sc.hi2); } while (b === x || b === y);
  const s = sc.s.replace('X', String(x)).replace('Y', String(y)).replace('AA', spaced(a)).replace('BB', spaced(b));
  return mk(r, 'cpu', `${s} The CPU runs LOAD ${x}, ADD ${y}, STORE ${x}. What does cell ${x} hold afterwards?`, spaced(a + b),
    [[String(x + y), 'cs-address-vs-data'], [spaced(a + y), 'cs-address-vs-data'], [spaced(a), undefined], [spaced(b), undefined]],
    [`LOAD ${x}: the accumulator gets the value in cell ${x}, ${spaced(a)}`, `ADD ${y}: add the value in cell ${y}, ${spaced(a)} + ${spaced(b)} = ${spaced(a + b)}`, `STORE ${x}: copy the accumulator back into cell ${x}, which now holds ${spaced(a + b)}`],
    'The numbers after LOAD, ADD and STORE are addresses: look up what those cells hold.', 'Real world');
}

/* ------------------------------------------------------------------ */
/* errors (Tier 5)                                                     */
/* ------------------------------------------------------------------ */

const ones = (s: string) => s.split('').filter((ch) => ch === '1').length;
const nib = (s: string) => (s.length === 8 ? `${s.slice(0, 4)} ${s.slice(4)}` : s);
const randBits = (r: Rng, n: number) => Array.from({ length: n }, () => String(int(r, 0, 1))).join('');
const flipAt = (s: string, i: number) => s.slice(0, i) + (s[i] === '1' ? '0' : '1') + s.slice(i + 1);
const onesTxt = (n: number) => (n === 1 ? '1 one' : `${n} ones`);
const listAnd = (xs: (string | number)[]) => (xs.length < 2 ? String(xs[0]) : `${xs.slice(0, -1).join(', ')} and ${xs[xs.length - 1]}`);

function parityBitItem(r: Rng, lead: string, context?: string): Item {
  let data = randBits(r, 7);
  while (ones(data) < 2 || ones(data) > 6) data = randBits(r, 7);
  const even = r() < 0.65;
  const c = ones(data);
  const fits = (n: number) => (even ? n % 2 : 1 - (n % 2));
  const bit = fits(c);
  const lab = (n: number, b: number) => `${onesTxt(n)}, so the parity bit is ${b}`;
  const kind = even ? 'even' : 'odd';
  return mk(r, 'errors', `${lead}With ${kind} parity, the parity bit makes the total number of 1s, parity bit included, ${kind}. Which is right for the 7-bit data ${data}?`,
    lab(c, bit), [[lab(c, 1 - bit), 'cs-parity-odd-even'], [lab(c - 1, fits(c - 1)), undefined], [lab(c + 1, fits(c + 1)), undefined], [lab(c - 1, 1 - fits(c - 1)), undefined]],
    [`Count the 1s in ${data}: ${c}`, `${cap(kind)} parity needs the total to be ${kind}, and ${c} is ${c % 2 ? 'odd' : 'even'}`, `So the parity bit is ${bit}, and the 8 bits sent are ${nib(data + bit)} with ${c + bit} ones`],
    'Count the 1s first. Then ask: is the count already the right kind, or does it need one more 1?', context);
}

function parityCheckItem(r: Rng, lead: string, context?: string): Item {
  const even = r() < 0.7;
  const w = randBits(r, 8);
  const c = ones(w);
  const ok = even ? c % 2 === 0 : c % 2 === 1;
  const kind = even ? 'even' : 'odd';
  const PASS = 'No error found, though two flipped bits would also pass';
  const FAIL = 'There is an error, but the check cannot tell which bit';
  const SURE = 'No error: the byte is certainly correct';
  const LOC = 'The parity bit is the wrong one, so flip it back';
  const wrongs: [string, string | undefined][] = ok
    ? [[FAIL, 'cs-parity-odd-even'], [SURE, 'cs-check-catches-all'], [LOC, 'cs-parity-locates']]
    : [[PASS, 'cs-parity-odd-even'], [LOC, 'cs-parity-locates'], [SURE, 'cs-parity-odd-even']];
  return mk(r, 'errors', `${lead}Each byte carries 7 data bits and an ${kind} parity bit. The byte ${nib(w)} arrives. What can the receiver conclude?`, ok ? PASS : FAIL, wrongs,
    [`Count the 1s in ${nib(w)}: ${c}`, `${cap(kind)} parity needs an ${kind} count, and ${c} is ${c % 2 ? 'odd' : 'even'}`,
      ok ? 'The check passes. But two flips change the count by an even number, so they would pass too' : 'The check fails, so an odd number of bits flipped. Any of the 8 could be the one: a single parity bit cannot say which'],
    'Count the 1s and compare with the rule. Then ask what a parity bit can and cannot tell you.', context);
}

function distanceItem(r: Rng, lead: string, context?: string): Item {
  const a = randBits(r, 8);
  const d = pick(r, [2, 3, 5, 6]); // not 4: then the matches would also number 4
  const pos = shuffle(r, [0, 1, 2, 3, 4, 5, 6, 7]).slice(0, d);
  let b = a;
  for (const i of pos) b = flipAt(b, i);
  const x = a.split('').map((ch, i) => (ch === b[i] ? '0' : '1')).join('');
  const both1 = a.split('').filter((ch, i) => ch === '1' && b[i] === '1').length;
  return mk(r, 'errors', `${lead}What is the Hamming distance between ${nib(a)} and ${nib(b)}?`, String(d),
    [[String(8 - d), 'cs-hamming-count'], [String(Math.abs(ones(a) - ones(b))), 'cs-hamming-count'], [String(d + 1), undefined], [String(both1), 'cs-hamming-count'], [String(d - 1), undefined], [String(d + 2), undefined]],
    [`Line them up: ${nib(a)} and ${nib(b)}`, `Mark a 1 wherever they differ (that is XOR): ${nib(x)}`, `Count the 1s: the words differ in ${d} places`],
    'Compare the words position by position. What are you counting?', context);
}

function limitsItem(r: Rng, lead: string, d: number, context?: string): Item {
  const det = d - 1, cor = Math.floor((d - 1) / 2);
  const lab = (x: number, y: number) => `Detect up to ${x}, correct up to ${y}`;
  return mk(r, 'errors', `${lead}How many flipped bits can it always detect, and how many can it always correct?`, lab(det, cor),
    [[lab(d, Math.floor(d / 2)), 'cs-distance-limits'], [lab(det, det), 'cs-distance-limits'], [lab(cor, det), 'cs-distance-limits'], [lab(d, d), 'cs-distance-limits']],
    [`The minimum distance is d = ${d}`, `Detect: up to d − 1 = ${det}. Fewer than ${d} flips can never turn one codeword into another`,
      `Correct: up to (d − 1) ÷ 2 = ${(d - 1) / 2}${d % 2 ? '' : `, rounded down to ${cor}`}. Then the damaged word is still closer to the right codeword than to any other`],
    'To fix an error, the damaged word must still be closer to the right codeword than to any other.', context);
}

function majorityItem(r: Rng, lead: string, context?: string): Item {
  const n = pick(r, [3, 4]);
  let sent = randBits(r, n);
  while (ones(sent) === 0 || ones(sent) === n) sent = randBits(r, n);
  let groups = sent.split('').map((ch) => ch.repeat(3));
  const hits = shuffle(r, Array.from({ length: n }, (_, i) => i)).slice(0, int(r, 1, n - 1));
  groups = groups.map((g, i) => (hits.includes(i) ? flipAt(g, int(r, 0, 2)) : g));
  const firsts = groups.map((g) => g[0]).join(''), lasts = groups.map((g) => g[2]).join('');
  const anyOne = groups.map((g) => (g.includes('1') ? '1' : '0')).join(''), allOnes = groups.map((g) => (g === '111' ? '1' : '0')).join('');
  const flipped = sent.split('').map((ch) => (ch === '1' ? '0' : '1')).join('');
  return mk(r, 'errors', `${lead}Each bit is sent three times and the receiver takes a majority vote in each group of three. It receives ${groups.join(' ')}. What was sent?`, sent,
    [['Cannot tell: some groups disagree', 'cs-distance-limits'], [firsts, undefined], [anyOne, undefined], [allOnes, undefined], [lasts, undefined], [flipped, undefined],
      [flipAt(sent, 0), undefined], [flipAt(sent, n - 1), undefined]],
    [...groups.map((g) => `${g}: ${onesTxt(ones(g))} out of 3, so ${ones(g) >= 2 ? 1 : 0}`), `The message was ${sent}`],
    'In each group, which bit is in the majority?', context);
}

const HAM_CHECKS: [number, number[]][] = [[1, [1, 3, 5, 7]], [2, [2, 3, 6, 7]], [4, [4, 5, 6, 7]]];
const HAM_COVER = 'Check 1 covers positions 1, 3, 5, 7; check 2 covers 2, 3, 6, 7; check 4 covers 4, 5, 6, 7.';
const rev3 = (e: number) => ((e & 1) << 2) | (e & 2) | ((e & 4) >> 2);

function hammingItem(r: Rng, lead: string, byWord: boolean, context?: string): Item {
  // Given only pass/fail, use positions that two or more checks cover; from a word, any position.
  const e = byWord ? int(r, 1, 7) : pick(r, [3, 5, 6, 7]);
  const failing = HAM_CHECKS.filter(([k]) => e & k).map(([k]) => k);
  const pos = (n: number) => (n === 0 ? 'None: there is no error' : `Position ${n}`);
  const wrongs: [string, string | undefined][] = [];
  if (failing.length > 1) wrongs.push([`Positions ${listAnd(failing)}`, 'cs-parity-locates']);
  // Running the checks with odd parity instead swaps passes and fails, pointing at 7 − e.
  wrongs.push([pos(Math.max(...failing)), 'cs-parity-locates'], [pos(7 - e), byWord ? 'cs-parity-odd-even' : undefined], [pos(rev3(e)), undefined],
    [pos((e % 7) + 1), undefined], [pos(e > 1 ? e - 1 : 7), undefined]);
  const tail = [`Add the numbers of the failing checks: ${failing.length > 1 ? `${failing.join(' + ')} = ${e}` : e}`, `So position ${e} flipped`];
  if (!byWord) {
    const st = (k: number) => (failing.includes(k) ? 'fails' : 'passes');
    return mk(r, 'errors', `${lead || 'A message is sent using a Hamming (7,4) code. '}Its even parity bits sit at positions 1, 2 and 4. ${HAM_COVER} One bit flips. Check 1 ${st(1)}, check 2 ${st(2)} and check 4 ${st(4)}. Which position flipped?`,
      `Position ${e}`, wrongs, [`Each check covers the positions whose number includes it: 5 = 4 + 1, so position 5 is in checks 4 and 1`, `The failing checks are ${listAnd(failing)}`, ...tail],
      'Every position is a sum of 1, 2 and 4. Which position is covered by exactly the failing checks?', context);
  }
  const d = randBits(r, 4).split('').map(Number); // positions 3, 5, 6, 7
  const w = [0, 0, d[0], 0, d[1], d[2], d[3]];
  w[0] = d[0] ^ d[1] ^ d[3]; w[1] = d[0] ^ d[2] ^ d[3]; w[3] = d[1] ^ d[2] ^ d[3];
  w[e - 1] ^= 1;
  const word = w.join('');
  const lines = HAM_CHECKS.map(([k, ps]) => {
    const bs = ps.map((p) => w[p - 1]);
    const n = bs.filter((b) => b === 1).length;
    return `Check ${k} (positions ${ps.join(', ')}): bits ${bs.join(', ')}, ${onesTxt(n)}, so it ${n % 2 ? 'fails' : 'passes'}`;
  });
  return mk(r, 'errors', `${lead || 'A message is sent using a Hamming (7,4) code. '}Its even parity bits sit at positions 1, 2 and 4. ${HAM_COVER} The word ${word} arrives (positions 1 to 7, left to right) with one bit flipped. Which position is wrong?`,
    `Position ${e}`, wrongs, [...lines, ...tail],
    'Run each check: count the 1s in its four positions. Then add up the numbers of the checks that fail.', context);
}

function checksumItem(r: Rng, lead: string, vals: number[], context?: string): Item {
  const total = vals.reduce((s, v) => s + v, 0);
  const m = total % 256, q = Math.floor(total / 256);
  return mk(r, 'errors', `${lead}The checksum is the total of the bytes mod 256 (the remainder after dividing by 256). What is the checksum of ${listAnd(vals)}?`, String(m),
    [[String(total), 'cs-checksum-no-wrap'], [String(256 - m), undefined], [String(m + q), undefined], [String(m + 16), undefined]],
    [`Add them: ${vals.join(' + ')} = ${total}`, `${total} = ${q} × 256 + ${m}`, `Keep the remainder: the checksum is ${m}`],
    'Add the bytes, then take away 256 as many times as you can.', context);
}

function bytesOver256(r: Rng, n: number): number[] {
  let v = Array.from({ length: n }, () => int(r, 20, 250));
  while (v.reduce((s, x) => s + x, 0) < 300) v = Array.from({ length: n }, () => int(r, 20, 250));
  return v;
}

const ERR_SCENES: { tag: Interest; make: (r: Rng) => Item }[] = [
  { tag: 'sport', make: (r) => parityBitItem(r, 'A race timing chip sends each runner’s lap count as 7 data bits plus a parity bit. ', 'Real world') },
  { tag: 'sport', make: (r) => checksumItem(r, `A smartwatch sends four heart-rate readings in one message, with a one-byte checksum. `, [int(r, 95, 180), int(r, 95, 180), int(r, 95, 180), int(r, 95, 180)], 'Real world') },
  { tag: 'travel', make: (r) => parityCheckItem(r, 'A train’s door sensors send 8-bit status messages to the driver’s cab. ', 'Real world') },
  { tag: 'travel', make: (r) => hammingItem(r, 'A railway signal sends its data using a Hamming (7,4) code. ', true, 'Real world') },
  { tag: 'gaming', make: (r) => checksumItem(r, 'An online game sends each move as a short packet of bytes with a checksum. ', bytesOver256(r, 4), 'Real world') },
  { tag: 'gaming', make: (r) => { const d = pick(r, [3, 4, 5]); return limitsItem(r, `A game saves its levels using a code in which any two codewords differ in at least ${d} bits. `, d, 'Real world'); } },
  { tag: 'music', make: (r) => distanceItem(r, 'A wireless speaker’s remote sends 8-bit codes for play and skip. How many bit flips would turn one into the other? ', 'Real world') },
  { tag: 'music', make: (r) => { const d = pick(r, [4, 5, 6]); return limitsItem(r, `A music streaming app protects its audio with a code whose minimum Hamming distance is ${d}. `, d, 'Real world'); } },
  { tag: 'nature', make: (r) => majorityItem(r, 'A space probe far from Earth sends its readings with a repetition code. ', 'Real world') },
  { tag: 'nature', make: (r) => parityCheckItem(r, 'A weather buoy at sea radios its readings one byte at a time. ', 'Real world') },
  { tag: 'food', make: (r) => hammingItem(r, 'A kitchen thermometer sends its readings by radio using a Hamming (7,4) code. ', false, 'Real world') },
  { tag: 'food', make: (r) => majorityItem(r, 'A smart fridge sends its door alarm signal over a noisy wire. ', 'Real world') }
];

/* ------------------------------------------------------------------ */
/* Generators                                                          */
/* ------------------------------------------------------------------ */

export const GEN_LOGIC: Record<string, Gen> = {
  logic: {
    gen(r) {
      const t = r();
      if (t < 0.35) {
        const e = pick(r, LOGIC_COLS);
        return columnItem(r, 'logic', e, `What is the output column of the truth table for ${show(e)}, with rows ${ROWS_TXT}?`, LOGIC_SLIPS, [], logicNudge(e));
      }
      if (t < 0.65) {
        let best: { env: Env; P: Ex; Q: Ex } | null = null;
        for (let i = 0; i < 12; i++) {
          const [P, Q] = shuffle(r, LOGIC_PQ).slice(0, 2);
          const env: Env = { A: int(r, 0, 1) as Bit, B: int(r, 0, 1) as Bit, C: int(r, 0, 1) as Bit };
          if (!best || pairSlips(env, P, Q, LOGIC_SLIPS) > pairSlips(best.env, best.P, best.Q, LOGIC_SLIPS)) best = { env, P, Q };
          if (pairSlips(env, P, Q, LOGIC_SLIPS) >= 2) break;
        }
        const { env, P, Q } = best!;
        return pairItem(r, 'logic', env, P, Q, LOGIC_SLIPS, `A = ${env.A}, B = ${env.B} and C = ${env.C}. Work out P = ${show(P)} and Q = ${show(Q)}.`,
          'Put the values in, do any NOT and brackets first, then the AND or OR. Remember 1 OR 1 = 1.');
      }
      if (t < 0.9) {
        const e = pick(r, LOGIC_COLS);
        return onlyRowItem(r, 'logic', e, LOGIC_SLIPS, logicNudge(e));
      }
      const n = pick(r, [3, 4, 5]);
      const thing = pick(r, ['a logic circuit', 'an alarm with that many sensors', 'a rule with that many conditions']);
      return mk(r, 'logic', `A truth table for ${thing} with ${n} inputs lists every possible combination of the inputs. How many rows does it have?`, String(2 ** n),
        [[String(2 * n), 'cs-truth-table-rows'], [String(n), 'cs-truth-table-rows'], [String(n * n), undefined], [String(2 ** (n + 1)), undefined], [String(2 ** (n - 1)), undefined]],
        ['Each input can be 0 or 1: two choices', `Each new input doubles the number of combinations: ${Array.from({ length: n }, () => '2').join(' × ')}`, `= ${2 ** n} rows`],
        'Start small: 1 input gives 2 rows, 2 inputs give 4. What happens when you add one more input?');
    },
    real: logicReal
  },
  gates: {
    gen(r) {
      const t = r();
      if (t < 0.15) {
        const g = pick(r, ['XOR', 'NAND', 'NOR', 'XOR', 'NAND', 'NOR', 'AND', 'OR'] as Op[]);
        const e = G(A, g, Bv);
        return columnItem(r, 'gates', e, `What is the output column of ${aGate(g)} for ${ROWS_TXT}?`, GATE_SLIPS, [`${cap(aGate(g))} is ${GATE_DESC[g]}`],
          g === 'XOR' ? 'XOR asks "are the inputs different?"' : 'NAND and NOR: work out AND or OR first, then flip.');
      }
      if (t < 0.25) {
        const g = pick(r, GATES);
        const shown = col(G(A, g, Bv));
        const wrongs: [string, string | undefined][] = GATES.filter((h) => h !== g).map((h) => {
          const s = (['xoror', 'bubble', 'swap', 'excl'] as Slip[]).find((sl) => col(G(A, h, Bv), sl) === shown);
          return [h, s ? SLIP_MISC[s] : undefined] as [string, string | undefined];
        }).sort((p, q) => (q[1] ? 1 : 0) - (p[1] ? 1 : 0));
        return mk(r, 'gates', `A gate gives the output column ${shown} for ${ROWS_TXT}. Which gate is it?`, g, wrongs,
          [`Look at the last row, A = 1 and B = 1: the output is ${shown.slice(-1)}`, `Look at the first row, A = 0 and B = 0: the output is ${shown[0]}`, `${g} is ${GATE_DESC[g]}, which matches all four rows`],
          'Check the rows where both inputs are the same (0, 0 and 1, 1) first: they tell the gates apart.');
      }
      if (t < 0.45) {
        const e = pick(r, CIRCUITS);
        return columnItem(r, 'gates', e, `A circuit works out Q = ${show(e)}. What is the output column for ${ROWS_TXT}?`, GATE_SLIPS, [],
          'Work out the gates in brackets first, then feed their outputs into the last gate. NAND and NOR flip the AND or OR answer.');
      }
      if (t < 0.65) {
        let best: { env: Env; P: Ex; Q: Ex } | null = null;
        for (let i = 0; i < 12; i++) {
          const [P, Q] = pick(r, CIRCUIT_PQ);
          const env: Env = { A: int(r, 0, 1) as Bit, B: int(r, 0, 1) as Bit, C: int(r, 0, 1) as Bit };
          if (!best || pairSlips(env, P, Q, GATE_SLIPS) > pairSlips(best.env, best.P, best.Q, GATE_SLIPS)) best = { env, P, Q };
          if (pairSlips(env, P, Q, GATE_SLIPS) >= 1) break;
        }
        const { env, P, Q } = best!;
        return pairItem(r, 'gates', env, P, Q, GATE_SLIPS,
          `In a circuit, P = ${show(P)} and the output Q = ${show(Q)}. The inputs are A = ${env.A}, B = ${env.B} and C = ${env.C}. What are P and Q?`,
          `Work out P first, then use its value in the gate that makes Q. ${/XOR/.test(show(P) + show(Q)) ? 'XOR is 1 only when its inputs differ.' : 'NAND and NOR flip the AND or OR answer.'}`);
      }
      if (t < 0.85) {
        const d = pick(r, DEMORGAN);
        const q = show(d.q);
        const prompt = r() < 0.5 ? `Which expression always gives the same output as ${q}?` : `Using De Morgan’s laws, ${q} is equal to which of these?`;
        return mk(r, 'gates', prompt, show(d.a), d.w.map(([e, m]) => [show(e), m] as [string, string | undefined]),
          ['De Morgan: NOT (A AND B) = NOT A OR NOT B, and NOT (A OR B) = NOT A AND NOT B. Flip each part and swap AND with OR',
            `Check with a truth table. ${q}: ${col(d.q)}`, `${show(d.a)}: ${col(d.a)}`, 'The columns match, so they are equal'],
          'When a NOT moves in or out of brackets, two things change: each part flips, and AND and OR swap.');
      }
      return identItem(r);
    },
    real: gatesReal
  },
  cpu: {
    gen(r) {
      const t = r();
      if (t < 0.3) return adderItem(r);
      if (t < 0.5) return registerItem(r);
      if (t < 0.65) return cycleItem(r);
      if (t < 0.88) return traceItem(r);
      return clockItem(r);
    },
    real: cpuReal
  },
  errors: {
    gen(r) {
      const t = r();
      if (t < 0.14) return parityBitItem(r, '');
      if (t < 0.3) return parityCheckItem(r, '');
      if (t < 0.46) return distanceItem(r, '');
      if (t < 0.6) {
        if (r() < 0.6) { const d = int(r, 2, 7); return limitsItem(r, `In a code, any two codewords differ in at least ${d} bits: its minimum Hamming distance is ${d}. `, d); }
        const n = pick(r, [3, 5]);
        return limitsItem(r, `A repetition code sends every bit ${n} times, so 0 becomes ${'0'.repeat(n)} and 1 becomes ${'1'.repeat(n)}. `, n);
      }
      if (t < 0.7) return majorityItem(r, '');
      if (t < 0.86) return hammingItem(r, '', r() < 0.6);
      return checksumItem(r, '', bytesOver256(r, pick(r, [3, 4])));
    },
    real(r, interests) {
      return byInterest(r, ERR_SCENES, interests).make(r);
    }
  }
};

/* ------------------------------------------------------------------ */
/* Learn pages                                                         */
/* ------------------------------------------------------------------ */

export const LESSONS_LOGIC: Record<string, LessonContent> = {
  logic: {
    big: 'In logic every statement is either true or false, written 1 or 0. **AND** is 1 only when both inputs are 1, **OR** is 1 when at least one input is 1, and **NOT** flips 1 to 0 and 0 to 1. A truth table shows the output for every possible input.',
    visual: { kind: 'gate', gate: 'OR' },
    sections: [
      { title: 'True or false, 1 or 0', body: [
        'A **statement** in logic is either true or false: "it is raining", "the door is open". Computers store true as **1** and false as **0**, the same bits that make up binary numbers. We name the inputs with letters, such as A and B.'
      ] },
      { title: 'AND, OR and NOT', body: [
        '**A AND B** is 1 only when A is 1 and B is 1. A bonus level that needs the key AND three stars stays locked if you only have one of them.',
        '**A OR B** is 1 when A is 1, or B is 1, or both. The diagram shows OR’s truth table: only the row where both inputs are 0 gives 0. "One or the other but not both" is a different operation, XOR, which you meet with logic gates.',
        '**NOT A** flips A: NOT 1 = 0 and NOT 0 = 1. NOT applies only to what comes straight after it, so `NOT A AND B` means `(NOT A) AND B`. To flip a whole expression, use brackets: `NOT (A AND B)`.'
      ] },
      { title: 'Truth tables', body: [
        'A **truth table** lists every combination of inputs, one per row, with the output for each. Two inputs give 4 rows, usually in the order 00, 01, 10, 11. Each extra input doubles the rows: 3 inputs need 8, and n inputs need `2ⁿ`.',
        'For a longer expression, work out each NOT first, then any brackets, then the last AND or OR. In the Explore step you switch A and B on and off, fill in the AND table yourself and predict two new gates.'
      ] }
    ],
    example: {
      question: 'Make the truth table for `A AND NOT B`.',
      steps: [
        'NOT applies only to B, so first work out NOT B by flipping each value of B.',
        'A = 0, B = 0: NOT B = 1, and `0 AND 1 = 0`.',
        'A = 0, B = 1: NOT B = 0, and `0 AND 0 = 0`.',
        'A = 1, B = 0: NOT B = 1, and `1 AND 1 = 1`.',
        'A = 1, B = 1: NOT B = 0, and `1 AND 0 = 0`.'
      ],
      answer: 'The output column is 0, 0, 1, 0: it is 1 only when A = 1 and B = 0.'
    },
    watch: [
      { mistake: 'Saying 1 OR 1 = 0, as if OR meant "one or the other but not both".', fix: 'OR is 1 when at least one input is 1, so 1 OR 1 = 1. "Not both" is XOR.', misc: 'cs-or-exclusive' },
      { mistake: 'Mixing up AND and OR, for example saying 1 AND 0 = 1.', fix: 'AND is strict: it needs every input to be 1. OR is generous: one 1 is enough.', misc: 'cs-and-or-swap' },
      { mistake: 'Reading `NOT A AND B` as `NOT (A AND B)`.', fix: 'NOT flips only the very next thing. Without brackets it flips just A.', misc: 'cs-not-scope' }
    ],
    words: [
      ['Statement', 'A sentence that is either true (1) or false (0).'],
      ['AND', '1 only when both inputs are 1.'],
      ['OR', '1 when at least one input is 1, including when both are.'],
      ['NOT', 'Flips a value: 1 becomes 0 and 0 becomes 1.'],
      ['Truth table', 'A table of every input combination and the output for each.']
    ],
    think: 'A music search for songs that are "pop AND rock" and another for "pop OR rock": which finds more songs, and could they ever find exactly the same ones?'
  },

  gates: {
    big: 'A **logic gate** is a tiny circuit that does one logic operation on electric signals: a high voltage means 1 and a low one means 0. Wiring the output of one gate into the input of another builds circuits that compare, decide and add.',
    visual: { kind: 'gate', gate: 'NAND' },
    sections: [
      { title: 'Three more gates', body: [
        'Besides AND, OR and NOT there are three more common gates. **XOR** (exclusive OR, written `A ⊕ B`) is 1 when the inputs are different: `0 XOR 1 = 1`, but `1 XOR 1 = 0`. It answers the question "exactly one?"',
        '**NAND** means NOT AND: work out AND, then flip it, so it is 0 only when both inputs are 1. **NOR** means NOT OR: it is 1 only when both inputs are 0. On a gate symbol the small circle, called a bubble, is the NOT: the diagram shows NAND as an AND shape with a bubble.'
      ] },
      { title: 'Combining gates', body: [
        'In a circuit, follow the signals from the inputs towards the output. Give each inside wire a name, such as P, work out its value first, then feed it into the next gate. A truth table gets one column for each wire.',
        'In the Explore step you toggle A and B and watch each gate respond, then test a mystery box to find out which gate is hiding inside. Predict each output before you click.'
      ] },
      { title: 'De Morgan’s laws', body: [
        'Two rules let you move a NOT into brackets: `NOT (A AND B) = NOT A OR NOT B` and `NOT (A OR B) = NOT A AND NOT B`. Flip each part **and** swap AND with OR.',
        'In words: "not (hot and sunny)" is true unless it is both hot and sunny, which is exactly "not hot, or not sunny". So a NAND gate is the same as NOT A OR NOT B, and a NOR gate is the same as NOT A AND NOT B.'
      ] },
      { title: 'One gate builds them all', body: [
        'Join both inputs of a NAND gate to A and you get NOT A. Put that after another NAND and you have AND. A few more make OR and XOR, so a chip could be built from NAND gates alone. The Computer science class in the Classes tab shows how gates are made from transistors.'
      ] }
    ],
    example: {
      question: 'Find the truth table of `Q = (A NAND B) AND (A OR B)`.',
      steps: [
        'Name the inside wires: `P = A NAND B` and `R = A OR B`. Then `Q = P AND R`.',
        'Column P (NAND) for rows 00, 01, 10, 11: 1, 1, 1, 0.',
        'Column R (OR): 0, 1, 1, 1.',
        'Q = P AND R, row by row: `1 AND 0 = 0`, `1 AND 1 = 1`, `1 AND 1 = 1`, `0 AND 1 = 0`.'
      ],
      answer: 'Q is 0, 1, 1, 0: the same as A XOR B. Three gates have built an XOR.'
    },
    watch: [
      { mistake: 'Saying 1 XOR 1 = 1, as if XOR were OR.', fix: 'XOR is 1 only when the inputs are different. Two 1s are the same, so 1 XOR 1 = 0.', misc: 'cs-xor-as-or' },
      { mistake: 'Treating NAND like AND (or NOR like OR) by ignoring the bubble.', fix: 'The N is a NOT: work out AND or OR, then flip every answer.', misc: 'cs-bubble-ignored' },
      { mistake: 'Writing NOT (A AND B) = NOT A AND NOT B.', fix: 'De Morgan swaps the operation too: NOT (A AND B) = NOT A OR NOT B.', misc: 'cs-de-morgan-keep' }
    ],
    words: [
      ['Logic gate', 'A tiny circuit that does one logic operation on 1s and 0s.'],
      ['XOR', 'Exclusive OR: 1 when the two inputs are different.'],
      ['NAND and NOR', 'NOT AND and NOT OR: the AND or OR answer, flipped.'],
      ['De Morgan’s laws', 'NOT (A AND B) = NOT A OR NOT B, and NOT (A OR B) = NOT A AND NOT B.']
    ],
    think: 'A staircase light has a switch at the bottom and one at the top, and flipping either switch always changes the light. Which gate behaves like this, and why?'
  },

  cpu: {
    big: 'A CPU (central processing unit) is built from logic gates. Adders made of XOR and AND gates do the arithmetic, **registers** hold the few values in use, and the control unit repeats the **fetch–decode–execute cycle** billions of times a second.',
    visual: { kind: 'gate', gate: 'XOR' },
    sections: [
      { title: 'Adding with gates', body: [
        'Adding two bits gives a **sum** bit and a **carry** bit: 1 + 1 = 10 in binary, so the sum is 0 and the carry is 1. A **half adder** makes them with two gates: `sum = A XOR B` and `carry = A AND B`. The XOR table in the diagram is exactly the sum column.',
        'A **full adder** also takes in the carry from the column to its right, so it adds three bits. It is two half adders and an OR gate. Line up 8 full adders, each passing its carry to the left, and you can add two 8-bit numbers.'
      ] },
      { title: 'Memory and registers', body: [
        'Memory is a long row of numbered cells. The number of a cell is its **address**; what is inside it is the **data**. Keep these apart: cell 6 might hold 25.',
        '**Registers** are tiny stores inside the CPU. The **program counter (PC)** holds the address of the next instruction. The **MAR** holds an address to read or write, the **MDR** holds the data going to or from memory, the **CIR** holds the current instruction, and the **accumulator** holds the latest result from the **ALU**.'
      ] },
      { title: 'Fetch, decode, execute', body: [
        '**Fetch**: the PC’s address is copied to the MAR, the instruction stored there arrives in the MDR and is copied to the CIR, and the PC goes up by 1. **Decode**: the control unit splits the instruction into an **opcode** (what to do) and an **operand** (often an address). **Execute**: it is carried out, for example by the ALU.',
        'A clock keeps every step in time: at 3 GHz it ticks 3 billion times a second. The Computer science class in the Classes tab lets you program a tiny CPU yourself.'
      ] }
    ],
    example: {
      question: 'Cell 5 holds 12 and cell 6 holds 30. The CPU runs `LOAD 5`, `ADD 6`, `STORE 7`. What ends up in cell 7?',
      steps: [
        '`LOAD 5` copies the data in cell 5 into the accumulator: ACC = 12. (Not 5: 5 is the address.)',
        '`ADD 6` adds the data in cell 6: ACC = 12 + 30 = 42.',
        '`STORE 7` copies the accumulator into cell 7.',
        'Each instruction went through fetch, decode and execute, and the PC went up by 1 each time.'
      ],
      answer: 'Cell 7 holds 42.'
    },
    watch: [
      { mistake: 'Swapping sum and carry, so that carry = A XOR B.', fix: 'The carry is 1 only when both bits are 1 (1 + 1 = 10): that is AND. The sum bit is XOR.', misc: 'cs-adder-sum-carry-swap' },
      { mistake: 'Treating an address as a value: thinking `LOAD 5` puts 5 in the accumulator.', fix: 'The operand 5 says where to look. LOAD copies whatever cell 5 holds.', misc: 'cs-address-vs-data' },
      { mistake: 'Thinking the PC holds the instruction being carried out.', fix: 'The PC holds an address: where the next instruction is. The instruction itself goes into the CIR.', misc: 'cs-register-roles' }
    ],
    words: [
      ['ALU', 'Arithmetic logic unit: the part of the CPU that adds, subtracts and compares.'],
      ['Register', 'A tiny, very fast store inside the CPU.'],
      ['Program counter', 'The register that holds the address of the next instruction.'],
      ['Opcode', 'The part of an instruction that says what to do; the operand says what to do it with.'],
      ['Clock speed', 'How many times a second the CPU’s clock ticks: 3 GHz is 3 billion.']
    ],
    think: 'Each full adder has to wait for the carry from the column to its right. Why might a 64-bit adder built as a chain of full adders give its answer later than an 8-bit one?'
  },

  errors: {
    big: 'Bits can flip when data is sent or stored. Adding a few extra **check bits** lets the receiver notice that something went wrong and, with clever enough checks, work out which bit flipped and put it right.',
    sections: [
      { title: 'Parity bits', body: [
        'With **even parity** the sender adds one bit so that the total number of 1s is even. Data 1011011 has five 1s, so the parity bit is 1. If one bit flips on the way, the count turns odd and the receiver knows there is an error. Odd parity works the same way with an odd total.',
        'A parity bit cannot say **which** bit flipped. And if two bits flip, the count is even again, so the error slips through.'
      ] },
      { title: 'Checksums', body: [
        'A **checksum** adds up the bytes of a message and keeps the remainder after dividing by 256, so it fits in one byte. The receiver repeats the sum; a mismatch means damage. Some errors still hide: swapping two bytes leaves the total the same.'
      ] },
      { title: 'Hamming distance', body: [
        'The **Hamming distance** between two words of the same length is the number of positions where they differ: 1011 and 1110 differ in 2 places. If every two codewords differ in at least d places, the code can **detect** up to d − 1 flips and **correct** up to (d − 1) ÷ 2, rounded down.',
        'Sending each bit three times (000 or 111) gives d = 3, so a single flip, such as 010, is fixed by a majority vote.'
      ] },
      { title: 'Hamming codes', body: [
        'A **Hamming (7,4) code** sends 4 data bits with 3 parity bits at positions 1, 2 and 4. Check 1 covers positions 1, 3, 5, 7; check 2 covers 2, 3, 6, 7; check 4 covers 4, 5, 6, 7. Add the numbers of the checks that fail to get the position of the flipped bit. The Computer science class in the Classes tab goes further.'
      ] }
    ],
    example: {
      question: 'A Hamming (7,4) word with even parity arrives as 0110111, with one bit flipped. Which bit is wrong?',
      steps: [
        'Check 1 (positions 1, 3, 5, 7): bits 0, 1, 1, 1. Three 1s is odd, so it fails.',
        'Check 2 (positions 2, 3, 6, 7): bits 1, 1, 1, 1. Four 1s is even, so it passes.',
        'Check 4 (positions 4, 5, 6, 7): bits 0, 1, 1, 1. Odd, so it fails.',
        'Add the failing checks: `1 + 4 = 5`. Flip position 5 back to get 0110011.'
      ],
      answer: 'Position 5 flipped; the corrected word is 0110011.'
    },
    watch: [
      { mistake: 'Thinking a failed parity check shows which bit is wrong.', fix: 'One parity bit only says that an odd number of bits flipped somewhere. Finding the bit needs several overlapping checks, as in a Hamming code.', misc: 'cs-parity-locates' },
      { mistake: 'Thinking a passed check means the data is certainly right.', fix: 'Every check has blind spots: two flips fool a parity bit, and swapped bytes fool a sum checksum.', misc: 'cs-check-catches-all' },
      { mistake: 'Saying a code with minimum distance 3 can correct 3 errors.', fix: 'Distance d detects up to d − 1 flips but corrects only (d − 1) ÷ 2, rounded down: 1 for d = 3.', misc: 'cs-distance-limits' }
    ],
    words: [
      ['Parity bit', 'An extra bit that makes the number of 1s even (or odd).'],
      ['Checksum', 'A number worked out from the data and sent with it, so the receiver can check it again.'],
      ['Hamming distance', 'The number of positions where two words of the same length differ.'],
      ['Error-correcting code', 'A code with enough check bits to find and fix flipped bits, not just notice them.']
    ],
    think: 'Sending every bit three times lets you fix any single flip in a group. Why don’t Wi-Fi and QR codes simply do that?'
  }
};
