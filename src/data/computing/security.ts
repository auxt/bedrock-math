import type { Interest, Item } from '../../engine/types';
import type { Misconception } from '../concepts';
import type { LessonContent } from '../lessons/types';
import { byInterest, gcd, int, mk, pick, shuffle, sup, type Gen, type Rng } from '../gen-utils';

// Computing on the map: Codes and ciphers, hashing and passwords, public-key cryptography.
// Concepts: ciphers, hashing, pubkey. Toy numbers only: the aim is to understand and defend.

type W = [string, string | undefined][];

// ---------- shared helpers ----------
const AZ = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ';
const md = (a: number, m: number) => ((a % m) + m) % m;
/** Letter number with A = 0 … Z = 25 */
const num = (c: string) => AZ.indexOf(c);
const ch = (n: number) => AZ[md(n, 26)];
const shiftWord = (w: string, k: number) => [...w].map((c) => ch(num(c) + k)).join('');
/** Signed number with a proper minus sign */
const sg = (n: number) => (n < 0 ? `−${-n}` : String(n));
/** 11881376 → 11 881 376 */
const grp = (n: number) => String(n).replace(/\B(?=(\d{3})+(?!\d))/g, ' ');
const hh = (h: number) => `${String(h).padStart(2, '0')}:00`;
const uniq = (w: string) => [...new Set(w)];
const fact = (n: number): number => (n <= 1 ? 1 : n * fact(n - 1));

function powMod(b: number, e: number, m: number): number {
  let x = 1 % m;
  const base = md(b, m);
  for (let i = 0; i < e; i++) x = (x * base) % m;
  return x;
}

/** One line of a shift: "Y (24) + 3 = 27, and 27 − 26 = 1 → B" */
function shiftLine(c: string, k: number): string {
  const v = num(c), s = v + k;
  const op = k >= 0 ? `+ ${k}` : `− ${-k}`;
  if (s > 25) return `${c} (${v}) ${op} = ${s}, and ${s} − 26 = ${s - 26} → ${ch(s)}`;
  if (s < 0) return `${c} (${v}) ${op} = ${sg(s)}, and ${sg(s)} + 26 = ${s + 26} → ${ch(s)}`;
  return `${c} (${v}) ${op} = ${s} → ${ch(s)}`;
}

/** Worked lines for bᵉ mod m: repeated multiplication for small powers, square-and-multiply otherwise */
function powSteps(b0: number, e: number, m: number): string[] {
  const b = md(b0, m);
  const lines: string[] = [];
  const red = (raw: number) => (raw >= m ? `${raw} ≡ ${raw % m}` : `${raw}`);
  if (e <= 3) {
    let x = b;
    for (let i = 2; i <= e; i++) {
      const raw = x * b;
      lines.push(`${b}${sup(i)} ≡ ${x} × ${b} = ${red(raw)} (mod ${m})`);
      x = raw % m;
    }
  } else {
    const parts: number[] = [];
    for (let p = 1; p <= e; p *= 2) if (e & p) parts.push(p);
    parts.reverse();
    const sq: Record<number, number> = { 1: b };
    const sqText: string[] = [`${b}¹ = ${b}`];
    for (let p = 2; p <= parts[0]; p *= 2) {
      const prev = sq[p / 2], raw = prev * prev;
      sq[p] = raw % m;
      sqText.push(p === 2 ? `${b}² = ${red(raw)}` : `${b}${sup(p)} ≡ ${prev}² = ${red(raw)}`);
    }
    lines.push(parts.length > 1 ? `Write ${e} as powers of 2: ${e} = ${parts.join(' + ')}` : `${e} is a power of 2, so just keep squaring`);
    lines.push(`Square and reduce mod ${m}: ${sqText.join(', ')}`);
    if (parts.length > 1) {
      lines.push(`Multiply the powers you need: ${parts.map((p) => `${b}${sup(p)}`).join(' × ')} ≡ ${parts.map((p) => sq[p]).join(' × ')}`);
      let acc = sq[parts[0]];
      const seg: string[] = [];
      for (const p of parts.slice(1)) {
        const raw = acc * sq[p];
        seg.push(`${acc} × ${sq[p]} = ${red(raw)}`);
        acc = raw % m;
      }
      lines.push(seg.join(', then '));
    }
  }
  lines.push(`So ${b}${sup(e)} mod ${m} = ${powMod(b, e, m)}`);
  return lines;
}

/** Concept question with fixed wording */
interface CQ { q: string; a: string; w: W; steps: string[]; nudge: string }
const conceptItem = (r: Rng, id: string, c: CQ, context?: string): Item => mk(r, id, c.q, c.a, c.w, c.steps, c.nudge, context);

// ---------- misconceptions ----------
export const MISC_SEC: Record<string, Misconception> = {
  // Codes and ciphers
  'cs-shift-direction': { name: 'Shifting the wrong way',
    student: 'Encrypting moves letters forward by the key; decrypting moves them back by the same amount.',
    parent: 'shifts letters backwards when encrypting (or forwards when decrypting) a Caesar cipher' },
  'cs-shift-off-by-one': { name: 'Off by one in a shift',
    student: 'Count the jumps, not the letters: X shifted by 3 goes X → Y → Z → A. And in a key, A means shift 0, B shift 1.',
    parent: 'counts the starting letter as a step, or numbers the alphabet from A = 1 instead of A = 0, so shifts land one letter out' },
  'cs-cipher-wrap': { name: 'Slipping at the wrap-around',
    student: 'After Z comes A again, like a clock after 12. In numbers, once you pass 25 take away 26 and keep only the remainder.',
    parent: 'goes wrong when a shift runs past Z, or forgets to reduce to a remainder in clock (modular) arithmetic' },
  'cs-mod-quotient': { name: 'Giving the quotient, not the remainder',
    student: '`a mod n` is what is left over: 29 = 1 × 24 + 5, so 29 mod 24 = 5, not 1.',
    parent: 'gives how many times a number divides in, instead of the remainder, in modular arithmetic' },
  'cs-vigenere-cycle': { name: 'Not cycling through the key',
    student: 'In Vigenère, use the key letters in turn, one per message letter, and start again from the first key letter when you run out.',
    parent: 'uses one key letter for the whole Vigenère message, or stops shifting when the key word runs out' },
  'cs-keyspace': { name: 'Miscounting the keys',
    student: 'Multiply the choices: a 3-letter key has 26 × 26 × 26 keys. In a scrambled alphabet each letter can be used once, so it is 26 × 25 × 24 × …',
    parent: 'adds the choices instead of multiplying them when counting possible keys, or forgets that a used letter can’t be chosen again' },
  // Hashing and passwords
  'cs-hash-reversible': { name: 'Treating a hash like a code you can undo',
    student: 'A hash is one-way: there is no key and no way back, and changing one character changes the whole hash. The only way to find an input is to guess and check.',
    parent: 'thinks a hash can be decrypted like a cipher, or that similar inputs give similar hashes' },
  'cs-hash-unique': { name: 'Thinking hashes never collide',
    student: 'There are far more possible inputs than hash values, so some inputs must share a hash. A good hash only makes such pairs very hard to find.',
    parent: 'thinks every input gets its own unique hash value' },
  'cs-pigeonhole-off': { name: 'Pigeonhole off by one',
    student: 'With N hash values, N inputs could all differ. It takes N + 1 to be certain two share a value.',
    parent: 'is one out when working out how many inputs guarantee a shared hash value' },
  'cs-birthday-bound': { name: 'Mixing up “likely” and “certain” collisions',
    student: 'Certain needs one more input than there are hash values. Likely comes much sooner: after about √N inputs (the birthday effect).',
    parent: 'confuses when a hash collision becomes likely (about √N tries) with when it is guaranteed (N + 1)' },
  'cs-salt-purpose': { name: 'Misunderstanding what a salt is for',
    student: 'A salt is random, different for every user and stored openly next to the hash. It makes identical passwords hash differently, so each account must be attacked separately.',
    parent: 'thinks a salt is a secret key, or that it makes no difference to how much work an attacker has' },
  'cs-fast-hash': { name: 'A fast hash is best for passwords',
    student: 'For passwords, slow is good: a hash that takes a fraction of a second barely delays a login but makes billions of guesses take far too long.',
    parent: 'thinks a fast hash is the best way to store passwords' },
  // Public-key cryptography
  'cs-modpow-multiply': { name: 'Multiplying instead of raising to a power',
    student: '`gˣ` multiplies g by itself x times: 3⁴ = 3 × 3 × 3 × 3 = 81, not 3 × 4.',
    parent: 'multiplies the base by the exponent instead of working out the power' },
  'cs-dh-combine': { name: 'Combining the wrong numbers in Diffie–Hellman',
    student: 'Send gᵃ mod p, never a itself. The shared secret is the other person’s public number raised to your own secret: Bᵃ mod p.',
    parent: 'combines the wrong numbers in a Diffie–Hellman exchange, for example multiplies the two public numbers or sends the secret itself' },
  'cs-key-swap': { name: 'Swapping the public and private keys',
    student: 'Lock with the recipient’s public key; only their private key unlocks. Sign with your own private key; anyone checks it with your public key.',
    parent: 'mixes up which key (public or private) encrypts, decrypts, signs and verifies' },
  'cs-phi-n': { name: 'Using n instead of φ(n)',
    student: 'The exponents e and d undo each other modulo φ(n) = (p − 1)(q − 1), not modulo n. The message itself is worked mod n.',
    parent: 'uses n where RSA needs φ(n) = (p − 1)(q − 1), or the other way round' },
  'cs-sign-hides': { name: 'Thinking a signature hides the message',
    student: 'A signature proves who sent a message and that it hasn’t changed. The message itself stays readable; hiding it needs encryption.',
    parent: 'thinks signing a message keeps it secret, or that it must be decrypted before a signature can be checked' }
};

