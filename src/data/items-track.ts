import type { Interest } from '../engine/types';
import { byInterest, fmt, gcd, int, mk, pick, sup, type Gen, type Rng } from './gen-utils';

// Generators for the Tier 7 degree-track concepts (physics, economics, engineering).
// Real-world variants never use money: economics is framed as hours, energy and materials.

const fact = (n: number): number => (n <= 1 ? 1 : n * fact(n - 1));
const ORD = ['', '1st', '2nd', '3rd', '4th', '5th', '6th'];

/** num/den · xⁿ in lowest terms: x³/6, −x²/2, 4x³/3, 2x², 1 */
function coefX(num: number, den: number, power: number, v = 'x'): string {
  const g = gcd(Math.abs(num), den) || 1;
  const n = num / g, d = den / g;
  const sign = n < 0 ? '−' : '';
  const an = Math.abs(n);
  const body = power === 0 ? String(an) : `${an === 1 ? '' : an}${v}${power === 1 ? '' : sup(power)}`;
  return d === 1 ? sign + body : `${sign}${body}/${d}`;
}

/** A monomial like 6xy², 3x², 4y or 5 */
function mono(coef: number, xp: number, yp: number): string {
  const vars = `${xp ? 'x' + (xp > 1 ? sup(xp) : '') : ''}${yp ? 'y' + (yp > 1 ? sup(yp) : '') : ''}`;
  const c = coef === 1 && vars ? '' : fmt(coef);
  return c + vars;
}

/** a·x with the 1 hidden: x, 2x */
const cx = (a: number, v: string) => (a === 1 ? v : `${a}${v}`);
/** A number in brackets when negative, for working lines */
const p = (n: number) => (n < 0 ? `(${fmt(n)})` : fmt(n));
const vec = (xs: number[]) => `(${xs.map(fmt).join(', ')})`;
const pair = (a: number, b: number) => (a <= b ? `${fmt(a)} and ${fmt(b)}` : `${fmt(b)} and ${fmt(a)}`);

function newtonItem(r: Rng, prompt: string, c: number, x0: number, context?: string) {
  const f0 = x0 * x0 - c, d0 = 2 * x0;
  const x1 = x0 - f0 / d0;
  return mk(r, 'newton', prompt, fmt(x1),
    [[fmt(x0 + f0 / d0), 'newton-plus'], [fmt(x0 - d0 / f0), 'newton-flip'], [fmt(x0 - f0), 'newton-no-slope'], [fmt(x1 + 0.5), undefined], [fmt(x1 - 0.25), undefined]],
    [`f(x) = x² − ${c}, so f′(x) = 2x`, `f(${x0}) = ${fmt(f0)} and f′(${x0}) = ${d0}`, `x₁ = ${x0} − ${p(f0)} ÷ ${d0} = ${fmt(x1)}`],
    'New guess = old guess − f ÷ f′.', context);
}

function zItem(r: Rng, prompt: string, mu: number, sigma: number, z: number, context?: string) {
  const x = mu + z * sigma;
  return mk(r, 'normal', prompt, fmt(z),
    [[fmt(x - mu), 'z-forget-divide'], [fmt(-z), 'sign-error'], [fmt((x - mu) / (sigma * sigma)), 'z-variance'], [fmt(x / sigma), undefined], [fmt(z + 1), undefined]],
    [`z = (x − mean) ÷ standard deviation`, `= (${fmt(x)} − ${fmt(mu)}) ÷ ${fmt(sigma)}`, `= ${fmt(x - mu)} ÷ ${fmt(sigma)} = ${fmt(z)}`],
    'How many standard deviations away is it?', context);
}

function lagrangeItem(r: Rng, prompt: string, a: number, b: number, S: number, names: [string, string], context?: string) {
  const x = S / (2 * a), y = S / (2 * b), lam = S / (2 * a * b);
  const [X, Y] = names;
  return mk(r, 'lagrange', prompt, `${X} = ${fmt(x)}, ${Y} = ${fmt(y)}`,
    [[`${X} = ${fmt(y)}, ${Y} = ${fmt(x)}`, 'swap-values'], [`${X} = ${Y} = ${fmt(S / (a + b))}`, 'lagrange-equal-split'], [`${X} = ${fmt(S / a)}, ${Y} = 0`, 'lagrange-corner'], [`${X} = ${fmt(x + 1)}, ${Y} = ${fmt(y)}`, undefined]],
    [`At the best point the gradients line up: ∂/∂${X}(${X}${Y}) = λ × ${a} and ∂/∂${Y}(${X}${Y}) = λ × ${b}`,
      `So ${Y} = ${a}λ and ${X} = ${b}λ`,
      `Use the limit: ${a}(${b}λ) + ${b}(${a}λ) = ${S}, so λ = ${fmt(lam)}`,
      `${X} = ${fmt(x)}, ${Y} = ${fmt(y)} (output ${fmt(x * y)})`],
    'Something that uses more of the limited resource should get less of it.', context);
}

