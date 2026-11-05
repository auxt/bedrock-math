import type { TopicDeep } from './types';

// integ, odes, matrices, newton.
export const DEEP_9: Record<string, TopicDeep> = {
  integ: {
    lectures: [
      {
        title: 'Lecture 1: Adding up thin strips',
        summary: 'Estimate a total from a changing rate by cutting its graph into strips, and say whether the estimate is too high or too low.',
        blocks: [
          { t: 'p', text: 'Integration answers one question: if you know how fast something is happening at every moment, how much happens altogether? At a steady 5 m/s for 4 s you travel 5 × 4 = 20 m. On a speed–time graph that product is the **area** of a rectangle 4 wide and 5 tall. Speed × time = distance has become height × width = area.' },
          { t: 'p', text: 'When the speed keeps changing there is no single height to multiply by, so cut the time into thin **strips**. In a thin strip the speed hardly changes, so the strip is almost a rectangle whose area is almost the distance covered. Adding the strips gives a **Riemann sum**, `Σ f(xᵢ) × Δx`, where Δx is the width of each strip and f(xᵢ) is the height chosen for it.' },
          { t: 'visual', v: { kind: 'graph', plot: 'area-under' } },
          { t: 'p', text: 'The picture shades the area under `y = x²` from x = 1 to x = 3. Because this curve is rising, a rectangle whose height comes from the **left** edge of its strip sits under the curve: left sums are too low. Heights from the **right** edge poke above the curve: right sums are too high. The true area is trapped between them.' },
          { t: 'example', title: 'Trapping an area between two sums', question: 'Estimate the area under y = x² from x = 1 to x = 3 using 4 strips, first with left edges and then with right edges.', steps: [
            'Strip width: (3 − 1) ÷ 4 = 0.5, so the strips start at x = 1, 1.5, 2 and 2.5.',
            'Left heights: 1² = 1, 1.5² = 2.25, 2² = 4 and 2.5² = 6.25. They add to 13.5, and 13.5 × 0.5 = 6.75.',
            'Right heights: 2.25, 4, 6.25 and 3² = 9. They add to 21.5, and 21.5 × 0.5 = 10.75.',
            'The curve rises all the way, so the left sum is too low and the right sum too high: 6.75 < area < 10.75.',
            'The gap between them is (9 − 1) × 0.5 = 4: last height minus first, times the width. Doubling the number of strips halves the gap.'
          ], answer: 'The area lies between 6.75 and 10.75 square units' },
          { t: 'p', text: 'A better choice is the height at the **middle** of each strip: 1.25², 1.75², 2.25² and 2.75² add to 17.25, and 17.25 × 0.5 = 8.625. Each midpoint rectangle overshoots on one side and falls short on the other, so the errors largely cancel. Lecture 2 shows the exact answer is 26/3 ≈ 8.667.' },
          { t: 'note', text: 'The total is the **area**, not the height. The speed at the end of a journey says nothing about how far you went.' },
          { t: 'p', text: 'Units are a quick check: area under a graph has units of (y-units) × (x-units), so m/s × s = m, kW × h = kWh and litres per minute × minutes = litres.' },
          { t: 'check', q: 'A cyclist’s speed is 4 m/s at t = 0, 6 m/s at t = 10 s and 7 m/s at t = 20 s, rising the whole time. With two 10-second strips and left edges, estimate the distance. Is it too high or too low?', a: '4 × 10 + 6 × 10 = 100 m. The speed is rising, so each left-edge rectangle sits under the graph: 100 m is an underestimate. Right edges give 6 × 10 + 7 × 10 = 130 m, an overestimate.' }
        ]
      },
      {
        title: 'Lecture 2: The definite integral and the fundamental theorem',
        summary: 'Explain why the area under a curve comes from reversing differentiation, and evaluate a definite integral as F(b) − F(a).',
        blocks: [
          { t: 'p', text: 'Make the strips thinner and the left and right sums squeeze together, both heading for one number. That limit is the **definite integral** `∫ₐᵇ f(x) dx`. The ∫ sign is a stretched S for “sum”, f(x) is the height of a strip, dx stands for its vanishingly small width, and a and b are the **limits**: where the area starts and stops.' },
          { t: 'p', text: 'Adding millions of strips by hand is hopeless, so we need a shortcut. Let A(x) be the area under f from a fixed start a up to a moving end x. Push the end on by a small amount h. The extra sliver of area is almost a rectangle of height f(x) and width h, so `A(x + h) − A(x) ≈ f(x) × h`.' },
          { t: 'p', text: 'Divide by h: `(A(x + h) − A(x)) ÷ h ≈ f(x)`. The left side is exactly the chord gradient you met when learning to differentiate, and as h shrinks to 0 it becomes A′(x). So `A′(x) = f(x)`: the rate at which area piles up is the height of the curve. That makes sense: where the curve is tall, each step to the right adds a lot of area.' },
          { t: 'p', text: 'This is the **fundamental theorem of calculus**. It says the area function is an **antiderivative** of f: a function whose derivative is f. Any two antiderivatives differ only by a constant, because they have the same gradient everywhere. Since A(a) = 0, if F is any antiderivative then A(x) = F(x) − F(a), and so `∫ₐᵇ f(x) dx = F(b) − F(a)`, often written `[F(x)]ₐᵇ`.' },
          { t: 'example', title: 'An exact area in three lines', question: 'Evaluate ∫₀² (3x² + 1) dx and check that the answer is sensible.', steps: [
            'Find an antiderivative: 3x² comes from differentiating x³, and 1 comes from x, so F(x) = x³ + x.',
            'Check by differentiating: F′(x) = 3x² + 1 ✓',
            'F(2) = 8 + 2 = 10 and F(0) = 0, so the integral is 10 − 0 = 10.',
            'Sense check: across [0, 2] the curve rises from 1 to 13, so the area lies between 2 × 1 = 2 and 2 × 13 = 26.',
            'The curve bends upwards, so it sits below the straight line joining its ends. The area must be less than that trapezium, 2 × (1 + 13) ÷ 2 = 14 ✓'
          ], answer: '10 square units' },
          { t: 'p', text: 'The same method finishes Lecture 1. An antiderivative of x² is x³ ÷ 3, so the area from 1 to 3 is 9 − 1/3 = 26/3 ≈ 8.667: between the left sum 6.75 and the right sum 10.75, and very close to the midpoint estimate 8.625.' },
          { t: 'note', text: 'Differentiation and integration undo each other. Differentiate an amount and you get its rate; integrate a rate and you get the amount. That is why integrating speed gives distance, power gives energy and flow rate gives volume.' },
          { t: 'check', q: 'Find ∫₁³ 2x dx using an antiderivative, then check it with geometry.', a: 'F(x) = x², so the integral is 9 − 1 = 8. Under y = 2x from 1 to 3 the region is a trapezium with parallel sides 2 and 6 and width 2: (2 + 6) ÷ 2 × 2 = 8 ✓' }
        ]
      },
      {
        title: 'Lecture 3: A toolkit of antiderivatives',
        summary: 'Integrate powers, exponentials, 1/x, sines and cosines, find the constant of integration, and check every answer by differentiating.',
        blocks: [
          { t: 'p', text: 'Because integration undoes differentiation, every derivative you know hands you an integral. Differentiating xⁿ⁺¹ gives (n + 1)xⁿ, so to get back to plain xⁿ you must divide by n + 1: `∫xⁿ dx = xⁿ⁺¹ ÷ (n + 1) + C`, for any n except −1. The two classic slips are differentiating by mistake (x² → 2x) and raising the power without dividing (x² → x³). One habit cures both: differentiate your answer and see whether you get back what you started with.' },
          { t: 'p', text: 'The **constant of integration** C is there because x³ + 5 and x³ − 2 both differentiate to 3x². An indefinite integral is a whole family of curves, each a vertical shift of the others. One known point, an **initial condition**, picks out a single member. In a definite integral the C cancels in F(b) − F(a), so it can be left out.' },
          { t: 'p', text: 'Integrals of sums are sums of integrals, and constant multiples come out in front. The rest of the toolkit is read straight off derivatives: `∫eᵏˣ dx = eᵏˣ ÷ k + C`, because eᵏˣ differentiates to keᵏˣ. `∫(1/x) dx = ln|x| + C` fills the n = −1 gap, where the power rule would divide by 0. And with x in radians, `∫cos(kx) dx = sin(kx) ÷ k + C` and `∫sin(kx) dx = −cos(kx) ÷ k + C`.' },
          { t: 'example', title: 'Term by term, then fix C', question: 'Find ∫(6x² − 4x + 5) dx, then find the curve with this gradient that passes through (1, 10).', steps: [
            'Raise each power by one and divide by the new power: 6x² → 6 × x³ ÷ 3 = 2x³, −4x → −4 × x² ÷ 2 = −2x², and 5 → 5x.',
            'So ∫(6x² − 4x + 5) dx = 2x³ − 2x² + 5x + C.',
            'Check by differentiating: 6x² − 4x + 5 ✓',
            'Through (1, 10): 2 − 2 + 5 + C = 10, so C = 5.'
          ], answer: 'y = 2x³ − 2x² + 5x + 5' },
          { t: 'example', title: 'A fractional power', question: 'Evaluate ∫₁⁴ √x dx.', steps: [
            'Write √x as x^(1/2). Raising the power by one gives x^(3/2), and dividing by 3/2 means multiplying by 2/3.',
            'F(x) = (2/3)x^(3/2). Check: (2/3) × (3/2)x^(1/2) = √x ✓',
            '4^(3/2) = (√4)³ = 8 and 1^(3/2) = 1, so the integral is (2/3) × (8 − 1) = 14/3.'
          ], answer: '14/3 ≈ 4.67' },
          { t: 'p', text: 'In mechanics the constants have meaning. Velocity is the integral of acceleration and position is the integral of velocity, so the first C is the starting velocity and the second is the starting position. Integrating a = −9.81 m/s² twice is how the familiar `s = ut + ½at²` is born.' },
          { t: 'check', q: 'Find ∫(e^(2x) + 1/x) dx and check it by differentiating.', a: '½e^(2x) + ln|x| + C. Differentiating gives ½ × 2e^(2x) + 1/x = e^(2x) + 1/x ✓' }
        ]
      },
      {
        title: 'Lecture 4: Signed area and the trapezium rule',
        summary: 'Treat area below the axis as negative, and estimate integrals that have no formula with the trapezium rule and its error.',
        blocks: [
          { t: 'p', text: 'Where a graph dips below the x-axis its height is negative, so each strip there has negative area. A definite integral therefore gives **signed area**: the area above the axis minus the area below. In mechanics this is exactly right. Negative velocity means moving backwards, and `∫v dt` is the **displacement**, the overall change in position, not the distance travelled.' },
          { t: 'example', title: 'There and back again', question: 'A toy train moves along a straight track with velocity v = 4 − 2t m/s for 0 ≤ t ≤ 4 s. Find its displacement and the total distance it travels.', steps: [
            'v = 0 when t = 2, so the train goes forwards for 0 < t < 2 and backwards for 2 < t < 4.',
            'An antiderivative of 4 − 2t is s(t) = 4t − t².',
            'Displacement: s(4) − s(0) = (16 − 16) − 0 = 0. The train ends where it started.',
            'Split at t = 2: s(2) − s(0) = 8 − 4 = 4 m forwards, then s(4) − s(2) = 0 − 4 = −4 m, which is 4 m back.',
            'Distance travelled adds the sizes: 4 + 4 = 8 m.'
          ], answer: 'Displacement 0 m, distance travelled 8 m' },
          { t: 'p', text: 'Many integrals have no antiderivative made of familiar functions. The bell-curve function e^(−x²) is the famous one, and data from a sensor has no formula at all. So we go back to strips, but join neighbouring points with straight lines instead of flat tops. Each strip becomes a **trapezium**, and with n strips of width h and heights y₀, y₁, …, yₙ the **trapezium rule** is `T = (h ÷ 2) × (y₀ + 2y₁ + 2y₂ + … + 2yₙ₋₁ + yₙ)`. Every inner height counts twice because two trapeziums share it.' },
          { t: 'example', title: 'An integral with no formula', question: 'Estimate ∫₀¹ e^(−x²) dx with the trapezium rule and 4 strips.', steps: [
            'h = 0.25, so the heights are taken at x = 0, 0.25, 0.5, 0.75 and 1.',
            'Heights to 6 decimal places: 1, 0.939413, 0.778801, 0.569783 and 0.367879.',
            'The two ends add to 1.367879. The inner heights doubled: 2 × (0.939413 + 0.778801 + 0.569783) = 4.575994.',
            'T = 0.125 × (1.367879 + 4.575994) = 0.125 × 5.943873 ≈ 0.742984.'
          ], answer: 'About 0.7430. The true value is 0.746824…, so the error is about 0.0038' },
          { t: 'p', text: 'How good is it? For a smooth curve the trapezium error is roughly proportional to h². Halve the strip width and the error falls about four times: with 8 strips the estimate is 0.745866, an error of 0.00096, almost exactly a quarter of 0.0038. Knowing how the error shrinks lets an engineer choose h for the accuracy needed, which is what numerical integration in simulation software does.' },
          { t: 'note', text: 'Signed area answers “what is the net change?” Total area answers “how much happened?” Decide which one the question wants before integrating, and for the second, split the integral wherever the graph crosses the axis.' },
          { t: 'check', q: 'Use the trapezium rule with 2 strips (h = 0.5) to estimate ∫₀¹ e^(−x²) dx. How does its error compare with the 4-strip error?', a: 'T = 0.25 × (1 + 2 × 0.778801 + 0.367879) = 0.25 × 2.925481 ≈ 0.731370. The error is 0.746824 − 0.731370 ≈ 0.0155, about four times the 4-strip error of 0.0038, as the h² rule predicts.' }
        ]
      }
    ],
    scenarios: [
      {
        title: 'Squashing a car’s suspension spring',
        field: 'physics',
        setup: 'A car’s front coil spring has stiffness k = 25 000 N/m: by Hooke’s law, squashing it by x metres takes a force of `F = kx` newtons. When a passenger climbs in, the spring compresses by 8 cm. A pothole then pushes it further, from 8 cm to 12 cm. How much work is done on the spring in each stage?',
        steps: [
          'Work = force × distance only when the force is constant. Here the force grows from 0 to 25 000 × 0.08 = 2000 N, so the work is the area under the force–compression graph: `W = ∫ kx dx` from x = 0 to x = 0.08.',
          'An antiderivative of kx is ½kx², so W = ½ × 25 000 × 0.08² = 12 500 × 0.0064 = 80 J.',
          'Geometry check: the graph is a straight line through the origin, so the region is a triangle with base 0.08 m and height 2000 N. Its area is ½ × 0.08 × 2000 = 80 J ✓',
          'For the pothole, integrate from 0.08 to 0.12: ½k(0.12² − 0.08²) = 12 500 × (0.0144 − 0.0064) = 12 500 × 0.008 = 100 J.',
          'The force during the pothole stage rises from 2000 N to 25 000 × 0.12 = 3000 N, so its average is 2500 N, and 2500 × 0.04 = 100 J ✓'
        ],
        result: 'Settling under the passenger stores 80 J in the spring. The pothole’s extra 4 cm stores a further 100 J, more than the first 8 cm did, and much of that energy is turned into heat by the shock absorber.',
        insight: 'The classic mistake multiplies the final force by the distance: 2000 N × 0.08 m = 160 J, double the truth, because it uses the height of the graph instead of the area under it. Integrating also shows why spring energy ½kx² grows with the square of the compression: the last few centimetres are the hardest, which is why suspensions need dampers as well as springs.'
      },
      {
        title: 'A day’s energy from roof solar panels',
        field: 'engineering',
        setup: 'On a clear June day, the power from a roof of solar panels is modelled as `P(t) = 3 sin(π(t − 6) ÷ 14)` kW, where t is the time in hours on the 24-hour clock. Output starts at 06:00, peaks at 3 kW at 13:00 and stops at 20:00. A typical household uses about 8 kWh of electricity a day. How much energy do the panels deliver?',
        steps: [
          'Energy is the area under the power–time graph, and kW × hours = kWh, so E = ∫₆²⁰ P(t) dt.',
          'Use `∫sin(kx) dx = −cos(kx) ÷ k` with k = π/14: an antiderivative of P is −3 × (14/π) × cos(π(t − 6) ÷ 14) = −(42/π) cos(π(t − 6) ÷ 14).',
          'At t = 20 the cosine is cos π = −1; at t = 6 it is cos 0 = 1. So E = −(42/π) × (−1 − 1) = 84/π ≈ 26.7 kWh.',
          'Check against the inverter’s hourly readings: the trapezium rule on the 15 readings from 06:00 to 20:00 gives 26.6 kWh, within half a per cent.',
          'Average power over the 14 hours: 26.7 ÷ 14 ≈ 1.91 kW, which is 2/π ≈ 0.64 of the 3 kW peak.'
        ],
        result: 'The panels deliver about 26.7 kWh on this day, more than three times the household’s daily use of about 8 kWh. The surplus could heat water or charge a home battery.',
        insight: 'Multiplying the peak by the hours of daylight, 3 × 14 = 42 kWh, overestimates by more than half, because the panels run at full power only around midday. A sine-shaped hump averages 2/π of its peak, a handy rule for engineers. On a cloudy day there is no neat formula, but the trapezium rule on the logged readings still gives the energy.'
      },
      {
        title: 'Output from a team learning a new process',
        field: 'economics',
        setup: 'A workshop team of 6 starts assembling a new design of garden bench frame. As they learn, their output rate is modelled as `r(t) = 120 − 80e^(−0.5t)` frames per hour, t hours into an 8-hour shift. The planners need the total output for the first shift and the labour time per frame, compared with working at full speed all day.',
        steps: [
          'The rate starts at 120 − 80 = 40 frames per hour and climbs towards 120. The total is the area under the rate graph: N = ∫₀⁸ r(t) dt.',
          'Antiderivative: 120 → 120t, and −80e^(−0.5t) → −80 × e^(−0.5t) ÷ (−0.5) = 160e^(−0.5t).',
          'N = (120 × 8 + 160e^(−4)) − (0 + 160e⁰) = 960 − 160(1 − e^(−4)).',
          'e^(−4) ≈ 0.018316, so 160 × 0.981684 ≈ 157.07, and N ≈ 960 − 157.07 = 802.9, about 803 frames.',
          'Labour: 6 people × 8 h = 48 labour hours = 2880 labour minutes. 2880 ÷ 802.9 ≈ 3.6 minutes per frame. At the full 120 frames per hour it would be 2880 ÷ 960 = 3.0 minutes.'
        ],
        result: 'The first shift produces about 803 frames, at about 3.6 labour minutes each. Learning the process takes away about 157 frames compared with working at full speed for all 8 hours.',
        insight: 'Planning with the rate at the end of the shift, 118.5 per hour × 8 ≈ 948 frames, promises 145 frames that never appear. Planning with the starting rate, 40 × 8 = 320, is out by more than half the other way. Only the area gets it right. The 157 missing frames are themselves an area: the gap between the line r = 120 and the learning curve.'
      },
      {
        title: 'Will the water butt overflow?',
        field: 'everyday',
        setup: 'During a summer storm, a garden weather station logs the rain rate every 30 minutes: 0, 2, 6, 10, 7, 3 and 0 mm per hour, over 3 hours. A 40 m² section of roof drains into a 200-litre water butt. How much rain fell, and does the butt overflow?',
        steps: [
          'Rain depth is the area under the rate–time graph (mm per hour × hours = mm). There is no formula, so use the trapezium rule with h = 0.5 hours.',
          'The ends are 0 and 0. The inner readings add to 2 + 6 + 10 + 7 + 3 = 28, doubled to 56. T = (0.5 ÷ 2) × 56 = 14 mm.',
          'Volume landing on the roof: 40 m² × 0.014 m = 0.56 m³ = 560 litres, since 1 m³ = 1000 litres.',
          'The butt fills after 200 litres = 0.2 m³, which is 0.2 ÷ 40 = 0.005 m = 5 mm of rain.',
          'Running total: the first half hour gives 0.25 × (0 + 2) = 0.5 mm, the second 0.25 × (2 + 6) = 2 mm (total 2.5 mm) and the third 0.25 × (6 + 10) = 4 mm (total 6.5 mm). The 5 mm mark is passed during the third half hour, about 1 hour 20 minutes in.'
        ],
        result: 'About 14 mm of rain fell, sending 560 litres off the roof. The butt overflows about 1 hour 20 minutes into the storm, and roughly 360 litres goes down the drain.',
        insight: 'Multiplying the peak rate by the time, 10 × 3 = 30 mm, more than doubles the rain, because each reading is a rate, not an amount. The trapezium rule also assumes the rate changes in straight lines between readings: a short, fierce burst between two half-hourly readings would be missed, which is why storm gauges log every minute.'
      }
    ],
    python: {
      intro: 'A computer integrates the way Lecture 1 does: it cuts the range into strips and adds them up, millions of times faster than by hand. numpy makes this neat, because `f(x)` on a whole array of x values gives every strip height at once and `np.sum` adds them. These examples compare left, right and midpoint sums, measure how fast the trapezium rule’s error shrinks, and build a running total of distance from speed.',
      examples: [
        {
          title: 'Left, right and midpoint sums',
          explain: [
            '`h * np.arange(n)` gives the offset of the left edge of every strip, so `left` is an array of all n left edges. Shifting by 0, half or a whole strip width chooses where each height is measured.',
            '`np.sum(f(x)) * h` is the Riemann sum Σ f(xᵢ) × Δx in one line: every height, times the common width.',
            'The error columns show the pattern: the left-sum error falls about 4 times when n goes up 4 times (error ∝ 1/n), while the midpoint error falls about 16 times (error ∝ 1/n²).'
          ],
          code: `import numpy as np

def riemann(f, a, b, n, where):
    h = (b - a) / n
    left = a + h * np.arange(n)          # left edge of every strip
    shift = {'left': 0.0, 'mid': 0.5, 'right': 1.0}[where]
    x = left + shift * h                 # where each height is measured
    return float(np.sum(f(x)) * h)       # add up height x width

f = lambda x: x**2
exact = 26 / 3
print(f'exact area = {exact:.6f}')
print('    n      left     right       mid   left err    mid err')
for n in [4, 16, 64, 256]:
    L = riemann(f, 1, 3, n, 'left')
    R = riemann(f, 1, 3, n, 'right')
    M = riemann(f, 1, 3, n, 'mid')
    print(f'{n:5d}  {L:8.4f}  {R:8.4f}  {M:8.4f}'
          f'  {exact - L:9.2e}  {exact - M:9.2e}')`,
          output: `exact area = 8.666667
    n      left     right       mid   left err    mid err
    4    6.7500   10.7500    8.6250   1.92e+00   4.17e-02
   16    8.1719    9.1719    8.6641   4.95e-01   2.60e-03
   64    8.5420    8.7920    8.6665   1.25e-01   1.63e-04
  256    8.6354    8.6979    8.6667   3.12e-02   1.02e-05`,
          tryThis: [
            'Change `f` to `lambda x: np.sqrt(x)` and the limits to 1 and 4: the sums should close in on 14/3 ≈ 4.6667.',
            'Print `(L + R) / 2` as another column. It is the trapezium rule: is it closer than the midpoint sum, or further away?',
            'Integrate `lambda x: 4 - 2 * x` from 0 to 4 with `exact = 0`. Why is the midpoint sum exactly 0 for every n, while the left and right sums are 16/n and −16/n?'
          ]
        },
        {
          title: 'The trapezium rule and its h² error',
          explain: [
            '`np.linspace(a, b, n + 1)` gives the n + 1 points that n strips need, from a to b inclusive. `y[1:-1]` picks out the inner heights, which are doubled.',
            'There is no antiderivative of e^(−x²) in familiar functions, but mathematicians have tabulated it: `math.erf` (the “error function”) is defined by this very integral, so it supplies the true value to compare with.',
            'Each time n doubles, h halves and the error shrinks by a factor of 4.00: the signature of an h² method. The rule underestimates here because the curve bends downwards over most of the range, so the straight tops sit below it.'
          ],
          code: `import math
import numpy as np

def trapezium(f, a, b, n):
    x = np.linspace(a, b, n + 1)         # n strips need n + 1 points
    y = f(x)
    h = (b - a) / n
    return float(h / 2 * (y[0] + 2 * np.sum(y[1:-1]) + y[-1]))

f = lambda x: np.exp(-x**2)
exact = math.sqrt(math.pi) / 2 * math.erf(1)
print(f'true value       {exact:.8f}')
prev = None
for n in [2, 4, 8, 16, 32]:
    T = trapezium(f, 0, 1, n)
    err = exact - T
    ratio = '' if prev is None else f'shrank x{prev / err:.2f}'
    print(f'n = {n:2d}  T = {T:.8f}  error {err:.2e}  {ratio}')
    prev = err`,
          output: `true value       0.74682413
n =  2  T = 0.73137025  error 1.55e-02
n =  4  T = 0.74298410  error 3.84e-03  shrank x4.02
n =  8  T = 0.74586561  error 9.59e-04  shrank x4.01
n = 16  T = 0.74658460  error 2.40e-04  shrank x4.00
n = 32  T = 0.74676425  error 5.99e-05  shrank x4.00`,
          tryThis: [
            'How many strips do you need for an error below 0.000001? Use the factor of 4 to predict it, then test your prediction.',
            'Simpson’s rule combines two trapezium answers: print `(4 * trapezium(f, 0, 1, 8) - trapezium(f, 0, 1, 4)) / 3` and count its correct digits.',
            'Integrate `np.sin` from 0 to `math.pi`. The exact answer is 2: does the error still shrink by 4 each time?'
          ]
        },
        {
          title: 'Distance as a running total of area',
          explain: [
            'The scooter’s speed `v = 6(1 − e^(−t/8))` m/s is sampled every half second. `(v[:-1] + v[1:]) / 2 * dt` is the area of every trapezium strip at once.',
            '`np.cumsum` adds the strips one after another, so `d[k]` is the area from 0 up to time t[k]: the area function A(x) from Lecture 2, built numerically. The exact column comes from integrating by hand: 6t − 48(1 − e^(−t/8)).',
            'The last column and the second line on the chart show the classic mistake, current speed × time. It overshoots badly because the scooter was slower earlier on.'
          ],
          code: `import numpy as np
from bedrock import plot, show

t = np.linspace(0, 60, 121)              # a reading every 0.5 s
v = 6 * (1 - np.exp(-t / 8))             # scooter speed in m/s
dt = t[1] - t[0]
strips = (v[:-1] + v[1:]) / 2 * dt       # trapezium area of each strip
d = np.concatenate(([0.0], np.cumsum(strips)))   # running total
exact = 6 * t - 48 * (1 - np.exp(-t / 8))

print('time   speed   distance   exact   speed x time')
for k in range(0, 121, 20):
    print(f'{t[k]:4.0f}s  {v[k]:4.2f}   {d[k]:7.2f}m  {exact[k]:7.2f}m'
          f'  {v[k] * t[k]:7.2f}m')

plot(t, d, label='area under speed graph')
plot(t, v * t, label='speed now x time (wrong)')
show(title='Distance is the running area', xlabel='time (s)',
     ylabel='distance (m)')`,
          output: `time   speed   distance   exact   speed x time
   0s  0.00      0.00m     0.00m     0.00m
  10s  4.28     25.74m    25.75m    42.81m
  20s  5.51     75.93m    75.94m   110.15m
  30s  5.86    133.11m   133.13m   175.77m
  40s  5.96    192.31m   192.32m   238.38m
  50s  5.99    252.08m   252.09m   299.42m
  60s  6.00    312.01m   312.03m   359.80m`,
          tryThis: [
            'Make the scooter brake after 40 s by adding `v[t > 40] *= np.exp(-(t[t > 40] - 40) / 4)` just after the line that sets `v`. Does the distance curve level off? (The exact column no longer applies.)',
            'Sample every 5 s instead with `np.linspace(0, 60, 13)` and loop over `range(0, 13, 2)`. How much does the 60 s distance change?',
            'Plot `v` on its own chart with a second `show()` and check that the distance curve is steepest where the speed is highest.'
          ]
        }
      ]
    }
  },

  odes: {
    lectures: [
      {
        title: 'Lecture 1: Equations about rates',
        summary: 'Read a differential equation as a rule about change, and check whether a function solves it by substituting.',
        blocks: [
          { t: 'p', text: 'Until now you have started with a function and differentiated it. Nature usually hands us the problem the other way round. What we know is **how fast** something changes, and that rate depends on the thing itself. The more bacteria there are, the faster new ones appear: `dN/dt = kN`. A hot drink cools faster the hotter it is than the room: `dT/dt = −k(T − Tᵣ)`, where Tᵣ is the room temperature.' },
          { t: 'p', text: 'Any equation linking a function with its derivatives is a **differential equation**. It is **ordinary** (an ODE) when there is a single input variable, usually time t, and **first-order** when only the first derivative appears. Second-order equations, containing d²x/dt², describe springs and swings, and they come later.' },
          { t: 'p', text: 'Read `dN/dt = 0.3N` carefully. It says that at every instant N is growing at 30% of its **current** size per unit of time. It does not say N goes up by 0.3 each unit of time, or by a fixed 30% of the starting value. Because the rule keeps being applied to the current amount, the growth compounds: the more there is, the faster it grows.' },
          { t: 'example', title: 'Checking a solution by substituting', question: 'Show that y = 5e^(−0.2t) solves dy/dt = −0.2y with y(0) = 5, and find y when t = 10.', steps: [
            'Differentiate the proposed solution: dy/dt = 5 × (−0.2)e^(−0.2t) = −e^(−0.2t).',
            'Work out the right-hand side: −0.2y = −0.2 × 5e^(−0.2t) = −e^(−0.2t). The two sides agree for every t ✓',
            'Starting value: y(0) = 5e⁰ = 5 ✓',
            'At t = 10: y = 5e^(−2) ≈ 5 × 0.135335 ≈ 0.677.'
          ], answer: 'It is a solution, and y(10) ≈ 0.677' },
          { t: 'p', text: 'A first-order ODE `dy/dt = f(t, y)` gives the gradient at every point of the (t, y) plane without giving the curve. Draw a short dash with the right gradient at many points and you get a **direction field**. Solution curves follow the dashes like leaves floating on a stream. Each starting point leads to its own curve, which is why an ODE has a whole family of solutions and needs an **initial condition** to pick one.' },
          { t: 'note', text: 'A differential equation is a recipe for the gradient, not a formula for the answer. Solving it means finding a curve that obeys the recipe everywhere and passes through the starting point.' },
          { t: 'check', q: 'Does y = 4 + 3t solve dy/dt = 0.75y with y(0) = 4?', a: 'No. Its gradient is always 3, but 0.75y = 0.75(4 + 3t) = 3 + 2.25t, which equals 3 only at t = 0. Adding the same amount each step is not growth in proportion to size. The real solution is y = 4e^(0.75t).' }
        ]
      },
      {
        title: 'Lecture 2: Separating the variables',
        summary: 'Solve separable equations such as dy/dt = ky, fix the constant with an initial condition, and use doubling times and half-lives.',
        blocks: [
          { t: 'p', text: 'Many first-order equations have the form `dy/dt = g(t) × h(y)`: a part that depends only on t times a part that depends only on y. Then you can gather every y on one side and every t on the other, `(1 ÷ h(y)) dy = g(t) dt`, and integrate both sides. This is **separating the variables**. Splitting dy/dt as if it were a fraction looks like cheating, but it is shorthand for a correct argument using the chain rule.' },
          { t: 'p', text: 'The most important case is `dy/dt = ky`. Separate: `(1/y) dy = k dt`. Integrate both sides: ln|y| = kt + c, with one constant collecting both sides’ constants. Undo the natural log with e: |y| = eᶜ × e^(kt). Calling the constant A gives `y = Ae^(kt)`, and putting t = 0 shows that A is the starting value y(0).' },
          { t: 'p', text: 'Over any time interval of length 1 the amount is multiplied by eᵏ, whatever its size: that is what **exponential** growth (k > 0) or decay (k < 0) means. The **doubling time** solves e^(kT) = 2, so `T = ln 2 ÷ k`, and for decay the **half-life** is ln 2 ÷ |k|. Measuring one of these is usually how k is found in practice.' },
          { t: 'example', title: 'A growing culture', question: 'A bacterial culture doubles every 20 minutes and starts with 500 cells. Find k, the number of cells after 2 hours, and when it reaches 100 000.', steps: [
            'Doubling time 20 minutes: e^(20k) = 2, so k = ln 2 ÷ 20 ≈ 0.0347 per minute.',
            'So N = 500e^(0.0347t), which is the same as N = 500 × 2^(t/20).',
            '2 hours is 120 minutes, which is 6 doublings: N = 500 × 2⁶ = 32 000.',
            'For 100 000 cells: 2^(t/20) = 200, so t = 20 × ln 200 ÷ ln 2 ≈ 20 × 7.644 ≈ 152.9 minutes.'
          ], answer: 'k ≈ 0.0347 per minute; 32 000 cells after 2 hours; 100 000 cells after about 153 minutes' },
          { t: 'note', text: 'Find the constant after integrating, and keep it where the algebra puts it. ln y = kt + c gives y = eᶜe^(kt), so the constant **multiplies**. Writing y = e^(kt) + c is a common slip, and that function no longer solves the equation.' },
          { t: 'p', text: 'Separation works whenever the variables can be pulled apart, not just for dy/dt = ky. The check question below has a gradient that depends on both x and y, yet the same three moves (separate, integrate, fix the constant) solve it.' },
          { t: 'check', q: 'Solve dy/dx = 3x²y with y(0) = 2, and check your answer.', a: 'Separate: (1/y) dy = 3x² dx. Integrate: ln y = x³ + c, so y = Ae^(x³). y(0) = A = 2, so y = 2e^(x³). Check: dy/dx = 2 × 3x²e^(x³) = 3x² × y ✓' }
        ]
      },
      {
        title: 'Lecture 3: Settling towards a level',
        summary: 'Solve dy/dt = k(L − y) for cooling, charging and similar processes, and use its time constant.',
        blocks: [
          { t: 'p', text: 'Plenty of things do not grow for ever but settle towards a level L: a drink cooling to room temperature, a capacitor charging to its battery’s voltage, a falling object nearing its top speed when air resistance grows in proportion to speed. In each, the rate is proportional to how far there is still to go: `dy/dt = k(L − y)`, with k > 0.' },
          { t: 'p', text: 'The trick is to watch the **gap** D = L − y. Since L is constant, dD/dt = −dy/dt = −kD, which is Lecture 2’s equation. So the gap decays exponentially, D = D₀e^(−kt), and `y = L + (y₀ − L)e^(−kt)`. The same formula covers starting above the level (cooling) and below it (warming or charging).' },
          { t: 'visual', v: { kind: 'graph', plot: 'decay' } },
          { t: 'p', text: 'The picture shows `T = 20 + 70e^(−0.06t)`: a mug at 90 °C in a 20 °C room, with k = 0.06 per minute. At first the gap is 70 °C, so it cools at 0.06 × 70 = 4.2 °C per minute. As the gap shrinks so does the rate, and the curve flattens towards the dashed room-temperature line. The **time constant** τ = 1/k ≈ 16.7 minutes: every τ, the gap is multiplied by e^(−1) ≈ 0.37. After 3τ = 50 minutes only 5% of the gap, about 3.5 °C, is left.' },
          { t: 'example', title: 'How long until it is drinkable?', question: 'For the mug in the picture, find the temperature after 10 minutes and the time at which it reaches 40 °C.', steps: [
            'T = 20 + 70e^(−0.06t).',
            'At t = 10: e^(−0.6) ≈ 0.5488, so T ≈ 20 + 70 × 0.5488 ≈ 20 + 38.4 = 58.4 °C.',
            'For 40 °C: 70e^(−0.06t) = 20, so e^(−0.06t) = 2/7.',
            'Take natural logs: −0.06t = ln(2/7) ≈ −1.2528, so t ≈ 1.2528 ÷ 0.06 ≈ 20.9 minutes.',
            'Sense check: at the starting rate of 4.2 °C per minute, losing 50 °C would take under 12 minutes. The real time is longer because the cooling slows as the gap shrinks ✓'
          ], answer: 'About 58.4 °C after 10 minutes, and 40 °C after about 20.9 minutes' },
          { t: 'note', text: 'It is the **gap** that decays, not the temperature: T = T₀e^(−kt) would cool the drink all the way to 0 °C. And keep the minus sign: with k positive, e^(+kt) would heat the drink for ever.' },
          { t: 'p', text: 'Not every model is of this kind. **Logistic growth** `dN/dt = rN(1 − N/K)` behaves like dN/dt = rN while N is small, but the growth slows to nothing as N nears the **carrying capacity** K. It is still separable (using partial fractions), and gives the S-shaped curve N = K ÷ (1 + Ae^(−rt)) seen in populations and in the spread of new technologies.' },
          { t: 'check', q: 'A bottle of water from a 5 °C fridge is left in a 21 °C kitchen, with k = 0.04 per minute. Write a formula for its temperature and find it after 30 minutes.', a: 'L = 21 and the starting gap is 5 − 21 = −16, so T = 21 − 16e^(−0.04t). At t = 30: e^(−1.2) ≈ 0.3012, so T ≈ 21 − 4.8 = 16.2 °C.' }
        ]
      },
      {
        title: 'Lecture 4: Stepping along the slope with Euler and RK4',
        summary: 'Solve a differential equation numerically with Euler’s method, explain why its error is proportional to the step size, and see why RK4 does far better.',
        blocks: [
          { t: 'p', text: 'Most differential equations that matter cannot be solved with a formula: a skydiver with air resistance, a planet pulled by two stars, the weather. But every ODE `dy/dt = f(t, y)` tells you the gradient wherever you are, so you can **step**. From the point (tₙ, yₙ), follow the tangent for a short time h: `yₙ₊₁ = yₙ + h × f(tₙ, yₙ)`, and tₙ₊₁ = tₙ + h. Repeat. This is **Euler’s method**.' },
          { t: 'example', title: 'Euler by hand', question: 'Use Euler’s method on dy/dt = −0.5y, y(0) = 8, with step h = 1, to estimate y(3). Compare with the exact answer.', steps: [
            'Here f(t, y) = −0.5y, so each step is yₙ₊₁ = yₙ + 1 × (−0.5yₙ) = 0.5yₙ.',
            'y₁ = 4, y₂ = 2 and y₃ = 1.',
            'Exact: y = 8e^(−0.5t), so y(3) = 8e^(−1.5) ≈ 1.785. Euler’s error is about 0.785.',
            'With h = 0.5 each step multiplies by 1 − 0.5 × 0.5 = 0.75, and six steps give 8 × 0.75⁶ ≈ 1.424: an error of about 0.361, roughly half.'
          ], answer: 'Euler gives 1 with h = 1 and about 1.424 with h = 0.5; the true value is 1.785' },
          { t: 'p', text: 'Why so poor? Euler uses the gradient at the **start** of each step. This curve is steepest there and flattens as it goes, so every step overshoots downwards. Each step makes an error roughly proportional to h², and reaching a fixed time takes about 1/h steps, so the total error is roughly proportional to h. Euler is a **first-order** method: halve the step, halve the error. Six correct digits here would take hundreds of thousands of steps.' },
          { t: 'p', text: 'The **fourth-order Runge–Kutta** method, **RK4**, samples the gradient four times per step: k₁ at the start, k₂ at the midpoint using k₁, k₃ at the midpoint again using k₂, and k₄ at the end using k₃. It then steps with the weighted average `(k₁ + 2k₂ + 2k₃ + k₄) ÷ 6`, much as Simpson’s rule weights heights in integration. Its error is proportional to h⁴, so halving h cuts it about 16 times. On the example above, RK4 with h = 1 gives 1.7872, an error of about 0.002, roughly 370 times smaller than Euler’s.' },
          { t: 'note', text: 'Tiny steps are not free: each one is work, and rounding errors pile up. A smarter method beats a smaller step, which is why RK4 and its relatives sit inside most engineering and physics simulations.' },
          { t: 'p', text: 'Second-order equations, like the spring equation d²x/dt² = −ω²x, are handled by splitting them into two first-order equations, one for position and one for velocity, and stepping both together. That is the bridge to modelling oscillations.' },
          { t: 'check', q: 'Take two Euler steps of h = 0.1 for dy/dt = t + y with y(0) = 1. The exact solution is y = 2eᵗ − t − 1. How big is the error at t = 0.2?', a: 'y₁ = 1 + 0.1 × (0 + 1) = 1.1, then y₂ = 1.1 + 0.1 × (0.1 + 1.1) = 1.22. Exact: 2e^(0.2) − 1.2 ≈ 2.4428 − 1.2 = 1.2428, so the error is about 0.023.' }
        ]
      }
    ],
    scenarios: [
      {
        title: 'Dating an ancient hearth with carbon-14',
        field: 'physics',
        setup: 'Living wood keeps a steady level of radioactive carbon-14. Once a tree dies, its carbon-14 decays with a half-life of 5730 years, following `dN/dt = −λN`. Charcoal from an ancient hearth is measured to have 30% of the carbon-14 found in living wood. How old is it, and how much does a measurement error of ±1 percentage point matter?',
        steps: [
          'The solution is N = N₀e^(−λt). The half-life fixes λ: e^(−5730λ) = ½, so λ = ln 2 ÷ 5730 ≈ 0.000121 per year.',
          'Set N ÷ N₀ = 0.3: e^(−λt) = 0.3, so t = ln(1 ÷ 0.3) ÷ λ = 5730 × ln(1 ÷ 0.3) ÷ ln 2.',
          'ln(1 ÷ 0.3) ≈ 1.2040 and ln 2 ≈ 0.6931, so t ≈ 5730 × 1.2040 ÷ 0.6931 ≈ 9950 years.',
          'With 31% left: t = 5730 × ln(1 ÷ 0.31) ÷ ln 2 ≈ 9680 years. With 29% left: t ≈ 10 230 years.',
          'So ±1 percentage point in the measurement moves the date by about 270 to 280 years either way.'
        ],
        result: 'The charcoal is about 9950 years old, from a fire lit roughly 10 000 years ago, with an uncertainty of a few hundred years from this measurement alone.',
        insight: 'Exponential decay has no memory: the half-life is the same whether the sample is fresh or ancient. Treating the decay as linear, losing a steady half every 5730 years and so all of it after 11 460 years, would give 0.7 × 11 460 ≈ 8020 years, almost 2000 years too young. And because the curve flattens, very old samples have so little carbon-14 left that the method stops working beyond about 50 000 years.'
      },
      {
        title: 'Designing a hallway light timer',
        field: 'engineering',
        setup: 'A push-button light timer charges a 470 µF capacitor from a 9 V supply through a 100 kΩ resistor, and the light switches off when the capacitor reaches 6 V. The capacitor voltage obeys `dV/dt = (9 − V) ÷ (RC)`, starting from V = 0. How long does the light stay on, and what resistor would give about one minute?',
        steps: [
          'This is the settling-towards-a-level equation with L = 9 V and k = 1 ÷ (RC). The time constant is RC = 100 000 × 0.000470 = 47 s.',
          'Starting from 0 V: V = 9 − 9e^(−t/47) = 9(1 − e^(−t/47)).',
          'Set V = 6: e^(−t/47) = 1/3, so t = 47 × ln 3 ≈ 47 × 1.0986 ≈ 51.6 s.',
          'For 60 s: R × 0.000470 × ln 3 = 60, so R = 60 ÷ (0.000470 × 1.0986) ≈ 116 000 Ω.',
          'The nearest standard resistor value is 120 kΩ, giving 120 000 × 0.000470 × 1.0986 ≈ 62.0 s.'
        ],
        result: 'The light stays on for about 51.6 s. Swapping in a 120 kΩ resistor gives about 62 s, close to the minute wanted.',
        insight: 'At the start the capacitor charges at 9 ÷ 47 ≈ 0.19 V per second. Assuming that rate stays fixed predicts 6 V after only about 31 s, far too soon, because the charging slows as the voltage gap shrinks. Real electrolytic capacitors are often only accurate to ±20%, so the actual delay could be anywhere from about 50 s to 74 s: the maths is exact, but the parts are not.'
      },
      {
        title: 'How much fish can be caught for ever?',
        field: 'economics',
        setup: 'A fishery’s stock N (in tonnes) grows logistically, with growth rate r = 0.4 per year and carrying capacity K = 10 000 tonnes. A fleet takes a steady catch of H tonnes a year, so `dN/dt = 0.4N(1 − N ÷ 10 000) − H`. Planners want the largest catch that can be kept up indefinitely, and to know what happens at 800 and at 1100 tonnes a year.',
        steps: [
          'Without fishing, natural growth is G(N) = 0.4N(1 − N ÷ 10 000). It is biggest halfway to K: G(5000) = 0.4 × 5000 × 0.5 = 1000 tonnes a year. This is the **maximum sustainable yield**.',
          'A steady state needs G(N) = H. For H = 800: 0.4N − 0.00004N² = 800, which rearranges to N² − 10 000N + 20 000 000 = 0.',
          'Quadratic formula: N = 5000 ± √(25 000 000 − 20 000 000) = 5000 ± 2236, so N ≈ 7236 or 2764 tonnes.',
          'Stability: above 7236 the catch beats growth, so N falls back; between 2764 and 7236 growth beats the catch, so N rises to 7236. Below 2764 the catch wins and the stock shrinks to nothing. So 7236 is stable and 2764 is a tipping point.',
          'For H = 1100 there is no steady state at all, since growth never exceeds 1000. Solving the ODE from a full stock of 10 000 tonnes (by separating variables, or numerically) shows the stock reaches zero after about 40 years.'
        ],
        result: 'At most 1000 tonnes a year can be caught indefinitely, with the stock held at 5000 tonnes. A catch of 800 tonnes settles safely at about 7236 tonnes; a catch of 1100 tonnes empties the fishery in about 40 years.',
        insight: 'The warning signs come late. With a 1100-tonne catch the stock is still half its starting size after 20 years, then falls away ever faster as the shrinking stock grows more slowly. And fishing at exactly 1000 tonnes is fragile: one bad year that pushes the stock below 5000 tonnes starts a decline that the same catch can never reverse.'
      },
      {
        title: 'Milk in first, or milk later?',
        field: 'everyday',
        setup: 'You make a 200 ml mug of tea at 90 °C in a 20 °C kitchen and plan to drink it in 10 minutes. You will add 30 ml of milk at 5 °C from the fridge, either straight away or just before drinking. The mug cools by Newton’s law of cooling with k = 0.04 per minute. Which way gives the hotter drink?',
        steps: [
          'Mixing: treat milk and tea as having about the same heat capacity per millilitre, so the temperature of the mixture is the volume-weighted average.',
          'Milk first: (200 × 90 + 30 × 5) ÷ 230 = 18 150 ÷ 230 ≈ 78.91 °C. The gap above the room is 58.91 °C.',
          'Ten minutes of cooling multiplies the gap by e^(−0.04 × 10) = e^(−0.4) ≈ 0.6703, so T ≈ 20 + 58.91 × 0.6703 ≈ 20 + 39.49 = 59.49 °C.',
          'Milk later: the black tea cools to 20 + 70 × 0.6703 ≈ 66.92 °C, and adding the milk then gives (200 × 66.92 + 30 × 5) ÷ 230 ≈ 58.84 °C.',
          'Difference: 59.49 − 58.84 ≈ 0.65 °C.'
        ],
        result: 'Adding the milk straight away gives tea about 0.65 °C hotter when you drink it: roughly 59.5 °C against 58.8 °C.',
        insight: 'The reason is in the equation: the cooling rate is proportional to the gap above room temperature. Milk first shrinks the gap at once, so the mug loses heat more slowly for the whole 10 minutes, while black tea stays hotter and so loses more. The model ignores the change in volume and in k, so treat the exact figures as approximate. If you want the tea to cool quickly, wait before adding the milk.'
      }
    ],
    python: {
      intro: 'A computer solves a differential equation by stepping along the gradient it describes, exactly as in Lecture 4. These examples run Euler’s method on Newton’s law of cooling and watch its error halve with the step, race Euler against RK4 on logistic growth, and then use RK4 to explore a fishery whose fate depends on the catch. Each ODE is written as a Python function `f(t, y)` that returns the gradient, so one solver works for them all.',
      examples: [
        {
          title: 'Euler’s method on a cooling mug',
          explain: [
            '`euler` repeats one line of maths, `y = y + h * f(t, y)`: follow the tangent for a time h. `round((t_end - t0) / h)` counts the steps needed to reach the end time.',
            '`cooling` is the right-hand side of dT/dt = −k(T − 20), written as a function of t and T, so the same `euler` can solve any first-order ODE you give it.',
            'Every error is negative: Euler cools the mug too fast, because it uses the steepest slope at the start of each step. Each time h halves, the error ratio approaches 2, the mark of a first-order method.'
          ],
          code: `import math

def euler(f, t0, y0, t_end, h):
    t, y = t0, y0
    for _ in range(round((t_end - t0) / h)):
        y = y + h * f(t, y)          # follow the tangent for one step
        t = t + h
    return y

k, room = 0.06, 20.0
cooling = lambda t, T: -k * (T - room)       # Newton's law of cooling
exact = room + 70 * math.exp(-k * 20)
print(f'exact temperature after 20 min: {exact:.4f} °C')
prev = None
for h in [4, 2, 1, 0.5, 0.25]:
    T = euler(cooling, 0, 90.0, 20, h)
    err = T - exact
    note = '' if prev is None else f'error ratio {prev / err:.2f}'
    print(f'h = {h:<4}  Euler {T:.4f}  error {err:+.4f}  {note}')
    prev = err`,
          output: `exact temperature after 20 min: 41.0836 °C
h = 4     Euler 37.7487  error -3.3349
h = 2     Euler 39.4951  error -1.5885  error ratio 2.10
h = 1     Euler 40.3074  error -0.7762  error ratio 2.05
h = 0.5   Euler 40.6999  error -0.3837  error ratio 2.02
h = 0.25  Euler 40.8928  error -0.1908  error ratio 2.01`,
          tryThis: [
            'Start a cold drink at 10 °C instead: change `90.0` to `10.0` and the 70 in `exact` to −10. Is Euler’s answer now too warm or too cold, and why?',
            'Try one giant step, `h = 20`. The answer is 6 °C, colder than the room. Work out 90 + 20 × (−0.06 × 70) by hand to see why.',
            'Print `t` and `y` inside the loop for `h = 4` and compare each value with the exact formula.'
          ]
        },
        {
          title: 'Euler against RK4',
          explain: [
            '`rk4_step` is the four-slope recipe from Lecture 4: k₁ at the start, k₂ and k₃ at the midpoint, k₄ at the end, then a weighted average with weights 1, 2, 2, 1.',
            '`solve` takes the stepping rule itself as an argument, so one loop runs both methods on `logistic`, dN/dt = rN(1 − N/K). Its exact solution K ÷ (1 + (K/N₀ − 1)e^(−rt)) lets us measure each error.',
            'Halving h shrinks Euler’s error by 2 but RK4’s by a factor heading for 16 = 2⁴. Ten RK4 steps with h = 1 beat eighty Euler steps by a factor of about 100.'
          ],
          code: `import numpy as np

def euler_step(f, t, y, h):
    return y + h * f(t, y)

def rk4_step(f, t, y, h):
    k1 = f(t, y)                       # slope at the start
    k2 = f(t + h / 2, y + h / 2 * k1)  # slope at the middle, using k1
    k3 = f(t + h / 2, y + h / 2 * k2)  # middle again, using k2
    k4 = f(t + h, y + h * k3)          # slope at the end
    return y + h * (k1 + 2 * k2 + 2 * k3 + k4) / 6

def solve(step, f, y0, t_end, h):
    y = y0
    for i in range(round(t_end / h)):
        y = step(f, i * h, y, h)
    return y

r, K, N0 = 0.5, 1000.0, 10.0
logistic = lambda t, N: r * N * (1 - N / K)
exact = K / (1 + (K / N0 - 1) * np.exp(-r * 10))
print(f'exact N(10) = {exact:.6f}')
print('    h   Euler error  shrink    RK4 error  shrink')
p1 = p4 = None
for h in [1, 0.5, 0.25, 0.125]:
    e1 = solve(euler_step, logistic, N0, 10, h) - exact
    e4 = solve(rk4_step, logistic, N0, 10, h) - exact
    s1 = f'{p1 / e1:6.1f}' if p1 else '     -'
    s4 = f'{p4 / e4:6.1f}' if p4 else '     -'
    print(f'{h:5}  {e1:12.4f}  {s1}  {e4:11.2e}  {s4}')
    p1, p4 = e1, e4`,
          output: `exact N(10) = 599.859602
    h   Euler error  shrink    RK4 error  shrink
    1     -189.3114       -    -2.30e-01       -
  0.5      -97.5827     1.9    -1.70e-02    13.5
 0.25      -48.6266     2.0    -1.16e-03    14.7
0.125      -24.1517     2.0    -7.57e-05    15.3`,
          tryThis: [
            'Add `0.0625` to the list of steps. Does RK4’s shrink factor get closer to 16?',
            'Change `r` to 2 so the curve rises far more steeply. Which method suffers more with h = 1?',
            'Compare fairly: RK4 uses 4 slopes per step. RK4 with h = 0.5 and Euler with h = 0.125 both use 80 slope evaluations. How do their errors compare?'
          ]
        },
        {
          title: 'A fishery under three different catches',
          explain: [
            '`rate` is the right-hand side of dN/dt = 0.4N(1 − N/10 000) − catch, in tonnes per year. `rk4_run` steps it forward a tenth of a year at a time with RK4, keeping every value so the curve can be drawn.',
            '`max(..., 0.0)` stops the stock going negative: once the fish are gone, they stay gone. `t[N == 0]` picks out the times when the stock is zero, and the first of them is when it collapsed.',
            'The chart shows the three fates from the scenario: 800 t/year settles at the stable level of 7236 t, 1000 t/year creeps slowly down towards 5000 t, and 1100 t/year looks safe for years before crashing at about 40 years.'
          ],
          code: `import numpy as np
from bedrock import plot, show

r, K = 0.4, 10000.0                       # growth rate, carrying capacity
def rate(N, catch):
    return r * N * (1 - N / K) - catch    # tonnes per year

def rk4_run(N, catch, years, h=0.1):
    ts, Ns = [0.0], [N]
    for i in range(round(years / h)):
        k1 = rate(N, catch)
        k2 = rate(N + h / 2 * k1, catch)
        k3 = rate(N + h / 2 * k2, catch)
        k4 = rate(N + h * k3, catch)
        N = max(N + h * (k1 + 2 * k2 + 2 * k3 + k4) / 6, 0.0)
        ts.append((i + 1) * h)
        Ns.append(N)
    return np.array(ts), np.array(Ns)

for catch in [800, 1000, 1100]:
    t, N = rk4_run(K, catch, 60)
    gone = t[N == 0]
    if gone.size:
        end = f'gone after {gone[0]:.1f} years'
    else:
        end = f'{N[-1]:.0f} t left after 60 years'
    print(f'catch {catch:4d} t/year: {end}')
    plot(t, N, label=f'catch {catch} t/year')
show(title='Fish stock under steady catches', xlabel='years',
     ylabel='stock (tonnes)')`,
          output: `catch  800 t/year: 7236 t left after 60 years
catch 1000 t/year: 5385 t left after 60 years
catch 1100 t/year: gone after 40.0 years`,
          tryThis: [
            'Start the stock at 2500 tonnes instead of `K`, with a catch of 800. It begins below the tipping point of 2764 tonnes: what happens?',
            'Find by trial the largest steady catch that still leaves at least 6000 tonnes after 60 years.',
            'Make the catch a fixed fraction of the stock instead: replace `catch` in `rate` with `catch * N / K`. Why can this not wipe out the fishery, as long as `catch / K` is less than `r`?'
          ]
        }
      ]
    }
  },

  matrices: {
    lectures: [
      {
        title: 'Lecture 1: A matrix moves the whole plane',
        summary: 'Multiply a 2 × 2 matrix by a vector, and read the matrix’s columns as the places where the two axis arrows land.',
        blocks: [
          { t: 'p', text: 'With vectors, a point (x, y) is an arrow from the origin. A **matrix** is a machine that takes every arrow in the plane and sends it somewhere new, all by one rule. Write M = [[a, b], [c, d]] for the matrix whose first row is a, b and second row is c, d. It sends (x, y) to `(ax + by, cx + dy)`.' },
          { t: 'p', text: 'The working is **row times column**: for each output, go across one row of the matrix and down the vector, multiply matching pairs and add. The first row makes the new x, the second row the new y. Going down the matrix’s columns instead is the classic slip, and it gives the answer for a different matrix.' },
          { t: 'p', text: 'Now the deep idea. Put in (1, 0) and out comes (a, c), the **first column**. Put in (0, 1) and out comes (b, d), the **second column**. Every point is (x, y) = x(1, 0) + y(0, 1), so it lands on x lots of the first column plus y lots of the second. The columns are where the two axis arrows land, and that fixes where everything else goes. Grid lines stay straight, parallel and evenly spaced, and the origin stays put: the map is a **linear transformation**.' },
          { t: 'visual', v: { kind: 'matrix', m: [[2, -1], [1, 1]] } },
          { t: 'p', text: 'The picture shows M = [[2, −1], [1, 1]]. The corner (1, 0) of the unit square moves to (2, 1), the first column, and (0, 1) moves to (−1, 1), the second column. The square becomes the parallelogram built on those two arrows, and its far corner (1, 1) lands on their sum, (1, 2).' },
          { t: 'example', title: 'Rows to compute, columns to check', question: 'Where does M = [[2, −1], [1, 1]] send the point (3, 2)?', steps: [
            'Row 1 times the vector: 2 × 3 + (−1) × 2 = 6 − 2 = 4.',
            'Row 2 times the vector: 1 × 3 + 1 × 2 = 5.',
            'So (3, 2) goes to (4, 5).',
            'Check with columns: 3 × (2, 1) + 2 × (−1, 1) = (6, 3) + (−2, 2) = (4, 5) ✓',
            'Going down the columns by mistake would give (2 × 3 + 1 × 2, −1 × 3 + 1 × 2) = (8, −1), which is wrong.'
          ], answer: '(4, 5)' },
          { t: 'note', text: 'Rows tell you how to calculate each output. Columns tell you what the transformation does to the axes. You need both views.' },
          { t: 'p', text: 'Because a linear map keeps the origin fixed, a plain slide such as “move everything 3 to the right” is not a 2 × 2 matrix. Graphics software gets round this with 3 × 3 matrices and an extra coordinate, but the idea of columns as landing places is the same.' },
          { t: 'check', q: 'Write down the matrix that sends (1, 0) to (0, 3) and (0, 1) to (2, 0). Where does it send (1, 1)?', a: 'The columns are (0, 3) and (2, 0), so M = [[0, 2], [3, 0]]. Then (1, 1) goes to (0 × 1 + 2 × 1, 3 × 1 + 0 × 1) = (2, 3), the sum of the two columns.' }
        ]
      },
      {
        title: 'Lecture 2: Building transformations',
        summary: 'Write down matrices for rotations, reflections, stretches, enlargements and shears by asking where the axis arrows go.',
        blocks: [
          { t: 'p', text: 'To build a matrix, decide where (1, 0) and (0, 1) should land, and write those two places as the columns. An **enlargement** by scale factor k is [[k, 0], [0, k]]. A **stretch** of the x-direction by 3 is [[3, 0], [0, 1]]. **Reflection** in the x-axis keeps (1, 0) and flips (0, 1) to (0, −1), giving [[1, 0], [0, −1]]. Reflection in y = x swaps the axes: [[0, 1], [1, 0]].' },
          { t: 'p', text: 'A **shear** [[1, s], [0, 1]] keeps (1, 0) where it is but pushes (0, 1) sideways to (s, 1). Every point slides sideways by s times its height, like a pack of cards pushed over. The picture shows the shear with s = 1: the bottom edge of the square stays put while the top edge slides one unit right.' },
          { t: 'visual', v: { kind: 'matrix', m: [[1, 1], [0, 1]] } },
          { t: 'p', text: 'For a **rotation** by θ anticlockwise about the origin, (1, 0) moves round the unit circle to (cos θ, sin θ): that is the definition of cosine and sine. The arrow (0, 1) is a quarter-turn ahead, so it lands at (−sin θ, cos θ). Hence `R(θ) = [[cos θ, −sin θ], [sin θ, cos θ]]`.' },
          { t: 'example', title: 'Turning a point by 30°', question: 'Rotate the point (4, 1) by 30° anticlockwise about the origin.', steps: [
            'cos 30° = √3/2 ≈ 0.8660 and sin 30° = 0.5, so R ≈ [[0.8660, −0.5], [0.5, 0.8660]].',
            'New x: 0.8660 × 4 − 0.5 × 1 = 3.464 − 0.5 = 2.964.',
            'New y: 0.5 × 4 + 0.8660 × 1 = 2 + 0.866 = 2.866.',
            'Check the length: √(4² + 1²) = √17 ≈ 4.123, and √(2.964² + 2.866²) ≈ 4.123 ✓. A rotation never changes lengths.'
          ], answer: '(2.964, 2.866) to 3 decimal places' },
          { t: 'p', text: 'Some transformations can be undone and some cannot. Projection onto the x-axis, [[1, 0], [0, 0]], squashes the plane flat: (3, 5) and (3, −2) both land on (3, 0), so there is no way to tell where a point came from. Lecture 4 measures this with a single number, the determinant.' },
          { t: 'note', text: 'You never need to memorise a table of matrices. Ask where (1, 0) goes and where (0, 1) goes, and write the answers as columns.' },
          { t: 'check', q: 'Find the matrix for reflection in the line y = x and use it on (5, 2). Then find the matrix for a 90° clockwise rotation.', a: 'Reflection in y = x sends (1, 0) to (0, 1) and (0, 1) to (1, 0), so it is [[0, 1], [1, 0]] and (5, 2) goes to (2, 5). A 90° clockwise turn is θ = −90°, with cos θ = 0 and sin θ = −1, giving [[0, 1], [−1, 0]]. Check: (1, 0) goes to (0, −1), straight down ✓' }
        ]
      },
      {
        title: 'Lecture 3: Combining transformations',
        summary: 'Multiply two matrices to combine transformations, explain why the order matters, and read AB as “do B first”.',
        blocks: [
          { t: 'p', text: 'Apply B to a vector v, then apply A to the result: A(Bv). Is there one matrix that does both at once? Follow the axis arrows. (1, 0) goes first to the first column of B, then A moves that, so the first column of the combined matrix is A times the first column of B. The same goes for the second column. This defines **matrix multiplication**: the entry in row i, column j of AB is row i of A times column j of B.' },
          { t: 'p', text: 'Notice the order. AB means **B first, then A**, just as f(g(x)) means apply g first. It reads right to left because the vector sits on the right, and the matrix nearest to it acts first.' },
          { t: 'example', title: 'Turn and stretch, both ways round', question: 'A = [[0, −1], [1, 0]] turns 90° anticlockwise and B = [[2, 0], [0, 1]] stretches the x-direction by 2. Find AB and BA and apply each to (1, 0).', steps: [
            'AB, row 1 of A, (0, −1), times the columns of B: 0 × 2 + (−1) × 0 = 0 and 0 × 0 + (−1) × 1 = −1. Row 2, (1, 0): 1 × 2 + 0 × 0 = 2 and 1 × 0 + 0 × 1 = 0. So AB = [[0, −1], [2, 0]].',
            'BA, row 1 of B, (2, 0), times the columns of A: 2 × 0 + 0 × 1 = 0 and 2 × (−1) + 0 × 0 = −2. Row 2, (0, 1): 0 × 0 + 1 × 1 = 1 and 0 × (−1) + 1 × 0 = 0. So BA = [[0, −2], [1, 0]].',
            'AB sends (1, 0) to its first column, (0, 2). Stretching first gives (2, 0), and turning that gives (0, 2) ✓',
            'BA sends (1, 0) to (0, 1). Turning first gives (0, 1), which points along y, so the x-stretch leaves it alone ✓'
          ], answer: 'AB = [[0, −1], [2, 0]] but BA = [[0, −2], [1, 0]]: the order matters' },
          { t: 'p', text: 'Matrix multiplication is **associative**, (AB)C = A(BC), so a long chain of transformations can be combined into one matrix before any points are moved. A game engine folds the camera, turn and scaling into one matrix and applies it to millions of points. But it is **not commutative**: AB and BA usually differ. Some pairs do commute, such as two rotations about the origin, or an enlargement with anything.' },
          { t: 'p', text: 'Two rotations add their angles: R(α)R(β) = R(α + β). Multiply out the left side and compare entries, and out drop the addition formulas `cos(α + β) = cos α cos β − sin α sin β` and `sin(α + β) = sin α cos β + cos α sin β`. Those trigonometry identities are matrix multiplication in disguise.' },
          { t: 'note', text: 'Read a product from right to left. If the words say “first B, then A”, the matrix is AB.' },
          { t: 'check', q: 'Reflect in the x-axis, then reflect in the y-axis. Find the single matrix that does both and say what transformation it is.', a: 'First X = [[1, 0], [0, −1]], then Y = [[−1, 0], [0, 1]], so the combined matrix is YX = [[−1, 0], [0, −1]]. It sends (x, y) to (−x, −y): a rotation by 180° about the origin.' }
        ]
      },
      {
        title: 'Lecture 4: Determinants, inverses and solving equations',
        summary: 'Use the determinant to measure how a matrix scales area, find a 2 × 2 inverse, and solve simultaneous equations with it.',
        blocks: [
          { t: 'p', text: 'The unit square lands on the parallelogram built from the columns (a, c) and (b, d). Its area is the **determinant** `det M = ad − bc`, and since any shape can be filled with tiny squares, every area is multiplied by that same factor. For [[2, −1], [1, 1]] from Lecture 1, det = 2 × 1 − (−1) × 1 = 3. The two diagonal products are **subtracted**; adding them is a common slip. A shear has det = 1, so it keeps areas, and a rotation has det = cos²θ + sin²θ = 1.' },
          { t: 'p', text: 'The sign carries meaning too. A negative determinant means the plane has been flipped over, like a reflection: corners that went round anticlockwise now go clockwise. A zero determinant means the two columns lie along one line, so the whole plane is squashed onto that line and information is lost.' },
          { t: 'visual', v: { kind: 'matrix', m: [[2, 1], [4, 2]] } },
          { t: 'p', text: 'The picture shows [[2, 1], [4, 2]]: det = 2 × 2 − 1 × 4 = 0. Both columns, (2, 4) and (1, 2), point along y = 2x, so the square is flattened onto that line. If det ≠ 0 the transformation can be undone by the **inverse** `M⁻¹ = (1 ÷ det) × [[d, −b], [−c, a]]`: swap the diagonal entries, change the sign of the other two and divide by the determinant. Then MM⁻¹ = I = [[1, 0], [0, 1]], the **identity**, which leaves every point where it is. Dividing by det is exactly why det = 0 has no inverse.' },
          { t: 'example', title: 'Simultaneous equations as one matrix equation', question: 'Solve 3x + 2y = 12 and x − y = −1 using an inverse matrix.', steps: [
            'Write it as M(x, y) = (12, −1) with M = [[3, 2], [1, −1]].',
            'det M = 3 × (−1) − 2 × 1 = −3 − 2 = −5.',
            'M⁻¹ = (1 ÷ −5) × [[−1, −2], [−1, 3]] = [[0.2, 0.4], [0.2, −0.6]].',
            '(x, y) = M⁻¹(12, −1) = (0.2 × 12 + 0.4 × (−1), 0.2 × 12 − 0.6 × (−1)) = (2.4 − 0.4, 2.4 + 0.6) = (2, 3).',
            'Check in both equations: 3 × 2 + 2 × 3 = 12 ✓ and 2 − 3 = −1 ✓'
          ], answer: 'x = 2, y = 3' },
          { t: 'p', text: 'This links back to simultaneous equations. Each equation is a line, and det = 0 means the lines are parallel: no solution, or infinitely many. A small determinant means nearly parallel lines, so a tiny change in the numbers moves the crossing point a long way; such systems are called **ill-conditioned**. Computers solve systems with thousands of unknowns by elimination rather than by forming the inverse, but the warning from the determinant still applies. Next, eigenvectors pick out the special directions that a matrix only stretches.' },
          { t: 'check', q: 'Find the determinant and inverse of [[4, 3], [2, 2]], and check by multiplying.', a: 'det = 4 × 2 − 3 × 2 = 2. The inverse is ½ × [[2, −3], [−2, 4]] = [[1, −1.5], [−1, 2]]. Check: [[4, 3], [2, 2]] × [[1, −1.5], [−1, 2]] = [[4 − 3, −6 + 6], [2 − 2, −3 + 4]] = [[1, 0], [0, 1]] ✓' }
        ]
      }
    ],
    scenarios: [
      {
        title: 'Turning and scaling a spaceship sprite',
        field: 'games',
        setup: 'In a 2D game, a spaceship is drawn as a triangle with its nose at (0, 4) and wing tips at (−2, −2) and (2, −2), measured from the ship’s centre. When the player turns 30° to the left and the ship powers up to 1.5 times its size, the game must redraw it. What single matrix does the job, where do the corners go, and what happens to the ship’s area?',
        steps: [
          'Rotation by 30° anticlockwise: R ≈ [[0.8660, −0.5], [0.5, 0.8660]]. Enlargement by 1.5: E = [[1.5, 0], [0, 1.5]].',
          'Combined: ER = 1.5R ≈ [[1.299, −0.75], [0.75, 1.299]]. An enlargement commutes with everything, so RE is the same here.',
          'Nose (0, 4): (1.299 × 0 − 0.75 × 4, 0.75 × 0 + 1.299 × 4) = (−3, 5.196).',
          'Right wing (2, −2): (2.598 + 1.5, 1.5 − 2.598) = (4.098, −1.098). Left wing (−2, −2): (−2.598 + 1.5, −1.5 − 2.598) = (−1.098, −4.098).',
          'Area: the original triangle has base 4 and height 6, so area 12. det(1.5R) = 1.5 × 1.5 × (cos²30° + sin²30°) = 2.25, so the new area is 12 × 2.25 = 27.'
        ],
        result: 'One matrix, about [[1.299, −0.75], [0.75, 1.299]], moves all three corners: the nose to (−3, 5.196) and the wing tips to (4.098, −1.098) and (−1.098, −4.098). The ship now covers 27 square units instead of 12.',
        insight: 'A detailed sprite has hundreds of points and the screen is redrawn 60 times a second, so combining every step into one matrix first and then applying it to each point saves a great deal of work; graphics chips are built to do exactly this. Order matters once the scaling is uneven: stretching the ship along its own length and then turning it gives a different shape from turning first and then stretching along the screen’s x-axis. And the area grows by 1.5² = 2.25, not by 1.5, which surprises many people.'
      },
      {
        title: 'Tension in the cables of a hanging street lamp',
        field: 'engineering',
        setup: 'A 51 kg street lamp hangs from two cables. Cable 1 rises to the left at 30° above the horizontal, and cable 2 rises to the right at 45°. The lamp weighs 51 × 9.81 ≈ 500 N. For it to hang still, the forces must balance horizontally and vertically. What is the tension in each cable?',
        steps: [
          'Horizontal balance: cable 1 pulls left with T₁ cos 30° and cable 2 pulls right with T₂ cos 45°, so T₁ cos 30° − T₂ cos 45° = 0.',
          'Vertical balance: T₁ sin 30° + T₂ sin 45° = 500.',
          'As a matrix equation: M(T₁, T₂) = (0, 500) with M = [[cos 30°, −cos 45°], [sin 30°, sin 45°]] ≈ [[0.8660, −0.7071], [0.5, 0.7071]].',
          'det M ≈ 0.8660 × 0.7071 − (−0.7071) × 0.5 ≈ 0.6124 + 0.3536 = 0.9659 (exactly, it is sin 75°).',
          'Using the inverse (1 ÷ det) × [[0.7071, 0.7071], [−0.5, 0.8660]] on (0, 500): T₁ = 0.7071 × 500 ÷ 0.9659 ≈ 366 N and T₂ = 0.8660 × 500 ÷ 0.9659 ≈ 448 N.',
          'Check: horizontally 366 × 0.8660 ≈ 317 N and 448 × 0.7071 ≈ 317 N ✓; vertically 366 × 0.5 + 448 × 0.7071 ≈ 183 + 317 = 500 N ✓'
        ],
        result: 'Cable 1 carries about 366 N and cable 2 about 448 N. The steeper cable takes more of the load, and neither has to carry the full 500 N.',
        insight: 'The determinant is a warning light. If both cables were nearly flat, say at 5° each, det = sin 10° ≈ 0.17 and each tension would be about 2870 N, nearly six times the lamp’s weight. A small determinant means nearly parallel equations and huge, sensitive answers, which is why a washing line pulled tight puts such large forces on its posts. Engineers solve the same kind of matrix equation, with thousands of unknowns, for every joint in a bridge.'
      },
      {
        title: 'How much must each industry make?',
        field: 'economics',
        setup: 'A simplified model of a region has two sectors: energy (measured in GWh) and steel (in thousands of tonnes, kt). Making each GWh of energy uses up 0.2 GWh of energy and 0.1 kt of steel; making each kt of steel uses 0.4 GWh of energy and 0.1 kt of steel. Outside users (homes, construction and transport) need 100 GWh and 50 kt each month. How much must each sector produce? (The numbers are made up.)',
        steps: [
          'Let x = (e, s) be the total outputs. The sectors themselves use Ax, where A = [[0.2, 0.4], [0.1, 0.1]] has one column for each sector’s needs. What is left must meet the outside need d = (100, 50): x − Ax = d.',
          'So (I − A)x = d, with I − A = [[0.8, −0.4], [−0.1, 0.9]].',
          'det(I − A) = 0.8 × 0.9 − (−0.4) × (−0.1) = 0.72 − 0.04 = 0.68.',
          '(I − A)⁻¹ = (1 ÷ 0.68) × [[0.9, 0.4], [0.1, 0.8]], so x = (1 ÷ 0.68) × (0.9 × 100 + 0.4 × 50, 0.1 × 100 + 0.8 × 50) = (1 ÷ 0.68) × (110, 50) ≈ (161.8, 73.5).',
          'Check: energy used inside is 0.2 × 161.8 + 0.4 × 73.5 ≈ 32.4 + 29.4 = 61.8, leaving 161.8 − 61.8 = 100 ✓. Steel used inside is 0.1 × 161.8 + 0.1 × 73.5 ≈ 23.5, leaving 73.5 − 23.5 = 50 ✓'
        ],
        result: 'To deliver 100 GWh and 50 kt to outside users, energy must produce about 161.8 GWh and steel about 73.5 kt a month.',
        insight: 'Making exactly what outside users need, 100 GWh and 50 kt, falls short, because each sector uses up some of its own and the other’s output. The inverse matrix captures every round of knock-on need: steel needs energy, which needs steel, and so on. Its second column says one more kt of steel for outside users needs 0.4 ÷ 0.68 ≈ 0.59 GWh of extra energy, not just the 0.4 GWh used directly. Real input–output tables work the same way with dozens of sectors.'
      },
      {
        title: 'Which way does gravity pull on a sledge?',
        field: 'physics',
        setup: 'A sledge and rider with total mass 40 kg sit on a snowy slope inclined at 20°. Gravity pulls straight down with 40 × 9.81 = 392.4 N, so the weight is the vector (0, −392.4) in ordinary horizontal and vertical axes. The motion is far easier to study in tilted axes, one along the slope and one at right angles to it. The friction coefficient between runners and snow is about 0.1. How fast does the sledge speed up?',
        steps: [
          'The tilted axes are the ordinary axes turned by 20°. To get a vector’s components in the tilted axes, turn the vector the other way, by −20°: R(−20°) = [[cos 20°, sin 20°], [−sin 20°, cos 20°]] ≈ [[0.9397, 0.3420], [−0.3420, 0.9397]].',
          'R(−20°) × (0, −392.4) = (0.3420 × (−392.4), 0.9397 × (−392.4)) ≈ (−134.2, −368.7).',
          'So 134.2 N acts down the slope and 368.7 N presses into it. The snow pushes back with a normal force of 368.7 N.',
          'Friction = 0.1 × 368.7 ≈ 36.9 N, acting up the slope against the motion.',
          'Net force down the slope: 134.2 − 36.9 = 97.3 N, so the acceleration is 97.3 ÷ 40 ≈ 2.43 m/s².'
        ],
        result: 'The sledge speeds up at about 2.4 m/s² down the slope, reaching about 7.3 m/s after 3 s if the slope and snow stay the same.',
        insight: 'The rotation matrix splits one awkward vector into two useful parts, mg sin θ along the slope and mg cos θ into it, which is where those textbook formulas come from. A common slip is to rotate the vector by +20° instead of −20°: that gives (134.2, −368.7), with the along-slope part pointing uphill, so the sledge would climb. A quick check that the rotation is right: lengths are kept, and √(134.2² + 368.7²) ≈ 392.4 ✓'
      }
    ],
    python: {
      intro: 'In numpy a matrix is a 2-D array, and `@` multiplies matrices together or a matrix by a vector. Storing a whole shape as a 2 × N array, with one point in each column, lets a single `M @ points` transform every point at once, which is what graphics hardware does. These examples transform a shape and compare its area with the determinant, show that the order of transformations matters, and solve the street-lamp equations with `np.linalg.solve`.',
      examples: [
        {
          title: 'Transform a shape and check the area',
          explain: [
            '`house` stores the corners as columns: the top row holds every x and the bottom row every y. The first corner is repeated at the end so the outline closes when it is drawn.',
            '`M @ house` multiplies M by every column at once, so each new point is (2x − y, x + y): row times column, as in Lecture 1. `house.T` turns the columns into rows so the loop can print one point at a time.',
            'The shoelace formula finds the area of any polygon from its corners. The area goes from 5 to 15, a ratio of 3, which matches det M = 2 × 1 − (−1) × 1 = 3.'
          ],
          code: `import numpy as np
from bedrock import plot, show

# corners of a house outline, one column per point, back to the start
house = np.array([[0, 2, 2, 1, 0, 0],
                  [0, 0, 2, 3, 2, 0]], dtype=float)
M = np.array([[2, -1],
              [1, 1]], dtype=float)
new = M @ house                       # every corner transformed at once

def area(p):                          # shoelace formula for a closed loop
    x, y = p
    return abs(np.sum(x[:-1] * y[1:] - x[1:] * y[:-1])) / 2

for (x, y), (u, v) in zip(house.T[:-1], new.T[:-1]):
    print(f'({x:2.0f}, {y:2.0f})  ->  ({u:2.0f}, {v:2.0f})')
det = M[0, 0] * M[1, 1] - M[0, 1] * M[1, 0]
print(f'area before {area(house):.1f}, after {area(new):.1f}')
print(f'ratio {area(new) / area(house):.1f}, det = ad - bc = {det:.1f}')

plot(house[0], house[1], label='before')
plot(new[0], new[1], label='after M')
show(title='M = [[2, -1], [1, 1]] moves every point', xlabel='x',
     ylabel='y')`,
          output: `( 0,  0)  ->  ( 0,  0)
( 2,  0)  ->  ( 4,  2)
( 2,  2)  ->  ( 2,  4)
( 1,  3)  ->  (-1,  4)
( 0,  2)  ->  (-2,  2)
area before 5.0, after 15.0
ratio 3.0, det = ad - bc = 3.0`,
          tryThis: [
            'Change M to the shear `[[1, 1], [0, 1]]`. The house leans over: does its area change?',
            'Try the reflection `[[0, 1], [1, 0]]`. The area stays 5 but the determinant is −1: what has happened to the house?',
            'Try `[[2, 1], [4, 2]]`, whose determinant is 0, and look at what the chart draws.'
          ]
        },
        {
          title: 'Order matters when combining',
          explain: [
            '`rot(deg)` builds R(θ) = [[cos θ, −sin θ], [sin θ, cos θ]]. `np.round` tidies the 90° turn, whose cosine comes out as a tiny rounding error of about 6 × 10⁻¹⁷ instead of 0.',
            '`A @ B` means B first, then A, so AB stretches and then turns. The two products differ, and so do their effects on the point (1, 1).',
            '`np.allclose` compares two matrices while allowing for rounding. It confirms that rotations add their angles, R(25°)R(50°) = R(75°), and that twelve turns of 30° make a full circle: the identity matrix.'
          ],
          code: `import numpy as np

def rot(deg):
    t = np.radians(deg)
    return np.array([[np.cos(t), -np.sin(t)],
                     [np.sin(t), np.cos(t)]])

def show_matrix(name, m):
    rows = ', '.join('[' + ', '.join(f'{v:g}' for v in r) + ']' for r in m)
    print(f'{name} = [{rows}]')

A = np.round(rot(90))                 # quarter turn (rounded to 0s and 1s)
B = np.array([[2.0, 0.0], [0.0, 1.0]])  # stretch x by 2
show_matrix('AB (stretch, then turn)', A @ B)
show_matrix('BA (turn, then stretch)', B @ A)
p = np.array([1.0, 1.0])
print('AB on (1, 1):', (A @ B @ p).tolist(), ' BA on (1, 1):',
      (B @ A @ p).tolist())

# Rotations add their angles: R(25) R(50) is R(75)
print('R(25) R(50) == R(75)?', np.allclose(rot(25) @ rot(50), rot(75)))
twelve = np.linalg.matrix_power(rot(30), 12)
print('twelve turns of 30 degrees == identity?',
      np.allclose(twelve, np.eye(2)))
print(f'det of a rotation: {np.linalg.det(rot(37)):.6f}')`,
          output: `AB (stretch, then turn) = [[0, -1], [2, 0]]
BA (turn, then stretch) = [[0, -2], [1, 0]]
AB on (1, 1): [-1.0, 2.0]  BA on (1, 1): [-2.0, 1.0]
R(25) R(50) == R(75)? True
twelve turns of 30 degrees == identity? True
det of a rotation: 1.000000`,
          tryThis: [
            'Replace B by the enlargement `[[3.0, 0.0], [0.0, 3.0]]`. Do AB and BA agree now? Why?',
            'Check that reflecting twice gets you back where you started: make `X = np.array([[1.0, 0.0], [0.0, -1.0]])` and show `X @ X`.',
            'Print `np.linalg.det(A @ B)` and compare it with `np.linalg.det(A) * np.linalg.det(B)`. What rule about areas does this show?'
          ]
        },
        {
          title: 'Street-lamp cables and a shrinking determinant',
          explain: [
            'Each column of M holds one cable’s direction (cos, sin), with cable 1’s horizontal part negative because it pulls the other way. The two rows are the two balance equations from the scenario.',
            '`np.linalg.solve(M, b)` finds T with MT = b by elimination, which is faster and more accurate than forming the inverse, especially for big systems.',
            'With both cables at angle θ, det = 2 sin θ cos θ = sin 2θ. As the cables flatten it heads towards 0 and the tension rockets: at 2° each cable carries over 14 times the lamp’s weight. A small determinant warns that the answer will be huge and sensitive.'
          ],
          code: `import numpy as np
from bedrock import plot, show

W = 500.0                  # lamp weight in newtons: 51 kg x 9.81

def tensions(a1, a2):
    c1, s1 = np.cos(np.radians(a1)), np.sin(np.radians(a1))
    c2, s2 = np.cos(np.radians(a2)), np.sin(np.radians(a2))
    M = np.array([[c1, -c2],           # horizontal forces balance
                  [s1, s2]])           # vertical forces hold up W
    T = np.linalg.solve(M, [0.0, W])
    return float(np.linalg.det(M)), T

det, T = tensions(30, 45)
print(f'30 and 45 degrees: det {det:.4f}, '
      f'T1 = {T[0]:.1f} N, T2 = {T[1]:.1f} N')
print('both cables at the same angle:')
print('angle    det     tension   x weight')
angles = [45, 30, 15, 10, 5, 2]
for a in angles:
    det, T = tensions(a, a)
    print(f'{a:4d}   {det:6.4f}  {T[0]:8.1f} N   {T[0] / W:6.2f}')

fine = np.linspace(3, 45, 43)
plot(fine, [tensions(a, a)[1][0] for a in fine], label='each cable')
show(title='Flatter cables: smaller det, bigger tension',
     xlabel='cable angle (degrees)', ylabel='tension (N)')`,
          output: `30 and 45 degrees: det 0.9659, T1 = 366.0 N, T2 = 448.3 N
both cables at the same angle:
angle    det     tension   x weight
  45   1.0000     353.6 N     0.71
  30   0.8660     500.0 N     1.00
  15   0.5000     965.9 N     1.93
  10   0.3420    1439.7 N     2.88
   5   0.1736    2868.4 N     5.74
   2   0.0698    7163.4 N    14.33`,
          tryThis: [
            'Try unequal angles such as `tensions(10, 60)`. Which cable takes most of the load?',
            'A 50 N gust pushes the lamp to the right: change the target to `[50.0, W]` and see how the two tensions shift.',
            'Solve the energy and steel model from the scenarios: `A = np.array([[0.2, 0.4], [0.1, 0.1]])`, then `np.linalg.solve(np.eye(2) - A, [100, 50])`.'
          ]
        }
      ]
    }
  },

  newton: {
    lectures: [
      {
        title: 'Lecture 1: Follow the tangent down to the axis',
        summary: 'Derive the Newton step xₙ₊₁ = xₙ − f(xₙ) ÷ f′(xₙ) from the tangent line and carry out the first few iterations by hand.',
        blocks: [
          { t: 'p', text: 'Most equations cannot be solved by rearranging. Quadratics have a formula; cubics and quartics have formulas that are very messy to use; for degree five and above there is no general formula using roots at all; and equations that mix x with cos x or eˣ, such as cos x = x, almost never have one. Yet a calculator gives such answers to ten digits in an instant. The usual trick is **Newton’s method**.' },
          { t: 'p', text: 'The idea comes from differentiation: zoom in on a smooth curve and it looks like its **tangent** line. Finding where a straight line crosses the x-axis is easy. So guess a value, replace the curve by its tangent there, and use the point where the tangent crosses the axis as the next guess. Repeat.' },
          { t: 'p', text: 'At the guess xₙ the curve has height f(xₙ) and gradient f′(xₙ), so the tangent is `y = f(xₙ) + f′(xₙ)(x − xₙ)`. Set y = 0 and solve for x: `xₙ₊₁ = xₙ − f(xₙ) ÷ f′(xₙ)`. In words: the height divided by the gradient is the horizontal distance from the guess to where the tangent meets the axis, and you step that distance.' },
          { t: 'visual', v: { kind: 'graph', plot: 'newton' } },
          { t: 'p', text: 'The picture shows y = x² − 2, whose positive root is √2 ≈ 1.41421. Starting from x₀ = 3, the first tangent meets the axis at x₁ ≈ 1.833 and the second at x₂ ≈ 1.462. Each tangent lands closer, and because this curve bends upwards every tangent lands to the right of the root.' },
          { t: 'example', title: 'Three steps towards √2', question: 'Apply Newton’s method to f(x) = x² − 2 from x₀ = 3 for three steps, and compare with √2 = 1.414214.', steps: [
            'f(x) = x² − 2 and f′(x) = 2x, so each step is xₙ₊₁ = xₙ − (xₙ² − 2) ÷ (2xₙ).',
            'x₀ = 3: f = 7 and f′ = 6, so x₁ = 3 − 7/6 = 11/6 ≈ 1.833333.',
            'x₁ ≈ 1.833333: f ≈ 1.361111 and f′ ≈ 3.666667, so the step is 0.371212 and x₂ ≈ 1.462121.',
            'x₂ ≈ 1.462121: f ≈ 0.137798 and f′ ≈ 2.924242, so the step is 0.047123 and x₃ ≈ 1.414998.',
            'Errors: 1.59, then 0.42, then 0.048, then 0.00078. Near the root each new error is about 0.35 times the square of the last: 0.048² × 0.35 ≈ 0.0008.'
          ], answer: 'x₃ ≈ 1.414998, already within 0.0008 of √2' },
          { t: 'note', text: 'Three slips to avoid: dividing the wrong way (f′ ÷ f), adding the step instead of subtracting it, and subtracting f(xₙ) without dividing by the gradient at all. The step is always height ÷ gradient, and it is always subtracted.' },
          { t: 'p', text: 'The signs look after themselves. If the root lies to the right of xₙ on a rising curve, f(xₙ) is negative and f′(xₙ) positive, so f ÷ f′ is negative, and subtracting it moves you right.' },
          { t: 'check', q: 'To find the cube root of 5, use f(x) = x³ − 5. Write down the Newton step and take one step from x₀ = 2.', a: 'xₙ₊₁ = xₙ − (xₙ³ − 5) ÷ (3xₙ²). At x₀ = 2: f = 3 and f′ = 12, so x₁ = 2 − 0.25 = 1.75. (The true value is about 1.70998.)' }
        ]
      },
      {
        title: 'Lecture 2: Convergence tables and doubling digits',
        summary: 'Run Newton’s method to a stopping rule, read a convergence table, and explain why the number of correct digits roughly doubles each step.',
        blocks: [
          { t: 'p', text: 'In practice you repeat the step until the guesses stop changing, for example until |xₙ₊₁ − xₙ| < 10⁻¹⁰, and then substitute back to check that f is tiny. Writing each guess, its f value and its error in a **convergence table** shows how fast the method is closing in.' },
          { t: 'example', title: 'The cubic Newton used himself', question: 'Solve x³ − 2x − 5 = 0 from x₀ = 2. The root is 2.0945514815…', steps: [
            'f(x) = x³ − 2x − 5 and f′(x) = 3x² − 2.',
            'x₀ = 2: f = 8 − 4 − 5 = −1 and f′ = 10, so x₁ = 2 − (−1) ÷ 10 = 2.1.',
            'x₁ = 2.1: f = 9.261 − 4.2 − 5 = 0.061 and f′ = 13.23 − 2 = 11.23, so the step is 0.005432 and x₂ ≈ 2.094568.',
            'x₂ ≈ 2.094568: f ≈ 0.000186 and f′ ≈ 11.1616, so the step is about 0.0000166 and x₃ ≈ 2.0945515.',
            'Errors: 0.095, 0.0054, 0.000017, then about 0.00000000016. The number of zeros after the point goes 1, 2, 4, 9.'
          ], answer: 'x₃ ≈ 2.0945514817 after three steps, already correct to about 10 significant figures' },
          { t: 'p', text: 'Why do the digits double? Write the error as eₙ = xₙ − r, where r is the root. Taylor’s idea (expanding f around xₙ) shows that, close to a root where f′(r) ≠ 0, `eₙ₊₁ ≈ (f″(r) ÷ 2f′(r)) × eₙ²`. The new error is a constant times the **square** of the old one: **quadratic convergence**. Here the constant is 6r ÷ (2(3r² − 2)) ≈ 0.563, and indeed 0.563 × 0.0054² ≈ 0.000016.' },
          { t: 'p', text: 'Squaring is dramatic. An error of 10⁻³ becomes about 10⁻⁶ and then 10⁻¹², so three or four steps reach the limit of a computer’s accuracy. Compare **bisection**, which keeps an interval where f changes sign and halves it each step. It is slow but sure: halving gains only about 0.3 decimal digits per step, so shrinking an interval of width 1 to below 10⁻¹⁰ takes 34 halvings.' },
          { t: 'note', text: 'Quadratic convergence is a promise about the end game, close to a simple root. Far from the root, the first few Newton steps can be slow, or can wander off.' },
          { t: 'check', q: 'Bisection starts with an interval of width 1. How many halvings does it need to get below 10⁻⁶? How many Newton steps would take an error of 0.1 below 10⁻⁶, if the constant is about 1?', a: 'Bisection: 2²⁰ ≈ 1 050 000, so 20 halvings. Newton: 0.1 → 0.01 → 0.0001 → 0.00000001, so 3 steps.' }
        ]
      },
      {
        title: 'Lecture 3: When Newton’s method goes wrong',
        summary: 'Recognise flat tangents, cycles, jumps to an unexpected root and slow convergence at repeated roots, and use safeguards against them.',
        blocks: [
          { t: 'p', text: 'Newton’s method divides by f′(xₙ), so trouble starts wherever the tangent is nearly **flat**. For x² − 2, starting at x₀ = 0.01, the gradient is only 0.02 and the tangent meets the axis at about 100. The method does recover, but only by roughly halving the guess each time (50, 25, 12.6, 6.4, 3.3, …), and it needs 10 steps to get within 0.00001 of √2. Starting exactly at a turning point is worse: f′ = 0, and the step cannot be taken at all.' },
          { t: 'example', title: 'Going round in circles', question: 'Apply Newton’s method to f(x) = x³ − 2x + 2 from x₀ = 0, then from x₀ = −2.', steps: [
            'f′(x) = 3x² − 2.',
            'x₀ = 0: f = 2 and f′ = −2, so x₁ = 0 − 2 ÷ (−2) = 1.',
            'x₁ = 1: f = 1 − 2 + 2 = 1 and f′ = 3 − 2 = 1, so x₂ = 1 − 1 = 0. Back where we started.',
            'So the guesses go 0, 1, 0, 1, … for ever, while the only real root is near −1.77.',
            'From x₀ = −2: f = −2 and f′ = 10, so x₁ = −1.8, then −1.76995, −1.769293 and so on, settling on −1.769292.'
          ], answer: 'From 0 it cycles between 0 and 1; from −2 it quickly finds the root x ≈ −1.7693' },
          { t: 'p', text: 'When an equation has several roots, the one you find depends on where you start, and a start near a turning point can be flung towards a root far away. Sketch the curve, or look for a sign change, before choosing x₀.' },
          { t: 'p', text: 'At a **repeated root**, where the curve just touches the axis, f′ is 0 at the root itself and quadratic convergence is lost. For f(x) = (x − 1)² the Newton step simplifies to xₙ₊₁ = xₙ − (xₙ − 1) ÷ 2, so the error only halves each time, no faster than bisection.' },
          { t: 'note', text: 'Real solvers add **safeguards**: first find an interval [a, b] where f changes sign, take a Newton step only if it stays inside, and fall back to bisection if it does not. Cap the number of steps, and always substitute the answer back to check it.' },
          { t: 'check', q: 'For f(x) = (x − 1)², show that each Newton step halves the distance to the root. Starting at x₀ = 2, how many steps are needed to get within 0.001?', a: 'xₙ₊₁ = xₙ − (xₙ − 1)² ÷ (2(xₙ − 1)) = xₙ − (xₙ − 1) ÷ 2, so xₙ₊₁ − 1 = (xₙ − 1) ÷ 2. The error starts at 1 and needs 2⁻ⁿ < 0.001, so n = 10, since 2⁻¹⁰ ≈ 0.00098.' }
        ]
      },
      {
        title: 'Lecture 4: Newton’s method at work',
        summary: 'Use Newton’s method for square roots, division, optimisation and systems of equations, and see why it sits inside so much software.',
        blocks: [
          { t: 'p', text: 'For a square root √a use f(x) = x² − a. The step simplifies to `xₙ₊₁ = ½(xₙ + a ÷ xₙ)`: average your guess with a divided by your guess. If the guess is too big, a ÷ guess is too small, and their average is better than either. It is often called the Babylonian method, and Heron of Alexandria described it nearly 2000 years ago, long before calculus explained why it works so well.' },
          { t: 'p', text: 'Newton’s method can even divide without dividing. To find 1/a, solve f(x) = 1/x − a = 0. Since f′(x) = −1/x², the step is x − (1/x − a) ÷ (−1/x²) = x + x − ax², which tidies to `xₙ₊₁ = xₙ(2 − axₙ)`: only multiplying and subtracting. Computer chips use rules like this to work out reciprocals quickly.' },
          { t: 'example', title: 'Finding 1/7 using only multiplication', question: 'Use xₙ₊₁ = xₙ(2 − 7xₙ) from x₀ = 0.1 to find 1/7 = 0.142857142857…', steps: [
            'x₁ = 0.1 × (2 − 0.7) = 0.1 × 1.3 = 0.13.',
            'x₂ = 0.13 × (2 − 0.91) = 0.13 × 1.09 = 0.1417.',
            'x₃ = 0.1417 × (2 − 0.9919) = 0.1417 × 1.0081 = 0.14284777.',
            'x₄ ≈ 0.1428571422, then x₅ = 0.142857142857 to 12 places.',
            'Errors: 0.043, 0.013, 0.0012, 0.0000094, 0.0000000006. Once close, the digits double.'
          ], answer: '1/7 ≈ 0.142857142857 after five steps' },
          { t: 'p', text: 'To find a maximum or minimum, solve f′(x) = 0 by applying Newton to f′: `xₙ₊₁ = xₙ − f′(xₙ) ÷ f″(xₙ)`. This is how many engineering design tools and economic models find the best setting of a quantity, such as the output level that uses labour most efficiently.' },
          { t: 'p', text: 'With several unknowns, say F(x, y) = 0 and G(x, y) = 0, the gradient is replaced by a matrix of partial derivatives (the **Jacobian**), and each step solves a set of linear equations, exactly the matrix work from the matrices topic. Circuit simulators, structural analysis and weather models all do this, with thousands of unknowns at once.' },
          { t: 'note', text: 'One idea, three uses: solve f(x) = 0, optimise by solving f′(x) = 0, and handle many equations at once with matrices. Underneath, it is always “replace the curve by its tangent”.' },
          { t: 'check', q: 'Use the square-root rule to estimate √20 from x₀ = 4, taking two steps.', a: 'x₁ = ½(4 + 20 ÷ 4) = ½(4 + 5) = 4.5. x₂ = ½(4.5 + 20 ÷ 4.5) ≈ ½(4.5 + 4.4444) ≈ 4.47222. The true value is 4.47214, so after two steps the estimate is already within 0.0001.' }
        ]
      }
    ],
    scenarios: [
      {
        title: 'Where is Mars on its orbit?',
        field: 'physics',
        setup: 'Mars orbits the Sun on an ellipse with eccentricity e = 0.0934 and semi-major axis a = 1.524 AU (1 AU ≈ 149.6 million km), taking 687 days per orbit. To find where it is t days after its closest approach, astronomers solve **Kepler’s equation** `E − e sin E = M`, where M = 2πt ÷ 687 and E is an angle that fixes the position. Its distance from the Sun is then `r = a(1 − e cos E)`. Find r when M = 1 radian, about 109.3 days after closest approach.',
        steps: [
          'There is no way to rearrange for E, so use Newton on f(E) = E − 0.0934 sin E − 1, with f′(E) = 1 − 0.0934 cos E.',
          'Start at E₀ = M = 1, a sensible guess because e is small. sin 1 ≈ 0.841471 and cos 1 ≈ 0.540302, so f ≈ 1 − 0.078593 − 1 = −0.078593 and f′ ≈ 1 − 0.050464 = 0.949536.',
          'E₁ = 1 − (−0.078593) ÷ 0.949536 ≈ 1 + 0.082770 = 1.082770.',
          'At E₁: f ≈ 0.000274 and f′ ≈ 0.956206, so E₂ ≈ 1.082770 − 0.000286 = 1.082484. One more step changes it by less than 0.000000004.',
          'cos 1.082484 ≈ 0.4691, so r ≈ 1.524 × (1 − 0.0934 × 0.4691) ≈ 1.524 × 0.9562 ≈ 1.4572 AU, which is about 218 million km.'
        ],
        result: 'About 109 days after its closest approach, Mars is about 1.457 AU, or 218 million km, from the Sun. Two Newton steps pinned down E to 7 decimal places.',
        insight: 'Skipping the equation and using M in place of E gives r ≈ 1.447 AU, about 1.5 million km too close: small eccentricities still matter. Orbit software solves Kepler’s equation millions of times, which is why its speed matters. For a very eccentric comet orbit (e near 1) the start E₀ = M can send Newton’s method astray, and E₀ = π is the safer choice.'
      },
      {
        title: 'How deep does a mooring buoy float?',
        field: 'engineering',
        setup: 'A spherical mooring buoy of radius R = 0.5 m has an average density of 600 kg/m³ and floats in seawater of density 1025 kg/m³. The designers need its draught h: how far the bottom sits below the waterline. By Archimedes, the buoy floats when the water it pushes aside weighs the same as the buoy. A sphere submerged to depth h displaces a cap of volume `πh²(3R − h) ÷ 3`.',
        steps: [
          'Mass of the buoy: (4/3)π × 0.5³ × 600 ≈ 0.5236 × 600 ≈ 314.2 kg.',
          'Displaced water must have the same mass: 1025 × πh²(1.5 − h) ÷ 3 = 314.2, which simplifies to h²(1.5 − h) = 0.292683.',
          'So solve f(h) = h³ − 1.5h² + 0.292683 = 0, with f′(h) = 3h² − 3h.',
          'Start at h₀ = 0.5 (half submerged, a natural guess). f(0.5) = 0.125 − 0.375 + 0.292683 = 0.042683 and f′(0.5) = 0.75 − 1.5 = −0.75, so h₁ = 0.5 − 0.042683 ÷ (−0.75) ≈ 0.556911.',
          'At h₁: f ≈ 0.000184 and f′ ≈ −0.740284, so h₂ ≈ 0.556911 + 0.000249 = 0.557160. The next step changes it by about 0.00000001.',
          'Check: the submerged fraction is 0.557160² × (1.5 − 0.557160) ÷ (4 × 0.5³) ≈ 0.5854, and 600 ÷ 1025 ≈ 0.5854 ✓'
        ],
        result: 'The buoy floats with its bottom about 0.557 m below the waterline, leaving about 0.443 m above the surface.',
        insight: 'The cubic has three roots, but only one lies between 0 and 2R = 1 m, the only depths that make physical sense. The starting point matters: f′(0) = 0 and f′(1) = 0, so starting at either h₀ = 0 or h₀ = 1 lands on a flat tangent and the very first step fails. Starting from the physically sensible half-submerged depth avoids both.'
      },
      {
        title: 'When will the 400th frame be finished?',
        field: 'economics',
        setup: 'A workshop team is learning to assemble a new bench frame. Their output rate is `r(t) = 120 − 80e^(−0.5t)` frames per hour, so by integrating, the number finished after t hours is `N(t) = 120t − 160(1 − e^(−0.5t))`. The painting team can start once 400 frames are ready. At what time t is N(t) = 400?',
        steps: [
          'Solve f(t) = 120t − 160(1 − e^(−0.5t)) − 400 = 0. Its derivative is f′(t) = 120 − 80e^(−0.5t), which is just the output rate r(t): the derivative of a running total is its rate.',
          'Start with the full-speed guess t₀ = 400 ÷ 120 ≈ 3.333 h. Then N(t₀) ≈ 270.2, so f ≈ −129.8, and the rate is f′ ≈ 104.9 frames per hour.',
          't₁ = 3.3333 − (−129.8) ÷ 104.9 ≈ 3.3333 + 1.2373 = 4.5706 h.',
          'At t₁: N ≈ 404.75, so f ≈ 4.75, and the rate is about 111.86, so t₂ ≈ 4.5706 − 0.0425 = 4.5281 h.',
          'One more step changes t by only 0.00003 h. So t ≈ 4.528 h, about 4 hours 32 minutes, or 6 × 4.528 ≈ 27.2 labour hours for a team of 6.'
        ],
        result: 'The 400th frame is finished about 4 hours 32 minutes into the shift, so painting can start then rather than at the 3 hours 20 minutes a full-speed estimate suggests.',
        insight: 'Each Newton step here has a plain meaning: frames still missing divided by frames per hour right now, the time to close the gap at the current rate. Doing that once is a rough planning rule; repeating it is Newton’s method. Dividing by the starting rate of 40 per hour instead would badly overshoot, the same mistake as using the wrong gradient.'
      },
      {
        title: 'A one-litre box from a sheet of card',
        field: 'everyday',
        setup: 'You cut a square of side x mm from each corner of an A4 sheet of card (297 mm × 210 mm) and fold up the sides to make an open box. Its volume is `V(x) = x(297 − 2x)(210 − 2x)` mm³. What cut makes a box that holds exactly 1 litre, which is 1 000 000 mm³?',
        steps: [
          'Expand: V(x) = 4x³ − 1014x² + 62 370x, so solve f(x) = 4x³ − 1014x² + 62 370x − 1 000 000 = 0, with f′(x) = 12x² − 2028x + 62 370.',
          'Is 1 litre even possible? V is largest where f′(x) = 0: x = (2028 − √(2028² − 4 × 12 × 62 370)) ÷ 24 ≈ 40.4 mm, giving V ≈ 1 128 000 mm³, about 1.13 litres. So yes, and there should be one answer each side of 40.4 mm.',
          'Start at x₀ = 25: f(25) = 25 × 247 × 160 − 1 000 000 = −12 000 and f′(25) = 19 170, so x₁ = 25 + 0.626 = 25.626, then x₂ ≈ 25.6412, which does not change in the next step.',
          'Start at x₀ = 60: f(60) = −44 200 and f′(60) = −16 110, so x₁ = 60 − 2.744 = 57.256, then 57.0970, then 57.0964.',
          'Dimensions: x ≈ 25.6 mm gives a tray 245.7 × 158.7 × 25.6 mm; x ≈ 57.1 mm gives a box 182.8 × 95.8 × 57.1 mm.'
        ],
        result: 'Two cuts work: about 25.6 mm, giving a wide shallow tray, or about 57.1 mm, giving a deeper, narrower box. Both hold 1 litre.',
        insight: 'Newton’s method finds whichever root the starting guess leads to, so a sketch or a quick table of V(x) tells you which starts lead where. Starting at the maximum, x₀ ≈ 40.4, would fail outright: the tangent there is flat. Checking that a solution exists before iterating, by finding the maximum volume, saves chasing an answer that is not there.'
      }
    ],
    python: {
      intro: 'Newton’s method is a loop around one line, `x = x - f(x) / df(x)`, which makes it ideal for a computer. These examples print a convergence table that shows the error being squared at every step, put the method’s failures (a cycle and a repeated root) beside the slow but safe bisection method, and then use numpy to solve Kepler’s equation for 24 points of an orbit at once.',
      examples: [
        {
          title: 'A convergence table for x³ − 2x − 5',
          explain: [
            '`np.roots` finds every root of a polynomial from its list of coefficients, here x³ + 0x² − 2x − 5. Two of the three roots are complex, so `np.isreal` picks out the real one to measure the errors against.',
            'The loop prints each guess and then takes the Newton step `x - f(x) / df(x)`. In the error column the exponent roughly doubles each time: 10⁻², 10⁻³, 10⁻⁵, 10⁻¹⁰.',
            'The last column divides each error by the square of the one before. It settles on 0.5630, which matches f″(r) ÷ 2f′(r): each error really is a constant times the square of the last, which is what quadratic convergence means.'
          ],
          code: `import numpy as np

f = lambda x: x**3 - 2 * x - 5
df = lambda x: 3 * x**2 - 2

roots = np.roots([1, 0, -2, -5])           # all three roots of the cubic
r = float(roots[np.isreal(roots)].real[0])  # keep the one real root
print(f'true root {r:.12f}')
print(' n  x_n               f(x_n)     error   e_n / e_(n-1)^2')
x, prev = 2.0, None
for n in range(4):
    e = abs(x - r)
    ratio = f'{e / prev**2:8.4f}' if prev else ''
    print(f'{n:2d}  {x:.12f}  {f(x):9.2e}  {e:8.1e}  {ratio}')
    prev = e
    x = x - f(x) / df(x)                   # the Newton step

C = 6 * r / (2 * df(r))                    # f''(r) / (2 f'(r))
print(f"predicted ratio f''/(2f') = {C:.4f}")`,
          output: `true root 2.094551481542
 n  x_n               f(x_n)     error   e_n / e_(n-1)^2
 0  2.000000000000  -1.00e+00   9.5e-02
 1  2.100000000000   6.10e-02   5.4e-03    0.6095
 2  2.094568121104   1.86e-04   1.7e-05    0.5605
 3  2.094551481698   1.74e-09   1.6e-10    0.5630
predicted ratio f''/(2f') = 0.5630`,
          tryThis: [
            'Start at `x = 10.0` and loop 9 times. How many steps pass before the digits start doubling?',
            'Start at `x = 1.0`, where f′(1) = 1 is small. Where does the first step land, and does the method recover?',
            'Make the classic slip, `x = x + f(x) / df(x)`, and watch the guesses run away from the root.'
          ]
        },
        {
          title: 'Failures, and the slow but safe alternative',
          explain: [
            '`newton` returns the whole path of guesses. It stops when a step is smaller than `tol`, or after `max_steps` steps, so it can never loop for ever.',
            'From 0, x³ − 2x + 2 bounces between 0 and 1, as in Lecture 3. For (x − 1)², whose tangent is flat at the root, the error only halves each step, so it takes 34 steps where the simple root of x² − 1 takes 6.',
            '`bisect` keeps an interval where f changes sign and halves it. It cannot fail, but it gains only one binary digit per step: 34 halvings against 5 Newton steps for the same root. Practical solvers combine the two, using Newton when it behaves and bisection when it does not.'
          ],
          code: `def newton(f, df, x, tol=1e-10, max_steps=60):
    path = [x]
    for _ in range(max_steps):
        step = f(x) / df(x)
        x = x - step
        path.append(x)
        if abs(step) < tol:
            break
    return path

def bisect(f, a, b, tol=1e-10):
    steps = 0
    while b - a > tol:                     # f(a) and f(b) differ in sign
        m = (a + b) / 2
        if f(a) * f(m) <= 0:
            b = m
        else:
            a = m
        steps += 1
    return (a + b) / 2, steps

cyc = newton(lambda x: x**3 - 2*x + 2, lambda x: 3*x**2 - 2, 0.0,
             max_steps=5)
print('cycle from 0:', [f'{v:g}' for v in cyc])

simple = newton(lambda x: x**2 - 1, lambda x: 2*x, 2.0)
double = newton(lambda x: (x - 1)**2, lambda x: 2*(x - 1), 2.0)
print(f'simple root x^2 - 1: {len(simple) - 1} steps to {simple[-1]:.10f}')
print(f'double root (x-1)^2: {len(double) - 1} steps to {double[-1]:.10f}')

g = lambda x: x**3 - 2*x - 5
root, n = bisect(g, 2.0, 3.0)
fast = newton(g, lambda x: 3*x**2 - 2, 2.0)
print(f'bisection: {n} halvings to {root:.10f}')
print(f'Newton:    {len(fast) - 1} steps to {fast[-1]:.10f}')`,
          output: `cycle from 0: ['0', '1', '0', '1', '0', '1']
simple root x^2 - 1: 6 steps to 1.0000000000
double root (x-1)^2: 34 steps to 1.0000000001
bisection: 34 halvings to 2.0945514816
Newton:    5 steps to 2.0945514815`,
          tryThis: [
            'Start the cycling cubic at `-2.0` instead. Which root does it find, and how quickly?',
            'Try the triple root `(x - 1)**3`, with derivative `3*(x - 1)**2`. By what factor does the error shrink each step now?',
            'Call `bisect` with `tol=1e-5`. How many halvings does it need, and why is that exactly half of 34?'
          ]
        },
        {
          title: 'Kepler’s equation for a whole orbit at once',
          explain: [
            '`M` holds 24 equally spaced times round the orbit, written as angles. Kepler’s equation E − e sin E = M has to be solved for every one of them.',
            'numpy applies the Newton step to the whole array, so all 24 equations are solved together. Starting every guess at π is safe for an eccentric orbit, and the worst error still collapses quadratically: 0.009, then 1.6 × 10⁻⁵, then 1.6 × 10⁻¹⁰.',
            'From E the position is (a(cos E − e), b sin E), with the Sun at the origin. The points are equal times apart, so the chart shows Kepler’s second law: the comet races round near the Sun (0.485 AU per step) and crawls at the far end (0.131 AU per step).'
          ],
          code: `import numpy as np
from bedrock import plot, scatter, show

e, a = 0.6, 1.0                          # a comet-like orbit, a in AU
M = np.linspace(0, 2 * np.pi, 25)[:-1]   # 24 equally spaced times
E = np.full_like(M, np.pi)               # start every guess at pi
for k in range(1, 6):
    f = E - e * np.sin(E) - M            # Kepler: E - e sin E = M
    E = E - f / (1 - e * np.cos(E))      # one Newton step for all 24
    worst = np.max(np.abs(E - e * np.sin(E) - M))
    print(f'step {k}: worst |f| = {worst:.1e}')

b = a * np.sqrt(1 - e**2)
x, y = a * (np.cos(E) - e), b * np.sin(E)   # Sun at the origin
r = a * (1 - e * np.cos(E))
print(f'closest {r.min():.2f} AU, farthest {r.max():.2f} AU')
gaps = np.hypot(np.diff(x), np.diff(y))
print(f'distance moved per time step: {gaps.min():.3f} to '
      f'{gaps.max():.3f} AU')

t = np.linspace(0, 2 * np.pi, 200)
plot(a * (np.cos(t) - e), b * np.sin(t), label='orbit')
scatter(x, y, label='equal time steps')
scatter([0], [0], label='Sun')
show(title='Kepler orbit, e = 0.6', xlabel='x (AU)', ylabel='y (AU)')`,
          output: `step 1: worst |f| = 6.2e-01
step 2: worst |f| = 1.5e-01
step 3: worst |f| = 9.0e-03
step 4: worst |f| = 1.6e-05
step 5: worst |f| = 1.6e-10
closest 0.40 AU, farthest 1.60 AU
distance moved per time step: 0.131 to 0.485 AU`,
          tryThis: [
            'Use the orbit of Mars, `e, a = 0.0934, 1.524`. How much do the points bunch up now?',
            'Change `e` to 0.99 and compare two starts: `np.full_like(M, np.pi)` and `M.copy()`. Which one survives 5 steps?',
            'Print `r` for every time step to see how the distance from the Sun changes round the orbit.'
          ]
        }
      ]
    }
  }
};