// ---------- ciphers (Tier 3) ----------
const WORDS_SHORT = ['ZOO', 'YES', 'WAX', 'TOY', 'SKY', 'FOX', 'WAY', 'OWL', 'RAW', 'ZIP', 'BUZZ', 'YAWN', 'STAY', 'TUSK', 'VOWS', 'WAVY', 'ZEST', 'SWIM', 'QUIZ', 'TREK'];
const WORDS_VIG = ['MEET', 'CAMP', 'RIVER', 'NORTH', 'SOUTH', 'TRAIN', 'TOWER', 'WATER', 'GREEN', 'STORM', 'CLOUD', 'PLAN', 'GARDEN', 'BRIDGE'];
const KEYS_VIG = ['BE', 'CAT', 'DOG', 'KEY', 'BIG', 'ICE', 'FIG', 'GO', 'HI', 'EGG', 'SUN', 'JAM'];

function caesarWordItem(r: Rng, word: string, k: number, prompt: string, context?: string): Item {
  const correct = shiftWord(word, k);
  const slip = [...word].map((c) => (num(c) + k > 25 ? ch(num(c) + k + 1) : ch(num(c) + k))).join('');
  return mk(r, 'ciphers', prompt, correct,
    [[shiftWord(word, -k), 'cs-shift-direction'], [shiftWord(word, k - 1), 'cs-shift-off-by-one'], [slip, 'cs-cipher-wrap'],
      [shiftWord(word, k + 1), 'cs-shift-off-by-one'], [shiftWord(word, k + 2), undefined]],
    ['Number the letters A = 0, B = 1, …, Z = 25 and add the key to each', ...uniq(word).map((c) => shiftLine(c, k)), `So ${word} becomes ${correct}`],
    'Add the key to each letter’s number. Past Z (25), carry on from A (0).', context);
}

function letterItem(r: Rng, c: string, k: number, decrypt: boolean, prompt: string, context?: string): Item {
  const v = num(c);
  if (!decrypt) {
    const wraps = v + k > 25;
    return mk(r, 'ciphers', prompt, ch(v + k),
      [[ch(v - k), 'cs-shift-direction'], [ch(v + k - 1), 'cs-shift-off-by-one'], ...(wraps ? [['Z', 'cs-cipher-wrap']] as W : []),
        [ch(v + k + 1), wraps ? 'cs-cipher-wrap' : 'cs-shift-off-by-one'], [ch(v + k + 2), undefined]],
      ['Number the letters A = 0, …, Z = 25', shiftLine(c, k), ...(wraps ? ['Past Z the count carries on from A, like a clock'] : []), `So ${c} becomes ${ch(v + k)}`],
      `Count ${k} jumps forward from ${c}, carrying on from A if you pass Z.`, context);
  }
  const wraps = v - k < 0;
  return mk(r, 'ciphers', prompt, ch(v - k),
    [[ch(v + k), 'cs-shift-direction'], [ch(v - k + 1), 'cs-shift-off-by-one'], ...(wraps ? [['A', 'cs-cipher-wrap']] as W : []),
      [ch(v - k - 1), wraps ? 'cs-cipher-wrap' : 'cs-shift-off-by-one'], [ch(v - k - 2), undefined]],
    ['To decrypt, shift back: subtract the key', shiftLine(c, -k), ...(wraps ? ['Before A the count carries on back from Z'] : []), `So the original letter was ${ch(v - k)}`],
    `Count ${k} jumps backward from ${c}, carrying on from Z if you pass A.`, context);
}

function findKeyItem(r: Rng, p: string, k: number, prompt: string, context?: string): Item {
  const c = ch(num(p) + k), vp = num(p), vc = num(c);
  const diff = vc - vp;
  return mk(r, 'ciphers', prompt, String(k),
    [[String(26 - k), 'cs-shift-direction'], [String(k + 1), 'cs-shift-off-by-one'], ...(diff < 0 ? [[sg(diff), 'cs-cipher-wrap']] as W : []),
      [String(k - 1), 'cs-shift-off-by-one'], [String(k + 2), undefined]],
    [`${p} = ${vp} and ${c} = ${vc}`,
      diff >= 0 ? `Key = ${vc} − ${vp} = ${k}` : `${vc} − ${vp} = ${sg(diff)}, so the shift wrapped past Z: ${sg(diff)} + 26 = ${k}`,
      `Check: ${shiftLine(p, k)}`],
    'Ciphertext number minus plaintext number. If it comes out negative, add 26.', context);
}

function modItem(r: Rng, n: number, m: number, prompt: string, context?: string): Item {
  const q = Math.floor(n / m), rem = n % m;
  return mk(r, 'ciphers', prompt, String(rem),
    [[String(q), 'cs-mod-quotient'], [String(n - m), 'cs-cipher-wrap'], [String(rem + 1), undefined], [String(m - rem), undefined], [String(rem + 2), undefined]],
    [`${n} ÷ ${m} = ${q} remainder ${rem}`, `Check: ${q} × ${m} = ${q * m}, and ${n} − ${q * m} = ${rem}`, `So ${n} mod ${m} = ${rem}`],
    'Take away as many whole lots of the modulus as you can. What is left over?', context);
}

function letterSumItem(r: Rng, a: number, k: number, prompt: string, context?: string): Item {
  const s = a + k, ans = s % 26;
  return mk(r, 'ciphers', prompt, String(ans),
    [[String(s), 'cs-cipher-wrap'], [String(Math.floor(s / 26)), 'cs-mod-quotient'], [String(ans + 1), 'cs-shift-off-by-one'], [String(md(ans - 1, 26)), undefined], [String(ans + 2), undefined]],
    [`${a} + ${k} = ${s}`, s >= 26 ? `${s} is past 25, so take away 26: ${s} − 26 = ${ans}` : `${s} is already between 0 and 25`, `So (${a} + ${k}) mod 26 = ${ans}, the letter ${ch(ans)}`],
    'Add first, then keep only the remainder after dividing by 26.', context);
}

function clockItem(r: Rng, h: number, t: number, prompt: string, context?: string): Item {
  const s = h + t, ans = s % 24, q = Math.floor(s / 24);
  // "24:00" can mean midnight, so it is never offered as a wrong answer
  const wr: W = [[`${s}:00`, 'cs-cipher-wrap'], [hh(q), 'cs-mod-quotient'], ...(s >= 48 ? [[`${s - 24}:00`, 'cs-cipher-wrap']] as W : []),
    [hh((s + 1) % 24), undefined], [hh((s + 23) % 24), undefined], [hh((s + 2) % 24), undefined]];
  return mk(r, 'ciphers', prompt, hh(ans), wr.filter(([w]) => w !== '24:00'),
    [`${h} + ${t} = ${s} hours on the clock`, `A day has 24 hours, so take the remainder: ${s} ÷ 24 = ${q} remainder ${ans}`, `${s} mod 24 = ${ans}, so it is ${hh(ans)}${q ? ` (${q === 1 ? 'the next day' : `${q} days later`})` : ''}`],
    'Clock arithmetic: after 23:00 the hours start again from 00:00.', context);
}

function vigItem(r: Rng, word: string, key: string, prompt: string, context?: string): Item {
  const kv = [...key].map(num), L = kv.length;
  const at = (i: number) => kv[i % L];
  const enc = (f: (c: string, i: number) => number) => [...word].map((c, i) => ch(num(c) + f(c, i))).join('');
  const correct = enc((_, i) => at(i));
  const stream = [...word].map((_, i) => key[i % L]).join('');
  return mk(r, 'ciphers', prompt, correct,
    [[shiftWord(word, kv[0]), 'cs-vigenere-cycle'], [enc((_, i) => (i < L ? kv[i] : 0)), 'cs-vigenere-cycle'], [enc((_, i) => at(i) + 1), 'cs-shift-off-by-one'],
      [enc((_, i) => -at(i)), 'cs-shift-direction'], [enc((_, i) => at(i + 1)), undefined]],
    [`Key letters as shifts: ${[...new Set(key)].map((c) => `${c} = ${num(c)}`).join(', ')}`,
      `Repeat the key under the message: ${word} over ${stream}`,
      ...[...word].map((c, i) => shiftLine(c, at(i))), `So ${word} becomes ${correct}`],
    'Each key letter is a Caesar shift (A = 0). Use them in turn and start the key again when it runs out.', context);
}

