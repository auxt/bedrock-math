import type { ClassUnit } from './types';

// Calculus: functions and limits, the derivative.
// Generated content: every code output below was produced by running the code.
export const CALC_1: ClassUnit[] = [
  {
    id: 'calc-functions-limits',
    title: 'Functions and limits',
    summary: 'Describe functions precisely, use limits to say exactly what a function approaches, and use continuity to say when a graph has no gaps or jumps.',
    lessons: [
      {
        id: 'calc-functions',
        title: 'Functions: the objects of calculus',
        summary: 'Describe a function by its rule, domain and range, build new functions by composition, undo them with inverses, and recognise the families that calculus works with.',
        blocks: [
          { t: 'p', text: 'Calculus is the mathematics of change: how fast a falling ball speeds up, how quickly a cup of tea cools, how a colony of bacteria grows. To measure change we first need a precise language for how one quantity depends on another. That language is the **function**, and every later lesson (limits, derivatives, integrals, differential equations) is a statement about functions.' },
          { t: 'p', text: 'Start with something concrete. A ball is dropped from the top of a 45 m tower. Ignoring air resistance, its height after t seconds is `h(t) = 45 − 4.9t²` metres. Feed in a time and the rule hands back exactly one height: h(0) = 45, h(1) = 40.1, h(2) = 25.4. The time is the **input** (the independent variable), the height is the **output** (the dependent variable), and h is the name of the rule that links them.' },
          { t: 'box', kind: 'definition', title: 'Function, domain and range', text: [
            'A **function** f is a rule that assigns to each input x in a set D **exactly one** output, written f(x) and read "f of x".',
            'The set D of allowed inputs is the **domain**. The set of outputs that actually occur is the **range**.',
            'The **graph** of f is the set of points (x, f(x)). Because each input has one output, any vertical line meets the graph at most once (the vertical line test).'
          ] },
          { t: 'p', text: 'The phrase "exactly one" matters. The circle x² + y² = 25 is not the graph of a function of x, because x = 3 gives y = 4 and y = −4. Its top half, `y = √(25 − x²)`, is a function (√ always means the non-negative root).' },
          { t: 'p', text: 'Domains are written in **interval notation**. A square bracket includes the endpoint and a round one leaves it out: [0, 3] means 0 ≤ x ≤ 3, (0, 3] means 0 < x ≤ 3, and [2, ∞) means x ≥ 2. ∞ is not a number, so it always gets a round bracket. All real numbers together are written ℝ or (−∞, ∞).' },
          { t: 'p', text: 'Where does a domain come from? Two places. **Algebra** forbids some inputs: you cannot divide by zero, you cannot take the square root of a negative number (in the real numbers), and you cannot take the logarithm of zero or a negative number. **The situation** forbids others. For the falling ball, negative times are before the drop and the formula stops applying when the ball lands, which is when 45 − 4.9t² = 0, so t = √(45 ÷ 4.9) ≈ 3.03 s. The sensible domain is [0, 3.03] and the range is [0, 45].' },
          {
            t: 'code',
            title: 'A function in Python: table, landing time and graph',
            code: `import math
from bedrock import plot, show

def h(t):
    """Height (m) of the ball t seconds after it is dropped."""
    return 45 - 4.9 * t**2

t_land = math.sqrt(45 / 4.9)        # solve h(t) = 0 for t ≥ 0
print(f'lands at t = {t_land:.4f} s')
for t in [0.0, 0.5, 1.0, 1.5, 2.0, 2.5, 3.0]:
    print(f't = {t:3.1f} s   h(t) = {h(t):6.3f} m')

ts = [t_land * i / 60 for i in range(61)]
plot(ts, [h(t) for t in ts], label='h(t) = 45 − 4.9t²')
show(title='Domain [0, 3.03] s, range [0, 45] m',
     xlabel='time t (s)', ylabel='height (m)')`,
            output: `lands at t = 3.0305 s
t = 0.0 s   h(t) = 45.000 m
t = 0.5 s   h(t) = 43.775 m
t = 1.0 s   h(t) = 40.100 m
t = 1.5 s   h(t) = 33.975 m
t = 2.0 s   h(t) = 25.400 m
t = 2.5 s   h(t) = 14.375 m
t = 3.0 s   h(t) =  0.900 m`,
            explain: [
              'A Python `def` is a function in exactly the mathematical sense: `h(2.0)` hands back one number, 25.4. The docstring records the units, which the formula alone does not.',
              '`math.sqrt(45 / 4.9)` is the end of the domain, found by solving h(t) = 0. The time values for the graph run from 0 to that point only, so the picture shows the domain and range honestly.',
              'The heights fall slowly at first (only 1.225 m in the first half second) and then faster and faster (over 11 m between 2.0 s and 2.5 s). Measuring that changing speed precisely is what the derivative will do.'
            ]
          },
          { t: 'example', title: 'Finding a domain and a range', question: 'Find the domain and range of (a) f(x) = √(6 − 2x) and (b) g(x) = (x + 1)/(x − 2).', steps: [
            '(a) The square root needs 6 − 2x ≥ 0, so 2x ≤ 6 and x ≤ 3. The domain is (−∞, 3].',
            '(a) As x runs down from 3, the value 6 − 2x runs from 0 up through every positive number, and so does its square root. The range is [0, ∞).',
            '(b) The only forbidden input makes the denominator zero: x = 2. The domain is every real number except 2, written x ≠ 2.',
            '(b) For the range, ask which outputs y are possible. Solve y = (x + 1)/(x − 2) for x: y(x − 2) = x + 1, so yx − x = 2y + 1 and x = (2y + 1)/(y − 1).',
            'That formula gives a valid x for every y except y = 1. And y = 1 really is impossible: it would need x + 1 = x − 2, that is 1 = −2. So the range is every real number except 1.'
          ], answer: 'f: domain (−∞, 3], range [0, ∞). g: domain x ≠ 2, range y ≠ 1.' },
          { t: 'p', text: '**Composition** chains functions together: feed the output of one into the next. A stone dropped in a pond makes a circular ripple whose radius grows as r(t) = 0.3t metres after t seconds. The area inside a circle of radius r is A(r) = πr². The area after t seconds is therefore A(r(t)) = π(0.3t)² = 0.09πt² square metres, so after 10 s the ripple encloses 9π ≈ 28.27 m².' },
          { t: 'box', kind: 'definition', title: 'Composite function', text: [
            'The **composite** f ∘ g is the function `(f ∘ g)(x) = f(g(x))`: apply g first, then f.',
            'Its domain is every x in the domain of g for which g(x) lies in the domain of f.',
            'Order matters: in general f(g(x)) ≠ g(f(x)).'
          ] },
          { t: 'p', text: 'A quick test of the order rule: with f(x) = x² and g(x) = x + 3, f(g(x)) = (x + 3)² = x² + 6x + 9, but g(f(x)) = x² + 3. Recognising a complicated function as a composite of simple ones is a skill you will use constantly: it is exactly what the chain rule (in the next part, Rules of differentiation) needs.' },
          { t: 'example', title: 'A composite whose domain hides a trap', question: 'Let f(x) = √x and g(x) = 5 − x². Find f(g(x)) and g(f(x)) with their domains.', steps: [
            'f(g(x)) = √(5 − x²). We need 5 − x² ≥ 0, so x² ≤ 5 and −√5 ≤ x ≤ √5, that is about −2.236 ≤ x ≤ 2.236.',
            'g(f(x)) = 5 − (√x)². It is tempting to simplify this to 5 − x and say the domain is all of ℝ.',
            'But the composite applies f first, and √x needs x ≥ 0. So g(f(x)) = 5 − x **only for x ≥ 0**; at x = −1 the composite is undefined even though 5 − x is not.',
            'Lesson: work out the domain from the chain of steps, before simplifying.'
          ], answer: 'f(g(x)) = √(5 − x²) on [−√5, √5]; g(f(x)) = 5 − x on [0, ∞).' },
          {
            t: 'code',
            title: 'Composition and why order matters',
            code: `import math

def r(t):
    return 0.3 * t           # ripple radius (m) after t seconds

def A(radius):
    return math.pi * radius**2   # area inside a circle (m²)

for t in [1, 5, 10]:
    print(f't = {t:2d} s: r = {r(t):.1f} m, A(r(t)) = {A(r(t)):7.3f} m²')

def f(x):
    return x**2

def g(x):
    return x + 3

for x in [0, 1, 2]:
    print(f'x = {x}: f(g(x)) = {f(g(x)):2d}, g(f(x)) = {g(f(x)):2d}')`,
            output: `t =  1 s: r = 0.3 m, A(r(t)) =   0.283 m²
t =  5 s: r = 1.5 m, A(r(t)) =   7.069 m²
t = 10 s: r = 3.0 m, A(r(t)) =  28.274 m²
x = 0: f(g(x)) =  9, g(f(x)) =  3
x = 1: f(g(x)) = 16, g(f(x)) =  4
x = 2: f(g(x)) = 25, g(f(x)) =  7`,
            explain: [
              '`A(r(t))` is composition written exactly as in maths: Python works out `r(t)` first and passes the result to `A`.',
              'At t = 10 the area is 28.274 m², which matches 0.09π × 10² = 9π, so the algebra for the composite was right.',
              'The second loop shows f(g(x)) = (x + 3)² and g(f(x)) = x² + 3 giving different numbers for every x tried: composition is not commutative.'
            ]
          },
          { t: 'p', text: 'An **inverse function** runs a function backwards. If f turns x into y, then f⁻¹ turns y back into x: `f⁻¹(y) = x exactly when f(x) = y`. For this to make sense each output must come from only one input, otherwise f⁻¹ would not know which input to return. Such a function is called **one-to-one**, and its graph passes the **horizontal line test**: no horizontal line meets it twice.' },
          { t: 'box', kind: 'rule', title: 'Finding and checking an inverse', text: [
            '1. Check f is one-to-one on its domain (restrict the domain if it is not).',
            '2. Write y = f(x) and solve for x in terms of y. That gives x = f⁻¹(y).',
            '3. The domain of f⁻¹ is the range of f, and the range of f⁻¹ is the domain of f.',
            '4. Check: f⁻¹(f(x)) = x and f(f⁻¹(y)) = y.',
            'The graph of f⁻¹ is the graph of f reflected in the line y = x, because reflecting swaps the coordinates of every point (a, b) to (b, a).'
          ] },
          { t: 'p', text: 'In the first worked example we solved y = (x + 1)/(x − 2) to get x = (2y + 1)/(y − 1): that **is** the inverse, g⁻¹(y) = (2y + 1)/(y − 1). The function x² on all of ℝ has no inverse (2 and −2 both give 4), but on the restricted domain [0, ∞) it is one-to-one and its inverse is √x. The same trick of restricting the domain gives the inverse trigonometric functions later.' },
          {
            t: 'code',
            title: 'Checking an inverse numerically',
            code: `def f(x):
    return (2*x + 3) / (x - 1)       # domain x ≠ 1

def f_inv(y):
    return (y + 3) / (y - 2)         # domain y ≠ 2

for x in [-4.0, 0.0, 0.5, 3.0, 11.0]:
    y = f(x)
    back = f_inv(y) + 0.0            # + 0.0 turns -0.0 into 0.0
    print(f'x = {x:5.1f}   y = f(x) = {y:7.3f}   f_inv(y) = {back:5.1f}')

for x in [1e2, 1e4, 1e6]:
    print(f'f({x:.0e}) = {f(x):.6f}')`,
            output: `x =  -4.0   y = f(x) =   1.000   f_inv(y) =  -4.0
x =   0.0   y = f(x) =  -3.000   f_inv(y) =   0.0
x =   0.5   y = f(x) =  -8.000   f_inv(y) =   0.5
x =   3.0   y = f(x) =   4.500   f_inv(y) =   3.0
x =  11.0   y = f(x) =   2.500   f_inv(y) =  11.0
f(1e+02) = 2.050505
f(1e+04) = 2.000500
f(1e+06) = 2.000005`,
            explain: [
              'The inverse came from solving y = (2x + 3)/(x − 1): y(x − 1) = 2x + 3, so x(y − 2) = y + 3 and x = (y + 3)/(y − 2).',
              'Every row returns the x we started with, so f⁻¹(f(x)) = x on the points tested. A numerical check like this catches most algebra slips.',
              'The last three lines show f(x) creeping towards 2 but never reaching it. That is why 2 is missing from the range of f and from the domain of f⁻¹. "Approaching but never reaching" is the idea of a limit, the subject of the next lesson.'
            ]
          },
          { t: 'check', q: 'Is f(x) = x² − 4x one-to-one on the domain x ≥ 2? If so, find f⁻¹ with its domain.', a: 'Complete the square: f(x) = (x − 2)² − 4. For x ≥ 2 the bracket x − 2 is never negative and grows as x grows, so f is one-to-one, with range [−4, ∞). Solve y = (x − 2)² − 4: x − 2 = √(y + 4), taking the positive root because x ≥ 2. So f⁻¹(x) = 2 + √(x + 4) on [−4, ∞). Check: f(5) = 5 and f⁻¹(5) = 2 + 3 = 5.' },
          { t: 'p', text: 'Calculus spends most of its time with a few **families** of functions, and you should know the shape of each by heart (the Learn tab topics Functions and graphs and Exponentials and logarithms revise them). **Polynomials** such as 3x⁴ − x + 7 are defined for every x; for large |x| the term with the highest power, the **leading term**, dominates. A ratio of two polynomials is a **rational function**, defined wherever the denominator is not zero.' },
          { t: 'p', text: '**Exponential functions** aˣ (with a > 0) have domain ℝ and range (0, ∞): they never reach zero. The most important base is e ≈ 2.71828. You will see in Standard derivatives, at the end of the next unit, why e is the natural choice: it is the one base for which the graph of aˣ has gradient exactly 1 where it crosses the y-axis. The **natural logarithm** ln x is the inverse of eˣ, so `ln(eˣ) = x` and `e^(ln x) = x`, with domain (0, ∞). The laws ln(ab) = ln a + ln b and ln(aʳ) = r ln a come straight from the laws of indices.' },
          { t: 'chart', chart: {
            title: 'eˣ and ln x are mirror images in y = x',
            xlabel: 'x',
            ylabel: 'y',
            series: [
              { kind: 'line', x: [-3, -2.938, -2.875, -2.812, -2.75, -2.688, -2.625, -2.562, -2.5, -2.438, -2.375, -2.312, -2.25, -2.188, -2.125, -2.062, -2, -1.938, -1.875, -1.812, -1.75, -1.688, -1.625, -1.562, -1.5, -1.438, -1.375, -1.312, -1.25, -1.188, -1.125, -1.062, -1, -0.9375, -0.875, -0.8125, -0.75, -0.6875, -0.625, -0.5625, -0.5, -0.4375, -0.375, -0.3125, -0.25, -0.1875, -0.125, -0.0625, 0, 0.0625, 0.125, 0.1875, 0.25, 0.3125, 0.375, 0.4375, 0.5, 0.5625, 0.625, 0.6875, 0.75, 0.8125, 0.875, 0.9375, 1, 1.062, 1.125, 1.188, 1.25, 1.312, 1.375, 1.438, 1.5, 1.562, 1.625, 1.688, 1.75, 1.812, 1.875, 1.938, 2], y: [0.04979, 0.053, 0.05642, 0.06005, 0.06393, 0.06805, 0.07244, 0.07711, 0.08208, 0.08738, 0.09301, 0.09901, 0.1054, 0.1122, 0.1194, 0.1271, 0.1353, 0.1441, 0.1534, 0.1632, 0.1738, 0.185, 0.1969, 0.2096, 0.2231, 0.2375, 0.2528, 0.2691, 0.2865, 0.305, 0.3247, 0.3456, 0.3679, 0.3916, 0.4169, 0.4437, 0.4724, 0.5028, 0.5353, 0.5698, 0.6065, 0.6456, 0.6873, 0.7316, 0.7788, 0.829, 0.8825, 0.9394, 1, 1.064, 1.133, 1.206, 1.284, 1.367, 1.455, 1.549, 1.649, 1.755, 1.868, 1.989, 2.117, 2.254, 2.399, 2.554, 2.718, 2.894, 3.08, 3.279, 3.49, 3.715, 3.955, 4.21, 4.482, 4.771, 5.078, 5.406, 5.755, 6.126, 6.521, 6.941, 7.389], label: 'y = eˣ' },
              { kind: 'line', x: [0.05, 0.1234, 0.1968, 0.2702, 0.3436, 0.4169, 0.4903, 0.5637, 0.6371, 0.7105, 0.7839, 0.8573, 0.9307, 1.004, 1.077, 1.151, 1.224, 1.298, 1.371, 1.444, 1.518, 1.591, 1.665, 1.738, 1.811, 1.885, 1.958, 2.032, 2.105, 2.178, 2.252, 2.325, 2.398, 2.472, 2.545, 2.619, 2.692, 2.765, 2.839, 2.912, 2.986, 3.059, 3.132, 3.206, 3.279, 3.353, 3.426, 3.499, 3.573, 3.646, 3.72, 3.793, 3.866, 3.94, 4.013, 4.086, 4.16, 4.233, 4.307, 4.38, 4.453, 4.527, 4.6, 4.674, 4.747, 4.82, 4.894, 4.967, 5.041, 5.114, 5.187, 5.261, 5.334, 5.407, 5.481, 5.554, 5.628, 5.701, 5.774, 5.848, 5.921, 5.995, 6.068, 6.141, 6.215, 6.288, 6.362, 6.435, 6.508, 6.582, 6.655, 6.728, 6.802, 6.875, 6.949, 7.022, 7.095, 7.169, 7.242, 7.316, 7.389], y: [-2.996, -2.092, -1.626, -1.309, -1.068, -0.8748, -0.7127, -0.5732, -0.4508, -0.3418, -0.2435, -0.154, -0.07184, 0.004062, 0.07461, 0.1405, 0.2023, 0.2605, 0.3156, 0.3677, 0.4173, 0.4645, 0.5096, 0.5527, 0.5941, 0.6338, 0.672, 0.7088, 0.7443, 0.7785, 0.8117, 0.8438, 0.8748, 0.905, 0.9342, 0.9627, 0.9903, 1.017, 1.043, 1.069, 1.094, 1.118, 1.142, 1.165, 1.188, 1.21, 1.231, 1.253, 1.273, 1.294, 1.314, 1.333, 1.352, 1.371, 1.39, 1.408, 1.425, 1.443, 1.46, 1.477, 1.494, 1.51, 1.526, 1.542, 1.558, 1.573, 1.588, 1.603, 1.618, 1.632, 1.646, 1.66, 1.674, 1.688, 1.701, 1.715, 1.728, 1.741, 1.753, 1.766, 1.779, 1.791, 1.803, 1.815, 1.827, 1.839, 1.85, 1.862, 1.873, 1.884, 1.895, 1.906, 1.917, 1.928, 1.939, 1.949, 1.959, 1.97, 1.98, 1.99, 2], label: 'y = ln x' },
              { kind: 'line', x: [-3, 7.4], y: [-3, 7.4], label: 'y = x', dashed: true }
            ],
            marks: [{ x: 0, y: 1, label: '(0, 1) on eˣ' }, { x: 1, y: 0, label: '(1, 0) on ln x' }, { x: 1, y: 2.718, label: '(1, e)' }, { x: 2.718, y: 1, label: '(e, 1)' }]
          } },
          { t: 'p', text: '**Trigonometric functions** in calculus always use **radians**. An angle of x radians cuts off an arc of length x on a circle of radius 1, so a full turn is 2π radians and 180° = π radians; one radian is about 57.3°. sin x and cos x have domain ℝ, range [−1, 1] and period 2π. tan x = sin x / cos x is undefined where cos x = 0, at x = π/2 + kπ for every whole number k. The reason for radians will appear in the next lesson: only in radians is sin x ≈ x for small x, and that makes the derivative of sin x exactly cos x.' },
          {
            t: 'code',
            title: 'The families side by side, and radians in Python',
            code: `import math
from bedrock import plot, show

print(' x      x³                2ˣ    ln x')
for x in [1, 5, 10, 20, 50]:
    print(f'{x:2d} {x**3:7d} {2**x:17d} {math.log(x):7.3f}')

print(f'sin(30)              = {math.sin(30):.4f}  (30 radians!)')
print(f'sin(30°) = sin(π/6)  = {math.sin(math.pi / 6):.4f}')

xs = [-2 * math.pi + i * math.pi / 30 for i in range(121)]
plot(xs, [math.sin(x) for x in xs], label='sin x')
plot(xs, [math.cos(x) for x in xs], label='cos x')
show(title='sin and cos: period 2π, range [−1, 1]',
     xlabel='x (radians)', ylabel='y')`,
            output: ` x      x³                2ˣ    ln x
 1       1                 2   0.000
 5     125                32   1.609
10    1000              1024   2.303
20    8000           1048576   2.996
50  125000  1125899906842624   3.912
sin(30)              = -0.9880  (30 radians!)
sin(30°) = sin(π/6)  = 0.5000`,
            explain: [
              'At x = 50 the cube is 125 000 but 2⁵⁰ is over a thousand million million, while ln 50 is under 4. Exponentials eventually beat every power, and logarithms grow more slowly than every power. We make this precise with limits at infinity in the next lesson.',
              'Python, like every scientific language, measures angles in radians. `math.sin(30)` is the sine of 30 radians (about 1719°), which is why it is negative. For 30° convert first: π/6 radians, or `math.radians(30)`.',
              'The graph shows sin and cos are the same wave shifted by π/2. Notice that sin x is steepest where it crosses zero at x = 0, and there cos x = 1. That is not a coincidence, as you will prove in Standard derivatives.'
            ]
          },
          { t: 'note', text: 'Three notational traps. (1) f⁻¹(x) means the inverse function, **not** 1/f(x); for the reciprocal write (f(x))⁻¹. (2) sin²x means (sin x)², but sin⁻¹x means the inverse sine, not 1/sin x. (3) ln x without brackets means ln of x only: ln x + 1 is (ln x) + 1, not ln(x + 1). When in doubt, add brackets.' },
          { t: 'p', text: 'Where this leads: almost every function you will meet is built from these families by adding, multiplying, dividing, composing and inverting. The rules of differentiation in the next part mirror exactly those operations: a sum rule, product and quotient rules, the chain rule for composites and a rule for inverses.' }
        ],
        practice: [
          {
            q: 'Find the domain and range of f(x) = 1/(x² − 9).',
            a: 'Domain: the denominator is zero when x = ±3, so the domain is every real x except 3 and −3. Range: u = x² − 9 takes every value in [−9, ∞) except 0 (it cannot be 0 on the domain). For u in [−9, 0), 1/u runs over (−∞, −1/9]; for u > 0, 1/u runs over (0, ∞). So the range is (−∞, −1/9] together with (0, ∞). Note that values between −1/9 and 0, and 0 itself, never occur.'
          },
          {
            q: 'Let f(x) = 2x + 1 and g(x) = x² − 3. Find f(g(x)) and g(f(x)). Is there any x for which they are equal?',
            a: 'f(g(x)) = 2(x² − 3) + 1 = 2x² − 5. g(f(x)) = (2x + 1)² − 3 = 4x² + 4x − 2. Setting them equal: 2x² − 5 = 4x² + 4x − 2, so 2x² + 4x + 3 = 0. The discriminant is 4² − 4 × 2 × 3 = 16 − 24 = −8 < 0, so there are no real solutions: the two composites are never equal.'
          },
          {
            q: 'Find the inverse of f(x) = (3x − 1)/(x + 2), stating its domain, and check your answer at x = 0.',
            a: 'Write y = (3x − 1)/(x + 2). Then y(x + 2) = 3x − 1, so yx − 3x = −1 − 2y and x(y − 3) = −(1 + 2y), giving x = (2y + 1)/(3 − y). So f⁻¹(x) = (2x + 1)/(3 − x), with domain x ≠ 3 (which is the range of f, since y = 3 would need −1 = 6). Check: f(0) = −1/2 and f⁻¹(−1/2) = 0/3.5 = 0 ✓.'
          },
          {
            q: 'Solve (a) e^(2x) = 7 and (b) ln x + ln(x − 3) = ln 10.',
            a: '(a) Take natural logs: 2x = ln 7, so x = ln 7 ÷ 2 ≈ 1.9459 ÷ 2 ≈ 0.9730. (b) The domain needs x > 0 and x > 3, so x > 3. Using ln a + ln b = ln(ab): ln(x(x − 3)) = ln 10, and since ln is one-to-one, x² − 3x = 10. So x² − 3x − 10 = 0, (x − 5)(x + 2) = 0, and x = 5 or x = −2. Only x = 5 is in the domain, so x = 5.'
          }
        ],
        exercises: [
          {
            task: 'Let f(x) = x² + 1 and g(x) = 3x − 2. Complete `compose(outer, inner)` so that it returns the function x ↦ outer(inner(x)). Then, for x = −1, 0 and 2, print one line each exactly like `x = -1: f(g(x)) = 26, g(f(x)) = 4`.',
            starter: `def f(x):
    return x**2 + 1

def g(x):
    return 3*x - 2

def compose(outer, inner):
    def both(x):
        return 0          # change this line
    return both

fg = compose(f, g)
gf = compose(g, f)
for x in [-1, 0, 2]:
    print(f'x = {x}: f(g(x)) = {fg(x)}, g(f(x)) = {gf(x)}')`,
            hint: 'Inside `both`, apply `inner` to x first and then `outer` to the result: `return outer(inner(x))`.',
            solution: `def f(x):
    return x**2 + 1

def g(x):
    return 3*x - 2

def compose(outer, inner):
    def both(x):
        return outer(inner(x))
    return both

fg = compose(f, g)
gf = compose(g, f)
for x in [-1, 0, 2]:
    print(f'x = {x}: f(g(x)) = {fg(x)}, g(f(x)) = {gf(x)}')`,
            output: `x = -1: f(g(x)) = 26, g(f(x)) = 4
x = 0: f(g(x)) = 5, g(f(x)) = 1
x = 2: f(g(x)) = 17, g(f(x)) = 13`
          },
          {
            task: 'The ball dropped from 45 m has height h(t) = 45 − 4.9t². On the domain [0, 3.03] this is one-to-one, so it has an inverse t(h) giving the time at which the ball is at height h. Solve for t by hand, code it in `time_at`, and print, for heights 40, 20 and 0, lines exactly like `height 40 m at t = 1.010 s` (3 decimal places).',
            starter: `import math

def time_at(height):
    return 0.0        # replace with the inverse of h(t) = 45 - 4.9 t²

for height in [40, 20, 0]:
    print(f'height {height} m at t = {time_at(height):.3f} s')`,
            hint: 'From height = 45 − 4.9t² you get t² = (45 − height) / 4.9. Take the positive square root, because t ≥ 0.',
            solution: `import math

def time_at(height):
    return math.sqrt((45 - height) / 4.9)

for height in [40, 20, 0]:
    print(f'height {height} m at t = {time_at(height):.3f} s')`,
            output: `height 40 m at t = 1.010 s
height 20 m at t = 2.259 s
height 0 m at t = 3.030 s`
          },
          {
            task: 'Let f(x) = e^(2x) + 1. Its inverse is f⁻¹(y) = ½ ln(y − 1), for y > 1. Code `f_inv`, then for x = −1, 0, 0.5 and 2 print lines exactly like `x = 0.5: f(x) = 3.7183, f_inv(f(x)) = 0.5000` (4 decimal places) to confirm that f⁻¹ undoes f.',
            starter: `import math

def f(x):
    return math.exp(2 * x) + 1

def f_inv(y):
    return y          # replace with the inverse

for x in [-1, 0, 0.5, 2]:
    y = f(x)
    print(f'x = {x}: f(x) = {y:.4f}, f_inv(f(x)) = {f_inv(y):.4f}')`,
            hint: 'Undo the steps of f in reverse order: subtract 1, take the natural log with `math.log`, then halve.',
            solution: `import math

def f(x):
    return math.exp(2 * x) + 1

def f_inv(y):
    return 0.5 * math.log(y - 1)

for x in [-1, 0, 0.5, 2]:
    y = f(x)
    print(f'x = {x}: f(x) = {y:.4f}, f_inv(f(x)) = {f_inv(y):.4f}')`,
            output: `x = -1: f(x) = 1.1353, f_inv(f(x)) = -1.0000
x = 0: f(x) = 2.0000, f_inv(f(x)) = 0.0000
x = 0.5: f(x) = 3.7183, f_inv(f(x)) = 0.5000
x = 2: f(x) = 55.5982, f_inv(f(x)) = 2.0000`
          }
        ]
      },
      {
        id: 'calc-limits',
        title: 'Limits',
        summary: 'Find limits from tables, graphs and the limit laws; handle one-sided limits, limits at infinity and 0/0 forms; and prove that sin x / x → 1.',
        blocks: [
          { t: 'p', text: 'Here is the problem that forces limits on us. The speed of a falling ball at one instant should be "distance travelled ÷ time taken", but in an instant it travels no distance and takes no time, and 0 ÷ 0 means nothing. What we can do is look at shorter and shorter time intervals and ask what the average speeds are **heading towards**. A limit makes "heading towards" precise. Every derivative in this course is a limit of exactly this 0/0 kind.' },
          { t: 'p', text: 'Begin with a function that has a gap. Let `f(x) = (x² − 1)/(x − 1)`. At x = 1 it gives 0/0, so f(1) does not exist. But we can still ask what happens **near** 1. Try x = 0.9, 0.99, 0.999: f gives 1.9, 1.99, 1.999. From the other side, x = 1.1, 1.01, 1.001 give 2.1, 2.01, 2.001. The outputs close in on 2 from both sides.' },
          {
            t: 'code',
            title: 'Closing in on x = 1 from both sides',
            code: `def f(x):
    return (x*x - 1) / (x - 1)

for x in [0.9, 0.99, 0.999, 1.001, 1.01, 1.1]:
    print(f'x = {x:<6} f(x) = {f(x):.6f}')

try:
    f(1)
except ZeroDivisionError:
    print('f(1): division by zero, f is not defined at 1')`,
            output: `x = 0.9    f(x) = 1.900000
x = 0.99   f(x) = 1.990000
x = 0.999  f(x) = 1.999000
x = 1.001  f(x) = 2.001000
x = 1.01   f(x) = 2.010000
x = 1.1    f(x) = 2.100000
f(1): division by zero, f is not defined at 1`,
            explain: [
              'Each row moves x closer to 1, first from below and then from above, and f(x) moves closer to 2. That pattern is the numerical evidence for lim x→1 f(x) = 2.',
              '`f(1)` itself fails: the limit describes what happens near x = 1, never at x = 1. A limit can exist where the function does not.',
              'Python prints 1.999000 and 2.001000 even though the stored values are 1.99899999999997 and 2.00099999999992: the subtraction x − 1 loses digits when x is close to 1. Keep that in mind: it matters a great deal when we compute rates of change in the next unit.'
            ]
          },
          { t: 'p', text: 'Algebra explains the table. For x ≠ 1 we may cancel the common factor: `(x² − 1)/(x − 1) = (x − 1)(x + 1)/(x − 1) = x + 1`. So the graph of f is the line y = x + 1 with a single point punched out at (1, 2). As x approaches 1, the height approaches 2, whatever happens at the hole.' },
          { t: 'chart', chart: {
            title: 'f(x) = (x² − 1)/(x − 1): a line with a hole',
            xlabel: 'x',
            ylabel: 'f(x)',
            series: [
              { kind: 'line', x: [-1, -0.96, -0.92, -0.88, -0.84, -0.8, -0.76, -0.72, -0.68, -0.64, -0.6, -0.56, -0.52, -0.48, -0.44, -0.4, -0.36, -0.32, -0.28, -0.24, -0.2, -0.16, -0.12, -0.08, -0.04, 0, 0.04, 0.08, 0.12, 0.16, 0.2, 0.24, 0.28, 0.32, 0.36, 0.4, 0.44, 0.48, 0.52, 0.56, 0.6, 0.64, 0.68, 0.72, 0.76, 0.8, 0.84, 0.88, 0.92, 0.96], y: [0, 0.04, 0.08, 0.12, 0.16, 0.2, 0.24, 0.28, 0.32, 0.36, 0.4, 0.44, 0.48, 0.52, 0.56, 0.6, 0.64, 0.68, 0.72, 0.76, 0.8, 0.84, 0.88, 0.92, 0.96, 1, 1.04, 1.08, 1.12, 1.16, 1.2, 1.24, 1.28, 1.32, 1.36, 1.4, 1.44, 1.48, 1.52, 1.56, 1.6, 1.64, 1.68, 1.72, 1.76, 1.8, 1.84, 1.88, 1.92, 1.96], label: 'f(x) for x < 1' },
              { kind: 'line', x: [1.04, 1.08, 1.12, 1.16, 1.2, 1.24, 1.28, 1.32, 1.36, 1.4, 1.44, 1.48, 1.52, 1.56, 1.6, 1.64, 1.68, 1.72, 1.76, 1.8, 1.84, 1.88, 1.92, 1.96, 2, 2.04, 2.08, 2.12, 2.16, 2.2, 2.24, 2.28, 2.32, 2.36, 2.4, 2.44, 2.48, 2.52, 2.56, 2.6, 2.64, 2.68, 2.72, 2.76, 2.8, 2.84, 2.88, 2.92, 2.96, 3], y: [2.04, 2.08, 2.12, 2.16, 2.2, 2.24, 2.28, 2.32, 2.36, 2.4, 2.44, 2.48, 2.52, 2.56, 2.6, 2.64, 2.68, 2.72, 2.76, 2.8, 2.84, 2.88, 2.92, 2.96, 3, 3.04, 3.08, 3.12, 3.16, 3.2, 3.24, 3.28, 3.32, 3.36, 3.4, 3.44, 3.48, 3.52, 3.56, 3.6, 3.64, 3.68, 3.72, 3.76, 3.8, 3.84, 3.88, 3.92, 3.96, 4], label: 'f(x) for x > 1' }
            ],
            marks: [{ x: 1, y: 2, label: 'hole at (1, 2): f(1) undefined, limit 2' }]
          } },
          { t: 'box', kind: 'definition', title: 'Limit (informal)', text: [
            'We write `lim x→a f(x) = L`, or f(x) → L as x → a, if f(x) can be made **as close to L as we like** by taking x **close enough to a, but not equal to a**.',
            'The value f(a), and whether it exists at all, plays no part in the limit.',
            'The next lesson turns "as close as we like" and "close enough" into a precise test with ε and δ.'
          ] },
          { t: 'box', kind: 'rule', title: 'Limit laws', text: [
            'Suppose lim x→a f(x) = L and lim x→a g(x) = M. Then as x → a:',
            'f(x) + g(x) → L + M,  f(x) − g(x) → L − M,  c f(x) → cL for a constant c,  f(x)g(x) → LM.',
            'f(x)/g(x) → L/M, provided M ≠ 0.',
            '(f(x))ⁿ → Lⁿ for whole numbers n, and ⁿ√f(x) → ⁿ√L (with L > 0 if n is even).',
            'Together with lim x→a c = c and lim x→a x = a, these give **direct substitution**: for a polynomial or rational function p, lim x→a p(x) = p(a) whenever p(a) is defined.'
          ] },
          { t: 'p', text: 'Direct substitution is the first thing to try. For example `lim x→2 (3x² − x + 4)/(x + 1) = (12 − 2 + 4)/3 = 14/3`, because the denominator is 3, not 0. The interesting cases are the ones where substitution gives **0/0**. That form is called **indeterminate**: it tells you nothing yet. The limit could be any number, or not exist. It is a signal to do algebra that removes the factor causing both zeros: factorise and cancel, multiply by a conjugate to clear a square root, or combine fractions.' },
          { t: 'example', title: 'Two 0/0 limits', question: 'Find (a) lim x→3 (x² − 9)/(x² − 2x − 3) and (b) lim x→4 (√x − 2)/(x − 4).', steps: [
            '(a) Substitution gives (9 − 9)/(9 − 6 − 3) = 0/0, so factorise: x² − 9 = (x − 3)(x + 3) and x² − 2x − 3 = (x − 3)(x + 1).',
            '(a) For x ≠ 3 cancel (x − 3): the expression equals (x + 3)/(x + 1), which is continuous at 3. Substitute: 6/4 = 3/2.',
            '(b) Substitution gives 0/0 again. Multiply top and bottom by the conjugate √x + 2: the top becomes (√x)² − 2² = x − 4.',
            '(b) So for x ≠ 4 the expression equals (x − 4)/((x − 4)(√x + 2)) = 1/(√x + 2), and substituting x = 4 gives 1/(2 + 2) = 1/4.'
          ], answer: '(a) 3/2 (b) 1/4' },
          { t: 'p', text: '**One-sided limits.** Sometimes a function heads to different places from the two sides. Take g(x) = |x|/x: for x > 0 it equals 1 and for x < 0 it equals −1. We write `lim x→0⁺ g(x) = 1` (x approaches from above, the right) and `lim x→0⁻ g(x) = −1` (from below, the left). The two-sided limit lim x→a f(x) exists **exactly when** both one-sided limits exist and are equal. Here they differ, so lim x→0 |x|/x does not exist.' },
          { t: 'p', text: '**Infinite limits.** As x → 0⁺, 1/x grows without bound; as x → 0⁻ it falls without bound. We write lim x→0⁺ 1/x = ∞ and lim x→0⁻ 1/x = −∞. This notation does not mean the limit is a number called ∞; it describes **how** the limit fails to exist. The line x = 0 is a **vertical asymptote**. By contrast 1/x² → ∞ from both sides, so we write lim x→0 1/x² = ∞.' },
          { t: 'p', text: '**Limits at infinity** ask what f(x) does as x grows without bound. If `lim x→∞ f(x) = L`, the line y = L is a **horizontal asymptote**. For a rational function, divide top and bottom by the highest power of x in the denominator. For example, `(3x² + 1)/(2x² − 5x) = (3 + 1/x²)/(2 − 5/x)`, and since 1/x → 0 and 1/x² → 0, the limit is 3/2. The degrees decide: equal degrees give the ratio of leading coefficients, a lower degree on top gives 0, and a higher degree on top gives no finite limit.' },
          { t: 'example', title: 'All the asymptotes of a rational function', question: 'Find the asymptotes of y = (2x + 1)/(x − 3) and say what happens on each side of x = 3.', steps: [
            'Vertical: the denominator is zero at x = 3 while the top is 2 × 3 + 1 = 7 ≠ 0, so the values blow up there.',
            'Signs: just right of 3, x − 3 is small and positive, so y ≈ 7 ÷ (small positive) → +∞. Just left of 3, x − 3 is small and negative, so y → −∞.',
            'Horizontal: divide top and bottom by x: (2 + 1/x)/(1 − 3/x) → 2/1 = 2 as x → ±∞.',
            'A neat check: 2x + 1 = 2(x − 3) + 7, so y = 2 + 7/(x − 3). The 7/(x − 3) term explains both asymptotes at once.',
            'The graph crosses the x-axis where 2x + 1 = 0, at x = −½.'
          ], answer: 'Vertical asymptote x = 3 (y → −∞ from the left, +∞ from the right); horizontal asymptote y = 2.' },
          { t: 'chart', chart: {
            title: 'y = (2x + 1)/(x − 3) and its asymptotes',
            xlabel: 'x',
            ylabel: 'y',
            series: [
              { kind: 'line', x: [-9, -8.856, -8.713, -8.569, -8.425, -8.281, -8.137, -7.994, -7.85, -7.706, -7.562, -7.419, -7.275, -7.131, -6.987, -6.844, -6.7, -6.556, -6.412, -6.269, -6.125, -5.981, -5.838, -5.694, -5.55, -5.406, -5.263, -5.119, -4.975, -4.831, -4.688, -4.544, -4.4, -4.256, -4.112, -3.969, -3.825, -3.681, -3.537, -3.394, -3.25, -3.106, -2.963, -2.819, -2.675, -2.531, -2.388, -2.244, -2.1, -1.956, -1.812, -1.669, -1.525, -1.381, -1.237, -1.094, -0.95, -0.8063, -0.6625, -0.5188, -0.375, -0.2312, -0.0875, 0.05625, 0.2, 0.3438, 0.4875, 0.6312, 0.775, 0.9187, 1.062, 1.206, 1.35, 1.494, 1.637, 1.781, 1.925, 2.069, 2.213, 2.356, 2.5], y: [1.417, 1.41, 1.402, 1.395, 1.387, 1.38, 1.371, 1.363, 1.355, 1.346, 1.337, 1.328, 1.319, 1.309, 1.299, 1.289, 1.278, 1.267, 1.256, 1.245, 1.233, 1.221, 1.208, 1.195, 1.181, 1.167, 1.153, 1.138, 1.122, 1.106, 1.089, 1.072, 1.054, 1.035, 1.016, 0.9955, 0.9744, 0.9523, 0.9293, 0.9052, 0.88, 0.8536, 0.826, 0.797, 0.7665, 0.7345, 0.7007, 0.6651, 0.6275, 0.5876, 0.5455, 0.5007, 0.453, 0.4023, 0.3481, 0.2901, 0.2278, 0.1609, 0.08874, 0.01066, -0.07407, -0.1663, -0.2672, -0.3779, -0.5, -0.6353, -0.7861, -0.9551, -1.146, -1.363, -1.613, -1.902, -2.242, -2.647, -3.138, -3.744, -4.512, -5.517, -6.889, -8.874, -12], label: 'left branch' },
              { kind: 'line', x: [3.5, 3.644, 3.788, 3.931, 4.075, 4.219, 4.362, 4.506, 4.65, 4.794, 4.938, 5.081, 5.225, 5.369, 5.513, 5.656, 5.8, 5.944, 6.088, 6.231, 6.375, 6.519, 6.662, 6.806, 6.95, 7.094, 7.237, 7.381, 7.525, 7.669, 7.812, 7.956, 8.1, 8.244, 8.387, 8.531, 8.675, 8.819, 8.963, 9.106, 9.25, 9.394, 9.537, 9.681, 9.825, 9.969, 10.11, 10.26, 10.4, 10.54, 10.69, 10.83, 10.97, 11.12, 11.26, 11.41, 11.55, 11.69, 11.84, 11.98, 12.12, 12.27, 12.41, 12.56, 12.7, 12.84, 12.99, 13.13, 13.28, 13.42, 13.56, 13.71, 13.85, 13.99, 14.14, 14.28, 14.43, 14.57, 14.71, 14.86, 15], y: [16, 12.87, 10.89, 9.517, 8.512, 7.744, 7.138, 6.647, 6.242, 5.902, 5.613, 5.363, 5.146, 4.955, 4.786, 4.635, 4.5, 4.378, 4.267, 4.166, 4.074, 3.989, 3.911, 3.839, 3.772, 3.71, 3.652, 3.598, 3.547, 3.499, 3.455, 3.412, 3.373, 3.335, 3.299, 3.266, 3.233, 3.203, 3.174, 3.146, 3.12, 3.095, 3.071, 3.048, 3.026, 3.004, 2.984, 2.965, 2.946, 2.928, 2.911, 2.894, 2.878, 2.862, 2.847, 2.833, 2.819, 2.805, 2.792, 2.779, 2.767, 2.755, 2.744, 2.733, 2.722, 2.711, 2.701, 2.691, 2.681, 2.672, 2.663, 2.654, 2.645, 2.637, 2.629, 2.62, 2.613, 2.605, 2.598, 2.59, 2.583], label: 'right branch' },
              { kind: 'line', x: [3, 3], y: [-14, 18], label: 'x = 3', dashed: true },
              { kind: 'line', x: [-9, 15], y: [2, 2], label: 'y = 2', dashed: true }
            ],
            marks: [{ x: -0.5, y: 0, label: '(−½, 0)' }]
          } },
          { t: 'p', text: 'Exponentials and logarithms have their own limits at infinity. e^(−x) → 0 as x → ∞, and exponentials beat powers: x¹⁰⁰e^(−x) → 0, however large the power. Logarithms lose to powers: (ln x)/x → 0. And one limit at infinity defines the number e itself: `(1 + 1/n)ⁿ → e ≈ 2.71828` as n → ∞. You will meet that limit again when we differentiate eˣ.' },
          { t: 'box', kind: 'theorem', title: 'The squeeze theorem', text: [
            'If g(x) ≤ f(x) ≤ h(x) for all x near a (except perhaps at a), and lim x→a g(x) = lim x→a h(x) = L, then lim x→a f(x) = L too.',
            'Why: f is trapped between two functions that are both forced towards L, so it has nowhere else to go.',
            'Example: −x² ≤ x² sin(1/x) ≤ x², and both bounds → 0, so x² sin(1/x) → 0 as x → 0 even though sin(1/x) itself wobbles wildly.'
          ] },
          { t: 'p', text: 'Now the most important trigonometric limit. Numerically, sin(0.1)/0.1 ≈ 0.99833 and sin(0.001)/0.001 ≈ 0.9999998: it looks as if `sin x / x → 1` as x → 0. Here is a proof, and it shows exactly why radians are needed.' },
          { t: 'box', kind: 'theorem', title: 'lim x→0 sin x / x = 1 (x in radians)', text: [
            'Take 0 < x < π/2 and a circle of radius 1 with centre O. Mark A = (1, 0), P = (cos x, sin x) on the circle, and T = (1, tan x) where the line OP meets the tangent at A.',
            'Three nested regions: triangle OAP has area ½ × 1 × sin x; the sector OAP has area ½x (a sector of angle x radians in a unit circle has area x/2); triangle OAT has area ½ tan x.',
            'Each region contains the one before, so sin x < x < tan x. Divide through by sin x (positive): 1 < x / sin x < 1/cos x. Take reciprocals, which reverses the inequalities: cos x < sin x / x < 1.',
            'As x → 0⁺, cos x → 1, so the squeeze theorem gives sin x / x → 1. And sin(−x)/(−x) = sin x / x, so the limit from the left is the same.'
          ] },
          { t: 'chart', chart: {
            title: 'cos x ≤ sin x / x ≤ 1 squeezes sin x / x to 1',
            xlabel: 'x (radians)',
            ylabel: 'y',
            series: [
              { kind: 'line', x: [-1.481, -1.444, -1.406, -1.369, -1.331, -1.294, -1.256, -1.219, -1.181, -1.144, -1.106, -1.069, -1.031, -0.9938, -0.9563, -0.9187, -0.8812, -0.8438, -0.8063, -0.7688, -0.7312, -0.6937, -0.6562, -0.6188, -0.5813, -0.5437, -0.5062, -0.4688, -0.4312, -0.3938, -0.3562, -0.3188, -0.2812, -0.2437, -0.2063, -0.1687, -0.1313, -0.09375, -0.05625, -0.01875, 0.01875, 0.05625, 0.09375, 0.1313, 0.1687, 0.2063, 0.2437, 0.2812, 0.3188, 0.3562, 0.3938, 0.4312, 0.4688, 0.5063, 0.5438, 0.5812, 0.6187, 0.6562, 0.6938, 0.7313, 0.7687, 0.8062, 0.8438, 0.8813, 0.9188, 0.9562, 0.9937, 1.031, 1.069, 1.106, 1.144, 1.181, 1.219, 1.256, 1.294, 1.331, 1.369, 1.406, 1.444, 1.481], y: [1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1], label: 'y = 1', dashed: true },
              { kind: 'line', x: [-1.481, -1.444, -1.406, -1.369, -1.331, -1.294, -1.256, -1.219, -1.181, -1.144, -1.106, -1.069, -1.031, -0.9938, -0.9563, -0.9187, -0.8812, -0.8438, -0.8063, -0.7688, -0.7312, -0.6937, -0.6562, -0.6188, -0.5813, -0.5437, -0.5062, -0.4688, -0.4312, -0.3938, -0.3562, -0.3188, -0.2812, -0.2437, -0.2063, -0.1687, -0.1313, -0.09375, -0.05625, -0.01875, 0.01875, 0.05625, 0.09375, 0.1313, 0.1687, 0.2063, 0.2437, 0.2812, 0.3188, 0.3562, 0.3938, 0.4312, 0.4688, 0.5063, 0.5438, 0.5812, 0.6187, 0.6562, 0.6938, 0.7313, 0.7687, 0.8062, 0.8438, 0.8813, 0.9188, 0.9562, 0.9937, 1.031, 1.069, 1.106, 1.144, 1.181, 1.219, 1.256, 1.294, 1.331, 1.369, 1.406, 1.444, 1.481], y: [0.6724, 0.6871, 0.7015, 0.7157, 0.7297, 0.7435, 0.757, 0.7702, 0.7831, 0.7958, 0.8082, 0.8202, 0.8319, 0.8433, 0.8544, 0.8651, 0.8755, 0.8855, 0.8951, 0.9044, 0.9132, 0.9217, 0.9298, 0.9374, 0.9446, 0.9514, 0.9578, 0.9638, 0.9693, 0.9744, 0.979, 0.9832, 0.9869, 0.9901, 0.9929, 0.9953, 0.9971, 0.9985, 0.9995, 0.9999, 0.9999, 0.9995, 0.9985, 0.9971, 0.9953, 0.9929, 0.9901, 0.9869, 0.9832, 0.979, 0.9744, 0.9693, 0.9638, 0.9578, 0.9514, 0.9446, 0.9374, 0.9298, 0.9217, 0.9132, 0.9044, 0.8951, 0.8855, 0.8755, 0.8651, 0.8544, 0.8433, 0.8319, 0.8202, 0.8082, 0.7958, 0.7831, 0.7702, 0.757, 0.7435, 0.7297, 0.7157, 0.7015, 0.6871, 0.6724], label: 'y = sin x / x' },
              { kind: 'line', x: [-1.481, -1.444, -1.406, -1.369, -1.331, -1.294, -1.256, -1.219, -1.181, -1.144, -1.106, -1.069, -1.031, -0.9938, -0.9563, -0.9187, -0.8812, -0.8438, -0.8063, -0.7688, -0.7312, -0.6937, -0.6562, -0.6188, -0.5813, -0.5437, -0.5062, -0.4688, -0.4312, -0.3938, -0.3562, -0.3188, -0.2812, -0.2437, -0.2063, -0.1687, -0.1313, -0.09375, -0.05625, -0.01875, 0.01875, 0.05625, 0.09375, 0.1313, 0.1687, 0.2063, 0.2437, 0.2812, 0.3188, 0.3562, 0.3938, 0.4312, 0.4688, 0.5063, 0.5438, 0.5812, 0.6187, 0.6562, 0.6938, 0.7313, 0.7687, 0.8062, 0.8438, 0.8813, 0.9188, 0.9562, 0.9937, 1.031, 1.069, 1.106, 1.144, 1.181, 1.219, 1.256, 1.294, 1.331, 1.369, 1.406, 1.444, 1.481], y: [0.08943, 0.1267, 0.1638, 0.2007, 0.2373, 0.2735, 0.3094, 0.3448, 0.3798, 0.4142, 0.448, 0.4812, 0.5137, 0.5456, 0.5766, 0.6068, 0.6362, 0.6647, 0.6922, 0.7188, 0.7443, 0.7689, 0.7923, 0.8146, 0.8358, 0.8558, 0.8746, 0.8921, 0.9084, 0.9235, 0.9372, 0.9496, 0.9607, 0.9704, 0.9788, 0.9858, 0.9914, 0.9956, 0.9984, 0.9998, 0.9998, 0.9984, 0.9956, 0.9914, 0.9858, 0.9788, 0.9704, 0.9607, 0.9496, 0.9372, 0.9235, 0.9084, 0.8921, 0.8746, 0.8558, 0.8358, 0.8146, 0.7923, 0.7689, 0.7443, 0.7188, 0.6922, 0.6647, 0.6362, 0.6068, 0.5766, 0.5456, 0.5137, 0.4812, 0.448, 0.4142, 0.3798, 0.3448, 0.3094, 0.2735, 0.2373, 0.2007, 0.1638, 0.1267, 0.08943], label: 'y = cos x', dashed: true }
            ],
            marks: [{ x: 0, y: 1, label: 'limit 1 at x = 0' }]
          } },
          { t: 'p', text: 'The sector area ½x is where radians enter. In degrees the area of a sector of x° is πx/360, and the same argument gives `sin(x°)/x → π/180 ≈ 0.01745`. Calculus in degrees would be littered with factors of π/180. In radians the constant is exactly 1.' },
          { t: 'example', title: 'Limits built from sin x / x', question: 'Find (a) lim x→0 sin(3x)/x and (b) lim x→0 (1 − cos x)/x.', steps: [
            '(a) Write sin(3x)/x = 3 × sin(3x)/(3x). As x → 0, u = 3x → 0 too, so sin u / u → 1 and the limit is 3 × 1 = 3.',
            '(b) Multiply top and bottom by 1 + cos x: (1 − cos x)(1 + cos x) = 1 − cos²x = sin²x.',
            '(b) So (1 − cos x)/x = (sin x / x) × (sin x / (1 + cos x)).',
            '(b) As x → 0 the first factor → 1 and the second → 0/(1 + 1) = 0, so the limit is 1 × 0 = 0.',
            'The same steps show (1 − cos x)/x² = (sin x / x)² × 1/(1 + cos x) → 1 × ½ = ½.'
          ], answer: '(a) 3 (b) 0, and (1 − cos x)/x² → ½' },
          {
            t: 'code',
            title: 'Checking the trigonometric limits, and why radians',
            code: `import math

print('     x     sin x / x   (1 - cos x)/x   (1 - cos x)/x²')
for x in [0.1, 0.01, 0.001]:
    a = math.sin(x) / x
    b = (1 - math.cos(x)) / x
    c = (1 - math.cos(x)) / x**2
    print(f'{x:6}   {a:.8f}   {b:.8f}      {c:.6f}')

x = 0.001                      # now treat x as degrees
deg = math.sin(math.radians(x)) / x
print(f'sin(x°)/x at x = 0.001: {deg:.6f}   π/180 = {math.pi/180:.6f}')`,
            output: `     x     sin x / x   (1 - cos x)/x   (1 - cos x)/x²
   0.1   0.99833417   0.04995835      0.499583
  0.01   0.99998333   0.00499996      0.499996
 0.001   0.99999983   0.00050000      0.500000
sin(x°)/x at x = 0.001: 0.017453   π/180 = 0.017453`,
            explain: [
              'The middle columns head for 1 and 0 and the last for 0.5, exactly as the worked example proved. These two limits, sin h / h → 1 and (1 − cos h)/h → 0, are what make the derivative of sin x come out as cos x in Standard derivatives.',
              '`math.radians(x)` converts degrees to radians. With x in degrees the ratio heads for π/180 instead of 1, which is the extra factor degrees would force into every formula.'
            ]
          },
          { t: 'p', text: 'A warning about tables. A table of values is evidence, not proof, and it can be fooled. Take f(x) = sin(π/x) and try x = 0.1, 0.01, 0.001: every value is 0 (sin of a whole multiple of π), so you might guess the limit is 0. But at x = 2/41, 2/401, 2/4001, which are just as close to 0, every value is 1. In fact sin(π/x) swings between −1 and 1 infinitely often near 0 and has **no** limit there.' },
          {
            t: 'code',
            title: 'A table that lies',
            code: `import math
from bedrock import plot, show

def f(x):
    return math.sin(math.pi / x)

for n in [10, 100, 1000]:
    x1, x2 = 1 / n, 2 / (4*n + 1)
    v1 = round(f(x1), 6) + 0.0
    v2 = round(f(x2), 6) + 0.0
    print(f'f({x1:.6f}) = {v1}    f({x2:.6f}) = {v2}')

xs = [0.02 + i * 0.98 / 1999 for i in range(2000)]
plot(xs, [f(x) for x in xs], label='sin(π/x)')
show(title='sin(π/x) has no limit as x → 0', xlabel='x', ylabel='y')`,
            output: `f(0.100000) = 0.0    f(0.048780) = 1.0
f(0.010000) = 0.0    f(0.004988) = 1.0
f(0.001000) = 0.0    f(0.000500) = 1.0`,
            explain: [
              'x = 1/n makes π/x = nπ, where sine is 0; x = 2/(4n + 1) makes π/x = (4n + 1)π/2, where sine is 1. Both lists of x close in on 0.',
              '`round(..., 6) + 0.0` tidies tiny rounding errors such as −1.2 × 10⁻¹⁵ into 0.0, and turns −0.0 into 0.0.',
              'The graph squeezes ever more oscillations into the space near 0. Two sequences of inputs approaching 0 give outputs approaching different values, which proves there is no limit.'
            ]
          },
          { t: 'check', q: 'Find lim x→0 sin(5x)/sin(2x).', a: 'Rewrite it as [sin(5x)/(5x)] × [(2x)/sin(2x)] × (5x)/(2x). The first two factors → 1 and the last equals 5/2 for every x ≠ 0. So the limit is 5/2.' },
          { t: 'note', text: 'Common slips. (1) 0/0 does not mean the limit is 0, 1 or "undefined": it means do more work. (2) ∞ − ∞ and ∞/∞ are also indeterminate. (3) A limit as x → a ignores the value at a: the hole in (x² − 1)/(x − 1) does not stop the limit being 2. (4) sin x / x → 1 only in radians.' },
          { t: 'p', text: 'Next, the lesson on continuity asks when a limit simply equals the function value, f(x) → f(a), and what that gives us. After that, every derivative will be a 0/0 limit of the form `lim h→0 (f(x + h) − f(x))/h`, handled with exactly the algebra of this lesson.' }
        ],
        practice: [
          {
            q: 'Find lim x→−2 (x² + 5x + 6)/(x + 2).',
            a: 'Substitution gives (4 − 10 + 6)/0 = 0/0. Factorise: x² + 5x + 6 = (x + 2)(x + 3). For x ≠ −2 the expression equals x + 3, so the limit is −2 + 3 = 1.'
          },
          {
            q: 'Find (a) lim x→∞ (5x³ − x)/(2x³ + 7) and (b) lim x→∞ (4x + 1)/(x² + 1).',
            a: '(a) Divide top and bottom by x³: (5 − 1/x²)/(2 + 7/x³) → 5/2. (b) Divide by x²: (4/x + 1/x²)/(1 + 1/x²) → 0/1 = 0. A lower degree on top always gives 0.'
          },
          {
            q: 'Find lim x→0 (√(1 + x) − 1)/x.',
            a: 'Multiply top and bottom by √(1 + x) + 1. The top becomes (1 + x) − 1 = x, so for x ≠ 0 the expression is 1/(√(1 + x) + 1). Substituting x = 0 gives 1/(1 + 1) = 1/2.'
          },
          {
            q: 'Let g(x) = (x² − 4)/|x − 2|. Find the one-sided limits at x = 2. Does lim x→2 g(x) exist?',
            a: 'Factorise the top: (x − 2)(x + 2). For x > 2, |x − 2| = x − 2, so g(x) = x + 2 → 4. For x < 2, |x − 2| = −(x − 2), so g(x) = −(x + 2) → −4. The one-sided limits are 4 (from the right) and −4 (from the left). They differ, so the two-sided limit does not exist.'
          }
        ],
        exercises: [
          {
            task: 'Investigate lim x→0 (√(x + 9) − 3)/x numerically. For x = 0.1, 0.01, 0.001 and −0.001 print one line each exactly like `x = 0.1: 0.16621` (5 decimal places). Then print `limit = 0.16667`, the exact value 1/6 (which the conjugate trick gives) to 5 decimal places.',
            starter: `import math

def g(x):
    return 0.0        # replace with (√(x + 9) − 3)/x

for x in [0.1, 0.01, 0.001, -0.001]:
    print(f'x = {x}: {g(x):.5f}')`,
            hint: 'Use `math.sqrt(x + 9)`. For the last line, print `1/6` with the format `:.5f`.',
            solution: `import math

def g(x):
    return (math.sqrt(x + 9) - 3) / x

for x in [0.1, 0.01, 0.001, -0.001]:
    print(f'x = {x}: {g(x):.5f}')
print(f'limit = {1/6:.5f}')`,
            output: `x = 0.1: 0.16621
x = 0.01: 0.16662
x = 0.001: 0.16666
x = -0.001: 0.16667
limit = 0.16667`
          },
          {
            task: 'The number e is the limit of (1 + 1/n)ⁿ as n → ∞. For n = 10, 100, 1000, 10000, 100000 and 1000000 print lines exactly like `n = 10: 2.593742` (6 decimal places), and finally `e = 2.718282` using `math.e`.',
            starter: `import math

for n in [10, 100]:
    print(f'n = {n}: {(1 + 1/n):.6f}')`,
            hint: 'Use the list [10, 100, 1000, 10000, 100000, 1000000] and raise the bracket to the power n with `**`.',
            solution: `import math

for n in [10, 100, 1000, 10000, 100000, 1000000]:
    print(f'n = {n}: {(1 + 1/n)**n:.6f}')
print(f'e = {math.e:.6f}')`,
            output: `n = 10: 2.593742
n = 100: 2.704814
n = 1000: 2.716924
n = 10000: 2.718146
n = 100000: 2.718268
n = 1000000: 2.718280
e = 2.718282`
          },
          {
            task: 'Check the one-sided limits of g(x) = (x² − 4)/|x − 2| at 2 numerically. Evaluate g at 2 − 0.001 and 2 + 0.001 and print exactly `left: -3.9990, right: 4.0010` (4 decimal places), then the two limits worked out by hand as `limits: -4 and 4`.',
            starter: `def g(x):
    return (x**2 - 4) / abs(x - 2)

left = 0.0
right = 0.0
print(f'left: {left:.4f}, right: {right:.4f}')`,
            hint: 'Set `left = g(2 - 0.001)` and `right = g(2 + 0.001)`, then print the second line with plain text.',
            solution: `def g(x):
    return (x**2 - 4) / abs(x - 2)

left = g(2 - 0.001)
right = g(2 + 0.001)
print(f'left: {left:.4f}, right: {right:.4f}')
print('limits: -4 and 4')`,
            output: `left: -3.9990, right: 4.0010
limits: -4 and 4`
          }
        ]
      },
      {
        id: 'calc-continuity',
        title: 'Continuity',
        summary: 'Decide whether a function is continuous, classify discontinuities, use the intermediate value theorem and bisection to trap roots, and read the ε–δ definition of a limit.',
        blocks: [
          { t: 'p', text: 'Most quantities in nature change without jumping. A train does not vanish from one place and reappear 100 m further on; the temperature of a cooling cup does not skip from 70 °C to 60 °C. Graphs of such quantities can be drawn **without lifting the pen**. Other quantities do jump: the number of people in a room, the brightness of a lamp when it is switched on, the reading of a digital counter. Calculus needs to tell these two kinds of behaviour apart, and the tool for doing so is the limit from the last lesson.' },
          { t: 'box', kind: 'definition', title: 'Continuity', text: [
            'f is **continuous at a** when all three of these hold: (1) f(a) is defined; (2) lim x→a f(x) exists; (3) lim x→a f(x) = f(a).',
            'In one line: `lim x→a f(x) = f(a)`. Near a, the output is close to f(a) whenever the input is close to a.',
            'f is **continuous on an interval** when it is continuous at every point of it. At an endpoint only the one-sided limit from inside the interval is used, for example lim x→b⁻ f(x) = f(b) at the right end of [a, b].'
          ] },
          { t: 'p', text: 'Which functions are continuous? The limit laws answer this almost at once. Since sums, differences, products and quotients of limits behave as expected, **sums, differences, products and quotients of continuous functions are continuous** (quotients wherever the denominator is not zero). Composites of continuous functions are continuous too. Starting from constants and x, this makes every polynomial continuous everywhere and every rational function continuous on its domain. Add √x on [0, ∞), eˣ and sin x and cos x on ℝ, and ln x on (0, ∞), and you have every function from the first lesson.' },
          { t: 'p', text: 'This is why direct substitution works: for a continuous function, the limit **is** the value. It also tells you where to look for trouble. A function made from the standard families can only fail to be continuous where its formula breaks down (a zero denominator, the edge of a square root or logarithm) or where a piecewise definition switches from one formula to another.' },
          { t: 'p', text: 'There are four common ways to fail. A **removable** discontinuity is a single bad point: the limit exists but f(a) is missing or wrong, like (x² − 1)/(x − 1) at 1. Defining f(1) = 2 removes it. A **jump** has one-sided limits that exist but differ, like |x|/x at 0 or the function in the chart below. An **infinite** discontinuity is a vertical asymptote, like 1/x at 0. An **oscillating** discontinuity, like sin(π/x) at 0, wobbles too fast for any limit to exist.' },
          { t: 'chart', chart: {
            title: 'A jump discontinuity at x = 1',
            xlabel: 'x',
            ylabel: 'f(x)',
            series: [
              { kind: 'line', x: [-1.5, -1.458, -1.417, -1.375, -1.333, -1.292, -1.25, -1.208, -1.167, -1.125, -1.083, -1.042, -1, -0.9583, -0.9167, -0.875, -0.8333, -0.7917, -0.75, -0.7083, -0.6667, -0.625, -0.5833, -0.5417, -0.5, -0.4583, -0.4167, -0.375, -0.3333, -0.2917, -0.25, -0.2083, -0.1667, -0.125, -0.08333, -0.04167, 0, 0.04167, 0.08333, 0.125, 0.1667, 0.2083, 0.25, 0.2917, 0.3333, 0.375, 0.4167, 0.4583, 0.5, 0.5417, 0.5833, 0.625, 0.6667, 0.7083, 0.75, 0.7917, 0.8333, 0.875, 0.9167, 0.9583, 1], y: [2.25, 2.127, 2.007, 1.891, 1.778, 1.668, 1.562, 1.46, 1.361, 1.266, 1.174, 1.085, 1, 0.9184, 0.8403, 0.7656, 0.6944, 0.6267, 0.5625, 0.5017, 0.4444, 0.3906, 0.3403, 0.2934, 0.25, 0.2101, 0.1736, 0.1406, 0.1111, 0.08507, 0.0625, 0.0434, 0.02778, 0.01562, 0.006944, 0.001736, 0, 0.001736, 0.006944, 0.01562, 0.02778, 0.0434, 0.0625, 0.08507, 0.1111, 0.1406, 0.1736, 0.2101, 0.25, 0.2934, 0.3403, 0.3906, 0.4444, 0.5017, 0.5625, 0.6267, 0.6944, 0.7656, 0.8403, 0.9184, 1], label: 'x² for x < 1' },
              { kind: 'line', x: [1, 1.05, 1.1, 1.15, 1.2, 1.25, 1.3, 1.35, 1.4, 1.45, 1.5, 1.55, 1.6, 1.65, 1.7, 1.75, 1.8, 1.85, 1.9, 1.95, 2, 2.05, 2.1, 2.15, 2.2, 2.25, 2.3, 2.35, 2.4, 2.45, 2.5, 2.55, 2.6, 2.65, 2.7, 2.75, 2.8, 2.85, 2.9, 2.95, 3], y: [3, 3.05, 3.1, 3.15, 3.2, 3.25, 3.3, 3.35, 3.4, 3.45, 3.5, 3.55, 3.6, 3.65, 3.7, 3.75, 3.8, 3.85, 3.9, 3.95, 4, 4.05, 4.1, 4.15, 4.2, 4.25, 4.3, 4.35, 4.4, 4.45, 4.5, 4.55, 4.6, 4.65, 4.7, 4.75, 4.8, 4.85, 4.9, 4.95, 5], label: 'x + 2 for x ≥ 1' }
            ],
            marks: [{ x: 1, y: 1, label: 'left-hand limit 1' }, { x: 1, y: 3, label: 'f(1) = 3' }]
          } },
          { t: 'example', title: 'Classifying discontinuities', question: 'Where is f(x) = (x² − 4)/(x² − x − 2) discontinuous, and what kind of discontinuity is each?', steps: [
            'A rational function is continuous except where the denominator is zero: x² − x − 2 = (x − 2)(x + 1) = 0 at x = 2 and x = −1.',
            'Factorise the top too: x² − 4 = (x − 2)(x + 2). For x ≠ 2 we can cancel, so f(x) = (x + 2)/(x + 1).',
            'At x = 2: the limit is (2 + 2)/(2 + 1) = 4/3, but f(2) is undefined. That is a removable discontinuity; defining f(2) = 4/3 repairs it.',
            'At x = −1: the top tends to −1 + 2 = 1 while the bottom tends to 0, so |f(x)| grows without bound. That is an infinite discontinuity with vertical asymptote x = −1.'
          ], answer: 'Removable at x = 2 (limit 4/3); infinite at x = −1.' },
          { t: 'example', title: 'Choosing a constant to make a join continuous', question: 'For which k is f(x) = kx² (x ≤ 2), f(x) = 3x + k (x > 2) continuous everywhere?', steps: [
            'Each piece is a polynomial, so the only question is the join at x = 2.',
            'From the left and at the point: f(2) = k × 2² = 4k, and lim x→2⁻ f(x) = 4k.',
            'From the right: lim x→2⁺ f(x) = 3 × 2 + k = 6 + k.',
            'Continuity needs the three to agree: 4k = 6 + k, so 3k = 6 and k = 2.',
            'Check: with k = 2 both pieces give 8 at x = 2 ✓'
          ], answer: 'k = 2' },
          { t: 'p', text: 'Continuity has a powerful consequence. Suppose a mountain path starts at 200 m altitude and ends at 900 m. Somewhere along the way you must have been at exactly 500 m: you cannot get from below 500 to above 500 without passing through it, because altitude does not jump. This is the **intermediate value theorem**.' },
          { t: 'box', kind: 'theorem', title: 'Intermediate value theorem (IVT)', text: [
            'If f is continuous on the closed interval [a, b] and N is any number between f(a) and f(b), then there is at least one c in (a, b) with f(c) = N.',
            'The most used case: if f is continuous on [a, b] and f(a) and f(b) have **opposite signs**, then f has a root in (a, b).',
            'Continuity is essential. 1/x is negative at −1 and positive at 1 but is never zero: it jumps through an asymptote instead of crossing the axis.'
          ] },
          { t: 'p', text: 'Why is the IVT true? It rests on a property of the real numbers called **completeness**: the number line has no holes. On the rational numbers alone it fails: x² − 2 is negative at 1 and positive at 2 but has no rational root, because √2 is irrational. A full proof belongs to a course in analysis; here we put the theorem to work.' },
          { t: 'box', kind: 'method', title: 'Bisection', text: [
            'Start with [a, b] where f is continuous and f(a), f(b) have opposite signs, so a root is trapped inside.',
            '1. Find the midpoint m = (a + b)/2 and evaluate f(m).',
            '2. If f(a) and f(m) have opposite signs (or f(m) = 0), the root is in [a, m]: set b = m. Otherwise it is in [m, b]: set a = m.',
            '3. Repeat. Each step halves the interval, so after n steps its width is (b − a)/2ⁿ, and the midpoint is within half that width of a root.'
          ] },
          { t: 'example', title: 'Trapping a root by hand', question: 'Show that x³ + x − 1 = 0 has exactly one real root, and use four steps of bisection on [0, 1] to trap it.', steps: [
            'f(x) = x³ + x − 1 is a polynomial, so it is continuous. f(0) = −1 < 0 and f(1) = 1 > 0, so by the IVT there is a root in (0, 1).',
            'Only one: x³ and x both increase, so f increases and can cross zero at most once.',
            'Step 1: m = 0.5, f(0.5) = 0.125 + 0.5 − 1 = −0.375 < 0. The sign change is in [0.5, 1].',
            'Step 2: m = 0.75, f(0.75) = 0.421875 + 0.75 − 1 = 0.171875 > 0. Now [0.5, 0.75].',
            'Step 3: m = 0.625, f(0.625) ≈ −0.1309 < 0. Now [0.625, 0.75].',
            'Step 4: m = 0.6875, f(0.6875) ≈ 0.0125 > 0. Now [0.625, 0.6875], width 1/16 = 0.0625.'
          ], answer: 'The single root lies in [0.625, 0.6875]; continuing gives x ≈ 0.6823.' },
          { t: 'chart', chart: {
            title: 'Bisection on f(x) = x³ + x − 1 over [0, 1]',
            xlabel: 'x',
            ylabel: 'f(x)',
            series: [
              { kind: 'line', x: [0, 0.0125, 0.025, 0.0375, 0.05, 0.0625, 0.075, 0.0875, 0.1, 0.1125, 0.125, 0.1375, 0.15, 0.1625, 0.175, 0.1875, 0.2, 0.2125, 0.225, 0.2375, 0.25, 0.2625, 0.275, 0.2875, 0.3, 0.3125, 0.325, 0.3375, 0.35, 0.3625, 0.375, 0.3875, 0.4, 0.4125, 0.425, 0.4375, 0.45, 0.4625, 0.475, 0.4875, 0.5, 0.5125, 0.525, 0.5375, 0.55, 0.5625, 0.575, 0.5875, 0.6, 0.6125, 0.625, 0.6375, 0.65, 0.6625, 0.675, 0.6875, 0.7, 0.7125, 0.725, 0.7375, 0.75, 0.7625, 0.775, 0.7875, 0.8, 0.8125, 0.825, 0.8375, 0.85, 0.8625, 0.875, 0.8875, 0.9, 0.9125, 0.925, 0.9375, 0.95, 0.9625, 0.975, 0.9875, 1], y: [-1, -0.9875, -0.975, -0.9624, -0.9499, -0.9373, -0.9246, -0.9118, -0.899, -0.8861, -0.873, -0.8599, -0.8466, -0.8332, -0.8196, -0.8059, -0.792, -0.7779, -0.7636, -0.7491, -0.7344, -0.7194, -0.7042, -0.6887, -0.673, -0.657, -0.6407, -0.6241, -0.6071, -0.5899, -0.5723, -0.5543, -0.536, -0.5173, -0.4982, -0.4788, -0.4589, -0.4386, -0.4178, -0.3966, -0.375, -0.3529, -0.3303, -0.3072, -0.2836, -0.2595, -0.2349, -0.2097, -0.184, -0.1577, -0.1309, -0.1034, -0.07537, -0.04672, -0.01745, 0.01245, 0.043, 0.07421, 0.1061, 0.1386, 0.1719, 0.2058, 0.2405, 0.2759, 0.312, 0.3489, 0.3865, 0.4249, 0.4641, 0.5041, 0.5449, 0.5865, 0.629, 0.6723, 0.7165, 0.7615, 0.8074, 0.8542, 0.9019, 0.9505, 1], label: 'f(x) = x³ + x − 1' },
              { kind: 'line', x: [0, 1], y: [0, 0], label: 'y = 0', dashed: true },
              { kind: 'scatter', x: [0.5, 0.75, 0.625, 0.6875], y: [-0.375, 0.1719, -0.1309, 0.01245], label: 'midpoints m₁ to m₄' }
            ],
            marks: [{ x: 0, y: -1, label: 'f(0) = −1' }, { x: 1, y: 1, label: 'f(1) = 1' }, { x: 0.6823, y: 0, label: 'root ≈ 0.6823' }, { x: 0.5, y: -0.375, label: 'm₁' }, { x: 0.75, y: 0.1719, label: 'm₂' }, { x: 0.625, y: -0.1309, label: 'm₃' }, { x: 0.6875, y: 0.01245, label: 'm₄' }]
          } },
          {
            t: 'code',
            title: 'Bisection from scratch',
            code: `def f(x):
    return x*x*x + x - 1

def bisect(f, a, b, steps):
    if f(a) * f(b) > 0:
        raise ValueError('f(a) and f(b) must have opposite signs')
    for n in range(1, steps + 1):
        m = (a + b) / 2
        if f(a) * f(m) <= 0:
            b = m          # sign change in [a, m]
        else:
            a = m          # sign change in [m, b]
        if n <= 5 or n % 10 == 0:
            print(f'step {n:2d}: [{a:.8f}, {b:.8f}]  width {b - a:.4g}')
    return (a + b) / 2

root = bisect(f, 0.0, 1.0, 40)
print(f'root ≈ {root:.10f}, f(root) = {f(root):.1e}')`,
            output: `step  1: [0.50000000, 1.00000000]  width 0.5
step  2: [0.50000000, 0.75000000]  width 0.25
step  3: [0.62500000, 0.75000000]  width 0.125
step  4: [0.62500000, 0.68750000]  width 0.0625
step  5: [0.65625000, 0.68750000]  width 0.03125
step 10: [0.68164062, 0.68261719]  width 0.0009766
step 20: [0.68232727, 0.68232822]  width 9.537e-07
step 30: [0.68232780, 0.68232780]  width 9.313e-10
step 40: [0.68232780, 0.68232780]  width 9.095e-13
root ≈ 0.6823278038, f(root) = -5.9e-13`,
            explain: [
              'The test `f(a) * f(m) <= 0` is the IVT in code: a product of two numbers is negative exactly when they have opposite signs, so the root is trapped in [a, m].',
              'The width column halves each step: after 40 steps it is 2⁻⁴⁰ ≈ 9.1e-13. Bisection gains one binary digit per step, about one decimal digit every 3.3 steps. That is slow but completely reliable.',
              'The check at the start refuses an interval without a sign change: then the IVT promises nothing and bisection could wander off.'
            ]
          },
          {
            t: 'code',
            title: 'A real use: when does the tea reach 60 °C?',
            code: `import math

def T(t):
    return 20 + 70 * math.exp(-0.06 * t)   # °C after t minutes

def g(t):
    return T(t) - 60                        # zero when T = 60

a, b = 0.0, 30.0
print(f'T(0) = {T(a):.2f} °C, T(30) = {T(b):.2f} °C')
for n in range(30):
    m = (a + b) / 2
    if g(a) * g(m) <= 0:
        b = m
    else:
        a = m
print(f'bisection: t = {(a + b) / 2:.4f} min')
print(f'exact:     t = {math.log(70 / 40) / 0.06:.4f} min')`,
            output: `T(0) = 90.00 °C, T(30) = 31.57 °C
bisection: t = 9.3269 min
exact:     t = 9.3269 min`,
            explain: [
              'This is the cooling model `T = 20 + 70e^(−0.06t)` for a 90 °C drink in a 20 °C room (Newton\'s law of cooling, met in Differential equations). T(0) = 90 is above 60 and T(30) ≈ 31.57 is below, so the IVT guarantees a time in between.',
              'Bisection solves g(t) = T(t) − 60 = 0, which works for any equation once everything is moved to one side.',
              'Here logarithms also give the exact answer: 70e^(−0.06t) = 40, so t = ln(7/4)/0.06 ≈ 9.3269 minutes. Bisection matches it, and it would still work for a model with no formula for the answer.'
            ]
          },
          { t: 'check', q: 'Is f(x) = sin x / x continuous at x = 0? Can it be made continuous there?', a: 'No: f(0) is undefined (0/0), so condition (1) fails. But lim x→0 sin x / x = 1 exists, so the discontinuity is removable. Defining f(0) = 1 makes f continuous everywhere.' },
          { t: 'p', text: 'Finally, we can make "as close as we like" precise. Think of it as a challenge. Someone names a tolerance ε > 0 (the Greek letter epsilon) for the **output**: "get f(x) within ε of L." You must answer with a tolerance δ > 0 (delta) for the **input**: "then keep x within δ of a." If you can answer every possible ε, however tiny, the limit is L.' },
          { t: 'box', kind: 'definition', title: 'The ε–δ definition of a limit', text: [
            '`lim x→a f(x) = L` means: for every ε > 0 there is a δ > 0 such that 0 < |x − a| < δ implies |f(x) − L| < ε.',
            'The condition 0 < |x − a| leaves out x = a itself: the value at a does not matter.',
            'f is continuous at a when the same holds with L = f(a) and x = a allowed: |x − a| < δ implies |f(x) − f(a)| < ε.'
          ] },
          { t: 'example', title: 'Two ε–δ proofs', question: 'Prove (a) lim x→3 (2x + 1) = 7 and (b) lim x→2 x² = 4.', steps: [
            '(a) Work backwards from what we want: |(2x + 1) − 7| = |2x − 6| = 2|x − 3|. This is less than ε exactly when |x − 3| < ε/2.',
            '(a) So given any ε > 0, choose δ = ε/2. Then 0 < |x − 3| < δ gives |f(x) − 7| = 2|x − 3| < 2δ = ε ✓',
            '(b) Factorise: |x² − 4| = |x − 2| × |x + 2|. The factor |x + 2| varies, so first agree to keep |x − 2| < 1. Then 1 < x < 3, so |x + 2| < 5.',
            '(b) Now |x² − 4| < 5|x − 2|, which is less than ε when |x − 2| < ε/5.',
            '(b) Choose δ = the smaller of 1 and ε/5. Both restrictions then hold, and |x² − 4| < 5 × ε/5 = ε ✓'
          ], answer: '(a) δ = ε/2 works. (b) δ = min(1, ε/5) works.' },
          {
            t: 'code',
            title: 'Testing a δ against many ε',
            code: `def worst_error(delta, n=2000):
    """Largest |x² − 4| over points with |x − 2| ≤ delta."""
    worst = 0.0
    for i in range(n + 1):
        x = 2 - delta + 2 * delta * i / n
        worst = max(worst, abs(x * x - 4))
    return worst

print('  ε      δ = min(1, ε/5)        | careless δ = ε')
print('         δ       worst     ok   |  worst     ok')
for eps in [0.5, 0.1, 0.01, 0.001]:
    good = min(1, eps / 5)
    w1 = worst_error(good)
    w2 = worst_error(eps)
    print(f'{eps:<6} {good:.5f}  {w1:.6f}  {str(w1 < eps):5} | '
          f'{w2:.6f}  {w2 < eps}')`,
            output: `  ε      δ = min(1, ε/5)        | careless δ = ε
         δ       worst     ok   |  worst     ok
0.5    0.10000  0.410000  True  | 2.250000  False
0.1    0.02000  0.080400  True  | 0.410000  False
0.01   0.00200  0.008004  True  | 0.040100  False
0.001  0.00020  0.000800  True  | 0.004001  False`,
            explain: [
              'For each ε the code tries δ = min(1, ε/5) from the proof and measures the largest error |x² − 4| on a fine grid of x within δ of 2. Every worst error is below ε, as the proof promised.',
              'The careless choice δ = ε fails every time: near x = 2 the function x² is about 4 times steeper than the line y = x, so the output error is about 4δ. A grid can only test, not prove; the algebra in the worked example is the proof.'
            ]
          },
          { t: 'note', text: 'Why continuity matters later. Every differentiable function is continuous (proved in the next unit), so a jump or a hole is the first sign that a derivative will fail. The **extreme value theorem**, that a continuous function on a closed interval [a, b] has a greatest and a least value, underpins optimisation in Using derivatives. Continuous functions on [a, b] can always be integrated (Integration). And bisection is the safe, slow cousin of Newton\'s method, which you will meet in Using derivatives.' }
        ],
        practice: [
          {
            q: 'Let f(x) = (x² + x − 6)/(x − 2) for x ≠ 2. What value should f(2) have to make f continuous at 2? What kind of discontinuity is there otherwise?',
            a: 'Factorise: x² + x − 6 = (x − 2)(x + 3), so for x ≠ 2, f(x) = x + 3 and lim x→2 f(x) = 5. Defining f(2) = 5 makes f continuous at 2. Without it the discontinuity is removable.'
          },
          {
            q: 'Find a and b so that f(x) = x + a for x < 1, f(x) = 3 for x = 1 and f(x) = bx² − 1 for x > 1 is continuous at x = 1.',
            a: 'Continuity at 1 needs both one-sided limits to equal f(1) = 3. From the left: 1 + a = 3, so a = 2. From the right: b − 1 = 3, so b = 4.'
          },
          {
            q: 'Show that eˣ = 3 − x has a solution between 0 and 1, then do three steps of bisection to trap it.',
            a: 'Let g(x) = eˣ + x − 3, which is continuous. g(0) = 1 + 0 − 3 = −2 < 0 and g(1) = e − 2 ≈ 0.718 > 0, so by the IVT there is a root in (0, 1). g(0.5) ≈ 1.6487 − 2.5 = −0.851 < 0: root in [0.5, 1]. g(0.75) ≈ 2.1170 − 2.25 = −0.133 < 0: root in [0.75, 1]. g(0.875) ≈ 2.3989 − 2.125 = 0.274 > 0: root in [0.75, 0.875]. (The root is x ≈ 0.7921.)'
          },
          {
            q: 'Use ε and δ to prove lim x→1 (5x − 2) = 3.',
            a: '|(5x − 2) − 3| = |5x − 5| = 5|x − 1|. Given ε > 0, choose δ = ε/5. If 0 < |x − 1| < δ then |(5x − 2) − 3| = 5|x − 1| < 5δ = ε. So the limit is 3.'
          }
        ],
        exercises: [
          {
            task: 'The equation cos x = x has a root in [0, 1], because g(x) = cos x − x is continuous with g(0) = 1 > 0 and g(1) ≈ −0.46 < 0. Complete the bisection loop to run 40 steps and print the midpoint of the final interval exactly like `root = 0.739085` (6 decimal places).',
            starter: `import math

def g(x):
    return math.cos(x) - x

a, b = 0.0, 1.0
for n in range(40):
    m = (a + b) / 2
    # keep the half of [a, b] where g changes sign

print(f'root = {(a + b) / 2:.6f}')`,
            hint: 'If `g(a) * g(m) <= 0` the root is in [a, m], so set `b = m`; otherwise set `a = m`.',
            solution: `import math

def g(x):
    return math.cos(x) - x

a, b = 0.0, 1.0
for n in range(40):
    m = (a + b) / 2
    if g(a) * g(m) <= 0:
        b = m
    else:
        a = m

print(f'root = {(a + b) / 2:.6f}')`,
            output: `root = 0.739085`
          },
          {
            task: 'Solve x³ − 2x − 5 = 0 on [2, 3] by bisection, stopping as soon as the interval is narrower than 10⁻⁶. Count the steps and print exactly `steps = 20, root = 2.094552` (the midpoint of the final interval to 6 decimal places).',
            starter: `def f(x):
    return x**3 - 2*x - 5

a, b = 2.0, 3.0
steps = 0
# repeat bisection steps while b - a >= 1e-6

print(f'steps = {steps}, root = {(a + b) / 2:.6f}')`,
            hint: 'Use `while b - a >= 1e-6:` with the usual bisection step inside, and add 1 to `steps` each time round.',
            solution: `def f(x):
    return x**3 - 2*x - 5

a, b = 2.0, 3.0
steps = 0
while b - a >= 1e-6:
    m = (a + b) / 2
    if f(a) * f(m) <= 0:
        b = m
    else:
        a = m
    steps += 1

print(f'steps = {steps}, root = {(a + b) / 2:.6f}')`,
            output: `steps = 20, root = 2.094552`
          },
          {
            task: 'For lim x→3 x² = 9 the ε–δ proof gives δ = min(1, ε/7), because |x + 3| < 7 when |x − 3| < 1. For ε = 0.1 and 0.01, compute δ and the largest |x² − 9| over 1001 equally spaced points from 3 − δ to 3 + δ, and print lines exactly like `eps = 0.1: delta = 0.014286, worst = 0.085918, ok = True`.',
            starter: `for eps in [0.1, 0.01]:
    delta = 1.0       # use the δ from the proof
    worst = 0.0
    # check 1001 points x from 3 - delta to 3 + delta
    print(f'eps = {eps}: delta = {delta:.6f}, worst = {worst:.6f}, '
          f'ok = {worst < eps}')`,
            hint: 'Set `delta = min(1, eps / 7)`. Loop `for i in range(1001)` with `x = 3 - delta + 2 * delta * i / 1000`, and keep `worst = max(worst, abs(x * x - 9))`.',
            solution: `for eps in [0.1, 0.01]:
    delta = min(1, eps / 7)
    worst = 0.0
    for i in range(1001):
        x = 3 - delta + 2 * delta * i / 1000
        worst = max(worst, abs(x * x - 9))
    print(f'eps = {eps}: delta = {delta:.6f}, worst = {worst:.6f}, '
          f'ok = {worst < eps}')`,
            output: `eps = 0.1: delta = 0.014286, worst = 0.085918, ok = True
eps = 0.01: delta = 0.001429, worst = 0.008573, ok = True`
          }
        ]
      }
    ]
  },
  {
    id: 'calc-derivative',
    title: 'The derivative',
    summary: 'Turn the rate of change at an instant into the derivative, work it out from first principles, and build the standard derivatives that every later lesson uses.',
    lessons: [
      {
        id: 'calc-rates',
        title: 'Rates of change: from secants to tangents',
        summary: 'Work out average rates of change, estimate an instantaneous rate with difference quotients, watch the secant turn into the tangent, and control the error that the step size brings.',
        blocks: [
          { t: 'p', text: 'Go back to the ball dropped from the tower in the first lesson. The distance it has fallen after t seconds is `s(t) = 4.9t²` metres. Between t = 1 and t = 3 the distance fallen grows from 4.9 m to 44.1 m, so its **average speed** over those two seconds is (44.1 − 4.9) ÷ 2 = 19.6 m/s. But a speed camera at t = 2 does not want an average over two seconds; it wants the speed **at that instant**. That is the question this unit answers, and the answer is the derivative.' },
          { t: 'box', kind: 'definition', title: 'Average rate of change', text: [
            'The **average rate of change** of f over the interval from x = a to x = b is `(f(b) − f(a)) / (b − a)`, often written Δy/Δx (Δ, delta, means "change in").',
            'Geometrically it is the gradient of the **secant** (or chord): the straight line through the two points (a, f(a)) and (b, f(b)) on the graph.',
            'Its units are output units per input unit: metres per second, °C per minute, cells per hour.'
          ] },
          { t: 'p', text: 'To get at the speed at t = 2, take shorter and shorter intervals starting at 2. Write the second time as 2 + h, where h is a small step. The average rate over [2, 2 + h] is the **difference quotient** `(s(2 + h) − s(2)) / h`. With h = 1, 0.5, 0.1 and 0.01 it gives 24.5, 22.05, 20.09 and 19.649 m/s. The averages are settling down towards 19.6.' },
          { t: 'example', title: 'From averages to the speed at an instant', question: 'For s(t) = 4.9t², simplify the difference quotient at t = 2 and find its limit as h → 0.', steps: [
            's(2 + h) = 4.9(2 + h)² = 4.9(4 + 4h + h²) = 19.6 + 19.6h + 4.9h².',
            's(2 + h) − s(2) = 19.6h + 4.9h², since s(2) = 19.6.',
            'Divide by h (allowed, since h ≠ 0): (s(2 + h) − s(2))/h = 19.6 + 4.9h.',
            'This is exact, not an estimate. It explains the table: h = 0.1 gives 19.6 + 0.49 = 20.09. And it works for negative h too, using intervals just before t = 2.',
            'As h → 0 the term 4.9h → 0, so the difference quotient → 19.6.'
          ], answer: 'At t = 2 the ball falls at exactly 19.6 m/s.' },
          {
            t: 'code',
            title: 'Shrinking the interval from both sides',
            code: `def s(t):
    return 4.9 * t * t        # metres fallen after t seconds

a = 2.0
for h in [1, 0.5, 0.1, 0.01, 0.001, -0.001, -0.01, -0.1]:
    q = (s(a + h) - s(a)) / h
    print(f'h = {h:7}: average speed = {q:8.4f} m/s'
          f'   19.6 + 4.9h = {19.6 + 4.9 * h:8.4f}')`,
            output: `h =       1: average speed =  24.5000 m/s   19.6 + 4.9h =  24.5000
h =     0.5: average speed =  22.0500 m/s   19.6 + 4.9h =  22.0500
h =     0.1: average speed =  20.0900 m/s   19.6 + 4.9h =  20.0900
h =    0.01: average speed =  19.6490 m/s   19.6 + 4.9h =  19.6490
h =   0.001: average speed =  19.6049 m/s   19.6 + 4.9h =  19.6049
h =  -0.001: average speed =  19.5951 m/s   19.6 + 4.9h =  19.5951
h =   -0.01: average speed =  19.5510 m/s   19.6 + 4.9h =  19.5510
h =    -0.1: average speed =  19.1100 m/s   19.6 + 4.9h =  19.1100`,
            explain: [
              'Each row is the gradient of a secant from t = 2 to t = 2 + h. Negative h uses an interval that ends at 2 instead of starting there.',
              'The last column is the formula 19.6 + 4.9h from the worked example. The two columns agree to the 4 decimal places printed, which confirms the algebra.',
              'From above the averages decrease towards 19.6, from below they increase towards it: the one-sided limits agree, so the two-sided limit exists.'
            ]
          },
          { t: 'p', text: 'Geometrically, each secant joins the fixed point P = (a, f(a)) to a second point Q = (a + h, f(a + h)) on the curve. As h shrinks, Q slides along the curve towards P and the secant swings round towards a limiting position. That limiting line is the **tangent** at P: the line that touches the curve at P and points the way the curve is heading there. The chart shows this for y = x² at P(1, 1): secant gradients 4, 3, 2.5 for h = 2, 1, 0.5, closing in on the tangent gradient 2.' },
          { t: 'chart', chart: {
            title: 'Secants through P(1, 1) on y = x² turning into the tangent',
            xlabel: 'x',
            ylabel: 'y',
            series: [
              { kind: 'line', x: [-0.5, -0.45, -0.4, -0.35, -0.3, -0.25, -0.2, -0.15, -0.1, -0.05, 0, 0.05, 0.1, 0.15, 0.2, 0.25, 0.3, 0.35, 0.4, 0.45, 0.5, 0.55, 0.6, 0.65, 0.7, 0.75, 0.8, 0.85, 0.9, 0.95, 1, 1.05, 1.1, 1.15, 1.2, 1.25, 1.3, 1.35, 1.4, 1.45, 1.5, 1.55, 1.6, 1.65, 1.7, 1.75, 1.8, 1.85, 1.9, 1.95, 2, 2.05, 2.1, 2.15, 2.2, 2.25, 2.3, 2.35, 2.4, 2.45, 2.5, 2.55, 2.6, 2.65, 2.7, 2.75, 2.8, 2.85, 2.9, 2.95, 3, 3.05, 3.1, 3.15, 3.2, 3.25, 3.3, 3.35, 3.4, 3.45, 3.5], y: [0.25, 0.2025, 0.16, 0.1225, 0.09, 0.0625, 0.04, 0.0225, 0.01, 0.0025, 0, 0.0025, 0.01, 0.0225, 0.04, 0.0625, 0.09, 0.1225, 0.16, 0.2025, 0.25, 0.3025, 0.36, 0.4225, 0.49, 0.5625, 0.64, 0.7225, 0.81, 0.9025, 1, 1.103, 1.21, 1.322, 1.44, 1.562, 1.69, 1.823, 1.96, 2.103, 2.25, 2.402, 2.56, 2.722, 2.89, 3.062, 3.24, 3.423, 3.61, 3.803, 4, 4.202, 4.41, 4.622, 4.84, 5.062, 5.29, 5.523, 5.76, 6.003, 6.25, 6.502, 6.76, 7.022, 7.29, 7.562, 7.84, 8.123, 8.41, 8.703, 9, 9.302, 9.61, 9.922, 10.24, 10.56, 10.89, 11.22, 11.56, 11.9, 12.25], label: 'y = x²' },
              { kind: 'line', x: [-0.2, 3.3], y: [-3.8, 10.2], label: 'secant h = 2, gradient 4' },
              { kind: 'line', x: [-0.2, 3.3], y: [-2.6, 7.9], label: 'secant h = 1, gradient 3' },
              { kind: 'line', x: [-0.2, 3.3], y: [-2, 6.75], label: 'secant h = 0.5, gradient 2.5' },
              { kind: 'line', x: [-0.2, 3.3], y: [-1.4, 5.6], label: 'tangent, gradient 2', dashed: true }
            ],
            marks: [{ x: 1, y: 1, label: 'P(1, 1)' }, { x: 3, y: 9, label: 'Q for h = 2' }, { x: 2, y: 4, label: 'Q for h = 1' }, { x: 1.5, y: 2.25, label: 'Q for h = 0.5' }]
          } },
          { t: 'box', kind: 'definition', title: 'Instantaneous rate of change', text: [
            'The **instantaneous rate of change** of f at x = a is the limit of the average rates over shrinking intervals: `lim h→0 (f(a + h) − f(a)) / h`, when this limit exists.',
            'Geometrically it is the **gradient of the tangent** to the graph at (a, f(a)). The tangent itself is the line `y = f(a) + m(x − a)`, where m is that gradient.',
            'This limit is called the **derivative of f at a**, written f′(a). The next lesson studies it as a function in its own right.'
          ] },
          { t: 'p', text: 'Notice that the limit is always a 0/0 form: as h → 0 the top f(a + h) − f(a) → 0 (if f is continuous) and the bottom h → 0. That is exactly why the previous unit spent so long on 0/0 limits. The technique is the same each time: simplify until the h in the denominator cancels, then let h → 0.' },
          { t: 'example', title: 'A draining tank', question: 'Water drains from a tank so that its depth after t minutes is d(t) = (2 − 0.05t)² metres, for 0 ≤ t ≤ 40. Find the average rate of change of depth over the first 10 minutes and the instantaneous rate at t = 10. Interpret the signs.', steps: [
            'd(0) = 2² = 4 m and d(10) = 1.5² = 2.25 m. Average rate = (2.25 − 4)/10 = −0.175 m per minute.',
            'For the instantaneous rate: d(10 + h) = (1.5 − 0.05h)² = 2.25 − 0.15h + 0.0025h².',
            'Difference quotient: (d(10 + h) − d(10))/h = (−0.15h + 0.0025h²)/h = −0.15 + 0.0025h.',
            'Let h → 0: the rate at t = 10 is −0.15 m per minute.',
            'Both are negative because the depth is falling. The instantaneous rate at 10 minutes (0.15 m/min) is smaller in size than the average over the first 10 minutes (0.175 m/min): the tank empties more slowly as the water gets shallower, as Torricelli\'s law of draining predicts.'
          ], answer: 'Average −0.175 m/min over [0, 10]; instantaneous −0.15 m/min at t = 10.' },
          { t: 'p', text: 'Rates of change are everywhere once you look. **Velocity** is the rate of change of position (m/s); **acceleration** is the rate of change of velocity (m/s²). The **gradient** of a road is the rate of change of height with horizontal distance. A chemist measures the rate of a reaction in moles per litre per second; a biologist measures population growth in cells per hour; an engineer measures the rate at which a component heats up in °C per second. The sign carries meaning: positive means increasing, negative means decreasing.' },
          { t: 'p', text: 'Often there is no formula, only measurements, and the limit cannot be taken. Then we **estimate** the instantaneous rate with a small but finite step h. There are three natural difference quotients, and they are not equally good. The **forward** difference `(f(a + h) − f(a))/h` uses a step ahead, the **backward** difference `(f(a) − f(a − h))/h` a step behind, and the **central** difference `(f(a + h) − f(a − h))/(2h)` a step each way.' },
          { t: 'p', text: 'Compare them on f(x) = x³ at a = 2, where the true gradient turns out to be 12. Expanding (2 + h)³ = 8 + 12h + 6h² + h³ gives the forward difference exactly: 12 + 6h + h². The error is 6h + h², roughly proportional to h. For the central difference, (2 + h)³ − (2 − h)³ = 24h + 2h³, so the quotient is 12 + h², with error h². The even powers cancel, and with them the biggest part of the error.' },
          { t: 'box', kind: 'rule', title: 'How the step size controls the error', text: [
            'Forward (or backward) difference: error ≈ C × h. Halve h and the error halves; divide h by 10 and you gain one correct digit. This is a **first-order** method.',
            'Central difference: error ≈ C × h². Halve h and the error drops by a factor of 4; divide h by 10 and you gain two digits. This is a **second-order** method.',
            'The constants C depend on how sharply the curve bends; the lesson on Taylor polynomials (in Series and differential equations) shows exactly why the errors take these forms.'
          ] },
          {
            t: 'code',
            title: 'Forward against central differences',
            code: `def f(x):
    return x * x * x

a, exact = 2.0, 12.0
print('     h      forward error   central error')
for h in [0.1, 0.01, 0.001]:
    fwd = (f(a + h) - f(a)) / h
    cen = (f(a + h) - f(a - h)) / (2 * h)
    print(f'{h:7}   {fwd - exact:12.6f}    {cen - exact:12.8f}')`,
            output: `     h      forward error   central error
    0.1       0.610000      0.01000000
   0.01       0.060100      0.00010000
  0.001       0.006001      0.00000100`,
            explain: [
              'The forward errors 0.61, 0.0601 and 0.006001 match 6h + h² exactly: each tenfold cut in h gives about one more correct digit.',
              'The central errors 0.01, 0.0001 and 0.000001 are h². Each tenfold cut in h gives two more digits, yet the central difference uses no more function values than the forward one: two each.'
            ]
          },
          { t: 'p', text: 'So why not take h = 10⁻²⁰ and get a perfect answer? Because a computer stores numbers to about 16 significant digits. When h is tiny, f(a + h) and f(a) agree in almost all their digits, and subtracting them wipes out the agreeing digits and leaves mostly rounding noise. This is **catastrophic cancellation**. The rounding error in the top is about 10⁻¹⁶ × |f(a)|, and dividing by h magnifies it to about 10⁻¹⁶ × |f(a)| / h, which grows as h shrinks.' },
          { t: 'p', text: 'Total error is therefore roughly (formula error) + (rounding error) = Ch + 10⁻¹⁶/h for the forward difference. The first term falls as h shrinks and the second rises, so there is a best step in between, near √(10⁻¹⁶) = 10⁻⁸. For the central difference the balance Ch² + 10⁻¹⁶/h is struck near h ≈ 10⁻⁵. On a log–log chart this gives the characteristic V shape.' },
          { t: 'chart', chart: {
            title: 'Error in estimating the gradient of x³ at x = 2',
            xlabel: 'log₁₀ h (step size)',
            ylabel: 'log₁₀ |error|',
            series: [
              { kind: 'line', x: [-1, -1.5, -2, -2.5, -3, -3.5, -4, -4.5, -5, -5.5, -6, -6.5, -7, -7.5, -8, -8.5, -9, -9.5, -10, -10.5, -11, -11.5, -12, -12.5, -13, -13.5, -14, -14.5, -15], y: [-0.2147, -0.7196, -1.221, -1.722, -2.222, -2.722, -3.222, -3.722, -4.222, -4.722, -5.222, -5.72, -6.233, -7.041, -7.137, -6.382, -6.003, -5.199, -6.003, -4.563, -6.003, -3.509, -2.972, -2.862, -2.018, -1.455, -0.5903, -0.6912, 0.1277], label: 'forward difference' },
              { kind: 'line', x: [-1, -1.5, -2, -2.5, -3, -3.5, -4, -4.5, -5, -5.5, -6, -6.5, -7, -7.5, -8, -8.5, -9, -9.5, -10, -10.5, -11, -11.5, -12, -12.5, -13, -13.5, -14, -14.5, -15], y: [-2, -3, -4, -5, -6, -7, -7.999, -8.987, -9.674, -10.7, -9.462, -8.403, -8.2, -7.306, -7.137, -6.382, -6.003, -5.675, -6.003, -4.563, -6.003, -3.509, -2.972, -2.862, -2.018, -1.455, -0.9079, -0.6912, -2.018], label: 'central difference' }
            ],
            marks: [{ x: -8, y: -7.137, label: 'forward best near h = 10⁻⁸' }, { x: -5, y: -9.674, label: 'central best near h = 10⁻⁵' }]
          } },
          {
            t: 'code',
            title: 'Too big a step, too small a step',
            code: `import math
from bedrock import plot, show

def f(x):
    return x * x * x

a, exact = 2.0, 12.0
rows = []
for k in range(1, 16):
    h = 1 / 10**k
    fwd = abs((f(a + h) - f(a)) / h - exact)
    cen = abs((f(a + h) - f(a - h)) / (2 * h) - exact)
    rows.append((h, fwd, cen))
    if k % 2 == 1:
        print(f'h = 1e-{k:02d}: forward {fwd:.1e}, central {cen:.1e}')

best_f = min(rows, key=lambda r: r[1])
best_c = min(rows, key=lambda r: r[2])
print(f'best forward h = {best_f[0]:.0e}, error {best_f[1]:.1e}')
print(f'best central h = {best_c[0]:.0e}, error {best_c[2]:.1e}')
lh = [math.log10(r[0]) for r in rows]
plot(lh, [math.log10(r[1]) for r in rows], label='forward')
plot(lh, [math.log10(r[2]) for r in rows], label='central')
show(title='Error against step size', xlabel='log₁₀ h',
     ylabel='log₁₀ error')`,
            output: `h = 1e-01: forward 6.1e-01, central 1.0e-02
h = 1e-03: forward 6.0e-03, central 1.0e-06
h = 1e-05: forward 6.0e-05, central 2.1e-10
h = 1e-07: forward 5.8e-07, central 6.3e-09
h = 1e-09: forward 9.9e-07, central 9.9e-07
h = 1e-11: forward 9.9e-07, central 9.9e-07
h = 1e-13: forward 9.6e-03, central 9.6e-03
h = 1e-15: forward 1.3e+00, central 9.6e-03
best forward h = 1e-08, error 7.3e-08
best central h = 1e-05, error 2.1e-10`,
            explain: [
              '`h = 1 / 10**k` builds the steps 0.1, 0.01, ... exactly as the nearest computer numbers, so the results are the same on every machine.',
              'Reading down the table, both errors first fall (the formula error shrinking) and then rise again (rounding noise growing as 1/h). By h = 10⁻¹⁵ the forward estimate is out by more than 1, worse than with h = 0.1.',
              'The best steps found, 10⁻⁸ for forward and 10⁻⁵ for central, match the balance argument above. The central difference at its best is over 300 times more accurate.'
            ]
          },
          { t: 'check', q: 'Estimate the gradient of y = √x at x = 4 with a central difference and h = 0.01. How does it compare with the true value 1/4?', a: 'The estimate is (√4.01 − √3.99)/0.02 ≈ (2.0024984 − 1.9974984)/0.02 ≈ 0.0050000/0.02 ≈ 0.2500. It agrees with 0.25 to about 6 decimal places (the true error is about 2 × 10⁻⁷), as expected for an error proportional to h².' },
          { t: 'p', text: 'The same ideas work on measured data. Suppose a weather balloon\'s altitude is read every 10 seconds. At an interior reading the central difference uses the readings on either side; at the first and last readings only a forward or backward difference is possible, so the estimates there are less accurate. NumPy\'s `np.gradient` does exactly this.' },
          {
            t: 'code',
            title: 'Rates from data, by hand and with numpy',
            code: `import numpy as np

t = np.array([0, 10, 20, 30, 40, 50, 60])            # seconds
alt = np.array([0, 52, 108, 168, 232, 300, 372])     # metres

for i in range(1, len(t) - 1):
    rate = (alt[i + 1] - alt[i - 1]) / (t[i + 1] - t[i - 1])
    print(f't = {int(t[i]):2d} s: climbing at {float(rate):.2f} m/s')

g = np.gradient(alt, t)
print('np.gradient:', ', '.join(f'{float(v):.2f}' for v in g))`,
            output: `t = 10 s: climbing at 5.40 m/s
t = 20 s: climbing at 5.80 m/s
t = 30 s: climbing at 6.20 m/s
t = 40 s: climbing at 6.60 m/s
t = 50 s: climbing at 7.00 m/s
np.gradient: 5.20, 5.40, 5.80, 6.20, 6.60, 7.00, 7.20`,
            explain: [
              'The loop applies the central difference at each interior time, for example at t = 30: (232 − 108)/(40 − 20) = 6.2 m/s. These illustrative readings come from altitude = 5t + 0.02t², whose true rate is 5 + 0.04t, so 6.2 m/s at t = 30 is exactly right: a central difference is exact for any quadratic.',
              '`np.gradient(alt, t)` gives the same interior values. At the two ends it falls back on one-sided differences: 5.20 at t = 0 (true value 5) and 7.20 at t = 60 (true value 7.4), noticeably less accurate.',
              '`float(...)` and the f-string formatting keep numpy\'s own number types out of the printout.'
            ]
          },
          { t: 'note', text: 'Pitfalls. (1) An average rate depends on both endpoints, so always say over which interval. (2) Units: a rate is output units per input unit, so a depth in metres against time in minutes gives m/min. (3) Signs: a negative rate means the quantity is decreasing. (4) Smaller h is not always better on a computer: for a forward difference, h around 10⁻⁸ is usually as good as it gets.' }
        ],
        practice: [
          {
            q: 'Find the average rate of change of f(x) = x³ − 2x over [1, 3].',
            a: 'f(3) = 27 − 6 = 21 and f(1) = 1 − 2 = −1, so the average rate is (21 − (−1))/(3 − 1) = 22/2 = 11.'
          },
          {
            q: 'A stone is thrown so that its height is g(t) = 5t − t² metres after t seconds. Using the difference quotient, find its vertical velocity at t = 2.',
            a: 'g(2 + h) = 5(2 + h) − (2 + h)² = 10 + 5h − 4 − 4h − h² = 6 + h − h², and g(2) = 6. So (g(2 + h) − g(2))/h = (h − h²)/h = 1 − h, which → 1 as h → 0. The velocity is 1 m/s upwards.'
          },
          {
            q: 'A drink\'s temperature is measured every 2 minutes: 90.0 °C at t = 0, 82.1 °C at t = 2, 75.0 °C at t = 4 and 68.7 °C at t = 6 (illustrative readings). Estimate the rate of cooling at t = 2 and t = 4 with central differences, and at t = 0 with a forward difference.',
            a: 'At t = 2: (75.0 − 90.0)/(4 − 0) = −15.0/4 = −3.75 °C per minute. At t = 4: (68.7 − 82.1)/(6 − 2) = −13.4/4 = −3.35 °C per minute. At t = 0: (82.1 − 90.0)/2 = −3.95 °C per minute. The cooling slows as the drink approaches room temperature.'
          },
          {
            q: 'Show that the central difference gives the exact gradient for every quadratic f(x) = px² + qx + r, whatever h is.',
            a: 'f(x + h) − f(x − h) = p[(x + h)² − (x − h)²] + q[(x + h) − (x − h)] = p(4xh) + q(2h). Dividing by 2h gives 2px + q, with no h left. This is the true gradient (the next lesson shows the derivative of px² + qx + r is 2px + q), so the central difference has zero error for quadratics.'
          }
        ],
        exercises: [
          {
            task: 'Write `forward(f, a, h)` and `central(f, a, h)` returning the forward and central difference quotients. For f(x) = x³ − x at a = 1 with h = 0.1, print exactly `forward = 2.3100, central = 2.0100` (4 decimal places). The true gradient is 2.',
            starter: `def f(x):
    return x**3 - x

def forward(f, a, h):
    return 0.0        # (f(a + h) - f(a)) / h

def central(f, a, h):
    return 0.0        # (f(a + h) - f(a - h)) / (2h)

print(f'forward = {forward(f, 1, 0.1):.4f}, '
      f'central = {central(f, 1, 0.1):.4f}')`,
            hint: 'Translate the formulas in the comments directly. Remember the brackets around `2 * h`.',
            solution: `def f(x):
    return x**3 - x

def forward(f, a, h):
    return (f(a + h) - f(a)) / h

def central(f, a, h):
    return (f(a + h) - f(a - h)) / (2 * h)

print(f'forward = {forward(f, 1, 0.1):.4f}, '
      f'central = {central(f, 1, 0.1):.4f}')`,
            output: `forward = 2.3100, central = 2.0100`
          },
          {
            task: 'A sprinter\'s distance from the start (illustrative readings) is 0, 3.2, 10.1, 19.0, 28.6, 38.4 and 48.3 m at t = 0, 1, 2, 3, 4, 5 and 6 s. Use central differences to estimate the speed at t = 1, 2, 3, 4 and 5 s and print lines exactly like `t = 1 s: 5.05 m/s` (2 decimal places).',
            starter: `d = [0, 3.2, 10.1, 19.0, 28.6, 38.4, 48.3]    # metres, one per second

for i in range(1, 6):
    speed = 0.0       # central difference at t = i
    print(f't = {i} s: {speed:.2f} m/s')`,
            hint: 'The readings either side of t = i are `d[i + 1]` and `d[i - 1]`, which are 2 seconds apart.',
            solution: `d = [0, 3.2, 10.1, 19.0, 28.6, 38.4, 48.3]    # metres, one per second

for i in range(1, 6):
    speed = (d[i + 1] - d[i - 1]) / 2
    print(f't = {i} s: {speed:.2f} m/s')`,
            output: `t = 1 s: 5.05 m/s
t = 2 s: 7.90 m/s
t = 3 s: 9.25 m/s
t = 4 s: 9.70 m/s
t = 5 s: 9.85 m/s`
          },
          {
            task: 'Estimate the gradient of √x at x = 4 with the central difference for h = 0.1, 0.01 and 0.001. The true value is 0.25. Print lines exactly like `h = 0.1: estimate = 0.2500195, error = 1.95e-05` (7 decimal places for the estimate, 2-digit scientific notation for the error, which is estimate − 0.25).',
            starter: `import math

for h in [0.1, 0.01, 0.001]:
    est = 0.0         # central difference for √x at 4
    print(f'h = {h}: estimate = {est:.7f}, error = {est - 0.25:.2e}')`,
            hint: 'Use `(math.sqrt(4 + h) - math.sqrt(4 - h)) / (2 * h)`. Each tenfold cut in h should shrink the error about a hundredfold.',
            solution: `import math

for h in [0.1, 0.01, 0.001]:
    est = (math.sqrt(4 + h) - math.sqrt(4 - h)) / (2 * h)
    print(f'h = {h}: estimate = {est:.7f}, error = {est - 0.25:.2e}')`,
            output: `h = 0.1: estimate = 0.2500195, error = 1.95e-05
h = 0.01: estimate = 0.2500002, error = 1.95e-07
h = 0.001: estimate = 0.2500000, error = 1.95e-09`
          }
        ]
      },
      {
        id: 'calc-derivative-definition',
        title: 'The derivative from first principles',
        summary: 'Define the derivative as a limit, differentiate x², x³, 1/x and √x from first principles, read the derivative as a function in several notations, and recognise where a derivative does not exist.',
        blocks: [
          { t: 'p', text: 'In the last lesson the speed of the falling ball at t = 2 came out as a limit of average speeds: lim h→0 (s(2 + h) − s(2))/h = 19.6 m/s. Nothing about that calculation was special to t = 2. If we do it at a general time t, we get the speed at **every** instant at once, as a new function of t. That new function is the **derivative**, and computing it straight from the limit is called differentiating **from first principles**.' },
          { t: 'box', kind: 'definition', title: 'The derivative', text: [
            'The **derivative** of f at x is `f′(x) = lim h→0 (f(x + h) − f(x)) / h`, provided this limit exists. When it does, f is **differentiable** at x.',
            'An equivalent form, writing z = x + h: `f′(a) = lim z→a (f(z) − f(a)) / (z − a)`.',
            'f′(a) is the gradient of the tangent to y = f(x) at (a, f(a)), and the tangent line is `y = f(a) + f′(a)(x − a)`.',
            'Doing this at every x defines a new function f′, the **derived function** or simply the derivative of f.'
          ] },
          { t: 'box', kind: 'method', title: 'Differentiating from first principles', text: [
            '1. Write down f(x + h), expanding or simplifying it.',
            '2. Subtract f(x). Every term without an h should cancel.',
            '3. Divide by h. Simplify until no h is left in a denominator: factorise, combine fractions, or use a conjugate.',
            '4. Let h → 0. What remains is f′(x).'
          ] },
          { t: 'p', text: 'Try it on f(x) = x². Step 1: (x + h)² = x² + 2xh + h². Step 2: subtract x² to leave 2xh + h². Step 3: divide by h to get 2x + h. Step 4: as h → 0 this tends to 2x. So **the derivative of x² is 2x**: at x = 1 the gradient is 2 (the tangent in the last lesson\'s chart), at x = 3 it is 6, and at x = −1 it is −2, sloping down. The single formula 2x holds all the tangent gradients of the parabola.' },
          { t: 'example', title: 'The derivative of x³', question: 'Differentiate f(x) = x³ from first principles.', steps: [
            'Expand: (x + h)³ = x³ + 3x²h + 3xh² + h³ (the binomial coefficients 1, 3, 3, 1).',
            'Subtract f(x) = x³: f(x + h) − f(x) = 3x²h + 3xh² + h³.',
            'Divide by h: (f(x + h) − f(x))/h = 3x² + 3xh + h².',
            'Let h → 0: both 3xh and h² → 0, leaving 3x².',
            'Check against the last lesson: at x = 2 this gives 12, the gradient we estimated there with forward and central differences.'
          ], answer: 'If f(x) = x³ then f′(x) = 3x².' },
          { t: 'example', title: 'The derivative of 1/x', question: 'Differentiate f(x) = 1/x from first principles, for x ≠ 0.', steps: [
            'f(x + h) − f(x) = 1/(x + h) − 1/x. Put it over a common denominator: (x − (x + h))/(x(x + h)) = −h/(x(x + h)).',
            'Divide by h: (f(x + h) − f(x))/h = −1/(x(x + h)). The troublesome h in the denominator has gone.',
            'Let h → 0: x + h → x, so the limit is −1/(x × x) = −1/x².',
            'Sense check: the gradient is negative everywhere, matching the graph of 1/x, which falls on both branches. It is steep near 0 and flattens out far away.'
          ], answer: 'If f(x) = 1/x then f′(x) = −1/x² (x ≠ 0).' },
          { t: 'example', title: 'The derivative of √x', question: 'Differentiate f(x) = √x from first principles, for x > 0.', steps: [
            'The difference quotient is (√(x + h) − √x)/h. Substituting h = 0 gives 0/0, and nothing factorises.',
            'Multiply top and bottom by the conjugate √(x + h) + √x. The top becomes (x + h) − x = h.',
            'So the quotient equals h/(h(√(x + h) + √x)) = 1/(√(x + h) + √x).',
            'Let h → 0: the limit is 1/(√x + √x) = 1/(2√x).',
            'Note the restriction x > 0: at x = 0 the formula would divide by zero. The graph of √x has a vertical tangent there.'
          ], answer: 'If f(x) = √x then f′(x) = 1/(2√x) (x > 0).' },
          { t: 'p', text: 'Line up the four results in index form: x² → 2x¹, x³ → 3x², x^(−1) → −1x^(−2), x^(½) → ½x^(−½). Each time the power comes down in front and the new power is one less. That pattern is the **power rule**, `d/dx xⁿ = nxⁿ⁻¹`, which the next lesson proves in general so you never have to repeat these limits.' },
          {
            t: 'code',
            title: 'Checking the four formulas numerically',
            code: `import math

def central(f, x, h=1e-5):
    return (f(x + h) - f(x - h)) / (2 * h)

pairs = [
    ('x²', lambda x: x * x, lambda x: 2 * x),
    ('x³', lambda x: x * x * x, lambda x: 3 * x * x),
    ('1/x', lambda x: 1 / x, lambda x: -1 / (x * x)),
    ('√x', math.sqrt, lambda x: 1 / (2 * math.sqrt(x))),
]
for name, f, fprime in pairs:
    for x in [0.5, 2.0]:
        num = central(f, x)
        print(f'{name:3} at x = {x}: numerical {num:10.6f}'
              f'   formula {fprime(x):10.6f}')`,
            output: `x²  at x = 0.5: numerical   1.000000   formula   1.000000
x²  at x = 2.0: numerical   4.000000   formula   4.000000
x³  at x = 0.5: numerical   0.750000   formula   0.750000
x³  at x = 2.0: numerical  12.000000   formula  12.000000
1/x at x = 0.5: numerical  -4.000000   formula  -4.000000
1/x at x = 2.0: numerical  -0.250000   formula  -0.250000
√x  at x = 0.5: numerical   0.707107   formula   0.707107
√x  at x = 2.0: numerical   0.353553   formula   0.353553`,
            explain: [
              'Each `lambda` is a one-line function: the second item in each row is f and the third is the formula for f′ found from first principles.',
              '`central` is the central difference from the last lesson with h = 10⁻⁵, close to its best step. Its error is far below the 6 decimal places printed.',
              'Every pair agrees, so the algebra in the worked examples is confirmed at these points. Agreement at a few points is evidence, not proof: the proof is the limit calculation.'
            ]
          },
          { t: 'p', text: 'Because f′ is a function, it has its own graph, and the two graphs tell one story. Where f is increasing, its tangents slope upwards, so f′(x) > 0; where f is decreasing, f′(x) < 0; and where the graph of f is momentarily flat, at a peak or a trough, f′(x) = 0. The steeper f is, the larger |f′(x)|. The chart shows f(x) = x³ − 3x, whose derivative (by the results above) is 3x² − 3: the dashed curve is below zero exactly where f is falling, between x = −1 and x = 1.' },
          { t: 'chart', chart: {
            title: 'f(x) = x³ − 3x and its derivative f′(x) = 3x² − 3',
            xlabel: 'x',
            ylabel: 'y',
            series: [
              { kind: 'line', x: [-2.2, -2.15, -2.1, -2.05, -2, -1.95, -1.9, -1.85, -1.8, -1.75, -1.7, -1.65, -1.6, -1.55, -1.5, -1.45, -1.4, -1.35, -1.3, -1.25, -1.2, -1.15, -1.1, -1.05, -1, -0.95, -0.9, -0.85, -0.8, -0.75, -0.7, -0.65, -0.6, -0.55, -0.5, -0.45, -0.4, -0.35, -0.3, -0.25, -0.2, -0.15, -0.1, -0.05, 0, 0.05, 0.1, 0.15, 0.2, 0.25, 0.3, 0.35, 0.4, 0.45, 0.5, 0.55, 0.6, 0.65, 0.7, 0.75, 0.8, 0.85, 0.9, 0.95, 1, 1.05, 1.1, 1.15, 1.2, 1.25, 1.3, 1.35, 1.4, 1.45, 1.5, 1.55, 1.6, 1.65, 1.7, 1.75, 1.8, 1.85, 1.9, 1.95, 2, 2.05, 2.1, 2.15, 2.2], y: [-4.048, -3.488, -2.961, -2.465, -2, -1.565, -1.159, -0.7816, -0.432, -0.1094, 0.187, 0.4579, 0.704, 0.9261, 1.125, 1.301, 1.456, 1.59, 1.703, 1.797, 1.872, 1.929, 1.969, 1.992, 2, 1.993, 1.971, 1.936, 1.888, 1.828, 1.757, 1.675, 1.584, 1.484, 1.375, 1.259, 1.136, 1.007, 0.873, 0.7344, 0.592, 0.4466, 0.299, 0.1499, 0, -0.1499, -0.299, -0.4466, -0.592, -0.7344, -0.873, -1.007, -1.136, -1.259, -1.375, -1.484, -1.584, -1.675, -1.757, -1.828, -1.888, -1.936, -1.971, -1.993, -2, -1.992, -1.969, -1.929, -1.872, -1.797, -1.703, -1.59, -1.456, -1.301, -1.125, -0.9261, -0.704, -0.4579, -0.187, 0.1094, 0.432, 0.7816, 1.159, 1.565, 2, 2.465, 2.961, 3.488, 4.048], label: 'f(x) = x³ − 3x' },
              { kind: 'line', x: [-2.2, -2.15, -2.1, -2.05, -2, -1.95, -1.9, -1.85, -1.8, -1.75, -1.7, -1.65, -1.6, -1.55, -1.5, -1.45, -1.4, -1.35, -1.3, -1.25, -1.2, -1.15, -1.1, -1.05, -1, -0.95, -0.9, -0.85, -0.8, -0.75, -0.7, -0.65, -0.6, -0.55, -0.5, -0.45, -0.4, -0.35, -0.3, -0.25, -0.2, -0.15, -0.1, -0.05, 0, 0.05, 0.1, 0.15, 0.2, 0.25, 0.3, 0.35, 0.4, 0.45, 0.5, 0.55, 0.6, 0.65, 0.7, 0.75, 0.8, 0.85, 0.9, 0.95, 1, 1.05, 1.1, 1.15, 1.2, 1.25, 1.3, 1.35, 1.4, 1.45, 1.5, 1.55, 1.6, 1.65, 1.7, 1.75, 1.8, 1.85, 1.9, 1.95, 2, 2.05, 2.1, 2.15, 2.2], y: [11.52, 10.87, 10.23, 9.608, 9, 8.408, 7.83, 7.268, 6.72, 6.188, 5.67, 5.168, 4.68, 4.208, 3.75, 3.308, 2.88, 2.468, 2.07, 1.688, 1.32, 0.9675, 0.63, 0.3075, 0, -0.2925, -0.57, -0.8325, -1.08, -1.312, -1.53, -1.732, -1.92, -2.092, -2.25, -2.392, -2.52, -2.632, -2.73, -2.812, -2.88, -2.933, -2.97, -2.993, -3, -2.992, -2.97, -2.933, -2.88, -2.812, -2.73, -2.632, -2.52, -2.392, -2.25, -2.092, -1.92, -1.733, -1.53, -1.312, -1.08, -0.8325, -0.57, -0.2925, 0, 0.3075, 0.63, 0.9675, 1.32, 1.688, 2.07, 2.468, 2.88, 3.308, 3.75, 4.207, 4.68, 5.167, 5.67, 6.188, 6.72, 7.268, 7.83, 8.408, 9, 9.608, 10.23, 10.87, 11.52], label: 'f′(x) = 3x² − 3', dashed: true },
              { kind: 'line', x: [-2.2, 2.2], y: [0, 0], label: 'y = 0' }
            ],
            marks: [{ x: -1, y: 2, label: 'f flat: (−1, 2)' }, { x: 1, y: -2, label: 'f flat: (1, −2)' }, { x: -1, y: 0, label: 'f′(−1) = 0' }, { x: 1, y: 0, label: 'f′(1) = 0' }]
          } },
          { t: 'p', text: '**Notation.** Several notations are in use and you need all of them. Lagrange\'s `f′(x)` (read "f prime of x") is compact. Leibniz\'s `dy/dx` (read "dee y by dee x") recalls Δy/Δx with the changes made infinitely small; for a named function write `d/dx f(x)` or `df/dx`. Its value at a point is written f′(2) or dy/dx at x = 2. Newton\'s dot is used for rates with respect to time in physics: ẋ = dx/dt. Each says the same thing: the rate of change of the output with respect to the input.' },
          { t: 'p', text: 'Leibniz notation shows the units: if y is in metres and x in seconds, dy/dx is in metres per second. It also reminds you which variable you are differentiating with respect to: if V = πr²h, then dV/dr and dV/dh are different rates (the subject of Partial derivatives, much later). dy/dx is not a fraction, but it behaves like one so often that later lessons (the chain rule, separating variables) will use it almost as one, with care.' },
          { t: 'example', title: 'The top of a throw', question: 'A ball is thrown straight up at 20 m/s, so its height is y(t) = 20t − 4.9t² metres. Find its velocity v(t) = dy/dt from first principles, and the greatest height.', steps: [
            'y(t + h) − y(t) = 20(t + h) − 4.9(t + h)² − 20t + 4.9t² = 20h − 9.8th − 4.9h².',
            'Divide by h: 20 − 9.8t − 4.9h. Let h → 0: v(t) = dy/dt = 20 − 9.8t m/s.',
            'Read it: v(0) = 20 m/s (the throwing speed), the velocity falls by 9.8 m/s every second (gravity), and it becomes negative once the ball is on its way down.',
            'At the top the ball is momentarily at rest: 20 − 9.8t = 0, so t = 20/9.8 ≈ 2.041 s.',
            'Height there: y = 20 × 2.041 − 4.9 × 2.041² ≈ 40.816 − 20.408 = 20.408 m (exactly 400/19.6).'
          ], answer: 'v(t) = 20 − 9.8t m/s; the ball reaches about 20.41 m after about 2.04 s.' },
          {
            t: 'code',
            title: 'The derivative as a function',
            code: `from bedrock import plot, show

def derivative(f, h=1e-5):
    """Return a new function: the central-difference f′."""
    def fprime(x):
        return (f(x + h) - f(x - h)) / (2 * h)
    return fprime

def f(x):
    return x*x*x - 3*x

df = derivative(f)
for x in [-2, -1, 0, 1, 2]:
    print(f'x = {x:2d}: f = {f(x):3d}, numerical f′ = {df(x):7.4f},'
          f' 3x² − 3 = {3*x*x - 3:2d}')

xs = [-2.2 + 4.4 * i / 100 for i in range(101)]
plot(xs, [f(x) for x in xs], label='f(x) = x³ − 3x')
plot(xs, [df(x) for x in xs], label='f′(x)')
show(title='A function and its derivative', xlabel='x', ylabel='y')`,
            output: `x = -2: f =  -2, numerical f′ =  9.0000, 3x² − 3 =  9
x = -1: f =   2, numerical f′ =  0.0000, 3x² − 3 =  0
x =  0: f =   0, numerical f′ = -3.0000, 3x² − 3 = -3
x =  1: f =  -2, numerical f′ =  0.0000, 3x² − 3 =  0
x =  2: f =   2, numerical f′ =  9.0000, 3x² − 3 =  9`,
            explain: [
              '`derivative(f)` does not return a number: it builds and returns a whole new function, `fprime`. That mirrors the maths, where differentiating turns the function f into the function f′.',
              'The table shows f′ = 0 at x = ±1, exactly where f has its peak (−1, 2) and trough (1, −2). At x = 0, f′ = −3: the graph passes through the origin sloping down, three times as steeply as the line y = −x.',
              'In the graph, f′ is positive (above the axis) where f climbs and negative where f falls. Using f′ to find peaks and troughs is the heart of Curve sketching and Optimisation in Using derivatives.'
            ]
          },
          { t: 'p', text: '**Where derivatives fail.** A derivative is a limit, and limits can fail to exist. There are three classic shapes. At a **corner**, like y = |x| at 0, the difference quotient |h|/h is +1 for h > 0 and −1 for h < 0: the one-sided limits differ. At a **cusp**, like y = x^(2/3) at 0, the quotient h^(−1/3) heads to +∞ from the right and −∞ from the left: the two sides of the graph meet in a sharp point. At a **vertical tangent**, like y = ∛x at 0, the quotient h^(−2/3) → +∞ from both sides: the tangent exists but is vertical, and its gradient is not a number.' },
          { t: 'chart', chart: {
            title: 'Three ways for a derivative to fail at x = 0',
            xlabel: 'x',
            ylabel: 'y',
            series: [
              { kind: 'line', x: [-1, -0.975, -0.95, -0.925, -0.9, -0.875, -0.85, -0.825, -0.8, -0.775, -0.75, -0.725, -0.7, -0.675, -0.65, -0.625, -0.6, -0.575, -0.55, -0.525, -0.5, -0.475, -0.45, -0.425, -0.4, -0.375, -0.35, -0.325, -0.3, -0.275, -0.25, -0.225, -0.2, -0.175, -0.15, -0.125, -0.1, -0.075, -0.05, -0.025, 0, 0.025, 0.05, 0.075, 0.1, 0.125, 0.15, 0.175, 0.2, 0.225, 0.25, 0.275, 0.3, 0.325, 0.35, 0.375, 0.4, 0.425, 0.45, 0.475, 0.5, 0.525, 0.55, 0.575, 0.6, 0.625, 0.65, 0.675, 0.7, 0.725, 0.75, 0.775, 0.8, 0.825, 0.85, 0.875, 0.9, 0.925, 0.95, 0.975, 1], y: [1, 0.975, 0.95, 0.925, 0.9, 0.875, 0.85, 0.825, 0.8, 0.775, 0.75, 0.725, 0.7, 0.675, 0.65, 0.625, 0.6, 0.575, 0.55, 0.525, 0.5, 0.475, 0.45, 0.425, 0.4, 0.375, 0.35, 0.325, 0.3, 0.275, 0.25, 0.225, 0.2, 0.175, 0.15, 0.125, 0.1, 0.075, 0.05, 0.025, 0, 0.025, 0.05, 0.075, 0.1, 0.125, 0.15, 0.175, 0.2, 0.225, 0.25, 0.275, 0.3, 0.325, 0.35, 0.375, 0.4, 0.425, 0.45, 0.475, 0.5, 0.525, 0.55, 0.575, 0.6, 0.625, 0.65, 0.675, 0.7, 0.725, 0.75, 0.775, 0.8, 0.825, 0.85, 0.875, 0.9, 0.925, 0.95, 0.975, 1], label: 'corner: y = |x|' },
              { kind: 'line', x: [-1, -0.975, -0.95, -0.925, -0.9, -0.875, -0.85, -0.825, -0.8, -0.775, -0.75, -0.725, -0.7, -0.675, -0.65, -0.625, -0.6, -0.575, -0.55, -0.525, -0.5, -0.475, -0.45, -0.425, -0.4, -0.375, -0.35, -0.325, -0.3, -0.275, -0.25, -0.225, -0.2, -0.175, -0.15, -0.125, -0.1, -0.075, -0.05, -0.025, 0, 0.025, 0.05, 0.075, 0.1, 0.125, 0.15, 0.175, 0.2, 0.225, 0.25, 0.275, 0.3, 0.325, 0.35, 0.375, 0.4, 0.425, 0.45, 0.475, 0.5, 0.525, 0.55, 0.575, 0.6, 0.625, 0.65, 0.675, 0.7, 0.725, 0.75, 0.775, 0.8, 0.825, 0.85, 0.875, 0.9, 0.925, 0.95, 0.975, 1], y: [1, 0.9833, 0.9664, 0.9494, 0.9322, 0.9148, 0.8973, 0.8796, 0.8618, 0.8437, 0.8255, 0.807, 0.7884, 0.7695, 0.7504, 0.731, 0.7114, 0.6915, 0.6713, 0.6508, 0.63, 0.6088, 0.5872, 0.5653, 0.5429, 0.52, 0.4966, 0.4727, 0.4481, 0.4229, 0.3969, 0.3699, 0.342, 0.3129, 0.2823, 0.25, 0.2154, 0.1778, 0.1357, 0.0855, 0, 0.0855, 0.1357, 0.1778, 0.2154, 0.25, 0.2823, 0.3129, 0.342, 0.3699, 0.3969, 0.4229, 0.4481, 0.4727, 0.4966, 0.52, 0.5429, 0.5653, 0.5872, 0.6088, 0.63, 0.6508, 0.6713, 0.6915, 0.7114, 0.731, 0.7504, 0.7695, 0.7884, 0.807, 0.8255, 0.8437, 0.8618, 0.8796, 0.8973, 0.9148, 0.9322, 0.9494, 0.9664, 0.9833, 1], label: 'cusp: y = x^(2/3)' },
              { kind: 'line', x: [-1, -0.975, -0.95, -0.925, -0.9, -0.875, -0.85, -0.825, -0.8, -0.775, -0.75, -0.725, -0.7, -0.675, -0.65, -0.625, -0.6, -0.575, -0.55, -0.525, -0.5, -0.475, -0.45, -0.425, -0.4, -0.375, -0.35, -0.325, -0.3, -0.275, -0.25, -0.225, -0.2, -0.175, -0.15, -0.125, -0.1, -0.075, -0.05, -0.025, 0, 0.025, 0.05, 0.075, 0.1, 0.125, 0.15, 0.175, 0.2, 0.225, 0.25, 0.275, 0.3, 0.325, 0.35, 0.375, 0.4, 0.425, 0.45, 0.475, 0.5, 0.525, 0.55, 0.575, 0.6, 0.625, 0.65, 0.675, 0.7, 0.725, 0.75, 0.775, 0.8, 0.825, 0.85, 0.875, 0.9, 0.925, 0.95, 0.975, 1], y: [-1, -0.9916, -0.983, -0.9743, -0.9655, -0.9565, -0.9473, -0.9379, -0.9283, -0.9185, -0.9086, -0.8984, -0.8879, -0.8772, -0.8662, -0.855, -0.8434, -0.8316, -0.8193, -0.8067, -0.7937, -0.7802, -0.7663, -0.7518, -0.7368, -0.7211, -0.7047, -0.6875, -0.6694, -0.6503, -0.63, -0.6082, -0.5848, -0.5593, -0.5313, -0.5, -0.4642, -0.4217, -0.3684, -0.2924, 0, 0.2924, 0.3684, 0.4217, 0.4642, 0.5, 0.5313, 0.5593, 0.5848, 0.6082, 0.63, 0.6503, 0.6694, 0.6875, 0.7047, 0.7211, 0.7368, 0.7518, 0.7663, 0.7802, 0.7937, 0.8067, 0.8193, 0.8316, 0.8434, 0.855, 0.8662, 0.8772, 0.8879, 0.8984, 0.9086, 0.9185, 0.9283, 0.9379, 0.9473, 0.9565, 0.9655, 0.9743, 0.983, 0.9916, 1], label: 'vertical tangent: y = ∛x' }
            ],
            marks: [{ x: 0, y: 0, label: 'no derivative at 0' }]
          } },
          { t: 'box', kind: 'theorem', title: 'Differentiable implies continuous', text: [
            'If f is differentiable at a, then f is continuous at a.',
            'Proof: for h ≠ 0, f(a + h) − f(a) = [(f(a + h) − f(a))/h] × h. As h → 0 the bracket tends to f′(a) and h tends to 0, so by the product law the right side tends to f′(a) × 0 = 0. Hence f(a + h) → f(a), which is continuity at a.',
            'The converse is false: |x| is continuous at 0 but not differentiable there. Continuity means no gaps; differentiability asks for more, a well-defined direction.'
          ] },
          { t: 'p', text: 'So the fourth way to fail is any discontinuity at all: a jump, a hole or an asymptote rules out a derivative at that point. In practice, functions built from the standard families are differentiable everywhere in their domains except at isolated points where something special happens, such as the corner of an absolute value, the zero of a root, or the join of a piecewise definition. In nature, sharp corners appear when something changes abruptly: a bouncing ball\'s velocity flips sign in an instant, so its height graph has a corner at each bounce.' },
          {
            t: 'code',
            title: 'Difference quotients that refuse to settle',
            code: `import math

def quotients(f):
    return [(f(h) - f(0)) / h for h in [0.1, 0.001, -0.001, -0.1]]

shapes = [
    ('|x|', abs),
    ('x^(2/3)', lambda x: math.cbrt(x) ** 2),
    ('∛x', math.cbrt),
    ('x|x|', lambda x: x * abs(x)),
]
print('h:          0.1     0.001    -0.001      -0.1')
for name, f in shapes:
    q = quotients(f)
    print(f'{name:8}' + ''.join(f'{v:10.4f}' for v in q))`,
            output: `h:          0.1     0.001    -0.001      -0.1
|x|         1.0000    1.0000   -1.0000   -1.0000
x^(2/3)     2.1544   10.0000  -10.0000   -2.1544
∛x          4.6416  100.0000  100.0000    4.6416
x|x|        0.1000    0.0010    0.0010    0.1000`,
            explain: [
              '`math.cbrt` is the real cube root, which works for negative numbers too (raising a negative number to the power 1/3 with `**` would give a complex result in Python).',
              '|x| gives +1 from the right and −1 from the left: a corner. x^(2/3) gives values growing in size with opposite signs: a cusp. ∛x gives large positive values from both sides: a vertical tangent.',
              'x|x| is the surprise: its quotients equal |h| and tend to 0 from both sides, so it **is** differentiable at 0 with derivative 0, even though it is built from |x|.'
            ]
          },
          { t: 'check', q: 'Is f(x) = x|x| differentiable at 0? Is g(x) = |x − 3| differentiable at 3?', a: 'f: (f(h) − f(0))/h = h|h|/h = |h| → 0 from both sides, so yes, f′(0) = 0. g: (g(3 + h) − g(3))/h = |h|/h, which is +1 for h > 0 and −1 for h < 0, so g has a corner at 3 and is not differentiable there.' },
          { t: 'note', text: 'Pitfalls. (1) Do not let h → 0 until the h in the denominator has cancelled: substituting early just gives 0/0. (2) f′(a) is a number but f′ is a function: "find the derivative" usually means the function. (3) A function can be continuous without being differentiable (corners, cusps), but never differentiable without being continuous.' }
        ],
        practice: [
          {
            q: 'Differentiate f(x) = 3x² − 5x from first principles.',
            a: 'f(x + h) = 3(x + h)² − 5(x + h) = 3x² + 6xh + 3h² − 5x − 5h. Subtract f(x): 6xh + 3h² − 5h. Divide by h: 6x + 3h − 5. Let h → 0: f′(x) = 6x − 5.'
          },
          {
            q: 'Differentiate f(x) = 1/(x + 2) from first principles.',
            a: 'f(x + h) − f(x) = 1/(x + h + 2) − 1/(x + 2) = ((x + 2) − (x + h + 2))/((x + h + 2)(x + 2)) = −h/((x + h + 2)(x + 2)). Divide by h: −1/((x + h + 2)(x + 2)). Let h → 0: f′(x) = −1/(x + 2)², for x ≠ −2.'
          },
          {
            q: 'Find the tangent to y = √x at x = 9 and use it to estimate √10.',
            a: 'f(9) = 3 and f′(9) = 1/(2√9) = 1/6. Tangent: y = 3 + (x − 9)/6, that is y = x/6 + 3/2. At x = 10: y = 10/6 + 1.5 ≈ 3.1667. The true value is √10 ≈ 3.1623, so the tangent line gives a good estimate close to x = 9 (the idea of linear approximation, met again in Using derivatives).'
          },
          {
            q: 'Where is f(x) = |x² − 4| not differentiable? Find the one-sided derivatives there.',
            a: 'x² − 4 changes sign at x = ±2, so f has corners there; elsewhere it is ± a polynomial and is differentiable. For |x| > 2, f(x) = x² − 4 with derivative 2x; for |x| < 2, f(x) = 4 − x² with derivative −2x. At x = 2 the left derivative is −4 and the right derivative is 4; at x = −2 the left derivative is −4 and the right derivative is 4. So f is not differentiable at x = 2 or x = −2.'
          }
        ],
        exercises: [
          {
            task: 'Write `central(f, x, h)` and use it with h = 1e-5 to estimate the derivative of f(x) = 1/x at x = 0.5, 1 and 2. Print lines exactly like `x = 0.5: numerical = -4.000000, exact = -4.000000`, where exact comes from the first-principles result f′(x) = −1/x².',
            starter: `def f(x):
    return 1 / x

def central(f, x, h):
    return 0.0        # the central difference quotient

for x in [0.5, 1, 2]:
    num = central(f, x, 1e-5)
    exact = 0.0       # −1/x²
    print(f'x = {x}: numerical = {num:.6f}, exact = {exact:.6f}')`,
            hint: 'The central difference is `(f(x + h) - f(x - h)) / (2 * h)` and the exact value is `-1 / x**2`.',
            solution: `def f(x):
    return 1 / x

def central(f, x, h):
    return (f(x + h) - f(x - h)) / (2 * h)

for x in [0.5, 1, 2]:
    num = central(f, x, 1e-5)
    exact = -1 / x**2
    print(f'x = {x}: numerical = {num:.6f}, exact = {exact:.6f}')`,
            output: `x = 0.5: numerical = -4.000000, exact = -4.000000
x = 1: numerical = -1.000000, exact = -1.000000
x = 2: numerical = -0.250000, exact = -0.250000`
          },
          {
            task: 'Using f′(x) = 1/(2√x), find the tangent line y = mx + c to y = √x at x = a for a = 1, 4 and 9. Print lines exactly like `a = 4: y = 0.2500x + 1.0000` (4 decimal places).',
            starter: `import math

for a in [1, 4, 9]:
    m = 0.0           # gradient f′(a)
    c = 0.0           # intercept: the line passes through (a, √a)
    print(f'a = {a}: y = {m:.4f}x + {c:.4f}')`,
            hint: 'm = 1/(2√a). The tangent y = √a + m(x − a) has intercept c = √a − m × a.',
            solution: `import math

for a in [1, 4, 9]:
    m = 1 / (2 * math.sqrt(a))
    c = math.sqrt(a) - m * a
    print(f'a = {a}: y = {m:.4f}x + {c:.4f}')`,
            output: `a = 1: y = 0.5000x + 0.5000
a = 4: y = 0.2500x + 1.0000
a = 9: y = 0.1667x + 1.5000`
          },
          {
            task: 'A ball thrown up at 20 m/s has height y(t) = 20t − 4.9t² and velocity v(t) = 20 − 9.8t. Print the velocities at t = 0, 1 and 2 on one line exactly like `v(0) = 20.0, v(1) = 10.2, v(2) = 0.4` (1 decimal place), then the time when v = 0 and the height then, exactly like `top at t = 2.041 s, height 20.408 m` (3 decimal places).',
            starter: `def y(t):
    return 20 * t - 4.9 * t**2

def v(t):
    return 0.0        # the derivative of y

print(f'v(0) = {v(0):.1f}, v(1) = {v(1):.1f}, v(2) = {v(2):.1f}')
t_top = 0.0           # solve v(t) = 0
print(f'top at t = {t_top:.3f} s, height {y(t_top):.3f} m')`,
            hint: 'v(t) = 20 − 9.8t, which is zero when t = 20/9.8.',
            solution: `def y(t):
    return 20 * t - 4.9 * t**2

def v(t):
    return 20 - 9.8 * t

print(f'v(0) = {v(0):.1f}, v(1) = {v(1):.1f}, v(2) = {v(2):.1f}')
t_top = 20 / 9.8
print(f'top at t = {t_top:.3f} s, height {y(t_top):.3f} m')`,
            output: `v(0) = 20.0, v(1) = 10.2, v(2) = 0.4
top at t = 2.041 s, height 20.408 m`
          }
        ]
      },
      {
        id: 'calc-standard-derivatives',
        title: 'Standard derivatives',
        summary: 'Differentiate powers, sums and constant multiples, eˣ, ln x, sin x and cos x quickly, explain why each formula is true, and take second and higher derivatives.',
        blocks: [
          { t: 'p', text: 'Differentiating from first principles every time would be slow and error-prone. Instead we prove a handful of general results once and then differentiate almost anything in a line or two. This lesson proves the **power rule** and **linearity** and finds the derivatives of eˣ, ln x, sin x and cos x. With the product, quotient and chain rules of the next part (Rules of differentiation), that is all you need. It is the Learn-tab topic Differentiation, now with the reasons.' },
          { t: 'box', kind: 'rule', title: 'The power rule', text: [
            '`d/dx xⁿ = nxⁿ⁻¹`: bring the power down in front, then reduce the power by one.',
            'It holds for every real n (where xⁿ is defined). Special cases: d/dx x = 1 and d/dx c = 0 for any constant c, since a constant graph is flat.',
            'Examples: d/dx x⁷ = 7x⁶, d/dx x^(−2) = −2x^(−3), d/dx x^(3/2) = (3/2)x^(½).'
          ] },
          { t: 'p', text: '**Why it is true for n = 1, 2, 3, …** Use the second form of the derivative, f′(a) = lim x→a (f(x) − f(a))/(x − a), and the factorisation `xⁿ − aⁿ = (x − a)(xⁿ⁻¹ + xⁿ⁻²a + xⁿ⁻³a² + … + aⁿ⁻¹)`, which you can check by multiplying out (all the middle terms cancel in pairs). Dividing by x − a leaves a bracket of n terms. As x → a every term becomes aⁿ⁻¹, so the limit is n × aⁿ⁻¹. That proves d/dx xⁿ = nxⁿ⁻¹ for every positive whole number n.' },
          { t: 'p', text: 'For other powers we already have evidence: the last lesson found d/dx x^(−1) = −x^(−2) and d/dx x^(½) = ½x^(−½) from first principles, and both fit the pattern. The general proofs come in the next part (negative powers with the quotient rule, any real power by writing xⁿ = e^(n ln x) and using the chain rule). Until then, use the rule freely for all n.' },
          { t: 'box', kind: 'rule', title: 'Linearity', text: [
            'Sum rule: `(f + g)′ = f′ + g′`. Constant multiple rule: `(cf)′ = c f′`.',
            'Why: the difference quotient of f + g is the sum of the two difference quotients, and the difference quotient of cf is c times that of f. The limit laws then pass the sum and the constant through the limit.',
            'So a sum is differentiated term by term. Note there is **no** such simple rule for products or quotients: (fg)′ is not f′g′.'
          ] },
          { t: 'example', title: 'Term by term, in index form', question: 'Differentiate y = 4x³ − 5x² + 7x − 2 + 3/x − 6√x.', steps: [
            'First rewrite every term as a power of x (the Laws of indices): 3/x = 3x^(−1) and 6√x = 6x^(½).',
            'So y = 4x³ − 5x² + 7x − 2 + 3x^(−1) − 6x^(½).',
            'Differentiate term by term: 4 × 3x² = 12x²; −5 × 2x = −10x; 7 × 1 = 7; the constant −2 gives 0.',
            '3 × (−1)x^(−2) = −3x^(−2) and −6 × ½x^(−½) = −3x^(−½).',
            'Write the answer back in familiar form: −3x^(−2) = −3/x² and −3x^(−½) = −3/√x.'
          ], answer: 'dy/dx = 12x² − 10x + 7 − 3/x² − 3/√x' },
          { t: 'example', title: 'Simplify before you differentiate', question: 'Differentiate y = (x² + 3)²/x and find the gradient at x = 1.', steps: [
            'There is no rule yet for a quotient, but algebra turns this into a sum. Expand the top: (x² + 3)² = x⁴ + 6x² + 9.',
            'Divide each term by x: y = x³ + 6x + 9x^(−1).',
            'Differentiate: dy/dx = 3x² + 6 − 9x^(−2) = 3x² + 6 − 9/x².',
            'At x = 1: 3 + 6 − 9 = 0. The graph is flat there; indeed y(1) = 16 is the lowest value of y for x > 0, which Using derivatives will teach you to prove.'
          ], answer: 'dy/dx = 3x² + 6 − 9/x², which is 0 at x = 1' },
          { t: 'p', text: '**The exponential function.** For y = aˣ with a > 0, the difference quotient is `(aˣ⁺ʰ − aˣ)/h = aˣ × (aʰ − 1)/h`. The factor aˣ does not depend on h, so everything hinges on one number: k(a) = lim h→0 (aʰ − 1)/h, the gradient of aˣ where it crosses the y-axis at x = 0. Whatever its value, d/dx aˣ = k(a) × aˣ: **the gradient of an exponential is proportional to its height**. That is why exponentials describe growth whose rate is proportional to size.' },
          { t: 'p', text: 'Numerically k(2) ≈ 0.693 and k(3) ≈ 1.099. Somewhere between 2 and 3 there is a base for which the constant is exactly 1. That base is **e**, and this is its cleanest definition: e is the number for which the graph of eˣ has gradient 1 at x = 0. It agrees with the limit from the lesson on limits: if (eʰ − 1)/h ≈ 1 for small h then eʰ ≈ 1 + h, so e ≈ (1 + h)^(1/h), and with h = 1/n this is (1 + 1/n)ⁿ → e. With this base, d/dx eˣ = eˣ: **eˣ is its own derivative**.' },
          { t: 'chart', chart: {
            title: 'The gradient of aˣ at x = 0, for different bases a',
            xlabel: 'base a',
            ylabel: 'gradient of aˣ at x = 0',
            series: [
              { kind: 'line', x: [1.2, 1.24, 1.28, 1.32, 1.36, 1.4, 1.44, 1.48, 1.52, 1.56, 1.6, 1.64, 1.68, 1.72, 1.76, 1.8, 1.84, 1.88, 1.92, 1.96, 2, 2.04, 2.08, 2.12, 2.16, 2.2, 2.24, 2.28, 2.32, 2.36, 2.4, 2.44, 2.48, 2.52, 2.56, 2.6, 2.64, 2.68, 2.72, 2.76, 2.8, 2.84, 2.88, 2.92, 2.96, 3, 3.04, 3.08, 3.12, 3.16, 3.2, 3.24, 3.28, 3.32, 3.36, 3.4, 3.44, 3.48, 3.52, 3.56, 3.6, 3.64, 3.68, 3.72, 3.76, 3.8, 3.84, 3.88, 3.92, 3.96, 4], y: [0.1823, 0.2151, 0.2469, 0.2776, 0.3075, 0.3365, 0.3646, 0.392, 0.4187, 0.4447, 0.47, 0.4947, 0.5188, 0.5423, 0.5653, 0.5878, 0.6098, 0.6313, 0.6523, 0.6729, 0.6931, 0.7129, 0.7324, 0.7514, 0.7701, 0.7885, 0.8065, 0.8242, 0.8416, 0.8587, 0.8755, 0.892, 0.9083, 0.9243, 0.94, 0.9555, 0.9708, 0.9858, 1.001, 1.015, 1.03, 1.044, 1.058, 1.072, 1.085, 1.099, 1.112, 1.125, 1.138, 1.151, 1.163, 1.176, 1.188, 1.2, 1.212, 1.224, 1.235, 1.247, 1.258, 1.27, 1.281, 1.292, 1.303, 1.314, 1.324, 1.335, 1.345, 1.356, 1.366, 1.376, 1.386], label: 'lim (aʰ − 1)/h' },
              { kind: 'line', x: [1.2, 4], y: [1, 1], label: 'gradient 1', dashed: true }
            ],
            marks: [{ x: 2, y: 0.6931, label: 'a = 2: 0.693' }, { x: 2.718, y: 1, label: 'a = e: exactly 1' }, { x: 3, y: 1.099, label: 'a = 3: 1.099' }]
          } },
          {
            t: 'code',
            title: 'The gradient of aˣ at 0 for different bases',
            code: `import math

def k(a, h=1e-5):
    """Gradient of a**x at x = 0, by a central difference."""
    return (a**h - a**(-h)) / (2 * h)

for a in [2, math.e, 3, 10]:
    print(f'a = {a:8.5f}: gradient at 0 = {k(a):.6f}'
          f'   ln a = {math.log(a):.6f}')`,
            output: `a =  2.00000: gradient at 0 = 0.693147   ln a = 0.693147
a =  2.71828: gradient at 0 = 1.000000   ln a = 1.000000
a =  3.00000: gradient at 0 = 1.098612   ln a = 1.098612
a = 10.00000: gradient at 0 = 2.302585   ln a = 2.302585`,
            explain: [
              '`k(a)` estimates lim h→0 (aʰ − 1)/h with the central difference from Rates of change, which is accurate to far more than the 6 places printed.',
              'For a = e the gradient is 1.000000, exactly as the definition of e requires; for a = 2 it is below 1 and for a = 3 above.',
              'The last column reveals that k(a) = ln a, so d/dx aˣ = aˣ ln a. You will prove this in the chain rule lesson by writing aˣ = e^(x ln a).'
            ]
          },
          { t: 'box', kind: 'rule', title: 'Exponentials and logarithms', text: [
            '`d/dx eˣ = eˣ` for all x.',
            '`d/dx ln x = 1/x` for x > 0.',
            'More generally d/dx aˣ = aˣ ln a (proved in the chain rule lesson). Note that ln means the natural logarithm, to base e.'
          ] },
          { t: 'p', text: '**The logarithm.** Since ln is the inverse of exp, its graph is the reflection of y = eˣ in the line y = x (the chart in the first lesson). Reflection swaps rise and run, so it turns a gradient m into 1/m. The point (x, ln x) on the log graph is the mirror image of the point (ln x, x) on the exponential graph, where the gradient is e^(ln x) = x. So the gradient of ln at x is 1/x.' },
          { t: 'p', text: 'Here is a limit argument too. (ln(x + h) − ln x)/h = (1/h) ln(1 + h/x). Put u = h/x, so 1/h = 1/(xu): the quotient is (1/x) × ln(1 + u)/u = (1/x) × ln((1 + u)^(1/u)). As h → 0, u → 0, and (1 + u)^(1/u) → e: this is the limit (1 + 1/n)ⁿ → e from the lesson on limits, which holds as u → 0 through all small values, not only u = 1/n. Since ln is continuous and ln e = 1, the quotient → 1/x. The lesson on implicit differentiation gives a third proof, and a general rule for inverse functions.' },
          { t: 'p', text: '**Sine and cosine.** Here the two limits proved in the lesson on limits are put to work: sin h / h → 1 and (cos h − 1)/h → 0 as h → 0, with h in radians. Use the addition formula sin(x + h) = sin x cos h + cos x sin h. Then the difference quotient is `(sin(x + h) − sin x)/h = sin x × (cos h − 1)/h + cos x × (sin h)/h`. As h → 0 this tends to sin x × 0 + cos x × 1 = cos x. In the same way cos(x + h) = cos x cos h − sin x sin h gives (cos(x + h) − cos x)/h → cos x × 0 − sin x × 1 = −sin x.' },
          { t: 'box', kind: 'rule', title: 'Trigonometric functions (x in radians)', text: [
            '`d/dx sin x = cos x` and `d/dx cos x = −sin x`.',
            'The minus sign: cos x starts at its peak at x = 0 and then falls, so its gradient is negative just after 0, where sin x is positive.',
            'In degrees every formula gains a factor π/180: d/dx sin(x°) = (π/180) cos(x°). That is the reason calculus always uses radians.'
          ] },
          { t: 'chart', chart: {
            title: 'The gradient of sin x is cos x',
            xlabel: 'x (radians)',
            ylabel: 'y',
            series: [
              { kind: 'line', x: [-3.142, -3.063, -2.985, -2.906, -2.827, -2.749, -2.67, -2.592, -2.513, -2.435, -2.356, -2.278, -2.199, -2.121, -2.042, -1.963, -1.885, -1.806, -1.728, -1.649, -1.571, -1.492, -1.414, -1.335, -1.257, -1.178, -1.1, -1.021, -0.9425, -0.8639, -0.7854, -0.7069, -0.6283, -0.5498, -0.4712, -0.3927, -0.3142, -0.2356, -0.1571, -0.07854, -4.441e-16, 0.07854, 0.1571, 0.2356, 0.3142, 0.3927, 0.4712, 0.5498, 0.6283, 0.7069, 0.7854, 0.8639, 0.9425, 1.021, 1.1, 1.178, 1.257, 1.335, 1.414, 1.492, 1.571, 1.649, 1.728, 1.806, 1.885, 1.963, 2.042, 2.121, 2.199, 2.278, 2.356, 2.435, 2.513, 2.592, 2.67, 2.749, 2.827, 2.906, 2.985, 3.063, 3.142, 3.22, 3.299, 3.377, 3.456, 3.534, 3.613, 3.691, 3.77, 3.848, 3.927, 4.006, 4.084, 4.163, 4.241, 4.32, 4.398, 4.477, 4.555, 4.634, 4.712, 4.791, 4.869, 4.948, 5.027, 5.105, 5.184, 5.262, 5.341, 5.419, 5.498, 5.576, 5.655, 5.733, 5.812, 5.89, 5.969, 6.048, 6.126, 6.205, 6.283], y: [-1.225e-16, -0.07846, -0.1564, -0.2334, -0.309, -0.3827, -0.454, -0.5225, -0.5878, -0.6494, -0.7071, -0.7604, -0.809, -0.8526, -0.891, -0.9239, -0.9511, -0.9724, -0.9877, -0.9969, -1, -0.9969, -0.9877, -0.9724, -0.9511, -0.9239, -0.891, -0.8526, -0.809, -0.7604, -0.7071, -0.6494, -0.5878, -0.5225, -0.454, -0.3827, -0.309, -0.2334, -0.1564, -0.07846, -4.441e-16, 0.07846, 0.1564, 0.2334, 0.309, 0.3827, 0.454, 0.5225, 0.5878, 0.6494, 0.7071, 0.7604, 0.809, 0.8526, 0.891, 0.9239, 0.9511, 0.9724, 0.9877, 0.9969, 1, 0.9969, 0.9877, 0.9724, 0.9511, 0.9239, 0.891, 0.8526, 0.809, 0.7604, 0.7071, 0.6494, 0.5878, 0.5225, 0.454, 0.3827, 0.309, 0.2334, 0.1564, 0.07846, 1.011e-15, -0.07846, -0.1564, -0.2334, -0.309, -0.3827, -0.454, -0.5225, -0.5878, -0.6494, -0.7071, -0.7604, -0.809, -0.8526, -0.891, -0.9239, -0.9511, -0.9724, -0.9877, -0.9969, -1, -0.9969, -0.9877, -0.9724, -0.9511, -0.9239, -0.891, -0.8526, -0.809, -0.7604, -0.7071, -0.6494, -0.5878, -0.5225, -0.454, -0.3827, -0.309, -0.2334, -0.1564, -0.07846, -2.449e-16], label: 'y = sin x' },
              { kind: 'line', x: [-3.142, -3.063, -2.985, -2.906, -2.827, -2.749, -2.67, -2.592, -2.513, -2.435, -2.356, -2.278, -2.199, -2.121, -2.042, -1.963, -1.885, -1.806, -1.728, -1.649, -1.571, -1.492, -1.414, -1.335, -1.257, -1.178, -1.1, -1.021, -0.9425, -0.8639, -0.7854, -0.7069, -0.6283, -0.5498, -0.4712, -0.3927, -0.3142, -0.2356, -0.1571, -0.07854, -4.441e-16, 0.07854, 0.1571, 0.2356, 0.3142, 0.3927, 0.4712, 0.5498, 0.6283, 0.7069, 0.7854, 0.8639, 0.9425, 1.021, 1.1, 1.178, 1.257, 1.335, 1.414, 1.492, 1.571, 1.649, 1.728, 1.806, 1.885, 1.963, 2.042, 2.121, 2.199, 2.278, 2.356, 2.435, 2.513, 2.592, 2.67, 2.749, 2.827, 2.906, 2.985, 3.063, 3.142, 3.22, 3.299, 3.377, 3.456, 3.534, 3.613, 3.691, 3.77, 3.848, 3.927, 4.006, 4.084, 4.163, 4.241, 4.32, 4.398, 4.477, 4.555, 4.634, 4.712, 4.791, 4.869, 4.948, 5.027, 5.105, 5.184, 5.262, 5.341, 5.419, 5.498, 5.576, 5.655, 5.733, 5.812, 5.89, 5.969, 6.048, 6.126, 6.205, 6.283], y: [-1, -0.9969, -0.9877, -0.9724, -0.9511, -0.9239, -0.891, -0.8526, -0.809, -0.7604, -0.7071, -0.6494, -0.5878, -0.5225, -0.454, -0.3827, -0.309, -0.2334, -0.1564, -0.07846, -1.608e-16, 0.07846, 0.1564, 0.2334, 0.309, 0.3827, 0.454, 0.5225, 0.5878, 0.6494, 0.7071, 0.7604, 0.809, 0.8526, 0.891, 0.9239, 0.9511, 0.9724, 0.9877, 0.9969, 1, 0.9969, 0.9877, 0.9724, 0.9511, 0.9239, 0.891, 0.8526, 0.809, 0.7604, 0.7071, 0.6494, 0.5878, 0.5225, 0.454, 0.3827, 0.309, 0.2334, 0.1564, 0.07846, 6.123e-17, -0.07846, -0.1564, -0.2334, -0.309, -0.3827, -0.454, -0.5225, -0.5878, -0.6494, -0.7071, -0.7604, -0.809, -0.8526, -0.891, -0.9239, -0.9511, -0.9724, -0.9877, -0.9969, -1, -0.9969, -0.9877, -0.9724, -0.9511, -0.9239, -0.891, -0.8526, -0.809, -0.7604, -0.7071, -0.6494, -0.5878, -0.5225, -0.454, -0.3827, -0.309, -0.2334, -0.1564, -0.07846, -1.837e-16, 0.07846, 0.1564, 0.2334, 0.309, 0.3827, 0.454, 0.5225, 0.5878, 0.6494, 0.7071, 0.7604, 0.809, 0.8526, 0.891, 0.9239, 0.9511, 0.9724, 0.9877, 0.9969, 1], label: 'y = cos x', dashed: true },
              { kind: 'line', x: [-0.8, 0.8], y: [-0.8, 0.8], label: 'tangent at 0, gradient 1' },
              { kind: 'line', x: [0.7708, 2.371], y: [1, 1], label: 'tangent at π/2, gradient 0' },
              { kind: 'line', x: [2.342, 3.942], y: [0.8, -0.8], label: 'tangent at π, gradient −1' }
            ],
            marks: [{ x: 0, y: 0, label: 'cos 0 = 1' }, { x: 1.571, y: 1, label: 'cos(π/2) = 0' }, { x: 3.142, y: 0, label: 'cos π = −1' }]
          } },
          {
            t: 'code',
            title: 'Testing the whole table numerically',
            code: `import math

def central(f, x, h=1e-5):
    return (f(x + h) - f(x - h)) / (2 * h)

table = [
    ('x⁵', lambda x: x**5, lambda x: 5 * x**4),
    ('eˣ', math.exp, math.exp),
    ('ln x', math.log, lambda x: 1 / x),
    ('sin x', math.sin, math.cos),
    ('cos x', math.cos, lambda x: -math.sin(x)),
]
for name, f, rule in table:
    x = 1.3
    print(f'{name:6} at x = {x}: numerical {central(f, x):9.6f},'
          f' rule {rule(x):9.6f}')

deg = central(lambda x: math.sin(math.radians(x)), 30.0)
print(f'sin in degrees at 30: {deg:.6f} = (π/180) cos 30° ='
      f' {math.pi / 180 * math.cos(math.radians(30)):.6f}')`,
            output: `x⁵     at x = 1.3: numerical 14.280500, rule 14.280500
eˣ     at x = 1.3: numerical  3.669297, rule  3.669297
ln x   at x = 1.3: numerical  0.769231, rule  0.769231
sin x  at x = 1.3: numerical  0.267499, rule  0.267499
cos x  at x = 1.3: numerical -0.963558, rule -0.963558
sin in degrees at 30: 0.015115 = (π/180) cos 30° = 0.015115`,
            explain: [
              'Each row compares the central-difference gradient with the rule from this lesson at x = 1.3. They agree to all 6 decimal places printed.',
              'Passing `math.exp` as both the function and its derivative is the whole point of e: it is the one exponential that is its own derivative.',
              'The last line measures sine in degrees: the gradient at 30 is not cos 30° ≈ 0.866 but only 0.015115, smaller by the factor π/180.'
            ]
          },
          { t: 'check', q: 'Find the gradient of y = 2eˣ − 3 ln x + sin x at x = 1.', a: 'dy/dx = 2eˣ − 3/x + cos x. At x = 1: 2e − 3 + cos 1 ≈ 5.436564 − 3 + 0.540302 ≈ 2.976866, about 2.977.' },
          { t: 'p', text: '**Higher derivatives.** The derivative f′ is itself a function, so we can differentiate again. The **second derivative** f″(x), written d²y/dx² in Leibniz notation, is the rate of change of the gradient. Carry on for the third derivative f‴(x) or d³y/dx³, and in general the n-th derivative f⁽ⁿ⁾(x) or dⁿy/dxⁿ. In motion along a line the chain is: position s(t), velocity v = ds/dt, acceleration a = dv/dt = d²s/dt², and the rate of change of acceleration, called jerk, which engineers keep small for a comfortable lift or train ride.' },
          { t: 'p', text: 'Geometrically, f″ tells you how the graph bends. Where f″ > 0 the gradient is increasing and the graph bends upwards like a bowl; where f″ < 0 it bends downwards like a cap. That idea, **concavity**, is used to classify peaks and troughs in Curve sketching. Some patterns are worth knowing: every derivative of eˣ is eˣ; the derivatives of sin x cycle through cos x, −sin x, −cos x and back to sin x every four steps; and differentiating xⁿ n times gives the constant n! = n × (n − 1) × … × 1, after which every further derivative is 0.' },
          { t: 'example', title: 'Position, velocity, acceleration', question: 'A particle moves along a line with position s(t) = t³ − 6t² + 9t metres at time t seconds. Find v(t) and a(t), when it is at rest, and the total distance travelled from t = 0 to t = 4.', steps: [
            'v(t) = ds/dt = 3t² − 12t + 9 = 3(t² − 4t + 3) = 3(t − 1)(t − 3) m/s.',
            'a(t) = dv/dt = 6t − 12 m/s².',
            'At rest when v = 0: t = 1 s and t = 3 s. There s(1) = 1 − 6 + 9 = 4 m and s(3) = 27 − 54 + 27 = 0 m.',
            'Between 1 and 3 the velocity is negative (try t = 2: v = −3), so the particle moves back. Also s(0) = 0 and s(4) = 64 − 96 + 36 = 4.',
            'Distance: 0 → 4 m, then back to 0 m, then out to 4 m again: 4 + 4 + 4 = 12 m, even though it ends only 4 m from the start.',
            'a(2) = 0: at t = 2 the particle stops speeding up in the backward direction and starts slowing down.'
          ], answer: 'v = 3(t − 1)(t − 3), a = 6t − 12; at rest at t = 1 and t = 3; 12 m travelled.' },
          { t: 'example', title: 'An oscillation obeys its own equation', question: 'A mass on a spring has displacement x(t) = 3 sin t − 2 cos t centimetres. Find the velocity and acceleration, and show that the acceleration is always −x.', steps: [
            'v = dx/dt = 3 cos t − 2 × (−sin t) = 3 cos t + 2 sin t cm/s.',
            'a = dv/dt = −3 sin t + 2 cos t cm/s².',
            'Compare: −x = −3 sin t + 2 cos t, which is exactly a. So d²x/dt² = −x.',
            'Physically, the acceleration always points back towards the centre, and is larger the further the mass is from it: the signature of simple harmonic motion.',
            'At t = π/2: x = 3, v = 2 cm/s and a = −3 cm/s².'
          ], answer: 'v = 3 cos t + 2 sin t, a = −3 sin t + 2 cos t = −x' },
          { t: 'p', text: 'The equation d²x/dt² = −x links a function with its own derivatives: it is a **differential equation**. Solving such equations is the goal of the second-order differential equations lesson later in the course (see also the Learn-tab topic Second-order ODEs: oscillations).' },
          {
            t: 'code',
            title: 'Second derivatives: formula and numerical check',
            code: `from bedrock import plot, show

def s(t):
    return t*t*t - 6*t*t + 9*t

def v(t):
    return 3*t*t - 12*t + 9

def a(t):
    return 6*t - 12

def second(f, t, h=1e-3):
    return (f(t + h) - 2 * f(t) + f(t - h)) / (h * h)

for t in [0, 1, 2, 3, 4]:
    num = round(second(s, t), 3) + 0.0     # + 0.0 avoids -0.0
    print(f't = {t}: s = {s(t)}, v = {v(t):3d}, a = {a(t):3d},'
          f' numerical a = {num:7.3f}')

ts = [4 * i / 80 for i in range(81)]
plot(ts, [s(t) for t in ts], label='s (m)')
plot(ts, [v(t) for t in ts], label='v (m/s)')
plot(ts, [a(t) for t in ts], label='a (m/s²)')
show(title='Position, velocity and acceleration', xlabel='t (s)',
     ylabel='value')`,
            output: `t = 0: s = 0, v =   9, a = -12, numerical a = -12.000
t = 1: s = 4, v =   0, a =  -6, numerical a =  -6.000
t = 2: s = 2, v =  -3, a =   0, numerical a =   0.000
t = 3: s = 0, v =   0, a =   6, numerical a =   6.000
t = 4: s = 4, v =   9, a =  12, numerical a =  12.000`,
            explain: [
              '`second` is the **second central difference**: it is the difference of two neighbouring gradient estimates, (f(t + h) − f(t))/h and (f(t) − f(t − h))/h, divided by h. Its error is proportional to h², and for a cubic like s it is exact apart from rounding.',
              'The numerical accelerations match a(t) = 6t − 12 to 3 decimal places, which confirms that differentiating v really gives the acceleration.',
              'In the graph, v crosses zero exactly where s has its peak (t = 1) and trough (t = 3), and a crosses zero at t = 2, where the velocity is most negative.'
            ]
          },
          { t: 'note', text: 'Pitfalls. (1) The power rule is for a variable base and a constant power: d/dx eˣ is eˣ, **not** xeˣ⁻¹, and d/dx 2ˣ is 2ˣ ln 2, not x2ˣ⁻¹. (2) Rewrite roots and reciprocals as powers before differentiating. (3) d/dx cos x = −sin x: do not lose the minus sign. (4) Radians only. (5) Functions like e^(3x), sin(x²) or ln(5x + 1) are composites and need the chain rule from the next part; ln(2x) = ln 2 + ln x is a special case whose derivative is simply 1/x.' }
        ],
        practice: [
          {
            q: 'Differentiate y = 5x⁴ − 2/x³ + 4√x.',
            a: 'Write y = 5x⁴ − 2x^(−3) + 4x^(½). Then dy/dx = 20x³ − 2 × (−3)x^(−4) + 4 × ½x^(−½) = 20x³ + 6x^(−4) + 2x^(−½) = 20x³ + 6/x⁴ + 2/√x.'
          },
          {
            q: 'Find the equation of the tangent to y = eˣ − 2 ln x at x = 1.',
            a: 'y(1) = e − 2 ln 1 = e. dy/dx = eˣ − 2/x, so the gradient at x = 1 is e − 2 ≈ 0.718. The tangent is y = e + (e − 2)(x − 1), that is y = (e − 2)x + 2 ≈ 0.718x + 2.'
          },
          {
            q: 'Find the tangent to y = sin x at x = π, and the second derivative of y = x⁵ − 3 cos x.',
            a: 'For sin x at π: y = sin π = 0 and the gradient is cos π = −1, so the tangent is y = −(x − π) = π − x. For y = x⁵ − 3 cos x: y′ = 5x⁴ + 3 sin x and y″ = 20x³ + 3 cos x.'
          },
          {
            q: 'A stone\'s height is h(t) = 2 + 15t − 4.9t² metres. Find its velocity and acceleration, and explain the sign of the acceleration.',
            a: 'v = dh/dt = 15 − 9.8t m/s and a = dv/dt = −9.8 m/s². The acceleration is constant and negative because gravity pulls downwards (taking up as positive) with g ≈ 9.8 m/s². The stone is highest when v = 0, at t = 15/9.8 ≈ 1.53 s.'
          }
        ],
        exercises: [
          {
            task: 'Estimate f″(1) for f(x) = x⁴ with the second central difference (f(x + h) − 2f(x) + f(x − h))/h² and h = 0.01. Print it exactly like `f\'\'(1) ≈ 12.0002` (4 decimal places), then the exact value from the power rule applied twice as `exact: 12`.',
            starter: `def f(x):
    return x * x * x * x

def second(f, x, h):
    return 0.0        # the second central difference

print(f"f''(1) ≈ {second(f, 1.0, 0.01):.4f}")`,
            hint: 'Translate the formula directly, with `(h * h)` as the denominator. By the power rule f′(x) = 4x³ and f″(x) = 12x², so the exact value is 12.',
            solution: `def f(x):
    return x * x * x * x

def second(f, x, h):
    return (f(x + h) - 2 * f(x) + f(x - h)) / (h * h)

print(f"f''(1) ≈ {second(f, 1.0, 0.01):.4f}")
print('exact: 12')`,
            output: `f''(1) ≈ 12.0002
exact: 12`
          },
          {
            task: 'For s(t) = t³ − 6t² + 9t, write `v(t)` and `a(t)` using the power rule. For t = 0, 1, 2, 3 and 4 print lines exactly like `t = 0: s = 0, v = 9, a = -12` (all whole numbers).',
            starter: `def s(t):
    return t**3 - 6*t**2 + 9*t

def v(t):
    return 0          # ds/dt

def a(t):
    return 0          # dv/dt

for t in range(5):
    print(f't = {t}: s = {s(t)}, v = {v(t)}, a = {a(t)}')`,
            hint: 'Differentiate term by term: v(t) = 3t² − 12t + 9 and a(t) = 6t − 12.',
            solution: `def s(t):
    return t**3 - 6*t**2 + 9*t

def v(t):
    return 3*t**2 - 12*t + 9

def a(t):
    return 6*t - 12

for t in range(5):
    print(f't = {t}: s = {s(t)}, v = {v(t)}, a = {a(t)}')`,
            output: `t = 0: s = 0, v = 9, a = -12
t = 1: s = 4, v = 0, a = -6
t = 2: s = 2, v = -3, a = 0
t = 3: s = 0, v = 0, a = 6
t = 4: s = 4, v = 9, a = 12`
          },
          {
            task: 'Find e as the base whose exponential has gradient 1 at x = 0. Let k(a) = (aʰ − a^(−h))/(2h) with h = 1e-5. Use 40 steps of bisection on [2, 3] to solve k(a) − 1 = 0 and print the midpoint of the final interval exactly like `a = 2.718282` (6 decimal places).',
            starter: `def k(a, h=1e-5):
    return (a**h - a**(-h)) / (2 * h)

lo, hi = 2.0, 3.0
# bisection on g(a) = k(a) - 1

print(f'a = {(lo + hi) / 2:.6f}')`,
            hint: 'With g(a) = k(a) − 1, g(2) < 0 and g(3) > 0. Each step, set `m = (lo + hi) / 2`; if `(k(lo) - 1) * (k(m) - 1) <= 0` set `hi = m`, otherwise `lo = m`.',
            solution: `def k(a, h=1e-5):
    return (a**h - a**(-h)) / (2 * h)

lo, hi = 2.0, 3.0
for step in range(40):
    m = (lo + hi) / 2
    if (k(lo) - 1) * (k(m) - 1) <= 0:
        hi = m
    else:
        lo = m

print(f'a = {(lo + hi) / 2:.6f}')`,
            output: `a = 2.718282`
          }
        ]
      }
    ]
  }
];
