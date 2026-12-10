import type { ClassUnit } from './types';

// Calculus: calculus of several variables.
// Generated from worked scripts: every output below is what the code really prints.
export const CALC_5: ClassUnit[] = [
  {
    id: 'calc-multivariable',
    title: 'Calculus of several variables',
    summary: "Partial derivatives, the gradient and the chain rule, optimisation with and without constraints (Hessians and Lagrange multipliers) and double integrals: the calculus behind comparative statics and the Hessian matrices of matrix algebra.",
    lessons: [
      {
        id: "calc-partial-derivatives",
        title: "Functions of two variables and partial derivatives",
        summary: "Read a function of two variables from its contour chart, find partial derivatives by holding the other variable fixed, and compute second partials and check them with Clairaut's theorem.",
        blocks: [
          { t: 'p', text: "Almost nothing in the real world depends on just one thing. The volume of a cylindrical tank depends on its radius **and** its height; the temperature on a heated plate depends on both coordinates x and y; a workshop's daily output depends on worker-hours and machine-hours. So far, almost every function in this course has had one input. This unit gives functions several inputs and rebuilds derivatives, the chain rule, optimisation and integration for them." },
          { t: 'p', text: "Start with a concrete case. A cylinder of radius r and height h has volume `V(r, h) = πr²h`. Feed in a pair of numbers and one number comes out: with r = 3 cm and h = 10 cm, V = π × 9 × 10 = 90π ≈ 282.7 cm³. The pair (r, h) is a point of a plane, so V takes a point and returns a number. That is all a function of two variables is." },
          { t: 'box', kind: 'definition', title: "Functions of two variables", text: [
            "A **function of two variables** f assigns to each point (x, y) of a set D in the plane exactly one number z = f(x, y). D is the **domain** and the set of values z is the **range**.",
            "The **graph** of f is the surface z = f(x, y) in three dimensions: above each point (x, y) of the domain, at height f(x, y).",
            "A **contour** (or **level curve**) of f is the set of points where f(x, y) = c for a fixed number c. A **contour chart** draws several contours, usually for equally spaced values of c."
          ] },
          { t: 'p', text: "As with one variable (calc-functions), the domain is everything you may feed in. For `f(x, y) = √(9 − x² − y²)` the square root needs 9 − x² − y² ≥ 0, that is x² + y² ≤ 9: the domain is the disc of radius 3 centred at the origin, the range is 0 ≤ z ≤ 3, and the graph is the upper half of a sphere. For `g(x, y) = ln(x − y)` the logarithm needs x − y > 0, so the domain is the half-plane below the line y = x." },
          { t: 'p', text: "Surfaces are hard to draw, so we borrow the map-maker's trick: a walking map joins points of equal height. Each contour f(x, y) = c is the slice through the surface at height c, seen from above. Where contours crowd together the surface is steep; where they spread out it is nearly flat." },
          { t: 'p', text: "The running example of this unit is a metal plate heated at its centre, with temperature `T(x, y) = 100 − x² − 2y²` °C at the point (x, y), measured in cm from the centre. The contour T = c is the ellipse x² + 2y² = 100 − c, √2 times as wide as it is tall." },
          { t: 'chart', chart: {"title": "Contours of T(x, y) = 100 − x² − 2y²", "xlabel": "x (cm)", "ylabel": "y (cm)", "series": [{"kind": "line", "x": [3.162, 3.15, 3.114, 3.055, 2.972, 2.866, 2.739, 2.59, 2.422, 2.236, 2.033, 1.814, 1.581, 1.336, 1.082, 0.8185, 0.5491, 0.2756, 0.0, -0.2756, -0.5491, -0.8185, -1.082, -1.336, -1.581, -1.814, -2.033, -2.236, -2.422, -2.59, -2.739, -2.866, -2.972, -3.055, -3.114, -3.15, -3.162, -3.15, -3.114, -3.055, -2.972, -2.866, -2.739, -2.59, -2.422, -2.236, -2.033, -1.814, -1.581, -1.336, -1.082, -0.8185, -0.5491, -0.2756, 0.0, 0.2756, 0.5491, 0.8185, 1.082, 1.336, 1.581, 1.814, 2.033, 2.236, 2.422, 2.59, 2.739, 2.866, 2.972, 3.055, 3.114, 3.15, 3.162], "y": [0.0, 0.1949, 0.3883, 0.5787, 0.7648, 0.945, 1.118, 1.283, 1.437, 1.581, 1.713, 1.832, 1.936, 2.027, 2.101, 2.16, 2.202, 2.228, 2.236, 2.228, 2.202, 2.16, 2.101, 2.027, 1.936, 1.832, 1.713, 1.581, 1.437, 1.283, 1.118, 0.945, 0.7648, 0.5787, 0.3883, 0.1949, 0.0, -0.1949, -0.3883, -0.5787, -0.7648, -0.945, -1.118, -1.283, -1.437, -1.581, -1.713, -1.832, -1.936, -2.027, -2.101, -2.16, -2.202, -2.228, -2.236, -2.228, -2.202, -2.16, -2.101, -2.027, -1.936, -1.832, -1.713, -1.581, -1.437, -1.283, -1.118, -0.945, -0.7648, -0.5787, -0.3883, -0.1949, 0.0], "label": "T = 90 °C"}, {"kind": "line", "x": [4.472, 4.455, 4.404, 4.32, 4.202, 4.053, 3.873, 3.663, 3.426, 3.162, 2.875, 2.565, 2.236, 1.89, 1.53, 1.157, 0.7766, 0.3898, 0.0, -0.3898, -0.7766, -1.157, -1.53, -1.89, -2.236, -2.565, -2.875, -3.162, -3.426, -3.663, -3.873, -4.053, -4.202, -4.32, -4.404, -4.455, -4.472, -4.455, -4.404, -4.32, -4.202, -4.053, -3.873, -3.663, -3.426, -3.162, -2.875, -2.565, -2.236, -1.89, -1.53, -1.157, -0.7766, -0.3898, 0.0, 0.3898, 0.7766, 1.157, 1.53, 1.89, 2.236, 2.565, 2.875, 3.162, 3.426, 3.663, 3.873, 4.053, 4.202, 4.32, 4.404, 4.455, 4.472], "y": [0.0, 0.2756, 0.5491, 0.8185, 1.082, 1.336, 1.581, 1.814, 2.033, 2.236, 2.422, 2.59, 2.739, 2.866, 2.972, 3.055, 3.114, 3.15, 3.162, 3.15, 3.114, 3.055, 2.972, 2.866, 2.739, 2.59, 2.422, 2.236, 2.033, 1.814, 1.581, 1.336, 1.082, 0.8185, 0.5491, 0.2756, 0.0, -0.2756, -0.5491, -0.8185, -1.082, -1.336, -1.581, -1.814, -2.033, -2.236, -2.422, -2.59, -2.739, -2.866, -2.972, -3.055, -3.114, -3.15, -3.162, -3.15, -3.114, -3.055, -2.972, -2.866, -2.739, -2.59, -2.422, -2.236, -2.033, -1.814, -1.581, -1.336, -1.082, -0.8185, -0.5491, -0.2756, 0.0], "label": "T = 80 °C"}, {"kind": "line", "x": [5.477, 5.456, 5.394, 5.291, 5.147, 4.964, 4.743, 4.487, 4.196, 3.873, 3.521, 3.142, 2.739, 2.315, 1.873, 1.418, 0.9511, 0.4774, 0.0, -0.4774, -0.9511, -1.418, -1.873, -2.315, -2.739, -3.142, -3.521, -3.873, -4.196, -4.487, -4.743, -4.964, -5.147, -5.291, -5.394, -5.456, -5.477, -5.456, -5.394, -5.291, -5.147, -4.964, -4.743, -4.487, -4.196, -3.873, -3.521, -3.142, -2.739, -2.315, -1.873, -1.418, -0.9511, -0.4774, 0.0, 0.4774, 0.9511, 1.418, 1.873, 2.315, 2.739, 3.142, 3.521, 3.873, 4.196, 4.487, 4.743, 4.964, 5.147, 5.291, 5.394, 5.456, 5.477], "y": [0.0, 0.3376, 0.6725, 1.002, 1.325, 1.637, 1.936, 2.221, 2.49, 2.739, 2.967, 3.173, 3.354, 3.51, 3.639, 3.741, 3.814, 3.858, 3.873, 3.858, 3.814, 3.741, 3.639, 3.51, 3.354, 3.173, 2.967, 2.739, 2.49, 2.221, 1.936, 1.637, 1.325, 1.002, 0.6725, 0.3376, 0.0, -0.3376, -0.6725, -1.002, -1.325, -1.637, -1.936, -2.221, -2.49, -2.739, -2.967, -3.173, -3.354, -3.51, -3.639, -3.741, -3.814, -3.858, -3.873, -3.858, -3.814, -3.741, -3.639, -3.51, -3.354, -3.173, -2.967, -2.739, -2.49, -2.221, -1.936, -1.637, -1.325, -1.002, -0.6725, -0.3376, 0.0], "label": "T = 70 °C"}, {"kind": "line", "x": [6.325, 6.3, 6.228, 6.109, 5.943, 5.732, 5.477, 5.181, 4.845, 4.472, 4.065, 3.628, 3.162, 2.673, 2.163, 1.637, 1.098, 0.5512, 0.0, -0.5512, -1.098, -1.637, -2.163, -2.673, -3.162, -3.628, -4.065, -4.472, -4.845, -5.181, -5.477, -5.732, -5.943, -6.109, -6.228, -6.3, -6.325, -6.3, -6.228, -6.109, -5.943, -5.732, -5.477, -5.181, -4.845, -4.472, -4.065, -3.628, -3.162, -2.673, -2.163, -1.637, -1.098, -0.5512, 0.0, 0.5512, 1.098, 1.637, 2.163, 2.673, 3.162, 3.628, 4.065, 4.472, 4.845, 5.181, 5.477, 5.732, 5.943, 6.109, 6.228, 6.3, 6.325], "y": [0.0, 0.3898, 0.7766, 1.157, 1.53, 1.89, 2.236, 2.565, 2.875, 3.162, 3.426, 3.663, 3.873, 4.053, 4.202, 4.32, 4.404, 4.455, 4.472, 4.455, 4.404, 4.32, 4.202, 4.053, 3.873, 3.663, 3.426, 3.162, 2.875, 2.565, 2.236, 1.89, 1.53, 1.157, 0.7766, 0.3898, 0.0, -0.3898, -0.7766, -1.157, -1.53, -1.89, -2.236, -2.565, -2.875, -3.162, -3.426, -3.663, -3.873, -4.053, -4.202, -4.32, -4.404, -4.455, -4.472, -4.455, -4.404, -4.32, -4.202, -4.053, -3.873, -3.663, -3.426, -3.162, -2.875, -2.565, -2.236, -1.89, -1.53, -1.157, -0.7766, -0.3898, 0.0], "label": "T = 60 °C"}, {"kind": "line", "x": [-7, 7], "y": [1, 1], "label": "slice y = 1", "dashed": true}], "marks": [{"x": 2, "y": 1, "label": "P (2, 1), T = 94"}]} },
          { t: 'p', text: "The levels are 10 °C apart, but the ellipses crowd together as you move out: the temperature falls faster and faster away from the centre." },
          { t: 'p', text: "Now the calculus. Stand at P = (2, 1), where T = 94 °C, and ask a one-variable question: moving in the x direction only, keeping y = 1, how fast does the temperature change? Along that line `T(x, 1) = 98 − x²`, a function of x alone (see Differentiation), with derivative −2x = −4 at x = 2. The temperature falls at 4 °C per cm: that is the **partial derivative** of T with respect to x at P." },
          { t: 'visual', v: {"kind": "graph", "plot": "contour"} },
          { t: 'p', text: "Fixing y slices the surface with an upright plane, and ∂T/∂x is the gradient of the curve left behind. Fixing x and moving in y gives the other partial derivative. In practice: **treat every other variable as a constant** and differentiate with the rules you have (calc-standard-derivatives, calc-product-quotient, calc-chain-rule)." },
          { t: 'box', kind: 'definition', title: "Partial derivatives", text: [
            "The partial derivative of f with respect to x at (a, b) is `∂f/∂x (a, b) = lim (h → 0) [f(a + h, b) − f(a, b)] ÷ h`: y is held at b while x moves.",
            "Likewise `∂f/∂y (a, b) = lim (h → 0) [f(a, b + h) − f(a, b)] ÷ h`: x is held at a while y moves.",
            "Other notations: f_x and f_y, or ∂z/∂x and ∂z/∂y when z = f(x, y). The curly ∂ ('partial') warns you that the other variables are being held fixed.",
            "Units: ∂f/∂x has the units of f per unit of x, for example °C per cm or cm³ per cm."
          ] },
          {
            t: 'example', title: "Partial derivatives by the rules",
            question: "Find f_x and f_y for f(x, y) = x³y² + 3xy − 5y + 2, and evaluate them at (1, 2).",
            steps: [
              "For f_x treat y as a constant. Then x³y² is the constant y² times x³, with derivative 3x²y²; 3xy is the constant 3y times x, with derivative 3y; −5y and 2 are constants, with derivative 0.",
              "So f_x = 3x²y² + 3y.",
              "For f_y treat x as a constant: x³y² → 2x³y, 3xy → 3x, −5y → −5 and 2 → 0. So f_y = 2x³y + 3x − 5.",
              "At (1, 2): f_x = 3 × 1 × 4 + 6 = 18 and f_y = 2 × 1 × 2 + 3 − 5 = 2.",
              "Meaning: a step of 0.01 in x changes f by about 18 × 0.01 = 0.18 (the true change is 0.1812); the same step in y changes it by only about 0.02."
            ],
            answer: "f_x = 3x²y² + 3y = 18 and f_y = 2x³y + 3x − 5 = 2 at (1, 2)"
          },
          {
            t: 'example', title: "Widening or lengthening a cylinder",
            question: "For V = πr²h with r = 3 cm and h = 10 cm, find ∂V/∂r and ∂V/∂h and say what they mean.",
            steps: [
              "Hold h fixed: πh is a constant multiplying r², so ∂V/∂r = 2πrh. Hold r fixed: ∂V/∂h = πr².",
              "At r = 3 and h = 10: ∂V/∂r = 60π ≈ 188.5 cm³ per cm, and ∂V/∂h = 9π ≈ 28.27 cm³ per cm.",
              "So 1 mm (0.1 cm) more radius adds about 18.85 cm³, while 1 mm more height adds only about 2.83 cm³.",
              "Geometric sense: 2πrh is the area of the curved side, and wrapping a thin layer of thickness dr round it adds about 2πrh × dr. πr² is the area of the top, and raising the lid by dh adds πr² × dh."
            ],
            answer: "∂V/∂r = 2πrh ≈ 188.5 cm³ per cm and ∂V/∂h = πr² ≈ 28.27 cm³ per cm: for this shape the volume is far more sensitive to the radius"
          },
          {
            t: 'code',
            title: "Partial derivatives from difference quotients",
            code: `def f(x, y):
    return x**3 * y**2 + 3 * x * y - 5 * y + 2

def f_x(x, y):                 # from the rules
    return 3 * x**2 * y**2 + 3 * y

def f_y(x, y):
    return 2 * x**3 * y + 3 * x - 5

a, b = 1.0, 2.0
print(f'exact:       f_x = {f_x(a, b):.6f}  f_y = {f_y(a, b):.6f}')
for h in [0.1, 0.01, 0.001]:
    dx = (f(a + h, b) - f(a - h, b)) / (2 * h)   # y held at b
    dy = (f(a, b + h) - f(a, b - h)) / (2 * h)   # x held at a
    print(f'h = {h:<6}   f_x = {dx:.6f}  f_y = {dy:.6f}')`,
            output: `exact:       f_x = 18.000000  f_y = 2.000000
h = 0.1      f_x = 18.040000  f_y = 2.000000
h = 0.01     f_x = 18.000400  f_y = 2.000000
h = 0.001    f_x = 18.000004  f_y = 2.000000`,
            explain: [
              "Each quotient moves one variable and freezes the other: `f(a + h, b)` changes x only, so it estimates ∂f/∂x, the difference quotient of calc-rates applied to one slice.",
              "The **central** difference [f(a + h) − f(a − h)] ÷ 2h has an error proportional to h², so each tenfold cut in h makes the error a hundred times smaller: 18.04, 18.0004, 18.000004.",
              "The f_y column is right for every h: f is a quadratic in y, and the central difference of a quadratic has no error at all."
            ]
          },
          {
            t: 'code',
            title: "Drawing a contour chart",
            code: `import math
from bedrock import plot, show

# T(x, y) = 100 - x² - 2y² is c on the ellipse x² + 2y² = 100 - c
previous = None
for c in [90, 80, 70, 60]:
    a = math.sqrt(100 - c)           # where the contour cuts the x-axis
    ts = [2 * math.pi * k / 72 for k in range(73)]
    xs = [a * math.cos(t) for t in ts]
    ys = [a / math.sqrt(2) * math.sin(t) for t in ts]
    plot(xs, ys, label=f'T = {c} °C')
    gap = '' if previous is None else f', gap {a - previous:.3f} cm'
    print(f'T = {c} °C: crosses the x-axis at x = ±{a:.3f} cm{gap}')
    previous = a
show(title='Contours of T(x, y) = 100 − x² − 2y²',
     xlabel='x (cm)', ylabel='y (cm)')`,
            output: `T = 90 °C: crosses the x-axis at x = ±3.162 cm
T = 80 °C: crosses the x-axis at x = ±4.472 cm, gap 1.310 cm
T = 70 °C: crosses the x-axis at x = ±5.477 cm, gap 1.005 cm
T = 60 °C: crosses the x-axis at x = ±6.325 cm, gap 0.847 cm`,
            explain: [
              "Writing x = a cos t and y = (a ÷ √2) sin t with a = √(100 − c) makes x² + 2y² = a² = 100 − c, so the point goes once round the contour as t runs from 0 to 2π.",
              "The levels are equally spaced, 10 °C apart, but the gaps between crossings shrink: 1.310, 1.005, 0.847 cm. Crowding contours mean the surface is getting steeper.",
              "Along the x-axis T = 100 − x², whose slope −2x gets steeper as x grows: the same fact, read from the formula."
            ]
          },
          { t: 'p', text: "Partial derivatives are functions of x and y themselves, so they can be differentiated again. There are four **second partial derivatives**: `f_xx = ∂²f/∂x²` and `f_yy = ∂²f/∂y²`, and two **mixed** ones, `f_xy = ∂/∂y (∂f/∂x)` (first x, then y) and `f_yx = ∂/∂x (∂f/∂y)` (first y, then x). Read the subscripts from left to right." },
          {
            t: 'example', title: "All four second partials",
            question: "Find the second partial derivatives of f(x, y) = x³y² + 3xy − 5y + 2 and evaluate them at (1, 2).",
            steps: [
              "From the first example, f_x = 3x²y² + 3y and f_y = 2x³y + 3x − 5.",
              "f_xx = ∂/∂x (3x²y² + 3y) = 6xy², and f_yy = ∂/∂y (2x³y + 3x − 5) = 2x³.",
              "f_xy = ∂/∂y (3x²y² + 3y) = 6x²y + 3.",
              "f_yx = ∂/∂x (2x³y + 3x − 5) = 6x²y + 3: the same as f_xy, although it was reached by a different route.",
              "At (1, 2): f_xx = 24, f_yy = 2 and f_xy = f_yx = 15."
            ],
            answer: "f_xx = 6xy², f_yy = 2x³, f_xy = f_yx = 6x²y + 3; at (1, 2) they are 24, 2 and 15"
          },
          { t: 'box', kind: 'theorem', title: "Clairaut's theorem (symmetry of mixed partials)", text: [
            "If f_xy and f_yx are both continuous on an open disc around (a, b), then f_xy(a, b) = f_yx(a, b).",
            "So for the smooth functions of science and engineering the order of differentiation does not matter: differentiate in whichever order is easier."
          ] },
          { t: 'p', text: "Why should the order not matter? Take small steps h in x and k in y and form the **double difference** `Δ = f(a + h, b + k) − f(a + h, b) − f(a, b + k) + f(a, b)`. Grouped as [f(a + h, b + k) − f(a, b + k)] − [f(a + h, b) − f(a, b)], it is a change in x measured at two heights, y = b + k and y = b. Divide by h and you get roughly f_x at one height minus f_x at the other; divide that by k and you get roughly f_xy." },
          { t: 'p', text: "Grouped the other way, [f(a + h, b + k) − f(a + h, b)] − [f(a, b + k) − f(a, b)], the same steps give roughly f_yx. One number, Δ ÷ hk, approximates both, so when both are continuous they must agree. The mean value theorem of calc-approximation turns 'roughly' into a proof." },
          { t: 'p', text: "Arrange the second partials in a square table and you get the **Hessian** matrix, shown below at (1, 2). Clairaut's theorem makes it **symmetric**. In calc-unconstrained-optimisation the Hessian decides whether a flat point is a peak, a pit or a saddle, and la-symmetric-quadratic (Matrix algebra) studies exactly these symmetric matrices." },
          { t: 'matrix', label: "H(1, 2) =", rows: [["24", "15"], ["15", "2"]] },
          {
            t: 'code',
            title: "Clairaut's theorem, and a function that breaks it",
            code: `def f(x, y):
    return x**3 * y**2 + 3 * x * y - 5 * y + 2

def mixed(func, a, b, h=1e-3):
    """Double difference quotient: estimates f_xy (and f_yx)."""
    d = (func(a + h, b + h) - func(a + h, b - h)
         - func(a - h, b + h) + func(a - h, b - h))
    return d / (4 * h * h)

print(f'double difference at (1, 2): {mixed(f, 1, 2):.5f}')
print(f'6x²y + 3 at (1, 2):          {6 * 1**2 * 2 + 3:.5f}')

def g(x, y):                       # not smooth at the origin
    if x == 0 and y == 0:
        return 0.0
    return x * y * (x**2 - y**2) / (x**2 + y**2)

def g_x(x, y, h=1e-7):
    return (g(x + h, y) - g(x - h, y)) / (2 * h)

def g_y(x, y, h=1e-7):
    return (g(x, y + h) - g(x, y - h)) / (2 * h)

k = 1e-3
print(f'g_xy(0, 0) ≈ {(g_x(0, k) - g_x(0, -k)) / (2 * k):.4f}')
print(f'g_yx(0, 0) ≈ {(g_y(k, 0) - g_y(-k, 0)) / (2 * k):.4f}')`,
            output: `double difference at (1, 2): 15.00000
6x²y + 3 at (1, 2):          15.00000
g_xy(0, 0) ≈ -1.0000
g_yx(0, 0) ≈ 1.0000`,
            explain: [
              "`mixed` is the double difference Δ ÷ hk with steps on both sides of the point. It approximates f_xy and f_yx at once, and for this smooth f it agrees with the exact 15.",
              "For g the order matters: differentiating in x first and then in y gives −1, while y first then x gives +1. Clairaut's theorem is not broken, because g's second partials are not continuous at the origin.",
              "The inner step (10⁻⁷) is far smaller than the outer one (10⁻³), so each quotient really does finish one derivative before starting the other."
            ]
          },
          { t: 'p', text: "Partial derivatives are the language of physics. The temperature u(x, t) along a thin metal rod obeys the **heat equation** `∂u/∂t = k ∂²u/∂x²` (k > 0): where the profile curves upwards, a cool spot between warmer neighbours, the temperature rises. Check that `u = e^(−kt) sin x` solves it: u_t = −k e^(−kt) sin x and u_xx = −e^(−kt) sin x, so u_t = k u_xx. A plate that has settled down satisfies **Laplace's equation** `u_xx + u_yy = 0`. These are **partial differential equations**, the big brothers of the ODEs in calc-first-order-odes." },
          { t: 'p', text: "The same idea runs through the Economic models class. In econ-production a workshop's output Q(L, K) depends on worker-hours L and machine-hours K, and ∂Q/∂L and ∂Q/∂K are the **marginal products**: extra output per extra hour of one input, the other held fixed. For `Q = 10√(LK)` at L = 16, K = 25: Q = 200 units, `∂Q/∂L = 5√(K/L)` = 6.25 units per worker-hour and `∂Q/∂K = 5√(L/K)` = 4 units per machine-hour." },
          { t: 'p', text: "The second partial `∂²Q/∂L² = −2.5√K × L^(−3/2)` is −0.195 there: each extra worker-hour adds a little less than the one before (**diminishing returns**). The contours of Q are called **isoquants**: every input mix on one curve gives the same output." },
          { t: 'chart', chart: {"title": "Isoquants: contours of Q = 10√(LK)", "xlabel": "L (worker-hours per day)", "ylabel": "K (machine-hours per day)", "series": [{"kind": "line", "x": [1.667, 2.316, 2.966, 3.616, 4.266, 4.915, 5.565, 6.215, 6.864, 7.514, 8.164, 8.814, 9.463, 10.11, 10.76, 11.41, 12.06, 12.71, 13.36, 14.01, 14.66, 15.31, 15.96, 16.61, 17.26, 17.91, 18.56, 19.21, 19.86, 20.51, 21.16, 21.81, 22.46, 23.11, 23.76, 24.41, 25.06, 25.71, 26.36, 27.01, 27.66, 28.31, 28.95, 29.6, 30.25, 30.9, 31.55, 32.2, 32.85, 33.5, 34.15, 34.8, 35.45, 36.1, 36.75, 37.4, 38.05, 38.7, 39.35, 40.0], "y": [60.0, 43.17, 33.71, 27.66, 23.44, 20.34, 17.97, 16.09, 14.57, 13.31, 12.25, 11.35, 10.57, 9.888, 9.291, 8.762, 8.29, 7.867, 7.484, 7.137, 6.821, 6.531, 6.265, 6.02, 5.794, 5.584, 5.388, 5.206, 5.036, 4.876, 4.726, 4.585, 4.453, 4.328, 4.209, 4.097, 3.991, 3.89, 3.794, 3.703, 3.616, 3.533, 3.454, 3.378, 3.305, 3.236, 3.169, 3.105, 3.044, 2.985, 2.928, 2.873, 2.821, 2.77, 2.721, 2.674, 2.628, 2.584, 2.541, 2.5], "label": "Q = 100 units"}, {"kind": "line", "x": [6.667, 7.232, 7.797, 8.362, 8.927, 9.492, 10.06, 10.62, 11.19, 11.75, 12.32, 12.88, 13.45, 14.01, 14.58, 15.14, 15.71, 16.27, 16.84, 17.4, 17.97, 18.53, 19.1, 19.66, 20.23, 20.79, 21.36, 21.92, 22.49, 23.05, 23.62, 24.18, 24.75, 25.31, 25.88, 26.44, 27.01, 27.57, 28.14, 28.7, 29.27, 29.83, 30.4, 30.96, 31.53, 32.09, 32.66, 33.22, 33.79, 34.35, 34.92, 35.48, 36.05, 36.61, 37.18, 37.74, 38.31, 38.87, 39.44, 40.0], "y": [60.0, 55.31, 51.3, 47.84, 44.81, 42.14, 39.78, 37.66, 35.76, 34.04, 32.48, 31.05, 29.75, 28.55, 27.44, 26.42, 25.47, 24.58, 23.76, 22.99, 22.26, 21.59, 20.95, 20.34, 19.78, 19.24, 18.73, 18.25, 17.79, 17.35, 16.94, 16.54, 16.16, 15.8, 15.46, 15.13, 14.81, 14.51, 14.22, 13.94, 13.67, 13.41, 13.16, 12.92, 12.69, 12.46, 12.25, 12.04, 11.84, 11.64, 11.46, 11.27, 11.1, 10.93, 10.76, 10.6, 10.44, 10.29, 10.14, 10.0], "label": "Q = 200 units"}, {"kind": "line", "x": [15.0, 15.42, 15.85, 16.27, 16.69, 17.12, 17.54, 17.97, 18.39, 18.81, 19.24, 19.66, 20.08, 20.51, 20.93, 21.36, 21.78, 22.2, 22.63, 23.05, 23.47, 23.9, 24.32, 24.75, 25.17, 25.59, 26.02, 26.44, 26.86, 27.29, 27.71, 28.14, 28.56, 28.98, 29.41, 29.83, 30.25, 30.68, 31.1, 31.53, 31.95, 32.37, 32.8, 33.22, 33.64, 34.07, 34.49, 34.92, 35.34, 35.76, 36.19, 36.61, 37.03, 37.46, 37.88, 38.31, 38.73, 39.15, 39.58, 40.0], "y": [60.0, 58.35, 56.79, 55.31, 53.91, 52.57, 51.3, 50.09, 48.94, 47.84, 46.78, 45.78, 44.81, 43.88, 43.0, 42.14, 41.32, 40.53, 39.78, 39.04, 38.34, 37.66, 37.0, 36.37, 35.76, 35.17, 34.59, 34.04, 33.5, 32.98, 32.48, 31.99, 31.51, 31.05, 30.61, 30.17, 29.75, 29.34, 28.94, 28.55, 28.17, 27.8, 27.44, 27.09, 26.75, 26.42, 26.09, 25.78, 25.47, 25.17, 24.87, 24.58, 24.3, 24.03, 23.76, 23.5, 23.24, 22.99, 22.74, 22.5], "label": "Q = 300 units"}], "marks": [{"x": 16, "y": 25, "label": "A (16, 25), Q = 200"}]} },
          { t: 'note', text: "Two traps. First, holding y constant holds **everything** built from y constant: ∂/∂x (x² sin y) = 2x sin y. Second, partial derivatives look along only two directions. f = xy ÷ (x² + y²), with f(0, 0) = 0, is 0 on both axes, so f_x(0, 0) = f_y(0, 0) = 0, yet it equals ½ all along the line y = x: it is not even continuous at the origin. calc-gradient-chain looks in every direction." },
          { t: 'check', q: "For f(x, y) = x² sin y, find f_x, f_y and f_xy.", a: "f_x = 2x sin y (sin y is a constant factor), f_y = x² cos y, and f_xy = ∂/∂y (2x sin y) = 2x cos y. Differentiating f_y with respect to x also gives 2x cos y, as Clairaut's theorem promises." },
          { t: 'check', q: "Show that u(x, y) = x² − y² satisfies Laplace's equation u_xx + u_yy = 0.", a: "u_x = 2x, so u_xx = 2; u_y = −2y, so u_yy = −2. Their sum is 2 + (−2) = 0 at every point." },
        ],
        practice: [
          {
            q: "For f(x, y) = x² e^(3y), find f_x, f_y, f_xx, f_yy and f_xy, and evaluate f_x and f_y at (2, 0).",
            a: "f_x = 2x e^(3y) and f_y = 3x² e^(3y) (the chain rule gives the 3). Then f_xx = 2e^(3y), f_yy = 9x² e^(3y) and f_xy = 6x e^(3y); f_yx, from f_y differentiated in x, is also 6x e^(3y). At (2, 0), e⁰ = 1, so f_x = 4 and f_y = 12."
          },
          {
            q: "Describe the domain of f(x, y) = √(y − x²) and sketch its contours f = 0, 1 and 2. Is the surface steeper or flatter as y grows?",
            a: "The square root needs y − x² ≥ 0: the domain is the region on or above the parabola y = x². The contour f = c means √(y − x²) = c, so y = x² + c²: the parabola raised by 0, 1 and 4. Equal steps in f give growing gaps between the contours (1, then 3), so the surface gets flatter as y grows. Indeed f_y = 1 ÷ (2√(y − x²)) shrinks as y − x² grows."
          },
          {
            q: "Show that u = ln(x² + y²) satisfies Laplace's equation u_xx + u_yy = 0 away from the origin.",
            a: "u_x = 2x ÷ (x² + y²). By the quotient rule, u_xx = [2(x² + y²) − 2x × 2x] ÷ (x² + y²)² = 2(y² − x²) ÷ (x² + y²)². The formula is symmetric in x and y, so u_yy = 2(x² − y²) ÷ (x² + y²)². Adding gives 0."
          },
          {
            q: "One mole of an ideal gas has pressure P = 8.314T ÷ V pascals, with T in kelvin and V in m³. At T = 300 K and V = 0.025 m³ find P, ∂P/∂T and ∂P/∂V, and interpret the partial derivatives.",
            a: "P = 8.314 × 300 ÷ 0.025 = 99 768 Pa, close to atmospheric pressure. ∂P/∂T = 8.314 ÷ V = 332.56 Pa per K: warming the gas by 1 K at fixed volume raises the pressure by about 333 Pa. ∂P/∂V = −8.314T ÷ V² = −2494.2 ÷ 0.000625 = −3 990 720 Pa per m³, about −3991 Pa per litre: squeezing the gas into a smaller volume at fixed temperature raises its pressure."
          },
        ],
        exercises: [
          {
            task: "For f(x, y) = x²y + sin(xy), estimate ∂f/∂x and ∂f/∂y at (1, 2) with central differences and h = 0.0001. Print them to 4 decimal places on one line, in the form `f_x ≈ 1.2345, f_y ≈ 6.7890`.",
            starter: `import math

def f(x, y):
    return x**2 * y + math.sin(x * y)

a, b, h = 1.0, 2.0, 0.0001
dx = 0.0    # replace with a central difference in x (y held at b)
dy = 0.0    # replace with a central difference in y (x held at a)
print(f'f_x ≈ {dx:.4f}, f_y ≈ {dy:.4f}')`,
            hint: "For ∂f/∂x use (f(a + h, b) − f(a − h, b)) / (2 * h); for ∂f/∂y move the h into the second argument instead.",
            solution: `import math

def f(x, y):
    return x**2 * y + math.sin(x * y)

a, b, h = 1.0, 2.0, 0.0001
dx = (f(a + h, b) - f(a - h, b)) / (2 * h)
dy = (f(a, b + h) - f(a, b - h)) / (2 * h)
print(f'f_x ≈ {dx:.4f}, f_y ≈ {dy:.4f}')`,
            output: `f_x ≈ 3.1677, f_y ≈ 0.5839`
          },
          {
            task: "Check Laplace's equation numerically for u(x, y) = eˣ sin y at (0.5, 1.0). Estimate u_xx with the second difference (u(a + h, b) − 2u(a, b) + u(a − h, b)) ÷ h², and u_yy the same way in y, with h = 0.001. Print three lines in the form `u_xx ≈ 1.2345`, `u_yy ≈ -1.2345` and `|sum| ≈ 0.1234`, each to 4 decimal places, where the last is abs(u_xx + u_yy).",
            starter: `import math

def u(x, y):
    return math.exp(x) * math.sin(y)

a, b, h = 0.5, 1.0, 0.001
u_xx = 0.0    # second difference in x
u_yy = 0.0    # second difference in y
print(f'u_xx ≈ {u_xx:.4f}')
print(f'u_yy ≈ {u_yy:.4f}')
print(f'|sum| ≈ {abs(u_xx + u_yy):.4f}')`,
            hint: "`u_xx = (u(a + h, b) - 2 * u(a, b) + u(a - h, b)) / h**2`. For u_yy keep a fixed and put ± h on b.",
            solution: `import math

def u(x, y):
    return math.exp(x) * math.sin(y)

a, b, h = 0.5, 1.0, 0.001
u_xx = (u(a + h, b) - 2 * u(a, b) + u(a - h, b)) / h**2
u_yy = (u(a, b + h) - 2 * u(a, b) + u(a, b - h)) / h**2
print(f'u_xx ≈ {u_xx:.4f}')
print(f'u_yy ≈ {u_yy:.4f}')
print(f'|sum| ≈ {abs(u_xx + u_yy):.4f}')`,
            output: `u_xx ≈ 1.3874
u_yy ≈ -1.3874
|sum| ≈ 0.0000`
          },
          {
            task: "A workshop's output is Q = 12 L^(2/3) K^(1/3) units per day. At L = 27 worker-hours and K = 8 machine-hours, compute Q and the marginal products ∂Q/∂L = 8 L^(−1/3) K^(1/3) and ∂Q/∂K = 4 L^(2/3) K^(−2/3). Print them to 2 decimal places in the form `Q = 123.45, dQ/dL = 1.23, dQ/dK = 4.56`.",
            starter: `L, K = 27, 8
Q = 12 * L**(2 / 3) * K**(1 / 3)
dQ_dL = 0.0    # use the formula for the marginal product of labour
dQ_dK = 0.0    # and for machine time
print(f'Q = {Q:.2f}, dQ/dL = {dQ_dL:.2f}, dQ/dK = {dQ_dK:.2f}')`,
            hint: "Powers with fractions need brackets: `L**(-1 / 3)` is 1 divided by the cube root of L.",
            solution: `L, K = 27, 8
Q = 12 * L**(2 / 3) * K**(1 / 3)
dQ_dL = 8 * L**(-1 / 3) * K**(1 / 3)
dQ_dK = 4 * L**(2 / 3) * K**(-2 / 3)
print(f'Q = {Q:.2f}, dQ/dL = {dQ_dL:.2f}, dQ/dK = {dQ_dK:.2f}')`,
            output: `Q = 216.00, dQ/dL = 5.33, dQ/dK = 9.00`
          },
        ]
      },
      {
        id: "calc-gradient-chain",
        title: "The gradient, the chain rule and implicit functions",
        summary: "Use the total differential, the gradient and directional derivatives, differentiate along paths with the multivariable chain rule, and find slopes of contours and comparative statics with dy/dx = −F_x/F_y.",
        blocks: [
          { t: 'p', text: "Partial derivatives say how f changes if you walk due east (x) or due north (y). But you can walk in any direction, and several inputs can change at once. This lesson combines the two partial derivatives into one object, the **gradient**, and uses it to answer three questions: how fast does f change in a given direction, how does f change along a path, and what is the slope of a contour?" },
          { t: 'p', text: "Start from the **linear approximation** of calc-approximation: f(a + dx) ≈ f(a) + f′(a) dx. With two inputs, change x by dx and y by dy in two moves: first x alone, changing f by about f_x dx, then y alone, changing it by about f_y dy. Add the two." },
          { t: 'box', kind: 'rule', title: "The total differential and the tangent plane", text: [
            "`df = f_x dx + f_y dy` is the **total differential**: for small changes dx and dy, the change in f is approximately df.",
            "Equivalently, near (a, b): `f(x, y) ≈ f(a, b) + f_x(a, b)(x − a) + f_y(a, b)(y − b)`. The right-hand side is a plane, the **tangent plane**: zoom in on a smooth surface and it looks flat, just as a curve looks straight.",
            "The error shrinks like the square of the step when the partial derivatives are continuous; the second partials control it, as in calc-taylor."
          ] },
          {
            t: 'example', title: "Measurement errors in a cylinder",
            question: "A cylinder is measured as r = 3.00 ± 0.02 cm and h = 10.00 ± 0.05 cm. Estimate the largest possible error in V = πr²h, and the percentage error.",
            steps: [
              "V = π × 9 × 10 = 90π ≈ 282.7 cm³.",
              "dV = (∂V/∂r) dr + (∂V/∂h) dh = 2πrh dr + πr² dh.",
              "In the worst case both errors push the same way: dV = 60π × 0.02 + 9π × 0.05 = 1.2π + 0.45π = 1.65π ≈ 5.18 cm³.",
              "Divide by V = πr²h to get relative errors: dV ÷ V = 2 dr ÷ r + dh ÷ h = 2 × 0.00667 + 0.005 ≈ 0.0183, about 1.8%.",
              "The radius counts twice because it is squared: for a product of powers, relative errors add, each weighted by its power."
            ],
            answer: "V ≈ 282.7 ± 5.2 cm³, an error of about 1.8%"
          },
          { t: 'p', text: "Now walk in a direction given by a **unit vector** u = (u₁, u₂), one of length 1 (see Vectors). A step of length s moves you by dx = s u₁ and dy = s u₂, so `df ≈ f_x s u₁ + f_y s u₂`. Divide by s and let s → 0: the rate of change of f per unit distance in direction u is f_x u₁ + f_y u₂. That is the **dot product** (see Dot and cross product, and la-dot-product) of u with the vector of partial derivatives." },
          { t: 'box', kind: 'definition', title: "Gradient and directional derivative", text: [
            "The **gradient** of f is the vector of its partial derivatives, `∇f = (∂f/∂x, ∂f/∂y)`, read 'grad f'.",
            "The **directional derivative** of f in the direction of a unit vector u is `D_u f = ∇f · u = f_x u₁ + f_y u₂`.",
            "If a direction is given by a vector v that is not of length 1, first divide it by its length: u = v ÷ |v|."
          ] },
          { t: 'p', text: "Write the dot product using the angle θ between ∇f and u: `D_u f = |∇f| |u| cos θ = |∇f| cos θ`. It is largest when cos θ = 1, that is when u points along ∇f; most negative when u points the opposite way; and zero when u is at right angles to ∇f. That gives the three facts below, which drive the rest of this unit." },
          { t: 'box', kind: 'theorem', title: "What the gradient tells you", text: [
            "∇f points in the direction in which f increases fastest, and |∇f| is that fastest rate.",
            "−∇f is the direction of **steepest descent**: f falls fastest that way, at rate |∇f|.",
            "∇f is perpendicular to the contour through the point: along a contour f does not change, so D_u f = 0 for the tangent direction u."
          ] },
          {
            t: 'example', title: "Which way to cool fastest?",
            question: "On the plate T(x, y) = 100 − x² − 2y² °C of calc-partial-derivatives (x, y in cm), find the rate of change of T at P = (1, 2) in the direction of the point (4, 6), and the direction of fastest cooling.",
            steps: [
              "∇T = (−2x, −4y), so at P, ∇T = (−2, −8). Here T = 100 − 1 − 8 = 91 °C.",
              "The direction to (4, 6) is v = (3, 4), of length 5, so u = (0.6, 0.8).",
              "D_u T = (−2)(0.6) + (−8)(0.8) = −1.2 − 6.4 = −7.6 °C per cm.",
              "Fastest cooling is along −∇T = (2, 8). Its length is √68 ≈ 8.25, so the unit direction is (2, 8) ÷ √68 ≈ (0.243, 0.970), and T falls at 8.25 °C per cm that way.",
              "Check: 7.6 < 8.25, as it must be. The two directions differ by cos⁻¹(7.6 ÷ 8.25) ≈ 23°."
            ],
            answer: "T falls at 7.6 °C per cm towards (4, 6); fastest cooling is along (0.243, 0.970), at about 8.25 °C per cm"
          },
          { t: 'chart', chart: {"title": "The gradient is perpendicular to the contour", "xlabel": "x (cm)", "ylabel": "y (cm)", "series": [{"kind": "line", "x": [1.0, 0.9962, 0.9848, 0.9659, 0.9397, 0.9063, 0.866, 0.8192, 0.766, 0.7071, 0.6428, 0.5736, 0.5, 0.4226, 0.342, 0.2588, 0.1736, 0.08716, 0.0, -0.08716, -0.1736, -0.2588, -0.342, -0.4226, -0.5, -0.5736, -0.6428, -0.7071, -0.766, -0.8192, -0.866, -0.9063, -0.9397, -0.9659, -0.9848, -0.9962, -1.0, -0.9962, -0.9848, -0.9659, -0.9397, -0.9063, -0.866, -0.8192, -0.766, -0.7071, -0.6428, -0.5736, -0.5, -0.4226, -0.342, -0.2588, -0.1736, -0.08716, 0.0, 0.08716, 0.1736, 0.2588, 0.342, 0.4226, 0.5, 0.5736, 0.6428, 0.7071, 0.766, 0.8192, 0.866, 0.9063, 0.9397, 0.9659, 0.9848, 0.9962, 1.0], "y": [0.0, 0.06163, 0.1228, 0.183, 0.2418, 0.2988, 0.3536, 0.4056, 0.4545, 0.5, 0.5417, 0.5792, 0.6124, 0.6409, 0.6645, 0.683, 0.6964, 0.7044, 0.7071, 0.7044, 0.6964, 0.683, 0.6645, 0.6409, 0.6124, 0.5792, 0.5417, 0.5, 0.4545, 0.4056, 0.3536, 0.2988, 0.2418, 0.183, 0.1228, 0.06163, 0.0, -0.06163, -0.1228, -0.183, -0.2418, -0.2988, -0.3536, -0.4056, -0.4545, -0.5, -0.5417, -0.5792, -0.6124, -0.6409, -0.6645, -0.683, -0.6964, -0.7044, -0.7071, -0.7044, -0.6964, -0.683, -0.6645, -0.6409, -0.6124, -0.5792, -0.5417, -0.5, -0.4545, -0.4056, -0.3536, -0.2988, -0.2418, -0.183, -0.1228, -0.06163, 0.0], "label": "T = 99 °C"}, {"kind": "line", "x": [3.0, 2.989, 2.954, 2.898, 2.819, 2.719, 2.598, 2.457, 2.298, 2.121, 1.928, 1.721, 1.5, 1.268, 1.026, 0.7765, 0.5209, 0.2615, 0.0, -0.2615, -0.5209, -0.7765, -1.026, -1.268, -1.5, -1.721, -1.928, -2.121, -2.298, -2.457, -2.598, -2.719, -2.819, -2.898, -2.954, -2.989, -3.0, -2.989, -2.954, -2.898, -2.819, -2.719, -2.598, -2.457, -2.298, -2.121, -1.928, -1.721, -1.5, -1.268, -1.026, -0.7765, -0.5209, -0.2615, 0.0, 0.2615, 0.5209, 0.7765, 1.026, 1.268, 1.5, 1.721, 1.928, 2.121, 2.298, 2.457, 2.598, 2.719, 2.819, 2.898, 2.954, 2.989, 3.0], "y": [0.0, 0.1849, 0.3684, 0.549, 0.7255, 0.8965, 1.061, 1.217, 1.364, 1.5, 1.625, 1.738, 1.837, 1.923, 1.993, 2.049, 2.089, 2.113, 2.121, 2.113, 2.089, 2.049, 1.993, 1.923, 1.837, 1.738, 1.625, 1.5, 1.364, 1.217, 1.061, 0.8965, 0.7255, 0.549, 0.3684, 0.1849, 0.0, -0.1849, -0.3684, -0.549, -0.7255, -0.8965, -1.061, -1.217, -1.364, -1.5, -1.625, -1.738, -1.837, -1.923, -1.993, -2.049, -2.089, -2.113, -2.121, -2.113, -2.089, -2.049, -1.993, -1.923, -1.837, -1.738, -1.625, -1.5, -1.364, -1.217, -1.061, -0.8965, -0.7255, -0.549, -0.3684, -0.1849, 0.0], "label": "T = 91 °C"}, {"kind": "line", "x": [5.0, 4.981, 4.924, 4.83, 4.698, 4.532, 4.33, 4.096, 3.83, 3.536, 3.214, 2.868, 2.5, 2.113, 1.71, 1.294, 0.8682, 0.4358, 0.0, -0.4358, -0.8682, -1.294, -1.71, -2.113, -2.5, -2.868, -3.214, -3.536, -3.83, -4.096, -4.33, -4.532, -4.698, -4.83, -4.924, -4.981, -5.0, -4.981, -4.924, -4.83, -4.698, -4.532, -4.33, -4.096, -3.83, -3.536, -3.214, -2.868, -2.5, -2.113, -1.71, -1.294, -0.8682, -0.4358, 0.0, 0.4358, 0.8682, 1.294, 1.71, 2.113, 2.5, 2.868, 3.214, 3.536, 3.83, 4.096, 4.33, 4.532, 4.698, 4.83, 4.924, 4.981, 5.0], "y": [0.0, 0.3081, 0.6139, 0.9151, 1.209, 1.494, 1.768, 2.028, 2.273, 2.5, 2.708, 2.896, 3.062, 3.204, 3.322, 3.415, 3.482, 3.522, 3.536, 3.522, 3.482, 3.415, 3.322, 3.204, 3.062, 2.896, 2.708, 2.5, 2.273, 2.028, 1.768, 1.494, 1.209, 0.9151, 0.6139, 0.3081, 0.0, -0.3081, -0.6139, -0.9151, -1.209, -1.494, -1.768, -2.028, -2.273, -2.5, -2.708, -2.896, -3.062, -3.204, -3.322, -3.415, -3.482, -3.522, -3.536, -3.522, -3.482, -3.415, -3.322, -3.204, -3.062, -2.896, -2.708, -2.5, -2.273, -2.028, -1.768, -1.494, -1.209, -0.9151, -0.6139, -0.3081, 0.0], "label": "T = 75 °C"}, {"kind": "line", "x": [1.0, 0.6362], "y": [2.0, 0.5448], "label": "direction of ∇T (uphill)"}, {"kind": "line", "x": [-0.4552, 2.455], "y": [2.364, 1.636], "label": "tangent to the contour", "dashed": true}], "marks": [{"x": 1, "y": 2, "label": "P (1, 2), T = 91"}]} },
          { t: 'p', text: "On the chart the gradient at P points inwards, towards the hotter metal near the centre, and it crosses the contour T = 91 at a right angle (exactly so on a chart with equal scales on both axes). Walking along the dashed tangent keeps the temperature steady, to first order." },
          {
            t: 'code',
            title: "Directional derivatives in every direction",
            code: `import math

def T(x, y):
    return 100 - x**2 - 2 * y**2

a, b = 1.0, 2.0
gx, gy = -2 * a, -4 * b                  # ∇T at P
s = 1e-5                                 # a small step
for deg in range(0, 360, 45):
    u1, u2 = math.cos(math.radians(deg)), math.sin(math.radians(deg))
    numeric = (T(a + s * u1, b + s * u2)
               - T(a - s * u1, b - s * u2)) / (2 * s)
    formula = gx * u1 + gy * u2
    print(f'{deg:3d}°: numeric {numeric:7.3f}, ∇T·u {formula:7.3f}')

angle = math.degrees(math.atan2(gy, gx)) % 360
print(f'steepest climb at {angle:.1f}°, rate |∇T| = '
      f'{math.hypot(gx, gy):.3f} °C per cm')`,
            output: `  0°: numeric  -2.000, ∇T·u  -2.000
 45°: numeric  -7.071, ∇T·u  -7.071
 90°: numeric  -8.000, ∇T·u  -8.000
135°: numeric  -4.243, ∇T·u  -4.243
180°: numeric   2.000, ∇T·u   2.000
225°: numeric   7.071, ∇T·u   7.071
270°: numeric   8.000, ∇T·u   8.000
315°: numeric   4.243, ∇T·u   4.243
steepest climb at 256.0°, rate |∇T| = 8.246 °C per cm`,
            explain: [
              "For each direction u = (cos θ, sin θ) the numeric column steps a small distance along u, moving x and y together, and measures the rate. The formula column is the dot product ∇T · u. They agree in every direction.",
              "The rate changes sign between 135° and 180° and again between 315° and 0°: somewhere in each of those gaps lies a direction along the contour, where the rate is zero.",
              "`math.atan2(gy, gx)` gives the angle of the gradient itself, 256.0°. No sampled direction beats |∇T| = √68 ≈ 8.246: the largest value printed is 8.000, at 270°, the sample closest to 256°."
            ]
          },
          { t: 'p', text: "Next, let the inputs move with time. A sensor slides across the plate along a path x(t), y(t), and reads z(t) = T(x(t), y(t)). In a short time dt, x changes by about (dx/dt) dt and y by about (dy/dt) dt, and the total differential turns these into a change in T. Divide by dt:" },
          { t: 'box', kind: 'rule', title: "The multivariable chain rule", text: [
            "If z = f(x, y) with x = x(t) and y = y(t), then `dz/dt = (∂f/∂x)(dx/dt) + (∂f/∂y)(dy/dt) = ∇f · (dx/dt, dy/dt)`.",
            "If x and y depend on two variables s and t, then `∂z/∂s = f_x x_s + f_y y_s` and `∂z/∂t = f_x x_t + f_y y_t`.",
            "One term for each route from z down to the variable: multiply the derivatives along each route, then add the routes."
          ] },
          {
            t: 'example', title: "A sensor going round a circle",
            question: "A sensor moves round the unit circle, x = cos t, y = sin t, on the plate T = 100 − x² − 2y². Find dT/dt with the chain rule, and check it by substituting first.",
            steps: [
              "T_x = −2x and T_y = −4y; dx/dt = −sin t and dy/dt = cos t.",
              "Chain rule: dT/dt = (−2x)(−sin t) + (−4y)(cos t) = 2 cos t sin t − 4 sin t cos t = −2 sin t cos t.",
              "Check: substituting first, T = 100 − cos²t − 2 sin²t = 99 − sin²t, whose derivative is −2 sin t cos t ✓.",
              "Meaning: from (1, 0) at t = 0 to (0, 1) at t = π/2 the reading falls from 99 °C to 98 °C, fastest at t = π/4, where dT/dt = −1 °C per second."
            ],
            answer: "dT/dt = −2 sin t cos t = −sin 2t °C per second (with t in seconds)"
          },
          {
            t: 'code',
            title: "The chain rule against a direct difference",
            code: `import math

def T(x, y):
    return 100 - x**2 - 2 * y**2

def path(t):
    return math.cos(t), math.sin(t)

def chain(t):
    x, y = path(t)
    T_x, T_y = -2 * x, -4 * y            # partial derivatives
    dx, dy = -math.sin(t), math.cos(t)   # velocity along the path
    return T_x * dx + T_y * dy

h = 1e-5
for t in [0.3, 0.6, math.pi / 4, 1.2]:
    numeric = (T(*path(t + h)) - T(*path(t - h))) / (2 * h)
    print(f't = {t:.4f}: chain rule {chain(t):+.5f}, '
          f'numeric {numeric:+.5f}, -sin 2t {-math.sin(2 * t):+.5f}')`,
            output: `t = 0.3000: chain rule -0.56464, numeric -0.56464, -sin 2t -0.56464
t = 0.6000: chain rule -0.93204, numeric -0.93204, -sin 2t -0.93204
t = 0.7854: chain rule -1.00000, numeric -1.00000, -sin 2t -1.00000
t = 1.2000: chain rule -0.67546, numeric -0.67546, -sin 2t -0.67546`,
            explain: [
              "`chain` is the formula dT/dt = T_x x′(t) + T_y y′(t): the gradient dotted with the velocity of the sensor.",
              "The numeric column never uses a partial derivative: it simply reads T a moment before and after and divides by the time between. All three columns agree."
            ]
          },
          { t: 'p', text: "With two inputs that depend on two variables, the four derivatives x_s, x_t, y_s and y_t form a 2 × 2 matrix, the **Jacobian matrix** J of the change of variables, and the chain rule becomes a row vector times a matrix: [z_s z_t] = [f_x f_y] J. This is the matrix product of la-matrix-operations. For polar coordinates, x = r cos θ and y = r sin θ, the Jacobian is shown below; its determinant, r, reappears in calc-double-integrals. Economists use Jacobians the same way to solve models in symbols (econ-comparative-statics)." },
          { t: 'matrix', label: "J = ∂(x, y)/∂(r, θ) =", rows: [["cos θ", "−r sin θ"], ["sin θ", "r cos θ"]] },
          { t: 'check', q: "A potter throws a cylinder of clay. Its volume V = πr²h stays fixed while the radius r = 3 cm shrinks at 0.01 cm/s and the height is h = 10 cm. How fast is the height growing?", a: "By the chain rule, dV/dt = 2πrh (dr/dt) + πr² (dh/dt) = 0. So dh/dt = −2h (dr/dt) ÷ r = −2 × 10 × (−0.01) ÷ 3 ≈ 0.0667 cm/s. These are the related rates of calc-implicit, now with two changing quantities." },
          { t: 'p', text: "Finally, contours. An equation F(x, y) = c usually describes a curve, such as the circle x² + y² = 25 or the isoquant 10√(LK) = 200 of calc-partial-derivatives. Near most of its points the curve is the graph of some function y(x), even when you cannot solve for it. Along the curve F(x, y(x)) = c for every x. Differentiate both sides with respect to x by the chain rule, where x moves at rate 1 and y at rate dy/dx: `F_x × 1 + F_y × dy/dx = 0`, so `dy/dx = −F_x ÷ F_y`." },
          { t: 'p', text: "This is the implicit differentiation of calc-implicit, done once and for all. It also confirms the gradient fact: the tangent direction (1, dy/dx) = (1, −F_x/F_y) has dot product F_x − F_x = 0 with ∇F, so ∇F is perpendicular to the curve." },
          { t: 'box', kind: 'theorem', title: "The implicit function theorem (two variables)", text: [
            "Suppose F has continuous partial derivatives near (a, b), F(a, b) = c and F_y(a, b) ≠ 0. Then near (a, b) the equation F(x, y) = c defines y as a differentiable function of x, with `dy/dx = −F_x ÷ F_y`.",
            "If F_y(a, b) = 0 the curve may have a vertical tangent there, or cross itself, and y need not be a function of x.",
            "With n equations in n unknowns the same theorem needs the Jacobian matrix to have a non-zero determinant (la-inverses), and it is the engine of econ-comparative-statics."
          ] },
          {
            t: 'example', title: "Slopes of contours without solving",
            question: "Find dy/dx on the curve x³ + y³ = 6xy at (3, 3), and the slope dK/dL of the isoquant 10√(LK) = 200 at (L, K) = (16, 25).",
            steps: [
              "Take F = x³ + y³ − 6xy. Check the point: 27 + 27 = 54 = 6 × 9 ✓.",
              "F_x = 3x² − 6y = 27 − 18 = 9 and F_y = 3y² − 6x = 9, so dy/dx = −9 ÷ 9 = −1.",
              "For the isoquant use Q = 10√(LK): Q_L = 5√(K/L) = 6.25 and Q_K = 5√(L/K) = 4, as in calc-partial-derivatives.",
              "dK/dL = −Q_L ÷ Q_K = −6.25 ÷ 4 = −1.5625. In general −Q_L ÷ Q_K simplifies to −K/L = −25/16.",
              "Meaning: to hold output at 200 units, each extra worker-hour replaces about 1.56 machine-hours. Economists call this rate the **marginal rate of technical substitution** (econ-production); with a utility function in place of Q it is the marginal rate of substitution (econ-consumer)."
            ],
            answer: "dy/dx = −1 at (3, 3), and dK/dL = −1.5625 on the isoquant at (16, 25)"
          },
          { t: 'p', text: "The theorem does more than find slopes. Many models have an equilibrium condition F(x, a) = 0, where x settles by itself and a is a parameter you control. The same calculation, `dx/da = −F_a ÷ F_x`, tells you how the equilibrium moves when the parameter changes, without re-solving the model. Economists call this **comparative statics** (econ-supply-demand, econ-comparative-statics)." },
          { t: 'p', text: "A physical example: a mass m hangs from a spring that stiffens as it stretches, with restoring force kx + βx³. At rest F(x, m) = kx + βx³ − mg = 0. Here F_m = −g and F_x = k + 3βx², so `dx/dm = g ÷ (k + 3βx²)`: the further the spring is already stretched, the less an extra kilogram stretches it." },
          {
            t: 'code',
            title: "Comparative statics for a stiffening spring",
            code: `k, beta, g = 200.0, 5000.0, 9.81     # N/m, N/m³, m/s²

def F(x, m):
    return k * x + beta * x**3 - m * g

def F_x(x, m):
    return k + 3 * beta * x**2

def rest(m):
    """Solve F(x, m) = 0 by Newton's method (calc-approximation)."""
    x = 0.1
    for step in range(50):
        x = x - F(x, m) / F_x(x, m)
    return x

for m in [2.0, 5.0, 10.0]:
    x = rest(m)
    d = 1e-6
    numeric = (rest(m + d) - rest(m - d)) / (2 * d)
    formula = g / F_x(x, m)          # -F_m / F_x, with F_m = -g
    print(f'm = {m:4.1f} kg: x = {x:.4f} m, dx/dm = {numeric:.5f}'
          f' (numeric), {formula:.5f} (formula) m/kg')`,
            output: `m =  2.0 kg: x = 0.0835 m, dx/dm = 0.03220 (numeric), 0.03220 (formula) m/kg
m =  5.0 kg: x = 0.1540 m, dx/dm = 0.01766 (numeric), 0.01766 (formula) m/kg
m = 10.0 kg: x = 0.2209 m, dx/dm = 0.01052 (numeric), 0.01052 (formula) m/kg`,
            explain: [
              "`rest(m)` finds the equilibrium stretch with Newton's method. We never need x as a formula in m (the cubic has one, but it is ugly).",
              "The numeric column re-solves the model at m ± 10⁻⁶ kg and takes a central difference. The formula column uses only the solution itself and −F_m ÷ F_x. They agree to every printed digit.",
              "dx/dm falls from 0.0322 to 0.0105 m/kg as the load grows: the spring stiffens (F_x grows), so each extra kilogram stretches it less."
            ]
          },
          { t: 'check', q: "At P = (1, 2) on the plate T = 100 − x² − 2y², in which directions is the rate of change of T zero?", a: "Where ∇T · u = 0, with ∇T = (−2, −8): u is perpendicular to (−2, −8), so u = ±(8, −2) ÷ √68 ≈ ±(0.970, −0.243). These run along the contour T = 91 through P." },
        ],
        practice: [
          {
            q: "For f(x, y) = x²y − y³ at (2, 1), find ∇f, the rate of change of f in the direction of the point (5, 5), and the greatest rate of increase of f at (2, 1).",
            a: "∇f = (2xy, x² − 3y²) = (4, 1). The direction to (5, 5) is (3, 4), of length 5, so u = (0.6, 0.8) and D_u f = 4 × 0.6 + 1 × 0.8 = 3.2. The greatest rate is |∇f| = √17 ≈ 4.12, in the direction (4, 1) ÷ √17."
          },
          {
            q: "With x = r cos θ and y = r sin θ, show that ∂f/∂r = f_x cos θ + f_y sin θ. Use it for f = x² + y² and for f = xy, and check by substituting first.",
            a: "Chain rule: ∂f/∂r = f_x ∂x/∂r + f_y ∂y/∂r = f_x cos θ + f_y sin θ. For f = x² + y²: 2x cos θ + 2y sin θ = 2r cos²θ + 2r sin²θ = 2r; directly, f = r², so ∂f/∂r = 2r ✓. For f = xy: y cos θ + x sin θ = 2r sin θ cos θ; directly, f = r² sin θ cos θ, so ∂f/∂r = 2r sin θ cos θ ✓."
          },
          {
            q: "The curve x²y + y³ = 10 passes through (3, 1). Find dy/dx there.",
            a: "F = x²y + y³: F_x = 2xy = 6 and F_y = x² + 3y² = 12. So dy/dx = −F_x ÷ F_y = −6 ÷ 12 = −0.5."
          },
          {
            q: "For a fixed amount of ideal gas, PV = nRT. Show that (∂P/∂V)(∂V/∂T)(∂T/∂P) = −1, where each partial derivative holds the third variable fixed. Why is the answer not +1?",
            a: "P = nRT/V gives ∂P/∂V = −nRT/V². V = nRT/P gives ∂V/∂T = nR/P. T = PV/(nR) gives ∂T/∂P = V/(nR). The product is −nRT/V² × nR/P × V/(nR) = −nRT/(PV) = −1, since PV = nRT. The derivatives are not fractions that cancel: each holds a different variable fixed. With F = PV − nRT, each is a ratio −F_a/F_b, and three minus signs multiply to −1."
          },
        ],
        exercises: [
          {
            task: "For f(x, y) = x²y + 3y² at the point (1, 2), compute the gradient from the partial derivatives f_x = 2xy and f_y = x² + 6y, the directional derivative towards the point (4, 6), and the greatest rate of increase |∇f|. Print one line in the form `grad = (1.0, 2.0), D_u f = 1.2345, max rate = 1.2345`, with the gradient to 1 decimal place and the rates to 4.",
            starter: `import math

x, y = 1.0, 2.0
gx, gy = 0.0, 0.0        # the partial derivatives at (x, y)
vx, vy = 4 - x, 6 - y    # direction towards (4, 6)
D = 0.0                  # make (vx, vy) a unit vector, then dot it with ∇f
print(f'grad = ({gx:.1f}, {gy:.1f}), D_u f = {D:.4f}, '
      f'max rate = {math.hypot(gx, gy):.4f}')`,
            hint: "Divide (vx, vy) by its length `math.hypot(vx, vy)` to get u, then D = gx * u1 + gy * u2.",
            solution: `import math

x, y = 1.0, 2.0
gx, gy = 2 * x * y, x**2 + 6 * y
vx, vy = 4 - x, 6 - y
length = math.hypot(vx, vy)
D = gx * vx / length + gy * vy / length
print(f'grad = ({gx:.1f}, {gy:.1f}), D_u f = {D:.4f}, '
      f'max rate = {math.hypot(gx, gy):.4f}')`,
            output: `grad = (4.0, 13.0), D_u f = 12.8000, max rate = 13.6015`
          },
          {
            task: "A rectangular block is measured as x = 20 ± 0.1 cm, y = 10 ± 0.05 cm and z = 5 ± 0.05 cm. Use the total differential dV = yz dx + xz dy + xy dz (the worst case, all errors adding) to estimate the error in V = xyz. Print one line in the form `V = 123.4 cm³, dV = 1.23 cm³ (1.23%)`.",
            starter: `x, y, z = 20.0, 10.0, 5.0
dx, dy, dz = 0.1, 0.05, 0.05
V = x * y * z
dV = 0.0    # the total differential, one term per measurement
print(f'V = {V:.1f} cm³, dV = {dV:.2f} cm³ ({100 * dV / V:.2f}%)')`,
            hint: "∂V/∂x = yz, ∂V/∂y = xz and ∂V/∂z = xy. Multiply each by its error and add.",
            solution: `x, y, z = 20.0, 10.0, 5.0
dx, dy, dz = 0.1, 0.05, 0.05
V = x * y * z
dV = y * z * dx + x * z * dy + x * y * dz
print(f'V = {V:.1f} cm³, dV = {dV:.2f} cm³ ({100 * dV / V:.2f}%)')`,
            output: `V = 1000.0 cm³, dV = 20.00 cm³ (2.00%)`
          },
          {
            task: "The curve x³ + y³ = 6xy passes through (4/3, 8/3). Use the implicit function theorem, dy/dx = −F_x ÷ F_y with F = x³ + y³ − 6xy, to find the slope there. Print two lines in the form `F at the point = 0.0000` (this shows the point is on the curve) and `dy/dx = 1.2345`.",
            starter: `x, y = 4 / 3, 8 / 3
F = x**3 + y**3 - 6 * x * y
F_x = 1.0    # replace with the partial derivative of F in x
F_y = 1.0    # replace with the partial derivative of F in y
print(f'F at the point = {abs(F):.4f}')
print(f'dy/dx = {-F_x / F_y:.4f}')`,
            hint: "F_x = 3x² − 6y and F_y = 3y² − 6x.",
            solution: `x, y = 4 / 3, 8 / 3
F = x**3 + y**3 - 6 * x * y
F_x = 3 * x**2 - 6 * y
F_y = 3 * y**2 - 6 * x
print(f'F at the point = {abs(F):.4f}')
print(f'dy/dx = {-F_x / F_y:.4f}')`,
            output: `F at the point = 0.0000
dy/dx = 0.8000`
          },
        ]
      },
      {
        id: "calc-unconstrained-optimisation",
        title: "Stationary points, the Hessian and gradient descent",
        summary: "Find the stationary points of a function of two variables, classify them with the Hessian and its determinant, and minimise by gradient descent when the equations are too hard to solve.",
        blocks: [
          { t: 'p', text: "In calc-optimisation you found the best value of a one-variable function by solving f′(x) = 0 and testing with f″. Real design problems have several dials to turn at once: the length and width of a box, the gradient and intercept of a fitted line, the positions of the joints in a frame. This lesson finds and classifies the high and low points of a surface z = f(x, y), and ends with **gradient descent**, the method computers use when there are thousands of variables." },
          { t: 'p', text: "Suppose f has a local minimum at (a, b): f(a, b) ≤ f(x, y) for all (x, y) near (a, b). Then the slice g(x) = f(x, b) has a local minimum at x = a, so g′(a) = f_x(a, b) = 0. The slice in the y direction gives f_y(a, b) = 0. So at a smooth local maximum or minimum the gradient is the zero vector, and the tangent plane is horizontal." },
          { t: 'box', kind: 'definition', title: "Stationary points", text: [
            "(a, b) is a **stationary point** (or critical point) of f if `∇f(a, b) = 0`, that is f_x(a, b) = 0 and f_y(a, b) = 0.",
            "A **local minimum** is lower than every nearby point and a **local maximum** is higher. A **saddle point** is a stationary point that is neither: higher than nearby points in some directions and lower in others.",
            "Every smooth local extremum inside the domain is a stationary point, but not every stationary point is an extremum."
          ] },
          { t: 'p', text: "Three surfaces show everything that can happen. `x² + y²` is a bowl with a minimum at the origin; `−x² − y²` is a dome with a maximum; `x² − y²` is a **saddle**: along the x-axis the origin is a minimum, along the y-axis a maximum. A mountain pass is a saddle: the lowest point along the ridge, but the highest point of the road that crosses the ridge from one valley to the next. All three have ∇f = 0 at the origin, so first derivatives cannot tell them apart. In one variable f″ decided; in two there are three second derivatives to combine." },
          { t: 'p', text: "Zoom in on a stationary point (a, b) with the two-variable Taylor expansion (calc-taylor), taking steps h in x and k in y. The first-order terms vanish because ∇f = 0, leaving `f(a + h, b + k) − f(a, b) ≈ ½(Ah² + 2Bhk + Ck²)`, where A = f_xx, B = f_xy and C = f_yy at the point. Everything depends on the sign of the **quadratic form** Q(h, k) = Ah² + 2Bhk + Ck²." },
          { t: 'p', text: "Complete the square, as for a quadratic (see Expanding brackets and quadratics). If A ≠ 0, `A × Q = (Ah + Bk)² + (AC − B²)k²`. If AC − B² > 0 the right-hand side is positive for every step except (0, 0), so Q always has the sign of A: a minimum if A > 0, a maximum if A < 0. If AC − B² < 0, the step k = 0 makes A × Q = A²h² > 0, while the step h = −Bk/A makes A × Q = (AC − B²)k² < 0. Q takes both signs: a saddle." },
          { t: 'box', kind: 'theorem', title: "The second-derivative test with the Hessian", text: [
            "The **Hessian** of f is the matrix of second partials H = [f_xx f_xy; f_xy f_yy], symmetric by Clairaut's theorem. At a stationary point let D = det H = f_xx f_yy − f_xy².",
            "D > 0 and f_xx > 0: a local minimum (H is **positive definite**).",
            "D > 0 and f_xx < 0: a local maximum (H is **negative definite**).",
            "D < 0: a saddle point (H is **indefinite**).",
            "D = 0: the test is inconclusive; look at slices or higher terms."
          ] },
          { t: 'matrix', label: "H =", rows: [["f_xx", "f_xy"], ["f_xy", "f_yy"]] },
          { t: 'note', text: "This is matrix algebra in disguise. 'f_xx > 0 and det H > 0' is the **leading principal minors** test for a positive definite matrix in la-symmetric-quadratic. Equivalently, both **eigenvalues** of H are positive (see Eigenvalues and eigenvectors): the eigenvectors are the directions of greatest and least curvature, and the eigenvalues are those curvatures. Since det H is the product of the eigenvalues, D < 0 means one positive and one negative eigenvalue: a saddle. With n variables H is n × n and the eigenvalue test works unchanged. In the Economic models class (econ-firm, econ-production) these are the **second-order conditions** that confirm a maximum or minimum." },
          {
            t: 'example', title: "Classifying the stationary points of x³ + y³ − 3xy",
            question: "Find and classify the stationary points of f(x, y) = x³ + y³ − 3xy.",
            steps: [
              "f_x = 3x² − 3y and f_y = 3y² − 3x. Setting both to zero gives y = x² and x = y².",
              "Substitute: x = (x²)² = x⁴, so x(x³ − 1) = 0, giving x = 0 or x = 1 (the only real roots). The points are (0, 0) and (1, 1).",
              "Second partials: f_xx = 6x, f_xy = −3, f_yy = 6y.",
              "At (0, 0): H = [0 −3; −3 0] and D = 0 − 9 = −9 < 0: a saddle.",
              "At (1, 1): H = [6 −3; −3 6] and D = 36 − 9 = 27 > 0 with f_xx = 6 > 0: a local minimum, f(1, 1) = 1 + 1 − 3 = −1.",
              "It is not a global minimum: along y = 0, f = x³, which goes to −∞ as x → −∞."
            ],
            answer: "A saddle at (0, 0) and a local minimum f = −1 at (1, 1)"
          },
          { t: 'chart', chart: {"title": "Contours of f(x, y) = x³ + y³ − 3xy", "xlabel": "x", "ylabel": "y", "series": [{"kind": "line", "x": [1.177, 1.184, 1.19, 1.196, 1.199, 1.201, 1.2, 1.195, 1.186, 1.173, 1.156, 1.136, 1.115, 1.094, 1.073, 1.052, 1.034, 1.016, 1.0, 0.9851, 0.9713, 0.9585, 0.9465, 0.9352, 0.9244, 0.9141, 0.9042, 0.8946, 0.8852, 0.8759, 0.8667, 0.8575, 0.8483, 0.8391, 0.8298, 0.8206, 0.8114, 0.8025, 0.794, 0.7865, 0.7805, 0.7768, 0.7765, 0.7805, 0.7897, 0.8042, 0.8235, 0.8463, 0.8709, 0.8959, 0.9201, 0.9428, 0.9637, 0.9827, 1.0, 1.016, 1.03, 1.043, 1.055, 1.066, 1.077, 1.087, 1.096, 1.105, 1.114, 1.123, 1.131, 1.139, 1.147, 1.155, 1.163, 1.17, 1.177], "y": [1.0, 1.016, 1.034, 1.052, 1.073, 1.094, 1.115, 1.136, 1.156, 1.173, 1.186, 1.195, 1.2, 1.201, 1.199, 1.196, 1.19, 1.184, 1.177, 1.17, 1.163, 1.155, 1.147, 1.139, 1.131, 1.123, 1.114, 1.105, 1.096, 1.087, 1.077, 1.066, 1.055, 1.043, 1.03, 1.016, 1.0, 0.9827, 0.9637, 0.9428, 0.9201, 0.8959, 0.8709, 0.8463, 0.8235, 0.8042, 0.7897, 0.7805, 0.7765, 0.7768, 0.7805, 0.7865, 0.794, 0.8025, 0.8114, 0.8206, 0.8298, 0.8391, 0.8483, 0.8575, 0.8667, 0.8759, 0.8852, 0.8946, 0.9042, 0.9141, 0.9244, 0.9352, 0.9465, 0.9585, 0.9713, 0.9851, 1.0], "label": "f = -0.9"}, {"kind": "line", "x": [1.346, 1.358, 1.369, 1.378, 1.384, 1.386, 1.383, 1.373, 1.356, 1.331, 1.298, 1.261, 1.221, 1.18, 1.14, 1.101, 1.065, 1.031, 1.0, 0.9709, 0.9438, 0.9184, 0.8945, 0.8719, 0.8502, 0.8293, 0.809, 0.7892, 0.7696, 0.7501, 0.7307, 0.7111, 0.6912, 0.6711, 0.6505, 0.6296, 0.6084, 0.5872, 0.5665, 0.5471, 0.5303, 0.5181, 0.5131, 0.5182, 0.5358, 0.5671, 0.6105, 0.6626, 0.7189, 0.7753, 0.829, 0.8786, 0.9236, 0.9639, 1.0, 1.032, 1.062, 1.088, 1.112, 1.135, 1.155, 1.175, 1.193, 1.211, 1.228, 1.244, 1.259, 1.275, 1.29, 1.304, 1.319, 1.333, 1.346], "y": [1.0, 1.031, 1.065, 1.101, 1.14, 1.18, 1.221, 1.261, 1.298, 1.331, 1.356, 1.373, 1.383, 1.386, 1.384, 1.378, 1.369, 1.358, 1.346, 1.333, 1.319, 1.304, 1.29, 1.275, 1.259, 1.244, 1.228, 1.211, 1.193, 1.175, 1.155, 1.135, 1.112, 1.088, 1.062, 1.032, 1.0, 0.9639, 0.9236, 0.8786, 0.829, 0.7753, 0.7189, 0.6626, 0.6105, 0.5671, 0.5358, 0.5182, 0.5131, 0.5181, 0.5303, 0.5471, 0.5665, 0.5872, 0.6084, 0.6296, 0.6505, 0.6711, 0.6912, 0.7111, 0.7307, 0.7501, 0.7696, 0.7892, 0.809, 0.8293, 0.8502, 0.8719, 0.8945, 0.9184, 0.9438, 0.9709, 1.0], "label": "f = -0.6"}, {"kind": "line", "x": [1.45, 1.466, 1.479, 1.49, 1.498, 1.5, 1.495, 1.482, 1.459, 1.426, 1.385, 1.337, 1.286, 1.233, 1.181, 1.131, 1.085, 1.041, 1.0, 0.962, 0.9266, 0.8932, 0.8617, 0.8317, 0.8029, 0.7751, 0.7479, 0.7211, 0.6946, 0.6681, 0.6414, 0.6143, 0.5866, 0.5582, 0.5289, 0.4986, 0.4674, 0.4353, 0.403, 0.3713, 0.3417, 0.3172, 0.3016, 0.3005, 0.3198, 0.3633, 0.4292, 0.5102, 0.5968, 0.6816, 0.7604, 0.8315, 0.8947, 0.9506, 1.0, 1.044, 1.083, 1.118, 1.15, 1.18, 1.207, 1.232, 1.256, 1.279, 1.3, 1.321, 1.341, 1.361, 1.38, 1.398, 1.416, 1.434, 1.45], "y": [1.0, 1.041, 1.085, 1.131, 1.181, 1.233, 1.286, 1.337, 1.385, 1.426, 1.459, 1.482, 1.495, 1.5, 1.498, 1.49, 1.479, 1.466, 1.45, 1.434, 1.416, 1.398, 1.38, 1.361, 1.341, 1.321, 1.3, 1.279, 1.256, 1.232, 1.207, 1.18, 1.15, 1.118, 1.083, 1.044, 1.0, 0.9506, 0.8947, 0.8315, 0.7604, 0.6816, 0.5968, 0.5102, 0.4292, 0.3633, 0.3198, 0.3005, 0.3016, 0.3172, 0.3417, 0.3713, 0.403, 0.4353, 0.4674, 0.4986, 0.5289, 0.5582, 0.5866, 0.6143, 0.6414, 0.6681, 0.6946, 0.7211, 0.7479, 0.7751, 0.8029, 0.8317, 0.8617, 0.8932, 0.9266, 0.962, 1.0], "label": "f = -0.3"}, {"kind": "line", "x": [0.4176, 0.3598, 0.3079, 0.2613, 0.2196, 0.1823, 0.1491, 0.1196, 0.09379, 0.07133, 0.05212, 0.03603, 0.02298, 0.01289, 0.005719, 0.001428, 0.0, 0.002057, 0.008239, 0.01857, 0.0331, 0.05188, 0.07496, 0.1024, 0.1343, 0.1706, 0.2113, 0.2566, 0.3062, 0.3602, 0.4184, 0.4806, 0.5465, 0.6157, 0.6879, 0.7624, 0.8386, 0.9158, 0.9932, 1.07, 1.145, 1.217, 1.285, 1.348, 1.406, 1.457, 1.5, 1.535, 1.561, 1.579, 1.587, 1.586, 1.575, 1.557, 1.529, 1.494, 1.453, 1.404, 1.35, 1.291, 1.227, 1.16, 1.09, 1.017, 0.9424, 0.8661, 0.7887, 0.7104, 0.6316, 0.5525, 0.4733, 0.3941, 0.3149, 0.236, 0.1572, 0.07856, 0.0, -0.06546, -0.131, -0.1967, -0.2626, -0.329, -0.3959, -0.4634, -0.5319, -0.6015, -0.6724, -0.745, -0.8196, -0.8966, -0.9765, -1.06, -1.147], "y": [-1.147, -1.06, -0.9765, -0.8966, -0.8196, -0.745, -0.6724, -0.6015, -0.5319, -0.4634, -0.3959, -0.329, -0.2626, -0.1967, -0.131, -0.06546, 0.0, 0.07856, 0.1572, 0.236, 0.3149, 0.3941, 0.4733, 0.5525, 0.6316, 0.7104, 0.7887, 0.8661, 0.9424, 1.017, 1.09, 1.16, 1.227, 1.291, 1.35, 1.404, 1.453, 1.494, 1.529, 1.557, 1.575, 1.586, 1.587, 1.579, 1.561, 1.535, 1.5, 1.457, 1.406, 1.348, 1.285, 1.217, 1.145, 1.07, 0.9932, 0.9158, 0.8386, 0.7624, 0.6879, 0.6157, 0.5465, 0.4806, 0.4184, 0.3602, 0.3062, 0.2566, 0.2113, 0.1706, 0.1343, 0.1024, 0.07496, 0.05188, 0.0331, 0.01857, 0.008239, 0.002057, 0.0, 0.001428, 0.005719, 0.01289, 0.02298, 0.03603, 0.05212, 0.07133, 0.09379, 0.1196, 0.1491, 0.1823, 0.2196, 0.2613, 0.3079, 0.3598, 0.4176], "label": "f = 0 (crosses itself at the saddle)"}], "marks": [{"x": 0, "y": 0, "label": "S: saddle"}, {"x": 1, "y": 1, "label": "M: minimum, f = −1"}]} },
          { t: 'p', text: "The chart shows both kinds of point. Around the minimum M the contours are closed loops, shrinking onto M. The contour f = 0 runs through S twice, crossing itself there: a loop round M, plus two tails heading off to the upper left and lower right. That crossing is the signature of a saddle. Near S, f is negative inside the loop and beyond the tails, and positive in the two gaps between them, so f rises in two opposite directions from S and falls in the other two." },
          {
            t: 'code',
            title: "Classify with the determinant and the eigenvalues",
            code: `import numpy as np

def grad(x, y):
    return np.array([3 * x**2 - 3 * y, 3 * y**2 - 3 * x])

def hessian(x, y):
    return np.array([[6 * x, -3.0], [-3.0, 6 * y]])

def classify(H):
    D = np.linalg.det(H)
    if D > 1e-12:
        return 'local minimum' if H[0, 0] > 0 else 'local maximum'
    if D < -1e-12:
        return 'saddle point'
    return 'test fails (D = 0)'

for x, y in [(0.0, 0.0), (1.0, 1.0)]:
    g, H = grad(x, y), hessian(x, y)
    ev = np.sort(np.linalg.eigvalsh(H))     # sorted: same order everywhere
    print(f'({x:.0f}, {y:.0f}): |grad| = {np.linalg.norm(g):.1f}, '
          f'D = {np.linalg.det(H):.1f}, '
          f'eigenvalues {ev[0]:.1f} and {ev[1]:.1f}: {classify(H)}')`,
            output: `(0, 0): |grad| = 0.0, D = -9.0, eigenvalues -3.0 and 3.0: saddle point
(1, 1): |grad| = 0.0, D = 27.0, eigenvalues 3.0 and 9.0: local minimum`,
            explain: [
              "`hessian` returns the matrix of second partials. `np.linalg.eigvalsh` is numpy's eigenvalue routine for symmetric matrices; sorting makes the order the same on every computer.",
              "At (0, 0) the eigenvalues −3 and 3 have opposite signs: the surface curves up along one eigenvector and down along the other. At (1, 1) both are positive, 3 and 9: a bowl.",
              "D is the product of the eigenvalues: (−3)(3) = −9 and 3 × 9 = 27. The tiny tolerance 10⁻¹² guards against rounding when D should be exactly 0."
            ]
          },
          {
            t: 'example', title: "The open-topped box that uses least material",
            question: "An open-topped box must hold 32 000 cm³. Find the dimensions that use the least sheet material.",
            steps: [
              "Let the base be x by y and the height z. The volume fixes z = 32 000 ÷ (xy).",
              "Material: the base xy plus four sides 2xz + 2yz. Substituting z gives S(x, y) = xy + 64 000/y + 64 000/x for x, y > 0.",
              "S_x = y − 64 000/x² = 0 and S_y = x − 64 000/y² = 0, so x²y = 64 000 = xy².",
              "Dividing these, x = y; then x³ = 64 000, so x = y = 40 and z = 32 000 ÷ 1600 = 20.",
              "Hessian: S_xx = 128 000/x³ = 2, S_yy = 128 000/y³ = 2 and S_xy = 1, so D = 4 − 1 = 3 > 0 with S_xx > 0: a local minimum.",
              "S = 1600 + 1600 + 1600 = 4800 cm². It is also the global minimum: S grows without limit as x or y tends to 0 or to ∞, and this is the only stationary point."
            ],
            answer: "A 40 cm × 40 cm base with height 20 cm, using 4800 cm² of sheet"
          },
          { t: 'p', text: "The box is half a cube. calc-lagrange solves it again while keeping the constraint xyz = 32 000, instead of substituting it away." },
          { t: 'p', text: "The most used optimisation in science is fitting a line. Given data (xᵢ, yᵢ), choose the gradient m and intercept c of y = mx + c to make the **sum of squared errors** `S(m, c) = Σ(yᵢ − mxᵢ − c)²` as small as possible. S is a function of two variables, m and c, so set both partial derivatives to zero." },
          {
            t: 'example', title: "Fitting a line to a spring's stretch",
            question: "A spring loaded with 1, 2, 3 and 4 N stretches 2.1, 3.9, 6.2 and 7.8 mm. Find the least-squares line y = mx + c.",
            steps: [
              "∂S/∂m = −2Σxᵢ(yᵢ − mxᵢ − c) = 0 and ∂S/∂c = −2Σ(yᵢ − mxᵢ − c) = 0.",
              "Rearranged: m Σx² + c Σx = Σxy and m Σx + c n = Σy. These are the **normal equations** of la-least-squares.",
              "Sums: n = 4, Σx = 10, Σx² = 30, Σy = 20, Σxy = 2.1 + 7.8 + 18.6 + 31.2 = 59.7.",
              "Solve 30m + 10c = 59.7 and 10m + 4c = 20. Multiply the second by 2.5: 25m + 10c = 50. Subtract: 5m = 9.7, so m = 1.94, and c = (20 − 19.4) ÷ 4 = 0.15.",
              "The Hessian of S is [2Σx² 2Σx; 2Σx 2n] = [60 20; 20 8], with D = 480 − 400 = 80 > 0 and 60 > 0: a minimum. It always is, unless all the xᵢ are equal."
            ],
            answer: "y = 1.94x + 0.15: the spring stretches about 1.94 mm per newton"
          },
          {
            t: 'code',
            title: "Least squares from the gradient, checked against numpy",
            code: `import numpy as np

x = np.array([1.0, 2.0, 3.0, 4.0])        # load (N)
y = np.array([2.1, 3.9, 6.2, 7.8])        # stretch (mm)
n = len(x)

# ∇S = 0 gives the normal equations  A [m, c] = b
A = np.array([[np.sum(x**2), np.sum(x)], [np.sum(x), n]])
b = np.array([np.sum(x * y), np.sum(y)])
print(f'det A = {np.linalg.det(A):.1f} (non-zero, so solve)')
m, c = np.linalg.solve(A, b)
print(f'normal equations: m = {m:.4f}, c = {c:.4f}')

m2, c2 = np.polyfit(x, y, 1)              # numpy's own line fit
print(f'np.polyfit:       m = {m2:.4f}, c = {c2:.4f}')
S = np.sum((y - m * x - c)**2)
print(f'least sum of squared errors S = {S:.4f}')`,
            output: `det A = 20.0 (non-zero, so solve)
normal equations: m = 1.9400, c = 0.1500
np.polyfit:       m = 1.9400, c = 0.1500
least sum of squared errors S = 0.0820`,
            explain: [
              "Setting ∂S/∂m = 0 and ∂S/∂c = 0 gives a 2 × 2 linear system, built here as the matrix A and vector b. Its determinant is checked before solving, as la-cramer advises.",
              "`np.polyfit(x, y, 1)` fits a degree-1 polynomial by least squares and agrees. In matrix form the system is XᵀX β = Xᵀy, which la-least-squares derives by projection and econ-estimation uses to fit economic relationships."
            ]
          },
          { t: 'p', text: "Solving ∇f = 0 by hand works for small problems. With thousands of variables, or equations that cannot be solved, we walk downhill instead. By calc-gradient-chain, −∇f is the direction of steepest descent, so take a small step that way, recompute the gradient and repeat." },
          { t: 'box', kind: 'method', title: "Gradient descent", text: [
            "Choose a starting point x₀ and a **step size** α > 0 (also called the learning rate).",
            "Repeat `xₖ₊₁ = xₖ − α ∇f(xₖ)`, where xₖ is the vector (x, y) after k steps.",
            "Stop when |∇f| is tiny (you are near a stationary point) or after a fixed number of steps.",
            "Too small an α crawls; too large an α overshoots and can diverge. The Hessian decides what 'too large' means."
          ] },
          {
            t: 'example', title: "Step size and the Hessian",
            question: "Run gradient descent on f(x, y) = x² + 4y² from (4, 1). For which step sizes α does it converge?",
            steps: [
              "∇f = (2x, 8y), so one step is x → x − 2αx = (1 − 2α)x and y → y − 8αy = (1 − 8α)y.",
              "With α = 0.1, x is multiplied by 0.8 and y by 0.2 at every step. After 10 steps x = 4 × 0.8¹⁰ ≈ 0.43 and y = 0.2¹⁰ ≈ 0.0000001: y is solved almost at once while x crawls.",
              "With α = 0.3, y is multiplied by 1 − 2.4 = −1.4: it flips sign and grows each step, and the walk diverges.",
              "Convergence needs |1 − 2α| < 1 and |1 − 8α| < 1, that is 0 < α < 0.25.",
              "2 and 8 are the eigenvalues of the Hessian [2 0; 0 8]. In general, near a minimum gradient descent needs α < 2 ÷ λ_max, and the flattest direction shrinks by a factor 1 − αλ_min per step. So the ratio λ_max ÷ λ_min, the **condition number** of la-cramer, decides the speed: long thin valleys are slow."
            ],
            answer: "It converges exactly when 0 < α < 0.25: α = 0.1 converges and α = 0.3 diverges"
          },
          {
            t: 'code',
            title: "Gradient descent on the box problem",
            code: `def S(x, y):
    return x * y + 64000 / y + 64000 / x

def grad(x, y):
    return y - 64000 / x**2, x - 64000 / y**2

x, y = 20.0, 60.0           # a poor first guess (cm)
alpha = 0.05
for k in range(251):
    if k % 50 == 0:
        print(f'step {k:3d}: x = {x:7.3f}, y = {y:7.3f}, '
              f'S = {S(x, y):9.3f} cm²')
    gx, gy = grad(x, y)
    x, y = x - alpha * gx, y - alpha * gy`,
            output: `step   0: x =  20.000, y =  60.000, S =  5466.667 cm²
step  50: x =  38.317, y =  42.114, S =  4803.644 cm²
step 100: x =  39.853, y =  40.150, S =  4800.022 cm²
step 150: x =  39.989, y =  40.011, S =  4800.000 cm²
step 200: x =  39.999, y =  40.001, S =  4800.000 cm²
step 250: x =  40.000, y =  40.000, S =  4800.000 cm²`,
            explain: [
              "Each pass moves (x, y) a short way along −∇S. Nothing is solved: the method only ever evaluates the gradient.",
              "S falls quickly at first and then creeps to 4800 cm² at (40, 40), the answer found by algebra. Near the minimum the Hessian [2 1; 1 2] has eigenvalues 1 and 3, so the error shrinks by 1 − 0.05 × 1 = 0.95 per step in the slowest direction.",
              "Near the minimum the largest eigenvalue is 3, so α must stay below 2 ÷ 3 ≈ 0.67. With α = 0.6 the walk still converges; with α = 0.7 it leaves the region x, y > 0 within three steps."
            ]
          },
          {
            t: 'code',
            title: "Watching the zigzag",
            code: `from bedrock import plot, show

def descend(alpha, steps=15):
    x, y = 4.0, 1.0
    xs, ys = [x], [y]
    for k in range(steps):
        x, y = x - alpha * 2 * x, y - alpha * 8 * y   # ∇f = (2x, 8y)
        xs.append(x)
        ys.append(y)
    return xs, ys

for alpha in [0.1, 0.23]:
    xs, ys = descend(alpha)
    plot(xs, ys, label=f'α = {alpha}')
    print(f'α = {alpha}: after 15 steps (x, y) = '
          f'({xs[-1]:.4f}, {ys[-1]:.4f})')
show(title='Gradient descent on f = x² + 4y²', xlabel='x', ylabel='y')`,
            output: `α = 0.1: after 15 steps (x, y) = (0.1407, 0.0000)
α = 0.23: after 15 steps (x, y) = (0.0004, -0.0731)`,
            explain: [
              "With α = 0.1 the steep y direction is cleared almost at once and the path slides along the valley floor y = 0, while x shrinks by 0.8 each step.",
              "With α = 0.23 the factor for y is 1 − 8 × 0.23 = −0.84: each step overshoots the valley floor, so the path zigzags from side to side and y is still −0.0731 after 15 steps. It converges, but only because 0.23 < 0.25."
            ]
          },
          { t: 'note', text: "Gradient descent finds a stationary point near where it starts, not necessarily the global minimum: started in a different valley it settles in that valley. It also never checks the Hessian, so on a saddle-shaped surface it can stall near the saddle. Newton's method in several variables, `xₖ₊₁ = xₖ − H⁻¹∇f`, uses the Hessian to take much better steps, but each step must solve a linear system." },
          { t: 'check', q: "For f(x, y) = x² + 6xy + y², both f_xx = 2 and f_yy = 2 are positive. Is the origin a minimum?", a: "No. f_xy = 6, so D = 2 × 2 − 36 = −32 < 0: a saddle. Along y = −x, f = x² − 6x² + x² = −4x², which is negative. Positive f_xx and f_yy only mean the x and y slices curve upwards; the mixed term can still win in a diagonal direction." },
        ],
        practice: [
          {
            q: "Find and classify the stationary points of f(x, y) = x² + xy + y² − 3x.",
            a: "f_x = 2x + y − 3 = 0 and f_y = x + 2y = 0. The second gives x = −2y; then −4y + y = 3, so y = −1 and x = 2. H = [2 1; 1 2], D = 4 − 1 = 3 > 0 and f_xx = 2 > 0: a local (in fact global) minimum, f(2, −1) = 4 − 2 + 1 − 6 = −3."
          },
          {
            q: "Find and classify the stationary points of f(x, y) = x⁴ + y⁴ − 4xy.",
            a: "f_x = 4x³ − 4y = 0 and f_y = 4y³ − 4x = 0, so y = x³ and x = y³ = x⁹. Then x(x⁸ − 1) = 0: x = 0, 1 or −1, giving (0, 0), (1, 1) and (−1, −1). H = [12x² −4; −4 12y²]. At (0, 0), D = −16 < 0: a saddle. At (1, 1) and (−1, −1), D = 144 − 16 = 128 > 0 with f_xx = 12 > 0: minima, both with f = 1 + 1 − 4 = −2."
          },
          {
            q: "Show that the Hessian test fails at the origin for both f = x⁴ + y⁴ and g = x⁴ − y⁴, then decide what kind of point each has there.",
            a: "All second partials of both functions are 0 at the origin, so D = 0 and the test says nothing. f ≥ 0 = f(0, 0) everywhere, so the origin is a minimum of f. g = x⁴ > 0 along the x-axis but −y⁴ < 0 along the y-axis, so the origin is a saddle of g."
          },
          {
            q: "Take two steps of gradient descent by hand on f(x, y) = (x − 3)² + 2(y + 1)² from (0, 0) with α = 0.25. Where is the minimum, and why is y found in one step?",
            a: "∇f = (2(x − 3), 4(y + 1)). At (0, 0), ∇f = (−6, 4), so the next point is (0, 0) − 0.25(−6, 4) = (1.5, −1). There ∇f = (−3, 0), giving (2.25, −1). The minimum is (3, −1). In y each step multiplies the distance to −1 by 1 − 0.25 × 4 = 0, so it lands at once; in x the factor is 1 − 0.25 × 2 = 0.5, so the distance halves: 3, 1.5, 0.75."
          },
        ],
        exercises: [
          {
            task: "f(x, y) = x³ − 3x + y³ − 3y has stationary points at (1, 1), (1, −1), (−1, 1) and (−1, −1). Its Hessian is [6x 0; 0 6y]. For each point, in that order, compute D = f_xx f_yy − f_xy² and classify it as `local minimum`, `local maximum` or `saddle point`. Print one line per point in the form `(1, 1): D = 12.0, saddle point`.",
            starter: `points = [(1, 1), (1, -1), (-1, 1), (-1, -1)]
for x, y in points:
    f_xx, f_xy, f_yy = 0.0, 0.0, 0.0    # second partials at (x, y)
    D = f_xx * f_yy - f_xy**2
    kind = 'not classified yet'
    print(f'({x}, {y}): D = {D:.1f}, {kind}')`,
            hint: "f_xx = 6x, f_yy = 6y and f_xy = 0. If D < 0 it is a saddle point; if D > 0, look at the sign of f_xx.",
            solution: `points = [(1, 1), (1, -1), (-1, 1), (-1, -1)]
for x, y in points:
    f_xx, f_xy, f_yy = 6.0 * x, 0.0, 6.0 * y
    D = f_xx * f_yy - f_xy**2
    if D < 0:
        kind = 'saddle point'
    elif f_xx > 0:
        kind = 'local minimum'
    else:
        kind = 'local maximum'
    print(f'({x}, {y}): D = {D:.1f}, {kind}')`,
            output: `(1, 1): D = 36.0, local minimum
(1, -1): D = -36.0, saddle point
(-1, 1): D = -36.0, saddle point
(-1, -1): D = 36.0, local maximum`
          },
          {
            task: "Minimise f(x, y) = x² + xy + y² − 3x by gradient descent, starting from (0, 0) with step size α = 0.2 and taking exactly 100 steps. Print the final point and value to 4 decimal places in the form `x = 1.2345, y = 1.2345, f = 1.2345`.",
            starter: `def f(x, y):
    return x**2 + x * y + y**2 - 3 * x

x, y = 0.0, 0.0
alpha = 0.2
for k in range(100):
    gx, gy = 0.0, 0.0      # the gradient of f at (x, y)
    x, y = x - alpha * gx, y - alpha * gy
print(f'x = {x:.4f}, y = {y:.4f}, f = {f(x, y):.4f}')`,
            hint: "f_x = 2x + y − 3 and f_y = x + 2y. Work out both from the current (x, y) before updating either.",
            solution: `def f(x, y):
    return x**2 + x * y + y**2 - 3 * x

x, y = 0.0, 0.0
alpha = 0.2
for k in range(100):
    gx, gy = 2 * x + y - 3, x + 2 * y
    x, y = x - alpha * gx, y - alpha * gy
print(f'x = {x:.4f}, y = {y:.4f}, f = {f(x, y):.4f}')`,
            output: `x = 2.0000, y = -1.0000, f = -3.0000`
          },
          {
            task: "A trolley's speed v (m/s) is measured at times t = 0, 1, 2, 3, 4, 5 s as 1.1, 2.9, 5.2, 6.8, 9.1 and 11.0. Fit v = mt + c by least squares by solving the normal equations m Σt² + c Σt = Σtv and m Σt + c n = Σv. Print the result in the form `m = 1.2345, c = 1.2345`.",
            starter: `import numpy as np

t = np.array([0.0, 1.0, 2.0, 3.0, 4.0, 5.0])
v = np.array([1.1, 2.9, 5.2, 6.8, 9.1, 11.0])
n = len(t)
A = np.array([[1.0, 0.0], [0.0, 1.0]])   # replace with the sums
b = np.array([0.0, 0.0])
m, c = np.linalg.solve(A, b)
print(f'm = {m:.4f}, c = {c:.4f}')`,
            hint: "A = [[Σt², Σt], [Σt, n]] and b = [Σtv, Σv]; `np.sum(t**2)` gives Σt².",
            solution: `import numpy as np

t = np.array([0.0, 1.0, 2.0, 3.0, 4.0, 5.0])
v = np.array([1.1, 2.9, 5.2, 6.8, 9.1, 11.0])
n = len(t)
A = np.array([[np.sum(t**2), np.sum(t)], [np.sum(t), n]])
b = np.array([np.sum(t * v), np.sum(v)])
m, c = np.linalg.solve(A, b)
print(f'm = {m:.4f}, c = {c:.4f}')`,
            output: `m = 1.9914, c = 1.0381`
          },
        ]
      },
      {
        id: "calc-lagrange",
        title: "Constrained optimisation and Lagrange multipliers",
        summary: "Maximise or minimise a function subject to a constraint with a Lagrange multiplier, interpret λ as the rate at which the best value improves, and classify the answer with the bordered Hessian.",
        blocks: [
          { t: 'p', text: "Most real optimisation comes with strings attached. A can must hold 500 cm³; a beam must be cut from a log of a given diameter; a workshop may use only so much energy per day. You want the best value of a function f(x, y), but only among points that satisfy a **constraint** g(x, y) = c. This lesson develops the method of **Lagrange multipliers**, which is also the main tool of the firm and consumer problems in the Economic models class, and finds that the multiplier itself has a meaning worth knowing (see Constrained optimisation in the Learn tab)." },
          { t: 'p', text: "Start with a problem you can already do. Maximise f(x, y) = xy subject to x + y = 8: of all rectangles with perimeter 16 m, which has the largest area? Substitute y = 8 − x to get f = 8x − x², with f′ = 8 − 2x = 0 at x = 4: a 4 m square with area 16 m². But substitution needs you to solve the constraint for one variable, which is often impossible (try x³ + y³ = 6xy), and it hides the symmetry between x and y. Lagrange's idea avoids both problems." },
          { t: 'visual', v: {"kind": "graph", "plot": "constraint"} },
          { t: 'p', text: "In the picture the curves are contours of f = xy (levels 7, 16 and 25) and the straight line is the constraint x + y = 8. Walking along the line you cross contours: f rises, then falls. At the best point the line does not cross the contour it meets, it only **touches** it. If it crossed, you could keep walking along the line into higher contours, and the point would not be the best. Touching curves share a tangent line, and therefore a perpendicular direction." },
          { t: 'p', text: "By calc-gradient-chain, ∇f is perpendicular to the contours of f and ∇g is perpendicular to the curve g = c. Sharing a perpendicular direction means the two gradients are parallel: one is a multiple of the other. Call the multiple λ (lambda)." },
          { t: 'box', kind: 'theorem', title: "The Lagrange condition", text: [
            "Suppose f and g have continuous partial derivatives, (a, b) gives a local maximum or minimum of f on the curve g(x, y) = c, and ∇g(a, b) ≠ 0. Then there is a number λ with `∇f(a, b) = λ∇g(a, b)`.",
            "With the constraint this gives three equations for the three unknowns x, y and λ: `f_x = λg_x`, `f_y = λg_y` and `g(x, y) = c`."
          ] },
          { t: 'box', kind: 'method', title: "The Lagrangian", text: [
            "Write `ℒ(x, y, λ) = f(x, y) − λ(g(x, y) − c)`.",
            "Set all three partial derivatives to zero: ℒ_x = f_x − λg_x = 0, ℒ_y = f_y − λg_y = 0 and ℒ_λ = −(g − c) = 0. These are the three equations above; the constraint comes back as ∂ℒ/∂λ = 0.",
            "Solve them. A good first move is to divide the first two equations, which removes λ: `f_x ÷ f_y = g_x ÷ g_y`.",
            "Evaluate f at every solution, and at any end points of the constraint curve, and pick the best."
          ] },
          { t: 'p', text: "The dividing trick has a meaning of its own. By the implicit function theorem of calc-gradient-chain, the slope of a contour of f is −f_x/f_y and the slope of the constraint curve is −g_x/g_y. The equation f_x/f_y = g_x/g_y says the slopes are equal: tangency, written in symbols." },
          {
            t: 'example', title: "The square, by Lagrange",
            question: "Maximise f = xy subject to x + y = 8 using a Lagrange multiplier.",
            steps: [
              "ℒ = xy − λ(x + y − 8).",
              "ℒ_x = y − λ = 0 and ℒ_y = x − λ = 0, together with x + y = 8.",
              "The first two give x = y = λ; the constraint gives 2λ = 8, so λ = 4 and x = y = 4.",
              "f = 16. Nearby points on the line, such as (3, 5) with f = 15, are lower, so it is the maximum."
            ],
            answer: "x = y = 4, f = 16 and λ = 4"
          },
          { t: 'p', text: "Why is λ = 4? Change the constraint to x + y = c. The best point is x = y = c/2, with best value f*(c) = c²/4. Then df*/dc = c/2, which is 4 when c = 8. The multiplier is the rate at which the best value improves as the constraint is relaxed. That is true in general." },
          { t: 'box', kind: 'theorem', title: "The meaning of λ", text: [
            "Let f*(c) be the best value of f subject to g(x, y) = c. Then `df*/dc = λ`.",
            "So λ measures how much the optimum improves per extra unit of the constraint level c. Economists call it a **shadow value**, and the general result is the **envelope theorem** (econ-consumer)."
          ] },
          { t: 'p', text: "Why? Write the best point as (x*(c), y*(c)), so f*(c) = f(x*(c), y*(c)). The chain rule gives `df*/dc = f_x x*′ + f_y y*′`. At the optimum f_x = λg_x and f_y = λg_y, so `df*/dc = λ(g_x x*′ + g_y y*′)`. The bracket is the chain-rule derivative of g(x*(c), y*(c)), and that equals c for every c, so the bracket is dc/dc = 1. Hence df*/dc = λ." },
          {
            t: 'example', title: "A workshop with an energy limit",
            question: "A workshop's output is Q = 10√(LK) units per day, where L is worker-hours and K machine-hours. Each worker-hour uses 2 kWh of energy and each machine-hour 8 kWh, and the workshop may use 800 kWh per day. Find the largest output and the value of λ.",
            steps: [
              "Maximise Q subject to 2L + 8K = 800: ℒ = 10√(LK) − λ(2L + 8K − 800).",
              "ℒ_L = 5√(K/L) − 2λ = 0 and ℒ_K = 5√(L/K) − 8λ = 0.",
              "Divide to remove λ: 5√(K/L) ÷ 5√(L/K) = K/L, which must equal 2/8. So L = 4K.",
              "Constraint: 2(4K) + 8K = 16K = 800, so K = 50 and L = 200. Output: Q = 10√(200 × 50) = 10 × 100 = 1000 units.",
              "λ = 5√(K/L) ÷ 2 = 5 × 0.5 ÷ 2 = 1.25.",
              "Meaning: one more kWh per day raises the best output by about 1.25 units. Check: with E kWh the same steps give L = E/4 and K = E/16, so Q* = 10 × E/8 = 1.25E, and dQ*/dE = 1.25 exactly."
            ],
            answer: "L = 200 worker-hours and K = 50 machine-hours give Q = 1000 units per day, with λ = 1.25 units per kWh"
          },
          { t: 'chart', chart: {"title": "The best point: an isoquant touches the constraint", "xlabel": "L (worker-hours per day)", "ylabel": "K (machine-hours per day)", "series": [{"kind": "line", "x": [30.0, 34.68, 39.37, 44.05, 48.73, 53.42, 58.1, 62.78, 67.47, 72.15, 76.84, 81.52, 86.2, 90.89, 95.57, 100.3, 104.9, 109.6, 114.3, 119.0, 123.7, 128.4, 133.0, 137.7, 142.4, 147.1, 151.8, 156.5, 161.1, 165.8, 170.5, 175.2, 179.9, 184.6, 189.2, 193.9, 198.6, 203.3, 208.0, 212.7, 217.3, 222.0, 226.7, 231.4, 236.1, 240.8, 245.4, 250.1, 254.8, 259.5, 264.2, 268.9, 273.5, 278.2, 282.9, 287.6, 292.3, 297.0, 301.6, 306.3, 311.0, 315.7, 320.4, 325.1, 329.7, 334.4, 339.1, 343.8, 348.5, 353.2, 357.8, 362.5, 367.2, 371.9, 376.6, 381.3, 385.9, 390.6, 395.3, 400.0], "y": [120.0, 103.8, 91.45, 81.72, 73.87, 67.39, 61.96, 57.34, 53.36, 49.89, 46.85, 44.16, 41.76, 39.61, 37.67, 35.91, 34.31, 32.84, 31.5, 30.26, 29.11, 28.05, 27.06, 26.14, 25.28, 24.48, 23.72, 23.01, 22.34, 21.71, 21.11, 20.55, 20.01, 19.51, 19.02, 18.56, 18.13, 17.71, 17.31, 16.93, 16.56, 16.21, 15.88, 15.56, 15.25, 14.95, 14.67, 14.39, 14.13, 13.87, 13.63, 13.39, 13.16, 12.94, 12.72, 12.52, 12.32, 12.12, 11.93, 11.75, 11.58, 11.4, 11.24, 11.07, 10.92, 10.76, 10.62, 10.47, 10.33, 10.19, 10.06, 9.93, 9.804, 9.68, 9.56, 9.442, 9.328, 9.216, 9.107, 9.0], "label": "Q = 600 units"}, {"kind": "line", "x": [83.33, 87.34, 91.35, 95.36, 99.37, 103.4, 107.4, 111.4, 115.4, 119.4, 123.4, 127.4, 131.4, 135.4, 139.5, 143.5, 147.5, 151.5, 155.5, 159.5, 163.5, 167.5, 171.5, 175.5, 179.5, 183.5, 187.6, 191.6, 195.6, 199.6, 203.6, 207.6, 211.6, 215.6, 219.6, 223.6, 227.6, 231.6, 235.7, 239.7, 243.7, 247.7, 251.7, 255.7, 259.7, 263.7, 267.7, 271.7, 275.7, 279.7, 283.8, 287.8, 291.8, 295.8, 299.8, 303.8, 307.8, 311.8, 315.8, 319.8, 323.8, 327.8, 331.9, 335.9, 339.9, 343.9, 347.9, 351.9, 355.9, 359.9, 363.9, 367.9, 371.9, 375.9, 380.0, 384.0, 388.0, 392.0, 396.0, 400.0], "y": [120.0, 114.5, 109.5, 104.9, 100.6, 96.73, 93.12, 89.77, 86.65, 83.75, 81.03, 78.48, 76.08, 73.83, 71.71, 69.71, 67.81, 66.02, 64.31, 62.7, 61.16, 59.7, 58.3, 56.97, 55.7, 54.48, 53.32, 52.2, 51.13, 50.11, 49.12, 48.17, 47.26, 46.38, 45.53, 44.72, 43.93, 43.17, 42.44, 41.73, 41.04, 40.37, 39.73, 39.11, 38.51, 37.92, 37.35, 36.8, 36.27, 35.75, 35.24, 34.75, 34.27, 33.81, 33.36, 32.92, 32.49, 32.07, 31.66, 31.27, 30.88, 30.5, 30.13, 29.77, 29.42, 29.08, 28.74, 28.42, 28.1, 27.78, 27.48, 27.18, 26.89, 26.6, 26.32, 26.04, 25.77, 25.51, 25.25, 25.0], "label": "Q = 1000 units"}, {"kind": "line", "x": [163.3, 166.3, 169.3, 172.3, 175.3, 178.3, 181.3, 184.3, 187.3, 190.3, 193.3, 196.3, 199.3, 202.3, 205.3, 208.3, 211.3, 214.3, 217.3, 220.3, 223.2, 226.2, 229.2, 232.2, 235.2, 238.2, 241.2, 244.2, 247.2, 250.2, 253.2, 256.2, 259.2, 262.2, 265.2, 268.2, 271.2, 274.2, 277.2, 280.2, 283.2, 286.2, 289.2, 292.2, 295.1, 298.1, 301.1, 304.1, 307.1, 310.1, 313.1, 316.1, 319.1, 322.1, 325.1, 328.1, 331.1, 334.1, 337.1, 340.1, 343.1, 346.1, 349.1, 352.1, 355.1, 358.1, 361.1, 364.1, 367.0, 370.0, 373.0, 376.0, 379.0, 382.0, 385.0, 388.0, 391.0, 394.0, 397.0, 400.0], "y": [120.0, 117.8, 115.8, 113.7, 111.8, 109.9, 108.1, 106.3, 104.6, 103.0, 101.4, 99.85, 98.35, 96.9, 95.48, 94.11, 92.77, 91.48, 90.22, 88.99, 87.79, 86.63, 85.5, 84.4, 83.32, 82.27, 81.25, 80.26, 79.28, 78.33, 77.41, 76.5, 75.62, 74.75, 73.91, 73.08, 72.28, 71.49, 70.71, 69.96, 69.22, 68.49, 67.78, 67.09, 66.41, 65.74, 65.09, 64.45, 63.82, 63.2, 62.6, 62.0, 61.42, 60.85, 60.29, 59.74, 59.2, 58.67, 58.14, 57.63, 57.13, 56.63, 56.15, 55.67, 55.2, 54.74, 54.29, 53.84, 53.4, 52.97, 52.54, 52.12, 51.71, 51.31, 50.91, 50.51, 50.13, 49.75, 49.37, 49.0], "label": "Q = 1400 units"}, {"kind": "line", "x": [0, 400], "y": [100, 0], "label": "energy limit 2L + 8K = 800", "dashed": true}], "marks": [{"x": 200, "y": 50, "label": "E (200, 50): Q = 1000"}]} },
          { t: 'p', text: "The chart is the workshop version of the picture above: the energy line touches the isoquant Q = 1000 at E, and both have slope −1/4 there. Lower isoquants cross the line twice (feasible but wasteful); higher ones miss it altogether." },
          { t: 'note', text: "Notice the shape of the answer: the energy is split equally, 2L = 8K = 400 kWh, a property of the equal powers ½ and ½ in Q. The Economic models class uses these three equations again and again. In econ-production a firm reaches a target output while using as little input as possible (the mirror image of this problem), and in econ-consumer a household maximises utility over two goods under one linear constraint. There λ acquires an economic meaning, read exactly as here: the gain in the optimum per unit of constraint." },
          {
            t: 'example', title: "The can that uses least metal",
            question: "A closed cylindrical can must hold 500 cm³. Find the radius and height that use the least metal, and interpret λ.",
            steps: [
              "Minimise the surface area A = 2πr² + 2πrh subject to V = πr²h = 500.",
              "ℒ = 2πr² + 2πrh − λ(πr²h − 500). ℒ_r = 4πr + 2πh − 2λπrh = 0 and ℒ_h = 2πr − λπr² = 0.",
              "The second gives λ = 2/r. Put it in the first: 4πr + 2πh = 2(2/r)πrh = 4πh, so 4πr = 2πh and h = 2r. The height equals the diameter.",
              "Constraint: πr²(2r) = 500, so r³ = 250/π and r ≈ 4.301 cm, h ≈ 8.603 cm.",
              "A = 2πr² + 2πr(2r) = 6πr² ≈ 348.7 cm², and λ = 2/r ≈ 0.465.",
              "Meaning: at the best shape, each extra cm³ of capacity needs about 0.465 cm² more metal."
            ],
            answer: "r ≈ 4.30 cm and h ≈ 8.60 cm (h = 2r), area ≈ 348.7 cm², λ ≈ 0.465 cm² per cm³"
          },
          {
            t: 'code',
            title: "Brute force along the constraint, and λ as a rate",
            code: `import math

def Q(L, K):
    return 10 * math.sqrt(L * K)

def best_on_line(E, n=40000):
    """Walk along 2L + 8K = E and keep the best output."""
    best = (0.0, 0.0, 0.0)
    for i in range(1, n):
        L = (E / 2) * i / n          # L runs from 0 to E/2
        K = (E - 2 * L) / 8          # the constraint fixes K
        if Q(L, K) > best[0]:
            best = (Q(L, K), L, K)
    return best

q, L, K = best_on_line(800)
print(f'search:   L = {L:.2f}, K = {K:.2f}, Q = {q:.4f}')
print('Lagrange: L = 200, K = 50, Q = 1000, λ = 1.25')
q2 = best_on_line(801)[0]
print(f'one more kWh adds {q2 - q:.4f} units of output')`,
            output: `search:   L = 200.00, K = 50.00, Q = 1000.0000
Lagrange: L = 200, K = 50, Q = 1000, λ = 1.25
one more kWh adds 1.2500 units of output`,
            explain: [
              "`best_on_line` turns the constrained problem into a one-variable search: choose L, and the constraint fixes K = (E − 2L) ÷ 8. This is the substitution method, done by brute force.",
              "The search lands on L = 200, K = 50 and Q = 1000, the point found from Lagrange's equations.",
              "Re-solving with 801 kWh raises the best output by 1.25 units, the value of λ: the multiplier really is the rate df*/dc."
            ]
          },
          { t: 'p', text: "Lagrange's equations find candidates; they do not say whether a candidate is a maximum or a minimum. Sometimes the problem makes it obvious: a can with r → 0 or r → ∞ needs unlimited metal, so its single candidate must be the minimum. When it does not, use a second-order test. On the constraint you may only move along the tangent to g = c, in a direction (h, k) perpendicular to ∇g, such as (h, k) = (g_y, −g_x). The second-order change of ℒ in that direction decides." },
          { t: 'box', kind: 'theorem', title: "The bordered Hessian test (two variables, one constraint)", text: [
            "At a solution of the Lagrange equations, form the **bordered Hessian** H̄ below: the Hessian of ℒ in x and y, with a border made of the constraint's gradient.",
            "det H̄ > 0: a local maximum on the constraint.",
            "det H̄ < 0: a local minimum on the constraint.",
            "det H̄ = 0: the test says nothing."
          ] },
          { t: 'matrix', label: "H̄ =", rows: [["0", "g_x", "g_y"], ["g_x", "ℒ_xx", "ℒ_xy"], ["g_y", "ℒ_xy", "ℒ_yy"]] },
          { t: 'p', text: "Why these signs? Expand the determinant along its first row (la-determinants): `det H̄ = −(ℒ_xx g_y² − 2ℒ_xy g_x g_y + ℒ_yy g_x²)`. The bracket is the quadratic form ℒ_xx h² + 2ℒ_xy hk + ℒ_yy k² of calc-unconstrained-optimisation, evaluated in the tangent direction (h, k) = (g_y, −g_x). If it is negative, the surface curves down along the constraint, a maximum, and then det H̄ > 0. We use ℒ rather than f because the constraint curve itself bends, and the −λg term in ℒ corrects for that bending. In la-symmetric-quadratic this is definiteness restricted to a line." },
          { t: 'check', q: "Use the bordered Hessian to confirm that x = y = 4 maximises xy on x + y = 8.", a: "ℒ = xy − λ(x + y − 8), so ℒ_xx = 0, ℒ_xy = 1 and ℒ_yy = 0, while g_x = g_y = 1. H̄ = [0 1 1; 1 0 1; 1 1 0]. Expanding along the first row: det H̄ = 0 − 1(0 − 1) + 1(1 − 0) = 2 > 0, a maximum." },
          {
            t: 'code',
            title: "Solving Lagrange's equations with Newton's method",
            code: `import numpy as np

pi = np.pi

def grad_L(v):                      # the three equations, all = 0
    r, h, lam = v
    return np.array([4*pi*r + 2*pi*h - lam * 2*pi*r*h,
                     2*pi*r - lam * pi*r**2,
                     -(pi * r**2 * h - 500)])

def hess_L(v):                      # their derivatives in r, h, λ
    r, h, lam = v
    return np.array([
        [4*pi - 2*lam*pi*h, 2*pi - 2*lam*pi*r, -2*pi*r*h],
        [2*pi - 2*lam*pi*r, 0.0, -pi * r**2],
        [-2*pi*r*h, -pi * r**2, 0.0]])

v = np.array([5.0, 5.0, 0.5])       # a rough first guess
for step in range(8):
    v = v - np.linalg.solve(hess_L(v), grad_L(v))
r, h, lam = v
print(f'r = {r:.4f} cm, h = {h:.4f} cm, λ = {lam:.4f}')
print(f'area = {2*pi*r**2 + 2*pi*r*h:.2f} cm², h/r = {h / r:.4f}')
d = np.linalg.det(hess_L(v))
print(f'det of bordered Hessian = {d:,.0f}: negative, so a minimum')`,
            output: `r = 4.3013 cm, h = 8.6025 cm, λ = 0.4650
area = 348.73 cm², h/r = 2.0000
det of bordered Hessian = -127,356: negative, so a minimum`,
            explain: [
              "`grad_L` lists ℒ_r, ℒ_h and ℒ_λ. Newton's method (calc-approximation, now with vectors) repeatedly solves a linear system whose matrix holds the derivatives of these three expressions.",
              "That matrix, `hess_L`, is the Hessian of ℒ in all three unknowns r, h and λ. Up to the sign of the border, which does not change the determinant, it is the bordered Hessian H̄, so the same matrix that drives Newton's method also classifies the answer.",
              "Eight steps from a rough guess reproduce r ≈ 4.301, h ≈ 8.603 and λ ≈ 0.465, with h = 2r exactly. In algebra the determinant is −12π³r⁴, negative: the can uses the least metal, not the most."
            ]
          },
          {
            t: 'code',
            title: "Seeing the tangency",
            code: `from bedrock import plot, show

Ls = [10 + 390 * k / 120 for k in range(121)]
for q in [600, 1000, 1400]:          # isoquants: K = (q/10)² / L
    pts = [(L, (q / 10)**2 / L) for L in Ls if (q / 10)**2 / L <= 120]
    plot([p[0] for p in pts], [p[1] for p in pts], label=f'Q = {q}')
plot([0, 400], [100, 0], label='2L + 8K = 800')

L, K = 200, 50
print(f'slope of isoquant at E:  -K/L = {-K / L:.4f}')
print(f'slope of energy line:    -2/8 = {-2 / 8:.4f}')
show(title='Isoquants and the energy limit', xlabel='L', ylabel='K')`,
            output: `slope of isoquant at E:  -K/L = -0.2500
slope of energy line:    -2/8 = -0.2500`,
            explain: [
              "The isoquant Q = q is the curve K = (q/10)² ÷ L; the list comprehension keeps only points with K ≤ 120 so the chart stays readable.",
              "At E the isoquant's slope, −Q_L/Q_K = −K/L, equals the line's slope, −2/8: the two curves touch. That is the equation f_x/f_y = g_x/g_y from the method box."
            ]
          },
          { t: 'note', text: "Three traps. First, Lagrange's equations give candidates only: if the constraint curve has end points, for instance because x and y must be at least 0, the best value may sit at an end. Second, the theorem needs ∇g ≠ 0 at the point; at a corner or cusp of the constraint curve the method can miss the answer. Third, conventions differ: some books write ℒ = f + λ(g − c), which flips the sign of λ. With ℒ = f − λ(g − c), as here, λ = df*/dc." },
          { t: 'check', q: "In the workshop example, roughly what would the best output be if the energy allowance fell to 790 kWh per day?", a: "ΔQ* ≈ λ ΔE = 1.25 × (−10) = −12.5 units, so about 987.5 units. Here the estimate is exact, because Q* = 1.25E is a straight line in E." },
        ],
        practice: [
          {
            q: "Find the point on the line x + 2y = 10 nearest the origin by minimising f = x² + y² with a Lagrange multiplier. Check that λ = df*/dc.",
            a: "ℒ = x² + y² − λ(x + 2y − 10). 2x = λ and 2y = 2λ, so y = 2x. Then x + 4x = 10 gives x = 2, y = 4, λ = 4, f* = 20, and the distance is √20 ≈ 4.47. With x + 2y = c the same steps give x = c/5, y = 2c/5 and f* = c²/5, so df*/dc = 2c/5 = 4 at c = 10 ✓."
          },
          {
            q: "A rectangular beam of width w and depth h is cut from a round log of diameter 30 cm, so w² + h² = 900. Its strength is proportional to wh² and its stiffness to wh³. Find the strongest beam and the stiffest beam.",
            a: "Strongest: maximise wh². ℒ_w: h² = 2λw; ℒ_h: 2wh = 2λh, so λ = w and h² = 2w². Then 3w² = 900: w = √300 ≈ 17.32 cm and h = √600 ≈ 24.49 cm, so h = √2 w. Stiffest: maximise wh³. ℒ_w: h³ = 2λw; ℒ_h: 3wh² = 2λh, so 2λ = 3wh and h³ = 3w²h, giving h² = 3w². Then 4w² = 900: w = 15 cm and h = 15√3 ≈ 25.98 cm. Stiffness rewards depth even more than strength does (calc-double-integrals shows where the cube comes from)."
          },
          {
            q: "Find the largest and smallest values of f = x + y on the circle x² + y² = 8, and classify each point with the bordered Hessian.",
            a: "ℒ = x + y − λ(x² + y² − 8): 1 = 2λx and 1 = 2λy, so x = y, and 2x² = 8 gives x = ±2. At (2, 2), λ = 1/4 and f = 4; at (−2, −2), λ = −1/4 and f = −4. ℒ_xx = ℒ_yy = −2λ, ℒ_xy = 0, g_x = 2x and g_y = 2y, so det H̄ = −(−2λ × 4y² − 2λ × 4x²) = 8λ(x² + y²) = 64λ. That is 16 > 0 at (2, 2), a maximum, and −16 < 0 at (−2, −2), a minimum."
          },
        ],
        exercises: [
          {
            task: "Maximise f = xy² subject to x + y = 9 by searching along the constraint: try x = 0.001, 0.002, …, 8.999 (that is x = i/1000 for i from 1 to 8999) with y = 9 − x, and keep the best. Then compute λ = f_x ÷ g_x = y² at the best point. Print one line in the form `x = 1.2345, y = 1.2345, f = 1.2345, λ = 1.2345`.",
            starter: `best_f, best_x = 0.0, 0.0
for i in range(1, 9000):
    x = i / 1000
    y = 9 - x
    # keep this x if x * y**2 beats best_f

y = 9 - best_x
lam = 0.0            # λ = f_x / g_x at the best point
print(f'x = {best_x:.4f}, y = {y:.4f}, f = {best_f:.4f}, λ = {lam:.4f}')`,
            hint: "Inside the loop: `if x * y**2 > best_f:` then store both `best_f` and `best_x`. Here g = x + y, so g_x = 1 and λ = f_x = y².",
            solution: `best_f, best_x = 0.0, 0.0
for i in range(1, 9000):
    x = i / 1000
    y = 9 - x
    if x * y**2 > best_f:
        best_f, best_x = x * y**2, x

y = 9 - best_x
lam = y**2
print(f'x = {best_x:.4f}, y = {y:.4f}, f = {best_f:.4f}, λ = {lam:.4f}')`,
            output: `x = 3.0000, y = 6.0000, f = 108.0000, λ = 36.0000`
          },
          {
            task: "For the can, the best radius for volume V is r = (V ÷ 2π)^(1/3) with least area A*(V) = 6πr². Compute A*(500), the difference A*(501) − A*(500), and λ = 2/r at V = 500, and print them in the form `A*(500) = 123.45 cm², A*(501) - A*(500) = 0.1234, λ = 2/r = 0.1234`.",
            starter: `import math

def best_area(V):
    r = 1.0          # replace with the best radius for volume V
    return 6 * math.pi * r**2

r = (500 / (2 * math.pi))**(1 / 3)
diff = 0.0           # best_area(501) - best_area(500)
print(f'A*(500) = {best_area(500):.2f} cm², '
      f'A*(501) - A*(500) = {diff:.4f}, λ = 2/r = {2 / r:.4f}')`,
            hint: "Inside `best_area`, `r = (V / (2 * math.pi))**(1 / 3)`. The difference should come out close to λ, because λ = dA*/dV.",
            solution: `import math

def best_area(V):
    r = (V / (2 * math.pi))**(1 / 3)
    return 6 * math.pi * r**2

r = (500 / (2 * math.pi))**(1 / 3)
diff = best_area(501) - best_area(500)
print(f'A*(500) = {best_area(500):.2f} cm², '
      f'A*(501) - A*(500) = {diff:.4f}, λ = 2/r = {2 / r:.4f}')`,
            output: `A*(500) = 348.73 cm², A*(501) - A*(500) = 0.4648, λ = 2/r = 0.4650`
          },
          {
            task: "For f = x + y on the circle x² + y² = 8, the Lagrange points are (2, 2) with λ = 0.25 and (−2, −2) with λ = −0.25. For each, build the bordered Hessian [[0, g_x, g_y], [g_x, ℒ_xx, ℒ_xy], [g_y, ℒ_xy, ℒ_yy]] with g_x = 2x, g_y = 2y, ℒ_xx = ℒ_yy = −2λ and ℒ_xy = 0, find its determinant with numpy, and print lines in the form `(2, 2): det = 1.0, maximum` (use `minimum` when the determinant is negative).",
            starter: `import numpy as np

for x, y, lam in [(2, 2, 0.25), (-2, -2, -0.25)]:
    H = np.zeros((3, 3))     # fill in the bordered Hessian
    d = np.linalg.det(H)
    kind = 'maximum' if d > 0 else 'minimum'
    print(f'({x}, {y}): det = {d:.1f}, {kind}')`,
            hint: "`H = np.array([[0, 2*x, 2*y], [2*x, -2*lam, 0], [2*y, 0, -2*lam]])`. Format the determinant with `:.1f` so tiny rounding errors do not show.",
            solution: `import numpy as np

for x, y, lam in [(2, 2, 0.25), (-2, -2, -0.25)]:
    H = np.array([[0.0, 2 * x, 2 * y],
                  [2 * x, -2 * lam, 0.0],
                  [2 * y, 0.0, -2 * lam]])
    d = np.linalg.det(H)
    kind = 'maximum' if d > 0 else 'minimum'
    print(f'({x}, {y}): det = {d:.1f}, {kind}')`,
            output: `(2, 2): det = 16.0, maximum
(-2, -2): det = -16.0, minimum`
          },
        ]
      },
      {
        id: "calc-double-integrals",
        title: "Double integrals",
        summary: "Add up a quantity spread over a region with a double integral: evaluate it as an iterated integral over rectangles and simple regions, change the order of integration, and estimate it by Monte Carlo.",
        blocks: [
          { t: 'p', text: "In calc-definite-integrals, ∫ₐᵇ f(x) dx added up thin strips to give the area under a curve (see Integration as area). Now let the height depend on two variables. A thin metal plate has a density ρ(x, y), in grams per cm², that varies from point to point; rain falls on a field at a rate that varies across it; a flat roof carries snow that is deeper at one end. The total mass, the total rainfall, the total load: each is a **double integral**, adding up f(x, y) over a region of the plane. Geometrically it is the volume under the surface z = f(x, y)." },
          { t: 'p', text: "Build it exactly as before. Take a rectangle R = [a, b] × [c, d], the points with a ≤ x ≤ b and c ≤ y ≤ d. Cut it into a grid of small rectangles of width Δx and height Δy, each of area ΔA = Δx Δy. In each small rectangle pick a point, say its centre (xᵢ, yⱼ), and form the **double Riemann sum** Σ f(xᵢ, yⱼ) ΔA. Each term is the volume of a thin square column, and the sum approximates the volume under the surface." },
          { t: 'box', kind: 'definition', title: "The double integral", text: [
            "`∬_R f(x, y) dA = lim Σᵢ Σⱼ f(xᵢ, yⱼ) ΔA`, as the grid spacing tends to 0. The limit exists for every continuous f on a rectangle.",
            "If f ≥ 0 it is the volume of the solid under z = f(x, y) and above R. If f is a density (mass per unit area), it is the total mass.",
            "With f = 1 it gives the area of R. Dividing ∬_R f dA by that area gives the **average value** of f over R.",
            "Units: (units of f) × (units of area), for example g/cm² × cm² = g."
          ] },
          {
            t: 'code',
            title: "A double Riemann sum with column centres",
            code: `import numpy as np

def f(x, y):
    return x * y**2

def midpoint(f, a, b, c, d, n):
    """Sum f at the centres of an n × n grid on [a, b] × [c, d]."""
    dx, dy = (b - a) / n, (d - c) / n
    xs = a + dx * (np.arange(n) + 0.5)
    ys = c + dy * (np.arange(n) + 0.5)
    X, Y = np.meshgrid(xs, ys)
    return float(np.sum(f(X, Y)) * dx * dy)

for n in [4, 8, 16, 32]:
    s = midpoint(f, 0, 2, 0, 3, n)
    print(f'n = {n:2d}: sum = {s:.6f}, error = {18 - s:.6f}')`,
            output: `n =  4: sum = 17.718750, error = 0.281250
n =  8: sum = 17.929688, error = 0.070312
n = 16: sum = 17.982422, error = 0.017578
n = 32: sum = 17.995605, error = 0.004395`,
            explain: [
              "`np.meshgrid` turns the column centres and the row centres into two n × n arrays, so `f(X, Y)` evaluates f at all n² centres at once. Each height times ΔA = Δx Δy is the volume of one column, and `np.sum` adds them.",
              "The exact value is 18 (worked out by the method below). The error falls by a factor of 4 each time n doubles: the midpoint rule is second order in two dimensions too, with error 4.5 ÷ n² here."
            ]
          },
          { t: 'p', text: "Adding thousands of columns is not how we compute by hand. Add the grid **column by column** instead. Fix x and add the boxes in its column: as the grid gets finer, that column sum becomes A(x) Δx, where `A(x) = ∫ f(x, y) dy`, taken from y = c to y = d with x held constant, just as in a partial derivative. A(x) is the area of the slice through the solid at that x. Adding the slices gives ∫ₐᵇ A(x) dx: the volume by slicing of calc-integral-applications. Adding row by row instead gives the other order." },
          { t: 'box', kind: 'theorem', title: "Fubini's theorem", text: [
            "If f is continuous on R = [a, b] × [c, d], then `∬_R f dA = ∫ₐᵇ A(x) dx`, where `A(x) = ∫ f(x, y) dy` from y = c to y = d.",
            "Equally, ∬_R f dA = ∫ B(y) dy from y = c to y = d, where `B(y) = ∫ₐᵇ f(x, y) dx`. The order does not matter.",
            "Work from the inside out: do the inner integral with the outer variable held constant, then integrate the result.",
            "If f(x, y) = g(x)h(y), the integral splits into a product: `∬_R g(x)h(y) dA = (∫ₐᵇ g dx) × (∫ h dy from c to d)`."
          ] },
          {
            t: 'example', title: "An iterated integral over a rectangle, both ways",
            question: "Evaluate ∬_R (x² + 3y) dA over R = [0, 2] × [1, 3], in both orders.",
            steps: [
              "Inner integral in y, with x constant: ∫₁³ (x² + 3y) dy = [x²y + 3y²/2] from y = 1 to y = 3 = (3x² + 13.5) − (x² + 1.5) = 2x² + 12.",
              "Outer integral: ∫₀² (2x² + 12) dx = [2x³/3 + 12x]₀² = 16/3 + 24 = 88/3 ≈ 29.33.",
              "Other order. Inner in x: ∫₀² (x² + 3y) dx = [x³/3 + 3xy]₀² = 8/3 + 6y.",
              "Outer: ∫₁³ (8/3 + 6y) dy = [8y/3 + 3y²]₁³ = (8 + 27) − (8/3 + 3) = 35 − 17/3 = 88/3 ✓.",
              "Sense check: the average of x² + 3y over R, whose area is 4, is (88/3) ÷ 4 = 22/3 ≈ 7.33, between its least value 3, at (0, 1), and its greatest 13, at (2, 3)."
            ],
            answer: "88/3 ≈ 29.33"
          },
          { t: 'p', text: "The same idea gives the exact value in the code above: x y² is a product, so ∬ x y² dA over [0, 2] × [0, 3] = (∫₀² x dx)(∫₀³ y² dy) = 2 × 9 = 18." },
          { t: 'p', text: "Most regions are not rectangles. A region D is **type I** if it lies between two curves, a ≤ x ≤ b and g₁(x) ≤ y ≤ g₂(x). Then the inner integral in y runs from the lower curve to the upper curve, and its limits depend on x. A **type II** region lies between x = h₁(y) and x = h₂(y) for c ≤ y ≤ d, and the inner integral is in x. Many regions are both, which lets you choose the easier order." },
          { t: 'box', kind: 'method', title: "Setting up a double integral over a region", text: [
            "Sketch the region and find where its boundary curves meet.",
            "For the order dy dx, draw a vertical strip at a typical x: y runs from the bottom curve to the top curve. The strips run from the smallest x to the largest.",
            "For the order dx dy, draw a horizontal strip at a typical y: x runs from the left curve to the right curve.",
            "The outer limits are always constants. The inner limits may depend on the outer variable, never the other way round."
          ] },
          {
            t: 'example', title: "The mass of a curved plate",
            question: "A thin plate fills the region D between y = x² and y = x (lengths in cm), with density ρ(x, y) = x + y grams per cm². Find its mass, in both orders.",
            steps: [
              "The curves meet where x² = x, at x = 0 and x = 1. For 0 < x < 1, x² < x, so y = x is the top edge.",
              "Vertical strips: M = ∫₀¹ (∫ (x + y) dy from y = x² to y = x) dx.",
              "Inner: [xy + y²/2] from x² to x = (x² + x²/2) − (x³ + x⁴/2) = 3x²/2 − x³ − x⁴/2.",
              "Outer: ∫₀¹ (3x²/2 − x³ − x⁴/2) dx = 1/2 − 1/4 − 1/10 = 3/20.",
              "Horizontal strips: for 0 ≤ y ≤ 1, x runs from the line x = y to the curve x = √y. Inner: [x²/2 + xy] from y to √y = (y/2 + y√y) − (y²/2 + y²) = y/2 + y√y − 3y²/2.",
              "Outer: ∫₀¹ (y/2 + y√y − 3y²/2) dy = 1/4 + 2/5 − 1/2 = 3/20 ✓."
            ],
            answer: "M = 3/20 = 0.15 g"
          },
          {
            t: 'example', title: "Swap the order to make it possible",
            question: "Evaluate ∫₀¹ (∫ e^(y²) dy from y = x to y = 1) dx.",
            steps: [
              "e^(y²) has no antiderivative made of standard functions, so the inner integral cannot be done as written.",
              "Sketch the region: 0 ≤ x ≤ 1 and x ≤ y ≤ 1, the triangle with corners (0, 0), (0, 1) and (1, 1).",
              "Use horizontal strips instead: for 0 ≤ y ≤ 1, x runs from 0 to y. So the integral equals ∫₀¹ (∫ e^(y²) dx from x = 0 to x = y) dy.",
              "Inner: e^(y²) does not depend on x, so the inner integral is simply y e^(y²).",
              "Outer: ∫₀¹ y e^(y²) dy = [½e^(y²)]₀¹ = (e − 1)/2, by the substitution u = y² (calc-integration-techniques)."
            ],
            answer: "(e − 1)/2 ≈ 0.8591"
          },
          {
            t: 'code',
            title: "Fubini's theorem as code: Simpson's rule inside Simpson's rule",
            code: `def simpson(g, a, b, n=40):
    """Simpson's rule with n (even) strips."""
    h = (b - a) / n
    s = g(a) + g(b)
    for i in range(1, n):
        s += (4 if i % 2 else 2) * g(a + i * h)
    return s * h / 3

def double(f, a, b, low, high):
    """∫ from a to b of (∫ f dy from low(x) to high(x)) dx."""
    def slice_area(x):
        return simpson(lambda y: f(x, y), low(x), high(x))
    return simpson(slice_area, a, b)

def rho(x, y):
    return x + y               # density (g/cm²)

def low(x):
    return x**2

def high(x):
    return x

M = double(rho, 0, 1, low, high)
Mx = double(lambda x, y: x * rho(x, y), 0, 1, low, high)
My = double(lambda x, y: y * rho(x, y), 0, 1, low, high)
print(f'mass M = {M:.6f} g   (exact 3/20 = 0.15)')
print(f'centre of mass = ({Mx / M:.4f}, {My / M:.4f}) cm')
print(f'exact:           ({11 / 18:.4f}, {65 / 126:.4f}) cm')`,
            output: `mass M = 0.150000 g   (exact 3/20 = 0.15)
centre of mass = (0.6111, 0.5159) cm
exact:           (0.6111, 0.5159) cm`,
            explain: [
              "`double` is Fubini's theorem: for each x, the inner Simpson's rule (calc-definite-integrals) integrates in y between the curves `low(x)` and `high(x)`, giving the slice area; the outer one integrates the slice areas in x.",
              "The inner integrand is a polynomial of degree at most 2 in y, and Simpson's rule is exact for cubics, so all the error comes from the outer integral, and it is tiny.",
              "The **centre of mass** is (∬ xρ dA ÷ M, ∬ yρ dA ÷ M). It sits at (0.611, 0.516), up and to the right of the plain centre of the shape, (0.5, 0.4), because the density x + y is largest there."
            ]
          },
          { t: 'p', text: "Double integrals turn up wherever something is spread over an area. The **second moment of area** I = ∬ y² dA of a beam's cross-section, with y measured from the beam's centre line, measures how hard the beam is to bend. In probability, a **joint density** p(x, y) has ∬ p dA = 1 over the whole plane, and the probability of landing in a region is the double integral of p over it, the two-variable version of the probability densities of calc-integral-applications." },
          { t: 'check', q: "Show that a rectangular cross-section of width b and depth h, centred on its axis, has I = bh³/12. Why does this make deep beams stiff?", a: "Inner integral in x across the width gives b, so I = ∫ b y² dy from y = −h/2 to h/2 = b[y³/3] = b(h³/24 + h³/24) = bh³/12. Depth enters cubed, width only once: doubling the depth makes the beam 8 times stiffer, doubling the width only 2 times. That is the wh³ of the stiffest beam in calc-lagrange." },
          { t: 'p', text: "A look ahead. For discs and rings, polar coordinates x = r cos θ, y = r sin θ fit better. A small polar box with sides dr and r dθ has area r dr dθ, so `dA = r dr dθ`. The factor r is the determinant of the Jacobian matrix [cos θ −r sin θ; sin θ r cos θ] of calc-gradient-chain: r cos²θ + r sin²θ = r. Determinants measure how a change of variables scales area (la-determinants). With this, ∬ e^(−(x² + y²)) dA over the whole plane is ∫₀^(2π) ∫₀^∞ e^(−r²) r dr dθ = 2π × ½ = π. But the integrand is the product e^(−x²) e^(−y²), so the same integral is (∫ e^(−x²) dx)². Hence ∫ e^(−x²) dx over the whole line is √π: the constant inside the Normal distribution." },
          { t: 'p', text: "Now a completely different way to compute. Scatter N random points evenly over a box B of known area |B| that contains the region D. Each point lands in D with probability area(D) ÷ |B|, so the fraction of points inside, times |B|, estimates the area of D. Weight each point inside D by f(x, y), and the same average estimates ∬_D f dA. This is **Monte Carlo integration**, developed by physicists in the 1940s." },
          { t: 'box', kind: 'method', title: "Monte Carlo integration", text: [
            "Choose a box B of area |B| containing the region D, and draw N points (xᵢ, yᵢ) evenly at random in B.",
            "Set fᵢ = f(xᵢ, yᵢ) if point i lies in D, and fᵢ = 0 if it does not.",
            "Estimate `∬_D f dA ≈ |B| × (f₁ + f₂ + … + f_N) ÷ N`.",
            "The typical error shrinks like 1/√N: a hundred times as many points for one more correct digit. But the rate is the same in any number of dimensions, which is why Monte Carlo is used for integrals over many variables."
          ] },
          { t: 'chart', chart: {"title": "The plate D between y = x² and y = x, with random points", "xlabel": "x (cm)", "ylabel": "y (cm)", "series": [{"kind": "line", "x": [0.0, 0.01667, 0.03333, 0.05, 0.06667, 0.08333, 0.1, 0.1167, 0.1333, 0.15, 0.1667, 0.1833, 0.2, 0.2167, 0.2333, 0.25, 0.2667, 0.2833, 0.3, 0.3167, 0.3333, 0.35, 0.3667, 0.3833, 0.4, 0.4167, 0.4333, 0.45, 0.4667, 0.4833, 0.5, 0.5167, 0.5333, 0.55, 0.5667, 0.5833, 0.6, 0.6167, 0.6333, 0.65, 0.6667, 0.6833, 0.7, 0.7167, 0.7333, 0.75, 0.7667, 0.7833, 0.8, 0.8167, 0.8333, 0.85, 0.8667, 0.8833, 0.9, 0.9167, 0.9333, 0.95, 0.9667, 0.9833, 1.0], "y": [0.0, 0.01667, 0.03333, 0.05, 0.06667, 0.08333, 0.1, 0.1167, 0.1333, 0.15, 0.1667, 0.1833, 0.2, 0.2167, 0.2333, 0.25, 0.2667, 0.2833, 0.3, 0.3167, 0.3333, 0.35, 0.3667, 0.3833, 0.4, 0.4167, 0.4333, 0.45, 0.4667, 0.4833, 0.5, 0.5167, 0.5333, 0.55, 0.5667, 0.5833, 0.6, 0.6167, 0.6333, 0.65, 0.6667, 0.6833, 0.7, 0.7167, 0.7333, 0.75, 0.7667, 0.7833, 0.8, 0.8167, 0.8333, 0.85, 0.8667, 0.8833, 0.9, 0.9167, 0.9333, 0.95, 0.9667, 0.9833, 1.0], "label": "y = x (top edge)"}, {"kind": "line", "x": [0.0, 0.01667, 0.03333, 0.05, 0.06667, 0.08333, 0.1, 0.1167, 0.1333, 0.15, 0.1667, 0.1833, 0.2, 0.2167, 0.2333, 0.25, 0.2667, 0.2833, 0.3, 0.3167, 0.3333, 0.35, 0.3667, 0.3833, 0.4, 0.4167, 0.4333, 0.45, 0.4667, 0.4833, 0.5, 0.5167, 0.5333, 0.55, 0.5667, 0.5833, 0.6, 0.6167, 0.6333, 0.65, 0.6667, 0.6833, 0.7, 0.7167, 0.7333, 0.75, 0.7667, 0.7833, 0.8, 0.8167, 0.8333, 0.85, 0.8667, 0.8833, 0.9, 0.9167, 0.9333, 0.95, 0.9667, 0.9833, 1.0], "y": [0.0, 0.0002778, 0.001111, 0.0025, 0.004444, 0.006944, 0.01, 0.01361, 0.01778, 0.0225, 0.02778, 0.03361, 0.04, 0.04694, 0.05444, 0.0625, 0.07111, 0.08028, 0.09, 0.1003, 0.1111, 0.1225, 0.1344, 0.1469, 0.16, 0.1736, 0.1878, 0.2025, 0.2178, 0.2336, 0.25, 0.2669, 0.2844, 0.3025, 0.3211, 0.3403, 0.36, 0.3803, 0.4011, 0.4225, 0.4444, 0.4669, 0.49, 0.5136, 0.5378, 0.5625, 0.5878, 0.6136, 0.64, 0.6669, 0.6944, 0.7225, 0.7511, 0.7803, 0.81, 0.8403, 0.8711, 0.9025, 0.9344, 0.9669, 1.0], "label": "y = x² (bottom edge)"}, {"kind": "scatter", "x": [0.05515, 0.3916, 0.3181, 0.6798, 0.8492, 0.6137, 0.339, 0.4564, 0.5921, 0.4885, 0.5745, 0.5066, 0.2961, 0.4459, 0.3896, 0.4405, 0.563, 0.406, 0.1926, 0.205, 0.8183, 0.2447, 0.1532, 0.7105, 0.2954, 0.5179, 0.4932], "y": [0.01399, 0.2835, 0.1904, 0.6713, 0.7332, 0.5976, 0.2456, 0.3585, 0.4927, 0.2571, 0.4571, 0.4191, 0.1815, 0.3224, 0.3488, 0.2216, 0.345, 0.3103, 0.1308, 0.0557, 0.7688, 0.2233, 0.05257, 0.6084, 0.1848, 0.282, 0.4678], "label": "27 points inside D"}, {"kind": "scatter", "x": [0.2616, 0.2985, 0.8142, 0.09192, 0.6001, 0.7286, 0.1879, 0.275, 0.6574, 0.5623, 0.1501, 0.4326, 0.6693, 0.4228, 0.6332, 0.9674, 0.6831, 0.1873, 0.346, 0.5111, 0.8912, 0.7756, 0.9242, 0.4709, 0.6938, 0.1072, 0.1045, 0.2019, 0.8844, 0.6444, 0.4065, 0.5166, 0.5934, 0.8621, 0.4382, 0.8922, 0.8294, 0.4981, 0.6925, 0.5228, 0.2162, 0.1007, 0.0386, 0.7019, 0.8977, 0.8352, 0.3851, 0.9737, 0.7659, 0.4072, 0.1962, 0.1718, 0.1812, 0.6038, 0.1126, 0.01991, 0.833, 0.09941, 0.4506, 0.6203, 0.504, 0.9373, 0.7504, 0.6173, 0.9648, 0.2266, 0.689, 0.5551, 0.04201, 0.9272, 0.7846, 0.01283, 0.2966, 0.009805, 0.8275, 0.1104, 0.05746, 0.9819, 0.3184, 0.04901, 0.366, 0.5235, 0.006785, 0.148, 0.2099, 0.3023, 0.6133, 0.2854, 0.9096, 0.9619, 0.05943, 0.2091, 0.7707, 0.06402, 0.1848, 0.4567, 0.6687, 0.9033, 0.867, 0.7938, 0.05273, 0.9766, 0.6146, 0.08612, 0.2549, 0.6208, 0.3856, 0.4466, 0.8046, 0.824, 0.5468, 0.7925, 0.9745, 0.6052, 0.9677, 0.04399, 0.8827, 0.5594, 0.7136, 0.5487, 0.2893, 0.1055, 0.003187, 0.9068, 0.6709, 0.2578, 0.4656, 0.1176, 0.9678, 0.9439, 0.6408, 0.3601, 0.6973, 0.08692, 0.47, 0.5885, 0.6265, 0.6928, 0.8914, 0.2413, 0.3906, 0.5688, 0.9605, 0.7384, 0.9727, 0.2677, 0.2595, 0.4225, 0.6511, 0.9517, 0.1535, 0.6776, 0.9137], "y": [0.7369, 0.8822, 0.1118, 0.1958, 0.0657, 0.8293, 0.9628, 0.7893, 0.7278, 0.9082, 0.2704, 0.7148, 0.2374, 0.07603, 0.7452, 0.04221, 0.6996, 0.4874, 0.8915, 0.2434, 0.4683, 0.355, 0.4737, 0.1816, 0.799, 0.6148, 0.2831, 0.9731, 0.3453, 0.2652, 0.01176, 0.8926, 0.9564, 0.1702, 0.1536, 0.4327, 0.989, 0.9635, 0.9879, 0.5989, 0.4359, 0.2314, 0.06538, 0.1687, 0.08802, 0.1507, 0.04465, 0.6229, 0.2436, 0.5263, 0.4244, 0.6592, 0.9327, 0.3533, 0.6452, 0.2189, 0.9399, 0.6177, 0.1587, 0.1592, 0.1791, 0.3068, 0.8231, 0.2772, 0.2674, 0.7337, 0.05878, 0.2892, 0.3232, 0.7382, 0.1802, 0.3005, 0.05648, 0.7556, 0.3639, 0.6559, 0.2172, 0.0218, 0.7791, 0.8374, 0.8469, 0.05035, 0.5221, 0.2574, 0.4391, 0.8936, 0.3022, 0.9453, 0.1091, 0.4298, 0.4434, 0.7094, 0.4925, 0.07045, 0.311, 0.725, 0.1059, 0.4625, 0.2367, 0.1655, 0.1213, 0.8139, 0.6867, 0.3795, 0.3916, 0.7285, 0.604, 0.916, 0.9194, 0.4822, 0.6591, 0.5447, 0.4535, 0.7212, 0.5527, 0.6324, 0.4871, 0.953, 0.7765, 0.8141, 0.9176, 0.8167, 0.3431, 0.3679, 0.2432, 0.4721, 0.8505, 0.6622, 0.8472, 0.6591, 0.8032, 0.3675, 0.8901, 0.3265, 0.0919, 0.7299, 0.1076, 0.8702, 0.4119, 0.7801, 0.5438, 0.6769, 0.1295, 0.143, 0.304, 0.3653, 0.6196, 0.1301, 0.7813, 0.7159, 0.4542, 0.6922, 0.3115], "label": "153 points outside D"}]} },
          {
            t: 'code',
            title: "Monte Carlo and the 1/√N law",
            code: `import numpy as np

rng = np.random.default_rng(1)

def estimate(N):
    x, y = rng.random(N), rng.random(N)       # N points in B = [0, 1]²
    inside = (x**2 <= y) & (y <= x)           # which points are in D?
    return np.where(inside, x + y, 0.0).mean()    # |B| = 1

for N in [100, 1000, 10000]:
    runs = np.array([estimate(N) for k in range(100)])
    rms = np.sqrt(np.mean((runs - 0.15)**2))  # typical error
    print(f'N = {N:>5}: first run {runs[0]:.4f}, typical error '
          f'{rms:.4f}, error × √N = {rms * np.sqrt(N):.2f}')
print('exact mass = 3/20 = 0.1500 g')`,
            output: `N =   100: first run 0.1639, typical error 0.0390, error × √N = 0.39
N =  1000: first run 0.1740, typical error 0.0118, error × √N = 0.37
N = 10000: first run 0.1490, typical error 0.0044, error × √N = 0.44
exact mass = 3/20 = 0.1500 g`,
            explain: [
              "`rng.random(N)` gives N numbers spread evenly between 0 and 1, so (x, y) is a random point of the unit square B, of area 1. The seed 1 makes every run of the program identical.",
              "`inside` is an array of True and False values, and `np.where` keeps x + y at points inside D and puts 0 elsewhere. The mean of that array, times |B| = 1, estimates the mass.",
              "Each N is tried 100 times and the root-mean-square error is printed. Ten times as many points cut the error by about √10 ≈ 3.2, so error × √N stays near 0.4: the 1/√N law."
            ]
          },
          { t: 'note', text: "Choosing a method. For a smooth integrand over a simple region in two dimensions, iterated integration with Simpson's rule is far more accurate than Monte Carlo for the same work: 40 × 40 Simpson points gave six correct digits, while ten thousand random points gave about two. Monte Carlo wins when the region is awkward (you only need to test whether a point is inside) or when there are many variables, where a grid with 10 points per direction would already need 10¹⁰ points in ten dimensions." },
        ],
        practice: [
          {
            q: "Evaluate (a) ∬_R (x + 2y) dA over R = [0, 1] × [0, 2] and (b) ∬_R x cos y dA over R = [1, 2] × [0, π/2].",
            a: "(a) Inner in y: ∫₀² (x + 2y) dy = [xy + y²]₀² = 2x + 4. Outer: ∫₀¹ (2x + 4) dx = 1 + 4 = 5. (b) The integrand is a product, so the integral is (∫₁² x dx)(∫₀^(π/2) cos y dy) = (3/2)(1) = 3/2."
          },
          {
            q: "Sketch the region for ∫₀² (∫ x dy from y = x² to y = 4) dx, write the integral in the other order, and evaluate it both ways.",
            a: "The region lies under y = 4 and above the parabola y = x², for 0 ≤ x ≤ 2. First order: the inner integral is x(4 − x²), and ∫₀² (4x − x³) dx = 8 − 4 = 4. Other order: for 0 ≤ y ≤ 4, x runs from 0 to √y, so the integral is ∫₀⁴ (∫ x dx from 0 to √y) dy = ∫₀⁴ y/2 dy = 4 ✓."
          },
          {
            q: "Find the volume of the solid under the plane z = 6 − 2x − 3y and above the triangle in the first quadrant bounded by the axes and the line 2x + 3y = 6.",
            a: "For 0 ≤ x ≤ 3, y runs from 0 to (6 − 2x)/3. Write u = 6 − 2x. The inner integral is ∫ (u − 3y) dy from 0 to u/3 = u²/3 − (3/2)(u/3)² = u²/6. The outer integral is ∫₀³ (6 − 2x)²/6 dx = (1/6) × [−(6 − 2x)³/6]₀³ = (1/6)(216/6) = 6. Check: the solid is a tetrahedron with edges 3, 2 and 6 along the axes, volume (1/6) × 3 × 2 × 6 = 6 ✓."
          },
          {
            q: "A wooden plank is 10 cm wide and 2 cm thick. Using I = bh³/12, compare its stiffness lying flat (b = 10, h = 2) with standing on its edge (b = 2, h = 10).",
            a: "Flat: I = 10 × 8 ÷ 12 ≈ 6.67 cm⁴. On edge: I = 2 × 1000 ÷ 12 ≈ 166.7 cm⁴. The plank on its edge is 25 times stiffer, which is why floor joists stand on their edges."
          },
        ],
        exercises: [
          {
            task: "A square solar panel 2 m × 2 m receives sunlight of intensity I(x, y) = 1000 − 50x² − 30y² watts per m², for 0 ≤ x, y ≤ 2. Estimate the total power ∬ I dA with the midpoint rule on an n × n grid with n = 50 (the centre of each small square), and print it with the exact value 10720/3 in the form `P ≈ 1234.56 W (exact 1234.56 W)`.",
            starter: `n = 50
h = 2 / n                 # side of each small square (m)
total = 0.0
for i in range(n):
    for j in range(n):
        x, y = (i + 0.5) * h, (j + 0.5) * h    # centre of square (i, j)
        # add the intensity at (x, y) times the area h * h

print(f'P ≈ {total:.2f} W (exact {10720 / 3:.2f} W)')`,
            hint: "Inside the double loop: `total += (1000 - 50 * x**2 - 30 * y**2) * h * h`.",
            solution: `n = 50
h = 2 / n
total = 0.0
for i in range(n):
    for j in range(n):
        x, y = (i + 0.5) * h, (j + 0.5) * h
        total += (1000 - 50 * x**2 - 30 * y**2) * h * h

print(f'P ≈ {total:.2f} W (exact {10720 / 3:.2f} W)')`,
            output: `P ≈ 3573.38 W (exact 3573.33 W)`
          },
          {
            task: "Estimate the area of the ellipse x²/4 + y² ≤ 1 (exact value 2π) by Monte Carlo. Keep the starter's random points exactly as they are: 100 000 points in the box [−2, 2] × [−1, 1], of area 8. Count the fraction of points inside the ellipse, multiply by the box area, and print in the form `area ≈ 1.2345 (exact 6.2832)`.",
            starter: `import math
import numpy as np

rng = np.random.default_rng(1)
N = 100000
x = 4 * rng.random(N) - 2      # from -2 to 2
y = 2 * rng.random(N) - 1      # from -1 to 1
fraction = 0.0                  # fraction of points with x²/4 + y² <= 1
print(f'area ≈ {8 * fraction:.4f} (exact {2 * math.pi:.4f})')`,
            hint: "`inside = x**2 / 4 + y**2 <= 1` is an array of True/False values, and `np.mean(inside)` is the fraction that are True.",
            solution: `import math
import numpy as np

rng = np.random.default_rng(1)
N = 100000
x = 4 * rng.random(N) - 2
y = 2 * rng.random(N) - 1
fraction = np.mean(x**2 / 4 + y**2 <= 1)
print(f'area ≈ {8 * fraction:.4f} (exact {2 * math.pi:.4f})')`,
            output: `area ≈ 6.2905 (exact 6.2832)`
          },
          {
            task: "The region D lies between y = x² and y = 2x for 0 ≤ x ≤ 2. Using the `simpson` function given, compute the area ∬_D 1 dA and the centroid (x̄, ȳ) = (∬_D x dA ÷ area, ∬_D y dA ÷ area) as iterated integrals with y on the inside. Print one line in the form `area = 1.2345, centroid = (1.2345, 1.2345)`.",
            starter: `def simpson(g, a, b, n=40):
    h = (b - a) / n
    s = g(a) + g(b)
    for i in range(1, n):
        s += (4 if i % 2 else 2) * g(a + i * h)
    return s * h / 3

def double(f):
    """∫ from 0 to 2 of (∫ f(x, y) dy from y = x² to y = 2x) dx."""
    return 0.0               # replace with Simpson inside Simpson

area = double(lambda x, y: 1.0)
mx = double(lambda x, y: x)
my = double(lambda x, y: y)
if area > 0:
    print(f'area = {area:.4f}, '
          f'centroid = ({mx / area:.4f}, {my / area:.4f})')
else:
    print('area is still 0: fill in double()')`,
            hint: "Inside `double`, define `slice_area(x)` returning `simpson(lambda y: f(x, y), x**2, 2 * x)`, then return `simpson(slice_area, 0, 2)`.",
            solution: `def simpson(g, a, b, n=40):
    h = (b - a) / n
    s = g(a) + g(b)
    for i in range(1, n):
        s += (4 if i % 2 else 2) * g(a + i * h)
    return s * h / 3

def double(f):
    """∫ from 0 to 2 of (∫ f(x, y) dy from y = x² to y = 2x) dx."""
    def slice_area(x):
        return simpson(lambda y: f(x, y), x**2, 2 * x)
    return simpson(slice_area, 0, 2)

area = double(lambda x, y: 1.0)
mx = double(lambda x, y: x)
my = double(lambda x, y: y)
if area > 0:
    print(f'area = {area:.4f}, '
          f'centroid = ({mx / area:.4f}, {my / area:.4f})')
else:
    print('area is still 0: fill in double()')`,
            output: `area = 1.3333, centroid = (1.0000, 1.6000)`
          },
        ]
      },
    ]
  }
];