function vigSpaceItem(r: Rng, len: number, prompt: string, context?: string): Item {
  return mk(r, 'ciphers', prompt, grp(26 ** len),
    [[grp(26 * len), 'cs-keyspace'], [grp(Array.from({ length: len }, (_, i) => 26 - i).reduce((a, b) => a * b, 1)), 'cs-keyspace'], [grp(26 ** (len - 1)), undefined], [grp(25 ** len), undefined]],
    [`Each of the ${len} key letters has 26 choices`, `Choices multiply: ${Array(len).fill('26').join(' × ')} = 26${sup(len)}`, `26${sup(len)} = ${grp(26 ** len)}`],
    'For each choice of the first letter, how many choices are there for the second?', context);
}

function subSpaceItem(r: Rng, n: number, prompt: string, context?: string): Item {
  const seq = Array.from({ length: n }, (_, i) => n - i);
  return mk(r, 'ciphers', prompt, grp(fact(n)),
    [[grp(n ** n), 'cs-keyspace'], [grp((n * (n + 1)) / 2), 'cs-keyspace'], [grp(n * n), undefined], [grp(fact(n - 1)), undefined]],
    [`The first letter can go to any of ${n} letters, the next to any of the ${n - 1} left, and so on`, `${seq.join(' × ')} = ${grp(fact(n))}`,
      `This is ${n}! (“${n} factorial”). For the whole alphabet it is 26!, about 4 × 10²⁶`],
    'Once a letter is used it can’t be used again. How many choices are left each time?', context);
}

function cipherGen(r: Rng): Item {
  const t = r();
  if (t < 0.18) {
    const w = pick(r, WORDS_SHORT), k = int(r, 2, 11);
    return caesarWordItem(r, w, k, pick(r, [`Encrypt ${w} with a Caesar shift of ${k}.`, `A Caesar cipher has key ${k}. What is the ciphertext for ${w}?`]));
  }
  if (t < 0.32) {
    const k = int(r, 3, 11);
    if (r() < 0.55) {
      const c = ch(int(r, 18, 25));
      return letterItem(r, c, k, false, `With a Caesar shift of ${k}, what does the letter ${c} become?`);
    }
    const c = ch(int(r, 0, 7));
    return letterItem(r, c, k, true, `A message was encrypted with a Caesar shift of ${k}. One ciphertext letter is ${c}. What was the original letter?`);
  }
  if (t < 0.45) {
    const p = ch(int(r, 0, 25)), k = int(r, 3, 11);
    return findKeyItem(r, p, k, `A Caesar cipher turned the letter ${p} into ${ch(num(p) + k)}. What was the key (the size of the shift)?`);
  }
  if (t < 0.62) {
    const kind = r();
    if (kind < 0.4) {
      const m = int(r, 5, 12), n = int(r, 30, 99);
      return modItem(r, n, m, pick(r, [`What is ${n} mod ${m}?`, `In clock arithmetic modulo ${m}, what is ${n} mod ${m}?`]));
    }
    if (kind < 0.7) {
      const a = int(r, 15, 25), k = int(r, 11, 25);
      return letterSumItem(r, a, k, `A Caesar shift works out (letter + key) mod 26, with A = 0 … Z = 25. What is (${a} + ${k}) mod 26?`);
    }
    const h = int(r, 13, 23), t2 = int(r, 11, 60);
    return clockItem(r, h, t2, `It is ${hh(h)} now. What time will it be ${t2} hours from now, on a 24-hour clock?`);
  }
  if (t < 0.8) {
    const w = pick(r, WORDS_VIG), key = pick(r, KEYS_VIG);
    return vigItem(r, w, key, `Encrypt ${w} with the Vigenère key ${key}.`);
  }
  if (r() < 0.55) {
    const len = int(r, 2, 5);
    return vigSpaceItem(r, len, `A Vigenère key is ${len} letters long, and each letter can be any of the 26. How many different keys are there?`);
  }
  const n = int(r, 4, 6);
  return subSpaceItem(r, n, `A mini substitution cipher scrambles just the ${n} letters ${AZ.slice(0, n).split('').join(', ')}: each one is swapped for one of those letters, no two the same. How many different keys are there?`);
}

const GEN_CIPHERS: Gen = {
  gen: cipherGen,
  real(r, interests) {
    const R = 'Real world';
    const t = byInterest(r, [
      { tag: 'travel' as Interest, make: () => {
        const h = int(r, 18, 23), t2 = int(r, 7, 30);
        return clockItem(r, h, t2, `A night train leaves at ${hh(h)} and the journey takes ${t2} hours. What time does it arrive, on the 24-hour clock?`, R);
      } },
      { tag: 'travel' as Interest, make: () => {
        const w = pick(r, ['YORK', 'OSLO', 'ROME', 'TOKYO', 'WALES', 'SYDNEY']), k = int(r, 3, 9);
        return caesarWordItem(r, w, k, `A travel blog’s puzzle page hides the city ${w} with a Caesar shift of ${k}. What is the ciphertext?`, R);
      } },
      { tag: 'sport' as Interest, make: () => {
        const w = pick(r, ['PASS', 'WING', 'ZONE', 'WALL', 'PRESS', 'SWITCH']), k = int(r, 3, 9);
        return caesarWordItem(r, w, k, `A coach writes the move ${w} on the whiteboard in a Caesar cipher with a shift of ${k}, so the other team can’t read it. What does she write?`, R);
      } },
      { tag: 'music' as Interest, make: () => {
        const w = pick(r, ['TUNE', 'SONG', 'BASS', 'VERSE', 'DRUMS', 'CHORD']), key = pick(r, ['DO', 'MI', 'FA', 'LA']);
        return vigItem(r, w, key, `A songwriter hides the working title ${w} with the Vigenère key ${key}. What is the ciphertext?`, R);
      } },
      { tag: 'gaming' as Interest, make: () => {
        const len = int(r, 3, 5);
        return vigSpaceItem(r, len, `A puzzle game locks a secret door with a Vigenère key ${len} letters long. How many keys would a player have to try, at most, to be sure of opening it?`, R);
      } },
      { tag: 'gaming' as Interest, make: () => {
        const p = ch(int(r, 14, 25)), k = int(r, 4, 11);
        return findKeyItem(r, p, k, `In an escape-room game, the clue letter ${p} appears as ${ch(num(p) + k)} in a note written in a Caesar cipher. What shift was used?`, R);
      } },
      { tag: 'nature' as Interest, make: () => {
        const p = ch(int(r, 16, 25)), k = int(r, 3, 10);
        return findKeyItem(r, p, k, `A geocache clue on a nature trail is written in a Caesar cipher. You work out that the letter ${p} became ${ch(num(p) + k)}. What is the shift?`, R);
      } },
      { tag: 'food' as Interest, make: () => {
        const w = pick(r, ['BASIL', 'CURRY', 'THYME', 'HONEY', 'YOLK', 'ZEST']), k = int(r, 3, 9);
        return caesarWordItem(r, w, k, `A chef codes the secret ingredient ${w} with a Caesar shift of ${k}. What goes on the recipe card?`, R);
      } }
    ], interests);
    return t.make();
  }
};

// ---------- hashing (Tier 5) ----------
/** Letter values for the toy hash: A = 1 … Z = 26 */
const lv = (c: string) => num(c) + 1;
const lsum = (w: string) => [...w].reduce((s, c) => s + lv(c), 0);
const HASH_WORDS = ['CAT', 'DOG', 'SUN', 'MOON', 'STAR', 'TREE', 'FISH', 'BIRD', 'ROSE', 'WOLF', 'LAMP', 'KITE', 'BOAT', 'RAIN', 'SNOW'];
const ANAGRAMS: [string, string][] = [['LEMON', 'MELON'], ['HEART', 'EARTH'], ['NIGHT', 'THING'], ['STUDY', 'DUSTY'], ['LISTEN', 'SILENT'],
  ['POOL', 'LOOP'], ['STAR', 'RATS'], ['SPOT', 'STOP'], ['EVIL', 'LIVE'], ['NOTES', 'STONE'], ['ANGEL', 'GLEAN'], ['DIARY', 'DAIRY']];
const DECOYS = ['LEMONS', 'HEARD', 'LIGHT', 'STORM', 'RIVER', 'POLL', 'STAY', 'LIVER', 'PLANT', 'CLOUD', 'TRAIN', 'BREAD', 'MAPLE', 'TIGER', 'OCEAN', 'STOOL', 'NIGHTS', 'DUSK'];
const NONE_UNIQUE = 'None: different inputs always get different hashes';

function toyHashItem(r: Rng, word: string, m: number, prompt: string, context?: string): Item {
  const s = lsum(word), h = s % m, q = Math.floor(s / m);
  return mk(r, 'hashing', prompt, String(h),
    [[String(s), 'cs-cipher-wrap'], [String(q), 'cs-mod-quotient'], [String((s - word.length) % m), undefined], [String((h + 1) % m), undefined], [String((h + 2) % m), undefined], [String((h + 3) % m), undefined]],
    [`Letter values: ${[...word].map((c) => `${c} = ${lv(c)}`).join(', ')}`, `Sum: ${[...word].map(lv).join(' + ')} = ${s}`,
      `${s} ÷ ${m} = ${q} remainder ${h}`, `So h(${word}) = ${h}`],
    `Add the letter values, then keep only the remainder after dividing by ${m}.`, context);
}