export const TRACK: Record<string, Gen> = {
  newton: {
    gen(r) {
      if (r() < 0.25) {
        return mk(r, 'newton', 'Which update does Newton’s method use to improve a guess xₙ for a root of f(x) = 0?', 'xₙ₊₁ = xₙ − f(xₙ) ÷ f′(xₙ)',
          [['xₙ₊₁ = xₙ − f′(xₙ) ÷ f(xₙ)', 'newton-flip'], ['xₙ₊₁ = xₙ + f(xₙ) ÷ f′(xₙ)', 'newton-plus'], ['xₙ₊₁ = xₙ − f(xₙ)', 'newton-no-slope']],
          ['Draw the tangent to the curve at xₙ', 'Its slope is f′(xₙ) = f(xₙ) ÷ (xₙ − xₙ₊₁)', 'Rearrange: xₙ₊₁ = xₙ − f(xₙ) ÷ f′(xₙ)'],
          'Follow the tangent line down to where it crosses the x-axis.');
      }
      const x0 = int(r, 2, 6);
      let c = int(r, 2, 40);
      if (c === x0 * x0) c += 1;
      return newtonItem(r, `Use Newton’s method on f(x) = x² − ${c}, starting at x₀ = ${x0}. What is x₁?`, c, x0);
    },
    real(r, interests) {
      const t = byInterest(r, [
        { tag: 'gaming' as Interest, c: 20, x0: 4, s: 'A game engine needs √20 to place a camera. It runs Newton’s method on f(x) = x² − 20 from x₀ = 4. What is x₁?' },
        { tag: 'music' as Interest, c: 2, x0: 1, s: 'A tuning app needs √2, the ratio for a note six semitones up. It uses Newton’s method on f(x) = x² − 2 from x₀ = 1. What is x₁?' },
        { tag: 'travel' as Interest, c: 50, x0: 7, s: 'A sat-nav needs the straight-line distance √50 km. It uses Newton’s method on f(x) = x² − 50 from x₀ = 7. What is x₁?' },
        { tag: 'sport' as Interest, c: 30, x0: 5, s: 'A sports watch needs √30 for a distance calculation. It uses Newton’s method on f(x) = x² − 30 from x₀ = 5. What is x₁?' }
      ], interests);
      return newtonItem(r, t.s, t.c, t.x0, 'Real world');
    }
  },

  series: {
    gen(r) {
      if (r() < 0.3) {
        const x = pick(r, [0.1, 0.2, 0.3]);
        return mk(r, 'series', `Use 1 + x + x²/2 to estimate e^${x}.`, fmt(1 + x + (x * x) / 2),
          [[fmt(1 + x + x * x), 'taylor-factorial'], [fmt(1 + x), 'taylor-truncate'], [fmt(1 + (x * x) / 2), undefined], [fmt(x + (x * x) / 2), undefined]],
          ['eˣ ≈ 1 + x + x²/2 for small x', `1 + ${x} + ${fmt(x * x)}/2`, `= ${fmt(1 + x + (x * x) / 2)}`],
          'Put the number in for x in every term.');
      }
      const f = pick(r, [
        { name: 'eˣ', ns: [2, 3, 4], val: () => 1, trig: false, k: 1 },
        { name: 'e²ˣ', ns: [2, 3], val: (n: number) => 2 ** n, trig: false, k: 2 },
        { name: 'e³ˣ', ns: [2, 3], val: (n: number) => 3 ** n, trig: false, k: 3 },
        { name: 'sin x', ns: [3, 5], val: (n: number) => (((n - 1) / 2) % 2 ? -1 : 1), trig: true, k: 1 },
        { name: 'cos x', ns: [2, 4], val: (n: number) => ((n / 2) % 2 ? -1 : 1), trig: true, k: 1 }
      ]);
      const n = pick(r, f.ns);
      const num = f.val(n), den = fact(n);
      const correct = coefX(num, den, n);
      return mk(r, 'series', `In the Taylor series of ${f.name} about x = 0, what is the x${sup(n)} term?`, correct,
        [[coefX(num, n, n), 'taylor-factorial'], [coefX(num, 1, n), 'taylor-factorial'], [coefX(-num, den, n), f.trig ? 'sign-error' : undefined],
          [coefX(f.k * Math.sign(num), den, n), undefined], [coefX(num, den * (n + 1), n), undefined]],
        ['Taylor about 0: f(x) = f(0) + f′(0)x + f″(0)x²/2! + …', `The x${sup(n)} term is (${ORD[n]} derivative at 0) × x${sup(n)} ÷ ${n}!`,
          `For ${f.name} the ${ORD[n]} derivative at 0 is ${fmt(num)}, and ${n}! = ${den}`, `So the term is ${correct}`],
        'Each term divides by a factorial: 2! = 2, 3! = 6, 4! = 24, 5! = 120.');
    },
    real(r, interests) {
      const t = byInterest(r, [
        { tag: 'gaming' as Interest, s: 'A game engine approximates sin x by x − x³/6 to save time. Estimate sin(0.5).', a: fmt(0.5 - 0.125 / 6),
          w: [[fmt(0.5), 'taylor-truncate'], [fmt(0.5 - 0.125 / 3), 'taylor-factorial'], [fmt(0.5 + 0.125 / 6), 'sign-error']] as [string, string][],
          steps: ['sin x ≈ x − x³/6', '0.5 − 0.125 ÷ 6', `= ${fmt(0.5 - 0.125 / 6)}`] },
        { tag: 'nature' as Interest, s: 'Modelling a swaying branch uses cos θ ≈ 1 − θ²/2 for small angles. Estimate cos(0.2).', a: fmt(1 - 0.02),
          w: [[fmt(1 - 0.04), 'taylor-factorial'], ['1', 'taylor-truncate'], [fmt(1 + 0.02), 'sign-error']] as [string, string][],
          steps: ['cos θ ≈ 1 − θ²/2', '1 − 0.04 ÷ 2', '= 0.98'] },
        { tag: 'sport' as Interest, s: 'For a gymnast swinging on rings, physics uses sin θ ≈ θ − … for small angles. What is the next term after θ?', a: '−θ³/6',
          w: [['θ³/6', 'sign-error'], ['−θ³/3', 'taylor-factorial'], ['−θ²/2', undefined]] as [string, string][],
          steps: ['sin θ = θ − θ³/3! + θ⁵/5! − …', '3! = 6', 'Next term: −θ³/6'] },
        { tag: 'music' as Interest, s: 'A synth approximates sin x by x − x³/6. Estimate sin(0.5).', a: fmt(0.5 - 0.125 / 6),
          w: [[fmt(0.5), 'taylor-truncate'], [fmt(0.5 - 0.125 / 3), 'taylor-factorial'], [fmt(0.5 + 0.125 / 6), 'sign-error']] as [string, string][],
          steps: ['sin x ≈ x − x³/6', '0.5 − 0.125 ÷ 6', `= ${fmt(0.5 - 0.125 / 6)}`] }
      ], interests);
      return mk(r, 'series', t.s, t.a, t.w, t.steps, 'Use every term, and remember the factorials.', 'Real world');
    }
  },

  partial: {
    gen(r) {
      const a = int(r, 1, 5), m = int(r, 2, 3), n = int(r, 1, 3), b = int(r, 1, 6), c = int(r, 1, 6);
      const f = `${mono(a, m, n)} + ${mono(b, 1, 0)} + ${mono(c, 0, 1)}`;
      if (r() < 0.5) {
        const lead = mono(a * m, m - 1, n);
        return mk(r, 'partial', `f(x, y) = ${f}. Find ∂f/∂x.`, `${lead} + ${b}`,
          [[`${mono(a * m, m - 1, 0)} + ${b}`, 'partial-drop'], [`${lead} + ${mono(a * n, m, n - 1)} + ${b}`, 'partial-constant'],
            [`${lead} + ${b} + ${mono(c, 0, 1)}`, 'partial-keep'], [lead, undefined], [`${mono(a, m - 1, n)} + ${b}`, 'diff-forget-n']],
          ['Treat y as a fixed number', `${mono(a, m, n)} → ${lead} (power rule on x; y${n > 1 ? sup(n) : ''} stays as a factor)`, `${mono(b, 1, 0)} → ${b}, and ${mono(c, 0, 1)} → 0`, `∂f/∂x = ${lead} + ${b}`],
          'Pretend y is a number like 5, then differentiate as usual.');
      }
      const lead = mono(a * n, m, n - 1);
      return mk(r, 'partial', `f(x, y) = ${f}. Find ∂f/∂y.`, `${lead} + ${c}`,
        [[`${mono(a * n, 0, n - 1)} + ${c}`, 'partial-drop'], [`${mono(a * m, m - 1, n)} + ${lead} + ${c}`, 'partial-constant'],
          [`${lead} + ${c} + ${mono(b, 1, 0)}`, 'partial-keep'], [lead, undefined], [`${mono(a, m, Math.max(n - 1, 0))} + ${c + 1}`, undefined]],
        ['Treat x as a fixed number', `${mono(a, m, n)} → ${lead} (power rule on y; x${sup(m)} stays as a factor)`, `${mono(c, 0, 1)} → ${c}, and ${mono(b, 1, 0)} → 0`, `∂f/∂y = ${lead} + ${c}`],
        'Pretend x is a number like 5, then differentiate as usual.');
    },
    real(r, interests) {
      const t = byInterest(r, [
        { tag: 'nature' as Interest, k: 3, u: 2, v: 5, s: (k: number) => `A field’s crop yield is Y = ${k}w²s, where w is water per plant (litres a day) and s is hours of sunlight. Holding sunlight fixed, how fast does Y change with w when w = 2 and s = 5?` },
        { tag: 'sport' as Interest, k: 4, u: 3, v: 2, s: (k: number) => `A runner’s training load is L = ${k}d²i, where d is distance (km) and i is intensity level. Holding intensity fixed, how fast does L change with distance at d = 3, i = 2?` },
        { tag: 'gaming' as Interest, k: 2, u: 4, v: 3, s: (k: number) => `A game’s damage formula is D = ${k}s²p, where s is spell level and p is power. Holding power fixed, how fast does D change with s at s = 4, p = 3?` },
        { tag: 'food' as Interest, k: 2, u: 3, v: 4, s: (k: number) => `Dough rise is modelled as R = ${k}y²t, where y is grams of yeast and t is hours. Holding time fixed, how fast does R change with yeast at y = 3, t = 4?` }
      ], interests);
      const { k, u, v } = t;
      const ans = 2 * k * u * v;
      return mk(r, 'partial', t.s(k), fmt(ans),
        [[fmt(2 * k * u), 'partial-drop'], [fmt(ans + k * u * u), 'partial-constant'], [fmt(k * u * v), 'diff-forget-n'], [fmt(k * u * u), undefined], [fmt(ans + v), undefined]],
        [`Hold the second variable fixed and differentiate the first: ∂/∂(first) = ${2 * k} × first × second`, `= ${2 * k} × ${u} × ${v}`, `= ${fmt(ans)}`],
        'The second variable is just a number here.', 'Real world');
    }
  },

  shm: {
    gen(r) {
      const kind = r();
      if (kind < 0.4) {
        const m = pick(r, [1, 2, 4, 5]), w = pick(r, [2, 3, 4, 5, 10]);
        const k = m * w * w;
        return mk(r, 'shm', `A ${m} kg mass on a spring with stiffness ${k} N/m obeys ${m === 1 ? '' : m}x″ = −${k}x. What is its angular frequency ω?`, `${w} rad/s`,
          [[`${fmt(k / m)} rad/s`, 'shm-sqrt'], [`${fmt(1 / w)} rad/s`, 'shm-flip'], [`${fmt(2 * w)} rad/s`, undefined], [`${fmt(k * m)} rad/s`, undefined]],
          [`Divide by the mass: x″ = −${fmt(k / m)}x`, `Compare with x″ = −ω²x: ω² = ${fmt(k / m)}`, `ω = √${fmt(k / m)} = ${w} rad/s`],
          'ω² is the number in front of −x once the equation is x″ = −ω²x.');
      }
      if (kind < 0.7) {
        const w = pick(r, [2, 3, 4, 5]);
        return mk(r, 'shm', `Which function solves x″ = −${w * w}x?`, `x = A cos(${w}t) + B sin(${w}t)`,
          [[`x = Ae^(${w}t) + Be^(−${w}t)`, 'shm-real-roots'], [`x = A cos(${w * w}t) + B sin(${w * w}t)`, 'shm-sqrt'], [`x = Ae^(−${w}t)`, undefined]],
          [`Try x = e^(rt): r² = −${w * w}`, `r = ±${w}i, which means sines and cosines`, `x = A cos(${w}t) + B sin(${w}t)`],
          'Which functions come back as minus themselves when you differentiate twice?');
      }
      const f = pick(r, [4, 9, 16]);
      const sq = Math.sqrt(f);
      return mk(r, 'shm', `A mass bounces on a spring. If the mass is made ${f} times heavier (same spring), the time for one bounce becomes…`, `${sq} times longer`,
        [[`${f} times longer`, 'shm-sqrt'], [`${sq} times shorter`, 'shm-flip'], ['the same', undefined]],
        ['Period T = 2π√(m ÷ k)', `Mass × ${f} means √(m) × ${sq}`, `So the period is ${sq} times longer`],
        'Period depends on the square root of the mass.', undefined, true);
    },
    real(r, interests) {
      const t = byInterest(r, [
        { tag: 'travel' as Interest, s: 'One corner of a car (400 kg) sits on a suspension spring with stiffness 40 000 N/m. What is ω for its bounce?', a: '10 rad/s',
          w: [['100 rad/s', 'shm-sqrt'], ['0.1 rad/s', 'shm-flip'], ['20 rad/s', undefined]] as [string, string][], st: ['ω = √(k ÷ m)', '= √(40 000 ÷ 400) = √100', '= 10 rad/s'] },
        { tag: 'music' as Interest, s: 'A guitar string’s note frequency grows with the square root of its tension. Tighten it to 4 times the tension: the frequency becomes…', a: '2 times higher',
          w: [['4 times higher', 'shm-sqrt'], ['2 times lower', 'shm-flip'], ['16 times higher', undefined]] as [string, string][], st: ['f ∝ √(tension)', '√4 = 2', 'Twice the frequency: one octave up'] },
        { tag: 'gaming' as Interest, s: 'A game’s spring physics uses k = 50 and mass m = 2. What is ω?', a: '5 rad/s',
          w: [['25 rad/s', 'shm-sqrt'], ['0.2 rad/s', 'shm-flip'], ['100 rad/s', undefined]] as [string, string][], st: ['ω = √(k ÷ m)', '= √(50 ÷ 2) = √25', '= 5 rad/s'] },
        { tag: 'sport' as Interest, s: 'A 50 kg gymnast bounces on a trampoline that acts like a spring with k = 5000 N/m. What is ω?', a: '10 rad/s',
          w: [['100 rad/s', 'shm-sqrt'], ['0.1 rad/s', 'shm-flip'], ['50 rad/s', undefined]] as [string, string][], st: ['ω = √(k ÷ m)', '= √(5000 ÷ 50) = √100', '= 10 rad/s'] }
      ], interests);
      return mk(r, 'shm', t.s, t.a, t.w, t.st, 'Stiffer goes faster, heavier goes slower, and there is a square root.', 'Real world');
    }
  },

  eigen: {
    gen(r) {
      if (r() < 0.35) {
        let l1 = int(r, -3, 6), l2 = int(r, 1, 7);
        if (l1 === 0) l1 = -1;
        if (l1 === l2) l2 = l2 === 7 ? 1 : l2 + 1;
        if (l1 * l2 === l1 + l2) l2 += 1; // 2 and 2 style coincidences
        if (r() < 0.5) {
          return mk(r, 'eigen', `A 2 × 2 matrix has eigenvalues ${fmt(l1)} and ${fmt(l2)}. What is its determinant?`, fmt(l1 * l2),
            [[fmt(l1 + l2), 'eigen-trace-det'], [fmt(-l1 * l2), 'sign-error'], [fmt(l1 * l1 + l2 * l2), undefined], [fmt(l1 * l2 + 1), undefined]],
            ['The determinant is the product of the eigenvalues', `${p(l1)} × ${p(l2)}`, `= ${fmt(l1 * l2)}`],
            'Eigenvalues multiply to one of these and add to the other.');
        }
        return mk(r, 'eigen', `A 2 × 2 matrix has eigenvalues ${fmt(l1)} and ${fmt(l2)}. What is its trace (a + d)?`, fmt(l1 + l2),
          [[fmt(l1 * l2), 'eigen-trace-det'], [fmt(-(l1 + l2)), 'char-poly-sign'], [fmt(l1 - l2), undefined], [fmt(l1 + l2 + 1), undefined]],
          ['The trace is the sum of the eigenvalues', `${p(l1)} + ${p(l2)}`, `= ${fmt(l1 + l2)}`],
          'Eigenvalues multiply to one of these and add to the other.');
      }
      let M = { a: 4, b: 1, c: 2, d: 3, l1: 2, l2: 5 };
      for (let tries = 0; tries < 60; tries++) {
        const l1 = int(r, 1, 6), l2 = int(r, 1, 6);
        if (l1 === l2) continue;
        const a = int(r, 1, 6), d = l1 + l2 - a;
        const bc = a * d - l1 * l2;
        if (bc === 0) continue;
        const divs: number[] = [];
        for (let b = -6; b <= 6; b++) if (b !== 0 && bc % b === 0 && Math.abs(bc / b) <= 9) divs.push(b);
        if (!divs.length) continue;
        const b = pick(r, divs);
        M = { a, b, c: bc / b, d, l1, l2 };
        break;
      }
      const { a, b, c, d, l1, l2 } = M;
      const T = l1 + l2, D = l1 * l2;
      return mk(r, 'eigen', `Find the eigenvalues of [[${fmt(a)}, ${fmt(b)}], [${fmt(c)}, ${fmt(d)}]].`, pair(l1, l2),
        [[pair(a, d), 'eigen-diagonal'], [pair(-l1, -l2), 'char-poly-sign'], [pair(T, D), 'eigen-trace-det'], [pair(l1 + 1, l2 + 1), undefined]],
        ['Solve det(A − λI) = 0', `(${fmt(a)} − λ)(${fmt(d)} − λ) − ${p(b)} × ${p(c)} = 0`, `λ² − ${T}λ + ${D} = 0`, `(λ − ${l1})(λ − ${l2}) = 0, so λ = ${pair(l1, l2)}`],
        'Subtract λ from the diagonal and set the determinant to zero.');
    },
    real(r, interests) {
      const m = pick(r, [{ a: 2, b: 1, l: [1, 3] }, { a: 3, b: 1, l: [2, 4] }, { a: 5, b: 2, l: [3, 7] }]);
      const t = byInterest(r, [
        { tag: 'music' as Interest, s: `Two linked guitar strings are modelled by the matrix [[${m.a}, −${m.b}], [−${m.b}, ${m.a}]]. Its eigenvalues set how fast each shared wobble vibrates. Find them.` },
        { tag: 'gaming' as Interest, s: `A physics engine links two springs with the matrix [[${m.a}, −${m.b}], [−${m.b}, ${m.a}]]. Its eigenvalues give the two ways the pair can wobble. Find them.` },
        { tag: 'sport' as Interest, s: `Two swings joined by a bar are modelled by [[${m.a}, −${m.b}], [−${m.b}, ${m.a}]]. Its eigenvalues give the two ways they sway together. Find them.` },
        { tag: 'travel' as Interest, s: `Two carriages joined by a coupling are modelled by [[${m.a}, −${m.b}], [−${m.b}, ${m.a}]]. Its eigenvalues give how each shared rocking motion behaves. Find them.` }
      ], interests);
      const [l1, l2] = m.l;
      return mk(r, 'eigen', t.s, pair(l1, l2),
        [[pair(m.a, m.a), 'eigen-diagonal'], [pair(-l1, -l2), 'char-poly-sign'], [pair(2 * m.a, m.a * m.a - m.b * m.b), 'eigen-trace-det']],
        ['det(A − λI) = 0', `(${m.a} − λ)² − ${m.b * m.b} = 0`, `${m.a} − λ = ±${m.b}, so λ = ${pair(l1, l2)}`],
        'Subtract λ from the diagonal and set the determinant to zero.', 'Real world');
    }
  },

  lagrange: {
    gen(r) {
      if (r() < 0.35) {
        const S = 2 * int(r, 4, 15);
        return mk(r, 'lagrange', `Maximise P = xy subject to x + y = ${S}. What is the largest P?`, fmt((S * S) / 4),
          [['0', 'lagrange-corner'], [fmt((S * S) / 2), undefined], [fmt((S * S) / 4 - 1), undefined], [fmt(S), 'add-instead']],
          [`Gradients line up: y = λ and x = λ, so x = y`, `x + y = ${S} gives x = y = ${S / 2}`, `P = ${S / 2} × ${S / 2} = ${fmt((S * S) / 4)}`],
          'Try a few splits of the total. Where is the product biggest?');
      }
      let a = int(r, 1, 4), b = int(r, 1, 4);
      if (a === b) b = b === 4 ? 1 : b + 1;
      const k = int(r, 1, 3);
      const S = 2 * a * b * k;
      return lagrangeItem(r, `Maximise P = xy subject to ${cx(a, 'x')} + ${cx(b, 'y')} = ${S}. Where is the maximum?`, a, b, S, ['x', 'y']);
    },
    real(r, interests) {
      const t = byInterest(r, [
        { tag: 'food' as Interest, a: 1, b: 2, S: 24, n: ['O', 'M'] as [string, string], s: 'A bakery’s output is Q = OM, where O is oven hours and M is mixer hours. Each oven hour uses 1 unit of energy and each mixer hour 2 units, with 24 units a day (O + 2M = 24). Which split gives the most output?' },
        { tag: 'sport' as Interest, a: 1, b: 2, S: 16, n: ['R', 'G'] as [string, string], s: 'Fitness gain is modelled as F = RG, where R is hours running and G is hours in the gym. Gym hours tire you twice as much, and your recovery limit is R + 2G = 16. Which plan gives the biggest gain?' },
        { tag: 'nature' as Interest, a: 2, b: 1, S: 20, n: ['B', 'P'] as [string, string], s: 'A garden’s harvest is H = BP, where B is rows of beans and P is rows of peas. Beans need twice the water, and there is enough for 2B + P = 20. Which planting gives the biggest harvest?' },
        { tag: 'gaming' as Interest, a: 1, b: 3, S: 30, n: ['A', 'D'] as [string, string], s: 'A game character’s strength is S = AD, where A is attack points and D is defence points. Defence costs 3 skill points each, attack 1, and you have 30 (A + 3D = 30). Which build is strongest?' }
      ], interests);
      return lagrangeItem(r, t.s, t.a, t.b, t.S, t.n, 'Real world');
    }
  },

  dotcross: {
    gen(r) {
      const v = () => [0, 0, 0].map(() => { const n = int(r, -3, 5); return n === 0 ? 1 : n; });
      if (r() < 0.5) {
        const a = v(), b = v();
        const prods = a.map((x, i) => x * b[i]);
        const dot = prods.reduce((s, x) => s + x, 0);
        return mk(r, 'dotcross', `Find ${vec(a)} · ${vec(b)}.`, fmt(dot),
          [[vec(prods), 'dot-componentwise'], [fmt(a.concat(b).reduce((s, x) => s + x, 0)), 'add-instead'], [fmt(prods.reduce((s, x) => s + Math.abs(x), 0)), 'sign-error'],
            [fmt(prods[0] + prods[1]), undefined], [fmt(dot + 2), undefined]],
          ['Multiply matching parts', prods.map((_, i) => `${p(a[i])} × ${p(b[i])}`).join(' + '), `= ${prods.map(p).join(' + ')} = ${fmt(dot)}`],
          'Multiply x with x, y with y, z with z, then add.');
      }
      let a = v(), b = v();
      let cr = [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]];
      if (cr.every((x) => x === 0)) { a = [1, 2, 3]; b = [2, 0, 1]; cr = [2, 5, -4]; }
      const wrongMid = [cr[0], -cr[1], cr[2]];
      return mk(r, 'dotcross', `Find ${vec(a)} × ${vec(b)}.`, vec(cr),
        [[vec(cr.map((x) => -x)), 'cross-commute'], [vec(wrongMid), 'cross-middle-sign'], [vec(a.map((x, i) => x * b[i])), 'dot-componentwise'], [vec([cr[0] + 1, cr[1], cr[2]]), undefined]],
        [`x: ${p(a[1])} × ${p(b[2])} − ${p(a[2])} × ${p(b[1])} = ${fmt(cr[0])}`, `y: ${p(a[2])} × ${p(b[0])} − ${p(a[0])} × ${p(b[2])} = ${fmt(cr[1])}`, `z: ${p(a[0])} × ${p(b[1])} − ${p(a[1])} × ${p(b[0])} = ${fmt(cr[2])}`],
        'Each part uses the other two: x from y and z, y from z and x, z from x and y.');
    },
    real(r, interests) {
      const t = byInterest(r, [
        { tag: 'sport' as Interest, F: [30, 40], d: [5, 0], s: 'You pull a sledge with force (30, 40) N while it moves (5, 0) m. How much work is done (W = F · d)?', u: ' J' },
        { tag: 'gaming' as Interest, F: [3, 4], d: [0.6, 0.8], s: 'A 3D game lights a surface by light direction · surface normal. Light (3, 4), normal (0.6, 0.8). What is the dot product?', u: '' },
        { tag: 'travel' as Interest, F: [20, -10], d: [4, 3], s: 'Wind pushes a cyclist with force (20, −10) N while they move (4, 3) m. How much work does the wind do (W = F · d)?', u: ' J' },
        { tag: 'nature' as Interest, F: [6, 8], d: [3, 2], s: 'A river pushes a raft with force (6, 8) N while it drifts (3, 2) m. How much work does the river do (W = F · d)?', u: ' J' }
      ], interests);
      const prods = t.F.map((x, i) => x * t.d[i]);
      const dot = prods[0] + prods[1];
      const mag = Math.hypot(t.F[0], t.F[1]) * Math.hypot(t.d[0], t.d[1]);
      return mk(r, 'dotcross', t.s, `${fmt(dot)}${t.u}`,
        [[`${vec(prods)}${t.u}`, 'dot-componentwise'], [`${fmt(t.F[0] + t.F[1] + t.d[0] + t.d[1])}${t.u}`, 'add-instead'], [`${fmt(mag)}${t.u}`, undefined], [`${fmt(dot + 10)}${t.u}`, undefined]],
        ['Multiply matching parts and add', `${prods.map(p).join(' + ')}`, `= ${fmt(dot)}${t.u}`],
        'Only the part of the push along the motion does work.', 'Real world');
    }
  },

  normal: {
    gen(r) {
      const kind = r();
      const mu = 5 * int(r, 8, 20), sigma = pick(r, [2, 4, 5, 8, 10]);
      if (kind < 0.3) {
        const k = int(r, 1, 3);
        const pct = ['68%', '95%', '99.7%'];
        return mk(r, 'normal', `Values are normally distributed with mean ${mu} and standard deviation ${sigma}. About what percentage lie between ${mu - k * sigma} and ${mu + k * sigma}?`, pct[k - 1],
          [...pct.filter((_, i) => i !== k - 1).map((x) => [x, 'empirical-rule'] as [string, string]), ['50%', undefined]],
          [`${mu - k * sigma} to ${mu + k * sigma} is ${k} standard deviation${k > 1 ? 's' : ''} either side of the mean`, '68% within 1, 95% within 2, 99.7% within 3', `So about ${pct[k - 1]}`],
          'Count how many standard deviations each end is from the mean.');
      }
      if (kind < 0.55) {
        const k = int(r, 1, 2);
        const above = k === 1 ? '16%' : '2.5%';
        return mk(r, 'normal', `Values are normally distributed with mean ${mu} and standard deviation ${sigma}. About what percentage are above ${mu + k * sigma}?`, above,
          [[k === 1 ? '32%' : '5%', 'normal-both-tails'], [k === 1 ? '84%' : '97.5%', 'normal-wrong-side'], [k === 1 ? '34%' : '47.5%', undefined]],
          [`${mu + k * sigma} is ${k} standard deviation${k > 1 ? 's' : ''} above the mean`, `${k === 1 ? '68%' : '95%'} lie within ${k}, so ${k === 1 ? '32%' : '5%'} lie outside`, `Half of that is above: ${above}`],
          'Outside the middle there are two ends. You only want one.');
      }
      const z = pick(r, [-2, -1.5, -1, -0.5, 0.5, 1, 1.5, 2, 2.5]);
      return zItem(r, `Values are normal with mean ${mu} and standard deviation ${sigma}. What is the z-score of ${fmt(mu + z * sigma)}?`, mu, sigma, z);
    },
    real(r, interests) {
      const t = byInterest(r, [
        { tag: 'gaming' as Interest, mu: 250, sd: 30, z: 2, s: 'Players’ reaction times have mean 250 ms and standard deviation 30 ms. How many standard deviations from the mean is 310 ms?' },
        { tag: 'sport' as Interest, mu: 14, sd: 0.5, z: -2, s: '100 m times at a club have mean 14.0 s and standard deviation 0.5 s. What is the z-score of a 13.0 s run?' },
        { tag: 'nature' as Interest, mu: 150, sd: 20, z: 1.5, s: 'Apples from an orchard have mean mass 150 g and standard deviation 20 g. What is the z-score of a 180 g apple?' },
        { tag: 'food' as Interest, mu: 1000, sd: 5, z: -2, s: 'Bags of flour have mean 1000 g and standard deviation 5 g. What is the z-score of a 990 g bag?' },
        { tag: 'music' as Interest, mu: 210, sd: 30, z: 1.5, s: 'Songs on a playlist have mean length 210 s and standard deviation 30 s. What is the z-score of a 255 s song?' },
        { tag: 'travel' as Interest, mu: 25, sd: 4, z: 1.5, s: 'A bus journey takes 25 minutes on average, with standard deviation 4 minutes. What is the z-score of a 31-minute trip?' }
      ], interests);
      return zItem(r, t.s, t.mu, t.sd, t.z, 'Real world');
    }
  },

  regression: {
    gen(r) {
      const kind = r();
      if (kind < 0.4) {
        const a = int(r, 2, 20), b = pick(r, [0.5, 1.5, 2, 3, 4]), x = int(r, 3, 12);
        const y = a + b * x;
        return mk(r, 'regression', `The line of best fit is ŷ = ${a} + ${fmt(b)}x. Predict y when x = ${x}.`, fmt(y),
          [[fmt(a * x + b), 'slope-intercept-swap'], [fmt(b * x), 'regression-no-intercept'], [fmt(a + b + x), undefined], [fmt((a + b) * x), undefined], [fmt(y + 1), undefined]],
          [`Put x = ${x} into the line`, `ŷ = ${a} + ${fmt(b)} × ${x}`, `= ${a} + ${fmt(b * x)} = ${fmt(y)}`],
          'Start at the intercept, then add the slope once for each unit of x.');
      }
      if (kind < 0.62) {
        const c = pick(r, [
          { x: 'hours of practice a week', y: 'points scored', unit: 'hour', more: 'points' },
          { x: 'hours of sunshine a day', y: 'tomatoes per plant', unit: 'hour', more: 'tomatoes' },
          { x: 'kilometres run a week', y: 'fitness score', unit: 'kilometre', more: 'points' }
        ]);
        const a = int(r, 5, 30), b = pick(r, [2, 3, 4, 5]);
        return mk(r, 'regression', `For x = ${c.x} and ŷ = ${c.y}, the line of best fit is ŷ = ${a} + ${b}x. What does the ${b} tell you?`,
          `Each extra ${c.unit} goes with about ${b} more ${c.more}, on average`,
          [[`With 0 ${c.unit}s you would get ${b} ${c.more}`, 'slope-intercept-swap'], [`Each extra ${c.unit} causes exactly ${b} more ${c.more}`, 'correlation-causation'], [`${b} is the most ${c.more} possible`, undefined]],
          ['In ŷ = a + bx, b is the slope', `So ŷ goes up by ${b} for each extra ${c.unit}`, 'It describes a trend in the data, not a guaranteed cause'],
          'The slope is the change in ŷ for one more unit of x.');
      }
      if (kind < 0.9) {
        const Sxx = pick(r, [10, 20, 25, 40]), b = pick(r, [0.5, 2, 3, 4]);
        const Sxy = b * Sxx, xb = int(r, 2, 8), a = int(r, 5, 30), yb = a + b * xb;
        const bf = Sxx / Sxy, af = yb - bf * xb;
        return mk(r, 'regression', `Sxy = ${fmt(Sxy)}, Sxx = ${Sxx}, x̄ = ${xb}, ȳ = ${fmt(yb)}. Find the regression line of y on x.`, `ŷ = ${fmt(a)} + ${fmt(b)}x`,
          [[`ŷ = ${fmt(af)} + ${fmt(bf)}x`, 'regression-flip'], [`ŷ = ${fmt(yb)} + ${fmt(b)}x`, 'intercept-mean'], [`ŷ = ${fmt(b)} + ${fmt(a)}x`, 'slope-intercept-swap'], [`ŷ = ${fmt(a + 1)} + ${fmt(b)}x`, undefined]],
          [`b = Sxy ÷ Sxx = ${fmt(Sxy)} ÷ ${Sxx} = ${fmt(b)}`, `The line goes through (x̄, ȳ): a = ȳ − b × x̄`, `a = ${fmt(yb)} − ${fmt(b)} × ${xb} = ${fmt(a)}`, `ŷ = ${fmt(a)} + ${fmt(b)}x`],
          'Slope first, then make the line pass through the two means.');
      }
      const hi = pick(r, [10, 12, 20]), far = hi * pick(r, [4, 5, 6]);
      return mk(r, 'regression', `A line of best fit was built from data with x between 1 and ${hi}. Should you trust it to predict y at x = ${far}?`, `Not really: ${far} is far outside the data`,
        [['Yes: a line works for any x', 'regression-extrapolate'], ['Yes, as long as the slope is positive', undefined], ['No: lines of best fit can never predict', undefined]],
        [`The data only covers x from 1 to ${hi}`, `${far} is well beyond that, so the pattern may not hold`, 'Predicting inside the data (interpolation) is safer than outside it (extrapolation)'],
        'Where did the data actually come from?');
    },
    real(r, interests) {
      const t = byInterest(r, [
        { tag: 'sport' as Interest, a: 10, b: 0.5, x: 20, s: 'A coach fits ŷ = 10 + 0.5x, where x is training hours a month and ŷ is goals in a season. Predict the goals for 20 hours.' },
        { tag: 'nature' as Interest, a: 2, b: 1.5, x: 6, s: 'A farmer fits ŷ = 2 + 1.5x, where x is hours of sunshine a day and ŷ is kilograms of tomatoes per plant. Predict the yield for 6 hours.' },
        { tag: 'gaming' as Interest, a: 40, b: 3, x: 12, s: 'A team fits ŷ = 40 + 3x, where x is practice matches a week and ŷ is their rating. Predict the rating for 12 matches.' },
        { tag: 'music' as Interest, a: 15, b: 4, x: 5, s: 'A teacher fits ŷ = 15 + 4x, where x is hours of practice a week and ŷ is pieces learned in a year. Predict for 5 hours.' },
        { tag: 'travel' as Interest, a: 5, b: 2, x: 8, s: 'A city fits ŷ = 5 + 2x, where x is kilometres of new cycle lanes and ŷ is thousands of bike trips a month. Predict for 8 km.' }
      ], interests);
      const y = t.a + t.b * t.x;
      return mk(r, 'regression', t.s, fmt(y),
        [[fmt(t.a * t.x + t.b), 'slope-intercept-swap'], [fmt(t.b * t.x), 'regression-no-intercept'], [fmt(t.a + t.b + t.x), undefined], [fmt(y + 2), undefined]],
        [`ŷ = ${t.a} + ${fmt(t.b)} × ${t.x}`, `= ${t.a} + ${fmt(t.b * t.x)}`, `= ${fmt(y)}`],
        'Start at the intercept, then add the slope for each unit.', 'Real world');
    }
  }
};
