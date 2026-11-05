import type { TopicDeep } from './types';

// series, partial, shm, eigen.
export const DEEP_10: Record<string, TopicDeep> = {
  series: {
    lectures: [
      {
        title: 'Lecture 1: The best straight-line guess',
        summary: 'Use the tangent line f(a + h) ≈ f(a) + f′(a)h to estimate values, and say how its error grows with the step h.',
        blocks: [
          { t: 'p', text: 'Most functions you meet, such as √x, eˣ, sin x and ln x, cannot be worked out with a few additions and multiplications. Yet a calculator gives sin 0.3 instantly, and physicists happily replace sin θ by θ. The idea behind both is one you met in **differentiation**: zoom in far enough on a smooth curve and it looks like a straight line.' },
          { t: 'p', text: 'Near a point x = a, the tangent line has the same height f(a) and the same slope f′(a) as the curve. Moving a small step h along it changes the height by slope × step, so `f(a + h) ≈ f(a) + f′(a)h`. This is the **linear approximation** (or linearisation), and it is the first rung of the Taylor series.' },
          { t: 'example', title: 'A square root without a calculator', question: 'Estimate √4.1 using the tangent to y = √x at x = 4.', steps: [
            'Choose a nearby point where everything is easy: a = 4, with f(4) = √4 = 2.',
            'f(x) = x^(1/2), so f′(x) = ½x^(−1/2) = 1 ÷ (2√x), and f′(4) = 1 ÷ 4 = 0.25.',
            'The step is h = 4.1 − 4 = 0.1, so √4.1 ≈ 2 + 0.25 × 0.1 = 2.025.',
            'A calculator gives √4.1 = 2.024846…, so the error is about 0.00015.'
          ], answer: '√4.1 ≈ 2.025, wrong by only about 1 part in 13 000' },
          { t: 'p', text: 'Why is the estimate slightly too big? The graph of √x bends downwards (its second derivative is negative), so the tangent sits just above the curve. The error comes from that **bend**, and that is the clue for what to add next.' },
          { t: 'p', text: 'How does the error depend on the step? For eˣ near 0, f(0) = 1 and f′(0) = 1, so eˣ ≈ 1 + x. At x = 0.1 this gives 1.1 against the true 1.10517, an error of 0.0052. At x = 0.05 it gives 1.05 against 1.05127, an error of 0.0013. Halving the step cut the error to about a quarter: the error behaves like h².' },
          { t: 'note', text: 'A linear approximation is excellent for small steps and poor for big ones. Its error shrinks like h², so making the step 10 times smaller makes the error about 100 times smaller.' },
          { t: 'p', text: 'The same idea gives the very useful **binomial approximation** `(1 + x)ⁿ ≈ 1 + nx` for small x, because (1 + x)ⁿ equals 1 at x = 0 and its derivative there is n. Engineers and physicists use it constantly, from thermal expansion to the small corrections of relativity.' },
          { t: 'check', q: 'Use (1 + x)ⁿ ≈ 1 + nx to estimate 1.02⁵. Is your estimate too high or too low, and why?', a: '1 + 5 × 0.02 = 1.10. The true value is 1.10408…, so the estimate is a little too low: the curve (1 + x)⁵ bends upwards, so its tangent sits below it.' }
        ]
      },
      {
        title: 'Lecture 2: Matching the bend, and where the factorials come from',
        summary: 'Build the Taylor polynomial of a smooth function about x = 0 and explain why the xⁿ term is divided by n!.',
        blocks: [
          { t: 'p', text: 'The tangent copies two facts about a curve at a point: its height and its slope. To follow the curve further, also copy its **bend**, measured by the second derivative, then the rate at which the bend changes (the third derivative), and so on. Each fact copied adds one more term to a polynomial.' },
          { t: 'p', text: 'Suppose a function can be written as a power series `f(x) = c₀ + c₁x + c₂x² + c₃x³ + …`. Put x = 0: every term except c₀ vanishes, so c₀ = f(0). Differentiate once: f′(x) = c₁ + 2c₂x + 3c₃x² + …, so f′(0) = c₁. Again: f″(x) = 2c₂ + 6c₃x + …, so f″(0) = 2c₂. Once more: f‴(0) = 6c₃ = 3 × 2 × 1 × c₃.' },
          { t: 'p', text: 'The pattern: differentiating xⁿ n times leaves n × (n − 1) × … × 2 × 1 = **n!**, and at x = 0 every other term has gone. So `cₙ = f⁽ⁿ⁾(0) ÷ n!` and `f(x) = f(0) + f′(0)x + f″(0)x²/2! + f‴(0)x³/3! + …`. This is the **Maclaurin series**, the Taylor series about 0. Stopping after the xⁿ term gives the **Taylor polynomial of degree n**.' },
          { t: 'note', text: 'The factorials are not decoration: they undo the multiplying that differentiation does to each power. A common slip is to divide x³ by 3 instead of by 3! = 6. Then the polynomial’s third derivative at 0 would be twice too big, and it would no longer match the function.' },
          { t: 'example', title: 'The series for eˣ', question: 'Find the Maclaurin series of eˣ and use its first four terms to estimate e^0.5.', steps: [
            'Every derivative of eˣ is eˣ, and e⁰ = 1, so f(0) = f′(0) = f″(0) = … = 1.',
            'So cₙ = 1 ÷ n!, giving `eˣ = 1 + x + x²/2! + x³/3! + x⁴/4! + …`.',
            'At x = 0.5: 1 + 0.5 + 0.25 ÷ 2 + 0.125 ÷ 6 = 1 + 0.5 + 0.125 + 0.020833 = 1.645833.',
            'The true value is e^0.5 = 1.648721…, an error of 0.0029. The next term, 0.5⁴ ÷ 4! = 0.0026, accounts for almost all of it: adding it gives 1.648438.'
          ], answer: 'eˣ = 1 + x + x²/2! + x³/3! + …, so e^0.5 ≈ 1.6458 from four terms and 1.6484 from five' },
          { t: 'p', text: 'Two habits are worth building. First, when the terms are shrinking fast, the first term you leave out is a good guide to the error. Second, check a series makes sense: differentiate the eˣ series term by term and you get 1 + x + x²/2! + … back again, exactly as the derivative of eˣ should be.' },
          { t: 'check', q: 'Replace x by −x in the eˣ series to write the first four terms of e^(−x), then use them to estimate e^(−0.2).', a: 'e^(−x) = 1 − x + x²/2 − x³/6 + …. At 0.2: 1 − 0.2 + 0.02 − 0.001333 = 0.818667. The true value is 0.818731, and the next term, 0.2⁴ ÷ 24 = 0.000067, makes up the gap.' }
        ]
      },
      {
        title: 'Lecture 3: Sine, cosine, radians and how far to trust a series',
        summary: 'Write the series for sin x and cos x, use them correctly in radians, and judge how many terms you need and where a series stops working.',
        blocks: [
          { t: 'p', text: 'For sin x the derivatives cycle: sin, cos, −sin, −cos, sin, … . At x = 0 these are 0, 1, 0, −1, 0, … so only odd powers survive, with alternating signs: `sin x = x − x³/3! + x⁵/5! − x⁷/7! + …`. In the same way `cos x = 1 − x²/2! + x⁴/4! − …`. Sine is an odd function and has only odd powers; cosine is even and has only even powers.' },
          { t: 'visual', v: { kind: 'graph', plot: 'taylor' } },
          { t: 'p', text: 'The picture shows sin x (bold) with the line y = x, then x − x³/6, then x − x³/6 + x⁵/120. Each extra term hugs the curve over a wider stretch, though each still peels away in the end. Close to 0 the very first term is superb: this is the **small-angle approximation** sin θ ≈ θ.' },
          { t: 'example', title: 'A small angle', question: 'Estimate sin(0.3) with two terms of the series, and say how big the error can be.', steps: [
            'x = 0.3, so x³ = 0.027 and x³ ÷ 3! = 0.027 ÷ 6 = 0.0045.',
            'sin(0.3) ≈ 0.3 − 0.0045 = 0.2955.',
            'The next term is x⁵ ÷ 5! = 0.00243 ÷ 120 ≈ 0.00002. When the terms alternate in sign and keep shrinking, the error is smaller than the first term left out.',
            'Check: sin(0.3) = 0.295520…, an error of 0.00002, as predicted.'
          ], answer: 'sin(0.3) ≈ 0.2955, with an error of less than 0.00002' },
          { t: 'note', text: 'The series work only in **radians**. The derivative of sin x is cos x only when x is in radians; in degrees an extra factor π/180 appears everywhere. For sin 10°, first convert: 10° = 10 × π ÷ 180 = 0.17453, then 0.17453 − 0.17453³ ÷ 6 = 0.17365, which matches a calculator.' },
          { t: 'p', text: 'Far from 0 a few terms can be badly wrong. At x = 3, two terms give 3 − 27/6 = −1.5, but sin 3 ≈ 0.141. More terms do fix it: the running totals go 0.525, then 0.091, then 0.145, then 0.1409, closing in on 0.1411. Since n! eventually grows faster than any power of x, the terms of the sine series always shrink in the end, so it works for every x, just more slowly far out. Stopping too early throws that accuracy away.' },
          { t: 'p', text: 'Not every series is so generous. `ln(1 + x) = x − x²/2 + x³/3 − x⁴/4 + …` works only for −1 < x ≤ 1. At x = 2 its terms are 2, −2, 2.67, −4, … and grow without limit, so adding more makes things worse. The range where a series works is its **interval of convergence**, and you must always check you are inside it.' },
          { t: 'check', q: 'Use two terms of the cos series to estimate cos 20°.', a: 'Convert first: 20° = 20 × π ÷ 180 = 0.34907 rad. Then cos 20° ≈ 1 − 0.34907² ÷ 2 = 1 − 0.06092 = 0.93908. A calculator gives 0.93969, and the next term, x⁴ ÷ 24 = 0.00062, makes up almost all of the gap.' }
        ]
      },
      {
        title: 'Lecture 4: Taylor series about any point, and why physicists love them',
        summary: 'Expand a function about any point a, and use the first terms to turn hard models of pendulums, energy wells and relativity into simple ones.',
        blocks: [
          { t: 'p', text: 'Expanding about 0 is not compulsory. If you know f well at x = a, write x = a + h and copy the derivatives at a instead: `f(a + h) = f(a) + f′(a)h + f″(a)h²/2! + f‴(a)h³/3! + …`. This is the full **Taylor series**. The best centre is a known point close to where you need the answer, so that h is small and the terms shrink fast.' },
          { t: 'example', title: 'A logarithm near 1', question: 'Expand ln x about x = 1 and use three terms to estimate ln 1.1.', steps: [
            'f(x) = ln x, f′(x) = 1/x, f″(x) = −1/x², f‴(x) = 2/x³. At x = 1 these are 0, 1, −1 and 2.',
            'Divide by the factorials: ln(1 + h) = 0 + h − h²/2 + 2h³/6 − … = h − h²/2 + h³/3 − … .',
            'With h = 0.1: 0.1 − 0.005 + 0.000333 = 0.095333.',
            'The true value is ln 1.1 = 0.095310…, so three terms are right to 4 decimal places. Expanding about 0 is not even possible here, because ln 0 does not exist.'
          ], answer: 'ln 1.1 ≈ 0.0953' },
          { t: 'p', text: 'Physicists use the first terms to turn hard models into easy ones. A pendulum obeys `θ″ = −(g/L) sin θ`, which has no solution in simple functions. For small swings sin θ ≈ θ, and it becomes `θ″ = −(g/L)θ`: the equation of **simple harmonic motion**, solved by sines and cosines with period 2π√(L/g). That is exactly where the topic of second-order ODEs begins.' },
          { t: 'p', text: 'The same trick works for any stable equilibrium. At the bottom of a smooth energy well U(x) at x = a, the slope U′(a) is 0, so `U(a + h) ≈ U(a) + ½U″(a)h²`. That is the energy of a spring with stiffness k = U″(a). So atoms in a molecule, a loaded bridge or a floating buoy, nudged slightly from equilibrium, all oscillate like springs to a first approximation.' },
          { t: 'p', text: 'Series also show how a new theory contains an old one. In relativity a moving mass has kinetic energy (γ − 1)mc², where γ = (1 − v²/c²)^(−1/2) and c is the speed of light. The binomial series gives γ ≈ 1 + v²/(2c²) + 3v⁴/(8c⁴), so the kinetic energy ≈ ½mv² + 3mv⁴/(8c²). The first term is Newton’s formula; the second is a correction that only matters when v is a sizeable fraction of c.' },
          { t: 'note', text: 'In a model, the first useful term usually carries the physics and the next term tells you how good the approximation is. Always ask: how small is my h, and how big is the first term I dropped?' },
          { t: 'check', q: 'Expanding about 0 is poor for cos 1.5, because 1.5 is not small. Expand cos x about a = π/2 instead and estimate cos 1.5 with one term.', a: 'At π/2, cos is 0 and its derivative −sin is −1, so cos(π/2 + h) ≈ −h. Here h = 1.5 − π/2 = −0.0708, so cos 1.5 ≈ 0.0708. The true value is 0.07074, within 0.00006 from a single term.' }
        ]
      }
    ],
    scenarios: [
      {
        title: 'Why a pendulum clock cares how far it swings',
        field: 'physics',
        setup: 'A long-case clock beats seconds with a pendulum 0.994 m long, swinging 5° either side of vertical. The textbook period T = 2π√(L/g) comes from replacing sin θ by θ, the first term of its Taylor series. How good is that swap here, and what does the next term mean for the clock’s timekeeping? Take g = 9.81 m/s².',
        steps: [
          'The simple model: T₀ = 2π√(0.994 ÷ 9.81) = 2π × 0.31832 = 2.0000 s.',
          'Convert the swing to radians: 5° = 5 × π ÷ 180 = 0.08727 rad. Then sin(0.08727) = 0.08716. Using θ instead of sin θ overstates the pull back by about θ³/6 = 0.000111, a relative error of θ²/6 = 0.13%.',
          'Keeping the −θ³/6 term in θ″ = −(g/L) sin θ and solving more carefully gives the classic correction T ≈ T₀(1 + θ₀²/16), where θ₀ is the swing in radians.',
          'Here θ₀² = 0.007615, so θ₀²/16 = 0.000476: the true period is 0.0476% longer than T₀.',
          'Over a day of 86 400 s that adds 86 400 × 0.000476 ≈ 41 s, which the clockmaker allows for by setting the pendulum slightly short.',
          'Now suppose the oil thickens over the years and the swing dies down to 4° = 0.06981 rad. Then θ₀²/16 = 0.004874 ÷ 16 = 0.000305, worth 26 s per day. Compared with when it was regulated, the clock now gains about 41 − 26 = 15 s per day.'
        ],
        result: 'sin θ ≈ θ is accurate to 0.13% at 5°, and the simple period formula to about 1 part in 2100. But over a day the next term is worth 41 s, and a change of swing from 5° to 4° shifts the clock by about 15 s a day.',
        insight: 'The first term of the series gives the headline physics: for small swings, the period does not depend on the size of the swing. The next term tells you how small “small” must be. Clockmakers keep swings small and, above all, steady: it is a change in the swing that the θ₀²/16 term turns into lost or gained seconds.'
      },
      {
        title: 'How far a power cable sags, and why it droops on hot days',
        field: 'engineering',
        setup: 'A power cable spans 300 m between two pylons of equal height. It hangs in a **catenary**, y = a cosh(x ÷ a) with x measured from its lowest point, where cosh u = (eᵘ + e⁻ᵘ) ÷ 2 and a = 1500 m is the horizontal tension divided by the weight per metre. How far does it sag, and how much more on a hot day?',
        steps: [
          'The derivatives of cosh u alternate sinh u, cosh u, …, which are 0, 1, … at u = 0, so `cosh u = 1 + u²/2! + u⁴/4! + …`. At a pylon u = 150 ÷ 1500 = 0.1, and the sag is a(cosh u − 1) = a(u²/2 + u⁴/24 + …).',
          'First term: 1500 × 0.01 ÷ 2 = 7.5 m. This is x²/(2a): to a first approximation the catenary is a parabola.',
          'Next term: 1500 × 0.0001 ÷ 24 = 0.006 m. The exact sag is 7.506 m, so the parabola is good to about 1 part in 1200.',
          'In the same way sinh u = u + u³/3! + …, so the cable length 2a sinh u ≈ 3000 × (0.1 + 0.001 ÷ 6) = 300.5 m. Half a metre of extra cable makes a 7.5 m sag.',
          'Combining the two series: extra length ≈ 8S² ÷ (3 × span) for a sag S, so S ≈ √(3 × span × extra ÷ 8), which gives 7.5 m again for 0.5 m ✓.',
          'Aluminium grows by about 23 millionths of its length per °C, so warming by 15 °C adds 300.5 × 0.000023 × 15 ≈ 0.10 m. The extra length is now 0.6 m, so S ≈ √(3 × 300 × 0.6 ÷ 8) = √67.5 ≈ 8.2 m.'
        ],
        result: 'The cable sags 7.5 m at mid-span, and a 15 °C warm spell adds about 0.7 m more sag, although the cable has grown by only 10 cm.',
        insight: 'Two series terms turn an awkward function into rules usable on site. Because the extra length is tiny compared with the span, small changes in it have a big effect on the sag, so clearance under power lines is checked for the hottest day. Stopping too early, at cosh u ≈ 1, would predict no sag at all.'
      },
      {
        title: 'How long until the harvest doubles?',
        field: 'economics',
        setup: 'Better irrigation is raising a region’s grain harvest by 3% a year, from 2.0 million tonnes now. Planners want to know when it will reach 4.0 million tonnes, so that storage can be built in time. They would also like a mental rule that works for any steady growth rate.',
        steps: [
          'After n years the harvest is 2.0 × 1.03ⁿ million tonnes. Doubling needs 1.03ⁿ = 2, so n = ln 2 ÷ ln 1.03.',
          'Exactly: ln 2 = 0.69315 and ln 1.03 = 0.029559, so n = 23.45 years.',
          'Taylor series: ln(1 + r) = r − r²/2 + r³/3 − … . Keeping only the first term, ln 1.03 ≈ 0.03 and n ≈ 0.69315 ÷ 0.03 = 23.10 years, about 4 months too soon.',
          'Keeping two terms, ln 1.03 ≈ 0.03 − 0.00045 = 0.02955, so n ≈ 0.69315 ÷ 0.02955 = 23.46 years, almost exact.',
          'The one-term version gives a rule: doubling time ≈ 69.3 ÷ (growth rate in %). Because the −r²/2 term makes ln(1 + r) slightly smaller than r, the true doubling time is slightly longer, so the rounder **rule of 70** (70 ÷ 3 = 23.3 years) is easier and a little more accurate.',
          'Check where the rule breaks: for output growing 25% per period, the exact doubling time is ln 2 ÷ ln 1.25 = 3.11 periods, but 70 ÷ 25 = 2.8 periods, about 10% short.'
        ],
        result: 'The harvest reaches 4.0 million tonnes after about 23.5 years. The rule of 70 gives 23.3 years without a calculator, which is close enough for planning storage.',
        insight: 'Rules of thumb like the rule of 70 are Taylor polynomials in disguise: they work because r is small, so r² is tiny. They are fine for growth of a few per cent a year, but at 20% or more the dropped r²/2 term is no longer small, and the rule says the doubling comes sooner than it really does.'
      },
      {
        title: 'How much of a boat hides behind the curve of the Earth?',
        field: 'everyday',
        setup: 'You stand on the shore of a long, flat lake with your eyes 2 m above the water, watching a rowing boat 8 km away. The Earth’s radius is R = 6371 km. How much of the boat is hidden below your horizon? Ignore the slight bending of light by the air, which in practice lets you see a little further.',
        steps: [
          'A distance d along the surface corresponds to an angle θ = d ÷ R radians at the Earth’s centre. The water at distance d lies R(1 − cos θ) below the level line through your feet.',
          'Taylor: cos θ ≈ 1 − θ²/2, so the drop ≈ Rθ²/2 = d² ÷ (2R). For 8 km that is 8000² ÷ 12 742 000 = 5.02 m.',
          'Your eye is 2 m up, so your line of sight just touches the water at the horizon, where d² ÷ (2R) = 2. That gives d = √(2 × 6 371 000 × 2) = √25 484 000 ≈ 5048 m.',
          'Beyond the horizon the sightline rises away from the water again. Over the remaining 8000 − 5048 = 2952 m, the water drops below it by 2952² ÷ 12 742 000 ≈ 0.68 m.',
          'Is the approximation good enough? The next term of the cos series changes the drop by a fraction θ²/12, where θ = 8000 ÷ 6 371 000 = 0.00126. That fraction is about 0.00000013: utterly negligible.'
        ],
        result: 'About the bottom 0.68 m of the boat is hidden, so you see the rowers but not the waterline. With your eyes at water level, the whole bottom 5.0 m would be hidden.',
        insight: 'The drop grows like d², not like d: twice as far hides four times as much, so a guess of “so many centimetres of curve per kilometre” goes badly wrong at long range. Here the Taylor approximation is essentially exact because the angle is tiny; the bending of light by the air, not the series, is the bigger source of error.'
      }
    ],
    python: {
      intro: 'A computer never “knows” sin x or eˣ: its maths library adds up a few well-chosen terms. These examples use numpy to build Taylor polynomials and measure their errors, sum the series for eˣ the way a library might (and watch it go wrong for negative x), and use Taylor series to explain the error in a numerical derivative, one of the most used tools in scientific computing.',
      examples: [
        {
          title: 'Taylor polynomials of sin x and their errors',
          explain: [
            '`taylor_sin(x, degree)` adds the odd terms ± xⁿ/n! up to the given degree. `(-1) ** (n // 2)` gives the signs +, −, +, − for n = 1, 3, 5, 7, and `math.factorial(n)` is n!.',
            'Because `x` is a numpy array, one call works out the polynomial at every point at once. The table shows the error |polynomial − sin x| for degrees 1, 3, 5 and 7.',
            'Read down a column: the error grows quickly with x. Read along a row: each extra term helps, but far from 0 you need many more terms for the same accuracy.',
            'The chart plots sin x with its degree 1, 3 and 5 polynomials between −π and π, like the picture in Lecture 3.'
          ],
          code: `import math
import numpy as np
from bedrock import plot, show

def taylor_sin(x, degree):
    total = np.zeros_like(x)
    for n in range(1, degree + 1, 2):   # odd powers only
        sign = (-1) ** (n // 2)          # +, -, +, - ...
        total += sign * x**n / math.factorial(n)
    return total

degrees = (1, 3, 5, 7)
x = np.array([0.5, 1.0, 2.0, 3.0])
errors = [np.abs(taylor_sin(x, d) - np.sin(x)) for d in degrees]
print(f'{"x":>4}' + ''.join(f'{"deg " + str(d):>10}' for d in degrees))
for i in range(len(x)):
    row = ''.join(f'{e[i]:10.1e}' for e in errors)
    print(f'{x[i]:4.1f}{row}')

xs = np.linspace(-np.pi, np.pi, 121)
plot(xs, np.sin(xs), label='sin x')
for d in (1, 3, 5):
    plot(xs, taylor_sin(xs, d), label=f'degree {d}')
show(title='sin x and its Taylor polynomials', xlabel='x', ylabel='y')`,
          output: `   x     deg 1     deg 3     deg 5     deg 7
 0.5   2.1e-02   2.6e-04   1.5e-06   5.4e-09
 1.0   1.6e-01   8.1e-03   2.0e-04   2.7e-06
 2.0   1.1e+00   2.4e-01   2.4e-02   1.4e-03
 3.0   2.9e+00   1.6e+00   3.8e-01   5.0e-02`,
          tryThis: [
            'Add degree 9 and 11 to `degrees`. How many terms does x = 3 need before the error is below 0.001?',
            'Compare each error with the first term left out, xⁿ⁺²/(n + 2)!. Is the error always smaller, as Lecture 3 promised?',
            'Write `taylor_cos` (even powers, starting at 1) and repeat the table for cos x.'
          ]
        },
        {
          title: 'Summing the eˣ series, and a cancellation trap',
          explain: [
            'Instead of computing xⁿ and n! separately (which overflow for large n), each new term is made from the last: `term *= x / n` turns xⁿ⁻¹/(n − 1)! into xⁿ/n!.',
            'The loop stops when a term is too small to change the total in the 16 or so digits a float holds. `digits` counts how many significant figures agree with `math.exp`.',
            'For x = −20 the terms climb to about 4 × 10⁷ before shrinking, alternating in sign, and cancel down to an answer of 2 × 10⁻⁹. Each big term carries a rounding error near 10⁻⁹, so the result is garbage.',
            'The fix uses maths, not more terms: e^(−20) = 1 ÷ e^20, and the series for e^20 has only positive terms, so nothing cancels.'
          ],
          code: `import math

def exp_series(x):
    term, total, n, biggest = 1.0, 1.0, 0, 1.0
    while abs(term) > 1e-17 * abs(total):
        n += 1
        term *= x / n          # x^(n-1)/(n-1)!  ->  x^n/n!
        total += term
        biggest = max(biggest, abs(term))
    return total, n, biggest

for x in [1, 5, 10, -10, -20]:
    s, n, big = exp_series(x)
    rel = abs(s - math.exp(x)) / math.exp(x)
    digits = 15 if rel < 1e-15 else max(0, int(-math.log10(rel)))
    print(f'x = {x:3}: {n:3} terms, biggest term {big:7.1e}, '
          f'correct digits {digits}')

print(f'series at -20:  {exp_series(-20)[0]:.6e}')
print(f'1 / series(20): {1 / exp_series(20)[0]:.6e}')
print(f'math.exp(-20):  {math.exp(-20):.6e}')`,
          output: `x =   1:  19 terms, biggest term 1.0e+00, correct digits 15
x =   5:  35 terms, biggest term 2.6e+01, correct digits 15
x =  10:  48 terms, biggest term 2.8e+03, correct digits 15
x = -10:  60 terms, biggest term 2.8e+03, correct digits 8
x = -20:  97 terms, biggest term 4.3e+07, correct digits 0
series at -20:  6.147562e-09
1 / series(20): 2.061154e-09
math.exp(-20):  2.061154e-09`,
          tryThis: [
            'Try x = −30. How wrong is the series now, and does the 1 ÷ e^30 trick still work?',
            'Real libraries also shrink x first: eˣ = (e^(x/2))². Write a version that halves x until |x| < 1, sums the series, then squares back up.',
            'Print the first 25 terms for x = −20 to see them grow and alternate before they shrink.'
          ]
        },
        {
          title: 'Why a numerical derivative has a sweet spot',
          explain: [
            'Taylor gives f(x + h) = f(x) + hf′(x) + h²f″(x)/2 + …, so the **forward difference** (f(x + h) − f(x)) ÷ h equals f′(x) + hf″(x)/2 + …: its error is about h × f″/2.',
            'In the **central difference** (f(x + h) − f(x − h)) ÷ (2h) the even terms cancel, leaving f′(x) + h²f‴(x)/6 + …: its error is about h² × f‴/6, far smaller.',
            'For f(x) = 1/x at x = 1, f″ = 2 and f‴ = −6, so Taylor predicts errors of almost exactly h and h². The first rows of the table match.',
            'For tiny h the errors grow again: f(x + h) and f(x) agree in nearly all their digits, so subtracting them leaves mostly rounding error, which dividing by h then magnifies. The best h balances the two.'
          ],
          code: `import numpy as np
from bedrock import plot, show

def f(x):
    return 1 / x      # f'(1) = -1, f''(1) = 2, f'''(1) = -6

x, exact = 1.0, -1.0
hs = np.array([10.0 ** -k for k in range(1, 13)])
fwd = (f(x + hs) - f(x)) / hs
ctr = (f(x + hs) - f(x - hs)) / (2 * hs)
e_fwd, e_ctr = np.abs(fwd - exact), np.abs(ctr - exact)

print('      h   forward   central')
for h, a, b in zip(hs, e_fwd, e_ctr):
    print(f'{h:7.0e}{a:10.1e}{b:10.1e}')
best = hs[np.argmin(e_fwd)], hs[np.argmin(e_ctr)]
print(f'best h: forward {best[0]:.0e}, central {best[1]:.0e}')

plot(np.log10(hs), np.log10(e_fwd), label='forward: error ≈ h')
plot(np.log10(hs), np.log10(e_ctr), label='central: error ≈ h²')
show(title='Error in a numerical derivative of 1/x at x = 1',
     xlabel='log10 h', ylabel='log10 error')`,
          output: `      h   forward   central
  1e-01   9.1e-02   1.0e-02
  1e-02   9.9e-03   1.0e-04
  1e-03   1.0e-03   1.0e-06
  1e-04   1.0e-04   1.0e-08
  1e-05   1.0e-05   1.0e-10
  1e-06   1.0e-06   2.7e-11
  1e-07   9.9e-08   5.8e-10
  1e-08   1.7e-08   5.3e-10
  1e-09   8.3e-08   8.3e-08
  1e-10   8.3e-08   8.3e-08
  1e-11   8.3e-08   8.3e-08
  1e-12   8.9e-05   8.9e-05
best h: forward 1e-08, central 1e-06`,
          tryThis: [
            'Change `f` to `x**3` with exact = 3 at x = 1. Taylor now predicts errors of about 3h and h²: check the table agrees.',
            'Add a column for the predicted errors h × |f″|/2 and h² × |f‴|/6 to see where Taylor stops describing the error.',
            'Try the “five-point” formula (−f(x + 2h) + 8f(x + h) − 8f(x − h) + f(x − 2h)) ÷ (12h). How fast does its error fall?'
          ]
        }
      ]
    }
  },
  partial: {
    lectures: [
      {
        title: 'Lecture 1: One input at a time',
        summary: 'Find partial derivatives by holding every other input fixed, and say what each one means in context.',
        blocks: [
          { t: 'p', text: 'Real quantities rarely depend on just one thing. The volume of a can depends on its radius and its height; the pressure of a gas on its temperature and its volume; a crop’s yield on water and sunlight. Ordinary **differentiation** answers “how fast does y change as x changes?” for one input. With several inputs we ask the same question one input at a time: how fast does f change as x changes **while everything else is held still**?' },
          { t: 'p', text: 'That is the **partial derivative**: `∂f/∂x = lim (f(x + h, y) − f(x, y)) ÷ h` as h → 0. Only x moves; y is the same in both terms. So in practice you pretend every other letter is a fixed number, say y = 5, and differentiate as usual. The curly ∂ (say “partial”) is a reminder that other inputs exist and are being held fixed. Many books also write fₓ for ∂f/∂x.' },
          { t: 'example', title: 'Which matters more for a can: wider or taller?', question: 'A cylinder has volume V = πr²h. Find ∂V/∂r and ∂V/∂h, evaluate them at r = 3 cm, h = 10 cm, and say what they mean.', steps: [
            '∂V/∂r: hold h fixed. Then πh is just a constant factor and r² differentiates to 2r, so ∂V/∂r = 2πrh.',
            '∂V/∂h: hold r fixed. Then πr² is a constant factor and h differentiates to 1, so ∂V/∂h = πr².',
            'At r = 3, h = 10: ∂V/∂r = 2π × 3 × 10 = 60π ≈ 188.5 cm³ per cm, and ∂V/∂h = 9π ≈ 28.3 cm³ per cm.',
            'Meaning: widening the radius by 1 mm adds about 188.5 × 0.1 ≈ 18.8 cm³, but making it 1 mm taller adds only about 2.8 cm³.'
          ], answer: '∂V/∂r = 2πrh ≈ 188.5 cm³/cm and ∂V/∂h = πr² ≈ 28.3 cm³/cm: here the volume is about 6.7 times as sensitive to the radius' },
          { t: 'note', text: 'Three rules catch almost every slip. Hold the others fixed: when finding ∂f/∂x, do not differentiate y. Keep constant factors: ∂/∂x of x²y is 2xy, not 2x, because the y stays as a multiplier. Drop what does not move: a term with only y in it, like 3y², has ∂/∂x equal to 0.' },
          { t: 'p', text: 'Each partial derivative is a rate with its own units: cm³ per cm of radius, pascals per kelvin, tonnes of crop per millimetre of rain. Comparing them tells you which input the output is most sensitive to **right now**. “Right now” matters: ∂V/∂r = 2πrh itself depends on both r and h, so the sensitivities change as the shape changes. For a flat, wide can the balance is different again.' },
          { t: 'check', q: 'For f(x, y) = 5x³y² − 2y + 7x, find ∂f/∂x and ∂f/∂y, and their values at (1, 2).', a: '∂f/∂x = 15x²y² + 7 (the −2y term gives 0) and ∂f/∂y = 10x³y − 2 (the 7x term gives 0). At (1, 2): ∂f/∂x = 15 × 1 × 4 + 7 = 67 and ∂f/∂y = 10 × 1 × 2 − 2 = 18.' }
        ]
      },
      {
        title: 'Lecture 2: Slices, contours and the gradient',
        summary: 'Picture f(x, y) as a surface, read partial derivatives as slopes of slices, and use the gradient to find the steepest direction and the slope in any direction.',
        blocks: [
          { t: 'p', text: 'Think of f(x, y) as the height of a landscape above a flat map. **Contour lines** on the map join points of equal height, just as on a walking map. The picture shows contours of f = x² + 2y², a bowl. The ellipses are squashed in the y-direction because the 2y² term makes f grow faster that way, so you reach each height after a shorter distance.' },
          { t: 'visual', v: { kind: 'graph', plot: 'contour' } },
          { t: 'p', text: 'The dashed line is a **slice** along y = 1. On it f = x² + 2, an ordinary parabola, and its slope 2x is exactly ∂f/∂x. In the same way, slicing at fixed x and walking in the y-direction gives a curve whose slope is ∂f/∂y. But on a real hillside you can walk in any direction, not just east or north.' },
          { t: 'p', text: 'Collect the partials into the **gradient** vector `∇f = (∂f/∂x, ∂f/∂y)`. A short step of length s in the direction of a unit vector u = (u₁, u₂) changes x by su₁ and y by su₂, and each change contributes its own rate. So the slope in direction u is `(∂f/∂x)u₁ + (∂f/∂y)u₂ = ∇f · u`, the dot product of the gradient with u.' },
          { t: 'p', text: 'A dot product is largest when the two vectors point the same way, so the slope is steepest when you walk along ∇f, and that steepest slope equals |∇f|. It is zero when u is at right angles to ∇f: walking along a contour keeps your height the same. So **the gradient points straight uphill, at right angles to the contours**.' },
          { t: 'example', title: 'Walking on the bowl', question: 'For f = x² + 2y² at the point (2, 1), find the gradient, the steepest slope and its direction, the slope towards the direction (3, 4), and a direction along the contour.', steps: [
            '∂f/∂x = 2x = 4 and ∂f/∂y = 4y = 4, so ∇f = (4, 4).',
            'Steepest slope: |∇f| = √(16 + 16) = √32 ≈ 5.66, uphill along (1, 1), at 45° to the x-axis.',
            'Towards (3, 4): its unit vector is (0.6, 0.8), so the slope is 4 × 0.6 + 4 × 0.8 = 5.6, nearly as steep.',
            'Along the contour: any direction at right angles to (4, 4), such as (1, −1)/√2. Check: (4 × 1 + 4 × (−1)) ÷ √2 = 0, so it is level.'
          ], answer: '∇f = (4, 4); steepest slope √32 ≈ 5.66 along (1, 1); slope 5.6 towards (3, 4); level along (1, −1)' },
          { t: 'note', text: 'The gradient lives on the flat map, not on the surface: it tells you which way to step and how steep that step is. Repeatedly stepping along −∇f, called **gradient descent**, is how many engineering optimisers and machine-learning models find a lowest point.' },
          { t: 'check', q: 'On the slice y = 1 in the picture, f = x² + 2. At x = −3, is f rising or falling as x increases, and how fast?', a: '∂f/∂x = 2x = −6, so f is falling at 6 units per unit of x: walking east from x = −3 takes you down towards the bottom of the bowl.' }
        ]
      },
      {
        title: 'Lecture 3: Small changes, errors and the chain rule',
        summary: 'Estimate the change in f when several inputs change at once, propagate measurement errors, and differentiate along a moving path.',
        blocks: [
          { t: 'p', text: 'Zoom in on a smooth surface and it looks like a flat, tilted plane, the **tangent plane**. On that plane each input contributes its own slope times its own change, so for small changes `Δf ≈ (∂f/∂x)Δx + (∂f/∂y)Δy`. This is the linear approximation from Taylor series, now with two inputs, and its error shrinks like the square of the step.' },
          { t: 'p', text: 'Its most common use is in experiments. If each measured input has a small uncertainty, the partial derivatives tell you how much uncertainty reaches the answer, and which measurement deserves the most care.' },
          { t: 'example', title: 'Measuring g with a pendulum', question: 'A student finds g = 4π²L ÷ T² from a pendulum with L = 1.000 ± 0.002 m and period T = 2.006 ± 0.005 s. Find g and its worst-case uncertainty.', steps: [
            'g = 4π² × 1.000 ÷ 2.006² = 39.478 ÷ 4.0240 = 9.811 m/s².',
            '∂g/∂L = 4π² ÷ T² = 9.811 s⁻², and ∂g/∂T = −8π²L ÷ T³ = −9.781 m/s² per second.',
            'Worst case, with both errors pushing the same way: |Δg| ≈ 9.811 × 0.002 + 9.781 × 0.005 = 0.0196 + 0.0489 = 0.069 m/s².',
            'Timing dominates. In relative terms Δg/g ≈ ΔL/L + 2ΔT/T = 0.2% + 2 × 0.25% = 0.7%: the T error counts twice because T is squared.'
          ], answer: 'g = 9.81 ± 0.07 m/s²; improve the timing first, for example by timing 20 swings instead of one' },
          { t: 'p', text: 'Independent random errors rarely all push the same way, so labs usually combine them **in quadrature**: `(Δg)² ≈ (∂g/∂L × ΔL)² + (∂g/∂T × ΔT)²`. Here that gives √(0.0196² + 0.0489²) ≈ 0.053 m/s². Either way, the partial derivatives show where the uncertainty comes from.' },
          { t: 'note', text: 'For a product of powers f = xⁿyᵐ the rule is simple: relative errors add, each multiplied by its power, so Δf/f ≈ nΔx/x + mΔy/y. Squaring a quantity doubles its percentage error.' },
          { t: 'p', text: 'Divide the small-change formula by a time step Δt and let it shrink, and you get the **chain rule** for a moving point: `df/dt = (∂f/∂x)(dx/dt) + (∂f/∂y)(dy/dt)`. It adds up every route by which time changes f.' },
          { t: 'check', q: 'A cylinder with r = 3 cm and h = 10 cm is warming, so r grows at 0.01 cm/s and h at 0.02 cm/s. Using ∂V/∂r = 2πrh and ∂V/∂h = πr² from Lecture 1, how fast is the volume growing?', a: 'dV/dt = 60π × 0.01 + 9π × 0.02 = 0.6π + 0.18π = 0.78π ≈ 2.45 cm³/s. The radius route contributes over three times as much as the height route.' }
        ]
      },
      {
        title: 'Lecture 4: Second derivatives and finding the best point',
        summary: 'Take second and mixed partial derivatives, find the stationary points of f(x, y), classify them as maxima, minima or saddles, and see where the idea leads next.',
        blocks: [
          { t: 'p', text: 'Partial derivatives can be differentiated again. `∂²f/∂x²` measures how the x-slope bends as x changes, `∂²f/∂y²` does the same for y, and the **mixed partial** `∂²f/∂x∂y`, which is ∂/∂x of ∂f/∂y, measures how the y-slope changes as you move in x. For smooth functions the order does not matter. For f = x³y²: ∂f/∂x = 3x²y², whose y-derivative is 6x²y; and ∂f/∂y = 2x³y, whose x-derivative is 6x²y too.' },
          { t: 'p', text: 'At the top of a hill or the bottom of a bowl, every slice is flat, so `∂f/∂x = 0` and `∂f/∂y = 0` at once: two simultaneous equations to solve. Flat is not enough, though. A **saddle**, shaped like a mountain pass, is flat at its centre but rises one way and falls the other: f = x² − y² at the origin is the standard example.' },
          { t: 'p', text: 'To classify a flat point, write A = ∂²f/∂x², B = ∂²f/∂x∂y and C = ∂²f/∂y² there, and work out `D = AC − B²`. If D > 0 and A > 0 it is a minimum; if D > 0 and A < 0 a maximum; if D < 0 a saddle; if D = 0 the test cannot tell. The reason is Taylor again: for a small step (h, k) from the point, f changes by about ½(Ah² + 2Bhk + Ck²). Completing the square shows this keeps one sign in every direction exactly when D > 0, just as a quadratic with a negative discriminant never crosses zero.' },
          { t: 'example', title: 'Find and classify', question: 'Find and classify the stationary point of f(x, y) = x² + xy + y² − 3x.', steps: [
            '∂f/∂x = 2x + y − 3 and ∂f/∂y = x + 2y.',
            'Set both to 0. The second gives x = −2y. Substitute into the first: −4y + y − 3 = 0, so y = −1 and x = 2.',
            'A = ∂²f/∂x² = 2, B = ∂²f/∂x∂y = 1 and C = ∂²f/∂y² = 2, so D = 2 × 2 − 1² = 3 > 0, and A > 0.',
            'So it is a minimum, with value f(2, −1) = 4 − 2 + 1 − 6 = −3.'
          ], answer: 'A minimum at (2, −1), where f = −3' },
          { t: 'note', text: 'Setting the partial derivatives to zero only finds candidates. Always classify them: a saddle point passes the first test perfectly.' },
          { t: 'p', text: 'Two big ideas grow from here. When inputs are limited, by a fixed number of hours or a fixed amount of material, the best point usually sits on the limit rather than at a flat point; **constrained optimisation** handles that by lining up gradients. And the laws of physics are written in partial derivatives: the heat equation `∂u/∂t = α ∂²u/∂x²` and the wave equation `∂²u/∂t² = c² ∂²u/∂x²` describe how temperature and vibrations change in both space and time.' },
          { t: 'check', q: 'f(x, y) = xy has ∂f/∂x = y and ∂f/∂y = x, both 0 at the origin. Is the origin a maximum, a minimum or a saddle?', a: 'A = 0, B = 1 and C = 0, so D = 0 × 0 − 1² = −1 < 0: a saddle. Indeed f > 0 where x and y have the same sign and f < 0 where they differ.' }
        ]
      }
    ],
    scenarios: [
      {
        title: 'More hands or more machine time?',
        field: 'economics',
        setup: 'A furniture workshop’s weekly output of chairs is modelled by the Cobb–Douglas production function Q = L^0.6 K^0.4, where L is labour hours and K is machine hours. This week it uses L = 400 and K = 100. Next week it can add 10 more hours of just one kind. Which adds more chairs, and does the answer stay the same as that input keeps growing?',
        steps: [
          'Output now: Q = 400^0.6 × 100^0.4 = 36.41 × 6.310 = 229.7 chairs.',
          '∂Q/∂L, holding K fixed: 0.6L^(−0.4)K^0.4 = 0.6Q ÷ L = 0.6 × 229.7 ÷ 400 = 0.345 chairs per labour hour. Economists call this the **marginal product** of labour.',
          '∂Q/∂K, holding L fixed: 0.4Q ÷ K = 0.4 × 229.7 ÷ 100 = 0.919 chairs per machine hour.',
          'Ten more labour hours: ΔQ ≈ 0.345 × 10 = 3.4 chairs (exactly 3.43). Ten more machine hours: ΔQ ≈ 0.919 × 10 = 9.2 chairs (exactly 8.93).',
          'Diminishing returns: ∂²Q/∂L² = 0.6 × (−0.4) × Q ÷ L² = −0.24 × 229.7 ÷ 160 000 = −0.00034, so each extra labour hour adds a little less than the one before. At L = 800, with K still 100, ∂Q/∂L has fallen to 0.261.',
          'Check with Euler’s theorem: L × ∂Q/∂L + K × ∂Q/∂K = 400 × 0.3446 + 100 × 0.9190 = 137.8 + 91.9 = 229.7 = Q. This works because the powers 0.6 and 0.4 add to 1.'
        ],
        result: 'Ten machine hours add about 9 chairs and ten labour hours about 3.4, so at this mix one machine hour is worth about 2.7 labour hours. That ratio is (0.4 ÷ 0.6) × (L ÷ K), so it shrinks as machine time grows: the advantage does not last for ever.',
        insight: 'Each partial derivative holds the other input fixed, which is exactly a planner’s question: “one more of this, with everything else as it is”. Dropping the constant factor K^0.4 and writing just 0.6L^(−0.4) would give 0.6 × 400^(−0.4) = 0.055 chairs per hour, more than six times too small.'
      },
      {
        title: 'Warming a gas against a moving piston',
        field: 'physics',
        setup: 'A cylinder with a free piston holds 1.00 mol of air at 293 K (20 °C) in 24.0 litres (0.0240 m³). Treat it as an ideal gas, P = nRT ÷ V, with R = 8.314 J/(mol K). The gas is warmed by 5 K while the piston slides out, adding 0.3 litres. Estimate the change in pressure.',
        steps: [
          'Pressure now: P = 1.00 × 8.314 × 293 ÷ 0.0240 = 101 500 Pa, about atmospheric pressure.',
          '∂P/∂T, holding V fixed: nR ÷ V = 8.314 ÷ 0.0240 = 346 Pa per kelvin.',
          '∂P/∂V, holding T fixed: −nRT ÷ V² = −2436 ÷ 0.000576 = −4.23 × 10⁶ Pa per m³, which is −4230 Pa per litre.',
          'Combine the two effects: ΔP ≈ 346 × 5 + (−4.23 × 10⁶) × 0.0003 = 1732 − 1269 = +463 Pa.',
          'Exact check: P = 8.314 × 298 ÷ 0.0243 = 101 958 Pa, a rise of 458 Pa. The estimate is about 1% out, because the changes are small but not tiny.',
          'A surprise: at constant pressure ∂V/∂T = nR ÷ P = 8.19 × 10⁻⁵ m³ per K, and at constant volume ∂T/∂P = V ÷ (nR) = 0.00289 K per Pa. Multiply the three partials: (−4.23 × 10⁶) × (8.19 × 10⁻⁵) × 0.00289 = −1.00, not +1.'
        ],
        result: 'The pressure rises by about 460 Pa, or 0.45%: warming pushes it up by about 1730 Pa while the expansion pulls it down by about 1270 Pa.',
        insight: 'Each partial derivative answers a question with something held fixed, and the answer depends on what is held. That is why (∂P/∂V)(∂V/∂T)(∂T/∂P) = −1: partial derivatives cannot be cancelled like fractions, because each one holds a different variable still. Thermodynamics is full of such relations, and keeping track of what is held fixed is half the battle.'
      },
      {
        title: 'Which tolerance matters for a bending beam?',
        field: 'engineering',
        setup: 'A steel cantilever 2.0 m long sticks out from a wall and carries a 1000 N load at its tip. Its cross-section is a solid rectangle b = 50 mm wide and h = 100 mm deep, and steel has E = 200 GPa. The tip deflection is δ = FL³ ÷ (3EI) with I = bh³ ÷ 12. The fabricator quotes tolerances of ±1 mm on b and h and ±5 mm on L. Which matters most?',
        steps: [
          'I = 0.05 × 0.1³ ÷ 12 = 4.17 × 10⁻⁶ m⁴, so δ = 1000 × 2.0³ ÷ (3 × 200 × 10⁹ × 4.17 × 10⁻⁶) = 8000 ÷ 2 500 000 = 0.0032 m = 3.2 mm.',
          'Substituting for I gives δ = 4FL³ ÷ (Ebh³), a product of powers. So ∂δ/∂L = 3δ ÷ L, ∂δ/∂b = −δ ÷ b and ∂δ/∂h = −3δ ÷ h.',
          'In numbers: ∂δ/∂L = 3 × 3.2 ÷ 2000 = 0.0048 mm per mm, ∂δ/∂b = −3.2 ÷ 50 = −0.064 mm per mm, and ∂δ/∂h = −3 × 3.2 ÷ 100 = −0.096 mm per mm.',
          'Multiply each by its tolerance: L contributes 0.0048 × 5 = 0.024 mm, b contributes 0.064 × 1 = 0.064 mm, and h contributes 0.096 × 1 = 0.096 mm.',
          'Worst case, all at once: Δδ ≈ 0.024 + 0.064 + 0.096 = 0.184 mm, which is 5.75% of 3.2 mm. In relative terms that is 3 × 0.25% + 2% + 3 × 1% = 5.75%.',
          'Direct check: with h = 98 mm, δ = 3.40 mm, which is 6.2% more than 3.2 mm. The linear estimate, 3 × 2% = 6%, is close.'
        ],
        result: 'The tip deflects 3.2 ± 0.18 mm. The depth h causes more than half of the uncertainty, even though L is twenty times longer.',
        insight: 'Partial derivatives turn a design formula into a tolerance plan: each input’s share of the uncertainty is its partial derivative times its possible error. The cube on h, and its larger percentage tolerance, make depth the dimension to control tightly. A 1 mm error in length changes the deflection 20 times less than a 1 mm error in depth.'
      },
      {
        title: 'How much colder does the wind make it feel?',
        field: 'everyday',
        setup: 'The standard wind chill index estimates how cold it feels on bare skin: W = 13.12 + 0.6215T − 11.37V^0.16 + 0.3965TV^0.16, with air temperature T in °C and wind speed V in km/h (it is meant for T ≤ 10 °C and V above about 5 km/h). Today it is 0 °C with a 30 km/h wind. Tomorrow’s forecast is −2 °C and 40 km/h. How cold will that feel, and which change matters more?',
        steps: [
          'Today: V^0.16 = 30^0.16 = 1.7232, so W = 13.12 + 0 − 11.37 × 1.7232 + 0 = 13.12 − 19.59 = −6.47 °C.',
          '∂W/∂T, holding V fixed: 0.6215 + 0.3965V^0.16 = 0.6215 + 0.3965 × 1.7232 = 1.305. Each degree colder air feels 1.3 degrees colder.',
          '∂W/∂V, holding T fixed: 0.16V^(−0.84) × (−11.37 + 0.3965T). At T = 0 and V = 30 that is 0.16 × 0.05744 × (−11.37) = −0.104 °C per km/h.',
          'Tomorrow: ΔT = −2 and ΔV = +10, so ΔW ≈ 1.305 × (−2) + (−0.104) × 10 = −2.61 − 1.04 = −3.65 °C, giving W ≈ −6.47 − 3.65 = −10.1 °C.',
          'Direct check: putting T = −2 and V = 40 into the formula gives −10.07 °C, so the estimate is within 0.06 °C.',
          'The wind’s effect depends on where you start. At V = 5 km/h, ∂W/∂V = 0.16 × 5^(−0.84) × (−11.37) = −0.47 °C per km/h, over four times as strong as at 30 km/h.'
        ],
        result: 'Tomorrow will feel like about −10 °C. The 2 °C drop in air temperature accounts for about 2.6 °C of the change, and the extra 10 km/h of wind for about 1 °C.',
        insight: 'Partial derivatives split a combined change into its causes, and ΔW ≈ (∂W/∂T)ΔT + (∂W/∂V)ΔV adds them back up. They also vary from place to place: the first few km/h of breeze chill you the most, which is why even a light wind makes a cold day feel much colder.'
      }
    ],
    python: {
      intro: 'numpy turns partial derivatives into tools you can run. These examples estimate partial derivatives numerically by nudging one input at a time, walk downhill using the gradient (the idea behind many optimisers in engineering and machine learning), and test the error formula from Lecture 3 against 100 000 simulated experiments.',
      examples: [
        {
          title: 'Partial derivatives by nudging one input',
          explain: [
            '`partials` uses central differences: to get ∂f/∂x it nudges x up and down by `h` and leaves `y` alone, which is exactly what “hold y fixed” means. Then it does the same for y.',
            'For f = x³y² + 4xy − y at (1, 2) the exact answers are 3x²y² + 4y = 20 and 2x³y + 4x − 1 = 7, and the numerical ones agree to 6 decimal places.',
            '`np.linalg.norm(grad)` is the length of the gradient, the steepest slope, and `np.arctan2` gives the uphill direction as an angle.',
            'The last loop compares a real change in f with the tangent-plane estimate (∂f/∂x)Δx + (∂f/∂y)Δy. Each time the step is 10 times smaller, the gap is about 100 times smaller.'
          ],
          code: `import numpy as np

def f(x, y):
    return x**3 * y**2 + 4 * x * y - y

def partials(f, x, y, h=1e-5):
    fx = (f(x + h, y) - f(x - h, y)) / (2 * h)   # y held fixed
    fy = (f(x, y + h) - f(x, y - h)) / (2 * h)   # x held fixed
    return fx, fy

x, y = 1.0, 2.0
fx, fy = partials(f, x, y)
print(f'numerical: df/dx = {fx:.6f}, df/dy = {fy:.6f}')
print(f'exact:     df/dx = {3*x**2*y**2 + 4*y:.6f}, '
      f'df/dy = {2*x**3*y + 4*x - 1:.6f}')

grad = np.array([fx, fy])
size = np.linalg.norm(grad)
angle = np.degrees(np.arctan2(grad[1], grad[0]))
print(f'steepest slope {size:.3f}, uphill at {angle:.1f} degrees '
      'from the x-axis')

h = 1e-4
fxy = (f(x + h, y + h) - f(x + h, y - h)
       - f(x - h, y + h) + f(x - h, y - h)) / (4 * h * h)
print(f'mixed partial d2f/dxdy = {fxy:.4f} (exact {6*x**2*y + 4:.4f})')

for d in [0.1, 0.01, 0.001]:
    actual = f(x + d, y + d) - f(x, y)
    print(f'step ({d}, {d}): actual change {actual:.6f}, '
          f'estimate {fx*d + fy*d:.6f}')`,
          output: `numerical: df/dx = 20.000000, df/dy = 7.000000
exact:     df/dx = 20.000000, df/dy = 7.000000
steepest slope 21.190, uphill at 19.3 degrees from the x-axis
mixed partial d2f/dxdy = 16.0000 (exact 16.0000)
step (0.1, 0.1): actual change 3.009710, estimate 2.700000
step (0.01, 0.01): actual change 0.272919, estimate 0.270000
step (0.001, 0.001): actual change 0.027029, estimate 0.027000`,
          tryThis: [
            'Change `f` to the cylinder volume `np.pi * x**2 * y` and check ∂V/∂r ≈ 188.5 and ∂V/∂h ≈ 28.3 at (3, 10).',
            'Make `h` in `partials` much smaller, say `1e-12`. What happens to the accuracy, and why? (Look back at the numerical derivative example for Taylor series.)',
            'Work out the slope in the direction (3, 4)/5 with `grad @ np.array([0.6, 0.8])` and check it against a direct nudge of f.'
          ]
        },
        {
          title: 'Gradient descent: walking downhill',
          explain: [
            '`grad(p)` returns the vector of partial derivatives (2x + y − 3, x + 2y). At a minimum both are zero, which Lecture 4 solved by hand to get (2, −1).',
            'Each step moves a distance proportional to the slope, straight downhill: `p = p - rate * grad(p)`. Steep ground gives big steps and gentle ground small ones, so the walk slows down as it arrives.',
            'The size of the gradient falls by roughly the same factor every step. That steady shrinking is called **linear convergence**: here about one extra correct digit every 6 or 7 steps.',
            'The chart draws the path on the (x, y) map, so you can see it cut across the contours rather than heading straight for the minimum.'
          ],
          code: `import numpy as np
from bedrock import plot, scatter, show

def f(p):
    x, y = p
    return x**2 + x*y + y**2 - 3*x

def grad(p):
    x, y = p
    return np.array([2*x + y - 3, x + 2*y])   # (df/dx, df/dy)

p = np.array([-2.0, -3.0])    # starting point
rate = 0.3                    # step size
path = [p.copy()]
for step in range(1, 31):
    p = p - rate * grad(p)    # walk straight downhill
    path.append(p.copy())
    if step in (1, 2, 5, 10, 20, 30):
        print(f'step {step:2}: x = {p[0]:7.4f}, y = {p[1]:7.4f}, '
              f'f = {f(p):8.5f}, |grad| = {np.linalg.norm(grad(p)):.1e}')

path = np.array(path)
plot(path[:, 0], path[:, 1], label='gradient descent path')
scatter([2], [-1], label='minimum (2, -1)')
show(title='Walking downhill on f = x² + xy + y² − 3x',
     xlabel='x', ylabel='y')`,
          output: `step  1: x =  1.0000, y = -0.6000, f = -2.24000, |grad| = 1.6e+00
step  2: x =  1.4800, y = -0.5400, f = -2.75720, |grad| = 7.0e-01
step  5: x =  1.8319, y = -0.8320, f = -2.97175, |grad| = 2.4e-01
step 10: x =  1.9718, y = -0.9718, f = -2.99920, |grad| = 4.0e-02
step 20: x =  1.9992, y = -0.9992, f = -3.00000, |grad| = 1.1e-03
step 30: x =  2.0000, y = -1.0000, f = -3.00000, |grad| = 3.2e-05`,
          tryThis: [
            'Try `rate = 0.6` and then `rate = 0.7`. One converges and one flies off: find roughly where the change happens.',
            'Start from `[-2.0, 3.0]`. Why does the path become a perfectly straight line? (Hint: check x + y along the way.)',
            'Change `f` and `grad` to f = x² − y², a saddle. What does gradient descent do there?'
          ]
        },
        {
          title: 'Error propagation: partial derivatives versus simulation',
          explain: [
            '`gL` and `gT` are the partial derivatives ∂g/∂L = 4π²/T² and ∂g/∂T = −8π²L/T³ at the measured values. Combining their contributions in quadrature gives the predicted spread in g.',
            '`rng.normal(L0, dL, 100_000)` invents 100 000 lengths, each with a random error of typical size 0.002 m, and the same for the periods. Every pair is one imaginary repeat of the experiment.',
            '`gs.std()` measures how much the simulated values of g spread out. It matches the partial-derivative prediction, because the errors are small enough for the tangent-plane approximation to hold.',
            'The share of the spread from timing shows which measurement to improve. `np.histogram` counts how many results land in each band, and `bar` draws them.'
          ],
          code: `import numpy as np
from bedrock import bar, show

rng = np.random.default_rng(1)
L0, dL = 1.000, 0.002      # length (m) and its uncertainty
T0, dT = 2.006, 0.005      # period (s) and its uncertainty

def g(L, T):
    return 4 * np.pi**2 * L / T**2

# Partial derivatives at the measured values
gL = 4 * np.pi**2 / T0**2             # dg/dL
gT = -8 * np.pi**2 * L0 / T0**3       # dg/dT
spread = np.sqrt((gL * dL)**2 + (gT * dT)**2)
print(f'g = {g(L0, T0):.4f} m/s²')
print(f'from partials: ± {spread:.4f} m/s²')

# Monte Carlo: repeat the experiment 100 000 times with random errors
Ls = rng.normal(L0, dL, 100_000)
Ts = rng.normal(T0, dT, 100_000)
gs = g(Ls, Ts)
print(f'simulation:    ± {gs.std():.4f} m/s² (mean {gs.mean():.4f})')
print(f'share of the spread from timing: '
      f'{(gT*dT)**2 / spread**2:.0%}')

counts, edges = np.histogram(gs, bins=12)
mids = [f'{(a + b) / 2:.2f}' for a, b in zip(edges[:-1], edges[1:])]
bar(mids, counts, label='simulated experiments')
show(title='Spread of g from 100 000 simulated experiments',
     xlabel='g (m/s²)', ylabel='count')`,
          output: `g = 9.8107 m/s²
from partials: ± 0.0527 m/s²
simulation:    ± 0.0527 m/s² (mean 9.8108)
share of the spread from timing: 86%`,
          tryThis: [
            'Time 20 swings instead of one, so `dT` becomes `0.005 / 20`. How much smaller is the spread now, and which measurement dominates?',
            'Make the errors large, say `dT = 0.2`. Do the simulation and the partial-derivative formula still agree? Why not?',
            'Print the worst-case estimate `abs(gL) * dL + abs(gT) * dT` and compare it with the spread from the simulation.'
          ]
        }
      ]
    }
  },
  shm: {
    lectures: [
      {
        title: 'Lecture 1: From Hooke’s law to x″ = −ω²x',
        summary: 'Turn a restoring force into the equation x″ = −ω²x, explain why its solutions must oscillate, and find ω, the period and the frequency.',
        blocks: [
          { t: 'p', text: 'Picture a mass on a spring, sliding on a frictionless table. **Hooke’s law** says the spring pulls with force F = −kx, where x is the displacement from rest and k is the **stiffness** in newtons per metre. The minus sign is the whole story: the force always points back towards rest, in proportion to how far you have pulled.' },
          { t: 'p', text: 'Newton’s second law says F = ma, and acceleration is the second derivative of position, x″. So mx″ = −kx, or `x″ = −ω²x` with `ω² = k ÷ m`. This is a **second-order** differential equation, because the highest derivative is the second. Compare first-order cooling, x′ = −kx, which only ever slides steadily towards zero.' },
          { t: 'p', text: 'Why must the second-order one oscillate? Pull the mass out and let go. The spring speeds it up towards the middle. At the middle the force is zero, but the mass is moving at its fastest, so it overshoots. Now the force points backwards, slows it, stops it on the far side and pulls it back. Inertia, which lives in the x″, makes it overshoot, and energy sloshes between the spring (½kx²) and the motion (½mv²).' },
          { t: 'p', text: 'Which functions come back as minus themselves, times ω², when differentiated twice? cos(ωt) → −ω sin(ωt) → −ω² cos(ωt) ✓, and sin(ωt) works too. ω, in radians per second, is the **angular frequency**. One cycle passes when ωt grows by 2π, so the **period** is `T = 2π ÷ ω` and the frequency is f = 1 ÷ T = ω ÷ 2π in hertz.' },
          { t: 'example', title: 'A bouncing mass', question: 'A 0.20 kg mass hangs on a spring of stiffness 80 N/m. Find ω, the period and the frequency. What happens if the mass is made four times heavier?', steps: [
            'ω² = k ÷ m = 80 ÷ 0.20 = 400, so ω = √400 = 20 rad/s.',
            'Period: T = 2π ÷ 20 = 0.314 s. Frequency: f = 1 ÷ 0.314 = 3.18 Hz.',
            'Four times the mass, 0.80 kg: ω² = 80 ÷ 0.80 = 100, so ω = 10 rad/s and T = 0.628 s.'
          ], answer: 'ω = 20 rad/s, T ≈ 0.31 s, f ≈ 3.2 Hz; four times the mass halves ω and doubles the period' },
          { t: 'note', text: 'Two traps. First, ω = √(k ÷ m), not k ÷ m: a spring four times stiffer is only twice as fast. Second, heavier means slower, not faster: more mass is harder to get moving, so ω falls as m grows.' },
          { t: 'p', text: 'A pendulum fits the same pattern once you use the Taylor approximation sin θ ≈ θ for small swings: θ″ = −(g ÷ L)θ, so ω = √(g ÷ L). The mass cancels, because gravity’s pull and the bob’s inertia both grow in proportion to it: a 1 m pendulum has T = 2π√(1 ÷ 9.81) = 2.01 s, whatever hangs on it.' },
          { t: 'check', q: 'A spring stretches by 5.0 cm when a 0.30 kg mass hangs from it at rest. What is the period of its bounce? Take g = 9.81 m/s².', a: 'At rest the spring holds the weight: k × 0.05 = 0.30 × 9.81, so k = 58.86 N/m. Then ω = √(58.86 ÷ 0.30) = √196.2 = 14.0 rad/s and T = 2π ÷ 14.0 = 0.449 s. Neatly, ω² = g ÷ (stretch), so the mass did not matter.' }
        ]
      },
      {
        title: 'Lecture 2: Fitting the start: amplitude, phase and energy',
        summary: 'Use the starting position and velocity to fix the constants in x = A cos ωt + B sin ωt, rewrite it as one wave R cos(ωt − φ), and check the answer with energy.',
        blocks: [
          { t: 'p', text: 'The **general solution** of x″ = −ω²x is `x = A cos ωt + B sin ωt`. It has two constants because the equation is second-order: you need two facts to fix the motion, normally the starting position and the starting velocity. (A first-order equation needed only one.)' },
          { t: 'p', text: 'At t = 0, cos 0 = 1 and sin 0 = 0, so x(0) = A. Differentiating, x′ = −Aω sin ωt + Bω cos ωt, so x′(0) = Bω and B = v₀ ÷ ω. The starting position sets the cosine part and the starting velocity sets the sine part.' },
          { t: 'p', text: 'A cosine plus a sine with the same ω is a single shifted cosine: `A cos ωt + B sin ωt = R cos(ωt − φ)`, where `R = √(A² + B²)` is the **amplitude** and φ is the **phase**, with cos φ = A ÷ R and sin φ = B ÷ R. To see why, expand R cos(ωt − φ) = R cos φ cos ωt + R sin φ sin ωt. Finding R and φ is the same as writing the point (A, B) in polar form, just as with a complex number.' },
          { t: 'example', title: 'Starting with a push', question: 'The 0.20 kg mass on the 80 N/m spring (ω = 20 rad/s) starts 0.03 m from rest, moving outwards at 0.8 m/s. Find x(t), the amplitude, the phase, the top speed and the largest acceleration.', steps: [
            'A = x(0) = 0.03 m and B = v₀ ÷ ω = 0.8 ÷ 20 = 0.04 m.',
            'R = √(0.03² + 0.04²) = √0.0025 = 0.05 m. Both A and B are positive, so φ is in the first quadrant: φ = arctan(0.04 ÷ 0.03) = 0.927 rad.',
            'So x = 0.05 cos(20t − 0.927).',
            'Top speed Rω = 0.05 × 20 = 1.0 m/s, at the middle. Largest acceleration Rω² = 0.05 × 400 = 20 m/s², about twice g, at the ends.'
          ], answer: 'x = 0.05 cos(20t − 0.927) m: amplitude 5 cm, top speed 1.0 m/s, largest acceleration 20 m/s²' },
          { t: 'p', text: 'Energy gives an independent check. With no friction, `E = ½mv² + ½kx²` stays constant. At the start: ½ × 0.2 × 0.8² + ½ × 80 × 0.03² = 0.064 + 0.036 = 0.100 J. At the far end the mass is still and all the energy is in the spring: ½ × 80 × 0.05² = 0.100 J ✓. At the middle it is all motion: ½ × 0.2 × 1.0² = 0.100 J ✓.' },
          { t: 'note', text: 'For an ideal spring the period does not depend on the amplitude. A bigger swing has further to go but feels a proportionally bigger force, and the two effects cancel exactly. Real springs and pendulums keep this property only for small swings.' },
          { t: 'check', q: 'For x = 0.05 cos(20t − 0.927), when does the mass first pass through the rest position?', a: 'x = 0 when 20t − 0.927 = π/2 (the first time the cosine is zero after t = 0). So t = (1.571 + 0.927) ÷ 20 = 0.125 s.' }
        ]
      },
      {
        title: 'Lecture 3: Damping and the characteristic equation',
        summary: 'Solve mx″ + cx′ + kx = 0 by trying e^(rt), and tell underdamped, critically damped and overdamped motion apart from the roots.',
        blocks: [
          { t: 'p', text: 'Real oscillators lose energy to air, friction or a shock absorber. A good model is a **damping** force −cx′ that opposes the velocity and grows with speed, which gives `mx″ + cx′ + kx = 0`. Guessing sines no longer works, so we need a method.' },
          { t: 'p', text: 'Try x = e^(rt), because exponentials keep their shape when differentiated: x′ = re^(rt) and x″ = r²e^(rt). Substituting and dividing by e^(rt), which is never zero, leaves the **characteristic equation** `mr² + cr + k = 0`, an ordinary quadratic. Its discriminant c² − 4mk decides everything.' },
          { t: 'p', text: 'With no damping, r² = −k ÷ m, so r = ±iω: imaginary roots. That does not mean growth or decay. Euler’s formula e^(iωt) = cos ωt + i sin ωt turns imaginary exponents into sines and cosines, which is why the answer oscillates. A classic slip is writing r = ±ω and x = Ae^(ωt) + Be^(−ωt): that solves x″ = +ω²x, where the force pushes away from rest and the motion runs off.' },
          { t: 'p', text: 'With light damping, c² < 4mk, the roots are complex: r = −γ ± iβ with `γ = c ÷ 2m` and `β = √(k ÷ m − γ²)`, the **damped angular frequency**. So `x = e^(−γt)(A cos βt + B sin βt)`: a wave inside a shrinking envelope, as in the picture. At **critical damping**, c² = 4mk, there is one repeated root and x = (A + Bt)e^(−γt): the fastest return to rest with no overshoot. With heavy damping, c² > 4mk, both roots are real and negative, and the mass creeps back without oscillating.' },
          { t: 'visual', v: { kind: 'graph', plot: 'oscillation' } },
          { t: 'example', title: 'A lightly damped spring', question: 'Solve x″ + 4x′ + 29x = 0 (m = 1 kg, c = 4 N s/m, k = 29 N/m) with x(0) = 0.1 m and x′(0) = 0.', steps: [
            'Characteristic equation: r² + 4r + 29 = 0, so r = (−4 ± √(16 − 116)) ÷ 2 = (−4 ± 10i) ÷ 2 = −2 ± 5i.',
            'So x = e^(−2t)(A cos 5t + B sin 5t). At t = 0, x = A = 0.1.',
            'x′(0) = −2A + 5B = 0, so B = 0.2 ÷ 5 = 0.04.',
            'The envelope e^(−2t) halves every ln 2 ÷ 2 = 0.35 s. One cycle takes 2π ÷ 5 = 1.26 s, and over it the swing shrinks by e^(−2 × 1.26) ≈ 0.08.'
          ], answer: 'x = e^(−2t)(0.1 cos 5t + 0.04 sin 5t): each cycle is only about 8% of the one before' },
          { t: 'note', text: 'The **damping ratio** ζ = c ÷ (2√(mk)) sums it up: ζ < 1 oscillates, ζ = 1 is critical, ζ > 1 creeps. In the example ζ = 4 ÷ (2√29) ≈ 0.37. Notice too that damping slows the wobble slightly: β = 5 rad/s against √29 ≈ 5.39 rad/s without friction.' },
          { t: 'check', q: 'A 2 kg mass is on a spring with k = 50 N/m. What damping constant makes it critically damped, and what is the repeated root?', a: 'Critical when c² = 4mk = 400, so c = 20 N s/m. The root is r = −c ÷ 2m = −20 ÷ 4 = −5, so x = (A + Bt)e^(−5t).' }
        ]
      },
      {
        title: 'Lecture 4: Forcing and resonance',
        summary: 'Find the steady response of a damped oscillator to a regular push, explain resonance, and see why damping and tuning matter in engineering.',
        blocks: [
          { t: 'p', text: 'Now push the system regularly: `mx″ + cx′ + kx = F₀ cos Ωt`, where Ω is the **driving frequency**. The full solution is the free, decaying motion from Lecture 3 plus a **steady response** at the driving frequency. Once the free part has died away, the system moves at the driver’s rhythm, not its own.' },
          { t: 'p', text: 'Trying x = X cos(Ωt − δ), or more neatly the complex exponential x = Re(Ze^(iΩt)), turns the ODE into the algebra (k − mΩ² + icΩ)Z = F₀. Taking the size of both sides gives the amplitude `X = F₀ ÷ √((k − mΩ²)² + (cΩ)²)`.' },
          { t: 'p', text: 'Read the formula in three regimes. Push slowly (Ω small) and X ≈ F₀ ÷ k: the spring just follows the force. Push very fast and X ≈ F₀ ÷ (mΩ²): inertia cannot keep up, and the mass hardly moves. Push near the natural frequency ω₀ = √(k ÷ m) and k − mΩ² ≈ 0, so only the damping limits the motion: X ≈ F₀ ÷ (cω₀). This is **resonance**, and with light damping the amplitude can be enormous.' },
          { t: 'example', title: 'Sweeping the driving frequency', question: 'For m = 1 kg, k = 100 N/m, c = 2 N s/m and F₀ = 5 N, find the steady amplitude at Ω = 5, 10 and 20 rad/s.', steps: [
            'Natural frequency: ω₀ = √100 = 10 rad/s. Static stretch: F₀ ÷ k = 5 ÷ 100 = 0.05 m.',
            'Ω = 5: k − mΩ² = 100 − 25 = 75 and cΩ = 10, so X = 5 ÷ √(5625 + 100) = 5 ÷ 75.7 = 0.066 m.',
            'Ω = 10: k − mΩ² = 0 and cΩ = 20, so X = 5 ÷ 20 = 0.25 m, five times the static stretch.',
            'Ω = 20: k − mΩ² = 100 − 400 = −300 and cΩ = 40, so X = 5 ÷ √(90 000 + 1600) = 5 ÷ 302.7 = 0.017 m.'
          ], answer: 'X ≈ 0.066 m, 0.25 m and 0.017 m: the response peaks sharply at the natural frequency' },
          { t: 'p', text: 'The factor of 5 at resonance is the **quality factor** Q = √(mk) ÷ c = 1 ÷ (2ζ). Engineers treat resonance as both a hazard and a tool. A footbridge whose sideways sway is near the rhythm of walking can be set swaying by its own crowd; machines sit on soft mounts so that their vibration frequency is far above the mounts’ natural frequency; tall buildings carry heavy tuned dampers. Musical instruments and radio receivers use resonance on purpose to pick out one frequency.' },
          { t: 'note', text: 'To tame a resonance, either move the natural frequency away from the forcing (change k or m) or add damping. Damping matters most at resonance: doubling c halves the peak, but barely changes the response far from it.' },
          { t: 'check', q: 'In the example, what happens to the amplitude at Ω = 10 and at Ω = 20 if the damping doubles to c = 4 N s/m?', a: 'At Ω = 10: X = 5 ÷ (4 × 10) = 0.125 m, exactly half. At Ω = 20: X = 5 ÷ √(90 000 + 6400) = 5 ÷ 310.5 = 0.016 m, almost unchanged from 0.017 m.' }
        ]
      }
    ],
    scenarios: [
      {
        title: 'Tuning a car’s suspension',
        field: 'engineering',
        setup: 'One corner of a car carries about 300 kg of body (the sprung mass) on a spring of stiffness 30 000 N/m, with a shock absorber giving damping c = 1800 N s/m. After the wheel drops into a pothole, how does the body move, and is the damper doing its job? Take g = 9.81 m/s².',
        steps: [
          'Static sag: at rest the spring holds the weight, so it is compressed by mg ÷ k = 300 × 9.81 ÷ 30 000 = 0.098 m.',
          'Undamped natural frequency: ω₀ = √(30 000 ÷ 300) = √100 = 10 rad/s, or 10 ÷ 2π = 1.59 Hz.',
          'Characteristic equation: 300r² + 1800r + 30 000 = 0, or r² + 6r + 100 = 0, so r = −3 ± √(9 − 100) = −3 ± 9.54i. Complex roots mean an underdamped bounce.',
          'Critical damping would need c = 2√(mk) = 2√9 000 000 = 6000 N s/m, so the damping ratio is ζ = 1800 ÷ 6000 = 0.3.',
          'Motion: x = e^(−3t)(A cos 9.54t + B sin 9.54t). One damped cycle takes 2π ÷ 9.54 = 0.659 s, and over it the envelope shrinks by e^(−3 × 0.659) = e^(−1.98) = 0.139.',
          'So each bounce is about 14% of the one before: a 4 cm jolt becomes 0.55 cm one cycle later and 0.08 cm the cycle after that.',
          'If the damper wears and c falls to 600 N s/m (ζ = 0.1), the ratio per cycle becomes e^(−2π × 0.1 ÷ √0.99) = 0.53: the car keeps bobbing.'
        ],
        result: 'The body bounces at about 1.5 Hz, and the motion falls below 2% of the first jolt within two cycles, about 1.3 s: a firm but comfortable ride.',
        insight: 'The damping ratio is a design choice. Critical damping stops all overshoot but feels harsh, because a stiff damper passes more of each bump into the body; very light damping lets the car wallow. Passenger cars are usually tuned well below critical, often around ζ ≈ 0.2 to 0.4. Forgetting the square root in ω = √(k ÷ m) would predict ω = 100 rad/s, a 16 Hz buzz instead of a gentle bounce.'
      },
      {
        title: 'Weighing an astronaut without gravity',
        field: 'physics',
        setup: 'In orbit everything is in free fall, so bathroom scales read zero. A spring, though, still resists acceleration, so one way to measure body mass is to strap the person into a chair on springs and time its oscillation. Here the chair has mass 10.0 kg, the springs have combined stiffness k = 600 N/m, and with the astronaut aboard the chair oscillates with a period of 2.294 s. What is the astronaut’s mass?',
        steps: [
          'Newton’s second law still holds in orbit: mx″ = −kx, so T = 2π√(m ÷ k), where m is everything that moves.',
          'Calibration check with the empty chair: T = 2π√(10 ÷ 600) = 2π × 0.1291 = 0.811 s. Timing the empty chair confirms the value of k.',
          'Rearrange for the mass: T² = 4π²m ÷ k, so m = kT² ÷ (4π²).',
          'With the astronaut: m = 600 × 2.294² ÷ (4π²) = 600 × 5.2624 ÷ 39.478 = 79.98 kg.',
          'Subtract the chair: 79.98 − 10.0 = 69.98 ≈ 70.0 kg.',
          'Sensitivity: m grows like T², so a 1% error in T gives a 2% error in m. A timing slip of 0.01 s (2.304 s instead of 2.294 s) would give 70.7 kg, so many oscillations are timed and averaged.'
        ],
        result: 'The astronaut’s mass is 70.0 kg, found from a period of 2.294 s with no gravity needed at all.',
        insight: 'Mass is inertia, the resistance to being accelerated, and an oscillation measures exactly that. Heavier is slower: the moving mass here is 8 times the empty chair’s, so the period is √8 ≈ 2.83 times as long, 0.811 × 2.83 = 2.29 s. A pendulum would be useless in orbit, because its ω = √(g ÷ L) needs gravity, but a spring’s ω = √(k ÷ m) does not.'
      },
      {
        title: 'Why a grain store’s stock swings up and down',
        field: 'economics',
        setup: 'A grain store aims to hold 500 tonnes. Mills draw grain at a steady rate, and the store adjusts the delivery rate it asks for: up when stock is below target, down when above. Let x be stock minus target, in tonnes, and t the time in weeks. Each week the delivery rate changes by −0.04x tonnes per week. The stock starts 100 tonnes below target, with deliveries matching use.',
        steps: [
          'Let d = deliveries − use, in tonnes per week. Then x′ = d and d′ = −0.04x. Differentiating the first and substituting the second gives x″ = −0.04x.',
          'That is simple harmonic motion with ω² = 0.04, so ω = 0.2 per week and the period is T = 2π ÷ 0.2 = 31.4 weeks.',
          'Start: x(0) = −100 and x′(0) = d(0) = 0, so x = −100 cos(0.2t). The stock swings between 400 and 600 tonnes for ever, overshooting the target by 100 tonnes each cycle.',
          'Deliveries run furthest ahead of use at x′ = 20 sin(0.2t) = 20 tonnes per week, a quarter of a cycle (7.9 weeks) in, just as the stock passes its target.',
          'Now the store also reacts to the trend: d′ = −0.04x − 0.2x′. This gives x″ + 0.2x′ + 0.04x = 0, with characteristic equation r² + 0.2r + 0.04 = 0 and roots r = −0.1 ± 0.173i.',
          'The damping ratio is ζ = 0.2 ÷ (2 × 0.2) = 0.5. Each swing past the target is e^(−πζ ÷ √(1 − ζ²)) = e^(−1.81) = 0.16 of the swing before, so the stock overshoots by about 16 tonnes, then undershoots by under 3.'
        ],
        result: 'Reacting only to the gap makes the stock swing ±100 tonnes on a 31-week cycle without end. Adding a response to the trend damps it: one overshoot of about 16 tonnes, then the stock settles.',
        insight: 'The oscillation comes from inertia in the feedback: changing deliveries changes the stock only gradually, so when the gap closes, deliveries are still running high. Stock plays position and delivery rate plays velocity, exactly like a mass on a spring. Watching the trend as well as the level is the economic version of fitting a damper.'
      },
      {
        title: 'Pushing a swing at the right moment',
        field: 'everyday',
        setup: 'A child sits on a playground swing with chains 2.4 m long, and a parent gives one push each time the swing comes back. How long should the parent wait between pushes, and why does the timing matter so much? Treat the swing as a simple pendulum with g = 9.81 m/s².',
        steps: [
          'For small swings sin θ ≈ θ, so θ″ = −(g ÷ L)θ with ω = √(9.81 ÷ 2.4) = √4.0875 = 2.022 rad/s.',
          'Period: T = 2π ÷ 2.022 = 3.11 s, a natural frequency of 1 ÷ 3.11 = 0.32 Hz. The child’s mass does not appear, so a heavier child swings at the same rate.',
          'Pushing once per period, at the same point each time (just as the swing starts away from the parent), every push adds energy in step with the motion and the swings build up. This is **resonance**: the forcing matches the natural frequency.',
          'Pushing every 2.5 s instead, each push comes 3.11 − 2.5 = 0.61 s earlier in the cycle than the last. After five pushes (12.5 s, about 4.0 swings) they have slipped round a whole cycle: some help, some brake, and the swing barely grows.',
          'Big swings run slightly slow. At 30° = 0.524 rad, the next Taylor term gives T ≈ T₀(1 + θ₀²/16) = 3.11 × 1.017 = 3.16 s, so the parent should wait a little longer as the swing grows.',
          'Air resistance and friction take a little energy every swing, so the swing settles at the size where each push just replaces what is lost.'
        ],
        result: 'Push every 3.1 s, stretching to about 3.2 s for big swings. Any other rhythm wastes most of the effort.',
        insight: 'Resonance lets small, well-timed pushes build a large motion. It is the same effect that lets a radio pick out one station, and that engineers must keep away from bridges and machines. Because the period depends on √(L ÷ g) and not on mass, one rhythm works for children of any size.'
      }
    ],
    python: {
      intro: 'Most oscillation problems in engineering have no neat formula, so they are solved by stepping the equations forward in time. These examples compare two simple time-stepping methods (one of which quietly creates energy), use the fourth-order Runge–Kutta method to show the three kinds of damping, and draw resonance curves with numpy.',
      examples: [
        {
          title: 'Stepping an oscillator forward, and a method that creates energy',
          explain: [
            'Write x″ = −ω²x as two first-order equations, x′ = v and v′ = −ω²x, and step both forward by `dt` again and again. Here ω = 2π, so the exact answer x = cos(2πt) repeats every second.',
            'Euler’s method updates x and v from the old values only. Each step multiplies the energy by exactly 1 + ω²dt², so the energy grows by 48% per period and the swing by 22%: after 10 periods the energy is about 51 times too big.',
            'The semi-implicit (symplectic) version uses the new velocity to move x. That tiny change makes the energy wobble slightly instead of drifting, so it stays correct for very long runs. Methods like this are used to simulate planets and molecules.',
            'The chart shows the first three periods: the Euler curve spirals outwards while the other hugs the exact cosine.'
          ],
          code: `import numpy as np
from bedrock import plot, show

w = 2 * np.pi          # omega: one oscillation per second
dt, steps = 0.01, 1000 # 1000 steps of 0.01 s = 10 periods
t = np.arange(steps + 1) * dt

def run(method):
    x, v = np.zeros(steps + 1), np.zeros(steps + 1)
    x[0] = 1.0                     # start 1 m out, at rest
    for n in range(steps):
        a = -w**2 * x[n]           # x'' = -omega^2 x
        if method == 'euler':      # both updates use the old values
            x[n + 1] = x[n] + dt * v[n]
            v[n + 1] = v[n] + dt * a
        else:                      # semi-implicit: new v moves x
            v[n + 1] = v[n] + dt * a
            x[n + 1] = x[n] + dt * v[n + 1]
    return x, v

energy = lambda x, v: 0.5 * v**2 + 0.5 * w**2 * x**2
for method in ['euler', 'semi-implicit']:
    x, v = run(method)
    E = energy(x, v) / energy(x[0], v[0])
    print(f'{method:>13}: x(10 s) = {x[-1]:6.3f}, energy ×{E[100]:.3f} '
          f'after 1 period, ×{E[-1]:.3f} after 10')
    plot(t[:301], x[:301], label=method)
print(f'{"exact":>13}: x(10 s) = {np.cos(w * t[-1]):6.3f}')
plot(t[:301], np.cos(w * t[:301]), label='exact cos(2πt)')
show(title='Stepping x″ = −ω²x forward in time', xlabel='t (s)',
     ylabel='x (m)')`,
          output: `        euler: x(10 s) =  7.147, energy ×1.483 after 1 period, ×51.422 after 10
semi-implicit: x(10 s) =  1.000, energy ×1.000 after 1 period, ×0.999 after 10
        exact: x(10 s) =  1.000`,
          tryThis: [
            'Make `dt` ten times smaller (and `steps` ten times bigger). How much better is Euler, and is it ever truly right?',
            'Check the claim that each Euler step multiplies the energy by 1 + ω²dt²: compare `(1 + (w*dt)**2) ** 100` with the energy ratio after 1 period.',
            'Add a damping term `- 0.5 * v[n]` to `a` and watch both methods spiral inwards.'
          ]
        },
        {
          title: 'Three kinds of damping with Runge–Kutta',
          explain: [
            'The discriminant c² − 4mk of the characteristic equation mr² + cr + k = 0 sorts each case, exactly as in Lecture 3: negative gives complex roots and a wobble, zero gives critical damping, positive gives two real roots and a slow creep.',
            '`rk4` is the classic fourth-order Runge–Kutta method. Each step samples the slope four times (at the start, twice in the middle, at the end) and takes a weighted average, so halving `dt` cuts the error about 16 times.',
            'The real parts of the roots set how fast each motion decays. In the overdamped case the slow root, −0.86, wins, so heavy damping returns to rest more slowly than critical damping: at 1 s it is still 4.4 cm out.',
            'The chart shows all three motions starting 10 cm from rest.'
          ],
          code: `import numpy as np
from bedrock import plot, show

m, k = 1.0, 25.0                  # kg and N/m, so omega0 = 5 rad/s
dt, steps = 0.01, 400             # 4 seconds

def accel(x, v, c):
    return -(c * v + k * x) / m   # from m x'' + c x' + k x = 0

def rk4(c, x=0.1, v=0.0):
    xs = [x]
    for _ in range(steps):        # classic fourth-order Runge-Kutta
        k1x, k1v = v, accel(x, v, c)
        k2x, k2v = v + dt/2*k1v, accel(x + dt/2*k1x, v + dt/2*k1v, c)
        k3x, k3v = v + dt/2*k2v, accel(x + dt/2*k2x, v + dt/2*k2v, c)
        k4x, k4v = v + dt*k3v, accel(x + dt*k3x, v + dt*k3v, c)
        x += dt/6 * (k1x + 2*k2x + 2*k3x + k4x)
        v += dt/6 * (k1v + 2*k2v + 2*k3v + k4v)
        xs.append(x)
    return np.array(xs)

t = np.arange(steps + 1) * dt
for c in [2.0, 10.0, 30.0]:
    disc = c**2 - 4 * m * k       # discriminant of m r^2 + c r + k = 0
    if disc < 0:
        kind = 'underdamped'
        roots = f'{-c/(2*m):.2f} ± {np.sqrt(-disc)/(2*m):.2f}i'
    else:
        kind = 'critical' if disc == 0 else 'overdamped'
        r1, r2 = (-c + np.sqrt(disc)) / (2*m), (-c - np.sqrt(disc)) / (2*m)
        roots = f'{r1:.2f} and {r2:.2f}'
    xs = rk4(c)
    print(f'c = {c:4.1f}: r = {roots:<15} {kind:<12} '
          f'x(1 s) = {xs[100]*100:5.2f} cm')
    plot(t, xs * 100, label=f'c = {c:g}, {kind}')
show(title='Damped spring: m = 1 kg, k = 25 N/m, pulled 10 cm',
     xlabel='t (s)', ylabel='x (cm)')`,
          output: `c =  2.0: r = -1.00 ± 4.90i   underdamped  x(1 s) = -0.06 cm
c = 10.0: r = -5.00 and -5.00 critical     x(1 s) =  0.40 cm
c = 30.0: r = -0.86 and -29.14 overdamped   x(1 s) =  4.37 cm`,
          tryThis: [
            'Check `rk4` against the exact critical solution x = (0.1 + 0.5t)e^(−5t): print both at t = 1 s.',
            'Run c = 8 and c = 12 next to the critical c = 10. Which is closest to rest at t = 1 s, and which one overshoots? (This is why many systems are tuned a little below critical.)',
            'Add a forcing term `+ 5 * np.cos(5 * t)` to `accel` (you will need to pass `t` in) and watch the c = 2 case build up to resonance.'
          ]
        },
        {
          title: 'Resonance curves',
          explain: [
            '`gain` is the steady amplitude X divided by the static stretch F₀/k, written in terms of the frequency ratio r = Ω/ω₀ and the damping ratio ζ. It is the formula from Lecture 4 after dividing top and bottom by k.',
            'numpy evaluates it at 2501 frequencies at once, and `np.argmax` finds the peak. For light damping the peak gain is very close to 1/(2ζ), the quality factor Q.',
            'The peak sits slightly below the natural frequency, at r = √(1 − 2ζ²), which is visible for ζ = 0.5.',
            'The last column shows that far above resonance damping hardly matters: at twice the natural frequency all four systems respond with between 0.28 and 0.33 of the static stretch.'
          ],
          code: `import numpy as np
from bedrock import plot, show

# Steady amplitude of m x'' + c x' + k x = F0 cos(W t), divided by
# the static stretch F0/k, as a function of r = W / omega0.
def gain(r, zeta):
    return 1 / np.sqrt((1 - r**2)**2 + (2 * zeta * r)**2)

r = np.linspace(0, 2.5, 2501)
print(f'{"ζ":>4}{"peak gain":>11}{"at Ω/ω₀":>9}{"1/(2ζ)":>9}'
      f'{"gain at Ω = 2ω₀":>18}')
for zeta in [0.05, 0.1, 0.25, 0.5]:
    g = gain(r, zeta)
    i = np.argmax(g)
    print(f'{zeta:4.2f}{g[i]:11.2f}{r[i]:9.3f}{1/(2*zeta):9.2f}'
          f'{gain(2.0, zeta):18.3f}')
    plot(r, g, label=f'damping ratio {zeta}')
show(title='Resonance: how much a periodic push is amplified',
     xlabel='driving frequency ÷ natural frequency',
     ylabel='amplitude ÷ static stretch')`,
          output: `   ζ  peak gain  at Ω/ω₀   1/(2ζ)   gain at Ω = 2ω₀
0.05      10.01    0.997    10.00             0.333
0.10       5.03    0.990     5.00             0.330
0.25       2.07    0.935     2.00             0.316
0.50       1.15    0.707     1.00             0.277`,
          tryThis: [
            'Add ζ = 0.01. How tall is the peak, and how narrow? Measure the width where the gain is above 70% of its peak.',
            'Check the peak position against √(1 − 2ζ²) for each ζ. What happens to the peak when ζ is bigger than about 0.71?',
            'The suspension scenario had ζ = 0.3 and ω₀ = 10 rad/s. Plot its gain against Ω in rad/s for bumps arriving between 0 and 30 rad/s.'
          ]
        }
      ]
    }
  },
  eigen: {
    lectures: [
      {
        title: 'Lecture 1: Directions that only stretch',
        summary: 'Recognise eigenvectors as the directions a matrix keeps on their own line, test a vector with Av = λv, and read what positive, negative and missing eigenvalues mean.',
        blocks: [
          { t: 'p', text: 'A 2 × 2 matrix is a transformation of the plane: it sends each arrow v to a new arrow Av. Most arrows are turned as well as stretched. But many matrices have a few special directions that are not turned at all: an arrow along one of them lands on the same line through the origin, just longer, shorter or flipped. Such an arrow is an **eigenvector**, and its stretch factor is its **eigenvalue** λ: `Av = λv`. (“Eigen” is German for “own”: these are the matrix’s own directions.)' },
          { t: 'visual', v: { kind: 'matrix', m: [[2, 1], [1, 2]], eigen: true } },
          { t: 'p', text: 'In the picture, A = [[2, 1], [1, 2]] turns the unit square into a slanted shape. The arrow (1, 0) goes to (2, 1), knocked off the x-axis. But arrows along the dashed line through (1, 1) are only stretched, by 3, and arrows along the line through (1, −1) are not changed at all, so λ = 1 there.' },
          { t: 'example', title: 'Testing candidates', question: 'For A = [[1, 2], [2, 1]], decide whether (1, 1), (1, −1) and (1, 0) are eigenvectors, and give any eigenvalues.', steps: [
            'A(1, 1) = (1 + 2, 2 + 1) = (3, 3) = 3(1, 1): an eigenvector with λ = 3.',
            'A(1, −1) = (1 − 2, 2 − 1) = (−1, 1) = −1 × (1, −1): an eigenvector with λ = −1. It is flipped, but it stays on its line.',
            'A(1, 0) = (1, 2), which is not a multiple of (1, 0): not an eigenvector.'
          ], answer: '(1, 1) with λ = 3 and (1, −1) with λ = −1; (1, 0) is not an eigenvector' },
          { t: 'p', text: 'Only the direction matters. If v is an eigenvector then so is 2v or −5v, with the same λ, because A(cv) = cAv = cλv. That is why we quote the simplest one, such as (1, 1). The zero vector never counts: A0 = 0 for every matrix, and it has no direction to keep.' },
          { t: 'p', text: 'Familiar transformations make good test cases. A reflection in the x-axis, [[1, 0], [0, −1]], keeps (1, 0) with λ = 1 and flips (0, 1) with λ = −1: the mirror line and the line at right angles to it. A shear [[1, 1], [0, 1]] keeps only the x-direction, with λ = 1. A 90° rotation turns every arrow, so it has no real eigenvectors at all, a clue that complex numbers are coming. And scaling everything by 2 makes every direction an eigenvector with λ = 2.' },
          { t: 'note', text: 'Reading an eigenvalue: λ > 1 stretches that direction, 0 < λ < 1 shrinks it, λ < 0 flips it, and λ = 0 squashes it to nothing, which can only happen when the determinant is 0.' },
          { t: 'check', q: 'Is (1, 2) an eigenvector of [[2, 1], [1, 2]]? What about (−2, −2)?', a: 'A(1, 2) = (4, 5), which is not a multiple of (1, 2), so no. A(−2, −2) = (−6, −6) = 3(−2, −2), so yes, with λ = 3: it points along the same line as (1, 1).' }
        ]
      },
      {
        title: 'Lecture 2: The characteristic equation',
        summary: 'Find eigenvalues from det(A − λI) = 0 and eigenvectors from (A − λI)v = 0, and check them with the trace and the determinant.',
        blocks: [
          { t: 'p', text: 'Guessing only works for neat matrices. Instead rewrite Av = λv as `(A − λI)v = 0`, where I = [[1, 0], [0, 1]] is the identity. We want a non-zero v that A − λI sends to 0. A matrix can only do that if it squashes the whole plane flat onto a line, and that happens exactly when its determinant, the factor by which it scales area, is zero. So `det(A − λI) = 0`: the **characteristic equation**.' },
          { t: 'p', text: 'For A = [[a, b], [c, d]] it reads (a − λ)(d − λ) − bc = 0, which expands to `λ² − (a + d)λ + (ad − bc) = 0`. Here a + d is the **trace**. So λ² − (trace)λ + det = 0, and from the sum and product of the roots of a quadratic, the eigenvalues **add up to the trace** and **multiply to the determinant**. Watch the sign: it is minus the trace.' },
          { t: 'example', title: 'Eigenvalues and eigenvectors from scratch', question: 'Find the eigenvalues and eigenvectors of A = [[5, 2], [2, 2]].', steps: [
            'Trace = 5 + 2 = 7 and det = 5 × 2 − 2 × 2 = 6, so λ² − 7λ + 6 = 0, which factorises as (λ − 6)(λ − 1) = 0: λ = 6 or λ = 1.',
            'λ = 6: A − 6I = [[−1, 2], [2, −4]]. Its first row says −x + 2y = 0, so x = 2y and v = (2, 1). Check: A(2, 1) = (12, 6) = 6(2, 1) ✓.',
            'λ = 1: A − I = [[4, 2], [2, 1]]. Its first row says 4x + 2y = 0, so y = −2x and v = (1, −2). Check: A(1, −2) = (5 − 4, 2 − 4) = (1, −2) ✓.',
            'Sanity check: 6 + 1 = 7 = trace and 6 × 1 = 6 = det ✓.'
          ], answer: 'λ = 6 with eigenvector (2, 1), and λ = 1 with eigenvector (1, −2)' },
          { t: 'visual', v: { kind: 'matrix', m: [[5, 2], [2, 2]], eigen: true } },
          { t: 'p', text: 'When λ is an eigenvalue, the two rows of A − λI are always multiples of each other (that is what det = 0 means), so one row is enough. Notice that (2, 1) and (1, −2) are perpendicular. That always happens for a **symmetric** matrix (b = c), whose eigenvalues are also always real. Many matrices in physics and engineering are symmetric, as Lecture 4 shows.' },
          { t: 'note', text: 'Reading the eigenvalues off the diagonal (5 and 2 here) is wrong unless b or c is 0. For a triangular matrix such as [[3, 1], [0, 2]], det(A − λI) = (3 − λ)(2 − λ), so then, and only then, the eigenvalues are the diagonal entries.' },
          { t: 'check', q: 'Find the characteristic equation of the 90° rotation [[0, −1], [1, 0]]. What are its eigenvalues?', a: 'Trace 0 and det 0 × 0 − (−1) × 1 = 1, so λ² + 1 = 0 and λ = ±i. There are no real eigenvalues, which matches a 90° turn moving every arrow off its line. In the complex plane a 90° turn is multiplication by i, so the answer still makes sense.' }
        ]
      },
      {
        title: 'Lecture 3: Powers, diagonalisation and the long run',
        summary: 'Write a starting vector in terms of eigenvectors to find Aⁿv quickly, and use the largest eigenvalue to predict long-run growth.',
        blocks: [
          { t: 'p', text: 'Many processes apply the same matrix again and again: a population year after year, a weather chain day after day, a numerical method step after step. Multiplying out A¹⁰⁰v is slow and hides what is going on. Eigenvectors make it easy, because along an eigenvector A is just multiplication by λ, so `Aⁿv = λⁿv`.' },
          { t: 'p', text: 'If A has two independent eigenvectors v₁ and v₂, any start can be written x₀ = c₁v₁ + c₂v₂, and then `Aⁿx₀ = c₁λ₁ⁿv₁ + c₂λ₂ⁿv₂`. In matrix form this is **diagonalisation**: A = PDP⁻¹, where the columns of P are the eigenvectors and D has the eigenvalues on its diagonal. Then Aⁿ = PDⁿP⁻¹, and Dⁿ just raises each λ to the power n.' },
          { t: 'example', title: 'Fibonacci from eigenvalues', question: 'The Fibonacci numbers 0, 1, 1, 2, 3, 5, 8, … obey Fₙ₊₁ = Fₙ + Fₙ₋₁. Use eigenvalues to find a formula for Fₙ.', steps: [
            'As a matrix: (Fₙ₊₁, Fₙ) = A(Fₙ, Fₙ₋₁) with A = [[1, 1], [1, 0]], starting from (F₁, F₀) = (1, 0).',
            'Trace 1 and det −1, so λ² − λ − 1 = 0, giving φ = (1 + √5) ÷ 2 ≈ 1.618 and ψ = (1 − √5) ÷ 2 ≈ −0.618. The eigenvectors are (φ, 1) and (ψ, 1).',
            'Write (1, 0) = c₁(φ, 1) + c₂(ψ, 1). The second entries give c₂ = −c₁; then the first gives c₁(φ − ψ) = 1, and φ − ψ = √5, so c₁ = 1 ÷ √5.',
            'So Aⁿ(1, 0) = (φⁿ(φ, 1) − ψⁿ(ψ, 1)) ÷ √5, whose second entry is `Fₙ = (φⁿ − ψⁿ) ÷ √5`. Check n = 10: (122.992 − 0.008) ÷ 2.236 = 55 ✓.'
          ], answer: 'Fₙ = (φⁿ − ψⁿ) ÷ √5, where φ = (1 + √5)/2 and ψ = (1 − √5)/2' },
          { t: 'p', text: 'Because |ψ| < 1, the ψⁿ part dies away: Fₙ is just φⁿ ÷ √5 rounded to the nearest whole number, and the ratio Fₙ₊₁ ÷ Fₙ settles on φ, the golden ratio. This is a general rule. After many steps the term with the **largest |λ|**, the **dominant eigenvalue**, takes over. If it is above 1 things grow, if below 1 they decay, and the ratio of the next eigenvalue to it sets how quickly the rest of the start is forgotten.' },
          { t: 'note', text: 'The **power method** uses this directly: multiply any vector by A again and again, rescaling each time, and it swings round to the dominant eigenvector. Population models and the ranking of linked web pages both work this way (see the Python tab).' },
          { t: 'check', q: 'A sequence obeys xₙ₊₁ = xₙ + 2xₙ₋₁: 1, 1, 3, 5, 11, 21, 43, … . Use the matrix [[1, 2], [1, 0]] to predict the long-run ratio xₙ₊₁ ÷ xₙ.', a: 'Trace 1 and det −2, so λ² − λ − 2 = (λ − 2)(λ + 1) = 0, giving 2 and −1. The dominant eigenvalue is 2, so each term ends up about double the last: 43 ÷ 21 ≈ 2.05 and 85 ÷ 43 ≈ 1.98 close in on 2 from alternate sides, because the other eigenvalue is negative.' }
        ]
      },
      {
        title: 'Lecture 4: Eigenvalues in motion: modes and stability',
        summary: 'Turn coupled oscillators and systems of ODEs into eigenvalue problems, find normal modes and their frequencies, and judge stability from the eigenvalues.',
        blocks: [
          { t: 'p', text: 'Join two equal masses m with three equal springs k in a line: wall, spring, mass, spring, mass, spring, wall. With displacements x₁ and x₂ from rest, Newton’s law for each mass gives `mx₁″ = −2kx₁ + kx₂` and `mx₂″ = kx₁ − 2kx₂`. In matrix form x″ = −(k/m)Kx with K = [[2, −1], [−1, 2]]. The masses are **coupled**: each one’s motion pushes on the other.' },
          { t: 'p', text: 'Look for motions in which both masses swing at one frequency with a fixed shape: x = v cos ωt. Substituting gives (k/m)Kv = ω²v, an eigenvalue problem. Each eigenvector is a **normal mode**, a shape the system can keep for ever, and its eigenvalue gives ω² for that mode. Each mode on its own is simple harmonic motion.' },
          { t: 'example', title: 'Two masses, three springs', question: 'With m = 1 kg and k = 100 N/m, find the normal modes and their frequencies.', steps: [
            'K has trace 4 and det 4 − 1 = 3, so μ² − 4μ + 3 = 0 and μ = 1 or 3.',
            'μ = 1: K − I = [[1, −1], [−1, 1]] gives x₁ = x₂, so v = (1, 1): both masses move together. ω² = 100 × 1, so ω = 10 rad/s, or 1.59 Hz.',
            'μ = 3: K − 3I = [[−1, −1], [−1, −1]] gives x₂ = −x₁, so v = (1, −1): the masses move in opposite directions. ω² = 100 × 3 = 300, so ω = 17.3 rad/s, or 2.76 Hz.',
            'Why is the second faster? In the first mode the middle spring never stretches; in the second it is stretched from both ends, adding to the pull back.'
          ], answer: 'An in-phase mode (1, 1) at 1.59 Hz and an out-of-phase mode (1, −1) at 2.76 Hz' },
          { t: 'p', text: 'Any motion is a mix of modes. Starting with x₁ = 1 cm and x₂ = 0 is ½(1, 1) + ½(1, −1), so x₁ = ½cos 10t + ½cos 17.3t, and the two frequencies drift in and out of step. Engineers find modes like these for bridges, aircraft wings and buildings, with thousands of masses instead of two, and check that wind, traffic or machinery never pushes near a mode’s frequency.' },
          { t: 'p', text: 'First-order systems work the same way. For x′ = Ax, try x = e^(λt)v: then λv = Av, so every eigenvalue gives a solution e^(λt)v. If every eigenvalue has a negative real part, all solutions die away and the equilibrium is **stable**; a single eigenvalue with a positive real part makes it **unstable**; complex eigenvalues mean spiralling, just like damped oscillation.' },
          { t: 'note', text: 'Symmetric matrices like K always have real eigenvalues and perpendicular eigenvectors, so vibration frequencies come out real, as physical frequencies must.' },
          { t: 'check', q: 'Is the equilibrium x = 0 of x′ = [[−3, 1], [1, −3]]x stable?', a: 'Trace −6 and det 9 − 1 = 8, so λ² + 6λ + 8 = 0 and λ = −2 or −4. Both are negative, so every solution decays and it is stable: the (1, 1) part dies like e^(−2t) and the (1, −1) part like e^(−4t).' }
        ]
      }
    ],
    scenarios: [
      {
        title: 'How a two-storey building sways',
        field: 'engineering',
        setup: 'A simple model of a two-storey frame treats each floor as a mass m = 20 000 kg, and each storey’s columns as a sideways spring of stiffness k = 4.0 × 10⁶ N/m. Engineers need its natural frequencies and shapes of sway, so that nothing shakes it at resonance.',
        steps: [
          'Newton’s law for each floor: mx₁″ = −kx₁ + k(x₂ − x₁) = −2kx₁ + kx₂ and mx₂″ = −k(x₂ − x₁) = kx₁ − kx₂. So x″ = −(k/m)Kx with K = [[2, −1], [−1, 1]] and k/m = 200 s⁻².',
          'Eigenvalues of K: trace 3 and det 2 − 1 = 1, so μ² − 3μ + 1 = 0 and μ = (3 ± √5) ÷ 2 = 0.382 or 2.618.',
          'Frequencies: ω₁² = 200 × 0.382 = 76.4, so ω₁ = 8.74 rad/s and f₁ = 8.74 ÷ 2π = 1.39 Hz. ω₂² = 200 × 2.618 = 523.6, so ω₂ = 22.9 rad/s and f₂ = 3.64 Hz.',
          'Mode shapes from the first row of K − μI: (2 − μ)x₁ − x₂ = 0, so x₂ = (2 − μ)x₁. For μ = 0.382, x₂ = 1.618x₁: both floors sway the same way, the top one 1.6 times as far.',
          'For μ = 2.618, x₂ = −0.618x₁: the floors sway in opposite directions. (1.618 and 0.618 are the golden ratio and its reciprocal.)',
          'Checks: 0.382 + 2.618 = 3 = trace and 0.382 × 2.618 = 1 = det ✓, and the mode shapes are perpendicular: 1 + 1.618 × (−0.618) ≈ 0 ✓.'
        ],
        result: 'The fundamental mode sways at 1.39 Hz with the top floor moving 1.6 times as far as the first; the second mode, at 3.64 Hz, bends the floors in opposite directions. A rooftop fan turning at about 84 revolutions per minute (1.4 Hz) would be the worst possible choice.',
        insight: 'Eigenvalues turn “how does this structure vibrate?” into algebra. The diagonal of K (2 and 1) gives no direct clue to the frequencies; only the characteristic equation does. Real buildings are modelled the same way with thousands of masses, and the lowest few modes matter most.'
      },
      {
        title: 'Two pendulums that trade their swing',
        field: 'physics',
        setup: 'Two identical pendulums, each 1.0 m long, hang side by side, joined by a weak spring. For small swings θ₁″ = −(g/L)θ₁ − κ(θ₁ − θ₂) and θ₂″ = −(g/L)θ₂ − κ(θ₂ − θ₁), where κ = 0.30 s⁻² measures the spring’s strength. You pull the first pendulum aside and let go, with the second at rest. What happens? Take g = 9.81 m/s².',
        steps: [
          'In matrix form θ″ = −Mθ with M = [[g/L + κ, −κ], [−κ, g/L + κ]] = [[10.11, −0.30], [−0.30, 10.11]].',
          'Its eigenvectors are (1, 1) and (1, −1): M(1, 1) = (10.11 − 0.30)(1, 1) = 9.81(1, 1), and M(1, −1) = (10.11 + 0.30)(1, −1) = 10.41(1, −1).',
          'In-phase mode: the spring never stretches, so ω₁ = √9.81 = 3.132 rad/s, exactly a lone pendulum. Out-of-phase mode: the spring adds to gravity, so ω₂ = √10.41 = 3.226 rad/s.',
          'The start is (θ₀, 0) = ½θ₀(1, 1) + ½θ₀(1, −1), so θ₁ = ½θ₀(cos ω₁t + cos ω₂t) and θ₂ = ½θ₀(cos ω₁t − cos ω₂t).',
          'Sum-to-product: θ₁ = θ₀ cos(½(ω₂ − ω₁)t) cos(½(ω₁ + ω₂)t) and θ₂ = θ₀ sin(½(ω₂ − ω₁)t) sin(½(ω₁ + ω₂)t). The fast factor is the swing itself; the slow factor is an envelope.',
          'The first envelope reaches zero when ½(ω₂ − ω₁)t = π/2, at t = π ÷ (ω₂ − ω₁) = π ÷ 0.0944 = 33.3 s. At that moment the second pendulum swings with the full amplitude θ₀.'
        ],
        result: 'The swing passes completely from the first pendulum to the second in about 33 s, roughly 17 swings, and comes back again 33 s later.',
        insight: 'Neither pendulum moves simply on its own, but each normal mode is pure simple harmonic motion. Writing the start as a mix of eigenvectors explains the strange swapping: it is just two modes drifting in and out of step. The weaker the coupling, the closer the two frequencies and the slower the swap. The same idea describes energy passing between coupled molecules or tuned circuits.'
      },
      {
        title: 'How many fish can be taken each year?',
        field: 'economics',
        setup: 'A fish stock has two age groups, juveniles J and adults A, counted each spring. Each adult produces 1.2 juveniles that survive their first year, half of the juveniles become adults, and without fishing 70% of adults survive the year. So each year (J, A) → (1.2A, 0.5J + 0.7A). What fraction of the adults can be caught each year without the stock shrinking in the long run?',
        steps: [
          'L = [[0, 1.2], [0.5, 0.7]] has trace 0.7 and determinant −1.2 × 0.5 = −0.6, so λ² − 0.7λ − 0.6 = 0, or (λ − 1.2)(λ + 0.5) = 0.',
          'The dominant eigenvalue 1.2 means that, unfished, the stock eventually grows by 20% a year, with eigenvector (1, 1): equal numbers in each group.',
          'Catching a fraction H of the adults each year lowers their survival to 0.7 − H, so the equation becomes λ² − (0.7 − H)λ − 0.6 = 0.',
          'A steady stock needs λ = 1 as the dominant eigenvalue: 1 − (0.7 − H) − 0.6 = 0, so H = 0.3. The other root is then −0.6 (the roots multiply to −0.6), so λ = 1 does dominate.',
          'The steady age mix: with L now [[0, 1.2], [0.5, 0.4]], (L − I)v = 0 gives −J + 1.2A = 0, so 6 juveniles for every 5 adults.',
          'With 50 000 adults the catch is 0.3 × 50 000 = 15 000 fish a year, about 30 tonnes at 2 kg each. Taking H = 0.4 instead gives λ = (0.3 + √2.49) ÷ 2 = 0.939: the stock shrinks by 6% a year and halves in about 11 years.'
        ],
        result: 'Taking 30% of the adults each year (15 000 fish from 50 000) holds the stock steady, with 6 juveniles for every 5 adults. Any more and the dominant eigenvalue drops below 1.',
        insight: '“Sustainable” means exactly “dominant eigenvalue equal to 1”. Simple percentages mislead: the unfished stock grows by 20% a year, yet 30% of the adults can be taken, because only adults are fished and the juveniles keep replacing them. Push past the limit and λ < 1 shrinks the stock by the same factor every year, which is how a fishery collapses slowly and then all at once.'
      },
      {
        title: 'How long does today’s weather matter?',
        field: 'everyday',
        setup: 'In a simple weather model for one town, a dry day is followed by another dry day 80% of the time, and a wet day is followed by a dry day 40% of the time. Today is wet. What is the chance of a dry day tomorrow, in two days and in a week, and what fraction of days are dry in the long run?',
        steps: [
          'Put tomorrow’s chances in a matrix whose columns are “today dry” and “today wet”: P = [[0.8, 0.4], [0.2, 0.6]]. Each column adds up to 1. If today’s chances are the vector p, tomorrow’s are Pp.',
          'Long run: we need Pv = v, an eigenvector with λ = 1. From (P − I)v = 0: −0.2d + 0.4w = 0, so d = 2w, and v = (2/3, 1/3) once scaled to add up to 1.',
          'The other eigenvalue comes free from the trace: 1 + λ₂ = 0.8 + 0.6 = 1.4, so λ₂ = 0.4, with eigenvector (1, −1). Check with the determinant: 1 × 0.4 = 0.48 − 0.08 ✓.',
          'Today is wet, so p₀ = (0, 1) = (2/3, 1/3) − (2/3)(1, −1). Each day the (1, −1) part is multiplied by 0.4, so after n days the chance of a dry day is 2/3 − (2/3) × 0.4ⁿ.',
          'Tomorrow: 2/3 − (2/3)(0.4) = 0.40, exactly the 40% we were given ✓. In two days: 2/3 − (2/3)(0.16) = 0.56. In three: 0.624. In a week: 2/3 − (2/3)(0.4⁷) = 0.6656.'
        ],
        result: 'Tomorrow has a 40% chance of being dry, and the day after 56%. After a week the chance is 66.6%, almost exactly the long-run figure of 2 dry days in 3: by then today’s rain tells you almost nothing.',
        insight: 'The eigenvalue 1 gives the climate, the long-run mix of days; the second eigenvalue, 0.4, gives the memory, because each day the effect of today’s weather shrinks to 40% of what it was. A chain whose second eigenvalue is close to 1 forgets slowly, like weather patterns that stick for weeks. Reading the eigenvalues off the diagonal (0.8 and 0.6) would miss both facts.'
      }
    ],
    python: {
      intro: 'Real eigenvalue problems involve matrices far too big for the characteristic equation, so computers use iterative methods instead. These examples find a dominant eigenvalue with the power method and check it against `np.linalg.eig`, compute the normal modes of a chain of masses with `np.linalg.eigh`, and rank a small web of linked pages by the eigenvector with eigenvalue 1.',
      examples: [
        {
          title: 'The power method for a population',
          explain: [
            '`L` moves a population with three age groups on by one year: the top row is births, the lower rows are survival. Multiplying by it again and again is exactly what the population does.',
            'The **power method** repeats `w = L @ v` and rescales `v` to length 1 each time. Every other eigenvector part shrinks relative to the dominant one, so `v` swings round to the dominant eigenvector and the growth factor settles on the dominant eigenvalue.',
            'The early growth factors jump about because the next eigenvalue is −0.709, which is negative: its part flips sign every year. Its size relative to the dominant one, 0.570, says how fast the start is forgotten: about 0.57 times as much each year.',
            '`np.linalg.eig` solves the whole problem at once and agrees with the power method to 5 decimal places.'
          ],
          code: `import numpy as np

# Yearly update for three age groups: young, mid, old
L = np.array([[0.0, 1.5, 1.0],    # young born to mid and old adults
              [0.6, 0.0, 0.0],    # 60% of young survive to mid
              [0.0, 0.8, 0.5]])   # mid survive to old; old survive

v = np.array([1.0, 0.0, 0.0])     # any starting guess
for n in range(1, 31):
    w = L @ v
    growth = np.linalg.norm(w) / np.linalg.norm(v)
    v = w / np.linalg.norm(w)     # rescale so it never overflows
    if n in (1, 2, 3, 5, 10, 20, 30):
        print(f'step {n:2}: growth factor {growth:.5f}')

shares = v / v.sum()
print('stable age shares:', ', '.join(f'{s:.3f}' for s in shares))

vals, vecs = np.linalg.eig(L)
i = np.argmax(np.abs(vals))
print(f'numpy eig: dominant eigenvalue {vals[i].real:.5f}')
others = sorted(np.abs(np.delete(vals, i)), reverse=True)
print(f'next largest |eigenvalue| {others[0]:.3f}, '
      f'ratio {others[0] / abs(vals[i]):.3f}')`,
          output: `step  1: growth factor 0.60000
step  2: growth factor 1.70000
step  3: growth factor 0.74639
step  5: growth factor 1.04317
step 10: growth factor 1.25621
step 20: growth factor 1.24334
step 30: growth factor 1.24329
stable age shares: 0.500, 0.241, 0.259
numpy eig: dominant eigenvalue 1.24329
next largest |eigenvalue| 0.709, ratio 0.570`,
          tryThis: [
            'Lower the birth rates in the top row until the dominant eigenvalue is 1. What does that mean for the population?',
            'Run the power method on the fishery matrix `[[0, 1.2], [0.5, 0.7]]` from the economics scenario and check you get 1.2 and equal numbers in each group.',
            'Start from `[0.0, 0.0, 1.0]` instead. Does the method still find the same answer, and does it take a different number of steps?'
          ]
        },
        {
          title: 'Normal modes of a chain of masses',
          explain: [
            'Three 1 kg masses sit between four springs of 100 N/m. Each mass feels the springs on both sides, so the matrix has 2k/m on the diagonal and −k/m next to it. `np.eye(n, k=1)` puts ones just above the diagonal.',
            '`np.linalg.eigh` is the eigenvalue solver for symmetric matrices: faster, more accurate, and it always gives real eigenvalues in increasing order. Each eigenvalue is ω² for one mode, so `np.sqrt` gives the angular frequency.',
            'An eigenvector is only fixed up to a multiple, and different computers may return v or −v. Making the first entry positive and dividing by it gives the same tidy shape everywhere: 1 : √2 : 1, then 1 : 0 : −1, then 1 : −√2 : 1.',
            'The chart draws each mode with the fixed walls at both ends. More wiggles mean a higher frequency, just like the harmonics of a guitar string.'
          ],
          code: `import numpy as np
from bedrock import plot, show

# wall - spring - mass - spring - mass - spring - mass - spring - wall
n, k, m = 3, 100.0, 1.0           # N/m and kg
K = (2 * np.eye(n) - np.eye(n, k=1) - np.eye(n, k=-1)) * k / m
for row in K:
    print('  '.join(f'{x:6.1f}' for x in row))

vals, vecs = np.linalg.eigh(K)    # eigh: for symmetric matrices
for j in range(n):
    w = np.sqrt(vals[j])          # x'' = -K x  gives  omega^2 = lambda
    v = vecs[:, j] * np.sign(vecs[0, j])   # fix the sign: first > 0
    shape = np.round(v / v[0], 3) + 0.0    # + 0.0 turns -0.0 into 0.0
    print(f'mode {j + 1}: omega = {w:6.3f} rad/s, f = {w/(2*np.pi):.3f}'
          ' Hz, shape ' + ', '.join(f'{s:6.3f}' for s in shape))
    pos = np.arange(n + 2)        # the walls sit at 0 and n + 1
    plot(pos, np.concatenate([[0], v, [0]]), label=f'mode {j + 1}')
show(title='Normal modes of three masses on springs',
     xlabel='position along the chain', ylabel='relative displacement')`,
          output: ` 200.0  -100.0     0.0
-100.0   200.0  -100.0
   0.0  -100.0   200.0
mode 1: omega =  7.654 rad/s, f = 1.218 Hz, shape  1.000,  1.414,  1.000
mode 2: omega = 14.142 rad/s, f = 2.251 Hz, shape  1.000,  0.000, -1.000
mode 3: omega = 18.478 rad/s, f = 2.941 Hz, shape  1.000, -1.414,  1.000`,
          tryThis: [
            'Set `n = 2` and check you get the two modes from Lecture 4: 10 rad/s with shape 1, 1 and 17.3 rad/s with shape 1, −1.',
            'Try `n = 10` and plot only the first three modes. What shapes do they make, and what curve do they look like?',
            'Make the middle mass 2 kg by dividing the middle row of `K` by 2, then use `np.linalg.eig`, because the matrix is no longer symmetric. How do the frequencies and shapes change?'
          ]
        },
        {
          title: 'Ranking linked pages with an eigenvector',
          explain: [
            'Each page shares one “vote” equally among the pages it links to, so column i of `M` holds 1 ÷ (number of links) in the rows of its targets. Each column adds up to 1.',
            'A reader follows a link with chance 0.85 or jumps to a random page otherwise, which gives `G`. A page’s rank is the share of time a reader spends there in the long run: the eigenvector of `G` with eigenvalue 1, scaled to add up to 1.',
            'The power method finds the same ranks by letting readers flow for 50 steps. The second largest |eigenvalue| (here 0.601) sets the speed: the error shrinks by that factor each step, so 50 steps is plenty.',
            'C ranks highest because four pages link to it. A is second although only two pages link to it, because one of them is C, which gives all of its vote to A: links from important pages count for more.'
          ],
          code: `import numpy as np
from bedrock import bar, show

# links[i] = the pages that page i links to (5 pages, A to E)
names = ['A', 'B', 'C', 'D', 'E']
links = {0: [1, 2], 1: [2], 2: [0], 3: [0, 2, 4], 4: [2, 3]}
n, d = len(names), 0.85           # d: chance a reader follows a link

M = np.zeros((n, n))
for i, outs in links.items():
    for j in outs:
        M[j, i] = 1 / len(outs)   # column i shares page i's vote
G = d * M + (1 - d) / n           # sometimes jump to a random page

vals, vecs = np.linalg.eig(G)
i = np.argmin(np.abs(vals - 1))   # the eigenvalue equal to 1
rank = np.abs(vecs[:, i].real)
rank = rank / rank.sum()          # scale so the ranks add up to 1
print(f'eigenvalue {vals[i].real:.4f}; ranks: '
      + ', '.join(f'{p} {r:.3f}' for p, r in zip(names, rank)))

x = np.full(n, 1 / n)             # power method: start everyone equal
for step in range(50):
    x = G @ x
print('power method after 50 steps: '
      + ', '.join(f'{p} {r:.3f}' for p, r in zip(names, x)))
second = sorted(np.abs(vals))[-2]
print(f'second largest |eigenvalue| {second:.3f} sets the speed')

bar(names, rank, label='page rank')
show(title='Ranking five linked pages', xlabel='page', ylabel='rank')`,
          output: `eigenvalue 1.0000; ranks: A 0.357, B 0.182, C 0.369, D 0.049, E 0.044
power method after 50 steps: A 0.357, B 0.182, C 0.369, D 0.049, E 0.044
second largest |eigenvalue| 0.601 sets the speed`,
          tryThis: [
            'Add a link from C to D (`2: [0, 3]`). Predict which ranks rise before you run it.',
            'Set `d = 0.5`. How do the ranks change, and how much faster does the power method settle?',
            'Use the weather matrix `[[0.8, 0.4], [0.2, 0.6]]` as `G` and check the long-run share of dry days is 2/3.'
          ]
        }
      ]
    }
  }
};