function anagramItem(r: Rng): Item {
  const pair = pick(r, ANAGRAMS);
  const [target, partner] = r() < 0.5 ? pair : [pair[1], pair[0]];
  const m = pick(r, [7, 9, 10, 11, 13]);
  const hs = lsum(target) % m;
  const decoys = shuffle(r, DECOYS.filter((d) => lsum(d) % m !== hs)).slice(0, 2);
  return mk(r, 'hashing', `A toy hash adds the letter values (A = 1, B = 2, …, Z = 26) and takes the remainder mod ${m}. Which word gets the same hash as ${target}?`, partner,
    [[NONE_UNIQUE, 'cs-hash-unique'], ...decoys.map((d) => [d, undefined] as [string, undefined])],
    [`${partner} uses exactly the same letters as ${target}, just in a different order`, `Adding doesn’t care about order, so both sums are ${lsum(target)}, and ${lsum(target)} mod ${m} = ${hs} for both`,
      ...decoys.map((d) => `${d}: sum ${lsum(d)}, hash ${lsum(d) % m}`), 'A collision! A real hash mixes in the position of each letter so this can’t happen so easily'],
    'Does adding letter values care about the order of the letters?');
}

function numCollisionItem(r: Rng): Item {
  const m = int(r, 7, 13), x = int(r, 10, 60), k = int(r, 1, 3);
  const y = x + k * m;
  return mk(r, 'hashing', `A hash table puts key n in slot h(n) = n mod ${m}. Which of these keys lands in the same slot as ${x}?`, String(y),
    [[NONE_UNIQUE, 'cs-hash-unique'], [String(x + m + 1), undefined], [String(x + m - 1), undefined], [String(x + 1), undefined]],
    [`h(${x}) = ${x} mod ${m} = ${x % m}`, `${y} = ${x} + ${k} × ${m}, so it leaves the same remainder: h(${y}) = ${y % m}`, `Any two keys that differ by a multiple of ${m} collide`],
    `Which key differs from ${x} by a whole number of ${m}s?`);
}

function pigeonItem(r: Rng, m: number, prompt: string, context?: string): Item {
  const root = Math.round(Math.sqrt(m));
  return mk(r, 'hashing', prompt, grp(m + 1),
    [[grp(m), 'cs-pigeonhole-off'], ['No number: a good hash never repeats', 'cs-hash-unique'], ...(root * root === m ? [[grp(root), 'cs-birthday-bound']] as W : []),
      [grp(m - 1), 'cs-pigeonhole-off'], [grp(2 * m), undefined]],
    [`There are ${grp(m)} possible hash values: think of them as ${grp(m)} pigeonholes`, `${grp(m)} inputs could each land in a different hole`,
      `One more input, number ${grp(m + 1)}, has to land in a hole that is already taken`],
    'If every input so far had a different hash, how many could there be at most?', context);
}

function birthdayItem(r: Rng, b: number, prompt: string, context?: string): Item {
  const half = b / 2;
  return mk(r, 'hashing', prompt, `About 2${sup(half)}`,
    [[`About 2${sup(b)}`, 'cs-birthday-bound'], [`About 2${sup(b - 1)}`, 'cs-birthday-bound'], [`Exactly 2${sup(b)} + 1`, 'cs-birthday-bound'], [`About ${half}`, undefined]],
    [`A ${b}-bit hash has N = 2${sup(b)} possible values`, 'Birthday effect: a repeat becomes likely after about √N inputs, far fewer than N',
      `√(2${sup(b)}) = 2${sup(half)}${half <= 20 ? ` = ${grp(2 ** half)}` : ''}`],
    'Think of the birthday puzzle: only 23 people for 365 days. Is that close to 365, or to √365?', context);
}

function saltItem(r: Rng, words: number, users: number, prompt: string, context?: string): Item {
  return mk(r, 'hashing', prompt, grp(words * users),
    [[grp(words), 'cs-salt-purpose'], [grp(words + users), undefined], [grp(users), undefined], [grp(words * users * 2), undefined]],
    [`Without salts, each list password would be hashed once (${grp(words)} hashes) and checked against every account at once`,
      'With a different salt per account, the same password gives a different hash on every account',
      `So every guess must be hashed again for each account: ${grp(words)} × ${grp(users)} = ${grp(words * users)}`],
    'Can one hash of a guess be checked against every account, when each account has its own salt?', context);
}

function workItem(r: Rng): Item {
  const g = 10 ** int(r, 8, 10), f = pick(r, [1000, 10000, 100000]);
  return mk(r, 'hashing', `A site’s security team finds that a guessing program can test ${grp(g)} passwords per second against its fast hash. They switch to a password hash that is ${grp(f)} times slower. How many guesses per second can the program test now?`, grp(g / f),
    [[grp(g), 'cs-fast-hash'], [grp(g * f), undefined], [grp((g / f) * 10), undefined], [grp(g / f / 10), undefined]],
    [`Each guess now takes ${grp(f)} times as long to hash`, `${grp(g)} ÷ ${grp(f)} = ${grp(g / f)} guesses per second`,
      'A user logging in waits a fraction of a second once; an attacker trying billions of guesses waits that long for every one'],
    'If each guess takes longer, do you get more or fewer guesses each second?');
}

const HASH_CONCEPTS: CQ[] = [
  { q: 'You forget your password on a website that stores only salted password hashes. What can the site do?',
    a: 'Let you set a new password: it can’t work out the old one from the hash',
    w: [['Decrypt the stored hash and email your password to you', 'cs-hash-reversible'], ['Send you the salt, which unlocks the password', 'cs-salt-purpose'],
      ['Look the hash up in its table to read the password back', 'cs-hash-reversible']],
    steps: ['A hash is one-way: there is no key that runs it backwards', 'The site only ever checks whether hash(what you typed) matches the stored hash', 'So it can only let you choose a new password'],
    nudge: 'Is there a key that turns a hash back into the password?' },
  { q: 'Why does a website add a random salt to each password before hashing it?',
    a: 'So identical passwords get different hashes, and ready-made tables of hashes are useless',
    w: [['So the site can decrypt the password later if needed', 'cs-hash-reversible'], ['The salt is a secret key, so the hash is safe as long as the salt stays hidden', 'cs-salt-purpose'],
      ['To make sure no two hashes can ever be the same', 'cs-hash-unique']],
    steps: ['Without salt, everyone who picks “sunshine1” gets the same hash, so cracking it once cracks them all', 'A salt is random and different for each account, stored openly beside the hash', 'Now the same password hashes differently on every account, so each one must be attacked on its own'],
    nudge: 'Two people choose the same password. What does the salt change about their stored hashes?' },
  { q: 'Which is the safest way for a website to store its users’ passwords?',
    a: 'A slow, salted password hash such as Argon2 or bcrypt',
    w: [['A fast hash such as SHA-256, so logins are quick', 'cs-fast-hash'], ['Encrypted with a key kept on the same server', 'cs-hash-reversible'],
      ['A fast hash with one salt shared by every user', 'cs-salt-purpose']],
    steps: ['Hashing, not encryption: there is no key for a thief to steal', 'A unique salt per user stops one guess being checked against every account', 'A deliberately slow hash makes each guess take real time, so billions of guesses become impractical'],
    nudge: 'Think about what helps an attacker who has stolen the whole database.' },
  { q: 'Two inputs differ by just one letter, “cat” and “cot”. How do their SHA-256 hashes compare?',
    a: 'They look completely different: about half of the 256 bits change',
    w: [['They differ in only one or two places, like the words', 'cs-hash-reversible'], ['They are identical, because the words are so alike', 'cs-hash-unique'],
      ['The hash of “cot” is the hash of “cat” plus a fixed amount', 'cs-hash-reversible']],
    steps: ['A good hash has the avalanche effect: any small change scrambles the whole output', 'So similar inputs give unrelated-looking hashes', 'That is why you can’t home in on a password by trying inputs “close” to it'],
    nudge: 'If similar inputs gave similar hashes, what would that let an attacker do?' },
  { q: 'Which statement is true of hashing but not of encryption?',
    a: 'There is no key and no way to run it backwards',
    w: [['You need the right key to read the result', 'cs-hash-reversible'], ['Every input gets its own unique output', 'cs-hash-unique'], ['The output is always longer than the input', undefined]],
    steps: ['Encryption uses a key, and whoever has the key can decrypt', 'A hash squeezes any input into a fixed size, throwing information away, so it can’t be undone', 'The only way to find an input is to guess and check'],
    nudge: 'Which one is meant to be undone by the right person?' },
  { q: 'A login system stores hashes made with 100 000 rounds of hashing instead of one. Why?',
    a: 'Each guess takes an attacker 100 000 times longer, but a login barely notices',
    w: [['It doesn’t help: one fast round is safer because it finishes sooner', 'cs-fast-hash'], ['More rounds let the site reverse the hash if it needs to', 'cs-hash-reversible'],
      ['More rounds stop any two passwords from ever sharing a hash', 'cs-hash-unique']],
    steps: ['A user logs in once and waits, say, a tenth of a second', 'An attacker testing billions of guesses waits that tenth of a second for every guess', 'Slow hashing hurts the attacker far more than the user'],
    nudge: 'Who hashes once, and who hashes billions of times?' },
  { q: 'How many people must be in a room before it is more likely than not that two share a birthday (365 days, ignoring 29 February)?',
    a: '23',
    w: [['183', 'cs-birthday-bound'], ['366', 'cs-birthday-bound'], ['365', 'cs-pigeonhole-off']],
    steps: ['With 23 people there are 23 × 22 ÷ 2 = 253 different pairs, and each pair might match', 'The chance that all 23 birthdays differ falls to about 49%', 'So a match is already more likely than not: about √365 ≈ 19 is the right size, not 365'],
    nudge: 'Count pairs of people, not people. How many pairs do 23 people make?' }
];

