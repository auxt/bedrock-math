import type { Interest, Item } from '../../engine/types';
import type { Misconception } from '../concepts';
import type { LessonContent } from '../lessons/types';
import { byInterest, int, mk, pick, sup, type Gen, type Rng } from '../gen-utils';

// Computing on the map: Bits and binary, bytes and hex, binary arithmetic.
// Concepts: bits, bytes, binarith.

export const MISC_DATA: Record<string, Misconception> = {
  // bits
  'cs-binary-as-decimal': { name: 'Reading binary as an ordinary number',
    student: '1011 in binary is not one thousand and eleven. Its places are worth 8, 4, 2 and 1, so it is 8 + 2 + 1 = 11.',
    parent: 'reads a binary number as if it were an ordinary decimal number (1011 as one thousand and eleven)' },
  'cs-count-ones': { name: 'Counting the 1s',
    student: 'Each 1 is worth its place value, not just 1. Add up the place values that have a 1 under them.',
    parent: 'counts how many 1s a binary number has instead of adding up their place values' },
  'cs-bits-reversed': { name: 'Reading bits from the wrong end',
    student: 'The rightmost bit is worth 1, just like the ones place in ordinary numbers. Values double as you move left.',
    parent: 'starts the binary place values at the left-hand end instead of the right' },
  'cs-drop-zeros': { name: 'Leaving out the 0s',
    student: 'A 0 holds its place open, like the 0 in 405. Without it, every bit to its left slides down a place and is worth half as much.',
    parent: 'leaves out the zeros when writing a number in binary' },
  'cs-patterns-double': { name: 'Adding 2 for each bit instead of doubling',
    student: 'Each extra bit doubles the number of patterns: 2, 4, 8, 16, … So 8 bits give 256 patterns, not 2 × 8 = 16.',
    parent: 'thinks n bits give 2 × n patterns instead of 2 × 2 × … × 2 (2ⁿ)' },
  'cs-largest-vs-count': { name: 'Mixing up how many values and the largest value',
    student: 'Counting starts at 0, so 8 bits give 256 values: 0 up to 255. The largest is one less than how many there are.',
    parent: 'mixes up the number of values bits can store with the largest value (for example 256 and 255 for a byte)' },

  // bytes
  'cs-hex-as-decimal': { name: 'Using tens in hex',
    student: 'In hex the left place counts sixteens, not tens: 3C is 3 × 16 + 12 = 60.',
    parent: 'treats the places of a hex number as tens and ones instead of sixteens and ones' },
  'cs-hex-letters': { name: 'Hex letters one out',
    student: 'Count on from 9: A = 10, B = 11, C = 12, D = 13, E = 14, F = 15.',
    parent: 'gets the values of the hex digits A to F wrong by one (for example A = 11)' },
  'cs-hex-concat': { name: 'Writing 12 instead of C',
    student: 'Each hex place holds one digit. 12 sixteens and 8 ones is written C8, not 128.',
    parent: 'writes two-digit numbers such as 12 inside a hex number instead of the letter' },
  'cs-hex-reversed': { name: 'Hex digits the wrong way round',
    student: 'The left hex digit counts sixteens and comes from the left four bits; the right digit counts ones.',
    parent: 'puts the two hex digits, or the two halves of a byte, in the wrong order' },
  'cs-bits-bytes': { name: 'Mixing up bits and bytes',
    student: 'One byte is 8 bits. Bytes to bits: multiply by 8. Bits to bytes: divide by 8.',
    parent: 'mixes up bits and bytes, dividing by 8 where it should multiply or the other way round' },
  'cs-ascii-count': { name: 'Miscounting letter codes',
    student: 'A has the code 65 itself. G is 6 letters after A, so its code is 65 + 6 = 71.',
    parent: 'miscounts text codes, for example using the letter’s place in the alphabet or counting one too many' },

  // binarith
  'cs-forget-carry': { name: 'Forgetting the carry',
    student: '1 + 1 = 10 in binary: write the 0 and carry the 1 into the next column on the left.',
    parent: 'drops the carry when adding binary numbers' },
  'cs-overflow-wrap': { name: 'Forgetting that numbers wrap round',
    student: 'A register keeps only its bits. Past the largest value it wraps round to 0, like a clock: in 8 bits, 250 + 10 gives 4.',
    parent: 'forgets that a fixed number of bits overflows and wraps round (ignores it, or expects it to stop at the largest value)' },
  'cs-sign-magnitude': { name: 'Just switching on the sign bit',
    student: 'In two’s complement the leftmost bit is worth −128, not a plain minus sign. To make −20, flip every bit of 20 and add 1.',
    parent: 'makes a binary number negative by only switching the leftmost bit to 1' },
  'cs-invert-only': { name: 'Forgetting the + 1',
    student: 'To make a number negative in two’s complement, flip every bit and then add 1: both steps, in that order.',
    parent: 'flips the bits to make a two’s complement negative but forgets to add 1 (or adds it before flipping)' },
  'cs-twos-unsigned': { name: 'Reading a negative as a big positive',
    student: 'In two’s complement a leading 1 means the number is negative: the leftmost place of a byte is worth −128.',
    parent: 'reads a two’s complement negative number as a large positive number' },
  'cs-shift-effect': { name: 'Mixing up what a shift does',
    student: 'Each place left doubles the number, so k places multiply by 2ᵏ. Each place right halves it, and the bit that falls off is lost.',
    parent: 'gets the effect of a binary shift wrong (wrong direction, × 10 per place, or keeping a half)' }
};

// ---------- small helpers ----------

/** A whole number in UK style with a real minus sign: 65 536, −20 */
const num = (n: number): string => {
  const a = Math.abs(n);
  const s = a >= 10000 ? String(a).replace(/\B(?=(\d{3})+(?!\d))/g, ' ') : String(a);
  return n < 0 ? `−${s}` : s;
};
/** Any number, decimals allowed: 53.5, −20 */
const dec = (n: number): string => (Number.isInteger(n) ? num(n) : String(+n.toFixed(3)).replace('-', '−'));
const bin = (n: number, w = 1): string => n.toString(2).padStart(w, '0');
/** 8 bits split into two nibbles: 0010 1101 */
const byte = (n: number): string => {
  const s = bin(n & 255, 8);
  return `${s.slice(0, 4)} ${s.slice(4)}`;
};
const HEX = '0123456789ABCDEF';
const hex2 = (n: number): string => HEX[(n >> 4) & 15] + HEX[n & 15];
/** Place values for w bits, from the left: 16, 8, 4, 2, 1 */
const places = (w: number): number[] => Array.from({ length: w }, (_, i) => 2 ** (w - 1 - i));
const andList = (xs: (string | number)[]): string =>
  xs.length <= 1 ? String(xs[0] ?? '') : `${xs.slice(0, -1).join(', ')} and ${xs[xs.length - 1]}`;
