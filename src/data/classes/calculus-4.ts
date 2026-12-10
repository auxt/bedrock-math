import type { ClassUnit } from './types';

// Calculus: series and differential equations.
// Sequences and series, Taylor polynomials, first-order ODEs, second-order ODEs.
export const CALC_4: ClassUnit[] = [
  {
    id: 'calc-series-odes',
    title: 'Series and differential equations',
    summary: 'Add up infinitely many terms, approximate functions by polynomials, and solve the differential equations that describe growth, cooling, springs and circuits, by hand and in Python.',
    lessons: [
      {
        id: 'calc-sequences-series',
        title: 'Sequences, series and power series',
        summary: 'Find the limit of a sequence, sum a geometric series, decide whether a series converges with the standard tests, and find the radius of convergence of a power series.',
        blocks: [
          { t: 'p', text: 'Drop a ball from 2 m. Each bounce reaches 60% of the previous height: 1.2 m, then 0.72 m, then 0.432 m, and so on, infinitely many times in theory. Does it travel an infinite distance, or bounce for ever? Common sense says it stops after a few seconds, and this lesson shows why: infinitely many numbers can add up to a finite total, provided they shrink fast enough. Making "fast enough" precise is the job of **sequences** and **series**. We build on limits at infinity (calc-limits) and improper integrals (calc-integral-applications), and finish with **power series**, which lead straight into Taylor series in the next lesson.' },
          { t: 'p', text: 'A **sequence** is an infinite list of numbers a₁, a₂, a₃, … given by a rule: a formula in n, such as `aₙ = 1/n` (1, 0.5, 0.333…, …) or `aₙ = (−1)ⁿ` (−1, 1, −1, …), or a **recursive** rule giving each term from the one before. For example, `aₙ₊₁ = (aₙ + 2/aₙ)/2` with a₁ = 1 gives 1, 1.5, 1.41667, 1.41422, …: Newton’s method (calc-approximation) homing in on √2.' },
          { t: 'p', text: 'The question is where a sequence ends up. The terms of 1/n get as close to 0 as we like and stay there; the terms of (−1)ⁿ jump between −1 and 1 for ever. The precise version is the ε idea from limits of functions, with a whole number n in place of x.' },
          {
            t: 'box', kind: 'definition', title: 'Limit of a sequence',
            text: [
              'The sequence aₙ **converges** to the limit L, written `aₙ → L` or `lim aₙ = L`, if for every tolerance ε > 0 there is a stage N after which every term is within ε of L: `|aₙ − L| < ε` for all n > N.',
              'A sequence that does not converge **diverges**. It may grow without bound (aₙ = n², written aₙ → ∞) or oscillate without settling (aₙ = (−1)ⁿ).',
              'If aₙ = f(n) and f(x) → L as x → ∞, then aₙ → L, so the limit laws and L’Hôpital’s rule carry over.',
            ],
          },
          { t: 'p', text: 'Two more tools. The **squeeze rule**: if bₙ ≤ aₙ ≤ cₙ and bₙ and cₙ both tend to L, so does aₙ. The **monotone convergence theorem**: a sequence that only ever increases but stays below a fixed ceiling must converge. The sequence `(1 + 1/n)ⁿ` is the famous example. It increases (2, 2.25, 2.370, 2.441, …) and never passes 3, so it has a limit, and that limit is the number e ≈ 2.71828.' },
          {
            t: 'example', title: 'Finding limits of sequences',
            question: 'Find the limit, if it exists, of (a) aₙ = (3n² + 2n)/(5n² − 1), (b) bₙ = n/2ⁿ, (c) cₙ = cos(n)/n, (d) dₙ = (−1)ⁿ n/(n + 1).',
            steps: [
              '(a) Divide top and bottom by the highest power, n²: aₙ = (3 + 2/n)/(5 − 1/n²). As n → ∞, 2/n → 0 and 1/n² → 0, so aₙ → 3/5 = 0.6.',
              '(b) For f(x) = x/2ˣ, top and bottom → ∞, so by L’Hôpital the limit is that of 1/(2ˣ ln 2), which is 0. So bₙ → 0: exponentials beat powers.',
              '(c) Since −1 ≤ cos n ≤ 1, we have −1/n ≤ cₙ ≤ 1/n. Both bounds → 0, so by the squeeze rule cₙ → 0.',
              '(d) The even terms approach 1 and the odd terms approach −1. Two different targets means no limit.',
            ],
            answer: '(a) 0.6, (b) 0, (c) 0, (d) diverges (it oscillates between values near −1 and 1)',
          },
          {
            t: 'code', title: 'Watching two sequences settle',
            code: `import math

print('  n         (1 + 1/n)^n    gap to e')
for k in range(0, 7):
    n = 10 ** k
    a = (1 + 1 / n) ** n
    print(f'{n:>9}  {a:.8f}  {math.e - a:.2e}')

print()
print('Newton for root 2: a(n+1) = (a(n) + 2/a(n)) / 2')
a = 1.0
for n in range(1, 6):
    print(f'a{n} = {a:.12f}   error = {abs(a - math.sqrt(2)):.1e}')
    a = (a + 2 / a) / 2`,
            output: `  n         (1 + 1/n)^n    gap to e
        1  2.00000000  7.18e-01
       10  2.59374246  1.25e-01
      100  2.70481383  1.35e-02
     1000  2.71692393  1.36e-03
    10000  2.71814593  1.36e-04
   100000  2.71826824  1.36e-05
  1000000  2.71828047  1.36e-06

Newton for root 2: a(n+1) = (a(n) + 2/a(n)) / 2
a1 = 1.000000000000   error = 4.1e-01
a2 = 1.500000000000   error = 8.6e-02
a3 = 1.416666666667   error = 2.5e-03
a4 = 1.414215686275   error = 2.1e-06
a5 = 1.414213562375   error = 1.6e-12`,
            explain: [
              'The first loop takes n = 1, 10, 100, …, 10⁶. The gap to e shrinks tenfold each time n grows tenfold: it behaves like e/(2n), so the sequence converges, but slowly.',
              'The second loop is a recursive sequence: each new term is computed from the one before.',
              'Newton’s sequence converges astonishingly fast: the number of correct digits roughly doubles each step (errors 2.5e-03, then 2.1e-06, then 1.6e-12). How fast a sequence converges matters a lot in computing.',
            ],
          },
          { t: 'p', text: 'Now add the terms up. The **partial sums** are S₁ = a₁, S₂ = a₁ + a₂, and in general Sₙ = a₁ + a₂ + … + aₙ. An infinite sum is defined as the limit of this new sequence. Keep the two apart: the terms aₙ are what you add; the partial sums Sₙ are the running totals.' },
          {
            t: 'box', kind: 'definition', title: 'Series and their sums',
            text: [
              'The **series** `Σ aₙ = a₁ + a₂ + a₃ + …` **converges** to the sum S if its partial sums Sₙ = a₁ + … + aₙ converge to S. Otherwise the series **diverges**.',
              'A series **converges absolutely** if Σ |aₙ| converges. Absolute convergence implies convergence.',
            ],
          },
          { t: 'p', text: 'The most important series of all is the **geometric series** a + ar + ar² + ar³ + …, where each term is the previous one times a fixed **ratio** r. Its partial sums have a closed form, found by a neat trick. Write Sₙ = a + ar + … + arⁿ⁻¹ and multiply by r to get rSₙ = ar + ar² + … + arⁿ. Subtract: every middle term cancels, leaving Sₙ − rSₙ = a − arⁿ, so `Sₙ = a(1 − rⁿ)/(1 − r)` for r ≠ 1.' },
          { t: 'p', text: 'Now let n → ∞. If |r| < 1 then rⁿ → 0 and the partial sums tend to a/(1 − r). If |r| > 1, rⁿ blows up; if r = ±1 the partial sums grow like na or flip between a and 0. So the series converges exactly when |r| < 1.' },
          {
            t: 'box', kind: 'theorem', title: 'The geometric series',
            text: [
              '`a + ar + ar² + … + arⁿ⁻¹ = a(1 − rⁿ)/(1 − r)` for any r ≠ 1.',
              'If |r| < 1: `a + ar + ar² + … = a/(1 − r)`. If |r| ≥ 1 (and a ≠ 0) the series diverges.',
            ],
          },
          {
            t: 'example', title: 'The bouncing ball',
            question: 'A ball is dropped from 2 m and each bounce reaches 0.6 of the previous height. Find the total distance it travels. Taking g = 9.81 m/s², a fall from height h takes √(2h/g) seconds; find the total time it spends bouncing.',
            steps: [
              'Distance: after the first 2 m drop, each bounce goes up and down a height of 1.2, 0.72, 0.432, … m.',
              'These heights form a geometric series with a = 1.2 and r = 0.6, summing to 1.2/(1 − 0.6) = 3 m. Up and down doubles it to 6 m.',
              'Total distance = 2 + 6 = 8 m.',
              'Time: the first fall takes t₀ = √(2 × 2/9.81) ≈ 0.6386 s. A height of 2 × 0.6ⁿ takes (√0.6)ⁿ times as long to fall, and the ball rises and falls, so bounce n lasts 2t₀(√0.6)ⁿ.',
              'Those times form a geometric series with ratio √0.6 ≈ 0.7746 < 1: total = t₀ + 2t₀ × √0.6/(1 − √0.6) ≈ 0.6386 × (1 + 6.873) ≈ 5.03 s.',
            ],
            answer: '8 m in total, and the infinitely many bounces are all over in about 5.03 seconds',
          },
          {
            t: 'code', title: 'Geometric partial sums against the formula',
            code: `from bedrock import scatter, plot, show

def partial_sums(a, r, n):
    total, sums = 0.0, []
    for k in range(n):
        total += a * r ** k        # add the term a r^k
        sums.append(total)
    return sums

for r in [0.6, -0.6]:
    sums = partial_sums(1.0, r, 30)
    formula = (1 - r ** 30) / (1 - r)
    print(f'r = {r:+.1f}: S30 = {sums[-1]:.8f}, '
          f'formula = {formula:.8f}, limit = {1 / (1 - r):.8f}')
    scatter(range(1, 31), sums, label=f'r = {r}')

plot([1, 30], [2.5, 2.5], label='limit 1/(1 - 0.6)')
plot([1, 30], [0.625, 0.625], label='limit 1/(1 + 0.6)')
show(title='Geometric partial sums', xlabel='n', ylabel='S_n')`,
            output: `r = +0.6: S30 = 2.49999945, formula = 2.49999945, limit = 2.50000000
r = -0.6: S30 = 0.62499986, formula = 0.62499986, limit = 0.62500000`,
            explain: [
              '`partial_sums` builds the running totals S₁, S₂, …, Sₙ by adding one term at a time: the definition of a series.',
              'The loop and the closed form a(1 − rⁿ)/(1 − r) agree to every printed digit, within 0.6³⁰ ÷ 0.4 ≈ 5 × 10⁻⁷ of the limit.',
              'With r = 0.6 the partial sums climb steadily towards 2.5. With r = −0.6 the terms alternate in sign, so the partial sums zigzag around 0.625, closing in from both sides.',
            ],
          },
          {
            t: 'check',
            q: 'Show that 0.999… (recurring) equals 1.',
            a: '0.999… means 9/10 + 9/100 + 9/1000 + …, a geometric series with a = 0.9 and r = 0.1, so its sum is 0.9/(1 − 0.1) = 1. The infinite decimal is defined as the limit of 0.9, 0.99, 0.999, …, which is 1.',
          },
          { t: 'p', text: 'Most series are not geometric, so we need **tests** that decide convergence without finding the sum. The first is a quick filter. If Σ aₙ converges to S, then aₙ = Sₙ − Sₙ₋₁ → S − S = 0. Turned round: **if the terms do not tend to 0, the series diverges**. For example, Σ n/(n + 1) diverges because its terms tend to 1.' },
          { t: 'p', text: 'The converse is false, and this is the most important warning in the lesson. The **harmonic series** 1 + 1/2 + 1/3 + 1/4 + … has terms tending to 0, yet it diverges. Group the terms: 1/3 + 1/4 > 2 × 1/4 = 1/2, then 1/5 + … + 1/8 > 4 × 1/8 = 1/2, the next eight terms exceed 8 × 1/16 = 1/2, and so on. The partial sums pass 1 + 1/2 + 1/2 + 1/2 + …, which grows without limit, though slowly: it takes 12 367 terms to pass 10.' },
          { t: 'p', text: 'An integral explains the slow growth. Rectangles of width 1 and heights 1, 1/2, …, 1/(n − 1) cover the area under y = 1/x from 1 to n, and those of heights 1/2, …, 1/n fit under it, so the partial sum Hₙ = 1 + 1/2 + … + 1/n stays within 1 of `∫₁ⁿ 1/x dx = ln n`. In fact Hₙ − ln n → γ ≈ 0.5772, the Euler–Mascheroni constant. The same comparison with ∫₁^∞ 1/x² dx = 1 shows that Σ 1/n² converges, to a total below 1 + 1 = 2. Euler found its exact value, π²/6 ≈ 1.6449, in 1734.' },
          {
            t: 'chart', chart: {
              title: 'Partial sums Sₙ of three series',
              xlabel: 'number of terms n',
              ylabel: 'partial sum Sₙ',
              series: [
                { kind: 'scatter', label: 'Σ 0.6ⁿ⁻¹ (geometric)',
                  x: [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20, 21, 22, 23, 24, 25, 26, 27, 28, 29, 30, 31, 32, 33, 34, 35, 36, 37, 38, 39, 40],
                  y: [1, 1.6, 1.96, 2.176, 2.306, 2.383, 2.43, 2.458, 2.475, 2.485, 2.491, 2.495, 2.497, 2.498, 2.499, 2.499, 2.5, 2.5, 2.5, 2.5, 2.5, 2.5, 2.5, 2.5, 2.5, 2.5, 2.5, 2.5, 2.5, 2.5, 2.5, 2.5, 2.5, 2.5, 2.5, 2.5, 2.5, 2.5, 2.5, 2.5] },
                { kind: 'scatter', label: 'Σ 1/n²',
                  x: [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20, 21, 22, 23, 24, 25, 26, 27, 28, 29, 30, 31, 32, 33, 34, 35, 36, 37, 38, 39, 40],
                  y: [1, 1.25, 1.361, 1.424, 1.464, 1.491, 1.512, 1.527, 1.54, 1.55, 1.558, 1.565, 1.571, 1.576, 1.58, 1.584, 1.588, 1.591, 1.594, 1.596, 1.598, 1.6, 1.602, 1.604, 1.606, 1.607, 1.609, 1.61, 1.611, 1.612, 1.613, 1.614, 1.615, 1.616, 1.617, 1.618, 1.618, 1.619, 1.62, 1.62] },
                { kind: 'scatter', label: 'Σ 1/n (harmonic)',
                  x: [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20, 21, 22, 23, 24, 25, 26, 27, 28, 29, 30, 31, 32, 33, 34, 35, 36, 37, 38, 39, 40],
                  y: [1, 1.5, 1.833, 2.083, 2.283, 2.45, 2.593, 2.718, 2.829, 2.929, 3.02, 3.103, 3.18, 3.252, 3.318, 3.381, 3.44, 3.495, 3.548, 3.598, 3.645, 3.691, 3.734, 3.776, 3.816, 3.854, 3.891, 3.927, 3.962, 3.995, 4.027, 4.058, 4.089, 4.118, 4.147, 4.175, 4.202, 4.228, 4.254, 4.279] },
                { kind: 'line', label: 'limit 2.5', dashed: true,
                  x: [1, 40],
                  y: [2.5, 2.5] },
                { kind: 'line', label: 'limit π²/6 ≈ 1.645', dashed: true,
                  x: [1, 40],
                  y: [1.645, 1.645] },
              ],
            },
          },
          {
            t: 'box', kind: 'theorem', title: 'Convergence tests',
            text: [
              '**Divergence test**: if aₙ does not tend to 0, Σ aₙ diverges. (If aₙ → 0, this test says nothing.)',
              '**Integral test**: if aₙ = f(n) with f positive and decreasing, Σ aₙ and ∫₁^∞ f(x) dx both converge or both diverge. So the **p-series** Σ 1/nᵖ converges if p > 1 and diverges if p ≤ 1.',
              '**Comparison test**: if 0 ≤ aₙ ≤ bₙ and Σ bₙ converges, so does Σ aₙ; if Σ aₙ diverges, so does Σ bₙ.',
              '**Ratio test**: let L = lim |aₙ₊₁/aₙ|. If L < 1 the series converges absolutely; if L > 1 it diverges; if L = 1 the test is inconclusive.',
              '**Alternating series test**: if bₙ decreases to 0, then b₁ − b₂ + b₃ − … converges, and stopping after n terms leaves an error at most bₙ₊₁.',
            ],
          },
          { t: 'p', text: 'Why does the ratio test work? If the ratio settles at L < 1, pick r between L and 1. Eventually each term is less than r times the one before, so the tail is smaller than a convergent geometric series. If L > 1 the terms eventually grow, so they cannot tend to 0. The test suits terms with powers like 3ⁿ or factorials like n!; for p-series it gives L = 1 and is no help.' },
          { t: 'p', text: 'The alternating series test explains a surprise. The **alternating harmonic series** 1 − 1/2 + 1/3 − 1/4 + … converges (to ln 2 ≈ 0.6931), although without the signs it diverges. It is **conditionally convergent**. The partial sums step over and under the limit, each step smaller than the last, so the error is at most the next step.' },
          {
            t: 'example', title: 'Choosing a test',
            question: 'Decide whether each series converges: (a) Σ n²/3ⁿ, (b) Σ 1/(n² + 1), (c) Σ n/(2n + 1), (d) Σ 1/√n, (e) Σ (−1)ⁿ⁺¹/√n.',
            steps: [
              '(a) Ratio test: aₙ₊₁/aₙ = ((n + 1)²/3ⁿ⁺¹) × (3ⁿ/n²) = (1/3)(1 + 1/n)² → 1/3 < 1. Converges.',
              '(b) 1/(n² + 1) < 1/n², and Σ 1/n² converges (p = 2), so Σ 1/(n² + 1) converges by comparison.',
              '(c) The terms tend to 1/2, not 0, so it diverges by the divergence test.',
              '(d) A p-series with p = 1/2 ≤ 1: it diverges, although its terms tend to 0.',
              '(e) The terms 1/√n decrease to 0 and the signs alternate, so it converges; by (d), only conditionally.',
            ],
            answer: '(a) converges, (b) converges, (c) diverges, (d) diverges, (e) converges conditionally',
          },
          {
            t: 'code', title: 'The harmonic series creeps, Σ 1/n² settles',
            code: `import math
import numpy as np

n = np.arange(1, 10 ** 6 + 1, dtype=float)
H = np.cumsum(1 / n)            # partial sums of 1/n
S2 = np.cumsum(1 / n ** 2)      # partial sums of 1/n^2
gamma = 0.5772156649

print('       N      H_N   ln N + gamma   S2_N   pi^2/6 - S2_N')
for k in range(1, 7):
    N = 10 ** k
    h, s = float(H[N - 1]), float(S2[N - 1])
    print(f'{N:>8} {h:8.4f} {math.log(N) + gamma:10.4f}'
          f' {s:10.6f} {math.pi ** 2 / 6 - s:12.2e}')`,
            output: `       N      H_N   ln N + gamma   S2_N   pi^2/6 - S2_N
      10   2.9290     2.8798   1.549768     9.52e-02
     100   5.1874     5.1824   1.634984     9.95e-03
    1000   7.4855     7.4850   1.643935     1.00e-03
   10000   9.7876     9.7876   1.644834     1.00e-04
  100000  12.0901    12.0901   1.644924     1.00e-05
 1000000  14.3927    14.3927   1.644933     1.00e-06`,
            explain: [
              '`np.cumsum` returns every partial sum at once; `H[N - 1]` is H_N, since Python counts from 0.',
              'H_N tracks ln N + γ, rising by about ln 10 ≈ 2.3 each time N grows tenfold, so it passes any number eventually.',
              'The sums of 1/n² settle, and the gap to π²/6 shrinks like 1/N, matching the tail estimate ∫_N^∞ 1/x² dx = 1/N.',
            ],
          },
          { t: 'p', text: 'A **power series** about a centre a is `c₀ + c₁(x − a) + c₂(x − a)² + … = Σ cₙ(x − a)ⁿ`: for each x, a series of numbers that may or may not converge. You know one already: with every cₙ = 1 and a = 0 it is the geometric series 1 + x + x² + …, which converges to 1/(1 − x) when |x| < 1 and diverges otherwise.' },
          {
            t: 'box', kind: 'theorem', title: 'Radius of convergence',
            text: [
              'Every power series Σ cₙ(x − a)ⁿ has a **radius of convergence** R (0 ≤ R ≤ ∞): it converges absolutely for |x − a| < R and diverges for |x − a| > R. Each end point x = a ± R must be checked separately.',
              'When the limit exists, the ratio test gives `R = lim |cₙ/cₙ₊₁|`.',
              'Inside |x − a| < R the series can be differentiated and integrated term by term, and the new series have the same radius.',
            ],
          },
          {
            t: 'example', title: 'An interval of convergence',
            question: 'Find all x for which Σ xⁿ/(n 2ⁿ) (from n = 1) converges.',
            steps: [
              'Ratio test: |aₙ₊₁/aₙ| = |x|ⁿ⁺¹/((n + 1)2ⁿ⁺¹) × n 2ⁿ/|x|ⁿ = (|x|/2) × n/(n + 1) → |x|/2.',
              'Convergence needs |x|/2 < 1, so |x| < 2 and R = 2.',
              'End point x = 2: the series becomes Σ 2ⁿ/(n 2ⁿ) = Σ 1/n, the harmonic series, which diverges.',
              'End point x = −2: it becomes Σ (−1)ⁿ/n, which converges by the alternating series test.',
            ],
            answer: 'The series converges for −2 ≤ x < 2 and diverges elsewhere',
          },
          { t: 'p', text: 'Term-by-term calculus makes new series from old. Differentiate 1 + x + x² + … = 1/(1 − x) to get `1 + 2x + 3x² + … = 1/(1 − x)²` for |x| < 1. Put x = 1/2 and multiply by 1/2: Σ n/2ⁿ = (1/2) × 1/(1/2)² = 2. Replace x by −x and integrate from 0: 1 − x + x² − … = 1/(1 + x) becomes `x − x²/2 + x³/3 − … = ln(1 + x)`, with radius 1. The chart shows partial sums of 1 + x + x² + … closing in on 1/(1 − x), most slowly near x = ±1. The next lesson shows that smooth functions have power series of their own: their Taylor series.' },
          {
            t: 'chart', chart: {
              title: 'Partial sums of 1 + x + x² + … against 1/(1 − x)',
              xlabel: 'x',
              ylabel: 'y',
              series: [
                { kind: 'line', label: '1/(1 − x)',
                  x: [-0.95, -0.925, -0.9, -0.875, -0.85, -0.825, -0.8, -0.775, -0.75, -0.725, -0.7, -0.675, -0.65, -0.625, -0.6, -0.575, -0.55, -0.525, -0.5, -0.475, -0.45, -0.425, -0.4, -0.375, -0.35, -0.325, -0.3, -0.275, -0.25, -0.225, -0.2, -0.175, -0.15, -0.125, -0.1, -0.075, -0.05, -0.025, 0, 0.025, 0.05, 0.075, 0.1, 0.125, 0.15, 0.175, 0.2, 0.225, 0.25, 0.275, 0.3, 0.325, 0.35, 0.375, 0.4, 0.425, 0.45, 0.475, 0.5, 0.525, 0.55, 0.575, 0.6, 0.625, 0.65, 0.675, 0.7, 0.725, 0.75, 0.775, 0.8, 0.825, 0.85],
                  y: [0.5128, 0.5195, 0.5263, 0.5333, 0.5405, 0.5479, 0.5556, 0.5634, 0.5714, 0.5797, 0.5882, 0.597, 0.6061, 0.6154, 0.625, 0.6349, 0.6452, 0.6557, 0.6667, 0.678, 0.6897, 0.7018, 0.7143, 0.7273, 0.7407, 0.7547, 0.7692, 0.7843, 0.8, 0.8163, 0.8333, 0.8511, 0.8696, 0.8889, 0.9091, 0.9302, 0.9524, 0.9756, 1, 1.026, 1.053, 1.081, 1.111, 1.143, 1.176, 1.212, 1.25, 1.29, 1.333, 1.379, 1.429, 1.481, 1.538, 1.6, 1.667, 1.739, 1.818, 1.905, 2, 2.105, 2.222, 2.353, 2.5, 2.667, 2.857, 3.077, 3.333, 3.636, 4, 4.444, 5, 5.714, 6.667] },
                { kind: 'line', label: 'degree 2', dashed: true,
                  x: [-0.95, -0.925, -0.9, -0.875, -0.85, -0.825, -0.8, -0.775, -0.75, -0.725, -0.7, -0.675, -0.65, -0.625, -0.6, -0.575, -0.55, -0.525, -0.5, -0.475, -0.45, -0.425, -0.4, -0.375, -0.35, -0.325, -0.3, -0.275, -0.25, -0.225, -0.2, -0.175, -0.15, -0.125, -0.1, -0.075, -0.05, -0.025, 0, 0.025, 0.05, 0.075, 0.1, 0.125, 0.15, 0.175, 0.2, 0.225, 0.25, 0.275, 0.3, 0.325, 0.35, 0.375, 0.4, 0.425, 0.45, 0.475, 0.5, 0.525, 0.55, 0.575, 0.6, 0.625, 0.65, 0.675, 0.7, 0.725, 0.75, 0.775, 0.8, 0.825, 0.85],
                  y: [0.9525, 0.9306, 0.91, 0.8906, 0.8725, 0.8556, 0.84, 0.8256, 0.8125, 0.8006, 0.79, 0.7806, 0.7725, 0.7656, 0.76, 0.7556, 0.7525, 0.7506, 0.75, 0.7506, 0.7525, 0.7556, 0.76, 0.7656, 0.7725, 0.7806, 0.79, 0.8006, 0.8125, 0.8256, 0.84, 0.8556, 0.8725, 0.8906, 0.91, 0.9306, 0.9525, 0.9756, 1, 1.026, 1.052, 1.081, 1.11, 1.141, 1.173, 1.206, 1.24, 1.276, 1.312, 1.351, 1.39, 1.431, 1.472, 1.516, 1.56, 1.606, 1.653, 1.701, 1.75, 1.801, 1.853, 1.906, 1.96, 2.016, 2.073, 2.131, 2.19, 2.251, 2.312, 2.376, 2.44, 2.506, 2.572] },
                { kind: 'line', label: 'degree 5', dashed: true,
                  x: [-0.95, -0.925, -0.9, -0.875, -0.85, -0.825, -0.8, -0.775, -0.75, -0.725, -0.7, -0.675, -0.65, -0.625, -0.6, -0.575, -0.55, -0.525, -0.5, -0.475, -0.45, -0.425, -0.4, -0.375, -0.35, -0.325, -0.3, -0.275, -0.25, -0.225, -0.2, -0.175, -0.15, -0.125, -0.1, -0.075, -0.05, -0.025, 0, 0.025, 0.05, 0.075, 0.1, 0.125, 0.15, 0.175, 0.2, 0.225, 0.25, 0.275, 0.3, 0.325, 0.35, 0.375, 0.4, 0.425, 0.45, 0.475, 0.5, 0.525, 0.55, 0.575, 0.6, 0.625, 0.65, 0.675, 0.7, 0.725, 0.75, 0.775, 0.8, 0.825, 0.85],
                  y: [0.1359, 0.1941, 0.2466, 0.294, 0.3367, 0.3752, 0.4099, 0.4413, 0.4697, 0.4955, 0.519, 0.5405, 0.5604, 0.5787, 0.5958, 0.612, 0.6273, 0.642, 0.6562, 0.6702, 0.6839, 0.6976, 0.7114, 0.7253, 0.7394, 0.7538, 0.7687, 0.784, 0.7998, 0.8162, 0.8333, 0.851, 0.8696, 0.8889, 0.9091, 0.9302, 0.9524, 0.9756, 1, 1.026, 1.053, 1.081, 1.111, 1.143, 1.176, 1.212, 1.25, 1.29, 1.333, 1.379, 1.428, 1.48, 1.536, 1.596, 1.66, 1.729, 1.803, 1.883, 1.969, 2.061, 2.161, 2.268, 2.383, 2.508, 2.642, 2.786, 2.941, 3.108, 3.288, 3.481, 3.689, 3.913, 4.152] },
                { kind: 'line', label: 'degree 15',
                  x: [-0.95, -0.925, -0.9, -0.875, -0.85, -0.825, -0.8, -0.775, -0.75, -0.725, -0.7, -0.675, -0.65, -0.625, -0.6, -0.575, -0.55, -0.525, -0.5, -0.475, -0.45, -0.425, -0.4, -0.375, -0.35, -0.325, -0.3, -0.275, -0.25, -0.225, -0.2, -0.175, -0.15, -0.125, -0.1, -0.075, -0.05, -0.025, 0, 0.025, 0.05, 0.075, 0.1, 0.125, 0.15, 0.175, 0.2, 0.225, 0.25, 0.275, 0.3, 0.325, 0.35, 0.375, 0.4, 0.425, 0.45, 0.475, 0.5, 0.525, 0.55, 0.575, 0.6, 0.625, 0.65, 0.675, 0.7, 0.725, 0.75, 0.775, 0.8, 0.825, 0.85],
                  y: [0.2871, 0.3703, 0.4288, 0.4704, 0.5004, 0.5227, 0.5399, 0.5538, 0.5657, 0.5763, 0.5863, 0.5959, 0.6054, 0.6151, 0.6248, 0.6348, 0.6451, 0.6557, 0.6667, 0.678, 0.6897, 0.7018, 0.7143, 0.7273, 0.7407, 0.7547, 0.7692, 0.7843, 0.8, 0.8163, 0.8333, 0.8511, 0.8696, 0.8889, 0.9091, 0.9302, 0.9524, 0.9756, 1, 1.026, 1.053, 1.081, 1.111, 1.143, 1.176, 1.212, 1.25, 1.29, 1.333, 1.379, 1.429, 1.481, 1.538, 1.6, 1.667, 1.739, 1.818, 1.905, 2, 2.105, 2.222, 2.353, 2.499, 2.665, 2.854, 3.071, 3.322, 3.615, 3.96, 4.369, 4.859, 5.451, 6.172] },
              ],
            },
          },
          {
            t: 'code', title: 'Inside, on and outside the radius',
            code: `import math

def log_series(x, n):
    """Partial sum x - x^2/2 + x^3/3 - ... with n terms."""
    return sum((-1) ** (k + 1) * x ** k / k for k in range(1, n + 1))

for x in [0.5, 1.0, 1.5]:
    row = [f'{log_series(x, n):10.5f}' for n in [5, 10, 20, 40]]
    print(f'x = {x}:', *row, f'   ln(1 + x) = {math.log(1 + x):.5f}')`,
            output: `x = 0.5:    0.40729    0.40543    0.40547    0.40547    ln(1 + x) = 0.40547
x = 1.0:    0.78333    0.64563    0.66877    0.68080    ln(1 + x) = 0.69315
x = 1.5:    1.75313   -2.40310  -96.82858 -164192.64105    ln(1 + x) = 0.91629`,
            explain: [
              '`log_series` adds the first n terms of the power series for ln(1 + x), whose radius of convergence is R = 1.',
              'At x = 0.5, well inside the radius, 20 terms give five correct decimals: the terms shrink like 0.5ⁿ.',
              'At x = 1, on the edge, it is the alternating harmonic series: it converges to ln 2, but slowly. At x = 1.5, outside the radius, the partial sums swing wildly and grow, even though ln 2.5 is a perfectly good number.',
            ],
          },
          { t: 'note', text: 'Pitfalls. (1) Terms tending to 0 do **not** make a series converge: think of the harmonic series. (2) A ratio-test limit of 1 tells you nothing; try comparison or the integral test. (3) Test the end points of an interval of convergence separately. (4) Do not reorder the terms of a conditionally convergent series: Riemann proved that a rearrangement can be made to sum to any number you like.' },
          {
            t: 'check',
            q: 'What is the radius of convergence of Σ n! xⁿ, and of Σ xⁿ/n!?',
            a: 'For Σ n! xⁿ the ratio is (n + 1)|x| → ∞ for every x ≠ 0, so R = 0. For Σ xⁿ/n! the ratio is |x|/(n + 1) → 0 for every x, so R = ∞. That second series is eˣ, as the next lesson shows.',
          },
        ],
        practice: [
          {
            q: 'Find the sum of the series 6 − 2 + 2/3 − 2/9 + …, and write 0.272727… (recurring) as a fraction in lowest terms.',
            a: 'The first is geometric with a = 6 and r = −1/3; since |r| < 1 the sum is 6/(1 + 1/3) = 6/(4/3) = 4.5. For the decimal: 0.2727… = 27/100 + 27/100² + …, geometric with a = 27/100 and r = 1/100, so it equals (27/100)/(99/100) = 27/99 = 3/11.',
          },
          {
            q: 'Decide whether each series (from n = 1) converges, naming the test: (a) Σ 1/(n² + n), (b) Σ 3ⁿ/n!, (c) Σ (n + 1)/(2n + 5), (d) Σ (−1)ⁿ/ln(n + 1).',
            a: '(a) Converges by comparison with Σ 1/n², since 1/(n² + n) < 1/n². In fact 1/(n² + n) = 1/n − 1/(n + 1), so the partial sums are 1 − 1/(n + 1) and the sum is exactly 1. (b) Ratio test: aₙ₊₁/aₙ = 3/(n + 1) → 0 < 1, so it converges (to e³ − 1). (c) The terms tend to 1/2 ≠ 0, so it diverges by the divergence test. (d) The terms 1/ln(n + 1) decrease to 0 and alternate in sign, so it converges by the alternating series test (only conditionally, because 1/ln(n + 1) > 1/(n + 1) and Σ 1/(n + 1) diverges).',
          },
          {
            q: 'Find the interval of convergence of Σ n(x − 1)ⁿ/3ⁿ (from n = 1).',
            a: 'Ratio test: |aₙ₊₁/aₙ| = ((n + 1)/n) × |x − 1|/3 → |x − 1|/3. Convergence needs |x − 1| < 3, so R = 3 and the centre is 1, giving −2 < x < 4 so far. At x = 4 the series is Σ n, which diverges; at x = −2 it is Σ (−1)ⁿ n, whose terms do not tend to 0, so it diverges too. The interval is −2 < x < 4.',
          },
          {
            q: 'A pendulum’s first swing covers an arc of 50 cm, and each swing covers 92% of the arc of the one before. How far does the bob travel in total before it comes to rest? After how many swings is the total within 1 cm of that limit?',
            a: 'Total = 50/(1 − 0.92) = 50/0.08 = 625 cm. After n swings the distance still to come is the tail 50 × 0.92ⁿ/0.08 = 625 × 0.92ⁿ. We need 625 × 0.92ⁿ < 1, so 0.92ⁿ < 0.0016 and n > ln 0.0016/ln 0.92 ≈ 77.1. So after 78 swings the total is within 1 cm of 625 cm.',
          },
        ],
        exercises: [
          {
            task: 'For the geometric series with first term a = 3 and ratio r = 0.8, add up the first 10 terms and the first 50 terms with a loop, and compute the infinite sum a/(1 − r). Print one line exactly like `S10 = 1.2345, S50 = 1.2345, S = 1.2345` (4 decimal places).',
            starter: `a, r = 3, 0.8

def partial_sum(n):
    total = 0.0
    # add the first n terms a, ar, ar^2, ... here
    return total

S = 0.0   # replace with the infinite sum
print(f'S10 = {partial_sum(10):.4f}, S50 = {partial_sum(50):.4f}, S = {S:.4f}')`,
            hint: 'Inside the function, loop `for k in range(n):` and add `a * r ** k`. The infinite sum is `a / (1 - r)`.',
            solution: `a, r = 3, 0.8

def partial_sum(n):
    total = 0.0
    for k in range(n):
        total += a * r ** k
    return total

S = a / (1 - r)
print(f'S10 = {partial_sum(10):.4f}, S50 = {partial_sum(50):.4f}, S = {S:.4f}')`,
            output: `S10 = 13.3894, S50 = 14.9998, S = 15.0000`,
          },
          {
            task: 'The harmonic series 1 + 1/2 + 1/3 + … diverges, but slowly. Find the smallest n for which the partial sum Hₙ is greater than 10, and print it with the partial sum to 6 decimal places, exactly like `n = 12345, H = 10.000123`.',
            starter: `H = 0.0
n = 0
# keep adding 1/n until H is greater than 10

print(f'n = {n}, H = {H:.6f}')`,
            hint: 'Use `while H <= 10:` and inside it increase `n` by 1 and then add `1 / n` to `H`.',
            solution: `H = 0.0
n = 0
while H <= 10:
    n += 1
    H += 1 / n

print(f'n = {n}, H = {H:.6f}')`,
            output: `n = 12367, H = 10.000043`,
          },
          {
            task: 'The alternating harmonic series 1 − 1/2 + 1/3 − 1/4 + … converges to ln 2. Add its first 1000 terms and print three lines: the partial sum, the actual error |ln 2 − S|, and the alternating-series bound 1/1001, exactly like `S = 0.123456`, `error = 0.123456`, `bound = 0.123456` (6 decimal places each).',
            starter: `import math

S = 0.0
# add the terms (-1)^(k+1) / k for k = 1 to 1000

print(f'S = {S:.6f}')
print(f'error = {abs(math.log(2) - S):.6f}')
print(f'bound = {0:.6f}')`,
            hint: 'Loop `for k in range(1, 1001):` and add `(-1) ** (k + 1) / k`. The bound is the size of the first term left out, `1 / 1001`.',
            solution: `import math

S = 0.0
for k in range(1, 1001):
    S += (-1) ** (k + 1) / k

print(f'S = {S:.6f}')
print(f'error = {abs(math.log(2) - S):.6f}')
print(f'bound = {1 / 1001:.6f}')`,
            output: `S = 0.692647
error = 0.000500
bound = 0.000999`,
          },
        ],
      },
      {
        id: 'calc-taylor',
        title: 'Taylor and Maclaurin polynomials',
        summary: 'Build the Taylor polynomial of a function from its derivatives, bound the error with the Lagrange remainder, and decide how many terms an approximation needs.',
        blocks: [
          { t: 'p', text: 'A calculator can only add, subtract, multiply and divide, yet it gives e^0.3 or sin 1.2 to ten digits in an instant. The trick is to replace the function by a polynomial that matches it closely near a chosen point. Polynomials need nothing but arithmetic. This lesson shows how to build that polynomial from derivatives and, just as important, how to know how wrong it can be. (The **Taylor series** topic in the Learn tab is a gentler first look.)' },
          { t: 'p', text: 'You have seen the first step already. The linear approximation in **Using derivatives** (calc-approximation) replaces f near a by its tangent line, f(a) + f′(a)(x − a), which matches the **value** and the **slope** at a. A straight line cannot bend, so the next idea is to match the curvature too, by adding an x² term, then the rate of change of curvature with an x³ term, and so on.' },
          { t: 'p', text: 'Try it on cos x near 0. Look for p(x) = c₀ + c₁x + c₂x² with the same value, slope and second derivative as cos at 0. Since p(0) = c₀, p′(0) = c₁ and p″(0) = 2c₂, and cos 0 = 1, −sin 0 = 0, −cos 0 = −1, we need c₀ = 1, c₁ = 0 and 2c₂ = −1. So `cos x ≈ 1 − x²/2`. At x = 0.1 this gives 0.995, against the true 0.9950042: an error of about 4 × 10⁻⁶ from a parabola.' },
          { t: 'p', text: 'The same idea works to any degree. Take p(x) = c₀ + c₁(x − a) + c₂(x − a)² + … + cₙ(x − a)ⁿ and differentiate k times. Terms below power k vanish, terms above k still contain a factor (x − a) and so vanish at x = a, and the (x − a)ᵏ term becomes k(k − 1)…1 × cₖ = k! cₖ. So p⁽ᵏ⁾(a) = k! cₖ. To make p⁽ᵏ⁾(a) = f⁽ᵏ⁾(a) for every k up to n, choose `cₖ = f⁽ᵏ⁾(a)/k!`. That one formula is the whole construction.' },
          {
            t: 'box', kind: 'definition', title: 'Taylor and Maclaurin polynomials',
            text: [
              'The **Taylor polynomial** of degree n of f about the centre a is `Pₙ(x) = f(a) + f′(a)(x − a) + f″(a)(x − a)²/2! + … + f⁽ⁿ⁾(a)(x − a)ⁿ/n!`.',
              'It is the only polynomial of degree at most n whose value and first n derivatives at a agree with those of f.',
              'When a = 0 it is called a **Maclaurin polynomial**. Letting n → ∞ gives the **Taylor series** Σ f⁽ᵏ⁾(a)(x − a)ᵏ/k!, a power series of the kind met in the previous lesson.',
            ],
          },
          {
            t: 'example', title: 'The Maclaurin series of eˣ',
            question: 'Find the Maclaurin polynomials of eˣ and use P₅ to estimate e.',
            steps: [
              'Every derivative of eˣ is eˣ, and e⁰ = 1, so f⁽ᵏ⁾(0) = 1 for every k.',
              'So cₖ = 1/k! and `Pₙ(x) = 1 + x + x²/2! + x³/3! + … + xⁿ/n!`.',
              'At x = 1: P₅(1) = 1 + 1 + 1/2 + 1/6 + 1/24 + 1/120 = 1 + 1 + 0.5 + 0.166667 + 0.041667 + 0.008333 = 2.716667.',
              'The true value is e = 2.718282, so the error is about 0.0016. The terms 1/k! shrink so fast that a few more terms will fix it.',
              'The ratio test of the previous lesson shows the full series converges for every x (R = ∞).',
            ],
            answer: 'eˣ = 1 + x + x²/2! + x³/3! + …, and P₅(1) ≈ 2.716667, within 0.0016 of e',
          },
          {
            t: 'example', title: 'The Maclaurin series of sin x and cos x',
            question: 'Find the Maclaurin series of sin x and cos x.',
            steps: [
              'The derivatives of sin x repeat in a cycle of four: sin x, cos x, −sin x, −cos x, sin x, …',
              'At 0 these are 0, 1, 0, −1, 0, 1, 0, −1, … so only odd powers survive, with alternating signs.',
              'So `sin x = x − x³/3! + x⁵/5! − x⁷/7! + …`.',
              'For cos x the cycle starts one place later: values 1, 0, −1, 0, 1, … give `cos x = 1 − x²/2! + x⁴/4! − x⁶/6! + …`.',
              'Check: differentiating the sin series term by term gives 1 − x²/2! + x⁴/4! − …, the cos series, as it should.',
            ],
            answer: 'sin x has only odd powers and cos x only even powers, each with alternating signs and factorials underneath',
          },
          {
            t: 'box', kind: 'rule', title: 'Standard Maclaurin series',
            text: [
              '`eˣ = 1 + x + x²/2! + x³/3! + …` for every x.',
              '`sin x = x − x³/3! + x⁵/5! − …` and `cos x = 1 − x²/2! + x⁴/4! − …` for every x (x in radians).',
              '`1/(1 − x) = 1 + x + x² + x³ + …` and `ln(1 + x) = x − x²/2 + x³/3 − …` for −1 < x < 1 (the log series also at x = 1).',
              '`(1 + x)ᵏ = 1 + kx + k(k − 1)x²/2! + k(k − 1)(k − 2)x³/3! + …` for −1 < x < 1 and any power k (the binomial series).',
              'New series come from old ones by substitution: replacing x by −x² in eˣ gives `e^(−x²) = 1 − x² + x⁴/2! − x⁶/3! + …`.',
            ],
          },
          {
            t: 'code', title: 'Taylor polynomials of eˣ, term by term',
            code: `import math

def exp_taylor(x, n):
    """P_n(x) = sum of x^k / k! for k = 0..n."""
    return sum(x ** k / math.factorial(k) for k in range(n + 1))

print(' n     P_n(1)       error       bound 3/(n+1)!')
for n in range(1, 12, 2):
    p = exp_taylor(1, n)
    err = math.e - p
    bound = 3 / math.factorial(n + 1)
    print(f'{n:2}  {p:.10f}  {err:.3e}   {bound:.3e}')`,
            output: ` n     P_n(1)       error       bound 3/(n+1)!
 1  2.0000000000  7.183e-01   1.500e+00
 3  2.6666666667  5.162e-02   1.250e-01
 5  2.7166666667  1.615e-03   4.167e-03
 7  2.7182539683  2.786e-05   7.440e-05
 9  2.7182815256  3.029e-07   8.267e-07
11  2.7182818262  2.261e-09   6.263e-09`,
            explain: [
              '`exp_taylor` is the formula Pₙ(x) = Σ xᵏ/k! written as one line of Python; `math.factorial(k)` is k!.',
              'Each extra pair of terms divides the error by a growing factor (about 14, then 32, 58, 92 and 134), because 1/(n + 1)! shrinks faster than any geometric series.',
              'The last column is the Lagrange bound worked out below. Every actual error sits under its bound, as the theorem guarantees.',
            ],
          },
          {
            t: 'chart', chart: {
              title: 'sin x and its Maclaurin polynomials',
              xlabel: 'x (radians)',
              ylabel: 'y',
              series: [
                { kind: 'line', label: 'sin x',
                  x: [-6.4, -6.3, -6.2, -6.1, -6, -5.9, -5.8, -5.7, -5.6, -5.5, -5.4, -5.3, -5.2, -5.1, -5, -4.9, -4.8, -4.7, -4.6, -4.5, -4.4, -4.3, -4.2, -4.1, -4, -3.9, -3.8, -3.7, -3.6, -3.5, -3.4, -3.3, -3.2, -3.1, -3, -2.9, -2.8, -2.7, -2.6, -2.5, -2.4, -2.3, -2.2, -2.1, -2, -1.9, -1.8, -1.7, -1.6, -1.5, -1.4, -1.3, -1.2, -1.1, -1, -0.9, -0.8, -0.7, -0.6, -0.5, -0.4, -0.3, -0.2, -0.1, 0, 0.1, 0.2, 0.3, 0.4, 0.5, 0.6, 0.7, 0.8, 0.9, 1, 1.1, 1.2, 1.3, 1.4, 1.5, 1.6, 1.7, 1.8, 1.9, 2, 2.1, 2.2, 2.3, 2.4, 2.5, 2.6, 2.7, 2.8, 2.9, 3, 3.1, 3.2, 3.3, 3.4, 3.5, 3.6, 3.7, 3.8, 3.9, 4, 4.1, 4.2, 4.3, 4.4, 4.5, 4.6, 4.7, 4.8, 4.9, 5, 5.1, 5.2, 5.3, 5.4, 5.5, 5.6, 5.7, 5.8, 5.9, 6, 6.1, 6.2, 6.3, 6.4],
                  y: [-0.1165, -0.01681, 0.08309, 0.1822, 0.2794, 0.3739, 0.4646, 0.5507, 0.6313, 0.7055, 0.7728, 0.8323, 0.8835, 0.9258, 0.9589, 0.9825, 0.9962, 0.9999, 0.9937, 0.9775, 0.9516, 0.9162, 0.8716, 0.8183, 0.7568, 0.6878, 0.6119, 0.5298, 0.4425, 0.3508, 0.2555, 0.1577, 0.05837, -0.04158, -0.1411, -0.2392, -0.335, -0.4274, -0.5155, -0.5985, -0.6755, -0.7457, -0.8085, -0.8632, -0.9093, -0.9463, -0.9738, -0.9917, -0.9996, -0.9975, -0.9854, -0.9636, -0.932, -0.8912, -0.8415, -0.7833, -0.7174, -0.6442, -0.5646, -0.4794, -0.3894, -0.2955, -0.1987, -0.09983, 0, 0.09983, 0.1987, 0.2955, 0.3894, 0.4794, 0.5646, 0.6442, 0.7174, 0.7833, 0.8415, 0.8912, 0.932, 0.9636, 0.9854, 0.9975, 0.9996, 0.9917, 0.9738, 0.9463, 0.9093, 0.8632, 0.8085, 0.7457, 0.6755, 0.5985, 0.5155, 0.4274, 0.335, 0.2392, 0.1411, 0.04158, -0.05837, -0.1577, -0.2555, -0.3508, -0.4425, -0.5298, -0.6119, -0.6878, -0.7568, -0.8183, -0.8716, -0.9162, -0.9516, -0.9775, -0.9937, -0.9999, -0.9962, -0.9825, -0.9589, -0.9258, -0.8835, -0.8323, -0.7728, -0.7055, -0.6313, -0.5507, -0.4646, -0.3739, -0.2794, -0.1822, -0.08309, 0.01681, 0.1165] },
                { kind: 'line', label: 'P₁', dashed: true,
                  x: [-2.5, -2.4, -2.3, -2.2, -2.1, -2, -1.9, -1.8, -1.7, -1.6, -1.5, -1.4, -1.3, -1.2, -1.1, -1, -0.9, -0.8, -0.7, -0.6, -0.5, -0.4, -0.3, -0.2, -0.1, 0, 0.1, 0.2, 0.3, 0.4, 0.5, 0.6, 0.7, 0.8, 0.9, 1, 1.1, 1.2, 1.3, 1.4, 1.5, 1.6, 1.7, 1.8, 1.9, 2, 2.1, 2.2, 2.3, 2.4, 2.5],
                  y: [-2.5, -2.4, -2.3, -2.2, -2.1, -2, -1.9, -1.8, -1.7, -1.6, -1.5, -1.4, -1.3, -1.2, -1.1, -1, -0.9, -0.8, -0.7, -0.6, -0.5, -0.4, -0.3, -0.2, -0.1, 0, 0.1, 0.2, 0.3, 0.4, 0.5, 0.6, 0.7, 0.8, 0.9, 1, 1.1, 1.2, 1.3, 1.4, 1.5, 1.6, 1.7, 1.8, 1.9, 2, 2.1, 2.2, 2.3, 2.4, 2.5] },
                { kind: 'line', label: 'P₃', dashed: true,
                  x: [-3.2, -3.1, -3, -2.9, -2.8, -2.7, -2.6, -2.5, -2.4, -2.3, -2.2, -2.1, -2, -1.9, -1.8, -1.7, -1.6, -1.5, -1.4, -1.3, -1.2, -1.1, -1, -0.9, -0.8, -0.7, -0.6, -0.5, -0.4, -0.3, -0.2, -0.1, 0, 0.1, 0.2, 0.3, 0.4, 0.5, 0.6, 0.7, 0.8, 0.9, 1, 1.1, 1.2, 1.3, 1.4, 1.5, 1.6, 1.7, 1.8, 1.9, 2, 2.1, 2.2, 2.3, 2.4, 2.5, 2.6, 2.7, 2.8, 2.9, 3, 3.1, 3.2],
                  y: [2.261, 1.865, 1.5, 1.165, 0.8587, 0.5805, 0.3293, 0.1042, -0.096, -0.2722, -0.4253, -0.5565, -0.6667, -0.7568, -0.828, -0.8812, -0.9173, -0.9375, -0.9427, -0.9338, -0.912, -0.8782, -0.8333, -0.7785, -0.7147, -0.6428, -0.564, -0.4792, -0.3893, -0.2955, -0.1987, -0.09983, 0, 0.09983, 0.1987, 0.2955, 0.3893, 0.4792, 0.564, 0.6428, 0.7147, 0.7785, 0.8333, 0.8782, 0.912, 0.9338, 0.9427, 0.9375, 0.9173, 0.8812, 0.828, 0.7568, 0.6667, 0.5565, 0.4253, 0.2722, 0.096, -0.1042, -0.3293, -0.5805, -0.8587, -1.165, -1.5, -1.865, -2.261] },
                { kind: 'line', label: 'P₅', dashed: true,
                  x: [-4.1, -4, -3.9, -3.8, -3.7, -3.6, -3.5, -3.4, -3.3, -3.2, -3.1, -3, -2.9, -2.8, -2.7, -2.6, -2.5, -2.4, -2.3, -2.2, -2.1, -2, -1.9, -1.8, -1.7, -1.6, -1.5, -1.4, -1.3, -1.2, -1.1, -1, -0.9, -0.8, -0.7, -0.6, -0.5, -0.4, -0.3, -0.2, -0.1, 0, 0.1, 0.2, 0.3, 0.4, 0.5, 0.6, 0.7, 0.8, 0.9, 1, 1.1, 1.2, 1.3, 1.4, 1.5, 1.6, 1.7, 1.8, 1.9, 2, 2.1, 2.2, 2.3, 2.4, 2.5, 2.6, 2.7, 2.8, 2.9, 3, 3.1, 3.2, 3.3, 3.4, 3.5, 3.6, 3.7, 3.8, 3.9, 4, 4.1],
                  y: [-2.268, -1.867, -1.532, -1.258, -1.036, -0.8628, -0.731, -0.6356, -0.5718, -0.5349, -0.5206, -0.525, -0.5444, -0.5755, -0.6152, -0.6608, -0.7096, -0.7596, -0.8085, -0.8548, -0.8968, -0.9333, -0.9632, -0.9855, -0.9995, -1.005, -1.001, -0.9875, -0.9648, -0.9327, -0.8916, -0.8417, -0.7834, -0.7174, -0.6442, -0.5646, -0.4794, -0.3894, -0.2955, -0.1987, -0.09983, 0, 0.09983, 0.1987, 0.2955, 0.3894, 0.4794, 0.5646, 0.6442, 0.7174, 0.7834, 0.8417, 0.8916, 0.9327, 0.9648, 0.9875, 1.001, 1.005, 0.9995, 0.9855, 0.9632, 0.9333, 0.8968, 0.8548, 0.8085, 0.7596, 0.7096, 0.6608, 0.6152, 0.5755, 0.5444, 0.525, 0.5206, 0.5349, 0.5718, 0.6356, 0.731, 0.8628, 1.036, 1.258, 1.532, 1.867, 2.268] },
                { kind: 'line', label: 'P₉', dashed: true,
                  x: [-5.5, -5.4, -5.3, -5.2, -5.1, -5, -4.9, -4.8, -4.7, -4.6, -4.5, -4.4, -4.3, -4.2, -4.1, -4, -3.9, -3.8, -3.7, -3.6, -3.5, -3.4, -3.3, -3.2, -3.1, -3, -2.9, -2.8, -2.7, -2.6, -2.5, -2.4, -2.3, -2.2, -2.1, -2, -1.9, -1.8, -1.7, -1.6, -1.5, -1.4, -1.3, -1.2, -1.1, -1, -0.9, -0.8, -0.7, -0.6, -0.5, -0.4, -0.3, -0.2, -0.1, 0, 0.1, 0.2, 0.3, 0.4, 0.5, 0.6, 0.7, 0.8, 0.9, 1, 1.1, 1.2, 1.3, 1.4, 1.5, 1.6, 1.7, 1.8, 1.9, 2, 2.1, 2.2, 2.3, 2.4, 2.5, 2.6, 2.7, 2.8, 2.9, 3, 3.1, 3.2, 3.3, 3.4, 3.5, 3.6, 3.7, 3.8, 3.9, 4, 4.1, 4.2, 4.3, 4.4, 4.5, 4.6, 4.7, 4.8, 4.9, 5, 5.1, 5.2, 5.3, 5.4, 5.5],
                  y: [-2.195, -1.613, -1.122, -0.7114, -0.3702, -0.08963, 0.1379, 0.3191, 0.4598, 0.565, 0.639, 0.6858, 0.7087, 0.7106, 0.6941, 0.6617, 0.6155, 0.5573, 0.4889, 0.4121, 0.3284, 0.2392, 0.1459, 0.04991, -0.04757, -0.1453, -0.2421, -0.337, -0.4287, -0.5164, -0.599, -0.6758, -0.7459, -0.8086, -0.8633, -0.9093, -0.9463, -0.9739, -0.9917, -0.9996, -0.9975, -0.9855, -0.9636, -0.932, -0.8912, -0.8415, -0.7833, -0.7174, -0.6442, -0.5646, -0.4794, -0.3894, -0.2955, -0.1987, -0.09983, 0, 0.09983, 0.1987, 0.2955, 0.3894, 0.4794, 0.5646, 0.6442, 0.7174, 0.7833, 0.8415, 0.8912, 0.932, 0.9636, 0.9855, 0.9975, 0.9996, 0.9917, 0.9739, 0.9463, 0.9093, 0.8633, 0.8086, 0.7459, 0.6758, 0.599, 0.5164, 0.4287, 0.337, 0.2421, 0.1453, 0.04757, -0.04991, -0.1459, -0.2392, -0.3284, -0.4121, -0.4889, -0.5573, -0.6155, -0.6617, -0.6941, -0.7106, -0.7087, -0.6858, -0.639, -0.565, -0.4598, -0.3191, -0.1379, 0.08963, 0.3702, 0.7114, 1.122, 1.613, 2.195] },
              ],
            },
          },
          { t: 'p', text: 'The chart shows the polynomials P₁, P₃, P₅ and P₉ of sin x, each drawn only while it stays on the chart. Every one hugs the curve near 0 and then peels away. Higher degrees stay close for longer: P₉ follows sin x through a whole hump on each side. A Taylor polynomial is a **local** approximation: excellent near its centre and useless far from it, unless you add more terms.' },
          { t: 'p', text: 'So for values far from 0 it helps to expand about a nearer centre. To find √4.1, expand f(x) = √x about a = 4, where everything is easy: f(4) = 2, f′(x) = 1/(2√x) gives f′(4) = 1/4, and f″(x) = −1/(4x√x) gives f″(4) = −1/32. Then P₂(x) = 2 + (x − 4)/4 − (x − 4)²/64, and P₂(4.1) = 2 + 0.025 − 0.00015625 = 2.02484375. The true value is 2.0248457, so the error is under 2 × 10⁻⁶.' },
          {
            t: 'check',
            q: 'Find the Taylor polynomial of degree 2 for ln x about a = 1, and use it to estimate ln 1.1.',
            a: 'f(1) = ln 1 = 0, f′(x) = 1/x gives f′(1) = 1, f″(x) = −1/x² gives f″(1) = −1. So P₂(x) = (x − 1) − (x − 1)²/2. Then ln 1.1 ≈ 0.1 − 0.005 = 0.095; the true value is 0.09531.',
          },
          { t: 'p', text: 'An approximation is only useful if you know how good it is. The difference Rₙ(x) = f(x) − Pₙ(x) is the **remainder**. Lagrange found a formula for it that looks exactly like the next term of the series, except that the derivative is taken at some unknown point ξ (the Greek letter xi) between a and x.' },
          {
            t: 'box', kind: 'theorem', title: 'Taylor’s theorem with the Lagrange remainder',
            text: [
              'If f has n + 1 derivatives on an interval containing a and x, then `f(x) = Pₙ(x) + Rₙ(x)`, where `Rₙ(x) = f⁽ⁿ⁺¹⁾(ξ)(x − a)ⁿ⁺¹/(n + 1)!` for some ξ between a and x.',
              'So if |f⁽ⁿ⁺¹⁾| ≤ M everywhere between a and x, then `|f(x) − Pₙ(x)| ≤ M|x − a|ⁿ⁺¹/(n + 1)!`.',
            ],
          },
          { t: 'p', text: 'For n = 0 the theorem says f(x) = f(a) + f′(ξ)(x − a), which is the **mean value theorem** from calc-approximation. The general case is proved by applying the same idea (Rolle’s theorem) n + 1 times to a cleverly chosen function. In practice you never find ξ. You bound the derivative over the whole interval and accept an upper limit on the error, which is usually all an engineer needs.' },
          {
            t: 'example', title: 'How many terms for e?',
            question: 'How many terms of the series for e = e¹ guarantee an error below 10⁻⁶?',
            steps: [
              'Every derivative of eˣ is eˣ. For ξ between 0 and 1, e^ξ ≤ e < 3, so M = 3.',
              'The bound is |Rₙ(1)| ≤ 3 × 1ⁿ⁺¹/(n + 1)! = 3/(n + 1)!.',
              'n = 8: 3/9! = 3/362 880 ≈ 8.3 × 10⁻⁶, too big. n = 9: 3/10! = 3/3 628 800 ≈ 8.3 × 10⁻⁷ < 10⁻⁶.',
              'So P₉(1) = 1 + 1 + 1/2! + … + 1/9! is guaranteed within 10⁻⁶ of e. Its actual error is 3.0 × 10⁻⁷, comfortably inside the bound.',
            ],
            answer: 'Degree 9 (ten terms) is enough: P₉(1) ≈ 2.7182815',
          },
          {
            t: 'example', title: 'Bounding the error for sin x',
            question: 'Show that sin x ≈ x − x³/6 is accurate to within 3 × 10⁻⁴ for |x| ≤ 0.5.',
            steps: [
              'There is no x⁴ term in the sin series, so x − x³/6 is P₄ as well as P₃. Using n = 4 gives a sharper bound.',
              'The fifth derivative of sin is cos, and |cos ξ| ≤ 1, so M = 1.',
              '|R₄(x)| ≤ |x|⁵/5! ≤ 0.5⁵/120 = 0.03125/120 ≈ 2.6 × 10⁻⁴ < 3 × 10⁻⁴.',
              'Check at x = 0.5: sin 0.5 = 0.4794255 and 0.5 − 0.125/6 = 0.4791667, a difference of 2.59 × 10⁻⁴. The bound is almost exact here.',
            ],
            answer: 'The error is at most |x|⁵/120 ≤ 2.6 × 10⁻⁴ on |x| ≤ 0.5',
          },
          {
            t: 'code', title: 'An error table: halve x, divide the error by 32',
            code: `import math

def p3(x):
    return x - x ** 3 / 6

print('   x      sin x       x - x^3/6    error      bound x^5/120')
previous = None
for x in [0.8, 0.4, 0.2, 0.1]:
    err = abs(math.sin(x) - p3(x))
    ratio = '' if previous is None else f'  (/{previous / err:.1f})'
    print(f'{x:4}  {math.sin(x):.8f}  {p3(x):.8f}  {err:.3e}  '
          f'{x ** 5 / 120:.3e}{ratio}')
    previous = err`,
            output: `   x      sin x       x - x^3/6    error      bound x^5/120
 0.8  0.71735609  0.71466667  2.689e-03  2.731e-03
 0.4  0.38941834  0.38933333  8.501e-05  8.533e-05  (/31.6)
 0.2  0.19866933  0.19866667  2.664e-06  2.667e-06  (/31.9)
 0.1  0.09983342  0.09983333  8.331e-08  8.333e-08  (/32.0)`,
            explain: [
              'Each row halves x. The error column shrinks by a factor close to 32 = 2⁵ each time, shown in brackets, because the remainder is proportional to x⁵.',
              'The bound x⁵/120 is always slightly above the actual error, never below it.',
              'This scaling is called the **order** of the approximation. The same reasoning shows that one Euler step for a differential equation has error proportional to h², which is why Euler’s method is first order overall (next lesson).',
            ],
          },
          { t: 'p', text: 'Taylor series earn their keep in three ways. First, **limits**: replacing sin x by x − x³/6 + … turns (x − sin x)/x³ into (x³/6 − x⁵/120 + …)/x³ → 1/6, often faster than repeated L’Hôpital. Second, **integrals** with no formula: e^(−x²), central to the normal distribution, has no elementary antiderivative, but its series can be integrated term by term. Third, **physics and engineering**, where small quantities make the first terms enough.' },
          {
            t: 'example', title: 'An integral with no formula',
            question: 'Estimate ∫₀¹ e^(−x²) dx to four decimal places.',
            steps: [
              'Substitute −x² into the series for eˣ: e^(−x²) = 1 − x² + x⁴/2! − x⁶/3! + x⁸/4! − …',
              'Integrate term by term from 0 to 1: ∫₀¹ x²ᵏ dx = 1/(2k + 1), so the integral is 1 − 1/3 + 1/(5 × 2!) − 1/(7 × 3!) + 1/(9 × 4!) − … = 1 − 1/3 + 1/10 − 1/42 + 1/216 − 1/1320 + 1/9360 − …',
              'The terms alternate and decrease, so the alternating series test bounds the error by the first term left out.',
              'Adding the seven terms shown: 1 − 0.333333 + 0.1 − 0.023810 + 0.004630 − 0.000758 + 0.000107 ≈ 0.746836. The next term is −1/75 600 ≈ −1.3 × 10⁻⁵, so the error is at most 0.000013.',
            ],
            answer: '∫₀¹ e^(−x²) dx ≈ 0.7468 (the true value is 0.746824…)',
          },
          {
            t: 'code', title: 'The series against Simpson’s rule',
            code: `import math

# series: sum of (-1)^k / (k! (2k + 1))
total = 0.0
for k in range(8):
    term = (-1) ** k / (math.factorial(k) * (2 * k + 1))
    total += term
    print(f'k = {k}: term = {term:+.7f}, sum = {total:.7f}')

# Simpson's rule with 10 strips, for comparison
f = lambda x: math.exp(-x * x)
n, h = 10, 0.1
s = f(0) + f(1) + sum((4 if i % 2 else 2) * f(i * h) for i in range(1, n))
print(f'Simpson (10 strips): {s * h / 3:.7f}')`,
            output: `k = 0: term = +1.0000000, sum = 1.0000000
k = 1: term = -0.3333333, sum = 0.6666667
k = 2: term = +0.1000000, sum = 0.7666667
k = 3: term = -0.0238095, sum = 0.7428571
k = 4: term = +0.0046296, sum = 0.7474868
k = 5: term = -0.0007576, sum = 0.7467292
k = 6: term = +0.0001068, sum = 0.7468360
k = 7: term = -0.0000132, sum = 0.7468228
Simpson (10 strips): 0.7468249`,
            explain: [
              'Each pass adds one term (−1)ᵏ/(k!(2k + 1)) of the integrated series. The sum swings above and below the true value, each swing smaller than the last.',
              'After eight terms the sum 0.7468228 is within 1.5 × 10⁻⁶ of the true value 0.7468241, just as the alternating series test predicts: the next term is 1/(8! × 17) ≈ 1.5 × 10⁻⁶.',
              'Simpson’s rule from calc-definite-integrals, with ten strips, is good to about 10⁻⁶. Both methods work; the series also shows exactly how big the error can be.',
            ],
          },
          { t: 'p', text: 'Physics is full of first-order Taylor approximations. A pendulum obeys θ″ = −(g/L) sin θ, which cannot be solved with elementary functions; replacing sin θ by θ for small swings gives the simple harmonic motion of the last lesson in this unit. At 10° (0.1745 rad) sin θ = 0.17365, so the error is only 0.5%. Gravity at height h above the Earth is g₀/(1 + h/R)², where R is the Earth’s radius, and the binomial series gives g ≈ g₀(1 − 2h/R): at h = 0.01R gravity is about 2% weaker.' },
          {
            t: 'code', title: 'Far from the centre, more terms are needed',
            code: `import math
from bedrock import plot, show

def sin_taylor(x, n):
    """Maclaurin polynomial of sin x up to the x^n term."""
    return sum((-1) ** k * x ** (2 * k + 1) / math.factorial(2 * k + 1)
               for k in range((n - 1) // 2 + 1))

for n in [1, 3, 5, 7, 9, 11, 13]:
    print(f'P{n}(3) = {sin_taylor(3, n):+.6f}')
print(f'sin 3 = {math.sin(3):+.6f}')

xs = [i / 20 for i in range(-80, 81)]
plot(xs, [math.sin(x) for x in xs], label='sin x')
for n in [3, 7, 11]:
    plot(xs, [sin_taylor(x, n) for x in xs], label=f'P{n}')
show(title='sin x and Maclaurin polynomials', xlabel='x', ylabel='y')`,
            output: `P1(3) = +3.000000
P3(3) = -1.500000
P5(3) = +0.525000
P7(3) = +0.091071
P9(3) = +0.145312
P11(3) = +0.140875
P13(3) = +0.141131
sin 3 = +0.141120`,
            explain: [
              '`range((n - 1) // 2 + 1)` picks the odd powers 1, 3, …, n, since the even ones are zero for sin.',
              'At x = 3, far from the centre 0, the low-degree polynomials are badly wrong (P₃(3) = −1.5). The terms 3ᵏ/k! grow before the factorial wins, and only P₁₃ gets four decimals right.',
              'The chart shows each polynomial leaving the curve further out as the degree rises.',
            ],
          },
          { t: 'note', text: 'Pitfalls. (1) Use **radians**: the series for sin and cos rely on (sin x)′ = cos x, which holds only in radians. (2) A Taylor series converges only within its radius: ln(1 + x) is defined for all x > −1, but its Maclaurin series diverges for x > 1. (3) A Taylor series can even converge to the wrong function: e^(−1/x²) (with value 0 at 0) has every derivative 0 at x = 0, so its Maclaurin series is identically 0. (4) The Lagrange bound needs M to bound the derivative over the **whole** interval between a and x, not just at a.' },
          {
            t: 'check',
            q: 'Use series to find the limit of (eˣ − 1 − x)/x² as x → 0.',
            a: 'eˣ − 1 − x = x²/2 + x³/6 + …, so the fraction is 1/2 + x/6 + …, which tends to 1/2. (L’Hôpital twice gives the same answer.)',
          },
        ],
        practice: [
          {
            q: 'Find the Taylor polynomial P₃ of ln x about a = 1. Use it to estimate ln 1.2, and use the Lagrange remainder to bound the error.',
            a: 'Derivatives: 1/x, −1/x², 2/x³, so at 1 they are 1, −1, 2. P₃(x) = (x − 1) − (x − 1)²/2 + 2(x − 1)³/3! = (x − 1) − (x − 1)²/2 + (x − 1)³/3. At x = 1.2: 0.2 − 0.02 + 0.008/3 ≈ 0.182667. The fourth derivative is −6/x⁴, which on 1 ≤ ξ ≤ 1.2 has size at most 6, so |R₃| ≤ 6 × 0.2⁴/4! = 6 × 0.0016/24 = 0.0004. In fact ln 1.2 = 0.182322, an error of 0.000345, inside the bound.',
          },
          {
            q: 'Use Maclaurin series to find (a) the limit of (1 − cos x)/x² and (b) the limit of (x − sin x)/x³, as x → 0.',
            a: '(a) 1 − cos x = x²/2 − x⁴/24 + …, so (1 − cos x)/x² = 1/2 − x²/24 + … → 1/2. (b) x − sin x = x³/6 − x⁵/120 + …, so (x − sin x)/x³ = 1/6 − x²/120 + … → 1/6.',
          },
          {
            q: 'Write 1/(1 + x²) as a power series by substituting into 1/(1 − u). Integrate term by term to find the Maclaurin series of arctan x, and use it at x = 1 to write π/4 as a series.',
            a: 'With u = −x²: 1/(1 + x²) = 1 − x² + x⁴ − x⁶ + … for |x| < 1. Integrating from 0 to x: arctan x = x − x³/3 + x⁵/5 − x⁷/7 + … (arctan 0 = 0, so there is no constant). This also converges at x = 1 by the alternating series test, and arctan 1 = π/4, so π/4 = 1 − 1/3 + 1/5 − 1/7 + …, the Leibniz series. It converges very slowly: the error after n terms is about 1/(4n).',
          },
          {
            q: 'A pendulum swings to 10° either side. Find the percentage error in replacing sin θ by θ at θ = 10°, and give the Lagrange bound on the absolute error.',
            a: '10° = π/18 ≈ 0.174533 rad, and sin(0.174533) ≈ 0.173648. The difference is 0.000885, which is about 0.51% of sin θ. Since θ is P₂ of sin (there is no θ² term), the bound uses the third derivative −cos, of size at most 1: |error| ≤ θ³/3! = 0.174533³/6 ≈ 0.000886. The bound is very close to the actual error.',
          },
        ],
        exercises: [
          {
            task: 'Write a function `exp_taylor(x, n)` that returns the Maclaurin polynomial 1 + x + x²/2! + … + xⁿ/n!. Print P₅(1) and P₁₀(1) with their errors from `math.e`, as two lines exactly like `P5(1) = 1.234567, error = 1.2e-03` (6 decimal places, then the error in the format `.1e`).',
            starter: `import math

def exp_taylor(x, n):
    total = 0.0
    # add x^k / k! for k = 0, 1, ..., n
    return total

for n in [5, 10]:
    p = exp_taylor(1, n)
    print(f'P{n}(1) = {p:.6f}, error = {math.e - p:.1e}')`,
            hint: 'Loop `for k in range(n + 1):` and add `x ** k / math.factorial(k)`. Note `n + 1`: the polynomial of degree n has n + 1 terms.',
            solution: `import math

def exp_taylor(x, n):
    total = 0.0
    for k in range(n + 1):
        total += x ** k / math.factorial(k)
    return total

for n in [5, 10]:
    p = exp_taylor(1, n)
    print(f'P{n}(1) = {p:.6f}, error = {math.e - p:.1e}')`,
            output: `P5(1) = 2.716667, error = 1.6e-03
P10(1) = 2.718282, error = 2.7e-08`,
          },
          {
            task: 'Estimate cos 0.5 with P₄(x) = 1 − x²/2 + x⁴/24. Since there is no x⁵ term, P₄ = P₅, so the Lagrange bound is |x|⁶/6!. Print one line exactly like `P4 = 0.123456, cos = 0.123456, error = 1.23e-05, bound = 1.23e-05` (6 decimals for the values, `.2e` for the error and the bound).',
            starter: `import math

x = 0.5
p4 = 1.0          # replace with 1 - x^2/2 + x^4/24
bound = 0.0       # replace with |x|^6 / 6!
err = abs(math.cos(x) - p4)
print(f'P4 = {p4:.6f}, cos = {math.cos(x):.6f}, '
      f'error = {err:.2e}, bound = {bound:.2e}')`,
            hint: '`p4 = 1 - x ** 2 / 2 + x ** 4 / 24` and `bound = abs(x) ** 6 / math.factorial(6)`.',
            solution: `import math

x = 0.5
p4 = 1 - x ** 2 / 2 + x ** 4 / 24
bound = abs(x) ** 6 / math.factorial(6)
err = abs(math.cos(x) - p4)
print(f'P4 = {p4:.6f}, cos = {math.cos(x):.6f}, '
      f'error = {err:.2e}, bound = {bound:.2e}')`,
            output: `P4 = 0.877604, cos = 0.877583, error = 2.16e-05, bound = 2.17e-05`,
          },
          {
            task: 'Find the smallest degree n for which the Maclaurin polynomial Pₙ(2) of eˣ is within 10⁻⁶ of e², by adding terms until the error |e² − Pₙ(2)| is below 10⁻⁶. Print exactly like `n = 12, P = 7.123456, error = 1.2e-07`.',
            starter: `import math

target = math.exp(2)
n = 0
P = 1.0            # P_0(2) = 1
# add the next term 2^n / n! until abs(target - P) < 1e-6

print(f'n = {n}, P = {P:.6f}, error = {abs(target - P):.1e}')`,
            hint: 'Use `while abs(target - P) >= 1e-6:`, then inside it increase `n` by 1 and add `2 ** n / math.factorial(n)` to `P`.',
            solution: `import math

target = math.exp(2)
n = 0
P = 1.0
while abs(target - P) >= 1e-6:
    n += 1
    P += 2 ** n / math.factorial(n)

print(f'n = {n}, P = {P:.6f}, error = {abs(target - P):.1e}')`,
            output: `n = 13, P = 7.389056, error = 2.2e-07`,
          },
        ],
      },
      {
        id: 'calc-first-order-odes',
        title: 'First-order differential equations',
        summary: 'Solve separable and linear first-order equations (using an integrating factor), build an equation from a description of a process, and solve any first-order equation numerically with Euler’s method and RK4.',
        blocks: [
          { t: 'p', text: 'In **Integration** (calc-antiderivatives) you solved equations like dy/dx = 3x², where the rate of change depends only on x: integrate and add a constant. Nature usually states its laws differently. A culture of yeast grows faster the more yeast there is. A cup of tea cools faster the hotter it is compared with the room. Water drains from a tank faster when the tank is fuller. In each case the rate depends on the **current value** of the quantity itself, and an equation that links a function with its own derivatives is a **differential equation** (the **Differential equations** topic in the Learn tab is a gentler start).' },
          {
            t: 'box', kind: 'definition', title: 'Differential equations',
            text: [
              'An **ordinary differential equation** (ODE) links an unknown function y(t) with its derivatives. Its **order** is the highest derivative that appears.',
              'A **first-order** ODE can usually be written `dy/dt = f(t, y)`.',
              'A **solution** is a function that makes the equation true for every t in an interval. The **general solution** contains one arbitrary constant; an **initial condition** y(t₀) = y₀ picks out one **particular solution**. The pair is an **initial value problem** (IVP).',
            ],
          },
          { t: 'p', text: 'Read dy/dt = f(t, y) as an instruction: at the point (t, y), the solution curve must have slope f(t, y). Draw a short dash of that slope at many points and you get a **direction field**; solution curves follow the dashes like leaves on a stream. Through each starting point passes exactly one curve (when f is smooth), which is why one initial condition is enough. To check a proposed solution, never re-derive it: just substitute it into the equation.' },
          {
            t: 'check',
            q: 'Show that y = 3 + Ce^(−2t) solves dy/dt = 6 − 2y for every constant C, and find the solution with y(0) = 10.',
            a: 'dy/dt = −2Ce^(−2t), and 6 − 2y = 6 − 6 − 2Ce^(−2t) = −2Ce^(−2t). They agree for every t ✓. y(0) = 3 + C = 10 gives C = 7, so y = 3 + 7e^(−2t).',
          },
          { t: 'p', text: 'The first technique handles **separable** equations, where the right-hand side factors as a function of t times a function of y: dy/dt = g(t)h(y). Divide by h(y) to get (1/h(y)) dy/dt = g(t). If H is an antiderivative of 1/h, the chain rule says d/dt H(y(t)) = H′(y) × dy/dt = (1/h(y)) dy/dt. So the equation says d/dt H(y) = g(t), and integrating gives H(y) = G(t) + C. The familiar shorthand of moving dy and dt to opposite sides is exactly this argument written compactly.' },
          {
            t: 'box', kind: 'method', title: 'Separation of variables',
            text: [
              '1. Write the equation as dy/dt = g(t)h(y).',
              '2. Note any constant solutions: every y = c with h(c) = 0 is a solution, and dividing by h(y) loses it.',
              '3. Separate and integrate: `∫ dy/h(y) = ∫ g(t) dt + C` (one constant is enough).',
              '4. Solve for y if you can, then use the initial condition to find C.',
            ],
          },
          {
            t: 'example', title: 'Cooling, with the constant found from data',
            question: 'Newton’s law of cooling says dT/dt = −k(T − 20) for a drink in a 20 °C room. A cup of tea is at 90 °C at t = 0 and 70 °C at t = 5 minutes. Find k, the temperature after 10 minutes, and when it reaches 40 °C.',
            steps: [
              'Separate: dT/(T − 20) = −k dt. Integrate: ln|T − 20| = −kt + C, so T − 20 = Ae^(−kt) with A = e^C (or its negative).',
              'At t = 0: 90 − 20 = A, so A = 70 and T = 20 + 70e^(−kt). The gap above room temperature decays exponentially.',
              'At t = 5: 50 = 70e^(−5k), so e^(−5k) = 5/7 and k = ln(7/5)/5 ≈ 0.06729 per minute.',
              'At t = 10: e^(−10k) = (5/7)² = 25/49, so T = 20 + 70 × 25/49 ≈ 55.71 °C.',
              'For 40 °C: 70e^(−kt) = 20 gives t = ln(3.5)/k ≈ 1.2528/0.06729 ≈ 18.62 minutes.',
            ],
            answer: 'k ≈ 0.0673 per minute; about 55.7 °C after 10 minutes; 40 °C after about 18.6 minutes',
          },
          {
            t: 'example', title: 'Logistic growth',
            question: 'A yeast culture obeys dP/dt = rP(1 − P/K) with r = 0.5 per hour and carrying capacity K = 1000 cells per ml, starting from P(0) = 50. Solve it, find P(6), and find when the culture reaches half its capacity.',
            steps: [
              'Separate: dP/(P(1 − P/K)) = r dt. Partial fractions (calc-integration-techniques): 1/(P(1 − P/K)) = 1/P + 1/(K − P).',
              'Integrate: ln P − ln(K − P) = rt + C, so P/(K − P) = Be^(rt). Solving for P gives `P = K/(1 + Ae^(−rt))` with A = 1/B.',
              'At t = 0: 50 = 1000/(1 + A), so A = 19. Hence P = 1000/(1 + 19e^(−0.5t)).',
              'P(6) = 1000/(1 + 19e^(−3)) = 1000/(1 + 19 × 0.049787) ≈ 1000/1.9460 ≈ 513.9 cells per ml.',
              'Half capacity: 19e^(−0.5t) = 1, so t = 2 ln 19 ≈ 5.89 hours.',
            ],
            answer: 'P = 1000/(1 + 19e^(−0.5t)); P(6) ≈ 514 cells per ml; half capacity after about 5.89 hours',
          },
          { t: 'p', text: 'Notice what the constant solutions from step 2 of the method tell you. For the logistic equation they are P = 0 and P = K, the **equilibria**, where the rate is zero. For an equation of the form dy/dt = f(y) you can read the long-run behaviour straight from the sign of f. Between 0 and K the rate is positive, so P rises towards K; above K it is negative, so P falls back towards K. So K is **stable**: solutions nearby move towards it. P = 0 is **unstable**: any small population grows away from it. In general an equilibrium c is stable if f′(c) < 0 and unstable if f′(c) > 0.' },
          {
            t: 'chart', chart: {
              title: 'Logistic growth dP/dt = 0.5P(1 − P/1000) from three starts',
              xlabel: 't (hours)',
              ylabel: 'population P (cells per ml)',
              series: [
                { kind: 'line', label: 'P(0) = 50',
                  x: [0, 0.2, 0.4, 0.6, 0.8, 1, 1.2, 1.4, 1.6, 1.8, 2, 2.2, 2.4, 2.6, 2.8, 3, 3.2, 3.4, 3.6, 3.8, 4, 4.2, 4.4, 4.6, 4.8, 5, 5.2, 5.4, 5.6, 5.8, 6, 6.2, 6.4, 6.6, 6.8, 7, 7.2, 7.4, 7.6, 7.8, 8, 8.2, 8.4, 8.6, 8.8, 9, 9.2, 9.4, 9.6, 9.8, 10, 10.2, 10.4, 10.6, 10.8, 11, 11.2, 11.4, 11.6, 11.8, 12, 12.2, 12.4, 12.6, 12.8, 13, 13.2, 13.4, 13.6, 13.8, 14, 14.2, 14.4, 14.6, 14.8, 15, 15.2, 15.4, 15.6, 15.8, 16],
                  y: [50, 54.97, 60.4, 66.33, 72.8, 79.85, 87.51, 95.83, 104.9, 114.6, 125.2, 136.5, 148.7, 161.9, 175.9, 190.9, 206.8, 223.7, 241.5, 260.3, 280, 300.6, 322, 344.2, 367.2, 390.7, 414.7, 439.2, 464, 488.9, 513.9, 538.8, 563.5, 588, 612, 635.4, 658.3, 680.4, 701.7, 722.2, 741.8, 760.5, 778.3, 795, 810.9, 825.7, 839.6, 852.7, 864.8, 876.1, 886.5, 896.2, 905.1, 913.4, 921, 927.9, 934.4, 940.2, 945.6, 950.5, 955, 959.1, 962.9, 966.3, 969.4, 972.2, 974.8, 977.1, 979.3, 981.2, 983, 984.6, 986, 987.3, 988.5, 989.6, 990.6, 991.5, 992.3, 993, 993.7] },
                { kind: 'line', label: 'P(0) = 400',
                  x: [0, 0.2, 0.4, 0.6, 0.8, 1, 1.2, 1.4, 1.6, 1.8, 2, 2.2, 2.4, 2.6, 2.8, 3, 3.2, 3.4, 3.6, 3.8, 4, 4.2, 4.4, 4.6, 4.8, 5, 5.2, 5.4, 5.6, 5.8, 6, 6.2, 6.4, 6.6, 6.8, 7, 7.2, 7.4, 7.6, 7.8, 8, 8.2, 8.4, 8.6, 8.8, 9, 9.2, 9.4, 9.6, 9.8, 10, 10.2, 10.4, 10.6, 10.8, 11, 11.2, 11.4, 11.6, 11.8, 12, 12.2, 12.4, 12.6, 12.8, 13, 13.2, 13.4, 13.6, 13.8, 14, 14.2, 14.4, 14.6, 14.8, 15, 15.2, 15.4, 15.6, 15.8, 16],
                  y: [400, 424.2, 448.8, 473.7, 498.6, 523.6, 548.5, 573.1, 597.4, 621.2, 644.4, 667, 688.8, 709.8, 730, 749.2, 767.6, 784.9, 801.3, 816.8, 831.3, 844.8, 857.5, 869.3, 880.2, 890.4, 899.8, 908.4, 916.4, 923.8, 930.5, 936.7, 942.4, 947.6, 952.3, 956.7, 960.6, 964.2, 967.5, 970.5, 973.3, 975.7, 978, 980.1, 981.9, 983.6, 985.1, 986.5, 987.8, 989, 990, 990.9, 991.8, 992.6, 993.3, 993.9, 994.5, 995, 995.5, 995.9, 996.3, 996.6, 997, 997.3, 997.5, 997.7, 998, 998.2, 998.3, 998.5, 998.6, 998.8, 998.9, 999, 999.1, 999.2, 999.2, 999.3, 999.4, 999.4, 999.5] },
                { kind: 'line', label: 'P(0) = 1600',
                  x: [0, 0.2, 0.4, 0.6, 0.8, 1, 1.2, 1.4, 1.6, 1.8, 2, 2.2, 2.4, 2.6, 2.8, 3, 3.2, 3.4, 3.6, 3.8, 4, 4.2, 4.4, 4.6, 4.8, 5, 5.2, 5.4, 5.6, 5.8, 6, 6.2, 6.4, 6.6, 6.8, 7, 7.2, 7.4, 7.6, 7.8, 8, 8.2, 8.4, 8.6, 8.8, 9, 9.2, 9.4, 9.6, 9.8, 10, 10.2, 10.4, 10.6, 10.8, 11, 11.2, 11.4, 11.6, 11.8, 12, 12.2, 12.4, 12.6, 12.8, 13, 13.2, 13.4, 13.6, 13.8, 14, 14.2, 14.4, 14.6, 14.8, 15, 15.2, 15.4, 15.6, 15.8, 16],
                  y: [1600, 1514, 1443, 1385, 1336, 1294, 1259, 1229, 1203, 1180, 1160, 1143, 1127, 1114, 1102, 1091, 1082, 1074, 1066, 1059, 1053, 1048, 1043, 1039, 1035, 1032, 1029, 1026, 1023, 1021, 1019, 1017, 1016, 1014, 1013, 1011, 1010, 1009, 1008, 1008, 1007, 1006, 1006, 1005, 1005, 1004, 1004, 1003, 1003, 1003, 1003, 1002, 1002, 1002, 1002, 1002, 1001, 1001, 1001, 1001, 1001, 1001, 1001, 1001, 1001, 1001, 1001, 1000, 1000, 1000, 1000, 1000, 1000, 1000, 1000, 1000, 1000, 1000, 1000, 1000, 1000] },
                { kind: 'line', label: 'equilibrium P = K = 1000', dashed: true,
                  x: [0, 16],
                  y: [1000, 1000] },
              ],
              marks: [{ x: 5.889, y: 500, label: 'fastest growth at P = K/2' }],
            },
          },
          { t: 'p', text: 'The second technique handles **linear** equations, `dy/dt + P(t)y = Q(t)`, where y and y′ appear only to the first power. The idea is to multiply by a function μ(t) that turns the left side into the derivative of a product. The product rule gives (μy)′ = μy′ + μ′y, while our left side times μ is μy′ + μPy. These match if μ′ = Pμ, a separable equation with solution μ = e^(∫P dt). Then the equation becomes (μy)′ = μQ, and one integration finishes the job.' },
          {
            t: 'box', kind: 'method', title: 'The integrating factor',
            text: [
              '1. Put the equation in standard form `dy/dt + P(t)y = Q(t)`, with coefficient 1 on dy/dt.',
              '2. Find the integrating factor `μ(t) = e^(∫P(t) dt)` (no constant needed).',
              '3. Multiply through: the left side is now `(μy)′`, so `μy = ∫ μQ dt + C`.',
              '4. Divide by μ, then apply the initial condition.',
            ],
          },
          {
            t: 'example', title: 'An integrating factor',
            question: 'Solve dy/dx + (2/x)y = 4x for x > 0, with y(1) = 2.',
            steps: [
              'Standard form already, with P(x) = 2/x and Q(x) = 4x.',
              'μ = e^(∫2/x dx) = e^(2 ln x) = x².',
              'Multiply through: x²y′ + 2xy = 4x³, and the left side is (x²y)′.',
              'Integrate: x²y = x⁴ + C, so y = x² + C/x².',
              'y(1) = 1 + C = 2 gives C = 1, so y = x² + 1/x². Check: y′ = 2x − 2/x³ and (2/x)y = 2x + 2/x³; the sum is 4x ✓',
            ],
            answer: 'y = x² + 1/x²',
          },
          { t: 'p', text: '**Modelling** means turning a description into an equation. Most first-order models come from one principle: **rate of change = rate in − rate out**. Before solving, check that every term has the same units, and decide what is being assumed (perfect mixing, constant temperature of the surroundings, no other losses). Afterwards, test the answer against common sense: the long-run value, the starting slope, the sign.' },
          {
            t: 'example', title: 'A tank whose volume changes',
            question: 'A tank holds 50 litres of pure water. Salty water with 0.1 kg of salt per litre flows in at 3 litres per minute, and the well-mixed liquid flows out at 2 litres per minute. Find the salt S(t) in the tank, and the concentration after 50 minutes.',
            steps: [
              'The volume grows by 3 − 2 = 1 litre per minute, so V = 50 + t.',
              'Salt in: 3 × 0.1 = 0.3 kg per minute. Salt out: 2 litres per minute at concentration S/V, so 2S/(50 + t). So dS/dt = 0.3 − 2S/(50 + t), which is linear (units: kg per minute on both sides).',
              'Standard form: dS/dt + (2/(50 + t))S = 0.3. Integrating factor μ = e^(2 ln(50 + t)) = (50 + t)².',
              '((50 + t)²S)′ = 0.3(50 + t)², so (50 + t)²S = 0.1(50 + t)³ + C. With S(0) = 0: C = −0.1 × 50³ = −12 500.',
              'S = 0.1(50 + t) − 12 500/(50 + t)². At t = 50: S = 10 − 12 500/10 000 = 8.75 kg in 100 litres, a concentration of 0.0875 kg per litre.',
            ],
            answer: 'S(t) = 0.1(50 + t) − 12 500/(50 + t)²; after 50 minutes 8.75 kg, or 0.0875 kg per litre, approaching the inflow’s 0.1 kg per litre',
          },
          { t: 'p', text: 'Many equations have no formula for their solution at all, so we step numerically. Taylor’s theorem from the previous lesson gives y(t + h) = y(t) + h y′(t) + (h²/2) y″(ξ). Dropping the last term gives **Euler’s method**: follow the tangent for a short step h. Each step makes an error of order h², and reaching a fixed time takes 1/h steps, so the total error is of order h: halve the step, halve the error. That is slow. The classic **fourth-order Runge–Kutta** method (RK4) samples the slope four times per step and averages them with Simpson-like weights, cancelling the error terms up to h⁴.' },
          {
            t: 'box', kind: 'method', title: 'Euler’s method and RK4 for dy/dt = f(t, y)',
            text: [
              '**Euler**: `yₙ₊₁ = yₙ + h f(tₙ, yₙ)`, then tₙ₊₁ = tₙ + h. Global error proportional to h.',
              '**RK4**: k₁ = f(tₙ, yₙ), k₂ = f(tₙ + h/2, yₙ + hk₁/2), k₃ = f(tₙ + h/2, yₙ + hk₂/2), k₄ = f(tₙ + h, yₙ + hk₃), then `yₙ₊₁ = yₙ + (h/6)(k₁ + 2k₂ + 2k₃ + k₄)`. Global error proportional to h⁴.',
            ],
          },
          {
            t: 'code', title: 'Euler on the logistic equation: first order',
            code: `import math

def f(t, P):
    return 0.5 * P * (1 - P / 1000)

def euler(f, t0, y0, t_end, h):
    t, y = t0, y0
    for _ in range(round((t_end - t0) / h)):
        y = y + h * f(t, y)
        t = t + h
    return y

exact = 1000 / (1 + 19 * math.exp(-5))      # P(10)
print(f'exact P(10) = {exact:.4f}')
previous = None
for h in [0.5, 0.25, 0.125, 0.0625]:
    err = exact - euler(f, 0, 50, 10, h)
    note = '' if previous is None else f'ratio {previous / err:.2f}'
    print(f'h = {h:<7} error = {err:8.4f}   {note}')
    previous = err`,
            output: `exact P(10) = 886.5083
h = 0.5     error =  10.9258
h = 0.25    error =   5.0613   ratio 2.16
h = 0.125   error =   2.4419   ratio 2.07
h = 0.0625  error =   1.2000   ratio 2.03`,
            explain: [
              '`euler` is the formula yₙ₊₁ = yₙ + h f(tₙ, yₙ) in a loop; it works for any f you pass in.',
              'Each halving of h roughly halves the error (the ratio tends to 2), the signature of a first-order method.',
              'Euler ends up too low: in the early, upward-bending phase every tangent step falls short of the curve, and that lag carries through to t = 10.',
            ],
          },
          {
            t: 'code', title: 'RK4 on the same problem: fourth order',
            code: `import math

def f(t, P):
    return 0.5 * P * (1 - P / 1000)

def rk4(f, t0, y0, t_end, h):
    t, y = t0, y0
    for _ in range(round((t_end - t0) / h)):
        k1 = f(t, y)
        k2 = f(t + h / 2, y + h * k1 / 2)
        k3 = f(t + h / 2, y + h * k2 / 2)
        k4 = f(t + h, y + h * k3)
        y = y + h * (k1 + 2 * k2 + 2 * k3 + k4) / 6
        t = t + h
    return y

exact = 1000 / (1 + 19 * math.exp(-5))
previous = None
for h in [1.0, 0.5, 0.25, 0.125]:
    err = abs(exact - rk4(f, 0, 50, 10, h))
    note = '' if previous is None else f'ratio {previous / err:.1f}'
    print(f'h = {h:<6} error = {err:.2e}   {note}')
    previous = err`,
            output: `h = 1.0    error = 7.62e-02
h = 0.5    error = 4.99e-03   ratio 15.3
h = 0.25   error = 3.20e-04   ratio 15.6
h = 0.125  error = 2.03e-05   ratio 15.8`,
            explain: [
              'The four slopes k₁ to k₄ are the RK4 box line for line: one at the start, two trial slopes at the midpoint, one at the end.',
              'With h = 1, only ten steps, RK4 is already more accurate than Euler with 160 steps of h = 0.0625.',
              'Halving h divides the error by about 16 = 2⁴: a fourth-order method. Four slope evaluations per step are well worth it.',
            ],
          },
          { t: 'p', text: 'Euler’s method can also be **unstable**. For dy/dt = −ky each Euler step multiplies y by (1 − hk). The true solution decays, but if h > 2/k then |1 − hk| > 1 and the numbers grow and flip sign, however accurate the arithmetic. Equations with fast-decaying parts, called **stiff**, force tiny steps on simple methods; that is why serious solvers adapt h as they go.' },
          {
            t: 'check',
            q: 'Euler’s method with h = 0.05 is applied to dy/dt = −50y, y(0) = 1. What happens, and why?',
            a: 'Each step multiplies y by 1 − 0.05 × 50 = −1.5, so y goes 1, −1.5, 2.25, −3.375, …: it oscillates and grows, while the true solution e^(−50t) decays to 0 almost at once. The step is larger than 2/k = 0.04. With h = 0.01 the factor is 0.5 and the steps decay as they should.',
          },
          {
            t: 'code', title: 'A falling skydiver with air resistance',
            code: `import math

g, m, c = 9.81, 80.0, 0.25      # m/s^2, kg, drag constant in kg/m

def f(t, v):
    return g - (c / m) * v ** 2  # dv/dt for quadratic air resistance

def rk4_step(f, t, y, h):
    k1 = f(t, y)
    k2 = f(t + h / 2, y + h * k1 / 2)
    k3 = f(t + h / 2, y + h * k2 / 2)
    k4 = f(t + h, y + h * k3)
    return y + h * (k1 + 2 * k2 + 2 * k3 + k4) / 6

v_term = math.sqrt(m * g / c)
t, v, h = 0.0, 0.0, 0.01
while v < 0.95 * v_term:
    v = rk4_step(f, t, v, h)
    t = t + h
exact_t = v_term / g * math.atanh(0.95)
print(f'terminal speed = {v_term:.2f} m/s')
print(f'95% of it after t = {t:.2f} s (RK4)')
print(f'exact time from v = v_T tanh(gt/v_T): {exact_t:.2f} s')`,
            output: `terminal speed = 56.03 m/s
95% of it after t = 10.47 s (RK4)
exact time from v = v_T tanh(gt/v_T): 10.46 s`,
            explain: [
              'Newton’s second law with weight mg down and drag cv² up gives m dv/dt = mg − cv², so dv/dt = g − (c/m)v². Setting dv/dt = 0 gives the **terminal speed** √(mg/c), a stable equilibrium.',
              'The loop steps with RK4 until v reaches 95% of the terminal speed, a typical "when does it happen?" question. It stops at the first multiple of h = 0.01 past the crossing, so its time can be up to one step late.',
              'This equation happens to be separable, with solution v = v_T tanh(gt/v_T), so the numerical answer can be checked. Change f to add any other effect, and the same loop still works where no formula exists.',
            ],
          },
          {
            t: 'code', title: 'Checking the tank formula numerically',
            code: `def f(t, S):
    return 0.3 - 2 * S / (50 + t)   # rate in minus rate out, kg/min

def exact(t):
    return 0.1 * (50 + t) - 12500 / (50 + t) ** 2

t, S, h = 0.0, 0.0, 0.5
for step in range(1, 201):
    k1 = f(t, S)
    k2 = f(t + h / 2, S + h * k1 / 2)
    k3 = f(t + h / 2, S + h * k2 / 2)
    k4 = f(t + h, S + h * k3)
    S = S + h * (k1 + 2 * k2 + 2 * k3 + k4) / 6
    t = step * h
    if step % 50 == 0:
        print(f't = {t:5.1f}  RK4 S = {S:.6f}  formula S = {exact(t):.6f}')`,
            output: `t =  25.0  RK4 S = 5.277778  formula S = 5.277778
t =  50.0  RK4 S = 8.750000  formula S = 8.750000
t =  75.0  RK4 S = 11.700000  formula S = 11.700000
t = 100.0  RK4 S = 14.444444  formula S = 14.444444`,
            explain: [
              'A numerical solver is the quickest way to catch an algebra slip: if RK4 and the formula disagree, one of them is wrong.',
              '`t = step * h` counts time exactly instead of adding 0.5 repeatedly, a good habit for long runs.',
              'They agree to six decimal places all the way, including S(50) = 8.75 kg from the worked example.',
            ],
          },
          { t: 'note', text: 'Pitfalls. (1) The constant of integration multiplies after you exponentiate: ln|y| = kt + C gives y = Ae^(kt), not e^(kt) + C. (2) Dividing by h(y) can lose constant solutions such as y = 0. (3) The integrating factor works only after dividing through so that dy/dt has coefficient 1. (4) Check the units in a model; a missing volume or a rate in the wrong units is the commonest modelling error. (5) A numerical answer needs a convergence check: halve h and confirm the digits you report do not change.' },
          { t: 'p', text: 'Where next? The following lesson moves to second-order equations, where Newton’s second law for springs and pendulums lives. Systems of first-order equations, written x′ = Ax, are solved with eigenvalues in the Matrix algebra class (la-linear-odes), and growth models in the Economic models class, such as the Solow model, are first-order ODEs of exactly the kind solved here.' },
        ],
        practice: [
          {
            q: 'Solve dy/dx = xy² with y(0) = 1. Where does the solution stop existing?',
            a: 'Separate: y⁻² dy = x dx. Integrate: −1/y = x²/2 + C. At x = 0, y = 1: −1 = C. So −1/y = x²/2 − 1, giving y = 1/(1 − x²/2) = 2/(2 − x²). The solution blows up at x = ±√2 ≈ ±1.414, so it exists only for −√2 < x < √2, even though the equation itself looks harmless everywhere. Check: y′ = 4x/(2 − x²)² and xy² = 4x/(2 − x²)² ✓',
          },
          {
            q: 'Solve dy/dx − 3y = e^(2x) with y(0) = 0.',
            a: 'P = −3, so μ = e^(−3x). Multiply: (e^(−3x)y)′ = e^(−3x) × e^(2x) = e^(−x). Integrate: e^(−3x)y = −e^(−x) + C, so y = −e^(2x) + Ce^(3x). y(0) = −1 + C = 0 gives C = 1, so y = e^(3x) − e^(2x). Check: y′ − 3y = 3e^(3x) − 2e^(2x) − 3e^(3x) + 3e^(2x) = e^(2x) ✓',
          },
          {
            q: 'A circuit with inductance L = 0.5 H and resistance R = 10 Ω is switched onto a 12 V supply. The current obeys L di/dt + Ri = 12 with i(0) = 0. Find i(t), the steady current, and when the current first reaches 1 A.',
            a: 'Divide by L: di/dt + 20i = 24. This is linear (and separable). The steady current, where di/dt = 0, is 24/20 = 1.2 A. With μ = e^(20t): (e^(20t)i)′ = 24e^(20t), so e^(20t)i = 1.2e^(20t) + C and i = 1.2 + Ce^(−20t). i(0) = 0 gives C = −1.2, so i = 1.2(1 − e^(−20t)). For 1 A: e^(−20t) = 1 − 1/1.2 = 1/6, so t = ln 6/20 ≈ 0.0896 s.',
          },
          {
            q: 'Take one RK4 step of size h = 0.5 for dy/dt = y, y(0) = 1, and compare with the exact value e^0.5.',
            a: 'k₁ = f(0, 1) = 1. k₂ = f(0.25, 1 + 0.25 × 1) = 1.25. k₃ = f(0.25, 1 + 0.25 × 1.25) = 1.3125. k₄ = f(0.5, 1 + 0.5 × 1.3125) = 1.65625. y₁ = 1 + (0.5/6)(1 + 2.5 + 2.625 + 1.65625) = 1 + (0.5/6)(7.78125) ≈ 1.648438. Exact e^0.5 ≈ 1.648721, so the error is about 0.00028 after one big step. (Euler would give 1.5, an error of 0.15.) In fact RK4 reproduces the Taylor series of e^h up to the h⁴ term: 1 + 0.5 + 0.125 + 0.020833 + 0.002604 = 1.648438.',
          },
        ],
        exercises: [
          {
            task: 'A cup of tea obeys dT/dt = −0.0673(T − 20) with T(0) = 90 (minutes and °C). Use Euler’s method with h = 0.5 to estimate T(10), and print it with the exact value 20 + 70e^(−0.673), as one line exactly like `Euler: 12.3456, exact: 12.3456` (4 decimal places).',
            starter: `import math

def f(t, T):
    return 0.0    # replace with the rate of change of T

t, T, h = 0.0, 90.0, 0.5
# take round(10 / h) Euler steps here

exact = 20 + 70 * math.exp(-0.673)
print(f'Euler: {T:.4f}, exact: {exact:.4f}')`,
            hint: 'The rate is `-0.0673 * (T - 20)`. Then loop `for _ in range(round(10 / h)):` with `T = T + h * f(t, T)` and `t = t + h`.',
            solution: `import math

def f(t, T):
    return -0.0673 * (T - 20)

t, T, h = 0.0, 90.0, 0.5
for _ in range(round(10 / h)):
    T = T + h * f(t, T)
    t = t + h

exact = 20 + 70 * math.exp(-0.673)
print(f'Euler: {T:.4f}, exact: {exact:.4f}')`,
            output: `Euler: 55.3010, exact: 55.7123`,
          },
          {
            task: 'Solve dy/dt = −2ty with y(0) = 1 from t = 0 to t = 1 using RK4 with h = 0.1. The exact solution is y = e^(−t²), so y(1) = e^(−1). Print one line exactly like `RK4: 0.123456, exact: 0.123456, error: 1.2e-07` (6 decimal places, error in `.1e` format).',
            starter: `import math

def f(t, y):
    return -2 * t * y

t, y, h = 0.0, 1.0, 0.1
for _ in range(10):
    k1 = f(t, y)
    # work out k2, k3 and k4, then update y
    t = t + h

exact = math.exp(-1)
print(f'RK4: {y:.6f}, exact: {exact:.6f}, error: {abs(y - exact):.1e}')`,
            hint: 'k2 = f(t + h/2, y + h*k1/2), k3 = f(t + h/2, y + h*k2/2), k4 = f(t + h, y + h*k3), and y = y + h*(k1 + 2*k2 + 2*k3 + k4)/6. Update y before t.',
            solution: `import math

def f(t, y):
    return -2 * t * y

t, y, h = 0.0, 1.0, 0.1
for _ in range(10):
    k1 = f(t, y)
    k2 = f(t + h / 2, y + h * k1 / 2)
    k3 = f(t + h / 2, y + h * k2 / 2)
    k4 = f(t + h, y + h * k3)
    y = y + h * (k1 + 2 * k2 + 2 * k3 + k4) / 6
    t = t + h

exact = math.exp(-1)
print(f'RK4: {y:.6f}, exact: {exact:.6f}, error: {abs(y - exact):.1e}')`,
            output: `RK4: 0.367881, exact: 0.367879, error: 1.6e-06`,
          },
          {
            task: 'For the yeast culture dP/dt = 0.5P(1 − P/1000), P(0) = 50, use RK4 with h = 0.01 to find the first time at which P reaches 900, and compare with the exact time 2 ln 171 (from the formula P = 1000/(1 + 19e^(−0.5t))). Print one line exactly like `RK4: t = 1.23, exact: t = 1.23` (2 decimal places). The RK4 time may be one step later than the exact one, since it is the first step at which P ≥ 900.',
            starter: `import math

def f(t, P):
    return 0.5 * P * (1 - P / 1000)

def rk4_step(t, P, h):
    k1 = f(t, P)
    k2 = f(t + h / 2, P + h * k1 / 2)
    k3 = f(t + h / 2, P + h * k2 / 2)
    k4 = f(t + h, P + h * k3)
    return P + h * (k1 + 2 * k2 + 2 * k3 + k4) / 6

t, P, h = 0.0, 50.0, 0.01
# step forward while P is below 900

print(f'RK4: t = {t:.2f}, exact: t = {2 * math.log(171):.2f}')`,
            hint: 'Use `while P < 900:` with `P = rk4_step(t, P, h)` and then `t = t + h` inside the loop.',
            solution: `import math

def f(t, P):
    return 0.5 * P * (1 - P / 1000)

def rk4_step(t, P, h):
    k1 = f(t, P)
    k2 = f(t + h / 2, P + h * k1 / 2)
    k3 = f(t + h / 2, P + h * k2 / 2)
    k4 = f(t + h, P + h * k3)
    return P + h * (k1 + 2 * k2 + 2 * k3 + k4) / 6

t, P, h = 0.0, 50.0, 0.01
while P < 900:
    P = rk4_step(t, P, h)
    t = t + h

print(f'RK4: t = {t:.2f}, exact: t = {2 * math.log(171):.2f}')`,
            output: `RK4: t = 10.29, exact: t = 10.28`,
          },
        ],
      },
      {
        id: 'calc-second-order-odes',
        title: 'Second-order linear differential equations',
        summary: 'Solve ay″ + by′ + cy = 0 from its characteristic equation in the real, repeated and complex cases, model springs and circuits, and find the response to a forcing term, including resonance.',
        blocks: [
          { t: 'p', text: 'Newton’s second law, force = mass × acceleration, involves the **second** derivative of position: F = m x″. Hang a mass m on a spring of stiffness k and pull it a distance x from rest. The spring pulls back with force −kx (Hooke’s law), friction or a damper resists with a force −cx′ proportional to the speed, and an outside force F(t) may push it. So `m x″ + c x′ + k x = F(t)`. An electrical circuit with an inductor L, a resistor R and a capacitor C obeys the same equation for the charge q: `L q″ + R q′ + q/C = V(t)`. One piece of maths describes car suspensions, loudspeakers, tuning circuits and buildings swaying in the wind (the Learn tab’s **Second-order ODEs: oscillations** topic gives a first look).' },
          {
            t: 'box', kind: 'definition', title: 'Linear second-order equations with constant coefficients',
            text: [
              'The equation `a y″ + b y′ + c y = f(t)`, with constants a ≠ 0, b, c, is **linear** with **constant coefficients**. It is **homogeneous** when f(t) = 0.',
              '**Superposition**: if y₁ and y₂ solve the homogeneous equation, so does C₁y₁ + C₂y₂ for any constants.',
              'If y₁ and y₂ are not multiples of each other, the **general solution** of the homogeneous equation is `y = C₁y₁ + C₂y₂`. Two conditions, usually y(0) and y′(0), fix C₁ and C₂.',
            ],
          },
          { t: 'p', text: 'Superposition holds because differentiation is linear: a(C₁y₁ + C₂y₂)″ + b(C₁y₁ + C₂y₂)′ + c(C₁y₁ + C₂y₂) = C₁(ay₁″ + by₁′ + cy₁) + C₂(ay₂″ + by₂′ + cy₂) = 0 + 0. Two constants are needed because physically you must know both where the mass starts and how fast it is moving; mathematically, integrating twice brings in two constants.' },
          { t: 'p', text: 'Which functions to try? The first-order equation y′ = ky is solved by e^(kt), whose derivative is a multiple of itself. So try `y = e^(rt)` here too. Then y′ = re^(rt) and y″ = r²e^(rt), and the equation becomes e^(rt)(ar² + br + c) = 0. Since e^(rt) is never zero, e^(rt) is a solution exactly when `ar² + br + c = 0`, the **characteristic equation**. A differential equation has become a quadratic, and the three kinds of root (sign of b² − 4ac) give three kinds of behaviour.' },
          {
            t: 'box', kind: 'theorem', title: 'Solutions of a y″ + b y′ + c y = 0',
            text: [
              '**Two real roots** r₁ ≠ r₂ (b² − 4ac > 0): `y = C₁e^(r₁t) + C₂e^(r₂t)`.',
              '**One repeated root** r = −b/(2a) (b² − 4ac = 0): `y = (C₁ + C₂t)e^(rt)`.',
              '**Complex roots** α ± iβ (b² − 4ac < 0), with α = −b/(2a) and β = √(4ac − b²)/(2a): `y = e^(αt)(C₁ cos βt + C₂ sin βt)`.',
            ],
          },
          {
            t: 'example', title: 'Two real roots',
            question: 'Solve y″ − y′ − 6y = 0 with y(0) = 1 and y′(0) = 8.',
            steps: [
              'Characteristic equation: r² − r − 6 = 0, which factorises as (r − 3)(r + 2) = 0, so r = 3 or r = −2.',
              'General solution: y = C₁e^(3t) + C₂e^(−2t), so y′ = 3C₁e^(3t) − 2C₂e^(−2t).',
              'At t = 0: C₁ + C₂ = 1 and 3C₁ − 2C₂ = 8, a 2 × 2 linear system (shown below as an augmented matrix).',
              'Add twice the first equation to the second: 5C₁ = 10, so C₁ = 2 and C₂ = −1.',
              'Check: y(0) = 2 − 1 = 1 and y′(0) = 6 + 2 = 8 ✓',
            ],
            answer: 'y = 2e^(3t) − e^(−2t)',
          },
          { t: 'matrix', label: '[C₁, C₂ | right side] =', aug: 2, rows: [['1', '1', '1'], ['3', '−2', '8']] },
          { t: 'p', text: 'When the roots coincide, e^(rt) gives only one solution, and we need a second that is not a multiple of it. Try y = te^(rt). Then y′ = e^(rt)(1 + rt) and y″ = e^(rt)(2r + r²t), so ay″ + by′ + cy = e^(rt)[t(ar² + br + c) + (2ar + b)]. The first bracket is zero because r is a root, and the second is zero because a repeated root is r = −b/(2a). So te^(rt) is a second solution.' },
          {
            t: 'example', title: 'A repeated root',
            question: 'Solve y″ + 4y′ + 4y = 0 with y(0) = 2 and y′(0) = −1.',
            steps: [
              'r² + 4r + 4 = (r + 2)² = 0, so r = −2 twice.',
              'y = (C₁ + C₂t)e^(−2t), and y′ = C₂e^(−2t) − 2(C₁ + C₂t)e^(−2t).',
              'y(0) = C₁ = 2. y′(0) = C₂ − 2C₁ = −1, so C₂ = 3.',
            ],
            answer: 'y = (2 + 3t)e^(−2t)',
          },
          { t: 'p', text: 'Complex roots need **Euler’s formula**, and the previous lesson supplies it. Put iθ into the Maclaurin series of eˣ. Since i² = −1, i³ = −i and i⁴ = 1, the powers cycle: e^(iθ) = 1 + iθ − θ²/2! − iθ³/3! + θ⁴/4! + … Collect the real and imaginary parts and you find the series for cos θ and sin θ: `e^(iθ) = cos θ + i sin θ`. So a complex root α + iβ gives e^((α + iβ)t) = e^(αt)(cos βt + i sin βt). Because the equation has real coefficients, the real part and the imaginary part of this solution are each real solutions: e^(αt) cos βt and e^(αt) sin βt (see **Complex numbers**).' },
          {
            t: 'code', title: 'Euler’s formula from the Taylor series',
            code: `import cmath
import math

def exp_series(z, n):
    """Partial sum of z^k / k! for k = 0..n, for a complex z."""
    term, total = 1 + 0j, 0j
    for k in range(n + 1):
        total += term
        term *= z / (k + 1)        # next term from the previous one
    return total

theta = 2.0
for n in [4, 8, 16, 24]:
    s = exp_series(1j * theta, n)
    print(f'n = {n:2}: {s.real:+.10f} {s.imag:+.10f}i')
print(f'cos + i sin: {math.cos(theta):+.10f} {math.sin(theta):+.10f}i')
print(f'cmath.exp:   {cmath.exp(1j * theta).real:+.10f} '
      f'{cmath.exp(1j * theta).imag:+.10f}i')`,
            output: `n =  4: -0.3333333333 +0.6666666667i
n =  8: -0.4158730159 +0.9079365079i
n = 16: -0.4161468365 +0.9092974265i
n = 24: -0.4161468365 +0.9092974268i
cos + i sin: -0.4161468365 +0.9092974268i
cmath.exp:   -0.4161468365 +0.9092974268i`,
            explain: [
              '`exp_series` adds the Maclaurin series of e^z for a complex number z. Python writes i as `1j`. Each term is made from the previous one by multiplying by z/(k + 1), which avoids huge factorials.',
              'As n grows, the real part settles on cos 2 and the imaginary part on sin 2, exactly as Euler’s formula says.',
              'The real and imaginary parts are printed separately, so the output does not depend on how complex numbers are displayed.',
            ],
          },
          {
            t: 'example', title: 'Complex roots: a damped vibration',
            question: 'Solve y″ + 2y′ + 10y = 0 with y(0) = 1 and y′(0) = 0.',
            steps: [
              'r² + 2r + 10 = 0 gives r = (−2 ± √(4 − 40))/2 = (−2 ± 6i)/2 = −1 ± 3i, so α = −1 and β = 3.',
              'General solution: y = e^(−t)(C₁ cos 3t + C₂ sin 3t).',
              'y(0) = C₁ = 1.',
              'y′ = −e^(−t)(C₁ cos 3t + C₂ sin 3t) + e^(−t)(−3C₁ sin 3t + 3C₂ cos 3t), so y′(0) = −C₁ + 3C₂ = 0 and C₂ = 1/3.',
              'Meaning: the solution oscillates with angular frequency 3 (period 2π/3 ≈ 2.09) inside an envelope ±e^(−t) that shrinks steadily.',
            ],
            answer: 'y = e^(−t)(cos 3t + (1/3) sin 3t)',
          },
          {
            t: 'code', title: 'Classify any equation from its characteristic roots',
            code: `import cmath

def describe(a, b, c):
    d = b * b - 4 * a * c
    r1 = (-b + cmath.sqrt(d)) / (2 * a)
    r2 = (-b - cmath.sqrt(d)) / (2 * a)
    p, q = f'{r1.real:g}', f'{r2.real:g}'
    if d > 0:
        return f'real {p}, {q}: C1 e^({p}t) + C2 e^({q}t)'
    if d == 0:
        return f'repeated {p}: (C1 + C2 t) e^({p}t)'
    w = f'{abs(r1.imag):g}'
    return f'complex {p} ± {w}i: e^({p}t)(C1 cos {w}t + C2 sin {w}t)'

for a, b, c in [(1, -1, -6), (1, 4, 4), (1, 2, 10), (1, 0, 9)]:
    print(f'{a}, {b}, {c} -> {describe(a, b, c)}')`,
            output: `1, -1, -6 -> real 3, -2: C1 e^(3t) + C2 e^(-2t)
1, 4, 4 -> repeated -2: (C1 + C2 t) e^(-2t)
1, 2, 10 -> complex -1 ± 3i: e^(-1t)(C1 cos 3t + C2 sin 3t)
1, 0, 9 -> complex 0 ± 3i: e^(0t)(C1 cos 3t + C2 sin 3t)`,
            explain: [
              '`cmath.sqrt` takes square roots of negative numbers too, so the same quadratic formula gives all three cases.',
              'The sign of the discriminant b² − 4ac decides the form of the solution, just as in the theorem box. The last equation, y″ + 9y = 0, has α = 0: pure oscillation with no decay.',
              'Printing `.real` and `abs(.imag)` separately keeps the output tidy and the same on every computer.',
            ],
          },
          { t: 'p', text: 'Back to the spring m x″ + c x′ + k x = 0. Its characteristic equation mr² + cr + k = 0 has roots r = (−c ± √(c² − 4mk))/(2m). Two numbers summarise everything. The **natural frequency** `ω₀ = √(k/m)` is how fast the system would oscillate with no damping. The **damping ratio** `ζ = c/(2√(mk))` compares c with the value that makes the discriminant zero. If ζ < 1 the system is **underdamped**: it oscillates with frequency ω₀√(1 − ζ²) inside a decaying envelope. If ζ = 1 it is **critically damped**: it returns to rest as fast as possible without overshooting. If ζ > 1 it is **overdamped**: it creeps back slowly. Door closers are set close to critical damping, so the door shuts promptly without slamming or bouncing; car suspensions are left somewhat underdamped, but enough that a bump dies out within a bounce or two.' },
          {
            t: 'chart', chart: {
              title: 'x″ + cx′ + 4x = 0 with x(0) = 1, x′(0) = 0',
              xlabel: 't (seconds)',
              ylabel: 'displacement x (metres)',
              series: [
                { kind: 'line', label: 'c = 1: underdamped (ζ = 0.25)',
                  x: [0, 0.1, 0.2, 0.3, 0.4, 0.5, 0.6, 0.7, 0.8, 0.9, 1, 1.1, 1.2, 1.3, 1.4, 1.5, 1.6, 1.7, 1.8, 1.9, 2, 2.1, 2.2, 2.3, 2.4, 2.5, 2.6, 2.7, 2.8, 2.9, 3, 3.1, 3.2, 3.3, 3.4, 3.5, 3.6, 3.7, 3.8, 3.9, 4, 4.1, 4.2, 4.3, 4.4, 4.5, 4.6, 4.7, 4.8, 4.9, 5, 5.1, 5.2, 5.3, 5.4, 5.5, 5.6, 5.7, 5.8, 5.9, 6, 6.1, 6.2, 6.3, 6.4, 6.5, 6.6, 6.7, 6.8, 6.9, 7, 7.1, 7.2, 7.3, 7.4, 7.5, 7.6, 7.7, 7.8, 7.9, 8, 8.1, 8.2, 8.3, 8.4, 8.5, 8.6, 8.7, 8.8, 8.9, 9, 9.1, 9.2, 9.3, 9.4, 9.5, 9.6, 9.7, 9.8, 9.9, 10],
                  y: [1, 0.9807, 0.9261, 0.8415, 0.733, 0.6071, 0.4701, 0.3283, 0.1875, 0.05304, -0.07064, -0.1799, -0.2719, -0.3448, -0.3978, -0.4306, -0.4439, -0.4391, -0.4182, -0.3833, -0.3372, -0.2828, -0.2227, -0.16, -0.09711, -0.03655, 0.01963, 0.06973, 0.1124, 0.1468, 0.1723, 0.1888, 0.1966, 0.1963, 0.1885, 0.1742, 0.1548, 0.1313, 0.1051, 0.07735, 0.04933, 0.02211, -0.003364, -0.02628, -0.04602, -0.06214, -0.07437, -0.08261, -0.08693, -0.08754, -0.08478, -0.07906, -0.07088, -0.0608, -0.04936, -0.03715, -0.02468, -0.01247, -0.0009435, 0.009521, 0.01863, 0.02616, 0.03199, 0.03604, 0.03835, 0.03897, 0.03806, 0.0358, 0.03239, 0.02808, 0.02311, 0.01773, 0.0122, 0.006731, 0.001526, -0.003241, -0.007432, -0.01094, -0.0137, -0.01568, -0.01688, -0.01732, -0.01706, -0.01618, -0.01477, -0.01293, -0.01078, -0.008423, -0.005971, -0.003526, -0.00118, 0.0009878, 0.002912, 0.004542, 0.005845, 0.006802, 0.00741, 0.007679, 0.007631, 0.007298, 0.00672] },
                { kind: 'line', label: 'c = 4: critically damped (ζ = 1)',
                  x: [0, 0.1, 0.2, 0.3, 0.4, 0.5, 0.6, 0.7, 0.8, 0.9, 1, 1.1, 1.2, 1.3, 1.4, 1.5, 1.6, 1.7, 1.8, 1.9, 2, 2.1, 2.2, 2.3, 2.4, 2.5, 2.6, 2.7, 2.8, 2.9, 3, 3.1, 3.2, 3.3, 3.4, 3.5, 3.6, 3.7, 3.8, 3.9, 4, 4.1, 4.2, 4.3, 4.4, 4.5, 4.6, 4.7, 4.8, 4.9, 5, 5.1, 5.2, 5.3, 5.4, 5.5, 5.6, 5.7, 5.8, 5.9, 6, 6.1, 6.2, 6.3, 6.4, 6.5, 6.6, 6.7, 6.8, 6.9, 7, 7.1, 7.2, 7.3, 7.4, 7.5, 7.6, 7.7, 7.8, 7.9, 8, 8.1, 8.2, 8.3, 8.4, 8.5, 8.6, 8.7, 8.8, 8.9, 9, 9.1, 9.2, 9.3, 9.4, 9.5, 9.6, 9.7, 9.8, 9.9, 10],
                  y: [1, 0.9825, 0.9384, 0.8781, 0.8088, 0.7358, 0.6626, 0.5918, 0.5249, 0.4628, 0.406, 0.3546, 0.3084, 0.2674, 0.2311, 0.1991, 0.1712, 0.1468, 0.1257, 0.1074, 0.09158, 0.07798, 0.0663, 0.05629, 0.04773, 0.04043, 0.0342, 0.02891, 0.02441, 0.02059, 0.01735, 0.01461, 0.0123, 0.01034, 0.008687, 0.007295, 0.006122, 0.005135, 0.004304, 0.003606, 0.003019, 0.002527, 0.002114, 0.001767, 0.001477, 0.001234, 0.001031, 0.0008603, 0.0007179, 0.0005989, 0.0004994, 0.0004163, 0.0003469, 0.000289, 0.0002407, 0.0002004, 0.0001668, 0.0001388, 0.0001155, 9.606e-05, 7.987e-05, 6.64e-05, 5.519e-05, 4.586e-05, 3.81e-05, 3.164e-05, 2.628e-05, 2.182e-05, 1.811e-05, 1.503e-05, 1.247e-05, 1.035e-05, 8.584e-06, 7.119e-06, 5.903e-06, 4.894e-06, 4.057e-06, 3.363e-06, 2.787e-06, 2.309e-06, 1.913e-06, 1.585e-06, 1.313e-06, 1.087e-06, 9.001e-07, 7.452e-07, 6.169e-07, 5.106e-07, 4.226e-07, 3.497e-07, 2.894e-07, 2.394e-07, 1.981e-07, 1.638e-07, 1.355e-07, 1.121e-07, 9.266e-08, 7.662e-08, 6.334e-08, 5.236e-08, 4.328e-08] },
                { kind: 'line', label: 'c = 10: overdamped (ζ = 2.5)',
                  x: [0, 0.1, 0.2, 0.3, 0.4, 0.5, 0.6, 0.7, 0.8, 0.9, 1, 1.1, 1.2, 1.3, 1.4, 1.5, 1.6, 1.7, 1.8, 1.9, 2, 2.1, 2.2, 2.3, 2.4, 2.5, 2.6, 2.7, 2.8, 2.9, 3, 3.1, 3.2, 3.3, 3.4, 3.5, 3.6, 3.7, 3.8, 3.9, 4, 4.1, 4.2, 4.3, 4.4, 4.5, 4.6, 4.7, 4.8, 4.9, 5, 5.1, 5.2, 5.3, 5.4, 5.5, 5.6, 5.7, 5.8, 5.9, 6, 6.1, 6.2, 6.3, 6.4, 6.5, 6.6, 6.7, 6.8, 6.9, 7, 7.1, 7.2, 7.3, 7.4, 7.5, 7.6, 7.7, 7.8, 7.9, 8, 8.1, 8.2, 8.3, 8.4, 8.5, 8.6, 8.7, 8.8, 8.9, 9, 9.1, 9.2, 9.3, 9.4, 9.5, 9.6, 9.7, 9.8, 9.9, 10],
                  y: [1, 0.9853, 0.9551, 0.9199, 0.8838, 0.8482, 0.8138, 0.7806, 0.7487, 0.7181, 0.6887, 0.6606, 0.6336, 0.6077, 0.5828, 0.559, 0.5362, 0.5142, 0.4932, 0.473, 0.4537, 0.4352, 0.4174, 0.4003, 0.3839, 0.3682, 0.3532, 0.3387, 0.3249, 0.3116, 0.2989, 0.2867, 0.2749, 0.2637, 0.2529, 0.2426, 0.2327, 0.2231, 0.214, 0.2053, 0.1969, 0.1888, 0.1811, 0.1737, 0.1666, 0.1598, 0.1533, 0.147, 0.141, 0.1352, 0.1297, 0.1244, 0.1193, 0.1144, 0.1097, 0.1053, 0.101, 0.09683, 0.09287, 0.08908, 0.08543, 0.08194, 0.07859, 0.07538, 0.0723, 0.06934, 0.06651, 0.06379, 0.06118, 0.05868, 0.05628, 0.05398, 0.05177, 0.04965, 0.04762, 0.04568, 0.04381, 0.04202, 0.0403, 0.03865, 0.03707, 0.03556, 0.0341, 0.03271, 0.03137, 0.03009, 0.02886, 0.02768, 0.02655, 0.02546, 0.02442, 0.02342, 0.02247, 0.02155, 0.02067, 0.01982, 0.01901, 0.01823, 0.01749, 0.01677, 0.01609] },
                { kind: 'line', label: 'rest position', dashed: true,
                  x: [0, 10],
                  y: [0, 0] },
              ],
            },
          },
          {
            t: 'check',
            q: 'A 0.5 kg mass hangs on a spring of stiffness 200 N/m. Find its natural frequency in rad/s and in hertz, and the damping constant c that makes it critically damped.',
            a: 'ω₀ = √(200/0.5) = √400 = 20 rad/s, which is 20/(2π) ≈ 3.18 oscillations per second (Hz). Critical damping needs c² = 4mk = 4 × 0.5 × 200 = 400, so c = 20 N s/m.',
          },
          {
            t: 'code', title: 'A second-order equation as two first-order ones',
            code: `import math
import numpy as np
from bedrock import plot, show

m, c, k = 1.0, 1.0, 4.0

def F(t, u):                       # u = [x, v]
    x, v = u
    return np.array([v, -(c * v + k * x) / m])

def rk4_step(F, t, u, h):
    k1 = F(t, u)
    k2 = F(t + h / 2, u + h * k1 / 2)
    k3 = F(t + h / 2, u + h * k2 / 2)
    k4 = F(t + h, u + h * k3)
    return u + h * (k1 + 2 * k2 + 2 * k3 + k4) / 6

wd = math.sqrt(4 - 0.25)           # damped frequency, roots -0.5 ± wd i
exact = lambda t: math.exp(-0.5 * t) * (math.cos(wd * t)
                                        + 0.5 / wd * math.sin(wd * t))
h, u = 0.05, np.array([1.0, 0.0])
ts, xs = [0.0], [1.0]
for n in range(1, 201):
    u = rk4_step(F, (n - 1) * h, u, h)
    ts.append(n * h)
    xs.append(float(u[0]))
    if n % 40 == 0:
        print(f't = {n * h:4.1f}: RK4 x = {u[0]:+.6f}, '
              f'exact x = {exact(n * h):+.6f}')
plot(ts, xs, label='RK4')
show(title='Damped spring, c = 1', xlabel='t', ylabel='x')`,
            output: `t =  2.0: RK4 x = -0.337236, exact x = -0.337235
t =  4.0: RK4 x = +0.049330, exact x = +0.049330
t =  6.0: RK4 x = +0.018628, exact x = +0.018628
t =  8.0: RK4 x = -0.016876, exact x = -0.016876
t = 10.0: RK4 x = +0.006720, exact x = +0.006720`,
            explain: [
              'Introduce the velocity v = x′. Then x′ = v and v′ = −(cv + kx)/m: two first-order equations, stepped together as one vector u = [x, v].',
              'The RK4 code from the previous lesson works unchanged, because NumPy adds and scales the arrays k1 to k4 component by component.',
              'This is how computers solve every higher-order ODE. Writing the system as u′ = Au with a 2 × 2 matrix A links it to eigenvalues in la-linear-odes: the eigenvalues of A are exactly the characteristic roots.',
            ],
          },
          { t: 'p', text: 'Now add a forcing term: a y″ + b y′ + c y = f(t). If y_p is any one solution (a **particular integral**), then every solution is `y = y_c + y_p`, where y_c is the general solution of the homogeneous equation (the **complementary function**). The reason is again linearity: the difference of two solutions of the forced equation solves the homogeneous one. For the common forcing terms, a good guess for y_p has the same shape as f.' },
          {
            t: 'box', kind: 'method', title: 'Undetermined coefficients',
            text: [
              'f(t) a polynomial of degree n: try a polynomial of degree n with unknown coefficients.',
              'f(t) = e^(kt): try Ae^(kt).',
              'f(t) = cos ωt or sin ωt: try A cos ωt + B sin ωt (both terms, even if f has only one).',
              'Substitute, match coefficients, and solve for the unknowns. **If the guess already solves the homogeneous equation, multiply it by t** (by t² for a repeated root).',
              'Finally add y_c and apply the initial conditions to the **whole** solution y_c + y_p.',
            ],
          },
          {
            t: 'example', title: 'A forced, damped system',
            question: 'Find the general solution of y″ + 3y′ + 2y = 10 cos t, and describe the long-run behaviour.',
            steps: [
              'Homogeneous part: r² + 3r + 2 = (r + 1)(r + 2) = 0, so y_c = C₁e^(−t) + C₂e^(−2t).',
              'Guess y_p = A cos t + B sin t. Then y_p′ = −A sin t + B cos t and y_p″ = −A cos t − B sin t.',
              'Substitute and collect: cos t terms give −A + 3B + 2A = A + 3B; sin t terms give −B − 3A + 2B = B − 3A.',
              'Match with 10 cos t: A + 3B = 10 and B − 3A = 0. So B = 3A, 10A = 10, A = 1 and B = 3.',
              'y = C₁e^(−t) + C₂e^(−2t) + cos t + 3 sin t. The exponentials die away (the **transient**), leaving the **steady state** cos t + 3 sin t, an oscillation of amplitude √(1² + 3²) = √10 ≈ 3.16 at the forcing frequency.',
            ],
            answer: 'y = C₁e^(−t) + C₂e^(−2t) + cos t + 3 sin t; in the long run y ≈ cos t + 3 sin t, whatever the starting values',
          },
          { t: 'p', text: 'Doing the same calculation for m x″ + c x′ + k x = F₀ cos ωt gives a steady oscillation at the forcing frequency with amplitude `A(ω) = F₀/√((k − mω²)² + (cω)²)`. When damping is light, the first bracket nearly vanishes at ω ≈ ω₀, so A(ω) has a tall, narrow peak: **resonance**. Pushing a child on a swing in time with its natural rhythm builds a large swing from small pushes; a washing machine shakes hardest at one particular spin speed; and in 2000 London’s Millennium Footbridge swayed sideways as walkers fell into step with its motion, until dampers were fitted.' },
          {
            t: 'chart', chart: {
              title: 'Steady amplitude of x″ + cx′ + 4x = cos ωt',
              xlabel: 'forcing frequency ω (rad/s)',
              ylabel: 'amplitude A(ω) (metres)',
              series: [
                { kind: 'line', label: 'c = 0.25',
                  x: [0, 0.04, 0.08, 0.12, 0.16, 0.2, 0.24, 0.28, 0.32, 0.36, 0.4, 0.44, 0.48, 0.52, 0.56, 0.6, 0.64, 0.68, 0.72, 0.76, 0.8, 0.84, 0.88, 0.92, 0.96, 1, 1.04, 1.08, 1.12, 1.16, 1.2, 1.24, 1.28, 1.32, 1.36, 1.4, 1.44, 1.48, 1.52, 1.56, 1.6, 1.64, 1.68, 1.72, 1.76, 1.8, 1.84, 1.88, 1.92, 1.96, 2, 2.04, 2.08, 2.12, 2.16, 2.2, 2.24, 2.28, 2.32, 2.36, 2.4, 2.44, 2.48, 2.52, 2.56, 2.6, 2.64, 2.68, 2.72, 2.76, 2.8, 2.84, 2.88, 2.92, 2.96, 3, 3.04, 3.08, 3.12, 3.16, 3.2, 3.24, 3.28, 3.32, 3.36, 3.4, 3.44, 3.48, 3.52, 3.56, 3.6, 3.64, 3.68, 3.72, 3.76, 3.8, 3.84, 3.88, 3.92, 3.96, 4],
                  y: [0.25, 0.2501, 0.2504, 0.2509, 0.2516, 0.2525, 0.2536, 0.255, 0.2565, 0.2583, 0.2603, 0.2626, 0.2651, 0.268, 0.2711, 0.2745, 0.2782, 0.2824, 0.2868, 0.2917, 0.2971, 0.3029, 0.3093, 0.3163, 0.3239, 0.3322, 0.3413, 0.3513, 0.3623, 0.3745, 0.388, 0.4029, 0.4196, 0.4383, 0.4593, 0.4831, 0.5103, 0.5414, 0.5774, 0.6195, 0.6691, 0.7283, 0.7998, 0.8874, 0.9961, 1.132, 1.303, 1.512, 1.744, 1.942, 2, 1.869, 1.629, 1.38, 1.167, 0.996, 0.8609, 0.7536, 0.667, 0.5964, 0.5378, 0.4886, 0.4468, 0.411, 0.3799, 0.3527, 0.3287, 0.3075, 0.2885, 0.2715, 0.2562, 0.2423, 0.2297, 0.2181, 0.2075, 0.1978, 0.1888, 0.1805, 0.1728, 0.1656, 0.159, 0.1527, 0.1469, 0.1414, 0.1363, 0.1314, 0.1269, 0.1226, 0.1185, 0.1147, 0.111, 0.1076, 0.1043, 0.1012, 0.09822, 0.09539, 0.09269, 0.09012, 0.08765, 0.0853, 0.08305] },
                { kind: 'line', label: 'c = 0.5',
                  x: [0, 0.04, 0.08, 0.12, 0.16, 0.2, 0.24, 0.28, 0.32, 0.36, 0.4, 0.44, 0.48, 0.52, 0.56, 0.6, 0.64, 0.68, 0.72, 0.76, 0.8, 0.84, 0.88, 0.92, 0.96, 1, 1.04, 1.08, 1.12, 1.16, 1.2, 1.24, 1.28, 1.32, 1.36, 1.4, 1.44, 1.48, 1.52, 1.56, 1.6, 1.64, 1.68, 1.72, 1.76, 1.8, 1.84, 1.88, 1.92, 1.96, 2, 2.04, 2.08, 2.12, 2.16, 2.2, 2.24, 2.28, 2.32, 2.36, 2.4, 2.44, 2.48, 2.52, 2.56, 2.6, 2.64, 2.68, 2.72, 2.76, 2.8, 2.84, 2.88, 2.92, 2.96, 3, 3.04, 3.08, 3.12, 3.16, 3.2, 3.24, 3.28, 3.32, 3.36, 3.4, 3.44, 3.48, 3.52, 3.56, 3.6, 3.64, 3.68, 3.72, 3.76, 3.8, 3.84, 3.88, 3.92, 3.96, 4],
                  y: [0.25, 0.2501, 0.2504, 0.2509, 0.2516, 0.2524, 0.2535, 0.2548, 0.2564, 0.2581, 0.2601, 0.2623, 0.2647, 0.2675, 0.2705, 0.2738, 0.2774, 0.2814, 0.2857, 0.2904, 0.2955, 0.3011, 0.3072, 0.3138, 0.321, 0.3288, 0.3373, 0.3467, 0.3569, 0.368, 0.3803, 0.3938, 0.4087, 0.4252, 0.4434, 0.4637, 0.4863, 0.5115, 0.5398, 0.5715, 0.6071, 0.6469, 0.6913, 0.7403, 0.7934, 0.8489, 0.9039, 0.9533, 0.9902, 1.007, 1, 0.9683, 0.9174, 0.855, 0.7883, 0.7225, 0.6608, 0.6046, 0.5541, 0.5092, 0.4694, 0.4342, 0.4029, 0.375, 0.3501, 0.3278, 0.3077, 0.2896, 0.2732, 0.2583, 0.2447, 0.2322, 0.2208, 0.2103, 0.2005, 0.1916, 0.1832, 0.1755, 0.1683, 0.1615, 0.1552, 0.1493, 0.1438, 0.1386, 0.1337, 0.1291, 0.1247, 0.1206, 0.1166, 0.1129, 0.1094, 0.1061, 0.1029, 0.09987, 0.09699, 0.09424, 0.09161, 0.0891, 0.0867, 0.0844, 0.0822] },
                { kind: 'line', label: 'c = 1',
                  x: [0, 0.04, 0.08, 0.12, 0.16, 0.2, 0.24, 0.28, 0.32, 0.36, 0.4, 0.44, 0.48, 0.52, 0.56, 0.6, 0.64, 0.68, 0.72, 0.76, 0.8, 0.84, 0.88, 0.92, 0.96, 1, 1.04, 1.08, 1.12, 1.16, 1.2, 1.24, 1.28, 1.32, 1.36, 1.4, 1.44, 1.48, 1.52, 1.56, 1.6, 1.64, 1.68, 1.72, 1.76, 1.8, 1.84, 1.88, 1.92, 1.96, 2, 2.04, 2.08, 2.12, 2.16, 2.2, 2.24, 2.28, 2.32, 2.36, 2.4, 2.44, 2.48, 2.52, 2.56, 2.6, 2.64, 2.68, 2.72, 2.76, 2.8, 2.84, 2.88, 2.92, 2.96, 3, 3.04, 3.08, 3.12, 3.16, 3.2, 3.24, 3.28, 3.32, 3.36, 3.4, 3.44, 3.48, 3.52, 3.56, 3.6, 3.64, 3.68, 3.72, 3.76, 3.8, 3.84, 3.88, 3.92, 3.96, 4],
                  y: [0.25, 0.2501, 0.2504, 0.2508, 0.2514, 0.2522, 0.2532, 0.2544, 0.2557, 0.2573, 0.259, 0.261, 0.2632, 0.2656, 0.2682, 0.2711, 0.2742, 0.2776, 0.2813, 0.2852, 0.2895, 0.2941, 0.2991, 0.3044, 0.3101, 0.3162, 0.3228, 0.3298, 0.3372, 0.3452, 0.3537, 0.3627, 0.3723, 0.3824, 0.393, 0.4042, 0.4158, 0.4278, 0.44, 0.4523, 0.4646, 0.4764, 0.4874, 0.4973, 0.5056, 0.5118, 0.5155, 0.5163, 0.514, 0.5085, 0.5, 0.4887, 0.475, 0.4594, 0.4424, 0.4246, 0.4065, 0.3882, 0.3703, 0.3528, 0.336, 0.3199, 0.3046, 0.2902, 0.2766, 0.2637, 0.2517, 0.2404, 0.2297, 0.2198, 0.2104, 0.2016, 0.1934, 0.1856, 0.1784, 0.1715, 0.165, 0.1589, 0.1532, 0.1477, 0.1426, 0.1377, 0.1331, 0.1287, 0.1246, 0.1206, 0.1169, 0.1133, 0.1099, 0.1067, 0.1036, 0.1006, 0.09778, 0.09507, 0.09249, 0.09001, 0.08763, 0.08536, 0.08317, 0.08107, 0.07906] },
                { kind: 'line', label: 'c = 2',
                  x: [0, 0.04, 0.08, 0.12, 0.16, 0.2, 0.24, 0.28, 0.32, 0.36, 0.4, 0.44, 0.48, 0.52, 0.56, 0.6, 0.64, 0.68, 0.72, 0.76, 0.8, 0.84, 0.88, 0.92, 0.96, 1, 1.04, 1.08, 1.12, 1.16, 1.2, 1.24, 1.28, 1.32, 1.36, 1.4, 1.44, 1.48, 1.52, 1.56, 1.6, 1.64, 1.68, 1.72, 1.76, 1.8, 1.84, 1.88, 1.92, 1.96, 2, 2.04, 2.08, 2.12, 2.16, 2.2, 2.24, 2.28, 2.32, 2.36, 2.4, 2.44, 2.48, 2.52, 2.56, 2.6, 2.64, 2.68, 2.72, 2.76, 2.8, 2.84, 2.88, 2.92, 2.96, 3, 3.04, 3.08, 3.12, 3.16, 3.2, 3.24, 3.28, 3.32, 3.36, 3.4, 3.44, 3.48, 3.52, 3.56, 3.6, 3.64, 3.68, 3.72, 3.76, 3.8, 3.84, 3.88, 3.92, 3.96, 4],
                  y: [0.25, 0.25, 0.2502, 0.2504, 0.2508, 0.2512, 0.2518, 0.2524, 0.2532, 0.254, 0.2549, 0.256, 0.2571, 0.2583, 0.2596, 0.2609, 0.2623, 0.2639, 0.2654, 0.267, 0.2687, 0.2704, 0.2721, 0.2739, 0.2756, 0.2774, 0.279, 0.2807, 0.2822, 0.2837, 0.285, 0.2861, 0.2871, 0.2879, 0.2884, 0.2887, 0.2886, 0.2882, 0.2875, 0.2864, 0.285, 0.2831, 0.2809, 0.2782, 0.2752, 0.2718, 0.268, 0.2639, 0.2596, 0.2549, 0.25, 0.2449, 0.2396, 0.2343, 0.2288, 0.2232, 0.2177, 0.2121, 0.2065, 0.201, 0.1956, 0.1902, 0.185, 0.1798, 0.1748, 0.1699, 0.1651, 0.1604, 0.1559, 0.1515, 0.1473, 0.1432, 0.1392, 0.1353, 0.1316, 0.128, 0.1246, 0.1212, 0.118, 0.1149, 0.1119, 0.109, 0.1062, 0.1035, 0.1009, 0.09835, 0.09591, 0.09357, 0.0913, 0.08911, 0.087, 0.08496, 0.08298, 0.08107, 0.07923, 0.07744, 0.07571, 0.07404, 0.07242, 0.07085, 0.06934] },
              ],
              marks: [{ x: 2, y: 2, label: 'resonance near ω₀ = 2' }],
            },
          },
          {
            t: 'code', title: 'Finding the resonance peak',
            code: `import numpy as np

m, k, F0 = 1.0, 4.0, 1.0
w = np.linspace(0.001, 4, 4000)          # forcing frequencies
for c in [0.25, 0.5, 1.0, 2.0]:
    A = F0 / np.sqrt((k - m * w ** 2) ** 2 + (c * w) ** 2)
    i = int(np.argmax(A))
    w_formula = np.sqrt(k / m - c ** 2 / (2 * m ** 2))
    print(f'c = {c:4}: peak at w = {w[i]:.3f} (formula {w_formula:.3f}),'
          f' amplitude {A[i]:.3f}, static {F0 / k:.3f}')`,
            output: `c = 0.25: peak at w = 1.992 (formula 1.992), amplitude 2.004, static 0.250
c =  0.5: peak at w = 1.969 (formula 1.969), amplitude 1.008, static 0.250
c =  1.0: peak at w = 1.871 (formula 1.871), amplitude 0.516, static 0.250
c =  2.0: peak at w = 1.414 (formula 1.414), amplitude 0.289, static 0.250`,
            explain: [
              'NumPy evaluates A(ω) at 4000 frequencies at once, and `np.argmax` finds where it is largest.',
              'Setting the derivative of the expression under the square root to zero gives the peak at ω = √(k/m − c²/(2m²)), slightly below ω₀ = 2; the grid search agrees.',
              'With c = 0.25 a force that would stretch the spring by 0.25 m if applied steadily produces oscillations of 2 m: an eightfold magnification. More damping lowers and flattens the peak.',
            ],
          },
          {
            t: 'example', title: 'Pure resonance',
            question: 'Solve x″ + 4x = cos 2t with x(0) = 0 and x′(0) = 0: an undamped spring pushed exactly at its natural frequency.',
            steps: [
              'y_c = C₁ cos 2t + C₂ sin 2t. The usual guess A cos 2t + B sin 2t solves the homogeneous equation, so multiply by t: x_p = t(A cos 2t + B sin 2t).',
              'Differentiating twice and substituting, every term with a factor t cancels, leaving −4A sin 2t + 4B cos 2t = cos 2t. So A = 0 and B = 1/4.',
              'General solution: x = C₁ cos 2t + C₂ sin 2t + (t/4) sin 2t. x(0) = C₁ = 0, and x′(0) = 2C₂ = 0, so C₂ = 0.',
              'Check: x = (t/4) sin 2t gives x″ = cos 2t − t sin 2t, and x″ + 4x = cos 2t ✓',
            ],
            answer: 'x = (t/4) sin 2t: the oscillation grows in proportion to t, without limit while the model holds',
          },
          { t: 'note', text: 'Pitfalls. (1) A second-order problem needs **two** conditions. (2) Apply them to y_c + y_p, never to y_c alone. (3) If the trial y_p duplicates part of y_c, multiply by t, or the coefficients will not solve. (4) Complex roots α ± iβ give e^(αt) cos βt and e^(αt) sin βt; a negative α means decay, a positive α means growing oscillations. (5) Keep the signs of the physics: damping −cx′ opposes motion, so c > 0 in m x″ + c x′ + k x = 0.' },
          { t: 'p', text: 'This unit ends here, but the ideas run on. In **Calculus of several variables** the same calculus extends to functions of many inputs. In the Matrix algebra class, systems x′ = Ax are solved with eigenvalues, and complex eigenvalues produce the spirals you have just met. In the Economic models class, the multiplier–accelerator model is a second-order **difference** equation whose characteristic roots decide, just as here, whether cycles grow, persist or die away.' },
          {
            t: 'check',
            q: 'Without solving, describe the motion for (a) y″ + 6y′ + 9y = 0, (b) y″ + 9y = 0, (c) y″ − 2y′ + 5y = 0.',
            a: '(a) r² + 6r + 9 = (r + 3)², a repeated root −3: critically damped, returning to 0 without oscillating. (b) r = ±3i: undamped oscillation with angular frequency 3 and period 2π/3, for ever. (c) r = 1 ± 2i: α = +1 > 0, so oscillations with angular frequency 2 that grow like eᵗ: unstable.',
          },
        ],
        practice: [
          {
            q: 'Solve y″ + y′ − 2y = 0 with y(0) = 3 and y′(0) = 0.',
            a: 'r² + r − 2 = (r − 1)(r + 2) = 0, so r = 1 or −2 and y = C₁eᵗ + C₂e^(−2t). Conditions: C₁ + C₂ = 3 and C₁ − 2C₂ = 0. Subtracting, 3C₂ = 3, so C₂ = 1 and C₁ = 2. y = 2eᵗ + e^(−2t). Check: y′(0) = 2 − 2 = 0 ✓',
          },
          {
            q: 'Solve y″ + 4y′ + 13y = 0 with y(0) = 0 and y′(0) = 6. What is the period of the oscillation?',
            a: 'r = (−4 ± √(16 − 52))/2 = (−4 ± 6i)/2 = −2 ± 3i, so y = e^(−2t)(C₁ cos 3t + C₂ sin 3t). y(0) = C₁ = 0, so y = C₂e^(−2t) sin 3t and y′(0) = 3C₂ = 6, giving C₂ = 2. y = 2e^(−2t) sin 3t. The oscillation has angular frequency 3, so period 2π/3 ≈ 2.09, inside an envelope that shrinks like e^(−2t).',
          },
          {
            q: 'Find the general solution of y″ − 3y′ + 2y = 4t.',
            a: 'Homogeneous: r² − 3r + 2 = (r − 1)(r − 2), so y_c = C₁eᵗ + C₂e^(2t). Try y_p = At + B: y_p′ = A, y_p″ = 0, so −3A + 2(At + B) = 4t. Matching t: 2A = 4, so A = 2. Constants: 2B − 3A = 0, so B = 3. y = C₁eᵗ + C₂e^(2t) + 2t + 3.',
          },
          {
            q: 'A circuit has L = 0.1 H, R = 2 Ω and C = 0.001 F, with no source, so 0.1q″ + 2q′ + 1000q = 0. Is it underdamped, critically damped or overdamped? Find the frequency of its oscillations, and the resistance that would make it critically damped.',
            a: 'Divide by 0.1: q″ + 20q′ + 10 000q = 0. Discriminant 400 − 40 000 < 0, so it is underdamped. Roots −10 ± i√(10 000 − 100) = −10 ± 99.50i, so it rings at about 99.5 rad/s (about 15.8 Hz) while decaying like e^(−10t). Critical damping needs R² = 4L/C = 4 × 0.1/0.001 = 400, so R = 20 Ω.',
          },
        ],
        exercises: [
          {
            task: 'Write `classify(a, b, c)` for a y″ + b y′ + c y = 0 and print one line per equation for (1, 2, 5), (1, 4, 4) and (1, −1, −6) in one of three formats: `a b c: complex, r = α ± βi`, `a b c: repeated, r = r₁` or `a b c: real, r = r₁ and r₂` (larger root first), with every number to 2 decimal places. For example, (1, 6, 9) would print `1 6 9: repeated, r = -3.00`.',
            starter: `import math

def classify(a, b, c):
    d = b * b - 4 * a * c
    # return a string like 'real, r = 3.00 and -2.00'
    return 'not done yet'

for a, b, c in [(1, 2, 5), (1, 4, 4), (1, -1, -6)]:
    print(f'{a} {b} {c}: {classify(a, b, c)}')`,
            hint: 'If d > 0 use (−b ± √d)/(2a); if d == 0 the root is −b/(2a); if d < 0 the real part is −b/(2a) and the imaginary part is √(−d)/(2a). Format numbers with `:.2f`.',
            solution: `import math

def classify(a, b, c):
    d = b * b - 4 * a * c
    if d > 0:
        r1 = (-b + math.sqrt(d)) / (2 * a)
        r2 = (-b - math.sqrt(d)) / (2 * a)
        return f'real, r = {r1:.2f} and {r2:.2f}'
    if d == 0:
        return f'repeated, r = {-b / (2 * a):.2f}'
    al, be = -b / (2 * a), math.sqrt(-d) / (2 * a)
    return f'complex, r = {al:.2f} ± {be:.2f}i'

for a, b, c in [(1, 2, 5), (1, 4, 4), (1, -1, -6)]:
    print(f'{a} {b} {c}: {classify(a, b, c)}')`,
            output: `1 2 5: complex, r = -1.00 ± 2.00i
1 4 4: repeated, r = -2.00
1 -1 -6: real, r = 3.00 and -2.00`,
          },
          {
            task: 'Simulate the damped spring x″ + 0.4x′ + 4x = 0, x(0) = 1, x′(0) = 0, with RK4 on the pair (x, v) using h = 0.01, up to t = 5. Compare with the exact solution x = e^(−0.2t)(cos ωt + (0.2/ω) sin ωt), where ω = √3.96. Print one line exactly like `x(5): RK4 = 0.123456, exact = 0.123456` (6 decimal places).',
            starter: `import math

def F(x, v):
    return v, -0.4 * v - 4 * x     # x' = v, v' = -0.4v - 4x

x, v, h = 1.0, 0.0, 0.01
for _ in range(500):
    k1x, k1v = F(x, v)
    # work out k2, k3, k4 for both x and v, then update x and v
    x, v = x + h * k1x, v + h * k1v      # this is only Euler: replace it

w = math.sqrt(3.96)
exact = math.exp(-1) * (math.cos(5 * w) + 0.2 / w * math.sin(5 * w))
print(f'x(5): RK4 = {x:.6f}, exact = {exact:.6f}')`,
            hint: 'k2 = F(x + h*k1x/2, v + h*k1v/2), k3 = F(x + h*k2x/2, v + h*k2v/2), k4 = F(x + h*k3x, v + h*k3v); then x += h*(k1x + 2*k2x + 2*k3x + k4x)/6 and the same for v.',
            solution: `import math

def F(x, v):
    return v, -0.4 * v - 4 * x

x, v, h = 1.0, 0.0, 0.01
for _ in range(500):
    k1x, k1v = F(x, v)
    k2x, k2v = F(x + h * k1x / 2, v + h * k1v / 2)
    k3x, k3v = F(x + h * k2x / 2, v + h * k2v / 2)
    k4x, k4v = F(x + h * k3x, v + h * k3v)
    x = x + h * (k1x + 2 * k2x + 2 * k3x + k4x) / 6
    v = v + h * (k1v + 2 * k2v + 2 * k3v + k4v) / 6

w = math.sqrt(3.96)
exact = math.exp(-1) * (math.cos(5 * w) + 0.2 / w * math.sin(5 * w))
print(f'x(5): RK4 = {x:.6f}, exact = {exact:.6f}')`,
            output: `x(5): RK4 = -0.336852, exact = -0.336852`,
          },
          {
            task: 'For x″ + 0.5x′ + 4x = cos ωt the steady amplitude is A(ω) = 1/√((4 − ω²)² + (0.5ω)²). Try ω = 0.01, 0.02, …, 4.00 and find the ω with the largest amplitude. Print one line exactly like `peak at w = 1.23, amplitude = 1.2345` (2 and 4 decimal places).',
            starter: `import math

def A(w):
    return 1 / math.sqrt((4 - w * w) ** 2 + (0.5 * w) ** 2)

best_w, best_A = 0.0, 0.0
# loop over w = i / 100 for i = 1, ..., 400 and keep the largest A(w)

print(f'peak at w = {best_w:.2f}, amplitude = {best_A:.4f}')`,
            hint: 'Loop `for i in range(1, 401):`, set `w = i / 100`, and if `A(w) > best_A` store both `w` and `A(w)`.',
            solution: `import math

def A(w):
    return 1 / math.sqrt((4 - w * w) ** 2 + (0.5 * w) ** 2)

best_w, best_A = 0.0, 0.0
for i in range(1, 401):
    w = i / 100
    if A(w) > best_A:
        best_w, best_A = w, A(w)

print(f'peak at w = {best_w:.2f}, amplitude = {best_A:.4f}')`,
            output: `peak at w = 1.97, amplitude = 1.0079`,
          },
        ],
      },
    ],
  },
];
