import type { ClassUnit } from './types';

// Calculus: rules of differentiation, using derivatives.
export const CALC_2: ClassUnit[] = [
  {
    id: 'calc-rules',
    title: 'Rules of differentiation',
    summary: 'Differentiate products, quotients, composite functions and curves given by equations, and use the chain rule to link rates of change.',
    lessons: [
      {
        id: 'calc-product-quotient',
        title: 'The product and quotient rules',
        summary: 'Differentiate products and quotients of functions, explain where both rules come from, and check every answer numerically.',
        blocks: [
          { t: 'p', text: 'By the end of calculus-1 (the lesson on standard derivatives, and the Learn topic **Differentiation**) you could differentiate xⁿ, eˣ, ln x, sin x and cos x, and, by **linearity**, any sum of constant multiples of them. That covers `3x⁴ − 2 sin x + 5eˣ`, but not the formulas that turn up when two effects act together. A spring that is slowly losing energy has a position like `e^(−t) cos t`, a shrinking exponential times an oscillation; the area of a plate whose width and height both change is a product w(t) × h(t); `tan x` is the quotient sin x ÷ cos x. This lesson gives the two rules that deal with multiplying and dividing functions, and shows why they are true.' },
          { t: 'p', text: 'Start with the tempting guess: "the derivative of a product is the product of the derivatives". Test it on the simplest case, `x × x`. The product is x², whose derivative is 2x. The derivatives of the two factors are 1 and 1, whose product is 1. The guess is wrong at every x except x = ½, so we need to think again.' },
          { t: 'p', text: '**A growing rectangle.** Picture a rectangle whose width u and height v both grow with time. Its area is A = uv. In a short time Δt the width grows by Δu and the height by Δv, so the new area is `(u + Δu)(v + Δv) = uv + u Δv + v Δu + Δu Δv`. The extra area is made of three pieces: a thin strip along the top (u Δv), a thin strip down the side (v Δu) and a tiny corner (Δu Δv).' },
          { t: 'p', text: 'Divide by Δt to get the average rate of growth: `ΔA/Δt = u (Δv/Δt) + v (Δu/Δt) + Δu (Δv/Δt)`. Now let Δt → 0. The two strip terms become u v′ and v u′. The corner term is Δu times something that tends to v′, and Δu itself tends to 0, so the corner disappears. That is the whole rule: **each factor takes its turn to change while the other is held fixed**, and the two contributions add.' },
          { t: 'p', text: 'With numbers: a window on a screen is being stretched. It is 3 cm wide and 5 cm tall, its width is growing at 0.2 cm/s and its height at 0.1 cm/s. The area grows at `0.2 × 5 + 3 × 0.1 = 1.0 + 0.3 = 1.3 cm²/s`. The wrong guess u′v′ would give 0.2 × 0.1 = 0.02 cm²/s, which leaves out both strips and keeps only the corner, the one piece that does not matter.' },
          { t: 'box', kind: 'rule', title: 'The product rule', text: [
            'If u and v are differentiable at x, then so is their product, and `(uv)′ = u′v + uv′`.',
            'In Leibniz notation: `d(uv)/dx = v du/dx + u dv/dx`.',
            'For three factors, each takes its turn: `(uvw)′ = u′vw + uv′w + uvw′`.'
          ] },
          { t: 'p', text: '**Proof from first principles.** This mirrors the rectangle. Write the difference quotient for uv and add and subtract the same term, u(x)v(x + h), in the middle: `[u(x + h)v(x + h) − u(x)v(x + h) + u(x)v(x + h) − u(x)v(x)] ÷ h`. Group it as `[(u(x + h) − u(x)) ÷ h] × v(x + h) + u(x) × [(v(x + h) − v(x)) ÷ h]`. As h → 0 the first bracket tends to u′(x), the second to v′(x), and v(x + h) tends to v(x) because a differentiable function is continuous (calculus-1, the derivative from first principles). The limit is u′(x)v(x) + u(x)v′(x).' },
          { t: 'example', title: 'A product of a power and a sine', question: 'Differentiate y = x² sin x, and find the gradient at x = π/2.', steps: [
            'Name the factors: u = x² and v = sin x.',
            'Differentiate each: u′ = 2x and v′ = cos x.',
            'Apply the rule: y′ = u′v + uv′ = 2x sin x + x² cos x.',
            'At x = π/2: sin(π/2) = 1 and cos(π/2) = 0, so y′ = 2 × (π/2) × 1 + (π²/4) × 0 = π.',
            'Sense check: near π/2 the sine factor is flat (at its peak), so the slope comes only from the x² factor growing: 2x × 1 = π ≈ 3.142. The first code block below confirms this numerically.'
          ], answer: 'y′ = 2x sin x + x² cos x, and the gradient at x = π/2 is π ≈ 3.142.' },
          { t: 'example', title: 'Where is x ln x smallest?', question: 'Differentiate f(x) = x ln x for x > 0 and find where its gradient is zero.', steps: [
            'u = x, so u′ = 1; v = ln x, so v′ = 1/x.',
            'f′(x) = 1 × ln x + x × (1/x) = ln x + 1.',
            'Set f′(x) = 0: ln x = −1, so x = e⁻¹ = 1/e ≈ 0.3679.',
            'There f(1/e) = (1/e) × (−1) = −1/e ≈ −0.3679.',
            'For x < 1/e, ln x + 1 < 0 (falling); for x > 1/e it is positive (rising). So this is the lowest point of the curve. The lesson on curve sketching, later in this part, turns this sign argument into a general test.'
          ], answer: 'f′(x) = ln x + 1, which is zero at x = 1/e, where f has its minimum value −1/e.' },
          {
            t: 'code',
            title: 'Check the product rule numerically',
            code: `import math

def slope(f, x, h=1e-5):
    """Central difference: gradient of a tiny chord centred on x."""
    return (f(x + h) - f(x - h)) / (2 * h)

def y(x):
    return x**2 * math.sin(x)

def product_rule(x):
    return 2 * x * math.sin(x) + x**2 * math.cos(x)

def wrong_guess(x):
    return 2 * x * math.cos(x)       # u' times v': the tempting mistake

print('   x    numeric    rule      guess')
for x in [0.5, 1.0, math.pi / 2, 2.5]:
    print(f'{x:5.3f} {slope(y, x):9.5f} {product_rule(x):9.5f}'
          f' {wrong_guess(x):9.5f}')`,
            output: `   x    numeric    rule      guess
0.500   0.69882   0.69882   0.87758
1.000   2.22324   2.22324   1.08060
1.571   3.14159   3.14159   0.00000
2.500  -2.01479  -2.01479  -4.00572`,
            explain: [
              '`slope` estimates f′(x) from the chord between x − h and x + h. Calculus-1 (the lesson on rates of change) showed that this centred chord has an error proportional to h², so with h = 0.00001 it agrees with the true derivative to about ten decimal places.',
              'The product-rule column matches the numerical column at every point, including π at x = π/2 ≈ 1.571.',
              'The guess u′v′ = 2x cos x is wrong everywhere, and even has the wrong sign at x = 2.5. A quick numerical check like this catches most algebra slips.'
            ]
          },
          { t: 'p', text: '**The quotient rule.** Now let y = u/v, where v is not zero. We could start again from first principles, but there is a neater route: rewrite the quotient as a product, u = y × v, and differentiate with the product rule: `u′ = y′v + yv′`. Solve for y′: `y′ = (u′ − yv′)/v`. Replace y by u/v and multiply top and bottom by v: `y′ = (u′v − uv′)/v²`. (This assumes y is differentiable; the first-principles proof shows that it is whenever u and v are and v ≠ 0.)' },
          { t: 'box', kind: 'rule', title: 'The quotient rule', text: [
            'If u and v are differentiable at x and v(x) ≠ 0, then `(u/v)′ = (u′v − uv′)/v²`.',
            'Order matters: the numerator starts with **u′v**, the derivative of the top times the bottom. Swapping the two terms flips the sign of the answer.',
            'A useful special case, with u = 1: `(1/v)′ = −v′/v²`.'
          ] },
          { t: 'example', title: 'The derivative of tan x', question: 'Use the quotient rule on tan x = sin x ÷ cos x.', steps: [
            'u = sin x, u′ = cos x; v = cos x, v′ = −sin x.',
            'Numerator: u′v − uv′ = cos x × cos x − sin x × (−sin x) = cos²x + sin²x.',
            'By Pythagoras’ theorem on the unit circle, cos²x + sin²x = 1.',
            'So (tan x)′ = 1/cos²x, which is also written sec²x, or 1 + tan²x.',
            'Check at x = 0: the gradient is 1/1 = 1, and tan x ≈ x near 0, a line of gradient 1. ✓ Near x = π/2, cos x → 0 and the gradient shoots up, matching the vertical asymptote of tan x.'
          ], answer: '(tan x)′ = 1/cos²x = 1 + tan²x, valid wherever cos x ≠ 0.' },
          { t: 'example', title: 'A drug in the bloodstream', question: 'In an illustrative model, the concentration of a drug t hours after a tablet is taken is C(t) = 20t ÷ eᵗ milligrams per litre. Find the rate C′(t), the time of the peak and the peak concentration.', steps: [
            'Top: u = 20t, u′ = 20. Bottom: v = eᵗ, v′ = eᵗ.',
            'Quotient rule: C′(t) = (20eᵗ − 20t eᵗ)/(eᵗ)² = 20eᵗ(1 − t)/e²ᵗ = 20(1 − t)/eᵗ.',
            'eᵗ is never zero, so C′(t) = 0 only when t = 1 hour.',
            'For t < 1, C′ > 0 (the level rises as the tablet is absorbed); for t > 1, C′ < 0 (the body clears it faster than it arrives). So t = 1 is the peak.',
            'C(1) = 20/e ≈ 7.358 mg/L. The units of C′ are mg/L per hour: at t = 0 the level is rising at 20 mg/L per hour.'
          ], answer: 'C′(t) = 20(1 − t)/eᵗ; the peak is at t = 1 hour, with C = 20/e ≈ 7.358 mg/L.' },
          { t: 'chart', chart: {"title": "C(t) = 20t ÷ eᵗ and its rate of change", "xlabel": "t (hours)", "ylabel": "mg/L and mg/L per hour", "series": [{"kind": "line", "x": [0.0, 0.05, 0.1, 0.15, 0.2, 0.25, 0.3, 0.35, 0.4, 0.45, 0.5, 0.55, 0.6, 0.65, 0.7, 0.75, 0.8, 0.85, 0.9, 0.95, 1.0, 1.05, 1.1, 1.15, 1.2, 1.25, 1.3, 1.35, 1.4, 1.45, 1.5, 1.55, 1.6, 1.65, 1.7, 1.75, 1.8, 1.85, 1.9, 1.95, 2.0, 2.05, 2.1, 2.15, 2.2, 2.25, 2.3, 2.35, 2.4, 2.45, 2.5, 2.55, 2.6, 2.65, 2.7, 2.75, 2.8, 2.85, 2.9, 2.95, 3.0, 3.05, 3.1, 3.15, 3.2, 3.25, 3.3, 3.35, 3.4, 3.45, 3.5, 3.55, 3.6, 3.65, 3.7, 3.75, 3.8, 3.85, 3.9, 3.95, 4.0, 4.05, 4.1, 4.15, 4.2, 4.25, 4.3, 4.35, 4.4, 4.45, 4.5, 4.55, 4.6, 4.65, 4.7, 4.75, 4.8, 4.85, 4.9, 4.95, 5.0, 5.05, 5.1, 5.15, 5.2, 5.25, 5.3, 5.35, 5.4, 5.45, 5.5, 5.55, 5.6, 5.65, 5.7, 5.75, 5.8, 5.85, 5.9, 5.95, 6.0], "y": [0.0, 0.9512, 1.81, 2.582, 3.275, 3.894, 4.445, 4.933, 5.363, 5.739, 6.065, 6.346, 6.586, 6.787, 6.952, 7.085, 7.189, 7.266, 7.318, 7.348, 7.358, 7.349, 7.323, 7.283, 7.229, 7.163, 7.086, 6.999, 6.905, 6.803, 6.694, 6.58, 6.461, 6.338, 6.211, 6.082, 5.951, 5.818, 5.684, 5.549, 5.413, 5.278, 5.143, 5.009, 4.875, 4.743, 4.612, 4.482, 4.354, 4.228, 4.104, 3.982, 3.862, 3.745, 3.629, 3.516, 3.405, 3.297, 3.191, 3.088, 2.987, 2.889, 2.793, 2.7, 2.609, 2.52, 2.434, 2.351, 2.269, 2.19, 2.114, 2.039, 1.967, 1.897, 1.83, 1.764, 1.7, 1.639, 1.579, 1.521, 1.465, 1.411, 1.359, 1.308, 1.26, 1.212, 1.167, 1.123, 1.08, 1.039, 0.9998, 0.9616, 0.9248, 0.8892, 0.855, 0.8219, 0.7901, 0.7594, 0.7298, 0.7013, 0.6738, 0.6473, 0.6219, 0.5973, 0.5737, 0.551, 0.5291, 0.5081, 0.4878, 0.4683, 0.4495, 0.4315, 0.4142, 0.3975, 0.3814, 0.366, 0.3512, 0.3369, 0.3233, 0.3101, 0.2975], "label": "C(t)"}, {"kind": "line", "x": [0.0, 0.05, 0.1, 0.15, 0.2, 0.25, 0.3, 0.35, 0.4, 0.45, 0.5, 0.55, 0.6, 0.65, 0.7, 0.75, 0.8, 0.85, 0.9, 0.95, 1.0, 1.05, 1.1, 1.15, 1.2, 1.25, 1.3, 1.35, 1.4, 1.45, 1.5, 1.55, 1.6, 1.65, 1.7, 1.75, 1.8, 1.85, 1.9, 1.95, 2.0, 2.05, 2.1, 2.15, 2.2, 2.25, 2.3, 2.35, 2.4, 2.45, 2.5, 2.55, 2.6, 2.65, 2.7, 2.75, 2.8, 2.85, 2.9, 2.95, 3.0, 3.05, 3.1, 3.15, 3.2, 3.25, 3.3, 3.35, 3.4, 3.45, 3.5, 3.55, 3.6, 3.65, 3.7, 3.75, 3.8, 3.85, 3.9, 3.95, 4.0, 4.05, 4.1, 4.15, 4.2, 4.25, 4.3, 4.35, 4.4, 4.45, 4.5, 4.55, 4.6, 4.65, 4.7, 4.75, 4.8, 4.85, 4.9, 4.95, 5.0, 5.05, 5.1, 5.15, 5.2, 5.25, 5.3, 5.35, 5.4, 5.45, 5.5, 5.55, 5.6, 5.65, 5.7, 5.75, 5.8, 5.85, 5.9, 5.95, 6.0], "y": [20.0, 18.07, 16.29, 14.63, 13.1, 11.68, 10.37, 9.161, 8.044, 7.014, 6.065, 5.193, 4.39, 3.654, 2.98, 2.362, 1.797, 1.282, 0.8131, 0.3867, 0.0, -0.3499, -0.6657, -0.9499, -1.205, -1.433, -1.635, -1.815, -1.973, -2.111, -2.231, -2.335, -2.423, -2.497, -2.558, -2.607, -2.645, -2.673, -2.692, -2.703, -2.707, -2.703, -2.694, -2.679, -2.659, -2.635, -2.607, -2.575, -2.54, -2.503, -2.463, -2.421, -2.377, -2.331, -2.285, -2.237, -2.189, -2.14, -2.091, -2.041, -1.991, -1.942, -1.892, -1.843, -1.794, -1.745, -1.697, -1.649, -1.602, -1.556, -1.51, -1.465, -1.421, -1.378, -1.335, -1.293, -1.253, -1.213, -1.174, -1.136, -1.099, -1.063, -1.028, -0.9932, -0.9597, -0.9272, -0.8955, -0.8648, -0.8349, -0.8058, -0.7776, -0.7503, -0.7237, -0.698, -0.6731, -0.6489, -0.6255, -0.6028, -0.5808, -0.5596, -0.539, -0.5192, -0.4999, -0.4814, -0.4634, -0.446, -0.4293, -0.4131, -0.3975, -0.3824, -0.3678, -0.3538, -0.3402, -0.3271, -0.3145, -0.3024, -0.2906, -0.2794, -0.2685, -0.258, -0.2479], "label": "C′(t) by the quotient rule", "dashed": true}], "marks": [{"x": 1.0, "y": 7.358, "label": "peak: C′(1) = 0"}]} },
          {
            t: 'code',
            title: 'The quotient rule on the drug model',
            code: `import math
from bedrock import plot, show

def C(t):
    return 20 * t / math.exp(t)          # mg/L

def C_rate(t):
    # quotient rule (u'v - uv') / v**2 with u = 20t and v = e**t
    u, du = 20 * t, 20
    v, dv = math.exp(t), math.exp(t)
    return (du * v - u * dv) / v**2

for t in [0.0, 0.5, 1.0, 2.0, 4.0]:
    print(f't = {t:.1f} h: C = {C(t):6.3f}, rate = {C_rate(t):7.3f}')

ts = [i * 0.05 for i in range(121)]
plot(ts, [C(t) for t in ts], label='C(t) in mg/L')
plot(ts, [C_rate(t) for t in ts], label='rate in mg/L per hour')
show(title='Concentration and its rate of change', xlabel='t (hours)')`,
            output: `t = 0.0 h: C =  0.000, rate =  20.000
t = 0.5 h: C =  6.065, rate =   6.065
t = 1.0 h: C =  7.358, rate =   0.000
t = 2.0 h: C =  5.413, rate =  -2.707
t = 4.0 h: C =  1.465, rate =  -1.099`,
            explain: [
              '`C_rate` is the quotient rule written out term by term: `du * v - u * dv` is u′v − uv′, divided by v².',
              'The rate is exactly 0 at t = 1, where C peaks at 7.358 mg/L. After the peak the rate is negative. It is most negative at t = 2 (−2.707 mg/L per hour) and then shrinks in size: the less drug remains, the more slowly it is cleared. The lesson on curve sketching finds t = 2 as an inflection point.',
              'The chart shows the link: the rate curve crosses zero exactly where the concentration curve is flat at the top.'
            ]
          },
          { t: 'check', q: 'Use the quotient rule to differentiate 1/x. Does it agree with what you found from first principles in calculus-1?', a: 'u = 1, u′ = 0; v = x, v′ = 1. So (1/x)′ = (0 × x − 1 × 1)/x² = −1/x². This matches the first-principles result, and the power rule for x⁻¹: −1 × x⁻² = −1/x².' },
          { t: 'p', text: '**Choosing a rule.** The rules always work, but they are not always the shortest path. Before reaching for the quotient rule, see whether the quotient simplifies: `(x² + 1)/x = x + x⁻¹`, whose derivative 1 − x⁻² takes one line. A constant on the bottom is just a constant multiple: `sin x / 4` is (1/4) sin x. A product with a constant factor needs only linearity: `(5x³)′ = 15x²`. Keep the product rule for two genuinely varying factors, and the quotient rule for a varying bottom that will not simplify.' },
          {
            t: 'code',
            title: 'A tiny automatic differentiator',
            code: `class Dual:
    """A number a + b*eps with eps**2 = 0. The b part is a derivative."""
    def __init__(self, val, der=0.0):
        self.val, self.der = val, der

    def __add__(self, other):
        other = lift(other)
        return Dual(self.val + other.val, self.der + other.der)

    def __mul__(self, other):            # the product rule
        other = lift(other)
        return Dual(self.val * other.val,
                    self.der * other.val + self.val * other.der)

    __radd__ = __add__
    __rmul__ = __mul__

def lift(c):
    return c if isinstance(c, Dual) else Dual(c, 0.0)

x = Dual(3.0, 1.0)              # x = 3, and dx/dx = 1
g = x * x * x * (x + 2)         # g(x) = x**4 + 2x**3
print(f'g(3) = {g.val}, dg/dx = {g.der}')
print(f'check: 4*27 + 6*9 = {4 * 27 + 6 * 9}')
p = 5 * x * x + 2 * x + 7
print(f'p(3) = {p.val}, dp/dx = {p.der}')`,
            output: `g(3) = 135.0, dg/dx = 162.0
check: 4*27 + 6*9 = 162
p(3) = 58.0, dp/dx = 32.0`,
            explain: [
              'A **dual number** carries a value and a derivative together. Multiplying (a + bε)(c + dε) gives ac + (ad + bc)ε + bdε², and with ε² = 0 the ε part is exactly the product rule: the derivative of the product is a′c + ac′.',
              'Start with x = 3 and derivative 1 (since dx/dx = 1). Every `+` and `*` updates the value and the derivative together, so the derivative of the whole formula comes out exact, with no step size h and no algebra by hand.',
              'This is **automatic differentiation**, the idea that lets machine-learning software find derivatives of formulas with millions of terms. Exercise 2 asks you to teach it the quotient rule.'
            ]
          },
          { t: 'note', text: '**Pitfalls.** (1) (uv)′ is not u′v′. (2) In the quotient rule the order u′v − uv′ matters, and the bottom is squared: v², not v. (3) Do not drop a factor: the derivative of x eˣ is eˣ + x eˣ, not just eˣ. (4) Simplify first when you can, and check one value numerically when you cannot.' },
          { t: 'p', text: '**Looking ahead.** The next lesson, **The chain rule**, completes the set: with linearity, the product, quotient and chain rules you can differentiate any formula built from the standard functions. Much later, the product rule read backwards becomes **integration by parts** (calculus-3, techniques of integration), one of the main tools for finding areas.' }
        ],
        practice: [
          { q: 'Differentiate y = (3x² − 1)(x³ + 2x) twice: once with the product rule and once by expanding first. Check that the answers agree.', a: 'Product rule: u = 3x² − 1, u′ = 6x; v = x³ + 2x, v′ = 3x² + 2. y′ = 6x(x³ + 2x) + (3x² − 1)(3x² + 2) = 6x⁴ + 12x² + 9x⁴ + 6x² − 3x² − 2 = 15x⁴ + 15x² − 2. Expanding: y = 3x⁵ + 6x³ − x³ − 2x = 3x⁵ + 5x³ − 2x, so y′ = 15x⁴ + 15x² − 2. They agree.' },
          { q: 'Differentiate f(x) = (x² + 1)/(x − 1) and find the x-values where the gradient is zero.', a: 'u = x² + 1, u′ = 2x; v = x − 1, v′ = 1. f′(x) = [2x(x − 1) − (x² + 1)]/(x − 1)² = (x² − 2x − 1)/(x − 1)². The gradient is zero when x² − 2x − 1 = 0, so x = 1 ± √2, that is x ≈ 2.414 and x ≈ −0.414 (both allowed, since neither is 1).' },
          { q: 'Show that the derivative of sec x = 1/cos x is sin x / cos²x (also written sec x tan x).', a: 'Use (1/v)′ = −v′/v² with v = cos x, v′ = −sin x: (1/cos x)′ = −(−sin x)/cos²x = sin x/cos²x = (1/cos x)(sin x/cos x) = sec x tan x.' },
          { q: 'A rectangle is 4 cm wide and 10 cm tall. Its width is growing at 0.5 cm/s while its height is shrinking at 0.3 cm/s. Is its area growing or shrinking at this instant, and how fast?', a: 'A = wh, so dA/dt = (dw/dt)h + w(dh/dt) = 0.5 × 10 + 4 × (−0.3) = 5 − 1.2 = 3.8 cm²/s. The area is growing at 3.8 cm²/s.' }
        ],
        exercises: [
          {
            task: 'Let f(x) = x³ cos x. Work out f′(x) by the product rule, code it as `rule(x)`, and compare it with the central-difference slope at x = 1.2 (h = 0.00001). Print one line, both to 6 decimal places, like `rule = 1.234567, numeric = 1.234567`.',
            starter: `import math

def f(x):
    return x**3 * math.cos(x)

def rule(x):
    return 0.0          # replace with the product-rule derivative

def slope(f, x, h=1e-5):
    return (f(x + h) - f(x - h)) / (2 * h)

x = 1.2
print(f'rule = {rule(x):.6f}, numeric = {slope(f, x):.6f}')`,
            hint: 'u = x³ has u′ = 3x², and v = cos x has v′ = −sin x. So f′(x) = 3x² cos x − x³ sin x.',
            solution: `import math

def f(x):
    return x**3 * math.cos(x)

def rule(x):
    return 3 * x**2 * math.cos(x) - x**3 * math.sin(x)

def slope(f, x, h=1e-5):
    return (f(x + h) - f(x - h)) / (2 * h)

x = 1.2
print(f'rule = {rule(x):.6f}, numeric = {slope(f, x):.6f}')`,
            output: `rule = -0.045178, numeric = -0.045178`
          },
          {
            task: 'The `Dual` class below can add, subtract and multiply, but its division ignores the derivative. Fix `__truediv__` so that the derivative part follows the quotient rule, then print f(x) = (x² + 1)/(x − 1) at x = 3 and g(x) = x/(x² + 1) at x = 2, as `f(3) = 5.0, df/dx = 0.5` and `g(2) = 0.4, dg/dx = -0.12`.',
            starter: `class Dual:
    def __init__(self, val, der=0.0):
        self.val, self.der = val, der

    def __add__(self, o):
        o = lift(o)
        return Dual(self.val + o.val, self.der + o.der)

    def __sub__(self, o):
        o = lift(o)
        return Dual(self.val - o.val, self.der - o.der)

    def __mul__(self, o):
        o = lift(o)
        return Dual(self.val * o.val, self.der * o.val + self.val * o.der)

    def __truediv__(self, o):
        o = lift(o)
        return Dual(self.val / o.val, 0.0)    # fix the derivative part

def lift(c):
    return c if isinstance(c, Dual) else Dual(c, 0.0)

x = Dual(3.0, 1.0)
f = (x * x + 1) / (x - 1)
print(f'f(3) = {f.val}, df/dx = {f.der}')
x = Dual(2.0, 1.0)
g = x / (x * x + 1)
print(f'g(2) = {g.val}, dg/dx = {g.der}')`,
            hint: 'With top (a, a′) and bottom (b, b′), the derivative of the quotient is (a′b − ab′)/b². In the code that is `(self.der * o.val - self.val * o.der) / o.val**2`.',
            solution: `class Dual:
    def __init__(self, val, der=0.0):
        self.val, self.der = val, der

    def __add__(self, o):
        o = lift(o)
        return Dual(self.val + o.val, self.der + o.der)

    def __sub__(self, o):
        o = lift(o)
        return Dual(self.val - o.val, self.der - o.der)

    def __mul__(self, o):
        o = lift(o)
        return Dual(self.val * o.val, self.der * o.val + self.val * o.der)

    def __truediv__(self, o):
        o = lift(o)
        der = (self.der * o.val - self.val * o.der) / o.val**2
        return Dual(self.val / o.val, der)

def lift(c):
    return c if isinstance(c, Dual) else Dual(c, 0.0)

x = Dual(3.0, 1.0)
f = (x * x + 1) / (x - 1)
print(f'f(3) = {f.val}, df/dx = {f.der}')
x = Dual(2.0, 1.0)
g = x / (x * x + 1)
print(f'g(2) = {g.val}, dg/dx = {g.der}')`,
            output: `f(3) = 5.0, df/dx = 0.5
g(2) = 0.4, dg/dx = -0.12`
          },
          {
            task: 'A rectangle has width w(t) = 2 + 0.5t cm and height h(t) = 10 − 0.3t cm, with t in seconds. Use the product rule to write dA/dt for its area A = wh. Print dA/dt at t = 0, 4 and 8 as `t = 0: dA/dt = 4.40 cm^2/s`, then solve dA/dt = 0 and print `area is largest at t = 14.67 s`.',
            starter: `def w(t):
    return 2 + 0.5 * t

def h(t):
    return 10 - 0.3 * t

def area_rate(t):
    return 0.0     # product rule: w'h + wh'

for t in [0, 4, 8]:
    print(f't = {t}: dA/dt = {area_rate(t):.2f} cm^2/s')`,
            hint: 'w′ = 0.5 and h′ = −0.3, so dA/dt = 0.5 h(t) − 0.3 w(t). This simplifies to 4.4 − 0.3t, which is zero when t = 4.4/0.3.',
            solution: `def w(t):
    return 2 + 0.5 * t

def h(t):
    return 10 - 0.3 * t

def area_rate(t):
    return 0.5 * h(t) + w(t) * (-0.3)

for t in [0, 4, 8]:
    print(f't = {t}: dA/dt = {area_rate(t):.2f} cm^2/s')
t_best = 4.4 / 0.3
print(f'area is largest at t = {t_best:.2f} s')`,
            output: `t = 0: dA/dt = 4.40 cm^2/s
t = 4: dA/dt = 3.20 cm^2/s
t = 8: dA/dt = 2.00 cm^2/s
area is largest at t = 14.67 s`
          }
        ]
      },
      {
        id: 'calc-chain-rule',
        title: 'The chain rule',
        summary: 'Differentiate composite functions, exponentials with any base and awkward products and powers, using the chain rule and logarithmic differentiation.',
        blocks: [
          { t: 'p', text: 'Most formulas in science are **composites**: one function fed into another. A spring’s position `0.05 cos(4t)` puts 4t into cosine; the bell curve `e^(−x²/2)` puts −x²/2 into the exponential; the upper half of a circle, `√(1 − x²)`, puts 1 − x² into a square root. Calculus-1 (the lesson on functions) wrote these as f(g(x)): first apply the **inner** function g, then the **outer** function f. The product and quotient rules cannot split them, because nothing is being multiplied. We need a rule for composition itself.' },
          { t: 'p', text: '**Rates multiply.** A weather balloon rises at 5 m/s, which is 0.005 km/s. In the lower atmosphere the temperature falls by about 6.5 °C for every kilometre of height. How fast does the temperature around the balloon fall? Each second it climbs 0.005 km, and each kilometre of climb lowers the temperature by 6.5 °C. So the temperature changes at `−6.5 °C/km × 0.005 km/s = −0.0325 °C/s`, about −1.95 °C per minute. Temperature depends on height, height depends on time, and the rate of the whole chain is the **product of the rates of its links**: `dT/dt = dT/dh × dh/dt`. Gears work the same way: if gear A turns 3 times as fast as gear B and B turns twice as fast as C, then A turns 6 times as fast as C.' },
          { t: 'p', text: '**Why it works.** Let y = f(u) with u = g(x). Nudge x by Δx; then u changes by Δu and y by Δy. When Δu ≠ 0 we can write `Δy/Δx = (Δy/Δu) × (Δu/Δx)`, simply multiplying and dividing by Δu. As Δx → 0, Δu → 0 as well (g is continuous), so the first factor tends to f′(u) and the second to g′(x). The fractions in Leibniz notation seem to cancel, which is a good memory aid, though dy/du is not really a fraction.' },
          { t: 'box', kind: 'theorem', title: 'The chain rule', text: [
            'If g is differentiable at x and f is differentiable at g(x), then the composite f(g(x)) is differentiable at x, and `d/dx f(g(x)) = f′(g(x)) × g′(x)`.',
            'In Leibniz notation, with y = f(u) and u = g(x): `dy/dx = dy/du × du/dx`.',
            'In words: **differentiate the outer function, leaving the inner one alone inside it, then multiply by the derivative of the inner function.**'
          ] },
          { t: 'p', text: 'The argument above has a gap: Δu might be exactly 0 for some small Δx (for example if g is constant near x), and then we cannot divide by it. The careful proof avoids dividing. Differentiability of f says `f(u + k) = f(u) + (f′(u) + ε(k)) k`, where the error factor ε(k) → 0 as k → 0 (and we set ε(0) = 0). Put k = Δu and divide by Δx: `Δy/Δx = (f′(u) + ε(Δu)) × Δu/Δx`, which is fine even when Δu = 0, and it tends to f′(u)g′(x).' },
          { t: 'example', title: 'A power of a bracket', question: 'Differentiate y = (1 + x²)⁵.', steps: [
            'Inner: u = 1 + x², so du/dx = 2x. Outer: y = u⁵, so dy/du = 5u⁴.',
            'Multiply: dy/dx = 5u⁴ × 2x = 10x(1 + x²)⁴.',
            'Check at x = 1: the formula gives 10 × 1 × 2⁴ = 160.',
            'Without the chain rule you would have to expand (1 + x²)⁵ into six terms first: 1 + 5x² + 10x⁴ + 10x⁶ + 5x⁸ + x¹⁰. Differentiating that and putting x = 1 gives 10 + 40 + 60 + 40 + 10 = 160, the same answer with far more work.'
          ], answer: 'dy/dx = 10x(1 + x²)⁴.' },
          { t: 'example', title: 'A vibrating spring', question: 'A mass on a spring has position x(t) = 0.05 cos(4t) metres, with t in seconds. Find its velocity and acceleration, and show that the acceleration is proportional to the position.', steps: [
            'Inner: 4t, with derivative 4. Outer: 0.05 cos(·), with derivative −0.05 sin(·).',
            'Velocity: v = dx/dt = −0.05 sin(4t) × 4 = −0.2 sin(4t) m/s. The largest speed is 0.2 m/s, reached as the mass passes the middle.',
            'Acceleration: a = dv/dt = −0.2 cos(4t) × 4 = −0.8 cos(4t) m/s².',
            'Compare with x: −0.8 cos(4t) = −16 × 0.05 cos(4t), so a = −16x.',
            'Each differentiation brings out a factor 4 (the inner derivative), so two of them give 4² = 16. The minus sign says the spring always pulls the mass back towards the middle.'
          ], answer: 'v = −0.2 sin(4t) m/s and a = −0.8 cos(4t) m/s², so a = −16x: simple harmonic motion with ω = 4.' },
          { t: 'p', text: 'The equation a = −ω²x is the differential equation of every simple oscillator. It is the Learn topic **Second-order ODEs: oscillations**, and calculus-4 solves it in general. Here the chain rule has quietly shown that cos(ωt) is a solution.' },
          { t: 'box', kind: 'rule', title: 'Standard derivatives with an inner function u(x)', text: [
            '`d/dx uⁿ = n uⁿ⁻¹ u′`, for example `d/dx √u = u′/(2√u)`.',
            '`d/dx eᵘ = eᵘ u′`; in particular `d/dx e^(kx) = k e^(kx)`.',
            '`d/dx ln u = u′/u` (for u > 0).',
            '`d/dx sin u = cos u × u′` and `d/dx cos u = −sin u × u′`.'
          ] },
          { t: 'p', text: '**Exponentials with any base.** What is the derivative of 2ˣ? The power rule does not apply, because the variable is in the exponent. The trick is to write the base as a power of e: since `2 = e^(ln 2)`, we have `2ˣ = e^(x ln 2)`. Now the chain rule with inner function x ln 2 (whose derivative is the constant ln 2) gives `d/dx 2ˣ = ln 2 × 2ˣ ≈ 0.6931 × 2ˣ`. In general `d/dx aˣ = (ln a) aˣ` for any base a > 0. This explains why e is special: it is the one base for which the constant ln a equals 1, so that eˣ is its own derivative.' },
          {
            t: 'code',
            title: 'Where does ln a come from?',
            code: `import math

# d/dx a**x = lim (a**(x+h) - a**x)/h = a**x * lim (a**h - 1)/h
print('base a        h = 0.1   h = 0.001  h = 0.00001   ln a')
for a in [2, math.e, 3, 10]:
    ratios = [(a**h - 1) / h for h in [0.1, 0.001, 0.00001]]
    row = '  '.join(f'{r:9.5f}' for r in ratios)
    print(f'{a:8.4f}  {row}  {math.log(a):8.5f}')`,
            output: `base a        h = 0.1   h = 0.001  h = 0.00001   ln a
  2.0000    0.71773    0.69339    0.69315   0.69315
  2.7183    1.05171    1.00050    1.00001   1.00000
  3.0000    1.16123    1.09922    1.09862   1.09861
 10.0000    2.58925    2.30524    2.30261   2.30259`,
            explain: [
              'From first principles, `(a^(x+h) − aˣ)/h = aˣ × (aʰ − 1)/h`, so the derivative of aˣ is aˣ times the limit of `(aʰ − 1)/h` as h → 0. The table estimates that limit for four bases.',
              'As h shrinks, each row settles on ln a: 0.69315 for a = 2, 1.09861 for a = 3, 2.30259 for a = 10, and exactly 1 for a = e. The chain-rule argument above says why: `aˣ = e^(x ln a)`.',
              'The error at h = 0.001 is roughly (ln a)² × h/2, so it is largest for a = 10. This is the same first-order error you met for one-sided difference quotients in calculus-1.'
            ]
          },
          { t: 'example', title: 'A doubling population', question: 'A culture of bacteria doubles every 20 minutes, starting from 100: N(t) = 100 × 2^(t/20), with t in minutes. How fast is it growing at t = 60?', steps: [
            'Write N = 100 × e^((t/20) ln 2). Inner function (t/20) ln 2, with derivative (ln 2)/20 ≈ 0.034657.',
            'dN/dt = 100 × 2^(t/20) × (ln 2)/20 = N × (ln 2)/20.',
            'At t = 60: N = 100 × 2³ = 800, so dN/dt = 800 × 0.034657 ≈ 27.73 bacteria per minute.',
            'The growth rate is proportional to N itself: dN/dt = kN with k = (ln 2)/20 per minute. That is the defining property of exponential growth (Learn topic **Exponential growth**), and the simplest **differential equation** (calculus-4).'
          ], answer: 'dN/dt = (ln 2/20) N, which is about 27.73 bacteria per minute when t = 60.' },
          {
            t: 'code',
            title: 'Check the chain rule on five composites',
            code: `import math

def slope(f, x, h=1e-5):
    return (f(x + h) - f(x - h)) / (2 * h)

cases = [
    ('(1 + x^2)^5', lambda x: (1 + x * x)**5,
     lambda x: 10 * x * (1 + x * x)**4),
    ('sin(x^2)', lambda x: math.sin(x * x),
     lambda x: 2 * x * math.cos(x * x)),
    ('sin(x)^2', lambda x: math.sin(x)**2,
     lambda x: 2 * math.sin(x) * math.cos(x)),
    ('ln(3x^2 + 1)', lambda x: math.log(3 * x * x + 1),
     lambda x: 6 * x / (3 * x * x + 1)),
    ('e^(-x^2/2)', lambda x: math.exp(-x * x / 2),
     lambda x: -x * math.exp(-x * x / 2)),
]
x = 0.8
for name, f, rule in cases:
    print(f'{name:13} rule {rule(x):10.6f}   numeric {slope(f, x):10.6f}')`,
            output: `(1 + x^2)^5   rule  57.871585   numeric  57.871585
sin(x^2)      rule   1.283353   numeric   1.283353
sin(x)^2      rule   0.999574   numeric   0.999574
ln(3x^2 + 1)  rule   1.643836   numeric   1.643836
e^(-x^2/2)    rule  -0.580919   numeric  -0.580919`,
            explain: [
              'Each case lists a name, the function, and its derivative found by the chain rule. A `lambda` is a one-line function, handy for short formulas like these.',
              'Rows 2 and 3 are the classic trap: sin(x²) has inner function x² and derivative 2x cos(x²), while sin²x = (sin x)² has inner function sin x and derivative 2 sin x cos x. They are different functions with different derivatives.',
              'Every rule agrees with the central difference to 6 decimal places, so the inner derivatives (2x, 6x, −x) have all been remembered.'
            ]
          },
          { t: 'check', q: 'Differentiate (a) sin³x, (b) sin(x³) and (c) ln(x² + 1).', a: '(a) Outer u³, inner sin x: 3 sin²x cos x. (b) Outer sin u, inner x³: 3x² cos(x³). (c) Outer ln u, inner x² + 1: 2x/(x² + 1). A common slip in (c) is to write 1/(x² + 1), forgetting the inner derivative 2x.' },
          { t: 'p', text: '**Combining the rules.** Real formulas need several rules at once. For y = x² e^(−3x), the product rule splits it into x² and e^(−3x), and the chain rule differentiates the second factor: `y′ = 2x e^(−3x) + x² × (−3e^(−3x)) = x e^(−3x)(2 − 3x)`. Work from the outside in: ask what the last operation in the formula is (here a product), apply that rule, and deal with each piece in the same way.' },
          { t: 'p', text: '**Logarithmic differentiation.** Some functions defeat both the power rule and the exponential rule. In y = xˣ the base and the exponent both vary. Take logarithms first: `ln y = x ln x`. Now differentiate both sides with respect to x. On the left, ln y is a composite (ln of the function y), so the chain rule gives `y′/y`. On the right, the product rule gives `ln x + 1`. So `y′ = y(ln x + 1) = xˣ(ln x + 1)`.' },
          { t: 'box', kind: 'method', title: 'Logarithmic differentiation', text: [
            '1. Take natural logarithms of both sides of y = f(x), where y > 0.',
            '2. Use the laws of logarithms (Learn topic **Exponentials and logarithms**) to turn products into sums, quotients into differences and powers into multiples.',
            '3. Differentiate both sides; the left side becomes y′/y by the chain rule.',
            '4. Multiply by y and write y back in terms of x.'
          ] },
          { t: 'example', title: 'The lowest point of xˣ', question: 'Find where y = xˣ (x > 0) has a horizontal tangent, and the value of y there.', steps: [
            'From logarithmic differentiation, y′ = xˣ(ln x + 1).',
            'xˣ is always positive, so y′ = 0 exactly when ln x + 1 = 0, so ln x = −1 and x = 1/e ≈ 0.3679.',
            'There y = (1/e)^(1/e) = e^(−1/e) ≈ 0.6922.',
            'For x < 1/e the factor ln x + 1 is negative, so y is falling; for x > 1/e it is positive, so y is rising. This is the minimum.'
          ], answer: 'xˣ has its minimum at x = 1/e ≈ 0.3679, where y = e^(−1/e) ≈ 0.6922.' },
          { t: 'chart', chart: {"title": "y = xˣ has its lowest point at x = 1/e", "xlabel": "x", "ylabel": "y", "series": [{"kind": "line", "x": [0.02, 0.04, 0.06, 0.08, 0.1, 0.12, 0.14, 0.16, 0.18, 0.2, 0.22, 0.24, 0.26, 0.28, 0.3, 0.32, 0.34, 0.36, 0.38, 0.4, 0.42, 0.44, 0.46, 0.48, 0.5, 0.52, 0.54, 0.56, 0.58, 0.6, 0.62, 0.64, 0.66, 0.68, 0.7, 0.72, 0.74, 0.76, 0.78, 0.8, 0.82, 0.84, 0.86, 0.88, 0.9, 0.92, 0.94, 0.96, 0.98, 1.0, 1.02, 1.04, 1.06, 1.08, 1.1, 1.12, 1.14, 1.16, 1.18, 1.2, 1.22, 1.24, 1.26, 1.28, 1.3, 1.32, 1.34, 1.36, 1.38, 1.4, 1.42, 1.44, 1.46, 1.48, 1.5, 1.52, 1.54, 1.56, 1.58, 1.6, 1.62, 1.64, 1.66, 1.68, 1.7, 1.72, 1.74, 1.76, 1.78, 1.8, 1.82, 1.84, 1.86, 1.88, 1.9, 1.92, 1.94, 1.96, 1.98, 2.0], "y": [0.9247, 0.8792, 0.8447, 0.817, 0.7943, 0.7754, 0.7594, 0.7459, 0.7344, 0.7248, 0.7167, 0.71, 0.7045, 0.7002, 0.6968, 0.6945, 0.693, 0.6923, 0.6923, 0.6931, 0.6946, 0.6968, 0.6996, 0.7031, 0.7071, 0.7117, 0.717, 0.7227, 0.7291, 0.736, 0.7435, 0.7515, 0.7601, 0.7693, 0.7791, 0.7894, 0.8003, 0.8117, 0.8238, 0.8365, 0.8498, 0.8638, 0.8784, 0.8936, 0.9095, 0.9262, 0.9435, 0.9616, 0.9804, 1.0, 1.02, 1.042, 1.064, 1.087, 1.111, 1.135, 1.161, 1.188, 1.216, 1.245, 1.275, 1.306, 1.338, 1.372, 1.406, 1.443, 1.48, 1.519, 1.56, 1.602, 1.645, 1.691, 1.738, 1.786, 1.837, 1.89, 1.944, 2.001, 2.06, 2.121, 2.185, 2.251, 2.319, 2.391, 2.465, 2.542, 2.622, 2.705, 2.791, 2.881, 2.974, 3.071, 3.172, 3.277, 3.386, 3.499, 3.617, 3.74, 3.867, 4.0], "label": "y = xˣ"}], "marks": [{"x": 0.3679, "y": 0.6922, "label": "minimum (0.368, 0.692)"}, {"x": 1.0, "y": 1.0, "label": "(1, 1)"}]} },
          { t: 'p', text: 'Logarithms also tame long products and quotients. For `y = x²(x + 1)³/√(x² + 4)`, the quotient rule inside a product rule would be painful. Instead, `ln y = 2 ln x + 3 ln(x + 1) − ½ ln(x² + 4)`, so `y′/y = 2/x + 3/(x + 1) − x/(x² + 4)`, and y′ is y times that sum. Each factor contributes one simple term.' },
          {
            t: 'code',
            title: 'Automatic differentiation learns the chain rule',
            code: `import math

class Dual:
    def __init__(self, val, der=0.0):
        self.val, self.der = val, der

    def __add__(self, o):
        o = lift(o)
        return Dual(self.val + o.val, self.der + o.der)

    def __mul__(self, o):
        o = lift(o)
        return Dual(self.val * o.val, self.der * o.val + self.val * o.der)

    __radd__, __rmul__ = __add__, __mul__

def lift(c):
    return c if isinstance(c, Dual) else Dual(c, 0.0)

# Each function: its own derivative at the inner value, times inner der
def sin(u):
    return Dual(math.sin(u.val), math.cos(u.val) * u.der)

def exp(u):
    return Dual(math.exp(u.val), math.exp(u.val) * u.der)

def log(u):
    return Dual(math.log(u.val), u.der / u.val)

x = Dual(0.8, 1.0)
print(f'ln(3x^2 + 1): {log(3 * x * x + 1).der:.6f}')
print(f'e^(-x^2/2):   {exp(-0.5 * x * x).der:.6f}')
y = log(1 + exp(sin(x)))         # a chain of four links
rule = math.cos(0.8) * math.exp(math.sin(0.8)) / (1 + math.exp(math.sin(0.8)))
print(f'ln(1 + e^sin x): {y.der:.6f}, by hand: {rule:.6f}')`,
            output: `ln(3x^2 + 1): 1.643836
e^(-x^2/2):   -0.580919
ln(1 + e^sin x): 0.468204, by hand: 0.468204`,
            explain: [
              'The `Dual` class from the last lesson already knows the sum and product rules. Here each standard function is taught its own derivative, multiplied by the derivative carried in from inside: `math.cos(u.val) * u.der` is exactly f′(g(x)) × g′(x).',
              'The first two lines match the chain-rule values from the previous code block (1.643836 and −0.580919).',
              'For `ln(1 + e^(sin x))` the derivative passes through four links, sin, exp, adding 1 and ln, and each multiplies in its own factor. By hand: `cos x × e^(sin x)/(1 + e^(sin x))`, and the two agree.'
            ]
          },
          { t: 'note', text: '**Pitfalls.** (1) Forgetting the inner derivative: d/dx e^(3x) is 3e^(3x), not e^(3x). (2) Mixing up sin²x and sin(x²). (3) Differentiating the inner function inside the outer: the derivative of cos(x²) is −sin(x²) × 2x, not −sin(2x). (4) Treating aˣ like a power: d/dx 2ˣ is not x × 2ˣ⁻¹. (5) Using logarithmic differentiation when y can be negative: take ln|y|, which gives the same formula y′/y.' },
          { t: 'p', text: '**Looking ahead.** The chain rule is everywhere from here on. The next lesson uses it to differentiate equations in x and y, where y is a hidden function of x, and to link rates of change in time. Read backwards it becomes **integration by substitution** (calculus-3), and calculus-5 extends it to functions of several variables, where the rates of all the links are added up.' }
        ],
        practice: [
          { q: 'Differentiate (a) √(1 − x²), (b) e^(−x²/2), (c) ln(3x² + 1), (d) cos³(2x).', a: '(a) (1 − x²)^(1/2): ½(1 − x²)^(−1/2) × (−2x) = −x/√(1 − x²). (b) e^(−x²/2) × (−x) = −x e^(−x²/2). (c) 6x/(3x² + 1). (d) Three links: outer u³, then cos, then 2x: 3cos²(2x) × (−sin(2x)) × 2 = −6 cos²(2x) sin(2x).' },
          { q: 'Use logarithmic differentiation to differentiate y = x^(sin x) for x > 0, and evaluate the gradient at x = π/2.', a: 'ln y = sin x ln x. Differentiate: y′/y = cos x ln x + sin x/x. So y′ = x^(sin x)(cos x ln x + sin x/x). At x = π/2: sin = 1, cos = 0, so y = π/2 and y′ = (π/2)(0 + 1/(π/2)) = 1.' },
          { q: 'An insect population grows as N(t) = 500 × 3^(t/4), with t in weeks. Find dN/dt, and its value when t = 4.', a: 'N = 500 e^((t/4) ln 3), so dN/dt = N × (ln 3)/4. At t = 4, N = 1500, and dN/dt = 1500 × 1.0986/4 ≈ 412.0 insects per week.' },
          { q: 'Show that d/dx ln|x| = 1/x for x < 0 as well as for x > 0.', a: 'For x < 0, |x| = −x, so ln|x| = ln(−x). Chain rule with inner function −x (derivative −1): (1/(−x)) × (−1) = 1/x. For x > 0 it is the standard result. So ln|x| has derivative 1/x on both sides of 0, which matters when integrating 1/x in calculus-3.' }
        ],
        exercises: [
          {
            task: 'A damped spring has position x(t) = e^(−0.2t) cos(3t) metres. Differentiate it by hand (product rule plus chain rule), code the velocity as `v(t)`, and print it beside the central-difference slope at t = 0, 1 and 2, as `t = 0: v = -0.2000, numeric = -0.2000` (4 decimal places).',
            starter: `import math

def x(t):
    return math.exp(-0.2 * t) * math.cos(3 * t)

def v(t):
    return 0.0       # your derivative here

def slope(f, t, h=1e-5):
    return (f(t + h) - f(t - h)) / (2 * h)

for t in [0, 1, 2]:
    print(f't = {t}: v = {v(t):.4f}, numeric = {slope(x, t):.4f}')`,
            hint: 'u = e^(−0.2t) has u′ = −0.2e^(−0.2t); w = cos(3t) has w′ = −3 sin(3t). So v = e^(−0.2t)(−0.2 cos(3t) − 3 sin(3t)).',
            solution: `import math

def x(t):
    return math.exp(-0.2 * t) * math.cos(3 * t)

def v(t):
    return math.exp(-0.2 * t) * (-0.2 * math.cos(3 * t)
                                 - 3 * math.sin(3 * t))

def slope(f, t, h=1e-5):
    return (f(t + h) - f(t - h)) / (2 * h)

for t in [0, 1, 2]:
    print(f't = {t}: v = {v(t):.4f}, numeric = {slope(x, t):.4f}')`,
            output: `t = 0: v = -0.2000, numeric = -0.2000
t = 1: v = -0.1845, numeric = -0.1845
t = 2: v = 0.4332, numeric = 0.4332`
          },
          {
            task: 'For y = xˣ, logarithmic differentiation gives y′ = xˣ(ln x + 1). Code `dy(x)` and print it at x = 0.5, 1 and 2 as `x = 0.5: dy/dx = 0.2170` (4 decimal places). Then find where dy/dx = 0 by bisection on [0.1, 1] (60 halvings) and print `minimum at x = 0.367879, y = 0.692201`.',
            starter: `import math

def dy(x):
    return 0.0          # x**x * (ln x + 1)

for x in [0.5, 1, 2]:
    print(f'x = {x}: dy/dx = {dy(x):.4f}')

lo, hi = 0.1, 1.0
# bisection: keep the half where dy changes sign`,
            hint: 'dy(0.1) is negative and dy(1) is positive. In each halving, let mid = (lo + hi)/2; if dy(mid) < 0 the zero is to the right, so set lo = mid, otherwise set hi = mid.',
            solution: `import math

def dy(x):
    return x**x * (math.log(x) + 1)

for x in [0.5, 1, 2]:
    print(f'x = {x}: dy/dx = {dy(x):.4f}')

lo, hi = 0.1, 1.0
for step in range(60):
    mid = (lo + hi) / 2
    if dy(mid) < 0:
        lo = mid
    else:
        hi = mid
x = (lo + hi) / 2
print(f'minimum at x = {x:.6f}, y = {x**x:.6f}')`,
            output: `x = 0.5: dy/dx = 0.2170
x = 1: dy/dx = 1.0000
x = 2: dy/dx = 6.7726
minimum at x = 0.367879, y = 0.692201`
          },
          {
            task: 'Bacteria double every 20 minutes from 100: N(t) = 100 × 2^(t/20). Using d/dt 2^(t/20) = (ln 2/20) × 2^(t/20), print N and dN/dt for t = 0, 20, 40 and 60 minutes, as `t = 60: N = 800.0, dN/dt = 27.73 per minute`.',
            starter: `import math

def N(t):
    return 100 * 2 ** (t / 20)

for t in [0, 20, 40, 60]:
    rate = 0.0    # chain rule here
    print(f't = {t}: N = {N(t):.1f}, dN/dt = {rate:.2f} per minute')`,
            hint: 'The rate is N(t) times the constant (ln 2)/20, written `math.log(2) / 20` in Python.',
            solution: `import math

def N(t):
    return 100 * 2 ** (t / 20)

for t in [0, 20, 40, 60]:
    rate = N(t) * math.log(2) / 20
    print(f't = {t}: N = {N(t):.1f}, dN/dt = {rate:.2f} per minute')`,
            output: `t = 0: N = 100.0, dN/dt = 3.47 per minute
t = 20: N = 200.0, dN/dt = 6.93 per minute
t = 40: N = 400.0, dN/dt = 13.86 per minute
t = 60: N = 800.0, dN/dt = 27.73 per minute`
          }
        ]
      },
      {
        id: 'calc-implicit',
        title: 'Implicit differentiation, inverse functions and related rates',
        summary: 'Differentiate curves given by an equation in x and y, find the derivatives of inverse functions such as ln x, arcsin x and arctan x, and work out how linked quantities change in time.',
        blocks: [
          { t: 'p', text: 'So far every curve has come as a formula y = f(x). Many do not. The circle `x² + y² = 25` fails the vertical line test (Learn topic **Functions and graphs**): above x = 3 sit both (3, 4) and (3, −4). The **folium of Descartes** `x³ + y³ = 6xy` has a loop, and solving it for y would need the cubic formula. Physics is full of such relations: a ladder against a wall obeys x² + y² = L², and a gas obeys pV = nRT, with no variable singled out. A curve given by an equation like this is defined **implicitly**.' },
          { t: 'p', text: 'The key observation is local. Zoom in on a point of the circle such as (3, 4): near it, the curve is the graph of a single function, here `y = √(25 − x²)`. So near that point y really is a function of x, even if we never write it down. Differentiate both sides of the equation with respect to x, treating y as that unknown function. Every term containing y is then a composite, and the chain rule gives it a factor dy/dx: `d/dx (y²) = 2y × dy/dx`, just as `d/dx (g(x))² = 2g(x) g′(x)`.' },
          { t: 'example', title: 'The tangent to a circle', question: 'Find the gradient of x² + y² = 25 at (3, 4), and the equation of the tangent there.', steps: [
            'Differentiate both sides with respect to x: 2x + 2y (dy/dx) = 0. The right-hand side is a constant, so its derivative is 0.',
            'Solve for the derivative: dy/dx = −x/y.',
            'At (3, 4): dy/dx = −3/4.',
            'Check with the explicit formula y = √(25 − x²): y′ = −x/√(25 − x²) = −3/4 at x = 3. ✓',
            'Check with geometry: the radius from (0, 0) to (3, 4) has gradient 4/3, and a tangent to a circle is perpendicular to the radius: (4/3) × (−3/4) = −1. ✓',
            'Tangent line: y − 4 = −¾(x − 3), which tidies up to 3x + 4y = 25.'
          ], answer: 'dy/dx = −x/y = −3/4 at (3, 4), and the tangent is 3x + 4y = 25.' },
          { t: 'box', kind: 'method', title: 'Implicit differentiation', text: [
            '1. Differentiate every term of the equation with respect to x. A term in x alone is differentiated as usual.',
            '2. A term in y gets an extra factor dy/dx from the chain rule: `d/dx yⁿ = n yⁿ⁻¹ y′` and `d/dx sin y = cos y × y′`.',
            '3. A term mixing x and y needs the product rule as well: `d/dx (xy) = y + x y′`.',
            '4. Collect the y′ terms on one side, factorise and divide. The answer usually involves both x and y; substitute the point you want.'
          ] },
          { t: 'example', title: 'The folium of Descartes', question: 'Find dy/dx on x³ + y³ = 6xy, the gradient at (3, 3), and the point on the loop where the tangent is horizontal.', steps: [
            'Check the point: 27 + 27 = 54 = 6 × 3 × 3. ✓',
            'Differentiate: 3x² + 3y² y′ = 6y + 6x y′ (product rule on the right).',
            'Collect: y′(3y² − 6x) = 6y − 3x², so y′ = (2y − x²)/(y² − 2x).',
            'At (3, 3): y′ = (6 − 9)/(9 − 6) = −1. Symmetry agrees: swapping x and y leaves the equation unchanged, so the curve is its own mirror image in the line y = x. At a point on that line the tangent must therefore run either along the line (gradient 1) or at right angles to it (gradient −1); here it is −1.',
            'Horizontal tangent: the top must vanish, so 2y = x², y = x²/2. Substitute into the curve: x³ + x⁶/8 = 3x³, so x⁶/8 = 2x³, x³ = 16 and x = 16^(1/3) ≈ 2.520, y = x²/2 ≈ 3.175.'
          ], answer: 'dy/dx = (2y − x²)/(y² − 2x), equal to −1 at (3, 3); the tangent is horizontal at (2.520, 3.175).' },
          { t: 'chart', chart: {"title": "Folium x³ + y³ = 6xy with its tangent at (3, 3)", "xlabel": "x", "ylabel": "y", "series": [{"kind": "line", "x": [0.0, 0.1017, 0.2034, 0.305, 0.4067, 0.5082, 0.6095, 0.7107, 0.8115, 0.912, 1.012, 1.111, 1.21, 1.308, 1.405, 1.501, 1.595, 1.688, 1.78, 1.87, 1.958, 2.043, 2.127, 2.208, 2.287, 2.363, 2.436, 2.506, 2.572, 2.636, 2.696, 2.753, 2.806, 2.856, 2.902, 2.945, 2.983, 3.018, 3.05, 3.077, 3.101, 3.122, 3.139, 3.152, 3.163, 3.17, 3.174, 3.175, 3.173, 3.168, 3.161, 3.151, 3.139, 3.125, 3.108, 3.09, 3.07, 3.048, 3.025, 3.0, 2.975, 2.948, 2.919, 2.887, 2.854, 2.819, 2.781, 2.741, 2.699, 2.655, 2.609, 2.561, 2.51, 2.458, 2.403, 2.347, 2.288, 2.228, 2.166, 2.103, 2.038, 1.971, 1.904, 1.835, 1.765, 1.695, 1.624, 1.552, 1.481, 1.409, 1.337, 1.266, 1.195, 1.125, 1.055, 0.9868, 0.9197, 0.854, 0.7898, 0.7273, 0.6667, 0.6082, 0.5517, 0.4976, 0.4458, 0.3966, 0.3499, 0.3059, 0.2647, 0.2263, 0.1908, 0.1582, 0.1286, 0.102, 0.07842, 0.05793, 0.04052, 0.02621, 0.015], "y": [0.0, 0.001724, 0.006894, 0.01551, 0.02757, 0.04306, 0.06199, 0.08432, 0.11, 0.1391, 0.1715, 0.2072, 0.2461, 0.2882, 0.3334, 0.3815, 0.4326, 0.4865, 0.543, 0.6021, 0.6636, 0.7273, 0.7931, 0.8608, 0.9302, 1.001, 1.073, 1.147, 1.221, 1.296, 1.371, 1.447, 1.522, 1.598, 1.672, 1.747, 1.82, 1.893, 1.964, 2.034, 2.103, 2.169, 2.234, 2.298, 2.359, 2.418, 2.474, 2.529, 2.581, 2.631, 2.679, 2.724, 2.767, 2.807, 2.845, 2.881, 2.914, 2.945, 2.973, 3.0, 3.024, 3.046, 3.067, 3.086, 3.104, 3.12, 3.134, 3.147, 3.157, 3.165, 3.171, 3.174, 3.175, 3.173, 3.168, 3.161, 3.151, 3.137, 3.121, 3.101, 3.079, 3.053, 3.023, 2.991, 2.955, 2.915, 2.873, 2.827, 2.778, 2.725, 2.67, 2.611, 2.549, 2.485, 2.418, 2.348, 2.275, 2.2, 2.123, 2.043, 1.962, 1.879, 1.794, 1.707, 1.619, 1.529, 1.439, 1.347, 1.254, 1.161, 1.067, 0.9721, 0.8769, 0.7813, 0.6854, 0.5893, 0.4929, 0.3965, 0.3], "label": "the loop"}, {"kind": "line", "x": [-4.884, -4.696, -4.518, -4.35, -4.19, -4.037, -3.891, -3.752, -3.618, -3.489, -3.365, -3.246, -3.13, -3.018, -2.91, -2.805, -2.702, -2.602, -2.505, -2.409, -2.316, -2.225, -2.135, -2.047, -1.96, -1.875, -1.79, -1.707, -1.625, -1.543, -1.463, -1.383, -1.304, -1.225, -1.147, -1.069, -0.9914, -0.9142, -0.8374, -0.7607, -0.6843, -0.608, -0.5318, -0.4557, -0.3797, -0.3037, -0.2278, -0.1518, -0.07592, 0.0], "y": [3.028, 2.852, 2.687, 2.532, 2.386, 2.248, 2.117, 1.994, 1.877, 1.766, 1.661, 1.561, 1.465, 1.375, 1.289, 1.207, 1.128, 1.054, 0.9824, 0.9146, 0.8499, 0.7882, 0.7294, 0.6733, 0.62, 0.5692, 0.521, 0.4752, 0.4317, 0.3906, 0.3517, 0.315, 0.2804, 0.248, 0.2176, 0.1893, 0.1631, 0.1388, 0.1165, 0.09625, 0.07792, 0.06154, 0.0471, 0.0346, 0.02402, 0.01537, 0.008646, 0.003842, 0.0009606, 0.0], "label": "tail (−1 < t < 0)"}, {"kind": "line", "x": [0.009601, 0.01587, 0.02371, 0.03312, 0.04411, 0.05667, 0.07082, 0.08655, 0.1039, 0.1228, 0.1434, 0.1655, 0.1893, 0.2148, 0.2419, 0.2708, 0.3013, 0.3336, 0.3677, 0.4036, 0.4413, 0.481, 0.5225, 0.5661, 0.6116, 0.6593, 0.7092, 0.7613, 0.8157, 0.8725, 0.9318, 0.9937, 1.058, 1.126, 1.196, 1.27, 1.347, 1.427, 1.511, 1.599, 1.691, 1.787, 1.888, 1.994, 2.105, 2.222, 2.345, 2.474, 2.611, 2.755], "y": [-0.24, -0.3086, -0.3772, -0.4459, -0.5146, -0.5834, -0.6523, -0.7212, -0.7904, -0.8596, -0.9291, -0.9988, -1.069, -1.139, -1.21, -1.281, -1.352, -1.424, -1.496, -1.57, -1.643, -1.718, -1.793, -1.869, -1.946, -2.024, -2.103, -2.184, -2.266, -2.349, -2.434, -2.52, -2.608, -2.699, -2.791, -2.886, -2.983, -3.083, -3.186, -3.291, -3.401, -3.514, -3.63, -3.752, -3.877, -4.008, -4.145, -4.287, -4.436, -4.592], "label": "tail (t < −1)"}, {"kind": "line", "x": [1.5, 4.5], "y": [4.5, 1.5], "label": "tangent y = 6 − x", "dashed": true}], "marks": [{"x": 3.0, "y": 3.0, "label": "(3, 3): slope −1"}, {"x": 2.52, "y": 3.175, "label": "flat tangent"}]} },
          {
            t: 'code',
            title: 'Check the implicit slope on the folium',
            code: `def F(x, y):
    return x**3 + y**3 - 6 * x * y

def y_on_curve(x, lo=2.0, hi=3.5):
    """Upper arc of the loop: solve F(x, y) = 0 for y by bisection."""
    for step in range(60):
        mid = (lo + hi) / 2
        if F(x, lo) * F(x, mid) <= 0:
            hi = mid
        else:
            lo = mid
    return (lo + hi) / 2

def implicit_slope(x, y):
    return (2 * y - x**2) / (y**2 - 2 * x)

h = 1e-4
for x in [1.0, 2.0, 3.0]:
    y = y_on_curve(x)
    numeric = (y_on_curve(x + h) - y_on_curve(x - h)) / (2 * h)
    print(f'x = {x}: y = {y:.5f}, formula {implicit_slope(x, y):.5f},'
          f' numeric {numeric:.5f}')`,
            output: `x = 1.0: y = 2.36147, formula 1.04093, numeric 1.04093
x = 2.0: y = 3.06418, formula 0.39493, numeric 0.39493
x = 3.0: y = 3.00000, formula -1.00000, numeric -1.00000`,
            explain: [
              '`y_on_curve` finds the y that makes F(x, y) = 0 between 2 and 3.5 by repeated halving (bisection, from calculus-1). This is the hidden function y(x) that implicit differentiation assumes exists.',
              'The numerical slope comes from solving at x − h and x + h. It never uses the formula, so the agreement is a genuine check of (2y − x²)/(y² − 2x).',
              'The slope goes from positive at x = 1 (climbing to the top of the loop), through about zero near x = 2.52, to −1 at (3, 3).'
            ]
          },
          { t: 'p', text: '**When it fails.** The formula for y′ breaks down where its bottom is zero. On the circle, −x/y fails at (±5, 0), where the tangent is vertical and y is not a function of x nearby. On the folium, y² = 2x gives vertical tangents, and at the origin both top and bottom vanish: two branches cross there and there is no single tangent. Calculus-5 makes this precise as the **implicit function theorem**: writing the curve as F(x, y) = 0, the formula is `dy/dx = −Fₓ/F_y` in terms of partial derivatives (Learn topic **Partial derivatives**), valid wherever F_y ≠ 0.' },
          { t: 'p', text: 'Implicit differentiation also gives second derivatives. On the circle, differentiate y′ = −x/y with the quotient rule: `y″ = −(y − x y′)/y²`. Substitute y′ = −x/y and use x² + y² = 25: `y″ = −(y² + x²)/y³ = −25/y³`. On the top half (y > 0) this is negative, so the curve bends downwards, as it should.' },
          { t: 'check', q: 'On the circle x² + y² = 25, what is the gradient at (−4, 3)? Is the curve rising or falling there?', a: 'dy/dx = −x/y = −(−4)/3 = 4/3. It is positive, so the curve is rising as x increases: at (−4, 3) you are on the upper-left part of the circle, climbing towards the top at (0, 5).' },
          { t: 'p', text: '**Derivatives of inverse functions.** If y = f⁻¹(x), then by definition f(y) = x. That is an implicit equation, so differentiate it: `f′(y) × y′ = 1`, and so `y′ = 1/f′(y)`. The picture explains it. The graph of f⁻¹ is the graph of f reflected in the line y = x (calculus-1, functions and inverses). Reflection swaps the roles of rise and run, so a tangent of gradient m becomes a tangent of gradient 1/m.' },
          { t: 'box', kind: 'theorem', title: 'The derivative of an inverse function', text: [
            'If f is differentiable and one-to-one near y, with f′(y) ≠ 0, then f⁻¹ is differentiable at x = f(y), and `(f⁻¹)′(x) = 1/f′(f⁻¹(x))`.',
            'In Leibniz notation: `dx/dy = 1/(dy/dx)`.',
            'Where f′(y) = 0, the inverse has a vertical tangent and no derivative: for example the cube root at 0, the inverse of x³, whose gradient at 0 is 0.'
          ] },
          { t: 'example', title: 'ln x, arcsin x and arctan x', question: 'Use the inverse rule to differentiate ln x, arcsin x and arctan x.', steps: [
            'ln x: if y = ln x then eʸ = x. Differentiate: eʸ y′ = 1, so y′ = 1/eʸ = 1/x. This is the result calculus-1 used, now with a reason.',
            'arcsin x (for −1 < x < 1): if y = arcsin x then sin y = x with −π/2 ≤ y ≤ π/2. Differentiate: cos y × y′ = 1, so y′ = 1/cos y.',
            'Write cos y in terms of x: cos²y = 1 − sin²y = 1 − x², and cos y ≥ 0 on [−π/2, π/2], so cos y = √(1 − x²). Hence (arcsin x)′ = 1/√(1 − x²).',
            'arctan x: if y = arctan x then tan y = x. Differentiate: (1 + tan²y) y′ = 1, using (tan y)′ = 1 + tan²y from the quotient-rule lesson. So (arctan x)′ = 1/(1 + x²).',
            'Notice that the answers contain no trigonometric functions at all. This is why arctan turns up when integrating 1/(1 + x²) in calculus-3.'
          ], answer: '(ln x)′ = 1/x, (arcsin x)′ = 1/√(1 − x²) and (arctan x)′ = 1/(1 + x²).' },
          {
            t: 'code',
            title: 'Inverse functions: check the reciprocal slopes',
            code: `import math

def slope(f, x, h=1e-6):
    return (f(x + h) - f(x - h)) / (2 * h)

print('  x     arcsin slope   1/sqrt(1-x^2)   arctan slope   1/(1+x^2)')
for x in [0.0, 0.5, 0.9]:
    a1, a2 = slope(math.asin, x), 1 / math.sqrt(1 - x * x)
    b1, b2 = slope(math.atan, x), 1 / (1 + x * x)
    print(f'{x:4.1f} {a1:14.6f} {a2:14.6f} {b1:15.6f} {b2:12.6f}')

# reflection in y = x: slope of e**x at a, slope of ln x at e**a
for a in [0.0, 1.0, 2.0]:
    b = math.exp(a)
    print(f'e^x at x = {a}: slope {b:.4f};  ln x at x = {b:.4f}: '
          f'slope {slope(math.log, b):.4f} = 1/{b:.4f}')`,
            output: `  x     arcsin slope   1/sqrt(1-x^2)   arctan slope   1/(1+x^2)
 0.0       1.000000       1.000000        1.000000     1.000000
 0.5       1.154701       1.154701        0.800000     0.800000
 0.9       2.294157       2.294157        0.552486     0.552486
e^x at x = 0.0: slope 1.0000;  ln x at x = 1.0000: slope 1.0000 = 1/1.0000
e^x at x = 1.0: slope 2.7183;  ln x at x = 2.7183: slope 0.3679 = 1/2.7183
e^x at x = 2.0: slope 7.3891;  ln x at x = 7.3891: slope 0.1353 = 1/7.3891`,
            explain: [
              'The first table compares numerical slopes of `math.asin` and `math.atan` with the formulas from the inverse rule. They agree to 6 decimal places.',
              'Near x = 1 the arcsin slope grows without limit (2.294 at x = 0.9): sin y is flat at y = π/2, so its mirror image is vertical there, exactly as the box warns.',
              'The last three lines show the reflection: at the point (a, eᵃ) the exponential has slope eᵃ, and at the mirror point (eᵃ, a) the logarithm has slope 1/eᵃ.'
            ]
          },
          { t: 'p', text: '**Related rates.** In many problems several quantities change in time and are tied together by an equation that holds at every moment: the two ends of a sliding ladder, the radius and volume of a balloon being inflated, the height of a balloon and the angle at which an observer sees it. The equation links the quantities, so differentiating it with respect to time t (implicitly, with the chain rule) links their **rates**. If you know one rate, you can find the others.' },
          { t: 'box', kind: 'method', title: 'Solving a related-rates problem', text: [
            '1. Draw a diagram. Name the quantities that change (functions of t) and note the ones that stay fixed.',
            '2. Write an equation linking the quantities that is true at **every** instant, not just the one you care about.',
            '3. Differentiate both sides with respect to t, using the chain rule: `d/dt (x²) = 2x dx/dt`.',
            '4. Only now substitute the values at the instant in question, and solve for the unknown rate.',
            '5. Give units, and check the sign: a quantity that is shrinking has a negative rate.'
          ] },
          { t: 'example', title: 'A sliding ladder', question: 'A 5 m ladder leans against a vertical wall. Its foot slides away from the wall at 0.3 m/s. How fast is the top sliding down the wall when the foot is 3 m from the wall?', steps: [
            'Let x be the distance of the foot from the wall and y the height of the top, both in metres and both functions of t. The length 5 m is fixed.',
            'At every instant, by Pythagoras’ theorem: x² + y² = 25.',
            'Differentiate with respect to t: 2x (dx/dt) + 2y (dy/dt) = 0, so dy/dt = −(x/y)(dx/dt).',
            'At the instant: x = 3, so y = √(25 − 9) = 4, and dx/dt = 0.3.',
            'dy/dt = −(3/4) × 0.3 = −0.225 m/s.',
            'The minus sign says the top is moving down. Had we put x = 3 into the equation before differentiating, we would have differentiated the constant 9 and got nonsense: substitute last.'
          ], answer: 'The top slides down at 0.225 m/s at that moment.' },
          { t: 'example', title: 'Inflating a balloon', question: 'Air is pumped into a spherical balloon at 100 cm³/s. How fast is the radius growing when the radius is 10 cm?', steps: [
            'Volume and radius are linked at every instant by V = (4/3)πr³.',
            'Differentiate with respect to t: dV/dt = 4πr² (dr/dt).',
            'Substitute dV/dt = 100 and r = 10: 100 = 4π × 100 × dr/dt.',
            'dr/dt = 100/(400π) = 1/(4π) ≈ 0.0796 cm/s.',
            'Notice that 4πr² is the surface area of the sphere: the new air spreads over the whole surface as a thin layer, so the bigger the balloon, the more slowly the radius grows for the same flow of air.'
          ], answer: 'The radius is growing at about 0.0796 cm/s (1/(4π) cm/s).' },
          { t: 'p', text: '**An angle of elevation.** A weather balloon rises straight up at 3 m/s from a point 400 m away from an observer. The angle of elevation θ satisfies tan θ = h/400, so θ = arctan(h/400). By the chain rule and the arctan result, `dθ/dt = [1/(1 + (h/400)²)] × (1/400) × dh/dt`. When h = 300 m: 1/(1 + 0.5625) = 0.64, so dθ/dt = 0.64 × 3/400 = 0.0048 radians per second, about 0.275° per second. The higher the balloon goes, the more slowly the observer must tilt their head, since the factor 1/(1 + (h/400)²) shrinks.' },
          {
            t: 'code',
            title: 'Simulate the ladder and compare with the formula',
            code: `import math

L, speed = 5.0, 0.3            # ladder length (m), foot speed (m/s)

def foot(t):
    return 1.0 + speed * t     # the foot starts 1 m from the wall

def top(t):
    return math.sqrt(L**2 - foot(t)**2)

h = 1e-6
print(' t (s)   x (m)   y (m)   numeric dy/dt   -(x/y)dx/dt')
for t in [0, 5, 10, 12, 13, 13.3]:
    x, y = foot(t), top(t)
    numeric = (top(t + h) - top(t - h)) / (2 * h)
    formula = -(x / y) * speed
    print(f'{t:5.1f} {x:7.2f} {y:7.3f} {numeric:14.4f} {formula:13.4f}')`,
            output: ` t (s)   x (m)   y (m)   numeric dy/dt   -(x/y)dx/dt
  0.0    1.00   4.899        -0.0612       -0.0612
  5.0    2.50   4.330        -0.1732       -0.1732
 10.0    4.00   3.000        -0.4000       -0.4000
 12.0    4.60   1.960        -0.7042       -0.7042
 13.0    4.90   0.995        -1.4774       -1.4774
 13.3    4.99   0.316        -4.7363       -4.7363`,
            explain: [
              'The simulation moves the foot at a steady 0.3 m/s and works out the height of the top from Pythagoras at each time. Its numerical rate is compared with the related-rates formula dy/dt = −(x/y)(dx/dt).',
              'The top falls faster and faster as the foot moves out: 0.0612 m/s when x = 1 m, 0.4 m/s when x = 4 m. The worked example (x = 3 m, 0.225 m/s) is the moment t ≈ 6.67 s, between the rows for t = 5 and t = 10.',
              'As the top nears the ground (y → 0), the formula demands an ever faster fall: −4.74 m/s at t = 13.3 s. A real ladder leaves the wall before that, so the model stops describing reality. Always ask whether a mathematical answer is physically sensible.'
            ]
          },
          { t: 'note', text: '**Pitfalls.** (1) Forgetting the factor y′ on y terms: d/dx (y³) is 3y² y′, not 3y². (2) Forgetting the product rule on mixed terms such as xy. (3) In related rates, substituting the values before differentiating. (4) Sign errors: a quantity that decreases has a negative rate, so give the answer in words (“falling at 0.225 m/s”). (5) arcsin x and 1/sin x are different things: the −1 in sin⁻¹x means the inverse function, not a reciprocal.' },
          { t: 'p', text: '**Looking ahead.** This completes the rules of differentiation. The next unit puts them to work: reading the shape of a graph from its derivatives, finding the best design under a constraint, and approximating hard calculations. Inverse trigonometric derivatives come back in calculus-3, and the implicit function theorem returns in calculus-5, where it underpins comparative statics in the economics course.' }
        ],
        practice: [
          { q: 'Find dy/dx for x²y + y³ = 10 and evaluate it at the point (1, 2).', a: 'Check the point: 1 × 2 + 8 = 10. ✓ Differentiate: (2xy + x² y′) + 3y² y′ = 0, so y′ = −2xy/(x² + 3y²). At (1, 2): y′ = −4/(1 + 12) = −4/13 ≈ −0.308.' },
          { q: 'Show that d/dx arccos x = −1/√(1 − x²) for −1 < x < 1.', a: 'Let y = arccos x, so cos y = x with 0 ≤ y ≤ π. Differentiate: −sin y × y′ = 1, so y′ = −1/sin y. On [0, π], sin y ≥ 0, so sin y = √(1 − cos²y) = √(1 − x²). Hence y′ = −1/√(1 − x²). (Since arcsin x + arccos x = π/2, the two derivatives must add to 0, and they do.)' },
          { q: 'A person 1.8 m tall walks away from a 6 m lamp post at 1.2 m/s. How fast is the tip of their shadow moving, and how fast is the shadow getting longer?', a: 'Let x be the person’s distance from the post and s the shadow length. Similar triangles: s/1.8 = (x + s)/6, so 6s = 1.8x + 1.8s, 4.2s = 1.8x and s = 3x/7. The tip is at x + s = 10x/7, so it moves at (10/7) × 1.2 ≈ 1.714 m/s; the shadow grows at (3/7) × 1.2 ≈ 0.514 m/s. Neither depends on where the person is.' },
          { q: 'Find the points on the curve x² + xy + y² = 3 where the tangent is horizontal.', a: 'Differentiate: 2x + (y + xy′) + 2yy′ = 0, so y′ = −(2x + y)/(x + 2y). Horizontal means 2x + y = 0, so y = −2x. Substitute: x² − 2x² + 4x² = 3x² = 3, so x = ±1. The points are (1, −2) and (−1, 2); at both, x + 2y ≠ 0, so the formula is valid.' }
        ],
        exercises: [
          {
            task: 'A 5 m ladder slides with its foot moving away from the wall at 0.3 m/s. Using dy/dt = −(x/y)(dx/dt) with y = √(25 − x²), print the rate at which the top moves for x = 1, 2, 3 and 4 m, as `x = 1 m: dy/dt = -0.0612 m/s` (4 decimal places).',
            starter: `import math

speed = 0.3
for x in [1, 2, 3, 4]:
    y = 0.0          # height of the top, from Pythagoras
    rate = 0.0       # related-rates formula
    print(f'x = {x} m: dy/dt = {rate:.4f} m/s')`,
            hint: 'The height is `y = math.sqrt(25 - x**2)`, and the rate is `-(x / y) * speed`.',
            solution: `import math

speed = 0.3
for x in [1, 2, 3, 4]:
    y = math.sqrt(25 - x**2)
    rate = -(x / y) * speed
    print(f'x = {x} m: dy/dt = {rate:.4f} m/s')`,
            output: `x = 1 m: dy/dt = -0.0612 m/s
x = 2 m: dy/dt = -0.1309 m/s
x = 3 m: dy/dt = -0.2250 m/s
x = 4 m: dy/dt = -0.4000 m/s`
          },
          {
            task: 'f(y) = y³ + y is increasing, so it has an inverse, but there is no simple formula for it. Find (f⁻¹)′(x) = 1/f′(f⁻¹(x)) numerically: solve y³ + y = x for y by bisection on [−10, 10] (60 halvings), then take 1/(3y² + 1). Print the results for x = 1, 2 and 10 as `x = 2: y = 1.000000, slope = 0.250000`.',
            starter: `def f(y):
    return y**3 + y

def inverse(x, lo=-10.0, hi=10.0):
    # bisection on f(y) - x = 0
    return 0.0

for x in [1, 2, 10]:
    y = inverse(x)
    slope = 0.0
    print(f'x = {x}: y = {y:.6f}, slope = {slope:.6f}')`,
            hint: 'f is increasing, so if f(mid) < x the answer lies above mid (set lo = mid), otherwise set hi = mid. Then `slope = 1 / (3 * y**2 + 1)`.',
            solution: `def f(y):
    return y**3 + y

def inverse(x, lo=-10.0, hi=10.0):
    for step in range(60):
        mid = (lo + hi) / 2
        if f(mid) < x:
            lo = mid
        else:
            hi = mid
    return (lo + hi) / 2

for x in [1, 2, 10]:
    y = inverse(x)
    slope = 1 / (3 * y**2 + 1)
    print(f'x = {x}: y = {y:.6f}, slope = {slope:.6f}')`,
            output: `x = 1: y = 0.682328, slope = 0.417238
x = 2: y = 1.000000, slope = 0.250000
x = 10: y = 2.000000, slope = 0.076923`
          },
          {
            task: 'A conical tank stands point down. It is 4 m deep and 2 m in radius at the top, and water flows in at 0.5 m³/min. When the water is h metres deep its surface has radius h/2, so V = πh³/12 and dV/dt = (πh²/4)(dh/dt). Print how fast the level rises at depths 0.5, 1 and 2 m, as `h = 1.0 m: dh/dt = 0.6366 m/min`.',
            starter: `import math

flow = 0.5            # m^3 per minute
for h in [0.5, 1.0, 2.0]:
    rate = 0.0        # solve dV/dt = (pi h^2 / 4) dh/dt for dh/dt
    print(f'h = {h} m: dh/dt = {rate:.4f} m/min')`,
            hint: 'dh/dt = flow ÷ (πh²/4) = 4 × flow ÷ (πh²).',
            solution: `import math

flow = 0.5            # m^3 per minute
for h in [0.5, 1.0, 2.0]:
    rate = flow / (math.pi * h**2 / 4)
    print(f'h = {h} m: dh/dt = {rate:.4f} m/min')`,
            output: `h = 0.5 m: dh/dt = 2.5465 m/min
h = 1.0 m: dh/dt = 0.6366 m/min
h = 2.0 m: dh/dt = 0.1592 m/min`
          }
        ]
      }
    ]
  },
  {
    id: 'calc-applications',
    title: 'Using derivatives',
    summary: 'Use derivatives to read the shape of a graph, find the best design under a constraint, approximate values and errors, and solve equations numerically.',
    lessons: [
      {
        id: 'calc-curve-sketching',
        title: 'Curve sketching with derivatives',
        summary: 'Use f′ and f″ to find where a function rises and falls, classify its stationary points, find where it bends up or down, and sketch it with confidence.',
        blocks: [
          { t: 'p', text: 'A computer can plot thousands of points of a function, so why sketch by hand? Because a plot only shows what its points happen to catch. A coarse grid can miss a narrow dip, a window in the wrong place can hide a maximum, and a formula with a parameter in it stands for a whole family of graphs that no single plot can show. The derivative tells us exactly where the interesting features are and **guarantees** what happens between them. This lesson turns the rules of the last unit into a reliable way of reading the shape of a graph.' },
          { t: 'p', text: '**The sign of f′.** Imagine walking left to right along a hilly road whose height is f(x). Where the road climbs, the gradient f′(x) is positive; where it descends, f′(x) is negative; at the very top of a hill or the bottom of a dip it is momentarily flat, f′(x) = 0. So the sign of the derivative tells you which way the graph is heading, even when you cannot see the graph.' },
          { t: 'box', kind: 'theorem', title: 'Increasing and decreasing', text: [
            'f is **increasing** on an interval if x₁ < x₂ implies f(x₁) < f(x₂) for all x₁, x₂ in it, and **decreasing** if x₁ < x₂ implies f(x₁) > f(x₂).',
            'Test: if f′(x) > 0 at every point inside an interval, f is increasing on it; if f′(x) < 0 throughout, f is decreasing on it.',
            'The converse is not quite true: x³ is increasing everywhere, yet its derivative 3x² is 0 at x = 0.'
          ] },
          { t: 'p', text: 'The test sounds obvious, but it needs a proof: f′ is defined point by point, and we want a conclusion about two points that may be far apart. The bridge is the **mean value theorem**, proved in the lesson on approximation: between x₁ and x₂ there is a point c with `f(x₂) − f(x₁) = f′(c)(x₂ − x₁)`. If f′ is positive everywhere, the right-hand side is positive, so f(x₂) > f(x₁).' },
          { t: 'box', kind: 'definition', title: 'Stationary points and critical points', text: [
            'A **stationary point** of f is a point c where f′(c) = 0: the tangent is horizontal.',
            'f has a **local maximum** at c if f(c) ≥ f(x) for all x near c, and a **local minimum** if f(c) ≤ f(x) for all x near c.',
            'A **critical point** is a stationary point or a point where f′ does not exist, such as the corner of |x| at 0. Local maxima and minima can only happen at critical points (or at the ends of the domain).'
          ] },
          { t: 'box', kind: 'rule', title: 'The first derivative test', text: [
            'Let c be a critical point of a continuous function f.',
            'If f′ changes from positive to negative at c (up, then down), f has a local maximum at c.',
            'If f′ changes from negative to positive at c (down, then up), f has a local minimum at c.',
            'If f′ has the same sign on both sides, c is neither: for a stationary point this is a **stationary point of inflection**, like x³ at 0.'
          ] },
          { t: 'p', text: '**The second derivative and bending.** The second derivative f″ is the rate of change of the gradient. Where f″ > 0 the gradient is increasing, so the graph bends upwards like a bowl: it is **concave up** (some books say convex), and every tangent line lies below the curve. Where f″ < 0 the gradient is decreasing and the graph bends downwards like a dome: **concave down**, with tangents above the curve. For motion, if f(t) is position then f″(t) is acceleration: concave up means speeding up in the positive direction.' },
          { t: 'box', kind: 'theorem', title: 'Concavity, the second derivative test and inflection', text: [
            'If f″ > 0 on an interval, f is concave up there; if f″ < 0, f is concave down.',
            '**Second derivative test:** if f′(c) = 0 and f″(c) > 0, f has a local minimum at c; if f′(c) = 0 and f″(c) < 0, a local maximum. If f″(c) = 0 the test says nothing.',
            'A **point of inflection** is a point where the concavity changes. If f″ exists there, then f″ = 0; but f″ = 0 alone does not prove inflection (x⁴ has f″(0) = 0 and no inflection).'
          ] },
          { t: 'p', text: 'Why does the second derivative test work? If f′(c) = 0 and f″(c) > 0, then f′ is increasing as it passes through c. A function that is increasing through zero must be negative just before and positive just after. That is the first derivative test’s pattern for a minimum. The second test is a shortcut through the first.' },
          { t: 'box', kind: 'method', title: 'Sketching a curve y = f(x)', text: [
            '1. **Domain**: where is f defined? Note any breaks.',
            '2. **Intercepts**: f(0), and the roots of f(x) = 0 if they can be found.',
            '3. **Symmetry**: is f even (f(−x) = f(x)) or odd (f(−x) = −f(x))?',
            '4. **Asymptotes and ends**: limits as x → ±∞ and near any breaks (calculus-1, limits).',
            '5. **f′**: critical points, and the sign of f′ between them (increasing or decreasing).',
            '6. **f″**: concavity, and points of inflection.',
            '7. Plot the key points, join them with the shapes found in steps 5 and 6, and label everything.'
          ] },
          { t: 'example', title: 'A cubic', question: 'Sketch f(x) = x³ − 6x² + 9x + 1, classifying its stationary points and finding its inflection point.', steps: [
            'f is a polynomial, defined everywhere. f(0) = 1. As x → ∞, f → ∞, and as x → −∞, f → −∞ (the x³ term wins).',
            'f′(x) = 3x² − 12x + 9 = 3(x² − 4x + 3) = 3(x − 1)(x − 3). Stationary points at x = 1 and x = 3.',
            'Values: f(1) = 1 − 6 + 9 + 1 = 5 and f(3) = 27 − 54 + 27 + 1 = 1.',
            'Signs of f′: positive for x < 1 (try x = 0: f′ = 9), negative for 1 < x < 3 (x = 2: f′ = −3), positive for x > 3 (x = 4: f′ = 9). So f rises, falls, then rises.',
            'f″(x) = 6x − 12. f″(1) = −6 < 0, a local maximum; f″(3) = 6 > 0, a local minimum. Both tests agree.',
            'f″ = 0 at x = 2 and changes sign there (negative before, positive after), so (2, f(2)) = (2, 3) is the point of inflection. It sits exactly halfway between the maximum and the minimum: every cubic is symmetric about its inflection point.'
          ], answer: 'Local maximum (1, 5), local minimum (3, 1), inflection (2, 3); f increases on (−∞, 1), decreases on (1, 3) and increases on (3, ∞).' },
          { t: 'chart', chart: {"title": "f(x) = x³ − 6x² + 9x + 1 and f′(x)", "xlabel": "x", "ylabel": "y", "series": [{"kind": "line", "x": [-0.3, -0.25, -0.2, -0.15, -0.1, -0.05, 0.0, 0.05, 0.1, 0.15, 0.2, 0.25, 0.3, 0.35, 0.4, 0.45, 0.5, 0.55, 0.6, 0.65, 0.7, 0.75, 0.8, 0.85, 0.9, 0.95, 1.0, 1.05, 1.1, 1.15, 1.2, 1.25, 1.3, 1.35, 1.4, 1.45, 1.5, 1.55, 1.6, 1.65, 1.7, 1.75, 1.8, 1.85, 1.9, 1.95, 2.0, 2.05, 2.1, 2.15, 2.2, 2.25, 2.3, 2.35, 2.4, 2.45, 2.5, 2.55, 2.6, 2.65, 2.7, 2.75, 2.8, 2.85, 2.9, 2.95, 3.0, 3.05, 3.1, 3.15, 3.2, 3.25, 3.3, 3.35, 3.4, 3.45, 3.5, 3.55, 3.6, 3.65, 3.7, 3.75, 3.8, 3.85, 3.9, 3.95, 4.0, 4.05, 4.1, 4.15, 4.2, 4.25, 4.3], "y": [-2.267, -1.641, -1.048, -0.4884, 0.039, 0.5349, 1.0, 1.435, 1.841, 2.218, 2.568, 2.891, 3.187, 3.458, 3.704, 3.926, 4.125, 4.301, 4.456, 4.59, 4.703, 4.797, 4.872, 4.929, 4.969, 4.992, 5.0, 4.993, 4.971, 4.936, 4.888, 4.828, 4.757, 4.675, 4.584, 4.484, 4.375, 4.259, 4.136, 4.007, 3.873, 3.734, 3.592, 3.447, 3.299, 3.15, 3.0, 2.85, 2.701, 2.553, 2.408, 2.266, 2.127, 1.993, 1.864, 1.741, 1.625, 1.516, 1.416, 1.325, 1.243, 1.172, 1.112, 1.064, 1.029, 1.007, 1.0, 1.008, 1.031, 1.071, 1.128, 1.203, 1.297, 1.41, 1.544, 1.699, 1.875, 2.074, 2.296, 2.542, 2.813, 3.109, 3.432, 3.782, 4.159, 4.565, 5.0, 5.465, 5.961, 6.488, 7.048, 7.641, 8.267], "label": "f(x)"}, {"kind": "line", "x": [-0.3, -0.25, -0.2, -0.15, -0.1, -0.05, 0.0, 0.05, 0.1, 0.15, 0.2, 0.25, 0.3, 0.35, 0.4, 0.45, 0.5, 0.55, 0.6, 0.65, 0.7, 0.75, 0.8, 0.85, 0.9, 0.95, 1.0, 1.05, 1.1, 1.15, 1.2, 1.25, 1.3, 1.35, 1.4, 1.45, 1.5, 1.55, 1.6, 1.65, 1.7, 1.75, 1.8, 1.85, 1.9, 1.95, 2.0, 2.05, 2.1, 2.15, 2.2, 2.25, 2.3, 2.35, 2.4, 2.45, 2.5, 2.55, 2.6, 2.65, 2.7, 2.75, 2.8, 2.85, 2.9, 2.95, 3.0, 3.05, 3.1, 3.15, 3.2, 3.25, 3.3, 3.35, 3.4, 3.45, 3.5, 3.55, 3.6, 3.65, 3.7, 3.75, 3.8, 3.85, 3.9, 3.95, 4.0, 4.05, 4.1, 4.15, 4.2, 4.25, 4.3], "y": [12.87, 12.19, 11.52, 10.87, 10.23, 9.607, 9.0, 8.408, 7.83, 7.268, 6.72, 6.188, 5.67, 5.168, 4.68, 4.207, 3.75, 3.308, 2.88, 2.468, 2.07, 1.688, 1.32, 0.9675, 0.63, 0.3075, 0.0, -0.2925, -0.57, -0.8325, -1.08, -1.312, -1.53, -1.732, -1.92, -2.092, -2.25, -2.392, -2.52, -2.633, -2.73, -2.812, -2.88, -2.933, -2.97, -2.992, -3.0, -2.992, -2.97, -2.932, -2.88, -2.812, -2.73, -2.633, -2.52, -2.393, -2.25, -2.092, -1.92, -1.732, -1.53, -1.312, -1.08, -0.8325, -0.57, -0.2925, 0.0, 0.3075, 0.63, 0.9675, 1.32, 1.688, 2.07, 2.467, 2.88, 3.308, 3.75, 4.208, 4.68, 5.167, 5.67, 6.188, 6.72, 7.267, 7.83, 8.407, 9.0, 9.607, 10.23, 10.87, 11.52, 12.19, 12.87], "label": "f′(x)", "dashed": true}], "marks": [{"x": 1.0, "y": 5.0, "label": "max (1, 5)"}, {"x": 3.0, "y": 1.0, "label": "min (3, 1)"}, {"x": 2.0, "y": 3.0, "label": "inflection (2, 3)"}]} },
          {
            t: 'code',
            title: 'Classify the stationary points of the cubic',
            code: `import math

def f(x):
    return x**3 - 6 * x**2 + 9 * x + 1

def fp(x):
    return 3 * x**2 - 12 * x + 9

def fpp(x):
    return 6 * x - 12

# stationary points: roots of 3x^2 - 12x + 9 = 0
a, b, c = 3, -12, 9
root = math.sqrt(b * b - 4 * a * c)
for x in sorted([(-b - root) / (2 * a), (-b + root) / (2 * a)]):
    kind = 'local max' if fpp(x) < 0 else 'local min'
    print(f'x = {x:.1f}: f = {f(x):.1f}, second derivative {fpp(x):+.1f}'
          f' -> {kind}')

print('sample x   sign of f1   sign of f2')
for x in [0, 1.5, 2.5, 4]:
    s1 = '+' if fp(x) > 0 else '-'
    s2 = '+' if fpp(x) > 0 else '-'
    print(f'{x:8} {s1:>12} {s2:>12}')`,
            output: `x = 1.0: f = 5.0, second derivative -6.0 -> local max
x = 3.0: f = 1.0, second derivative +6.0 -> local min
sample x   sign of f1   sign of f2
       0            +            -
     1.5            -            -
     2.5            -            +
       4            +            +`,
            explain: [
              '`fp` and `fpp` are f′ and f″, written out by hand. The stationary points come from the quadratic formula applied to f′(x) = 0.',
              'The sign of f″ classifies each point: negative at x = 1 (a dome, so a maximum), positive at x = 3 (a bowl, so a minimum).',
              'The sign table samples one x in each interval between the special points 1, 2 and 3. Here f1 and f2 stand for f′ and f″. Reading across: rising and bending down before x = 1, falling and bending down on (1, 2), falling and bending up on (2, 3), rising and bending up after 3.'
            ]
          },
          { t: 'example', title: 'A surge function', question: 'Sketch f(x) = x e^(−x) for x ≥ 0, a shape that describes a drug level after a tablet (as in the quotient-rule lesson) or the motion of a critically damped spring after a sudden push.', steps: [
            'f(0) = 0, and f(x) > 0 for x > 0. As x → ∞, f(x) → 0 because the exponential decays faster than x grows (calculus-1, limits at infinity).',
            'Product and chain rules: f′(x) = e^(−x) − x e^(−x) = (1 − x)e^(−x). Since e^(−x) > 0, f′ has the sign of 1 − x: positive for x < 1, negative for x > 1.',
            'So x = 1 is a local maximum (in fact the highest point), with f(1) = 1/e ≈ 0.3679.',
            'Again: f″(x) = −e^(−x) − (1 − x)e^(−x) = (x − 2)e^(−x). It is negative for x < 2 (concave down) and positive for x > 2 (concave up).',
            'Inflection at x = 2, f(2) = 2e^(−2) ≈ 0.2707. Here f′ is at its most negative: for the drug, with x in hours, the level falls fastest at 2 hours, one hour after the peak, and then the fall slows as the curve flattens towards zero.'
          ], answer: 'Rises from (0, 0) to a maximum (1, 1/e), falls with an inflection at (2, 2/e²), and tends to 0 as x → ∞.' },
          { t: 'chart', chart: {"title": "f(x) = x e^(−x) with f′ and f″", "xlabel": "x", "ylabel": "y", "series": [{"kind": "line", "x": [0.0, 0.1, 0.2, 0.3, 0.4, 0.5, 0.6, 0.7, 0.8, 0.9, 1.0, 1.1, 1.2, 1.3, 1.4, 1.5, 1.6, 1.7, 1.8, 1.9, 2.0, 2.1, 2.2, 2.3, 2.4, 2.5, 2.6, 2.7, 2.8, 2.9, 3.0, 3.1, 3.2, 3.3, 3.4, 3.5, 3.6, 3.7, 3.8, 3.9, 4.0, 4.1, 4.2, 4.3, 4.4, 4.5, 4.6, 4.7, 4.8, 4.9, 5.0, 5.1, 5.2, 5.3, 5.4, 5.5, 5.6, 5.7, 5.8, 5.9, 6.0, 6.1, 6.2, 6.3, 6.4, 6.5, 6.6, 6.7, 6.8, 6.9, 7.0], "y": [0.0, 0.09048, 0.1637, 0.2222, 0.2681, 0.3033, 0.3293, 0.3476, 0.3595, 0.3659, 0.3679, 0.3662, 0.3614, 0.3543, 0.3452, 0.3347, 0.323, 0.3106, 0.2975, 0.2842, 0.2707, 0.2572, 0.2438, 0.2306, 0.2177, 0.2052, 0.1931, 0.1815, 0.1703, 0.1596, 0.1494, 0.1397, 0.1304, 0.1217, 0.1135, 0.1057, 0.09837, 0.09148, 0.08501, 0.07894, 0.07326, 0.06795, 0.06298, 0.05834, 0.05402, 0.04999, 0.04624, 0.04275, 0.0395, 0.03649, 0.03369, 0.03109, 0.02869, 0.02646, 0.02439, 0.02248, 0.02071, 0.01907, 0.01756, 0.01616, 0.01487, 0.01368, 0.01258, 0.01157, 0.01063, 0.009772, 0.008978, 0.008247, 0.007574, 0.006954, 0.006383], "label": "f(x)"}, {"kind": "line", "x": [0.0, 0.1, 0.2, 0.3, 0.4, 0.5, 0.6, 0.7, 0.8, 0.9, 1.0, 1.1, 1.2, 1.3, 1.4, 1.5, 1.6, 1.7, 1.8, 1.9, 2.0, 2.1, 2.2, 2.3, 2.4, 2.5, 2.6, 2.7, 2.8, 2.9, 3.0, 3.1, 3.2, 3.3, 3.4, 3.5, 3.6, 3.7, 3.8, 3.9, 4.0, 4.1, 4.2, 4.3, 4.4, 4.5, 4.6, 4.7, 4.8, 4.9, 5.0, 5.1, 5.2, 5.3, 5.4, 5.5, 5.6, 5.7, 5.8, 5.9, 6.0, 6.1, 6.2, 6.3, 6.4, 6.5, 6.6, 6.7, 6.8, 6.9, 7.0], "y": [1.0, 0.8144, 0.655, 0.5186, 0.4022, 0.3033, 0.2195, 0.149, 0.08987, 0.04066, 0.0, -0.03329, -0.06024, -0.08176, -0.09864, -0.1116, -0.1211, -0.1279, -0.1322, -0.1346, -0.1353, -0.1347, -0.133, -0.1303, -0.127, -0.1231, -0.1188, -0.1142, -0.1095, -0.1045, -0.09957, -0.0946, -0.08968, -0.08483, -0.0801, -0.07549, -0.07104, -0.06675, -0.06264, -0.0587, -0.05495, -0.05138, -0.04799, -0.04478, -0.04174, -0.03888, -0.03619, -0.03365, -0.03127, -0.02904, -0.02695, -0.025, -0.02317, -0.02146, -0.01987, -0.01839, -0.01701, -0.01573, -0.01453, -0.01342, -0.01239, -0.01144, -0.01055, -0.009732, -0.008972, -0.008269, -0.007618, -0.007016, -0.00646, -0.005946, -0.005471], "label": "f′(x)", "dashed": true}, {"kind": "line", "x": [0.0, 0.1, 0.2, 0.3, 0.4, 0.5, 0.6, 0.7, 0.8, 0.9, 1.0, 1.1, 1.2, 1.3, 1.4, 1.5, 1.6, 1.7, 1.8, 1.9, 2.0, 2.1, 2.2, 2.3, 2.4, 2.5, 2.6, 2.7, 2.8, 2.9, 3.0, 3.1, 3.2, 3.3, 3.4, 3.5, 3.6, 3.7, 3.8, 3.9, 4.0, 4.1, 4.2, 4.3, 4.4, 4.5, 4.6, 4.7, 4.8, 4.9, 5.0, 5.1, 5.2, 5.3, 5.4, 5.5, 5.6, 5.7, 5.8, 5.9, 6.0, 6.1, 6.2, 6.3, 6.4, 6.5, 6.6, 6.7, 6.8, 6.9, 7.0], "y": [-2.0, -1.719, -1.474, -1.259, -1.073, -0.9098, -0.7683, -0.6456, -0.5392, -0.4472, -0.3679, -0.2996, -0.241, -0.1908, -0.148, -0.1116, -0.08076, -0.05481, -0.03306, -0.01496, 0.0, 0.01225, 0.02216, 0.03008, 0.03629, 0.04104, 0.04456, 0.04704, 0.04865, 0.04952, 0.04979, 0.04955, 0.04891, 0.04795, 0.04672, 0.0453, 0.04372, 0.04203, 0.04027, 0.03846, 0.03663, 0.0348, 0.03299, 0.03121, 0.02947, 0.02777, 0.02613, 0.02456, 0.02304, 0.0216, 0.02021, 0.0189, 0.01765, 0.01647, 0.01536, 0.0143, 0.01331, 0.01238, 0.0115, 0.01068, 0.009915, 0.009196, 0.008524, 0.007896, 0.007311, 0.006765, 0.006258, 0.005785, 0.005346, 0.004938, 0.004559], "label": "f″(x)", "dashed": true}], "marks": [{"x": 1.0, "y": 0.3679, "label": "max (1, 1/e)"}, {"x": 2.0, "y": 0.2707, "label": "inflection"}]} },
          {
            t: 'code',
            title: 'Plot f, f′ and f″ together',
            code: `import math
from bedrock import plot, show

def f(x):
    return x * math.exp(-x)

def f1(x):
    return (1 - x) * math.exp(-x)

def f2(x):
    return (x - 2) * math.exp(-x)

xs = [i * 0.05 for i in range(141)]
plot(xs, [f(x) for x in xs], label='f(x) = x e^(-x)')
plot(xs, [f1(x) for x in xs], label="f'(x)")
plot(xs, [f2(x) for x in xs], label="f''(x)")
show(title='Where f1 = 0, f is flat; where f2 = 0, f changes bend',
     xlabel='x')

print(f'max:        f(1) = {f(1):.4f}, f1(1) = {f1(1):.4f}')
print(f'inflection: f(2) = {f(2):.4f}, f2(2) = {f2(2):.4f}')
print(f'steepest fall: f1(2) = {f1(2):.4f}')`,
            output: `max:        f(1) = 0.3679, f1(1) = 0.0000
inflection: f(2) = 0.2707, f2(2) = 0.0000
steepest fall: f1(2) = -0.1353`,
            explain: [
              'Read the chart column by column. Where the f′ curve crosses zero (x = 1), f is flat at its peak. Where the f″ curve crosses zero (x = 2), f′ itself is at its lowest point: the inflection of f is a stationary point of f′.',
              'The printed values confirm f′(1) = 0 and f″(2) = 0, and that the steepest fall is −e^(−2) ≈ −0.1353 per unit of x.',
              'Plotting a function with its derivatives is the quickest way to make the sign rules feel natural: positive f′ goes with rising f, positive f″ with rising f′.'
            ]
          },
          { t: 'check', q: 'f(x) = x⁴ has f′(0) = 0 and f″(0) = 0. What kind of point is x = 0? What about x³ and −x⁴?', a: 'The second derivative test says nothing, so use the first. For x⁴, f′ = 4x³ is negative for x < 0 and positive for x > 0: a minimum. For x³, f′ = 3x² is positive on both sides: a stationary inflection. For −x⁴, f′ = −4x³ goes from positive to negative: a maximum. Three functions, the same f′(0) and f″(0), three different behaviours.' },
          { t: 'p', text: '**Inflection points in the real world.** An inflection point is where the rate of change itself peaks. In the **logistic** model of a population that grows towards a limit K, P(t) = K/(1 + A e^(−rt)), the inflection is at P = K/2: the population grows fastest at half its final size, and growth slows after that. The same S-shape is used to model the spread of a new idea through a population. Calculus-4 derives the logistic curve from its differential equation; exercise 2 below finds its inflection numerically.' },
          {
            t: 'code',
            title: 'An automatic curve analyser',
            code: `import math

def f(x):
    return x / (x * x + 1)

def d1(x, h=1e-4):
    return (f(x + h) - f(x - h)) / (2 * h)

def d2(x, h=1e-4):
    return (f(x + h) - 2 * f(x) + f(x - h)) / h**2

def zeros(g, a, b, n=397):
    """Sign changes of g on a grid, each refined by bisection."""
    found = []
    xs = [a + (b - a) * i / n for i in range(n + 1)]
    for lo, hi in zip(xs, xs[1:]):
        if g(lo) * g(hi) < 0:
            for step in range(50):
                mid = (lo + hi) / 2
                if g(lo) * g(mid) <= 0:
                    hi = mid
                else:
                    lo = mid
            found.append(round((lo + hi) / 2, 4) + 0.0)
    return found

for x in zeros(d1, -4, 4):
    kind = 'max' if d2(x) < 0 else 'min'
    print(f'stationary: x = {x:7.4f}, f = {f(x):7.4f} ({kind})')
for x in zeros(d2, -4, 4):
    print(f'inflection: x = {x:7.4f}, f = {f(x) + 0.0:7.4f}')
print(f'exact: x = 0, +-sqrt(3) = {math.sqrt(3):.4f}, '
      f'f(sqrt 3) = {math.sqrt(3) / 4:.4f}')`,
            output: `stationary: x = -1.0000, f = -0.5000 (min)
stationary: x =  1.0000, f =  0.5000 (max)
inflection: x = -1.7321, f = -0.4330
inflection: x =  0.0000, f =  0.0000
inflection: x =  1.7321, f =  0.4330
exact: x = 0, +-sqrt(3) = 1.7321, f(sqrt 3) = 0.4330`,
            explain: [
              '`d1` and `d2` estimate f′ and f″ from nearby values of f only: the second one is the **central second difference** (f(x + h) − 2f(x) + f(x − h))/h², which tends to f″(x) as h → 0.',
              '`zeros` scans a grid for sign changes and refines each one by bisection. The grid has 397 steps so that no grid point lands exactly on a zero, where the sign test would see 0 and miss it.',
              'For f(x) = x/(x² + 1) it finds a minimum at −1 and a maximum at 1 (values ∓0.5), and inflections at −√3, 0 and √3, matching the exact answers from f″(x) = 2x(x² − 3)/(x² + 1)³. A sketch by hand and an analysis by machine should always agree.'
            ]
          },
          { t: 'note', text: '**Pitfalls.** (1) f′(c) = 0 does not guarantee a maximum or minimum (x³). (2) f″(c) = 0 does not guarantee an inflection (x⁴). (3) Critical points include places where f′ does not exist: |x| has a minimum at a corner. (4) Do not join intervals across a break: 1/x has negative derivative everywhere it is defined, yet f(−1) = −1 < f(1) = 1, because the graph jumps at 0. Say “decreasing on (−∞, 0) and on (0, ∞)”. (5) Check the ends: a maximum of the shape is not always the largest value overall, which is the subject of the next lesson.' },
          { t: 'p', text: '**Looking ahead.** The next lesson, **Optimisation**, uses these tests to find the best value of a quantity, and adds the ends of the domain to the list of candidates. In calculus-5 the second derivative test grows into the **Hessian** test for functions of two variables, where a stationary point can also be a saddle, curving up in one direction and down in another.' }
        ],
        practice: [
          { q: 'Sketch f(x) = x⁴ − 4x³. Find and classify its stationary points and find its points of inflection.', a: 'f′ = 4x³ − 12x² = 4x²(x − 3): stationary at x = 0 (f = 0) and x = 3 (f = 81 − 108 = −27). f′ < 0 for x < 0 and for 0 < x < 3 (since 4x² ≥ 0 and x − 3 < 0), f′ > 0 for x > 3. So x = 3 is a minimum and x = 0 is a stationary inflection. f″ = 12x² − 24x = 12x(x − 2): zero at 0 and 2 with sign changes (+, −, +), so inflections at (0, 0) and (2, −16). Roots of f: x = 0 and x = 4.' },
          { q: 'For f(x) = x − 2 sin x on [0, 2π], find the stationary points, classify them with the second derivative, and find the inflection point.', a: 'f′ = 1 − 2 cos x = 0 when cos x = ½: x = π/3 or 5π/3. f″ = 2 sin x: at π/3, f″ = √3 > 0, a minimum with f = π/3 − √3 ≈ −0.685; at 5π/3, f″ = −√3 < 0, a maximum with f = 5π/3 + √3 ≈ 6.968. f″ = 0 inside the interval at x = π, where sin x changes sign: inflection at (π, π).' },
          { q: 'For f(x) = (ln x)/x, x > 0, find the maximum and the point of inflection.', a: 'Quotient rule: f′ = (1 − ln x)/x², zero at x = e, positive before and negative after: maximum f(e) = 1/e ≈ 0.368. f″ = (2 ln x − 3)/x³, zero at ln x = 3/2, x = e^(3/2) ≈ 4.482, with a sign change: inflection at (4.482, 0.335). As x → 0⁺, f → −∞; as x → ∞, f → 0.' }
        ],
        exercises: [
          {
            task: 'For f(x) = 2x³ − 3x² − 12x + 5, the derivative f′(x) = 6x² − 6x − 12 has roots x = −1 and x = 2. Classify each with the second derivative f″(x) = 12x − 6 and print one line per point, as `x = -1.0: f = 12.0, max` and `x = 2.0: f = -15.0, min`.',
            starter: `def f(x):
    return 2 * x**3 - 3 * x**2 - 12 * x + 5

def fpp(x):
    return 12 * x - 6

for x in [-1.0, 2.0]:
    kind = '?'         # 'max' or 'min' from the sign of fpp(x)
    print(f'x = {x}: f = {f(x)}, {kind}')`,
            hint: 'Use `kind = \'max\' if fpp(x) < 0 else \'min\'`: a negative second derivative means the graph is a dome there.',
            solution: `def f(x):
    return 2 * x**3 - 3 * x**2 - 12 * x + 5

def fpp(x):
    return 12 * x - 6

for x in [-1.0, 2.0]:
    kind = 'max' if fpp(x) < 0 else 'min'
    print(f'x = {x}: f = {f(x)}, {kind}')`,
            output: `x = -1.0: f = 12.0, max
x = 2.0: f = -15.0, min`
          },
          {
            task: 'A population of fish in a lake follows the logistic curve P(t) = 1000/(1 + 9e^(−0.5t)), t in years. Find its inflection point: estimate P″ with the central second difference (h = 0.001) and find where it changes sign on [0, 10] by bisection (60 halvings). Print `inflection at t = 4.394, P = 500.0`, then the growth rate there from a central difference, `growth rate there = 125.0 per year`.',
            starter: `import math

def P(t):
    return 1000 / (1 + 9 * math.exp(-0.5 * t))

def P2(t, h=0.001):
    return 0.0       # central second difference

lo, hi = 0.0, 10.0
# P2 is positive before the inflection and negative after it
t = (lo + hi) / 2
print(f'inflection at t = {t:.3f}, P = {P(t):.1f}')`,
            hint: 'P2 is `(P(t + h) - 2 * P(t) + P(t - h)) / h**2`. In the loop: if P2(mid) > 0 the inflection is to the right (lo = mid), otherwise hi = mid. The growth rate is `(P(t + h) - P(t - h)) / (2 * h)`.',
            solution: `import math

def P(t):
    return 1000 / (1 + 9 * math.exp(-0.5 * t))

def P2(t, h=0.001):
    return (P(t + h) - 2 * P(t) + P(t - h)) / h**2

lo, hi = 0.0, 10.0
for step in range(60):
    mid = (lo + hi) / 2
    if P2(mid) > 0:
        lo = mid
    else:
        hi = mid
t = (lo + hi) / 2
print(f'inflection at t = {t:.3f}, P = {P(t):.1f}')
h = 0.001
rate = (P(t + h) - P(t - h)) / (2 * h)
print(f'growth rate there = {rate:.1f} per year')`,
            output: `inflection at t = 4.394, P = 500.0
growth rate there = 125.0 per year`
          }
        ]
      },
      {
        id: 'calc-optimisation',
        title: 'Optimisation',
        summary: 'Find the largest and smallest values of a function on an interval, and solve design problems in geometry, physics and production by turning words into a function of one variable.',
        blocks: [
          { t: 'p', text: 'Engineers and scientists constantly ask for the **best**: the box that holds the most, the can that uses the least metal, the beam that is strongest, the route that takes the least time, the machine speed that makes the most good parts per minute. Each question asks for the largest or smallest value of some quantity, which is called **optimisation**. The last lesson found the local peaks and dips of a graph. Now we want the single highest or lowest value overall, and we have to turn a problem stated in words into a function first.' },
          { t: 'box', kind: 'definition', title: 'Global and local extrema', text: [
            'f has a **global (absolute) maximum** at c on a set D if f(c) ≥ f(x) for every x in D, and a **global minimum** if f(c) ≤ f(x) for every x in D.',
            'A **local** maximum or minimum only has to beat the points near c.',
            'Every global extremum inside an interval is also a local one, but a global extremum can also sit at an **endpoint**, where it need not be a stationary point at all.'
          ] },
          { t: 'box', kind: 'theorem', title: 'The extreme value theorem and Fermat’s theorem', text: [
            '**Extreme value theorem.** If f is continuous on a closed, bounded interval [a, b], then f has a global maximum and a global minimum on [a, b].',
            '**Fermat’s theorem.** If f has a local maximum or minimum at a point c inside the interval, and f′(c) exists, then f′(c) = 0.',
            'Together: the global extremes of a continuous f on [a, b] can only be at critical points inside, or at the endpoints a and b.'
          ] },
          { t: 'p', text: '**Why Fermat’s theorem holds.** Suppose f has a local maximum at c. For small h > 0, f(c + h) ≤ f(c), so the difference quotient (f(c + h) − f(c))/h is ≤ 0; letting h → 0 from the right gives f′(c) ≤ 0. For small h < 0, the top is still ≤ 0 but now the bottom is negative, so the quotient is ≥ 0, and the limit gives f′(c) ≥ 0. Both together force f′(c) = 0. Both conditions in the extreme value theorem matter too: on the open interval (0, 1), f(x) = x has no largest value, and f(x) = 1/x on (0, 1] has no largest value because it is unbounded.' },
          { t: 'box', kind: 'method', title: 'The closed-interval method', text: [
            'To find the global maximum and minimum of a continuous f on [a, b]:',
            '1. Find the critical points of f inside (a, b): solve f′(x) = 0 and note any points where f′ does not exist.',
            '2. Evaluate f at each critical point and at both endpoints a and b.',
            '3. The largest of these values is the global maximum, and the smallest is the global minimum. No second-derivative test is needed: you are simply comparing a short list.'
          ] },
          { t: 'example', title: 'Do not forget the endpoints', question: 'Find the global maximum and minimum of f(x) = x³ − 3x² + 1 on [−1, 4].', steps: [
            'f′(x) = 3x² − 6x = 3x(x − 2), so the critical points are x = 0 and x = 2, both inside the interval.',
            'Critical values: f(0) = 1 and f(2) = 8 − 12 + 1 = −3.',
            'Endpoint values: f(−1) = −1 − 3 + 1 = −3 and f(4) = 64 − 48 + 1 = 17.',
            'Compare the list −3, 1, −3, 17. The largest is 17, at the endpoint x = 4, which is not a stationary point. The local maximum at x = 0 (value 1) is not the global one.',
            'The smallest value, −3, is reached twice: at the endpoint x = −1 and at the local minimum x = 2.'
          ], answer: 'Global maximum 17 at x = 4; global minimum −3, at both x = −1 and x = 2.' },
          {
            t: 'code',
            title: 'The closed-interval method in code',
            code: `def f(x):
    return x**3 - 3 * x**2 + 1

def fp(x):
    return 3 * x**2 - 6 * x

def critical_points(g, a, b, n=1000):
    """Zeros of g inside (a, b): scan a grid, then bisect."""
    pts = []
    xs = [a + (b - a) * i / n for i in range(n + 1)]
    for lo, hi in zip(xs, xs[1:]):
        if lo > a and g(lo) == 0:
            pts.append(lo)
        elif g(lo) * g(hi) < 0:
            for step in range(50):
                mid = (lo + hi) / 2
                if g(lo) * g(mid) <= 0:
                    hi = mid
                else:
                    lo = mid
            pts.append((lo + hi) / 2)
    return pts

a, b = -1.0, 4.0
candidates = [a] + critical_points(fp, a, b) + [b]
for x in candidates:
    print(f'x = {x:5.2f}: f(x) = {f(x):6.2f}')
top = max(f(x) for x in candidates)
bottom = min(f(x) for x in candidates)
print(f'global max {top:.2f} at', [x for x in candidates if f(x) == top])
print(f'global min {bottom:.2f} at',
      [x for x in candidates if abs(f(x) - bottom) < 1e-9])`,
            output: `x = -1.00: f(x) =  -3.00
x =  0.00: f(x) =   1.00
x =  2.00: f(x) =  -3.00
x =  4.00: f(x) =  17.00
global max 17.00 at [4.0]
global min -3.00 at [-1.0, 2.0]`,
            explain: [
              '`critical_points` scans f′ on a grid of 1000 steps. A grid point where f′ is exactly 0 is kept as it is; a sign change between two grid points is narrowed down by bisection.',
              'The candidate list is the two endpoints plus the critical points, exactly as in the method box. Then Python’s `max` and `min` pick out the winners.',
              'The minimum is a tie between x = −1 and x = 2, so the code compares with a small tolerance, `abs(f(x) - bottom) < 1e-9`, rather than testing floats for exact equality.'
            ]
          },
          { t: 'check', q: 'Where is the global maximum of f(x) = x² − 2x on [0, 3]?', a: 'f′(x) = 2x − 2 = 0 at x = 1, where f(1) = −1 (that is the global minimum). The endpoints give f(0) = 0 and f(3) = 3. So the global maximum is 3, at the endpoint x = 3.' },
          { t: 'p', text: '**Open or unbounded intervals.** Many real problems live on an interval like (0, ∞), where the extreme value theorem does not apply. Two arguments then settle whether a critical point is the global answer. (1) If f is continuous on an interval and has only **one** critical point, and that point is a local minimum, then it is the global minimum: to dip lower elsewhere, the graph would have to turn round, creating a second critical point. The same holds for a single local maximum. (2) Look at the ends: if f → ∞ at both ends of (0, ∞), then f has a global minimum somewhere inside, and it must be at a critical point.' },
          { t: 'box', kind: 'method', title: 'Solving an applied optimisation problem', text: [
            '1. Read carefully and draw a diagram. Name every quantity, with units.',
            '2. Write a formula for the quantity to be made largest or smallest: the **objective**.',
            '3. Use the **constraint** (the fixed sheet size, the fixed volume, the fixed length) to write the objective in terms of a single variable.',
            '4. Find the **domain** of that variable: lengths cannot be negative, and cuts cannot be bigger than the sheet.',
            '5. Differentiate, find the critical points, and justify that you have the global optimum (closed-interval method, a single critical point, or the behaviour at the ends).',
            '6. Answer the question that was asked, in words and with units, and check that it is sensible.'
          ] },
          { t: 'example', title: 'The biggest open box', question: 'An open box is made from a 30 cm × 30 cm square of card by cutting a square of side x from each corner and folding up the sides. Which x gives the largest volume?', steps: [
            'The base is (30 − 2x) cm square and the height is x cm, so V(x) = x(30 − 2x)² cm³.',
            'Domain: the cut cannot be negative or more than half the side, so 0 ≤ x ≤ 15. At both ends V = 0 (a flat sheet, or nothing left).',
            'Product and chain rules: V′(x) = (30 − 2x)² + x × 2(30 − 2x)(−2) = (30 − 2x)(30 − 2x − 4x) = (30 − 2x)(30 − 6x).',
            'V′ = 0 at x = 15 (an endpoint) or x = 5.',
            'Closed-interval method: V(0) = 0, V(5) = 5 × 20² = 2000, V(15) = 0. The maximum is at x = 5.'
          ], answer: 'Cut 5 cm squares from the corners; the box is 20 cm × 20 cm × 5 cm and holds 2000 cm³ (2 litres).' },
          { t: 'chart', chart: {"title": "Volume of the open box, V(x) = x(30 − 2x)²", "xlabel": "side of the cut-out square x (cm)", "ylabel": "volume (cm³)", "series": [{"kind": "line", "x": [0.0, 0.2, 0.4, 0.6, 0.8, 1.0, 1.2, 1.4, 1.6, 1.8, 2.0, 2.2, 2.4, 2.6, 2.8, 3.0, 3.2, 3.4, 3.6, 3.8, 4.0, 4.2, 4.4, 4.6, 4.8, 5.0, 5.2, 5.4, 5.6, 5.8, 6.0, 6.2, 6.4, 6.6, 6.8, 7.0, 7.2, 7.4, 7.6, 7.8, 8.0, 8.2, 8.4, 8.6, 8.8, 9.0, 9.2, 9.4, 9.6, 9.8, 10.0, 10.2, 10.4, 10.6, 10.8, 11.0, 11.2, 11.4, 11.6, 11.8, 12.0, 12.2, 12.4, 12.6, 12.8, 13.0, 13.2, 13.4, 13.6, 13.8, 14.0, 14.2, 14.4, 14.6, 14.8, 15.0], "y": [0.0, 175.2, 341.1, 497.7, 645.2, 784.0, 914.1, 1036.0, 1149.0, 1255.0, 1352.0, 1442.0, 1524.0, 1599.0, 1667.0, 1728.0, 1782.0, 1830.0, 1871.0, 1907.0, 1936.0, 1960.0, 1978.0, 1990.0, 1998.0, 2000.0, 1998.0, 1991.0, 1979.0, 1964.0, 1944.0, 1921.0, 1893.0, 1863.0, 1829.0, 1792.0, 1752.0, 1710.0, 1665.0, 1617.0, 1568.0, 1517.0, 1464.0, 1409.0, 1353.0, 1296.0, 1238.0, 1179.0, 1120.0, 1060.0, 1000.0, 940.0, 880.3, 820.9, 762.0, 704.0, 646.9, 591.0, 536.4, 483.3, 432.0, 382.6, 335.3, 290.3, 247.8, 208.0, 171.1, 137.2, 106.6, 79.49, 56.0, 36.35, 20.74, 9.344, 2.368, 0.0], "label": "V(x)"}], "marks": [{"x": 5.0, "y": 2000.0, "label": "max: x = 5, V = 2000"}]} },
          {
            t: 'code',
            title: 'Check the box by brute force, and see how flat the top is',
            code: `import numpy as np
from bedrock import plot, show

x = np.linspace(0, 15, 1501)          # every 0.01 cm
V = x * (30 - 2 * x)**2
i = int(np.argmax(V))
print(f'grid search: x = {x[i]:.2f} cm, V = {V[i]:.1f} cm^3')
print(f'calculus:    x = 5.00 cm, V = {5 * (30 - 10)**2:.1f} cm^3')

for c in [4.0, 4.5, 5.0, 5.5, 6.0]:
    v = c * (30 - 2 * c)**2
    print(f'x = {c}: V = {v:7.1f}  ({100 * (2000 - v) / 2000:.2f}% short)')

plot(x[::15], V[::15], label='V(x)')
show(title='Open box volume', xlabel='x (cm)', ylabel='V (cm^3)')`,
            output: `grid search: x = 5.00 cm, V = 2000.0 cm^3
calculus:    x = 5.00 cm, V = 2000.0 cm^3
x = 4.0: V =  1936.0  (3.20% short)
x = 4.5: V =  1984.5  (0.78% short)
x = 5.0: V =  2000.0  (0.00% short)
x = 5.5: V =  1985.5  (0.72% short)
x = 6.0: V =  1944.0  (2.80% short)`,
            explain: [
              '`np.linspace(0, 15, 1501)` makes 1501 equally spaced cuts, and `np.argmax` finds the position of the largest volume. The grid search agrees with calculus, but needed 1501 evaluations instead of one equation.',
              'Look at how little the volume changes near the top: cutting 4.5 cm or 5.5 cm instead of 5 cm loses less than 1%. At a maximum the derivative is zero, so small errors in x change V only by an amount proportional to the **square** of the error. The approximation lesson makes this precise.',
              'This flatness is good news for design: a box made by hand with slightly wrong cuts is still almost optimal.'
            ]
          },
          { t: 'example', title: 'A can that uses the least metal', question: 'A factory makes cylindrical cans that must hold 500 cm³. What radius r and height h use the least sheet metal (top, bottom and side)?', steps: [
            'Objective: surface area A = 2πr² + 2πrh (two circular ends plus the side, which unrolls into a rectangle of width 2πr and height h).',
            'Constraint: πr²h = 500, so h = 500/(πr²). Substitute: A(r) = 2πr² + 2πr × 500/(πr²) = 2πr² + 1000/r, for r > 0.',
            'A′(r) = 4πr − 1000/r². Setting this to 0 gives r³ = 1000/(4π) = 250/π, so r = (250/π)^(1/3) ≈ 4.301 cm.',
            'Justify: A″(r) = 4π + 2000/r³ > 0 for all r > 0, so this single critical point is a minimum, and therefore the global one. Also A → ∞ as r → 0 (a thin, very tall can) and as r → ∞ (a huge flat can).',
            'Then h = 500/(πr²) ≈ 8.603 cm and A ≈ 348.7 cm². Notice h = 2r exactly: from r³ = 250/π, h = 500/(πr²) = 500r/(πr³) = 2r.'
          ], answer: 'r ≈ 4.30 cm and h ≈ 8.60 cm, so the height equals the diameter; about 348.7 cm² of metal.' },
          { t: 'chart', chart: {"title": "Sheet metal for a 500 cm³ can", "xlabel": "radius r (cm)", "ylabel": "area (cm²)", "series": [{"kind": "line", "x": [1.5, 1.6, 1.7, 1.8, 1.9, 2.0, 2.1, 2.2, 2.3, 2.4, 2.5, 2.6, 2.7, 2.8, 2.9, 3.0, 3.1, 3.2, 3.3, 3.4, 3.5, 3.6, 3.7, 3.8, 3.9, 4.0, 4.1, 4.2, 4.3, 4.4, 4.5, 4.6, 4.7, 4.8, 4.9, 5.0, 5.1, 5.2, 5.3, 5.4, 5.5, 5.6, 5.7, 5.8, 5.9, 6.0, 6.1, 6.2, 6.3, 6.4, 6.5, 6.6, 6.7, 6.8, 6.9, 7.0, 7.1, 7.2, 7.3, 7.4, 7.5, 7.6, 7.7, 7.8, 7.9, 8.0, 8.1, 8.2, 8.3, 8.4, 8.5, 8.6, 8.7, 8.8, 8.9, 9.0, 9.1, 9.2, 9.3, 9.4, 9.5, 9.6, 9.7, 9.8, 9.9, 10.0], "y": [680.8, 641.1, 606.4, 575.9, 549.0, 525.1, 503.9, 485.0, 468.0, 452.9, 439.3, 427.1, 416.2, 406.4, 397.7, 389.9, 383.0, 376.8, 371.5, 366.8, 362.7, 359.2, 356.3, 353.9, 352.0, 350.5, 349.5, 348.9, 348.7, 348.9, 349.5, 350.3, 351.6, 353.1, 354.9, 357.1, 359.5, 362.2, 365.2, 368.4, 371.9, 375.6, 379.6, 383.8, 388.2, 392.9, 397.7, 402.8, 408.1, 413.6, 419.3, 425.2, 431.3, 437.6, 444.1, 450.7, 457.6, 464.6, 471.8, 479.2, 486.8, 494.5, 502.4, 510.5, 518.7, 527.1, 535.7, 544.4, 553.3, 562.4, 571.6, 581.0, 590.5, 600.2, 610.1, 620.0, 630.2, 640.5, 651.0, 661.6, 672.3, 683.2, 694.3, 705.5, 716.8, 728.3], "label": "total A(r)"}, {"kind": "line", "x": [1.5, 1.6, 1.7, 1.8, 1.9, 2.0, 2.1, 2.2, 2.3, 2.4, 2.5, 2.6, 2.7, 2.8, 2.9, 3.0, 3.1, 3.2, 3.3, 3.4, 3.5, 3.6, 3.7, 3.8, 3.9, 4.0, 4.1, 4.2, 4.3, 4.4, 4.5, 4.6, 4.7, 4.8, 4.9, 5.0, 5.1, 5.2, 5.3, 5.4, 5.5, 5.6, 5.7, 5.8, 5.9, 6.0, 6.1, 6.2, 6.3, 6.4, 6.5, 6.6, 6.7, 6.8, 6.9, 7.0, 7.1, 7.2, 7.3, 7.4, 7.5, 7.6, 7.7, 7.8, 7.9, 8.0, 8.1, 8.2, 8.3, 8.4, 8.5, 8.6, 8.7, 8.8, 8.9, 9.0, 9.1, 9.2, 9.3, 9.4, 9.5, 9.6, 9.7, 9.8, 9.9, 10.0], "y": [14.14, 16.08, 18.16, 20.36, 22.68, 25.13, 27.71, 30.41, 33.24, 36.19, 39.27, 42.47, 45.8, 49.26, 52.84, 56.55, 60.38, 64.34, 68.42, 72.63, 76.97, 81.43, 86.02, 90.73, 95.57, 100.5, 105.6, 110.8, 116.2, 121.6, 127.2, 133.0, 138.8, 144.8, 150.9, 157.1, 163.4, 169.9, 176.5, 183.2, 190.1, 197.0, 204.1, 211.4, 218.7, 226.2, 233.8, 241.5, 249.4, 257.4, 265.5, 273.7, 282.1, 290.5, 299.1, 307.9, 316.7, 325.7, 334.8, 344.1, 353.4, 362.9, 372.5, 382.3, 392.1, 402.1, 412.2, 422.5, 432.8, 443.3, 454.0, 464.7, 475.6, 486.6, 497.7, 508.9, 520.3, 531.8, 543.4, 555.2, 567.1, 579.1, 591.2, 603.4, 615.8, 628.3], "label": "ends 2πr²", "dashed": true}, {"kind": "line", "x": [1.5, 1.6, 1.7, 1.8, 1.9, 2.0, 2.1, 2.2, 2.3, 2.4, 2.5, 2.6, 2.7, 2.8, 2.9, 3.0, 3.1, 3.2, 3.3, 3.4, 3.5, 3.6, 3.7, 3.8, 3.9, 4.0, 4.1, 4.2, 4.3, 4.4, 4.5, 4.6, 4.7, 4.8, 4.9, 5.0, 5.1, 5.2, 5.3, 5.4, 5.5, 5.6, 5.7, 5.8, 5.9, 6.0, 6.1, 6.2, 6.3, 6.4, 6.5, 6.6, 6.7, 6.8, 6.9, 7.0, 7.1, 7.2, 7.3, 7.4, 7.5, 7.6, 7.7, 7.8, 7.9, 8.0, 8.1, 8.2, 8.3, 8.4, 8.5, 8.6, 8.7, 8.8, 8.9, 9.0, 9.1, 9.2, 9.3, 9.4, 9.5, 9.6, 9.7, 9.8, 9.9, 10.0], "y": [666.7, 625.0, 588.2, 555.6, 526.3, 500.0, 476.2, 454.5, 434.8, 416.7, 400.0, 384.6, 370.4, 357.1, 344.8, 333.3, 322.6, 312.5, 303.0, 294.1, 285.7, 277.8, 270.3, 263.2, 256.4, 250.0, 243.9, 238.1, 232.6, 227.3, 222.2, 217.4, 212.8, 208.3, 204.1, 200.0, 196.1, 192.3, 188.7, 185.2, 181.8, 178.6, 175.4, 172.4, 169.5, 166.7, 163.9, 161.3, 158.7, 156.2, 153.8, 151.5, 149.3, 147.1, 144.9, 142.9, 140.8, 138.9, 137.0, 135.1, 133.3, 131.6, 129.9, 128.2, 126.6, 125.0, 123.5, 122.0, 120.5, 119.0, 117.6, 116.3, 114.9, 113.6, 112.4, 111.1, 109.9, 108.7, 107.5, 106.4, 105.3, 104.2, 103.1, 102.0, 101.0, 100.0], "label": "side 1000/r", "dashed": true}], "marks": [{"x": 4.301, "y": 348.7, "label": "least metal: r = 4.30"}]} },
          { t: 'p', text: 'The chart shows the trade-off behind the answer: a narrow can needs a long side (1000/r is large), and a wide can needs big ends (2πr² is large). The optimum balances the two. Many real cans are taller than this, because the objective was too simple: ends are often made of thicker metal than the side, and a practice problem below shows that this changes the best shape. An optimisation is only as good as the objective you choose.' },
          { t: 'example', title: 'Light takes the quickest path', question: 'A ray of light travels from A, 3 units above a water surface, to B, 2 units below it and 6 units further along. Light is about 1.33 times slower in water than in air. According to **Fermat’s principle**, light follows the path of least time. Where does it cross the surface?', steps: [
            'Put the surface on the x-axis, A at (0, 3) and B at (6, −2), and let the ray cross at (x, 0). Use speed v₁ in air and v₂ in water, with v₁/v₂ = 1.33.',
            'Time = distance ÷ speed: T(x) = √(9 + x²)/v₁ + √(4 + (6 − x)²)/v₂, for 0 ≤ x ≤ 6.',
            'Chain rule: T′(x) = x/(v₁√(9 + x²)) − (6 − x)/(v₂√(4 + (6 − x)²)).',
            'Interpret: x/√(9 + x²) is sin θ₁, where θ₁ is the angle between the ray in air and the vertical; similarly (6 − x)/√(4 + (6 − x)²) is sin θ₂ in water.',
            'So T′(x) = 0 says sin θ₁/v₁ = sin θ₂/v₂, that is sin θ₁/sin θ₂ = v₁/v₂: **Snell’s law of refraction**, derived from a minimum principle. T′ is negative at x = 0 and positive at x = 6, and it increases in between, so there is exactly one crossing point and it gives the least time. The code finds it numerically.'
          ], answer: 'The ray crosses where sin θ₁/sin θ₂ = v₁/v₂ (Snell’s law); numerically x ≈ 4.42, further along than the straight line from A to B, which crosses at x = 3.6.' },
          {
            t: 'code',
            title: 'Find the quickest path and check Snell’s law',
            code: `import math

v1, v2 = 1.0, 0.75     # speed in air (scaled to 1) and in water

def T(x):              # time for the path A -> (x, 0) -> B
    return math.sqrt(9 + x * x) / v1 + math.sqrt(4 + (6 - x)**2) / v2

def Tp(x):
    return (x / (v1 * math.sqrt(9 + x * x))
            - (6 - x) / (v2 * math.sqrt(4 + (6 - x)**2)))

lo, hi = 0.0, 6.0      # Tp(0) < 0 < Tp(6)
for step in range(60):
    mid = (lo + hi) / 2
    if Tp(mid) < 0:
        lo = mid
    else:
        hi = mid
x = (lo + hi) / 2
sin1 = x / math.sqrt(9 + x * x)
sin2 = (6 - x) / math.sqrt(4 + (6 - x)**2)
print(f'quickest crossing x = {x:.4f}, time {T(x):.4f}')
print(f'straight line   x = 3.6000, time {T(3.6):.4f}')
print(f'sin(theta1) / sin(theta2) = {sin1 / sin2:.4f}')
print(f'v1 / v2                   = {v1 / v2:.4f}')`,
            output: `quickest crossing x = 4.4177, time 8.7404
straight line   x = 3.6000, time 8.8516
sin(theta1) / sin(theta2) = 1.3333
v1 / v2                   = 1.3333`,
            explain: [
              'The minimum of T is where T′ changes sign from negative to positive, so bisection on `Tp` finds it, just as it found zeros of f′ in the last lesson.',
              'The quickest path bends: it crosses at x ≈ 4.42 rather than 3.6, spending longer in the fast medium (air) and less in the slow one (water). The straight line is shorter but slower.',
              'The ratio of sines comes out as 1.3333 = v₁/v₂, confirming Snell’s law. A lifeguard running along a beach before swimming out to someone faces the same problem, as exercise 2 shows.'
            ]
          },
          { t: 'p', text: '**A useful trick.** To find the point of a curve closest to a given point, minimise the **squared** distance d² instead of d. Squaring is increasing for d ≥ 0, so both have their minimum at the same place, and d² has no square root to differentiate. Similarly, to maximise √(something) or ln(something), it is enough to maximise the something.' },
          { t: 'note', text: '**Pitfalls.** (1) Forgetting the endpoints, or a critical point where f′ does not exist. (2) Ignoring the domain: a negative length or a cut wider than the sheet is not an answer. (3) Finding a critical point but not showing that it is a maximum (or minimum), let alone the global one. (4) Answering with x when the question asked for the volume, or forgetting units. (5) Optimising the wrong objective: the can problem changes completely if the ends are thicker.' },
          { t: 'p', text: '**Looking ahead.** Real design problems usually have several variables (a box with a rectangular base, a beam with a width and a depth). Calculus-5 handles them with partial derivatives and the Hessian, solves them numerically by **gradient descent**, and treats constraints directly with **Lagrange multipliers** (Learn topic **Constrained optimisation**), which redo the can problem without substituting for h. The economics course uses the same tools to model how firms and households choose.' }
        ],
        practice: [
          { q: 'A beam with a rectangular cross-section of width w and depth d is cut from a round log of diameter D. Its strength is proportional to wd². Find the strongest beam.', a: 'Constraint (the rectangle fits in the circle): w² + d² = D², so d² = D² − w². Objective S = w(D² − w²) = D²w − w³ for 0 < w < D. S′ = D² − 3w² = 0 gives w = D/√3 ≈ 0.577D, and S″ = −6w < 0, a maximum. Then d² = D² − D²/3 = 2D²/3, d = D√(2/3) ≈ 0.816D. The depth should be √2 ≈ 1.41 times the width.' },
          { q: 'Redo the 500 cm³ can, but suppose the top and bottom are made of metal twice as thick as the side, so the amount of metal is proportional to 2(2πr²) + 2πrh. Show that the best can now has h = 4r.', a: 'M(r) = 4πr² + 2πr × 500/(πr²) = 4πr² + 1000/r. M′ = 8πr − 1000/r² = 0 gives r³ = 125/π, r ≈ 3.414 cm. Then h = 500/(πr²) = 500r/(πr³) = 500r/125 = 4r ≈ 13.66 cm. M″ = 8π + 2000/r³ > 0, so it is the minimum. Thicker ends make a taller, thinner can.' },
          { q: 'Find the points on the parabola y = x² closest to the point (0, 2).', a: 'Squared distance from (x, x²) to (0, 2): D = x² + (x² − 2)² = x⁴ − 3x² + 4. D′ = 4x³ − 6x = 2x(2x² − 3) = 0 gives x = 0 or x = ±√(3/2) ≈ ±1.225. D(0) = 4; D(±√1.5) = 2.25 − 4.5 + 4 = 1.75. Since D → ∞ as x → ±∞, the minimum is 1.75: the closest points are (±1.225, 1.5), at distance √1.75 ≈ 1.323. (x = 0 is a local maximum of D.)' },
          { q: 'A press runs at s cycles per minute and makes one part per cycle, but at higher speed more parts fail inspection: the number of good parts per minute is G(s) = s − s³/7500 for 0 ≤ s ≤ 86.6. Which speed makes the most good parts?', a: 'G′(s) = 1 − 3s²/7500 = 0 gives s² = 2500, s = 50 cycles per minute. Closed interval: G(0) = 0, G(50) = 50 − 125000/7500 = 50 − 16.67 = 33.33, G(86.6) ≈ 0. So run at 50 cycles per minute for about 33.3 good parts per minute; running faster makes more parts but fewer good ones.' }
        ],
        exercises: [
          {
            task: 'An open box is made from a 40 cm × 25 cm sheet by cutting squares of side x from the corners, so V(x) = x(40 − 2x)(25 − 2x) for 0 ≤ x ≤ 12.5. Its derivative is V′(x) = 12x² − 260x + 1000. Find the zero of V′ in [0, 12.5] by bisection (60 halvings) and print `x = 5.000 cm, V = 2250.0 cm^3`.',
            starter: `def V(x):
    return x * (40 - 2 * x) * (25 - 2 * x)

def Vp(x):
    return 12 * x**2 - 260 * x + 1000

lo, hi = 0.0, 12.5     # Vp(lo) > 0 and Vp(hi) < 0
# bisection here

x = (lo + hi) / 2
print(f'x = {x:.3f} cm, V = {V(x):.1f} cm^3')`,
            hint: 'V′ is positive before the maximum and negative after it. So if `Vp(mid) > 0`, set `lo = mid`; otherwise set `hi = mid`.',
            solution: `def V(x):
    return x * (40 - 2 * x) * (25 - 2 * x)

def Vp(x):
    return 12 * x**2 - 260 * x + 1000

lo, hi = 0.0, 12.5     # Vp(lo) > 0 and Vp(hi) < 0
for step in range(60):
    mid = (lo + hi) / 2
    if Vp(mid) > 0:
        lo = mid
    else:
        hi = mid

x = (lo + hi) / 2
print(f'x = {x:.3f} cm, V = {V(x):.1f} cm^3')`,
            output: `x = 5.000 cm, V = 2250.0 cm^3`
          },
          {
            task: 'A lifeguard stands 20 m from the water’s edge. A swimmer is 10 m out from the edge and 30 m further along the beach. The lifeguard runs at 5 m/s and swims at 2 m/s, entering the water x metres along the beach, so T(x) = √(400 + x²)/5 + √(100 + (30 − x)²)/2. Try x = 0, 0.01, 0.02, …, 30 and print the best as `enter at x = 26.62 m, time = 11.94 s`, then the straight-line route (x = 20) as `straight line: time = 12.73 s`.',
            starter: `import math

def T(x):
    return math.sqrt(400 + x * x) / 5 + math.sqrt(100 + (30 - x)**2) / 2

xs = [i * 0.01 for i in range(3001)]
best = 0.0           # the x in xs with the smallest T(x)
print(f'enter at x = {best:.2f} m, time = {T(best):.2f} s')`,
            hint: 'Python’s `min` can take a `key`: `min(xs, key=T)` returns the x whose T(x) is smallest.',
            solution: `import math

def T(x):
    return math.sqrt(400 + x * x) / 5 + math.sqrt(100 + (30 - x)**2) / 2

xs = [i * 0.01 for i in range(3001)]
best = min(xs, key=T)
print(f'enter at x = {best:.2f} m, time = {T(best):.2f} s')
print(f'straight line: time = {T(20):.2f} s')`,
            output: `enter at x = 26.62 m, time = 11.94 s
straight line: time = 12.73 s`
          },
          {
            task: 'A 12 V battery with internal resistance 4 Ω drives a load of resistance R ohms. The power delivered to the load is P(R) = 144R/(R + 4)², and the quotient rule gives P′(R) = 144(4 − R)/(R + 4)³. Print P for R = 1, 2, 4, 6 and 8 as `R = 4: P = 9.00 W`, then print `best load R = 4 ohms (where dP/dR = 0)`.',
            starter: `def P(R):
    return 144 * R / (R + 4)**2

def dP(R):
    return 144 * (4 - R) / (R + 4)**3

# print the table, then find the R in the table where dP(R) == 0`,
            hint: 'Loop over `[1, 2, 4, 6, 8]` and print each power with `:.2f`. dP is positive for R < 4 and negative for R > 4, so R = 4 is the maximum.',
            solution: `def P(R):
    return 144 * R / (R + 4)**2

def dP(R):
    return 144 * (4 - R) / (R + 4)**3

for R in [1, 2, 4, 6, 8]:
    print(f'R = {R}: P = {P(R):.2f} W')
best = [R for R in [1, 2, 4, 6, 8] if dP(R) == 0][0]
print(f'best load R = {best} ohms (where dP/dR = 0)')`,
            output: `R = 1: P = 5.76 W
R = 2: P = 8.00 W
R = 4: P = 9.00 W
R = 6: P = 8.64 W
R = 8: P = 8.00 W
best load R = 4 ohms (where dP/dR = 0)`
          }
        ]
      },
      {
        id: 'calc-approximation',
        title: 'Approximation: tangent lines, errors, the mean value theorem, L’Hôpital and Newton',
        summary: 'Approximate a function by its tangent line, estimate how measurement errors spread through a formula, state and use the mean value theorem, evaluate 0/0 limits with L’Hôpital’s rule and solve equations with Newton’s method.',
        blocks: [
          { t: 'p', text: 'Calculus is not only about exact formulas. Much of its everyday use is **approximation**: replacing a hard function by a simple one near a point, estimating how an error in a measurement affects a result, and solving equations that have no formula for their roots. This lesson collects the main tools, and the theorem that guarantees several of them, the **mean value theorem**.' },
          { t: 'p', text: '**Zooming in.** Calculus-1 began with the observation that a smooth curve looks straighter and straighter as you zoom in on it (Learn topic **Differentiation**). The straight line it looks like is its tangent. So near a point a, the curve y = f(x) is close to the tangent line through (a, f(a)) with gradient f′(a). Replacing the curve by that line is called **linearisation**.' },
          { t: 'box', kind: 'definition', title: 'Linearisation and differentials', text: [
            'The **linearisation** of f at a is `L(x) = f(a) + f′(a)(x − a)`, and `f(x) ≈ L(x)` for x near a.',
            'In terms of changes: if x changes by a small amount dx, then y = f(x) changes by about `dy = f′(x) dx`. The quantity dy is called the **differential** of y.',
            'The true change Δy and the differential dy differ by an amount that shrinks like (dx)², much faster than dx itself.'
          ] },
          { t: 'example', title: 'Square roots without a calculator', question: 'Estimate √4.1 using the tangent line to y = √x at x = 4. Is the estimate too high or too low?', steps: [
            'f(x) = √x, so f′(x) = 1/(2√x). At a = 4: f(4) = 2 and f′(4) = 1/4.',
            'L(x) = 2 + (x − 4)/4, so √4.1 ≈ L(4.1) = 2 + 0.1/4 = 2.025.',
            'The true value is 2.024846 (to 6 decimal places), so the error is about 0.000154.',
            'The estimate is too high. f″(x) = −1/(4x^(3/2)) < 0, so √x is concave down and its tangent lies above it: every tangent-line estimate of √x is an overestimate.'
          ], answer: '√4.1 ≈ 2.025, a slight overestimate (the true value is 2.024846).' },
          { t: 'chart', chart: {"title": "y = √x and its tangent line at x = 4", "xlabel": "x", "ylabel": "y", "series": [{"kind": "line", "x": [0.0, 0.1, 0.2, 0.3, 0.4, 0.5, 0.6, 0.7, 0.8, 0.9, 1.0, 1.1, 1.2, 1.3, 1.4, 1.5, 1.6, 1.7, 1.8, 1.9, 2.0, 2.1, 2.2, 2.3, 2.4, 2.5, 2.6, 2.7, 2.8, 2.9, 3.0, 3.1, 3.2, 3.3, 3.4, 3.5, 3.6, 3.7, 3.8, 3.9, 4.0, 4.1, 4.2, 4.3, 4.4, 4.5, 4.6, 4.7, 4.8, 4.9, 5.0, 5.1, 5.2, 5.3, 5.4, 5.5, 5.6, 5.7, 5.8, 5.9, 6.0, 6.1, 6.2, 6.3, 6.4, 6.5, 6.6, 6.7, 6.8, 6.9, 7.0, 7.1, 7.2, 7.3, 7.4, 7.5, 7.6, 7.7, 7.8, 7.9, 8.0, 8.1, 8.2, 8.3, 8.4, 8.5, 8.6, 8.7, 8.8, 8.9, 9.0, 9.1, 9.2, 9.3, 9.4, 9.5, 9.6, 9.7, 9.8, 9.9, 10.0], "y": [0.0, 0.3162, 0.4472, 0.5477, 0.6325, 0.7071, 0.7746, 0.8367, 0.8944, 0.9487, 1.0, 1.049, 1.095, 1.14, 1.183, 1.225, 1.265, 1.304, 1.342, 1.378, 1.414, 1.449, 1.483, 1.517, 1.549, 1.581, 1.612, 1.643, 1.673, 1.703, 1.732, 1.761, 1.789, 1.817, 1.844, 1.871, 1.897, 1.924, 1.949, 1.975, 2.0, 2.025, 2.049, 2.074, 2.098, 2.121, 2.145, 2.168, 2.191, 2.214, 2.236, 2.258, 2.28, 2.302, 2.324, 2.345, 2.366, 2.387, 2.408, 2.429, 2.449, 2.47, 2.49, 2.51, 2.53, 2.55, 2.569, 2.588, 2.608, 2.627, 2.646, 2.665, 2.683, 2.702, 2.72, 2.739, 2.757, 2.775, 2.793, 2.811, 2.828, 2.846, 2.864, 2.881, 2.898, 2.915, 2.933, 2.95, 2.966, 2.983, 3.0, 3.017, 3.033, 3.05, 3.066, 3.082, 3.098, 3.114, 3.13, 3.146, 3.162], "label": "y = √x"}, {"kind": "line", "x": [0.0, 0.1, 0.2, 0.3, 0.4, 0.5, 0.6, 0.7, 0.8, 0.9, 1.0, 1.1, 1.2, 1.3, 1.4, 1.5, 1.6, 1.7, 1.8, 1.9, 2.0, 2.1, 2.2, 2.3, 2.4, 2.5, 2.6, 2.7, 2.8, 2.9, 3.0, 3.1, 3.2, 3.3, 3.4, 3.5, 3.6, 3.7, 3.8, 3.9, 4.0, 4.1, 4.2, 4.3, 4.4, 4.5, 4.6, 4.7, 4.8, 4.9, 5.0, 5.1, 5.2, 5.3, 5.4, 5.5, 5.6, 5.7, 5.8, 5.9, 6.0, 6.1, 6.2, 6.3, 6.4, 6.5, 6.6, 6.7, 6.8, 6.9, 7.0, 7.1, 7.2, 7.3, 7.4, 7.5, 7.6, 7.7, 7.8, 7.9, 8.0, 8.1, 8.2, 8.3, 8.4, 8.5, 8.6, 8.7, 8.8, 8.9, 9.0, 9.1, 9.2, 9.3, 9.4, 9.5, 9.6, 9.7, 9.8, 9.9, 10.0], "y": [1.0, 1.025, 1.05, 1.075, 1.1, 1.125, 1.15, 1.175, 1.2, 1.225, 1.25, 1.275, 1.3, 1.325, 1.35, 1.375, 1.4, 1.425, 1.45, 1.475, 1.5, 1.525, 1.55, 1.575, 1.6, 1.625, 1.65, 1.675, 1.7, 1.725, 1.75, 1.775, 1.8, 1.825, 1.85, 1.875, 1.9, 1.925, 1.95, 1.975, 2.0, 2.025, 2.05, 2.075, 2.1, 2.125, 2.15, 2.175, 2.2, 2.225, 2.25, 2.275, 2.3, 2.325, 2.35, 2.375, 2.4, 2.425, 2.45, 2.475, 2.5, 2.525, 2.55, 2.575, 2.6, 2.625, 2.65, 2.675, 2.7, 2.725, 2.75, 2.775, 2.8, 2.825, 2.85, 2.875, 2.9, 2.925, 2.95, 2.975, 3.0, 3.025, 3.05, 3.075, 3.1, 3.125, 3.15, 3.175, 3.2, 3.225, 3.25, 3.275, 3.3, 3.325, 3.35, 3.375, 3.4, 3.425, 3.45, 3.475, 3.5], "label": "L(x) = 2 + (x − 4)/4", "dashed": true}], "marks": [{"x": 4.0, "y": 2.0, "label": "(4, 2)"}]} },
          { t: 'p', text: '**How big is the error?** The tangent line has the right value and the right gradient at a, but not the right bending. The bending is measured by f″, and calculus-4 (Learn topic **Taylor series**) shows that `f(x) − L(x) ≈ ½ f″(a)(x − a)²`. For √4.1 this predicts ½ × (−1/32) × 0.1² = −0.000156, very close to the true error of −0.000154. Halve the distance from a and the error falls by a factor of 4.' },
          {
            t: 'code',
            title: 'The error of a tangent-line estimate',
            code: `import math

a = 4.0
def L(x):
    return math.sqrt(a) + (x - a) / (2 * math.sqrt(a))

print('   h     sqrt(4+h)    L(4+h)      error     error/h^2')
for h in [1.0, 0.5, 0.1, 0.01, 0.001]:
    true = math.sqrt(a + h)
    err = true - L(a + h)
    print(f'{h:6.3f} {true:11.7f} {L(a + h):10.7f} {err:11.2e} '
          f'{err / h**2:10.5f}')
print(f"prediction: f''(4)/2 = {-1 / (8 * a**1.5):.5f}")`,
            output: `   h     sqrt(4+h)    L(4+h)      error     error/h^2
 1.000   2.2360680  2.2500000   -1.39e-02   -0.01393
 0.500   2.1213203  2.1250000   -3.68e-03   -0.01472
 0.100   2.0248457  2.0250000   -1.54e-04   -0.01543
 0.010   2.0024984  2.0025000   -1.56e-06   -0.01561
 0.001   2.0002500  2.0002500   -1.56e-08   -0.01562
prediction: f''(4)/2 = -0.01562`,
            explain: [
              '`L` is the tangent line at a = 4. For each step h the table compares √(4 + h) with L(4 + h).',
              'Every error is negative: the tangent overshoots, because √x is concave down.',
              'The last column, error/h², settles on −0.01562, which is ½f″(4) = −1/64. So the error really does shrink like h²: each 10-fold cut in h makes it about 100 times smaller. That is why tangent-line estimates are so good close to a, and useless far from it.'
            ]
          },
          { t: 'p', text: 'Some linearisations are used so often that they have names. Near x = 0: `sin x ≈ x`, `cos x ≈ 1`, `eˣ ≈ 1 + x`, `ln(1 + x) ≈ x` and `(1 + x)ⁿ ≈ 1 + nx`. The first is the **small-angle approximation** behind the simple pendulum: replacing sin θ by θ turns the pendulum’s equation into the oscillator equation from the chain-rule lesson. The last explains why a 1% stretch in each side of a cube increases its volume by about 3%: (1.01)³ ≈ 1 + 3 × 0.01.' },
          { t: 'p', text: '**Error propagation.** Every measurement has an error. If you measure x with a small error dx and compute y = f(x), the result has an error of about `dy = f′(x) dx`. It is often clearer to compare **relative** errors: `dy/y ≈ (x f′(x)/f(x)) × (dx/x)`. For a power law y = kxⁿ the factor x f′(x)/f(x) is exactly n, so **the relative error is multiplied by the power**. Squaring doubles the percentage error; a square root halves it.' },
          { t: 'example', title: 'The volume of a ball bearing', question: 'The radius of a steel ball is measured as 10.0 cm with a possible error of 0.1 cm. Estimate the possible error in its volume V = (4/3)πr³.', steps: [
            'V(10) = (4/3)π × 1000 ≈ 4188.8 cm³.',
            'dV/dr = 4πr², the surface area. At r = 10 this is 400π ≈ 1256.6 cm².',
            'dV = 4πr² dr = 1256.6 × 0.1 ≈ 125.7 cm³.',
            'Relative errors: dr/r = 1%, and dV/V = 125.7/4188.8 = 3% = 3 × 1%, as the power-law rule (n = 3) predicts.',
            'The exact change if r = 10.1 is (4/3)π(10.1³ − 10³) ≈ 126.9 cm³, close to the estimate.'
          ], answer: 'The volume is 4188.8 cm³ with a possible error of about 126 cm³ (3%).' },
          {
            t: 'code',
            title: 'Error propagation, by formula and by simulation',
            code: `import math
import numpy as np

r, dr = 10.0, 0.1                       # radius and its error (cm)
V = 4 / 3 * math.pi * r**3
dV = 4 * math.pi * r**2 * dr            # the differential V'(r) dr
exact = 4 / 3 * math.pi * (r + dr)**3 - V
print(f'V = {V:.1f} cm^3')
print(f'dV = {dV:.2f} cm^3, exact change = {exact:.2f} cm^3')
print(f'relative: dr/r = {100 * dr / r:.1f}%, dV/V = {100 * dV / V:.1f}%')

rng = np.random.default_rng(1)
radii = rng.normal(r, dr, 100000)       # 100000 imagined measurements
volumes = 4 / 3 * np.pi * radii**3
print(f'spread of r: {float(np.std(radii)):.4f} cm')
print(f'spread of V: {float(np.std(volumes)):.1f} cm^3 '
      f'(formula predicts {dV:.1f})')`,
            output: `V = 4188.8 cm^3
dV = 125.66 cm^3, exact change = 126.92 cm^3
relative: dr/r = 1.0%, dV/V = 3.0%
spread of r: 0.0997 cm
spread of V: 125.3 cm^3 (formula predicts 125.7)`,
            explain: [
              'The first part compares the differential dV with the exact change in V when r grows by 0.1 cm. They differ by about 1%, the size of the neglected (dr)² term.',
              'The second part simulates 100000 measurements of r scattered around 10 cm with a spread (standard deviation) of 0.1 cm, and computes V for each. The spread of the volumes, 125.3 cm³, is close to the prediction 4πr² × 0.1 ≈ 125.7 cm³ (the simulated radii happen to have spread 0.0997 rather than exactly 0.1). The derivative is the **exchange rate** between errors in r and errors in V.',
              'This is how laboratories quote uncertainties. Calculus-5 extends it to formulas with several measured inputs, using partial derivatives.'
            ]
          },
          { t: 'box', kind: 'theorem', title: 'The mean value theorem', text: [
            'If f is continuous on [a, b] and differentiable on (a, b), then there is at least one point c strictly between a and b with `f′(c) = (f(b) − f(a))/(b − a)`.',
            'In words: somewhere, the tangent is parallel to the chord joining the ends.',
            '**Rolle’s theorem** is the special case f(a) = f(b): then f′(c) = 0 somewhere in between.'
          ] },
          { t: 'p', text: 'A train covers the 30 km between two stations in 15 minutes, an average of 120 km/h. The mean value theorem says that at some instant its speedometer read exactly 120 km/h: it cannot have been below the average the whole time, or above it the whole time. **Why it is true:** subtract the chord from f to get g(x) = f(x) − [f(a) + m(x − a)], where m is the chord gradient. Then g(a) = g(b) = 0. A continuous g on [a, b] has a maximum and a minimum (extreme value theorem); if both are at the ends then g is identically 0 and any c will do; otherwise one of them is inside, where g′ = 0 (Fermat’s theorem, from the optimisation lesson). There g′(c) = f′(c) − m = 0.' },
          { t: 'example', title: 'Finding the point c', question: 'Find the point c promised by the mean value theorem for f(x) = x³ on [0, 2].', steps: [
            'Chord gradient: (f(2) − f(0))/(2 − 0) = 8/2 = 4.',
            'f′(c) = 3c², so 3c² = 4 and c = ±2/√3.',
            'Only the positive value is inside (0, 2): c = 2/√3 ≈ 1.155.',
            'Check: the tangent at c has gradient 3 × 4/3 = 4, parallel to the chord from (0, 0) to (2, 8).'
          ], answer: 'c = 2/√3 ≈ 1.155.' },
          { t: 'chart', chart: {"title": "Mean value theorem for f(x) = x³ on [0, 2]", "xlabel": "x", "ylabel": "y", "series": [{"kind": "line", "x": [-0.2, -0.15, -0.1, -0.05, 2.776e-17, 0.05, 0.1, 0.15, 0.2, 0.25, 0.3, 0.35, 0.4, 0.45, 0.5, 0.55, 0.6, 0.65, 0.7, 0.75, 0.8, 0.85, 0.9, 0.95, 1.0, 1.05, 1.1, 1.15, 1.2, 1.25, 1.3, 1.35, 1.4, 1.45, 1.5, 1.55, 1.6, 1.65, 1.7, 1.75, 1.8, 1.85, 1.9, 1.95, 2.0, 2.05, 2.1, 2.15, 2.2], "y": [-0.008, -0.003375, -0.001, -0.000125, 2.138e-50, 0.000125, 0.001, 0.003375, 0.008, 0.01562, 0.027, 0.04288, 0.064, 0.09113, 0.125, 0.1664, 0.216, 0.2746, 0.343, 0.4219, 0.512, 0.6141, 0.729, 0.8574, 1.0, 1.158, 1.331, 1.521, 1.728, 1.953, 2.197, 2.46, 2.744, 3.049, 3.375, 3.724, 4.096, 4.492, 4.913, 5.359, 5.832, 6.332, 6.859, 7.415, 8.0, 8.615, 9.261, 9.938, 10.65], "label": "f(x) = x³"}, {"kind": "line", "x": [0.0, 2.0], "y": [0.0, 8.0], "label": "chord: slope 4"}, {"kind": "line", "x": [0.2547, 2.055], "y": [-2.06, 5.14], "label": "tangent at c: slope 4", "dashed": true}], "marks": [{"x": 1.155, "y": 1.54, "label": "c = 2/√3"}, {"x": 0.0, "y": 0.0, "label": "A"}, {"x": 2.0, "y": 8.0, "label": "B"}]} },
          { t: 'p', text: 'The theorem rarely tells you where c is, but knowing that c exists is surprisingly powerful. (1) **If f′ > 0 on an interval, f is increasing**: for x₁ < x₂, f(x₂) − f(x₁) = f′(c)(x₂ − x₁) > 0. This is the test used in curve sketching. (2) **If f′ = 0 on an interval, f is constant there**, which is why two antiderivatives of the same function differ only by a constant (calculus-3). (3) **A bound on f′ bounds the change in f**: since |cos c| ≤ 1, `|sin b − sin a| ≤ |b − a|` for all a and b.' },
          { t: 'p', text: '**L’Hôpital’s rule.** Calculus-1 met limits of the form 0/0, such as sin x/x as x → 0, and needed clever geometry to find them. Linearisation gives a general method. If f(a) = g(a) = 0, then near a, f(x) ≈ f′(a)(x − a) and g(x) ≈ g′(a)(x − a), so `f(x)/g(x) ≈ f′(a)/g′(a)`: the factors (x − a) cancel. The ratio of two quantities that both vanish is decided by **how fast** each vanishes.' },
          { t: 'box', kind: 'theorem', title: 'L’Hôpital’s rule', text: [
            'Suppose f(x) → 0 and g(x) → 0 as x → a (or both tend to ±∞), f and g are differentiable near a, and g′(x) ≠ 0 near a (except possibly at a).',
            'If the limit of f′(x)/g′(x) as x → a exists, then `lim f(x)/g(x) = lim f′(x)/g′(x)`.',
            'The same holds for one-sided limits and for limits as x → ±∞. Differentiate the top and the bottom **separately**: this is not the quotient rule.'
          ] },
          { t: 'example', title: 'Three limits', question: 'Find (a) lim (1 − cos x)/x² as x → 0, (b) lim x/eˣ as x → ∞, (c) lim x ln x as x → 0⁺.', steps: [
            '(a) At x = 0 the top and bottom are both 0. Differentiate each: sin x/(2x), still 0/0. Again: cos x/2 → 1/2. So the limit is ½, which matches 1 − cos x ≈ x²/2 near 0.',
            '(b) Both tend to ∞. Differentiate: 1/eˣ → 0. So x/eˣ → 0: the exponential wins. Applying the rule n times shows xⁿ/eˣ → 0 for every power n.',
            '(c) This is 0 × (−∞), not a quotient. Rewrite it: x ln x = ln x/(1/x), now −∞/∞. Differentiate: (1/x)/(−1/x²) = −x → 0. So x ln x → 0.',
            'Part (c) settles a loose end from the chain-rule lesson: xˣ = e^(x ln x) → e⁰ = 1 as x → 0⁺, which is why its graph starts at height 1.'
          ], answer: '(a) ½, (b) 0, (c) 0.' },
          {
            t: 'code',
            title: 'Why we need the limit, not just a computer',
            code: `import math

print('      x      (1 - cos x)/x^2   2 sin(x/2)^2 / x^2')
for x in [0.1, 0.01, 0.001, 1e-5, 1e-7, 1e-8]:
    naive = (1 - math.cos(x)) / x**2
    stable = 2 * math.sin(x / 2)**2 / x**2
    print(f'{x:9.0e} {naive:15.6f} {stable:18.6f}')
print("L'Hopital: 1/2 = 0.5")`,
            output: `      x      (1 - cos x)/x^2   2 sin(x/2)^2 / x^2
    1e-01        0.499583           0.499583
    1e-02        0.499996           0.499996
    1e-03        0.500000           0.500000
    1e-05        0.500000           0.500000
    1e-07        0.499600           0.500000
    1e-08        0.000000           0.500000
L'Hopital: 1/2 = 0.5`,
            explain: [
              'Plugging in smaller and smaller x seems the obvious way to find a limit. The naive column approaches 0.5, then goes wrong: 0.499600 at x = 10⁻⁷ and 0 at x = 10⁻⁸.',
              'The cause is **cancellation**. cos(10⁻⁸) is so close to 1 that, stored with about 16 significant digits, it is exactly 1.0, so 1 − cos x becomes 0. Subtracting nearly equal numbers destroys accuracy.',
              'The identity 1 − cos x = 2 sin²(x/2) avoids the subtraction, and that column stays at 0.500000. L’Hôpital’s rule gives the exact answer ½ with no rounding at all.'
            ]
          },
          { t: 'check', q: 'Use L’Hôpital’s rule to find lim (eˣ − 1)/x as x → 0. Then explain why lim (x + 1)/(x + 2) as x → 0 must not be done by L’Hôpital’s rule.', a: 'The first is 0/0; differentiating gives eˣ/1 → 1. The second is not an indeterminate form: just substitute, (0 + 1)/(0 + 2) = ½. Using the rule anyway would give 1/1 = 1, which is wrong.' },
          { t: 'p', text: '**Newton’s method.** Most equations cannot be solved by algebra: cos x = x, x³ − 2x − 5 = 0, or Kepler’s equation for the position of a planet in its orbit, M = E − e sin E. Newton’s idea is to linearise. Start with a guess x₀. Near it, f(x) ≈ f(x₀) + f′(x₀)(x − x₀). The root of this line is easy: set it to 0 and solve, `x₁ = x₀ − f(x₀)/f′(x₀)`. The tangent line usually crosses the axis much closer to the root than x₀ was. Repeat from x₁. (Learn topic **Newton’s method**.)' },
          { t: 'visual', v: { kind: 'graph', plot: 'newton' } },
          { t: 'box', kind: 'method', title: 'Newton’s method for f(x) = 0', text: [
            '1. Choose a starting guess x₀, ideally from a sketch or a table of values.',
            '2. Repeat `xₙ₊₁ = xₙ − f(xₙ)/f′(xₙ)`.',
            '3. Stop when the step f(xₙ)/f′(xₙ) is smaller than the accuracy you need, and check that f(xₙ) is close to 0.',
            'Near a simple root the error is roughly **squared** at each step, so the number of correct digits roughly doubles each time.'
          ] },
          { t: 'example', title: '√2 by hand', question: 'Find √2 as the positive root of f(x) = x² − 2, starting from x₀ = 3 as in the diagram.', steps: [
            'f′(x) = 2x, so the step is xₙ₊₁ = xₙ − (xₙ² − 2)/(2xₙ), which simplifies to (xₙ + 2/xₙ)/2: the average of xₙ and 2/xₙ.',
            'x₁ = (3 + 2/3)/2 = 11/6 ≈ 1.8333.',
            'x₂ = (11/6 + 12/11)/2 = 193/132 ≈ 1.4621.',
            'x₃ ≈ 1.4149984 and x₄ ≈ 1.4142138, while √2 = 1.4142136 to 7 decimal places.',
            'The errors are about 1.59, 0.42, 0.048, 0.00078, 0.0000002: from x₃ on, each error is roughly a third of the square of the one before.'
          ], answer: 'Four steps from x₀ = 3 give √2 ≈ 1.414214, correct to 6 decimal places.' },
          {
            t: 'code',
            title: 'Newton’s method, and watching the digits double',
            code: `import math

def newton(f, fp, x, steps):
    """Yield (n, x_n) for n = 1, 2, ..., steps."""
    for n in range(steps):
        x = x - f(x) / fp(x)
        yield n + 1, x

root = math.sqrt(2)
prev = 3.0 - root
print('n   x_n                 error      error / (previous error)^2')
for n, x in newton(lambda x: x * x - 2, lambda x: 2 * x, 3.0, 5):
    err = x - root
    print(f'{n}   {x:.15f}  {err:9.2e}  {err / prev**2:.4f}')
    prev = err

# a failure: x^3 - 2x + 2 = 0 from x0 = 0 bounces between 0 and 1
g = lambda x: x**3 - 2 * x + 2
gp = lambda x: 3 * x * x - 2
print('cycle:', [x for n, x in newton(g, gp, 0.0, 6)])`,
            output: `n   x_n                 error      error / (previous error)^2
1   1.833333333333333   4.19e-01  0.1667
2   1.462121212121212   4.79e-02  0.2727
3   1.414998429894803   7.85e-04  0.3420
4   1.414213780047198   2.18e-07  0.3534
5   1.414213562373112   1.67e-14  0.3515
cycle: [1.0, 0.0, 1.0, 0.0, 1.0, 0.0]`,
            explain: [
              '`newton` is a **generator**: `yield` hands back each new estimate as it is made, so the loop can print every step.',
              'The error column shows quadratic convergence: about 10⁻¹, 10⁻², 10⁻⁴, 10⁻⁷, 10⁻¹⁴. The last column settles near 0.354 = f″/(2f′) at the root = 1/(2√2), confirming that the new error ≈ 0.354 × (old error)².',
              'The second example is a warning. For x³ − 2x + 2 the tangent at 0 points to 1, and the tangent at 1 points back to 0, so the method cycles for ever and never finds the real root near −1.77.'
            ]
          },
          { t: 'p', text: '**When Newton fails.** (1) If f′(xₙ) = 0 the tangent is horizontal and never meets the axis. (2) A poor start can cycle (as above) or run away: for f(x) = x^(1/3) every step doubles the distance from the root. (3) With several roots, the one you reach depends on where you start. In practice, a few steps of a safe method such as bisection to get close, followed by Newton to finish, combines reliability with speed. Newton’s method on f′ instead of f finds stationary points, which is how many optimisation programs work (calculus-5).' },
          { t: 'note', text: '**Pitfalls.** (1) A linearisation is only good near its base point: √9 ≈ L(9) = 3.25 is poor. (2) Error propagation uses the derivative at the measured value, and gives an estimate, not a guarantee. (3) L’Hôpital’s rule only applies to 0/0 and ∞/∞ forms, and it differentiates top and bottom separately. (4) The mean value theorem needs continuity on the closed interval and differentiability inside: |x| on [−1, 1] has a chord of gradient 0 but no point with f′ = 0. (5) Newton’s method needs a sensible start and a check that the answer really solves the equation.' },
          { t: 'p', text: '**Looking ahead.** Linearisation is the first term of a **Taylor polynomial** (calculus-4), which adds the bending term ½f″(a)(x − a)² and more, with an exact formula for the error that grows out of the mean value theorem. Euler’s method for differential equations (calculus-4) is linearisation repeated step after step in time. And in calculus-5 the differential becomes the total differential `dz = (∂z/∂x) dx + (∂z/∂y) dy` of a function of several variables.' }
        ],
        practice: [
          { q: 'Use a linearisation to estimate ∛8.3. Is your estimate too high or too low?', a: 'f(x) = x^(1/3), f′(x) = 1/(3x^(2/3)). At a = 8: f(8) = 2, f′(8) = 1/(3 × 4) = 1/12. L(8.3) = 2 + 0.3/12 = 2.025. f″ < 0 (concave down), so the tangent lies above the curve and 2.025 is an overestimate; the true value is 2.024694.' },
          { q: 'Find (a) lim (sin x − x)/x³ as x → 0 and (b) lim x² e^(−x) as x → ∞.', a: '(a) 0/0. Differentiate: (cos x − 1)/(3x²), still 0/0. Again: −sin x/(6x), still 0/0. Again: −cos x/6 → −1/6. (b) Write it as x²/eˣ, which is ∞/∞. Differentiate: 2x/eˣ, still ∞/∞; again: 2/eˣ → 0. So the limit is 0.' },
          { q: 'Use the mean value theorem to show that eˣ ≥ 1 + x for all x.', a: 'For x > 0, apply the theorem to eᵗ on [0, x]: eˣ − 1 = eᶜ × x for some c in (0, x). Since c > 0, eᶜ > 1, so eˣ − 1 > x. For x < 0, on [x, 0]: 1 − eˣ = eᶜ × (−x) with c < 0, so eᶜ < 1 and 1 − eˣ < −x, which again gives eˣ > 1 + x. At x = 0 the two sides are equal. So the tangent line y = 1 + x lies below eˣ everywhere.' },
          { q: 'Apply Newton’s method to x³ − 2x − 5 = 0 (the equation Newton himself used to illustrate it), starting from x₀ = 2. Find x₁ and x₂.', a: 'f(x) = x³ − 2x − 5 and f′(x) = 3x² − 2. f(2) = −1, f′(2) = 10, so x₁ = 2 + 0.1 = 2.1. f(2.1) = 9.261 − 4.2 − 5 = 0.061 and f′(2.1) = 13.23 − 2 = 11.23, so x₂ = 2.1 − 0.061/11.23 ≈ 2.094568. The root is 2.094551 to 6 decimal places, so x₂ is already correct to 4.' }
        ],
        exercises: [
          {
            task: 'Write `newton(f, fp, x)` that repeats x = x − f(x)/f′(x) until the step is smaller than 1e-12 (or 50 steps), then returns x. Use it to solve x³ = 10 from x = 2 and cos x = x from x = 1, printing `cube root of 10 = 2.154435` and `cos x = x at x = 0.739085` (6 decimal places).',
            starter: `import math

def newton(f, fp, x):
    # repeat the Newton step until it is tiny
    return x

r = newton(lambda x: x**3 - 10, lambda x: 3 * x**2, 2.0)
print(f'cube root of 10 = {r:.6f}')`,
            hint: 'Inside a `for` loop of 50 steps: `step = f(x) / fp(x)`, then `x = x - step`, and `break` when `abs(step) < 1e-12`. For cos x = x, solve f(x) = cos x − x = 0, with f′(x) = −sin x − 1.',
            solution: `import math

def newton(f, fp, x):
    for n in range(50):
        step = f(x) / fp(x)
        x = x - step
        if abs(step) < 1e-12:
            break
    return x

r = newton(lambda x: x**3 - 10, lambda x: 3 * x**2, 2.0)
print(f'cube root of 10 = {r:.6f}')
c = newton(lambda x: math.cos(x) - x, lambda x: -math.sin(x) - 1, 1.0)
print(f'cos x = x at x = {c:.6f}')`,
            output: `cube root of 10 = 2.154435
cos x = x at x = 0.739085`
          },
          {
            task: 'Kepler’s equation E − e sin E = M gives the position of a planet or satellite in an elliptical orbit. For e = 0.5 and M = 1, solve f(E) = E − 0.5 sin E − 1 = 0 by Newton’s method from E = 1, printing each estimate for 4 steps as `step 1: E = 1.576469353` (9 decimal places).',
            starter: `import math

E = 1.0
for n in range(1, 5):
    # one Newton step for f(E) = E - 0.5 sin E - 1
    print(f'step {n}: E = {E:.9f}')`,
            hint: 'f′(E) = 1 − 0.5 cos E. Each step: `E = E - (E - 0.5 * math.sin(E) - 1) / (1 - 0.5 * math.cos(E))`.',
            solution: `import math

E = 1.0
for n in range(1, 5):
    f = E - 0.5 * math.sin(E) - 1
    fp = 1 - 0.5 * math.cos(E)
    E = E - f / fp
    print(f'step {n}: E = {E:.9f}')`,
            output: `step 1: E = 1.576469353
step 2: E = 1.500208269
step 3: E = 1.498701721
step 4: E = 1.498701134`
          },
          {
            task: 'A pendulum of length L = 0.8 m (known exactly) has its period measured as T = 1.80 s with a possible error of 0.01 s. From g = 4π²L/T², compute g and its error dg = (dg/dT) × dT, where dg/dT = −8π²L/T³. Print `g = 9.748 m/s^2, error about 0.108 m/s^2 (1.11%)`.',
            starter: `import math

L, T, dT = 0.8, 1.80, 0.01
g = 0.0              # 4 pi^2 L / T^2
dg = 0.0             # size of (dg/dT) * dT
print(f'g = {g:.3f} m/s^2, error about {dg:.3f} m/s^2 '
      f'({100 * dg / max(g, 1e-9):.2f}%)')`,
            hint: '`g = 4 * math.pi**2 * L / T**2` and `dg = abs(-8 * math.pi**2 * L / T**3) * dT`. The relative error should be twice 0.01/1.80, because T is squared.',
            solution: `import math

L, T, dT = 0.8, 1.80, 0.01
g = 4 * math.pi**2 * L / T**2
dg = abs(-8 * math.pi**2 * L / T**3) * dT
print(f'g = {g:.3f} m/s^2, error about {dg:.3f} m/s^2 '
      f'({100 * dg / max(g, 1e-9):.2f}%)')`,
            output: `g = 9.748 m/s^2, error about 0.108 m/s^2 (1.11%)`
          }
        ]
      }
    ]
  }

];