const rev4 = (n: number): number => parseInt(bin(n, 4).split('').reverse().join(''), 2);
/** Hex digit value misread as one too many (A = 11); only digits A to F change */
const off1 = (d: number): number => (d >= 10 ? d + 1 : d);
const COLS = ['1s', '2s', '4s', '8s', '16s', '32s', '64s', '128s'];
type Wrong = [string, string | undefined];
type Scene = { tag: Interest; make: (r: Rng) => Item };
const REAL = 'Real world';

// ---------- bits ----------

/** Binary to decimal: bits may contain one space between nibbles */
function readBinary(r: Rng, bits: string, prompt: string, u: (s: string) => string = (s) => s, context?: string): Item {
  const raw = bits.replace(/ /g, '');
  const w = raw.length;
  const v = parseInt(raw, 2);
  const pv = places(w);
  const ones = pv.filter((_, i) => raw[i] === '1');
  const zeros = pv.filter((_, i) => raw[i] === '0');
  const reversed = parseInt(raw.split('').reverse().join(''), 2);
  const wrongs: Wrong[] = [
    [u(String(Number(raw))), 'cs-binary-as-decimal'],
    [u(String(ones.length)), 'cs-count-ones'],
    [u(String(reversed)), 'cs-bits-reversed'],
    [u(String(zeros.length ? v + zeros[zeros.length - 1] : v - 1)), undefined],
    [u(String(v * 2)), undefined]
  ];
  return mk(r, 'bits', prompt, u(String(v)), wrongs,
    [`Write the place values above the bits, from the left: ${pv.join(', ')}`,
      `The 1s sit under ${andList(ones)}${zeros.length ? '; the 0s add nothing' : ''}`,
      ones.length > 1 ? `Add them: ${ones.join(' + ')} = ${v}` : `So the value is ${v}`],
    'Start with 1 on the right and double as you move left. Then add the places that have a 1.', context);
}

function writeBinary(r: Rng, v: number, prompt: string, context?: string): Item {
  const b = bin(v);
  const pv = places(b.length);
  const ones = pv.filter((_, i) => b[i] === '1');
  const zeros = pv.filter((_, i) => b[i] === '0');
  const wrongs: Wrong[] = [
    [b.split('').reverse().join(''), 'cs-bits-reversed'],
    [b.replace(/0/g, ''), 'cs-drop-zeros'],
    [bin(v + 1), undefined],
    [bin(v - 1), undefined],
    [bin(v * 2), undefined]
  ];
  return mk(r, 'bits', prompt, b, wrongs,
    [`The place values that fit are ${pv.join(', ')} (${2 * pv[0]} is too big)`,
      ones.length > 1 ? `${v} = ${ones.join(' + ')}` : `${v} is exactly ${v}`,
      zeros.length ? `Put a 1 under ${andList(ones)}, and a 0 under ${andList(zeros)}: ${b}` : `Put a 1 under every place: ${b}`],
    'Find the biggest place value that fits, take it away, and carry on with what is left.', context);
}

function patterns(r: Rng, n: number, prompt: string, u: (s: string) => string = (s) => s, context?: string): Item {
  const c = 2 ** n;
  const doubling = Array.from({ length: n }, (_, i) => 2 ** (i + 1));
  return mk(r, 'bits', prompt, u(num(c)),
    [[u(num(2 * n)), 'cs-patterns-double'], [u(num(c - 1)), 'cs-largest-vs-count'], [u(num(n * n)), undefined], [u(num(2 * c)), undefined], [u(num(c / 2)), undefined]],
    ['1 bit gives 2 patterns (0 and 1). Each extra bit doubles that, because every old pattern can end in 0 or in 1',
      `Keep doubling, once for each bit: ${doubling.join(' → ')}`,
      `${n} bits: 2${sup(n)} = ${num(c)} patterns`],
    'Start with 1 bit (2 patterns). What happens each time you add one more bit?', context);
}

function largest(r: Rng, n: number, prompt: string, id = 'bits', context?: string): Item {
  const c = 2 ** n;
  return mk(r, id, prompt, num(c - 1),
    [[num(c), 'cs-largest-vs-count'], [n <= 8 ? '1'.repeat(n) : num(c / 2), n <= 8 ? 'cs-binary-as-decimal' : undefined], [String(n), 'cs-count-ones'], [num(c / 2), undefined], [num(c / 2 - 1), undefined]],
    [`The largest has every bit set to 1: ${n <= 8 ? '1'.repeat(n) : `${n} ones`}`,
      `${n} bits give 2${sup(n)} = ${num(c)} values, counting from 0`,
      `So the largest is ${num(c)} − 1 = ${num(c - 1)}`],
    'Counting starts at 0. How many values are there, and which is the last one?', context);
}

