import type { TopicDeep } from './types';

// funcs, vectors, condprob, complex.
export const DEEP_8: Record<string, TopicDeep> = {
  funcs: {
    lectures: [
      {
        title: 'Lecture 1: A rule with exactly one output',
        summary: 'Read and use function notation, substitute numbers and whole expressions, and decide whether a rule is a function.',
        blocks: [
          { t: 'p', text: 'You have used functions for years without the name: “double it and add 3” is one, and so is the rule that turns a time into the height of a thrown ball. A **function** is a rule that takes an input and gives back **exactly one** output. We name the rule with a letter and write `f(x)` for the output when the input is x.' },
          { t: 'p', text: 'Read the notation as a sentence. `f(x) = x² − 2x − 3` says: to find f of anything, square it, take away twice it, then take away 3. The x is only a placeholder for whatever goes in. So `f(4) = 16 − 8 − 3 = 5` and `f(−1) = 1 + 2 − 3 = 0`. The brackets do not mean multiply: f(4) is “f applied to 4”, not f × 4.' },
          { t: 'visual', v: { kind: 'graph', plot: 'parabola' } },
          { t: 'p', text: 'The graph of a function is every point (x, f(x)). The picture shows this f: it crosses the x-axis where f(x) = 0, at x = −1 and x = 3, and its lowest point is (1, −4).' },
          { t: 'example', title: 'Substituting a whole expression', question: 'For f(x) = x² − 2x − 3, find f(x + 1) and compare it with f(x) + 1.', steps: [
            'Replace every x with the whole bracket (x + 1): `f(x + 1) = (x + 1)² − 2(x + 1) − 3`.',
            'Expand each part: `(x + 1)² = x² + 2x + 1` and `−2(x + 1) = −2x − 2`.',
            'Collect like terms: `x² + 2x + 1 − 2x − 2 − 3 = x² − 4`.',
            'Meanwhile `f(x) + 1 = x² − 2x − 2`, which just adds 1 to every output.',
            'Test with x = 0: f(1) = 1 − 2 − 3 = −4, and x² − 4 also gives −4 ✓. But f(0) + 1 = −3 + 1 = −2, so the two are different.'
          ], answer: '`f(x + 1) = x² − 4`, which is not the same function as `f(x) + 1 = x² − 2x − 2`' },
          { t: 'note', text: 'f(x + a) changes the **input** before the rule acts. f(x) + a changes the **output** after it has acted. To find f(x + a), replace every x with the whole bracket and then expand.' },
          { t: 'p', text: 'Why exactly one output? A ball cannot be at two heights at the same moment. The rule “x goes to ±√x” fails, because 9 would go to both 3 and −3. On a graph this is the **vertical line test**: if any vertical line crosses the curve twice, it is not the graph of a function. The other way round is allowed. This f sends both −1 and 3 to 0, so it is **many-to-one**. A function in which every output comes from only one input is **one-to-one**, and Lecture 3 shows why that matters.' },
          { t: 'check', q: 'Which of these give y as a function of x? (a) y = x³ (b) y² = x (c) y = 5 for every x', a: '(a) and (c). Each x gives one y; in (c) it is always the same y, which is allowed. (b) is not a function: x = 4 gives both y = 2 and y = −2.' }
        ]
      },
      {
        title: 'Lecture 2: Domain and range',
        summary: 'Find the inputs a function allows and the outputs it can give, using the algebra, the graph and the real situation.',
        blocks: [
          { t: 'p', text: 'A function is more than a formula: it also says which inputs are allowed. That set is the **domain**. The set of outputs that actually come out is the **range**. Writing them down stops you feeding a model nonsense, and tells you in advance which answers are possible.' },
          { t: 'p', text: 'Three things limit a domain. You cannot divide by zero, so `g(x) = 1 ÷ (x − 2)` needs x ≠ 2. You cannot take the square root of a negative number (while you stay with real numbers), so `√(x − 3)` needs x ≥ 3. And the situation itself sets limits: a time before the start makes no sense, and a length cannot be negative.' },
          { t: 'p', text: 'For the range, ask what the outputs can do. For a quadratic, **completing the square** is the key tool: `x² − 2x − 3 = (x − 1)² − 4`. A square is never negative, so (x − 1)² ≥ 0 and therefore f(x) ≥ −4, with −4 reached at x = 1. The range is f(x) ≥ −4: exactly the lowest point of the parabola from Lecture 1.' },
          { t: 'example', title: 'Domain and range of a root function', question: 'Find the domain and range of `h(x) = √(x − 3) + 1`.', steps: [
            'The square root needs x − 3 ≥ 0, so the domain is x ≥ 3.',
            'At x = 3, h(3) = √0 + 1 = 1. As x grows, √(x − 3) grows without limit.',
            'A square root is never negative, so h(x) = √(x − 3) + 1 ≥ 1.',
            'Every value from 1 upwards is reached. For example, h(x) = 5 when √(x − 3) = 4, which is at x = 19.'
          ], answer: 'Domain x ≥ 3, range h(x) ≥ 1' },
          { t: 'p', text: 'The real situation can cut the domain down further. A ball thrown straight up at 20 m/s from ground level is at height `H(t) = 20t − 4.9t²` metres after t seconds (taking g = 9.8 m/s² and ignoring air resistance). The formula accepts any t, but the model only means something from t = 0 until the ball lands, when 20t − 4.9t² = 0, at t = 20 ÷ 4.9 ≈ 4.08 s. So the domain is 0 ≤ t ≤ 4.08. Completing the square gives `H(t) ≈ 20.4 − 4.9(t − 2.04)²`, so the range is 0 ≤ H ≤ 20.4 metres.' },
          { t: 'note', text: 'The domain is part of the function, not an afterthought. Change the domain and you can change the range, and even whether the function can be run backwards.' },
          { t: 'check', q: 'What are the domain and range of `g(x) = 1 ÷ (x − 2)`?', a: 'Domain: every x except 2. Range: every value except 0, because 1 divided by anything is never 0. The graph has asymptotes at x = 2 and y = 0.' },
          { t: 'check', q: 'Find the range of `k(x) = 5 − (x + 2)²`, and the input that gives the largest output.', a: '(x + 2)² ≥ 0, so k(x) ≤ 5. The largest output, 5, comes at x = −2.' }
        ]
      },
      {
        title: 'Lecture 3: Composite and inverse functions',
        summary: 'Combine two functions in the right order, find an inverse by rearranging, and explain why only one-to-one functions can be reversed.',
        blocks: [
          { t: 'p', text: 'Feeding the output of one function straight into another makes a **composite function**. `fg(x)` means f(g(x)): **g acts first**, because it sits next to the x, then f acts on the result.' },
          { t: 'example', title: 'Order matters', question: 'With f(x) = 3x − 1 and g(x) = x² + 2, find fg(x) and gf(x), and their values at x = 2.', steps: [
            'fg(x) = f(x² + 2): put the whole of g(x) into f. `fg(x) = 3(x² + 2) − 1 = 3x² + 5`.',
            'gf(x) = g(3x − 1) = (3x − 1)² + 2 = 9x² − 6x + 1 + 2 = 9x² − 6x + 3.',
            'At x = 2: fg(2) = 12 + 5 = 17. In stages: g(2) = 6, then f(6) = 17 ✓.',
            'gf(2) = 36 − 12 + 3 = 27. In stages: f(2) = 5, then g(5) = 27 ✓.'
          ], answer: 'fg(x) = 3x² + 5 and gf(x) = 9x² − 6x + 3, so fg(2) = 17 but gf(2) = 27' },
          { t: 'p', text: 'For a composite to make sense, the outputs of the inner function must be allowed inputs of the outer one. With g(x) = x − 5 and f(x) = √x, fg(x) = √(x − 5) only works for x ≥ 5.' },
          { t: 'p', text: 'An **inverse function** f⁻¹ runs f backwards: if f(4) = 9, then f⁻¹(9) = 4. To find it, write y = f(x), rearrange to make x the subject, then rename the letters. Doing f and then f⁻¹ brings you back to where you started: `f⁻¹(f(x)) = x`.' },
          { t: 'example', title: 'Finding an inverse', question: 'Find the inverse of `f(x) = (2x + 1) ÷ (x − 3)`, x ≠ 3.', steps: [
            'Write y = (2x + 1) ÷ (x − 3) and multiply up: xy − 3y = 2x + 1.',
            'Gather the x terms on one side: xy − 2x = 3y + 1, so x(y − 2) = 3y + 1.',
            'Divide: x = (3y + 1) ÷ (y − 2). Renaming, `f⁻¹(x) = (3x + 1) ÷ (x − 2)`, x ≠ 2.',
            'Check: f(4) = 9 ÷ 1 = 9, and f⁻¹(9) = 28 ÷ 7 = 4 ✓.'
          ], answer: '`f⁻¹(x) = (3x + 1) ÷ (x − 2)`, for x ≠ 2' },
          { t: 'p', text: 'Only a **one-to-one** function has an inverse. f(x) = x² − 2x − 3 sends both −1 and 3 to 0, so f⁻¹(0) would have to be two numbers. Restricting the domain fixes this: on x ≥ 1 the function only rises, and its inverse is `f⁻¹(x) = 1 + √(x + 4)` for x ≥ −4. The domain of f⁻¹ is the range of f, and the graph of f⁻¹ is the reflection of f in the line y = x, because every point (a, b) becomes (b, a). The picture shows the pair you will use most: y = 2ˣ and its inverse, y = log₂ x.' },
          { t: 'visual', v: { kind: 'graph', plot: 'log' } },
          { t: 'note', text: '`f⁻¹(x)` is not `1 ÷ f(x)`. The −1 means “undo”. For f(x) = 2x, f⁻¹(x) = x ÷ 2, but 1 ÷ f(x) = 1 ÷ (2x).' },
          { t: 'check', q: 'Find the inverse of g(x) = 5 − 2x and check that g⁻¹(g(4)) = 4.', a: 'y = 5 − 2x gives x = (5 − y) ÷ 2, so g⁻¹(x) = (5 − x) ÷ 2. Then g(4) = −3 and g⁻¹(−3) = 8 ÷ 2 = 4 ✓.' }
        ]
      },
      {
        title: 'Lecture 4: Transforming graphs',
        summary: 'Predict how a change to a formula moves, stretches or reflects its graph, and use this to sketch curves and fit models.',
        blocks: [
          { t: 'p', text: 'Once you know one graph well, small changes to its formula move it in predictable ways. A change can go in one of two places: **outside** the function, acting on the outputs, or **inside** the bracket, acting on the inputs. Outside changes do what they look like. Inside changes do the opposite of what they look like.' },
          { t: 'visual', v: { kind: 'graph', plot: 'shift' } },
          { t: 'p', text: '`y = f(x) + a` adds a to every output, so the graph moves **up** by a. `y = f(x − a)` moves it **right** by a, as the picture shows for f(x) = x² with a = 3. To see why, ask where the new graph gives the old value f(0). The answer is at x = a. Everything the old graph did at 0 now happens at a, so the whole curve has slid to the right.' },
          { t: 'p', text: 'Stretches follow the same pattern. `y = a f(x)` multiplies every output by a: a **vertical stretch** with scale factor a. `y = f(ax)` reaches each old value when ax equals the old input, that is at x ÷ a: a **horizontal stretch** with scale factor 1/a. So y = f(2x) squashes the graph to half its width. Using −1 gives reflections: `y = −f(x)` flips the graph in the x-axis, and `y = f(−x)` flips it in the y-axis.' },
          { t: 'example', title: 'Building a graph from y = x²', question: 'Starting from f(x) = x², describe how to get the graph of `y = 2(x − 3)² + 1`. Give its turning point and y-intercept.', steps: [
            'Write it as y = 2f(x − 3) + 1.',
            'Inside the bracket, − 3: move right 3. The vertex (0, 0) goes to (3, 0).',
            'Times 2 outside: vertical stretch, scale factor 2. The vertex stays at (3, 0), because 2 × 0 = 0.',
            'Then + 1 outside: move up 1. The vertex goes to (3, 1).',
            'y-intercept: put x = 0, so y = 2 × 9 + 1 = 19.'
          ], answer: 'Move right 3, stretch vertically by scale factor 2, move up 1. Turning point (3, 1), y-intercept (0, 19)' },
          { t: 'p', text: 'The order of the outside steps matters: stretch first, then add. Adding first would give 2(f(x) + 1) = 2f(x) + 2, a different graph that sits 1 unit higher.' },
          { t: 'p', text: 'These moves are how scientists fit models. A measured curve is often a known shape, shifted and stretched. Hours of daylight through the year follow a sine curve: moved up to sit around 12 hours, stretched vertically to the right size for the latitude, and stretched sideways so one cycle lasts 365 days. In differentiation you find the gradient of these graphs, and in Tier 7 functions with two inputs, such as f(x, y), describe whole surfaces.' },
          { t: 'check', q: 'The graph of f(x) = x² − 2x − 3 crosses the x-axis at −1 and 3. Where does y = f(2x) cross it, and where does y = 3f(x) cross it?', a: 'f(2x) = 0 when 2x = −1 or 2x = 3, so at x = −0.5 and x = 1.5: the graph is squashed to half its width. 3f(x) = 0 at the same points as f, −1 and 3, because 3 × 0 is still 0.' }
        ]
      }
    ],
    scenarios: [
      {
        title: 'When is the ball at 8 metres?',
        field: 'physics',
        setup: 'A ball is thrown straight up at 14 m/s from a hand 1.5 m above the ground. Ignoring air resistance and taking g = 9.8 m/s², its height after t seconds is `h(t) = 1.5 + 14t − 4.9t²` metres. A camera should fire when the ball passes 8 m. What are the domain and range of the model, and when is the ball at 8 m?',
        steps: [
          'Complete the square: 4.9(t − 10/7)² = 4.9t² − 14t + 10, so `h(t) = 11.5 − 4.9(t − 10/7)²`. Check at t = 0: 11.5 − 4.9 × 100/49 = 11.5 − 10 = 1.5 ✓.',
          'The squared term is never negative, so the highest point is 11.5 m, reached at t = 10/7 ≈ 1.43 s.',
          'The ball lands when h(t) = 0: (t − 10/7)² = 11.5 ÷ 4.9 ≈ 2.347, so t − 1.429 = ±1.532. Only the positive time makes sense: t ≈ 2.96 s.',
          'So the domain of the model is 0 ≤ t ≤ 2.96 and the range is 0 ≤ h ≤ 11.5 m.',
          'For 8 m: 11.5 − 4.9(t − 10/7)² = 8 gives (t − 10/7)² = 3.5 ÷ 4.9 ≈ 0.714, so t − 1.429 = ±0.845.',
          'That gives two times: t ≈ 0.58 s on the way up and t ≈ 2.27 s on the way down.'
        ],
        result: 'The model is valid for 0 ≤ t ≤ 2.96 s, its heights run from 0 to 11.5 m, and the ball passes 8 m twice: at about 0.58 s and 2.27 s.',
        insight: 'h is many-to-one: one height comes from two times, so “the time when h = 8” has no single answer and h has no inverse on its whole domain. Restrict the domain to the rising part, 0 ≤ t ≤ 1.43, and it does: `t = 10/7 − √((11.5 − h) ÷ 4.9)`. Forgetting the domain also causes nonsense: the formula gives h(4) = −20.9 m, a ball 21 m underground.'
      },
      {
        title: 'Why photos are stored “too bright”',
        field: 'technology',
        setup: 'A camera measures the brightness L of each pixel as a fraction of the brightest light it can record, from 0 to 1. It does not store L directly. It stores a whole-number code from 0 to 255, roughly `v = e(L) = 255 × L^(1/2.2)`, and a screen turns the code back into light with `L = d(v) = (v ÷ 255)^2.2`. (Real image standards use a curve very close to this one.) Why use two functions, and what happens if software uses the wrong one?',
        steps: [
          'The two functions are inverses: from v = 255 × L^(1/2.2), divide by 255 and raise both sides to the power 2.2 to get L = (v ÷ 255)^2.2. So d(e(L)) = L, and the screen shows the brightness that was measured.',
          'Domain and range: e takes 0 ≤ L ≤ 1 and gives 0 ≤ v ≤ 255; d does the reverse. The range of each is the domain of the other.',
          'A mid-grey card reflects about 18% of the light: e(0.18) = 255 × 0.18^0.4545 ≈ 255 × 0.459 ≈ 117, near the middle of the codes although the light is under a fifth of the maximum.',
          'Codes 0 to 127, half of all codes, cover brightness from 0 up to d(127) = (127 ÷ 255)^2.2 ≈ 0.216. So about half the codes are spent on the darkest 22% of brightness, where eyes notice small differences most.',
          'Now the mistake: a program stores the decoded brightness 0.18 as a code, 0.18 × 255 ≈ 46, and decodes it again: (46 ÷ 255)^2.2 ≈ 0.023, about an eighth of the true 0.18.'
        ],
        result: 'Encoding with e and decoding with its inverse d returns the original brightness exactly, while spending the 256 codes where eyes need them. Decoding twice makes mid-grey nearly black.',
        insight: 'Composite functions only undo each other in the right pairing: d after e is the identity, but d after d is a new function that darkens every mid-tone. Many “why does my image look washed out or too dark” bugs are a function applied twice, or not at all.'
      },
      {
        title: 'Labour, output and energy in a workshop',
        field: 'economics',
        setup: 'A workshop’s daily output of chairs depends on labour: with L hours of work it makes `Q(L) = 40√L` chairs. Its machines use energy according to output: `E(Q) = 2Q + 150` kWh per day, where the fixed 150 kWh lights and heats the building however much is made. The manager wants energy as a function of labour, and the labour needed for 600 chairs a day.',
        steps: [
          'The composite E(Q(L)) feeds labour into Q, and the output into E: `E(Q(L)) = 2 × 40√L + 150 = 80√L + 150` kWh.',
          'With 100 hours: Q(100) = 40 × 10 = 400 chairs, and E = 80 × 10 + 150 = 950 kWh. Check in stages: E(400) = 800 + 150 = 950 ✓.',
          'For the labour needed, invert Q. From Q = 40√L, √L = Q ÷ 40, so `L = Q⁻¹(Q) = (Q ÷ 40)²`.',
          'For 600 chairs: L = (600 ÷ 40)² = 15² = 225 hours, and E(600) = 1200 + 150 = 1350 kWh.',
          'Doubling labour from 100 to 200 hours gives Q(200) = 40√200 ≈ 566 chairs, not 800. Each extra hour adds less output than the one before.',
          'Energy per chair falls with size: 950 ÷ 400 ≈ 2.38 kWh at 100 hours, but 1350 ÷ 600 = 2.25 kWh at 225 hours, because the fixed 150 kWh is shared out.'
        ],
        result: 'Energy use is E = 80√L + 150 kWh for L labour hours. 600 chairs a day needs 225 labour hours and 1350 kWh.',
        insight: 'The order of composition follows the units. E(Q(L)) works because Q outputs chairs, which is what E takes. Q(E(L)) would feed hours into a function expecting chairs, then kilowatt-hours into one expecting hours: nonsense, even though the algebra would happily produce a formula. The square root also shows **diminishing returns**, a central idea in economics: the inverse (Q ÷ 40)² grows faster and faster.'
      },
      {
        title: 'Notes, frequencies and transposing',
        field: 'music',
        setup: 'In standard tuning the note A above middle C vibrates at 440 Hz, and every semitone multiplies the frequency by the same factor, so that 12 semitones double it. The frequency of the note n semitones above that A is `f(n) = 440 × 2^(n ÷ 12)` Hz (n is negative for lower notes). A tuner hears 300 Hz. Which note is closest, and what happens to frequencies when a tune is moved up 7 semitones?',
        steps: [
          'Middle C is 9 semitones below the A, so f(−9) = 440 × 2^(−0.75) ≈ 261.6 Hz.',
          'To go from a frequency back to a note you need the inverse. From F = 440 × 2^(n ÷ 12): F ÷ 440 = 2^(n ÷ 12), so `n = f⁻¹(F) = 12 log₂(F ÷ 440)`.',
          'For 300 Hz: n = 12 log₂(300 ÷ 440) = 12 × (−0.5525) ≈ −6.63.',
          'The nearest whole number is −7, the note D, at f(−7) ≈ 293.7 Hz. So 300 Hz is 0.37 of a semitone sharp of D.',
          'Moving a tune up 7 semitones changes every input: the new frequency is f(n + 7) = 440 × 2^((n + 7) ÷ 12) = f(n) × 2^(7/12) ≈ 1.498 × f(n).',
          'So the D at 293.7 Hz becomes 293.7 × 1.498 ≈ 440 Hz: up 7 semitones from D is A.'
        ],
        result: '300 Hz is closest to the D at 293.7 Hz, a little sharp. Moving a tune up 7 semitones multiplies every frequency by about 1.498.',
        insight: 'Adding 7 to the input does not add 7 to the output: f(n + 7) is f(n) × 1.498, not f(n) + 7. This is the classic f(x + a) slip, and here you can hear it. Moving every frequency up by 7 Hz would sound out of tune, because ears hear equal ratios, not equal differences, as equal steps.'
      }
    ],
    python: {
      intro: 'A Python function is a mathematical function you can run: `def f(x):` names a rule, and `f(4)` evaluates it. Because Python can pass functions around like numbers, you can build composites, check inverses, and draw a whole family of transformed graphs from one rule. When there is no formula for an inverse, a few lines of bisection find it anyway.',
      examples: [
        {
          title: 'Composites and inverses you can test',
          explain: [
            '`def f(x):` and `def g(x):` define the two rules from Lecture 3: f(x) = 3x − 1 and g(x) = x² + 2.',
            '`compose(outer, inner)` returns a brand new function that applies `inner` first and then `outer`. So `compose(f, g)` is fg, and the table shows fg(x) = 3x² + 5 and gf(x) = 9x² − 6x + 3 giving different values.',
            '`f_inv` is the inverse found by rearranging y = 3x − 1 to x = (y + 1) ÷ 3. Running f then f_inv returns every starting value. The last line shows that f⁻¹(x) is not 1 ÷ f(x).'
          ],
          code: `def f(x):
    return 3 * x - 1

def g(x):
    return x**2 + 2

def compose(outer, inner):
    # a new function: apply inner first, then outer
    return lambda x: outer(inner(x))

fg = compose(f, g)
gf = compose(g, f)
for x in [0, 1, 2, -3]:
    print(f'x = {x:>2}:  fg(x) = {fg(x):>3}   gf(x) = {gf(x):>3}')

def f_inv(y):
    return (y + 1) / 3

print()
for x in [0, 2.5, -4]:
    print(f'f({x}) = {f(x)},  f_inv(f({x})) = {f_inv(f(x))}')
print(f'f_inv(5) = {f_inv(5)}, but 1 / f(5) = {1 / f(5):.4f}')`,
          output: `x =  0:  fg(x) =   5   gf(x) =   3
x =  1:  fg(x) =   8   gf(x) =   6
x =  2:  fg(x) =  17   gf(x) =  27
x = -3:  fg(x) =  32   gf(x) = 102

f(0) = -1,  f_inv(f(0)) = 0.0
f(2.5) = 6.5,  f_inv(f(2.5)) = 2.5
f(-4) = -13,  f_inv(f(-4)) = -4.0
f_inv(5) = 2.0, but 1 / f(5) = 0.0714`,
          tryThis: [
            'Check the algebra: add a column that prints `3 * x**2 + 5` next to `fg(x)`. Do they always agree?',
            'Make `ff = compose(f, f)` and print `ff(x)` for a few values. Find its formula by hand: it should be 9x − 4.',
            'Print `compose(f, f_inv)(7)` and `compose(f_inv, f)(7)`. Why do both give 7?'
          ]
        },
        {
          title: 'One rule, a family of graphs',
          explain: [
            '`np.linspace(-2, 5, 701)` makes 701 x values 0.01 apart. Because `f` only uses arithmetic, `f(x)` works on the whole array at once.',
            'Each entry in the dictionary is one transformation: `f(x - 3)` changes the input, while `f(x) + 3` and `2 * f(x)` change the output.',
            '`np.argmin(y)` finds the position of the smallest y value, so `x[i]` and `y[i]` give the turning point. Compare them with the rules: right 3 moves the vertex from (1, −4) to (4, −4), up 3 moves it to (1, −1), and stretching by 2 sends it to (1, −8).'
          ],
          code: `import numpy as np
from bedrock import plot, show

def f(x):
    return x**2 - 2*x - 3

x = np.linspace(-2, 5, 701)
graphs = {
    'f(x)': f(x),
    'f(x - 3)': f(x - 3),
    'f(x) + 3': f(x) + 3,
    '2f(x)': 2 * f(x),
}
for name, y in graphs.items():
    i = np.argmin(y)   # index of the lowest point
    print(f'y = {name:<9} lowest point ({x[i]:5.2f}, {y[i]:5.2f})')
    plot(x, y, label=f'y = {name}')
show(title='Moving and stretching y = f(x)', xlabel='x', ylabel='y')`,
          output: `y = f(x)      lowest point ( 1.00, -4.00)
y = f(x - 3)  lowest point ( 4.00, -4.00)
y = f(x) + 3  lowest point ( 1.00, -1.00)
y = 2f(x)     lowest point ( 1.00, -8.00)`,
          tryThis: [
            'Add `\'f(2x)\': f(2 * x)` to the dictionary. The lowest point moves to x = 0.5: explain why with the inside-does-the-opposite rule.',
            'Add `\'-f(x)\': -f(x)`. What does `argmin` find now, and why is it no longer the turning point?',
            'Change `f` to `x**3 - 3*x` and look at how each transformation moves its two turning points.'
          ]
        },
        {
          title: 'An inverse with no formula',
          explain: [
            'f(x) = x³ + x always increases, so it is one-to-one and has an inverse, but rearranging y = x³ + x for x is hard. Bisection finds f⁻¹(y) numerically instead.',
            '`inverse` keeps an interval [lo, hi] that contains the answer. It tests the midpoint: if f(mid) is too small, the answer is in the top half, otherwise the bottom half. After 50 halvings the interval is narrower than a millionth of a millionth.',
            'For the graph, `plot(f(x), x)` swaps the coordinates of every point. Swapping (a, b) to (b, a) is exactly reflecting in y = x, so this draws the inverse without ever solving for it.'
          ],
          code: `import numpy as np
from bedrock import plot, show

def f(x):
    return x**3 + x

def inverse(func, y, lo, hi, steps=50):
    # bisection: func must be increasing on [lo, hi]
    for _ in range(steps):
        mid = (lo + hi) / 2
        if func(mid) < y:
            lo = mid      # the answer is in the top half
        else:
            hi = mid      # the answer is in the bottom half
    return (lo + hi) / 2

for y in [10, 1, -3]:
    x = inverse(f, y, -10, 10)
    print(f'f_inv({y}) = {x:.6f}   check: f({x:.6f}) = {f(x):.6f}')

x = np.linspace(-1.5, 1.5, 61)
plot(x, f(x), label='y = f(x)')
plot(f(x), x, label='y = f_inv(x), the same points swapped')
plot([-5, 5], [-5, 5], label='y = x')
show(title='A function and its inverse', xlabel='x', ylabel='y')`,
          output: `f_inv(10) = 2.000000   check: f(2.000000) = 10.000000
f_inv(1) = 0.682328   check: f(0.682328) = 1.000000
f_inv(-3) = -1.213412   check: f(-1.213412) = -3.000000`,
          tryThis: [
            'Change `f` to return `x**2` and ask for `inverse(f, 4, -10, 5)`. The answer is nonsense: why does bisection fail when the function is not one-to-one on the interval, and which interval fixes it?',
            'Count how many steps you need for 6 correct decimal places: print the interval width after each step.',
            'Use `inverse` on the ball model h(t) = 1.5 + 14t − 4.9t² over 0 ≤ t ≤ 1.43 to find when it first reaches 8 m (about 0.58 s).'
          ]
        }
      ]
    }
  },

  vectors: {
    lectures: [
      {
        title: 'Lecture 1: Quantities with a direction',
        summary: 'Tell vectors from scalars, write a vector in components, and find the vector from one point to another.',
        blocks: [
          { t: 'p', text: 'Some quantities are described completely by one number: a mass of 5 kg, a time of 12 s, a temperature of 20 °C. These are **scalars**. Others need a direction too. “Walk 300 m” does not tell you where you end up; “walk 300 m north-east” does. A **vector** has both a size and a direction. Displacement, velocity, acceleration and force are vectors. Distance, speed, mass and time are scalars.' },
          { t: 'p', text: 'The simplest vector is a **displacement**, a move from one place to another. Draw it as an arrow: the length shows the size and the arrowhead shows the direction. Where the arrow starts does not matter. Every arrow with the same length and direction is the same vector, just as “3 east and 4 north” is the same instruction wherever you begin.' },
          { t: 'p', text: 'On a grid, a vector is described by its **components**: how far across and how far up. `(3, 4)` means 3 in the x-direction and 4 in the y-direction. You will also see it written as a column, with 3 above 4, or as `3i + 4j`, where **i** and **j** are the vectors (1, 0) and (0, 1), each of length 1 along an axis. Negative components point left or down: (−2, 5) is 2 left and 5 up.' },
          { t: 'visual', v: { kind: 'vectors', a: [3, 4] } },
          { t: 'p', text: 'A **position vector** is the displacement from the origin O to a point, so the point A(1, 2) has position vector a = (1, 2). To get from A to B, go back from A to O and then out from O to B. That gives the most useful rule in the topic: `AB = b − a`, “end minus start”.' },
          { t: 'example', title: 'From one point to another', question: 'A drone takes off from A(1, 2) and lands at B(4, 6), with distances in metres. Find the displacement AB and how far the drone has moved in a straight line.', steps: [
            'End minus start: AB = b − a = (4 − 1, 6 − 2) = (3, 4). This is the vector in the picture.',
            'So the drone moved 3 m in the x-direction and 4 m in the y-direction.',
            'The components are the two shorter sides of a right-angled triangle, so the straight-line distance is √(3² + 4²) = √25 = 5 m.',
            'The return trip is BA = a − b = (−3, −4): the same length, the opposite direction.'
          ], answer: 'AB = (3, 4), a straight-line distance of 5 m' },
          { t: 'note', text: 'Speed is a scalar and velocity is a vector. A car going round a roundabout at a steady 10 m/s has a constant speed but a changing velocity, because its direction keeps changing.' },
          { t: 'check', q: 'Which are vectors? (a) the 9.81 m/s² acceleration of a falling stone (b) the stone’s 2 kg mass (c) the 45 N pull of a rope (d) a 40 minute journey time', a: '(a) and (c). Gravity accelerates the stone downwards, and a pull acts along the rope. Mass and time have no direction, so they are scalars.' },
          { t: 'check', q: 'P is (−2, 5) and Q is (3, 1). Find the vector PQ.', a: 'PQ = q − p = (3 − (−2), 1 − 5) = (5, −4): 5 right and 4 down.' }
        ]
      },
      {
        title: 'Lecture 2: Adding, subtracting and scaling',
        summary: 'Add vectors nose to tail and in components, subtract and scale them, and use scalar multiples to spot parallel lines.',
        blocks: [
          { t: 'p', text: 'Two displacements one after the other make a total displacement. Walk 3 east and 1 north, then 1 east and 2 north, and you end up 4 east and 3 north of where you started. That is **vector addition**: put the arrows **nose to tail**, and the **resultant** runs from the very start to the very end.' },
          { t: 'visual', v: { kind: 'vectors', a: [3, 1], b: [1, 2], sum: true } },
          { t: 'p', text: 'In components the rule is short: add the x-parts together and the y-parts together, so `(3, 1) + (1, 2) = (4, 3)`. Never mix them: the x-part of one vector has nothing to do with the y-part of the other. Adding in the other order, b then a, gives the same resultant. The two routes make the sides of a parallelogram, with the resultant as its diagonal.' },
          { t: 'p', text: 'Multiplying by a number, called a scalar, stretches the arrow. `2a = (6, 2)` points the same way and is twice as long. `−a = (−3, −1)` is the same length pointing backwards. Subtracting is adding the opposite: `a − b = a + (−b) = (3 − 1, 1 − 2) = (2, −1)`. If a and b start at the same point, a − b is the arrow from the tip of b to the tip of a.' },
          { t: 'p', text: 'Two vectors are **parallel** when one is a scalar multiple of the other. (6, −4) is parallel to (−3, 2), because (6, −4) = −2 × (−3, 2): they lie along the same direction, pointing opposite ways. This gives a test for three points on a straight line. If AC is a multiple of AB, the lines are parallel and share the point A, so A, B and C are **collinear**.' },
          { t: 'example', title: 'Forces on a sledge', question: 'Three forces act on a sledge on smooth ice: F₁ = (5, 2) N, F₂ = (−3, 4) N and F₃ = (1, −7) N. Find the resultant force, and the fourth force that would keep the sledge from accelerating.', steps: [
            'Add the x-components: 5 + (−3) + 1 = 3.',
            'Add the y-components: 2 + 4 + (−7) = −1.',
            'The resultant is R = (3, −1) N, with magnitude √(9 + 1) ≈ 3.16 N.',
            'For no acceleration the total force must be zero, so the fourth force is −R = (−3, 1) N.'
          ], answer: 'The resultant is (3, −1) N; a fourth force of (−3, 1) N cancels it' },
          { t: 'check', q: 'Show that A(1, 1), B(3, 4) and C(7, 10) lie on a straight line.', a: 'AB = (2, 3) and AC = (6, 9) = 3 × (2, 3). AC is a multiple of AB and both start at A, so the points are collinear, with C three times as far from A as B is.' },
          { t: 'check', q: 'With a = (4, −1) and b = (2, 3), find 2a − 3b.', a: '2a = (8, −2) and 3b = (6, 9), so 2a − 3b = (8 − 6, −2 − 9) = (2, −11).' }
        ]
      },
      {
        title: 'Lecture 3: Magnitude, direction and bearings',
        summary: 'Find the length and direction of a vector, make unit vectors, and switch between components and length-and-angle form.',
        blocks: [
          { t: 'p', text: 'The **magnitude** of a vector is its length, written |a|. The components are the two shorter sides of a right-angled triangle, so Pythagoras gives `|(x, y)| = √(x² + y²)`. Squaring removes the signs, so (3, 4), (−3, 4) and (3, −4) all have length 5. Magnitudes do not simply add: |(3, 1)| + |(1, 2)| ≈ 3.16 + 2.24 = 5.40, but their sum (4, 3) has length 5. In three dimensions there is one more square: `|(x, y, z)| = √(x² + y² + z²)`.' },
          { t: 'visual', v: { kind: 'triangle', a: '4', b: '3', c: '5', angle: 'θ' } },
          { t: 'p', text: 'The direction is an angle. Measured anticlockwise from the positive x-axis, the vector (x, y) makes an angle θ with `tan θ = y ÷ x`. For (3, 4) that is tan⁻¹(4 ÷ 3) ≈ 53.1°, the angle in the triangle. But tan cannot tell (3, 4) from (−3, −4), because both give 4 ÷ 3. Always sketch the vector first: (−3, −4) points down and to the left, at 180° + 53.1° = 233.1°.' },
          { t: 'p', text: 'Going the other way, a vector of length r at angle θ has components `(r cos θ, r sin θ)`. Splitting a vector into two perpendicular parts like this is called **resolving**. Dividing a vector by its own length gives a **unit vector**, of length 1, pointing the same way: (3, 4) ÷ 5 = (0.6, 0.8). A unit vector is a pure direction.' },
          { t: 'p', text: 'Navigators use **bearings**: angles measured clockwise from north, written with three figures. With x pointing east and y north, a distance d on a bearing β has components `(d sin β, d cos β)`. Sine and cosine swap places compared with the usual rule, because a bearing is measured from the y-axis instead of the x-axis.' },
          { t: 'example', title: 'A two-leg walk', question: 'A walker goes 5 km on a bearing of 060°, then 3 km on a bearing of 150°. How far from the start do they finish, and on what bearing?', steps: [
            'Leg 1: (5 sin 60°, 5 cos 60°) = (4.330, 2.500) km: 4.330 km east and 2.5 km north.',
            'Leg 2: (3 sin 150°, 3 cos 150°) = (1.500, −2.598) km. The negative y-part means this leg heads partly south.',
            'Add: (4.330 + 1.500, 2.500 − 2.598) = (5.830, −0.098) km.',
            'Distance: √(5.830² + 0.098²) ≈ 5.831 km. The legs happen to be at right angles, so √(5² + 3²) = √34 ≈ 5.831 agrees.',
            'The walker is 5.830 km east and 0.098 km south of the start. The angle below due east is tan⁻¹(0.098 ÷ 5.830) ≈ 0.96°, so the bearing is 090° + 0.96° ≈ 091°.'
          ], answer: 'About 5.83 km from the start, on a bearing of about 091°' },
          { t: 'check', q: 'Find the magnitude of (−5, 12) and a unit vector in the same direction.', a: '√(25 + 144) = √169 = 13. The unit vector is (−5, 12) ÷ 13 = (−5/13, 12/13) ≈ (−0.385, 0.923).' }
        ]
      },
      {
        title: 'Lecture 4: Vectors at work: geometry and forces',
        summary: 'Use vectors to prove facts about shapes, find the point that divides a line in a ratio, and balance forces by resolving them.',
        blocks: [
          { t: 'p', text: 'Vectors let you prove geometry facts with algebra, without measuring anything. Choose two basic vectors, write every other line in terms of them, and read off what you need. If one line is a multiple of another, they are parallel, and the multiple is the ratio of their lengths.' },
          { t: 'example', title: 'The midpoint theorem', question: 'In triangle OAB, OA = a and OB = b. M is the midpoint of OA and N is the midpoint of OB. Show that MN is parallel to AB and half as long.', steps: [
            'AB = b − a: end minus start, going from A to B.',
            'OM = ½a and ON = ½b, so MN = ON − OM = ½b − ½a.',
            'Factorise: MN = ½(b − a) = ½AB.',
            'MN is a scalar multiple of AB, so the lines are parallel, and the ½ makes MN half as long.'
          ], answer: 'MN = ½AB, so MN is parallel to AB and half its length, for every triangle' },
          { t: 'p', text: 'The same idea finds the point that divides a line in a ratio. The point P that splits AB in the ratio m : n is m/(m + n) of the way from A to B, so `p = a + (m ÷ (m + n))(b − a)`. For A(2, 1) and B(8, 10) in the ratio 1 : 2, p = (2, 1) + ⅓(6, 9) = (4, 4).' },
          { t: 'p', text: 'In mechanics, an object stays still, or keeps moving at a constant velocity, exactly when the vector sum of the forces on it is zero. That is Newton’s first law. Writing every force in components turns one vector equation into two ordinary ones: the x-parts add to 0, and the y-parts add to 0. Choosing the axes well, for example along and across a slope, makes the equations simple.' },
          { t: 'example', title: 'A box on a slope', question: 'A 10 kg box rests on a rough slope at 20° to the horizontal. With g = 9.81 m/s², find the parts of its weight along and into the slope, and the friction needed to stop it sliding.', steps: [
            'Weight: 10 × 9.81 = 98.1 N, straight down.',
            'Use axes along the slope and at right angles to it. The weight makes an angle of 20° with the line at right angles to the slope.',
            'Along the slope, downhill: 98.1 sin 20° ≈ 33.6 N.',
            'Into the slope: 98.1 cos 20° ≈ 92.2 N, balanced by the push of the slope (the normal reaction).',
            'For the box to stay still, friction must act up the slope with 33.6 N, so the parts along the slope add to 0.'
          ], answer: 'About 33.6 N along the slope and 92.2 N into it, so friction must supply 33.6 N up the slope' },
          { t: 'note', text: 'Next steps: the dot product (Tier 7) measures how much one vector points along another, which gives the work done by a force. Matrices (Tier 6) move whole sets of vectors at once, as in computer graphics, and complex numbers (Tier 6) turn rotating vectors into simple multiplication.' },
          { t: 'check', q: 'Forces (4, −1) N and (−6, 3) N act on a particle. What third force keeps it in equilibrium, and how big is it?', a: 'The two forces add to (−2, 2), so the third must be (2, −2) N, with magnitude √8 ≈ 2.83 N.' }
        ]
      }
    ],
    scenarios: [
      {
        title: 'Flying due north in a crosswind',
        field: 'travel',
        setup: 'A light aircraft flies at 220 km/h through the air. Its destination is 300 km due north, but a 50 km/h wind blows from the west, pushing everything east. Which way should the pilot point the aircraft, how fast will it actually travel over the ground, and what happens if the pilot just points north?',
        steps: [
          'Take x east and y north. The wind is w = (50, 0). If the aircraft points at an angle θ west of north, its velocity through the air is (−220 sin θ, 220 cos θ).',
          'The velocity over the ground is the sum: (50 − 220 sin θ, 220 cos θ).',
          'To travel due north the east part must be 0: 220 sin θ = 50, so sin θ = 50 ÷ 220 ≈ 0.227 and θ ≈ 13.1°. The heading is 360° − 13.1° ≈ 347°.',
          'The ground speed is the north part, 220 cos 13.1°, or by Pythagoras √(220² − 50²) = √45 900 ≈ 214.2 km/h.',
          'Time for 300 km: 300 ÷ 214.2 ≈ 1.40 hours, about 84 minutes.',
          'If the pilot points due north instead, the ground velocity is (50, 220). Covering 300 km northwards takes 300 ÷ 220 ≈ 1.36 hours, and in that time the wind carries the aircraft 50 × 1.36 ≈ 68 km east.'
        ],
        result: 'Point the aircraft on a heading of about 347°, and it tracks due north at about 214 km/h, arriving in about 84 minutes. Pointing straight at the destination would leave it about 68 km east of it.',
        insight: 'The aircraft’s speed through the air and the wind speed do not simply add or subtract: 220 − 50 = 170 km/h would be badly wrong, because the wind is at right angles to the track. Adding the velocities as vectors, component by component, gives both the heading and the true ground speed.'
      },
      {
        title: 'Hanging a stage light from two cables',
        field: 'engineering',
        setup: 'A 12 kg stage light hangs from two cables. The left cable rises at 30° above the horizontal and the right one at 50°. With g = 9.81 m/s², what is the tension in each cable, and why do riggers avoid nearly flat cables?',
        steps: [
          'Weight: 12 × 9.81 = 117.72 N downwards. Call the tensions T₁ (left, 30°) and T₂ (right, 50°).',
          'Resolve: T₁ pulls (−T₁ cos 30°, T₁ sin 30°) and T₂ pulls (T₂ cos 50°, T₂ sin 50°).',
          'The light is still, so the forces add to zero. Horizontally: T₁ cos 30° = T₂ cos 50°, so T₁ = T₂ × 0.6428 ÷ 0.8660 ≈ 0.742 T₂.',
          'Vertically: T₁ sin 30° + T₂ sin 50° = 117.72. Substitute: 0.742 T₂ × 0.5 + 0.766 T₂ = 117.72, so 1.137 T₂ = 117.72.',
          'So T₂ ≈ 103.5 N and T₁ ≈ 76.8 N. Check: 76.8 × 0.5 + 103.5 × 0.766 ≈ 38.4 + 79.3 = 117.7 ✓.',
          'Now imagine both cables at only 5° above the horizontal. By symmetry each carries half the weight vertically: 2T sin 5° = 117.72, so T ≈ 675 N.'
        ],
        result: 'The steeper right cable carries about 103.5 N and the left cable about 76.8 N. With both cables at 5°, each would carry about 675 N, nearly six times the light’s weight.',
        insight: 'The two tensions add up to about 180 N, more than the 118 N weight. Forces are vectors, so only their components need to balance, and the horizontal parts cancel each other out. A nearly flat cable has a tiny vertical component, so it needs a huge tension to hold anything up. That is why engineers keep rigging angles steep.'
      },
      {
        title: 'Why the character runs faster diagonally',
        field: 'games',
        setup: 'In a 2D game the player character moves 4 pixels per frame, at 60 frames per second. The code adds 4 to x when the right key is held and 4 to y when the up key is held. Players notice that holding both keys makes the character faster. Separately, a ghost at (100, 50) must chase the player at (400, 450) at 3 pixels per frame.',
        steps: [
          'One key: velocity (4, 0), speed 4 pixels per frame, which is 4 × 60 = 240 pixels per second.',
          'Both keys: velocity (4, 4), speed √(4² + 4²) = √32 ≈ 5.66 pixels per frame. That is √2 ≈ 1.41 times as fast: 41% quicker, about 339 pixels per second.',
          'The fix: turn the direction into a unit vector first. (1, 1) has length √2, so its unit vector is (1 ÷ √2, 1 ÷ √2) ≈ (0.707, 0.707). Multiply by the speed: (2.83, 2.83), which has length 4 ✓.',
          'For the chase: the vector from the ghost to the player is (400 − 100, 450 − 50) = (300, 400), with length √(90 000 + 160 000) = 500 pixels.',
          'The unit vector is (300, 400) ÷ 500 = (0.6, 0.8), so each frame the ghost moves 3 × (0.6, 0.8) = (1.8, 2.4).',
          'It covers the 500 pixels in 500 ÷ 3 ≈ 167 frames, just under 2.8 seconds.'
        ],
        result: 'Normalising the input direction gives a diagonal velocity of about (2.83, 2.83), so the character moves at 4 pixels per frame in every direction. The ghost steps (1.8, 2.4) each frame and reaches the player in about 2.8 s.',
        insight: 'Adding components without thinking about magnitude is the bug: (4, 4) is longer than (4, 0). Games separate a vector into a direction (a unit vector) and a speed (a scalar), then multiply them back together. The same idea steers every chasing character, every flock of birds in a nature game and every camera that follows a player.'
      },
      {
        title: 'Which way to tilt the umbrella',
        field: 'everyday',
        setup: 'On a still day rain falls straight down at about 6 m/s, a typical speed for medium-sized drops. You walk at 1.5 m/s, or jog at 3 m/s. Which way, and how far, should you tilt your umbrella? And what changes if a light wind pushes the rain forwards at 2 m/s in the direction you are walking?',
        steps: [
          'Take x in your direction of travel and y upwards. The rain’s velocity is (0, −6) and yours is (1.5, 0).',
          'What matters is the rain’s velocity relative to you: rain minus you = (0 − 1.5, −6 − 0) = (−1.5, −6). It comes towards you as well as down.',
          'Its angle from the vertical is tan⁻¹(1.5 ÷ 6) ≈ 14.0°, so tilt the umbrella forwards by about 14°. Its speed relative to you is √(1.5² + 6²) ≈ 6.18 m/s.',
          'Jogging at 3 m/s: relative velocity (−3, −6), angle tan⁻¹(3 ÷ 6) ≈ 26.6° from the vertical. Tilt about twice as far.',
          'With the wind, the rain moves at (2, −6). Walking at 1.5 m/s, the relative velocity is (2 − 1.5, −6) = (0.5, −6): now it comes from slightly behind you.',
          'Its angle from the vertical is tan⁻¹(0.5 ÷ 6) ≈ 4.8°, so tilt the umbrella back about 5°.'
        ],
        result: 'Walking, tilt the umbrella about 14° forwards; jogging, about 27°. With a 2 m/s following wind and a walking pace, tilt it about 5° backwards instead.',
        insight: 'Relative velocity is a vector subtraction: what you feel is the rain’s velocity minus your own. Getting the subtraction the wrong way round tilts the umbrella the wrong way. The same calculation tells pilots about wind, sailors about apparent wind, and astronomers why starlight appears to arrive at a slight angle as the Earth moves.'
      }
    ],
    python: {
      intro: 'numpy arrays behave like vectors: adding two arrays adds them component by component, and multiplying by a number scales every component. `np.linalg.norm` gives the magnitude, and `np.arctan2` gives a direction that is always in the right quadrant. These examples add the legs of a walk, fix a classic game bug, and step a thrown ball through the air one small time step at a time.',
      examples: [
        {
          title: 'Adding the legs of a walk',
          explain: [
            'Each leg is a distance and a bearing. `d * np.sin(b)` and `d * np.cos(b)` resolve it into east and north components, with the bearing converted to radians first.',
            '`np.cumsum(steps, axis=0)` adds the legs one after another, nose to tail, so `path` holds every corner of the route. The last corner is the resultant.',
            '`np.arctan2(east, north)` gives the angle of the resultant measured from north, in the correct quadrant. `% 360` turns it into a bearing between 0 and 360. Compare the 4.2 km straight line with the 10 km walked.'
          ],
          code: `import numpy as np
from bedrock import plot, show

# each leg of the walk: (distance in km, bearing in degrees)
legs = [(5, 60), (3, 150), (2, 300)]

steps = []
for d, bearing in legs:
    b = np.radians(bearing)
    steps.append([d * np.sin(b), d * np.cos(b)])   # (east, north)
steps = np.array(steps)

path = np.vstack([[0, 0], np.cumsum(steps, axis=0)])
total = path[-1]
dist = np.linalg.norm(total)
back = np.degrees(np.arctan2(total[0], total[1])) % 360

for (d, b), (e, n) in zip(legs, steps):
    print(f'{d} km on {b:03d}: east {e:6.3f}, north {n:6.3f}')
print(f'Resultant: east {total[0]:.3f}, north {total[1]:.3f}')
print(f'Straight line: {dist:.3f} km on a bearing of {back:05.1f}')
print(f'Distance walked: {sum(d for d, _ in legs)} km')

plot(path[:, 0], path[:, 1], label='route, leg by leg')
plot([0, total[0]], [0, total[1]], label='resultant')
show(title='Adding the legs of a walk', xlabel='east (km)',
     ylabel='north (km)')`,
          output: `5 km on 060: east  4.330, north  2.500
3 km on 150: east  1.500, north -2.598
2 km on 300: east -1.732, north  1.000
Resultant: east 4.098, north 0.902
Straight line: 4.196 km on a bearing of 077.6
Distance walked: 10 km`,
          tryThis: [
            'Remove the third leg and check the answer from Lecture 3: about 5.83 km on a bearing of 091°.',
            'Add a fourth leg that brings the walker exactly back to the start. Hint: it is minus the resultant, so work out its length and bearing first.',
            'Change the bearings to degrees anticlockwise from east and swap `sin` and `cos`. Why do you get the same route?'
          ]
        },
        {
          title: 'Fixing the diagonal speed bug',
          explain: [
            '`(\'right\' in keys) - (\'left\' in keys)` is 1, 0 or −1, because True and False count as 1 and 0. That gives the raw direction, such as (1, 1) for right and up.',
            'The naive version multiplies the raw direction by the speed, so a diagonal has length 4√2 ≈ 5.66. The fixed version divides by `math.hypot(x, y)` first, making a unit vector, and only then multiplies by the speed.',
            'The chase works the same way: the vector from the ghost to the player, divided by its length, gives a direction of (0.6, 0.8), and 3 times that is the step per frame.'
          ],
          code: `import math

SPEED = 4   # pixels per frame

def velocity(keys, normalise):
    x = ('right' in keys) - ('left' in keys)
    y = ('up' in keys) - ('down' in keys)
    length = math.hypot(x, y)
    if normalise and length > 0:
        x, y = x / length, y / length   # make it a unit vector
    return SPEED * x, SPEED * y

for keys in [['right'], ['right', 'up'], ['left', 'down']]:
    for fix in (False, True):
        vx, vy = velocity(keys, fix)
        speed = math.hypot(vx, vy)
        name = '+'.join(keys)
        tag = 'fixed' if fix else 'naive'
        print(f'{name:<10} {tag}: ({vx:5.2f}, {vy:5.2f})  '
              f'speed {speed:.2f}')

# a ghost heads straight for the player at 3 pixels per frame
ghost, player = (100, 50), (400, 450)
dx, dy = player[0] - ghost[0], player[1] - ghost[1]
dist = math.hypot(dx, dy)
ux, uy = dx / dist, dy / dist
print(f'\\nto player: ({dx}, {dy}), distance {dist:.0f}')
print(f'unit vector ({ux:.1f}, {uy:.1f}), '
      f'step ({3 * ux:.1f}, {3 * uy:.1f}) per frame')
print(f'frames to arrive: {math.ceil(dist / 3)}')`,
          output: `right      naive: ( 4.00,  0.00)  speed 4.00
right      fixed: ( 4.00,  0.00)  speed 4.00
right+up   naive: ( 4.00,  4.00)  speed 5.66
right+up   fixed: ( 2.83,  2.83)  speed 4.00
left+down  naive: (-4.00, -4.00)  speed 5.66
left+down  fixed: (-2.83, -2.83)  speed 4.00

to player: (300, 400), distance 500
unit vector (0.6, 0.8), step (1.8, 2.4) per frame
frames to arrive: 167`,
          tryThis: [
            'Add the keys `[\'right\', \'left\']`. What velocity do you get, and why does the `length > 0` check stop the program crashing?',
            'A joystick gives directions like (0.3, 0.4) that are shorter than 1 when pushed gently. Should you normalise those? Try it and see what happens to gentle pushes.',
            'Move the ghost to (700, 50) and predict the unit vector before you run it.'
          ]
        },
        {
          title: 'A projectile, one small step at a time',
          explain: [
            'Position `p`, velocity `v` and gravity `g` are all 2D vectors stored as numpy arrays. Gravity is (0, −9.81) m/s²: it only changes the vertical part of the velocity.',
            'Each loop is one step of 0.001 s: the velocity changes by acceleration × time, then the position changes by velocity × time. This is how game engines and physics simulations move objects.',
            'The formulae for flight time 2v sin θ ÷ g, range v² sin 2θ ÷ g and greatest height (v sin θ)² ÷ 2g agree with the simulation to about 0.02 m. The small difference comes from taking steps instead of moving smoothly.'
          ],
          code: `import numpy as np
from bedrock import plot, show

g = np.array([0.0, -9.81])       # acceleration vector, m/s²
speed, angle = 20.0, np.radians(35)
v = speed * np.array([np.cos(angle), np.sin(angle)])
p = np.array([0.0, 0.0])         # position vector, m
dt = 0.001                       # time step, s
t = 0.0
xs, ys = [0.0], [0.0]
while p[1] >= 0:
    v = v + g * dt               # velocity changes by a × dt
    p = p + v * dt               # position changes by v × dt
    t += dt
    xs.append(p[0])
    ys.append(p[1])

print(f'Launch velocity: ({speed * np.cos(angle):.2f}, '
      f'{speed * np.sin(angle):.2f}) m/s')
print(f'Simulated: lands after {t:.3f} s, {p[0]:.2f} m away, '
      f'top {max(ys):.2f} m')
T = 2 * speed * np.sin(angle) / 9.81
R = speed**2 * np.sin(2 * angle) / 9.81
H = (speed * np.sin(angle))**2 / (2 * 9.81)
print(f'Formulae:  lands after {T:.3f} s, {R:.2f} m away, top {H:.2f} m')

plot(xs, ys, label='path of the ball')
show(title='A projectile, one small step at a time', xlabel='x (m)',
     ylabel='height (m)')`,
          output: `Launch velocity: (16.38, 11.47) m/s
Simulated: lands after 2.338 s, 38.30 m away, top 6.70 m
Formulae:  lands after 2.339 s, 38.32 m away, top 6.71 m`,
          tryThis: [
            'Try launch angles of 30°, 45° and 60°. Which goes furthest, and which two land at nearly the same distance?',
            'Add a steady wind by changing `g` to `np.array([-1.5, -9.81])`. What happens to the range?',
            'Make `dt` ten times bigger. How far are the results from the formulae now?'
          ]
        }
      ]
    }
  },

  condprob: {
    lectures: [
      {
        title: 'Lecture 1: Knowing something changes the chances',
        summary: 'Find a conditional probability by shrinking the group you count from, using lists of outcomes and two-way tables.',
        blocks: [
          { t: 'p', text: 'A probability measures how likely something is, based on what you know. Learn something new and the probability can change. A fair dice shows a 6 with probability 1/6. If a friend peeks and says “it’s more than 3”, only 4, 5 and 6 are left, all equally likely, so the chance of a 6 is now 1/3. The **conditional probability** of A **given** B, written `P(A | B)`, is the probability of A once you know that B has happened. Read the bar as “given”.' },
          { t: 'p', text: 'The key move is that the information **shrinks the group** you count from. Before, there were 6 outcomes; after, only 3. You still work out favourable ÷ total, but the total is now just the outcomes where B is true.' },
          { t: 'visual', v: { kind: 'blocks', groups: [
            { count: 1, label: 'total 8 and a double', tone: 'brand' },
            { count: 4, label: 'total 8, not a double', tone: 'amber' },
            { count: 31, label: 'any other total', tone: 'fog' }
          ] } },
          { t: 'example', title: 'Two dice', question: 'Two fair dice are rolled. Find P(total is 8), then P(total is 8 | the first dice shows 3), and P(a double | total is 8).', steps: [
            'There are 6 × 6 = 36 equally likely outcomes, one per square in the picture. The totals of 8 are (2, 6), (3, 5), (4, 4), (5, 3) and (6, 2): 5 outcomes, so P(total 8) = 5/36 ≈ 0.14.',
            'Given that the first dice shows 3, only 6 outcomes are left: (3, 1) up to (3, 6). Just (3, 5) makes 8, so P(total 8 | first is 3) = 1/6 ≈ 0.17.',
            'Given that the total is 8, the group is the 5 coloured squares. Only (4, 4) is a double, so P(double | total 8) = 1/5.'
          ], answer: 'P(total 8) = 5/36, P(total 8 | first is 3) = 1/6 and P(double | total 8) = 1/5' },
          { t: 'p', text: 'Real data often comes as a **two-way table**. A survey of 200 students records year group and whether they cycle to school. Of the 120 in Year 7, 30 cycle and 90 do not. Of the 80 in Year 11, 32 cycle and 48 do not. Overall, 62 of the 200 cycle, so P(cycles) = 62/200 = 0.31. But `P(cycles | Year 11) = 32/80 = 0.4`: the condition “Year 11” shrinks the group to the 80 students in that row.' },
          { t: 'p', text: 'Now turn it round. `P(Year 11 | cycles) = 32/62 ≈ 0.52`: the group is the 62 cyclists, in the cycling column. The two answers, 0.4 and about 0.52, are different because they answer different questions: “what fraction of Year 11s cycle?” and “what fraction of cyclists are in Year 11?” The event after the bar is the one you already know, and it decides what you divide by.' },
          { t: 'note', text: '“Given that” means: throw away every outcome where the condition is false, then count again. Divide by the size of the condition’s group, never by everyone.' },
          { t: 'check', q: 'Using the survey, find P(Year 7 | does not cycle).', a: '90 + 48 = 138 students do not cycle, and 90 of them are in Year 7, so P(Year 7 | does not cycle) = 90/138 ≈ 0.65.' }
        ]
      },
      {
        title: 'Lecture 2: The multiplication rule and tree diagrams',
        summary: 'Use P(A and B) = P(A) × P(B | A) on tree diagrams, including choices made without replacement, and work backwards from a later stage.',
        blocks: [
          { t: 'p', text: 'Counting gives a general formula. Out of all the times B happens, the fraction in which A happens too is `P(A | B) = P(A and B) ÷ P(B)`. At A-level you will see “A and B” written `A ∩ B`. For the survey, P(Year 11 and cycles) = 32/200 and P(Year 11) = 80/200, so P(cycles | Year 11) = (32/200) ÷ (80/200) = 32/80 = 0.4, just as counting gave.' },
          { t: 'p', text: 'Rearranged, it becomes the **multiplication rule**: `P(A and B) = P(A) × P(B | A)`. The chance of both is the chance of the first, times the chance of the second once the first has happened. This is exactly what a **tree diagram** does. The first set of branches carries ordinary probabilities, the second set carries conditional ones, and you multiply along each path.' },
          { t: 'example', title: 'Counters without replacement', question: 'A bag holds 5 red and 3 green counters. Two are taken out one after the other, and the first is not put back. Find P(both the same colour).', steps: [
            'First draw: P(red) = 5/8 and P(green) = 3/8.',
            'If the first was red, 4 red and 3 green are left out of 7: P(red | red first) = 4/7 and P(green | red first) = 3/7.',
            'If the first was green, 5 red and 2 green are left: P(red | green first) = 5/7 and P(green | green first) = 2/7.',
            'Multiply along the paths: P(red, red) = 5/8 × 4/7 = 20/56 and P(green, green) = 3/8 × 2/7 = 6/56.',
            'Add the paths you want: 20/56 + 6/56 = 26/56 = 13/28 ≈ 0.46.'
          ], answer: 'P(both the same colour) = 13/28 ≈ 0.46' },
          { t: 'p', text: 'The four paths cover every possibility, so their probabilities must add to 1: 20/56 + 15/56 + 15/56 + 6/56 = 56/56. That is a quick check on any tree. Notice the second draw is not like the first: once a red is gone, green becomes more likely, 3/7 instead of 3/8. Without replacement, the stages depend on each other.' },
          { t: 'p', text: 'Trees can be read backwards too. Suppose you only see the second counter, and it is green. How likely is it that the first was red? Two paths end in green, so P(second green) = 15/56 + 6/56 = 21/56. Then `P(first red | second green) = (15/56) ÷ (21/56) = 15/21 = 5/7 ≈ 0.71`. The second draw cannot cause the first, but knowing it rules some paths out, so it changes the probability.' },
          { t: 'check', q: 'With the same bag, find P(at least one green).', a: 'The only path with no green is red then red, with probability 20/56. So P(at least one green) = 1 − 20/56 = 36/56 = 9/14 ≈ 0.64.' }
        ]
      },
      {
        title: 'Lecture 3: Independence',
        summary: 'Decide whether two events are independent, test it with numbers, and avoid confusing independent with mutually exclusive.',
        blocks: [
          { t: 'p', text: 'Sometimes the extra information changes nothing. Toss a coin and roll a dice: knowing the coin landed heads tells you nothing about the dice, so P(6 | heads) = P(6) = 1/6. Events like this are **independent**: `P(A | B) = P(A)`. Put that into the multiplication rule and you get the test you will use most often. A and B are independent exactly when `P(A and B) = P(A) × P(B)`.' },
          { t: 'p', text: 'Independence is something you check, not something you assume. In the Lecture 1 survey, P(cycles) = 0.31 but P(cycles | Year 11) = 0.4, so cycling and year group are **not** independent: knowing a student is in Year 11 makes it more likely that they cycle.' },
          { t: 'example', title: 'Testing data for independence', question: 'A garden survey of 400 plants finds 120 growing in shade. 90 plants have greenfly, including 27 of the shade plants. Are “in shade” and “has greenfly” independent?', steps: [
            'P(shade) = 120/400 = 0.3 and P(greenfly) = 90/400 = 0.225.',
            'If they were independent, P(shade and greenfly) would be 0.3 × 0.225 = 0.0675.',
            'The data gives P(shade and greenfly) = 27/400 = 0.0675.',
            'They match, so the events are independent. Equivalently, P(greenfly | shade) = 27/120 = 0.225, the same as P(greenfly).'
          ], answer: 'Yes: P(shade and greenfly) = P(shade) × P(greenfly) = 0.0675, so in this garden shade makes no difference to greenfly' },
          { t: 'p', text: 'Do not confuse independent with **mutually exclusive**. Mutually exclusive events cannot happen together, so P(A and B) = 0. If one happens, the other definitely did not, which means knowing one tells you a lot about the other. Rolling a 6 and rolling a 1 with one dice are mutually exclusive, and very much not independent: P(1 | 6) = 0, not 1/6.' },
          { t: 'p', text: 'Independence also explains a common trap. A fair coin has no memory. After five heads in a row the next toss is still heads with probability 1/2. The run feels as if it must “even out”, but each toss is independent of the ones before. Drawing counters without replacement is different: there the bag really does change, so later draws depend on earlier ones.' },
          { t: 'note', text: 'Independent: P(A and B) = P(A) × P(B), and knowing one tells you nothing about the other. Mutually exclusive: P(A and B) = 0, and knowing one tells you the other did not happen.' },
          { t: 'check', q: 'P(A) = 0.4, P(B) = 0.5 and P(A and B) = 0.2. Are A and B independent? Are they mutually exclusive?', a: 'Independent, because 0.4 × 0.5 = 0.2. Not mutually exclusive, because P(A and B) = 0.2 is not 0: they can happen together.' }
        ]
      },
      {
        title: 'Lecture 4: Bayes’ theorem and the base rate',
        summary: 'Reverse a conditional probability with Bayes’ theorem, and explain why rare conditions make even good tests give many false alarms.',
        blocks: [
          { t: 'p', text: 'Often you know P(B | A) but want P(A | B). The makers of a test know how often it is positive for people who have a condition. A person with a positive result wants the reverse: how likely is it that they have it? These are different numbers, and mixing them up is one of the most common mistakes in reasoning about evidence.' },
          { t: 'p', text: 'Write the multiplication rule both ways round: P(A and B) = P(A) × P(B | A) = P(B) × P(A | B). Dividing gives **Bayes’ theorem**: `P(A | B) = P(B | A) × P(A) ÷ P(B)`. The bottom line, P(B), comes from adding every route to B: `P(B) = P(B | A) × P(A) + P(B | not A) × P(not A)`. The safest way to use it is with **natural frequencies**: imagine a round number of people and count them.' },
          { t: 'example', title: 'A screening test', question: 'A condition affects 2% of people. A screening test is positive for 95% of people who have it, and for 3% of people who do not. Someone tests positive. How likely is it that they have the condition?', steps: [
            'Imagine 10 000 people. 2% have the condition: 200 people. The other 9800 do not.',
            'Of the 200, 95% test positive: 190 true positives.',
            'Of the 9800, 3% test positive: 294 false positives.',
            'There are 190 + 294 = 484 positive results, and 190 of those people have the condition.',
            'P(condition | positive) = 190 ÷ 484 ≈ 0.39. In Bayes’ form: 0.95 × 0.02 ÷ (0.95 × 0.02 + 0.03 × 0.98) = 0.019 ÷ 0.0484 ≈ 0.39.'
          ], answer: 'About 39%: most positive results are false alarms, even though the test gives the right answer for about 97% of people' },
          { t: 'p', text: 'The test is not bad. The problem is the **base rate**: so few people have the condition that the 3% of false alarms from the large group without it outnumber the true positives from the small group with it. The positive result still raised the probability from 2% to 39%, a big jump, but nowhere near certainty. That is why a positive screening result is normally followed by a second, different test.' },
          { t: 'p', text: 'Bayes’ theorem can be used again, with the new probability as the starting point. Suppose the 484 people take a second test that works independently, with the same rates. Expect 0.95 × 190 = 180.5 true positives and 0.03 × 294 = 8.82 false ones, so P(condition | two positives) = 180.5 ÷ 189.32 ≈ 0.95. Each piece of evidence updates the last. The same idea runs junk-mail filters and weather forecasts, and it underpins much of modern statistics and machine learning.' },
          { t: 'check', q: 'A different condition affects 20% of people. Using the same test, what is P(condition | positive) now?', a: 'Out of 10 000: 2000 have it and 1900 of them test positive; 8000 do not and 240 of them test positive. P = 1900 ÷ 2140 ≈ 0.89. The same test is far more convincing when the condition is common.' }
        ]
      }
    ],
    scenarios: [
      {
        title: 'How a junk-mail filter decides',
        field: 'technology',
        setup: 'Of the emails reaching an inbox, about 40% are junk. A filter looks for a suspicious link pattern. It appears in 25% of junk emails but only 1% of genuine ones. A second clue, a fake sender name, appears in 30% of junk and 5% of genuine emails. How sure can the filter be when it sees one clue, and when it sees both?',
        steps: [
          'Imagine 10 000 emails: 4000 junk and 6000 genuine.',
          'The link pattern appears in 25% of junk, 0.25 × 4000 = 1000 emails, and in 1% of genuine, 0.01 × 6000 = 60 emails.',
          'Given the link pattern, the group is 1000 + 60 = 1060 emails, so P(junk | link) = 1000 ÷ 1060 ≈ 0.943.',
          'For both clues, the filter assumes the clues are independent within each type of email. Junk with both: 4000 × 0.25 × 0.30 = 300. Genuine with both: 6000 × 0.01 × 0.05 = 3.',
          'P(junk | both clues) = 300 ÷ 303 ≈ 0.990.',
          'If the filter binned every email with the link pattern, it would bin the 60 genuine ones too: 60 ÷ 1060 ≈ 5.7% of everything it binned.'
        ],
        result: 'One clue makes an email about 94% likely to be junk; two clues together make it about 99% likely. Binning on one clue alone would throw away about 1 genuine email in every 18 it removes.',
        insight: 'This is Bayes’ theorem applied clue by clue, and filters built this way are called **naive Bayes** filters: naive because they assume the clues are independent once you know the type of email, which is only roughly true. Notice the 40% base rate: if junk were rare, the same 1% of genuine emails with the pattern would make far more of the flagged emails genuine.'
      },
      {
        title: 'Which machine made the faulty bolt?',
        field: 'engineering',
        setup: 'A factory makes 10 000 bolts a day on three machines. Machine A makes 50% of them, B makes 30% and C makes 20%. Their fault rates are 1%, 2% and 3%. An inspector finds a faulty bolt. Which machine most likely made it, and which machine should engineers fix first?',
        steps: [
          'Daily output: A makes 5000 bolts, B 3000 and C 2000.',
          'Faulty bolts: A 1% of 5000 = 50, B 2% of 3000 = 60, C 3% of 2000 = 60. In total, 170 faulty bolts a day, so P(faulty) = 170 ÷ 10 000 = 1.7%.',
          'Given that a bolt is faulty, the group is the 170 faulty bolts. P(A | faulty) = 50 ÷ 170 ≈ 0.29, P(B | faulty) = 60 ÷ 170 ≈ 0.35 and P(C | faulty) = 60 ÷ 170 ≈ 0.35.',
          'Check: 50 + 60 + 60 = 170, and 0.294 + 0.353 + 0.353 = 1 ✓.',
          'Bringing C down to a 1% fault rate would leave 20 faulty bolts from C, removing 40 a day. Bringing B down to 1% would leave 30, removing 30 a day.'
        ],
        result: 'A faulty bolt is equally likely to have come from B or C (about 35% each), and less likely from A (about 29%), even though A makes half of all bolts. Fixing C to a 1% fault rate removes the most faults, 40 a day.',
        insight: 'P(faulty | C) = 3% is the highest fault rate, but P(C | faulty) depends on how many bolts C makes as well. Confusing the two directions would send engineers to the wrong machine. Here the busy, fairly reliable machine B causes as many faults as the worst one.'
      },
      {
        title: 'What does a forecast of rain really mean?',
        field: 'nature',
        setup: 'In one town it rains on about 30% of autumn days. Checking a weather app’s records shows that on rainy days it had forecast rain 80% of the time, and on dry days it had forecast rain 15% of the time. Tomorrow’s forecast says rain. How likely is rain, and how likely is it after a forecast of dry weather?',
        steps: [
          'Imagine 1000 autumn days: 300 rainy and 700 dry.',
          'Rainy days with a rain forecast: 0.8 × 300 = 240. Rainy days with a dry forecast: 60.',
          'Dry days with a rain forecast: 0.15 × 700 = 105. Dry days with a dry forecast: 595.',
          'Given a rain forecast, the group is 240 + 105 = 345 days, so P(rain | rain forecast) = 240 ÷ 345 ≈ 0.70.',
          'Given a dry forecast, the group is 60 + 595 = 655 days, so P(rain | dry forecast) = 60 ÷ 655 ≈ 0.09.',
          'The forecast is right on 240 + 595 = 835 days out of 1000, which is 83.5%. Someone who always said “dry” would be right 70% of the time.'
        ],
        result: 'After a rain forecast the chance of rain rises from 30% to about 70%; after a dry forecast it falls to about 9%.',
        insight: 'Being “right 83.5% of the time” sounds impressive, but always guessing dry already scores 70%, so accuracy alone says little. What matters is how far the forecast moves the probability away from the base rate: here from 30% up to 70% or down to 9%. That shift is exactly what conditional probability measures.'
      },
      {
        title: 'Should the second serve be safe?',
        field: 'sport',
        setup: 'A tennis player gets 60% of first serves in and wins 75% of the points when the first serve goes in. If it misses, a safe second serve goes in 90% of the time and wins 50% of those points. A double fault loses the point. The coach wonders whether to hit the second serve as hard as the first, which would go in only 55% of the time but win 75% of the points when it does.',
        steps: [
          'Tree diagram, safe second serve. First serve in and point won: 0.6 × 0.75 = 0.45.',
          'First serve out, second in, point won: 0.4 × 0.9 × 0.5 = 0.18. So P(win point) = 0.45 + 0.18 = 0.63.',
          'Reading backwards: given that the server won the point, P(it came from the first serve) = 0.45 ÷ 0.63 ≈ 0.71.',
          'Big second serve: P(win | first serve missed) = 0.55 × 0.75 = 0.4125, compared with 0.9 × 0.5 = 0.45 for the safe serve.',
          'Overall with the big second serve: 0.45 + 0.4 × 0.4125 = 0.615, a little below 0.63.',
          'Double faults: the safe serve misses 10% of the time, 0.4 × 0.1 = 4% of points; the big serve misses 45% of the time, 0.4 × 0.45 = 18% of points.'
        ],
        result: 'With these numbers the safe second serve wins 63% of service points and the big one about 61.5%, so the safe serve is better, even though a big serve that lands wins far more often.',
        insight: '“Win 75% when it goes in” is a conditional probability, and on its own it is misleading. The tree multiplies it by the chance of getting the serve in at all. Players and coaches use exactly this kind of calculation from match data to choose their tactics.'
      }
    ],
    python: {
      intro: 'Conditional probability is easiest to trust when you can count. numpy can simulate a hundred thousand people in a moment, so you can count true and false positives and compare with Bayes’ theorem. The `fractions` module gives exact answers when you can list every outcome, such as the 36 results of two dice.',
      examples: [
        {
          title: 'Count it: a simulated screening test',
          explain: [
            '`rng.random(N) < 0.02` makes an array of 100 000 True/False values, True for about 2% of people: those who have the condition.',
            '`np.where(has, r < 0.95, r < 0.03)` picks, person by person, a 95% chance of a positive result if they have the condition and a 3% chance if they do not.',
            '`has & positive` is True where both are True. Dividing true positives by all positives is P(condition | positive), and the count lands close to the Bayes answer of 0.393. Dividing by everyone with the condition gives the other direction, P(positive | condition), about 0.95.'
          ],
          code: `import numpy as np

rng = np.random.default_rng(1)
N = 100_000
has = rng.random(N) < 0.02               # about 2% have the condition
r = rng.random(N)
positive = np.where(has, r < 0.95, r < 0.03)

tp = int(np.sum(has & positive))         # has it and tests positive
fp = int(np.sum(~has & positive))        # does not, but tests positive
print(f'people with the condition: {int(has.sum())} of {N}')
print(f'true positives:  {tp}')
print(f'false positives: {fp}')
print(f'P(positive | condition), counted: {tp / has.sum():.3f}')
print(f'P(condition | positive), counted: {tp / (tp + fp):.3f}')

exact = 0.95 * 0.02 / (0.95 * 0.02 + 0.03 * 0.98)
print(f'P(condition | positive), Bayes:   {exact:.3f}')`,
          output: `people with the condition: 2025 of 100000
true positives:  1926
false positives: 2923
P(positive | condition), counted: 0.951
P(condition | positive), counted: 0.397
P(condition | positive), Bayes:   0.393`,
          tryThis: [
            'Change the seed in `default_rng(1)` a few times. How much does the counted answer move around the exact 0.393?',
            'Make the false alarm rate 0.003 instead of 0.03. Predict the new P(condition | positive) with natural frequencies before running.',
            'Simulate a second, independent test for everyone who tested positive, and count how many of those with two positives have the condition (about 95%).'
          ]
        },
        {
          title: 'How the base rate changes everything',
          explain: [
            '`chance_real(base)` is Bayes’ theorem: the true-positive share, `HIT * base`, divided by all positives, true plus false.',
            'Because it only uses arithmetic, the same function works on one number in the loop and on a whole numpy array of 500 base rates for the chart.',
            'The `:6.1%` format prints a fraction as a percentage. The same test that is 97% convincing at a 50% base rate is only 3% convincing at a 0.1% base rate.'
          ],
          code: `import numpy as np
from bedrock import plot, show

HIT, FALSE_ALARM = 0.95, 0.03    # P(+ | has it), P(+ | does not)

def chance_real(base):
    # Bayes: P(has it | +) for a given base rate
    yes = HIT * base
    no = FALSE_ALARM * (1 - base)
    return yes / (yes + no)

for base in [0.001, 0.01, 0.02, 0.1, 0.2, 0.5]:
    print(f'base rate {base:6.1%}:  '
          f'P(condition | positive) = {chance_real(base):6.1%}')

base = np.linspace(0.001, 0.5, 500)
plot(base * 100, chance_real(base) * 100, label='P(condition | positive)')
show(title='The same test at different base rates',
     xlabel='base rate (%)', ylabel='chance a positive is real (%)')`,
          output: `base rate   0.1%:  P(condition | positive) =   3.1%
base rate   1.0%:  P(condition | positive) =  24.2%
base rate   2.0%:  P(condition | positive) =  39.3%
base rate  10.0%:  P(condition | positive) =  77.9%
base rate  20.0%:  P(condition | positive) =  88.8%
base rate  50.0%:  P(condition | positive) =  96.9%`,
          tryThis: [
            'Set `FALSE_ALARM = 0.003`. How much does the curve rise at a 1% base rate?',
            'Add a second curve for P(no condition | negative). Hint: true negatives are `(1 - FALSE_ALARM) * (1 - base)`.',
            'Find, by trying values, the base rate at which a positive result becomes a 50:50 call.'
          ]
        },
        {
          title: 'Exact answers by listing outcomes',
          explain: [
            '`product(range(1, 7), repeat=2)` lists all 36 outcomes of two dice. Each event is a small function that says True or False for one outcome.',
            '`P(event, given)` first keeps only the outcomes where `given` is true, which is the shrinking group, then counts the hits. `Fraction` keeps the answer exact, such as 1/5 instead of 0.2.',
            'The loop tests independence with P(A and B) = P(A) × P(B). “First dice even” is independent of “total 7” but not of “total 8”: whatever the first dice shows, exactly one second roll makes 7, but that is not true for 8.'
          ],
          code: `from fractions import Fraction
from itertools import product

rolls = list(product(range(1, 7), repeat=2))   # all 36 outcomes

def P(event, given=lambda r: True):
    group = [r for r in rolls if given(r)]       # shrink the group
    hits = [r for r in group if event(r)]
    return Fraction(len(hits), len(group))

total8 = lambda r: r[0] + r[1] == 8
total7 = lambda r: r[0] + r[1] == 7
first3 = lambda r: r[0] == 3
double = lambda r: r[0] == r[1]
first_even = lambda r: r[0] % 2 == 0

print('P(total 8)           =', P(total8))
print('P(total 8 | first 3) =', P(total8, first3))
print('P(double | total 8)  =', P(double, total8))
print('P(total 8 | double)  =', P(total8, double))
print()
for name, ev in [('total 7', total7), ('total 8', total8)]:
    both = P(lambda r: ev(r) and first_even(r))
    times = P(ev) * P(first_even)
    verdict = 'independent' if both == times else 'not independent'
    print(f'first even, {name}: P(both) = {both}, '
          f'product = {times}: {verdict}')`,
          output: `P(total 8)           = 5/36
P(total 8 | first 3) = 1/6
P(double | total 8)  = 1/5
P(total 8 | double)  = 1/6

first even, total 7: P(both) = 1/12, product = 1/12: independent
first even, total 8: P(both) = 1/12, product = 5/72: not independent`,
          tryThis: [
            'Compare `P(double, total8)` with `P(total8, double)`: 1/5 and 1/6. Explain in words why swapping the event and the condition changes the answer.',
            'Change `repeat=2` to `repeat=3` and find P(total 10 | first dice is 6) for three dice.',
            'Define “at least one 6” and find P(at least one 6 | total 8). Check it by listing the outcomes by hand.'
          ]
        }
      ]
    }
  },

  complex: {
    lectures: [
      {
        title: 'Lecture 1: A number whose square is −1',
        summary: 'Calculate with i, add, subtract and multiply complex numbers, and solve every quadratic, including those with no real roots.',
        blocks: [
          { t: 'p', text: 'Each time the number system has grown, it was to make an impossible calculation possible. Negative numbers made 3 − 5 possible, and fractions made 3 ÷ 5 possible. The quadratic formula still breaks when the discriminant b² − 4ac is negative, because no real number squares to a negative: 3² and (−3)² are both 9. So we define a new number **i** with `i² = −1`.' },
          { t: 'p', text: 'Then `√(−9) = √9 × √(−1) = 3i`, and every negative number has two square roots: −9 has 3i and −3i. A **complex number** is `z = a + bi`, where a and b are real. a is the **real part**, Re(z), and b is the **imaginary part**, Im(z). The imaginary part is the real number b, not bi. Real numbers are the complex numbers with b = 0. The name “imaginary” is only historical: i is as solid a number as −1, and engineers use it every day.' },
          { t: 'p', text: 'Arithmetic follows the ordinary rules of algebra, treating i like a letter, with one extra rule: whenever i² appears, replace it with −1. Adding and subtracting combine like parts: (4 + 3i) + (2 − 5i) = 6 − 2i. Multiplying expands the brackets: (4 + 3i)(2 − 5i) = 8 − 20i + 6i − 15i² = 8 − 14i + 15 = 23 − 14i. The 15 is positive because −15i² = −15 × (−1).' },
          { t: 'p', text: 'Powers of i repeat every four: i¹ = i, i² = −1, i³ = i² × i = −i, and i⁴ = (i²)² = 1. After that the cycle starts again, so i¹⁰ = i⁸ × i² = 1 × (−1) = −1.' },
          { t: 'example', title: 'A quadratic with no real roots', question: 'Solve z² − 4z + 13 = 0.', steps: [
            'The discriminant is b² − 4ac = 16 − 52 = −36. It is negative, so there are no real roots: the parabola y = x² − 4x + 13 never touches the x-axis.',
            '√(−36) = 6i, so z = (4 ± 6i) ÷ 2 = 2 ± 3i.',
            'Check z = 2 + 3i: z² = 4 + 12i + 9i² = −5 + 12i, and 4z = 8 + 12i.',
            'So z² − 4z + 13 = (−5 + 12i) − (8 + 12i) + 13 = 0 ✓.'
          ], answer: 'z = 2 + 3i or z = 2 − 3i' },
          { t: 'p', text: 'The two roots are a **conjugate pair**, a + bi and a − bi. The conjugate of z is written z*. Conjugate roots always appear for a quadratic with real coefficients, because the ± in the formula only touches the square root of the negative part. Their sum, 4, and product, (2 + 3i)(2 − 3i) = 4 − 9i² = 13, are real, matching −b/a and c/a. In fact `z z* = a² + b²` for every z, which the next lecture uses for division.' },
          { t: 'note', text: 'The commonest slip is treating i² as +1. Whenever two i terms multiply, the sign of that term flips.' },
          { t: 'check', q: 'Work out (3 − 2i)² and i⁷.', a: '(3 − 2i)² = 9 − 12i + 4i² = 9 − 12i − 4 = 5 − 12i. And i⁷ = i⁴ × i³ = 1 × (−i) = −i.' }
        ]
      },
      {
        title: 'Lecture 2: The Argand diagram, modulus and argument',
        summary: 'Draw complex numbers as points and arrows, find their modulus and argument, write them in polar form, and divide them.',
        blocks: [
          { t: 'p', text: 'A complex number a + bi is a pair of real numbers, so it can be drawn as the point (a, b): real part across, imaginary part up. This plane is the **Argand diagram**. Each number is also an arrow from 0, and adding complex numbers is exactly adding vectors, nose to tail: (3 + 2i) + (−1 + i) = 2 + 3i.' },
          { t: 'visual', v: { kind: 'argand', points: [{ re: 3, im: 2, label: '3 + 2i' }, { re: -1, im: 1, label: '−1 + i' }, { re: 2, im: 3, label: 'sum 2 + 3i' }] } },
          { t: 'p', text: 'The length of the arrow is the **modulus**, `|z| = √(a² + b²)`, so |3 + 4i| = 5. The angle it makes with the positive real axis, measured anticlockwise, is the **argument**, arg z, usually given in radians between −π and π. For 1 + i, arg z = π/4. The modulus of a difference, |z − w|, is the distance between the points z and w.' },
          { t: 'p', text: 'Modulus and argument give the **polar form** `z = r(cos θ + i sin θ)`, with r = |z| and θ = arg z. It is the same switch between components and length-and-angle that you met with vectors. Take care with the quadrant: tan θ = b ÷ a cannot tell 1 + i from −1 − i, so sketch first. −1 − i is down and to the left, so its argument is −3π/4, not π/4.' },
          { t: 'example', title: 'Polar form', question: 'Write z = −√3 + i in polar form.', steps: [
            'r = √(3 + 1) = 2.',
            'The point (−√3, 1) is in the second quadrant: left and up.',
            'Its angle above the negative real axis is tan⁻¹(1 ÷ √3) = π/6, so θ = π − π/6 = 5π/6.',
            'Check: 2(cos 5π/6 + i sin 5π/6) = 2(−√3/2 + ½i) = −√3 + i ✓.'
          ], answer: '`z = 2(cos 5π/6 + i sin 5π/6)`: modulus 2, argument 5π/6 (150°)' },
          { t: 'p', text: 'Division uses the conjugate. Because z z* = a² + b² is real, multiplying the top and bottom by the conjugate of the bottom clears i out of the denominator, just as rationalising clears a surd. For example, `(3 + 4i) ÷ (1 − 2i) = (3 + 4i)(1 + 2i) ÷ ((1 − 2i)(1 + 2i)) = (3 + 6i + 4i + 8i²) ÷ 5 = (−5 + 10i) ÷ 5 = −1 + 2i`. Check by multiplying back: (−1 + 2i)(1 − 2i) = −1 + 2i + 2i − 4i² = 3 + 4i ✓.' },
          { t: 'check', q: 'Find the modulus and argument of 2 − 2i, and work out 10 ÷ (3 + i).', a: '|2 − 2i| = √8 = 2√2 ≈ 2.83. The point is in the fourth quadrant, so arg = −π/4. And 10 ÷ (3 + i) = 10(3 − i) ÷ (9 + 1) = 3 − i.' }
        ]
      },
      {
        title: 'Lecture 3: Multiplying is rotating',
        summary: 'Explain why multiplying complex numbers multiplies lengths and adds angles, use Euler’s formula, and rotate points and find roots.',
        blocks: [
          { t: 'p', text: 'Multiply by i: i(3 + 2i) = 3i + 2i² = −2 + 3i. The point (3, 2) has moved to (−2, 3): the same distance from 0, turned a quarter-turn anticlockwise. Multiply by i again and it turns again, to −3 − 2i. Two quarter-turns make a half-turn, which is multiplying by −1. That is what i² = −1 means as geometry.' },
          { t: 'visual', v: { kind: 'argand', points: [{ re: 3, im: 2, label: '3 + 2i' }, { re: -2, im: 3, label: '−2 + 3i' }, { re: 0, im: 1, label: 'i' }] } },
          { t: 'p', text: 'The general rule comes from polar form. Multiply z = r(cos α + i sin α) by w = s(cos β + i sin β) and use the addition formulae for sine and cosine: `zw = rs(cos(α + β) + i sin(α + β))`. **Lengths multiply and angles add.** Dividing divides the lengths and subtracts the angles.' },
          { t: 'p', text: '**Euler’s formula** packs this into one expression: `e^(iθ) = cos θ + i sin θ`, the point on the circle of radius 1 at angle θ. The index law e^(iα) × e^(iβ) = e^(i(α + β)) is exactly “angles add”. Every complex number can be written `z = r e^(iθ)`, and θ = π gives `e^(iπ) = −1`: half a turn round the circle lands on −1. Taylor series (Tier 7) show where the formula comes from.' },
          { t: 'example', title: 'Rotating a point', question: 'Rotate the point (3, 1) by 30° anticlockwise about the origin.', steps: [
            'Write the point as z = 3 + i. A 30° turn is multiplication by e^(iπ/6) = cos 30° + i sin 30° ≈ 0.8660 + 0.5i.',
            'Multiply: (3 + i)(0.8660 + 0.5i) = 2.598 + 1.5i + 0.866i + 0.5i².',
            'Replace i² with −1: (2.598 − 0.5) + (1.5 + 0.866)i = 2.098 + 2.366i.',
            'Check the length is unchanged: |3 + i| = √10 ≈ 3.162, and √(2.098² + 2.366²) ≈ 3.162 ✓.'
          ], answer: 'The rotated point is about (2.098, 2.366)' },
          { t: 'p', text: 'Repeated multiplication gives **De Moivre’s theorem**: `(r e^(iθ))ⁿ = rⁿ e^(inθ)`. Since 1 + i = √2 e^(iπ/4), we get (1 + i)⁸ = (√2)⁸ e^(2πi) = 16 × 1 = 16, with no expanding at all. Running it backwards finds roots. The solutions of zⁿ = 1, the **nth roots of unity**, are e^(2πik/n) for k = 0, 1, …, n − 1. They sit at the corners of a regular n-sided polygon on the unit circle.' },
          { t: 'check', q: 'Use “lengths multiply, angles add” to find (2e^(iπ/3))³. Then find all three solutions of z³ = 1.', a: '(2e^(iπ/3))³ = 2³ e^(iπ) = 8 × (−1) = −8. The cube roots of 1 are 1, e^(2πi/3) = −½ + (√3/2)i and e^(4πi/3) = −½ − (√3/2)i: the corners of an equilateral triangle.' }
        ]
      },
      {
        title: 'Lecture 4: Waves and AC circuits',
        summary: 'Represent a wave as a rotating complex number, add waves with phasors, and use impedance to work out the current in an AC circuit.',
        blocks: [
          { t: 'p', text: 'A point going steadily round a circle, `z(t) = A e^(i(ωt + φ))`, has real part `A cos(ωt + φ)`. Its shadow on the real axis moves back and forth as a wave. A is the **amplitude**, ω the angular frequency in radians per second (ω = 2πf for a frequency of f hertz), and φ the **phase**, which says where in its cycle the wave starts. Engineers call the fixed number `A e^(iφ)` the wave’s **phasor**.' },
          { t: 'visual', v: { kind: 'graph', plot: 'oscillation' } },
          { t: 'p', text: 'The curve labelled “no friction” in the picture is that shadow, a cosine wave. The curve labelled “damped” is the shadow of a point spiralling inwards, `e^((−k + iω)t)`: the real part of the exponent shrinks the size while the imaginary part turns it. That is how complex numbers describe springs and circuits that lose energy, which you will meet in second-order differential equations.' },
          { t: 'p', text: 'Waves of the same frequency all rotate together, so adding them only needs their phasors: A cos(ωt) + B cos(ωt + φ) has phasor A + B e^(iφ), and its modulus is the amplitude of the combined wave.' },
          { t: 'example', title: 'Two waves together', question: 'Find the amplitude and phase of 3 cos(ωt) + 4 cos(ωt + π/2).', steps: [
            'The phasors are 3 and 4e^(iπ/2) = 4i.',
            'Add them: 3 + 4i.',
            'Amplitude |3 + 4i| = 5. Phase arg(3 + 4i) = tan⁻¹(4 ÷ 3) ≈ 0.927 rad (53.1°).',
            'So the sum is 5 cos(ωt + 0.927): one wave of amplitude 5, not 3 + 4 = 7, because the two peaks do not line up.'
          ], answer: '5 cos(ωt + 0.927), a wave of amplitude 5' },
          { t: 'p', text: 'In an AC circuit, voltage and current are waves of the same frequency, so Ohm’s law V = IZ works with phasors and a complex **impedance** Z. A resistor has Z = R. An inductor (a coil) has `Z = iωL`. A capacitor has `Z = 1 ÷ (iωC) = −i ÷ (ωC)`. In series, impedances simply add. Electrical engineers write j instead of i, because i already means current.' },
          { t: 'example', title: 'A coil on the mains', question: 'A coil with resistance 30 Ω and inductance 0.127 H is connected to the UK mains supply, 230 V at 50 Hz. Find its impedance and the current.', steps: [
            'ω = 2π × 50 ≈ 314.2 rad/s, so ωL ≈ 314.2 × 0.127 ≈ 39.9 Ω, which we round to 40 Ω.',
            'Z = 30 + 40i Ω, so |Z| = √(900 + 1600) = 50 Ω.',
            'The size of the current is 230 ÷ 50 = 4.6 A. (230 V is the mains rms value, so this is the rms current.)',
            'arg Z = tan⁻¹(40 ÷ 30) ≈ 53.1°, so the current lags the voltage by about 53°.'
          ], answer: 'Z = 30 + 40i Ω, so |Z| = 50 Ω and the current is 4.6 A, lagging the voltage by about 53°' },
          { t: 'check', q: 'A 100 Ω resistor and a 10 μF capacitor are in series at 50 Hz. Find the impedance and its size.', a: '1 ÷ (ωC) = 1 ÷ (314.2 × 0.00001) ≈ 318 Ω, so Z ≈ 100 − 318.3i Ω and |Z| ≈ √(100² + 318.3²) ≈ 334 Ω.' }
        ]
      }
    ],
    scenarios: [
      {
        title: 'Tuning a radio to one station',
        field: 'engineering',
        setup: 'A medium-wave radio picks out one station with a series circuit: a 10 Ω resistance, a 250 μH coil and an adjustable capacitor. Every station’s signal reaches the aerial at once, and the circuit should pass a large current only at the chosen frequency. Medium-wave stations in Europe sit 9 kHz apart. What capacitance tunes the circuit to 1000 kHz, and how much weaker is a station at 1009 kHz?',
        steps: [
          'The total impedance is `Z = R + iωL + 1 ÷ (iωC) = R + i(ωL − 1 ÷ (ωC))`. The coil and capacitor push in opposite directions along the imaginary axis.',
          'The current I = V ÷ Z is largest when the imaginary part cancels: ωL = 1 ÷ (ωC), so ω² = 1 ÷ (LC). This is **resonance**, and there Z = R = 10 Ω.',
          'For 1000 kHz, ω = 2π × 10⁶ ≈ 6.283 × 10⁶ rad/s, so C = 1 ÷ (ω²L) = 1 ÷ ((6.283 × 10⁶)² × 250 × 10⁻⁶) ≈ 1.013 × 10⁻¹⁰ F, about 101 pF.',
          'At 1009 kHz: ωL ≈ 1584.9 Ω and 1 ÷ (ωC) ≈ 1556.8 Ω, so Z ≈ 10 + 28.1i Ω and |Z| ≈ 29.9 Ω.',
          'For the same signal voltage, the current there is 10 ÷ 29.9 ≈ 0.335 of the current at 1000 kHz, and the power it delivers is 0.335² ≈ 0.11 of it.',
          'The phase, arg Z ≈ tan⁻¹(28.1 ÷ 10) ≈ 70°, shows the neighbouring station’s current is well out of step with its voltage.'
        ],
        result: 'A capacitance of about 101 pF tunes the circuit to 1000 kHz. A station 9 kHz higher produces only about a third of the current, so about a ninth of the power.',
        insight: 'Two huge reactances, about 1570 Ω each, cancel exactly at one frequency and almost nowhere else. With real numbers you would need separate sine and cosine calculations; with complex impedance it is one subtraction along the imaginary axis. Turning the dial changes C: about 40 pF to 360 pF covers the whole medium-wave band from 531 to 1602 kHz.'
      },
      {
        title: 'Two loudspeakers and a quiet spot',
        field: 'physics',
        setup: 'Two loudspeakers play the same steady 343 Hz tone, in step. Sound travels at about 343 m/s, so the wavelength is 343 ÷ 343 = 1.00 m. A listener stands 3.00 m from speaker A. How loud is it if speaker B is 3.25 m, 3.50 m or 4.00 m away? Assume each speaker’s amplitude falls in proportion to 1 ÷ distance, and compare with speaker A alone.',
        steps: [
          'Each extra metre of path delays B’s wave by one whole cycle, a phase of 2π. A path difference d shifts B’s phasor by −2πd.',
          'Take A’s amplitude at the listener as 1. B’s is 3.00 ÷ 3.25 ≈ 0.923, 3.00 ÷ 3.50 ≈ 0.857 or 3.00 ÷ 4.00 = 0.75.',
          'd = 0.25 m: phase −π/2, so the phasors add to 1 + 0.923e^(−iπ/2) = 1 − 0.923i, with modulus √(1 + 0.852) ≈ 1.36.',
          'd = 0.50 m: phase −π, so 1 + 0.857e^(−iπ) = 1 − 0.857 = 0.143. The waves almost cancel.',
          'd = 1.00 m: phase −2π, a whole turn, so 1 + 0.75 = 1.75. The peaks line up.',
          'Loudness, as intensity, goes with amplitude squared: 1.36² ≈ 1.85, 0.143² ≈ 0.020 and 1.75² ≈ 3.06 times speaker A alone. 0.020 is about 17 dB quieter.'
        ],
        result: 'Two speakers can give about 3 times the intensity of one where the paths differ by a whole wavelength, almost silence (about 2%) where they differ by half a wavelength, and something in between elsewhere.',
        insight: 'Adding amplitudes as plain numbers, 1 + 0.857 = 1.857, would predict a loud spot exactly where it is nearly silent. Waves add as rotating arrows, so their phases matter as much as their sizes. Noise-cancelling headphones use the half-wavelength case on purpose: they play a copy of the outside noise half a cycle out of step.'
      },
      {
        title: 'Why production runs in cycles',
        field: 'economics',
        setup: 'Economists measure the **output gap**: how far a country’s total production is above or below its normal level, as a percentage. A simple model links each quarter to the two before: `gₙ₊₁ = 1.6gₙ − 0.8gₙ₋₁`, where the 1.6 carries momentum forward and the −0.8 pulls back towards normal. After a shock, g₀ = 0 and g₁ = 2. How does the gap behave, and how long is a cycle?',
        steps: [
          'Step the model forward: g₂ = 1.6 × 2 = 3.2, g₃ = 1.6 × 3.2 − 0.8 × 2 = 3.52, g₄ ≈ 3.07, g₅ ≈ 2.10, g₆ ≈ 0.90, g₇ ≈ −0.24. The gap rises, peaks, then falls below zero.',
          'Try gₙ = rⁿ. Dividing by rⁿ⁻¹ gives r² = 1.6r − 0.8, so r² − 1.6r + 0.8 = 0.',
          'The discriminant is 2.56 − 3.2 = −0.64, so r = (1.6 ± 0.8i) ÷ 2 = 0.8 ± 0.4i, a conjugate pair.',
          '|r| = √(0.64 + 0.16) = √0.8 ≈ 0.894 and arg r = tan⁻¹(0.4 ÷ 0.8) ≈ 0.464 rad, or 26.6°.',
          'By De Moivre, rⁿ = 0.894ⁿ e^(0.464in). The angle grows by 26.57° a quarter, so a full cycle takes 360 ÷ 26.57 ≈ 13.55 quarters, and the size shrinks by 0.894 each quarter.',
          'Fitting the start values gives gₙ = 5 × 0.894ⁿ × sin(0.464n). Check n = 3: 5 × 0.716 × 0.984 ≈ 3.52 ✓. It crosses zero at n = π ÷ 0.464 ≈ 6.8 and n ≈ 13.55, and is lowest, about −1.63, at n = 10.'
        ],
        result: 'The gap swings above and below normal in a cycle of about 13.55 quarters, roughly 3.4 years, and each cycle is about 0.894^13.55 ≈ 0.22 times the size of the one before.',
        insight: 'There is nothing about sine waves in the model, yet complex roots produce a cycle: the argument of r sets the cycle length and the modulus sets whether it dies away (|r| < 1) or grows (|r| > 1). Treating the negative discriminant as “no solution” would miss the cycle entirely. The same mathematics describes a swinging pendulum.'
      },
      {
        title: 'The tips of the clock hands',
        field: 'everyday',
        setup: 'A wall clock has a 6 cm hour hand and a 9 cm minute hand. Put the centre at 0 with 12 o’clock in the direction of i. How far apart are the tips at 4:00, and when after 12:00 do the hands next point the same way, and first point exactly opposite ways?',
        steps: [
          'A hand turned θ clockwise from 12 points along i × e^(−iθ): multiplying by e^(−iθ) turns clockwise. At 4:00 the hour hand has turned 120°, so its tip is at 6i e^(−2πi/3) = 6e^(−iπ/6) = 6(cos 30° − i sin 30°) ≈ 5.196 − 3i.',
          'The minute hand points at 12, so its tip is at 9i.',
          'The distance between the tips is |9i − (5.196 − 3i)| = |−5.196 + 12i| = √(27 + 144) = √171 ≈ 13.1 cm.',
          'In time: t minutes after 12:00 the minute hand has turned 6t degrees and the hour hand 0.5t degrees. Their tips are 9i e^(−i 6t°) and 6i e^(−i 0.5t°).',
          'Divide one by the other: (9i e^(−i 6t°)) ÷ (6i e^(−i 0.5t°)) = 1.5 e^(−i 5.5t°). Dividing subtracts angles, so this tracks the angle between the hands.',
          'The hands point the same way when the ratio is a positive real number: 5.5t = 360, so t ≈ 65.45 minutes, at about 1:05:27. They point opposite ways when it is negative: 5.5t = 180, so t ≈ 32.73 minutes, at about 12:32:44.'
        ],
        result: 'At 4:00 the tips are about 13.1 cm apart. After 12:00 the hands are first opposite at about 12:32:44 and next together at about 1:05:27.',
        insight: 'A rotation is a multiplication and the angle between two arrows is a division, so the whole clock reduces to a single complex number 1.5 e^(−i 5.5t°). The same idea, with e^(iθ) for anything that turns, is used to rotate images on a screen and to steer robot arms.'
      }
    ],
    python: {
      intro: 'Python has complex numbers built in: it writes i as `1j`, so 3 + 2i is `3 + 2j`. The `cmath` module gives square roots of negative numbers, `abs` gives the modulus and `cmath.phase` the argument. numpy works with whole arrays of complex numbers, which makes rotations and AC circuits short to code.',
      examples: [
        {
          title: 'Complex arithmetic and every quadratic',
          explain: [
            '`4 + 3j` is a complex number. `+`, `*` and `/` follow the rules from Lectures 1 and 2, with i² = −1 built in. `fmt` just prints the result as a + bi, rounding away tiny computer errors.',
            '`z.conjugate()` gives z*, and z × z* comes out as 25, which is |z|² = 4² + 3², a real number. `abs(z)` is the modulus and `cmath.phase(z)` the argument in radians.',
            '`cmath.sqrt` happily finds √(−36) = 6i, so the quadratic formula works for every equation. A negative discriminant gives a conjugate pair; a positive one gives two real roots with imaginary part 0.'
          ],
          code: `import cmath

def fmt(z):
    # print a + bi neatly, rounding tiny errors away
    re, im = round(z.real, 4) + 0, round(z.imag, 4) + 0
    sign = '+' if im >= 0 else '-'
    return f'{re:g} {sign} {abs(im):g}i'

z, w = 4 + 3j, 2 - 5j       # Python writes i as j, as engineers do
print('z + w =', fmt(z + w))
print('z * w =', fmt(z * w))
print('z / w =', fmt(z / w))
print('z* =', fmt(z.conjugate()), '  z z* =', fmt(z * z.conjugate()))
print(f'|z| = {abs(z):g},  arg z = {cmath.phase(z):.4f} rad')

p = 1
powers = []
for n in range(1, 9):
    p = p * 1j
    powers.append(fmt(p))
print('i to i^8:', ', '.join(powers))

def roots(a, b, c):
    d = cmath.sqrt(b * b - 4 * a * c)   # works when b² - 4ac < 0
    return (-b + d) / (2 * a), (-b - d) / (2 * a)

equations = {'z² - 4z + 13': (1, -4, 13), 'z² + 4': (1, 0, 4),
             'z² - 2z - 3': (1, -2, -3)}
for name, (a, b, c) in equations.items():
    r1, r2 = roots(a, b, c)
    print(f'{name:<12} = 0:  z = {fmt(r1)} or {fmt(r2)}')`,
          output: `z + w = 6 - 2i
z * w = 23 - 14i
z / w = -0.2414 + 0.8966i
z* = 4 - 3i   z z* = 25 + 0i
|z| = 5,  arg z = 0.6435 rad
i to i^8: 0 + 1i, -1 + 0i, 0 - 1i, 1 + 0i, 0 + 1i, -1 + 0i, 0 - 1i, 1 + 0i
z² - 4z + 13 = 0:  z = 2 + 3i or 2 - 3i
z² + 4       = 0:  z = 0 + 2i or 0 - 2i
z² - 2z - 3  = 0:  z = 3 + 0i or -1 + 0i`,
          tryThis: [
            'Check the division by hand: multiply top and bottom of (4 + 3i) ÷ (2 − 5i) by 2 + 5i. You should get (−7 + 26i) ÷ 29.',
            'Print `cmath.polar(z)` and then `cmath.rect(5, 0.6435)`. What do they do?',
            'Use `abs(z * w)` and `abs(z) * abs(w)` to test “lengths multiply” for a few pairs of your own.'
          ]
        },
        {
          title: 'Rotations: a two-joint robot arm',
          explain: [
            'A robot arm has a 0.5 m section from the shoulder to the elbow and a 0.3 m section from the elbow to the tip. `np.exp(1j * a)` is e^(ia), so `L1 * np.exp(1j * a)` is the first section rotated by the shoulder angle.',
            'The elbow turns the second section relative to the first, so its direction is e^(i(a + b)): angles add. The tip is the sum of the two arrows, nose to tail.',
            'The reach |tip| depends only on the elbow angle, because the shoulder rotates the whole arm without changing its shape. With the elbow fixed at 90°, sweeping the shoulder makes the tip trace part of a circle of radius √(0.5² + 0.3²) ≈ 0.583 m.'
          ],
          code: `import numpy as np
from bedrock import plot, show

L1, L2 = 0.5, 0.3      # lengths of the two arm sections, metres

def arm(shoulder, elbow):
    # each joint angle (degrees) turns everything beyond it
    a, b = np.radians(shoulder), np.radians(elbow)
    joint = L1 * np.exp(1j * a)               # rotate (0.5, 0) by a
    tip = joint + L2 * np.exp(1j * (a + b))   # angles add
    return joint, tip

for shoulder, elbow in [(0, 0), (30, 45), (60, 90), (90, 135)]:
    joint, tip = arm(shoulder, elbow)
    print(f'shoulder {shoulder:>2}°, elbow {elbow:>3}°: '
          f'tip ({tip.real:6.3f}, {tip.imag:6.3f}) m, '
          f'reach {abs(tip):.3f} m')
    plot([0, joint.real, tip.real], [0, joint.imag, tip.imag],
         label=f'{shoulder}°, {elbow}°')

# keep the elbow at 90° and sweep the shoulder: the tip draws a circle
sweep = np.linspace(0, 180, 91)
tips = np.array([arm(s, 90)[1] for s in sweep])
plot(tips.real, tips.imag, label='tip path, elbow at 90°')
show(title='A two-joint robot arm', xlabel='x (m)', ylabel='y (m)')`,
          output: `shoulder  0°, elbow   0°: tip ( 0.800,  0.000) m, reach 0.800 m
shoulder 30°, elbow  45°: tip ( 0.511,  0.540) m, reach 0.743 m
shoulder 60°, elbow  90°: tip (-0.010,  0.583) m, reach 0.583 m
shoulder 90°, elbow 135°: tip (-0.212,  0.288) m, reach 0.358 m`,
          tryThis: [
            'Check one reach with the cosine rule: |tip|² = 0.5² + 0.3² + 2 × 0.5 × 0.3 × cos(elbow).',
            'Add a third section of 0.1 m with its own wrist angle. Its direction is e^(i(a + b + c)).',
            'Rotate a whole shape at once: make a numpy array of corner points such as `np.array([0, 1, 1 + 1j, 1j])` and multiply it by `np.exp(1j * np.pi / 6)`.'
          ]
        },
        {
          title: 'Resonance in a radio tuning circuit',
          explain: [
            'The capacitance is chosen so that ωL = 1 ÷ (ωC) at 1000 kHz, which gives C = 1 ÷ (ω²L), about 101 pF.',
            '`current(f)` builds the complex impedance Z = R + iωL + 1 ÷ (iωC) and applies Ohm’s law I = V ÷ Z. Because f can be a numpy array, one call works out the current at a thousand frequencies at once.',
            '`abs(I)` is the size of the current and `np.angle(I)` its phase. At resonance the phase is 0 and the current is V ÷ R; 9 kHz away it has dropped to about a third and lags by about 70°, as in the radio scenario.'
          ],
          code: `import numpy as np
from bedrock import plot, show

R, L = 10.0, 250e-6         # resistance (ohms), inductance (henries)
f0 = 1.0e6                  # the station to tune to, in hertz
C = 1 / ((2 * np.pi * f0)**2 * L)
print(f'capacitor to tune {f0 / 1e3:.0f} kHz: C = {C * 1e12:.1f} pF')

def current(f, volts=1e-3):
    w = 2 * np.pi * f
    Z = R + 1j * w * L + 1 / (1j * w * C)   # series impedances add
    return volts / Z                          # Ohm's law, I = V / Z

I0 = abs(current(f0))
for df in [0, 9e3, 18e3, 50e3]:
    I = current(f0 + df)
    phase = round(float(np.degrees(np.angle(I))), 1) + 0.0  # no -0.0
    print(f'{(f0 + df) / 1e3:4.0f} kHz: |I| = {abs(I) * 1e6:5.1f} µA, '
          f'{abs(I) / I0:6.1%} of peak, phase {phase:5.1f}°')

f = np.linspace(0.95e6, 1.05e6, 1001)
plot(f / 1e3, abs(current(f)) * 1e6, label='current for a 1 mV signal')
show(title='Resonance of a radio tuning circuit', xlabel='frequency (kHz)',
     ylabel='current (µA)')`,
          output: `capacitor to tune 1000 kHz: C = 101.3 pF
1000 kHz: |I| = 100.0 µA, 100.0% of peak, phase   0.0°
1009 kHz: |I| =  33.5 µA,  33.5% of peak, phase -70.4°
1018 kHz: |I| =  17.6 µA,  17.6% of peak, phase -79.9°
1050 kHz: |I| =   6.5 µA,   6.5% of peak, phase -86.3°`,
          tryThis: [
            'Change `R` to 30. The peak gets lower and wider: does the radio still separate stations 9 kHz apart?',
            'Tune to another station by changing `f0` to 1215e3. What capacitance do you need?',
            'Try frequencies below resonance, such as `f0 - 9e3`. Why is the phase now positive?'
          ]
        }
      ]
    }
  }
};