function hashGen(r: Rng): Item {
  const t = r();
  if (t < 0.16) {
    const w = pick(r, HASH_WORDS), m = pick(r, [7, 9, 10, 11, 13]);
    return toyHashItem(r, w, m, `A toy hash adds the letter values (A = 1, B = 2, …, Z = 26) and takes the remainder mod ${m}. What is the hash of ${w}?`);
  }
  if (t < 0.26) return anagramItem(r);
  if (t < 0.34) return numCollisionItem(r);
  if (t < 0.48) {
    if (r() < 0.5) {
      const b = pick(r, [4, 8, 10, 12, 16]);
      return pigeonItem(r, 2 ** b, `A hash function gives ${b}-bit outputs, so there are 2${sup(b)} = ${grp(2 ** b)} possible values. What is the smallest number of different inputs that guarantees two of them share a hash?`);
    }
    const m = pick(r, [10, 50, 100, 365, 1000]);
    return pigeonItem(r, m, `A hash table has ${grp(m)} slots, numbered 0 to ${grp(m - 1)}. How many keys must you insert to be certain that two land in the same slot?`);
  }
  if (t < 0.58) {
    const b = pick(r, [16, 20, 24, 32, 40, 64, 128]);
    return birthdayItem(r, b, `A hash function gives ${b}-bit outputs. About how many random inputs do you need before it becomes likely (better than even) that two share a hash?`);
  }
  if (t < 0.68) {
    const w = pick(r, [100, 500, 1000, 10000]), u = pick(r, [20, 50, 200, 1000, 5000]);
    return saltItem(r, w, u, `A leaked password file holds ${grp(u)} accounts, each with its own random salt. To test how strong it is, a checker tries a list of ${grp(w)} common passwords on every account. How many hashes must it compute?`);
  }
  if (t < 0.74) return workItem(r);
  return conceptItem(r, 'hashing', pick(r, HASH_CONCEPTS));
}

const GEN_HASHING: Gen = {
  gen: hashGen,
  real(r, interests) {
    const R = 'Real world';
    const t = byInterest(r, [
      { tag: 'travel' as Interest, make: () => {
        const code = pick(r, ['LHR', 'MAN', 'GLA', 'BRS', 'NCL', 'JFK', 'CDG', 'AMS', 'OSL', 'SYD']), m = pick(r, [7, 9, 11, 13]);
        return toyHashItem(r, code, m, `An airport’s baggage system sends each bag to one of ${m} chutes using h = (sum of letter values, A = 1 … Z = 26) mod ${m}. Which chute does a bag for ${code} go to?`, R);
      } },
      { tag: 'sport' as Interest, make: () => {
        const m = pick(r, [50, 100, 200, 500]);
        return pigeonItem(r, m, `A running club’s app files each member under a hash value from 0 to ${m - 1}. What is the smallest number of members that guarantees two share a value?`, R);
      } },
      { tag: 'music' as Interest, make: () => {
        const b = pick(r, [24, 32, 40]);
        return birthdayItem(r, b, `A music app gives every song a ${b}-bit fingerprint (a hash of the audio). Roughly how many songs could a library hold before two different songs are likely to share a fingerprint?`, R);
      } },
      { tag: 'gaming' as Interest, make: () => {
        const u = pick(r, [500, 2000, 10000]), w = pick(r, [100, 1000, 5000]);
        return saltItem(r, w, u, `A game studio tests its own login database: ${grp(u)} player accounts, each with its own salt. Its checker tries ${grp(w)} common passwords on every account. How many hashes must it compute?`, R);
      } },
      { tag: 'nature' as Interest, make: () => {
        const b = pick(r, [8, 10, 12]);
        return pigeonItem(r, 2 ** b, `A bird-ringing survey labels each record with ${b === 8 ? 'an' : 'a'} ${b}-bit hash, so there are ${grp(2 ** b)} possible labels. How many records guarantee that two share a label?`, R);
      } },
      { tag: 'food' as Interest, make: () => {
        const w = pick(r, ['SOUP', 'STEW', 'CAKE', 'TART', 'CURRY', 'PASTA', 'TOAST']), m = pick(r, [7, 9, 11, 13]);
        return toyHashItem(r, w, m, `A recipe app files each recipe in one of ${m} buckets using h = (sum of letter values, A = 1 … Z = 26) mod ${m}. Which bucket does ${w} go in?`, R);
      } }
    ], interests);
    return t.make();
  }
};

// ---------- public-key cryptography (Tier 6) ----------
const DH: [number, number][] = [[11, 2], [13, 2], [17, 3], [19, 2], [23, 5], [29, 2], [31, 3]]; // prime p and a generator g
interface RsaKey { p: number; q: number; n: number; phi: number; e: number; d: number }
const RSA: RsaKey[] = [];
for (const p of [3, 5, 7]) for (const q of [11, 13, 17, 19, 23]) {
  const n = p * q, phi = (p - 1) * (q - 1);
  if (n > 100) continue;
  for (const e of [3, 5, 7, 11, 13]) {
    if (gcd(e, phi) !== 1 || e >= phi) continue;
    let d = 1;
    while ((e * d) % phi !== 1) d++;
    if (d !== e) RSA.push({ p, q, n, phi, e, d });
  }
}
const RSA_EASY = RSA.filter((k) => k.d <= 15);  // small d: decrypt and sign by hand
const RSA_ENC = RSA.filter((k) => k.e <= 7);    // small e: encrypt and verify by hand
const big = (x: number) => x <= 1e6;
/** Bob's secret b: 2 … 8, different from a, and never making the shared secret 1 */
function pickB(r: Rng, p: number, a: number): number {
  const ok = [2, 3, 4, 5, 6, 7, 8].filter((b) => b !== a && (a * b) % (p - 1) !== 0);
  return pick(r, ok);
}

/** A message number 2 … 12 that doesn't encrypt to itself */
function pickMsg(r: Rng, k: RsaKey, exp: number): number {
  const ok = Array.from({ length: Math.min(k.n - 1, 12) - 1 }, (_, i) => i + 2).filter((m) => powMod(m, exp, k.n) !== m);
  return pick(r, ok);
}

function modPowItem(r: Rng, g: number, x: number, p: number, prompt: string, context?: string): Item {
  const c = powMod(g, x, p), raw = g ** x;
  return mk(r, 'pubkey', prompt, String(c),
    [[String((g * x) % p), 'cs-modpow-multiply'], ...(big(raw) && raw >= p ? [[grp(raw), 'cs-cipher-wrap']] as W : []), [String(g * x), 'cs-modpow-multiply'], [String(powMod(g, x - 1, p)), undefined],
      [String(powMod(x, g, p)), undefined], [String((c + 1) % p), undefined], [String((c + 2) % p), undefined], [String((c + 3) % p), undefined]],
    powSteps(g, x, p), 'Never work out the whole power: reduce mod p after every multiplication.', context);
}

function dhPublicItem(r: Rng, p: number, g: number, a: number, prompt: string, context?: string): Item {
  const A = powMod(g, a, p), raw = g ** a;
  return mk(r, 'pubkey', prompt, String(A),
    [[String(a), 'cs-dh-combine'], [String((g * a) % p), 'cs-modpow-multiply'], ...(big(raw) && raw >= p ? [[grp(raw), 'cs-cipher-wrap']] as W : []), [String(g * a), 'cs-modpow-multiply'],
      [String(powMod(g, a - 1, p)), undefined], [String((A + 1) % p), undefined], [String((A + 2) % p), undefined]],
    ['The secret a never leaves; what is sent is A = gᵃ mod p', ...powSteps(g, a, p)],
    'Send g to the power of the secret, reduced mod p, never the secret itself.', context);
}

function dhSecretItem(r: Rng, p: number, g: number, a: number, b: number, prompt: string, context?: string): Item {
  const A = powMod(g, a, p), B = powMod(g, b, p), s = powMod(B, a, p);
  return mk(r, 'pubkey', prompt, String(s),
    [[String((A * B) % p), 'cs-dh-combine'], [String(A), 'cs-dh-combine'], [String((B * a) % p), 'cs-modpow-multiply'], [String(powMod(g, a + b, p)), 'cs-dh-combine'],
      [String((s + 1) % p), undefined], [String((s + 2) % p), undefined]],
    [`Raise the other side’s public number to your own secret: s = Bᵃ mod p = ${B}${sup(a)} mod ${p}`, ...powSteps(B, a, p),
      `Check from Bob’s side (his secret is b = ${b}, A = ${A}): Aᵇ = ${A}${sup(b)} mod ${p} = ${powMod(A, b, p)}, the same`],
    'Each side raises the number it received to its own secret.', context);
}