const GEN_BITS: Gen = {
  gen(r) {
    const t = r();
    if (t < 0.4) {
      const n = pick(r, [4, 5, 5, 6, 6, 8]);
      const v = n === 8 ? int(r, 16, 255) : int(r, 2 ** (n - 1), 2 ** n - 1);
      const bits = n === 8 ? byte(v) : bin(v);
      return readBinary(r, bits, pick(r, [`What is the binary number ${bits} in decimal?`, `Binary ${bits} is which ordinary number?`]));
    }
    if (t < 0.7) {
      let v = int(r, 5, 63);
      if ([7, 15, 31, 63].includes(v)) v -= 2; // all-ones numbers leave no room for the place-value mistakes
      return writeBinary(r, v, pick(r, [`Write ${v} in binary.`, `Which binary number is ${v}?`]));
    }
    if (t < 0.85) {
      const n = int(r, 3, 8);
      return patterns(r, n, pick(r, [`How many different patterns of 0s and 1s can ${n} bits make?`, `A row of ${n} switches can each be off or on. How many different patterns are there?`]));
    }
    const n = int(r, 3, 8);
    return largest(r, n, `What is the largest number you can write with ${n} bits?`);
  },
  real(r, interests) {
    const read = (prompt: (b: string) => string, lo: number, hi: number, n: number, u: (s: string) => string) => (rr: Rng) => {
      const v = int(rr, lo, hi);
      const b = n === 8 ? byte(v) : bin(v, n);
      return readBinary(rr, b, prompt(b), u, REAL);
    };
    const scenes: Scene[] = [
      { tag: 'gaming', make: read((b) => `A game saves your level number in binary. Your save file says ${b}. Which level are you on?`, 16, 31, 5, (s) => `Level ${s}`) },
      { tag: 'gaming', make: (rr) => { const n = int(rr, 3, 6); return patterns(rr, n, `A game controller has ${n} buttons, and each one is either pressed or not. How many different button patterns are there?`, (s) => s, REAL); } },
      { tag: 'music', make: read((b) => `A synthesiser chooses its sound with 5 small switches: up is 1 and down is 0. They read ${b}. Which sound number is chosen?`, 16, 31, 5, (s) => `Sound ${s}`) },
      { tag: 'sport', make: read((b) => `A scoreboard made of light bulbs shows each team’s points in binary, with a lit bulb as 1. The home team’s row reads ${b}. How many points do they have?`, 32, 63, 6, (s) => `${s} points`) },
      { tag: 'nature', make: read((b) => `A weather station sends the temperature in binary. Today it sends ${b}. How many degrees Celsius is that?`, 16, 31, 5, (s) => `${s} °C`) },
      { tag: 'travel', make: read((b) => `A train sends the number of each carriage to the platform screens in binary. One carriage sends ${b}. Which carriage is it?`, 8, 15, 4, (s) => `Carriage ${s}`) },
      { tag: 'food', make: read((b) => `A smart oven sends the cooking time in minutes as 8 bits: ${b}. How many minutes is that?`, 20, 90, 8, (s) => `${s} minutes`) },
      { tag: 'food', make: (rr) => { const n = int(rr, 3, 6); return patterns(rr, n, `A pizza kitchen offers ${n} toppings, and each one is either on the pizza or not. How many different pizzas can it make?`, (s) => s, REAL); } }
    ];
    return byInterest(r, scenes, interests).make(r);
  }
};

// ---------- bytes ----------

function hexToDec(r: Rng, v: number, prompt: string, u: (s: string) => string = (s) => s, lead: string[] = [], context?: string): Item {
  const h1 = v >> 4, h2 = v & 15;
  const h = hex2(v);
  const letters = [...new Set([h1, h2].filter((d) => d >= 10))].map((d) => `${HEX[d]} = ${d}`);
  const offLetters = 16 * off1(h1) + off1(h2);
  const wrongs: Wrong[] = [
    [u(String(10 * h1 + h2)), 'cs-hex-as-decimal'],
    [u(`${h1}${h2}`), 'cs-hex-concat'],
    [u(String(16 * h2 + h1)), 'cs-hex-reversed'],
    [u(String(offLetters <= 255 ? offLetters : v)), 'cs-hex-letters'],
    [u(String(h1 + h2)), undefined],
    [u(String(v + 16)), undefined],
    [u(String(v - 16)), undefined]
  ];
  return mk(r, 'bytes', prompt, u(String(v)), wrongs,
    [...lead, `In hex the left digit counts sixteens and the right digit counts ones${letters.length ? `; ${andList(letters)}` : ''}`,
      `${h[0]}${h[1]} = ${h1} × 16 + ${h2}`, `= ${16 * h1} + ${h2} = ${v}`],
    letters.length ? 'The left digit is worth sixteens, not tens. What is each letter worth?' : 'The left digit is worth sixteens, not tens.', context);
}

function decToHex(r: Rng, v: number): Item {
  const q = v >> 4, m = v & 15;
  const h = hex2(v);
  const offHex = (d: number) => (d >= 11 ? HEX[d - 1] : HEX[d]);
  const wrongs: Wrong[] = [
    [HEX[m] + HEX[q], 'cs-hex-reversed'],
    [`${q}${m}`, 'cs-hex-concat'],
    [offHex(q) + offHex(m), 'cs-hex-letters'],
    [hex2(v + 16 > 255 ? v - 32 : v + 16), undefined],
    [hex2(v - 16), undefined],
    [hex2(v < 255 ? v + 1 : v - 1), undefined]
  ];
  return mk(r, 'bytes', pick(r, [`Write ${v} in hex (hexadecimal).`, `What is ${v} as a two-digit hex number?`]), h, wrongs,
    [`Divide by 16: ${v} ÷ 16 = ${q} remainder ${m}`, `So ${v} is ${q} sixteens and ${m} ones`,
      `${q >= 10 || m >= 10 ? `In hex digits: ${[q, m].filter((d) => d >= 10).map((d) => `${d} = ${HEX[d]}`).join(', ')}, so ` : 'So '}${v} = ${h} in hex`],
    'How many sixteens fit into the number, and what is left over?');
}

function binToHex(r: Rng, v: number): Item {
  const q = v >> 4, m = v & 15;
  const h = hex2(v);
  const offHex = (d: number) => (d >= 11 ? HEX[d - 1] : HEX[d]);
  const wrongs: Wrong[] = [
    [HEX[m] + HEX[q], 'cs-hex-reversed'],
    [`${q}${m}`, 'cs-hex-concat'],
    [HEX[rev4(q)] + HEX[rev4(m)], 'cs-bits-reversed'],
    [offHex(q) + offHex(m), 'cs-hex-letters'],
    [String(v), undefined],
    [hex2(v ^ 16), undefined]
  ];
  const b = byte(v);
  return mk(r, 'bytes', `Write the byte ${b} in hex.`, h, wrongs,
    [`Split the byte into two nibbles: ${b.slice(0, 4)} and ${b.slice(5)}`,
      `${b.slice(0, 4)} = ${q}${q >= 10 ? ` = ${HEX[q]}` : ''} and ${b.slice(5)} = ${m}${m >= 10 ? ` = ${HEX[m]}` : ''} (place values 8, 4, 2, 1)`,
      `Left nibble first: ${h}`],
    'Each group of 4 bits makes one hex digit. Which group gives the left digit?');
}

