import type { Interest, Item, Option } from '../engine/types';

export type Rng = () => number;
export function makeRng(seed = Math.floor(Math.random() * 2 ** 31)): Rng {
  let a = seed >>> 0;
  return () => {
    a = (a + 0x6d2b79f5) >>> 0;
    let t = a;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}
export const int = (r: Rng, a: number, b: number) => a + Math.floor(r() * (b - a + 1));
export const pick = <T,>(r: Rng, xs: readonly T[]): T => xs[Math.floor(r() * xs.length)];
export function shuffle<T>(r: Rng, xs: T[]): T[] {
  const a = xs.slice();
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(r() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}
export const fmt = (n: number) => String(+n.toFixed(3)).replace('-', '−');
export const gcd = (a: number, b: number): number => (b ? gcd(b, a % b) : Math.abs(a));

const SUP = '⁰¹²³⁴⁵⁶⁷⁸⁹';
export const sup = (n: number) => String(n).split('').map((ch) => (ch === '-' ? '⁻' : SUP[Number(ch)])).join('');
/** A term like 3x⁴, x², 5x or 7 */
export function term(coef: string | number, power: number, v = 'x'): string {
  const c = String(coef);
  if (power === 0) return c;
  const lead = c === '1' ? '' : c === '-1' ? '−' : c;
  return `${lead}${v}${power === 1 ? '' : sup(power)}`;
}
/** a/b as a coefficient: integer if it divides, else (a/b) in lowest terms */
export function ratioCoef(a: number, b: number): string {
  const g = gcd(a, b);
  const n = a / g, d = b / g;
  return d === 1 ? String(n) : `(${n}/${d})`;
}

export function mk(
  r: Rng,
  conceptId: string,
  prompt: string,
  correct: string,
  wrongs: [string, string | undefined][],
  steps: string[],
  nudge: string,
  context?: string,
  keepOrder = false
): Item {
  const seen = new Set([correct]);
  const opts: Option[] = [{ label: correct, correct: true }];
  for (const [label, misc] of wrongs) {
    if (seen.has(label) || opts.length >= 4) continue;
    seen.add(label);
    opts.push({ label, correct: false, misc });
  }
  return { conceptId, prompt, options: keepOrder ? opts : shuffle(r, opts), steps, nudge, context };
}

export interface Gen {
  gen: (r: Rng) => Item;
  real: (r: Rng, interests: Interest[]) => Item;
}

export function byInterest<T extends { tag: Interest }>(r: Rng, xs: T[], interests: Interest[]): T {
  const liked = xs.filter((x) => interests.includes(x.tag));
  return pick(r, liked.length ? liked : xs);
}