function phiItem(r: Rng, k: RsaKey): Item {
  return mk(r, 'pubkey', `An RSA key uses the primes p = ${k.p} and q = ${k.q}. What is φ(n)?`, String(k.phi),
    [[String(k.n), 'cs-phi-n'], [String(k.n - 1), 'cs-phi-n'], [String(k.p + k.q - 2), undefined], [String(k.p * (k.q - 1)), undefined]],
    [`n = ${k.p} × ${k.q} = ${k.n}`, `φ(n) = (p − 1)(q − 1) = ${k.p - 1} × ${k.q - 1} = ${k.phi}`, `It counts the numbers from 1 to ${k.n} that share no factor with ${k.n}`],
    'φ(n) for two primes multiplies one less than each prime.');
}

function dItem(r: Rng, k: RsaKey): Item {
  const valid = (w: number) => w > 0 && w < k.n && (k.e * w) % k.phi !== 1;
  let invN = 0;
  if (gcd(k.e, k.n) === 1) { invN = 1; while ((k.e * invN) % k.n !== 1) invN++; }
  const mult = (k.e * k.d - 1) / k.phi;
  const tries = Array.from({ length: mult }, (_, i) => 1 + (i + 1) * k.phi);
  const wr: W = [[String(invN), 'cs-phi-n'], [String(k.e), 'cs-key-swap'], [String(k.phi - k.d), undefined], [String(k.d + 2), undefined], [String(k.d - 2), undefined], [String(k.d + 1), undefined]];
  return mk(r, 'pubkey', `RSA with p = ${k.p}, q = ${k.q} and public exponent e = ${k.e}. Which number is the private exponent d (between 1 and φ(n))?`, String(k.d),
    wr.filter(([w]) => valid(Number(w))),
    [`n = ${k.n} and φ(n) = ${k.p - 1} × ${k.q - 1} = ${k.phi}`, `d must make e × d ≡ 1 (mod ${k.phi}): look for 1 more than a multiple of ${k.phi} that ${k.e} divides`,
      `Try ${tries.join(', ')}: ${tries[tries.length - 1]} = ${k.e} × ${k.d}`, `So d = ${k.d}. Check: ${k.e} × ${k.d} = ${k.e * k.d} = ${mult} × ${k.phi} + 1 ✓`],
    'e × d must leave remainder 1 when divided by φ(n), not by n.');
}

function encItem(r: Rng, k: RsaKey, m: number, prompt: string, context?: string): Item {
  const c = powMod(m, k.e, k.n), raw = m ** k.e;
  return mk(r, 'pubkey', prompt, String(c),
    [[String(powMod(m, k.d, k.n)), 'cs-key-swap'], [String((m * k.e) % k.n), 'cs-modpow-multiply'], ...(big(raw) && raw >= k.n ? [[grp(raw), 'cs-cipher-wrap']] as W : []),
      [String((c + 1) % k.n), undefined], [String((c + 2) % k.n), undefined]],
    [`Encrypt with the public key: c = mᵉ mod n = ${m}${sup(k.e)} mod ${k.n}`, ...powSteps(m, k.e, k.n)],
    'Raise the message to the public exponent e, reducing mod n as you go.', context);
}

function decItem(r: Rng, k: RsaKey, m: number, prompt: string, context?: string): Item {
  const c = powMod(m, k.e, k.n);
  return mk(r, 'pubkey', prompt, String(m),
    [[String(powMod(c, k.e, k.n)), 'cs-key-swap'], [String((c * k.d) % k.n), 'cs-modpow-multiply'], [String(powMod(c, k.d, k.phi)), 'cs-phi-n'],
      [String(m + 1), undefined], [String(m + 2), undefined]],
    [`Decrypt with the private key: m = cᵈ mod n = ${c}${sup(k.d)} mod ${k.n}`, ...powSteps(c, k.d, k.n), `Check: ${m}${sup(k.e)} mod ${k.n} = ${c} ✓`],
    'Raise the ciphertext to the private exponent d, and work mod n.', context);
}

function signItem(r: Rng, k: RsaKey, h: number, prompt: string, context?: string): Item {
  const s = powMod(h, k.d, k.n);
  return mk(r, 'pubkey', prompt, String(s),
    [[String(powMod(h, k.e, k.n)), 'cs-key-swap'], [String((h * k.d) % k.n), 'cs-modpow-multiply'], [String(powMod(h, k.d, k.phi)), 'cs-phi-n'],
      [String((s + 1) % k.n), undefined], [String((s + 2) % k.n), undefined]],
    [`Sign with the private key: s = hᵈ mod n = ${h}${sup(k.d)} mod ${k.n}`, ...powSteps(h, k.d, k.n),
      `Anyone can check with the public key: ${s}${sup(k.e)} mod ${k.n} = ${powMod(s, k.e, k.n)}, the hash ✓`],
    'Signing uses the private exponent d on the hash.', context);
}

const VER_YES = 'Valid: sᵉ mod n equals the hash';
const VER_NO = 'Not valid: sᵉ mod n is not the hash';
function verifyItem(r: Rng, k: RsaKey, owner: string, prompt: (h: number, s: number) => string, context?: string): Item {
  const h = pickMsg(r, k, k.d);
  const genuine = r() < 0.5;
  let h2 = h;
  if (!genuine) while (h2 === h || powMod(powMod(h2, k.d, k.n), k.e, k.n) === h) h2 = int(r, 2, k.n - 1);
  const s = powMod(genuine ? h : h2, k.d, k.n);
  const v = powMod(s, k.e, k.n);
  return mk(r, 'pubkey', prompt(h, s), genuine ? VER_YES : VER_NO,
    [[genuine ? VER_NO : VER_YES, undefined], [`Can’t tell without ${owner} private key`, 'cs-key-swap'], ['Can’t tell until the message has been decrypted', 'cs-sign-hides']],
    [`Verify with the public key: compute sᵉ mod n = ${s}${sup(k.e)} mod ${k.n}`, ...powSteps(s, k.e, k.n),
      genuine ? `${v} equals the hash ${h}, so the signature is valid` : `${v} is not the hash ${h}: the message was changed after signing, or the signature is fake`],
    'Checking a signature needs only the public key: does sᵉ mod n give back the hash?', context);
}

const PK_CONCEPTS: CQ[] = [
  { q: 'Alice wants to send Bob a secret message using RSA. Which key does she encrypt it with?',
    a: 'Bob’s public key',
    w: [['Bob’s private key', 'cs-key-swap'], ['Alice’s private key', 'cs-sign-hides'], ['Alice’s public key', 'cs-key-swap']],
    steps: ['Anyone may lock a message with Bob’s public key', 'Only Bob’s private key unlocks it', 'So Alice uses Bob’s public key, and only Bob can read the result'],
    nudge: 'Who must be able to unlock it, and which of their keys stays secret?' },
  { q: 'Bob wants to sign a club notice so that anyone can check it really came from him. Which key does he sign with?',
    a: 'His own private key',
    w: [['His own public key', 'cs-key-swap'], ['Each reader’s public key', 'cs-sign-hides'], ['Each reader’s private key', undefined]],
    steps: ['A signature must be something only Bob can make', 'Only Bob has his private key, so he signs with it', 'Everyone checks with Bob’s public key'],
    nudge: 'Which key does only Bob have?' },
  { q: 'A message arrives with a valid digital signature from Bob. What does that show?',
    a: 'It came from the holder of Bob’s private key and hasn’t changed since it was signed',
    w: [['Nobody else could read the message on the way', 'cs-sign-hides'], ['Anyone with Bob’s public key could have written it', 'cs-key-swap'], ['Everything in the message is true', undefined]],
    steps: ['The signature is made from a hash of the exact message with Bob’s private key', 'Change one character and the hash, and so the check, fails', 'But the message itself was never hidden: privacy needs encryption'],
    nudge: 'A signature is about who and what, not about keeping it secret.' },
  { q: 'In Diffie–Hellman, Eve sees p, g and both public numbers A and B go past. Why can’t she work out the shared secret?',
    a: 'She would need a or b, and getting a from gᵃ mod p (a discrete logarithm) is far too slow for huge p',
    w: [['The shared secret is A × B mod p, and she can’t multiply that fast', 'cs-dh-combine'], ['A and B were encrypted with Alice’s and Bob’s private keys', 'cs-key-swap'],
      ['She can: anyone who sees A and B knows the secret', undefined]],
    steps: ['The secret is gᵃᵇ mod p, which needs a or b', 'Going forwards, gᵃ mod p, is quick by square-and-multiply', 'Going backwards, finding a from gᵃ mod p, has no known fast method when p is hundreds of digits long'],
    nudge: 'Which step is quick one way and slow the other?' },
  { q: 'Why do real RSA keys use primes hundreds of digits long?',
    a: 'Anyone who factors n into p × q can work out φ(n) and then d, and huge n is far too slow to factor',
    w: [['So that n can be kept secret', 'cs-key-swap'], ['Because d is worked out mod n, and n must be bigger than the message', 'cs-phi-n'],
      ['Long primes make the ciphertext too long to read', undefined]],
    steps: ['The public key gives n and e', 'With p and q you get φ(n) = (p − 1)(q − 1), and then d', 'For small n, trying divisors finds p and q at once; for n with hundreds of digits nobody knows a fast way'],
    nudge: 'What would an attacker need, to compute d from the public key?' }
];