function hexToBin(r: Rng, v: number): Item {
  const q = v >> 4, m = v & 15;
  const h = hex2(v);
  const off4 = (d: number) => (d >= 10 && d < 15 ? d + 1 : d);
  const wrongs: Wrong[] = [
    [byte((m << 4) | q), 'cs-hex-reversed'],
    [byte((off4(q) << 4) | off4(m)), 'cs-hex-letters'],
    [byte((rev4(q) << 4) | rev4(m)), 'cs-bits-reversed'],
    [byte(v ^ 1), undefined],
    [byte(v ^ 32), undefined],
    [byte(v ^ 16), undefined]
  ];
  return mk(r, 'bytes', `Write the hex number ${h} as 8 bits.`, byte(v), wrongs,
    [`Each hex digit becomes 4 bits (place values 8, 4, 2, 1)`,
      `${h[0]}${q >= 10 ? ` = ${q}` : ''} → ${bin(q, 4)} and ${h[1]}${m >= 10 ? ` = ${m}` : ''} → ${bin(m, 4)}`,
      `Put them side by side, left digit first: ${byte(v)}`],
    'Turn each hex digit into its own group of 4 bits.');
}

const SIZE = [
  { n: 4, what: 'a nibble (4 bits)' },
  { n: 8, what: 'one byte (8 bits)' },
  { n: 16, what: 'two bytes (16 bits)' }
] as const;

function byteValues(r: Rng): Item {
  const s = pick(r, SIZE);
  const c = 2 ** s.n;
  if (r() < 0.5) {
    return mk(r, 'bytes', `How many different values can ${s.what} store?`, num(c),
      [[num(c - 1), 'cs-largest-vs-count'], [num(2 * s.n), 'cs-patterns-double'], [num(c / 2), undefined], [num(2 * c), undefined]],
      ['Each bit doubles the number of patterns', `${s.n} bits: 2${sup(s.n)} = ${num(c)}`, `They are the values 0 to ${num(c - 1)}`],
      'Start from 1 bit with 2 patterns and keep doubling.');
  }
  return largest(r, s.n, `What is the largest whole number ${s.what} can store?`, 'bytes');
}

function bitsAndBytes(r: Rng): Item {
  const n = int(r, 2, 12);
  if (r() < 0.5) {
    return mk(r, 'bytes', `How many bits are there in ${n} bytes?`, String(8 * n),
      [[dec(n / 8), 'cs-bits-bytes'], [String(n + 8), 'add-instead'], [String(4 * n), undefined], [String(16 * n), undefined]],
      ['1 byte = 8 bits', `${n} bytes = ${n} × 8 bits`, `= ${8 * n} bits`],
      'Bits are smaller than bytes, so should the number of bits be bigger or smaller?');
  }
  return mk(r, 'bytes', `A message is ${8 * n} bits long. How many bytes is that?`, String(n),
    [[String(64 * n), 'cs-bits-bytes'], [String(8 * n - 8), undefined], [String(2 * n), undefined], [String(4 * n), undefined]],
    ['8 bits make 1 byte', `${8 * n} bits ÷ 8 = ${n}`, `So the message is ${n} bytes`],
    'Bytes are bigger than bits. How many groups of 8 bits are there?');
}

function ascii(r: Rng): Item {
  const i = int(r, 1, 25);
  const L = String.fromCharCode(65 + i);
  return mk(r, 'bytes', `In the ASCII code, capital A is stored as 65, B as 66, C as 67 and so on. What number stores the letter ${L}?`, String(65 + i),
    [[String(66 + i), 'cs-ascii-count'], [String(i + 1), 'cs-ascii-count'], [String(64 + i), undefined], [String(97 + i), undefined]],
    [`${L} is ${i} letter${i > 1 ? 's' : ''} after A`, `So its code is 65 + ${i} = ${65 + i}`, `As a byte that is ${byte(65 + i)}`],
    'A is 65 itself. How many steps after A is the letter?');
}

/** A random byte that has at least one letter digit most of the time */
function randByte(r: Rng, lo = 16): number {
  for (let k = 0; k < 20; k++) {
    const v = int(r, lo, 255);
    if ((v >> 4) >= 10 || (v & 15) >= 10 || r() < 0.25) return v;
  }
  return 0xc8;
}

const GEN_BYTES: Gen = {
  gen(r) {
    const t = r();
    if (t < 0.25) {
      const v = randByte(r);
      return hexToDec(r, v, pick(r, [`What is the hex number ${hex2(v)} in decimal?`, `Hex ${hex2(v)} is which ordinary number?`]));
    }
    if (t < 0.45) return decToHex(r, randByte(r, 26));
    if (t < 0.7) return r() < 0.5 ? binToHex(r, randByte(r)) : hexToBin(r, randByte(r));
    const u = r();
    if (u < 0.35) return byteValues(r);
    if (u < 0.7) return bitsAndBytes(r);
    return ascii(r);
  },
  real(r, interests) {
    const hexScene = (prompt: (h: string) => string, lo: number, hi: number, u: (s: string) => string, step = 1) => (rr: Rng) => {
      const v = lo + step * int(rr, 0, Math.floor((hi - lo) / step));
      return hexToDec(rr, v, prompt(hex2(v)), u, [], REAL);
    };
    const colour = (who: string) => (rr: Rng) => {
      const [R, G, B] = [int(rr, 0, 255), int(rr, 16, 255), int(rr, 0, 255)];
      const code = `#${hex2(R)}${hex2(G)}${hex2(B)}`;
      return hexToDec(rr, G, `${who} has the colour code ${code}: three bytes in hex for red, green and blue. How much green is in it, from 0 to 255?`,
        (s) => s, [`The middle pair of digits is the green byte: ${hex2(G)}`], REAL);
    };
    const scenes: Scene[] = [
      { tag: 'sport', make: hexScene((h) => `A fitness band sends your heart rate as one byte, shown in hex as ${h}. What is your heart rate in beats per minute?`, 60, 190, (s) => `${s} beats per minute`) },
      { tag: 'music', make: hexScene((h) => `A digital piano sends each key as a note number in one byte. Middle C is note 60. A key sends the hex byte ${h}. What note number is that?`, 36, 96, (s) => `Note ${s}`) },
      { tag: 'travel', make: hexScene((h) => `A car’s dashboard receives its speed in km/h as one byte, written in hex as ${h}. How fast is the car going?`, 30, 130, (s) => `${s} km/h`) },
      { tag: 'food', make: hexScene((h) => `A smart oven reports its temperature in °C as one byte, and the app shows it in hex: ${h}. How hot is the oven?`, 150, 240, (s) => `${s} °C`, 10) },
      { tag: 'nature', make: hexScene((h) => `A river sensor sends the depth of the water in centimetres as one byte, written in hex as ${h}. How deep is the river?`, 40, 250, (s) => `${s} cm`) },
      { tag: 'nature', make: colour('In a photo editor, a leaf') },
      { tag: 'gaming', make: colour('A game character') },
      { tag: 'gaming', make: (rr) => {
        const n = int(rr, 6, 20);
        return mk(rr, 'bytes', `A game’s chat message has ${n} characters, and each character is stored in one byte. How many bits is the message?`, `${8 * n} bits`,
          [[`${dec(n / 8)} bits`, 'cs-bits-bytes'], [`${n + 8} bits`, 'add-instead'], [`${n} bits`, 'cs-bits-bytes'], [`${4 * n} bits`, undefined]],
          [`${n} characters = ${n} bytes`, '1 byte = 8 bits', `${n} × 8 = ${8 * n} bits`], 'How many bits are in each byte?', REAL);
      } }
    ];
    return byInterest(r, scenes, interests).make(r);
  }
};

