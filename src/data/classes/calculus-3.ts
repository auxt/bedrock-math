import type { ClassUnit } from './types';

// Calculus part 3: integration. Antiderivatives, the definite integral and the
// fundamental theorem, techniques of integration, and applications.
// Code outputs were produced by running each snippet.
export const CALC_3: ClassUnit[] = [
  {
    id: 'calc-integration',
    title: 'Integration',
    summary: 'Reverse differentiation, add up infinitely many thin slices with the definite integral, master the main techniques, and use integrals for areas, volumes, work, averages and probabilities.',
    lessons: [
      {
        id: 'calc-antiderivatives',
        title: 'Antiderivatives and initial value problems',
        summary: 'Find antiderivatives by reading derivative rules backwards, fix the constant from one known value, and recover velocity and position from acceleration.',
        blocks: [
          { t: 'p', text: 'So far this class has run in one direction: start with a function and find its rate of change. Science and engineering keep asking the opposite question. A phone’s accelerometer measures acceleration, but the map wants position. A rain gauge logs how fast rain is falling, but a flood model needs how much has fallen. Each time we know a **derivative** and want the function it came from. Undoing differentiation is called **antidifferentiation**, and it is the first half of integration.' },
          { t: 'p', text: 'Start with a concrete case. A cyclist rolls away from a junction with speed v(t) = 2t m/s, so her position s(t) must satisfy s′(t) = 2t. One function with derivative 2t is t². But t² + 5 and t² − 3 work too, because a constant differentiates to 0. The speed says how the position changes, not where it started. One more fact, such as “she started 5 m past the junction”, pins it down: s(t) = t² + 5.' },
          { t: 'box', kind: 'definition', title: 'Antiderivative and indefinite integral', text: [
            'A function F is an **antiderivative** of f on an interval I if F′(x) = f(x) for every x in I.',
            'The **indefinite integral** `∫ f(x) dx = F(x) + C` stands for the whole family of antiderivatives. f(x) is the **integrand**, C is the **constant of integration**, and dx names the variable.',
            'The ∫ sign is a stretched S, for sum: the next lesson explains why.',
          ] },
          { t: 'p', text: 'Is F + C the whole family, or could some quite different antiderivative be hiding somewhere? The mean value theorem, from the lesson on approximation, settles it.' },
          { t: 'box', kind: 'theorem', title: 'Two antiderivatives differ by a constant', text: [
            'If F′(x) = G′(x) for every x in an interval I, then G(x) = F(x) + C for some constant C.',
            'Proof. Let H = G − F, so H′(x) = 0 on I. Take any two points a < b in I. The mean value theorem gives a point c between them with H(b) − H(a) = H′(c) × (b − a) = 0. So H has the same value at every pair of points: it is a constant C.',
            'The word interval matters. On a domain with a gap, such as all x ≠ 0, the constant may be different on each side of the gap.',
          ] },
          { t: 'p', text: 'With that settled, every derivative you know becomes an antiderivative. Differentiating xⁿ⁺¹ gives (n + 1)xⁿ, so to land on plain xⁿ you divide by n + 1. That fails for n = −1, where it would divide by zero, and the logarithm fills the gap: d/dx ln x = 1/x for x > 0. For x < 0 the chain rule gives d/dx ln(−x) = (−1) ÷ (−x) = 1/x as well, so ln|x| covers both sides of 0.' },
          { t: 'box', kind: 'rule', title: 'Basic antiderivatives (constant k ≠ 0, angles in radians)', text: [
            '`∫ xⁿ dx = xⁿ⁺¹ ÷ (n + 1) + C` for every n ≠ −1, including fractions and negatives',
            '`∫ (1/x) dx = ln|x| + C` on any interval that avoids 0',
            '`∫ eᵏˣ dx = eᵏˣ ÷ k + C`, and `∫ aˣ dx = aˣ ÷ ln a + C` for a > 0, a ≠ 1',
            '`∫ cos(kx) dx = sin(kx) ÷ k + C` and `∫ sin(kx) dx = −cos(kx) ÷ k + C`',
            '`∫ sec²x dx = tan x + C`',
            '`∫ 1/(1 + x²) dx = arctan x + C` and `∫ 1/√(1 − x²) dx = arcsin x + C`',
            'Linearity: `∫ (a f(x) + b g(x)) dx = a ∫ f(x) dx + b ∫ g(x) dx` for constants a, b',
          ] },
          { t: 'p', text: 'Each line is proved by differentiating its right-hand side, and that is also how to check your own answers. Linearity is inherited from the derivative. But there is **no product rule** for integrals: ∫ x × x dx = x³/3, whereas (∫ x dx) × (∫ x dx) would give x⁴/4. Reversing the product rule leads to integration by parts, and reversing the chain rule leads to substitution; both come in the lesson on techniques of integration.' },
          {
            t: 'example',
            title: 'Term by term, with awkward powers',
            question: 'Find ∫ (4x³ − 6/x² + 2√x − 5) dx.',
            steps: [
              'Rewrite every term as a power of x first: 4x³ − 6x⁻² + 2x^(1/2) − 5.',
              '4x³: raise the power to 4 and divide by 4, giving x⁴.',
              '−6x⁻²: raise the power to −1 and divide by −1, giving −6x⁻¹ ÷ (−1) = 6x⁻¹ = 6/x.',
              '2x^(1/2): raise the power to 3/2 and divide by 3/2, giving 2 × (2/3)x^(3/2) = (4/3)x^(3/2).',
              '−5 is −5x⁰, which gives −5x.',
              'Check: d/dx [x⁴ + 6/x + (4/3)x^(3/2) − 5x] = 4x³ − 6/x² + 2x^(1/2) − 5 ✓',
            ],
            answer: 'x⁴ + 6/x + (4/3)x^(3/2) − 5x + C, valid for x > 0, where both √x and 1/x exist.'
          },
          {
            t: 'example',
            title: 'Exponentials, trigonometry and logarithms',
            question: 'Find ∫ (3e^(2x) − 4cos(3x) + 1/(2x) + 1/(1 + x²)) dx.',
            steps: [
              '3e^(2x): ∫ e^(2x) dx = e^(2x) ÷ 2, so this term gives (3/2)e^(2x).',
              '−4cos(3x): ∫ cos(3x) dx = sin(3x) ÷ 3, so this term gives −(4/3)sin(3x).',
              '1/(2x) = ½ × (1/x), which gives ½ ln|x|.',
              '1/(1 + x²) gives arctan x, read backwards from the derivative of the inverse tangent.',
              'Check each term by differentiating: 3e^(2x), −4cos(3x), 1/(2x) and 1/(1 + x²) ✓',
              'Someone else may write ½ ln|2x| for the third term. That is also right: ½ ln|2x| = ½ ln 2 + ½ ln|x|, which differs from ours only by the constant ½ ln 2.',
            ],
            answer: '(3/2)e^(2x) − (4/3)sin(3x) + ½ ln|x| + arctan x + C'
          },
          {
            t: 'code',
            title: 'Check an antiderivative by differentiating it numerically',
            code: `import math

def f(x):
    return 4 * x**3 - 6 / x**2 + 2 * math.sqrt(x) - 5

def F(x):          # our answer to the first example (with C = 0)
    return x**4 + 6 / x + (4 / 3) * x**1.5 - 5 * x

def G(x):          # a slip: raised the power of 2√x but forgot to divide
    return x**4 + 6 / x + 2 * x**1.5 - 5 * x

h = 1e-5
print('  x     slope of F     slope of G        f(x)')
for x in [0.5, 1.0, 2.0, 4.0]:
    dF = (F(x + h) - F(x - h)) / (2 * h)
    dG = (G(x + h) - G(x - h)) / (2 * h)
    print(f'{x:3.1f}  {dF:13.6f}  {dG:13.6f}  {f(x):13.6f}')`,
            output: `  x     slope of F     slope of G        f(x)
0.5     -27.085786     -26.378680     -27.085786
1.0      -5.000000      -4.000000      -5.000000
2.0      28.328427      29.742641      28.328427
4.0     254.625000     256.625000     254.625000`,
            explain: [
              'The central difference `(F(x + h) − F(x − h)) ÷ (2h)` from the lesson on rates approximates F′(x) with an error of order h², so with h = 0.00001 it agrees with the true derivative to many decimal places.',
              'The column for F matches f(x) at every x: F really is an antiderivative. The column for G is wrong by 3√x − 2√x = √x, which is 0.707107 at x = 0.5 and 2 at x = 4.',
              'A numerical check cannot prove a formula, but it catches nearly every slip in seconds.',
            ]
          },
          { t: 'check', q: 'A student writes ∫ (x² + 1)² dx = (x² + 1)³ ÷ 3 + C. Is this right? If not, find the correct answer.', a: 'No. Differentiating (x² + 1)³ ÷ 3 needs the chain rule and gives (x² + 1)² × 2x, not (x² + 1)². Expand first: (x² + 1)² = x⁴ + 2x² + 1, so the integral is x⁵/5 + 2x³/3 + x + C. Check: x⁴ + 2x² + 1 ✓' },
          { t: 'p', text: 'An equation such as dy/dx = x² − 1 is the simplest kind of **differential equation**: it gives the derivative and asks for the function. Its solutions are the curves y = x³/3 − x + C, one for each value of C. They are vertical shifts of each other, so at every x they share the same gradient x² − 1 and are flat at x = ±1, the stationary points you would find by curve sketching. Exactly one of them passes through any given point, so one known value, an **initial condition**, picks out a single curve.' },
          {
            t: 'chart',
            chart: {
              title: 'Solutions of dy/dx = x² − 1',
              xlabel: 'x',
              ylabel: 'y',
              series: [
                { kind: 'line', label: 'C = -2', dashed: true, x: [-3, -2.9, -2.8, -2.7, -2.6, -2.5, -2.4, -2.3, -2.2, -2.1, -2, -1.9, -1.8, -1.7, -1.6, -1.5, -1.4, -1.3, -1.2, -1.1, -1, -0.9, -0.8, -0.7, -0.6, -0.5, -0.4, -0.3, -0.2, -0.1, 0, 0.1, 0.2, 0.3, 0.4, 0.5, 0.6, 0.7, 0.8, 0.9, 1, 1.1, 1.2, 1.3, 1.4, 1.5, 1.6, 1.7, 1.8, 1.9, 2, 2.1, 2.2, 2.3, 2.4, 2.5, 2.6, 2.7, 2.8, 2.9, 3], y: [-8, -7.23, -6.517, -5.861, -5.259, -4.708, -4.208, -3.756, -3.349, -2.987, -2.667, -2.386, -2.144, -1.938, -1.765, -1.625, -1.515, -1.432, -1.376, -1.344, -1.333, -1.343, -1.371, -1.414, -1.472, -1.542, -1.621, -1.709, -1.803, -1.9, -2, -2.1, -2.197, -2.291, -2.379, -2.458, -2.528, -2.586, -2.629, -2.657, -2.667, -2.656, -2.624, -2.568, -2.485, -2.375, -2.235, -2.062, -1.856, -1.614, -1.333, -1.013, -0.6507, -0.2443, 0.208, 0.7083, 1.259, 1.861, 2.517, 3.23, 4] },
                { kind: 'line', label: 'C = -1', dashed: true, x: [-3, -2.9, -2.8, -2.7, -2.6, -2.5, -2.4, -2.3, -2.2, -2.1, -2, -1.9, -1.8, -1.7, -1.6, -1.5, -1.4, -1.3, -1.2, -1.1, -1, -0.9, -0.8, -0.7, -0.6, -0.5, -0.4, -0.3, -0.2, -0.1, 0, 0.1, 0.2, 0.3, 0.4, 0.5, 0.6, 0.7, 0.8, 0.9, 1, 1.1, 1.2, 1.3, 1.4, 1.5, 1.6, 1.7, 1.8, 1.9, 2, 2.1, 2.2, 2.3, 2.4, 2.5, 2.6, 2.7, 2.8, 2.9, 3], y: [-7, -6.23, -5.517, -4.861, -4.259, -3.708, -3.208, -2.756, -2.349, -1.987, -1.667, -1.386, -1.144, -0.9377, -0.7653, -0.625, -0.5147, -0.4323, -0.376, -0.3437, -0.3333, -0.343, -0.3707, -0.4143, -0.472, -0.5417, -0.6213, -0.709, -0.8027, -0.9003, -1, -1.1, -1.197, -1.291, -1.379, -1.458, -1.528, -1.586, -1.629, -1.657, -1.667, -1.656, -1.624, -1.568, -1.485, -1.375, -1.235, -1.062, -0.856, -0.6137, -0.3333, -0.013, 0.3493, 0.7557, 1.208, 1.708, 2.259, 2.861, 3.517, 4.23, 5] },
                { kind: 'line', label: 'C = 0', dashed: true, x: [-3, -2.9, -2.8, -2.7, -2.6, -2.5, -2.4, -2.3, -2.2, -2.1, -2, -1.9, -1.8, -1.7, -1.6, -1.5, -1.4, -1.3, -1.2, -1.1, -1, -0.9, -0.8, -0.7, -0.6, -0.5, -0.4, -0.3, -0.2, -0.1, 0, 0.1, 0.2, 0.3, 0.4, 0.5, 0.6, 0.7, 0.8, 0.9, 1, 1.1, 1.2, 1.3, 1.4, 1.5, 1.6, 1.7, 1.8, 1.9, 2, 2.1, 2.2, 2.3, 2.4, 2.5, 2.6, 2.7, 2.8, 2.9, 3], y: [-6, -5.23, -4.517, -3.861, -3.259, -2.708, -2.208, -1.756, -1.349, -0.987, -0.6667, -0.3863, -0.144, 0.06233, 0.2347, 0.375, 0.4853, 0.5677, 0.624, 0.6563, 0.6667, 0.657, 0.6293, 0.5857, 0.528, 0.4583, 0.3787, 0.291, 0.1973, 0.09967, 0, -0.09967, -0.1973, -0.291, -0.3787, -0.4583, -0.528, -0.5857, -0.6293, -0.657, -0.6667, -0.6563, -0.624, -0.5677, -0.4853, -0.375, -0.2347, -0.06233, 0.144, 0.3863, 0.6667, 0.987, 1.349, 1.756, 2.208, 2.708, 3.259, 3.861, 4.517, 5.23, 6] },
                { kind: 'line', label: 'C = 1', dashed: true, x: [-3, -2.9, -2.8, -2.7, -2.6, -2.5, -2.4, -2.3, -2.2, -2.1, -2, -1.9, -1.8, -1.7, -1.6, -1.5, -1.4, -1.3, -1.2, -1.1, -1, -0.9, -0.8, -0.7, -0.6, -0.5, -0.4, -0.3, -0.2, -0.1, 0, 0.1, 0.2, 0.3, 0.4, 0.5, 0.6, 0.7, 0.8, 0.9, 1, 1.1, 1.2, 1.3, 1.4, 1.5, 1.6, 1.7, 1.8, 1.9, 2, 2.1, 2.2, 2.3, 2.4, 2.5, 2.6, 2.7, 2.8, 2.9, 3], y: [-5, -4.23, -3.517, -2.861, -2.259, -1.708, -1.208, -0.7557, -0.3493, 0.013, 0.3333, 0.6137, 0.856, 1.062, 1.235, 1.375, 1.485, 1.568, 1.624, 1.656, 1.667, 1.657, 1.629, 1.586, 1.528, 1.458, 1.379, 1.291, 1.197, 1.1, 1, 0.9003, 0.8027, 0.709, 0.6213, 0.5417, 0.472, 0.4143, 0.3707, 0.343, 0.3333, 0.3437, 0.376, 0.4323, 0.5147, 0.625, 0.7653, 0.9377, 1.144, 1.386, 1.667, 1.987, 2.349, 2.756, 3.208, 3.708, 4.259, 4.861, 5.517, 6.23, 7] },
                { kind: 'line', label: 'C = 2', dashed: true, x: [-3, -2.9, -2.8, -2.7, -2.6, -2.5, -2.4, -2.3, -2.2, -2.1, -2, -1.9, -1.8, -1.7, -1.6, -1.5, -1.4, -1.3, -1.2, -1.1, -1, -0.9, -0.8, -0.7, -0.6, -0.5, -0.4, -0.3, -0.2, -0.1, 0, 0.1, 0.2, 0.3, 0.4, 0.5, 0.6, 0.7, 0.8, 0.9, 1, 1.1, 1.2, 1.3, 1.4, 1.5, 1.6, 1.7, 1.8, 1.9, 2, 2.1, 2.2, 2.3, 2.4, 2.5, 2.6, 2.7, 2.8, 2.9, 3], y: [-4, -3.23, -2.517, -1.861, -1.259, -0.7083, -0.208, 0.2443, 0.6507, 1.013, 1.333, 1.614, 1.856, 2.062, 2.235, 2.375, 2.485, 2.568, 2.624, 2.656, 2.667, 2.657, 2.629, 2.586, 2.528, 2.458, 2.379, 2.291, 2.197, 2.1, 2, 1.9, 1.803, 1.709, 1.621, 1.542, 1.472, 1.414, 1.371, 1.343, 1.333, 1.344, 1.376, 1.432, 1.515, 1.625, 1.765, 1.938, 2.144, 2.386, 2.667, 2.987, 3.349, 3.756, 4.208, 4.708, 5.259, 5.861, 6.517, 7.23, 8] },
                { kind: 'line', label: 'y(2) = 1, so C = 1/3', x: [-3, -2.9, -2.8, -2.7, -2.6, -2.5, -2.4, -2.3, -2.2, -2.1, -2, -1.9, -1.8, -1.7, -1.6, -1.5, -1.4, -1.3, -1.2, -1.1, -1, -0.9, -0.8, -0.7, -0.6, -0.5, -0.4, -0.3, -0.2, -0.1, 0, 0.1, 0.2, 0.3, 0.4, 0.5, 0.6, 0.7, 0.8, 0.9, 1, 1.1, 1.2, 1.3, 1.4, 1.5, 1.6, 1.7, 1.8, 1.9, 2, 2.1, 2.2, 2.3, 2.4, 2.5, 2.6, 2.7, 2.8, 2.9, 3], y: [-5.667, -4.896, -4.184, -3.528, -2.925, -2.375, -1.875, -1.422, -1.016, -0.6537, -0.3333, -0.053, 0.1893, 0.3957, 0.568, 0.7083, 0.8187, 0.901, 0.9573, 0.9897, 1, 0.9903, 0.9627, 0.919, 0.8613, 0.7917, 0.712, 0.6243, 0.5307, 0.433, 0.3333, 0.2337, 0.136, 0.04233, -0.04533, -0.125, -0.1947, -0.2523, -0.296, -0.3237, -0.3333, -0.323, -0.2907, -0.2343, -0.152, -0.04167, 0.09867, 0.271, 0.4773, 0.7197, 1, 1.32, 1.683, 2.089, 2.541, 3.042, 3.592, 4.194, 4.851, 5.563, 6.333] }
              ],
              marks: [{ x: 2, y: 1, label: 'y(2) = 1' }],
            }
          },
          { t: 'box', kind: 'method', title: 'Solving an initial value problem dy/dx = f(x), y(x₀) = y₀', text: [
            '1. Find the general solution y = F(x) + C, where F is any antiderivative of f.',
            '2. Put in the initial condition: y₀ = F(x₀) + C, so C = y₀ − F(x₀).',
            '3. Write the particular solution, and check both the equation and the condition.',
            '4. State where it is valid: the largest interval containing x₀ on which f is defined.',
            'For a second-order problem y″ = f(x), integrate twice. Two constants appear, so two conditions are needed, usually y(x₀) and y′(x₀).',
          ] },
          {
            t: 'example',
            title: 'An initial value problem',
            question: 'Solve dy/dx = 6x² − 4/x² with y(1) = 5.',
            steps: [
              'Rewrite: 6x² − 4x⁻².',
              'General solution: y = 6 × x³/3 − 4 × x⁻¹/(−1) + C = 2x³ + 4/x + C.',
              'Initial condition: at x = 1, 2 + 4 + C = 5, so C = −1.',
              'Check: dy/dx = 6x² − 4/x² ✓ and y(1) = 2 + 4 − 1 = 5 ✓',
              'Validity: 4/x² is undefined at x = 0, and the condition is given at x = 1 > 0, so the solution lives on x > 0. Nothing at x = 1 can tell us about the constant for x < 0.',
            ],
            answer: 'y = 2x³ + 4/x − 1 for x > 0'
          },
          { t: 'p', text: 'Motion is where antiderivatives earn their keep. Write s(t) for position along a straight line, v(t) = s′(t) for velocity and a(t) = v′(t) = s″(t) for acceleration. Going backwards, velocity is an antiderivative of acceleration and position is an antiderivative of velocity. Each step brings a constant with a physical meaning: the first is the velocity at t = 0, the second the position at t = 0.' },
          { t: 'p', text: 'With constant acceleration a, one antiderivative gives v = u + at, where u is the starting velocity, and a second gives s = s₀ + ut + ½at². The constant-acceleration formulas you may have learnt by heart are just two antiderivatives, and the same two steps work when the acceleration varies.' },
          {
            t: 'example',
            title: 'A train leaving a station',
            question: 'An electric train starts from rest at s = 0 with acceleration a(t) = 0.9 − 0.06t m/s² for 0 ≤ t ≤ 15 s. Find its velocity and position at t = 15 s.',
            steps: [
              'Velocity: v(t) = 0.9t − 0.03t² + C₁. At rest at t = 0, so C₁ = 0.',
              'Position: s(t) = 0.45t² − 0.01t³ + C₂. It starts at s = 0, so C₂ = 0.',
              'a(15) = 0.9 − 0.9 = 0, so v′(15) = 0: the velocity has stopped rising and reaches its largest value at t = 15.',
              'v(15) = 0.9 × 15 − 0.03 × 225 = 13.5 − 6.75 = 6.75 m/s.',
              's(15) = 0.45 × 225 − 0.01 × 3375 = 101.25 − 33.75 = 67.5 m.',
              'Sense check: the average speed is 67.5 ÷ 15 = 4.5 m/s, between the starting speed 0 and the final 6.75 m/s ✓',
            ],
            answer: 'v(15) = 6.75 m/s (24.3 km/h) and s(15) = 67.5 m'
          },
          {
            t: 'code',
            title: 'From accelerometer readings to position',
            code: `def accel(t):
    return 0.9 - 0.06 * t       # m/s², the train from the example

def accumulate(dt, t_end=15.0):
    t, v, s = 0.0, 0.0, 0.0
    for step in range(round(t_end / dt)):
        s = s + v * dt           # position grows by velocity x time
        v = v + accel(t) * dt    # velocity grows by acceleration x time
        t = t + dt
    return v, s

for dt in [0.1, 0.01, 0.001]:
    v, s = accumulate(dt)
    print(f'dt = {dt:<6} v(15) = {v:.4f} m/s   s(15) = {s:.4f} m')
v_exact = 0.9 * 15 - 0.03 * 15**2
s_exact = 0.45 * 15**2 - 0.01 * 15**3
print(f'exact       v(15) = {v_exact:.4f} m/s   s(15) = {s_exact:.4f} m')`,
            output: `dt = 0.1    v(15) = 6.7950 m/s   s(15) = 67.4970 m
dt = 0.01   v(15) = 6.7545 m/s   s(15) = 67.5000 m
dt = 0.001  v(15) = 6.7505 m/s   s(15) = 67.5000 m
exact       v(15) = 6.7500 m/s   s(15) = 67.5000 m`,
            explain: [
              'This is what navigation software does with sensor readings: over a short time dt the velocity changes by about a × dt and the position by about v × dt, and the loop adds up those small changes.',
              'Each slice uses the acceleration at its start. Here the acceleration is falling, so that value is slightly too big and the velocity overshoots: by 0.045, 0.0045 and 0.0005 m/s. Ten times smaller dt, ten times smaller error. This is Euler’s method, which returns in the lesson on first-order differential equations.',
              'Adding up thin slices and antidifferentiating give the same answer. That is no coincidence: it is the fundamental theorem of calculus, the heart of the next lesson.',
            ]
          },
          {
            t: 'code',
            title: 'A ball thrown upwards',
            code: `import math
from bedrock import plot, show

g, u, s0 = 9.81, 12.0, 1.5    # m/s², launch speed (m/s), launch height (m)

def v(t):
    return u - g * t                     # antiderivative of a = -g, v(0) = u

def s(t):
    return s0 + u * t - 0.5 * g * t**2   # antiderivative of v, s(0) = s0

t_top = u / g                                   # v(t) = 0 at the top
t_land = (u + math.sqrt(u**2 + 2 * g * s0)) / g  # s(t) = 0
print(f'top:     t = {t_top:.3f} s, height = {s(t_top):.3f} m')
print(f'landing: t = {t_land:.3f} s, speed = {abs(v(t_land)):.3f} m/s')

ts = [t_land * i / 100 for i in range(101)]
plot(ts, [s(t) for t in ts], label='height s(t)')
plot(ts, [v(t) for t in ts], label='velocity v(t)')
show(title='A ball thrown upwards', xlabel='time (s)', ylabel='m or m/s')`,
            output: `top:     t = 1.223 s, height = 8.839 m
landing: t = 2.566 s, speed = 13.169 m/s`,
            explain: [
              'Up is positive, so gravity gives a = −9.81 m/s². Integrating once, with v(0) = 12, gives v(t) = 12 − 9.81t; integrating again, with s(0) = 1.5, gives s(t) = 1.5 + 12t − 4.905t².',
              'The top is where v(t) = 0, at t = 12 ÷ 9.81 ≈ 1.223 s. The landing time is the positive root of the quadratic s(t) = 0.',
              'The landing speed equals √(u² + 2g s₀) = √173.43, a result you could also get from energy conservation: a good cross-check.',
            ]
          },
          { t: 'note', text: 'Three habits prevent most mistakes. Always write + C on an indefinite integral. Rewrite roots and fractions as powers before integrating (1/x² is x⁻², whose antiderivative is −1/x, not ln x²). And check every answer by differentiating it.' },
          { t: 'p', text: 'Looking ahead: every continuous function has an antiderivative (the next lesson proves it), but not always one built from familiar functions; e^(−x²), the bell-curve shape, is the famous example. And in the lesson on first-order differential equations the rate will depend on y too, as in dy/dt = ky, with one constant still fixed by one condition.' },
        ],
        practice: [
          {
            q: 'Find ∫ (x³ − 2)² ÷ x² dx.',
            a: 'Expand and divide first: (x⁶ − 4x³ + 4) ÷ x² = x⁴ − 4x + 4x⁻². Integrate term by term: x⁵/5 − 2x² + 4x⁻¹ ÷ (−1) = x⁵/5 − 2x² − 4/x + C. Check: x⁴ − 4x + 4/x² ✓ (valid on x > 0 or on x < 0).'
          },
          {
            q: 'Solve dy/dx = 4e^(2x) + sin x with y(0) = 3.',
            a: 'General solution: y = 2e^(2x) − cos x + C. At x = 0: 2 − 1 + C = 3, so C = 2. y = 2e^(2x) − cos x + 2. Check: dy/dx = 4e^(2x) + sin x ✓ and y(0) = 2 − 1 + 2 = 3 ✓'
          },
          {
            q: 'A lift starts from rest at ground level with acceleration a(t) = 1.2 − 0.4t m/s² for 0 ≤ t ≤ 3 s. Find its velocity and height at t = 3 s.',
            a: 'v(t) = 1.2t − 0.2t² (C = 0, starting from rest), so v(3) = 3.6 − 1.8 = 1.8 m/s. s(t) = 0.6t² − (0.2/3)t³ (C = 0, starting at ground level), so s(3) = 5.4 − 1.8 = 3.6 m.'
          },
          {
            q: 'A curve has y″ = 6x − 2, passes through (0, 1) and has gradient 4 there. Find its equation.',
            a: 'Integrate once: y′ = 3x² − 2x + C₁, and y′(0) = 4 gives C₁ = 4. Integrate again: y = x³ − x² + 4x + C₂, and y(0) = 1 gives C₂ = 1. So y = x³ − x² + 4x + 1. Check: y″ = 6x − 2 ✓'
          },
        ],
        exercises: [
          {
            task: 'A particle moves along a line with acceleration a(t) = 6t − 4 m/s². At t = 0 its velocity is 3 m/s and its position is 1 m. Work out v(t) and s(t) by hand, code them as functions, and print one line for each t = 0, 1, 2, 3 in the format `t = 2: v = 7.0 m/s, s = 7.0 m` (one decimal place).',
            starter: `def v(t):
    return 0.0      # replace with the antiderivative of 6t - 4, v(0) = 3

def s(t):
    return 0.0      # replace with the antiderivative of v, s(0) = 1

for t in range(4):
    print(f't = {t}: v = {v(t):.1f} m/s, s = {s(t):.1f} m')`,
            hint: 'Integrate 6t − 4 to get 3t² − 4t + C₁ and choose C₁ so that v(0) = 3. Then integrate v(t) and choose the second constant so that s(0) = 1.',
            solution: `def v(t):
    return 3 * t**2 - 4 * t + 3

def s(t):
    return t**3 - 2 * t**2 + 3 * t + 1

for t in range(4):
    print(f't = {t}: v = {v(t):.1f} m/s, s = {s(t):.1f} m')`,
            output: `t = 0: v = 3.0 m/s, s = 1.0 m
t = 1: v = 2.0 m/s, s = 3.0 m
t = 2: v = 7.0 m/s, s = 7.0 m
t = 3: v = 18.0 m/s, s = 19.0 m`
          },
          {
            task: 'Four candidates are offered as antiderivatives of f(x) = 1/(1 + x²) on x > 0: A(x) = arctan x, B(x) = arctan x + 2, C(x) = ½ ln(1 + x²) and D(x) = −arctan(1/x). Test each one with the central difference (F(x + h) − F(x − h)) ÷ (2h), h = 0.00001, at x = 0.5, 1, 2 and 3. A candidate passes if the difference from f(x) is below 0.000001 at all four points. Print four lines like `A: True`.',
            starter: `import math

def f(x):
    return 1 / (1 + x**2)

candidates = {
    'A': lambda x: math.atan(x),
    'B': lambda x: math.atan(x) + 2,
    'C': lambda x: 0.5 * math.log(1 + x**2),
    'D': lambda x: -math.atan(1 / x),
}

h = 1e-5
for name, F in candidates.items():
    ok = False      # test F at 0.5, 1, 2 and 3 here
    print(f'{name}: {ok}')`,
            hint: 'Inside the loop, start with `ok = True`, then for each x compute the central difference and set `ok = False` if `abs(slope - f(x)) >= 1e-6`.',
            solution: `import math

def f(x):
    return 1 / (1 + x**2)

candidates = {
    'A': lambda x: math.atan(x),
    'B': lambda x: math.atan(x) + 2,
    'C': lambda x: 0.5 * math.log(1 + x**2),
    'D': lambda x: -math.atan(1 / x),
}

h = 1e-5
for name, F in candidates.items():
    ok = True
    for x in [0.5, 1, 2, 3]:
        slope = (F(x + h) - F(x - h)) / (2 * h)
        if abs(slope - f(x)) >= 1e-6:
            ok = False
    print(f'{name}: {ok}')`,
            output: `A: True
B: True
C: False
D: True`
          },
          {
            task: 'Solve the initial value problem dy/dx = 3x² − 4x + 1, y(2) = 5 in code. Write F(x), one antiderivative of 3x² − 4x + 1, let Python find the constant from C = y₀ − F(x₀), and print two lines: `C = 3.0` style (one decimal place) and then the value of the solution at x = 4 as `y(4) = 39.0` style.',
            starter: `def F(x):
    return 0.0      # an antiderivative of 3x² - 4x + 1

x0, y0 = 2, 5
C = 0.0             # use the initial condition

def y(x):
    return F(x) + C

print(f'C = {C:.1f}')
print(f'y(4) = {y(4):.1f}')`,
            hint: 'F(x) = x³ − 2x² + x works. Then C = y0 − F(x0).',
            solution: `def F(x):
    return x**3 - 2 * x**2 + x

x0, y0 = 2, 5
C = y0 - F(x0)

def y(x):
    return F(x) + C

print(f'C = {C:.1f}')
print(f'y(4) = {y(4):.1f}')`,
            output: `C = 3.0
y(4) = 39.0`
          },
        ]
      },
      {
        id: 'calc-definite-integrals',
        title: 'The definite integral and the fundamental theorem',
        summary: 'Define the definite integral as a limit of Riemann sums, evaluate it with the fundamental theorem of calculus, find areas between curves, and estimate integrals with the trapezium and Simpson’s rules.',
        blocks: [
          { t: 'p', text: 'Water runs into a tank at 3 litres per minute for 4 minutes: 3 × 4 = 12 litres, the **area** of a rectangle on a graph of rate against time. If the rate changes, say r(t) = 4t − t² litres per minute, cut the time into thin strips. Over each strip the rate hardly changes, so adding up strip areas gives nearly the total. This lesson makes that exact (the Learn topic Integration as area is the gentle version).' },
          { t: 'p', text: 'Cut [a, b] into n strips of equal width Δx = (b − a)/n, with edges a = x₀ < x₁ < … < xₙ = b. In strip k pick a sample point xₖ* and use f(xₖ*) as its height. The total of the strip areas is a **Riemann sum**, `Σ f(xₖ*) Δx`. Taking xₖ* at the left edge, the right edge or the midpoint gives the left, right and midpoint sums.' },
          {
            t: 'chart',
            chart: {
              title: 'Left and right sums for ∫₀² x² dx with 8 strips',
              xlabel: 'x',
              ylabel: 'y',
              series: [
                { kind: 'line', label: 'y = x²', x: [0, 0.04, 0.08, 0.12, 0.16, 0.2, 0.24, 0.28, 0.32, 0.36, 0.4, 0.44, 0.48, 0.52, 0.56, 0.6, 0.64, 0.68, 0.72, 0.76, 0.8, 0.84, 0.88, 0.92, 0.96, 1, 1.04, 1.08, 1.12, 1.16, 1.2, 1.24, 1.28, 1.32, 1.36, 1.4, 1.44, 1.48, 1.52, 1.56, 1.6, 1.64, 1.68, 1.72, 1.76, 1.8, 1.84, 1.88, 1.92, 1.96, 2], y: [0, 0.0016, 0.0064, 0.0144, 0.0256, 0.04, 0.0576, 0.0784, 0.1024, 0.1296, 0.16, 0.1936, 0.2304, 0.2704, 0.3136, 0.36, 0.4096, 0.4624, 0.5184, 0.5776, 0.64, 0.7056, 0.7744, 0.8464, 0.9216, 1, 1.082, 1.166, 1.254, 1.346, 1.44, 1.538, 1.638, 1.742, 1.85, 1.96, 2.074, 2.19, 2.31, 2.434, 2.56, 2.69, 2.822, 2.958, 3.098, 3.24, 3.386, 3.534, 3.686, 3.842, 4] },
                { kind: 'line', label: 'left-edge heights (sum 2.1875)', dashed: true, x: [0, 0.25, 0.25, 0.5, 0.5, 0.75, 0.75, 1, 1, 1.25, 1.25, 1.5, 1.5, 1.75, 1.75, 2], y: [0, 0, 0.0625, 0.0625, 0.25, 0.25, 0.5625, 0.5625, 1, 1, 1.562, 1.562, 2.25, 2.25, 3.062, 3.062] },
                { kind: 'line', label: 'right-edge heights (sum 3.1875)', dashed: true, x: [0, 0.25, 0.25, 0.5, 0.5, 0.75, 0.75, 1, 1, 1.25, 1.25, 1.5, 1.5, 1.75, 1.75, 2], y: [0.0625, 0.0625, 0.25, 0.25, 0.5625, 0.5625, 1, 1, 1.562, 1.562, 2.25, 2.25, 3.062, 3.062, 4, 4] }
              ],
            }
          },
          { t: 'p', text: 'For a rising curve, left-edge rectangles sit under the curve and right-edge rectangles poke above it, so the true area is trapped between the two sums. Their gap is (f(b) − f(a)) × Δx, here 4 × 0.25 = 1, and it halves each time n doubles.' },
          { t: 'box', kind: 'definition', title: 'The definite integral', text: [
            '`∫ₐᵇ f(x) dx = lim (n → ∞) Σₖ f(xₖ*) Δx`, provided the limit exists and is the same for every choice of sample points. f is then **integrable** on [a, b].',
            'Every continuous function on a closed interval is integrable, and so is one with finitely many jumps.',
            'a and b are the **limits of integration**; x is a dummy letter, so ∫₀² t² dt = ∫₀² x² dx.',
            'Where f(x) < 0 the strips count negatively, so the integral is the **signed area**: area above the axis minus area below it.',
          ] },
          {
            t: 'example',
            title: 'An integral straight from the definition',
            question: 'Use right sums to find ∫₀² x² dx exactly.',
            steps: [
              'With n strips, Δx = 2/n and the right edges are xₖ = 2k/n for k = 1, …, n.',
              'Rₙ = Σ (2k/n)² × (2/n) = (8/n³) × Σ k².',
              'Use the sum of squares: 1² + 2² + … + n² = n(n + 1)(2n + 1)/6.',
              'So Rₙ = (8/n³) × n(n + 1)(2n + 1)/6 = (4/3)(1 + 1/n)(2 + 1/n).',
              'Check n = 8: (4/3)(1.125)(2.125) = 3.1875, matching the chart.',
              'As n → ∞, 1/n → 0 and Rₙ → (4/3)(1)(2) = 8/3.',
            ],
            answer: '∫₀² x² dx = 8/3 ≈ 2.6667'
          },
          {
            t: 'code',
            title: 'Left, right and midpoint sums closing in',
            code: `def f(x):
    return x**2

def riemann(f, a, b, n, where):
    dx = (b - a) / n
    shift = {'left': 0.0, 'mid': 0.5, 'right': 1.0}[where]
    return sum(f(a + (k + shift) * dx) for k in range(n)) * dx

exact = 8 / 3
print('    n      left     right       mid   mid error')
for n in [4, 16, 64, 256]:
    L = riemann(f, 0, 2, n, 'left')
    R = riemann(f, 0, 2, n, 'right')
    M = riemann(f, 0, 2, n, 'mid')
    print(f'{n:5d}  {L:8.5f}  {R:8.5f}  {M:8.5f}  {exact - M:10.7f}')
print(f'exact  {exact:.5f}')`,
            output: `    n      left     right       mid   mid error
    4   1.75000   3.75000   2.62500   0.0416667
   16   2.42188   2.92188   2.66406   0.0026042
   64   2.60449   2.72949   2.66650   0.0001628
  256   2.65106   2.68231   2.66666   0.0000102
exact  2.66667`,
            explain: [
              '`shift` places the sample point in strip k at a + (k + shift)Δx: 0 for the left edge, ½ for the midpoint, 1 for the right edge.',
              'Multiplying n by 4 cuts the left and right errors by about 4 but the midpoint error by about 16: the midpoint’s overshoot on one half of each strip nearly cancels its shortfall on the other, leaving an error proportional to Δx².',
              'For n = 4 the right sum is 3.75 = (4/3)(1.25)(2.25), as the example’s formula says.',
            ]
          },
          { t: 'box', kind: 'rule', title: 'Properties of the definite integral (inherited from sums)', text: [
            'Linearity: `∫ₐᵇ (αf + βg) dx = α∫ₐᵇ f dx + β∫ₐᵇ g dx`.',
            'Joining intervals: `∫ₐᶜ f dx = ∫ₐᵇ f dx + ∫ᵇᶜ f dx`.',
            '`∫ₐᵃ f dx = 0`, and swapping the limits changes the sign: `∫ᵇₐ f dx = −∫ₐᵇ f dx`.',
            'Comparison: if f(x) ≤ g(x) on [a, b] then ∫ₐᵇ f dx ≤ ∫ₐᵇ g dx. In particular, if m ≤ f(x) ≤ M there, then m(b − a) ≤ ∫ₐᵇ f dx ≤ M(b − a).',
          ] },
          { t: 'p', text: 'Limits of sums are slow, and the sum-of-squares trick fails for most functions. The shortcut comes from watching area pile up. Define the **area function** A(x) = ∫ₐˣ f(t) dt, the area from a up to a moving edge x. Push the edge on by a small h: the extra sliver is nearly a rectangle of height f(x) and width h, so A(x + h) − A(x) ≈ f(x)h, suggesting A′(x) = f(x). Area grows at the rate of the height.' },
          { t: 'box', kind: 'theorem', title: 'The fundamental theorem of calculus', text: [
            'Part 1. If f is continuous on [a, b] and A(x) = ∫ₐˣ f(t) dt, then A is differentiable and A′(x) = f(x).',
            'Part 2. If f is continuous on [a, b] and F is any antiderivative of f there, then `∫ₐᵇ f(x) dx = F(b) − F(a)`, written `[F(x)]ₐᵇ`.',
            'Proof of part 1. For small h > 0, let m and M be the smallest and largest values of f on [x, x + h]. By the comparison rule, mh ≤ A(x + h) − A(x) ≤ Mh, so the difference quotient (A(x + h) − A(x))/h lies between m and M. As h → 0, continuity squeezes both m and M to f(x). (For h < 0 the argument is the same.)',
            'Proof of part 2. A and F are both antiderivatives of f, so A = F + C by the theorem of the previous lesson. A(a) = 0 gives C = −F(a), so ∫ₐᵇ f dx = A(b) = F(b) − F(a).',
          ] },
          { t: 'note', text: 'Part 1 says every continuous function has an antiderivative, namely its area function, even when no formula exists. Part 2 turns a limit of sums into two evaluations of F, and the + C cancels, so it can be left out. Differentiation and integration undo each other.' },
          {
            t: 'example',
            title: 'Three definite integrals',
            question: 'Evaluate (a) ∫₀² x² dx, (b) ∫₀^π sin x dx and (c) ∫₁⁴ (3√x − 2/x) dx.',
            steps: [
              '(a) [x³/3]₀² = 8/3: the value the definition gave after a page of algebra.',
              '(b) F(x) = −cos x, so [−cos x]₀^π = −cos π − (−cos 0) = 1 + 1 = 2. One arch of the sine curve has area exactly 2.',
              '(c) 3x^(1/2) has antiderivative 2x^(3/2), and 2/x has 2 ln x (x > 0 here).',
              '[2x^(3/2) − 2 ln x]₁⁴ = (2 × 8 − 2 ln 4) − (2 × 1 − 0) = 14 − 2 ln 4.',
              'Since ln 4 = 2 ln 2, this is 14 − 4 ln 2 ≈ 14 − 2.7726 = 11.2274.',
              'Sense check for (c): on [1, 4] the integrand rises from 1 to 5.5, so the answer must lie between 3 × 1 = 3 and 3 × 5.5 = 16.5 ✓',
            ],
            answer: '(a) 8/3, (b) 2, (c) 14 − 4 ln 2 ≈ 11.227'
          },
          { t: 'check', q: 'Water runs into a tank at r(t) = 4t − t² litres per minute for 0 ≤ t ≤ 4. How much water flows in?', a: '∫₀⁴ (4t − t²) dt = [2t² − t³/3]₀⁴ = 32 − 64/3 = 32/3 ≈ 10.67 litres. Units check: litres per minute × minutes = litres.' },
          { t: 'check', q: 'Find d/dx ∫₁^(x²) √(1 + t³) dt. (There is no formula for the antiderivative, but you do not need one.)', a: 'Let A(u) = ∫₁ᵘ √(1 + t³) dt, so A′(u) = √(1 + u³) by part 1. The integral is A(x²), so by the chain rule its derivative is A′(x²) × 2x = 2x√(1 + x⁶).' },
          {
            t: 'code',
            title: 'Watching the fundamental theorem happen',
            code: `import math
from bedrock import plot, show

n = 1000
xs = [2 * math.pi * k / n for k in range(n + 1)]
dx = xs[1] - xs[0]
A = [0.0]                      # A(x) = area under cos t from 0 to x
for k in range(n):
    strip = (math.cos(xs[k]) + math.cos(xs[k + 1])) / 2 * dx
    A.append(A[-1] + strip)

print('     x      A(x)     sin x  slope of A     cos x')
for k in [100, 300, 550, 800]:
    slope = (A[k + 1] - A[k - 1]) / (2 * dx)
    x = xs[k]
    print(f'{x:6.4f}  {A[k]:8.5f}  {math.sin(x):8.5f}'
          f'  {slope:10.5f}  {math.cos(x):8.5f}')

plot(xs, [math.cos(x) for x in xs], label='f(x) = cos x')
plot(xs, A, label='area function A(x)')
show(title='The area function of cos x', xlabel='x', ylabel='y')`,
            output: `     x      A(x)     sin x  slope of A     cos x
0.6283   0.58778   0.58779     0.80901   0.80902
1.8850   0.95105   0.95106    -0.30901  -0.30902
3.4558  -0.30902  -0.30902    -0.95105  -0.95106
5.0265  -0.95105  -0.95106     0.30901   0.30902`,
            explain: [
              'The loop builds the area function from 0 to 2π, one thin trapezium at a time. No antiderivative is used anywhere.',
              'Yet A(x) agrees with sin x to within 0.00001 (part 2: A(x) = sin x − sin 0), and the slope of A agrees with cos x just as well (part 1: A′ = f).',
              'On the chart, A rises while cos x is positive, peaks where cos x crosses zero at π/2, and falls while cos x is negative: the area below the axis counts negatively.',
            ]
          },
          { t: 'p', text: 'Signed area is right for net change, such as displacement from velocity. For the actual **area between two curves**, take thin vertical strips: each has height (top curve − bottom curve) and width dx, whatever the signs of the curves themselves.' },
          { t: 'box', kind: 'method', title: 'Area between two curves', text: [
            '1. Sketch both curves and solve f(x) = g(x) to find where they cross.',
            '2. On each interval between crossings, decide which curve is on top.',
            '3. Integrate (top − bottom) over each interval and add. In one line: `area = ∫ₐᵇ |f(x) − g(x)| dx`.',
          ] },
          {
            t: 'chart',
            chart: {
              title: 'The region between y = 4 − x² and y = x + 2',
              xlabel: 'x',
              ylabel: 'y',
              series: [
                { kind: 'line', label: 'y = 4 − x² (top)', x: [-3, -2.9, -2.8, -2.7, -2.6, -2.5, -2.4, -2.3, -2.2, -2.1, -2, -1.9, -1.8, -1.7, -1.6, -1.5, -1.4, -1.3, -1.2, -1.1, -1, -0.9, -0.8, -0.7, -0.6, -0.5, -0.4, -0.3, -0.2, -0.1, 0, 0.1, 0.2, 0.3, 0.4, 0.5, 0.6, 0.7, 0.8, 0.9, 1, 1.1, 1.2, 1.3, 1.4, 1.5, 1.6, 1.7, 1.8, 1.9, 2], y: [-5, -4.41, -3.84, -3.29, -2.76, -2.25, -1.76, -1.29, -0.84, -0.41, 0, 0.39, 0.76, 1.11, 1.44, 1.75, 2.04, 2.31, 2.56, 2.79, 3, 3.19, 3.36, 3.51, 3.64, 3.75, 3.84, 3.91, 3.96, 3.99, 4, 3.99, 3.96, 3.91, 3.84, 3.75, 3.64, 3.51, 3.36, 3.19, 3, 2.79, 2.56, 2.31, 2.04, 1.75, 1.44, 1.11, 0.76, 0.39, 0] },
                { kind: 'line', label: 'y = x + 2 (bottom)', x: [-3, -2.9, -2.8, -2.7, -2.6, -2.5, -2.4, -2.3, -2.2, -2.1, -2, -1.9, -1.8, -1.7, -1.6, -1.5, -1.4, -1.3, -1.2, -1.1, -1, -0.9, -0.8, -0.7, -0.6, -0.5, -0.4, -0.3, -0.2, -0.1, 0, 0.1, 0.2, 0.3, 0.4, 0.5, 0.6, 0.7, 0.8, 0.9, 1, 1.1, 1.2, 1.3, 1.4, 1.5, 1.6, 1.7, 1.8, 1.9, 2], y: [-1, -0.9, -0.8, -0.7, -0.6, -0.5, -0.4, -0.3, -0.2, -0.1, 0, 0.1, 0.2, 0.3, 0.4, 0.5, 0.6, 0.7, 0.8, 0.9, 1, 1.1, 1.2, 1.3, 1.4, 1.5, 1.6, 1.7, 1.8, 1.9, 2, 2.1, 2.2, 2.3, 2.4, 2.5, 2.6, 2.7, 2.8, 2.9, 3, 3.1, 3.2, 3.3, 3.4, 3.5, 3.6, 3.7, 3.8, 3.9, 4] }
              ],
              marks: [{ x: -2, y: 0, label: '(−2, 0)' }, { x: 1, y: 3, label: '(1, 3)' }],
            }
          },
          {
            t: 'example',
            title: 'Area enclosed by a parabola and a line',
            question: 'Find the area of the region enclosed by y = 4 − x² and y = x + 2.',
            steps: [
              'Crossings: 4 − x² = x + 2 gives x² + x − 2 = 0, so (x + 2)(x − 1) = 0 and x = −2 or x = 1. The points are (−2, 0) and (1, 3).',
              'Top curve: at x = 0 the parabola is at 4 and the line at 2, so the parabola is on top throughout (−2, 1).',
              'Height of a strip: (4 − x²) − (x + 2) = 2 − x − x².',
              'Antiderivative: 2x − x²/2 − x³/3.',
              'At x = 1: 2 − 1/2 − 1/3 = 7/6. At x = −2: −4 − 2 + 8/3 = −10/3.',
              'Area = 7/6 − (−10/3) = 7/6 + 20/6 = 27/6.',
            ],
            answer: '9/2 = 4.5 square units'
          },
          { t: 'p', text: 'Many integrals have no antiderivative made of familiar functions (e^(−x²) is the classic), and measured data has no formula at all. Then we estimate. The **trapezium rule** joins neighbouring points with straight lines. **Simpson’s rule** does better by fitting a parabola through each three neighbouring points. Over a double strip from −h to h, the parabola p(x) = αx² + βx + γ has area ∫₋ₕʰ p dx = 2αh³/3 + 2γh, and since y₀ + 4y₁ + y₂ = (αh² − βh + γ) + 4γ + (αh² + βh + γ) = 2αh² + 6γ, that area is exactly (h/3)(y₀ + 4y₁ + y₂).' },
          { t: 'box', kind: 'rule', title: 'Trapezium and Simpson’s rules (n strips of width h = (b − a)/n, heights yₖ)', text: [
            'Trapezium: `T = (h/2)(y₀ + 2y₁ + 2y₂ + … + 2yₙ₋₁ + yₙ)`. Its error (exact minus T) is about −(b − a)h² f″ ÷ 12 for a typical value of f″: halve h and it falls about 4 times.',
            'Simpson (n even): `S = (h/3)(y₀ + 4y₁ + 2y₂ + 4y₃ + … + 4yₙ₋₁ + yₙ)`. The error is proportional to h⁴: halve h and it falls about 16 times.',
            'Simpson’s rule is even exact for cubics: on [−h, h] the term x³ integrates to 0 and adds −h³ + 4 × 0 + h³ = 0 to y₀ + 4y₁ + y₂.',
          ] },
          {
            t: 'example',
            title: 'Computing π with four strips',
            question: 'Since d/dx arctan x = 1/(1 + x²), ∫₀¹ 4/(1 + x²) dx = 4(arctan 1 − arctan 0) = π. Estimate it with the trapezium rule and Simpson’s rule, n = 4.',
            steps: [
              'h = 0.25. Heights f(x) = 4/(1 + x²) at x = 0, 0.25, 0.5, 0.75, 1: 4, 3.764706, 3.2, 2.56 and 2.',
              'Trapezium: (0.25/2)(4 + 2 × (3.764706 + 3.2 + 2.56) + 2) = 0.125 × 25.049412 = 3.131176.',
              'Simpson: (0.25/3)(4 + 4 × 3.764706 + 2 × 3.2 + 4 × 2.56 + 2) = (1/12) × 37.698824 = 3.141569.',
              'Compare with π = 3.141593: the trapezium error is about 0.0104, the Simpson error about 0.000024, over 400 times smaller for the same five heights.',
            ],
            answer: 'Trapezium 3.1312, Simpson 3.1416 (π = 3.14159…)'
          },
          {
            t: 'code',
            title: 'The trapezium and Simpson’s rules from scratch',
            code: `import math

def trapezium(f, a, b, n):
    h = (b - a) / n
    inner = sum(f(a + k * h) for k in range(1, n))
    return h / 2 * (f(a) + 2 * inner + f(b))

def simpson(f, a, b, n):          # n must be even
    h = (b - a) / n
    odd = sum(f(a + k * h) for k in range(1, n, 2))
    even = sum(f(a + k * h) for k in range(2, n, 2))
    return h / 3 * (f(a) + 4 * odd + 2 * even + f(b))

print('  n   trapezium error  ratio   Simpson error  ratio')
prev_t = prev_s = None
for n in [4, 8, 16, 32, 64]:
    et = 2 - trapezium(math.sin, 0, math.pi, n)    # exact value is 2
    es = 2 - simpson(math.sin, 0, math.pi, n)
    rt = f'{prev_t / et:6.2f}' if prev_t else '      '
    rs = f'{prev_s / es:6.2f}' if prev_s else '      '
    print(f'{n:3d}   {et:14.8f}  {rt}  {es:14.10f}  {rs}')
    prev_t, prev_s = et, es`,
            output: `  n   trapezium error  ratio   Simpson error  ratio
  4       0.10388110           -0.0045597550        
  8       0.02576840    4.03   -0.0002691699   16.94
 16       0.00642966    4.01   -0.0000165910   16.22
 32       0.00160664    4.00   -0.0000010334   16.06
 64       0.00040161    4.00   -0.0000000645   16.01`,
            explain: [
              'Both rules are weighted sums of the same heights; Simpson’s `odd` heights get weight 4 and the inner `even` ones weight 2.',
              'The test integral ∫₀^π sin x dx = 2 is known exactly, so the errors can be measured. The trapezium error ratio settles at 4 and Simpson’s at 16, confirming errors proportional to h² and h⁴.',
              'The trapezium rule underestimates here (positive error = 2 − T), because the arch of the sine curve bends downwards and every chord lies below it.',
            ]
          },
          {
            t: 'code',
            title: 'Simpson’s rule with numpy, for an integral with no formula',
            code: `import numpy as np

def simpson_np(f, a, b, n):
    x = np.linspace(a, b, n + 1)
    w = np.ones(n + 1)
    w[1:-1:2] = 4                 # odd positions
    w[2:-1:2] = 2                 # even inner positions
    h = (b - a) / n
    return float(h / 3 * np.sum(w * f(x)))

gauss = lambda x: np.exp(-x**2)
for n in [4, 8, 16, 32]:
    print(f'n = {n:2d}: {simpson_np(gauss, 0, 1, n):.9f}')
quarter = simpson_np(lambda x: 4 / (1 + x**2), 0, 1, 4)
print(f'pi check with n = 4: {quarter:.6f}')`,
            output: `n =  4: 0.746855380
n =  8: 0.746826121
n = 16: 0.746824257
n = 32: 0.746824141
pi check with n = 4: 3.141569`,
            explain: [
              '`np.linspace(a, b, n + 1)` gives the n + 1 grid points, and the weight array 1, 4, 2, 4, …, 2, 4, 1 is built by slicing. Then the whole rule is one weighted sum, with no Python loop.',
              'The estimates of ∫₀¹ e^(−x²) dx settle on 0.746824…, gaining about one correct digit per doubling of n. This integral returns with the normal distribution in the lesson on applications. `float(...)` turns the numpy result into a plain number.',
            ]
          },
          { t: 'note', text: 'Common slips: forgetting that area below the axis counts negatively (split at crossings when you want total area); using degrees with trigonometric antiderivatives; and using Simpson’s rule with an odd number of strips.' },
          { t: 'p', text: 'The fundamental theorem makes integration as easy as finding an antiderivative, so the next lesson builds the main techniques for finding them: substitution, integration by parts and partial fractions. Error laws like h² and h⁴ come from Taylor polynomials, later in the class, and double integrals from the unit on several variables.' },
        ],
        practice: [
          {
            q: 'Use right sums and the formula 1³ + 2³ + … + n³ = (n(n + 1)/2)² to show that ∫₀¹ x³ dx = 1/4.',
            a: 'Δx = 1/n and xₖ = k/n, so Rₙ = Σ (k/n)³ × (1/n) = (1/n⁴) × Σ k³ = (1/n⁴) × n²(n + 1)²/4 = (1 + 1/n)²/4. As n → ∞ this tends to 1/4, which matches [x⁴/4]₀¹ = 1/4.'
          },
          {
            q: 'Find the total area between y = sin x and y = cos x for 0 ≤ x ≤ π/2.',
            a: 'They cross where tan x = 1, at x = π/4. Before that cos x is on top: ∫₀^(π/4) (cos x − sin x) dx = [sin x + cos x]₀^(π/4) = √2 − 1. After it sin x is on top: ∫ from π/4 to π/2 of (sin x − cos x) dx = [−cos x − sin x] = (0 − 1) − (−√2) = √2 − 1. Total 2√2 − 2 ≈ 0.8284.'
          },
          {
            q: 'Find d/dx ∫ₓ^(2x) e^(−t²) dt.',
            a: 'Write the integral as A(2x) − A(x), where A(u) = ∫₀ᵘ e^(−t²) dt and A′(u) = e^(−u²). By the chain rule the derivative is 2e^(−4x²) − e^(−x²).'
          },
          {
            q: 'Estimate ∫₀² x³ dx with the trapezium rule and Simpson’s rule, each with n = 2. Compare with the exact value.',
            a: 'h = 1 and the heights are 0, 1, 8. Trapezium: (1/2)(0 + 2 × 1 + 8) = 5. Simpson: (1/3)(0 + 4 × 1 + 8) = 4. Exact: [x⁴/4]₀² = 4. Simpson is exact, as it is for every cubic; the trapezium rule overestimates because the curve bends upwards.'
          },
        ],
        exercises: [
          {
            task: 'Write `simpson(f, a, b, n)` and use it with n = 10 to estimate ∫₀¹ 4/(1 + x²) dx, whose exact value is π. Print the estimate to 8 decimal places and the size of the error in scientific notation with 1 significant figure, as two lines: `S = 3.14159261` style and `error = 4e-08` style.',
            starter: `import math

def f(x):
    return 4 / (1 + x**2)

def simpson(f, a, b, n):
    h = (b - a) / n
    return 0.0          # weights 1, 4, 2, 4, ..., 4, 1, times h/3

S = simpson(f, 0, 1, 10)
print(f'S = {S:.8f}')
print(f'error = {abs(S - math.pi):.0e}')`,
            hint: 'Add f(a) + f(b), plus 4 times the heights at odd k and 2 times the heights at even k between 1 and n − 1, then multiply by h/3.',
            solution: `import math

def f(x):
    return 4 / (1 + x**2)

def simpson(f, a, b, n):
    h = (b - a) / n
    total = f(a) + f(b)
    for k in range(1, n):
        weight = 4 if k % 2 == 1 else 2
        total += weight * f(a + k * h)
    return h / 3 * total

S = simpson(f, 0, 1, 10)
print(f'S = {S:.8f}')
print(f'error = {abs(S - math.pi):.0e}')`,
            output: `S = 3.14159261
error = 4e-08`
          },
          {
            task: 'The curves y = x² and y = x + 6 enclose a region. Find their crossing points by solving x² − x − 6 = 0, then compute the area exactly from the antiderivative of (x + 6 − x²), and also with a midpoint sum of 1000 strips. Print three lines: `crossings: -2.0 and 3.0`, `exact = 20.8333` and `midpoint = 20.8333` (4 decimal places).',
            starter: `import math

# roots of x^2 - x - 6 = 0 by the quadratic formula
a = 0.0
b = 0.0

def height(x):
    return 0.0      # top curve minus bottom curve

def F(x):
    return 0.0      # an antiderivative of height

print(f'crossings: {a} and {b}')
print(f'exact = {F(b) - F(a):.4f}')`,
            hint: 'The roots are (1 ± √25)/2. The line is on top between them, so the height is x + 6 − x² and F(x) = x²/2 + 6x − x³/3. For the midpoint sum, add height(a + (k + 0.5)dx) for k = 0 to 999 and multiply by dx = (b − a)/1000.',
            solution: `import math

d = math.sqrt(1 + 24)
a = (1 - d) / 2
b = (1 + d) / 2

def height(x):
    return x + 6 - x**2

def F(x):
    return x**2 / 2 + 6 * x - x**3 / 3

n = 1000
dx = (b - a) / n
mid = sum(height(a + (k + 0.5) * dx) for k in range(n)) * dx
print(f'crossings: {a} and {b}')
print(f'exact = {F(b) - F(a):.4f}')
print(f'midpoint = {mid:.4f}')`,
            output: `crossings: -2.0 and 3.0
exact = 20.8333
midpoint = 20.8333`
          },
          {
            task: 'A cyclist’s speed is read every 2 seconds: 0, 3.1, 5.4, 6.8, 7.5, 7.9 and 8.0 m/s at t = 0, 2, …, 12 s. Estimate the distance travelled with the trapezium rule and with Simpson’s rule, and print `trapezium: 69.4 m` and `Simpson: 70.0 m` style lines (1 decimal place).',
            starter: `v = [0, 3.1, 5.4, 6.8, 7.5, 7.9, 8.0]
h = 2

trap = 0.0      # (h/2)(first + 2 x inner + last)
simp = 0.0      # (h/3)(first + 4 x odd + 2 x even inner + last)

print(f'trapezium: {trap:.1f} m')
print(f'Simpson: {simp:.1f} m')`,
            hint: '`v[1:-1]` are the inner readings; `v[1:-1:2]` are those at odd positions and `v[2:-1:2]` those at even inner positions. Six strips is an even number, so Simpson’s rule applies.',
            solution: `v = [0, 3.1, 5.4, 6.8, 7.5, 7.9, 8.0]
h = 2

trap = h / 2 * (v[0] + 2 * sum(v[1:-1]) + v[-1])
simp = h / 3 * (v[0] + 4 * sum(v[1:-1:2]) + 2 * sum(v[2:-1:2]) + v[-1])

print(f'trapezium: {trap:.1f} m')
print(f'Simpson: {simp:.1f} m')`,
            output: `trapezium: 69.4 m
Simpson: 70.0 m`
          },
        ]
      },
      {
        id: 'calc-integration-techniques',
        title: 'Techniques: substitution, by parts and partial fractions',
        summary: 'Reverse the chain rule with substitution, reverse the product rule with integration by parts, and split rational functions into partial fractions before integrating.',
        blocks: [
          { t: 'p', text: 'Differentiation is mechanical: the product, quotient and chain rules handle any combination of functions you can write down. Integration is not. There is no product rule and no chain rule for integrals, and some innocent-looking functions, such as e^(−x²) or (sin x)/x, have no antiderivative made of familiar functions at all. What we have instead are **techniques**: ways of turning an integral into one we already know. Each reverses a rule of differentiation, so this lesson leans on everything from the unit on rules of differentiation.' },
          { t: 'p', text: 'Start with ∫ 2x cos(x²) dx. The chain rule says d/dx sin(x²) = cos(x²) × 2x, which is exactly the integrand, so the answer is sin(x²) + C. The tell-tale sign was an inner function, x², whose derivative, 2x, sits outside as a factor. Naming the inner function u = x² gives du/dx = 2x, which we write as du = 2x dx (the differential from the lesson on approximation). Then 2x dx is replaced by du, and the integral becomes ∫ cos u du.' },
          { t: 'box', kind: 'rule', title: 'Integration by substitution (the chain rule in reverse)', text: [
            'If u = g(x), then `∫ f(g(x)) g′(x) dx = ∫ f(u) du = F(g(x)) + C`, where F′ = f.',
            'For a definite integral, change the limits as well: `∫ₐᵇ f(g(x)) g′(x) dx = ∫ from g(a) to g(b) of f(u) du`.',
            'Why it works: by the chain rule, d/dx F(g(x)) = F′(g(x)) g′(x) = f(g(x)) g′(x).',
            'Recipe: choose u as an inner function whose derivative (up to a constant factor) is also present; write du = g′(x) dx; rewrite everything in u, leaving no x behind; integrate; then substitute back, or use the new limits.',
          ] },
          {
            t: 'example',
            title: 'A definite integral by substitution',
            question: 'Evaluate ∫₀¹ x²(1 + x³)⁴ dx.',
            steps: [
              'The inner function is 1 + x³, and its derivative 3x² matches the factor x² up to the constant 3. Let u = 1 + x³.',
              'Then du = 3x² dx, so x² dx = du/3.',
              'New limits: x = 0 gives u = 1, and x = 1 gives u = 2.',
              'The integral becomes ∫₁² u⁴ × (1/3) du = (1/3)[u⁵/5]₁² = (1/15)(32 − 1).',
              'Check by differentiating the antiderivative in x: d/dx (1 + x³)⁵/15 = 5(1 + x³)⁴ × 3x²/15 = x²(1 + x³)⁴ ✓',
            ],
            answer: '31/15 ≈ 2.0667'
          },
          {
            t: 'chart',
            chart: {
              title: 'Substitution keeps the area: both regions have area 31/15',
              xlabel: 'x or u',
              ylabel: 'height',
              series: [
                { kind: 'line', label: 'x²(1 + x³)⁴ on [0, 1]', x: [0, 0.025, 0.05, 0.075, 0.1, 0.125, 0.15, 0.175, 0.2, 0.225, 0.25, 0.275, 0.3, 0.325, 0.35, 0.375, 0.4, 0.425, 0.45, 0.475, 0.5, 0.525, 0.55, 0.575, 0.6, 0.625, 0.65, 0.675, 0.7, 0.725, 0.75, 0.775, 0.8, 0.825, 0.85, 0.875, 0.9, 0.925, 0.95, 0.975, 1], y: [0, 0.000625, 0.002501, 0.005634, 0.01004, 0.01575, 0.02281, 0.03129, 0.0413, 0.05297, 0.0665, 0.08212, 0.1001, 0.1209, 0.1449, 0.1727, 0.2051, 0.2428, 0.287, 0.339, 0.4005, 0.4732, 0.5599, 0.6633, 0.7871, 0.9359, 1.115, 1.332, 1.594, 1.912, 2.299, 2.77, 3.345, 4.047, 4.904, 5.954, 7.239, 8.813, 10.74, 13.1, 16] },
                { kind: 'line', label: 'u⁴/3 on [1, 2]', x: [1, 1.025, 1.05, 1.075, 1.1, 1.125, 1.15, 1.175, 1.2, 1.225, 1.25, 1.275, 1.3, 1.325, 1.35, 1.375, 1.4, 1.425, 1.45, 1.475, 1.5, 1.525, 1.55, 1.575, 1.6, 1.625, 1.65, 1.675, 1.7, 1.725, 1.75, 1.775, 1.8, 1.825, 1.85, 1.875, 1.9, 1.925, 1.95, 1.975, 2], y: [0.3333, 0.3679, 0.4052, 0.4452, 0.488, 0.5339, 0.583, 0.6354, 0.6912, 0.7506, 0.8138, 0.8809, 0.952, 1.027, 1.107, 1.191, 1.281, 1.374, 1.474, 1.578, 1.688, 1.803, 1.924, 2.051, 2.185, 2.324, 2.471, 2.624, 2.784, 2.951, 3.126, 3.309, 3.499, 3.698, 3.905, 4.12, 4.344, 4.577, 4.82, 5.072, 5.333] }
              ],
            }
          },
          { t: 'p', text: 'The chart shows what the substitution did. The region under x²(1 + x³)⁴ over [0, 1] and the region under u⁴/3 over [1, 2] look quite different, but the change of variable stretches and squashes the strips so that their areas match, strip by strip.' },
          { t: 'note', text: 'Two patterns are worth knowing by sight. If the top is the derivative of the bottom, `∫ f′(x)/f(x) dx = ln|f(x)| + C` (take u = f(x)): for example ∫ 2x/(x² + 1) dx = ln(x² + 1) + C, and ∫ tan x dx = ∫ sin x/cos x dx = −ln|cos x| + C. And for a linear inner function, `∫ f(ax + b) dx = F(ax + b)/a + C`.' },
          {
            t: 'code',
            title: 'Checking a substitution numerically',
            code: `def simpson(f, a, b, n=100):
    h = (b - a) / n
    odd = sum(f(a + k * h) for k in range(1, n, 2))
    even = sum(f(a + k * h) for k in range(2, n, 2))
    return h / 3 * (f(a) + 4 * odd + 2 * even + f(b))

in_x = simpson(lambda x: x**2 * (1 + x**3)**4, 0, 1)
in_u = simpson(lambda u: u**4 / 3, 1, 2)
print(f'integral in x over [0, 1]: {in_x:.6f}')
print(f'integral in u over [1, 2]: {in_u:.6f}')
print(f'exact 31/15:               {31 / 15:.6f}')

wrong = simpson(lambda u: u**4 / 3, 0, 1)    # forgot to change limits
print(f'with the old limits:       {wrong:.6f}')`,
            output: `integral in x over [0, 1]: 2.066667
integral in u over [1, 2]: 2.066667
exact 31/15:               2.066667
with the old limits:       0.066667`,
            explain: [
              'Simpson’s rule from the previous lesson estimates both forms of the integral. They agree with each other and with 31/15 to six decimal places.',
              'The last line shows the classic slip: keeping the x-limits 0 and 1 after switching to u gives (1/15)(1 − 0) = 1/15 ≈ 0.0667, far from the truth. New variable, new limits.',
            ]
          },
          { t: 'p', text: 'Integration by parts reverses the product rule. For two functions u(x) and v(x), (uv)′ = u′v + uv′. Integrate both sides: uv = ∫ u′v dx + ∫ uv′ dx. Rearranging gives the rule below. It trades one integral for another, and it helps when the new integral is simpler than the old one.' },
          { t: 'box', kind: 'rule', title: 'Integration by parts (the product rule in reverse)', text: [
            '`∫ u dv = uv − ∫ v du`, that is `∫ u(x) v′(x) dx = u(x)v(x) − ∫ u′(x) v(x) dx`.',
            'Definite form: `∫ₐᵇ u v′ dx = [uv]ₐᵇ − ∫ₐᵇ u′ v dx`.',
            'Choose u to be the factor that becomes simpler when differentiated, and dv the factor you can integrate. A rough order of preference for u: logarithms, inverse trigonometric functions, powers of x, trigonometric functions, exponentials.',
          ] },
          {
            t: 'example',
            title: 'Parts with a power of x',
            question: 'Evaluate ∫₀^π x sin x dx.',
            steps: [
              'Differentiating x makes it simpler, and sin x is easy to integrate, so take u = x and dv = sin x dx.',
              'Then du = dx and v = −cos x.',
              '∫₀^π x sin x dx = [−x cos x]₀^π − ∫₀^π (−cos x) dx = [−x cos x]₀^π + [sin x]₀^π.',
              '[−x cos x]₀^π = −π cos π − 0 = π, and [sin x]₀^π = 0 − 0 = 0.',
              'The other choice, u = sin x and dv = x dx, gives ∫ (x²/2) cos x dx: a harder integral than the one we started with. A bad choice of u announces itself quickly.',
            ],
            answer: 'π ≈ 3.1416'
          },
          {
            t: 'example',
            title: 'Going round in a loop',
            question: 'Find ∫ eˣ cos x dx.',
            steps: [
              'Call the integral I. Take u = cos x and dv = eˣ dx, so du = −sin x dx and v = eˣ: I = eˣ cos x + ∫ eˣ sin x dx.',
              'Do parts again on the new integral, with u = sin x, dv = eˣ dx: ∫ eˣ sin x dx = eˣ sin x − ∫ eˣ cos x dx = eˣ sin x − I.',
              'Substitute back: I = eˣ cos x + eˣ sin x − I.',
              'The integral has come back to where it started, so solve for it like an unknown: 2I = eˣ(sin x + cos x).',
              'Check: d/dx [eˣ(sin x + cos x)/2] = eˣ(sin x + cos x)/2 + eˣ(cos x − sin x)/2 = eˣ cos x ✓',
            ],
            answer: 'eˣ(sin x + cos x)/2 + C'
          },
          {
            t: 'code',
            title: 'A reduction formula, and why direction matters',
            code: `import math

# I(n) = integral of x^n e^x from 0 to 1. By parts with u = x^n:
# I(n) = e - n I(n-1), starting from I(0) = e - 1.
forward = [math.e - 1]
for n in range(1, 21):
    forward.append(math.e - n * forward[-1])

# Run it backwards, I(n-1) = (e - I(n)) / n, from a rough guess.
backward = [0.0] * 31             # guess I(30) = 0
for n in range(30, 0, -1):
    backward[n - 1] = (math.e - backward[n]) / n

for n in [0, 4, 8, 12, 16, 18, 20]:
    f, b = forward[n], backward[n]
    print(f'n = {n:2d}: forward {f:14.6f}   backward {b:.6f}')`,
            output: `n =  0: forward       1.718282   backward 1.718282
n =  4: forward       0.464536   backward 0.464536
n =  8: forward       0.274362   backward 0.274362
n = 12: forward       0.195100   backward 0.195100
n = 16: forward       0.150348   backward 0.151461
n = 18: forward      -0.204254   backward 0.136240
n = 20: forward    -129.263708   backward 0.123804`,
            explain: [
              'Parts with u = xⁿ and dv = eˣ dx gives Iₙ = [xⁿeˣ]₀¹ − n∫₀¹ xⁿ⁻¹eˣ dx = e − nIₙ₋₁. One use of the rule handles every n: that is a **reduction formula**.',
              'Forwards, any error in Iₙ₋₁ is multiplied by n at the next step, so a rounding error of about 10⁻¹⁶ in I₀ is multiplied by 20! ≈ 2.4 × 10¹⁸ by n = 20. By n = 18 the answer is negative, impossible for a positive integrand.',
              'Backwards, each step divides the error by n, so even the crude guess I₃₀ = 0 is forgotten long before n = 20. The algebra is identical; only the direction differs. Exact formulas can still be numerically fragile.',
            ]
          },
          { t: 'p', text: 'The third technique is for **rational functions**, ratios of polynomials P(x)/Q(x). Adding fractions goes one way: 2/(x − 1) + 3/(x + 2) = (5x + 1)/((x − 1)(x + 2)). **Partial fractions** go the other way, splitting a complicated fraction into simple pieces that each integrate to a logarithm or an inverse tangent.' },
          { t: 'box', kind: 'method', title: 'Partial fractions', text: [
            '1. If the degree of P is at least the degree of Q, divide first, so that what remains has a top of lower degree than the bottom.',
            '2. Factorise Q into linear factors and irreducible quadratics.',
            '3. Write one term per factor: A/(x − a) for a linear factor; A/(x − a) + B/(x − a)² for a repeated one; (Ax + B)/(x² + px + q) for an irreducible quadratic.',
            '4. Multiply through by Q and find the constants, by putting x equal to each root (the cover-up method) or by equating coefficients, which gives a linear system.',
            '5. Integrate: A/(x − a) gives A ln|x − a|, B/(x − a)² gives −B/(x − a), and 1/(x² + c²) gives (1/c) arctan(x/c).',
          ] },
          {
            t: 'example',
            title: 'Two linear factors',
            question: 'Find ∫ (5x + 1)/((x − 1)(x + 2)) dx.',
            steps: [
              'The top has degree 1 and the bottom degree 2, so no division is needed. Write (5x + 1)/((x − 1)(x + 2)) = A/(x − 1) + B/(x + 2).',
              'Multiply by (x − 1)(x + 2): 5x + 1 = A(x + 2) + B(x − 1) for every x.',
              'Put x = 1: 6 = 3A, so A = 2. Put x = −2: −9 = −3B, so B = 3.',
              'Or equate coefficients: x terms give A + B = 5 and constants give 2A − B = 1, the system shown below. Adding the equations, 3A = 6, so again A = 2 and B = 3.',
              'Integrate each piece: 2 ln|x − 1| + 3 ln|x + 2| + C.',
            ],
            answer: '2 ln|x − 1| + 3 ln|x + 2| + C'
          },
          { t: 'matrix', label: 'A + B = 5, 2A − B = 1:', aug: 2, rows: [['1', '1', '5'], ['2', '−1', '1']] },
          {
            t: 'code',
            title: 'Partial fractions as a linear system',
            code: `import math
import numpy as np

# (x² + 5x + 2) / ((x + 1)(x² + 1)) = A/(x + 1) + (Bx + C)/(x² + 1)
# A(x² + 1) + (Bx + C)(x + 1) = x² + 5x + 2; match x², x and 1:
M = np.array([[1.0, 1.0, 0.0],    # x²:  A + B     = 1
              [0.0, 1.0, 1.0],    # x:       B + C = 5
              [1.0, 0.0, 1.0]])   # 1:   A     + C = 2
rhs = np.array([1.0, 5.0, 2.0])
print(f'det = {np.linalg.det(M):.1f}')
A, B, C = (round(float(v), 6) + 0.0 for v in np.linalg.solve(M, rhs))
print(f'A = {A}, B = {B}, C = {C}')

def F(x):    # A ln|x + 1| + (B/2) ln(x² + 1) + C arctan x
    logs = A * math.log(abs(x + 1)) + B / 2 * math.log(x * x + 1)
    return logs + C * math.atan(x)

print(f'integral from 0 to 1: {F(1) - F(0):.6f}')
print(f'3π/4 =                {3 * math.pi / 4:.6f}')`,
            output: `det = 2.0
A = -1.0, B = 2.0, C = 3.0
integral from 0 to 1: 2.356194
3π/4 =                2.356194`,
            explain: [
              'Matching the coefficients of x², x and the constant gives three equations in A, B, C. Writing them as a matrix equation is the linear-systems view you will meet in the Matrix algebra class; the determinant is checked to be non-zero before solving.',
              'The solution A = −1, B = 2, C = 3 gives −1/(x + 1) + (2x + 3)/(x² + 1). Split the second piece as 2x/(x² + 1), a derivative-over-function, plus 3/(x² + 1), an inverse tangent.',
              'From 0 to 1 the logarithms cancel (−ln 2 + ln 2) and only 3 arctan 1 = 3π/4 survives.',
            ]
          },
          { t: 'check', q: 'Which technique would you try first for each? (a) ∫ x cos(x²) dx, (b) ∫ x cos x dx, (c) ∫ 1/(x² − 1) dx, (d) ∫ ln x dx.', a: '(a) Substitution, u = x²: the answer is ½ sin(x²) + C. (b) Parts, u = x: x sin x + cos x + C. (c) Partial fractions, since x² − 1 = (x − 1)(x + 1): ½ ln|x − 1| − ½ ln|x + 1| + C. (d) Parts with u = ln x and dv = dx: x ln x − x + C.' },
          { t: 'note', text: 'Common slips: leaving some x behind after a substitution, or forgetting to convert dx into du; keeping the old limits; choosing u in integration by parts so that the new integral is harder; trying partial fractions before dividing when the top’s degree is too high; and dropping the absolute value in ln|x − a|. When nothing works, the integral may have no closed form, and the numerical rules of the previous lesson take over.' },
          { t: 'p', text: 'These techniques are used throughout the rest of the class. Integration by parts gives the mean of the exponential distribution in the next lesson. Partial fractions solve the logistic equation for a population with a ceiling in the lesson on first-order differential equations, where separating variables leads to ∫ dP/(P(K − P)). Substitution grows into the change of variables for double integrals in the unit on several variables.' },
        ],
        practice: [
          {
            q: 'Evaluate ∫₀^(π/2) sin³x cos x dx.',
            a: 'Let u = sin x, so du = cos x dx; the limits become u = 0 and u = 1. The integral is ∫₀¹ u³ du = [u⁴/4]₀¹ = 1/4.'
          },
          {
            q: 'Find ∫ x² eˣ dx.',
            a: 'Parts with u = x², dv = eˣ dx: x²eˣ − ∫ 2x eˣ dx. Parts again with u = 2x: ∫ 2x eˣ dx = 2x eˣ − 2eˣ. So the answer is x²eˣ − 2x eˣ + 2eˣ + C = eˣ(x² − 2x + 2) + C. Check: eˣ(x² − 2x + 2) + eˣ(2x − 2) = x²eˣ ✓'
          },
          {
            q: 'Find ∫ (x + 5)/(x² + x − 2) dx.',
            a: 'x² + x − 2 = (x − 1)(x + 2). Write (x + 5)/((x − 1)(x + 2)) = A/(x − 1) + B/(x + 2), so x + 5 = A(x + 2) + B(x − 1). x = 1 gives 6 = 3A, A = 2; x = −2 gives 3 = −3B, B = −1. The integral is 2 ln|x − 1| − ln|x + 2| + C.'
          },
          {
            q: 'Find ∫ 1/(x² + 4) dx and hence evaluate ∫₀² 1/(x² + 4) dx.',
            a: 'Substitute x = 2t, dx = 2 dt: ∫ 2/(4t² + 4) dt = ½ ∫ 1/(t² + 1) dt = ½ arctan t + C = ½ arctan(x/2) + C. From 0 to 2: ½(arctan 1 − arctan 0) = π/8 ≈ 0.3927.'
          },
        ],
        exercises: [
          {
            task: 'Evaluate ∫₀¹ x(1 + x²)⁴ dx by hand with the substitution u = 1 + x², then check it in code. Print the exact value from your antiderivative and Simpson’s estimate with n = 100, each to 6 decimal places, as `exact = 3.100000` and `Simpson = 3.100000`.',
            starter: `def f(x):
    return x * (1 + x**2)**4

def F(x):
    return 0.0      # your antiderivative of f, written in x

def simpson(f, a, b, n):
    h = (b - a) / n
    odd = sum(f(a + k * h) for k in range(1, n, 2))
    even = sum(f(a + k * h) for k in range(2, n, 2))
    return h / 3 * (f(a) + 4 * odd + 2 * even + f(b))

print(f'exact = {F(1) - F(0):.6f}')`,
            hint: 'With u = 1 + x², du = 2x dx, so x dx = du/2 and the integral of u⁴/2 is u⁵/10. Put u back: F(x) = (1 + x²)⁵/10. Then print `simpson(f, 0, 1, 100)` as well.',
            solution: `def f(x):
    return x * (1 + x**2)**4

def F(x):
    return (1 + x**2)**5 / 10

def simpson(f, a, b, n):
    h = (b - a) / n
    odd = sum(f(a + k * h) for k in range(1, n, 2))
    even = sum(f(a + k * h) for k in range(2, n, 2))
    return h / 3 * (f(a) + 4 * odd + 2 * even + f(b))

print(f'exact = {F(1) - F(0):.6f}')
print(f'Simpson = {simpson(f, 0, 1, 100):.6f}')`,
            output: `exact = 3.100000
Simpson = 3.100000`
          },
          {
            task: 'Split (3x + 7)/((x + 1)(x + 3)) into A/(x + 1) + B/(x + 3) with the cover-up method in code: A is the rest of the fraction, (3x + 7)/(x + 3), evaluated at x = −1, and B is (3x + 7)/(x + 1) at x = −3. Print `A = 2.0, B = 1.0` style, then the value of ∫₀¹ from A ln|x + 1| + B ln|x + 3| to 6 decimal places as `integral = 1.673976` style.',
            starter: `import math

A = 0.0     # cover up (x + 1) and put x = -1
B = 0.0     # cover up (x + 3) and put x = -3

def F(x):
    return 0.0      # A ln|x + 1| + B ln|x + 3|

print(f'A = {A}, B = {B}')
print(f'integral = {F(1) - F(0):.6f}')`,
            hint: 'A = (3 × (−1) + 7)/(−1 + 3) and B = (3 × (−3) + 7)/(−3 + 1). Use `math.log(abs(...))` for the logarithms.',
            solution: `import math

A = (3 * -1 + 7) / (-1 + 3)
B = (3 * -3 + 7) / (-3 + 1)

def F(x):
    return A * math.log(abs(x + 1)) + B * math.log(abs(x + 3))

print(f'A = {A}, B = {B}')
print(f'integral = {F(1) - F(0):.6f}')`,
            output: `A = 2.0, B = 1.0
integral = 1.673976`
          },
          {
            task: 'Use integration by parts to find an antiderivative of x cos x, then evaluate ∫₀^(π/2) x cos x dx from it and with Simpson’s rule (n = 50). Print both to 6 decimal places as `by parts = 0.570796` and `Simpson = 0.570796`.',
            starter: `import math

def f(x):
    return x * math.cos(x)

def F(x):
    return 0.0      # antiderivative from integration by parts

def simpson(f, a, b, n):
    h = (b - a) / n
    odd = sum(f(a + k * h) for k in range(1, n, 2))
    even = sum(f(a + k * h) for k in range(2, n, 2))
    return h / 3 * (f(a) + 4 * odd + 2 * even + f(b))

print(f'by parts = {F(math.pi / 2) - F(0):.6f}')`,
            hint: 'Take u = x and dv = cos x dx, so du = dx and v = sin x: ∫ x cos x dx = x sin x − ∫ sin x dx = x sin x + cos x + C.',
            solution: `import math

def f(x):
    return x * math.cos(x)

def F(x):
    return x * math.sin(x) + math.cos(x)

def simpson(f, a, b, n):
    h = (b - a) / n
    odd = sum(f(a + k * h) for k in range(1, n, 2))
    even = sum(f(a + k * h) for k in range(2, n, 2))
    return h / 3 * (f(a) + 4 * odd + 2 * even + f(b))

print(f'by parts = {F(math.pi / 2) - F(0):.6f}')
print(f'Simpson = {simpson(f, 0, math.pi / 2, 50):.6f}')`,
            output: `by parts = 0.570796
Simpson = 0.570796`
          },
        ]
      },
      {
        id: 'calc-integral-applications',
        title: 'Applications: volumes, averages, work, improper integrals and probability',
        summary: 'Set up integrals by slicing, and use them for average values, volumes of revolution, work, integrals over infinite ranges and probability densities.',
        blocks: [
          { t: 'p', text: 'Every application in this lesson follows one pattern. A quantity is spread out over an interval: volume along an axis, work along a path, probability along a line. Cut the interval into thin slices. On one thin slice everything is nearly constant, so the slice’s share is easy to approximate as (something) × dx. Add the slices and let them shrink: the sum becomes an integral. The art is in writing down the slice.' },
          { t: 'box', kind: 'method', title: 'Slice and sum', text: [
            '1. Choose a variable x and cut the quantity into thin slices of width dx.',
            '2. Treat everything as constant across one slice and write its share as q(x) dx.',
            '3. Add the slices: the total is `∫ₐᵇ q(x) dx`.',
            '4. Check the units and test the answer on a simple case you already know.',
          ] },
          { t: 'p', text: 'Start with averages. The average of n numbers is their total divided by n. For a function on [a, b], sample it at n equally spaced points, Δx = (b − a)/n apart. Their average is (1/n) Σ f(xₖ) = (1/(b − a)) Σ f(xₖ)Δx, and the sum is a Riemann sum. As n grows it becomes an integral.' },
          { t: 'box', kind: 'theorem', title: 'Average value and the mean value theorem for integrals', text: [
            'The **average value** of f on [a, b] is `f̄ = (1/(b − a)) ∫ₐᵇ f(x) dx`. A rectangle of height f̄ on [a, b] has the same area as the region under f.',
            'If f is continuous on [a, b], then f(c) = f̄ for at least one c in [a, b].',
            'Proof. With m and M the smallest and largest values of f, the comparison rule gives m(b − a) ≤ ∫ₐᵇ f dx ≤ M(b − a), so m ≤ f̄ ≤ M. By the intermediate value theorem, the continuous f takes every value between m and M, including f̄.',
          ] },
          {
            t: 'example',
            title: 'The average speed of the train',
            question: 'The train from the first lesson has v(t) = 0.9t − 0.03t² m/s for 0 ≤ t ≤ 15 s. Find its average velocity and the moment it is travelling at exactly that speed.',
            steps: [
              'Average: (1/15) ∫₀¹⁵ (0.9t − 0.03t²) dt = (1/15)[0.45t² − 0.01t³]₀¹⁵.',
              '[0.45t² − 0.01t³]₀¹⁵ = 101.25 − 33.75 = 67.5, so the average is 67.5/15 = 4.5 m/s: total distance over total time, as it should be.',
              'Solve 0.9t − 0.03t² = 4.5. Multiply by −100/3: t² − 30t + 150 = 0.',
              't = 15 ± √(225 − 150) = 15 ± √75 ≈ 15 ± 8.66.',
              'Only t ≈ 6.34 s lies in [0, 15]: that is the c promised by the theorem.',
            ],
            answer: 'Average 4.5 m/s, reached at t = 15 − 5√3 ≈ 6.34 s'
          },
          { t: 'p', text: 'Now volumes. Spin the region under y = f(x) ≥ 0, from x = a to x = b, about the x-axis. Slice the solid across the axis. Each slice is a thin disc of radius f(x) and thickness dx, so its volume is π f(x)² dx. If the region has a hole, so that it lies between an outer curve R(x) and an inner one r(x), each slice is a washer, a disc with a disc removed. Spinning about the y-axis instead, a thin upright strip at distance x sweeps out a cylindrical shell of circumference 2πx, height f(x) and thickness dx.' },
          { t: 'box', kind: 'rule', title: 'Volumes of revolution', text: [
            'Discs (about the x-axis): `V = π ∫ₐᵇ f(x)² dx`.',
            'Washers: `V = π ∫ₐᵇ (R(x)² − r(x)²) dx`. Note R² − r², not (R − r)².',
            'Shells (about the y-axis, for 0 ≤ a < b): `V = 2π ∫ₐᵇ x f(x) dx`.',
          ] },
          {
            t: 'example',
            title: 'Where the cone and sphere formulas come from',
            question: 'Prove that a cone of base radius r and height h has volume πr²h/3, and a sphere of radius R has volume 4πR³/3.',
            steps: [
              'Cone: lay it on its side with its tip at the origin. Its edge is the line y = (r/h)x for 0 ≤ x ≤ h.',
              'V = π ∫₀ʰ (r/h)² x² dx = π (r²/h²) [x³/3]₀ʰ = π (r²/h²)(h³/3) = πr²h/3.',
              'Sphere: spin the semicircle y = √(R² − x²), −R ≤ x ≤ R, so f(x)² = R² − x².',
              'V = π ∫ from −R to R of (R² − x²) dx = π [R²x − x³/3] from −R to R.',
              'This is π((R³ − R³/3) − (−R³ + R³/3)) = π(4R³/3).',
            ],
            answer: 'V = πr²h/3 for the cone, V = 4πR³/3 for the sphere'
          },
          {
            t: 'code',
            title: 'Building a sphere out of discs',
            code: `import math
from bedrock import plot, show

R = 1.0
exact = 4 / 3 * math.pi * R**3

def disc_volume(n):
    dx = 2 * R / n
    total = 0.0
    for k in range(n):
        x = -R + (k + 0.5) * dx          # middle of slice k
        total += math.pi * (R**2 - x**2) * dx
    return total

for n in [10, 100, 1000]:
    V = disc_volume(n)
    print(f'{n:5d} discs: V = {V:.6f}, error = {V - exact:.2e}')
print(f'exact 4π/3:  V = {exact:.6f}')

xs, ys = [], []
for k in range(10):                      # outline of the 10-disc stack
    x0, x1 = -R + 0.2 * k, -R + 0.2 * (k + 1)
    r = math.sqrt(R**2 - ((x0 + x1) / 2)**2)
    xs += [x0, x1]
    ys += [r, r]
plot(xs, ys, label='10 discs')
cx = [-R + 0.02 * k for k in range(101)]
plot(cx, [math.sqrt(max(R**2 - x**2, 0.0)) for x in cx], label='semicircle')
show(title='Discs under a semicircle', xlabel='x', ylabel='radius')`,
            output: `   10 discs: V = 4.209734, error = 2.09e-02
  100 discs: V = 4.189000, error = 2.09e-04
 1000 discs: V = 4.188792, error = 2.09e-06
exact 4π/3:  V = 4.188790`,
            explain: [
              'Each slice is a disc of radius √(R² − x²) at the middle of the slice, so it has volume π(R² − x²)dx. Adding the discs is a midpoint Riemann sum for π∫ f(x)² dx.',
              'Ten times as many discs gives an error a hundred times smaller: the midpoint rule’s Δx² law. The stack overestimates because π(R² − x²) bends downwards, so its value at the middle of a slice is above its average over the slice.',
              'The chart shows the profile being spun: the semicircle and the flat tops of ten discs.',
            ]
          },
          { t: 'p', text: 'Next, **work**. A constant force F moving an object a distance d in its own direction does work W = Fd joules. When the force varies with position, slice the path: over a short step dx the force is nearly constant, so W = ∫ₐᵇ F(x) dx. A spring obeying Hooke’s law, F = kx, needs ∫₀ˣ kx dx = ½kx² to stretch by x. When instead the distance varies, as in pumping a tank empty, slice the water, not the path.' },
          {
            t: 'example',
            title: 'Emptying a tank',
            question: 'A cylindrical tank of radius 1 m and height 3 m is full of water (density 1000 kg/m³, g = 9.81 m/s²). How much work does it take to pump all the water out over the top?',
            steps: [
              'Slice the water into horizontal layers. A layer at height y above the base, thickness dy, has volume π × 1² × dy m³ and mass 1000π dy kg.',
              'Its weight is 1000π × 9.81 dy = 9810π dy newtons, and it must rise 3 − y metres.',
              'Work for the layer: 9810π (3 − y) dy. Add the layers from y = 0 to y = 3.',
              'W = 9810π ∫₀³ (3 − y) dy = 9810π [3y − y²/2]₀³ = 9810π × 4.5 = 44 145π J.',
              'Check: the whole mass, 3000π kg, has its centre of mass 1.5 m below the top, and 3000π × 9.81 × 1.5 = 44 145π ✓',
            ],
            answer: 'W = 44 145π ≈ 138 686 J, about 139 kJ'
          },
          { t: 'p', text: 'Some integrals run over an infinite range, or have an integrand that blows up. These **improper integrals** are defined as limits of ordinary ones, and they may or may not give a finite answer. Physics supplies a famous example. Earth’s gravity on a mass m at distance r from its centre is F(r) = mgR²/r², where R ≈ 6371 km is Earth’s radius and g is the familiar 9.81 m/s² at the surface. The work to lift m from the surface to infinitely far away is ∫ from R to ∞ of mgR²/r² dr = mgR²[−1/r] from R to ∞ = mgR, which is finite. Ignoring air resistance, a launch speed v with ½mv² = mgR is enough: v = √(2gR) ≈ 11 200 m/s, the escape speed of about 11.2 km/s.' },
          { t: 'box', kind: 'definition', title: 'Improper integrals and the p-test', text: [
            '`∫ₐ^∞ f(x) dx = lim (R → ∞) ∫ₐᴿ f(x) dx`. If the limit exists and is finite, the integral **converges**; otherwise it **diverges**.',
            'If f blows up at a, then `∫ₐᵇ f(x) dx = lim (ε → 0⁺) ∫ from a + ε to b of f(x) dx`, and likewise at b or at an inside point (split the integral there).',
            'p-test: ∫₁^∞ 1/xᵖ dx converges exactly when p > 1, to 1/(p − 1). ∫₀¹ 1/xᵖ dx converges exactly when p < 1, to 1/(1 − p).',
            'Why: for p ≠ 1, ∫₁ᴿ x⁻ᵖ dx = (R¹⁻ᵖ − 1)/(1 − p), and R¹⁻ᵖ → 0 only when p > 1. For p = 1 the integral is ln R, which grows without limit.',
          ] },
          {
            t: 'chart',
            chart: {
              title: 'Areas under 1/xᵖ from 1 to R as R grows',
              xlabel: 'R',
              ylabel: 'area from 1 to R',
              series: [
                { kind: 'line', label: 'p = 2: tends to 1', x: [1, 1.5, 2, 2.5, 3, 3.5, 4, 4.5, 5, 5.5, 6, 6.5, 7, 7.5, 8, 8.5, 9, 9.5, 10, 10.5, 11, 11.5, 12, 12.5, 13, 13.5, 14, 14.5, 15, 15.5, 16, 16.5, 17, 17.5, 18, 18.5, 19, 19.5, 20, 20.5, 21, 21.5, 22, 22.5, 23, 23.5, 24, 24.5, 25, 25.5, 26, 26.5, 27, 27.5, 28, 28.5, 29, 29.5, 30, 30.5, 31, 31.5, 32, 32.5, 33, 33.5, 34, 34.5, 35, 35.5, 36, 36.5, 37, 37.5, 38, 38.5, 39, 39.5, 40, 40.5, 41, 41.5, 42, 42.5, 43, 43.5, 44, 44.5, 45, 45.5, 46, 46.5, 47, 47.5, 48, 48.5, 49, 49.5, 50], y: [0, 0.3333, 0.5, 0.6, 0.6667, 0.7143, 0.75, 0.7778, 0.8, 0.8182, 0.8333, 0.8462, 0.8571, 0.8667, 0.875, 0.8824, 0.8889, 0.8947, 0.9, 0.9048, 0.9091, 0.913, 0.9167, 0.92, 0.9231, 0.9259, 0.9286, 0.931, 0.9333, 0.9355, 0.9375, 0.9394, 0.9412, 0.9429, 0.9444, 0.9459, 0.9474, 0.9487, 0.95, 0.9512, 0.9524, 0.9535, 0.9545, 0.9556, 0.9565, 0.9574, 0.9583, 0.9592, 0.96, 0.9608, 0.9615, 0.9623, 0.963, 0.9636, 0.9643, 0.9649, 0.9655, 0.9661, 0.9667, 0.9672, 0.9677, 0.9683, 0.9688, 0.9692, 0.9697, 0.9701, 0.9706, 0.971, 0.9714, 0.9718, 0.9722, 0.9726, 0.973, 0.9733, 0.9737, 0.974, 0.9744, 0.9747, 0.975, 0.9753, 0.9756, 0.9759, 0.9762, 0.9765, 0.9767, 0.977, 0.9773, 0.9775, 0.9778, 0.978, 0.9783, 0.9785, 0.9787, 0.9789, 0.9792, 0.9794, 0.9796, 0.9798, 0.98] },
                { kind: 'line', label: 'p = 1.5: tends to 2', x: [1, 1.5, 2, 2.5, 3, 3.5, 4, 4.5, 5, 5.5, 6, 6.5, 7, 7.5, 8, 8.5, 9, 9.5, 10, 10.5, 11, 11.5, 12, 12.5, 13, 13.5, 14, 14.5, 15, 15.5, 16, 16.5, 17, 17.5, 18, 18.5, 19, 19.5, 20, 20.5, 21, 21.5, 22, 22.5, 23, 23.5, 24, 24.5, 25, 25.5, 26, 26.5, 27, 27.5, 28, 28.5, 29, 29.5, 30, 30.5, 31, 31.5, 32, 32.5, 33, 33.5, 34, 34.5, 35, 35.5, 36, 36.5, 37, 37.5, 38, 38.5, 39, 39.5, 40, 40.5, 41, 41.5, 42, 42.5, 43, 43.5, 44, 44.5, 45, 45.5, 46, 46.5, 47, 47.5, 48, 48.5, 49, 49.5, 50], y: [0, 0.367, 0.5858, 0.7351, 0.8453, 0.931, 1, 1.057, 1.106, 1.147, 1.184, 1.216, 1.244, 1.27, 1.293, 1.314, 1.333, 1.351, 1.368, 1.383, 1.397, 1.41, 1.423, 1.434, 1.445, 1.456, 1.465, 1.475, 1.484, 1.492, 1.5, 1.508, 1.515, 1.522, 1.529, 1.535, 1.541, 1.547, 1.553, 1.558, 1.564, 1.569, 1.574, 1.578, 1.583, 1.587, 1.592, 1.596, 1.6, 1.604, 1.608, 1.611, 1.615, 1.619, 1.622, 1.625, 1.629, 1.632, 1.635, 1.638, 1.641, 1.644, 1.646, 1.649, 1.652, 1.654, 1.657, 1.659, 1.662, 1.664, 1.667, 1.669, 1.671, 1.673, 1.676, 1.678, 1.68, 1.682, 1.684, 1.686, 1.688, 1.69, 1.691, 1.693, 1.695, 1.697, 1.698, 1.7, 1.702, 1.704, 1.705, 1.707, 1.708, 1.71, 1.711, 1.713, 1.714, 1.716, 1.717] },
                { kind: 'line', label: 'p = 1: ln R, no limit', x: [1, 1.5, 2, 2.5, 3, 3.5, 4, 4.5, 5, 5.5, 6, 6.5, 7, 7.5, 8, 8.5, 9, 9.5, 10, 10.5, 11, 11.5, 12, 12.5, 13, 13.5, 14, 14.5, 15, 15.5, 16, 16.5, 17, 17.5, 18, 18.5, 19, 19.5, 20, 20.5, 21, 21.5, 22, 22.5, 23, 23.5, 24, 24.5, 25, 25.5, 26, 26.5, 27, 27.5, 28, 28.5, 29, 29.5, 30, 30.5, 31, 31.5, 32, 32.5, 33, 33.5, 34, 34.5, 35, 35.5, 36, 36.5, 37, 37.5, 38, 38.5, 39, 39.5, 40, 40.5, 41, 41.5, 42, 42.5, 43, 43.5, 44, 44.5, 45, 45.5, 46, 46.5, 47, 47.5, 48, 48.5, 49, 49.5, 50], y: [0, 0.4055, 0.6931, 0.9163, 1.099, 1.253, 1.386, 1.504, 1.609, 1.705, 1.792, 1.872, 1.946, 2.015, 2.079, 2.14, 2.197, 2.251, 2.303, 2.351, 2.398, 2.442, 2.485, 2.526, 2.565, 2.603, 2.639, 2.674, 2.708, 2.741, 2.773, 2.803, 2.833, 2.862, 2.89, 2.918, 2.944, 2.97, 2.996, 3.02, 3.045, 3.068, 3.091, 3.114, 3.135, 3.157, 3.178, 3.199, 3.219, 3.239, 3.258, 3.277, 3.296, 3.314, 3.332, 3.35, 3.367, 3.384, 3.401, 3.418, 3.434, 3.45, 3.466, 3.481, 3.497, 3.512, 3.526, 3.541, 3.555, 3.57, 3.584, 3.597, 3.611, 3.624, 3.638, 3.651, 3.664, 3.676, 3.689, 3.701, 3.714, 3.726, 3.738, 3.75, 3.761, 3.773, 3.784, 3.795, 3.807, 3.818, 3.829, 3.839, 3.85, 3.861, 3.871, 3.882, 3.892, 3.902, 3.912] }
              ],
            }
          },
          {
            t: 'code',
            title: 'Watching integrals converge and diverge',
            code: `import math

def area(p, R):          # integral of 1/x^p from 1 to R
    if p == 1:
        return math.log(R)
    return (R**(1 - p) - 1) / (1 - p)

print('      R     p = 2   p = 1.5     p = 1    p = 0.5')
for R in [10, 100, 10**4, 10**6]:
    row = [area(p, R) for p in [2, 1.5, 1, 0.5]]
    print(f'{R:7.0e}' + ''.join(f'{v:10.4f}' for v in row))

# blowing up at 0: the integral of 1/sqrt(x) from eps to 1
for eps in [1e-2, 1e-4, 1e-8]:
    print(f'eps = {eps:.0e}: {2 - 2 * math.sqrt(eps):.6f}')`,
            output: `      R     p = 2   p = 1.5     p = 1    p = 0.5
  1e+01    0.9000    1.3675    2.3026    4.3246
  1e+02    0.9900    1.8000    4.6052   18.0000
  1e+04    0.9999    1.9800    9.2103  198.0000
  1e+06    1.0000    1.9980   13.8155 1998.0000
eps = 1e-02: 1.800000
eps = 1e-04: 1.980000
eps = 1e-08: 1.999800`,
            explain: [
              'For p = 2 and p = 1.5 the columns settle on 1 and 2, the values 1/(p − 1). For p = 1 the area is ln R: it creeps up by ln 100 ≈ 4.6 each time R grows a hundredfold and never settles. For p = 0.5 it grows like 2√R.',
              'Near 0 it is the other way round: 1/√x blows up at x = 0, yet ∫ from ε to 1 of x^(−½) dx = 2 − 2√ε tends to 2, so ∫₀¹ 1/√x dx = 2 converges.',
              'The same comparison of a sum with ∫ 1/xᵖ dx decides when Σ 1/nᵖ converges: the integral test in the lesson on sequences and series.',
            ]
          },
          { t: 'note', text: 'Two surprises. Spin y = 1/x for x ≥ 1 about the x-axis: the volume is π∫₁^∞ 1/x² dx = π, finite, although the area under the curve itself, ∫₁^∞ 1/x dx, is infinite. And never apply F(b) − F(a) across a point where f blows up: [−1/x] from −1 to 1 gives −2, a negative area for the positive function 1/x², but in fact ∫₋₁¹ 1/x² dx diverges. The fundamental theorem needs f continuous on all of [a, b].' },
          { t: 'check', q: 'Does ∫₀^∞ e^(−3x) dx converge? If so, find its value.', a: '∫₀ᴿ e^(−3x) dx = [−e^(−3x)/3]₀ᴿ = (1 − e^(−3R))/3, which tends to 1/3 as R → ∞. It converges to 1/3.' },
          { t: 'p', text: 'Finally, **probability**. A quantity that can take any value in a range, such as the lifetime of a component or the time until an unstable atom decays, is described by a **probability density** f. Probability is the area under f: thin slices of width dx carry probability about f(x) dx. A density is not itself a probability, and it can be larger than 1; only areas under it are probabilities.' },
          { t: 'box', kind: 'definition', title: 'Probability density function', text: [
            'f(x) ≥ 0 for all x, and the total area is 1: `∫ f(x) dx = 1` over the whole line.',
            '`P(a ≤ X ≤ b) = ∫ₐᵇ f(x) dx`. A single value has probability 0, so ≤ and < mean the same here.',
            'Mean: `μ = ∫ x f(x) dx`, the continuous version of Σ x P(x). Variance: `σ² = ∫ (x − μ)² f(x) dx`.',
          ] },
          {
            t: 'example',
            title: 'An exponential lifetime',
            question: 'The lifetime T, in years, of an electronic component has density f(t) = 0.2e^(−0.2t) for t ≥ 0. Check that the total probability is 1, then find P(T > 5), P(2 ≤ T ≤ 6), the median and the mean.',
            steps: [
              'Total: ∫₀^∞ 0.2e^(−0.2t) dt = [−e^(−0.2t)]₀^∞ = 0 − (−1) = 1 ✓ (an improper integral).',
              'P(T > 5) = ∫₅^∞ 0.2e^(−0.2t) dt = e^(−1) ≈ 0.3679.',
              'P(2 ≤ T ≤ 6) = e^(−0.4) − e^(−1.2) ≈ 0.6703 − 0.3012 = 0.3691.',
              'Median m: P(T > m) = e^(−0.2m) = ½, so m = 5 ln 2 ≈ 3.47 years.',
              'Mean, by parts with u = t and dv = 0.2e^(−0.2t) dt: ∫₀^∞ 0.2t e^(−0.2t) dt = [−t e^(−0.2t)]₀^∞ + ∫₀^∞ e^(−0.2t) dt = 0 + 1/0.2 = 5 years.',
            ],
            answer: 'P(T > 5) ≈ 0.368, P(2 ≤ T ≤ 6) ≈ 0.369, median ≈ 3.47 years, mean 5 years'
          },
          {
            t: 'chart',
            chart: {
              title: 'Lifetime density f(t) = 0.2e^(−0.2t)',
              xlabel: 't (years)',
              ylabel: 'density',
              series: [
                { kind: 'line', label: 'f(t)', x: [0, 0.25, 0.5, 0.75, 1, 1.25, 1.5, 1.75, 2, 2.25, 2.5, 2.75, 3, 3.25, 3.5, 3.75, 4, 4.25, 4.5, 4.75, 5, 5.25, 5.5, 5.75, 6, 6.25, 6.5, 6.75, 7, 7.25, 7.5, 7.75, 8, 8.25, 8.5, 8.75, 9, 9.25, 9.5, 9.75, 10, 10.25, 10.5, 10.75, 11, 11.25, 11.5, 11.75, 12, 12.25, 12.5, 12.75, 13, 13.25, 13.5, 13.75, 14, 14.25, 14.5, 14.75, 15, 15.25, 15.5, 15.75, 16, 16.25, 16.5, 16.75, 17, 17.25, 17.5, 17.75, 18, 18.25, 18.5, 18.75, 19, 19.25, 19.5, 19.75, 20], y: [0.2, 0.1902, 0.181, 0.1721, 0.1637, 0.1558, 0.1482, 0.1409, 0.1341, 0.1275, 0.1213, 0.1154, 0.1098, 0.1044, 0.09932, 0.09447, 0.08987, 0.08548, 0.08131, 0.07735, 0.07358, 0.06999, 0.06657, 0.06333, 0.06024, 0.0573, 0.05451, 0.05185, 0.04932, 0.04691, 0.04463, 0.04245, 0.04038, 0.03841, 0.03654, 0.03475, 0.03306, 0.03145, 0.02991, 0.02845, 0.02707, 0.02575, 0.02449, 0.0233, 0.02216, 0.02108, 0.02005, 0.01907, 0.01814, 0.01726, 0.01642, 0.01562, 0.01485, 0.01413, 0.01344, 0.01279, 0.01216, 0.01157, 0.011, 0.01047, 0.009957, 0.009472, 0.00901, 0.00857, 0.008152, 0.007755, 0.007377, 0.007017, 0.006675, 0.006349, 0.006039, 0.005745, 0.005465, 0.005198, 0.004945, 0.004704, 0.004474, 0.004256, 0.004048, 0.003851, 0.003663] }
              ],
              marks: [{ x: 3.466, y: 0.1, label: 'median 3.47' }, { x: 5, y: 0.07358, label: 'mean 5' }],
            }
          },
          { t: 'p', text: 'The mean lies beyond the median because the long right-hand tail of rare long-lived components pulls the mean up. The same density, with a different rate, describes radioactive decay, and there the median has a familiar name: the **half-life**.' },
          { t: 'p', text: 'The most important density of all is the bell curve of the Learn topic Normal distribution: φ(z) = e^(−z²/2)/√(2π) for a standard normal variable Z. It has no antiderivative made of familiar functions, so its probabilities are computed numerically, just as Simpson’s rule does below. (That its total area is exactly 1 is a classic result, usually proved with a double integral.)' },
          { t: 'visual', v: {"kind": "graph", "plot": "normal"} },
          {
            t: 'code',
            title: 'Probabilities as areas',
            code: `import math

def simpson(f, a, b, n=200):
    h = (b - a) / n
    odd = sum(f(a + k * h) for k in range(1, n, 2))
    even = sum(f(a + k * h) for k in range(2, n, 2))
    return h / 3 * (f(a) + 4 * odd + 2 * even + f(b))

def life(t):                 # exponential lifetime density
    return 0.2 * math.exp(-0.2 * t)

print(f'total (to t = 200):  {simpson(life, 0, 200, 2000):.4f}')
print(f'P(2 <= T <= 6):      {simpson(life, 2, 6):.4f}')
mean = simpson(lambda t: t * life(t), 0, 200, 2000)
print(f'mean lifetime:       {mean:.4f} years')

def phi(z):                  # standard normal density
    return math.exp(-z * z / 2) / math.sqrt(2 * math.pi)

for k in [1, 2, 3]:
    print(f'P(-{k} <= Z <= {k}):    {simpson(phi, -k, k):.4f}')`,
            output: `total (to t = 200):  1.0000
P(2 <= T <= 6):      0.3691
mean lifetime:       5.0000 years
P(-1 <= Z <= 1):    0.6827
P(-2 <= Z <= 2):    0.9545
P(-3 <= Z <= 3):    0.9973`,
            explain: [
              'The infinite range is cut off at t = 200, where e^(−40) is far too small to matter: improper integrals are handled numerically by truncating a negligible tail.',
              'The total is 1, P(2 ≤ T ≤ 6) and the mean match the exact values 0.3691 and 5 found with antiderivatives.',
              'The normal probabilities 0.6827, 0.9545 and 0.9973 are the 68–95–99.7 rule for one, two and three standard deviations, computed here from scratch.',
            ]
          },
          { t: 'p', text: 'Looking ahead: the p-test becomes the integral test for series; exponential decay returns as the solution of a differential equation; and double integrals, in the unit on several variables, find volumes under surfaces, with Monte Carlo methods for regions that are hard to slice.' },
        ],
        practice: [
          {
            q: 'Find the average value of sin x on [0, π], and a point where sin x equals it.',
            a: '(1/π) ∫₀^π sin x dx = (1/π)[−cos x]₀^π = 2/π ≈ 0.6366. sin c = 2/π at c = arcsin(2/π) ≈ 0.6901 (and also at π − 0.6901 ≈ 2.4515).'
          },
          {
            q: 'The region between y = x and y = x² for 0 ≤ x ≤ 1 is spun about the x-axis. Find the volume.',
            a: 'On (0, 1), x > x², so the outer radius is x and the inner radius is x². Washers: V = π ∫₀¹ (x² − x⁴) dx = π(1/3 − 1/5) = 2π/15 ≈ 0.4189.'
          },
          {
            q: 'A spring has stiffness 400 N/m. How much work is needed to stretch it from 0.1 m to 0.3 m beyond its natural length?',
            a: 'W = ∫ from 0.1 to 0.3 of 400x dx = 200[x²] from 0.1 to 0.3 = 200(0.09 − 0.01) = 16 J.'
          },
          {
            q: 'For which p does ∫₁^∞ x/(x² + 1)ᵖ dx converge? Find its value when p = 2.',
            a: 'Substitute u = x² + 1, du = 2x dx: it becomes ½ ∫₂^∞ u⁻ᵖ du, which converges exactly when p > 1. For p = 2: ½[−1/u]₂^∞ = ½ × ½ = 1/4.'
          },
        ],
        exercises: [
          {
            task: 'On a spring day the temperature is modelled as T(t) = 12 + 5 sin(π(t − 9)/12) °C, with t in hours. Find the average temperature between 09:00 and 17:00 (t = 9 to t = 17) with Simpson’s rule, n = 100, and print it as `average = 15.58 °C` (2 decimal places).',
            starter: `import math

def T(t):
    return 12 + 5 * math.sin(math.pi * (t - 9) / 12)

def simpson(f, a, b, n):
    h = (b - a) / n
    odd = sum(f(a + k * h) for k in range(1, n, 2))
    even = sum(f(a + k * h) for k in range(2, n, 2))
    return h / 3 * (f(a) + 4 * odd + 2 * even + f(b))

average = 0.0       # (1 / (b - a)) times the integral
print(f'average = {average:.2f} °C')`,
            hint: 'The interval is 17 − 9 = 8 hours long, so the average is `simpson(T, 9, 17, 100) / 8`.',
            solution: `import math

def T(t):
    return 12 + 5 * math.sin(math.pi * (t - 9) / 12)

def simpson(f, a, b, n):
    h = (b - a) / n
    odd = sum(f(a + k * h) for k in range(1, n, 2))
    even = sum(f(a + k * h) for k in range(2, n, 2))
    return h / 3 * (f(a) + 4 * odd + 2 * even + f(b))

average = simpson(T, 9, 17, 100) / (17 - 9)
print(f'average = {average:.2f} °C')`,
            output: `average = 15.58 °C`
          },
          {
            task: 'The curve y = eˣ for 0 ≤ x ≤ 1 is spun about the x-axis. Work out the exact volume π(e² − 1)/2 from V = π∫ e^(2x) dx, then estimate it by adding up 1000 discs, each with its radius taken at the middle of its slice. Print both to 4 decimal places as `exact = 10.0359` and `discs = 10.0359`.',
            starter: `import math

exact = 0.0         # pi (e^2 - 1) / 2

n = 1000
dx = 1 / n
discs = 0.0
# add the volume pi r^2 dx of each disc here

print(f'exact = {exact:.4f}')
print(f'discs = {discs:.4f}')`,
            hint: 'In a loop over k from 0 to 999, take x = (k + 0.5) × dx, r = eˣ, and add `math.pi * r**2 * dx` to `discs`.',
            solution: `import math

exact = math.pi * (math.e**2 - 1) / 2

n = 1000
dx = 1 / n
discs = 0.0
for k in range(n):
    r = math.exp((k + 0.5) * dx)
    discs += math.pi * r**2 * dx

print(f'exact = {exact:.4f}')
print(f'discs = {discs:.4f}')`,
            output: `exact = 10.0359
discs = 10.0359`
          },
          {
            task: 'A component’s lifetime T (years) has density f(t) = 0.2e^(−0.2t). Using the exact formula P(T > t) = e^(−0.2t), print P(T > 5) and P(2 ≤ T ≤ 6) to 4 decimal places, then the median 5 ln 2 to 2 decimal places, as three lines: `P(T > 5) = 0.3679`, `P(2 <= T <= 6) = 0.3691` and `median = 3.47 years`.',
            starter: `import math

def survive(t):
    return 1.0      # P(T > t) = e^(-0.2 t)

print(f'P(T > 5) = {survive(5):.4f}')`,
            hint: 'P(2 ≤ T ≤ 6) = P(T > 2) − P(T > 6), and the median solves e^(−0.2m) = ½.',
            solution: `import math

def survive(t):
    return math.exp(-0.2 * t)

print(f'P(T > 5) = {survive(5):.4f}')
print(f'P(2 <= T <= 6) = {survive(2) - survive(6):.4f}')
print(f'median = {5 * math.log(2):.2f} years')`,
            output: `P(T > 5) = 0.3679
P(2 <= T <= 6) = 0.3691
median = 3.47 years`
          },
        ]
      },
    ]
  }
];