function pubkeyGen(r: Rng): Item {
  const t = r();
  if (t < 0.14) {
    const p = pick(r, [7, 11, 13, 17, 19, 23]), g = int(r, 2, Math.min(9, p - 2)), x = int(r, 3, 9);
    return modPowItem(r, g, x, p, pick(r, [`Work out ${g}${sup(x)} mod ${p}.`, `What is the remainder when ${g}${sup(x)} is divided by ${p}?`]));
  }
  const [p, g] = pick(r, DH);
  const a = int(r, 2, 6), b = pickB(r, p, a);
  if (t < 0.22) {
    return dhPublicItem(r, p, g, a, `Diffie–Hellman with public p = ${p} and g = ${g}. Alice picks the secret a = ${a}. What number does she send to Bob?`);
  }
  if (t < 0.36) {
    const B = powMod(g, b, p);
    return dhSecretItem(r, p, g, a, b, `Diffie–Hellman with public p = ${p} and g = ${g}. Alice’s secret is a = ${a}, and Bob sends B = ${B}. What shared secret does Alice compute?`);
  }
  if (t < 0.44) return phiItem(r, pick(r, RSA));
  if (t < 0.54) return dItem(r, pick(r, RSA));
  if (t < 0.64) {
    const k = pick(r, RSA_ENC), m = pickMsg(r, k, k.e);
    return encItem(r, k, m, `Bob’s RSA public key is (n, e) = (${k.n}, ${k.e}). Encrypt the message m = ${m}.`);
  }
  if (t < 0.72) {
    const k = pick(r, RSA_EASY), m = pickMsg(r, k, k.e);
    return decItem(r, k, m, `Bob’s RSA key has n = ${k.n}, public e = ${k.e} and private d = ${k.d}. Decrypt the ciphertext c = ${powMod(m, k.e, k.n)}.`);
  }
  if (t < 0.8) {
    const k = pick(r, RSA_EASY), h = pickMsg(r, k, k.d);
    return signItem(r, k, h, `Bob’s RSA key has n = ${k.n}, e = ${k.e} and d = ${k.d}. A message has hash h = ${h}. What signature s does Bob attach?`);
  }
  if (t < 0.86) {
    const k = pick(r, RSA_ENC);
    return verifyItem(r, k, 'Bob’s', (h, s) => `Bob’s RSA public key is (n, e) = (${k.n}, ${k.e}). A message arrives whose hash is h = ${h}, with Bob’s signature s = ${s}. Is the signature valid?`);
  }
  return conceptItem(r, 'pubkey', pick(r, PK_CONCEPTS));
}

const GEN_PUBKEY: Gen = {
  gen: pubkeyGen,
  real(r, interests) {
    const R = 'Real world';
    const t = byInterest(r, [
      { tag: 'gaming' as Interest, make: () => {
        const [p, g] = pick(r, DH), a = int(r, 2, 5), b = pickB(r, p, a);
        return dhSecretItem(r, p, g, a, b,
          `Two games consoles set up a key for an online match with Diffie–Hellman, using p = ${p} and g = ${g}. Your console picked a = ${a}, and the other console sent B = ${powMod(g, b, p)}. What shared secret does your console compute?`, R);
      } },
      { tag: 'sport' as Interest, make: () => {
        const [p, g] = pick(r, DH), a = int(r, 2, 6);
        return dhPublicItem(r, p, g, a, `A heart-rate strap and a phone set up a shared key with Diffie–Hellman, using p = ${p} and g = ${g}. The strap picks the secret a = ${a}. What number does it send to the phone?`, R);
      } },
      { tag: 'music' as Interest, make: () => {
        const k = pick(r, RSA_EASY), h = pickMsg(r, k, k.d);
        return signItem(r, k, h, `A music app signs each update so phones can check it is genuine. Its RSA key has n = ${k.n}, e = ${k.e} and private d = ${k.d}. The update’s hash is h = ${h}. What is the signature?`, R);
      } },
      { tag: 'travel' as Interest, make: () => {
        const k = pick(r, RSA_ENC);
        return verifyItem(r, k, 'the maker’s', (h, s) => `A sat-nav downloads a map update signed by its maker. The maker’s RSA public key is (n, e) = (${k.n}, ${k.e}). The update’s hash is h = ${h} and its signature is s = ${s}. Is the signature valid?`, R);
      } },
      { tag: 'nature' as Interest, make: () => {
        const k = pick(r, RSA_ENC), m = pickMsg(r, k, k.e);
        return encItem(r, k, m, `A wildlife camera encrypts the number of animals it spotted with the research station’s RSA public key (n, e) = (${k.n}, ${k.e}). It counted m = ${m}. What does it send?`, R);
      } },
      { tag: 'food' as Interest, make: () => {
        const k = pick(r, RSA_EASY), m = pickMsg(r, k, k.e);
        return decItem(r, k, m, `A fridge sensor encrypts its temperature reading (in °C) with the kitchen hub’s RSA public key (n, e) = (${k.n}, ${k.e}). The hub’s private key is d = ${k.d}, and the message received is c = ${powMod(m, k.e, k.n)}. What temperature was sent?`, R);
      } }
    ], interests);
    return t.make();
  }
};

export const GEN_SEC: Record<string, Gen> = { ciphers: GEN_CIPHERS, hashing: GEN_HASHING, pubkey: GEN_PUBKEY };