// ---------- binary arithmetic ----------

function columnSteps(a: number, b: number, w: number): string[] {
  const steps: string[] = [];
  let carry = 0;
  for (let i = 0; i < w; i++) {
    const x = (a >> i) & 1, y = (b >> i) & 1;
    const total = x + y + carry;
    const sum = carry ? `${x} + ${y} + carry 1` : `${x} + ${y}`;
    const out = total >= 2 ? `write ${total & 1}, carry 1` : `write ${total}`;
    steps.push(`${COLS[i]} column: ${sum} = ${total} → ${out}`);
    carry = total >> 1;
  }
  if (carry) steps.push('The last carry goes in front as a new column');
  return steps;
}

function addBinary(r: Rng): Item {
  const w = pick(r, [4, 4, 5, 5]);
  let a = 0, b = 0;
  for (let k = 0; k < 50; k++) {
    a = int(r, 1, 2 ** w - 1);
    b = int(r, 1, 2 ** w - 1);
    if ((a & b) && Math.max(a, b) >= 2 ** (w - 1)) break;
  }
  const A = bin(a, w), B = bin(b, w), s = a + b;
  const show = (n: number) => bin(n, w);
  const wrongs: Wrong[] = [
    [show(a ^ b), 'cs-forget-carry'],
    [String(Number(A) + Number(B)).padStart(w, '0'), 'cs-binary-as-decimal'],
    [show(s % 2 ** w), 'cs-forget-carry'],
    [show(a | b), undefined],
    [show(s + 1), undefined],
    [show(s - 1), undefined]
  ];
  return mk(r, 'binarith', pick(r, [`Add the binary numbers ${A} + ${B}.`, `Work out ${A} + ${B} in binary.`]), show(s), wrongs,
    [...columnSteps(a, b, w), `Answer: ${show(s)}`, `Check in decimal: ${a} + ${b} = ${s} ✓`],
    'Work from the right. In binary 1 + 1 makes 10: what do you write and what do you carry?');
}

/** Unsigned overflow in decimal: an n-bit store holds 0 to 2ⁿ − 1 */
function overflowDec(r: Rng, a: number, b: number, n: number, prompt: string, u: (s: string) => string = (s) => s, context?: string): Item {
  const N = 2 ** n, s = a + b;
  return mk(r, 'binarith', prompt, u(num(s - N)),
    [[u(num(s)), 'cs-overflow-wrap'], [u(num(N - 1)), 'cs-overflow-wrap'], [u(num(s - N + 1)), 'cs-largest-vs-count'], [u('0'), undefined], [u(num(s - N - 1)), undefined]],
    [`The true answer is ${num(a)} + ${num(b)} = ${num(s)}`, `${n} bits only hold 0 to ${num(N - 1)}, so the carry out of the top bit is lost`,
      `Lost carry = ${num(N)}: ${num(s)} − ${num(N)} = ${num(s - N)}`],
    `What is the biggest number ${n} bits can hold? What happens just after it?`, context);
}

function overflow4(r: Rng): Item {
  const a = int(r, 8, 15);
  const b = int(r, 16 - a + 1, 15);
  const s = a + b;
  return mk(r, 'binarith', `A 4-bit register holds whole numbers from 0 to 15. It adds ${bin(a, 4)} + ${bin(b, 4)}. What does it hold afterwards?`, bin(s - 16, 4),
    [[bin(s), 'cs-overflow-wrap'], ['1111', 'cs-overflow-wrap'], [bin(a ^ b, 4), 'cs-forget-carry'], [bin(s - 15, 4), 'cs-largest-vs-count']],
    [`In decimal: ${a} + ${b} = ${s}, which needs 5 bits: ${bin(s)}`, 'The register keeps only the lowest 4 bits; the carry out of the top is lost',
      `It holds ${bin(s - 16, 4)}, which is ${s} − 16 = ${s - 16}`],
    'Add as normal, then ask how many bits the register can keep.');
}

function twosRead(r: Rng, v: number, prompt: string, u: (s: string) => string = (s) => s, context?: string): Item {
  const p = 256 - v;
  const low = p & 127;
  const ones = [64, 32, 16, 8, 4, 2, 1].filter((x) => low & x);
  return mk(r, 'binarith', prompt, u(num(-v)),
    [[u(num(p)), 'cs-twos-unsigned'], [u(num(-low)), 'cs-sign-magnitude'], [u(num(-(v - 1))), 'cs-invert-only'], [u(num(v)), 'ignore-sign'], [u(num(-(v + 1))), undefined]],
    ['The leftmost bit is 1, so the number is negative: that place is worth −128',
      `The other 1s: ${ones.join(' + ')} = ${low}`, `−128 + ${low} = ${num(-v)}`,
      `Check: flip the bits and add 1 to get ${byte(v)} = ${v}, so the number is ${num(-v)} ✓`],
    'In two’s complement the leftmost bit of a byte is worth −128. Add the other places to that.', context);
}

function twosWrite(r: Rng): Item {
  const v = int(r, 2, 120);
  return mk(r, 'binarith', pick(r, [`Write −${v} as an 8-bit two’s complement number.`, `How is −${v} stored as a byte in two’s complement?`]), byte(256 - v),
    [[byte(128 + v), 'cs-sign-magnitude'], [byte(255 - v), 'cs-invert-only'], [byte(v), 'ignore-sign'], [byte(254 - v), 'cs-invert-only']],
    [`${v} = ${byte(v)}`, `Flip every bit: ${byte(255 - v)}`, `Add 1: ${byte(256 - v)}`, `Check: −128 + ${128 - v} = −${v} ✓`],
    'Write the positive number first. Then two steps: flip, then add 1.');
}

function twosRange(r: Rng): Item {
  const n = pick(r, [4, 6, 8, 16]);
  const h = 2 ** (n - 1);
  if (r() < 0.5) {
    return mk(r, 'binarith', `What is the most negative number that ${n}-bit two’s complement can store?`, num(-h),
      [[num(-(h - 1)), 'cs-sign-magnitude'], ['0', 'cs-twos-unsigned'], [num(-(2 * h)), undefined], [num(-(2 * h - 1)), undefined]],
      [`The leftmost of ${n} bits is worth −${num(h)}`, `The most negative pattern is 1 followed by all 0s: 1${'0'.repeat(n - 1)}`, `That is −${num(h)}`],
      'Which pattern makes the biggest negative and adds nothing back?');
  }
  return mk(r, 'binarith', `What is the largest number that ${n}-bit two’s complement can store?`, num(h - 1),
    [[num(2 * h - 1), 'cs-twos-unsigned'], [num(h), 'cs-largest-vs-count'], [num(2 * h), undefined], [num(h - 2), undefined]],
    ['The leftmost bit must be 0, otherwise the number is negative', `The other ${n - 1} bits all 1: 0${'1'.repeat(n - 1)}`, `That is 2${sup(n - 1)} − 1 = ${num(h - 1)}`],
    'A positive number must start with 0. What is the most the remaining bits can make?');
}

function shiftLeft(r: Rng, x: number, k: number, prompt: string, u: (s: string) => string = (s) => s, context?: string): Item {
  const f = 2 ** k, ans = x * f;
  const wrongs: Wrong[] = [
    [u(num(x * 10 ** k)), 'cs-shift-effect'],
    [u(num(Math.floor(x / f))), 'cs-shift-effect'],
    [u(num(k >= 2 ? x * 2 : x * 4)), k >= 2 ? 'cs-shift-effect' : undefined],
    [u(num(x * 2 * k)), 'cs-shift-effect'],
    [u(num(x + k)), undefined]
  ];
  return mk(r, 'binarith', prompt, u(num(ans)), wrongs,
    ['Moving a bit one place left doubles what it is worth, because each binary place is worth 2 times the place to its right',
      `${k} place${k > 1 ? 's' : ''} left: × ${f}${k > 1 ? ` (${Array(k).fill('2').join(' × ')})` : ''}`,
      `${x} × ${f} = ${ans}, and the bits are now ${byte(ans)}`],
    'What does moving every bit one place to the left do to its place value?', context);
}

function shiftRight(r: Rng, x: number, k: number, prompt: string, u: (s: string) => string = (s) => s, context?: string): Item {
  const f = 2 ** k, ans = Math.floor(x / f);
  const wrongs: Wrong[] = [
    [u(dec(x / f)), 'cs-shift-effect'],
    [u(num(x * f)), 'cs-shift-effect'],
    [u(num(Math.floor(x / 10 ** k))), 'cs-shift-effect'],
    [u(num(Math.ceil(x / f))), undefined],
    [u(num(ans - 1)), undefined],
    [u(num(Math.floor(x / (2 * f)))), undefined]
  ];
  return mk(r, 'binarith', prompt, u(num(ans)), wrongs,
    ['Each place to the right halves the value', `${k} place${k > 1 ? 's' : ''} right: ÷ ${f}, and the bit${k > 1 ? 's' : ''} pushed off the right end ${k > 1 ? 'are' : 'is'} lost`,
      `${x} ÷ ${f} = ${dec(x / f)}${x % f ? `, rounded down to ${ans}` : ''}, and the bits are now ${byte(ans)}`],
    'Which way does each bit move, and what happens to the bit that falls off the end?', context);
}

const GEN_BINARITH: Gen = {
  gen(r) {
    const t = r();
    if (t < 0.3) return addBinary(r);
    if (t < 0.48) {
      if (r() < 0.5) return overflow4(r);
      const a = int(r, 150, 250), b = int(r, 257 - a, Math.min(255, 300 - a + 40));
      return overflowDec(r, a, b, 8, `An 8-bit register holds whole numbers from 0 to 255. It adds ${a} + ${b}. What value does it store?`);
    }
    if (t < 0.78) {
      const u = r();
      if (u < 0.45) {
        const v = int(r, 2, 120);
        return twosRead(r, v, pick(r, [`In 8-bit two’s complement, what number is ${byte(256 - v)}?`, `The byte ${byte(256 - v)} is a two’s complement number. What is its value?`]));
      }
      if (u < 0.8) return twosWrite(r);
      return twosRange(r);
    }
    const k = pick(r, [1, 2, 2, 3]);
    if (r() < 0.55) {
      const x = int(r, 3, Math.floor(255 / 2 ** k));
      return shiftLeft(r, x, k, `The byte ${byte(x)} (${x}) is shifted ${k} place${k > 1 ? 's' : ''} to the left. What number does it hold now?`);
    }
    const kr = Math.min(k, 2);
    let x = int(r, 20, 255);
    if (x % 2 ** kr === 0 && r() < 0.7) x = Math.min(255, x + 1);
    return shiftRight(r, x, kr, `The byte ${byte(x)} (${x}) is shifted ${kr} place${kr > 1 ? 's' : ''} to the right. What number does it hold now?`);
  },
  real(r, interests) {
    const signed = (prompt: (b: string) => string, lo: number, hi: number, u: (s: string) => string) => (rr: Rng) => {
      const v = int(rr, lo, hi);
      return twosRead(rr, v, prompt(byte(256 - v)), u, REAL);
    };
    const scenes: Scene[] = [
      { tag: 'gaming', make: (rr) => {
        const a = int(rr, 230, 250), b = int(rr, 258 - a, 286 - a);
        return overflowDec(rr, a, b, 8, `An old arcade game keeps your score in one byte, which holds 0 to 255. You have ${a} points and earn ${b} more. What does the score show now?`, (s) => s, REAL);
      } },
      { tag: 'gaming', make: (rr) => {
        const x = int(rr, 5, 40);
        return shiftLeft(rr, x, 2, `A pixel-art game makes a sprite bigger by shifting its width 2 places to the left. The width is ${byte(x)} (${x} pixels). What is the new width?`, (s) => `${s} pixels`, REAL);
      } },
      { tag: 'sport', make: (rr) => {
        const a = 65500 + int(rr, 0, 30), b = int(rr, 50, 200);
        return overflowDec(rr, a, b, 16, `A simple step counter keeps a running total of all your steps in 16 bits, which hold 0 to 65 535. The total is ${num(a)} and you walk ${b} more steps. What does it show now?`, (s) => `${s} steps`, REAL);
      } },
      { tag: 'travel', make: signed((b) => `A lift stores its floor number as a signed byte (8-bit two’s complement), so car-park floors below ground are negative. The display receives ${b}. Which floor is the lift on?`, 1, 6, (s) => `Floor ${s}`) },
      { tag: 'nature', make: signed((b) => `A weather station in the Arctic stores the temperature as a signed byte (8-bit two’s complement). It sends ${b}. What is the temperature?`, 5, 40, (s) => `${s} °C`) },
      { tag: 'food', make: signed((b) => `A freezer’s sensor stores the temperature as a signed byte (8-bit two’s complement). It reads ${b}. How cold is the freezer?`, 15, 24, (s) => `${s} °C`) },
      { tag: 'food', make: (rr) => {
        const x = 2 * int(rr, 50, 127) + 1;
        return shiftRight(rr, x, 1, `A recipe app halves an amount by shifting it one place to the right. The flour is ${byte(x)} (${x} g). How much flour does the halved recipe show?`, (s) => `${s} g`, REAL);
      } },
      { tag: 'music', make: signed((b) => `A sound file stores each sample of the wave as a signed byte (8-bit two’s complement). One sample is ${b}. What is its value?`, 20, 120, (s) => s) },
      { tag: 'music', make: (rr) => {
        const x = int(rr, 40, 120);
        return shiftLeft(rr, x, 1, `A drum machine doubles its tempo by shifting the tempo byte one place to the left. The tempo is ${byte(x)} (${x} beats per minute). What is the new tempo?`, (s) => `${s} beats per minute`, REAL);
      } }
    ];
    return byInterest(r, scenes, interests).make(r);
  }
};