// ---------- Learn pages ----------
export const LESSONS_SEC: Record<string, LessonContent> = {
  ciphers: {
    big: 'A cipher scrambles a message with a secret **key** so that only someone who knows the key can read it. The Caesar cipher shifts every letter the same number of places, wrapping round from Z back to A: arithmetic on a clock with 26 letters.',
    sections: [
      { title: 'The Caesar shift', body: [
        'Number the letters from 0: A = 0, B = 1, …, Z = 25. To **encrypt** with key k, add k to every letter. The **key** is the size of the shift: with k = 3, C (2) becomes F (5).',
        'Past Z you wrap round to A, like the hands of a clock. Y (24) + 3 = 27, and 27 − 26 = 1, so Y becomes B. To **decrypt**, shift back by k instead.'
      ] },
      { title: 'Clock (modular) arithmetic', body: [
        '`a mod n` is the remainder when a is divided by n. On a 24-hour clock, 9 hours after 20:00 is 29 mod 24 = 5, so 05:00. The Caesar rule is `c = (p + k) mod 26`, and decrypting is `p = (c − k) mod 26`.',
        'The answer is what is left over, not how many times n goes in: `29 = 1 × 24 + 5`, so 29 mod 24 = 5.'
      ] },
      { title: 'Substitution and Vigenère', body: [
        'A **substitution cipher** swaps each letter for another using a scrambled alphabet. The **Vigenère cipher** uses a key word whose letters give different shifts, used in turn. With key DOG the shifts are 3, 14, 6, 3, 14, 6, …: start again at D whenever the key runs out.',
        'Now the same letter can turn into different ciphertext letters, which kept Vigenère unbroken for about three hundred years.'
      ] },
      { title: 'Key space', body: [
        'The **key space** is the number of possible keys. Caesar has only 25 useful shifts, so anyone can try them all. A 5-letter Vigenère key has `26 × 26 × 26 × 26 × 26 = 26⁵`, about 11.9 million. A scrambled alphabet has `26 × 25 × 24 × … × 1 = 26!`, about 4 × 10²⁶, because each letter can be used only once.',
        'A big key space is needed but not enough: substitution and Vigenère were still broken by counting how often letters appear. The Computer science class in the Classes tab shows how.'
      ] }
    ],
    example: {
      question: 'Encrypt the word ZOO with a Caesar shift of 4, then decrypt the result.',
      steps: [
        'Number the letters: Z = 25, O = 14, O = 14.',
        'Add the key 4: 29, 18, 18.',
        'Wrap anything past 25: 29 − 26 = 3. The numbers 3, 18, 18 are D, S, S.',
        'To decrypt, subtract 4: D (3) − 4 = −1, and −1 + 26 = 25, which is Z. S (18) − 4 = 14, which is O.'
      ],
      answer: 'ZOO encrypts to DSS, and DSS decrypts back to ZOO.'
    },
    watch: [
      { mistake: 'Counting the start letter as the first step: shifting X by 3 as X, Y, Z and landing on Z.', fix: 'Count the jumps, not the letters: X → Y → Z → A. In numbers, 23 + 3 = 26, and 26 mod 26 = 0, which is A.', misc: 'cs-shift-off-by-one' },
      { mistake: 'Giving how many times it goes in: 29 mod 24 = 1.', fix: 'mod gives the remainder: 29 = 1 × 24 + 5, so 29 mod 24 = 5.', misc: 'cs-mod-quotient' },
      { mistake: 'Adding the choices: a 3-letter key gives 26 + 26 + 26 = 78 keys.', fix: 'Choices multiply: each first letter goes with 26 second letters, and so on, so there are 26 × 26 × 26 = 17 576 keys.', misc: 'cs-keyspace' }
    ],
    words: [
      ['Plaintext', 'The readable message before it is encrypted.'],
      ['Ciphertext', 'The scrambled message after encryption.'],
      ['Key', 'The secret setting, such as the size of the shift, that locks and unlocks a message.'],
      ['mod', 'The remainder after dividing: 29 mod 26 = 3.'],
      ['Key space', 'How many different keys are possible.']
    ],
    think: 'If you encrypt a message with a Caesar shift of 5 and then encrypt the result again with a shift of 8, is it any harder to break than one shift? Which single shift does the same job?'
  },

  hashing: {
    big: 'A **hash function** turns any input, from one word to a whole film, into a short fingerprint of fixed size. It is one-way: quick to compute, but with no key and no way back. That is why websites store a hash of your password, never the password itself.',
    visual: { kind: 'bits', bits: '1011 0010', label: 'An 8-bit hash: one of only 256 values' },
    sections: [
      { title: 'Fingerprints, not locks', body: [
        'A good hash is **deterministic** (the same input always gives the same hash), quick to compute, and changes completely if even one character of the input changes. SHA-256, for example, always gives 256 bits, whatever you feed it.',
        'Hashing is not encryption. Encryption has a key, and whoever holds it can undo it. A hash throws information away, so it can’t be undone: the only way to find an input is to guess and check.'
      ] },
      { title: 'A toy hash, and collisions', body: [
        'A toy hash: add the letter values (A = 1, …, Z = 26) and take the remainder mod 10. CAT gives 3 + 1 + 20 = 24, and 24 mod 10 = 4. So does ACT: adding ignores the order of the letters, which makes this a weak hash.',
        'Two inputs with the same hash are a **collision**, and they can’t be avoided. By the **pigeonhole principle**, if there are N possible hash values, then any N + 1 inputs must include two with the same hash, just as 11 letters in 10 pigeonholes must double up somewhere.',
        'Collisions turn up long before N + 1. In the birthday puzzle, 23 people make a shared birthday more likely than not. In the same way a repeated hash becomes likely after about `√N` inputs: about `2³²` for a 64-bit hash.'
      ] },
      { title: 'Storing passwords safely', body: [
        'A site stores `hash(password)`. When you log in, it hashes what you typed and compares. If the database leaks, thieves see only hashes, but they can still guess: hash a common password and look for a match.',
        'Two defences. A **salt** is a random value, different for every user and stored openly beside the hash; it makes identical passwords hash differently, so each guess must be tried account by account. And a deliberately **slow** password hash, such as bcrypt or Argon2, makes every single guess take real time.'
      ] }
    ],
    example: {
      question: 'A site has 200 accounts, and a security checker tries a list of 1 000 common passwords. How many hashes must it compute to try every password on the list against every account (a) with no salt, (b) with a different salt for each account?',
      steps: [
        '(a) No salt: hash each password on the list once, 1 000 hashes, and compare each result with all 200 stored hashes at once.',
        '(b) With salts, the same password hashes differently on every account, because each account’s salt is mixed in.',
        'So each of the 1 000 guesses must be hashed again for each account: `1 000 × 200 = 200 000` hashes.'
      ],
      answer: '(a) 1 000 hashes; (b) 200 000 hashes. Salting made the attack 200 times more work.'
    },
    watch: [
      { mistake: 'Thinking a site can decrypt your stored password to remind you of it.', fix: 'A hash has no key and can’t be run backwards. A safe site can only let you set a new password.', misc: 'cs-hash-reversible' },
      { mistake: 'Thinking a good hash never gives two inputs the same value.', fix: 'There are endlessly many inputs and only so many hash values, so collisions must exist. A good hash makes them impossible to find on purpose.', misc: 'cs-hash-unique' },
      { mistake: 'Thinking the salt is a secret key.', fix: 'The salt sits in plain view next to the hash. Its job is to make every account’s hash different, not to be hidden.', misc: 'cs-salt-purpose' }
    ],
    words: [
      ['Hash function', 'A one-way rule that turns any input into a short value of fixed size.'],
      ['Collision', 'Two different inputs that give the same hash.'],
      ['Pigeonhole principle', 'If there are more items than boxes, some box must hold at least two.'],
      ['Salt', 'A random value, different for each user, mixed into the password before hashing.']
    ],
    think: 'A 4-digit PIN has only 10 000 possibilities. If a site stored just a hash of your PIN, why would that not keep it safe from someone holding the stolen hash?'
  },

  pubkey: {
    big: 'Public-key cryptography splits a key in two: a **public key** anyone may use to lock a message or check a signature, and a **private key** only its owner uses to unlock or sign. It rests on sums that are quick to do but, as far as anyone knows, far too slow to undo.',
    visual: { kind: 'bits', bits: '0000 1101', label: '13 = 8 + 4 + 1: the exponent in binary' },
    sections: [
      { title: 'Powers on a clock', body: [
        'Everything is done mod n, keeping only remainders. To find `5¹³ mod 23`, never work out 5¹³ itself. **Square and multiply**: square again and again, reducing each time: 5² = 25 ≡ 2, 5⁴ ≡ 2² = 4, 5⁸ ≡ 4² = 16. (`≡` means “same remainder mod 23”.)',
        'In binary 13 = 8 + 4 + 1, so `5¹³ = 5⁸ × 5⁴ × 5¹ ≡ 16 × 4 × 5 = 320 ≡ 21`. Going forwards is quick. Going back (which power of 5 gives 21?) is the **discrete logarithm**, and for numbers hundreds of digits long nobody knows a fast way.'
      ] },
      { title: 'Diffie–Hellman: a secret agreed in public', body: [
        'Alice and Bob agree in public on a prime p and a number g. Alice picks a secret a and sends `A = gᵃ mod p`; Bob picks a secret b and sends `B = gᵇ mod p`.',
        'Alice computes `Bᵃ mod p` and Bob computes `Aᵇ mod p`. Both get `gᵃᵇ mod p`, the same number. Eve has seen p, g, A and B, but to get the secret she would need a or b.'
      ] },
      { title: 'RSA: lock with one key, unlock with the other', body: [
        'Bob picks two primes p and q, and works out `n = pq` and `φ(n) = (p − 1)(q − 1)`. He picks e and finds d with `e × d ≡ 1 (mod φ(n))`. His public key is (n, e); d stays private.',
        'To send Bob a number m below n, anyone computes `c = mᵉ mod n`. Only Bob can undo it: `m = cᵈ mod n`. Finding d needs φ(n), which needs p and q, and factoring a huge n takes far too long.'
      ] },
      { title: 'Signatures', body: [
        'To sign, Bob uses his **private** key on a hash h of the message: `s = hᵈ mod n`. Anyone can check with his public key that `sᵉ mod n = h`. A valid signature proves the message came from Bob, unchanged. It doesn’t hide the message: that needs encryption.',
        'The Computer science class in the Classes tab builds real-sized keys in Python.'
      ] }
    ],
    example: {
      question: 'Bob’s primes are p = 3 and q = 11, and he picks e = 3. Find his private key d, encrypt m = 4, and decrypt the result.',
      steps: [
        'n = 3 × 11 = 33 and φ(n) = 2 × 10 = 20.',
        'Find d with 3d ≡ 1 (mod 20): try 21, 41, 61, …; already 21 = 3 × 7, so d = 7.',
        'Encrypt: c = 4³ mod 33 = 64 mod 33 = 31.',
        'Decrypt: 31⁷ mod 33, with 7 = 4 + 2 + 1. 31² = 961 ≡ 4 and 31⁴ ≡ 4² = 16. So 31⁷ ≡ 16 × 4 × 31 = 1984 ≡ 4. ✓'
      ],
      answer: 'd = 7. The message 4 encrypts to 31 and decrypts back to 4.'
    },
    watch: [
      { mistake: 'Working out g × x mod p instead of gˣ mod p.', fix: 'A power multiplies g by itself x times: 3⁴ = 3 × 3 × 3 × 3, not 3 × 4.', misc: 'cs-modpow-multiply' },
      { mistake: 'Encrypting with a private key, or signing with a public one.', fix: 'Lock with the recipient’s public key; only their private key unlocks. Sign with your own private key; anyone checks with your public key.', misc: 'cs-key-swap' },
      { mistake: 'Finding d modulo n.', fix: 'd undoes e modulo φ(n) = (p − 1)(q − 1), not modulo n.', misc: 'cs-phi-n' }
    ],
    words: [
      ['Public key', 'The half of a key pair you share: anyone can use it to encrypt to you or check your signature.'],
      ['Private key', 'The half you keep secret: it decrypts and signs.'],
      ['Modular power', 'gˣ mod n: the remainder of a power, found quickly by square and multiply.'],
      ['Digital signature', 'A number made with a private key that proves who sent a message and that it is unchanged.']
    ],
    think: 'In Diffie–Hellman, Eve sees A and B go past. Why can’t she just multiply them to get the shared secret? What would she really need?'
  }
};