export const GEN_DATA: Record<string, Gen> = { bits: GEN_BITS, bytes: GEN_BYTES, binarith: GEN_BINARITH };

// ---------- Learn pages ----------

export const LESSONS_DATA: Record<string, LessonContent> = {
  bits: {
    big: 'A **bit** is a single 0 or 1, like a switch that is off or on. Computers write every number using only these two digits, with place values that double: 1, 2, 4, 8, 16 and so on.',
    visual: { kind: 'bits', bits: '0000 1101', label: '8 + 4 + 1 = 13' },
    sections: [
      { title: 'Two states, many patterns', body: [
        'A bit (short for **binary digit**) can only be 0 or 1: off or on, no or yes. Computers use two states because their tiny electronic switches are either on or off, which is easy to tell apart even when a signal is a little noisy.',
        'One bit cannot say much, but bits team up. Each extra bit **doubles** the number of patterns: 1 bit gives 2 (0 and 1), 2 bits give 4 (00, 01, 10, 11), 3 bits give 8. So 8 bits give 256 patterns: the numbers 0 to 255.'
      ] },
      { title: 'Place values that double', body: [
        'In ordinary **decimal** numbers each place is worth ten times the place to its right. **Binary** works the same way with two instead of ten. From the right, the places are worth 1, 2, 4, 8, 16, 32, 64 and 128.',
        'To read a binary number, add the place values that have a 1 under them. `1101` has 1s under 8, 4 and 1, so it is `8 + 4 + 1 = 13`. The 0 is a placeholder: it shows there are no 2s, just like the 0 in 405 shows there are no tens.'
      ] },
      { title: 'Writing a number in binary', body: [
        'Find the biggest place value that fits, write a 1 there and take it away. Move one place right: write 1 if that place fits what is left, and 0 if it does not. Keep going until you reach the 1s place.',
        'For 13: 8 fits (5 left), 4 fits (1 left), 2 does not fit, 1 fits. So 13 is `1101`. In the Explore step you can flip eight switches and watch the number change as you go.'
      ] }
    ],
    example: {
      question: 'What is the binary number 10110 as an ordinary number?',
      steps: [
        'Write the place values above the bits, starting with 1 on the right: 16, 8, 4, 2, 1.',
        'The 1s sit under 16, 4 and 2. The 0s under 8 and 1 count nothing.',
        'Add them: 16 + 4 + 2 = 22.'
      ],
      answer: '22'
    },
    watch: [
      { mistake: 'Reading 1011 as one thousand and eleven.', fix: '1011 is a binary number, so its places are 8, 4, 2 and 1. It is 8 + 2 + 1 = 11.', misc: 'cs-binary-as-decimal' },
      { mistake: 'Starting the place values at the left-hand end.', fix: 'The 1s place is always on the right, just as in ordinary numbers. Values double as you move left.', misc: 'cs-bits-reversed' },
      { mistake: 'Thinking 4 bits make 8 patterns, because 2 × 4 = 8.', fix: 'Each extra bit doubles the patterns: 2, 4, 8, 16. Four bits make 16 patterns.', misc: 'cs-patterns-double' }
    ],
    words: [
      ['Bit', 'A binary digit: a single 0 or 1.'],
      ['Binary', 'Writing numbers with only 0 and 1, using place values that double.'],
      ['Decimal', 'Our everyday way of writing numbers, with ten digits and place values that go up in tens.'],
      ['Place value', 'What a digit is worth because of where it sits.']
    ],
    think: 'What happens to a binary number when you put a 0 on its right-hand end? Try it with 101 and 1010.'
  },

  bytes: {
    big: 'A **byte** is 8 bits, enough for 256 different values, from 0 to 255. Long rows of bits are hard to read, so programmers write each group of 4 bits as one **hexadecimal** digit: 0 to 9, then A to F.',
    visual: { kind: 'bits', bits: '1011 0110', label: 'B6 in hex, 182 in decimal' },
    sections: [
      { title: 'Bits in groups of eight', body: [
        'Computers handle bits in groups of 8 called **bytes**. One byte has `2⁸ = 256` patterns, so it can store a whole number from 0 to 255, one letter of text, or how bright one colour is in one dot (pixel) of a screen.',
        'File sizes count bytes: a kilobyte (kB) is 1000 bytes, a megabyte (MB) is a million bytes and a gigabyte (GB) is a billion. To turn bytes into bits, multiply by 8; to turn bits into bytes, divide by 8.'
      ] },
      { title: 'Hexadecimal: counting in sixteens', body: [
        '**Hexadecimal**, or hex, has sixteen digits: 0 to 9, then A = 10, B = 11, C = 12, D = 13, E = 14 and F = 15. In a two-digit hex number the left digit counts sixteens and the right digit counts ones.',
        'So `3C = 3 × 16 + 12 = 60`, and `FF = 15 × 16 + 15 = 255`, the biggest byte. To go the other way, divide by 16: `200 ÷ 16 = 12 remainder 8`, so 200 is `C8`.'
      ] },
      { title: 'Why hex fits bytes so well', body: [
        'Four bits, called a **nibble**, have 16 patterns: exactly one hex digit. So a byte splits into two nibbles, and each nibble becomes one hex digit. In `1011 0110`, `1011` is 11, which is B, and `0110` is 6. That gives `B6`.',
        'You meet bytes and hex everywhere. Screen colours such as `#FF8000` are three bytes: red, green and blue. Letters are stored as numbers too: in the code called **ASCII**, capital A is 65, B is 66 and so on.'
      ] }
    ],
    example: {
      question: 'A colour on a web page is #20C040. How much green is in it, from 0 to 255?',
      steps: [
        'The six hex digits are three bytes: red 20, green C0, blue 40.',
        'C0 means 12 sixteens and 0 ones, because C = 12.',
        '12 × 16 + 0 = 192.'
      ],
      answer: '192 out of 255, so quite a strong green.'
    },
    watch: [
      { mistake: 'Reading hex 3C as 3 tens and 12 ones, which gives 42.', fix: 'Hex places count sixteens, not tens: 3 × 16 + 12 = 60.', misc: 'cs-hex-as-decimal' },
      { mistake: 'Writing 200 in hex as 128, because it is 12 sixteens and 8 ones.', fix: 'Each place holds a single digit, so 12 must be written as C: 200 is C8.', misc: 'cs-hex-concat' },
      { mistake: 'Mixing up bits and bytes.', fix: '8 bits make 1 byte. So 5 bytes is 40 bits, and 40 bits is 5 bytes.', misc: 'cs-bits-bytes' }
    ],
    words: [
      ['Byte', 'A group of 8 bits: 256 patterns, for the values 0 to 255.'],
      ['Nibble', 'Half a byte: 4 bits, which is exactly one hex digit.'],
      ['Hexadecimal (hex)', 'Counting in sixteens, with the digits 0 to 9 and A to F.'],
      ['ASCII', 'A code that gives each letter, digit and symbol a number, such as A = 65.']
    ],
    think: 'Why is FF the biggest number that fits in one byte? What would come straight after it, and how many bits would that need?'
  },

  binarith: {
    big: 'Computers add binary numbers column by column, carrying just as you do, because 1 + 1 = 10 in binary. Numbers live in a fixed number of bits, so they can **overflow**, and negative numbers are stored using **two’s complement**.',
    visual: { kind: 'bits', bits: '1111 1111', label: '255: add 1 and it wraps round to 0' },
    sections: [
      { title: 'Adding in binary', body: [
        'Binary addition needs only a few facts: `0 + 0 = 0`, `0 + 1 = 1`, `1 + 1 = 10` (write 0, carry 1), and with a carry, `1 + 1 + 1 = 11` (write 1, carry 1). Work from the right, column by column, exactly like column addition with ordinary numbers.'
      ] },
      { title: 'Fixed width and overflow', body: [
        'Inside the processor, numbers sit in **registers** with a fixed number of bits, often 8, 16, 32 or 64. An 8-bit register holds 0 to 255. If a sum needs a ninth bit, that carry has nowhere to go and is lost: this is **overflow**.',
        'The number wraps round like a clock: `250 + 10 = 260`, but the register keeps `260 − 256 = 4`. Old video games show this: a counter that goes past 255 jumps back to 0.'
      ] },
      { title: 'Negative numbers: two’s complement', body: [
        'In **two’s complement** the leftmost bit of a byte is worth −128 instead of +128. So `1110 1100 = −128 + 64 + 32 + 8 + 4 = −20`. A leading 1 means negative, and a byte holds −128 to 127.',
        'To make a number negative, flip every bit, then add 1: 20 is `0001 0100`, flipped is `1110 1011`, plus 1 is `1110 1100`. The same adder can now subtract, because `a − b` is just `a + (−b)`.'
      ] },
      { title: 'Shifts', body: [
        'Moving every bit one place left (a **left shift**) doubles a number, just as writing a 0 on the end of a decimal number multiplies it by 10. Shifting k places left multiplies by 2ᵏ. A right shift halves, and the bit that falls off the end is lost, so 7 shifted right is 3. There is more in the Computer science class in the Classes tab.'
      ] }
    ],
    example: {
      question: 'Add 1011 + 0110 in binary, and check the answer in decimal.',
      steps: [
        '1s column: 1 + 0 = 1, write 1.',
        '2s column: 1 + 1 = 10, write 0 and carry 1.',
        '4s column: 0 + 1 + 1 (the carry) = 10, write 0 and carry 1.',
        '8s column: 1 + 0 + 1 (the carry) = 10, write 0 and carry 1. The last carry goes in front: 10001.',
        'Check: 1011 is 11 and 0110 is 6. 10001 is 16 + 1 = 17, and 11 + 6 = 17 ✓'
      ],
      answer: '10001, which is 17'
    },
    watch: [
      { mistake: 'Writing 1 + 1 as 0 and forgetting the carry.', fix: '1 + 1 = 10 in binary: write the 0 and carry the 1 into the next column.', misc: 'cs-forget-carry' },
      { mistake: 'Making −20 by just switching on the leftmost bit: 1001 0100.', fix: 'That pattern is −128 + 16 + 4 = −108. Flip every bit of 20 and add 1 instead: 1110 1100.', misc: 'cs-sign-magnitude' },
      { mistake: 'Expecting an 8-bit counter to stop at 255.', fix: 'It wraps round to 0, like a clock going past 12 back to 1.', misc: 'cs-overflow-wrap' }
    ],
    words: [
      ['Carry', 'The 1 passed to the next column when a column adds up to 2 or 3.'],
      ['Register', 'A small store inside the processor with a fixed number of bits.'],
      ['Overflow', 'When the true answer does not fit in the bits available, so it wraps round.'],
      ['Two’s complement', 'The usual way to store negative numbers: the leftmost bit counts as negative.'],
      ['Shift', 'Moving every bit one or more places left (× 2 each place) or right (÷ 2 each place).']
    ],
    think: 'In 8-bit two’s complement, what happens when you add 1 to 0111 1111, which is 127? Why might that cause trouble in a program?'
  }
};

